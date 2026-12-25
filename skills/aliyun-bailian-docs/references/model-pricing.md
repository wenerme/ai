# 模型调用价格

> 模型调用默认 按量计费 ，涵盖各类模型的计费规则与价格。



<Note>
  本文仅展示模型调用<strong>原价</strong>，请前往[百炼控制台](https://bailian.console.aliyun.com/cn-beijing/model/market)查看活动优惠，实际折扣以账单为准。
</Note>

<Note>
  部分模型支持<strong>上下文缓存</strong>（显式缓存、隐式缓存）。缓存命中的输入 Token 及创建显式缓存的 Token 采用与标准输入不同的计费单价（例如显式缓存创建按标准输入单价的 125% 计费、命中按 10% 计费），本文价格表中的输入单价<strong>不含</strong>缓存单价。缓存的计费规则、单价折扣及支持的模型请参见[上下文缓存](context-cache.md)。
</Note>

## 阶梯计费规则 <span id="d3be061317ozi" />

百炼部分模型实行阶梯计费。单价取决于单次请求的输入 Token 总量。该请求的所有 Token 均按对应阶梯的单价结算。

计费区间中的 K 表示 1,000，M 表示 1,000,000。例如，128K 即 128,000 Token，256K 即 256,000 Token，1M 即 1,000,000 Token。

例如，某模型设有两档计费区间：0 \< Token ≤ 32K 和 32K \< Token ≤ 128K。若输入 100K Token，因数值落在第二区间（32K \< 100K ≤ 128K），所有 Token 均按第二档单价结算。

## 文本生成-千问 <span id="e90fd1458c2vm" />

### 千问Max <span id="c3741fefddnzj" />

计费规则：按输入Token和输出Token计费。

影响计费的因素：若模型支持[Batch调用](https://help.aliyun.com/zh/model-studio/batch-interfaces-compatible-with-openai)，其输入和输出Token单价均按实时推理价格的50%计费；若模型支持[上下文缓存](context-cache.md)，仅输入Token享有折扣。两者不能同时生效。

<Note>
  下表所列的免费额度仅适用于华北2（北京）地域。
</Note>

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "16.716777%" }} />

        <col style={{ width: "16.716777%" }} />

        <col style={{ width: "16.716777%" }} />

        <col style={{ width: "16.716777%" }} />

        <col style={{ width: "16.716777%" }} />

        <col style={{ width: "16.416115%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>模式</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>单次请求的输入Token数</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价（每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价（每百万Token）</strong>

            > <strong>思维链+回答</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>免费额度</strong>[（注）](/zh/model-studio/new-free-quota#977b13081ab56)

            <sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen4-max

            > [Batch调用](/zh/model-studio/batch-interfaces-compatible-with-openai)半价

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            10元
          </td>

          <td style={{ verticalAlign: "top" }}>
            30元
          </td>

          <td style={{ verticalAlign: "top" }}>
            100万Token
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-max

            > [Batch调用](/zh/model-studio/batch-interfaces-compatible-with-openai)半价

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>

          <td style={{ verticalAlign: "top" }}>
            36元
          </td>

          <td style={{ verticalAlign: "top" }}>
            100万Token
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-max-0902

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>

          <td style={{ verticalAlign: "top" }}>
            36元
          </td>

          <td style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-max

            > 当前能力等同于qwen3.7-max-2026-05-20

            > [Batch调用](/zh/model-studio/batch-interfaces-compatible-with-openai)半价

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>

          <td style={{ verticalAlign: "top" }}>
            36元
          </td>

          <td style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-max-2026-06-08
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>

          <td style={{ verticalAlign: "top" }}>
            36元
          </td>

          <td style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-max-2026-05-20
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>

          <td style={{ verticalAlign: "top" }}>
            36元
          </td>

          <td style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-max-preview

            > 当前能力等同于qwen3.7-max-2026-05-17
          </td>

          <td style={{ verticalAlign: "top" }}>
            仅思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>

          <td style={{ verticalAlign: "top" }}>
            36元
          </td>

          <td style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-max-2026-05-17
          </td>

          <td style={{ verticalAlign: "top" }}>
            仅思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>

          <td style={{ verticalAlign: "top" }}>
            36元
          </td>

          <td style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>
      </tbody>
    </table>

    ##### 更多模型 <span id="b6081e6455dlr" />

    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "16.666667%" }} /><col style={{ width: "16.666667%" }} /><col style={{ width: "16.666667%" }} /><col style={{ width: "16.666667%" }} /><col style={{ width: "16.666667%" }} /><col style={{ width: "16.666667%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>模式</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>单次请求的输入Token数</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入单价（每百万Token）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价（每百万Token）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56">（注）</a></p><p><sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>qwen-max</p></td><td style={{ verticalAlign: "top" }}><p>仅非思考模式</p></td><td style={{ verticalAlign: "top" }}><p>无阶梯计价</p></td><td style={{ verticalAlign: "top" }}><p>2.4元</p></td><td style={{ verticalAlign: "top" }}><p>9.6元</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr></tbody></table>
  </Tab>

  <Tab title="美国（弗吉尼亚）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "16.69%" }} />

        <col style={{ width: "16.69%" }} />

        <col style={{ width: "16.69%" }} />

        <col style={{ width: "16.69%" }} />

        <col style={{ width: "16.69%" }} />

        <col style={{ width: "16.55%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>模式</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>单次请求的输入Token数</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价（每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价（每百万Token）</strong>

            > <strong>思维链+回答</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen4-max

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            10元
          </td>

          <td style={{ verticalAlign: "top" }}>
            30元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen4-max

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            弗吉尼亚
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            10.938元
          </td>

          <td style={{ verticalAlign: "top" }}>
            32.813元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-max

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>

          <td style={{ verticalAlign: "top" }}>
            36元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-max

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            美国
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            14.988元
          </td>

          <td style={{ verticalAlign: "top" }}>
            44.965元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-max-0902

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>

          <td style={{ verticalAlign: "top" }}>
            36元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-max

            > 当前能力等同于qwen3.7-max-2026-05-20

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>

          <td style={{ verticalAlign: "top" }}>
            36元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-max

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            美国
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            18.736元
          </td>

          <td style={{ verticalAlign: "top" }}>
            56.207元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-max-2026-06-08
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>

          <td style={{ verticalAlign: "top" }}>
            36元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-max-2026-05-20
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>

          <td style={{ verticalAlign: "top" }}>
            36元
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "16.666667%" }} />

        <col style={{ width: "16.666667%" }} />

        <col style={{ width: "16.666667%" }} />

        <col style={{ width: "16.666667%" }} />

        <col style={{ width: "16.666667%" }} />

        <col style={{ width: "16.666667%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>模式</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>单次请求的输入Token数</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价（每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价（每百万Token）</strong>

            > <strong>思维链+回答</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen4-max

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            10.938元
          </td>

          <td style={{ verticalAlign: "top" }}>
            32.813元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen4-max

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            10元
          </td>

          <td style={{ verticalAlign: "top" }}>
            30元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-max

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            14.988元
          </td>

          <td style={{ verticalAlign: "top" }}>
            44.965元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-max-0902

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            14.988元
          </td>

          <td style={{ verticalAlign: "top" }}>
            44.965元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-max

            > 当前能力等同于qwen3.7-max-2026-05-20

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            18.736元
          </td>

          <td style={{ verticalAlign: "top" }}>
            56.207元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-max-2026-06-08
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            18.736元
          </td>

          <td style={{ verticalAlign: "top" }}>
            56.207元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-max-2026-05-20
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            18.736元
          </td>

          <td style={{ verticalAlign: "top" }}>
            56.207元
          </td>
        </tr>
      </tbody>
    </table>

    ##### 更多模型 <span id="daed670d87gnw" />

    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "16.666667%" }} />

        <col style={{ width: "16.666667%" }} />

        <col style={{ width: "16.666667%" }} />

        <col style={{ width: "16.666667%" }} />

        <col style={{ width: "16.666667%" }} />

        <col style={{ width: "16.666667%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>模式</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>单次请求的输入Token数</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价（每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价（每百万Token）</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-max

            > [Batch调用](/zh/model-studio/batch-interfaces-compatible-with-openai)半价
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            仅非思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            无阶梯计价
          </td>

          <td style={{ verticalAlign: "top" }}>
            11.743元
          </td>

          <td style={{ verticalAlign: "top" }}>
            46.971元
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="德国（法兰克福）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "16.666667%" }} />

        <col style={{ width: "16.666667%" }} />

        <col style={{ width: "16.666667%" }} />

        <col style={{ width: "16.666667%" }} />

        <col style={{ width: "16.666667%" }} />

        <col style={{ width: "16.666667%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>模式</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>单次请求的输入Token数</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价（每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价（每百万Token）</strong>

            > <strong>思维链+回答</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen4-max

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            10元
          </td>

          <td style={{ verticalAlign: "top" }}>
            30元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-max

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>

          <td style={{ verticalAlign: "top" }}>
            36元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-max-0902

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>

          <td style={{ verticalAlign: "top" }}>
            36元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-max

            > 当前能力等同于qwen3.7-max-2026-05-20

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>

          <td style={{ verticalAlign: "top" }}>
            36元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-max-2026-06-08
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>

          <td style={{ verticalAlign: "top" }}>
            36元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-max-2026-05-20
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>

          <td style={{ verticalAlign: "top" }}>
            36元
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="日本（东京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "16.666667%" }} />

        <col style={{ width: "16.666667%" }} />

        <col style={{ width: "16.666667%" }} />

        <col style={{ width: "16.666667%" }} />

        <col style={{ width: "16.666667%" }} />

        <col style={{ width: "16.666667%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>模式</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>单次请求的输入Token数</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价（每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价（每百万Token）</strong>

            > <strong>思维链+回答</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen4-max

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            10元
          </td>

          <td style={{ verticalAlign: "top" }}>
            30元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-max

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>

          <td style={{ verticalAlign: "top" }}>
            36元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-max-0902

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>

          <td style={{ verticalAlign: "top" }}>
            36元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-max

            > 当前能力等同于qwen3.7-max-2026-05-20

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>

          <td style={{ verticalAlign: "top" }}>
            36元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-max-2026-05-20

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>

          <td style={{ verticalAlign: "top" }}>
            36元
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="中国香港">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "16.69%" }} />

        <col style={{ width: "16.69%" }} />

        <col style={{ width: "16.69%" }} />

        <col style={{ width: "16.69%" }} />

        <col style={{ width: "16.69%" }} />

        <col style={{ width: "16.55%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>模式</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>单次请求的输入Token数</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价（每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价（每百万Token）</strong>

            > <strong>思维链+回答</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen4-max

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            10元
          </td>

          <td style={{ verticalAlign: "top" }}>
            30元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-max

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>

          <td style={{ verticalAlign: "top" }}>
            36元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-max-0902

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>

          <td style={{ verticalAlign: "top" }}>
            36元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-max

            > 当前能力等同于qwen3.7-max-2026-05-20

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>

          <td style={{ verticalAlign: "top" }}>
            36元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-max-2026-06-08
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>

          <td style={{ verticalAlign: "top" }}>
            36元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-max-2026-05-20
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>

          <td style={{ verticalAlign: "top" }}>
            36元
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

### 千问Plus <span id="baa85ffef6dyz" />

计费规则：按输入Token和输出Token计费。

影响计费的因素：若模型支持[Batch调用](https://help.aliyun.com/zh/model-studio/batch-interfaces-compatible-with-openai)，其输入和输出Token单价均按实时推理价格的50%计费。

<Note>
  - 以下模型仅在华北2（北京）地域下有免费额度，其他地域均无免费额度。
  - 表中标注的限时折扣仅供参考，实际折扣以账单为准。
</Note>

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.64%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>单次请求的输入Token范围</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>输入单价（每百万Token）</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>输出单价（每百万Token）</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>免费额度</strong>[（注）](/zh/model-studio/new-free-quota#977b13081ab56)

            <sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>非思考模式</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>思考模式（思维链+回答）</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            qwen3.7-plus

            > 当前能力等同于qwen3.7-plus-2026-05-26

            > [Batch调用](/zh/model-studio/batch-interfaces-compatible-with-openai)半价

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            原价2元<strong>（限时8折）</strong>
          </td>

          <td style={{ verticalAlign: "top" }}>
            原价8元<strong>（限时8折）</strong>
          </td>

          <td style={{ verticalAlign: "top" }}>
            原价8元<strong>（限时8折）</strong>
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            原价6元<strong>（限时8折）</strong>
          </td>

          <td style={{ verticalAlign: "top" }}>
            原价24元<strong>（限时8折）</strong>
          </td>

          <td style={{ verticalAlign: "top" }}>
            原价24元<strong>（限时8折）</strong>
          </td>
        </tr>

        <tr>
          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            qwen3.7-plus-2026-05-26

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            8元
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            6元
          </td>

          <td style={{ verticalAlign: "top" }}>
            24元
          </td>

          <td style={{ verticalAlign: "top" }}>
            24元
          </td>
        </tr>

        <tr>
          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            qwen3.6-plus

            > 当前能力等同于qwen3.6-plus-2026-04-02
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            48元
          </td>

          <td style={{ verticalAlign: "top" }}>
            48元
          </td>
        </tr>

        <tr>
          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            qwen3.6-plus-2026-04-02
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            48元
          </td>

          <td style={{ verticalAlign: "top" }}>
            48元
          </td>
        </tr>

        <tr>
          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            qwen3.5-plus

            > 当前能力等同于qwen3.5-plus-2026-02-15
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤128K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            4.8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            4.8元
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            128K\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            4元
          </td>

          <td style={{ verticalAlign: "top" }}>
            24元
          </td>

          <td style={{ verticalAlign: "top" }}>
            24元
          </td>
        </tr>

        <tr>
          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            qwen3.5-plus-2026-04-20
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤128K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            4.8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            4.8元
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            128K\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            4元
          </td>

          <td style={{ verticalAlign: "top" }}>
            24元
          </td>

          <td style={{ verticalAlign: "top" }}>
            24元
          </td>
        </tr>

        <tr>
          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            qwen3.5-plus-2026-02-15
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤128K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            4.8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            4.8元
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            128K\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            4元
          </td>

          <td style={{ verticalAlign: "top" }}>
            24元
          </td>

          <td style={{ verticalAlign: "top" }}>
            24元
          </td>
        </tr>

        <tr>
          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            qwen-plus

            > 当前能力等同于qwen-plus-2025-12-01

            > [Batch调用](/zh/model-studio/batch-interfaces-compatible-with-openai)半价
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤128K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            8元
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            128K\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.4元
          </td>

          <td style={{ verticalAlign: "top" }}>
            20元
          </td>

          <td style={{ verticalAlign: "top" }}>
            24元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            4.8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            48元
          </td>

          <td style={{ verticalAlign: "top" }}>
            64元
          </td>
        </tr>

        <tr>
          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            qwen-plus-latest

            > [Batch调用](/zh/model-studio/batch-interfaces-compatible-with-openai)半价
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤128K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            8元
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            128K\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.4元
          </td>

          <td style={{ verticalAlign: "top" }}>
            20元
          </td>

          <td style={{ verticalAlign: "top" }}>
            24元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            4.8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            48元
          </td>

          <td style={{ verticalAlign: "top" }}>
            64元
          </td>
        </tr>

        <tr>
          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            qwen-plus-2025-12-01
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤128K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            8元
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            128K\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.4元
          </td>

          <td style={{ verticalAlign: "top" }}>
            20元
          </td>

          <td style={{ verticalAlign: "top" }}>
            24元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            4.8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            48元
          </td>

          <td style={{ verticalAlign: "top" }}>
            64元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-plus-2025-07-14
          </td>

          <td style={{ verticalAlign: "top" }}>
            无阶梯计价
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-plus-2025-04-28
          </td>

          <td style={{ verticalAlign: "top" }}>
            无阶梯计价
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>
      </tbody>
    </table>

    ##### 更多模型 <span id="da994de49eky6" />

    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "19.98%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>单次请求的输入Token范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入单价（每百万Token）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价（每百万Token）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56">（注）</a></p><p><sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>qwen-plus-2025-01-25</p></td><td style={{ verticalAlign: "top" }}><p>无阶梯计价</p></td><td style={{ verticalAlign: "top" }}><p>0.8元</p></td><td style={{ verticalAlign: "top" }}><p>2元</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-plus-2025-01-12</p></td><td style={{ verticalAlign: "top" }}><p>无阶梯计价</p></td><td style={{ verticalAlign: "top" }}><p>0.8元</p></td><td style={{ verticalAlign: "top" }}><p>2元</p></td><td style={{ verticalAlign: "top" }}><p>100万Token</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-plus-2024-12-20</p></td><td style={{ verticalAlign: "top" }}><p>无阶梯计价</p></td><td style={{ verticalAlign: "top" }}><p>0.8元</p></td><td style={{ verticalAlign: "top" }}><p>2元</p></td><td style={{ verticalAlign: "top" }}><p>100万Token</p></td></tr></tbody></table>
  </Tab>

  <Tab title="美国（弗吉尼亚）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.65%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>单次请求的输入Token范围</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>输入单价 （每百万Token）</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>输出单价 （每百万Token）</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>非思考模式</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>思考模式（思维链+回答）</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            qwen3.7-plus

            > 当前能力等同于qwen3.7-plus-2026-05-26

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            原价2元<strong>（限时8折）</strong>
          </td>

          <td style={{ verticalAlign: "top" }}>
            原价8元<strong>（限时8折）</strong>
          </td>

          <td style={{ verticalAlign: "top" }}>
            原价8元<strong>（限时8折）</strong>
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            原价6元<strong>（限时8折）</strong>
          </td>

          <td style={{ verticalAlign: "top" }}>
            原价24元<strong>（限时8折）</strong>
          </td>

          <td style={{ verticalAlign: "top" }}>
            原价24元<strong>（限时8折）</strong>
          </td>
        </tr>

        <tr>
          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            qwen3.7-plus

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            美国
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            原价2.998元<strong>（限时8折）</strong>
          </td>

          <td style={{ verticalAlign: "top" }}>
            原价11.991元<strong>（限时8折）</strong>
          </td>

          <td style={{ verticalAlign: "top" }}>
            原价11.991元<strong>（限时8折）</strong>
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            原价8.993元<strong>（限时8折）</strong>
          </td>

          <td style={{ verticalAlign: "top" }}>
            原价35.972元<strong>（限时8折）</strong>
          </td>

          <td style={{ verticalAlign: "top" }}>
            原价35.972元<strong>（限时8折）</strong>
          </td>
        </tr>

        <tr>
          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            qwen3.7-plus-2026-05-26

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            8元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            6元
          </td>

          <td style={{ verticalAlign: "top" }}>
            24元
          </td>

          <td style={{ verticalAlign: "top" }}>
            24元
          </td>
        </tr>

        <tr>
          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            qwen3.6-plus

            > 当前能力等同于qwen3.6-plus-2026-04-02
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            48元
          </td>

          <td style={{ verticalAlign: "top" }}>
            48元
          </td>
        </tr>

        <tr>
          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            qwen3.6-plus-2026-04-02
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            48元
          </td>

          <td style={{ verticalAlign: "top" }}>
            48元
          </td>
        </tr>

        <tr>
          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            qwen3.5-plus

            > 当前能力等同于qwen3.5-plus-2026-02-15
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤128K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            4.8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            4.8元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            128K\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            4元
          </td>

          <td style={{ verticalAlign: "top" }}>
            24元
          </td>

          <td style={{ verticalAlign: "top" }}>
            24元
          </td>
        </tr>

        <tr>
          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            qwen3.5-plus-2026-02-15
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤128K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            4.8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            4.8元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            128K\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            4元
          </td>

          <td style={{ verticalAlign: "top" }}>
            24元
          </td>

          <td style={{ verticalAlign: "top" }}>
            24元
          </td>
        </tr>

        <tr>
          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            qwen-plus

            > 当前能力等同于qwen-plus-2025-12-01
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤128K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            8元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            128K\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.4元
          </td>

          <td style={{ verticalAlign: "top" }}>
            20元
          </td>

          <td style={{ verticalAlign: "top" }}>
            24元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            4.8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            48元
          </td>

          <td style={{ verticalAlign: "top" }}>
            64元
          </td>
        </tr>

        <tr>
          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            qwen-plus

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            美国
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.936元
          </td>

          <td style={{ verticalAlign: "top" }}>
            8.807元
          </td>

          <td style={{ verticalAlign: "top" }}>
            29.357元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            8.807元
          </td>

          <td style={{ verticalAlign: "top" }}>
            26.421元
          </td>

          <td style={{ verticalAlign: "top" }}>
            88.071元
          </td>
        </tr>

        <tr>
          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            qwen-plus-2025-12-01
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤128K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            8元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            128K\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.4元
          </td>

          <td style={{ verticalAlign: "top" }}>
            20元
          </td>

          <td style={{ verticalAlign: "top" }}>
            24元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            4.8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            48元
          </td>

          <td style={{ verticalAlign: "top" }}>
            64元
          </td>
        </tr>

        <tr>
          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            qwen-plus-2025-12-01
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            美国
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.936元
          </td>

          <td style={{ verticalAlign: "top" }}>
            8.807元
          </td>

          <td style={{ verticalAlign: "top" }}>
            29.357元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            8.807元
          </td>

          <td style={{ verticalAlign: "top" }}>
            26.421元
          </td>

          <td style={{ verticalAlign: "top" }}>
            88.071元
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.65%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>单次请求的输入Token范围</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>输入单价 （每百万Token）</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>输出单价 （每百万Token）</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>非思考模式</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>思考模式（思维链+回答）</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            qwen3.7-plus

            > 当前能力等同于qwen3.7-plus-2026-05-26

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            原价2.998元<strong>（限时8折）</strong>
          </td>

          <td style={{ verticalAlign: "top" }}>
            原价11.991元<strong>（限时8折）</strong>
          </td>

          <td style={{ verticalAlign: "top" }}>
            原价11.991元<strong>（限时8折）</strong>
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            原价8.993元<strong>（限时8折）</strong>
          </td>

          <td style={{ verticalAlign: "top" }}>
            原价35.972元<strong>（限时8折）</strong>
          </td>

          <td style={{ verticalAlign: "top" }}>
            原价35.972元<strong>（限时8折）</strong>
          </td>
        </tr>

        <tr>
          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            qwen3.7-plus

            > 当前能力等同于qwen3.7-plus-2026-05-26

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            8元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            6元
          </td>

          <td style={{ verticalAlign: "top" }}>
            24元
          </td>

          <td style={{ verticalAlign: "top" }}>
            24元
          </td>
        </tr>

        <tr>
          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            qwen3.7-plus-2026-05-26

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.998元
          </td>

          <td style={{ verticalAlign: "top" }}>
            11.991元
          </td>

          <td style={{ verticalAlign: "top" }}>
            11.991元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            8.993元
          </td>

          <td style={{ verticalAlign: "top" }}>
            35.972元
          </td>

          <td style={{ verticalAlign: "top" }}>
            35.972元
          </td>
        </tr>

        <tr>
          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            qwen3.6-plus

            > 当前能力等同于qwen3.6-plus-2026-04-02
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            3.747元
          </td>

          <td style={{ verticalAlign: "top" }}>
            22.483元
          </td>

          <td style={{ verticalAlign: "top" }}>
            22.483元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            14.988元
          </td>

          <td style={{ verticalAlign: "top" }}>
            44.965元
          </td>

          <td style={{ verticalAlign: "top" }}>
            44.965元
          </td>
        </tr>

        <tr>
          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            qwen3.6-plus-2026-04-02
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            3.747元
          </td>

          <td style={{ verticalAlign: "top" }}>
            22.483元
          </td>

          <td style={{ verticalAlign: "top" }}>
            22.483元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            14.988元
          </td>

          <td style={{ verticalAlign: "top" }}>
            44.965元
          </td>

          <td style={{ verticalAlign: "top" }}>
            44.965元
          </td>
        </tr>

        <tr>
          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            qwen3.5-plus

            > 当前能力等同于qwen3.5-plus-2026-02-15
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.936元
          </td>

          <td style={{ verticalAlign: "top" }}>
            17.614元
          </td>

          <td style={{ verticalAlign: "top" }}>
            17.614元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            3.67元
          </td>

          <td style={{ verticalAlign: "top" }}>
            22.018元
          </td>

          <td style={{ verticalAlign: "top" }}>
            22.018元
          </td>
        </tr>

        <tr>
          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            qwen3.5-plus-2026-04-20
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.936元
          </td>

          <td style={{ verticalAlign: "top" }}>
            17.614元
          </td>

          <td style={{ verticalAlign: "top" }}>
            17.614元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            3.67元
          </td>

          <td style={{ verticalAlign: "top" }}>
            22.018元
          </td>

          <td style={{ verticalAlign: "top" }}>
            22.018元
          </td>
        </tr>

        <tr>
          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            qwen3.5-plus-2026-02-15
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.936元
          </td>

          <td style={{ verticalAlign: "top" }}>
            17.614元
          </td>

          <td style={{ verticalAlign: "top" }}>
            17.614元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            3.67元
          </td>

          <td style={{ verticalAlign: "top" }}>
            22.018元
          </td>

          <td style={{ verticalAlign: "top" }}>
            22.018元
          </td>
        </tr>

        <tr>
          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            qwen-plus

            > 当前能力等同于qwen-plus-2025-12-01
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.936元
          </td>

          <td style={{ verticalAlign: "top" }}>
            8.807元
          </td>

          <td style={{ verticalAlign: "top" }}>
            29.357元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            8.807元
          </td>

          <td style={{ verticalAlign: "top" }}>
            26.421元
          </td>

          <td style={{ verticalAlign: "top" }}>
            88.071元
          </td>
        </tr>

        <tr>
          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            qwen-plus-latest
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.936元
          </td>

          <td style={{ verticalAlign: "top" }}>
            8.807元
          </td>

          <td style={{ verticalAlign: "top" }}>
            29.357元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            8.807元
          </td>

          <td style={{ verticalAlign: "top" }}>
            26.421元
          </td>

          <td style={{ verticalAlign: "top" }}>
            88.071元
          </td>
        </tr>

        <tr>
          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            qwen-plus-2025-12-01
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.936元
          </td>

          <td style={{ verticalAlign: "top" }}>
            8.807元
          </td>

          <td style={{ verticalAlign: "top" }}>
            29.357元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            8.807元
          </td>

          <td style={{ verticalAlign: "top" }}>
            26.421元
          </td>

          <td style={{ verticalAlign: "top" }}>
            88.071元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-plus-2025-07-14
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            无阶梯计价
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.936元
          </td>

          <td style={{ verticalAlign: "top" }}>
            8.807元
          </td>

          <td style={{ verticalAlign: "top" }}>
            29.357元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-plus-2025-04-28
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            无阶梯计价
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.936元
          </td>

          <td style={{ verticalAlign: "top" }}>
            8.807元
          </td>

          <td style={{ verticalAlign: "top" }}>
            29.357元
          </td>
        </tr>
      </tbody>
    </table>

    ##### 更多模型 <span id="062fa750c1rwu" />

    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>单次请求的输入Token范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入单价 （每百万Token）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价 （每百万Token）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>qwen-plus-2025-01-25</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>无阶梯计价</p></td><td style={{ verticalAlign: "top" }}><p>2.936元</p></td><td style={{ verticalAlign: "top" }}><p>8.807元</p></td></tr></tbody></table>
  </Tab>

  <Tab title="德国（法兰克福）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.65%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>单次请求的输入Token范围</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>输入单价 （每百万Token）</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>输出单价 （每百万Token）</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>非思考模式</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>思考模式（思维链+回答）</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            qwen3.7-plus

            > 当前能力等同于qwen3.7-plus-2026-05-26

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            原价2元<strong>（限时8折）</strong>
          </td>

          <td style={{ verticalAlign: "top" }}>
            原价8元<strong>（限时8折）</strong>
          </td>

          <td style={{ verticalAlign: "top" }}>
            原价8元<strong>（限时8折）</strong>
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            原价6元<strong>（限时8折）</strong>
          </td>

          <td style={{ verticalAlign: "top" }}>
            原价24元<strong>（限时8折）</strong>
          </td>

          <td style={{ verticalAlign: "top" }}>
            原价24元<strong>（限时8折）</strong>
          </td>
        </tr>

        <tr>
          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            qwen3.7-plus-2026-05-26

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            8元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            6元
          </td>

          <td style={{ verticalAlign: "top" }}>
            24元
          </td>

          <td style={{ verticalAlign: "top" }}>
            24元
          </td>
        </tr>

        <tr>
          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            qwen3.6-plus

            > 当前能力等同于qwen3.6-plus-2026-04-02
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            48元
          </td>

          <td style={{ verticalAlign: "top" }}>
            48元
          </td>
        </tr>

        <tr>
          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            qwen3.6-plus-2026-04-02
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            48元
          </td>

          <td style={{ verticalAlign: "top" }}>
            48元
          </td>
        </tr>

        <tr>
          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            qwen3.5-plus

            > 当前能力等同于qwen3.5-plus-2026-02-15
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤128K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            4.8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            4.8元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            128K\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            4元
          </td>

          <td style={{ verticalAlign: "top" }}>
            24元
          </td>

          <td style={{ verticalAlign: "top" }}>
            24元
          </td>
        </tr>

        <tr>
          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            qwen3.5-plus-2026-02-15
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤128K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            4.8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            4.8元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            128K\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            4元
          </td>

          <td style={{ verticalAlign: "top" }}>
            24元
          </td>

          <td style={{ verticalAlign: "top" }}>
            24元
          </td>
        </tr>

        <tr>
          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            qwen-plus

            > 当前能力等同于qwen-plus-2025-12-01
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤128K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            8元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            128K\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.4元
          </td>

          <td style={{ verticalAlign: "top" }}>
            20元
          </td>

          <td style={{ verticalAlign: "top" }}>
            24元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            4.8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            48元
          </td>

          <td style={{ verticalAlign: "top" }}>
            64元
          </td>
        </tr>

        <tr>
          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            qwen-plus

            > 当前能力等同于qwen-plus-2025-12-01
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            欧盟
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.998元
          </td>

          <td style={{ verticalAlign: "top" }}>
            8.993元
          </td>

          <td style={{ verticalAlign: "top" }}>
            29.977元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            8.993元
          </td>

          <td style={{ verticalAlign: "top" }}>
            26.979元
          </td>

          <td style={{ verticalAlign: "top" }}>
            89.93元
          </td>
        </tr>

        <tr>
          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            qwen-plus-2025-12-01
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤128K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            8元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            128K\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.4元
          </td>

          <td style={{ verticalAlign: "top" }}>
            20元
          </td>

          <td style={{ verticalAlign: "top" }}>
            24元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            4.8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            48元
          </td>

          <td style={{ verticalAlign: "top" }}>
            64元
          </td>
        </tr>

        <tr>
          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            qwen-plus-2025-12-01
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            欧盟
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.998元
          </td>

          <td style={{ verticalAlign: "top" }}>
            8.993元
          </td>

          <td style={{ verticalAlign: "top" }}>
            29.977元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            8.993元
          </td>

          <td style={{ verticalAlign: "top" }}>
            26.979元
          </td>

          <td style={{ verticalAlign: "top" }}>
            89.93元
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="日本（东京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "16.65%" }} />

        <col style={{ width: "16.65%" }} />

        <col style={{ width: "16.65%" }} />

        <col style={{ width: "16.65%" }} />

        <col style={{ width: "16.65%" }} />

        <col style={{ width: "16.75%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>单次请求的输入Token范围</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>输入单价 （每百万Token）</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>输出单价 （每百万Token）</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>非思考模式</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>思考模式（思维链+回答）</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            qwen3.7-plus

            > 当前能力等同于qwen3.7-plus-2026-05-26

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            日本
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            原价2.998元<strong>（限时8折）</strong>
          </td>

          <td style={{ verticalAlign: "top" }}>
            原价11.991元<strong>（限时8折）</strong>
          </td>

          <td style={{ verticalAlign: "top" }}>
            原价11.991元<strong>（限时8折）</strong>
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            原价8.993元<strong>（限时8折）</strong>
          </td>

          <td style={{ verticalAlign: "top" }}>
            原价35.972元<strong>（限时8折）</strong>
          </td>

          <td style={{ verticalAlign: "top" }}>
            原价35.972元<strong>（限时8折）</strong>
          </td>
        </tr>

        <tr>
          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            qwen3.7-plus-2026-05-26

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            日本
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.998元
          </td>

          <td style={{ verticalAlign: "top" }}>
            11.991元
          </td>

          <td style={{ verticalAlign: "top" }}>
            11.991元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            8.993元
          </td>

          <td style={{ verticalAlign: "top" }}>
            35.972元
          </td>

          <td style={{ verticalAlign: "top" }}>
            35.972元
          </td>
        </tr>

        <tr>
          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            qwen3.7-plus

            > 当前能力等同于qwen3.7-plus-2026-05-26

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            原价2元<strong>（限时8折）</strong>
          </td>

          <td style={{ verticalAlign: "top" }}>
            原价8元<strong>（限时8折）</strong>
          </td>

          <td style={{ verticalAlign: "top" }}>
            原价8元<strong>（限时8折）</strong>
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            原价6元<strong>（限时8折）</strong>
          </td>

          <td style={{ verticalAlign: "top" }}>
            原价24元<strong>（限时8折）</strong>
          </td>

          <td style={{ verticalAlign: "top" }}>
            原价24元<strong>（限时8折）</strong>
          </td>
        </tr>

        <tr>
          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            qwen3.7-plus-2026-05-26

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            8元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            6元
          </td>

          <td style={{ verticalAlign: "top" }}>
            24元
          </td>

          <td style={{ verticalAlign: "top" }}>
            24元
          </td>
        </tr>

        <tr>
          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            qwen3.6-plus

            > 当前能力等同于qwen3.6-plus-2026-04-02

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            48元
          </td>

          <td style={{ verticalAlign: "top" }}>
            48元
          </td>
        </tr>

        <tr>
          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            qwen3.6-plus-2026-04-02
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            48元
          </td>

          <td style={{ verticalAlign: "top" }}>
            48元
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="中国香港">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.65%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>单次请求的输入Token范围</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>输入单价 （每百万Token）</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>输出单价 （每百万Token）</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>非思考模式</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>思考模式（思维链+回答）</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            qwen3.7-plus

            > 当前能力等同于qwen3.7-plus-2026-05-26

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            原价2元<strong>（限时8折）</strong>
          </td>

          <td style={{ verticalAlign: "top" }}>
            原价8元<strong>（限时8折）</strong>
          </td>

          <td style={{ verticalAlign: "top" }}>
            原价8元<strong>（限时8折）</strong>
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            原价6元<strong>（限时8折）</strong>
          </td>

          <td style={{ verticalAlign: "top" }}>
            原价24元<strong>（限时8折）</strong>
          </td>

          <td style={{ verticalAlign: "top" }}>
            原价24元<strong>（限时8折）</strong>
          </td>
        </tr>

        <tr>
          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            qwen3.7-plus-2026-05-26

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            8元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            6元
          </td>

          <td style={{ verticalAlign: "top" }}>
            24元
          </td>

          <td style={{ verticalAlign: "top" }}>
            24元
          </td>
        </tr>

        <tr>
          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            qwen3.6-plus

            > 当前能力等同于qwen3.6-plus-2026-04-02
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            48元
          </td>

          <td style={{ verticalAlign: "top" }}>
            48元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-plus

            > 当前能力等同于qwen-plus-2025-12-01
          </td>

          <td style={{ verticalAlign: "top" }}>
            中国香港
          </td>

          <td style={{ verticalAlign: "top" }}>
            不区分阶梯
          </td>

          <td style={{ verticalAlign: "top" }}>
            8.75元
          </td>

          <td style={{ verticalAlign: "top" }}>
            26.25元
          </td>

          <td style={{ verticalAlign: "top" }}>
            87.501元
          </td>
        </tr>

        <tr>
          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            qwen-plus-2025-12-01
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            中国香港
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.917元
          </td>

          <td style={{ verticalAlign: "top" }}>
            8.75元
          </td>

          <td style={{ verticalAlign: "top" }}>
            29.167元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            8.75元
          </td>

          <td style={{ verticalAlign: "top" }}>
            26.25元
          </td>

          <td style={{ verticalAlign: "top" }}>
            87.501元
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

### 千问Flash <span id="13ff05e329blt" />

计费规则：按输入Token和输出Token计费。

影响计费的因素：若模型支持[Batch调用](https://help.aliyun.com/zh/model-studio/batch-interfaces-compatible-with-openai)，其输入和输出Token单价均按实时推理价格的50%计费；若模型支持[上下文缓存](context-cache.md)，仅输入Token享有折扣。两者不能同时生效。

<Note>
  以下模型仅在华北2（北京）地域下有免费额度，其他地域均无免费额度。
</Note>

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "16.7%" }} />

        <col style={{ width: "16.7%" }} />

        <col style={{ width: "16.7%" }} />

        <col style={{ width: "16.7%" }} />

        <col style={{ width: "16.7%" }} />

        <col style={{ width: "16.5%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>模式</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>单次请求的输入Token数</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价（每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价（每百万Token）</strong>

            > <strong>思维链+回答</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>免费额度</strong>[（注）](/zh/model-studio/new-free-quota#977b13081ab56)

            <sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-flash

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.7元
          </td>

          <td style={{ verticalAlign: "top" }}>
            100万Token
          </td>
        </tr>

        <tr>
          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            qwen3.7-flash

            > 当前能力等同于qwen3.7-flash-2026-07-15

            > [Batch调用](/zh/model-studio/batch-interfaces-compatible-with-openai)半价

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤32K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.8元
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            32K\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.6元
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.4元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            4.8元
          </td>
        </tr>

        <tr>
          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            qwen3.7-flash-2026-07-15
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤32K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.8元
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            32K\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.6元
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.4元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            4.8元
          </td>
        </tr>

        <tr>
          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            qwen3.6-flash

            > 当前能力等同于qwen3.6-flash-2026-04-16

            > [Batch调用](/zh/model-studio/batch-interfaces-compatible-with-openai)半价

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            7.2元
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            4.8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            28.8元
          </td>
        </tr>

        <tr>
          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            qwen3.6-flash-2026-04-16
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            7.2元
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            4.8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            28.8元
          </td>
        </tr>

        <tr>
          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            qwen3.5-flash

            > 当前能力等同于qwen3.5-flash-2026-02-23

            > [Batch调用](/zh/model-studio/batch-interfaces-compatible-with-openai)半价

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤128K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            2元
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            128K\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            8元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>
        </tr>

        <tr>
          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            qwen3.5-flash-2026-02-23
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤128K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            2元
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            128K\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            8元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>
        </tr>

        <tr>
          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            qwen-flash

            > 当前能力等同于qwen-flash-2025-07-28

            > [Batch调用](/zh/model-studio/batch-interfaces-compatible-with-openai)半价

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤128K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.15元
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.5元
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            128K\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.6元
          </td>

          <td style={{ verticalAlign: "top" }}>
            6元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>
        </tr>

        <tr>
          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            qwen-flash-2025-07-28
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤128K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.15元
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.5元
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            128K\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.6元
          </td>

          <td style={{ verticalAlign: "top" }}>
            6元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="美国（弗吉尼亚）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.65%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>模式</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>单次请求的输入Token数</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价（每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价（每百万Token）</strong>

            > <strong>思维链+回答</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-flash

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.7元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-flash

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            美国
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.094元
          </td>

          <td style={{ verticalAlign: "top" }}>
            3.427元
          </td>
        </tr>

        <tr>
          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            qwen3.7-flash

            > 当前能力等同于qwen3.7-flash-2026-07-15

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤32K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.8元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            32K\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.6元
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.4元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            4.8元
          </td>
        </tr>

        <tr>
          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            qwen3.7-flash

            > 当前能力等同于qwen3.7-flash-2026-07-15

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            美国
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤32K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.225元
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.974元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            32K\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.749元
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.998元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.499元
          </td>

          <td style={{ verticalAlign: "top" }}>
            5.995元
          </td>
        </tr>

        <tr>
          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            qwen3.6-flash

            > 当前能力等同于qwen3.6-flash-2026-04-16

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            7.2元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            4.8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            28.8元
          </td>
        </tr>

        <tr>
          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            qwen3.6-flash-2026-04-16
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            7.2元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            4.8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            28.8元
          </td>
        </tr>

        <tr>
          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            qwen3.6-flash
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            美国
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.874元
          </td>

          <td style={{ verticalAlign: "top" }}>
            11.241元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            7.494元
          </td>

          <td style={{ verticalAlign: "top" }}>
            29.977元
          </td>
        </tr>

        <tr>
          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            qwen3.5-flash

            > 当前能力等同于qwen3.5-flash-2026-02-23

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤128K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            2元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            128K\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            8元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>
        </tr>

        <tr>
          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            qwen3.5-flash-2026-02-23
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤128K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            2元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            128K\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            8元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>
        </tr>

        <tr>
          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            qwen-flash

            > 当前能力等同于qwen-flash-2025-07-28

            > [Batch调用](/zh/model-studio/batch-interfaces-compatible-with-openai)半价

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤128K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.15元
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.5元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            128K\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.6元
          </td>

          <td style={{ verticalAlign: "top" }}>
            6元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>
        </tr>

        <tr>
          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            qwen-flash

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            美国
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.367元
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.936元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.835元
          </td>

          <td style={{ verticalAlign: "top" }}>
            14.678元
          </td>
        </tr>

        <tr>
          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            qwen-flash-2025-07-28
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤128K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.15元
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.5元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            128K\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.6元
          </td>

          <td style={{ verticalAlign: "top" }}>
            6元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>
        </tr>

        <tr>
          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            qwen-flash-2025-07-28
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            美国
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.367元
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.936元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.835元
          </td>

          <td style={{ verticalAlign: "top" }}>
            14.678元
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "16.69%" }} />

        <col style={{ width: "16.69%" }} />

        <col style={{ width: "16.69%" }} />

        <col style={{ width: "16.69%" }} />

        <col style={{ width: "16.69%" }} />

        <col style={{ width: "16.55%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>模式</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>单次请求的输入Token数</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价（每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价（每百万Token）</strong>

            > <strong>思维链+回答</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-flash

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.094元
          </td>

          <td style={{ verticalAlign: "top" }}>
            3.427元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-flash

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.7元
          </td>
        </tr>

        <tr>
          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            qwen3.7-flash

            > 当前能力等同于qwen3.7-flash-2026-07-15

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤32K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.225元
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.974元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            32K\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.749元
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.998元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.499元
          </td>

          <td style={{ verticalAlign: "top" }}>
            5.995元
          </td>
        </tr>

        <tr>
          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            qwen3.7-flash-2026-07-15
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤32K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.225元
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.974元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            32K\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.749元
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.998元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.499元
          </td>

          <td style={{ verticalAlign: "top" }}>
            5.995元
          </td>
        </tr>

        <tr>
          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            qwen3.6-flash

            > 当前能力等同于qwen3.6-flash-2026-04-16

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.87355元
          </td>

          <td style={{ verticalAlign: "top" }}>
            7.2元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            7.4942元
          </td>

          <td style={{ verticalAlign: "top" }}>
            29.9768元
          </td>
        </tr>

        <tr>
          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            qwen3.6-flash-2026-04-16
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.87355元
          </td>

          <td style={{ verticalAlign: "top" }}>
            11.2413元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            7.4942元
          </td>

          <td style={{ verticalAlign: "top" }}>
            29.9768元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-flash

            > 当前能力等同于qwen3.5-flash-2026-02-23

            > [Batch调用](/zh/model-studio/batch-interfaces-compatible-with-openai)半价

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.734元
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.936元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-flash-2026-02-23
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.734元
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.936元
          </td>
        </tr>

        <tr>
          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            qwen-flash

            > 当前能力等同于qwen-flash-2025-07-28

            > [Batch调用](/zh/model-studio/batch-interfaces-compatible-with-openai)半价

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.367元
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.936元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.835元
          </td>

          <td style={{ verticalAlign: "top" }}>
            14.678元
          </td>
        </tr>

        <tr>
          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            qwen-flash-2025-07-28
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.367元
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.936元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.835元
          </td>

          <td style={{ verticalAlign: "top" }}>
            14.678元
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="德国（法兰克福）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.65%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>模式</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>单次请求的输入Token数</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价（每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价（每百万Token）</strong>

            > <strong>思维链+回答</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-flash

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            欧盟
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.094元
          </td>

          <td style={{ verticalAlign: "top" }}>
            3.427元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-flash

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.7元
          </td>
        </tr>

        <tr>
          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            qwen3.7-flash

            > 当前能力等同于qwen3.7-flash-2026-07-15

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤32K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.8元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            32K\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.6元
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.4元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            4.8元
          </td>
        </tr>

        <tr>
          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            qwen3.7-flash-2026-07-15
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤32K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.8元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            32K\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.6元
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.4元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            4.8元
          </td>
        </tr>

        <tr>
          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            qwen3.6-flash

            > 当前能力等同于qwen3.6-flash-2026-04-16

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            7.2元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            4.8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            28.8元
          </td>
        </tr>

        <tr>
          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            qwen3.6-flash-2026-04-16
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            7.2元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            4.8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            28.8元
          </td>
        </tr>

        <tr>
          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            qwen3.5-flash

            > 当前能力等同于qwen3.5-flash-2026-02-23

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤128K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            2元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            128K\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            8元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-flash

            > 当前能力等同于qwen3.5-flash-2026-02-23
          </td>

          <td style={{ verticalAlign: "top" }}>
            欧盟
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.749元
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.998元
          </td>
        </tr>

        <tr>
          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            qwen3.5-flash-2026-02-23
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤128K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            2元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            128K\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            8元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-flash-2026-02-23
          </td>

          <td style={{ verticalAlign: "top" }}>
            欧盟
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.749元
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.998元
          </td>
        </tr>

        <tr>
          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            qwen-flash

            > 当前能力等同于qwen-flash-2025-07-28

            > [Batch调用](/zh/model-studio/batch-interfaces-compatible-with-openai)半价

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤128K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.15元
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.5元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            128K\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.6元
          </td>

          <td style={{ verticalAlign: "top" }}>
            6元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>
        </tr>

        <tr>
          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            qwen-flash-2025-07-28
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤128K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.15元
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.5元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            128K\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.6元
          </td>

          <td style={{ verticalAlign: "top" }}>
            6元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="日本（东京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "16.65%" }} />

        <col style={{ width: "16.65%" }} />

        <col style={{ width: "16.65%" }} />

        <col style={{ width: "16.65%" }} />

        <col style={{ width: "16.65%" }} />

        <col style={{ width: "16.75%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>模式</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>单次请求的输入Token数</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价（每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价（每百万Token）</strong>

            > <strong>思维链+回答</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-flash

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.7元
          </td>
        </tr>

        <tr>
          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            qwen3.7-flash

            > 当前能力等同于qwen3.7-flash-2026-07-15

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤32K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.8元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            32K\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.6元
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.4元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            4.8元
          </td>
        </tr>

        <tr>
          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            qwen3.7-flash-2026-07-15
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤32K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.8元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            32K\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.6元
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.4元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            4.8元
          </td>
        </tr>

        <tr>
          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            qwen3.6-flash

            > 当前能力等同于qwen3.6-flash-2026-04-16

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            7.2元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            4.8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            28.8元
          </td>
        </tr>

        <tr>
          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            qwen3.6-flash-2026-04-16
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            7.2元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            4.8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            28.8元
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="中国香港">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.65%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>模式</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>单次请求的输入Token数</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价（每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价（每百万Token）</strong>

            > <strong>思维链+回答</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-flash

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            中国香港
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.094元
          </td>

          <td style={{ verticalAlign: "top" }}>
            3.427元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-flash

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.7元
          </td>
        </tr>

        <tr>
          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            qwen3.7-flash

            > 当前能力等同于qwen3.7-flash-2026-07-15

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤32K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.8元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            32K\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.6元
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.4元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            4.8元
          </td>
        </tr>

        <tr>
          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            qwen3.7-flash-2026-07-15
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤32K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.8元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            32K\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.6元
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.4元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            4.8元
          </td>
        </tr>

        <tr>
          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            qwen3.6-flash

            > 当前能力等同于qwen3.6-flash-2026-04-16

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            7.2元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            4.8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            28.8元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-flash

            > 当前能力等同于qwen3.5-flash-2026-02-23

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            中国香港
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.729元
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.917元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-flash-2026-02-23
          </td>

          <td style={{ verticalAlign: "top" }}>
            中国香港
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.729元
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.917元
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

### 千问Long <span id="e86562477acd4" />

计费规则：按输入Token和输出Token计费。

影响计费的因素：若模型支持[Batch调用](https://help.aliyun.com/zh/model-studio/batch-interfaces-compatible-with-openai)，其输入和输出Token单价均按实时推理价格的50%计费。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价（每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价（每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>免费额度</strong>[（注）](/zh/model-studio/new-free-quota#977b13081ab56)

            <sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-long

            > [Batch调用](/zh/model-studio/batch-interfaces-compatible-with-openai)半价
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.5元
          </td>

          <td style={{ verticalAlign: "top" }}>
            2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

### 千问Omni <span id="4c2e910ce4pcq" />

计费规则：按输入Token和输出Token计费。不同模态的Token计算规则请参见[计费与限流](https://help.aliyun.com/zh/model-studio/qwen-omni#a9018938d3niq)。

<Note>
  Qwen3.8-Omni、Qwen3.5-Omni 和 Qwen3-Omni 系列仅在华北2（北京）地域下有免费额度，其他地域均无免费额度。
</Note>

<Tabs>
  <Tab title="华北2（北京）">
| **模型 ID（Model ID）**  | **服务部署范围** | **输入单价（每百万Token）** | **缓存命中输入单价（每百万Token）** | **输出单价（每百万Token）** | **免费额度**[（注）](https://help.aliyun.com/zh/model-studio/new-free-quota#977b13081ab56)<br /><sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup> |
| -------------------- | ---------- | ------------------ | ---------------------- | ------------------ | --------------------------------------------------------------------------------------------------------------- |
| `qwen3.8-omni-flash` | 中国内地       | 0.8元               | 0.1元                   | 2.7元               | 100万Token                                                                                                       |

    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "16.7%" }} />

        <col style={{ width: "16.7%" }} />

        <col style={{ width: "16.7%" }} />

        <col style={{ width: "16.7%" }} />

        <col style={{ width: "16.7%" }} />

        <col style={{ width: "16.5%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>输入单价（每百万Token）</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>输出单价（每百万Token）</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>免费额度</strong>[（注）](/zh/model-studio/new-free-quota#977b13081ab56)

            <sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>文本/图片/视频</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>音频</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>文本</strong>

            > 多模态输入
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>文本+音频</strong>

            > 仅音频计费
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-omni-plus

            > 当前能力等同于qwen3.5-omni-plus-2026-03-15
          </td>

          <td style={{ verticalAlign: "top" }}>
            7元
          </td>

          <td style={{ verticalAlign: "top" }}>
            53元
          </td>

          <td style={{ verticalAlign: "top" }}>
            40元
          </td>

          <td style={{ verticalAlign: "top" }}>
            213元
          </td>

          <td style={{ verticalAlign: "top" }}>
            100万Token
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-omni-plus-2026-03-15
          </td>

          <td style={{ verticalAlign: "top" }}>
            7元
          </td>

          <td style={{ verticalAlign: "top" }}>
            53元
          </td>

          <td style={{ verticalAlign: "top" }}>
            40元
          </td>

          <td style={{ verticalAlign: "top" }}>
            213元
          </td>

          <td style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-omni-flash

            > 当前能力等同于qwen3.5-omni-flash-2026-03-15
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            18元
          </td>

          <td style={{ verticalAlign: "top" }}>
            13.3元
          </td>

          <td style={{ verticalAlign: "top" }}>
            72元
          </td>

          <td style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-omni-flash-2026-03-15
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            18元
          </td>

          <td style={{ verticalAlign: "top" }}>
            13.3元
          </td>

          <td style={{ verticalAlign: "top" }}>
            72元
          </td>

          <td style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>
      </tbody>
    </table>

    <Accordion title="更多模型">
      <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
        <colgroup>
          <col style={{ width: "11.13%" }} />

          <col style={{ width: "11.13%" }} />

          <col style={{ width: "11.13%" }} />

          <col style={{ width: "11.13%" }} />

          <col style={{ width: "11.13%" }} />

          <col style={{ width: "11.13%" }} />

          <col style={{ width: "11.13%" }} />

          <col style={{ width: "11.13%" }} />

          <col style={{ width: "10.96%" }} />
        </colgroup>

        <thead>
          <tr>
            <th rowSpan={2} style={{ verticalAlign: "top" }}>
              <strong>模型 ID（Model ID）</strong>
            </th>

            <th rowSpan={2} style={{ verticalAlign: "top" }}>
              <strong>模式</strong>
            </th>

            <th colSpan={3} style={{ verticalAlign: "top" }}>
              <strong>输入单价（每百万Token）</strong>
            </th>

            <th colSpan={3} style={{ verticalAlign: "top" }}>
              <strong>输出单价（每百万Token）</strong>
            </th>

            <th rowSpan={2} style={{ verticalAlign: "top" }}>
              <strong>免费额度</strong>[（注）](/zh/model-studio/new-free-quota#977b13081ab56)

              <sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup>
            </th>
          </tr>

          <tr>
            <th style={{ verticalAlign: "top" }}>
              <strong>文本</strong>
            </th>

            <th style={{ verticalAlign: "top" }}>
              <strong>音频</strong>
            </th>

            <th style={{ verticalAlign: "top" }}>
              <strong>图片/视频</strong>
            </th>

            <th style={{ verticalAlign: "top" }}>
              <strong>文本</strong>

              > 仅纯文本输入
            </th>

            <th style={{ verticalAlign: "top" }}>
              <strong>文本</strong>

              > 多模态输入
            </th>

            <th style={{ verticalAlign: "top" }}>
              <strong>文本+音频</strong>

              > 仅音频计费
            </th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td style={{ verticalAlign: "top" }}>
              qwen3-omni-flash
            </td>

            <td style={{ verticalAlign: "top" }}>
              非思考和思考模式
            </td>

            <td style={{ verticalAlign: "top" }}>
              1.8元
            </td>

            <td style={{ verticalAlign: "top" }}>
              15.8元
            </td>

            <td style={{ verticalAlign: "top" }}>
              3.3元
            </td>

            <td style={{ verticalAlign: "top" }}>
              6.9元
            </td>

            <td style={{ verticalAlign: "top" }}>
              12.7元
            </td>

            <td style={{ verticalAlign: "top" }}>
              62.6元
            </td>

            <td style={{ verticalAlign: "top" }}>
              <p>无</p>
            </td>
          </tr>
        </tbody>
      </table>
    </Accordion>
  </Tab>

  <Tab title="新加坡">
| **模型 ID（Model ID）**  | **服务部署范围** | **输入单价（每百万Token）** | **缓存命中输入单价（每百万Token）** | **输出单价（每百万Token）** |
| -------------------- | ---------- | ------------------ | ---------------------- | ------------------ |
| `qwen3.8-omni-flash` | 国际         | 1.094元             | 0.117元                 | 3.427元             |
| `qwen3.8-omni-flash` | 全球         | 0.8元               | 0.1元                   | 2.7元               |

    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "16.666667%" }} />

        <col style={{ width: "16.666667%" }} />

        <col style={{ width: "16.666667%" }} />

        <col style={{ width: "16.666667%" }} />

        <col style={{ width: "16.666667%" }} />

        <col style={{ width: "16.666667%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>输入单价（每百万Token）</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>输出单价（每百万Token）</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>文本/图片/视频</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>音频</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>文本</strong>

            > 多模态输入
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>文本+音频</strong>

            > 仅音频计费
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-omni-plus

            > 当前能力等同于qwen3.5-omni-plus-2026-03-15
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            10.49元
          </td>

          <td style={{ verticalAlign: "top" }}>
            82.44元
          </td>

          <td style={{ verticalAlign: "top" }}>
            62.2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            329.74元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-omni-plus-2026-03-15
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            10.49元
          </td>

          <td style={{ verticalAlign: "top" }}>
            82.44元
          </td>

          <td style={{ verticalAlign: "top" }}>
            62.2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            329.74元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-omni-flash

            > 当前能力等同于qwen3.5-omni-flash-2026-03-15
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            3元
          </td>

          <td style={{ verticalAlign: "top" }}>
            22.48元
          </td>

          <td style={{ verticalAlign: "top" }}>
            16.49元
          </td>

          <td style={{ verticalAlign: "top" }}>
            89.18元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-omni-flash-2026-03-15
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            3元
          </td>

          <td style={{ verticalAlign: "top" }}>
            22.48元
          </td>

          <td style={{ verticalAlign: "top" }}>
            16.49元
          </td>

          <td style={{ verticalAlign: "top" }}>
            89.18元
          </td>
        </tr>
      </tbody>
    </table>

    <Accordion title="更多模型">
      <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
        <colgroup>
          <col style={{ width: "11.111111%" }} />

          <col style={{ width: "11.111111%" }} />

          <col style={{ width: "11.111111%" }} />

          <col style={{ width: "11.111111%" }} />

          <col style={{ width: "11.111111%" }} />

          <col style={{ width: "11.111111%" }} />

          <col style={{ width: "11.111111%" }} />

          <col style={{ width: "11.111111%" }} />

          <col style={{ width: "11.111111%" }} />
        </colgroup>

        <thead>
          <tr>
            <th rowSpan={2} style={{ verticalAlign: "top" }}>
              <strong>模型 ID（Model ID）</strong>
            </th>

            <th rowSpan={2} style={{ verticalAlign: "top" }}>
              <strong>服务部署范围</strong>
            </th>

            <th rowSpan={2} style={{ verticalAlign: "top" }}>
              <strong>模式</strong>
            </th>

            <th colSpan={3} style={{ verticalAlign: "top" }}>
              <strong>输入单价（每百万Token）</strong>
            </th>

            <th colSpan={3} style={{ verticalAlign: "top" }}>
              <strong>输出单价（每百万Token）</strong>
            </th>
          </tr>

          <tr>
            <th style={{ verticalAlign: "top" }}>
              <strong>文本</strong>
            </th>

            <th style={{ verticalAlign: "top" }}>
              <strong>音频</strong>
            </th>

            <th style={{ verticalAlign: "top" }}>
              <strong>图片/视频</strong>
            </th>

            <th style={{ verticalAlign: "top" }}>
              <strong>文本</strong>

              > 仅纯文本输入
            </th>

            <th style={{ verticalAlign: "top" }}>
              <strong>文本</strong>

              > 多模态输入
            </th>

            <th style={{ verticalAlign: "top" }}>
              <strong>文本+音频</strong>

              > 仅音频计费
            </th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td style={{ verticalAlign: "top" }}>
              qwen3-omni-flash
            </td>

            <td style={{ verticalAlign: "top" }}>
              国际
            </td>

            <td style={{ verticalAlign: "top" }}>
              非思考和思考模式
            </td>

            <td style={{ verticalAlign: "top" }}>
              3.156元
            </td>

            <td style={{ verticalAlign: "top" }}>
              27.962元
            </td>

            <td style={{ verticalAlign: "top" }}>
              5.725元
            </td>

            <td style={{ verticalAlign: "top" }}>
              12.183元
            </td>

            <td style={{ verticalAlign: "top" }}>
              22.458元
            </td>

            <td style={{ verticalAlign: "top" }}>
              110.896元
            </td>
          </tr>
        </tbody>
      </table>
    </Accordion>
  </Tab>

  <Tab title="中国香港">
| **模型 ID（Model ID）**  | **服务部署范围** | **输入单价（每百万Token）** | **缓存命中输入单价（每百万Token）** | **输出单价（每百万Token）** |
| -------------------- | ---------- | ------------------ | ---------------------- | ------------------ |
| `qwen3.8-omni-flash` | 全球         | 0.8元               | 0.1元                   | 2.7元               |
  </Tab>

  <Tab title="日本（东京）">
| **模型 ID（Model ID）**  | **服务部署范围** | **输入单价（每百万Token）** | **缓存命中输入单价（每百万Token）** | **输出单价（每百万Token）** |
| -------------------- | ---------- | ------------------ | ---------------------- | ------------------ |
| `qwen3.8-omni-flash` | 全球         | 0.8元               | 0.1元                   | 2.7元               |
  </Tab>

  <Tab title="德国（法兰克福）">
| **模型 ID（Model ID）**  | **服务部署范围** | **输入单价（每百万Token）** | **缓存命中输入单价（每百万Token）** | **输出单价（每百万Token）** |
| -------------------- | ---------- | ------------------ | ---------------------- | ------------------ |
| `qwen3.8-omni-flash` | 全球         | 0.8元               | 0.1元                   | 2.7元               |
  </Tab>

  <Tab title="美国（弗吉尼亚）">
| **模型 ID（Model ID）**  | **服务部署范围** | **输入单价（每百万Token）** | **缓存命中输入单价（每百万Token）** | **输出单价（每百万Token）** |
| -------------------- | ---------- | ------------------ | ---------------------- | ------------------ |
| `qwen3.8-omni-flash` | 全球         | 0.8元               | 0.1元                   | 2.7元               |
  </Tab>
</Tabs>

### 千问Omni-Realtime <span id="a162110bff6c4" />

计费规则：按输入Token和输出Token计费。不同模态的Token计算规则请参见[计费与限流](https://help.aliyun.com/zh/model-studio/realtime#cb5caf6a0dg4k)。

输出语音时，Qwen3.8-Omni-Flash-Realtime 和 Qwen3.5-Omni-Realtime 系列模型的音频及对应文本分别按音频输出和文本输出单价计费。

<Note>
  表中标注的免费额度仅适用于华北2（北京）地域，其他地域均无免费额度。
</Note>

<Tabs>
  <Tab title="华北2（北京）">
    单价：元/百万 Token。

    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "13%" }} /><col style={{ width: "13%" }} /><col style={{ width: "13%" }} /><col style={{ width: "13%" }} /><col style={{ width: "23%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入：文本/图片/视频</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入：音频</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出：文本</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出：音频</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56">（注）</a></p><p><sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p><code>qwen3.8-omni-flash-realtime</code></p></td><td style={{ verticalAlign: "top" }}><p>1.5</p></td><td style={{ verticalAlign: "top" }}><p>6</p></td><td style={{ verticalAlign: "top" }}><p>4.5</p></td><td style={{ verticalAlign: "top" }}><p>12</p></td><td style={{ verticalAlign: "top" }}><p>100万Token</p></td></tr></tbody></table>

    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "16.666667%" }} />

        <col style={{ width: "16.666667%" }} />

        <col style={{ width: "16.666667%" }} />

        <col style={{ width: "16.666667%" }} />

        <col style={{ width: "16.666667%" }} />

        <col style={{ width: "16.666667%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>输入单价（每百万Token）</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>输出单价（每百万Token）</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>免费额度</strong>[（注）](/zh/model-studio/new-free-quota#977b13081ab56)

            <sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>文本/图片</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>音频</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>文本</strong>

            > 多模态输入
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>音频</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-omni-plus-realtime

            > 当前能力等同于qwen3.5-omni-plus-realtime-2026-03-15
          </td>

          <td style={{ verticalAlign: "top" }}>
            10元
          </td>

          <td style={{ verticalAlign: "top" }}>
            80元
          </td>

          <td style={{ verticalAlign: "top" }}>
            60元
          </td>

          <td style={{ verticalAlign: "top" }}>
            300元
          </td>

          <td style={{ verticalAlign: "top" }}>
            100万Token
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-omni-plus-realtime-2026-03-15
          </td>

          <td style={{ verticalAlign: "top" }}>
            10元
          </td>

          <td style={{ verticalAlign: "top" }}>
            80元
          </td>

          <td style={{ verticalAlign: "top" }}>
            60元
          </td>

          <td style={{ verticalAlign: "top" }}>
            300元
          </td>

          <td style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-omni-flash-realtime

            > 当前能力等同于qwen3.5-omni-flash-realtime-2026-03-15
          </td>

          <td style={{ verticalAlign: "top" }}>
            3.3元
          </td>

          <td style={{ verticalAlign: "top" }}>
            27元
          </td>

          <td style={{ verticalAlign: "top" }}>
            20元
          </td>

          <td style={{ verticalAlign: "top" }}>
            107元
          </td>

          <td style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-omni-flash-realtime-2026-03-15
          </td>

          <td style={{ verticalAlign: "top" }}>
            3.3元
          </td>

          <td style={{ verticalAlign: "top" }}>
            27元
          </td>

          <td style={{ verticalAlign: "top" }}>
            20元
          </td>

          <td style={{ verticalAlign: "top" }}>
            107元
          </td>

          <td style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>
      </tbody>
    </table>

    <Accordion title="更多模型">
      <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
        <colgroup>
          <col style={{ width: "12.5%" }} />

          <col style={{ width: "12.5%" }} />

          <col style={{ width: "12.5%" }} />

          <col style={{ width: "12.5%" }} />

          <col style={{ width: "12.5%" }} />

          <col style={{ width: "12.5%" }} />

          <col style={{ width: "12.5%" }} />

          <col style={{ width: "12.5%" }} />
        </colgroup>

        <thead>
          <tr>
            <th rowSpan={2} style={{ verticalAlign: "top" }}>
              <strong>模型 ID（Model ID）</strong>
            </th>

            <th colSpan={3} style={{ verticalAlign: "top" }}>
              <strong>输入单价（每百万Token）</strong>
            </th>

            <th colSpan={3} style={{ verticalAlign: "top" }}>
              <strong>输出单价（每百万Token）</strong>
            </th>

            <th rowSpan={2} style={{ verticalAlign: "top" }}>
              <strong>免费额度</strong>[（注）](/zh/model-studio/new-free-quota#977b13081ab56)

              <sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup>
            </th>
          </tr>

          <tr>
            <th style={{ verticalAlign: "top" }}>
              <strong>文本</strong>
            </th>

            <th style={{ verticalAlign: "top" }}>
              <strong>音频</strong>
            </th>

            <th style={{ verticalAlign: "top" }}>
              <strong>图片</strong>
            </th>

            <th style={{ verticalAlign: "top" }}>
              <strong>文本</strong>

              > 仅纯文本输入
            </th>

            <th style={{ verticalAlign: "top" }}>
              <strong>文本</strong>

              > 多模态输入
            </th>

            <th style={{ verticalAlign: "top" }}>
              <strong>文本+音频</strong>

              > 仅音频计费
            </th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td style={{ verticalAlign: "top" }}>
              qwen3-omni-flash-realtime-2025-09-15
            </td>

            <td style={{ verticalAlign: "top" }}>
              2.2元
            </td>

            <td style={{ verticalAlign: "top" }}>
              18.9元
            </td>

            <td style={{ verticalAlign: "top" }}>
              3.9元
            </td>

            <td style={{ verticalAlign: "top" }}>
              8.3元
            </td>

            <td style={{ verticalAlign: "top" }}>
              15.2元
            </td>

            <td style={{ verticalAlign: "top" }}>
              75.1元
            </td>

            <td style={{ verticalAlign: "top" }}>
              <p>无</p>
            </td>
          </tr>
        </tbody>
      </table>
    </Accordion>
  </Tab>

  <Tab title="新加坡">
    单价：元/百万 Token。

    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "32%" }} /><col style={{ width: "17%" }} /><col style={{ width: "17%" }} /><col style={{ width: "17%" }} /><col style={{ width: "17%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入：文本/图片/视频</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入：音频</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出：文本</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出：音频</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p><code>qwen3.8-omni-flash-realtime</code></p></td><td style={{ verticalAlign: "top" }}><p>1.677</p></td><td style={{ verticalAlign: "top" }}><p>6.781</p></td><td style={{ verticalAlign: "top" }}><p>5.104</p></td><td style={{ verticalAlign: "top" }}><p>13.636</p></td></tr></tbody></table>

    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "16.666667%" }} />

        <col style={{ width: "16.666667%" }} />

        <col style={{ width: "16.666667%" }} />

        <col style={{ width: "16.666667%" }} />

        <col style={{ width: "16.666667%" }} />

        <col style={{ width: "16.666667%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>输入单价（每百万Token）</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>输出单价（每百万Token）</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>文本/图片</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>音频</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>文本</strong>

            > 多模态输入
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>音频</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-omni-plus-realtime

            > 当前能力等同于qwen3.5-omni-plus-realtime-2026-03-15
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            15.74元
          </td>

          <td style={{ verticalAlign: "top" }}>
            123.65元
          </td>

          <td style={{ verticalAlign: "top" }}>
            92.93元
          </td>

          <td style={{ verticalAlign: "top" }}>
            464.64元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-omni-plus-realtime-2026-03-15
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            15.74元
          </td>

          <td style={{ verticalAlign: "top" }}>
            123.65元
          </td>

          <td style={{ verticalAlign: "top" }}>
            92.93元
          </td>

          <td style={{ verticalAlign: "top" }}>
            464.64元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-omni-flash-realtime

            > 当前能力等同于qwen3.5-omni-flash-realtime-2026-03-15
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            4.12元
          </td>

          <td style={{ verticalAlign: "top" }}>
            33.72元
          </td>

          <td style={{ verticalAlign: "top" }}>
            24.73元
          </td>

          <td style={{ verticalAlign: "top" }}>
            132.65元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-omni-flash-realtime-2026-03-15
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            4.12元
          </td>

          <td style={{ verticalAlign: "top" }}>
            33.72元
          </td>

          <td style={{ verticalAlign: "top" }}>
            24.73元
          </td>

          <td style={{ verticalAlign: "top" }}>
            132.65元
          </td>
        </tr>
      </tbody>
    </table>

    <Accordion title="更多模型">
      <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
        <colgroup>
          <col style={{ width: "12.5%" }} />

          <col style={{ width: "12.5%" }} />

          <col style={{ width: "12.5%" }} />

          <col style={{ width: "12.5%" }} />

          <col style={{ width: "12.5%" }} />

          <col style={{ width: "12.5%" }} />

          <col style={{ width: "12.5%" }} />

          <col style={{ width: "12.5%" }} />
        </colgroup>

        <thead>
          <tr>
            <th rowSpan={2} style={{ verticalAlign: "top" }}>
              <strong>模型 ID（Model ID）</strong>
            </th>

            <th rowSpan={2} style={{ verticalAlign: "top" }}>
              <strong>服务部署范围</strong>
            </th>

            <th colSpan={3} style={{ verticalAlign: "top" }}>
              <strong>输入单价（每百万Token）</strong>
            </th>

            <th colSpan={3} style={{ verticalAlign: "top" }}>
              <strong>输出单价（每百万Token）</strong>
            </th>
          </tr>

          <tr>
            <th style={{ verticalAlign: "top" }}>
              <strong>文本</strong>
            </th>

            <th style={{ verticalAlign: "top" }}>
              <strong>音频</strong>
            </th>

            <th style={{ verticalAlign: "top" }}>
              <strong>图片</strong>
            </th>

            <th style={{ verticalAlign: "top" }}>
              <strong>文本</strong>

              > 仅纯文本输入
            </th>

            <th style={{ verticalAlign: "top" }}>
              <strong>文本</strong>

              > 多模态输入
            </th>

            <th style={{ verticalAlign: "top" }}>
              <strong>文本+音频</strong>

              > 仅音频计费
            </th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td style={{ verticalAlign: "top" }}>
              qwen3-omni-flash-realtime-2025-09-15
            </td>

            <td style={{ verticalAlign: "top" }}>
              国际
            </td>

            <td style={{ verticalAlign: "top" }}>
              3.816元
            </td>

            <td style={{ verticalAlign: "top" }}>
              33.54元
            </td>

            <td style={{ verticalAlign: "top" }}>
              6.899元
            </td>

            <td style={{ verticalAlign: "top" }}>
              14.605元
            </td>

            <td style={{ verticalAlign: "top" }}>
              26.935元
            </td>

            <td style={{ verticalAlign: "top" }}>
              133.06元
            </td>
          </tr>
        </tbody>
      </table>
    </Accordion>
  </Tab>
</Tabs>

### 千问VL <span id="499d0324a8dex" />

计费规则：按输入Token和输出Token计费。

影响计费的因素：若模型支持[Batch调用](https://help.aliyun.com/zh/model-studio/batch-interfaces-compatible-with-openai)，其输入和输出Token单价均按实时推理价格的50%计费。

<Note>
  以下模型仅在华北2（北京）地域下有免费额度，其他地域均无免费额度。
</Note>

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "16.7%" }} />

        <col style={{ width: "16.7%" }} />

        <col style={{ width: "16.7%" }} />

        <col style={{ width: "16.7%" }} />

        <col style={{ width: "16.7%" }} />

        <col style={{ width: "16.5%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>模式</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>单次请求的输入Token数</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价（每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价（每百万Token）</strong>

            > <strong>思维链+回答</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>免费额度</strong>[（注）](/zh/model-studio/new-free-quota#977b13081ab56)

            <sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            qwen3-vl-plus

            > [Batch调用](/zh/model-studio/batch-interfaces-compatible-with-openai)半价

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤32K
          </td>

          <td style={{ verticalAlign: "top" }}>
            1元
          </td>

          <td style={{ verticalAlign: "top" }}>
            10元
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            100万Token
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            32K\<Token≤128K
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.5元
          </td>

          <td style={{ verticalAlign: "top" }}>
            15元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            128K\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            3元
          </td>

          <td style={{ verticalAlign: "top" }}>
            30元
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="美国（弗吉尼亚）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.65%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>模式</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>单次请求的输入Token数</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价（每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价（每百万Token）</strong>

            > <strong>思维链+回答</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            qwen3-vl-plus

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤32K
          </td>

          <td style={{ verticalAlign: "top" }}>
            1元
          </td>

          <td style={{ verticalAlign: "top" }}>
            10元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            32K\<Token≤128K
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.5元
          </td>

          <td style={{ verticalAlign: "top" }}>
            15元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            128K\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            3元
          </td>

          <td style={{ verticalAlign: "top" }}>
            30元
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.65%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>模式</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>单次请求的输入Token数</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价 （每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价 （每百万Token）</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            qwen3-vl-plus

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤32K
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.468元
          </td>

          <td style={{ verticalAlign: "top" }}>
            11.743元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            32K\<Token≤128K
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.202元
          </td>

          <td style={{ verticalAlign: "top" }}>
            17.614元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            128K\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            4.404元
          </td>

          <td style={{ verticalAlign: "top" }}>
            35.228元
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="德国（法兰克福）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.65%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>模式</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>单次请求的输入Token数</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价（每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价（每百万Token）</strong>

            > <strong>思维链+回答</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            qwen3-vl-plus

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤32K
          </td>

          <td style={{ verticalAlign: "top" }}>
            1元
          </td>

          <td style={{ verticalAlign: "top" }}>
            10元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            32K\<Token≤128K
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.5元
          </td>

          <td style={{ verticalAlign: "top" }}>
            15元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            128K\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            3元
          </td>

          <td style={{ verticalAlign: "top" }}>
            30元
          </td>
        </tr>

        <tr>
          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            qwen3-vl-plus
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            欧盟
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤32K
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.499元
          </td>

          <td style={{ verticalAlign: "top" }}>
            11.991元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            32K\<Token≤128K
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.248元
          </td>

          <td style={{ verticalAlign: "top" }}>
            17.986元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            128K\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            4.497元
          </td>

          <td style={{ verticalAlign: "top" }}>
            35.972元
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="中国香港">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.65%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>模式</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>单次请求的输入Token数</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价（每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价（每百万Token）</strong>

            > <strong>思维链+回答</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            qwen3-vl-plus

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            中国香港
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤32K
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.458元
          </td>

          <td style={{ verticalAlign: "top" }}>
            11.667元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            32K\<Token≤128K
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.188元
          </td>

          <td style={{ verticalAlign: "top" }}>
            17.5元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            128K\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            4.375元
          </td>

          <td style={{ verticalAlign: "top" }}>
            35元
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

### 千问OCR <span id="3a0aa78a679em" />

计费规则：按输入Token和输出Token计费。

影响计费的因素：若模型支持[Batch调用](https://help.aliyun.com/zh/model-studio/batch-interfaces-compatible-with-openai)，其输入和输出Token单价均按实时推理价格的50%计费。

<Note>
  以下模型仅在华北2（北京）地域下有免费额度，其他地域均无免费额度。
</Note>

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "25.05%" }} />

        <col style={{ width: "25.05%" }} />

        <col style={{ width: "25.05%" }} />

        <col style={{ width: "24.85%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价（每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价（每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>免费额度</strong>[（注）](/zh/model-studio/new-free-quota#977b13081ab56)

            <sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-ocr
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.5元
          </td>

          <td style={{ verticalAlign: "top" }}>
            2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            100万Token
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-vl-ocr

            > 当前能力等同于qwen-vl-ocr-2025-11-20

            > [Batch调用](/zh/model-studio/batch-interfaces-compatible-with-openai)半价
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.3元
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.5元
          </td>

          <td style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-vl-ocr-2025-11-20
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.3元
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.5元
          </td>

          <td style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-vl-ocr-2024-10-28
          </td>

          <td style={{ verticalAlign: "top" }}>
            5元
          </td>

          <td style={{ verticalAlign: "top" }}>
            5元
          </td>

          <td style={{ verticalAlign: "top" }}>
            100万Token
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="美国（弗吉尼亚）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价（每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价（每百万Token）</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-vl-ocr

            > 当前能力等同于qwen-vl-ocr-2025-11-20
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.3元
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.5元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-vl-ocr-2025-11-20
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.3元
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.5元
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价（每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价（每百万Token）</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-vl-ocr

            > 当前能力等同于qwen-vl-ocr-2025-11-20
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.514元
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.174元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-vl-ocr-2025-11-20
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.514元
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.174元
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="德国（法兰克福）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价（每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价（每百万Token）</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-vl-ocr

            > 当前能力等同于qwen-vl-ocr-2025-11-20
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.3元
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.5元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-vl-ocr-2025-11-20
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.3元
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.5元
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

### 千问Audio <span id="63387e4e29u5x" />

计费规则：按输入Token和输出Token计费。

音频Token计算规则：每一秒钟的音频对应25个Token。若音频时长不足1秒，则按25个Token计算。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "25.06%" }} />

        <col style={{ width: "25.06%" }} />

        <col style={{ width: "25.06%" }} />

        <col style={{ width: "24.82%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价（每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价（每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>免费额度</strong>[（注）](/zh/model-studio/new-free-quota#977b13081ab56)

            <sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-audio-turbo
          </td>

          <td colSpan={2} style={{ verticalAlign: "top" }}>
            目前仅供免费体验。

            > 免费额度用完后不可调用，推荐使用[全模态（Qwen-Omni）](/zh/model-studio/qwen-omni)作为替代模型
          </td>

          <td style={{ verticalAlign: "top" }}>
            10万Token
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-audio-turbo-latest
          </td>

          <td colSpan={2} style={{ verticalAlign: "top" }}>
            目前仅供免费体验。

            > 免费额度用完后不可调用，推荐使用[全模态（Qwen-Omni）](/zh/model-studio/qwen-omni)作为替代模型
          </td>

          <td style={{ verticalAlign: "top" }}>
            10万Token
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

### 千问Coder <span id="6b674d4daexdt" />

计费规则：按输入Token和输出Token计费。

影响计费的因素：若模型支持[上下文缓存](context-cache.md)，仅输入Token享有折扣。

<Note>
  以下模型所有地域均无免费额度。
</Note>

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "20.04%" }} />

        <col style={{ width: "20.04%" }} />

        <col style={{ width: "20.04%" }} />

        <col style={{ width: "20.04%" }} />

        <col style={{ width: "19.84%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>单次请求的输入Token数</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价（每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价（每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>免费额度</strong>[（注）](/zh/model-studio/new-free-quota#977b13081ab56)

            <sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td rowSpan={4} style={{ verticalAlign: "top" }}>
            qwen3-coder-flash

            > 当前能力等同于qwen3-coder-flash-2025-07-28
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤32K
          </td>

          <td style={{ verticalAlign: "top" }}>
            1元
          </td>

          <td style={{ verticalAlign: "top" }}>
            4元
          </td>

          <td rowSpan={4} style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            32K\<Token≤128K
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.5元
          </td>

          <td style={{ verticalAlign: "top" }}>
            6元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            128K\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.5元
          </td>

          <td style={{ verticalAlign: "top" }}>
            10元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            5元
          </td>

          <td style={{ verticalAlign: "top" }}>
            25元
          </td>
        </tr>

        <tr>
          <td rowSpan={4} style={{ verticalAlign: "top" }}>
            qwen3-coder-flash-2025-07-28
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤32K
          </td>

          <td style={{ verticalAlign: "top" }}>
            1元
          </td>

          <td style={{ verticalAlign: "top" }}>
            4元
          </td>

          <td rowSpan={4} style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            32K\<Token≤128K
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.5元
          </td>

          <td style={{ verticalAlign: "top" }}>
            6元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            128K\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.5元
          </td>

          <td style={{ verticalAlign: "top" }}>
            10元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            5元
          </td>

          <td style={{ verticalAlign: "top" }}>
            25元
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="美国（弗吉尼亚）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "20%" }} />

        <col style={{ width: "20%" }} />

        <col style={{ width: "20%" }} />

        <col style={{ width: "20%" }} />

        <col style={{ width: "20%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>单次请求的输入Token数</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价 （每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价 （每百万Token）</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td rowSpan={4} style={{ verticalAlign: "top" }}>
            qwen3-coder-flash

            > 当前能力等同于qwen3-coder-flash-2025-07-28
          </td>

          <td rowSpan={4} style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤32K
          </td>

          <td style={{ verticalAlign: "top" }}>
            1元
          </td>

          <td style={{ verticalAlign: "top" }}>
            4元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            32K\<Token≤128K
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.5元
          </td>

          <td style={{ verticalAlign: "top" }}>
            6元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            128K\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.5元
          </td>

          <td style={{ verticalAlign: "top" }}>
            10元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            5元
          </td>

          <td style={{ verticalAlign: "top" }}>
            25元
          </td>
        </tr>

        <tr>
          <td rowSpan={4} style={{ verticalAlign: "top" }}>
            qwen3-coder-flash-2025-07-28
          </td>

          <td rowSpan={4} style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤32K
          </td>

          <td style={{ verticalAlign: "top" }}>
            1元
          </td>

          <td style={{ verticalAlign: "top" }}>
            4元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            32K\<Token≤128K
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.5元
          </td>

          <td style={{ verticalAlign: "top" }}>
            6元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            128K\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.5元
          </td>

          <td style={{ verticalAlign: "top" }}>
            10元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            5元
          </td>

          <td style={{ verticalAlign: "top" }}>
            25元
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "20%" }} />

        <col style={{ width: "20%" }} />

        <col style={{ width: "20%" }} />

        <col style={{ width: "20%" }} />

        <col style={{ width: "20%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>单次请求的输入Token数</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价 （每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价 （每百万Token）</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td rowSpan={4} style={{ verticalAlign: "top" }}>
            qwen3-coder-flash

            > 当前能力等同于qwen3-coder-flash-2025-07-28
          </td>

          <td rowSpan={4} style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤32K
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.202元
          </td>

          <td style={{ verticalAlign: "top" }}>
            11.009元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            32K\<Token≤128K
          </td>

          <td style={{ verticalAlign: "top" }}>
            3.67元
          </td>

          <td style={{ verticalAlign: "top" }}>
            18.348元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            128K\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            5.871元
          </td>

          <td style={{ verticalAlign: "top" }}>
            29.357元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            11.743元
          </td>

          <td style={{ verticalAlign: "top" }}>
            70.457元
          </td>
        </tr>

        <tr>
          <td rowSpan={4} style={{ verticalAlign: "top" }}>
            qwen3-coder-flash-2025-07-28
          </td>

          <td rowSpan={4} style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤32K
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.202元
          </td>

          <td style={{ verticalAlign: "top" }}>
            11.009元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            32K\<Token≤128K
          </td>

          <td style={{ verticalAlign: "top" }}>
            3.67元
          </td>

          <td style={{ verticalAlign: "top" }}>
            18.348元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            128K\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            5.871元
          </td>

          <td style={{ verticalAlign: "top" }}>
            29.357元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            11.743元
          </td>

          <td style={{ verticalAlign: "top" }}>
            70.457元
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="德国（法兰克福）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "20%" }} />

        <col style={{ width: "20%" }} />

        <col style={{ width: "20%" }} />

        <col style={{ width: "20%" }} />

        <col style={{ width: "20%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>单次请求的输入Token数</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价 （每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价 （每百万Token）</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td rowSpan={4} style={{ verticalAlign: "top" }}>
            qwen3-coder-flash

            > 当前能力等同于qwen3-coder-flash-2025-07-28
          </td>

          <td rowSpan={4} style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤32K
          </td>

          <td style={{ verticalAlign: "top" }}>
            1元
          </td>

          <td style={{ verticalAlign: "top" }}>
            4元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            32K\<Token≤128K
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.5元
          </td>

          <td style={{ verticalAlign: "top" }}>
            6元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            128K\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.5元
          </td>

          <td style={{ verticalAlign: "top" }}>
            10元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            5元
          </td>

          <td style={{ verticalAlign: "top" }}>
            25元
          </td>
        </tr>

        <tr>
          <td rowSpan={4} style={{ verticalAlign: "top" }}>
            qwen3-coder-flash-2025-07-28
          </td>

          <td rowSpan={4} style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤32K
          </td>

          <td style={{ verticalAlign: "top" }}>
            1元
          </td>

          <td style={{ verticalAlign: "top" }}>
            4元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            32K\<Token≤128K
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.5元
          </td>

          <td style={{ verticalAlign: "top" }}>
            6元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            128K\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.5元
          </td>

          <td style={{ verticalAlign: "top" }}>
            10元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            5元
          </td>

          <td style={{ verticalAlign: "top" }}>
            25元
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

### Qwen-MT-Uni <span id="uni-pricing" />

计费规则：按 `input_tokens` 计费，按输入模态（文本/文档/图片/音频）分档计价，同步与异步价格一致。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "16%" }} /><col style={{ width: "12%" }} /><col style={{ width: "12%" }} /><col style={{ width: "12%" }} /><col style={{ width: "12%" }} /><col style={{ width: "36%" }} /></colgroup><thead><tr><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th colSpan={4} style={{ verticalAlign: "top" }}><p><strong>输入单价（每百万 Token）</strong></p></th><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56">（注）</a></p><p><sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup></p></th></tr><tr><th style={{ verticalAlign: "top" }}><p><strong>文本</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>文档</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>图片</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>音频</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>qwen-mt-uni</p></td><td style={{ verticalAlign: "top" }}><p>65元</p></td><td style={{ verticalAlign: "top" }}><p>20元</p></td><td style={{ verticalAlign: "top" }}><p>32元</p></td><td style={{ verticalAlign: "top" }}><p>400元</p></td><td style={{ verticalAlign: "top" }}><p>100万 Token</p></td></tr></tbody></table>
  </Tab>
</Tabs>

以下为按模态分档计价折算后的实际花费示例：

| 翻译类型 | 示例单价     |
| ---- | -------- |
| 文本翻译 | ¥50/百万字符 |
| 文档翻译 | ¥0.08/页  |
| 图片翻译 | ¥0.06/张  |
| 音频翻译 | ¥0.3/分钟  |

<Note>
  以上为示例价格，用于帮助理解按 Token 计费折算后的实际花费，最终费用以单价表为准。
</Note>

### 千问翻译模型 <span id="d4d9ec4242oj7" />

计费规则：按输入Token和输出Token计费。

<Note>
  以下模型仅在华北2（北京）地域下有免费额度，其他地域均无免费额度。
</Note>

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25.05%" }} /><col style={{ width: "25.05%" }} /><col style={{ width: "25.05%" }} /><col style={{ width: "24.85%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入单价（每百万Token）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价（每百万Token）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56">（注）</a></p><p><sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>qwen-mt-plus</p></td><td style={{ verticalAlign: "top" }}><p>1.8元</p></td><td style={{ verticalAlign: "top" }}><p>5.4元</p></td><td style={{ verticalAlign: "top" }}><p>100万Token</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-mt-flash</p></td><td style={{ verticalAlign: "top" }}><p>0.7元</p></td><td style={{ verticalAlign: "top" }}><p>1.95元</p></td><td style={{ verticalAlign: "top" }}><p>100万Token</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-mt-lite</p></td><td style={{ verticalAlign: "top" }}><p>0.6元</p></td><td style={{ verticalAlign: "top" }}><p>1.6元</p></td><td style={{ verticalAlign: "top" }}><p>100万Token</p></td></tr></tbody></table>
  </Tab>

  <Tab title="美国（弗吉尼亚）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入单价 （每百万Token）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价 （每百万Token）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>qwen-mt-flash</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>0.7元</p></td><td style={{ verticalAlign: "top" }}><p>1.95元</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-mt-lite</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>0.6元</p></td><td style={{ verticalAlign: "top" }}><p>1.6元</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-mt-lite</p></td><td style={{ verticalAlign: "top" }}><p>美国</p></td><td style={{ verticalAlign: "top" }}><p>0.881元</p></td><td style={{ verticalAlign: "top" }}><p>2.642元</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-mt-plus</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>1.8元</p></td><td style={{ verticalAlign: "top" }}><p>5.4元</p></td></tr></tbody></table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入单价 （每百万Token）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价 （每百万Token）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>qwen-mt-plus</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>18.055元</p></td><td style={{ verticalAlign: "top" }}><p>54.09元</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-mt-flash</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>1.174元</p></td><td style={{ verticalAlign: "top" }}><p>3.596元</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-mt-lite</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>0.881元</p></td><td style={{ verticalAlign: "top" }}><p>2.642元</p></td></tr></tbody></table>
  </Tab>

  <Tab title="德国（法兰克福）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入单价 （每百万Token）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价 （每百万Token）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>qwen-mt-plus</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>1.8元</p></td><td style={{ verticalAlign: "top" }}><p>5.4元</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-mt-flash</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>0.7元</p></td><td style={{ verticalAlign: "top" }}><p>1.95元</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-mt-lite</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>0.6元</p></td><td style={{ verticalAlign: "top" }}><p>1.6元</p></td></tr></tbody></table>
  </Tab>
</Tabs>

### 千问数据挖掘模型 <span id="b8160c3f1ciyj" />

计费规则：按输入Token和输出Token计费。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25.05%" }} /><col style={{ width: "25.05%" }} /><col style={{ width: "25.05%" }} /><col style={{ width: "24.85%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入单价（每百万Token）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价（每百万Token）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56">（注）</a></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>qwen-doc-turbo</p></td><td style={{ verticalAlign: "top" }}><p>0.6元</p></td><td style={{ verticalAlign: "top" }}><p>1元</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr></tbody></table>
  </Tab>
</Tabs>

### 千问深入研究模型 <span id="af665c3673n6e" />

计费规则：按输入Token和输出Token计费。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25.05%" }} /><col style={{ width: "25.05%" }} /><col style={{ width: "25.05%" }} /><col style={{ width: "24.85%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入单价（每百万Token）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价（每百万Token）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56">（注）</a></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>qwen-deep-research</p></td><td style={{ verticalAlign: "top" }}><p>54元</p></td><td style={{ verticalAlign: "top" }}><p>163元</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-deep-research-2025-12-15</p></td><td style={{ verticalAlign: "top" }}><p>79元</p></td><td style={{ verticalAlign: "top" }}><p>236元</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr></tbody></table>
  </Tab>
</Tabs>

### 通义晓蜜对话分析模型 <span id="a50faad6f0iry" />

计费规则：按输入Token和输出Token计费。

影响计费的因素：若模型支持[Batch调用](https://help.aliyun.com/zh/model-studio/batch-interfaces-compatible-with-openai)，其输入和输出Token单价均按实时推理价格的50%计费；若模型支持[上下文缓存](context-cache.md)，仅输入Token享有折扣。两者不能同时生效。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25.05%" }} /><col style={{ width: "25.05%" }} /><col style={{ width: "25.05%" }} /><col style={{ width: "24.85%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入单价（每百万Token）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价（每百万Token）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56">（注）</a></p><p><sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>tongyi-xiaomi-analysis-flash</p><blockquote><p><a href="/zh/model-studio/context-cache">上下文缓存</a>享有折扣</p></blockquote></td><td style={{ verticalAlign: "top" }}><p>0.2元</p></td><td style={{ verticalAlign: "top" }}><p>0.4元</p></td><td style={{ verticalAlign: "top" }}><p>100万Token</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>tongyi-xiaomi-analysis-pro</p><blockquote><p><a href="/zh/model-studio/context-cache">上下文缓存</a>享有折扣</p></blockquote></td><td style={{ verticalAlign: "top" }}><p>1.0元</p></td><td style={{ verticalAlign: "top" }}><p>2.7元</p></td><td style={{ verticalAlign: "top" }}><p>100万Token</p></td></tr></tbody></table>
  </Tab>
</Tabs>

## 文本生成-千问-开源版 <span id="23f477ab156wv" />

### Qwen4 <span id="qwen4-open-source" />

计费规则：按输入Token和输出Token计费。

影响计费的因素：若模型支持[Batch调用](https://help.aliyun.com/zh/model-studio/batch-interfaces-compatible-with-openai)，其输入和输出Token单价均按实时推理价格的50%计费；若模型支持[上下文缓存](context-cache.md)，仅输入Token享有折扣。两者不能同时生效。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "16.716777%" }} />

        <col style={{ width: "16.716777%" }} />

        <col style={{ width: "16.716777%" }} />

        <col style={{ width: "16.716777%" }} />

        <col style={{ width: "16.716777%" }} />

        <col style={{ width: "16.416115%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>模式</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>单次请求的输入Token数</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价（每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价（每百万Token）</strong>

            > <strong>思维链+回答</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>免费额度</strong>[（注）](/zh/model-studio/new-free-quota#977b13081ab56)

            <sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen4-35b-a3b

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.4元
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.4元
          </td>

          <td style={{ verticalAlign: "top" }}>
            100万Token
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="美国（弗吉尼亚）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "16.69%" }} />

        <col style={{ width: "16.69%" }} />

        <col style={{ width: "16.69%" }} />

        <col style={{ width: "16.69%" }} />

        <col style={{ width: "16.69%" }} />

        <col style={{ width: "16.55%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>模式</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>单次请求的输入Token数</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价（每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价（每百万Token）</strong>

            > <strong>思维链+回答</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen4-35b-a3b

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.4元
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.4元
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "16.69%" }} />

        <col style={{ width: "16.69%" }} />

        <col style={{ width: "16.69%" }} />

        <col style={{ width: "16.69%" }} />

        <col style={{ width: "16.69%" }} />

        <col style={{ width: "16.55%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>模式</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>单次请求的输入Token数</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价（每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价（每百万Token）</strong>

            > <strong>思维链+回答</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen4-35b-a3b

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.438元
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.625元
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="德国（法兰克福）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "16.69%" }} />

        <col style={{ width: "16.69%" }} />

        <col style={{ width: "16.69%" }} />

        <col style={{ width: "16.69%" }} />

        <col style={{ width: "16.69%" }} />

        <col style={{ width: "16.55%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>模式</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>单次请求的输入Token数</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价（每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价（每百万Token）</strong>

            > <strong>思维链+回答</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen4-35b-a3b

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.4元
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.4元
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="日本（东京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "16.69%" }} />

        <col style={{ width: "16.69%" }} />

        <col style={{ width: "16.69%" }} />

        <col style={{ width: "16.69%" }} />

        <col style={{ width: "16.69%" }} />

        <col style={{ width: "16.55%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>模式</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>单次请求的输入Token数</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价（每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价（每百万Token）</strong>

            > <strong>思维链+回答</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen4-35b-a3b

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.4元
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.4元
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="中国香港">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "16.69%" }} />

        <col style={{ width: "16.69%" }} />

        <col style={{ width: "16.69%" }} />

        <col style={{ width: "16.69%" }} />

        <col style={{ width: "16.69%" }} />

        <col style={{ width: "16.55%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>模式</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>单次请求的输入Token数</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价（每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价（每百万Token）</strong>

            > <strong>思维链+回答</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen4-35b-a3b

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.4元
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.4元
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

### Qwen3.8 <span id="6d8a54769ab32" />

计费规则：按输入Token和输出Token计费。

<Note>
  以下模型仅在华北2（北京）地域下有免费额度，其他地域均无免费额度。
</Note>

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "16.716777%" }} />

        <col style={{ width: "16.716777%" }} />

        <col style={{ width: "16.716777%" }} />

        <col style={{ width: "16.716777%" }} />

        <col style={{ width: "16.716777%" }} />

        <col style={{ width: "16.416115%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>模式</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>单次请求的输入Token数</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价（每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价（每百万Token）</strong>

            > <strong>思维链+回答</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>免费额度</strong>[（注）](/zh/model-studio/new-free-quota#977b13081ab56)

            <sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-2.4t-a95b

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>

          <td style={{ verticalAlign: "top" }}>
            36元
          </td>

          <td style={{ verticalAlign: "top" }}>
            100万Token
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-27b

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            3元
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>

          <td style={{ verticalAlign: "top" }}>
            100万Token
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "16.666667%" }} />

        <col style={{ width: "16.666667%" }} />

        <col style={{ width: "16.666667%" }} />

        <col style={{ width: "16.666667%" }} />

        <col style={{ width: "16.666667%" }} />

        <col style={{ width: "16.666667%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>模式</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>单次请求的输入Token数</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价（每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价（每百万Token）</strong>

            > <strong>思维链+回答</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-2.4t-a95b

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            14.988元
          </td>

          <td style={{ verticalAlign: "top" }}>
            44.965元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-27b

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            3.646元
          </td>

          <td style={{ verticalAlign: "top" }}>
            21.875元
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

### Qwen3.6 <span id="q36b0h3ky" />

计费规则：按输入Token和输出Token计费。

<Note>
  以下模型所有地域均无免费额度。
</Note>

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "16.67%" }} /><col style={{ width: "16.67%" }} /><col style={{ width: "16.67%" }} /><col style={{ width: "16.67%" }} /><col style={{ width: "16.67%" }} /><col style={{ width: "16.64%" }} /></colgroup><thead><tr><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>单次请求的输入Token范围</strong></p></th><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>输入单价（每百万Token）</strong></p></th><th colSpan={2} style={{ verticalAlign: "top" }}><p><strong>输出单价（每百万Token）</strong></p></th><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56">（注）</a></p><p><sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup></p></th></tr><tr><th style={{ verticalAlign: "top" }}><p><strong>非思考模式</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>思考模式（思维链+回答）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>qwen3.6-35b-a3b</p></td><td style={{ verticalAlign: "top" }}><p>0\<Token≤256K</p></td><td style={{ verticalAlign: "top" }}><p>1.8元</p></td><td style={{ verticalAlign: "top" }}><p>10.8元</p></td><td style={{ verticalAlign: "top" }}><p>10.8元</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen3.6-27b</p></td><td style={{ verticalAlign: "top" }}><p>0\<Token≤256K</p></td><td style={{ verticalAlign: "top" }}><p>3元</p></td><td style={{ verticalAlign: "top" }}><p>18元</p></td><td style={{ verticalAlign: "top" }}><p>18元</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr></tbody></table>
  </Tab>

  <Tab title="美国（弗吉尼亚）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "16.67%" }} /><col style={{ width: "16.67%" }} /><col style={{ width: "16.67%" }} /><col style={{ width: "16.67%" }} /><col style={{ width: "16.67%" }} /><col style={{ width: "16.65%" }} /></colgroup><thead><tr><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>单次请求的输入Token范围</strong></p></th><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>输入单价（每百万Token）</strong></p></th><th colSpan={2} style={{ verticalAlign: "top" }}><p><strong>输出单价（每百万Token）</strong></p></th></tr><tr><th style={{ verticalAlign: "top" }}><p><strong>非思考模式</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>思考模式（思维链+回答）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>qwen3.6-35b-a3b</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>0\<Token≤256K</p></td><td style={{ verticalAlign: "top" }}><p>1.8元</p></td><td style={{ verticalAlign: "top" }}><p>10.8元</p></td><td style={{ verticalAlign: "top" }}><p>10.8元</p></td></tr></tbody></table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "16.67%" }} /><col style={{ width: "16.67%" }} /><col style={{ width: "16.67%" }} /><col style={{ width: "16.67%" }} /><col style={{ width: "16.67%" }} /><col style={{ width: "16.65%" }} /></colgroup><thead><tr><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>单次请求的输入Token范围</strong></p></th><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>输入单价（每百万Token）</strong></p></th><th colSpan={2} style={{ verticalAlign: "top" }}><p><strong>输出单价（每百万Token）</strong></p></th></tr><tr><th style={{ verticalAlign: "top" }}><p><strong>非思考模式</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>思考模式（思维链+回答）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>qwen3.6-35b-a3b</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>0\<Token≤256K</p></td><td style={{ verticalAlign: "top" }}><p>2.810325元</p></td><td style={{ verticalAlign: "top" }}><p>16.86195元</p></td><td style={{ verticalAlign: "top" }}><p>16.86195元</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen3.6-27b</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>0\<Token≤256K</p></td><td style={{ verticalAlign: "top" }}><p>4.49652元</p></td><td style={{ verticalAlign: "top" }}><p>26.97912元</p></td><td style={{ verticalAlign: "top" }}><p>26.97912元</p></td></tr></tbody></table>
  </Tab>

  <Tab title="德国（法兰克福）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "16.67%" }} /><col style={{ width: "16.67%" }} /><col style={{ width: "16.67%" }} /><col style={{ width: "16.67%" }} /><col style={{ width: "16.67%" }} /><col style={{ width: "16.65%" }} /></colgroup><thead><tr><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>单次请求的输入Token范围</strong></p></th><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>输入单价（每百万Token）</strong></p></th><th colSpan={2} style={{ verticalAlign: "top" }}><p><strong>输出单价（每百万Token）</strong></p></th></tr><tr><th style={{ verticalAlign: "top" }}><p><strong>非思考模式</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>思考模式（思维链+回答）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>qwen3.6-35b-a3b</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>0\<Token≤256K</p></td><td style={{ verticalAlign: "top" }}><p>1.8元</p></td><td style={{ verticalAlign: "top" }}><p>10.8元</p></td><td style={{ verticalAlign: "top" }}><p>10.8元</p></td></tr></tbody></table>
  </Tab>
</Tabs>

### Qwen3.5 <span id="q35b0h3ky" />

计费规则：按输入Token和输出Token计费。

<Note>
  以下模型所有地域均无免费额度。
</Note>

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "16.67%" }} /><col style={{ width: "16.67%" }} /><col style={{ width: "16.67%" }} /><col style={{ width: "16.67%" }} /><col style={{ width: "16.67%" }} /><col style={{ width: "16.64%" }} /></colgroup><thead><tr><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>单次请求的输入Token范围</strong></p></th><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>输入单价（每百万Token）</strong></p></th><th colSpan={2} style={{ verticalAlign: "top" }}><p><strong>输出单价（每百万Token）</strong></p></th><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56">（注）</a></p><p><sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup></p></th></tr><tr><th style={{ verticalAlign: "top" }}><p><strong>非思考模式</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>思考模式（思维链+回答）</strong></p></th></tr></thead><tbody><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>qwen3.5-397b-a17b</p></td><td style={{ verticalAlign: "top" }}><p>0\<Token≤128K</p></td><td style={{ verticalAlign: "top" }}><p>1.2元</p></td><td style={{ verticalAlign: "top" }}><p>7.2元</p></td><td style={{ verticalAlign: "top" }}><p>7.2元</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>128K\<Token≤256K</p></td><td style={{ verticalAlign: "top" }}><p>3元</p></td><td style={{ verticalAlign: "top" }}><p>18元</p></td><td style={{ verticalAlign: "top" }}><p>18元</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>qwen3.5-122b-a10b</p></td><td style={{ verticalAlign: "top" }}><p>0\<Token≤128K</p></td><td style={{ verticalAlign: "top" }}><p>0.8元</p></td><td style={{ verticalAlign: "top" }}><p>6.4元</p></td><td style={{ verticalAlign: "top" }}><p>6.4元</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>128K\<Token≤256K</p></td><td style={{ verticalAlign: "top" }}><p>2元</p></td><td style={{ verticalAlign: "top" }}><p>16元</p></td><td style={{ verticalAlign: "top" }}><p>16元</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>qwen3.5-27b</p></td><td style={{ verticalAlign: "top" }}><p>0\<Token≤128K</p></td><td style={{ verticalAlign: "top" }}><p>0.6元</p></td><td style={{ verticalAlign: "top" }}><p>4.8元</p></td><td style={{ verticalAlign: "top" }}><p>4.8元</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>128K\<Token≤256K</p></td><td style={{ verticalAlign: "top" }}><p>1.8元</p></td><td style={{ verticalAlign: "top" }}><p>14.4元</p></td><td style={{ verticalAlign: "top" }}><p>14.4元</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>qwen3.5-35b-a3b</p></td><td style={{ verticalAlign: "top" }}><p>0\<Token≤128K</p></td><td style={{ verticalAlign: "top" }}><p>0.4元</p></td><td style={{ verticalAlign: "top" }}><p>3.2元</p></td><td style={{ verticalAlign: "top" }}><p>3.2元</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>128K\<Token≤256K</p></td><td style={{ verticalAlign: "top" }}><p>1.6元</p></td><td style={{ verticalAlign: "top" }}><p>12.8元</p></td><td style={{ verticalAlign: "top" }}><p>12.8元</p></td></tr></tbody></table>
  </Tab>

  <Tab title="美国（弗吉尼亚）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "16.67%" }} /><col style={{ width: "16.67%" }} /><col style={{ width: "16.67%" }} /><col style={{ width: "16.67%" }} /><col style={{ width: "16.67%" }} /><col style={{ width: "16.65%" }} /></colgroup><thead><tr><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>单次请求的输入Token范围</strong></p></th><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>输入单价（每百万Token）</strong></p></th><th colSpan={2} style={{ verticalAlign: "top" }}><p><strong>输出单价（每百万Token）</strong></p></th></tr><tr><th style={{ verticalAlign: "top" }}><p><strong>非思考模式</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>思考模式（思维链+回答）</strong></p></th></tr></thead><tbody><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>qwen3.5-397b-a17b</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>0\<Token≤128K</p></td><td style={{ verticalAlign: "top" }}><p>1.2元</p></td><td style={{ verticalAlign: "top" }}><p>7.2元</p></td><td style={{ verticalAlign: "top" }}><p>7.2元</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>128K\<Token≤256K</p></td><td style={{ verticalAlign: "top" }}><p>3元</p></td><td style={{ verticalAlign: "top" }}><p>18元</p></td><td style={{ verticalAlign: "top" }}><p>18元</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>qwen3.5-122b-a10b</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>0\<Token≤128K</p></td><td style={{ verticalAlign: "top" }}><p>0.8元</p></td><td style={{ verticalAlign: "top" }}><p>6.4元</p></td><td style={{ verticalAlign: "top" }}><p>6.4元</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>128K\<Token≤256K</p></td><td style={{ verticalAlign: "top" }}><p>2元</p></td><td style={{ verticalAlign: "top" }}><p>16元</p></td><td style={{ verticalAlign: "top" }}><p>16元</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>qwen3.5-27b</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>0\<Token≤128K</p></td><td style={{ verticalAlign: "top" }}><p>0.6元</p></td><td style={{ verticalAlign: "top" }}><p>4.8元</p></td><td style={{ verticalAlign: "top" }}><p>4.8元</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>128K\<Token≤256K</p></td><td style={{ verticalAlign: "top" }}><p>1.8元</p></td><td style={{ verticalAlign: "top" }}><p>14.4元</p></td><td style={{ verticalAlign: "top" }}><p>14.4元</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>qwen3.5-35b-a3b</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>0\<Token≤128K</p></td><td style={{ verticalAlign: "top" }}><p>0.4元</p></td><td style={{ verticalAlign: "top" }}><p>3.2元</p></td><td style={{ verticalAlign: "top" }}><p>3.2元</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>128K\<Token≤256K</p></td><td style={{ verticalAlign: "top" }}><p>1.6元</p></td><td style={{ verticalAlign: "top" }}><p>12.8元</p></td><td style={{ verticalAlign: "top" }}><p>12.8元</p></td></tr></tbody></table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "16.67%" }} /><col style={{ width: "16.67%" }} /><col style={{ width: "16.67%" }} /><col style={{ width: "16.67%" }} /><col style={{ width: "16.67%" }} /><col style={{ width: "16.65%" }} /></colgroup><thead><tr><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>单次请求的输入Token范围</strong></p></th><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>输入单价（每百万Token）</strong></p></th><th colSpan={2} style={{ verticalAlign: "top" }}><p><strong>输出单价（每百万Token）</strong></p></th></tr><tr><th style={{ verticalAlign: "top" }}><p><strong>非思考模式</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>思考模式（思维链+回答）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>qwen3.5-397b-a17b</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>0\<Token≤256K</p></td><td style={{ verticalAlign: "top" }}><p>4.404元</p></td><td style={{ verticalAlign: "top" }}><p>26.421元</p></td><td style={{ verticalAlign: "top" }}><p>26.421元</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen3.5-122b-a10b</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>0\<Token≤256K</p></td><td style={{ verticalAlign: "top" }}><p>2.936元</p></td><td style={{ verticalAlign: "top" }}><p>23.486元</p></td><td style={{ verticalAlign: "top" }}><p>23.486元</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen3.5-27b</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>0\<Token≤256K</p></td><td style={{ verticalAlign: "top" }}><p>2.202元</p></td><td style={{ verticalAlign: "top" }}><p>17.614元</p></td><td style={{ verticalAlign: "top" }}><p>17.614元</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen3.5-35b-a3b</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>0\<Token≤256K</p></td><td style={{ verticalAlign: "top" }}><p>1.835元</p></td><td style={{ verticalAlign: "top" }}><p>14.678元</p></td><td style={{ verticalAlign: "top" }}><p>14.678元</p></td></tr></tbody></table>
  </Tab>

  <Tab title="德国（法兰克福）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "16.67%" }} /><col style={{ width: "16.67%" }} /><col style={{ width: "16.67%" }} /><col style={{ width: "16.67%" }} /><col style={{ width: "16.67%" }} /><col style={{ width: "16.65%" }} /></colgroup><thead><tr><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>单次请求的输入Token范围</strong></p></th><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>输入单价（每百万Token）</strong></p></th><th colSpan={2} style={{ verticalAlign: "top" }}><p><strong>输出单价（每百万Token）</strong></p></th></tr><tr><th style={{ verticalAlign: "top" }}><p><strong>非思考模式</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>思考模式（思维链+回答）</strong></p></th></tr></thead><tbody><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>qwen3.5-397b-a17b</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>0\<Token≤128K</p></td><td style={{ verticalAlign: "top" }}><p>1.2元</p></td><td style={{ verticalAlign: "top" }}><p>7.2元</p></td><td style={{ verticalAlign: "top" }}><p>7.2元</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>128K\<Token≤256K</p></td><td style={{ verticalAlign: "top" }}><p>3元</p></td><td style={{ verticalAlign: "top" }}><p>18元</p></td><td style={{ verticalAlign: "top" }}><p>18元</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>qwen3.5-122b-a10b</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>0\<Token≤128K</p></td><td style={{ verticalAlign: "top" }}><p>0.8元</p></td><td style={{ verticalAlign: "top" }}><p>6.4元</p></td><td style={{ verticalAlign: "top" }}><p>6.4元</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>128K\<Token≤256K</p></td><td style={{ verticalAlign: "top" }}><p>2元</p></td><td style={{ verticalAlign: "top" }}><p>16元</p></td><td style={{ verticalAlign: "top" }}><p>16元</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>qwen3.5-27b</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>0\<Token≤128K</p></td><td style={{ verticalAlign: "top" }}><p>0.6元</p></td><td style={{ verticalAlign: "top" }}><p>4.8元</p></td><td style={{ verticalAlign: "top" }}><p>4.8元</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>128K\<Token≤256K</p></td><td style={{ verticalAlign: "top" }}><p>1.8元</p></td><td style={{ verticalAlign: "top" }}><p>14.4元</p></td><td style={{ verticalAlign: "top" }}><p>14.4元</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>qwen3.5-35b-a3b</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>0\<Token≤128K</p></td><td style={{ verticalAlign: "top" }}><p>0.4元</p></td><td style={{ verticalAlign: "top" }}><p>3.2元</p></td><td style={{ verticalAlign: "top" }}><p>3.2元</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>128K\<Token≤256K</p></td><td style={{ verticalAlign: "top" }}><p>1.6元</p></td><td style={{ verticalAlign: "top" }}><p>12.8元</p></td><td style={{ verticalAlign: "top" }}><p>12.8元</p></td></tr></tbody></table>
  </Tab>
</Tabs>

### Qwen-Audio <span id="3891ecc8bd2nm" />

计费规则：按输入Token和输出Token计费。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "25.05%" }} />

        <col style={{ width: "25.05%" }} />

        <col style={{ width: "25.05%" }} />

        <col style={{ width: "24.85%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价（每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价（每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>免费额度</strong>[（注）](/zh/model-studio/new-free-quota#977b13081ab56)

            <sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen2-audio-instruct
          </td>

          <td colSpan={2} style={{ verticalAlign: "top" }}>
            目前仅供免费体验。

            > 免费额度用完后不可调用，推荐使用[全模态（Qwen-Omni）](/zh/model-studio/qwen-omni)作为替代模型。
          </td>

          <td style={{ verticalAlign: "top" }}>
            10万Token
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-audio-chat
          </td>

          <td colSpan={2} style={{ verticalAlign: "top" }}>
            目前仅供免费体验。

            > 免费额度用完后不可调用，推荐使用[全模态（Qwen-Omni）](/zh/model-studio/qwen-omni)作为替代模型。
          </td>

          <td style={{ verticalAlign: "top" }}>
            10万Token
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

## 文本生成-第三方模型 <span id="774b4cf48dtbp" />

### DeepSeek <span id="c13da832a1rie" />

计费规则：按输入Token和输出Token计费。

部分模型按峰谷价格计费（见下表标注的忙时、闲时单价）：忙时为 UTC+8 周一至周五 9:00–12:00、14:00–18:00，其余时段为闲时。周末（含调休补班的周末）及中国法定节假日全天为闲时。

系统以响应结束时刻所属时段确定适用单价。

影响计费的因素：若模型支持[Batch调用](https://help.aliyun.com/zh/model-studio/batch-interfaces-compatible-with-openai)，其输入和输出Token单价均按实时推理价格的50%计费。

<Note>
  以下模型仅在华北2（北京）地域下有免费额度，其他地域均无免费额度。
</Note>

<Note>
  DeepSeek-V4-Flash-0731 已于 2026-08-17 00:00 起调整为峰谷定价模式，调整后单价可见下表，更多信息详见[DeepSeek-V4-Flash-0731 模型涨价通知](https://www.aliyun.com/notice/118555)。
</Note>

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "25.06%" }} />

        <col style={{ width: "25.06%" }} />

        <col style={{ width: "25.06%" }} />

        <col style={{ width: "24.81%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价（每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价（每百万Token）</strong>

            > <strong>思维链+回答</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>免费额度</strong>[（注）](/zh/model-studio/new-free-quota#977b13081ab56)

            <sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4.1-flash-1017

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 2元

            闲时 1元
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 8元

            闲时 4元
          </td>

          <td style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4.1-flash-1214

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 2元

            闲时 1元
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 8元

            闲时 4元
          </td>

          <td style={{ verticalAlign: "top" }}>
            100万Token
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4.1-flash

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 2元

            闲时 1元
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 8元

            闲时 4元
          </td>

          <td style={{ verticalAlign: "top" }}>
            100万Token
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4-pro

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>

          <td style={{ verticalAlign: "top" }}>
            24元
          </td>

          <td style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4-pro-0813

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 9元

            闲时 4.5元
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 27元

            闲时 13.5元
          </td>

          <td style={{ verticalAlign: "top" }}>
            100万Token
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4-flash-0731

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 3元

            闲时 1.5元
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 9元

            闲时 4.5元
          </td>

          <td style={{ verticalAlign: "top" }}>
            100万Token
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-r1-distill-qwen-1.5b
          </td>

          <td colSpan={3} style={{ verticalAlign: "top" }}>
            限时免费
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-r1-distill-llama-70b
          </td>

          <td colSpan={2} style={{ verticalAlign: "top" }}>
            目前仅供免费体验

            > 免费额度用完后不可调用，推荐使用[深度思考](/zh/model-studio/deep-thinking)、[DeepSeek-阿里云](/zh/model-studio/deepseek-api)、[Kimi-阿里云](/zh/model-studio/kimi-api)作为替代模型
          </td>

          <td style={{ verticalAlign: "top" }}>
            100万Token
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="美国（弗吉尼亚）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价（每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价（每百万Token）</strong>

            > <strong>思维链+回答</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4.1-flash-1017

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 2元

            闲时 1元
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 8元

            闲时 4元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4.1-flash-1214

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 2元

            闲时 1元
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 8元

            闲时 4元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4.1-flash

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 2元

            闲时 1元
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 8元

            闲时 4元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4-pro

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>

          <td style={{ verticalAlign: "top" }}>
            24元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4-pro-0813

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 9元

            闲时 4.5元
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 27元

            闲时 13.5元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4-pro

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            美国
          </td>

          <td style={{ verticalAlign: "top" }}>
            17.986元
          </td>

          <td style={{ verticalAlign: "top" }}>
            35.972元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4-flash-0731

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 3元

            闲时 1.5元
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 9元

            闲时 4.5元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4-flash-0731

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            美国
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 3.208元

            闲时 1.604元
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 9.625元

            闲时 4.813元
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价（每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价（每百万Token）</strong>

            > <strong>思维链+回答</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4.1-flash-1017

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 2.188元

            闲时 1.094元
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 8.75元

            闲时 4.375元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4.1-flash-1214

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 2.188元

            闲时 1.094元
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 8.75元

            闲时 4.375元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4.1-flash-1017

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 2元

            闲时 1元
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 8元

            闲时 4元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4.1-flash

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 2.188元

            闲时 1.094元
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 8.75元

            闲时 4.375元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4-pro

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            17.986元
          </td>

          <td style={{ verticalAlign: "top" }}>
            35.972元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4-pro-0813

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 9.625元

            闲时 4.813元
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 28.875元

            闲时 14.438元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4-pro-0813

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 9元

            闲时 4.5元
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 27元

            闲时 13.5元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4-flash-0731

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 3.208元

            闲时 1.604元
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 9.625元

            闲时 4.813元
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="德国（法兰克福）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价（每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价（每百万Token）</strong>

            > <strong>思维链+回答</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4.1-flash-1017

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 2元

            闲时 1元
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 8元

            闲时 4元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4.1-flash-1214

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 2元

            闲时 1元
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 8元

            闲时 4元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4.1-flash

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 2元

            闲时 1元
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 8元

            闲时 4元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4-pro

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>

          <td style={{ verticalAlign: "top" }}>
            24元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4-pro-0813

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 9元

            闲时 4.5元
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 27元

            闲时 13.5元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4-flash-0731

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 3元

            闲时 1.5元
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 9元

            闲时 4.5元
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="日本（东京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "25.05%" }} />

        <col style={{ width: "25.05%" }} />

        <col style={{ width: "25.05%" }} />

        <col style={{ width: "24.85%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价（每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价（每百万Token）</strong>

            > <strong>思维链+回答</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4.1-flash-1017

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 2元

            闲时 1元
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 8元

            闲时 4元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4.1-flash-1214

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 2元

            闲时 1元
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 8元

            闲时 4元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4.1-flash

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 2元

            闲时 1元
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 8元

            闲时 4元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4-pro

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>

          <td style={{ verticalAlign: "top" }}>
            24元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4-pro-0813

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 9元

            闲时 4.5元
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 27元

            闲时 13.5元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4-flash-0731

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 3元

            闲时 1.5元
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 9元

            闲时 4.5元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4-pro

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            日本
          </td>

          <td style={{ verticalAlign: "top" }}>
            17.986元
          </td>

          <td style={{ verticalAlign: "top" }}>
            35.972元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4-flash-0731

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            日本
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 3.208元

            闲时 1.604元
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 9.625元

            闲时 4.813元
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="中国香港">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价（每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价（每百万Token）</strong>

            > <strong>思维链+回答</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4.1-flash-1017

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 2元

            闲时 1元
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 8元

            闲时 4元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4.1-flash-1214

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 2元

            闲时 1元
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 8元

            闲时 4元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4.1-flash

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 2元

            闲时 1元
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 8元

            闲时 4元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4-flash-0731

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 3元

            闲时 1.5元
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 9元

            闲时 4.5元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4-pro-0813

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 9元

            闲时 4.5元
          </td>

          <td style={{ verticalAlign: "top" }}>
            忙时 27元

            闲时 13.5元
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

### DeepSeek-硅基流动 <span id="y5b7nziongfns" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "25.05%" }} />

        <col style={{ width: "25.05%" }} />

        <col style={{ width: "25.05%" }} />

        <col style={{ width: "24.85%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价（每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价（每百万Token）</strong>

            > <strong>思维链+回答</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>免费额度</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            siliconflow/deepseek-v3.2
          </td>

          <td style={{ verticalAlign: "top" }}>
            2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            3元
          </td>

          <td style={{ verticalAlign: "top" }}>
            无
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            siliconflow/deepseek-v3.1-terminus
          </td>

          <td style={{ verticalAlign: "top" }}>
            4元
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>

          <td style={{ verticalAlign: "top" }}>
            无
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            siliconflow/deepseek-r1-0528
          </td>

          <td style={{ verticalAlign: "top" }}>
            4元
          </td>

          <td style={{ verticalAlign: "top" }}>
            16元
          </td>

          <td style={{ verticalAlign: "top" }}>
            无
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            siliconflow/deepseek-v3-0324
          </td>

          <td style={{ verticalAlign: "top" }}>
            2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            无
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

### DeepSeek-快手万擎 <span id="z79giy1xk1q04" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "25.05%" }} />

        <col style={{ width: "25.05%" }} />

        <col style={{ width: "25.05%" }} />

        <col style={{ width: "24.85%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价（每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价（每百万Token）</strong>

            > <strong>思维链+回答</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>免费额度</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            vanchin/deepseek-v3.2-think

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            3元
          </td>

          <td style={{ verticalAlign: "top" }}>
            无
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            vanchin/deepseek-v3.1-terminus

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            4元
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>

          <td style={{ verticalAlign: "top" }}>
            无
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            vanchin/deepseek-r1

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            4元
          </td>

          <td style={{ verticalAlign: "top" }}>
            16元
          </td>

          <td style={{ verticalAlign: "top" }}>
            无
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            vanchin/deepseek-v3

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            无
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            vanchin/deepseek-ocr
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.216元
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.216元
          </td>

          <td style={{ verticalAlign: "top" }}>
            无
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            vanchin/deepseek-v4-pro

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            12元
          </td>

          <td style={{ verticalAlign: "top" }}>
            24元
          </td>

          <td style={{ verticalAlign: "top" }}>
            无
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            vanchin/deepseek-v4-pro-0813

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            9元
          </td>

          <td style={{ verticalAlign: "top" }}>
            27元
          </td>

          <td style={{ verticalAlign: "top" }}>
            无
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            vanchin/deepseek-v4.1-flash

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            无
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            vanchin/deepseek-v4.1-flash-1017

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            无
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            vanchin/deepseek-v4.1-flash-1214

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            无
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

### Kimi <span id="27c0f3876fka8" />

计费规则：按输入Token和输出Token计费。

<Note>
  以下模型仅在华北2（北京）地域下有免费额度，其他地域均无免费额度。
</Note>

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "20.04%" }} />

        <col style={{ width: "20.04%" }} />

        <col style={{ width: "20.04%" }} />

        <col style={{ width: "20.04%" }} />

        <col style={{ width: "19.84%" }} />
      </colgroup>

      <thead>
        <tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>模式</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入单价（每百万Token）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价（每百万Token）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56">（注）</a></p><p><sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup></p></th></tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            kimi-k3.1-pro
          </td>

          <td style={{ verticalAlign: "top" }}>
            思考与非思考（默认开启思考）
          </td>

          <td style={{ verticalAlign: "top" }}>
            13元

            缓存命中输入：1.3元
          </td>

          <td style={{ verticalAlign: "top" }}>
            68元
          </td>

          <td style={{ verticalAlign: "top" }}>
            100万Token
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            kimi-k3.1-pro-prime
          </td>

          <td style={{ verticalAlign: "top" }}>
            思考与非思考（默认开启思考）
          </td>

          <td style={{ verticalAlign: "top" }}>
            26元

            缓存命中输入：1.3元
          </td>

          <td style={{ verticalAlign: "top" }}>
            136元
          </td>

          <td style={{ verticalAlign: "top" }}>
            无
          </td>
        </tr>

        <tr><td style={{ verticalAlign: "top" }}><p>kimi-k3</p></td><td style={{ verticalAlign: "top" }}><p>非思考和思考模式</p></td><td style={{ verticalAlign: "top" }}><p>20元</p></td><td style={{ verticalAlign: "top" }}><p>100元</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>kimi-k2.7-code</p></td><td style={{ verticalAlign: "top" }}><p>仅思考模式</p></td><td style={{ verticalAlign: "top" }}><p>6.5元</p></td><td style={{ verticalAlign: "top" }}><p>27元</p></td><td style={{ verticalAlign: "top" }}><p>100万Token</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>kimi-k2.6</p></td><td style={{ verticalAlign: "top" }}><p>非思考和思考模式</p></td><td style={{ verticalAlign: "top" }}><p>6.5元</p></td><td style={{ verticalAlign: "top" }}><p>27元</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>kimi-k2.5</p></td><td style={{ verticalAlign: "top" }}><p>非思考和思考模式</p></td><td style={{ verticalAlign: "top" }}><p>4元</p></td><td style={{ verticalAlign: "top" }}><p>21元</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="美国（弗吉尼亚）">
    <table className="table-wide" autofit="false" tablewidth="1165" style={{ overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "17.939914%" }} />

        <col style={{ width: "17.939914%" }} />

        <col style={{ width: "21.373391%" }} />

        <col style={{ width: "21.373391%" }} />

        <col style={{ width: "21.373391%" }} />
      </colgroup>

      <thead>
        <tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>模式</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入单价（每百万Token）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价（每百万Token）</strong></p></th></tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            kimi-k3.1-pro
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            思考与非思考（默认开启思考）
          </td>

          <td style={{ verticalAlign: "top" }}>
            13元

            缓存命中输入：1.3元
          </td>

          <td style={{ verticalAlign: "top" }}>
            68元
          </td>
        </tr>

        <tr><td style={{ verticalAlign: "top" }}><p>kimi-k3</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>非思考和思考模式</p></td><td style={{ verticalAlign: "top" }}><p>20元</p></td><td style={{ verticalAlign: "top" }}><p>100元</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>kimi-k3</p></td><td style={{ verticalAlign: "top" }}><p>美国</p></td><td style={{ verticalAlign: "top" }}><p>思考与非思考（默认开启思考）</p></td><td style={{ verticalAlign: "top" }}><p>21.875元</p></td><td style={{ verticalAlign: "top" }}><p>109.376元</p></td></tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            kimi-k3.1-pro
          </td>

          <td style={{ verticalAlign: "top" }}>
            美国
          </td>

          <td style={{ verticalAlign: "top" }}>
            思考与非思考（默认开启思考）
          </td>

          <td style={{ verticalAlign: "top" }}>
            14.583元

            缓存命中输入：1.458元
          </td>

          <td style={{ verticalAlign: "top" }}>
            72.917元
          </td>
        </tr>

        <tr><td style={{ verticalAlign: "top" }}><p>kimi-k3</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>非思考和思考模式</p></td><td style={{ verticalAlign: "top" }}><p>21.875元</p></td><td style={{ verticalAlign: "top" }}><p>109.376元</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>kimi-k2.7-code</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>仅思考模式</p></td><td style={{ verticalAlign: "top" }}><p>6.5元</p></td><td style={{ verticalAlign: "top" }}><p>27元</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>kimi-k2.5</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>非思考和思考模式</p></td><td style={{ verticalAlign: "top" }}><p>4元</p></td><td style={{ verticalAlign: "top" }}><p>21元</p></td></tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="德国（法兰克福）">
    <table className="table-wide" autofit="false" tablewidth="1165" style={{ overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "17.939914%" }} />

        <col style={{ width: "17.939914%" }} />

        <col style={{ width: "21.373391%" }} />

        <col style={{ width: "21.373391%" }} />

        <col style={{ width: "21.373391%" }} />
      </colgroup>

      <thead>
        <tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>模式</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入单价（每百万Token）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价（每百万Token）</strong></p></th></tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            kimi-k3.1-pro
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            思考与非思考（默认开启思考）
          </td>

          <td style={{ verticalAlign: "top" }}>
            13元

            缓存命中输入：1.3元
          </td>

          <td style={{ verticalAlign: "top" }}>
            68元
          </td>
        </tr>

        <tr><td style={{ verticalAlign: "top" }}><p>kimi-k3</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>非思考和思考模式</p></td><td style={{ verticalAlign: "top" }}><p>20元</p></td><td style={{ verticalAlign: "top" }}><p>100元</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>kimi-k2.7-code</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>仅思考模式</p></td><td style={{ verticalAlign: "top" }}><p>6.5元</p></td><td style={{ verticalAlign: "top" }}><p>27元</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>kimi-k2.5</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>非思考和思考模式</p></td><td style={{ verticalAlign: "top" }}><p>4元</p></td><td style={{ verticalAlign: "top" }}><p>21元</p></td></tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="日本（东京）">
    <table className="table-wide" autofit="false" tablewidth="1165" style={{ overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "17.939914%" }} />

        <col style={{ width: "17.939914%" }} />

        <col style={{ width: "21.373391%" }} />

        <col style={{ width: "21.373391%" }} />

        <col style={{ width: "21.373391%" }} />
      </colgroup>

      <thead>
        <tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>模式</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入单价（每百万Token）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价（每百万Token）</strong></p></th></tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            kimi-k3.1-pro
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            思考与非思考（默认开启思考）
          </td>

          <td style={{ verticalAlign: "top" }}>
            13元

            缓存命中输入：1.3元
          </td>

          <td style={{ verticalAlign: "top" }}>
            68元
          </td>
        </tr>

        <tr><td style={{ verticalAlign: "top" }}><p>kimi-k3</p><blockquote><a href="/zh/model-studio/context-cache">上下文缓存</a>享有折扣</blockquote></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>非思考和思考模式</p></td><td style={{ verticalAlign: "top" }}><p>20元</p></td><td style={{ verticalAlign: "top" }}><p>100元</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>kimi-k2.7-code</p><blockquote><a href="/zh/model-studio/context-cache">上下文缓存</a>享有折扣</blockquote></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>仅思考模式</p></td><td style={{ verticalAlign: "top" }}><p>6.5元</p></td><td style={{ verticalAlign: "top" }}><p>27元</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>kimi-k2.5</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>非思考和思考模式</p></td><td style={{ verticalAlign: "top" }}><p>4元</p></td><td style={{ verticalAlign: "top" }}><p>21元</p></td></tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="新加坡">
    <table className="table-wide" autofit="false" tablewidth="1165" style={{ overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "17.939914%" }} />

        <col style={{ width: "17.939914%" }} />

        <col style={{ width: "21.373391%" }} />

        <col style={{ width: "21.373391%" }} />

        <col style={{ width: "21.373391%" }} />
      </colgroup>

      <thead>
        <tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>模式</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入单价（每百万Token）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价（每百万Token）</strong></p></th></tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            kimi-k3.1-pro
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            思考与非思考（默认开启思考）
          </td>

          <td style={{ verticalAlign: "top" }}>
            14.583元

            缓存命中输入：1.458元
          </td>

          <td style={{ verticalAlign: "top" }}>
            72.917元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            kimi-k3.1-pro
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            思考与非思考（默认开启思考）
          </td>

          <td style={{ verticalAlign: "top" }}>
            13元

            缓存命中输入：1.3元
          </td>

          <td style={{ verticalAlign: "top" }}>
            68元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            kimi-k3.1-pro-prime
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            思考与非思考（默认开启思考）
          </td>

          <td style={{ verticalAlign: "top" }}>
            29.167元

            缓存命中输入：1.458元
          </td>

          <td style={{ verticalAlign: "top" }}>
            145.833元
          </td>
        </tr>

        <tr><td style={{ verticalAlign: "top" }}><p>kimi-k3</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>非思考和思考模式</p></td><td style={{ verticalAlign: "top" }}><p>21.875元</p></td><td style={{ verticalAlign: "top" }}><p>109.376元</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>kimi-k2.7-code</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>仅思考模式</p></td><td style={{ verticalAlign: "top" }}><p>7.119元</p></td><td style={{ verticalAlign: "top" }}><p>29.977元</p></td></tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="中国香港">
    <table className="table-wide" autofit="false" tablewidth="1165" style={{ overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "17.939914%" }} />

        <col style={{ width: "17.939914%" }} />

        <col style={{ width: "21.373391%" }} />

        <col style={{ width: "21.373391%" }} />

        <col style={{ width: "21.373391%" }} />
      </colgroup>

      <thead>
        <tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>模式</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入单价（每百万Token）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价（每百万Token）</strong></p></th></tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            kimi-k3.1-pro
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            思考与非思考（默认开启思考）
          </td>

          <td style={{ verticalAlign: "top" }}>
            13元

            缓存命中输入：1.3元
          </td>

          <td style={{ verticalAlign: "top" }}>
            68元
          </td>
        </tr>

        <tr><td style={{ verticalAlign: "top" }}><p>kimi-k2.7-code</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>仅思考模式</p></td><td style={{ verticalAlign: "top" }}><p>6.5元</p></td><td style={{ verticalAlign: "top" }}><p>27元</p></td></tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

### Kimi-月之暗面 <span id="a580a9aea67xs" />

计费规则：按输入Token和输出Token计费。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "25.05%" }} />

        <col style={{ width: "25.05%" }} />

        <col style={{ width: "25.05%" }} />

        <col style={{ width: "24.85%" }} />
      </colgroup>

      <thead>
        <tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入单价（每百万Token）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价（每百万Token）</strong></p><blockquote><strong>思维链和回答</strong></blockquote></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56">（注）</a></p></th></tr>
      </thead>

      <tbody>
        <tr><td style={{ verticalAlign: "top" }}><p>kimi/kimi-k3.1-pro-highspeed</p><blockquote><a href="/zh/model-studio/context-cache">上下文缓存</a>享有折扣</blockquote></td><td style={{ verticalAlign: "top" }}><p>26元</p></td><td style={{ verticalAlign: "top" }}><p>136元</p></td><td style={{ verticalAlign: "top" }}><p /><p>无</p></td></tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            <p>kimi/kimi-k3.1-pro</p><blockquote><a href="/zh/model-studio/context-cache">上下文缓存</a>享有折扣</blockquote>
          </td>

          <td style={{ verticalAlign: "top" }}>
            <p>13元</p>
          </td>

          <td style={{ verticalAlign: "top" }}>
            <p>68元</p>
          </td>

          <td style={{ verticalAlign: "top" }}>
            <p /><p>无</p>
          </td>
        </tr>

        <tr><td style={{ verticalAlign: "top" }}><p>kimi/kimi-k3</p><blockquote><a href="/zh/model-studio/context-cache">上下文缓存</a>享有折扣</blockquote></td><td style={{ verticalAlign: "top" }}><p>20元</p></td><td style={{ verticalAlign: "top" }}><p>100元</p></td><td style={{ verticalAlign: "top" }}><p /><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>kimi/kimi-k2.7-code-highspeed</p><blockquote><a href="/zh/model-studio/context-cache">上下文缓存</a>享有折扣</blockquote></td><td style={{ verticalAlign: "top" }}><p>13元</p></td><td style={{ verticalAlign: "top" }}><p>54元</p></td><td style={{ verticalAlign: "top" }}><p /><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>kimi/kimi-k2.7-code</p><blockquote><a href="/zh/model-studio/context-cache">上下文缓存</a>享有折扣</blockquote></td><td style={{ verticalAlign: "top" }}><p>6.5元</p></td><td style={{ verticalAlign: "top" }}><p>27元</p></td><td style={{ verticalAlign: "top" }}><p /><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>kimi/kimi-k2.6</p><blockquote><a href="/zh/model-studio/context-cache">上下文缓存</a>享有折扣</blockquote></td><td style={{ verticalAlign: "top" }}><p>6.5元</p></td><td style={{ verticalAlign: "top" }}><p>27元</p></td><td style={{ verticalAlign: "top" }}><p /><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>kimi/kimi-k2.5</p><blockquote><a href="/zh/model-studio/context-cache">上下文缓存</a>享有折扣</blockquote></td><td style={{ verticalAlign: "top" }}><p>4元</p></td><td style={{ verticalAlign: "top" }}><p>21元</p></td><td style={{ verticalAlign: "top" }}><p /><p>无</p></td></tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

### GLM <span id="79a28cb88cnd5" />

计费规则：按输入Token和输出Token计费。

<Note>
  以下模型仅在华北2（北京）地域下有免费额度，其他地域均无免费额度。
</Note>

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "16.7%" }} />

        <col style={{ width: "16.7%" }} />

        <col style={{ width: "16.7%" }} />

        <col style={{ width: "16.7%" }} />

        <col style={{ width: "16.7%" }} />

        <col style={{ width: "16.5%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>模式</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>单次请求的输入Token数</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价（每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价（每百万Token）</strong>

            > <strong>思维链和回答</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>免费额度</strong>[（注）](/zh/model-studio/new-free-quota#977b13081ab56)

            <sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            glm-5.4
          </td>

          <td style={{ verticalAlign: "top" }}>
            仅思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            不区分阶梯
          </td>

          <td style={{ verticalAlign: "top" }}>
            8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            28元
          </td>

          <td style={{ verticalAlign: "top" }}>
            100万Token
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            glm-5.3
          </td>

          <td style={{ verticalAlign: "top" }}>
            仅思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            不区分阶梯
          </td>

          <td style={{ verticalAlign: "top" }}>
            8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            28元
          </td>

          <td style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            glm-5.2
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            不区分阶梯
          </td>

          <td style={{ verticalAlign: "top" }}>
            8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            28元
          </td>

          <td style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            glm-5.2-fast-preview
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            不区分阶梯
          </td>

          <td style={{ verticalAlign: "top" }}>
            16元
          </td>

          <td style={{ verticalAlign: "top" }}>
            56元
          </td>

          <td style={{ verticalAlign: "top" }}>
            无
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            glm-5.3-prime
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            不区分阶梯
          </td>

          <td style={{ verticalAlign: "top" }}>
            16元
          </td>

          <td style={{ verticalAlign: "top" }}>
            56元
          </td>

          <td style={{ verticalAlign: "top" }}>
            无
          </td>
        </tr>

        <tr>
          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            glm-5.1
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤32K
          </td>

          <td style={{ verticalAlign: "top" }}>
            6元
          </td>

          <td style={{ verticalAlign: "top" }}>
            24元
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            32K\<Token≤200K
          </td>

          <td style={{ verticalAlign: "top" }}>
            8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            28元
          </td>
        </tr>

        <tr>
          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            glm-5
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤32K
          </td>

          <td style={{ verticalAlign: "top" }}>
            4元
          </td>

          <td style={{ verticalAlign: "top" }}>
            18元
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            32K\<Token≤198K
          </td>

          <td style={{ verticalAlign: "top" }}>
            6元
          </td>

          <td style={{ verticalAlign: "top" }}>
            22元
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="美国（弗吉尼亚）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "15.21%" }} />

        <col style={{ width: "16.72%" }} />

        <col style={{ width: "16.72%" }} />

        <col style={{ width: "18.12%" }} />

        <col style={{ width: "18.12%" }} />

        <col style={{ width: "15.11%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>模式</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>单次请求的输入Token数</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价（每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价（每百万Token）</strong>

            > <strong>思维链和回答</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            glm-5.4
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            仅思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            不区分阶梯
          </td>

          <td style={{ verticalAlign: "top" }}>
            8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            28元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            glm-5.3
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            仅思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            不区分阶梯
          </td>

          <td style={{ verticalAlign: "top" }}>
            8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            28元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            glm-5.3
          </td>

          <td style={{ verticalAlign: "top" }}>
            美国
          </td>

          <td style={{ verticalAlign: "top" }}>
            仅思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            不区分阶梯
          </td>

          <td style={{ verticalAlign: "top" }}>
            10.208元
          </td>

          <td style={{ verticalAlign: "top" }}>
            32.084元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            glm-5.2
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            不区分阶梯
          </td>

          <td style={{ verticalAlign: "top" }}>
            8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            28元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            glm-5.2
          </td>

          <td style={{ verticalAlign: "top" }}>
            美国
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            不区分阶梯
          </td>

          <td style={{ verticalAlign: "top" }}>
            10.492元
          </td>

          <td style={{ verticalAlign: "top" }}>
            32.974元
          </td>
        </tr>

        <tr>
          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            glm-5.1
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤32K
          </td>

          <td style={{ verticalAlign: "top" }}>
            6元
          </td>

          <td style={{ verticalAlign: "top" }}>
            24元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            32K\<Token≤200K
          </td>

          <td style={{ verticalAlign: "top" }}>
            8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            28元
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "14.285714%" }} />

        <col style={{ width: "14.285714%" }} />

        <col style={{ width: "14.285714%" }} />

        <col style={{ width: "14.285714%" }} />

        <col style={{ width: "14.285714%" }} />

        <col style={{ width: "14.285714%" }} />

        <col style={{ width: "14.285714%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>模式</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>单次请求的输入Token数</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价（每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价（每百万Token）</strong>

            > <strong>思维链和回答</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>免费额度</strong>[（注）](/zh/model-studio/new-free-quota#977b13081ab56)

            <sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            glm-5.4
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            仅思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            不区分阶梯
          </td>

          <td style={{ verticalAlign: "top" }}>
            10.208元
          </td>

          <td style={{ verticalAlign: "top" }}>
            32.084元
          </td>

          <td style={{ verticalAlign: "top" }}>
            无
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            glm-5.3
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            仅思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            不区分阶梯
          </td>

          <td style={{ verticalAlign: "top" }}>
            10.208元
          </td>

          <td style={{ verticalAlign: "top" }}>
            32.084元
          </td>

          <td style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            glm-5.2
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            不区分阶梯
          </td>

          <td style={{ verticalAlign: "top" }}>
            10.492元
          </td>

          <td style={{ verticalAlign: "top" }}>
            32.974元
          </td>

          <td style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            glm-5.2-fast-preview
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            不区分阶梯
          </td>

          <td style={{ verticalAlign: "top" }}>
            20.98元
          </td>

          <td style={{ verticalAlign: "top" }}>
            65.95元
          </td>

          <td style={{ verticalAlign: "top" }}>
            无
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            glm-5.3-prime
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            不区分阶梯
          </td>

          <td style={{ verticalAlign: "top" }}>
            20.42元
          </td>

          <td style={{ verticalAlign: "top" }}>
            64.17元
          </td>

          <td style={{ verticalAlign: "top" }}>
            无
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            glm-5.1
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤200K
          </td>

          <td style={{ verticalAlign: "top" }}>
            10.492元
          </td>

          <td style={{ verticalAlign: "top" }}>
            32.974元
          </td>

          <td style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="德国（法兰克福）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "15.177923%" }} />

        <col style={{ width: "16.702977%" }} />

        <col style={{ width: "16.702977%" }} />

        <col style={{ width: "18.082789%" }} />

        <col style={{ width: "18.082789%" }} />

        <col style={{ width: "15.250545%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>模式</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>单次请求的输入Token数</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价（每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价（每百万Token）</strong>

            > <strong>思维链和回答</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            glm-5.4
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            仅思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            不区分阶梯
          </td>

          <td style={{ verticalAlign: "top" }}>
            8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            28元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            glm-5.3
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            仅思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            不区分阶梯
          </td>

          <td style={{ verticalAlign: "top" }}>
            8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            28元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            glm-5.2
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            不区分阶梯
          </td>

          <td style={{ verticalAlign: "top" }}>
            8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            28元
          </td>
        </tr>

        <tr>
          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            glm-5.1
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤32K
          </td>

          <td style={{ verticalAlign: "top" }}>
            6元
          </td>

          <td style={{ verticalAlign: "top" }}>
            24元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            32K\<Token≤200K
          </td>

          <td style={{ verticalAlign: "top" }}>
            8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            28元
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="日本（东京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "16.73%" }} />

        <col style={{ width: "16.73%" }} />

        <col style={{ width: "16.73%" }} />

        <col style={{ width: "16.73%" }} />

        <col style={{ width: "16.73%" }} />

        <col style={{ width: "16.35%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>模式</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>单次请求的输入Token数</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价（每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价（每百万Token）</strong>

            > <strong>思维链和回答</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            glm-5.4
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            仅思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            不区分阶梯
          </td>

          <td style={{ verticalAlign: "top" }}>
            8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            28元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            glm-5.3
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            仅思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            不区分阶梯
          </td>

          <td style={{ verticalAlign: "top" }}>
            8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            28元
          </td>
        </tr>

        <tr>
          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            glm-5.1

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤32K
          </td>

          <td style={{ verticalAlign: "top" }}>
            6元
          </td>

          <td style={{ verticalAlign: "top" }}>
            24元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            32K\<Token≤200K
          </td>

          <td style={{ verticalAlign: "top" }}>
            8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            28元
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="中国香港">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "15.21%" }} />

        <col style={{ width: "16.72%" }} />

        <col style={{ width: "16.72%" }} />

        <col style={{ width: "18.12%" }} />

        <col style={{ width: "18.12%" }} />

        <col style={{ width: "15.11%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>模式</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>单次请求的输入Token数</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价（每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价（每百万Token）</strong>

            > <strong>思维链和回答</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            glm-5.4
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            仅思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            不区分阶梯
          </td>

          <td style={{ verticalAlign: "top" }}>
            8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            28元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            glm-5.2
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            不区分阶梯
          </td>

          <td style={{ verticalAlign: "top" }}>
            8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            28元
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

### GLM-智谱 <span id="d82dca8e98of9" />

计费规则：按输入Token和输出Token计费。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "20.04%" }} />

        <col style={{ width: "20.04%" }} />

        <col style={{ width: "20.04%" }} />

        <col style={{ width: "20.04%" }} />

        <col style={{ width: "19.84%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>模式</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价（每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价（每百万Token）</strong>

            > <strong>思维链和回答</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>免费额度</strong>[（注）](/zh/model-studio/new-free-quota#977b13081ab56)
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            ZHIPU/GLM-5.4
          </td>

          <td style={{ verticalAlign: "top" }}>
            仅思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            28元
          </td>

          <td style={{ verticalAlign: "top" }}>
            无
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            ZHIPU/GLM-5.3
          </td>

          <td style={{ verticalAlign: "top" }}>
            仅思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            28元
          </td>

          <td style={{ verticalAlign: "top" }}>
            无
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            ZHIPU/GLM-5.3-Flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            仅思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            无
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            ZHIPU/GLM-5.3-FlashX
          </td>

          <td style={{ verticalAlign: "top" }}>
            仅思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            7元
          </td>

          <td style={{ verticalAlign: "top" }}>
            无
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            ZHIPU/GLM-5.2
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            28元
          </td>

          <td style={{ verticalAlign: "top" }}>
            无
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            ZHIPU/GLM-5.1
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            28元
          </td>

          <td style={{ verticalAlign: "top" }}>
            无
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            ZHIPU/GLM-5
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            6元
          </td>

          <td style={{ verticalAlign: "top" }}>
            22元
          </td>

          <td style={{ verticalAlign: "top" }}>
            无
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

### MiniMax <span id="b08cd557f4spf" />

计费规则：按输入Token和输出Token计费。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "20.04%" }} />

        <col style={{ width: "20.04%" }} />

        <col style={{ width: "20.04%" }} />

        <col style={{ width: "20.04%" }} />

        <col style={{ width: "19.84%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>模式</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价（每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价（每百万Token）</strong>

            > <strong>思维链和回答</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>免费额度</strong>[（注）](/zh/model-studio/new-free-quota#977b13081ab56)

            <sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            MiniMax-M2.5
          </td>

          <td style={{ verticalAlign: "top" }}>
            仅思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.1元
          </td>

          <td style={{ verticalAlign: "top" }}>
            8.4元
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

### MiniMax-稀宇科技 <span id="2a394289d6erj" />

计费规则：按输入Token和输出Token计费。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "20.04%" }} />

        <col style={{ width: "20.04%" }} />

        <col style={{ width: "20.04%" }} />

        <col style={{ width: "20.04%" }} />

        <col style={{ width: "19.84%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>模式</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价（每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价（每百万Token）</strong>

            > <strong>思维链和回答</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>免费额度</strong>[（注）](/zh/model-studio/new-free-quota#977b13081ab56)
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            MiniMax/MiniMax-M4

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            仅思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            5元
          </td>

          <td style={{ verticalAlign: "top" }}>
            20元
          </td>

          <td style={{ verticalAlign: "top" }}>
            无
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            MiniMax/MiniMax-M3.1-Flash

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            仅思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            1元
          </td>

          <td style={{ verticalAlign: "top" }}>
            4元
          </td>

          <td style={{ verticalAlign: "top" }}>
            无
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            MiniMax/MiniMax-M3

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            非思考和思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            4.2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            16.8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            无
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            MiniMax/MiniMax-M2.7

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            仅思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.1元
          </td>

          <td style={{ verticalAlign: "top" }}>
            8.4元
          </td>

          <td style={{ verticalAlign: "top" }}>
            无
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            MiniMax/MiniMax-M2.5

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            仅思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.1元
          </td>

          <td style={{ verticalAlign: "top" }}>
            8.4元
          </td>

          <td style={{ verticalAlign: "top" }}>
            无
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            MiniMax/MiniMax-M2.1

            > [上下文缓存](/zh/model-studio/context-cache)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            仅思考模式
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.1元
          </td>

          <td style={{ verticalAlign: "top" }}>
            8.4元
          </td>

          <td style={{ verticalAlign: "top" }}>
            无
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

### MiMo-小米 <span id="iixlr3q9sys4p" />

计费规则：按输入Token和输出Token计费。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "20.04%" }} />

        <col style={{ width: "20.04%" }} />

        <col style={{ width: "20.04%" }} />

        <col style={{ width: "20.04%" }} />

        <col style={{ width: "19.84%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入Token数量</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价（每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价（每百万Token）</strong>

            > <strong>思维链和回答</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>免费额度</strong>[（注）](/zh/model-studio/new-free-quota#977b13081ab56)
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            xiaomi/mimo-v2.6-pro-ultraspeed
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            30元
          </td>

          <td style={{ verticalAlign: "top" }}>
            60元
          </td>

          <td style={{ verticalAlign: "top" }}>
            无
          </td>
        </tr>

        <tr>
          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            xiaomi/mimo-v2.5-pro
          </td>

          <td style={{ verticalAlign: "top" }}>
            0\<Token≤256K
          </td>

          <td style={{ verticalAlign: "top" }}>
            7元
          </td>

          <td style={{ verticalAlign: "top" }}>
            21元
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            无
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            256K\<Token≤1M
          </td>

          <td style={{ verticalAlign: "top" }}>
            14元
          </td>

          <td style={{ verticalAlign: "top" }}>
            42元
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

### Stepfun-阶跃星辰 <span id="ymk7xm2kts5pa" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "25.05%" }} />

        <col style={{ width: "25.05%" }} />

        <col style={{ width: "25.05%" }} />

        <col style={{ width: "24.85%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价（每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价（每百万Token）</strong>

            > <strong>思维链和回答</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>免费额度</strong>[（注）](/zh/model-studio/new-free-quota#977b13081ab56)
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            stepfun/step-3.7-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.35元
          </td>

          <td style={{ verticalAlign: "top" }}>
            8.1元
          </td>

          <td style={{ verticalAlign: "top" }}>
            无
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            stepfun/step-5
          </td>

          <td style={{ verticalAlign: "top" }}>
            7元
          </td>

          <td style={{ verticalAlign: "top" }}>
            20元
          </td>

          <td style={{ verticalAlign: "top" }}>
            无
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            stepfun/step-5-preview
          </td>

          <td style={{ verticalAlign: "top" }}>
            7元
          </td>

          <td style={{ verticalAlign: "top" }}>
            20元
          </td>

          <td style={{ verticalAlign: "top" }}>
            无
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

### Unisound-云知声

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "25.05%" }} />

        <col style={{ width: "25.05%" }} />

        <col style={{ width: "25.05%" }} />

        <col style={{ width: "24.85%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价（每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价（每百万Token）</strong>

            > <strong>思维链和回答</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>免费额度</strong>[（注）](/zh/model-studio/new-free-quota#977b13081ab56)
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            unisound/unisound-u2
          </td>

          <td style={{ verticalAlign: "top" }}>
            1元
          </td>

          <td style={{ verticalAlign: "top" }}>
            2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            无
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

### Ling-蚂蚁数科

<Tabs>
  <Tab title="华北2（北京）">
    <Note>
      表中标注的限时折扣仅供参考，实际折扣以账单为准。
    </Note>

    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "25.05%" }} />

        <col style={{ width: "25.05%" }} />

        <col style={{ width: "25.05%" }} />

        <col style={{ width: "24.85%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价（每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价（每百万Token）</strong>

            > <strong>思维链和回答</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>免费额度</strong>[（注）](/zh/model-studio/new-free-quota#977b13081ab56)
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            antdigital/Ling-3.1-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            原价2元<strong>（限时2.5折）</strong>
          </td>

          <td style={{ verticalAlign: "top" }}>
            原价6元<strong>（限时2.5折）</strong>
          </td>

          <td style={{ verticalAlign: "top" }}>
            无
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            antdigital/ling-3.2-air
          </td>

          <td style={{ verticalAlign: "top" }}>
            2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            6元
          </td>

          <td style={{ verticalAlign: "top" }}>
            无
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

### Xing

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "25.05%" }} />

        <col style={{ width: "25.05%" }} />

        <col style={{ width: "25.05%" }} />

        <col style={{ width: "24.85%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价（每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价（每百万Token）</strong>

            > <strong>思维链和回答</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>免费额度</strong>[（注）](/zh/model-studio/new-free-quota#977b13081ab56)
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            Xing/Xing4.1-Preview
          </td>

          <td style={{ verticalAlign: "top" }}>
            原价1.5元<strong>（限时1折）</strong>
          </td>

          <td style={{ verticalAlign: "top" }}>
            原价6元<strong>（限时1折）</strong>
          </td>

          <td style={{ verticalAlign: "top" }}>
            无
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

## 图像生成 <span id="26310bc5cf4do" />

计费规则：按输入图像和成功生成的 <strong>图像张数</strong>计费。未说明输入图像价格的模型，输入不计费，仅输出计费。

计费公式：`费用 = 输入图像单价 × 输入的图像张数 + 输出图像单价 × 输出的图像张数`。

计费说明：请求失败不产生任何费用，也不消耗免费额度。

<Accordion title="计费示例：部分图像生成失败">
  假设输入图像单价为0，输出图像单价为 0.10元/张。若您调用接口请求生成 4 张图像，但实际仅成功返回 3 张图像的 URL，另 1 张生成失败，系统将仅对成功生成的图像进行计费。

  - 计费数量：3 张。
  - 费用计算：0.1 × 3 = 0.3元。
</Accordion>

### 千问图像生成与编辑 <span id="2e0ddf5c9edy0" />

> 按输入输出的图像张数计费，计费规则请参见[图像生成](model-pricing.md#26310bc5cf4do)。

<Note>
  以下模型仅在华北2（北京）地域下有免费额度，其他地域均无免费额度。
</Note>

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "20.02%" }} /><col style={{ width: "20.02%" }} /><col style={{ width: "20.02%" }} /><col style={{ width: "20.02%" }} /><col style={{ width: "19.92%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出图像分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入单价</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56">（注）</a></p><p><sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup></p></th></tr></thead><tbody><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>qwen-image-3.0-pro</p></td><td style={{ verticalAlign: "top" }}><p>1k</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>0.02元/张</p></td><td style={{ verticalAlign: "top" }}><p>0.25元/张</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>输入输出共10张</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>2k</p></td><td style={{ verticalAlign: "top" }}><p>0.5元/张</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>qwen-image-3.0</p></td><td style={{ verticalAlign: "top" }}><p>1k</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>0.02元/张</p></td><td style={{ verticalAlign: "top" }}><p>0.18元/张</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>输入输出共10张</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>2k</p></td><td style={{ verticalAlign: "top" }}><p>0.18元/张</p></td></tr></tbody></table>
  </Tab>

  <Tab title="美国（弗吉尼亚）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出图像分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入单价</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th></tr></thead><tbody><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>qwen-image-3.0-pro</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>1k</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>0.02元/张</p></td><td style={{ verticalAlign: "top" }}><p>0.25元/张</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>2k</p></td><td style={{ verticalAlign: "top" }}><p>0.5元/张</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>qwen-image-3.0</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>1k</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>0.02元/张</p></td><td style={{ verticalAlign: "top" }}><p>0.18元/张</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>2k</p></td><td style={{ verticalAlign: "top" }}><p>0.18元/张</p></td></tr></tbody></table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出图像分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入单价</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th></tr></thead><tbody><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>qwen-image-3.0-pro</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>1k</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>0.022483元/张</p></td><td style={{ verticalAlign: "top" }}><p>0.299768元/张</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>2k</p></td><td style={{ verticalAlign: "top" }}><p>0.562065元/张</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>qwen-image-3.0-pro</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>1k</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>0.02元/张</p></td><td style={{ verticalAlign: "top" }}><p>0.25元/张</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>2k</p></td><td style={{ verticalAlign: "top" }}><p>0.5元/张</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>qwen-image-3.0</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>1k</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>0.022483元/张</p></td><td style={{ verticalAlign: "top" }}><p>0.224826元/张</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>2k</p></td><td style={{ verticalAlign: "top" }}><p>0.224826元/张</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>qwen-image-3.0</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>1k</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>0.02元/张</p></td><td style={{ verticalAlign: "top" }}><p>0.18元/张</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>2k</p></td><td style={{ verticalAlign: "top" }}><p>0.18元/张</p></td></tr></tbody></table>
  </Tab>

  <Tab title="德国（法兰克福）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出图像分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入单价</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th></tr></thead><tbody><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>qwen-image-3.0-pro</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>1k</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>0.02元/张</p></td><td style={{ verticalAlign: "top" }}><p>0.25元/张</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>2k</p></td><td style={{ verticalAlign: "top" }}><p>0.5元/张</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>qwen-image-3.0</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>1k</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>0.02元/张</p></td><td style={{ verticalAlign: "top" }}><p>0.18元/张</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>2k</p></td><td style={{ verticalAlign: "top" }}><p>0.18元/张</p></td></tr></tbody></table>
  </Tab>

  <Tab title="日本（东京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出图像分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入单价</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th></tr></thead><tbody><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>qwen-image-3.0-pro</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>1k</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>0.02元/张</p></td><td style={{ verticalAlign: "top" }}><p>0.25元/张</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>2k</p></td><td style={{ verticalAlign: "top" }}><p>0.5元/张</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>qwen-image-3.0</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>1k</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>0.02元/张</p></td><td style={{ verticalAlign: "top" }}><p>0.18元/张</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>2k</p></td><td style={{ verticalAlign: "top" }}><p>0.18元/张</p></td></tr></tbody></table>
  </Tab>

  <Tab title="中国香港">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出图像分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入单价</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th></tr></thead><tbody><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>qwen-image-3.0-pro</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>1k</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>0.02元/张</p></td><td style={{ verticalAlign: "top" }}><p>0.25元/张</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>2k</p></td><td style={{ verticalAlign: "top" }}><p>0.5元/张</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>qwen-image-3.0</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>1k</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>0.02元/张</p></td><td style={{ verticalAlign: "top" }}><p>0.18元/张</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>2k</p></td><td style={{ verticalAlign: "top" }}><p>0.18元/张</p></td></tr></tbody></table>
  </Tab>
</Tabs>

#### 千问图像生成与编辑2.0系列 <span id="qwen-image-2-0-series-pricing" />

qwen-image-2.0 系列按张计费，支持文生图与图生图/图像编辑，各地域单价如下。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "33.4%" }} /><col style={{ width: "33.4%" }} /><col style={{ width: "33.19%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>qwen-image-2.1-pro</p></td><td style={{ verticalAlign: "top" }}><p>0.25元/张</p></td><td style={{ verticalAlign: "top" }}><p>10张</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-image-2.1-turbo</p></td><td style={{ verticalAlign: "top" }}><p>0.1元/张</p></td><td style={{ verticalAlign: "top" }}><p>10张</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-image-2.0-pro</p></td><td style={{ verticalAlign: "top" }}><p>0.5元/张</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-image-2.0-pro-2026-06-22</p></td><td style={{ verticalAlign: "top" }}><p>0.5元/张</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-image-2.0-pro-2026-04-22</p></td><td style={{ verticalAlign: "top" }}><p>0.5元/张</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-image-2.0-pro-2026-03-03</p></td><td style={{ verticalAlign: "top" }}><p>0.5元/张</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-image-2.0</p></td><td style={{ verticalAlign: "top" }}><p>0.2元/张</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-image-2.0-2026-03-03</p></td><td style={{ verticalAlign: "top" }}><p>0.2元/张</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr></tbody></table>
  </Tab>

  <Tab title="美国（弗吉尼亚）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "33.4%" }} /><col style={{ width: "33.4%" }} /><col style={{ width: "33.19%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>qwen-image-2.1-pro</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>0.25元/张</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-image-2.1-turbo</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>0.1元/张</p></td></tr></tbody></table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "33.4%" }} /><col style={{ width: "33.4%" }} /><col style={{ width: "33.19%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>qwen-image-2.1-pro</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>0.283404元/张</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-image-2.1-turbo</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>0.113362元/张</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-image-2.0-pro</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>0.550443元/张</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-image-2.0-pro-2026-06-22</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>0.550443元/张</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-image-2.0-pro-2026-04-22</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>0.550443元/张</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-image-2.0-pro-2026-03-03</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>0.550443元/张</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-image-2.0</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>0.256873元/张</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-image-2.0-2026-03-03</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>0.256873元/张</p></td></tr></tbody></table>
  </Tab>

  <Tab title="德国（法兰克福）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "33.4%" }} /><col style={{ width: "33.4%" }} /><col style={{ width: "33.19%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>qwen-image-2.1-pro</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>0.25元/张</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-image-2.1-turbo</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>0.1元/张</p></td></tr></tbody></table>
  </Tab>

  <Tab title="日本（东京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "33.4%" }} /><col style={{ width: "33.4%" }} /><col style={{ width: "33.19%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>qwen-image-2.1-pro</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>0.25元/张</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-image-2.1-turbo</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>0.1元/张</p></td></tr></tbody></table>
  </Tab>

  <Tab title="中国香港">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "33.4%" }} /><col style={{ width: "33.4%" }} /><col style={{ width: "33.19%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>qwen-image-2.1-pro</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>0.25元/张</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-image-2.1-turbo</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>0.1元/张</p></td></tr></tbody></table>
  </Tab>
</Tabs>

### 千问图像翻译 <span id="a3250eda6bgjx" />

> 仅输出计费，计费规则请参见[图像生成](model-pricing.md#26310bc5cf4do)。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "33.333333%" }} /><col style={{ width: "33.333333%" }} /><col style={{ width: "33.333333%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56">（注）</a></p><p><sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>qwen-mt-image-2.0</p></td><td style={{ verticalAlign: "top" }}><p>0.004元/张</p></td><td style={{ verticalAlign: "top" }}><p>100张</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-mt-image</p></td><td style={{ verticalAlign: "top" }}><p>0.003元/张</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr></tbody></table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "33.333333%" }} /><col style={{ width: "33.333333%" }} /><col style={{ width: "33.333333%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>qwen-mt-image-2.0</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>0.004375元/张</p></td></tr></tbody></table>
  </Tab>
</Tabs>

### Z-Image <span id="6713612f55h4l" />

> 仅输出计费，计费规则请参见[图像生成](model-pricing.md#26310bc5cf4do)。

<Note>
  以下模型所有地域均无免费额度。
</Note>

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "33.4%" }} /><col style={{ width: "33.4%" }} /><col style={{ width: "33.2%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56">（注）</a></p><p><sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>z-image-turbo</p></td><td style={{ verticalAlign: "top" }}><p>关闭提示词改写（<code>prompt\_extend=false</code>）：0.1元/张</p><p>开启提示词改写（<code>prompt\_extend=true</code>）：0.2元/张</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr></tbody></table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "33.333333%" }} /><col style={{ width: "33.333333%" }} /><col style={{ width: "33.333333%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>z-image-turbo</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>关闭提示词改写（<code>prompt\_extend=false</code>）：0.110089元/张</p><p>开启提示词改写（<code>prompt\_extend=true</code>）：0.220177元/张</p></td></tr></tbody></table>
  </Tab>
</Tabs>

### 万相文生图 <span id="0006b52b83ua9" />

> 仅输出计费，计费规则请参见[图像生成](model-pricing.md#26310bc5cf4do)。

<Note>
  以下模型所有地域均无免费额度。
</Note>

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "33.333333%" }} /><col style={{ width: "33.333333%" }} /><col style={{ width: "33.333333%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56">（注）</a></p><p><sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>wan2.6-t2i</p></td><td style={{ verticalAlign: "top" }}><p>0.20元/张</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.5-t2i-preview</p></td><td style={{ verticalAlign: "top" }}><p>0.20元/张</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.2-t2i-plus</p></td><td style={{ verticalAlign: "top" }}><p>0.20元/张</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.2-t2i-flash</p></td><td style={{ verticalAlign: "top" }}><p>0.14元/张</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wanx2.1-t2i-plus</p></td><td style={{ verticalAlign: "top" }}><p>0.20元/张</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wanx2.1-t2i-turbo</p></td><td style={{ verticalAlign: "top" }}><p>0.14元/张</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wanx2.0-t2i-turbo</p></td><td style={{ verticalAlign: "top" }}><p>0.04元/张</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wanx-v1</p></td><td style={{ verticalAlign: "top" }}><p>0.16元/张</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr></tbody></table>
  </Tab>

  <Tab title="美国（弗吉尼亚）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "33.333333%" }} /><col style={{ width: "33.333333%" }} /><col style={{ width: "33.333333%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>wan2.6-t2i</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>0.20元/张</p></td></tr></tbody></table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "33.333333%" }} /><col style={{ width: "33.333333%" }} /><col style={{ width: "33.333333%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>wan2.6-t2i</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>0.220177元/张</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.5-t2i-preview</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>0.220177元/张</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.2-t2i-plus</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>0.366962元/张</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.2-t2i-flash</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>0.183481元/张</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.1-t2i-plus</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>0.366962元/张</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.1-t2i-turbo</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>0.183481元/张</p></td></tr></tbody></table>
  </Tab>

  <Tab title="德国（法兰克福）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "33.333333%" }} /><col style={{ width: "33.333333%" }} /><col style={{ width: "33.333333%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>wan2.6-t2i</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>0.20元/张</p></td></tr></tbody></table>
  </Tab>
</Tabs>

### 万相图像生成与编辑 <span id="e2540d71a2utl" />

> 仅输出计费，计费规则请参见[图像生成](model-pricing.md#26310bc5cf4do)。

<Note>
  以下模型仅在华北2（北京）地域下有免费额度，其他地域均无免费额度。
</Note>

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "33.4%" }} /><col style={{ width: "33.4%" }} /><col style={{ width: "33.2%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56">（注）</a></p><p><sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>wan2.7-image-pro</p></td><td style={{ verticalAlign: "top" }}><p>0.50元/张</p></td><td style={{ verticalAlign: "top" }}><p>50张</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.7-image</p></td><td style={{ verticalAlign: "top" }}><p>0.20元/张</p></td><td style={{ verticalAlign: "top" }}><p>50张</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.6-image</p></td><td style={{ verticalAlign: "top" }}><p>0.20元/张</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr></tbody></table>
  </Tab>

  <Tab title="美国（弗吉尼亚）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "33.333333%" }} /><col style={{ width: "33.333333%" }} /><col style={{ width: "33.333333%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>wan2.6-image</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>0.20元/张</p></td></tr></tbody></table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "33.333333%" }} /><col style={{ width: "33.333333%" }} /><col style={{ width: "33.333333%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>wan2.7-image-pro</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>0.562065元/张</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.7-image</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>0.224826元/张</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.6-image</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>0.220177元/张</p></td></tr></tbody></table>
  </Tab>

  <Tab title="德国（法兰克福）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "33.333333%" }} /><col style={{ width: "33.333333%" }} /><col style={{ width: "33.333333%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>wan2.6-image</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>0.20元/张</p></td></tr></tbody></table>
  </Tab>

  <Tab title="日本（东京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "33.333333%" }} /><col style={{ width: "33.333333%" }} /><col style={{ width: "33.333333%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>wan2.7-image</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>0.2元/张</p></td></tr></tbody></table>
  </Tab>
</Tabs>

### 万相通用图像编辑 <span id="d4c994ef10xnk" />

> 仅输出计费，计费规则请参见[图像生成](model-pricing.md#26310bc5cf4do)。

<Note>
  以下模型所有地域均无免费额度。
</Note>

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "33.333333%" }} /><col style={{ width: "33.333333%" }} /><col style={{ width: "33.333333%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56">（注）</a></p><p><sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>wan2.5-i2i-preview</p></td><td style={{ verticalAlign: "top" }}><p>0.20元/张</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wanx2.1-imageedit</p></td><td style={{ verticalAlign: "top" }}><p>0.14元/张</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr></tbody></table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "33.333333%" }} /><col style={{ width: "33.333333%" }} /><col style={{ width: "33.333333%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>wan2.5-i2i-preview</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>0.220177元/张</p></td></tr></tbody></table>
  </Tab>
</Tabs>

### 万相涂鸦作画 <span id="8ec91f510bdc1" />

> 仅输出计费，计费规则请参见[图像生成](model-pricing.md#26310bc5cf4do)。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "33.333333%" }} /><col style={{ width: "33.333333%" }} /><col style={{ width: "33.333333%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56">（注）</a></p><p><sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>wanx-sketch-to-image-lite</p></td><td style={{ verticalAlign: "top" }}><p>0.06元/张</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr></tbody></table>
  </Tab>
</Tabs>

### 万相图像局部重绘 <span id="b137ab86a1nxu" />

> 仅输出计费，计费规则请参见[图像生成](model-pricing.md#26310bc5cf4do)。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "33.333333%" }} />

        <col style={{ width: "33.333333%" }} />

        <col style={{ width: "33.333333%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>免费额度</strong>[（注）](/zh/model-studio/new-free-quota#977b13081ab56)

            <sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            wanx-x-painting
          </td>

          <td style={{ verticalAlign: "top" }}>
            目前仅供免费体验。

            > 免费额度用完后不可调用，推荐参考[图像编辑-千问](/zh/model-studio/qwen-image-edit-guide)或[图像编辑-万相2.1](/zh/model-studio/wanx-image-edit)获取替代方案。
          </td>

          <td style={{ verticalAlign: "top" }}>
            500张
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

### 人像风格重绘 <span id="76284e83757dy" />

> 仅输出计费，计费规则请参见[图像生成](model-pricing.md#26310bc5cf4do)。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "33.333333%" }} /><col style={{ width: "33.333333%" }} /><col style={{ width: "33.333333%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56">（注）</a></p><p><sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>wanx-style-repaint-v1</p></td><td style={{ verticalAlign: "top" }}><p>0.12元/张</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr></tbody></table>
  </Tab>
</Tabs>

### 人物实例分割 <span id="d9f01a23eccze" />

> 仅输出计费，计费规则请参见[图像生成](model-pricing.md#26310bc5cf4do)。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "33.4%" }} />

        <col style={{ width: "33.4%" }} />

        <col style={{ width: "33.2%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>免费额度</strong>[（注）](/zh/model-studio/new-free-quota#977b13081ab56)

            <sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            image-instance-segmentation
          </td>

          <td style={{ verticalAlign: "top" }}>
            目前仅供免费体验。

            > 免费额度用完后不可调用。
          </td>

          <td style={{ verticalAlign: "top" }}>
            500张
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

### 图像擦除补全 <span id="aa397c10f2zi5" />

> 仅输出计费，计费规则请参见[图像生成](model-pricing.md#26310bc5cf4do)。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "33.333333%" }} />

        <col style={{ width: "33.333333%" }} />

        <col style={{ width: "33.333333%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>免费额度</strong>[（注）](/zh/model-studio/new-free-quota#977b13081ab56)

            <sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            image-erase-completion
          </td>

          <td style={{ verticalAlign: "top" }}>
            目前仅供免费体验。

            > 免费额度用完后不可调用，推荐参考[图像编辑-千问](/zh/model-studio/qwen-image-edit-guide)或[图像编辑-万相2.1](/zh/model-studio/wanx-image-edit)获取替代方案。
          </td>

          <td style={{ verticalAlign: "top" }}>
            500张
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

### 虚拟模特 <span id="968173a2513m7" />

> 仅输出计费，计费规则请参见[图像生成](model-pricing.md#26310bc5cf4do)。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "33.333333%" }} />

        <col style={{ width: "33.333333%" }} />

        <col style={{ width: "33.333333%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>免费额度</strong>[（注）](/zh/model-studio/new-free-quota#977b13081ab56)

            <sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            wanx-virtualmodel
          </td>

          <td style={{ verticalAlign: "top" }}>
            目前仅供免费体验。

            > 免费额度用完后不可调用，推荐参考[图像编辑-千问](/zh/model-studio/qwen-image-edit-guide)或[图像编辑-万相2.1](/zh/model-studio/wanx-image-edit)获取替代方案。
          </td>

          <td style={{ verticalAlign: "top" }}>
            500张
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            virtualmodel-v2
          </td>

          <td style={{ verticalAlign: "top" }}>
            目前仅供免费体验。

            > 免费额度用完后不可调用，推荐参考[图像编辑-千问](/zh/model-studio/qwen-image-edit-guide)或[图像编辑-万相2.1](/zh/model-studio/wanx-image-edit)获取替代方案。
          </td>

          <td style={{ verticalAlign: "top" }}>
            500张
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

### 鞋靴模特 <span id="6cd2901ba7ocm" />

> 仅输出计费，计费规则请参见[图像生成](model-pricing.md#26310bc5cf4do)。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "33.333333%" }} />

        <col style={{ width: "33.333333%" }} />

        <col style={{ width: "33.333333%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>免费额度</strong>[（注）](/zh/model-studio/new-free-quota#977b13081ab56)

            <sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            shoemodel-v1
          </td>

          <td style={{ verticalAlign: "top" }}>
            目前仅供免费体验。

            > 免费额度用完后不可调用。
          </td>

          <td style={{ verticalAlign: "top" }}>
            500张
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

### 创意海报生成 <span id="2a22582736kab" />

> 仅输出计费，计费规则请参见[图像生成](model-pricing.md#26310bc5cf4do)。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "33.333333%" }} />

        <col style={{ width: "33.333333%" }} />

        <col style={{ width: "33.333333%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>免费额度</strong>[（注）](/zh/model-studio/new-free-quota#977b13081ab56)

            <sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            wanx-poster-generation-v1
          </td>

          <td style={{ verticalAlign: "top" }}>
            目前仅供免费体验。

            > 免费额度用完后不可调用，推荐参考[图像编辑-千问](/zh/model-studio/qwen-image-edit-guide)或[图像编辑-万相2.1](/zh/model-studio/wanx-image-edit)获取替代方案。
          </td>

          <td style={{ verticalAlign: "top" }}>
            500张
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

### 人物写真生成-FaceChain <span id="88756e5f858dv" />

- facechain-facedetect：限时免费。
- facechain-finetune：按训练次数计费，请求失败不计费。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "33.42%" }} /><col style={{ width: "33.42%" }} /><col style={{ width: "33.16%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>单价</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56">（注）</a></p><p><sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>facechain-facedetect</p></td><td style={{ verticalAlign: "top" }}><p>限时免费</p></td><td style={{ verticalAlign: "top" }}><p>限时免费</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>facechain-finetune</p></td><td style={{ verticalAlign: "top" }}><p>2.5元/次</p></td><td style={{ verticalAlign: "top" }}><p>50次</p></td></tr></tbody></table>
  </Tab>
</Tabs>

## 图像生成-第三方模型 <span id="dc5de83bf45os" />

### 可灵-图像生成 <span id="kli002a0h3001" />

计费规则：输入的参考图、参考主体和输出图像均计费，计费单位为积分。1 个参考主体按 1 张参考图计；单图与组图分开计费。积分从 API 接口返回的 `usage.credits_consumed` 字段获取，详见[图像生成 API 参考](https://help.aliyun.com/zh/model-studio/kling-image-generation-api-reference)和[长图生成 API 参考](https://help.aliyun.com/zh/model-studio/kling-long-image-generation-api-reference)。

计费公式：`1 积分 = 0.025 元人民币`，`费用（元）= 总积分 × 0.025`。

- kling/kling-v4-image-generation：`总积分 =（输入参考图数量 + 输入参考主体数量）× 输入单价 + 输出张数 × 输出单价`。
- kling/kling-v4-long-image-generation：`总积分 = 输入参考图数量 × 输入单价 + 输出张数 × 输出单价`。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "26%" }} />

        <col style={{ width: "24%" }} />

        <col style={{ width: "12%" }} />

        <col style={{ width: "12%" }} />

        <col style={{ width: "14%" }} />

        <col style={{ width: "12%" }} />
      </colgroup>

      <thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>计费项</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>长图长度</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出图像分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>单价</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56">（注）</a></p></th></tr></thead>

      <tbody>
        <tr><td rowSpan={8} style={{ verticalAlign: "top" }}><p>kling/kling-v4-image-generation</p></td><td style={{ verticalAlign: "top" }}><p>输入参考图</p></td><td style={{ verticalAlign: "top" }}><p>-</p></td><td style={{ verticalAlign: "top" }}><p>-</p></td><td style={{ verticalAlign: "top" }}><p>0.8积分/张</p></td><td rowSpan={8} style={{ verticalAlign: "top" }}><p>无</p></td></tr>
        <tr><td style={{ verticalAlign: "top" }}><p>输入参考主体</p></td><td style={{ verticalAlign: "top" }}><p>-</p></td><td style={{ verticalAlign: "top" }}><p>-</p></td><td style={{ verticalAlign: "top" }}><p>0.8积分/个</p></td></tr>
        <tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>输出单图</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>-</p></td><td style={{ verticalAlign: "top" }}><p>2K</p></td><td style={{ verticalAlign: "top" }}><p>16积分/张</p></td></tr>
        <tr><td style={{ verticalAlign: "top" }}><p>4K</p></td><td style={{ verticalAlign: "top" }}><p>24积分/张</p></td></tr>
        <tr><td style={{ verticalAlign: "top" }}><p>8K</p></td><td style={{ verticalAlign: "top" }}><p>40积分/张</p></td></tr>
        <tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>输出组图</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>-</p></td><td style={{ verticalAlign: "top" }}><p>2K</p></td><td style={{ verticalAlign: "top" }}><p>16积分/张</p></td></tr>
        <tr><td style={{ verticalAlign: "top" }}><p>4K</p></td><td style={{ verticalAlign: "top" }}><p>24积分/张</p></td></tr>
        <tr><td style={{ verticalAlign: "top" }}><p>8K</p></td><td style={{ verticalAlign: "top" }}><p>40积分/张</p></td></tr>
        <tr><td rowSpan={9} style={{ verticalAlign: "top" }}><p>kling/kling-v4-long-image-generation</p></td><td style={{ verticalAlign: "top" }}><p>输入参考图</p></td><td style={{ verticalAlign: "top" }}><p>-</p></td><td style={{ verticalAlign: "top" }}><p>-</p></td><td style={{ verticalAlign: "top" }}><p>0.8积分/张</p></td><td rowSpan={9} style={{ verticalAlign: "top" }}><p>无</p></td></tr>
        <tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>输出长图：网页设计</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>-</p></td><td style={{ verticalAlign: "top" }}><p>1K</p></td><td style={{ verticalAlign: "top" }}><p>140积分/张</p></td></tr>
        <tr><td style={{ verticalAlign: "top" }}><p>2K</p></td><td style={{ verticalAlign: "top" }}><p>152积分/张</p></td></tr>
        <tr><td rowSpan={6} style={{ verticalAlign: "top" }}><p>输出长图：电商详情页</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>短（short）</p></td><td style={{ verticalAlign: "top" }}><p>1K</p></td><td style={{ verticalAlign: "top" }}><p>60积分/张</p></td></tr>
        <tr><td style={{ verticalAlign: "top" }}><p>2K</p></td><td style={{ verticalAlign: "top" }}><p>72积分/张</p></td></tr>
        <tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>中（medium）</p></td><td style={{ verticalAlign: "top" }}><p>1K</p></td><td style={{ verticalAlign: "top" }}><p>120积分/张</p></td></tr>
        <tr><td style={{ verticalAlign: "top" }}><p>2K</p></td><td style={{ verticalAlign: "top" }}><p>140积分/张</p></td></tr>
        <tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>长（long）</p></td><td style={{ verticalAlign: "top" }}><p>1K</p></td><td style={{ verticalAlign: "top" }}><p>200积分/张</p></td></tr>
        <tr><td style={{ verticalAlign: "top" }}><p>2K</p></td><td style={{ verticalAlign: "top" }}><p>220积分/张</p></td></tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

---

计费规则：输入不计费，仅按成功生成的图像张数计费，输出单价按模型和分辨率确定。请求失败不产生任何费用，也不消耗免费额度。

计费公式：`费用 = 对应分辨率的输出图像单价 × 成功生成的图像张数`。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "40%" }} />

        <col style={{ width: "20%" }} />

        <col style={{ width: "20%" }} />

        <col style={{ width: "20%" }} />
      </colgroup>

      <thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出图像分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56">（注）</a></p></th></tr></thead>

      <tbody>
        <tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>kling/kling-v3-image-generation</p></td><td style={{ verticalAlign: "top" }}><p>1K</p></td><td style={{ verticalAlign: "top" }}><p>0.2元/张</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>无</p></td></tr>
        <tr><td style={{ verticalAlign: "top" }}><p>2K</p></td><td style={{ verticalAlign: "top" }}><p>0.2元/张</p></td></tr>
        <tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>kling/kling-v3-omni-image-generation</p></td><td style={{ verticalAlign: "top" }}><p>1K</p></td><td style={{ verticalAlign: "top" }}><p>0.2元/张</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>无</p></td></tr>
        <tr><td style={{ verticalAlign: "top" }}><p>2K</p></td><td style={{ verticalAlign: "top" }}><p>0.2元/张</p></td></tr>
        <tr><td style={{ verticalAlign: "top" }}><p>4K</p></td><td style={{ verticalAlign: "top" }}><p>0.4元/张</p></td></tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

### Vidu-图像生成 <span id="vidu-img-billing-h3" />

计费规则：输入（图像、文本）和输出（图像、文本）均计费，按Token用量换算为积分，计费单位为积分。积分从API接口返回的[`usage.credits_consumed`](https://help.aliyun.com/zh/model-studio/vidu-image-generation-api-reference#vidu_resp2_hdr_h4)字段获取。

计费公式：

- `积分 = （输入图像tokens × 54 + 输入文本tokens × 34 + 输出总tokens × 200） / 31250`，按小数点后两位向上取整。
- Token用量全部为0时，分子按625000计，积分 = 625000 / 31250 = 20。

计费示例：积分 =（0 × 54 + 120 × 34 + 180 × 200） / 31250 = 40080 / 31250 = 1.28256，按小数点后两位向上取整得1.29。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "35%" }} /><col style={{ width: "30%" }} /><col style={{ width: "35%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>单价（原厂积分单价）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56">（注）</a></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>vidu/vidu-i2.5-fos\_reference2image</p></td><td style={{ verticalAlign: "top" }}><p>0.03125元/积分</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>vidu/vidu-i2.5-solis\_reference2image</p></td><td style={{ verticalAlign: "top" }}><p>0.03125元/积分</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr></tbody></table>
  </Tab>
</Tabs>

---

计费规则：输入不计费，仅按成功生成的图像张数计费。请求失败不产生任何费用，也不消耗免费额度。

计费公式：`费用 = 输出图像单价 × 输出的图像张数`。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25.05%" }} /><col style={{ width: "25.05%" }} /><col style={{ width: "25.05%" }} /><col style={{ width: "24.85%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出图像分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56">（注）</a></p></th></tr></thead><tbody><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>vidu/viduq3.1-fast\_reference2image</p></td><td style={{ verticalAlign: "top" }}><p>1K</p></td><td style={{ verticalAlign: "top" }}><p>0.25元/张</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>2K</p></td><td style={{ verticalAlign: "top" }}><p>0.34375元/张</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>4K</p></td><td style={{ verticalAlign: "top" }}><p>0.71875元/张</p></td></tr><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>vidu/vidu-image\_reference2image</p></td><td style={{ verticalAlign: "top" }}><p>1K</p></td><td style={{ verticalAlign: "top" }}><p>0.625元/张</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>2K</p></td><td style={{ verticalAlign: "top" }}><p>1元/张</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>4K</p></td><td style={{ verticalAlign: "top" }}><p>1.46875元/张</p></td></tr><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>vidu/vidu-image-pro\_reference2image</p></td><td style={{ verticalAlign: "top" }}><p>1K</p></td><td style={{ verticalAlign: "top" }}><p>1.6875元/张</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>2K</p></td><td style={{ verticalAlign: "top" }}><p>3.1875元/张</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>4K</p></td><td style={{ verticalAlign: "top" }}><p>5.125元/张</p></td></tr><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>vidu/vidu-image-lite\_reference2image</p></td><td style={{ verticalAlign: "top" }}><p>1K</p></td><td style={{ verticalAlign: "top" }}><p>0.3125元/张</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>2K</p></td><td style={{ verticalAlign: "top" }}><p>0.34375元/张</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>4K</p></td><td style={{ verticalAlign: "top" }}><p>0.40625元/张</p></td></tr><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>vidu/viduq3-fast\_reference2image</p></td><td style={{ verticalAlign: "top" }}><p>1K</p></td><td style={{ verticalAlign: "top" }}><p>0.46875元/张</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>2K</p></td><td style={{ verticalAlign: "top" }}><p>0.78125元/张</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>4K</p></td><td style={{ verticalAlign: "top" }}><p>1.09375元/张</p></td></tr><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>vidu/viduq2-pro\_reference2image</p></td><td style={{ verticalAlign: "top" }}><p>1K</p></td><td style={{ verticalAlign: "top" }}><p>0.9375元/张</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>2K</p></td><td style={{ verticalAlign: "top" }}><p>0.9375元/张</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>4K</p></td><td style={{ verticalAlign: "top" }}><p>1.71875元/张</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>vidu/viduq2-fast\_reference2image</p></td><td style={{ verticalAlign: "top" }}><p>1K</p></td><td style={{ verticalAlign: "top" }}><p>0.28125元/张</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr></tbody></table>
  </Tab>
</Tabs>

## 语音识别 <span id="speech-recognition-pricing" /> <span id="696c1bf328gf9" /> <span id="语音识别-语音转文本-与翻译-语音转成指定语种的文本" />

### Qwen-Audio-ASR <span id="c5c66a1bbfvke" />

计费规则：

- `qwen-audio-3.1-asr-flash`：按输入和输出 Token 数分别计费。
- `qwen-audio-3.0-asr-flash`：按输入音频的秒数计费，输出不计费。

<Note>
  以下模型仅在华北2（北京）地域下有免费额度，其他地域均无免费额度。
</Note>

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "35%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><strong>模型 ID（Model ID）</strong></th><th style={{ verticalAlign: "top" }}><strong>输入单价</strong></th><th style={{ verticalAlign: "top" }}><strong>输出单价</strong></th><th style={{ verticalAlign: "top" }}><p style={{ marginTop: 0 }}><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56">（注）</a></p><p><sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><span>qwen-audio-3.1-asr-flash</span></td><td style={{ verticalAlign: "top" }}>0.8元/百万 Token</td><td style={{ verticalAlign: "top" }}>2.7元/百万 Token</td><td style={{ verticalAlign: "top" }}>100万 Token</td></tr><tr><td style={{ verticalAlign: "top" }}><span>qwen-audio-3.0-asr-flash</span></td><td style={{ verticalAlign: "top" }}>0.00022元/秒</td><td style={{ verticalAlign: "top" }}>不计费</td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr></tbody></table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "40%" }} /><col style={{ width: "15%" }} /><col style={{ width: "20%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><strong>模型 ID（Model ID）</strong></th><th style={{ verticalAlign: "top" }}><strong>服务部署范围</strong></th><th style={{ verticalAlign: "top" }}><strong>输入单价</strong></th><th style={{ verticalAlign: "top" }}><strong>输出单价</strong></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><span>qwen-audio-3.1-asr-flash</span></td><td style={{ verticalAlign: "top" }}>国际</td><td style={{ verticalAlign: "top" }}>1.094元/百万 Token</td><td style={{ verticalAlign: "top" }}>3.427元/百万 Token</td></tr><tr><td style={{ verticalAlign: "top" }}><span>qwen-audio-3.0-asr-flash</span></td><td style={{ verticalAlign: "top" }}>国际</td><td style={{ verticalAlign: "top" }}>0.00026元/秒</td><td style={{ verticalAlign: "top" }}>不计费</td></tr></tbody></table>
  </Tab>
</Tabs>

### Qwen-Audio-ASR-Streaming <span id="1681755cc2kcb" />

计费规则：

- `qwen-audio-3.1-asr-flash-streaming`：按输入和输出 Token 数分别计费。
- `qwen-audio-3.0-asr-flash-streaming`：按输入音频的秒数计费，输出不计费。

<Note>
  以下模型仅在华北2（北京）地域下有免费额度，其他地域均无免费额度。
</Note>

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "35%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><strong>模型 ID（Model ID）</strong></th><th style={{ verticalAlign: "top" }}><strong>输入单价</strong></th><th style={{ verticalAlign: "top" }}><strong>输出单价</strong></th><th style={{ verticalAlign: "top" }}><p style={{ marginTop: 0 }}><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56">（注）</a></p><p><sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><span>qwen-audio-3.1-asr-flash-streaming</span></td><td style={{ verticalAlign: "top" }}>6元/百万 Token</td><td style={{ verticalAlign: "top" }}>4.5元/百万 Token</td><td style={{ verticalAlign: "top" }}>100万 Token</td></tr><tr><td style={{ verticalAlign: "top" }}><span>qwen-audio-3.0-asr-flash-streaming</span></td><td style={{ verticalAlign: "top" }}>0.00033元/秒</td><td style={{ verticalAlign: "top" }}>不计费</td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr></tbody></table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "40%" }} /><col style={{ width: "15%" }} /><col style={{ width: "20%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><strong>模型 ID（Model ID）</strong></th><th style={{ verticalAlign: "top" }}><strong>服务部署范围</strong></th><th style={{ verticalAlign: "top" }}><strong>输入单价</strong></th><th style={{ verticalAlign: "top" }}><strong>输出单价</strong></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><span>qwen-audio-3.1-asr-flash-streaming</span></td><td style={{ verticalAlign: "top" }}>国际</td><td style={{ verticalAlign: "top" }}>6.781元/百万 Token</td><td style={{ verticalAlign: "top" }}>5.104元/百万 Token</td></tr><tr><td style={{ verticalAlign: "top" }}><span>qwen-audio-3.0-asr-flash-streaming</span></td><td style={{ verticalAlign: "top" }}>国际</td><td style={{ verticalAlign: "top" }}>0.00066元/秒</td><td style={{ verticalAlign: "top" }}>不计费</td></tr></tbody></table>
  </Tab>

  <Tab title="德国（法兰克福）">
    部署范围：欧盟

    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "50%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />
      </colgroup>

      <thead><tr><th>模型 ID（Model ID）</th><th>输入单价</th><th>输出单价</th></tr></thead>
      <tbody><tr><td>qwen-audio-3.0-asr-flash-streaming</td><td>0.00066 元/秒</td><td>不计费</td></tr></tbody>
    </table>
  </Tab>
</Tabs>

### Qwen-Audio-ASR-Filetrans <span id="0fa27e11f4nq5" />

计费规则：

- `qwen-audio-3.1-asr-flash-filetrans`：按输入和输出 Token 数分别计费。
- `qwen-audio-3.0-asr-flash-filetrans`：按输入音频的秒数计费，输出不计费。

<Note>
  以下模型仅在华北2（北京）地域下有免费额度，其他地域均无免费额度。
</Note>

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "35%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><strong>模型 ID（Model ID）</strong></th><th style={{ verticalAlign: "top" }}><strong>输入单价</strong></th><th style={{ verticalAlign: "top" }}><strong>输出单价</strong></th><th style={{ verticalAlign: "top" }}><p style={{ marginTop: 0 }}><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56">（注）</a></p><p><sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><span>qwen-audio-3.1-asr-flash-filetrans</span></td><td style={{ verticalAlign: "top" }}>0.8元/百万 Token</td><td style={{ verticalAlign: "top" }}>2.7元/百万 Token</td><td style={{ verticalAlign: "top" }}>100万 Token</td></tr><tr><td style={{ verticalAlign: "top" }}><span>qwen-audio-3.0-asr-flash-filetrans</span></td><td style={{ verticalAlign: "top" }}>0.00022元/秒</td><td style={{ verticalAlign: "top" }}>不计费</td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr></tbody></table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "40%" }} /><col style={{ width: "15%" }} /><col style={{ width: "20%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><strong>模型 ID（Model ID）</strong></th><th style={{ verticalAlign: "top" }}><strong>服务部署范围</strong></th><th style={{ verticalAlign: "top" }}><strong>输入单价</strong></th><th style={{ verticalAlign: "top" }}><strong>输出单价</strong></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><span>qwen-audio-3.1-asr-flash-filetrans</span></td><td style={{ verticalAlign: "top" }}>国际</td><td style={{ verticalAlign: "top" }}>1.094元/百万 Token</td><td style={{ verticalAlign: "top" }}>3.427元/百万 Token</td></tr><tr><td style={{ verticalAlign: "top" }}><span>qwen-audio-3.0-asr-flash-filetrans</span></td><td style={{ verticalAlign: "top" }}>国际</td><td style={{ verticalAlign: "top" }}>0.00026元/秒</td><td style={{ verticalAlign: "top" }}>不计费</td></tr></tbody></table>
  </Tab>
</Tabs>

### Qwen-Audio-ASR-Message <span id="asr-message" />

计费规则：按输入和输出 Token 数计费。

<Note>
  以下模型仅在华北2（北京）地域下有免费额度，其他地域均无免费额度。
</Note>

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "35%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}>模型 ID（Model ID）</th><th style={{ verticalAlign: "top" }}>输入单价（每百万Token）</th><th style={{ verticalAlign: "top" }}>输出单价（每百万Token）</th><th style={{ verticalAlign: "top" }}><p>免费额度<a href="/zh/model-studio/new-free-quota#977b13081ab56">（注）</a></p><p><sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}>qwen-audio-3.1-asr-flash-message</td><td style={{ verticalAlign: "top" }}>6元</td><td style={{ verticalAlign: "top" }}>4.5元</td><td style={{ verticalAlign: "top" }}>100万Token</td></tr></tbody></table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "38%" }} /><col style={{ width: "16%" }} /><col style={{ width: "23%" }} /><col style={{ width: "23%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}>模型 ID（Model ID）</th><th style={{ verticalAlign: "top" }}>服务部署范围</th><th style={{ verticalAlign: "top" }}>输入单价（每百万Token）</th><th style={{ verticalAlign: "top" }}>输出单价（每百万Token）</th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}>qwen-audio-3.1-asr-flash-message</td><td style={{ verticalAlign: "top" }}>国际</td><td style={{ verticalAlign: "top" }}>6.781元</td><td style={{ verticalAlign: "top" }}>5.104元</td></tr></tbody></table>
  </Tab>
</Tabs>

### 千问ASR <span id="dbf1305ef4a69" />

<Note>
  以下模型所有地域均无免费额度。
</Note>

<Tabs>
  <Tab title="华北2（北京）">
    计费规则：按输入音频的秒数计费，输出不计费。

    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>免费额度</strong>[（注）](/zh/model-studio/new-free-quota#977b13081ab56)

            <sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3-asr-flash-filetrans
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.00022元/秒
          </td>

          <td style={{ verticalAlign: "top" }}>
            不计费
          </td>

          <td style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3-asr-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.00022元/秒
          </td>

          <td style={{ verticalAlign: "top" }}>
            不计费
          </td>

          <td style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="美国（弗吉尼亚）">
    计费规则：按输入音频的秒数计费，输出不计费。

    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入单价</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>qwen3-asr-flash</p></td><td style={{ verticalAlign: "top" }}><p>美国</p></td><td style={{ verticalAlign: "top" }}><p>0.000035元/秒</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>不计费</p></td></tr></tbody></table>
  </Tab>

  <Tab title="新加坡">
    计费规则：按输入音频的秒数计费，输出不计费。

    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3-asr-flash-filetrans
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.00026元/秒
          </td>

          <td style={{ verticalAlign: "top" }}>
            不计费
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3-asr-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.00026元/秒
          </td>

          <td style={{ verticalAlign: "top" }}>
            不计费
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

### 千问ASR-Realtime <span id="600addd3a2rnq" />

计费规则：按输入音频的秒数计费，输出不计费。

<Note>
  以下模型所有地域均无免费额度。
</Note>

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "33.42%" }} />

        <col style={{ width: "33.42%" }} />

        <col style={{ width: "33.16%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>免费额度</strong>[（注）](/zh/model-studio/new-free-quota#977b13081ab56)

            <sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3-asr-flash-realtime
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            0.00033元/秒
          </td>

          <td style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "33.33%" }} />

        <col style={{ width: "33.33%" }} />

        <col style={{ width: "33.34%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3-asr-flash-realtime
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            0.00066元/秒
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

### Fun-ASR <span id="8c50a9f1e526h" />

#### 录音文件识别 <span id="e3ee164eeccug" />

计费规则：按输入音频的秒数计费，输出不计费。

<Note>
  以下模型仅在华北2（北京）地域下有免费额度，其他地域均无免费额度。
</Note>

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "33.42%" }} />

        <col style={{ width: "33.42%" }} />

        <col style={{ width: "33.16%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>免费额度</strong>[（注）](/zh/model-studio/new-free-quota#977b13081ab56)

            <sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            fun-asr
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.00022元/秒
          </td>

          <td style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            fun-asr-flash-2026-06-15
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.00022元/秒
          </td>

          <td style={{ verticalAlign: "top" }}>
            36,000秒（10小时）
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "33.33%" }} />

        <col style={{ width: "33.33%" }} />

        <col style={{ width: "33.34%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            fun-asr
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.00026元/秒
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            fun-asr-flash-2026-06-15
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.00026元/秒
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

#### 实时语音识别 <span id="fb374d30b6kvv" />

计费规则：按输入音频的秒数计费，输出不计费。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "33.42%" }} />

        <col style={{ width: "33.42%" }} />

        <col style={{ width: "33.16%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>免费额度</strong>[（注）](/zh/model-studio/new-free-quota#977b13081ab56)

            <sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            fun-asr-realtime
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.00033元/秒
          </td>

          <td style={{ verticalAlign: "top" }}>
            36,000秒（10小时）
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            fun-asr-realtime-2026-02-28
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.00033元/秒
          </td>

          <td style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            fun-asr-mtl-realtime-2025-12-10
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.00033元/秒
          </td>

          <td style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            fun-asr-flash-8k-realtime

            > 当前能力等同于fun-asr-flash-8k-realtime-2026-01-28
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.00022元/秒
          </td>

          <td style={{ verticalAlign: "top" }}>
            36,000秒（10小时）
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            fun-asr-flash-8k-realtime-2026-01-28
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.00022元/秒
          </td>

          <td style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "33.333333%" }} /><col style={{ width: "33.333333%" }} /><col style={{ width: "33.333333%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入单价</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>fun-asr-realtime</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>0.00066元/秒</p></td></tr></tbody></table>
  </Tab>
</Tabs>

### Paraformer <span id="c018769cd7y88" />

#### 录音文件识别 <span id="142fc9eb67ee5" />

计费规则：按输入音频的秒数计费，输出不计费。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "33.333333%" }} /><col style={{ width: "33.333333%" }} /><col style={{ width: "33.333333%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入单价</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56">（注）</a></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>paraformer-v2</p></td><td style={{ verticalAlign: "top" }}><p>0.00008元/秒</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>paraformer-8k-v2</p></td><td style={{ verticalAlign: "top" }}><p>0.00008元/秒</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr></tbody></table>
  </Tab>
</Tabs>

#### 实时语音识别 <span id="3e9d4ca891q26" />

计费规则：按输入音频的秒数计费，输出不计费。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "37.72%" }} /><col style={{ width: "24.56%" }} /><col style={{ width: "37.72%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入单价</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56">（注）</a></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>paraformer-realtime-v2</p></td><td style={{ verticalAlign: "top" }}><p>0.00024元/秒</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>paraformer-realtime-8k-v2</p></td><td style={{ verticalAlign: "top" }}><p>0.00024元/秒</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr></tbody></table>
  </Tab>
</Tabs>

## 语音合成 <span id="speech-synthesis-pricing" /> <span id="16c0080f6axd3" /> <span id="语音合成-文本转语音" />

<strong>字符计算规则</strong>：本节中按字符数计费的模型（输入单价按“每万字符”计），其输入文本的字符数按以下规则统计：

- 一个汉字（包括简体汉字、繁体汉字、日文汉字和韩文汉字）计为 2 个字符。
- 其他字符（如一个英文字母、一个数字、一个标点符号、一个空格、一个日文假名、一个韩文字母）计为 1 个字符。
- 使用 SSML 时，SSML 标签本身不计入字符数，仅统计待合成的文本内容。

<strong>示例</strong>：“你好”为 4 个字符（2+2）；“中A文123”为 8 个字符（2+1+2+1+1+1）；“中文。”为 5 个字符（2+2+1）；“中 文。”为 6 个字符（2+1+2+1）。

### Qwen-Audio-TTS <span id="qattcn002h3" />

计费规则：qwen-audio-3.1-tts-flash 按输入和输出的 Token 数分别计费；其他模型按输入文本的字符数计费，输出不计费。

<Note>
  以下模型仅在华北2（北京）地域下有免费额度，其他地域均无免费额度。
</Note>

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "30%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "30%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><strong>模型 ID（Model ID）</strong></th><th style={{ verticalAlign: "top" }}><strong>输入单价（每百万 Token）</strong></th><th style={{ verticalAlign: "top" }}><strong>输出单价（每百万 Token）</strong></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56">（注）</a></p><p><sup>有效期：自开通百炼或模型发布之日起90天内（以较晚者为准）</sup></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}>qwen-audio-3.1-tts-flash</td><td style={{ verticalAlign: "top" }}>1.5元</td><td style={{ verticalAlign: "top" }}>12元</td><td style={{ verticalAlign: "top" }}>100万 Token</td></tr></tbody></table>

    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "33.333333%" }} />

        <col style={{ width: "33.333333%" }} />

        <col style={{ width: "33.333333%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价（每万字符）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56">（注）</a>

            <sup>有效期：自开通百炼或模型发布之日起90天内（以较晚者为准）</sup>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-audio-3.1-tts-plus
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.4元
          </td>

          <td style={{ verticalAlign: "top" }}>
            1万字符
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-audio-3.0-tts-plus
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.4元
          </td>

          <td style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-audio-3.0-tts-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            1元
          </td>

          <td style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "40%" }} /><col style={{ width: "30%" }} /><col style={{ width: "30%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><strong>模型 ID（Model ID）</strong></th><th style={{ verticalAlign: "top" }}><strong>输入单价（每百万 Token）</strong></th><th style={{ verticalAlign: "top" }}><strong>输出单价（每百万 Token）</strong></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}>qwen-audio-3.1-tts-flash</td><td style={{ verticalAlign: "top" }}>1.677元</td><td style={{ verticalAlign: "top" }}>13.636元</td></tr></tbody></table>

    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "33.333333%" }} />

        <col style={{ width: "33.333333%" }} />

        <col style={{ width: "33.333333%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价（每万字符）</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-audio-3.1-tts-plus
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.19元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-audio-3.0-tts-plus
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.49884元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-audio-3.0-tts-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.12413元
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="德国（法兰克福）">
    <Table style={{ tableLayout: "fixed" }}>
      <colgroup>
        <col style={{ width: "34%" }} />

        <col style={{ width: "16%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />
      </colgroup>

      <thead><tr><th>模型 ID（Model ID）</th><th>服务部署范围</th><th>输入单价（每百万 Token）</th><th>输出单价（每百万 Token）</th></tr></thead>

      <tbody>
        <tr>
          <td>
            qwen-audio-3.1-tts-flash
          </td>

          <td>
            欧盟
          </td>

          <td>
            1.677元
          </td>

          <td>
            13.636元
          </td>
        </tr>
      </tbody>
    </Table>
  </Tab>
</Tabs>

### CosyVoice <span id="7f2d0573f9o7p" />

<Note>
  以下模型仅在华北2（北京）地域下有免费额度，其他地域均无免费额度。
</Note>

<Tabs>
  <Tab title="华北2（北京）">
    计费规则：按输入文本的字符数计费，输出不计费。

    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "33.333333%" }} /><col style={{ width: "33.333333%" }} /><col style={{ width: "33.333333%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入单价（每万字符）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56">（注）</a></p><p><sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>cosyvoice-v3.5-plus</p></td><td style={{ verticalAlign: "top" }}><p>1.5元</p></td><td style={{ verticalAlign: "top" }}><p>1万字符</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>cosyvoice-v3.5-flash</p></td><td style={{ verticalAlign: "top" }}><p>0.8元</p></td><td style={{ verticalAlign: "top" }}><p>1万字符</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>cosyvoice-v3-plus</p></td><td style={{ verticalAlign: "top" }}><p>2元</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>cosyvoice-v3-flash</p></td><td style={{ verticalAlign: "top" }}><p>1元</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>cosyvoice-v2</p></td><td style={{ verticalAlign: "top" }}><p>2元</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr></tbody></table>
  </Tab>

  <Tab title="新加坡">
    计费规则：按输入文本的字符数计费，输出不计费。

    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "33.333333%" }} /><col style={{ width: "33.333333%" }} /><col style={{ width: "33.333333%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入单价（每万字符）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>cosyvoice-v3-plus</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p><span>1.9082元</span></p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>cosyvoice-v3-flash</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p><span>0.9541元</span></p></td></tr></tbody></table>
  </Tab>
</Tabs>

`CosyVoice` 模型目前仅提供按量付费模式，暂无单独的用量套餐或资源包。

### MiniMax <span id="8296764fe3l4x" />

计费规则：按输入文本的字符数计费，输出不计费。

复刻音色收取一次性费用，费用在首次使用该音色进行语音合成的时候，与语音合成的费用一同出账。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "24.98%" }} /><col style={{ width: "24.98%" }} /><col style={{ width: "24.98%" }} /><col style={{ width: "25.05%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型名称</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>语音合成单价（每万字符）</strong></p></th><th style={{ verticalAlign: "top" }}><p><a href="/zh/model-studio/mini-clone-api">复刻一个音色</a></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56">（注）</a></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>MiniMax/speech-2.8-hd</p></td><td style={{ verticalAlign: "top" }}><p>3.5元</p></td><td style={{ verticalAlign: "top" }}><p>9.9元</p><p>（在首次使用复刻出来的音色进行语音合成的时候收取）</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>MiniMax/speech-02-hd</p></td><td style={{ verticalAlign: "top" }}><p>3.5元</p></td><td style={{ verticalAlign: "top" }}><p>9.9元</p><p>（在首次使用复刻出来的音色进行语音合成的时候收取）</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>MiniMax/speech-2.8-turbo</p></td><td style={{ verticalAlign: "top" }}><p>2元</p></td><td style={{ verticalAlign: "top" }}><p>9.9元</p><p>（在首次使用复刻出来的音色进行语音合成的时候收取）</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>MiniMax/speech-02-turbo</p></td><td style={{ verticalAlign: "top" }}><p>2元</p></td><td style={{ verticalAlign: "top" }}><p>9.9元</p><p>（在首次使用复刻出来的音色进行语音合成的时候收取）</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr></tbody></table>
  </Tab>
</Tabs>

### Qwen-TTS <span id="6ba2b912aao1w" />

<Note>
  以下模型仅在华北2（北京）地域下有免费额度，其他地域均无免费额度。
</Note>

<Tabs>
  <Tab title="华北2（北京）">
    <Tabs>
      <Tab title="千问3-TTS-Flash">
        计费规则：按输入文本的字符数计费，输出不计费。

        <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
          <colgroup>
            <col style={{ width: "25%" }} />

            <col style={{ width: "25%" }} />

            <col style={{ width: "25%" }} />

            <col style={{ width: "25%" }} />
          </colgroup>

          <thead>
            <tr>
              <th style={{ verticalAlign: "top" }}>
                <strong>模型 ID（Model ID）</strong>
              </th>

              <th style={{ verticalAlign: "top" }}>
                <strong>输入单价（每万字符）</strong>
              </th>

              <th style={{ verticalAlign: "top" }}>
                <strong>输出单价</strong>
              </th>

              <th style={{ verticalAlign: "top" }}>
                <strong>免费额度</strong>[（注）](/zh/model-studio/new-free-quota#977b13081ab56)

                <sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup>
              </th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td style={{ verticalAlign: "top" }}>
                qwen3-tts-flash
              </td>

              <td style={{ verticalAlign: "top" }}>
                0.8元
              </td>

              <td style={{ verticalAlign: "top" }}>
                不计费
              </td>

              <td style={{ verticalAlign: "top" }}>
                <p>无</p>
              </td>
            </tr>
          </tbody>
        </table>
      </Tab>

      <Tab title="千问-TTS">
        计费规则：按输入Token和输出Token计费。

        <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入单价（每百万Token）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价（每百万Token）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56">（注）</a></p><p><sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>qwen-tts-flash</p></td><td style={{ verticalAlign: "top" }}><p>1.6元</p></td><td style={{ verticalAlign: "top" }}><p>10元</p></td><td style={{ verticalAlign: "top" }}><p>100万Token</p></td></tr></tbody></table>
      </Tab>
    </Tabs>
  </Tab>

  <Tab title="新加坡">
    <Tabs>
      <Tab title="千问3-TTS-Flash">
        计费规则：按输入文本的字符数计费，输出不计费。

        <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
          <colgroup>
            <col style={{ width: "33.33%" }} />

            <col style={{ width: "33.33%" }} />

            <col style={{ width: "33.34%" }} />
          </colgroup>

          <thead>
            <tr>
              <th style={{ verticalAlign: "top" }}>
                <strong>模型 ID（Model ID）</strong>
              </th>

              <th style={{ verticalAlign: "top" }}>
                <strong>服务部署范围</strong>
              </th>

              <th style={{ verticalAlign: "top" }}>
                <strong>输入单价（每万字符）</strong>
              </th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td style={{ verticalAlign: "top" }}>
                qwen3-tts-flash
              </td>

              <td style={{ verticalAlign: "top" }}>
                国际
              </td>

              <td style={{ verticalAlign: "top" }}>
                0.733924元
              </td>
            </tr>
          </tbody>
        </table>
      </Tab>
    </Tabs>
  </Tab>
</Tabs>

### Qwen-TTS-Realtime <span id="1b45ef3328q1u" />

<Note>
  以下模型所有地域均无免费额度。
</Note>

<Tabs>
  <Tab title="华北2（北京）">
    <Tabs>
      <Tab title="千问3-TTS-Flash-Realtime">
        计费规则：按输入文本的字符数计费，输出不计费。

        <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入单价（每万字符）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56">（注）</a></p><p><sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>qwen3-tts-flash-realtime</p></td><td style={{ verticalAlign: "top" }}><p>1元</p></td><td style={{ verticalAlign: "top" }}><p>不计费</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr></tbody></table>
      </Tab>
    </Tabs>
  </Tab>

  <Tab title="新加坡">
    <Tabs>
      <Tab title="千问3-TTS-Flash-Realtime">
        计费规则：按输入文本的字符数计费，输出不计费。

        <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
          <colgroup>
            <col style={{ width: "33.33%" }} />

            <col style={{ width: "33.33%" }} />

            <col style={{ width: "33.34%" }} />
          </colgroup>

          <thead>
            <tr>
              <th style={{ verticalAlign: "top" }}>
                <strong>模型 ID（Model ID）</strong>
              </th>

              <th style={{ verticalAlign: "top" }}>
                <strong>服务部署范围</strong>
              </th>

              <th style={{ verticalAlign: "top" }}>
                <strong>输入单价（每万字符）</strong>
              </th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td style={{ verticalAlign: "top" }}>
                qwen3-tts-flash-realtime
              </td>

              <td style={{ verticalAlign: "top" }}>
                国际
              </td>

              <td style={{ verticalAlign: "top" }}>
                0.954101元
              </td>
            </tr>
          </tbody>
        </table>
      </Tab>
    </Tabs>
  </Tab>
</Tabs>

### Sambert <span id="62602640d2lkc" />

计费规则：按输入文本的字符数计费，输出不计费。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "33.333333%" }} /><col style={{ width: "33.333333%" }} /><col style={{ width: "33.333333%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入单价（每万字符）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56">（注）</a></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>参见<a href="/zh/model-studio/sambert-java-sdk#57d33631f7doi">模型列表</a></p></td><td style={{ verticalAlign: "top" }}><p>1元</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr></tbody></table>
  </Tab>
</Tabs>

## 音频理解 <span id="audio-understanding-pricing" />

### Qwen-Audio-Understanding <span id="qwen-audio-understanding-pricing" />

按输入和输出 Token 数分别计费。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ tableLayout: "fixed" }}>
      <colgroup>
        <col style={{ width: "40%" }} />

        <col style={{ width: "20%" }} />

        <col style={{ width: "20%" }} />

        <col style={{ width: "20%" }} />
      </colgroup>

      <thead>
        <tr>
          <th>模型 ID</th>
          <th>输入 (元/每百万 Token)</th>
          <th>输出 (元/每百万 Token)</th>

          <th>
            <strong>免费额度</strong>[（注）](/zh/model-studio/new-free-quota#977b13081ab56)

            <sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td>
            qwen-audio-3.1-understanding
          </td>

          <td>
            6
          </td>

          <td>
            2.7
          </td>

          <td>
            100万 Token
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ tableLayout: "fixed" }}>
      <colgroup>
        <col style={{ width: "40%" }} />

        <col style={{ width: "30%" }} />

        <col style={{ width: "30%" }} />
      </colgroup>

      <thead>
        <tr>
          <th>模型 ID</th>
          <th>输入 (元/每百万 Token)</th>
          <th>输出 (元/每百万 Token)</th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td>
            qwen-audio-3.1-understanding
          </td>

          <td>
            6.563
          </td>

          <td>
            2.99
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

## 音频打标 <span id="audio-tagging-pricing" />

### Qwen-Audio-Captioner <span id="captioner-pricing" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "35%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><strong>模型 ID（Model ID）</strong></th><th style={{ verticalAlign: "top" }}><strong>输入单价</strong></th><th style={{ verticalAlign: "top" }}><strong>输出单价</strong></th><th style={{ verticalAlign: "top" }}><p style={{ marginTop: 0 }}><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56">（注）</a></p><p><sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><span>qwen-audio-3.1-captioner</span></td><td style={{ verticalAlign: "top" }}>0.8元/百万 Token</td><td style={{ verticalAlign: "top" }}>2.7元/百万 Token</td><td style={{ verticalAlign: "top" }}>100万 Token</td></tr></tbody></table>
  </Tab>
</Tabs>

## 音频生成 <span id="audio-generation-pricing" />

### Qwen-Audio-TTS-Next <span id="qwen-audio-tts-next-pricing" />

按输入和输出 Token 数分别计费。

<Tabs>
  <Tab title="华北2（北京）">
| 模型 ID                   | 输入单价（元/百万 Token） | 输出单价（元/百万 Token） | 免费额度[（注）](https://help.aliyun.com/zh/model-studio/new-free-quota#977b13081ab56)<br /><sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup> |
| ----------------------- | ---------------- | ---------------- | ----------------------------------------------------------------------------------------------------------- |
| qwen-audio-3.1-tts-next | 6                | 12               | 100万Token                                                                                                   |
  </Tab>

  <Tab title="新加坡">
| 模型 ID                   | 输入单价（元/百万 Token） | 输出单价（元/百万 Token） |
| ----------------------- | ---------------- | ---------------- |
| qwen-audio-3.1-tts-next | 6.781            | 5.104            |
  </Tab>
</Tabs>

## 语音对话 <span id="voice-chat-pricing" /> <span id="e479dc69b2e9o" />

### Qwen-Audio-Realtime <span id="01caa1110fbvp" /> <span id="实时语音对话" />

实时语音对话模型支持文本和音频的输入与输出，按输入 Token 和输出 Token 分别计费。音频 Token 按时长折算：`总 Token 数 = 音频时长（单位：秒）* 12.5`，不足 1 秒按 1 秒计算。

仅输出文本时，按文本输出单价计费；输出文本和音频时，仅对音频收取输出费用，伴随文本不另收输出费。

在多轮对话场景中，与文本大模型一致，模型会维护完整的对话上下文以保持连贯的对话能力。历史对话内容会作为后续轮次的输入处理和计费，因此每轮的输入 Token 数会随对话轮次增加而逐步增长。各类内容的具体计费方式如下：

- <strong>用户输入的音频和文本</strong>：计入上下文，在后续每轮对话中作为输入计费。其中音频按音频 Token 计费，文本按文本 Token 计费。
- <strong>用户设置的 instructions</strong>：按文本 Token 每轮计费一次。
- <strong>模型输出的文本</strong>：按文本 Token 计入上下文，在后续每轮对话中作为输入计费。
- <strong>模型输出的音频</strong>：按音频 Token 仅在输出时计费一次，不计入上下文。

> 随着对话轮次增加，上下文累积的 Token 数量会逐步增长。建议合理控制单次会话的对话轮数，或在适当时机开启新会话，以优化使用成本。

<Note>
  以下模型仅在华北2（北京）地域下有免费额度，其他地域均无免费额度。
</Note>

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "16.666667%" }} /><col style={{ width: "16.666667%" }} /><col style={{ width: "16.666667%" }} /><col style={{ width: "16.666667%" }} /><col style={{ width: "16.666667%" }} /><col style={{ width: "16.666667%" }} /></colgroup><thead><tr><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th colSpan={2} style={{ verticalAlign: "top" }}><p><strong>输入单价（每百万Token）</strong></p></th><th colSpan={2} style={{ verticalAlign: "top" }}><p><strong>输出单价（每百万Token）</strong></p></th><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56">（注）</a></p><p><sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup></p></th></tr><tr><th style={{ verticalAlign: "top" }}><p><strong>文本</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>音频</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>文本</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>音频</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p><span>qwen-audio-3.1-realtime-plus</span></p></td><td style={{ verticalAlign: "top" }}><p>5元</p></td><td style={{ verticalAlign: "top" }}><p>40元</p></td><td style={{ verticalAlign: "top" }}><p>40元</p></td><td style={{ verticalAlign: "top" }}><p>150元</p></td><td style={{ verticalAlign: "top" }}><p>100万Token</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p><span>qwen-audio-3.1-realtime-flash</span></p></td><td style={{ verticalAlign: "top" }}><p>1.5元</p></td><td style={{ verticalAlign: "top" }}><p>6元</p></td><td style={{ verticalAlign: "top" }}><p>4.5元</p></td><td style={{ verticalAlign: "top" }}><p>12元</p></td><td style={{ verticalAlign: "top" }}><p>100万Token</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p><span>qwen-audio-3.0-realtime-plus</span></p></td><td style={{ verticalAlign: "top" }}><p>5元</p></td><td style={{ verticalAlign: "top" }}><p>40元</p></td><td style={{ verticalAlign: "top" }}><p>40元</p></td><td style={{ verticalAlign: "top" }}><p>150元</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p><span>qwen-audio-3.0-realtime-flash</span></p></td><td style={{ verticalAlign: "top" }}><p>1.5元</p></td><td style={{ verticalAlign: "top" }}><p>6元</p></td><td style={{ verticalAlign: "top" }}><p>4.5元</p></td><td style={{ verticalAlign: "top" }}><p>12元</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr></tbody></table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "16.666667%" }} /><col style={{ width: "16.666667%" }} /><col style={{ width: "16.666667%" }} /><col style={{ width: "16.666667%" }} /><col style={{ width: "16.666667%" }} /><col style={{ width: "16.666667%" }} /></colgroup><thead><tr><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th colSpan={2} style={{ verticalAlign: "top" }}><p><strong>输入单价（每百万Token）</strong></p></th><th colSpan={2} style={{ verticalAlign: "top" }}><p><strong>输出单价（每百万Token）</strong></p></th></tr><tr><th style={{ verticalAlign: "top" }}><p><strong>文本</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>音频</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>文本</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>音频</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p><span>qwen-audio-3.1-realtime-plus</span></p></td><td style={{ verticalAlign: "top" }}><p><span>国际</span></p></td><td style={{ verticalAlign: "top" }}><p>5.833元</p></td><td style={{ verticalAlign: "top" }}><p>46.667元</p></td><td style={{ verticalAlign: "top" }}><p>46.667元</p></td><td style={{ verticalAlign: "top" }}><p>175.002元</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p><span>qwen-audio-3.1-realtime-flash</span></p></td><td style={{ verticalAlign: "top" }}><p><span>国际</span></p></td><td style={{ verticalAlign: "top" }}><p>1.677元</p></td><td style={{ verticalAlign: "top" }}><p>6.781元</p></td><td style={{ verticalAlign: "top" }}><p>5.104元</p></td><td style={{ verticalAlign: "top" }}><p>13.636元</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p><span>qwen-audio-3.0-realtime-plus</span></p></td><td style={{ verticalAlign: "top" }}><p><span>国际</span></p></td><td style={{ verticalAlign: "top" }}><p>5.995元</p></td><td style={{ verticalAlign: "top" }}><p>47.963元</p></td><td style={{ verticalAlign: "top" }}><p>47.963元</p></td><td style={{ verticalAlign: "top" }}><p>179.861元</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p><span>qwen-audio-3.0-realtime-flash</span></p></td><td style={{ verticalAlign: "top" }}><p><span>国际</span></p></td><td style={{ verticalAlign: "top" }}><p>1.677元</p></td><td style={{ verticalAlign: "top" }}><p>6.781元</p></td><td style={{ verticalAlign: "top" }}><p>5.104元</p></td><td style={{ verticalAlign: "top" }}><p>13.636元</p></td></tr></tbody></table>
  </Tab>
</Tabs>

### Qwen-Audio-Live <span id="qwen-audio-live-pricing" />

Qwen-Audio-Live 按会话时长（秒）计费。连接建立后，单次会话至少按 3 秒计费。超过 3 秒时，按实际会话时长计费。发送文字消息、静音或空闲的时间也计入会话时长。百炼调用后台模型时，按该模型的实际 Token 用量和单价另行计费。

<Tabs>
  <Tab title="华北2（北京）">
| 模型 ID                 | 单价（元/秒）  |
| --------------------- | -------- |
| `qwen-audio-3.1-live` | 0.003330 |

    免费额度为 36,000 秒（10 小时），仅适用于华北2（北京）地域。有效期为 90 天，从开通阿里云百炼、模型发布或模型申请通过之日起计算，以较晚者为准。可在控制台查看额度和余额。详见[新人免费额度](/zh/model-studio/new-free-quota#977b13081ab56)。
  </Tab>

  <Tab title="新加坡">
| 模型 ID                 | 单价（元/秒）  |
| --------------------- | -------- |
| `qwen-audio-3.1-live` | 0.005177 |
  </Tab>
</Tabs>

## 音视频翻译 <span id="audio-video-translation-pricing" />

### 千问-LiveTranslate-Flash-Realtime <span id="63707cc386etu" />

计费规则：按输入Token和输出Token计费。不同模态的Token计算规则请参见[计费说明](https://help.aliyun.com/zh/model-studio/qwen3-5-livetranslate-flash-realtime#e02a82e668y2c)。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.64%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>输入单价（每百万Token）</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>输出单价（每百万Token）</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>免费额度</strong>[（注）](/zh/model-studio/new-free-quota#977b13081ab56)

            <sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>输入：音频</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入：图片</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出：文本</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出：音频</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-livetranslate-flash-realtime
          </td>

          <td style={{ verticalAlign: "top" }}>
            40元
          </td>

          <td style={{ verticalAlign: "top" }}>
            3.3元
          </td>

          <td style={{ verticalAlign: "top" }}>
            100元
          </td>

          <td style={{ verticalAlign: "top" }}>
            160元
          </td>

          <td style={{ verticalAlign: "top" }}>
            100万Token
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-livetranslate-flash-realtime
          </td>

          <td style={{ verticalAlign: "top" }}>
            40元
          </td>

          <td style={{ verticalAlign: "top" }}>
            3.3元
          </td>

          <td style={{ verticalAlign: "top" }}>
            100元
          </td>

          <td style={{ verticalAlign: "top" }}>
            160元
          </td>

          <td style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-livetranslate-flash-realtime-2026-05-19
          </td>

          <td style={{ verticalAlign: "top" }}>
            40元
          </td>

          <td style={{ verticalAlign: "top" }}>
            3.3元
          </td>

          <td style={{ verticalAlign: "top" }}>
            100元
          </td>

          <td style={{ verticalAlign: "top" }}>
            160元
          </td>

          <td style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.67%" }} />

        <col style={{ width: "16.65%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>输入单价 (每百万 Token)</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>输出单价 (每百万 Token)</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>输入：音频</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入：图片</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出：文本</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出：音频</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-livetranslate-flash-realtime
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            54.688元
          </td>

          <td style={{ verticalAlign: "top" }}>
            4.01元
          </td>

          <td style={{ verticalAlign: "top" }}>
            145.835元
          </td>

          <td style={{ verticalAlign: "top" }}>
            218.752元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-livetranslate-flash-realtime
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            56.207元
          </td>

          <td style={{ verticalAlign: "top" }}>
            4.122元
          </td>

          <td style={{ verticalAlign: "top" }}>
            149.884元
          </td>

          <td style={{ verticalAlign: "top" }}>
            224.826元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-livetranslate-flash-realtime-2026-05-19
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            56.207元
          </td>

          <td style={{ verticalAlign: "top" }}>
            4.122元
          </td>

          <td style={{ verticalAlign: "top" }}>
            149.884元
          </td>

          <td style={{ verticalAlign: "top" }}>
            224.826元
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

### 千问-LiveTranslate-Flash <span id="7369bdbb310x0" />

计费规则：按输入Token和输出Token计费。不同模态的Token计算规则请参见[计费说明](https://help.aliyun.com/zh/model-studio/qwen3-livetranslate-flash#e02a82e668y2c)。

<Note>
  以下模型所有地域均无免费额度。
</Note>

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "16.67%" }} /><col style={{ width: "16.67%" }} /><col style={{ width: "16.67%" }} /><col style={{ width: "16.67%" }} /><col style={{ width: "16.67%" }} /><col style={{ width: "16.64%" }} /></colgroup><thead><tr><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th colSpan={2} style={{ verticalAlign: "top" }}><p><strong>输入单价（每百万Token）</strong></p></th><th colSpan={2} style={{ verticalAlign: "top" }}><p><strong>输出单价（每百万Token）</strong></p></th><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56">（注）</a></p><p><sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup></p></th></tr><tr><th style={{ verticalAlign: "top" }}><p><strong>输入：音频</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入：图片</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出：文本</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出：音频</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>qwen3-livetranslate-flash</p></td><td style={{ verticalAlign: "top" }}><p>10元</p></td><td style={{ verticalAlign: "top" }}><p>4元</p></td><td style={{ verticalAlign: "top" }}><p>10元</p></td><td style={{ verticalAlign: "top" }}><p>40元</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen3-livetranslate-flash-2025-12-01</p></td><td style={{ verticalAlign: "top" }}><p>10元</p></td><td style={{ verticalAlign: "top" }}><p>4元</p></td><td style={{ verticalAlign: "top" }}><p>10元</p></td><td style={{ verticalAlign: "top" }}><p>40元</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr></tbody></table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "16.67%" }} /><col style={{ width: "16.67%" }} /><col style={{ width: "16.67%" }} /><col style={{ width: "16.67%" }} /><col style={{ width: "16.67%" }} /><col style={{ width: "16.65%" }} /></colgroup><thead><tr><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th colSpan={2} style={{ verticalAlign: "top" }}><p><strong>输入单价 (每百万 Token)</strong></p></th><th colSpan={2} style={{ verticalAlign: "top" }}><p><strong>输出单价 (每百万 Token)</strong></p></th></tr><tr><th style={{ verticalAlign: "top" }}><p><strong>输入：音频</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入：图片</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出：文本</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出：音频</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>qwen3-livetranslate-flash</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>11.573元</p></td><td style={{ verticalAlign: "top" }}><p>4.629元</p></td><td style={{ verticalAlign: "top" }}><p>11.573元</p></td><td style={{ verticalAlign: "top" }}><p>46.292元</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen3-livetranslate-flash-2025-12-01</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>11.573元</p></td><td style={{ verticalAlign: "top" }}><p>4.629元</p></td><td style={{ verticalAlign: "top" }}><p>11.573元</p></td><td style={{ verticalAlign: "top" }}><p>46.292元</p></td></tr></tbody></table>
  </Tab>
</Tabs>

## 音色复刻/设计 <span id="voice-cloning-design-pricing" />

### Qwen-TTS声音复刻 <span id="76d95f2e25s8n" />

计费规则：按新建音色个数计费。

创建失败不计费，也不占用免费次数；删除音色不会恢复免费次数。

<Note>
  以下模型仅在华北2（北京）地域下有免费额度，其他地域均无免费额度。
</Note>

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "33.333333%" }} /><col style={{ width: "33.333333%" }} /><col style={{ width: "33.333333%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>单价（每个音色）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56">（注）</a></p><p><sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>qwen-voice-enrollment</p></td><td style={{ verticalAlign: "top" }}><p>0.01元</p></td><td style={{ verticalAlign: "top" }}><p>1000个音色/账号</p></td></tr></tbody></table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "33.333333%" }} /><col style={{ width: "33.333333%" }} /><col style={{ width: "33.333333%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>单价（每个音色）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>qwen-voice-enrollment</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>0.01元</p></td></tr></tbody></table>
  </Tab>
</Tabs>

## 音乐生成 <span id="music-generation-pricing" /> <span id="35854be4db046" />

### HappyShrimp <span id="happyshrimp-pricing" />

计费规则：输入不计费，按输出音乐的首数计费，与音乐时长无关。输出单价取决于是否传入参考音频。传入参考音频后，增加参考音频条数不加价。任务成功后，API 返回同一首音乐的 MP3 和 WAV 两种格式的下载链接，仅按 1 首计费。

例如，传入 2 条参考音频生成 1 首音乐，费用为 **0.4 元**。

该模型不提供免费额度。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%" }}>
      <colgroup>
        <col style={{ width: "30%" }} />

        <col style={{ width: "42%" }} />

        <col style={{ width: "28%" }} />
      </colgroup>

      <thead><tr><th>模型 ID</th><th>参考音频输入</th><th>输出单价（元/首）</th></tr></thead>

      <tbody>
        <tr><td rowSpan={2}>happyshrimp-2.0</td><td>未传入参考音频</td><td>0.2</td></tr>
        <tr><td>传入参考音频</td><td>0.4</td></tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

### Fun-Music <span id="fun-music-pricing" />

<Note>
  该模型即将下线，详情请参见[下线公告](https://www.aliyun.com/notice/118917)。
</Note>

计费规则：按输出音频的秒数计费，输入不计费。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "35.63%" }} /><col style={{ width: "18.34%" }} /><col style={{ width: "46.03%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价（每秒）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56">（注）</a></p><p><sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>fun-music-preview</p></td><td style={{ verticalAlign: "top" }}><p>0.005元</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>fun-music-v1</p></td><td style={{ verticalAlign: "top" }}><p>0.002元</p></td><td style={{ verticalAlign: "top" }}><p>1,000秒</p></td></tr></tbody></table>
  </Tab>
</Tabs>

## 视频生成 <span id="d809366847gza" />

### HappyWan-视频生成 <span id="happywan-video-pricing" />

计费规则：输入视频和输出视频均<strong>按视频秒数计费</strong>。请求失败不产生费用。

计费公式：`费用 = 输入视频时长 × 输入单价 + 输出视频时长 × 输出单价`。

- 输入视频的计费时长为<strong>实际输入的视频秒数</strong>。无输入视频时，仅按输出视频时长计费。
- 输出视频的计费时长为<strong>成功生成的视频秒数</strong>。
- 输入和输出单价均按输出视频的分辨率和动态范围确定，分别计算输入视频和输出视频的费用。
- 计费表中的 480P、720P、1080P 和 4K 均表示 SDR（标准动态范围）视频的价格，4K HDR 表示 HDR（高动态范围）视频的价格。

<Note>
  以下模型所有地域均无免费额度。
</Note>

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "22%" }} /><col style={{ width: "14%" }} /><col style={{ width: "18%" }} /><col style={{ width: "18%" }} /><col style={{ width: "28%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频规格</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入单价</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56">（注）</a></p><p><sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup></p></th></tr></thead><tbody><tr><td rowSpan={5} style={{ verticalAlign: "top" }}><p>happywan-prime</p></td><td style={{ verticalAlign: "top" }}><p>480P</p></td><td style={{ verticalAlign: "top" }}><p>0.27元/秒</p></td><td style={{ verticalAlign: "top" }}><p>0.45元/秒</p></td><td rowSpan={5} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.54元/秒</p></td><td style={{ verticalAlign: "top" }}><p>0.9元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.08元/秒</p></td><td style={{ verticalAlign: "top" }}><p>1.8元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>4K</p></td><td style={{ verticalAlign: "top" }}><p>1.98元/秒</p></td><td style={{ verticalAlign: "top" }}><p>3.3元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>4K HDR</p></td><td style={{ verticalAlign: "top" }}><p>1.98元/秒</p></td><td style={{ verticalAlign: "top" }}><p>3.8元/秒</p></td></tr><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>happywan</p></td><td style={{ verticalAlign: "top" }}><p>480P</p></td><td style={{ verticalAlign: "top" }}><p>0.3元/秒</p></td><td style={{ verticalAlign: "top" }}><p>0.3元/秒</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.6元/秒</p></td><td style={{ verticalAlign: "top" }}><p>0.6元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.2元/秒</p></td><td style={{ verticalAlign: "top" }}><p>1.2元/秒</p></td></tr></tbody></table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "24%" }} /><col style={{ width: "14%" }} /><col style={{ width: "16%" }} /><col style={{ width: "23%" }} /><col style={{ width: "23%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频规格</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入单价</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th></tr></thead><tbody><tr><td rowSpan={5} style={{ verticalAlign: "top" }}><p>happywan-prime</p></td><td rowSpan={5} style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>480P</p></td><td style={{ verticalAlign: "top" }}><p>0.297503元/秒</p></td><td style={{ verticalAlign: "top" }}><p>0.495838元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.612506元/秒</p></td><td style={{ verticalAlign: "top" }}><p>1.020844元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.225012元/秒</p></td><td style={{ verticalAlign: "top" }}><p>2.041687元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>4K</p></td><td style={{ verticalAlign: "top" }}><p>2.260439元/秒</p></td><td style={{ verticalAlign: "top" }}><p>3.718787元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>4K HDR</p></td><td style={{ verticalAlign: "top" }}><p>2.260439元/秒</p></td><td style={{ verticalAlign: "top" }}><p>4.302127元/秒</p></td></tr><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>happywan</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>480P</p></td><td style={{ verticalAlign: "top" }}><p>0.37471元/秒</p></td><td style={{ verticalAlign: "top" }}><p>0.37471元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.74942元/秒</p></td><td style={{ verticalAlign: "top" }}><p>0.74942元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.49884元/秒</p></td><td style={{ verticalAlign: "top" }}><p>1.49884元/秒</p></td></tr></tbody></table>
  </Tab>

  <Tab title="日本（东京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "24%" }} /><col style={{ width: "14%" }} /><col style={{ width: "16%" }} /><col style={{ width: "23%" }} /><col style={{ width: "23%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频规格</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入单价</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th></tr></thead><tbody><tr><td rowSpan={5} style={{ verticalAlign: "top" }}><p>happywan-prime</p></td><td rowSpan={5} style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>480P</p></td><td style={{ verticalAlign: "top" }}><p>0.27元/秒</p></td><td style={{ verticalAlign: "top" }}><p>0.45元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.54元/秒</p></td><td style={{ verticalAlign: "top" }}><p>0.9元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.08元/秒</p></td><td style={{ verticalAlign: "top" }}><p>1.8元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>4K</p></td><td style={{ verticalAlign: "top" }}><p>1.98元/秒</p></td><td style={{ verticalAlign: "top" }}><p>3.3元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>4K HDR</p></td><td style={{ verticalAlign: "top" }}><p>1.98元/秒</p></td><td style={{ verticalAlign: "top" }}><p>3.8元/秒</p></td></tr><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>happywan</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>480P</p></td><td style={{ verticalAlign: "top" }}><p>0.3元/秒</p></td><td style={{ verticalAlign: "top" }}><p>0.3元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.6元/秒</p></td><td style={{ verticalAlign: "top" }}><p>0.6元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.2元/秒</p></td><td style={{ verticalAlign: "top" }}><p>1.2元/秒</p></td></tr></tbody></table>
  </Tab>

  <Tab title="德国（法兰克福）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "24%" }} /><col style={{ width: "14%" }} /><col style={{ width: "16%" }} /><col style={{ width: "23%" }} /><col style={{ width: "23%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频规格</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入单价</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th></tr></thead><tbody><tr><td rowSpan={5} style={{ verticalAlign: "top" }}><p>happywan-prime</p></td><td rowSpan={5} style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>480P</p></td><td style={{ verticalAlign: "top" }}><p>0.27元/秒</p></td><td style={{ verticalAlign: "top" }}><p>0.45元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.54元/秒</p></td><td style={{ verticalAlign: "top" }}><p>0.9元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.08元/秒</p></td><td style={{ verticalAlign: "top" }}><p>1.8元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>4K</p></td><td style={{ verticalAlign: "top" }}><p>1.98元/秒</p></td><td style={{ verticalAlign: "top" }}><p>3.3元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>4K HDR</p></td><td style={{ verticalAlign: "top" }}><p>1.98元/秒</p></td><td style={{ verticalAlign: "top" }}><p>3.8元/秒</p></td></tr><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>happywan</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>480P</p></td><td style={{ verticalAlign: "top" }}><p>0.3元/秒</p></td><td style={{ verticalAlign: "top" }}><p>0.3元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.6元/秒</p></td><td style={{ verticalAlign: "top" }}><p>0.6元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.2元/秒</p></td><td style={{ verticalAlign: "top" }}><p>1.2元/秒</p></td></tr></tbody></table>
  </Tab>

  <Tab title="美国（弗吉尼亚）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "24%" }} /><col style={{ width: "14%" }} /><col style={{ width: "16%" }} /><col style={{ width: "23%" }} /><col style={{ width: "23%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频规格</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入单价</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th></tr></thead><tbody><tr><td rowSpan={5} style={{ verticalAlign: "top" }}><p>happywan-prime-us</p></td><td rowSpan={5} style={{ verticalAlign: "top" }}><p>美国</p></td><td style={{ verticalAlign: "top" }}><p>480P</p></td><td style={{ verticalAlign: "top" }}><p>0.297503元/秒</p></td><td style={{ verticalAlign: "top" }}><p>0.495838元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.612506元/秒</p></td><td style={{ verticalAlign: "top" }}><p>1.020844元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.225012元/秒</p></td><td style={{ verticalAlign: "top" }}><p>2.041687元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>4K</p></td><td style={{ verticalAlign: "top" }}><p>2.260439元/秒</p></td><td style={{ verticalAlign: "top" }}><p>3.718787元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>4K HDR</p></td><td style={{ verticalAlign: "top" }}><p>2.260439元/秒</p></td><td style={{ verticalAlign: "top" }}><p>4.302127元/秒</p></td></tr><tr><td rowSpan={5} style={{ verticalAlign: "top" }}><p>happywan-prime</p></td><td rowSpan={5} style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>480P</p></td><td style={{ verticalAlign: "top" }}><p>0.27元/秒</p></td><td style={{ verticalAlign: "top" }}><p>0.45元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.54元/秒</p></td><td style={{ verticalAlign: "top" }}><p>0.9元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.08元/秒</p></td><td style={{ verticalAlign: "top" }}><p>1.8元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>4K</p></td><td style={{ verticalAlign: "top" }}><p>1.98元/秒</p></td><td style={{ verticalAlign: "top" }}><p>3.3元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>4K HDR</p></td><td style={{ verticalAlign: "top" }}><p>1.98元/秒</p></td><td style={{ verticalAlign: "top" }}><p>3.8元/秒</p></td></tr><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>happywan</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>480P</p></td><td style={{ verticalAlign: "top" }}><p>0.3元/秒</p></td><td style={{ verticalAlign: "top" }}><p>0.3元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.6元/秒</p></td><td style={{ verticalAlign: "top" }}><p>0.6元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.2元/秒</p></td><td style={{ verticalAlign: "top" }}><p>1.2元/秒</p></td></tr></tbody></table>
  </Tab>

  <Tab title="中国香港">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "24%" }} /><col style={{ width: "14%" }} /><col style={{ width: "16%" }} /><col style={{ width: "23%" }} /><col style={{ width: "23%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频规格</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入单价</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th></tr></thead><tbody><tr><td rowSpan={5} style={{ verticalAlign: "top" }}><p>happywan-prime</p></td><td rowSpan={5} style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>480P</p></td><td style={{ verticalAlign: "top" }}><p>0.27元/秒</p></td><td style={{ verticalAlign: "top" }}><p>0.45元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.54元/秒</p></td><td style={{ verticalAlign: "top" }}><p>0.9元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.08元/秒</p></td><td style={{ verticalAlign: "top" }}><p>1.8元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>4K</p></td><td style={{ verticalAlign: "top" }}><p>1.98元/秒</p></td><td style={{ verticalAlign: "top" }}><p>3.3元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>4K HDR</p></td><td style={{ verticalAlign: "top" }}><p>1.98元/秒</p></td><td style={{ verticalAlign: "top" }}><p>3.8元/秒</p></td></tr><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>happywan</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>480P</p></td><td style={{ verticalAlign: "top" }}><p>0.3元/秒</p></td><td style={{ verticalAlign: "top" }}><p>0.3元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.6元/秒</p></td><td style={{ verticalAlign: "top" }}><p>0.6元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.2元/秒</p></td><td style={{ verticalAlign: "top" }}><p>1.2元/秒</p></td></tr></tbody></table>
  </Tab>
</Tabs>

### HappyHorse-文生视频 <span id="hh0005" />

计费规则：输入不计费，输出按成功生成的<strong>视频秒数</strong>计费。

不同输出视频分辨率（480P/720P/1080P）单价不同；请求失败不产生费用，也不消耗免费额度。

<Note>
  以下模型所有地域均无免费额度。
</Note>

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56">（注）</a></p><p><sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup></p></th></tr></thead><tbody><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>happyhorse-1.1-t2v</p></td><td style={{ verticalAlign: "top" }}><p>480P</p></td><td style={{ verticalAlign: "top" }}><p>0.45元/秒</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.9元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.2元/秒</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>happyhorse-1.0-t2v</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.9元/秒</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.6元/秒</p></td></tr></tbody></table>
  </Tab>

  <Tab title="美国（弗吉尼亚）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th></tr></thead><tbody><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>happyhorse-1.1-t2v</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>480P</p></td><td style={{ verticalAlign: "top" }}><p>0.45元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.9元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.2元/秒</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>happyhorse-1.0-t2v</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.9元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.6元/秒</p></td></tr></tbody></table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th></tr></thead><tbody><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>happyhorse-1.1-t2v</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>480P</p></td><td style={{ verticalAlign: "top" }}><p>0.524594元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>1.049188元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.348956元/秒</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>happyhorse-1.0-t2v</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>1.049188元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.798608元/秒</p></td></tr></tbody></table>
  </Tab>

  <Tab title="德国（法兰克福）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th></tr></thead><tbody><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>happyhorse-1.1-t2v</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>480P</p></td><td style={{ verticalAlign: "top" }}><p>0.45元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.9元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.2元/秒</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>happyhorse-1.0-t2v</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.9元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.6元/秒</p></td></tr></tbody></table>
  </Tab>

  <Tab title="日本（东京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th></tr></thead><tbody><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>happyhorse-1.1-t2v</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>480P</p></td><td style={{ verticalAlign: "top" }}><p>0.45元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.9元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.2元/秒</p></td></tr></tbody></table>
  </Tab>
</Tabs>

### HappyHorse-图生视频-基于首帧 <span id="hh0067" />

计费规则：输入不计费，输出按成功生成的<strong>视频秒数</strong>计费。

不同输出视频分辨率（480P/720P/1080P）单价不同；请求失败不产生费用，也不消耗免费额度。

<Note>
  以下模型所有地域均无免费额度。
</Note>

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56">（注）</a></p><p><sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup></p></th></tr></thead><tbody><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>happyhorse-1.1-i2v</p></td><td style={{ verticalAlign: "top" }}><p>480P</p></td><td style={{ verticalAlign: "top" }}><p>0.45元/秒</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.9元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.2元/秒</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>happyhorse-1.0-i2v</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.9元/秒</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.6元/秒</p></td></tr></tbody></table>
  </Tab>

  <Tab title="美国（弗吉尼亚）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th></tr></thead><tbody><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>happyhorse-1.1-i2v</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>480P</p></td><td style={{ verticalAlign: "top" }}><p>0.45元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.9元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.2元/秒</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>happyhorse-1.0-i2v</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.9元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.6元/秒</p></td></tr></tbody></table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th></tr></thead><tbody><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>happyhorse-1.1-i2v</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>480P</p></td><td style={{ verticalAlign: "top" }}><p>0.524594元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>1.049188元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.348956元/秒</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>happyhorse-1.0-i2v</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>1.049188元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.798608元/秒</p></td></tr></tbody></table>
  </Tab>

  <Tab title="德国（法兰克福）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th></tr></thead><tbody><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>happyhorse-1.1-i2v</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>480P</p></td><td style={{ verticalAlign: "top" }}><p>0.45元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.9元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.2元/秒</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>happyhorse-1.0-i2v</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.9元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.6元/秒</p></td></tr></tbody></table>
  </Tab>

  <Tab title="日本（东京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th></tr></thead><tbody><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>happyhorse-1.1-i2v</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>480P</p></td><td style={{ verticalAlign: "top" }}><p>0.45元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.9元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.2元/秒</p></td></tr></tbody></table>
  </Tab>
</Tabs>

### HappyHorse-参考生视频 <span id="hh0129" />

计费规则：输入不计费，输出按成功生成的<strong>视频秒数</strong>计费。

不同输出视频分辨率（480P/720P/1080P）单价不同；请求失败不产生费用，也不消耗免费额度。

<Note>
  以下模型所有地域均无免费额度。
</Note>

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56">（注）</a></p><p><sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup></p></th></tr></thead><tbody><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>happyhorse-1.1-r2v</p></td><td style={{ verticalAlign: "top" }}><p>480P</p></td><td style={{ verticalAlign: "top" }}><p>0.45元/秒</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.9元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.2元/秒</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>happyhorse-1.0-r2v</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.9元/秒</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.6元/秒</p></td></tr></tbody></table>
  </Tab>

  <Tab title="美国（弗吉尼亚）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th></tr></thead><tbody><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>happyhorse-1.1-r2v</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>480P</p></td><td style={{ verticalAlign: "top" }}><p>0.45元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.9元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.2元/秒</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>happyhorse-1.0-r2v</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.9元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.6元/秒</p></td></tr></tbody></table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th></tr></thead><tbody><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>happyhorse-1.1-r2v</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>480P</p></td><td style={{ verticalAlign: "top" }}><p>0.524594元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>1.049188元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.348956元/秒</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>happyhorse-1.0-r2v</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>1.049188元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.798608元/秒</p></td></tr></tbody></table>
  </Tab>

  <Tab title="德国（法兰克福）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th></tr></thead><tbody><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>happyhorse-1.1-r2v</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>480P</p></td><td style={{ verticalAlign: "top" }}><p>0.45元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.9元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.2元/秒</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>happyhorse-1.0-r2v</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.9元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.6元/秒</p></td></tr></tbody></table>
  </Tab>

  <Tab title="日本（东京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th></tr></thead><tbody><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>happyhorse-1.1-r2v</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>480P</p></td><td style={{ verticalAlign: "top" }}><p>0.45元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.9元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.2元/秒</p></td></tr></tbody></table>
  </Tab>
</Tabs>

### HappyHorse-视频编辑 <span id="hh0190" />

<Note>
  以下模型所有地域均无免费额度。
</Note>

计费规则：输入视频和输出视频均按<strong>视频秒数</strong>计费。

请求失败不产生费用，也不占用免费额度。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入和输出单价</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56">（注）</a></p><p><sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup></p></th></tr></thead><tbody><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>happyhorse-1.0-video-edit</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.9元/秒</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.6元/秒</p></td></tr></tbody></table>
  </Tab>

  <Tab title="美国（弗吉尼亚）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入和输出单价</strong></p></th></tr></thead><tbody><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>happyhorse-1.0-video-edit</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.9元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.6元/秒</p></td></tr></tbody></table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入和输出单价</strong></p></th></tr></thead><tbody><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>happyhorse-1.0-video-edit</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>1.049188元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.798608元/秒</p></td></tr></tbody></table>
  </Tab>

  <Tab title="德国（法兰克福）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入和输出单价</strong></p></th></tr></thead><tbody><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>happyhorse-1.0-video-edit</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.9元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.6元/秒</p></td></tr></tbody></table>
  </Tab>

  <Tab title="日本（东京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入和输出单价</strong></p></th></tr></thead><tbody><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>happyhorse-1.0-video-edit</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.9元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.6元/秒</p></td></tr></tbody></table>
  </Tab>
</Tabs>

### 万相3.0-视频生成 <span id="wan30video_cn_h3" />

计费规则：输入视频和输出视频均按<strong>视频秒数</strong>计费。

请求失败不产生费用，也不占用免费额度。

计费公式：计费时长 = 输入视频时长 + 输出视频时长。

- 输入视频的计费时长为<strong>实际输入的视频秒数</strong>。
- 输出视频的计费时长为<strong>成功生成的视频秒数</strong>。

资源紧张时，wan3.0-video-prime 的个别任务可能降级为 wan3.0-video 完成推理，系统将自动识别此类任务并按 wan3.0-video 的单价计费。实际提供服务的模型以 API 响应 usage 中的 served\_model 字段为准。

<Note>
  以下模型所有地域均无免费额度。
</Note>

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入和输出单价</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56">（注）</a></p><p><sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup></p></th></tr></thead><tbody><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>wan3.0-video-prime</p></td><td style={{ verticalAlign: "top" }}><p>480P</p></td><td style={{ verticalAlign: "top" }}><p>0.45元/秒</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.9元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.8元/秒</p></td></tr><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>wan3.0-video</p></td><td style={{ verticalAlign: "top" }}><p>480P</p></td><td style={{ verticalAlign: "top" }}><p>0.3元/秒</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.6元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.2元/秒</p></td></tr></tbody></table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入和输出单价</strong></p></th></tr></thead><tbody><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>wan3.0-video-prime</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>480P</p></td><td style={{ verticalAlign: "top" }}><p>0.495838元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>1.020844元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>2.041687元/秒</p></td></tr><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>wan3.0-video</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>480P</p></td><td style={{ verticalAlign: "top" }}><p>0.37471元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.74942元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.49884元/秒</p></td></tr><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>wan3.0-video-prime</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>480P</p></td><td style={{ verticalAlign: "top" }}><p>0.45元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.9元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.8元/秒</p></td></tr><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>wan3.0-video</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>480P</p></td><td style={{ verticalAlign: "top" }}><p>0.3元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.6元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.2元/秒</p></td></tr></tbody></table>
  </Tab>

  <Tab title="日本（东京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入和输出单价</strong></p></th></tr></thead><tbody><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>wan3.0-video-prime</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>480P</p></td><td style={{ verticalAlign: "top" }}><p>0.45元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.9元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.8元/秒</p></td></tr><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>wan3.0-video</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>480P</p></td><td style={{ verticalAlign: "top" }}><p>0.3元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.6元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.2元/秒</p></td></tr></tbody></table>
  </Tab>

  <Tab title="德国（法兰克福）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入和输出单价</strong></p></th></tr></thead><tbody><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>wan3.0-video-prime</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>480P</p></td><td style={{ verticalAlign: "top" }}><p>0.45元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.9元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.8元/秒</p></td></tr><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>wan3.0-video</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>480P</p></td><td style={{ verticalAlign: "top" }}><p>0.3元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.6元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.2元/秒</p></td></tr></tbody></table>
  </Tab>

  <Tab title="美国（弗吉尼亚）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入和输出单价</strong></p></th></tr></thead><tbody><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>wan3.0-video-prime</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>480P</p></td><td style={{ verticalAlign: "top" }}><p>0.45元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.9元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.8元/秒</p></td></tr><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>wan3.0-video</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>480P</p></td><td style={{ verticalAlign: "top" }}><p>0.3元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.6元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.2元/秒</p></td></tr></tbody></table>
  </Tab>

  <Tab title="中国香港">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入和输出单价</strong></p></th></tr></thead><tbody><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>wan3.0-video-prime</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>480P</p></td><td style={{ verticalAlign: "top" }}><p>0.45元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.9元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.8元/秒</p></td></tr><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>wan3.0-video</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>480P</p></td><td style={{ verticalAlign: "top" }}><p>0.3元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.6元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.2元/秒</p></td></tr></tbody></table>
  </Tab>
</Tabs>

### 万相-文生视频 <span id="ba6f7744d5e0o" />

计费规则：输入不计费，输出按成功生成的<strong>视频秒数</strong>计费。

不同输出视频分辨率（480P/720P/1080P）单价不同；请求失败不产生费用，也不消耗免费额度。

<Note>
  以下模型所有地域均无免费额度。
</Note>

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56">（注）</a></p><p><sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup></p></th></tr></thead><tbody><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>wan2.7-t2v-2026-06-12</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.6元/秒</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1元/秒</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>wan2.7-t2v-2026-04-25</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.6元/秒</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1元/秒</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>wan2.7-t2v</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.6元/秒</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1元/秒</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>wan2.6-t2v</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.6元/秒</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1元/秒</p></td></tr><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>wan2.5-t2v-preview</p></td><td style={{ verticalAlign: "top" }}><p>480P</p></td><td style={{ verticalAlign: "top" }}><p>0.3元/秒</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.6元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1元/秒</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>wan2.2-t2v-plus</p></td><td style={{ verticalAlign: "top" }}><p>480P</p></td><td style={{ verticalAlign: "top" }}><p>0.14元/秒</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.70元/秒</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>wanx2.1-t2v-turbo</p></td><td style={{ verticalAlign: "top" }}><p>480P</p></td><td style={{ verticalAlign: "top" }}><p>0.24元/秒</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.24元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wanx2.1-t2v-plus</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.70元/秒</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr></tbody></table>
  </Tab>

  <Tab title="美国（弗吉尼亚）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th></tr></thead><tbody><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>wan2.6-t2v</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.6元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1元/秒</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>wan2.6-t2v</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>美国</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.733924元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.100886元/秒</p></td></tr></tbody></table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th></tr></thead><tbody><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>wan2.7-t2v-2026-06-12</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.6元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1元/秒</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>wan2.7-t2v-2026-04-25</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.6元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1元/秒</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>wan2.7-t2v</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.6元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1元/秒</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>wan2.7-t2v-2026-06-12</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.733924元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.100886元/秒</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>wan2.7-t2v-2026-04-25</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.733924元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.100886元/秒</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>wan2.7-t2v</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.733924元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.100886元/秒</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>wan2.6-t2v</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.733924元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.100886元/秒</p></td></tr><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>wan2.5-t2v-preview</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>480P</p></td><td style={{ verticalAlign: "top" }}><p>0.366961元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.733923元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.100885元/秒</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>wan2.2-t2v-plus</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>480P</p></td><td style={{ verticalAlign: "top" }}><p>0.146785元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.733924元/秒</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>wan2.1-t2v-turbo</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>480P</p></td><td style={{ verticalAlign: "top" }}><p>0.264213元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.264213元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.1-t2v-plus</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.733924元/秒</p></td></tr></tbody></table>
  </Tab>

  <Tab title="德国（法兰克福）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th></tr></thead><tbody><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>wan2.6-t2v</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.6元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1元/秒</p></td></tr></tbody></table>
  </Tab>
</Tabs>

### 万相-图生视频 <span id="e715eca061ba4" />

计费规则：输入不计费，输出按成功生成的<strong>视频秒数</strong>计费。

不同输出视频分辨率单价不同；请求失败不产生费用，也不消耗免费额度。

<Note>
  以下模型所有地域均无免费额度。
</Note>

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "19.98%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频类型</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56">（注）</a></p><p><sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup></p></th></tr></thead><tbody><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>wan2.7-i2v-2026-04-25</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>有声视频</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.6元/秒</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1元/秒</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>wan2.7-i2v</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>有声视频</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.6元/秒</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1元/秒</p></td></tr></tbody></table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频类型</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th></tr></thead><tbody><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>wan2.7-i2v-2026-04-25</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>全球</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>有声视频</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.6元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1元/秒</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>wan2.7-i2v</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>全球</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>有声视频</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.6元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1元/秒</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>wan2.7-i2v-2026-04-25</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>国际</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>有声视频</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.733924元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.100886元/秒</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>wan2.7-i2v</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>国际</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>有声视频</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.733924元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.100886元/秒</p></td></tr></tbody></table>
  </Tab>
</Tabs>

### 万相-图生视频-基于首帧 <span id="27fb5ee25b6gv" />

计费规则：输入不计费，输出按成功生成的<strong>视频秒数</strong>计费。

不同输出视频分辨率和视频类型（有声/无声）单价不同；请求失败不产生费用，也不消耗免费额度。

<Note>
  以下模型所有地域均无免费额度。
</Note>

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "19.98%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频类型</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56">（注）</a></p><p><sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup></p></th></tr></thead><tbody><tr><td rowSpan={4} style={{ verticalAlign: "top" }}><p>wan2.6-i2v-flash</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>有声视频</p><p><code>audio=true</code></p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.3元/秒</p></td><td rowSpan={4} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.5元/秒</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>无声视频</p><p><code>audio=false</code></p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.15元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.25元/秒</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>wan2.6-i2v</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>有声视频</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.6元/秒</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1元/秒</p></td></tr><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>wan2.5-i2v-preview</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>有声视频</p></td><td style={{ verticalAlign: "top" }}><p>480P</p></td><td style={{ verticalAlign: "top" }}><p>0.3元/秒</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.6元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1元/秒</p></td></tr><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>wan2.2-i2v-flash</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>无声视频</p></td><td style={{ verticalAlign: "top" }}><p>480P</p></td><td style={{ verticalAlign: "top" }}><p>0.10元/秒</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.20元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.48元/秒</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>wan2.2-i2v-plus</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>无声视频</p></td><td style={{ verticalAlign: "top" }}><p>480P</p></td><td style={{ verticalAlign: "top" }}><p>0.14元/秒</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.70元/秒</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>wanx2.1-i2v-turbo</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>无声视频</p></td><td style={{ verticalAlign: "top" }}><p>480P</p></td><td style={{ verticalAlign: "top" }}><p>0.24元/秒</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.24元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wanx2.1-i2v-plus</p></td><td style={{ verticalAlign: "top" }}><p>无声视频</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.70元/秒</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr></tbody></table>
  </Tab>

  <Tab title="美国（弗吉尼亚）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频类型</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th></tr></thead><tbody><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>wan2.6-i2v</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>全球</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>有声视频</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.6元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1元/秒</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>wan2.6-i2v</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>美国</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>有声视频</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.733924元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.100886元/秒</p></td></tr></tbody></table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频类型</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th></tr></thead><tbody><tr><td rowSpan={4} style={{ verticalAlign: "top" }}><p>wan2.6-i2v-flash</p></td><td rowSpan={4} style={{ verticalAlign: "top" }}><p>国际</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>有声视频</p><p><code>audio=true</code></p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.366962元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.550443元/秒</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>无声视频</p><p><code>audio=false</code></p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.183481元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.275221元/秒</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>wan2.6-i2v</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>国际</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>有声视频</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.733924元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.100886元/秒</p></td></tr><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>wan2.5-i2v-preview</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>国际</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>有声视频</p></td><td style={{ verticalAlign: "top" }}><p>480P</p></td><td style={{ verticalAlign: "top" }}><p>0.366961元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.733923元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.100885元/秒</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>wan2.2-i2v-flash</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>国际</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>无声视频</p></td><td style={{ verticalAlign: "top" }}><p>480P</p></td><td style={{ verticalAlign: "top" }}><p>0.110089元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.264213元/秒</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>wan2.2-i2v-plus</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>国际</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>无声视频</p></td><td style={{ verticalAlign: "top" }}><p>480P</p></td><td style={{ verticalAlign: "top" }}><p>0.146785元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.733924元/秒</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>wan2.1-i2v-turbo</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>国际</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>无声视频</p></td><td style={{ verticalAlign: "top" }}><p>480P</p></td><td style={{ verticalAlign: "top" }}><p>0.264213元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.264213元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.1-i2v-plus</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>无声视频</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.733924元/秒</p></td></tr></tbody></table>
  </Tab>

  <Tab title="德国（法兰克福）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频类型</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th></tr></thead><tbody><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>wan2.6-i2v</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>全球</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>有声视频</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.6元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1元/秒</p></td></tr></tbody></table>
  </Tab>
</Tabs>

### 万相-图生视频-基于首尾帧 <span id="517789fb633zr" />

计费规则：输入不计费，输出按成功生成的<strong>视频秒数</strong>计费。

不同输出视频分辨率单价不同；请求失败不产生费用，也不消耗免费额度。

<Note>
  以下模型所有地域均无免费额度。
</Note>

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56">（注）</a></p><p><sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup></p></th></tr></thead><tbody><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>wan2.2-kf2v-flash</p></td><td style={{ verticalAlign: "top" }}><p>480P</p></td><td style={{ verticalAlign: "top" }}><p>0.10元/秒</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.20元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.48元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wanx2.1-kf2v-plus</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.70元/秒</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr></tbody></table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>wan2.2-kf2v-flash</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>480P</p></td><td style={{ verticalAlign: "top" }}><p>0.110089元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.2-kf2v-flash</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.264213元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.2-kf2v-flash</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.513747元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.1-kf2v-plus</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.733924元/秒</p></td></tr></tbody></table>
  </Tab>
</Tabs>

### 万相-参考生视频 <span id="5c3d28ad8a4x8" />

计费规则：输入视频和输出视频均按<strong>视频秒数</strong>计费。

请求失败不产生费用，也不占用免费额度。

计费公式：计费时长 = 输入视频时长（上限 5 秒）+ 输出视频时长。

- 输入视频的计费时长不超过 <strong>5 秒</strong>，计算规则参见[计费与限流](https://help.aliyun.com/zh/model-studio/video-to-video-guide#6f5774ce5fqie)。
- 输出视频的计费时长为<strong>成功生成的视频秒数</strong>。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频类型</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入和输出单价</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56">（注）</a></p><p><sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup></p></th></tr></thead><tbody><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>wan2.7-r2v-2026-06-12</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>有声视频</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.6元/秒</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1元/秒</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>wan2.7-r2v</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>有声视频</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.6元/秒</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1元/秒</p></td></tr><tr><td rowSpan={4} style={{ verticalAlign: "top" }}><p>wan2.6-r2v-flash</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>有声视频</p><p><code>audio=true</code></p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.3元/秒</p></td><td rowSpan={4} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.5元/秒</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>无声视频</p><p><code>audio=false</code></p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.15元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.25元/秒</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>wan2.6-r2v</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>有声视频</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.6元/秒</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1元/秒</p></td></tr></tbody></table>
  </Tab>

  <Tab title="美国（弗吉尼亚）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频类型</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入和输出单价</strong></p></th></tr></thead><tbody><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>wan2.6-r2v</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>全球</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>有声视频</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.6元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1元/秒</p></td></tr></tbody></table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频类型</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入和输出单价</strong></p></th></tr></thead><tbody><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>wan2.7-r2v-2026-06-12</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>全球</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>有声视频</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.6元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1元/秒</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>wan2.7-r2v</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>全球</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>有声视频</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.6元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1元/秒</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>wan2.7-r2v-2026-06-12</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>国际</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>有声视频</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.733924元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.100886元/秒</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>wan2.7-r2v</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>国际</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>有声视频</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.733924元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.100886元/秒</p></td></tr><tr><td rowSpan={4} style={{ verticalAlign: "top" }}><p>wan2.6-r2v-flash</p></td><td rowSpan={4} style={{ verticalAlign: "top" }}><p>国际</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>有声视频</p><p><code>audio=true</code></p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.366962元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.550443元/秒</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>无声视频</p><p><code>audio=false</code></p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.183481元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.275221元/秒</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>wan2.6-r2v</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>国际</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>有声视频</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.733924元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.100886元/秒</p></td></tr></tbody></table>
  </Tab>

  <Tab title="德国（法兰克福）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频类型</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入和输出单价</strong></p></th></tr></thead><tbody><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>wan2.6-r2v</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>全球</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>有声视频</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.6元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1元/秒</p></td></tr></tbody></table>
  </Tab>
</Tabs>

### 万相-视频编辑 <span id="89e9be041ek81" />

<Note>
  以下模型所有地域均无免费额度。
</Note>

计费规则：wan2.7-videoedit 的输入视频和输出视频均按<strong>视频秒数</strong>计费；wanx2.1-vace-plus 仅输出视频按<strong>视频秒数</strong>计费。

请求失败不产生费用，也不占用免费额度。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入和输出单价</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56">（注）</a></p><p><sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup></p></th></tr></thead><tbody><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>wan2.7-videoedit</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.6元/秒</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1元/秒</p></td></tr></tbody></table>

    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25.22%" }} /><col style={{ width: "24.98%" }} /><col style={{ width: "24.9%" }} /><col style={{ width: "24.9%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56">（注）</a></p><p><sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>wanx2.1-vace-plus</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.70元/秒</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr></tbody></table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入和输出单价</strong></p></th></tr></thead><tbody><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>wan2.7-videoedit</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.6元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1元/秒</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>wan2.7-videoedit</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.733924元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.100886元/秒</p></td></tr></tbody></table>

    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>wan2.1-vace-plus</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.733924元/秒</p></td></tr></tbody></table>
  </Tab>
</Tabs>

### 万相-数字人 <span id="6fa00e4db0qlz" />

- wan2.2-s2v-detect：输入计费，输出不计费。输入按检测的图像张数计费，只要请求成功（无论检测结果通过与否），每张输入图像均计费一次。
- wan2.2-s2v：输入不计费，输出按成功生成的视频秒数计费。不同输出视频分辨率（480P/720P）单价不同；请求失败不产生费用，也不消耗免费额度。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "33.33%" }} /><col style={{ width: "33.33%" }} /><col style={{ width: "33.33%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>单价</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56">（注）</a></p><p><sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>wan2.2-s2v-detect</p></td><td style={{ verticalAlign: "top" }}><p>输入图像：0.004元/张</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.2-s2v</p></td><td style={{ verticalAlign: "top" }}><p>输出视频：</p><ul><li><p>480P：0.5元/秒</p></li><li><p>720P：0.9元/秒</p></li></ul></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr></tbody></table>
  </Tab>
</Tabs>

### 万相-图生动作 <span id="1f708fcd62rdc" />

计费规则：输入不计费，输出按成功生成的<strong>视频秒数</strong>计费。

不同输出视频模式（标准模式/专业模式）单价不同；请求失败不产生费用，也不消耗免费额度。

<Note>
  以下模型所有地域均无免费额度。
</Note>

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频模式</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56">（注）</a></p><p><sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup></p></th></tr></thead><tbody><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>wan2.2-animate-move</p></td><td style={{ verticalAlign: "top" }}><p>标准模式<code>wan-std</code></p></td><td style={{ verticalAlign: "top" }}><p>0.4元/秒</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>专业模式<code>wan-pro</code></p></td><td style={{ verticalAlign: "top" }}><p>0.6元/秒</p></td></tr></tbody></table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频模式</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th></tr></thead><tbody><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>wan2.2-animate-move</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>标准模式<code>wan-std</code></p></td><td style={{ verticalAlign: "top" }}><p>0.880709元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>专业模式<code>wan-pro</code></p></td><td style={{ verticalAlign: "top" }}><p>1.321063元/秒</p></td></tr></tbody></table>
  </Tab>
</Tabs>

### 万相-视频换人 <span id="86bd5c57adaos" />

计费规则：输入不计费，输出按成功生成的<strong>视频秒数</strong>计费。

不同输出视频模式（标准模式/专业模式）单价不同；请求失败不产生费用，也不消耗免费额度。

<Note>
  以下模型所有地域均无免费额度。
</Note>

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频模式</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56">（注）</a></p><p><sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup></p></th></tr></thead><tbody><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>wan2.2-animate-mix</p></td><td style={{ verticalAlign: "top" }}><p>标准模式<code>wan-std</code></p></td><td style={{ verticalAlign: "top" }}><p>0.6元/秒</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>专业模式<code>wan-pro</code></p></td><td style={{ verticalAlign: "top" }}><p>0.9元/秒</p></td></tr></tbody></table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频模式</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th></tr></thead><tbody><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>wan2.2-animate-mix</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>标准模式<code>wan-std</code></p></td><td style={{ verticalAlign: "top" }}><p>1.321063元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>专业模式<code>wan-pro</code></p></td><td style={{ verticalAlign: "top" }}><p>1.908202元/秒</p></td></tr></tbody></table>
  </Tab>
</Tabs>

### 声动人像VideoRetalk <span id="5835b4a956h6b" />

计费规则：输入不计费，输出按成功生成的<strong>视频秒数</strong>计费。

采用统一定价；请求失败不产生费用，也不消耗免费额度。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "33.333333%" }} /><col style={{ width: "33.333333%" }} /><col style={{ width: "33.333333%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56">（注）</a></p><p><sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>videoretalk</p></td><td style={{ verticalAlign: "top" }}><p>0.08元/秒</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr></tbody></table>
  </Tab>
</Tabs>

### 视频风格重绘 <span id="48d1e28e3esm4" />

计费规则：输入不计费，输出按成功生成的<strong>视频秒数</strong>计费。

不同输出视频分辨率（540P/720P）单价不同；请求失败不产生费用，也不消耗免费额度。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56">（注）</a></p><p><sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup></p></th></tr></thead><tbody><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>video-style-transform</p></td><td style={{ verticalAlign: "top" }}><p>540P</p></td><td style={{ verticalAlign: "top" }}><p>0.2元/秒</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.5元/秒</p></td></tr></tbody></table>
  </Tab>
</Tabs>

## 视频生成-第三方模型 <span id="44bb45add08er" />

### 爱诗-文生视频 <span id="pxt002a0h3001" />

计费规则：输入不计费，输出按成功生成的<strong>视频秒数</strong>计费。

不同输出视频分辨率和视频类型（有声/无声）单价不同，V7系列有声与无声视频单价相同；请求失败不产生费用，也不消耗免费额度。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频类型</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56"><strong>（注）</strong></a></p></th></tr></thead><tbody><tr><td rowSpan={8} style={{ verticalAlign: "top" }}><p>pixverse/pixverse-v7-t2v</p></td><td rowSpan={4} style={{ verticalAlign: "top" }}><p>有声视频</p><p><code>audio=true</code></p></td><td style={{ verticalAlign: "top" }}><p>480P</p></td><td style={{ verticalAlign: "top" }}><p>0.235元/秒</p></td><td rowSpan={8} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.469元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.939元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>2K</p></td><td style={{ verticalAlign: "top" }}><p>1.76元/秒</p></td></tr><tr><td rowSpan={4} style={{ verticalAlign: "top" }}><p>无声视频</p><p><code>audio=false</code></p></td><td style={{ verticalAlign: "top" }}><p>480P</p></td><td style={{ verticalAlign: "top" }}><p>0.235元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.469元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.939元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>2K</p></td><td style={{ verticalAlign: "top" }}><p>1.76元/秒</p></td></tr><tr><td rowSpan={8} style={{ verticalAlign: "top" }}><p>pixverse/pixverse-v6-max-t2v</p></td><td rowSpan={4} style={{ verticalAlign: "top" }}><p>有声视频</p><p><code>audio=true</code></p></td><td style={{ verticalAlign: "top" }}><p>360P</p></td><td style={{ verticalAlign: "top" }}><p>0.27元/秒</p></td><td rowSpan={8} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>540P</p></td><td style={{ verticalAlign: "top" }}><p>0.33元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.44元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.83元/秒</p></td></tr><tr><td rowSpan={4} style={{ verticalAlign: "top" }}><p>无声视频</p><p><code>audio=false</code></p></td><td style={{ verticalAlign: "top" }}><p>360P</p></td><td style={{ verticalAlign: "top" }}><p>0.18元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>540P</p></td><td style={{ verticalAlign: "top" }}><p>0.27元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.33元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.65元/秒</p></td></tr><tr><td rowSpan={8} style={{ verticalAlign: "top" }}><p>pixverse/pixverse-c1-t2v</p></td><td rowSpan={4} style={{ verticalAlign: "top" }}><p>有声视频</p><p><code>audio=true</code></p></td><td style={{ verticalAlign: "top" }}><p>360P</p></td><td style={{ verticalAlign: "top" }}><p>0.24元/秒</p></td><td rowSpan={8} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>540P</p></td><td style={{ verticalAlign: "top" }}><p>0.3元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.39元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.71元/秒</p></td></tr><tr><td rowSpan={4} style={{ verticalAlign: "top" }}><p>无声视频</p><p><code>audio=false</code></p></td><td style={{ verticalAlign: "top" }}><p>360P</p></td><td style={{ verticalAlign: "top" }}><p>0.18元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>540P</p></td><td style={{ verticalAlign: "top" }}><p>0.24元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.3元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.56元/秒</p></td></tr><tr><td rowSpan={8} style={{ verticalAlign: "top" }}><p>pixverse/pixverse-v6-t2v</p></td><td rowSpan={4} style={{ verticalAlign: "top" }}><p>有声视频</p><p><code>audio=true</code></p></td><td style={{ verticalAlign: "top" }}><p>360P</p></td><td style={{ verticalAlign: "top" }}><p>0.21元/秒</p></td><td rowSpan={8} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>540P</p></td><td style={{ verticalAlign: "top" }}><p>0.27元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.36元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.68元/秒</p></td></tr><tr><td rowSpan={4} style={{ verticalAlign: "top" }}><p>无声视频</p><p><code>audio=false</code></p></td><td style={{ verticalAlign: "top" }}><p>360P</p></td><td style={{ verticalAlign: "top" }}><p>0.15元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>540P</p></td><td style={{ verticalAlign: "top" }}><p>0.21元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.27元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.53元/秒</p></td></tr><tr><td rowSpan={8} style={{ verticalAlign: "top" }}><p>pixverse/pixverse-v5.6-t2v</p></td><td rowSpan={4} style={{ verticalAlign: "top" }}><p>有声视频</p><p><code>audio=true</code></p></td><td style={{ verticalAlign: "top" }}><p>360P</p></td><td style={{ verticalAlign: "top" }}><p>0.47元/秒</p></td><td rowSpan={8} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>540P</p></td><td style={{ verticalAlign: "top" }}><p>0.47元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.53元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.7元/秒</p></td></tr><tr><td rowSpan={4} style={{ verticalAlign: "top" }}><p>无声视频</p><p><code>audio=false</code></p></td><td style={{ verticalAlign: "top" }}><p>360P</p></td><td style={{ verticalAlign: "top" }}><p>0.21元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>540P</p></td><td style={{ verticalAlign: "top" }}><p>0.21元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.27元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.44元/秒</p></td></tr><tr><td rowSpan={8} style={{ verticalAlign: "top" }}><p>pixverse/pixverse-v5.6-it2v</p></td><td rowSpan={4} style={{ verticalAlign: "top" }}><p>有声视频</p><p><code>audio=true</code></p></td><td style={{ verticalAlign: "top" }}><p>360P</p></td><td style={{ verticalAlign: "top" }}><p>0.47元/秒</p></td><td rowSpan={8} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>540P</p></td><td style={{ verticalAlign: "top" }}><p>0.47元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.53元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.7元/秒</p></td></tr><tr><td rowSpan={4} style={{ verticalAlign: "top" }}><p>无声视频</p><p><code>audio=false</code></p></td><td style={{ verticalAlign: "top" }}><p>360P</p></td><td style={{ verticalAlign: "top" }}><p>0.21元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>540P</p></td><td style={{ verticalAlign: "top" }}><p>0.21元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.27元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.44元/秒</p></td></tr></tbody></table>
  </Tab>
</Tabs>

### 爱诗-图生视频-基于首帧 <span id="pxi002a0h3001" />

计费规则：输入不计费，输出按成功生成的<strong>视频秒数</strong>计费。

不同输出视频分辨率和视频类型（有声/无声）单价不同，V7系列有声与无声视频单价相同；请求失败不产生费用，也不消耗免费额度。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频类型</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56"><strong>（注）</strong></a></p></th></tr></thead><tbody><tr><td rowSpan={8} style={{ verticalAlign: "top" }}><p>pixverse/pixverse-v7-it2v</p></td><td rowSpan={4} style={{ verticalAlign: "top" }}><p>有声视频</p><p><code>audio=true</code></p></td><td style={{ verticalAlign: "top" }}><p>480P</p></td><td style={{ verticalAlign: "top" }}><p>0.235元/秒</p></td><td rowSpan={8} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.469元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.939元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>2K</p></td><td style={{ verticalAlign: "top" }}><p>1.76元/秒</p></td></tr><tr><td rowSpan={4} style={{ verticalAlign: "top" }}><p>无声视频</p><p><code>audio=false</code></p></td><td style={{ verticalAlign: "top" }}><p>480P</p></td><td style={{ verticalAlign: "top" }}><p>0.235元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.469元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.939元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>2K</p></td><td style={{ verticalAlign: "top" }}><p>1.76元/秒</p></td></tr><tr><td rowSpan={8} style={{ verticalAlign: "top" }}><p>pixverse/pixverse-v6-max-it2v</p></td><td rowSpan={4} style={{ verticalAlign: "top" }}><p>有声视频</p><p><code>audio=true</code></p></td><td style={{ verticalAlign: "top" }}><p>360P</p></td><td style={{ verticalAlign: "top" }}><p>0.27元/秒</p></td><td rowSpan={8} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>540P</p></td><td style={{ verticalAlign: "top" }}><p>0.33元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.44元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.83元/秒</p></td></tr><tr><td rowSpan={4} style={{ verticalAlign: "top" }}><p>无声视频</p><p><code>audio=false</code></p></td><td style={{ verticalAlign: "top" }}><p>360P</p></td><td style={{ verticalAlign: "top" }}><p>0.18元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>540P</p></td><td style={{ verticalAlign: "top" }}><p>0.27元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.33元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.65元/秒</p></td></tr><tr><td rowSpan={8} style={{ verticalAlign: "top" }}><p>pixverse/pixverse-c1-it2v</p></td><td rowSpan={4} style={{ verticalAlign: "top" }}><p>有声视频</p><p><code>audio=true</code></p></td><td style={{ verticalAlign: "top" }}><p>360P</p></td><td style={{ verticalAlign: "top" }}><p>0.24元/秒</p></td><td rowSpan={8} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>540P</p></td><td style={{ verticalAlign: "top" }}><p>0.3元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.39元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.71元/秒</p></td></tr><tr><td rowSpan={4} style={{ verticalAlign: "top" }}><p>无声视频</p><p><code>audio=false</code></p></td><td style={{ verticalAlign: "top" }}><p>360P</p></td><td style={{ verticalAlign: "top" }}><p>0.18元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>540P</p></td><td style={{ verticalAlign: "top" }}><p>0.24元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.3元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.56元/秒</p></td></tr><tr><td rowSpan={8} style={{ verticalAlign: "top" }}><p>pixverse/pixverse-v6-it2v</p></td><td rowSpan={4} style={{ verticalAlign: "top" }}><p>有声视频</p><p><code>audio=true</code></p></td><td style={{ verticalAlign: "top" }}><p>360P</p></td><td style={{ verticalAlign: "top" }}><p>0.21元/秒</p></td><td rowSpan={8} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>540P</p></td><td style={{ verticalAlign: "top" }}><p>0.27元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.36元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.68元/秒</p></td></tr><tr><td rowSpan={4} style={{ verticalAlign: "top" }}><p>无声视频</p><p><code>audio=false</code></p></td><td style={{ verticalAlign: "top" }}><p>360P</p></td><td style={{ verticalAlign: "top" }}><p>0.15元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>540P</p></td><td style={{ verticalAlign: "top" }}><p>0.21元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.27元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.53元/秒</p></td></tr><tr><td rowSpan={8} style={{ verticalAlign: "top" }}><p>pixverse/pixverse-v5.6-it2v</p></td><td rowSpan={4} style={{ verticalAlign: "top" }}><p>有声视频</p><p><code>audio=true</code></p></td><td style={{ verticalAlign: "top" }}><p>360P</p></td><td style={{ verticalAlign: "top" }}><p>0.47元/秒</p></td><td rowSpan={8} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>540P</p></td><td style={{ verticalAlign: "top" }}><p>0.47元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.53元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.7元/秒</p></td></tr><tr><td rowSpan={4} style={{ verticalAlign: "top" }}><p>无声视频</p><p><code>audio=false</code></p></td><td style={{ verticalAlign: "top" }}><p>360P</p></td><td style={{ verticalAlign: "top" }}><p>0.21元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>540P</p></td><td style={{ verticalAlign: "top" }}><p>0.21元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.27元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.44元/秒</p></td></tr></tbody></table>
  </Tab>
</Tabs>

### 爱诗-图生视频-基于首尾帧 <span id="pxk002a0h3001" />

计费规则：输入不计费，输出按成功生成的<strong>视频秒数</strong>计费。

不同输出视频分辨率和视频类型（有声/无声）单价不同；请求失败不产生费用，也不消耗免费额度。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频类型</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56"><strong>（注）</strong></a></p></th></tr></thead><tbody><tr><td rowSpan={8} style={{ verticalAlign: "top" }}><p>pixverse/pixverse-c1-kf2v</p></td><td rowSpan={4} style={{ verticalAlign: "top" }}><p>有声视频</p><p><code>audio=true</code></p></td><td style={{ verticalAlign: "top" }}><p>360P</p></td><td style={{ verticalAlign: "top" }}><p>0.24元/秒</p></td><td rowSpan={8} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>540P</p></td><td style={{ verticalAlign: "top" }}><p>0.3元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.39元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.71元/秒</p></td></tr><tr><td rowSpan={4} style={{ verticalAlign: "top" }}><p>无声视频</p><p><code>audio=false</code></p></td><td style={{ verticalAlign: "top" }}><p>360P</p></td><td style={{ verticalAlign: "top" }}><p>0.18元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>540P</p></td><td style={{ verticalAlign: "top" }}><p>0.24元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.3元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.56元/秒</p></td></tr><tr><td rowSpan={8} style={{ verticalAlign: "top" }}><p>pixverse/pixverse-v6-kf2v</p></td><td rowSpan={4} style={{ verticalAlign: "top" }}><p>有声视频</p><p><code>audio=true</code></p></td><td style={{ verticalAlign: "top" }}><p>360P</p></td><td style={{ verticalAlign: "top" }}><p>0.21元/秒</p></td><td rowSpan={8} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>540P</p></td><td style={{ verticalAlign: "top" }}><p>0.27元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.36元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.68元/秒</p></td></tr><tr><td rowSpan={4} style={{ verticalAlign: "top" }}><p>无声视频</p><p><code>audio=false</code></p></td><td style={{ verticalAlign: "top" }}><p>360P</p></td><td style={{ verticalAlign: "top" }}><p>0.15元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>540P</p></td><td style={{ verticalAlign: "top" }}><p>0.21元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.27元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.53元/秒</p></td></tr><tr><td rowSpan={8} style={{ verticalAlign: "top" }}><p>pixverse/pixverse-v5.6-kf2v</p></td><td rowSpan={4} style={{ verticalAlign: "top" }}><p>有声视频</p><p><code>audio=true</code></p></td><td style={{ verticalAlign: "top" }}><p>360P</p></td><td style={{ verticalAlign: "top" }}><p>0.47元/秒</p></td><td rowSpan={8} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>540P</p></td><td style={{ verticalAlign: "top" }}><p>0.47元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.53元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.7元/秒</p></td></tr><tr><td rowSpan={4} style={{ verticalAlign: "top" }}><p>无声视频</p><p><code>audio=false</code></p></td><td style={{ verticalAlign: "top" }}><p>360P</p></td><td style={{ verticalAlign: "top" }}><p>0.21元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>540P</p></td><td style={{ verticalAlign: "top" }}><p>0.21元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.27元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.44元/秒</p></td></tr></tbody></table>
  </Tab>
</Tabs>

### 爱诗-参考生视频 <span id="pxr002a0h3001" />

计费规则（V7系列）：输入参考视频和输出视频均<strong>按视频秒数计费</strong>，有声与无声视频单价相同。请求失败不产生费用，也不消耗免费额度。

计费公式：`费用 = (参考视频计费时长 + 输出视频计费时长) × 单价`。

- 输入参考视频的计费时长为<strong>所有参考视频实际时长之和</strong>（统一向上取整至整数秒）。无参考视频时，仅按输出视频时长计费；参考图片和参考音频不计费。
- 输出视频的计费时长为<strong>成功生成的视频秒数</strong>。
- 单价按输出视频分辨率确定，参考视频和输出视频按同一单价计费。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频类型</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入和输出单价</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56"><strong>（注）</strong></a></p></th></tr></thead><tbody><tr><td rowSpan={8} style={{ verticalAlign: "top" }}><p>pixverse/pixverse-v7-r2v</p></td><td rowSpan={4} style={{ verticalAlign: "top" }}><p>有声视频</p><p><code>audio=true</code></p></td><td style={{ verticalAlign: "top" }}><p>480P</p></td><td style={{ verticalAlign: "top" }}><p>0.235元/秒</p></td><td rowSpan={8} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.469元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.939元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>2K</p></td><td style={{ verticalAlign: "top" }}><p>1.76元/秒</p></td></tr><tr><td rowSpan={4} style={{ verticalAlign: "top" }}><p>无声视频</p><p><code>audio=false</code></p></td><td style={{ verticalAlign: "top" }}><p>480P</p></td><td style={{ verticalAlign: "top" }}><p>0.235元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.469元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.939元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>2K</p></td><td style={{ verticalAlign: "top" }}><p>1.76元/秒</p></td></tr></tbody></table>
  </Tab>
</Tabs>

---

计费规则（V6及更早系列）：输入不计费，输出按成功生成的<strong>视频秒数</strong>计费。不同输入参考类型、输出视频分辨率和视频类型（有声/无声）单价不同；请求失败不产生费用，也不消耗免费额度。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "16.666667%" }} /><col style={{ width: "16.666667%" }} /><col style={{ width: "16.666667%" }} /><col style={{ width: "16.666667%" }} /><col style={{ width: "16.666667%" }} /><col style={{ width: "16.666667%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入参考类型</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频类型</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56"><strong>（注）</strong></a></p></th></tr></thead><tbody><tr><td rowSpan={16} style={{ verticalAlign: "top" }}><p>pixverse/pixverse-v6-r2v-omni</p></td><td rowSpan={8} style={{ verticalAlign: "top" }}><p>有参考视频</p></td><td rowSpan={4} style={{ verticalAlign: "top" }}><p>有声视频</p><p><code>audio=true</code></p></td><td style={{ verticalAlign: "top" }}><p>360P</p></td><td style={{ verticalAlign: "top" }}><p>0.42元/秒</p></td><td rowSpan={16} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>540P</p></td><td style={{ verticalAlign: "top" }}><p>0.54元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.72元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.36元/秒</p></td></tr><tr><td rowSpan={4} style={{ verticalAlign: "top" }}><p>无声视频</p><p><code>audio=false</code></p></td><td style={{ verticalAlign: "top" }}><p>360P</p></td><td style={{ verticalAlign: "top" }}><p>0.3元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>540P</p></td><td style={{ verticalAlign: "top" }}><p>0.42元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.54元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.06元/秒</p></td></tr><tr><td rowSpan={8} style={{ verticalAlign: "top" }}><p>无参考视频</p></td><td rowSpan={4} style={{ verticalAlign: "top" }}><p>有声视频</p><p><code>audio=true</code></p></td><td style={{ verticalAlign: "top" }}><p>360P</p></td><td style={{ verticalAlign: "top" }}><p>0.21元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>540P</p></td><td style={{ verticalAlign: "top" }}><p>0.27元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.36元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.68元/秒</p></td></tr><tr><td rowSpan={4} style={{ verticalAlign: "top" }}><p>无声视频</p><p><code>audio=false</code></p></td><td style={{ verticalAlign: "top" }}><p>360P</p></td><td style={{ verticalAlign: "top" }}><p>0.15元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>540P</p></td><td style={{ verticalAlign: "top" }}><p>0.21元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.27元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.53元/秒</p></td></tr></tbody></table>

    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频类型</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56"><strong>（注）</strong></a></p></th></tr></thead><tbody><tr><td rowSpan={8} style={{ verticalAlign: "top" }}><p>pixverse/pixverse-v6-r2v</p></td><td rowSpan={4} style={{ verticalAlign: "top" }}><p>有声视频</p><p><code>audio=true</code></p></td><td style={{ verticalAlign: "top" }}><p>360P</p></td><td style={{ verticalAlign: "top" }}><p>0.21元/秒</p></td><td rowSpan={8} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>540P</p></td><td style={{ verticalAlign: "top" }}><p>0.27元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.36元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.68元/秒</p></td></tr><tr><td rowSpan={4} style={{ verticalAlign: "top" }}><p>无声视频</p><p><code>audio=false</code></p></td><td style={{ verticalAlign: "top" }}><p>360P</p></td><td style={{ verticalAlign: "top" }}><p>0.15元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>540P</p></td><td style={{ verticalAlign: "top" }}><p>0.21元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.27元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.53元/秒</p></td></tr><tr><td rowSpan={8} style={{ verticalAlign: "top" }}><p>pixverse/pixverse-c1-r2v</p></td><td rowSpan={4} style={{ verticalAlign: "top" }}><p>有声视频</p><p><code>audio=true</code></p></td><td style={{ verticalAlign: "top" }}><p>360P</p></td><td style={{ verticalAlign: "top" }}><p>0.24元/秒</p></td><td rowSpan={8} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>540P</p></td><td style={{ verticalAlign: "top" }}><p>0.3元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.39元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.71元/秒</p></td></tr><tr><td rowSpan={4} style={{ verticalAlign: "top" }}><p>无声视频</p><p><code>audio=false</code></p></td><td style={{ verticalAlign: "top" }}><p>360P</p></td><td style={{ verticalAlign: "top" }}><p>0.18元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>540P</p></td><td style={{ verticalAlign: "top" }}><p>0.24元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.3元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.56元/秒</p></td></tr><tr><td rowSpan={8} style={{ verticalAlign: "top" }}><p>pixverse/pixverse-v5.6-r2v</p></td><td rowSpan={4} style={{ verticalAlign: "top" }}><p>有声视频</p><p><code>audio=true</code></p></td><td style={{ verticalAlign: "top" }}><p>360P</p></td><td style={{ verticalAlign: "top" }}><p>0.47元/秒</p></td><td rowSpan={8} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>540P</p></td><td style={{ verticalAlign: "top" }}><p>0.47元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.53元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.7元/秒</p></td></tr><tr><td rowSpan={4} style={{ verticalAlign: "top" }}><p>无声视频</p><p><code>audio=false</code></p></td><td style={{ verticalAlign: "top" }}><p>360P</p></td><td style={{ verticalAlign: "top" }}><p>0.21元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>540P</p></td><td style={{ verticalAlign: "top" }}><p>0.21元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.27元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.44元/秒</p></td></tr></tbody></table>
  </Tab>
</Tabs>

### 爱诗-视频对口型 <span id="pxlipsync01h01" />

计费规则：输入不计费，输出按成功生成的<strong>视频秒数</strong>计费。

采用统一定价；请求失败不产生费用，也不消耗免费额度。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "33.333333%" }} /><col style={{ width: "33.333333%" }} /><col style={{ width: "33.333333%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56"><strong>（注）</strong></a></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>pixverse/pixverse-lipsync</p></td><td style={{ verticalAlign: "top" }}><p>0.12元/秒</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr></tbody></table>
  </Tab>
</Tabs>

### 爱诗-视频动作模仿 <span id="pxmctrl001h001" />

计费规则：输入不计费，输出按成功生成的<strong>视频秒数</strong>计费。

不同输出视频分辨率单价不同；请求失败不产生费用，也不消耗免费额度。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56"><strong>（注）</strong></a></p></th></tr></thead><tbody><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>pixverse/pixverse-motioncontrol</p></td><td style={{ verticalAlign: "top" }}><p>360P</p></td><td style={{ verticalAlign: "top" }}><p>0.27元/秒</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>540P</p></td><td style={{ verticalAlign: "top" }}><p>0.30元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.36元/秒</p></td></tr></tbody></table>
  </Tab>
</Tabs>

### 爱诗-视频超清 <span id="pxupscaleh3001" />

计费规则：输入不计费，输出按成功生成的<strong>视频秒数</strong>计费。

采用统一定价；请求失败不产生费用，也不消耗免费额度。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "33.333333%" }} /><col style={{ width: "33.333333%" }} /><col style={{ width: "33.333333%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56"><strong>（注）</strong></a></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>pixverse/pixverse-upscale</p></td><td style={{ verticalAlign: "top" }}><p>0.15元/秒</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr></tbody></table>
  </Tab>
</Tabs>

### 可灵-视频生成 <span id="9cb8313752li4" />

**计费规则**

费用 = 计费时长（秒）× 输出单价。单价取决于模型、输出分辨率、是否有声及是否有视频输入。请求失败不产生费用，也不消耗免费额度。

- **4.5 Preview**：按输出视频时长计费。生成 480P 样片和每次转为 1080P 正片分别计费。直接生成正片和样片转正片均按 1080P 单价计费。
- **4.0 Flash 和 4.0**：无视频输入时，按输出视频时长计费。全能参考模型有视频输入时，计费时长为 max（输入视频总时长，输出视频时长）+ 输出视频时长。
- **3.0 系列**：按输出视频时长计费。使用 3.0 Omni 编辑视频（`type=base`）时，按输入视频时长四舍五入取整计费。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /><col style={{ width: "20%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频类型</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56"><strong>（注）</strong></a></p></th></tr></thead><tbody><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>kling/kling-v4.5-preview-video-generation</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>有声视频</p></td><td style={{ verticalAlign: "top" }}><p>480P</p></td><td style={{ verticalAlign: "top" }}><p>0.4元/秒</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.5元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>kling/kling-v4-flash-video-generation</p></td><td style={{ verticalAlign: "top" }}><p>有声视频</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.6元/秒</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>kling/kling-v4-flash-omni-reference-video-generation</p></td><td style={{ verticalAlign: "top" }}><p>有声视频（无参考视频）</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.6元/秒</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>有声视频（有参考视频）</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.4元/秒</p></td></tr><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>kling/kling-v4-video-generation</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>有声视频</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>1.0元/秒</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.5元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>4K</p></td><td style={{ verticalAlign: "top" }}><p>3.5元/秒</p></td></tr><tr><td rowSpan={6} style={{ verticalAlign: "top" }}><p>kling/kling-v4-omni-reference-video-generation</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>有声视频（无参考视频）</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>1.0元/秒</p></td><td rowSpan={6} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.5元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>4K</p></td><td style={{ verticalAlign: "top" }}><p>3.5元/秒</p></td></tr><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>有声视频（有参考视频）</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.6元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.9元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>4K</p></td><td style={{ verticalAlign: "top" }}><p>2.1元/秒</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>kling/kling-v3-turbo-video-generation</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>有声视频</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.8元/秒</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.0元/秒</p></td></tr><tr><td rowSpan={6} style={{ verticalAlign: "top" }}><p>kling/kling-v3-video-generation</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>无声视频</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.6元/秒</p></td><td rowSpan={6} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.8元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>4K</p></td><td style={{ verticalAlign: "top" }}><p>3.0元/秒</p></td></tr><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>有声视频</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.9元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.2元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>4K</p></td><td style={{ verticalAlign: "top" }}><p>3.0元/秒</p></td></tr><tr><td rowSpan={9} style={{ verticalAlign: "top" }}><p>kling/kling-v3-omni-video-generation</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>无声视频（无参考视频）</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.6元/秒</p></td><td rowSpan={9} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.8元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>4K</p></td><td style={{ verticalAlign: "top" }}><p>3.0元/秒</p></td></tr><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>无声视频（有参考视频）</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.9元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.2元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>4K</p></td><td style={{ verticalAlign: "top" }}><p>3.0元/秒</p></td></tr><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>有声视频（无参考视频）</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.9元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>1.2元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>4K</p></td><td style={{ verticalAlign: "top" }}><p>3.0元/秒</p></td></tr></tbody></table>
  </Tab>
</Tabs>

### Vidu-文生视频 <span id="2143d64593wck" />

计费规则：输入不计费，输出按成功生成的<strong>视频秒数</strong>计费。

不同输出视频分辨率单价不同；请求失败不产生费用，也不消耗免费额度。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56"><strong>（注）</strong></a></p></th></tr></thead><tbody><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>vidu/viduq3-pro\_text2video</p></td><td style={{ verticalAlign: "top" }}><p>540P</p></td><td style={{ verticalAlign: "top" }}><p>0.3125元/秒</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.78125元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.9375元/秒</p></td></tr><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>vidu/viduq3-turbo\_text2video</p></td><td style={{ verticalAlign: "top" }}><p>540P</p></td><td style={{ verticalAlign: "top" }}><p>0.25元/秒</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.375元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.4375元/秒</p></td></tr><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>vidu/viduq2\_text2video</p></td><td style={{ verticalAlign: "top" }}><p>540P</p></td><td style={{ verticalAlign: "top" }}><p>0.1125元/秒</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.21875元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.375元/秒</p></td></tr></tbody></table>
  </Tab>
</Tabs>

### Vidu-图生视频-基于首帧 <span id="e5d1761f12xq3" />

计费规则：输入不计费，输出按成功生成的<strong>视频秒数</strong>计费。

不同输出视频分辨率单价不同；请求失败不产生费用，也不消耗免费额度。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56"><strong>（注）</strong></a></p></th></tr></thead><tbody><tr><td rowSpan={5} style={{ verticalAlign: "top" }}><p>vidu/viduq4-preview\_img2video</p></td><td style={{ verticalAlign: "top" }}><p>540P</p></td><td style={{ verticalAlign: "top" }}><p>0.28125元/秒</p></td><td rowSpan={5} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.5元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.5元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>2K</p></td><td style={{ verticalAlign: "top" }}><p>1元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>4K</p></td><td style={{ verticalAlign: "top" }}><p>2元/秒</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>vidu/viduq3-pro-fast\_img2video</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.375元/秒</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.46875元/秒</p></td></tr><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>vidu/viduq3-pro\_img2video</p></td><td style={{ verticalAlign: "top" }}><p>540P</p></td><td style={{ verticalAlign: "top" }}><p>0.3125元/秒</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.78125元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.9375元/秒</p></td></tr><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>vidu/viduq3-turbo\_img2video</p></td><td style={{ verticalAlign: "top" }}><p>540P</p></td><td style={{ verticalAlign: "top" }}><p>0.25元/秒</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.375元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.4375元/秒</p></td></tr><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>vidu/viduq2-pro\_img2video</p></td><td style={{ verticalAlign: "top" }}><p>540P</p></td><td style={{ verticalAlign: "top" }}><p>0.15625元/秒</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.34375元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.71875元/秒</p></td></tr><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>vidu/viduq2-turbo\_img2video</p></td><td style={{ verticalAlign: "top" }}><p>540P</p></td><td style={{ verticalAlign: "top" }}><p>0.0875元/秒</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.25元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.46875元/秒</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>vidu/viduq2-pro-fast\_img2video</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.1元/秒</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.2元/秒</p></td></tr></tbody></table>
  </Tab>
</Tabs>

### Vidu-图生视频-基于首尾帧 <span id="744137eff69v4" />

计费规则：输入不计费，输出按成功生成的<strong>视频秒数</strong>计费。

不同输出视频分辨率单价不同；请求失败不产生费用，也不消耗免费额度。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56"><strong>（注）</strong></a></p></th></tr></thead><tbody><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>vidu/viduq3-pro\_start-end2video</p></td><td style={{ verticalAlign: "top" }}><p>540P</p></td><td style={{ verticalAlign: "top" }}><p>0.3125元/秒</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.78125元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.9375元/秒</p></td></tr><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>vidu/viduq3-turbo\_start-end2video</p></td><td style={{ verticalAlign: "top" }}><p>540P</p></td><td style={{ verticalAlign: "top" }}><p>0.25元/秒</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.375元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.4375元/秒</p></td></tr><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>vidu/viduq2-pro\_start-end2video</p></td><td style={{ verticalAlign: "top" }}><p>540P</p></td><td style={{ verticalAlign: "top" }}><p>0.15625元/秒</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.34375元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.71875元/秒</p></td></tr><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>vidu/viduq2-turbo\_start-end2video</p></td><td style={{ verticalAlign: "top" }}><p>540P</p></td><td style={{ verticalAlign: "top" }}><p>0.0875元/秒</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.25元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.46875元/秒</p></td></tr></tbody></table>
  </Tab>
</Tabs>

### Vidu-参考生视频 <span id="69993500dc6mi" />

计费规则：输入不计费，输出按成功生成的<strong>视频秒数</strong>计费。

不同输出视频分辨率单价不同；请求失败不产生费用，也不消耗免费额度。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56"><strong>（注）</strong></a></p></th></tr></thead><tbody><tr><td rowSpan={5} style={{ verticalAlign: "top" }}><p>vidu/viduq4-preview\_reference2video</p></td><td style={{ verticalAlign: "top" }}><p>540P</p></td><td style={{ verticalAlign: "top" }}><p>0.28125元/秒</p></td><td rowSpan={5} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.5元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.5元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>2K</p></td><td style={{ verticalAlign: "top" }}><p>1元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>4K</p></td><td style={{ verticalAlign: "top" }}><p>2元/秒</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>vidu/viduq3-ad\_reference2video</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.75元/秒</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.90625元/秒</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>vidu/viduq3-drama\_reference2video</p></td><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.875元/秒</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.875元/秒</p></td></tr><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>vidu/viduq3-mix\_reference2video</p></td><td style={{ verticalAlign: "top" }}><p>540P</p></td><td style={{ verticalAlign: "top" }}><p>0.46875元/秒</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.78125元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.9375元/秒</p></td></tr><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>vidu/viduq3\_reference2video</p></td><td style={{ verticalAlign: "top" }}><p>540P</p></td><td style={{ verticalAlign: "top" }}><p>0.3125元/秒</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.625元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.78125元/秒</p></td></tr><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>vidu/viduq3-turbo\_reference2video</p></td><td style={{ verticalAlign: "top" }}><p>540P</p></td><td style={{ verticalAlign: "top" }}><p>0.15625元/秒</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.3125元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.40625元/秒</p></td></tr><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>vidu/viduq2-pro\_reference2video</p></td><td style={{ verticalAlign: "top" }}><p>540P</p></td><td style={{ verticalAlign: "top" }}><p>0.25元/秒</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.3125元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.78125元/秒</p></td></tr><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>vidu/viduq2\_reference2video</p></td><td style={{ verticalAlign: "top" }}><p>540P</p></td><td style={{ verticalAlign: "top" }}><p>0.21875元/秒</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>720P</p></td><td style={{ verticalAlign: "top" }}><p>0.28125元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>1080P</p></td><td style={{ verticalAlign: "top" }}><p>0.71875元/秒</p></td></tr></tbody></table>
  </Tab>
</Tabs>

### MiniMax-视频生成 <span id="mmh3bill02h3" />

计费规则：输入按图像张数和视频秒数计费，输出按成功生成的视频秒数计费。

其中，`计费视频秒数=输入视频秒数+输出视频秒数`，价格由输出视频分辨率决定。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出视频分辨率</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入和输出视频单价</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56"><strong>（注）</strong></a></p></th></tr></thead><tbody><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>MiniMax/MiniMax-H3</p></td><td style={{ verticalAlign: "top" }}><p>2K</p></td><td style={{ verticalAlign: "top" }}><p>0.80元/秒</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>768P</p></td><td style={{ verticalAlign: "top" }}><p>0.50元/秒</p></td></tr></tbody></table>

    <strong>输入素材价格</strong>

    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "35.15625%" }} /><col style={{ width: "29.6875%" }} /><col style={{ width: "35.15625%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入素材类型</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入价格</strong></p></th></tr></thead><tbody><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>MiniMax/MiniMax-H3</p></td><td style={{ verticalAlign: "top" }}><p>音频</p></td><td style={{ verticalAlign: "top" }}><p>免费</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>图片</p></td><td style={{ verticalAlign: "top" }}><p>5张以内免费，超出部分 0.20 元/张</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>视频</p></td><td style={{ verticalAlign: "top" }}><p>价格由输出视频分辨率决定，见上方表格</p></td></tr></tbody></table>
  </Tab>
</Tabs>

## 世界模型 <span id="ho_world_model_h2" />

### HappyOyster-世界探索（Adventure） <span id="ho_adventure_pricing" />

计费规则：

- 世界创建：按世界创建次数计费，`费用 = 世界创建次数 × 单价`。
- 世界体验：`费用 = 输出视频时长（秒） × 单价`。Adventure 1.5 支持 480p 和 720p，Adventure 1.0 仅支持 480p。不同分辨率的单价不同。
- 请求失败不产生费用。

<Note>
  Adventure 1.5 和 1.0 在以下地域均无免费额度。
</Note>

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "33%" }} /><col style={{ width: "33%" }} /><col style={{ width: "34%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>计费项</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>单价</strong></p></th></tr></thead><tbody><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>happyoyster-1.5-adventure</p></td><td style={{ verticalAlign: "top" }}><p>世界创建</p></td><td style={{ verticalAlign: "top" }}><p>0.05元/次</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>世界体验（480p）</p></td><td style={{ verticalAlign: "top" }}><p>0.2元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>世界体验（720p）</p></td><td style={{ verticalAlign: "top" }}><p>0.3元/秒</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>happyoyster-1.0-adventure</p></td><td style={{ verticalAlign: "top" }}><p>世界创建</p></td><td style={{ verticalAlign: "top" }}><p>0.05元/次</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>世界体验（480P）</p></td><td style={{ verticalAlign: "top" }}><p>0.2元/秒</p></td></tr></tbody></table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>计费项</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>单价</strong></p></th></tr></thead><tbody><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>happyoyster-1.5-adventure</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>世界创建</p></td><td style={{ verticalAlign: "top" }}><p>0.056146元/次</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>世界体验（480p）</p></td><td style={{ verticalAlign: "top" }}><p>0.224586元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>世界体验（720p）</p></td><td style={{ verticalAlign: "top" }}><p>0.336878元/秒</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>happyoyster-1.0-adventure</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>世界创建</p></td><td style={{ verticalAlign: "top" }}><p>0.056146398元/次</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>世界体验（480P）</p></td><td style={{ verticalAlign: "top" }}><p>0.224586元/秒</p></td></tr></tbody></table>
  </Tab>

  <Tab title="美国（弗吉尼亚）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>计费项</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>单价</strong></p></th></tr></thead><tbody><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>happyoyster-1.5-adventure</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>世界创建</p></td><td style={{ verticalAlign: "top" }}><p>0.05元/次</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>世界体验（480p）</p></td><td style={{ verticalAlign: "top" }}><p>0.2元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>世界体验（720p）</p></td><td style={{ verticalAlign: "top" }}><p>0.3元/秒</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>happyoyster-1.0-adventure</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>世界创建</p></td><td style={{ verticalAlign: "top" }}><p>0.05元/次</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>世界体验（480P）</p></td><td style={{ verticalAlign: "top" }}><p>0.2元/秒</p></td></tr></tbody></table>
  </Tab>
</Tabs>

### HappyOyster-实时导演（Directing） <span id="ho_directing_pricing" />

计费规则：

- 世界创建：按世界创建次数计费，`费用 = 世界创建次数 × 单价`。是否使用参考图影响单价：无参考图与有参考图分别计价。
- 指令注入：按注入的指令次数计费，`费用 = 指令次数 × 单价`。
- 世界体验：`费用 = 输出视频时长（秒） × 单价`。480p 和 720p 的单价不同。
- 请求失败不产生费用。

<Note>
  以下模型所有地域均无免费额度。
</Note>

<Tabs>
  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>计费项</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>单价</strong></p></th></tr></thead><tbody><tr><td rowSpan={5} style={{ verticalAlign: "top" }}><p>happyoyster-1.0-directing</p></td><td rowSpan={5} style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>世界创建（无参考图）</p></td><td style={{ verticalAlign: "top" }}><p>2.269918662元/次</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>世界创建（有参考图）</p></td><td style={{ verticalAlign: "top" }}><p>0.056146398元/次</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>指令注入</p></td><td style={{ verticalAlign: "top" }}><p>0.112292796元/次</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>世界体验（480P）</p></td><td style={{ verticalAlign: "top" }}><p>0.393025元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>世界体验（720P）</p></td><td style={{ verticalAlign: "top" }}><p>0.625631元/秒</p></td></tr></tbody></table>
  </Tab>

  <Tab title="美国（弗吉尼亚）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>计费项</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>单价</strong></p></th></tr></thead><tbody><tr><td rowSpan={5} style={{ verticalAlign: "top" }}><p>happyoyster-1.0-directing</p></td><td rowSpan={5} style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>世界创建（无参考图）</p></td><td style={{ verticalAlign: "top" }}><p>2元/次</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>世界创建（有参考图）</p></td><td style={{ verticalAlign: "top" }}><p>0.05元/次</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>指令注入</p></td><td style={{ verticalAlign: "top" }}><p>0.1元/次</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>世界体验（480P）</p></td><td style={{ verticalAlign: "top" }}><p>0.35元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>世界体验（720P）</p></td><td style={{ verticalAlign: "top" }}><p>0.55元/秒</p></td></tr></tbody></table>
  </Tab>
</Tabs>

### HappyOyster-角色演绎（Acting） <span id="ho_acting_pricing" />

计费规则：

- 世界创建：按世界创建次数计费，`费用 = 世界创建次数 × 单价`。
- 指令注入：按注入的指令次数计费，`费用 = 指令次数 × 单价`。
- 世界体验：`费用 = 输出视频时长（秒） × 单价`。480p 和 720p 的单价不同。
- 请求失败不产生费用。

<Note>
  以下模型所有地域均无免费额度。
</Note>

<Tabs>
  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>计费项</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>单价</strong></p></th></tr></thead><tbody><tr><td rowSpan={4} style={{ verticalAlign: "top" }}><p>happyoyster-1.0-acting<br />（邀测中）</p></td><td rowSpan={4} style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>世界创建</p></td><td style={{ verticalAlign: "top" }}><p>0.056146398元/次</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>指令注入</p></td><td style={{ verticalAlign: "top" }}><p>0.056146398元/次</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>世界体验（480P）</p></td><td style={{ verticalAlign: "top" }}><p>0.224586元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>世界体验（720P）</p></td><td style={{ verticalAlign: "top" }}><p>0.336878元/秒</p></td></tr></tbody></table>
  </Tab>

  <Tab title="美国（弗吉尼亚）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>计费项</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>单价</strong></p></th></tr></thead><tbody><tr><td rowSpan={4} style={{ verticalAlign: "top" }}><p>happyoyster-1.0-acting<br />（邀测中）</p></td><td rowSpan={4} style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>世界创建</p></td><td style={{ verticalAlign: "top" }}><p>0.05元/次</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>指令注入</p></td><td style={{ verticalAlign: "top" }}><p>0.05元/次</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>世界体验（480P）</p></td><td style={{ verticalAlign: "top" }}><p>0.2元/秒</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>世界体验（720P）</p></td><td style={{ verticalAlign: "top" }}><p>0.3元/秒</p></td></tr></tbody></table>
  </Tab>
</Tabs>

## 3D模型生成-第三方模型 <span id="trp002a0h2001" />

<strong>Tripo-3D模型生成</strong>

计费规则：输入不计费，输出按次计费，价格以积分计，**`1积分 = 0.07元`**。

计费公式：`费用 = （基础项积分 + 所开启附加项的积分之和）× 0.07元`。

- 基础项：每次调用只计其中一项，动画重定向按动画个数计费。
- 附加项：按需开启，可同时开启多项，每项在基础项积分上累加计费；没有附加项或未开启时仅计基础项积分。

计费示例：

- 仅基础项：使用Tripo-H3.1文生3D生成白模，费用 = 10 × 0.07元 = 0.7元。
- 基础项+附加项：使用Tripo-H3.1单图生3D，带高清贴图（4K）和四边面网格，费用 = （20 + 20 + 5）× 0.07元 = 3.15元。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>计费类型</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>计费项</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>消耗积分</strong></p></th></tr></thead><tbody><tr><td rowSpan={10} style={{ verticalAlign: "top" }}><p>Tripo/Tripo-H3.1</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>基础项</p></td><td style={{ verticalAlign: "top" }}><p>文生3D（不含贴图）</p></td><td style={{ verticalAlign: "top" }}><p>10积分/次</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>单图生3D（不含贴图）</p></td><td style={{ verticalAlign: "top" }}><p>20积分/次</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>多图生3D（不含贴图）</p></td><td style={{ verticalAlign: "top" }}><p>20积分/次</p></td></tr><tr><td rowSpan={7} style={{ verticalAlign: "top" }}><p>附加项</p></td><td style={{ verticalAlign: "top" }}><p>标准贴图（2K）</p></td><td style={{ verticalAlign: "top" }}><p>10积分/次</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>高清贴图（4K）</p></td><td style={{ verticalAlign: "top" }}><p>20积分/次</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>超清贴图（8K）</p></td><td style={{ verticalAlign: "top" }}><p>30积分/次</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>高精度几何（Ultra）</p></td><td style={{ verticalAlign: "top" }}><p>20积分/次</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>四边面网格</p></td><td style={{ verticalAlign: "top" }}><p>5积分/次</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>智能低模</p></td><td style={{ verticalAlign: "top" }}><p>10积分/次</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>分部件生成</p></td><td style={{ verticalAlign: "top" }}><p>20积分/次</p></td></tr><tr><td rowSpan={6} style={{ verticalAlign: "top" }}><p>Tripo/Tripo-P1.0</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>基础项</p></td><td style={{ verticalAlign: "top" }}><p>文生3D（不含贴图）</p></td><td style={{ verticalAlign: "top" }}><p>30积分/次</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>单图生3D（不含贴图）</p></td><td style={{ verticalAlign: "top" }}><p>40积分/次</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>多图生3D（不含贴图）</p></td><td style={{ verticalAlign: "top" }}><p>40积分/次</p></td></tr><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>附加项</p></td><td style={{ verticalAlign: "top" }}><p>标准贴图（2K）</p></td><td style={{ verticalAlign: "top" }}><p>10积分/次</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>高清贴图（4K）</p></td><td style={{ verticalAlign: "top" }}><p>20积分/次</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>超清贴图（8K）</p></td><td style={{ verticalAlign: "top" }}><p>30积分/次</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>Tripo/Tripo-ImageToSplat</p></td><td style={{ verticalAlign: "top" }}><p>基础项</p></td><td style={{ verticalAlign: "top" }}><p>图片生成Gaussian Splat</p></td><td style={{ verticalAlign: "top" }}><p>30积分/次</p></td></tr><tr><td rowSpan={3} style={{ verticalAlign: "top" }}><p>Tripo/Tripo-Texture</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>基础项</p></td><td style={{ verticalAlign: "top" }}><p>标准贴图（2K）</p></td><td style={{ verticalAlign: "top" }}><p>10积分/次</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>高清贴图（4K）</p></td><td style={{ verticalAlign: "top" }}><p>20积分/次</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>超清贴图（8K）</p></td><td style={{ verticalAlign: "top" }}><p>30积分/次</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>Tripo/Tripo-Segmentation</p></td><td style={{ verticalAlign: "top" }}><p>基础项</p></td><td style={{ verticalAlign: "top" }}><p>网格分割</p></td><td style={{ verticalAlign: "top" }}><p>40积分/次</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>Tripo/Tripo-SmartSegmentation</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>基础项</p></td><td style={{ verticalAlign: "top" }}><p>智能分割（图片输入）</p></td><td style={{ verticalAlign: "top" }}><p>85积分/次</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>智能分割（模型输入）</p></td><td style={{ verticalAlign: "top" }}><p>55积分/次</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>Tripo/Tripo-MeshCompletion</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>基础项</p></td><td style={{ verticalAlign: "top" }}><p>AI补全</p></td><td style={{ verticalAlign: "top" }}><p>50积分/次</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>快速封口</p></td><td style={{ verticalAlign: "top" }}><p>30积分/次</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>Tripo/Tripo-Retopology</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>基础项</p></td><td style={{ verticalAlign: "top" }}><p>重拓扑v1.0（基础）</p></td><td style={{ verticalAlign: "top" }}><p>10积分/次</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>重拓扑v2.0（智能）</p></td><td style={{ verticalAlign: "top" }}><p>30积分/次</p></td></tr><tr><td rowSpan={2} style={{ verticalAlign: "top" }}><p>Tripo/Tripo-ConvertFormat</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>基础项</p></td><td style={{ verticalAlign: "top" }}><p>基础转换</p></td><td style={{ verticalAlign: "top" }}><p>5积分/次</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>高级转换</p></td><td style={{ verticalAlign: "top" }}><p>10积分/次</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>Tripo/Tripo-RigCheck</p></td><td style={{ verticalAlign: "top" }}><p>基础项</p></td><td style={{ verticalAlign: "top" }}><p>可绑骨检查</p></td><td style={{ verticalAlign: "top" }}><p>不计费</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>Tripo/Tripo-AutoRig</p></td><td style={{ verticalAlign: "top" }}><p>基础项</p></td><td style={{ verticalAlign: "top" }}><p>绑骨</p></td><td style={{ verticalAlign: "top" }}><p>25积分/次</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>Tripo/Tripo-AnimationRetarget</p></td><td style={{ verticalAlign: "top" }}><p>基础项</p></td><td style={{ verticalAlign: "top" }}><p>动画重定向</p></td><td style={{ verticalAlign: "top" }}><p>10积分/个动画</p></td></tr></tbody></table>
  </Tab>
</Tabs>

## 文本向量 <span id="deb2215af9b2h" />

计费规则：按输入Token计费，输出不计费。

影响计费的因素：若模型支持[Batch调用](https://help.aliyun.com/zh/model-studio/batch-interfaces-compatible-with-openai)，其输入和输出Token单价均按实时推理价格的50%计费。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "33.333333%" }} />

        <col style={{ width: "33.333333%" }} />

        <col style={{ width: "33.333333%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价（每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>免费额度</strong>[（注）](/zh/model-studio/new-free-quota#977b13081ab56)

            <sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-text-embedding

            > [Batch调用](/zh/model-studio/batch-interfaces-compatible-with-openai)半价
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.5元
          </td>

          <td style={{ verticalAlign: "top" }}>
            100万Token
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-text-embedding-flash

            > [Batch调用](/zh/model-studio/batch-interfaces-compatible-with-openai)半价

            > Batch调用：0.063元/百万Token（按0.000063元/千Token计费）
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.125元
          </td>

          <td style={{ verticalAlign: "top" }}>
            100万Token
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            text-embedding-v4

            > [Batch调用](/zh/model-studio/batch-interfaces-compatible-with-openai)半价
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.5元
          </td>

          <td style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            text-embedding-v3

            > [Batch调用](/zh/model-studio/batch-interfaces-compatible-with-openai)半价

            > 免费额度用完后不可调用，推荐使用 text-embedding-v4 作为替代模型，免费额度提升至 100 万 Token
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.5元
          </td>

          <td style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            text-embedding-v2

            > [Batch调用](/zh/model-studio/batch-interfaces-compatible-with-openai)半价
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.7元
          </td>

          <td style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            text-embedding-v1

            > [Batch调用](/zh/model-studio/batch-interfaces-compatible-with-openai)半价
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.7元
          </td>

          <td style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            text-embedding-async-v2
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.7元
          </td>

          <td style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            text-embedding-async-v1
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.7元
          </td>

          <td style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "33.33%" }} /><col style={{ width: "33.33%" }} /><col style={{ width: "33.34%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入单价（每百万Token）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>qwen3.7-text-embedding</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>0.525元</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen3.7-text-embedding</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>0.5元</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>text-embedding-v4</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>0.514元</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>text-embedding-v3</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>0.514元</p></td></tr></tbody></table>
  </Tab>

  <Tab title="中国香港">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "33.33%" }} /><col style={{ width: "33.33%" }} /><col style={{ width: "33.34%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入单价（每百万Token）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>text-embedding-v4</p></td><td style={{ verticalAlign: "top" }}><p>中国香港</p></td><td style={{ verticalAlign: "top" }}><p>0.51元</p></td></tr></tbody></table>
  </Tab>
</Tabs>

## 多模态向量 <span id="19778fa59fk8d" />

计费规则：按输入Token计费，输出不计费。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th colSpan={2} style={{ verticalAlign: "top" }}><p><strong>输入单价（每百万Token）</strong></p></th><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56">（注）</a></p><p><sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup></p></th></tr><tr><th style={{ verticalAlign: "top" }}><p><strong>文本</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>图片/视频</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>qwen3-vl-embedding</p></td><td style={{ verticalAlign: "top" }}><p>0.7元</p></td><td style={{ verticalAlign: "top" }}><p>1.8元</p></td><td style={{ verticalAlign: "top" }}><p>100万Token</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen2.5-vl-embedding</p></td><td style={{ verticalAlign: "top" }}><p>0.7元</p></td><td style={{ verticalAlign: "top" }}><p>1.8元</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>tongyi-embedding-vision-plus</p></td><td style={{ verticalAlign: "top" }}><p>0.5元</p></td><td style={{ verticalAlign: "top" }}><p>0.5元</p></td><td style={{ verticalAlign: "top" }}><p>100万Token</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>tongyi-embedding-vision-flash</p></td><td style={{ verticalAlign: "top" }}><p>0.15元</p></td><td style={{ verticalAlign: "top" }}><p>0.15元</p></td><td style={{ verticalAlign: "top" }}><p>100万Token</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>multimodal-embedding-v1</p></td><td style={{ verticalAlign: "top" }}><p>0.7元</p></td><td style={{ verticalAlign: "top" }}><p>0.9元</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr></tbody></table>
  </Tab>
</Tabs>

## 排序模型 <span id="fe63c4ef79t02" />

### 文本排序模型 <span id="1b5bd6eddbdau" />

计费规则：按输入Token计费，输出不计费。

<Note>
  以下模型仅在华北2（北京）地域下有免费额度，其他地域均无免费额度。
</Note>

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "33.333333%" }} /><col style={{ width: "33.333333%" }} /><col style={{ width: "33.333333%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入单价（每百万Token）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56">（注）</a></p><p><sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>qwen3.7-text-rerank</p></td><td style={{ verticalAlign: "top" }}><p>文本输入：0.5元</p></td><td style={{ verticalAlign: "top" }}><p>100万Token</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen3-vl-rerank</p></td><td style={{ verticalAlign: "top" }}><p>文本输入：0.5元</p><p>图片输入：0.5元</p></td><td style={{ verticalAlign: "top" }}><p>100万Token</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen3-rerank</p></td><td style={{ verticalAlign: "top" }}><p>文本输入：0.5元</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>gte-rerank-v2</p></td><td style={{ verticalAlign: "top" }}><p>文本输入：0.8元</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr></tbody></table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "33.4%" }} /><col style={{ width: "33.4%" }} /><col style={{ width: "33.2%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入单价（每百万Token）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>qwen3-rerank</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>0.74942元</p></td></tr></tbody></table>
  </Tab>
</Tabs>

## 行业模型 <span id="f2bd458abcy0f" />

### 意图理解 <span id="25eee85f08ptr" />

计费规则：按输入Token和输出Token计费。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入单价（每百万Token）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价（每百万Token）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56">（注）</a></p><p><sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>tongyi-intent-detect-v3</p></td><td style={{ verticalAlign: "top" }}><p>0.4元</p></td><td style={{ verticalAlign: "top" }}><p>1元</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr></tbody></table>
  </Tab>
</Tabs>

### 角色扮演 <span id="083f31bde1lv3" />

计费规则：按输入Token和输出Token计费。

<Note>
  以下模型仅在华北2（北京）地域下有免费额度，其他地域均无免费额度。
</Note>

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价（每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价（每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>免费额度</strong>[（注）](/zh/model-studio/new-free-quota#977b13081ab56)

            <sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-plus-character

            > [Session Cache](/zh/model-studio/role-play#6034f997cde74)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.8元
          </td>

          <td style={{ verticalAlign: "top" }}>
            2元
          </td>

          <td style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-flash-character

            > [Session Cache](/zh/model-studio/role-play#6034f997cde74)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.25元
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.5元
          </td>

          <td style={{ verticalAlign: "top" }}>
            100万Token
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-flash-character-2026-02-26

            > [Session Cache](/zh/model-studio/role-play#6034f997cde74)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.18元
          </td>

          <td style={{ verticalAlign: "top" }}>
            1.5元
          </td>

          <td style={{ verticalAlign: "top" }}>
            <p>无</p>
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型 ID（Model ID）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输入单价 （每百万Token）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>输出单价 （每百万Token）</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-plus-character

            > [Session Cache](/zh/model-studio/role-play#6034f997cde74)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            3.747元
          </td>

          <td style={{ verticalAlign: "top" }}>
            10.492元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-flash-character

            > [Session Cache](/zh/model-studio/role-play#6034f997cde74)享有折扣
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            0.375元
          </td>

          <td style={{ verticalAlign: "top" }}>
            2.998元
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-plus-character-ja
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            3.67元
          </td>

          <td style={{ verticalAlign: "top" }}>
            10.275元
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="美国（弗吉尼亚）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入单价 （每百万Token）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价 （每百万Token）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>qwen-plus-character</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>0.8元</p></td><td style={{ verticalAlign: "top" }}><p>2元</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-flash-character</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>0.25元</p></td><td style={{ verticalAlign: "top" }}><p>1.5元</p></td></tr></tbody></table>
  </Tab>

  <Tab title="德国（法兰克福）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入单价 （每百万Token）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价 （每百万Token）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>qwen-plus-character</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>0.8元</p></td><td style={{ verticalAlign: "top" }}><p>2元</p></td></tr></tbody></table>
  </Tab>

  <Tab title="日本（东京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入单价 （每百万Token）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价 （每百万Token）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>qwen-plus-character</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>0.8元</p></td><td style={{ verticalAlign: "top" }}><p>2元</p></td></tr></tbody></table>
  </Tab>

  <Tab title="中国香港">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入单价 （每百万Token）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价 （每百万Token）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>qwen-plus-character</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>0.8元</p></td><td style={{ verticalAlign: "top" }}><p>2元</p></td></tr></tbody></table>
  </Tab>
</Tabs>

### 界面交互 <span id="2e5414fed4wnw" />

计费规则：按输入Token和输出Token计费。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入单价（每百万Token）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输出单价（每百万Token）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong><a href="/zh/model-studio/new-free-quota#977b13081ab56">（注）</a></p><p><sup>有效期：自开通百炼/模型发布/申请通过之日起90天内（以较晚者为准）</sup></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>gui-plus</p></td><td style={{ verticalAlign: "top" }}><p>1.5元</p></td><td style={{ verticalAlign: "top" }}><p>4.5元</p></td><td style={{ verticalAlign: "top" }}><p>100万Token</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>gui-plus-2026-02-26</p></td><td style={{ verticalAlign: "top" }}><p>1.5元</p></td><td style={{ verticalAlign: "top" }}><p>4.5元</p></td><td style={{ verticalAlign: "top" }}><p>无</p></td></tr></tbody></table>
  </Tab>
</Tabs>

### 决策模型 <span id="dm-pricing" />

计费规则：按输入token计费。

免费额度有效期：自开通百炼、模型发布或申请通过之日起 90 天内（以较晚者为准）。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "33.33%" }} /><col style={{ width: "33.33%" }} /><col style={{ width: "33.34%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入单价（每百万Token）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>decision-model</p></td><td style={{ verticalAlign: "top" }}><p>0.3元</p></td><td style={{ verticalAlign: "top" }}><p>100万Token</p></td></tr></tbody></table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "33.33%" }} /><col style={{ width: "33.33%" }} /><col style={{ width: "33.34%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入单价（每百万Token）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>decision-model</p></td><td style={{ verticalAlign: "top" }}><p>0.306元</p></td><td style={{ verticalAlign: "top" }}><p>无免费额度</p></td></tr></tbody></table>
  </Tab>

  <Tab title="美国（弗吉尼亚）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "33.33%" }} /><col style={{ width: "33.33%" }} /><col style={{ width: "33.34%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入单价（每百万Token）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>decision-model</p></td><td style={{ verticalAlign: "top" }}><p>0.3元</p></td><td style={{ verticalAlign: "top" }}><p>无免费额度</p></td></tr></tbody></table>
  </Tab>

  <Tab title="德国（法兰克福）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "33.33%" }} /><col style={{ width: "33.33%" }} /><col style={{ width: "33.34%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入单价（每百万Token）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>decision-model</p></td><td style={{ verticalAlign: "top" }}><p>0.3元</p></td><td style={{ verticalAlign: "top" }}><p>无免费额度</p></td></tr></tbody></table>
  </Tab>

  <Tab title="日本（东京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "33.33%" }} /><col style={{ width: "33.33%" }} /><col style={{ width: "33.34%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入单价（每百万Token）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>decision-model</p></td><td style={{ verticalAlign: "top" }}><p>0.3元</p></td><td style={{ verticalAlign: "top" }}><p>无免费额度</p></td></tr></tbody></table>
  </Tab>

  <Tab title="中国香港">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "33.33%" }} /><col style={{ width: "33.33%" }} /><col style={{ width: "33.34%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型 ID（Model ID）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>输入单价（每百万Token）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>免费额度</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>decision-model</p></td><td style={{ verticalAlign: "top" }}><p>0.3元</p></td><td style={{ verticalAlign: "top" }}><p>无免费额度</p></td></tr></tbody></table>
  </Tab>
</Tabs>

## Token 消耗与成本控制 <span id="h2-token-cost" />

<strong>通过 URL 读取文件的计费方式</strong>：通过 URL 读取文件时，文件传输过程本身不消耗 Token；文件内容解析后转化为输入 Token 计费，消耗量取决于解析后的文本长度，而不是文件大小。如果需要处理大文件，建议使用知识库切片索引以降低 Token 消耗。

<strong>单次请求 Credits 消耗异常高时如何排查</strong>：常见原因包括输入 Token 量过大、启用 Agent 模式（会产生大量 system prompt、工具定义及思考内容开销）等。可通过以下方式优化成本：压缩历史消息、新开对话、关闭思考模式，或切换至轻量模型（如 Flash 系列）。

<strong>低频调用场景的模型推荐</strong>：针对心跳检测等低频调用场景，推荐使用 Qwen Flash 系列等低价模型，以降低整体调用成本。

<strong>已下线模型说明</strong>：Qwen2.5 系列等已下线模型不再可用，也无法查询价格，请使用新版模型替代。

## 错误码 <span id="mp-errcode-h2" />

如果模型调用失败并返回报错信息，请参见[错误码](error-code.md)进行解决。
