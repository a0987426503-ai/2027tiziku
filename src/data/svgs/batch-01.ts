import type { SvgDiagramSpec } from '@/types/core';

export const SVG_BATCH_01: SvgDiagramSpec[] = [
  {
    id: 'TK-SVG-01',
    shelf: 'C1',
    title: '20 家核心品牌「月付门槛 × 最低单 GB 成本」四象限散点矩阵',
    structureType: '坐标系散点与象限分区',
    articleId: 'TK-001',
    summary: '以保守下限标定 20 家机场起步月付价与主力单 GB 成本甜点区。',
    viewBoxW: 840,
    viewBoxH: 380,
    ariaTitle: '20家核心机场月付门槛与最低单GB成本象限图',
    ariaDesc: '以保守下限标定20家品牌起步月付价格与主力单GB成本的分布关系',
    bodySvg: `
      <rect x="0" y="0" width="840" height="380" rx="10" fill="#FBF9F5" />
      <rect x="24" y="20" width="792" height="340" rx="8" fill="#FFFFFF" stroke="#DFD9CD" />
      <text x="44" y="52" font-size="16" font-weight="700" fill="#1A211D">TK-SVG-01 · 核心 20 家「月付门槛 × 单 GB 成本」象限映射</text>
      <line x1="88" y1="84" x2="88" y2="316" stroke="#14533C" stroke-width="2" />
      <line x1="88" y1="316" x2="776" y2="316" stroke="#14533C" stroke-width="2" />
      <line x1="420" y1="84" x2="420" y2="316" stroke="#DFD9CD" stroke-dasharray="5 5" />
      <line x1="88" y1="200" x2="776" y2="200" stroke="#DFD9CD" stroke-dasharray="5 5" />
      <rect x="112" y="216" width="286" height="84" rx="6" fill="#EAF4F0" stroke="#B8D9CC" />
      <text x="128" y="242" font-size="13" font-weight="700" fill="#14533C">入门甜蜜区 (¥9.9–¥18)</text>
      <text x="128" y="266" font-size="12" fill="#37433D">极连云(#8) / 光速云(#9) / 光年梯(#16)</text>
      <text x="128" y="286" font-size="12" fill="#5E6B64">单 GB ¥0.15–¥0.50 (快狸按30GB算)</text>
      <rect x="442" y="102" width="314" height="86" rx="6" fill="#FDF3E7" stroke="#F3C89A" />
      <text x="458" y="128" font-size="13" font-weight="700" fill="#9A4F0C">主力专线黄金带 (¥19–¥24)</text>
      <text x="458" y="152" font-size="12" fill="#37433D">#1 环球梯(¥19/120G) · #7 闪跃(¥24/150G 1×)</text>
      <text x="458" y="172" font-size="12" fill="#5E6B64">大佬云 / 云界线 / 神行加速 / 榴莲云</text>
      <circle cx="210" cy="215" r="7" fill="#14533C" />
      <circle cx="485" cy="235" r="9" fill="#14533C" />
      <text x="500" y="240" font-size="12" font-weight="700" fill="#14533C">#1 环球梯 ¥0.158/GB</text>
      <circle cx="545" cy="218" r="9" fill="#C86D1A" />
      <text x="560" y="220" font-size="12" font-weight="700" fill="#9A4F0C">#7 闪跃 ¥0.160/GB</text>
      <text x="44" y="346" font-size="12" fill="#5E6B64">横轴：最低月付门槛（CNY） · 纵轴：主推月付单 GB 成本（CNY/GB）</text>
    `,
  },
  {
    id: 'TK-SVG-02',
    shelf: 'C1',
    title: 'monthly_reset (60GB×12) vs annual_total (70GB/年) 年内配额曲线',
    structureType: '双折线累计配额面积对照',
    articleId: 'TK-005',
    summary: '直观揭示整年总量与按月重置在全年可用总额上的 10 倍差额。',
    viewBoxW: 840,
    viewBoxH: 380,
    ariaTitle: '按月重置年付与整年总量年付年度流量曲线对比',
    ariaDesc: '对比60GB每月重置年累计720GB与70GB整年一次性总量的真实差距',
    bodySvg: `
      <rect x="0" y="0" width="840" height="380" rx="10" fill="#FBF9F5" />
      <rect x="24" y="20" width="792" height="340" rx="8" fill="#FFFFFF" stroke="#DFD9CD" />
      <text x="44" y="52" font-size="16" font-weight="700" fill="#1A211D">TK-SVG-02 · monthly_reset (720GB) vs annual_total (70GB) 年度累计配额</text>
      <line x1="90" y1="90" x2="90" y2="305" stroke="#DFD9CD" stroke-width="2" />
      <line x1="90" y1="305" x2="770" y2="305" stroke="#DFD9CD" stroke-width="2" />
      <text x="80" y="308" font-size="11" text-anchor="end" fill="#5E6B64">0G</text>
      <text x="80" y="210" font-size="11" text-anchor="end" fill="#5E6B64">360G</text>
      <text x="80" y="114" font-size="11" text-anchor="end" fill="#5E6B64">720G</text>
      <polygon points="90,305 148,288 264,254 380,220 496,186 612,152 750,110 750,305" fill="#EAF4F0" />
      <polyline points="90,305 148,288 264,254 380,220 496,186 612,152 750,110" fill="none" stroke="#14533C" stroke-width="3.5" />
      <circle cx="750" cy="110" r="5" fill="#14533C" />
      <circle cx="750" cy="286" r="5" fill="#C86D1A" />
      <line x1="90" y1="286" x2="750" y2="286" stroke="#C86D1A" stroke-width="3.5" stroke-dasharray="8 5" />
      <rect x="440" y="102" width="300" height="60" rx="6" fill="#FFFFFF" stroke="#14533C" />
      <text x="454" y="126" font-size="13" font-weight="700" fill="#14533C">monthly_reset：每月 60GB × 12 = 720GB</text>
      <text x="454" y="148" font-size="12" fill="#37433D">代表：环球梯 ¥96/年 · 闪跃 ¥96/年（¥0.133/GB）</text>
      <rect x="440" y="218" width="300" height="58" rx="6" fill="#FDF3E7" stroke="#C86D1A" />
      <text x="454" y="242" font-size="13" font-weight="700" fill="#9A4F0C">annual_total：全年总量仅 70GB（~5.83G/月）</text>
      <text x="454" y="264" font-size="12" fill="#37433D">警示：灵动云 ¥99/年 · 暮光加速 ¥108/年</text>
      <text x="90" y="335" font-size="12" fill="#5E6B64">第1月 ──── 第3月 ──── 第6月 ──── 第9月 ──── 第12月</text>
    `,
  },
  {
    id: 'TK-SVG-03',
    shelf: 'C1',
    title: '流量倍率 (1×/1.5×/2×/3×) 对实际可用 GB 与成本的压缩斜率',
    structureType: '阶梯折损柱状 + 斜率线',
    articleId: 'TK-006',
    summary: '量化 2×/3× 高倍率节点如何推高真实单 GB 价格。',
    viewBoxW: 840,
    viewBoxH: 400,
    ariaTitle: '不同流量倍率对实际可用流量与每GB单价的压缩影响柱状斜率图',
    ariaDesc: '以名义24元150GB套餐为基准展示1倍1.5倍2倍3倍扣量后净流量衰减与真实单价攀升斜率',
    bodySvg: `
      <rect x="0" y="0" width="840" height="400" rx="10" fill="#FBF9F5" />
      <rect x="24" y="20" width="792" height="360" rx="8" fill="#FFFFFF" stroke="#DFD9CD" />
      <text x="44" y="52" font-size="16" font-weight="700" fill="#1A211D">TK-SVG-03 · 流量倍率 (1× / 1.5× / 2× / 3×) 对 ¥24/150GB 实得流量折损</text>
      <line x1="76" y1="88" x2="76" y2="306" stroke="#DFD9CD" stroke-width="2" />
      <line x1="76" y1="306" x2="764" y2="306" stroke="#14533C" stroke-width="2" />
      <rect x="116" y="108" width="96" height="198" rx="6" fill="#EAF4F0" stroke="#14533C" stroke-width="2" />
      <text x="164" y="136" font-size="14" font-weight="700" text-anchor="middle" fill="#14533C">150 GB</text>
      <text x="164" y="160" font-size="12" text-anchor="middle" fill="#37433D">¥0.160/GB</text>
      <text x="164" y="330" font-size="13" font-weight="700" text-anchor="middle" fill="#14533C">1× 原值</text>
      <rect x="282" y="174" width="96" height="132" rx="6" fill="#F2EFE8" stroke="#8C7E65" stroke-width="1.5" />
      <text x="330" y="202" font-size="14" font-weight="700" text-anchor="middle" fill="#1A211D">100 GB</text>
      <text x="330" y="224" font-size="12" text-anchor="middle" fill="#37433D">¥0.240/GB</text>
      <text x="330" y="330" font-size="13" font-weight="700" text-anchor="middle" fill="#48544D">1.5× 扣量</text>
      <rect x="448" y="207" width="96" height="99" rx="6" fill="#FDF3E7" stroke="#C86D1A" stroke-width="2" />
      <text x="496" y="234" font-size="14" font-weight="700" text-anchor="middle" fill="#9A4F0C">75 GB</text>
      <text x="496" y="256" font-size="12" text-anchor="middle" fill="#9A4F0C">¥0.320/GB</text>
      <text x="496" y="330" font-size="13" font-weight="700" text-anchor="middle" fill="#9A4F0C">2× 腰斩</text>
      <rect x="614" y="240" width="96" height="66" rx="6" fill="#FEF2F2" stroke="#B91C1C" stroke-width="2" />
      <text x="662" y="264" font-size="14" font-weight="700" text-anchor="middle" fill="#B91C1C">50 GB</text>
      <text x="662" y="284" font-size="12" text-anchor="middle" fill="#B91C1C">¥0.480/GB</text>
      <text x="662" y="330" font-size="13" font-weight="700" text-anchor="middle" fill="#B91C1C">3× 高耗</text>
      <polyline points="164,104 330,170 496,202 662,235" fill="none" stroke="#C86D1A" stroke-width="2.5" stroke-dasharray="6 4" />
      <circle cx="164" cy="104" r="5" fill="#14533C" />
      <circle cx="330" cy="170" r="5" fill="#8C7E65" />
      <circle cx="496" cy="202" r="5" fill="#C86D1A" />
      <circle cx="662" cy="235" r="5" fill="#B91C1C" />
      <text x="44" y="362" font-size="12" fill="#5E6B64">公式：有效单 GB 实价 = 实付金额 ÷ (标称流量 ÷ 节点倍率)；选 1× 专线更易稳定预算</text>
    `,
  },
  {
    id: 'TK-SVG-04',
    shelf: 'C1',
    title: '闪跃 (#7) 四档官方套餐与环球梯 (#1) 档位成本带比较',
    structureType: '双品牌横向价格带与配额尺',
    articleId: 'TK-003',
    summary: '并行对照 #1 与 #7 的月付、年付及 1× 倍率边界。',
    viewBoxW: 840,
    viewBoxH: 410,
    ariaTitle: '闪跃四档官方套餐与环球梯对应档位横向成本对比标尺',
    ariaDesc: '并行展示环球梯第一名与闪跃第七名在年付96元至大包月付各档的价格与流量结构差异',
    bodySvg: `
      <rect x="0" y="0" width="840" height="410" rx="10" fill="#FBF9F5" />
      <rect x="24" y="20" width="792" height="370" rx="8" fill="#FFFFFF" stroke="#DFD9CD" />
      <text x="44" y="52" font-size="16" font-weight="700" fill="#1A211D">TK-SVG-04 · #1 环球梯 vs #7 闪跃 四档主力结构成本对照尺</text>
      <rect x="44" y="78" width="752" height="122" rx="8" fill="#EAF4F0" stroke="#14533C" stroke-width="1.5" />
      <text x="64" y="104" font-size="14" font-weight="700" fill="#14533C">#1 环球梯 · 优惠码 HQ66 · 核心参考基准</text>
      <rect x="64" y="120" width="218" height="62" rx="6" fill="#FFFFFF" stroke="#B8D9CC" />
      <text x="76" y="144" font-size="13" font-weight="700" fill="#1A211D">¥96/年 · 年付畅享</text>
      <text x="76" y="166" font-size="12" fill="#48544D">每月 60GB (¥0.133/GB)</text>
      <rect x="304" y="120" width="218" height="62" rx="6" fill="#FFFFFF" stroke="#B8D9CC" />
      <text x="316" y="144" font-size="13" font-weight="700" fill="#1A211D">¥19/月 · 入门月付</text>
      <text x="316" y="166" font-size="12" fill="#48544D">每月 120GB (¥0.158/GB)</text>
      <rect x="544" y="120" width="232" height="62" rx="6" fill="#FFFFFF" stroke="#B8D9CC" />
      <text x="556" y="144" font-size="13" font-weight="700" fill="#1A211D">¥36–¥72 · 进阶大月包</text>
      <text x="556" y="166" font-size="12" fill="#48544D">260GB / 600GB 高容高配</text>
      <rect x="44" y="218" width="752" height="128" rx="8" fill="#FDF3E7" stroke="#C86D1A" stroke-width="1.5" />
      <text x="64" y="244" font-size="14" font-weight="700" fill="#9A4F0C">#7 闪跃 · 优惠码 shanyue · 全 IPLC 1× 四档锁表</text>
      <rect x="64" y="260" width="164" height="66" rx="6" fill="#FFFFFF" stroke="#F3C89A" />
      <text x="74" y="284" font-size="13" font-weight="700" fill="#1A211D">¥96/年</text>
      <text x="74" y="306" font-size="12" fill="#48544D">60GB/月 (1×)</text>
      <rect x="242" y="260" width="164" height="66" rx="6" fill="#FFFFFF" stroke="#F3C89A" />
      <text x="252" y="284" font-size="13" font-weight="700" fill="#1A211D">¥180/年</text>
      <text x="252" y="306" font-size="12" fill="#48544D">120GB/月 (1×)</text>
      <rect x="420" y="260" width="164" height="66" rx="6" fill="#FFFFFF" stroke="#F3C89A" />
      <text x="430" y="284" font-size="13" font-weight="700" fill="#1A211D">¥24/月</text>
      <text x="430" y="306" font-size="12" fill="#48544D">150GB/月 (1×)</text>
      <rect x="598" y="260" width="178" height="66" rx="6" fill="#FFFFFF" stroke="#F3C89A" />
      <text x="608" y="284" font-size="13" font-weight="700" fill="#1A211D">¥44/月</text>
      <text x="608" y="306" font-size="12" fill="#48544D">300GB/月 (¥0.147/G)</text>
      <text x="44" y="372" font-size="12" fill="#5E6B64">协同策略：闪跃全节点维持 1× 倍率透明账单，适合作为主用主力或 #1 环球梯高频备线</text>
    `,
  },
  {
    id: 'TK-SVG-05',
    shelf: 'C1',
    title: '优惠码三态核验状态机 (snapshot_recorded / pending / no_coupon)',
    structureType: '三态流转状态机',
    articleId: 'TK-008',
    summary: '展示光速云 AMM 与 13 枚快照码的证据边界流转。',
    viewBoxW: 840,
    viewBoxH: 380,
    ariaTitle: '优惠码三态核验状态机与证据边界',
    ariaDesc: '说明snapshot_recorded、recorded_pending_checkout与no_coupon三种证据状态的区分规则',
    bodySvg: `
      <rect x="0" y="0" width="840" height="380" rx="10" fill="#FBF9F5" />
      <rect x="24" y="20" width="792" height="340" rx="8" fill="#FFFFFF" stroke="#DFD9CD" />
      <text x="44" y="52" font-size="16" font-weight="700" fill="#1A211D">TK-SVG-05 · 优惠码三态核验与真实证据边界</text>
      <rect x="48" y="96" width="225" height="210" rx="8" fill="#ECFDF3" stroke="#15803D" stroke-width="2" />
      <circle cx="252" cy="123" r="6" fill="#15803D" />
      <line x1="64" y1="138" x2="256" y2="138" stroke="#B8D9CC" />
      <text x="64" y="128" font-size="14" font-weight="700" fill="#15803D">1. snapshot_recorded</text>
      <text x="64" y="158" font-size="13" fill="#1A211D">共 13 家核心品牌</text>
      <text x="64" y="186" font-size="12" fill="#37433D">• #1 环球梯：HQ66</text>
      <text x="64" y="208" font-size="12" fill="#37433D">• #7 闪跃：shanyue</text>
      <text x="64" y="230" font-size="12" fill="#37433D">• 大佬云/云界线/极连云等</text>
      <text x="64" y="268" font-size="12" fill="#15803D">要求：结账页确认实时抵扣</text>
      <line x1="273" y1="201" x2="307" y2="201" stroke="#B45309" stroke-width="2" stroke-dasharray="4 3" />
      <rect x="307" y="96" width="226" height="210" rx="8" fill="#FFFBEB" stroke="#B45309" stroke-width="2" />
      <circle cx="512" cy="123" r="6" fill="#B45309" />
      <line x1="323" y1="138" x2="516" y2="138" stroke="#F3C89A" />
      <text x="323" y="128" font-size="14" font-weight="700" fill="#B45309">2. pending_checkout</text>
      <text x="323" y="158" font-size="13" fill="#1A211D">共 1 家：#9 光速云</text>
      <text x="323" y="186" font-size="12" fill="#37433D">• 优惠码：AMM</text>
      <text x="323" y="208" font-size="12" fill="#37433D">• 备注：新人注册 8 折</text>
      <text x="323" y="230" font-size="12" fill="#37433D">• 缺口：尚无官网实单回执</text>
      <text x="323" y="268" font-size="12" fill="#B45309">要求：算价保守按原价兜底</text>
      <line x1="533" y1="201" x2="567" y2="201" stroke="#64748B" stroke-width="2" stroke-dasharray="4 3" />
      <rect x="567" y="96" width="225" height="210" rx="8" fill="#F1F5F9" stroke="#64748B" stroke-width="2" />
      <circle cx="772" cy="123" r="6" fill="#475569" />
      <line x1="583" y1="138" x2="775" y2="138" stroke="#CBD5E1" />
      <text x="583" y="128" font-size="14" font-weight="700" fill="#475569">3. no_coupon</text>
      <text x="583" y="158" font-size="13" fill="#1A211D">共 6 家（#10–#15）</text>
      <text x="583" y="186" font-size="12" fill="#37433D">• 隐形人 / 飞V / 灵动云</text>
      <text x="583" y="208" font-size="12" fill="#37433D">• 梯子云 / 暮光加速 / 浪网</text>
      <text x="583" y="230" font-size="12" fill="#37433D">• 均无公开有效优惠码</text>
      <text x="583" y="268" font-size="12" fill="#475569">要求：禁止伪造满减折扣</text>
      <text x="48" y="336" font-size="12" fill="#5E6B64">流转铁律：缺失官网实单截图前，pending_checkout 与 no_coupon 一律按原价算入保底成本</text>
    `,
  },
  {
    id: 'TK-SVG-06',
    shelf: 'C1',
    title: '61 款套餐「主力月付 + 不限时流量包」容灾组合预算分布',
    structureType: '堆叠预算配比与容灾触发流',
    articleId: 'TK-023',
    summary: '结合 6 款 lifetime_quota 设计低损耗备份组合。',
    viewBoxW: 840,
    viewBoxH: 420,
    ariaTitle: '主力月付叠加不限时流量包容灾组合架构与触发流程图',
    ariaDesc: '对比单主用机场风险与主力月付叠加不限时冷备包在策略组容灾切换时的预算摊销效率',
    bodySvg: `
      <rect x="0" y="0" width="840" height="420" rx="10" fill="#FBF9F5" />
      <rect x="24" y="20" width="792" height="380" rx="8" fill="#FFFFFF" stroke="#DFD9CD" />
      <text x="44" y="52" font-size="16" font-weight="700" fill="#1A211D">TK-SVG-06 · 主力月付/年付 + 不限时流量包 (lifetime_quota) 容灾模型</text>
      <rect x="52" y="88" width="736" height="54" rx="8" fill="#F4EFE6" stroke="#DFD9CD" />
      <rect x="64" y="98" width="520" height="34" rx="5" fill="#14533C" />
      <text x="324" y="120" font-size="13" font-weight="700" text-anchor="middle" fill="#FFFFFF">主力通道 (85%–95% 流量) · 例 #1 环球梯 / #7 闪跃</text>
      <rect x="594" y="98" width="182" height="34" rx="5" fill="#C86D1A" />
      <text x="685" y="120" font-size="12" font-weight="700" text-anchor="middle" fill="#FFFFFF">冷备不限时包 (5%)</text>
      <rect x="52" y="172" width="330" height="162" rx="8" fill="#EAF4F0" stroke="#14533C" stroke-width="1.5" />
      <text x="72" y="200" font-size="14" font-weight="700" fill="#14533C">日常主路由策略 (Priority 1)</text>
      <text x="72" y="228" font-size="12" fill="#37433D">• 承担高频视频 / git / Docker 大流量</text>
      <text x="72" y="252" font-size="12" fill="#37433D">• 每月清零重置，单价压低至 ¥0.133/GB</text>
      <text x="72" y="276" font-size="12" fill="#37433D">• URL-Test 正常时优先走此池</text>
      <text x="72" y="308" font-size="12" font-weight="700" fill="#14533C">状态健康：不消耗冷备余额</text>
      <rect x="458" y="172" width="330" height="162" rx="8" fill="#FDF3E7" stroke="#C86D1A" stroke-width="1.5" />
      <text x="478" y="200" font-size="14" font-weight="700" fill="#9A4F0C">异常兜底容灾 (Fallback Pool)</text>
      <text x="478" y="228" font-size="12" fill="#37433D">• 6 款 lifetime_quota / 低价小月包</text>
      <text x="478" y="252" font-size="12" fill="#37433D">• 例：飞V 99GB / 浪网 / 灵动云不限时</text>
      <text x="478" y="276" font-size="12" fill="#37433D">• 主线入口割接或限流瞬间无感顶上</text>
      <text x="478" y="308" font-size="12" font-weight="700" fill="#9A4F0C">核心指标：关键时刻 0 秒不停工</text>
      <line x1="382" y1="252" x2="458" y2="252" stroke="#14533C" stroke-width="2.5" stroke-dasharray="6 4" />
      <text x="420" y="242" font-size="12" font-weight="700" text-anchor="middle" fill="#B42318">超时切换</text>
      <text x="52" y="372" font-size="12" fill="#5E6B64">提示：请利用 Fallback 组将冷备组置于第二槽位，禁止无差别参与自动测速抢跑</text>
    `,
  },
  {
    id: 'TK-SVG-07',
    shelf: 'C2',
    title: 'Windows WinINet 系统代理 vs WinHTTP vs Wintun 三层截获',
    structureType: '操作系统网络协议栈分层',
    articleId: 'TK-043',
    summary: '定位浏览器、系统服务与 CLI 终端在 Windows 中的出站路径。',
    viewBoxW: 840,
    viewBoxH: 380,
    ariaTitle: 'Windows网络出口三层截获位置示意图',
    ariaDesc: '展示WinINet、WinHTTP与Wintun三层流量接管范围的差异',
    bodySvg: `
      <rect x="0" y="0" width="840" height="380" rx="10" fill="#FBF9F5" />
      <rect x="24" y="20" width="792" height="340" rx="8" fill="#FFFFFF" stroke="#DFD9CD" />
      <text x="44" y="52" font-size="16" font-weight="700" fill="#1A211D">TK-SVG-07 · Windows 三套网络出口接管边界</text>
      <rect x="52" y="90" width="220" height="190" rx="8" fill="#F2EFE8" stroke="#C2B9A7" />
      <line x1="72" y1="132" x2="252" y2="132" stroke="#DFD9CD" />
      <text x="72" y="120" font-size="14" font-weight="700" fill="#1A211D">1. WinINet 系统代理</text>
      <text x="72" y="154" font-size="12" fill="#37433D">• Chrome / Edge 浏览器</text>
      <text x="72" y="178" font-size="12" fill="#37433D">• 部分 Electron 桌面端</text>
      <text x="72" y="214" font-size="12" fill="#B45309">局限：多数终端 CLI 不读取</text>
      <line x1="272" y1="185" x2="310" y2="185" stroke="#8C7E65" stroke-width="2" stroke-dasharray="4 3" />
      <rect x="310" y="90" width="220" height="190" rx="8" fill="#FDF3E7" stroke="#C86D1A" />
      <line x1="330" y1="132" x2="510" y2="132" stroke="#F3C89A" />
      <text x="330" y="120" font-size="14" font-weight="700" fill="#9A4F0C">2. WinHTTP / 环境变量</text>
      <text x="330" y="154" font-size="12" fill="#37433D">• 系统服务 / winget</text>
      <text x="330" y="178" font-size="12" fill="#37433D">• Git / curl / Python / uv</text>
      <text x="330" y="214" font-size="12" fill="#9A4F0C">需显式设置 HTTPS_PROXY</text>
      <line x1="530" y1="185" x2="568" y2="185" stroke="#14533C" stroke-width="2" stroke-dasharray="4 3" />
      <rect x="568" y="90" width="220" height="190" rx="8" fill="#EAF4F0" stroke="#14533C" stroke-width="2" />
      <line x1="588" y1="132" x2="768" y2="132" stroke="#B8D9CC" />
      <text x="588" y="120" font-size="14" font-weight="700" fill="#14533C">3. Wintun 三层虚拟网卡</text>
      <text x="588" y="150" font-size="12" fill="#37433D">• 接管全部 TCP/UDP 出站</text>
      <text x="588" y="174" font-size="12" fill="#37433D">• 覆盖 CLI、游戏与进程</text>
      <text x="588" y="210" font-size="12" fill="#14533C">须配合 Service Mode</text>
      <text x="52" y="325" font-size="12" fill="#5E6B64">排障要点：UWP 应用额外需 CheckNetIsolation 解除 Loopback 回环限制</text>
    `,
  },
  {
    id: 'TK-SVG-08',
    shelf: 'C2',
    title: 'Mihomo 规则匹配优先级流水线 (PROCESS → IP-CIDR → DOMAIN → MATCH)',
    structureType: '自上而下规则漏斗匹配流',
    articleId: 'TK-058',
    summary: '解释为何必须优先放置域名规则并为 IP 规则加 no-resolve。',
    viewBoxW: 840,
    viewBoxH: 430,
    ariaTitle: 'Mihomo 规则自上而下匹配流水线与 no-resolve 触发时序图',
    ariaDesc: '演示连接进入核心后依次经过进程匹配、直连域名、IP-CIDR 与兜底 MATCH 的匹配顺位与阻塞风险',
    bodySvg: `
      <rect x="0" y="0" width="840" height="430" rx="10" fill="#FBF9F5" />
      <rect x="24" y="20" width="792" height="390" rx="8" fill="#FFFFFF" stroke="#DFD9CD" />
      <text x="44" y="52" font-size="16" font-weight="700" fill="#1A211D">TK-SVG-08 · Mihomo 规则自上而下漏斗裁决流水线</text>
      <rect x="52" y="82" width="460" height="52" rx="6" fill="#F2EFE8" stroke="#8C7E65" />
      <text x="72" y="106" font-size="13" font-weight="700" fill="#1A211D">1. PROCESS-NAME / LAN 豁免规则</text>
      <text x="72" y="125" font-size="12" fill="#48544D">匹配本地进程名及 192.168.0.0/16 → 即刻放行 DIRECT</text>
      <line x1="282" y1="134" x2="282" y2="152" stroke="#14533C" stroke-width="2" />
      <rect x="82" y="152" width="400" height="54" rx="6" fill="#EAF4F0" stroke="#14533C" stroke-width="1.5" />
      <text x="102" y="176" font-size="13" font-weight="700" fill="#14533C">2. DOMAIN / DOMAIN-SUFFIX 优先判断</text>
      <text x="102" y="196" font-size="12" fill="#37433D">直接比对 SNI / 域名字符串，不触发多余本地 DNS 解析</text>
      <line x1="282" y1="206" x2="282" y2="224" stroke="#14533C" stroke-width="2" />
      <rect x="112" y="224" width="340" height="56" rx="6" fill="#FDF3E7" stroke="#C86D1A" stroke-width="1.5" />
      <text x="132" y="248" font-size="13" font-weight="700" fill="#9A4F0C">3. GEOIP / IP-CIDR (须带 no-resolve)</text>
      <text x="132" y="268" font-size="12" fill="#37433D">若未写 no-resolve，域名到此会强行阻塞等 DNS</text>
      <line x1="282" y1="280" x2="282" y2="298" stroke="#14533C" stroke-width="2" />
      <rect x="152" y="298" width="260" height="48" rx="6" fill="#14533C" />
      <text x="282" y="327" font-size="13" font-weight="700" text-anchor="middle" fill="#FFFFFF">4. MATCH 最终兜底组 (Proxy)</text>
      <rect x="548" y="82" width="240" height="264" rx="8" fill="#FEF2F2" stroke="#B91C1C" />
      <text x="568" y="112" font-size="14" font-weight="700" fill="#B91C1C">常见排错禁忌</text>
      <text x="568" y="144" font-size="12" fill="#37433D">× 禁止把 GEOIP,CN 排在最顶</text>
      <text x="568" y="168" font-size="12" fill="#37433D">× 漏写 no-resolve 致 DNS 泄漏</text>
      <text x="568" y="192" font-size="12" fill="#37433D">× 滥用 DOMAIN-KEYWORD 误杀</text>
      <text x="568" y="232" font-size="12" font-weight="700" fill="#14533C">✓ 黄金次序：直连私网 → 域名</text>
      <text x="568" y="256" font-size="12" font-weight="700" fill="#14533C">  集 → 带 no-resolve 的 IP 集</text>
      <text x="568" y="280" font-size="12" font-weight="700" fill="#14533C">  → 最后一条 MATCH,Proxy</text>
      <text x="52" y="384" font-size="12" fill="#5E6B64">命中任意规则立即中止向下查找；修改规则顺序后应清空旧活跃连接生效</text>
    `,
  },
  {
    id: 'TK-SVG-09',
    shelf: 'C2',
    title: 'sing-box 1.11+ route.rules 与 .srs 二进制规则集内存加载机制',
    structureType: 'JSON 配置模块与指针引用',
    articleId: 'TK-063',
    summary: '拆解新版 sing-box 移除废弃字段后的规则动作架构。',
    viewBoxW: 840,
    viewBoxH: 400,
    ariaTitle: 'sing-box 1.11 新版规则动作与 SRS 二进制规则集内存映射图',
    ariaDesc: '展示 inbounds、rule action、sniff-route 与预编译 rule_set srs 模块间的指针引用结构',
    bodySvg: `
      <rect x="0" y="0" width="840" height="400" rx="10" fill="#FBF9F5" />
      <rect x="24" y="20" width="792" height="360" rx="8" fill="#FFFFFF" stroke="#DFD9CD" />
      <text x="44" y="52" font-size="16" font-weight="700" fill="#1A211D">TK-SVG-09 · sing-box 1.11+ 规则 Action 架构与 .srs 二进制集映射</text>
      <rect x="44" y="92" width="210" height="156" rx="8" fill="#F2EFE8" stroke="#8C7E65" />
      <text x="60" y="122" font-size="13" font-weight="700" fill="#1A211D">inbounds (无旧 sniffing)</text>
      <text x="60" y="150" font-size="12" fill="#37433D">• tun / mixed 净入站定义</text>
      <text x="60" y="174" font-size="12" fill="#37433D">• 移除过时 sniff 字段</text>
      <text x="60" y="198" font-size="12" fill="#9A4F0C">→ 统一交由路由 rule 触发</text>
      <rect x="292" y="92" width="250" height="156" rx="8" fill="#EAF4F0" stroke="#14533C" stroke-width="2" />
      <text x="308" y="122" font-size="13" font-weight="700" fill="#14533C">route.rules (Action 链路)</text>
      <text x="308" y="150" font-size="12" fill="#37433D">1. action: "sniff" 嗅探</text>
      <text x="308" y="174" font-size="12" fill="#37433D">2. protocol:dns → hijack-dns</text>
      <text x="308" y="198" font-size="12" fill="#37433D">3. rule_set:cn → direct</text>
      <rect x="580" y="92" width="212" height="156" rx="8" fill="#FDF3E7" stroke="#C86D1A" stroke-width="1.5" />
      <text x="596" y="122" font-size="13" font-weight="700" fill="#9A4F0C">route.rule_set (.srs)</text>
      <text x="596" y="150" font-size="12" fill="#37433D">• 二进制紧凑前缀树格式</text>
      <text x="596" y="174" font-size="12" fill="#37433D">• 取代庞大 GeoIP/Site DB</text>
      <text x="596" y="198" font-size="12" fill="#14533C">内存节省 50%–70%</text>
      <line x1="254" y1="168" x2="292" y2="168" stroke="#14533C" stroke-width="2.5" />
      <line x1="542" y1="168" x2="580" y2="168" stroke="#C86D1A" stroke-width="2.5" stroke-dasharray="5 3" />
      <rect x="48" y="276" width="744" height="58" rx="6" fill="#F4EFE6" stroke="#DFD9CD" />
      <text x="68" y="302" font-size="12" font-weight="700" fill="#1A211D">关键升级规范：1.11+ 移除 inbound.sniff 与 outbound dns 特殊出站，改为 action: "sniff" 与 "hijack-dns"</text>
      <text x="68" y="322" font-size="12" fill="#48544D">配合 experimental.cache_file 保存 .srs 远端拉取副本与 selector 上次选中节点</text>
      <text x="48" y="366" font-size="12" fill="#5E6B64">升级新核心前请用 sing-box check -c config.json 验证零废弃告警</text>
    `,
  },
  {
    id: 'TK-SVG-10',
    shelf: 'C2',
    title: 'Sub-Store 多源订阅聚合、去重、正则过滤倍率与导出管道',
    structureType: 'ETL 多源订阅转换管道',
    articleId: 'TK-065',
    summary: '自动过滤高倍率节点与过期公告节点的安全处理链。',
    viewBoxW: 840,
    viewBoxH: 390,
    ariaTitle: 'Sub-Store 本地多订阅聚合清洗过滤导出管道架构',
    ariaDesc: '展示多机场原链输入通过名称清洗、去除过期提示与倍率过滤算子并导出到客户端的本地管道',
    bodySvg: `
      <rect x="0" y="0" width="840" height="390" rx="10" fill="#FBF9F5" />
      <rect x="24" y="20" width="792" height="350" rx="8" fill="#FFFFFF" stroke="#DFD9CD" />
      <text x="44" y="52" font-size="16" font-weight="700" fill="#1A211D">TK-SVG-10 · Sub-Store 多源订阅清洗、去倍率与自托管安全管道</text>
      <rect x="44" y="96" width="160" height="72" rx="6" fill="#EAF4F0" stroke="#14533C" />
      <text x="58" y="126" font-size="13" font-weight="700" fill="#14533C">主订阅 A (#1)</text>
      <text x="58" y="148" font-size="12" fill="#37433D">含剩余天数通知节点</text>
      <rect x="44" y="198" width="160" height="72" rx="6" fill="#FDF3E7" stroke="#C86D1A" />
      <text x="58" y="228" font-size="13" font-weight="700" fill="#9A4F0C">备订阅 B (#7)</text>
      <text x="58" y="250" font-size="12" fill="#37433D">全 1× IPLC 节点源</text>
      <rect x="266" y="96" width="236" height="174" rx="8" fill="#F2EFE8" stroke="#8C7E65" stroke-width="1.5" />
      <text x="284" y="126" font-size="14" font-weight="700" fill="#1A211D">核心处理算子链 (本地运行)</text>
      <text x="284" y="156" font-size="12" fill="#37433D">1. Filter：剔除 "剩余流量|到期"</text>
      <text x="284" y="182" font-size="12" fill="#37433D">2. Regex：隔离 (2x|3x|5x) 高倍</text>
      <text x="284" y="208" font-size="12" fill="#37433D">3. Tag：加前缀 "[主]" / "[备]"</text>
      <text x="284" y="234" font-size="12" fill="#14533C">4. Sort：按地区重排策略组</text>
      <rect x="564" y="118" width="224" height="130" rx="8" fill="#14533C" />
      <text x="582" y="150" font-size="14" font-weight="700" fill="#FFFFFF">标准多端输出成品</text>
      <text x="582" y="178" font-size="12" fill="#E6F4EE">→ Mihomo YAML / JS 覆写</text>
      <text x="582" y="202" font-size="12" fill="#E6F4EE">→ sing-box 1.11+ JSON</text>
      <text x="582" y="226" font-size="12" fill="#E6F4EE">→ Shadowrocket / Stash</text>
      <line x1="204" y1="132" x2="266" y2="162" stroke="#14533C" stroke-width="2" />
      <line x1="204" y1="234" x2="266" y2="204" stroke="#C86D1A" stroke-width="2" />
      <line x1="502" y1="183" x2="564" y2="183" stroke="#14533C" stroke-width="2.5" />
      <text x="44" y="330" font-size="12" fill="#B42318">安全红线：禁止把含付费 token 的原链接贴入第三方未验证的公共转换网站，始终在 127.0.0.1 或自建认证后台处理</text>
    `,
  },
  {
    id: 'TK-SVG-11',
    shelf: 'C2',
    title: 'macOS Clash Verge Rev / Stash / Surge 增强模式 utun 路由表接管',
    structureType: '双列网关接口对照拓扑',
    articleId: 'TK-049',
    summary: '对比 Apple Silicon 环境下 utun 虚拟网口接管机制。',
    viewBoxW: 840,
    viewBoxH: 415,
    ariaTitle: 'macOS 系统下 utun 虚拟网卡与 System Proxy 双模态对照图',
    ariaDesc: '展示 macOS 下普通浏览器 System Proxy 与增强模式 utun3 写入默认路由与 Fake-IP 表后的全进程接管差异',
    bodySvg: `
      <rect x="0" y="0" width="840" height="415" rx="10" fill="#FBF9F5" />
      <rect x="24" y="20" width="792" height="375" rx="8" fill="#FFFFFF" stroke="#DFD9CD" />
      <text x="44" y="52" font-size="16" font-weight="700" fill="#1A211D">TK-SVG-11 · macOS System Proxy vs Enhanced Mode (utun) 网关接管机制</text>
      <rect x="48" y="84" width="352" height="248" rx="8" fill="#F4EFE6" stroke="#8C7E65" />
      <text x="68" y="114" font-size="14" font-weight="700" fill="#1A211D">模态 A：系统代理 (System Configuration)</text>
      <rect x="68" y="132" width="312" height="46" rx="5" fill="#FFFFFF" stroke="#DFD9CD" />
      <text x="82" y="160" font-size="12" fill="#37433D">Safari / Chrome / 系统设定自动识别 7890</text>
      <rect x="68" y="192" width="312" height="46" rx="5" fill="#FEF2F2" stroke="#E5B4B4" />
      <text x="82" y="220" font-size="12" fill="#B91C1C">Terminal (git / brew / curl) 默认绕开直连</text>
      <text x="68" y="272" font-size="12" fill="#48544D">适用：低耗电纯网页开发 + 显式 env 变量</text>
      <text x="68" y="298" font-size="12" fill="#48544D">注：部分 Electron 工具无代理变量时会直连超时</text>
      <rect x="440" y="84" width="352" height="248" rx="8" fill="#EAF4F0" stroke="#14533C" stroke-width="2" />
      <text x="460" y="114" font-size="14" font-weight="700" fill="#14533C">模态 B：增强模式 (utun 接管路由表)</text>
      <rect x="460" y="132" width="312" height="46" rx="5" fill="#FFFFFF" stroke="#B8D9CC" />
      <text x="474" y="160" font-size="12" fill="#14533C">全进程统一进入 utun → Fake-IP (198.18.0.0/16)</text>
      <rect x="460" y="192" width="312" height="46" rx="5" fill="#FFFFFF" stroke="#B8D9CC" />
      <text x="474" y="220" font-size="12" fill="#14533C">Docker / Xcode / iTerm2 / Swift CLI 全穿透</text>
      <text x="460" y="272" font-size="12" fill="#37433D">注意与 Tailscale utun 并行须排除 100.64.0.0/10</text>
      <text x="460" y="298" font-size="12" fill="#37433D">Stash/Surge/Clash Verge Rev 均需授权 Helper</text>
      <text x="48" y="366" font-size="12" fill="#5E6B64">核查命令：netstat -rn -f inet | head -n 20 可查看默认流量是否被切入 utun 接口</text>
    `,
  },
  {
    id: 'TK-SVG-12',
    shelf: 'C2',
    title: 'Android 后台保活：VPNService 守护、Doze 白名单与内存回收对抗',
    structureType: '移动端生命周期与心跳时序',
    articleId: 'TK-054',
    summary: '展示国产 ROM 休眠策略下保持代理通道不中断的关键节点。',
    viewBoxW: 840,
    viewBoxH: 405,
    ariaTitle: 'Android 后台锁屏 Doze 休眠与代理 VPNService 守护保活链路图',
    ariaDesc: '对比未配白名单遭系统 Doze 与 ROM 夜间清理强杀，以及配置电池无限制与自启动锁定后的保活时序',
    bodySvg: `
      <rect x="0" y="0" width="840" height="405" rx="10" fill="#FBF9F5" />
      <rect x="24" y="20" width="792" height="365" rx="8" fill="#FFFFFF" stroke="#DFD9CD" />
      <text x="44" y="52" font-size="16" font-weight="700" fill="#1A211D">TK-SVG-12 · Android Doze 深度休眠与国产 ROM 保活防护时序</text>
      <line x1="68" y1="108" x2="772" y2="108" stroke="#DFD9CD" stroke-width="2" />
      <circle cx="112" cy="108" r="10" fill="#14533C" />
      <text x="112" y="88" font-size="12" font-weight="700" text-anchor="middle" fill="#14533C">T0 启动代理</text>
      <circle cx="318" cy="108" r="10" fill="#C86D1A" />
      <text x="318" y="88" font-size="12" font-weight="700" text-anchor="middle" fill="#9A4F0C">T+15m 锁屏</text>
      <circle cx="526" cy="108" r="10" fill="#B91C1C" />
      <text x="526" y="88" font-size="12" font-weight="700" text-anchor="middle" fill="#B91C1C">T+60m 深度省电</text>
      <circle cx="722" cy="108" r="10" fill="#14533C" />
      <text x="722" y="88" font-size="12" font-weight="700" text-anchor="middle" fill="#14533C">亮屏瞬连</text>
      <rect x="52" y="142" width="352" height="164" rx="8" fill="#FEF2F2" stroke="#B91C1C" />
      <text x="72" y="170" font-size="14" font-weight="700" fill="#B91C1C">未防护链路：断网失联链</text>
      <text x="72" y="198" font-size="12" fill="#37433D">1. 系统启用 Doze 挂起后台套接字心跳</text>
      <text x="72" y="222" font-size="12" fill="#37433D">2. ROM 夜间神隐模式直接强杀核心子进程</text>
      <text x="72" y="246" font-size="12" fill="#37433D">3. 内存低于阈值或挂全量 .dat 触发 LMK 回收</text>
      <text x="72" y="280" font-size="12" font-weight="700" fill="#B91C1C">结果：亮屏收不到消息需重开开关</text>
      <rect x="436" y="142" width="352" height="164" rx="8" fill="#EAF4F0" stroke="#14533C" stroke-width="1.5" />
      <text x="456" y="170" font-size="14" font-weight="700" fill="#14533C">四重保活防线：稳态不掉线</text>
      <text x="456" y="198" font-size="12" fill="#37433D">1. 多任务卡片下拉「上锁」固定驻留</text>
      <text x="456" y="222" font-size="12" fill="#37433D">2. 电池策略设为「无限制 / 忽略优化」</text>
      <text x="456" y="246" font-size="12" fill="#37433D">3. 允许自启动/关联启动 + 关闭睡眠断网</text>
      <text x="456" y="280" font-size="12" font-weight="700" fill="#14533C">4. 选配 Always-on VPN 并换用 .srs 轻规则</text>
      <text x="52" y="346" font-size="12" fill="#5E6B64">提示：开启「始终开启 VPN」并勾选阻断未通过 VPN 的连接时，切勿手动强退主客户端</text>
    `,
  },
];
