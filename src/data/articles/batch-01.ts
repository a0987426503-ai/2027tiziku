import type { FullArticleRecord } from '@/types/core';

export const BATCH_01_ARTICLES: FullArticleRecord[] = [
  {
    id: 'TK-001',
    slug: 'tiziku-core-20-methodology-and-sha256-lock',
    shelf: 'C1',
    title: '梯子库建档准则：20 家核心品牌排名锁定、快照溯源与 SHA-256 防篡改机制',
    seoTitle: '梯子库建档准则：20家核心机场SHA-256锁与排名溯源',
    seoDescription: '公开梯子库核心20家品牌排名锁定规则（#1环球梯、#7闪跃shanyue）、6份核心JSON的SHA-256校验门禁、排除观察池隔离及实测待核实边界。',
    primaryKeyword: '梯子库核心机场建档标准',
    searchIntent: '信息透明 / 评测方法论',
    lead: '许多机场导购站把推广佣金顺序包装成实测榜单，导致读者无法辨别数据真伪。梯子库以静态 SHA-256 哈希锁固定 20 家核心品牌与 61 款套餐快照，把可核验公开参数与尚未实测的动态指标严格分离。',
    principleSummary: '核心治理遵循“上游只读快照 + 构建期密码学校验 + 证据三态标注”三层机制，任何未经清单授权的排名调换、价格篡改或排除池品牌混入都会在 prebuild 阶段直接中断构建。',
    sections: [
      {
        heading: '上游五节点溯源链与固定位序约束',
        paragraphs: [
          '梯子库的核心数据库并非凭空手抄，而是沿本机可验证的上游快照演进链导入：从早期 24 条原始 AFF 清单去重出 20 家正式品牌，经补充闪跃 4 款官方套餐升至 61 款，最终在本站基线锁定环球梯固定第 1 位、闪跃固定第 7 位及后续连续顺位 8–20。',
          '为避免“为了凑榜单数量混入非核心或同行渠道”，校验脚本强制维护白名单与禁用名单：排除 3 家未进核心池的观察记录，并硬拦截同行名称进入任何页面或 JSON。',
        ],
        bullets: [
          '环球梯 (huanqiuti) 锁定 #1，优惠码 HQ66，收录 ¥19/120GB 月付与 ¥96/60GB 年付代表档位。',
          '闪跃 (shanyue) 锁定 #7，优惠码 shanyue，保留原 AFF 与官方 4 档全 IPLC 1× 套餐。',
          '光速云 (#9) 优惠码 AMM 保留 recorded_pending_checkout 边界，不提前宣称已实单核销。',
        ],
      },
      {
        heading: 'prebuild 阶段 SHA-256 门禁与代码验证',
        paragraphs: [
          '每次执行静态构建前，package.json 的 prebuild 钩子都会自动调用 Node.js 原生 crypto 模块逐字节计算 providers.json、plans.json、aff-links.json、raw-aff-links.json、coupons.json 与 data-issues-ledger.json 的 SHA-256 摘要，并与 sync-manifest.json 比对。',
        ],
        codeBlock: {
          lang: 'javascript',
          title: 'scripts/verify-core-data.mjs 核心哈希校验片段',
          code: `import crypto from 'node:crypto';
import fs from 'node:fs';

function assertManifestLocks(manifest, rootDir) {
  for (const [key, meta] of Object.entries(manifest.checksums)) {
    const buf = fs.readFileSync(\`\${rootDir}/\${meta.file}\`);
    const actual = crypto.createHash('sha256').update(buf).digest('hex');
    if (actual !== meta.sha256) {
      throw new Error(\`SHA-256 lock mismatch on \${key}: \${actual}\`);
    }
  }
}`,
        },
      },
      {
        heading: '未实测字段诚实公示规范',
        paragraphs: [
          '对于晚高峰实测吞吐、TCP 延迟毫秒数、丢包率及流媒体实时解锁率，原始快照中 verifiedAt 为空或标为待验证。梯子库严禁在正文中编造“晚高峰 4K 秒开、延迟 28ms”等未采集指标，统一在方法论与档案页明示待实测边界。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '修改某家机场简介或误删套餐条目后，执行构建时抛出 DATA GUARD FAILED 并中断退出。',
      diagnosis: [
        '核对 git diff src/data/core/ 查看哪份核心 JSON 被意外编辑或格式化改变了字节长度。',
        '若确属经审批的官方快照升级，应通过受控导入脚本同步更新 sync-manifest.json 摘要并登记更新日志。',
      ],
    },
    riskAndRollback: {
      riskNote: '随意关闭 prebuild 校验或放宽白名单将导致旧站错误链接、禁用品牌或被篡改的 AFF 流入线上静态包。',
      rollbackSteps: [
        '立即从只读基线重新执行 npm run data:import 恢复 6 份核心 JSON。',
        '运行 npm run verify:data 确认退出码为 0 后再继续构建。',
      ],
    },
    faqs: [
      {
        q: '为什么梯子库不直接展示 20 家品牌的实时测速排行榜？',
        a: '因为不同城市及电信/联通/移动宽带在晚高峰的表现差异极大，且本地静态快照未包含多探针实测数据。坚持不编造测速跑分比给出虚假满格柱状图更有长期参考价值。',
      },
      {
        q: '如果发现某家机场官网已下架某个套餐怎么办？',
        a: '可对照页面标注的快照日期与官网结账页确认；梯子库会通过周期性审校升级 sync-manifest.json 版本，并在变更日志记录调整依据。',
      },
    ],
    references: [
      { label: '梯子库评测方法论与 SHA-256 锁清单', url: 'https://2027tiziku.blog/methodology/' },
      { label: 'Node.js Crypto 官方 SHA-256 文档', url: 'https://nodejs.org/api/crypto.html' },
    ],
    relatedSlugs: [
      'huanqiuti-120g-vs-96y-cost-and-screenshot-audit',
      'shanyue-rank7-four-plans-and-iplc-boundary',
      'raw-aff-24-records-dedup-and-exclusion-pool',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'guangsuyun'],
    diagramId: 'TK-SVG-01',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-002',
    slug: 'huanqiuti-120g-vs-96y-cost-and-screenshot-audit',
    shelf: 'C1',
    title: '环球梯（#1）档案深读：¥19 月付、¥96 年付与官网多档位截图差异说明',
    seoTitle: '环球梯(#1)套餐深度核对：120GB月付、96元年付与截图差异',
    seoDescription: '解析环球梯锁定第1位档案：月付¥19/120GB与年付¥96/60GB月重置成本核算、HQ66优惠码边界，以及核心快照2档与图库11-12档截图差异说明。',
    primaryKeyword: '环球梯套餐截图差异核对',
    searchIntent: '品牌深度调查 / 套餐核对',
    lead: '核对本地图库截图与核心数据库时，细心读者会发现环球梯的官网截图展示过十余款套餐，而锁定 JSON 仅收录了两款核心代表档位。本文完整还原这两者的口径来源并测算单 GB 成本。',
    principleSummary: '核心数据库采用“主力月付 + 入门年付”双锚点摘要建模（¥19/120GB 与 ¥96/60GB 月重置），而本地原始图库记录了其扩展阶梯（含微享、畅游、进阶、尊享、极客及一次性随行/海量包），两者并行披露而不擅自篡改锁定 JSON。',
    sections: [
      {
        heading: '快照锁定双档与本地图库截图的真实差异',
        paragraphs: [
          '在锁定基线 plans.json 中，环球梯 (#1) 固定记录两款代表套餐：huanqiuti-monthly-120g（¥19/月，120GB 按月重置，isPrimaryMonthly=true）与 huanqiuti-annual-60g（¥96/年，每月重置 60GB，折合 ¥8/月）。',
          '同时，在本机图库归档的前后台截图中可见环球梯官网还包含学生 ¥96/60GB、轻享 ¥19/110GB、畅游 ¥39/280GB、尊享 ¥69/600GB、极客 ¥128/1200GB 及 30GB–1000GB 一次性包。档案页显式标注这一差异，既保护 SHA-256 数据锁不被擅改，又避免误导有大流量需求的用户。',
        ],
        bullets: [
          '节点覆盖快照可见香港 01–20 企业专线优选、台湾 01–10 寰宇枢纽、新加坡 01–10 狮城跃迁、日本 01–10 樱云专线、美国 01–10 自由星链。',
          '架构与协议锁定为 IEPL 专线与 VLESS 传输协议，全平台主流开源客户端兼容。',
        ],
      },
      {
        heading: '单 GB 成本与优惠码 HQ66 核算脚本',
        paragraphs: [
          '按 1× 基准倍率计算，¥19/120GB 月付档单 GB 为 ¥0.158/GB；¥96/年（60GB/月×12=720GB）单 GB 降至 ¥0.133/GB。由于优惠码 HQ66 在库中标为 snapshot_recorded 且未单列固定折扣率，保守测算应先按标价兜底，实际下单时再于结账页核验实时抵扣。',
        ],
        codeBlock: {
          lang: 'javascript',
          title: '环球梯锁定双档保守单 GB 验算',
          code: `const plans = [
  { id: 'huanqiuti-monthly-120g', price: 19, months: 1, monthlyGb: 120 },
  { id: 'huanqiuti-annual-60g', price: 96, months: 12, monthlyGb: 60 },
];
for (const p of plans) {
  const totalGb = p.months * p.monthlyGb;
  console.log(p.id, 'totalGb:', totalGb, 'costPerGb:', (p.price / totalGb).toFixed(3));
}`,
        },
      },
      {
        heading: '适用人群与防误购检查清单',
        paragraphs: [
          '每月流量需求在 60GB 以内的轻度科研、AI 文档与终端开发用户适合评估 ¥96 年付档；需要 100GB 以上且偏好月付控制风险的用户应首选 ¥19 月付主力档。若需 400GB+ 或一次性备用包，请直接点击 /go/huanqiuti/ 进入官网确认实时在售菜单。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '导入环球梯订阅后发现节点列表中出现香港/新加坡/日本等数十个入口但个别节点延迟显示超时。',
      diagnosis: [
        '优先在客户端内切换「自动选择」或手动测速（需使用 HTTP URL-Test 而非仅看 ICMP Ping）。',
        '若使用仅支持旧版协议的老旧内核，请升级至 Clash Verge Rev (Mihomo) 或 sing-box 1.11+ 以完整兼容 VLESS。',
      ],
    },
    riskAndRollback: {
      riskNote: '若仅看官网截图低价档位下单而未核对销售开关状态，可能遇到部分特价档位在官网后台处于下架或限购状态。',
      rollbackSteps: [
        '新购前先在结算页面确认实际支付金额与流量重置周期（monthly_reset）。',
        '若官网当前展示档位超出自身预算，可退回对比池重新评估 #2 大佬云或 #7 闪跃月付档。',
      ],
    },
    faqs: [
      {
        q: '环球梯的优惠码 HQ66 能固定打几折？',
        a: '核心快照中将 HQ66 标为 snapshot_recorded，未单列固定折扣率，请务必在官网结算页面输入 HQ66 后以实时减免金额为准。',
      },
      {
        q: '为什么不把图库截图里的 12 档直接全写进核心 plans.json？',
        a: '核心 61 款套餐属于跨站点 SHA-256 锁定快照，未经统一数据升级指令不得擅自增删条目；我们选择在档案页与本文如实披露差异，兼顾数据锁严谨性与信息透明。',
      },
    ],
    references: [
      { label: '梯子库环球梯 (#1) 规格档案', url: 'https://2027tiziku.blog/airports/huanqiuti/' },
      { label: '梯子库 61 款套餐单 GB 算价台', url: 'https://2027tiziku.blog/pricing/' },
    ],
    relatedSlugs: [
      'tiziku-core-20-methodology-and-sha256-lock',
      'huanqiuti-vs-shanyue-decision-matrix-for-builders',
      'annual-96-yuan-club-four-brands-comparison',
    ],
    relatedBrands: ['huanqiuti'],
    diagramId: 'TK-SVG-04',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-003',
    slug: 'shanyue-rank7-four-plans-and-iplc-boundary',
    shelf: 'C1',
    title: '闪跃（#7）四档官方套餐精算：闪动 150GB、飞跃 300GB 与 1× 倍率解析',
    seoTitle: '闪跃shanyue(#7)四款IPLC套餐评测：闪动、飞跃与双年付算价',
    seoDescription: '详解闪跃固定第7位全部4档官方套餐（闪动150GB ¥24、飞跃300GB ¥44、年付60G ¥96、年付120G ¥180）、shanyue优惠码及全节点1倍倍率边界。',
    primaryKeyword: '闪跃shanyue四款套餐评测',
    searchIntent: '品牌深度调查 / 套餐选型',
    lead: '闪跃（shanyue）自梯子库起固定锁定第 7 位并配备专属优惠码 shanyue。它主打全 IPLC 专线与全节点 1× 倍率不限速，本文对其官网四款锁定套餐做精细到厘的单 GB 测算与原图证据边界说明。',
    principleSummary: '闪跃四档采用“两款年付月重置轻享包 + 两款高流量月付原生 IP 档”的对称设计，消除了常见高倍率机场“名义 200GB、实际按 2× 扣费仅剩 100GB”的隐性损耗。',
    sections: [
      {
        heading: '四款锁定套餐全参数与单 GB 阶梯',
        paragraphs: [
          '第一档年付版（shanyue-annual-60g）定价 ¥96/年，每月重置 60GB（年累计 720GB），折合 ¥8/月、¥0.133/GB；第二档高配年付（shanyue-annual-120g）定价 ¥180/年，每月重置 120GB（年累计 1440GB），折合 ¥15/月、¥0.125/GB。',
          '月付线包含主推月付「闪动 (Flicker)」150GB/¥24（¥0.160/GB）与大流量「飞跃 (Leap)」300GB/¥44（¥0.147/GB）。官方资料特别标注两款月付档提供原生 IP 以解锁主流流媒体及 ChatGPT、TikTok。',
        ],
        bullets: [
          '全部 4 档均为 monthly_reset（按月重置），不含整年一次性总量陷阱。',
          '闪跃现行 AFF 链接已锁定为 https://pps123.flashleapaff.com/#/?code=bXTk7wDp，优惠码锁定为 shanyue。',
        ],
      },
      {
        heading: '1× 倍率与年付/月付盈亏平衡演算',
        paragraphs: [
          '当你在高倍率的普通机场（例如晚高峰标 2× 倍率）购买 200GB 月付 ¥20 套餐时，实际可用流量折半至 100GB（真实单价 ¥0.200/GB）。闪跃全节点标注 1× 倍率，意味着 150GB 闪动档真实有效流量即 150GB，单位有效成本反而更低。',
        ],
        codeBlock: {
          lang: 'javascript',
          title: '闪跃四档全周期单 GB 精算表生成',
          code: `const shanyuePlans = [
  { name: '闪跃年付版', price: 96, months: 12, gbPerMonth: 60 },
  { name: '闪跃年付版(高)', price: 180, months: 12, gbPerMonth: 120 },
  { name: '闪动 Flicker', price: 24, months: 1, gbPerMonth: 150 },
  { name: '飞跃 Leap', price: 44, months: 1, gbPerMonth: 300 },
];
shanyuePlans.forEach((p) => {
  const total = p.months * p.gbPerMonth;
  console.log(\`\${p.name}: ¥\${(p.price / p.months).toFixed(2)}/mo | ¥\${(p.price / total).toFixed(3)}/GB\`);
});`,
        },
      },
      {
        heading: '原生文件归档与实测边界说明',
        paragraphs: [
          '依据本机环境真实审计，闪跃 4 档参数来自早期上游快照的结构化录入，本机图库目录未单独归档原始 PNG/JPG 官网截图文件；同时晚高峰具体速率与实时流媒体解锁稳定性标为待核实，建议先购入月付闪动档做本地宽带自测。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '在闪跃结账页输入优惠码 shanyue 时提示未生效或仅限特定周期。',
      diagnosis: [
        '确认当前选购的是标准公开套餐而非官网临时特价/活动限购包。',
        '若优惠码适用规则调整，应以结账页实付金额为准，勿强行按历史假设折扣预算下单。',
      ],
    },
    riskAndRollback: {
      riskNote: '新品牌首年直接购入 ¥180 年付版虽然单 GB 最低（¥0.125/GB），但会承担跨年周期沉没成本。',
      rollbackSteps: [
        '首次接入建议先买 1 个月「闪动 ¥24」在本地电信/联通/移动宽带晚高峰连续验证 2 周。',
        '确认本地表现符合预期后，再决定是否续月付或转年付锁定低单价。',
      ],
    },
    faqs: [
      {
        q: '闪跃为什么能从旧站的第 11 位调整至固定第 7 位？',
        a: '这是梯子库项目核定基线的正式排位调整，将闪跃锁定在第 7 位并启用优惠码 shanyue，原 #7–#10 依次顺延至 #8–#11。',
      },
      {
        q: '闪跃年付版 60GB 和月付闪动 150GB 主要差在原生 IP 吗？',
        a: '核心快照摘要显示年付版侧重轻度日常与性价比（¥8/月），而月付闪动与飞跃明确标注提供原生 IP 解锁流媒体及 ChatGPT、TikTok。',
      },
    ],
    references: [
      { label: '梯子库闪跃 (#7) 官方四档规格档案', url: 'https://2027tiziku.blog/airports/shanyue/' },
      { label: '梯子库优惠码三态核验台账', url: 'https://2027tiziku.blog/coupons/' },
    ],
    relatedSlugs: [
      'huanqiuti-vs-shanyue-decision-matrix-for-builders',
      'node-multiplier-math-and-effective-gb-cost',
      'annual-96-yuan-club-four-brands-comparison',
    ],
    relatedBrands: ['shanyue'],
    diagramId: 'TK-SVG-04',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-004',
    slug: 'huanqiuti-vs-shanyue-decision-matrix-for-builders',
    shelf: 'C1',
    title: '旗舰 #1 环球梯与新锐 #7 闪跃怎么配？IEPL 轻享与全 IPLC 原生 IP 互补方案',
    seoTitle: '环球梯(#1)对比闪跃(#7)怎么选：IEPL与IPLC双品牌搭配方案',
    seoDescription: '定量对比排名第1的环球梯与第7的闪跃在最低月付门槛、96元年付档、IEPL与IPLC线路架构、原生IP解锁标注及一主一备容灾组合上的精准取舍。',
    primaryKeyword: '环球梯对比闪跃怎么选',
    searchIntent: '商业对比 / 组合选购',
    lead: '面向开发者与跨境重度用户，“#1 环球梯”与“#7 闪跃”经常被同时纳入备选。前者以 ¥19 月付和 ¥96 年付稳居入门甜点位，后者以 1× 全 IPLC 与 150GB–300GB 原生 IP 档见长，两者并非非此即彼。',
    principleSummary: '双机场异构互补的核心在于避免单一上游出口或区域链路同时波动：用一家的轻享年付作常驻备线，另一家的月付大流量或原生 IP 档承担主研发与 AI/流媒体出站。',
    sections: [
      {
        heading: '核心规格五维硬指标对照',
        paragraphs: [
          '入门月付对比：环球梯最低月付 ¥19（120GB，单价 ¥0.158/GB）；闪跃最低月付 ¥24（150GB，单价 ¥0.160/GB）。两者单位流量成本几乎持平，但闪跃月付起步配额多出 30GB 且明确标注原生 IP 解锁。',
          '年付门槛对比：两家均提供 ¥96/年（60GB/月，月均 ¥8）的入门年付档；闪跃额外提供 ¥180/年（120GB/月，单价 ¥0.125/GB）给全年中度用户。',
        ],
        bullets: [
          '线路与协议：环球梯标注 IEPL + VLESS；闪跃标注全 IPLC 1× 倍率 + 主流兼容协议。',
          '优惠码核验：环球梯为 HQ66，闪跃为 shanyue，两者均属 snapshot_recorded。',
        ],
      },
      {
        heading: 'Mihomo 双源策略组互补配置模板',
        paragraphs: [
          '若将环球梯作为主力常规节点组、闪跃作为 AI/原生流媒体专线组与兜底回落，可在客户端按策略分流。如下配置仅演示策略组编排逻辑，不绑定特定订阅地址。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo 主备异构策略组示范',
          code: `proxy-groups:
  - name: "主力出海"
    type: fallback
    proxies: ["环球梯-自动", "闪跃-自动"]
    url: "https://www.gstatic.com/generate_204"
    interval: 180
  - name: "AI原生专线"
    type: select
    proxies: ["闪跃-原生IP", "环球梯-美国/日本"]`,
        },
      },
      {
        heading: '三类预算人群精准拍板建议',
        paragraphs: [
          '1. 月预算 ¥20 内单机场入门：选环球梯 ¥19 月付或 ¥96 年付；2. 需要 150GB–300GB 且专注 ChatGPT/TikTok 解锁：优先试闪跃闪动/飞跃月付；3. 工作室高可用双保险：环球梯 ¥96 年付保底 + 闪跃月付闪动按需续费，年均月摊仅约 ¥32。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '同时导入两家机场订阅后，AI 工具因为自动测速频繁在两个品牌 IP 之间来回跳转导致风控退登。',
      diagnosis: [
        '切勿对 AI/金融策略组使用无锁定的 url-test 或 load-balance 组。',
        '将 AI 规则单独拆到 type: select 手动锁定单一稳定区域节点（如美国或日本）。',
      ],
    },
    riskAndRollback: {
      riskNote: '同时订阅两家后若未做好客户端流量分流，国内大文件下载误进专线会导致两份配额同时迅速耗尽。',
      rollbackSteps: [
        '在客户端开启规则模式 (Rule) 并加载最新 geosite:cn 直连规则集。',
        '先停用其中一条备份订阅的自动测速频率，仅保留手动或 300s 低频探测。',
      ],
    },
    faqs: [
      {
        q: '新手第一家机场应该先买环球梯还是先买闪跃？',
        a: '若每月流量在 100GB 以内且预算卡在 ¥20 以内，先买环球梯 ¥19/120GB；若明确以 AI 工具与原生流媒体为主且需要 150GB 起步，可选闪跃 ¥24 闪动档。',
      },
      {
        q: '两家的 ¥96 年付都会在每年年底清零累计吗？',
        a: '两者在 plans.json 中均为 monthly_reset（每月重置 60GB），当月未用完流量不会结转至下月，下月重置日重新补满 60GB。',
      },
    ],
    references: [
      { label: '环球梯 (#1) 完整档案页', url: 'https://2027tiziku.blog/airports/huanqiuti/' },
      { label: '闪跃 (#7) 完整档案页', url: 'https://2027tiziku.blog/airports/shanyue/' },
      { label: 'Mihomo Proxy Groups 官方语法', url: 'https://wiki.metacubex.one/config/proxy-groups/' },
    ],
    relatedSlugs: [
      'huanqiuti-120g-vs-96y-cost-and-screenshot-audit',
      'shanyue-rank7-four-plans-and-iplc-boundary',
      'dual-airport-ha-pairing-primary-plus-backup',
    ],
    relatedBrands: ['huanqiuti', 'shanyue'],
    diagramId: 'TK-SVG-04',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-005',
    slug: 'annual-total-vs-monthly-reset-70gb-trap-audit',
    shelf: 'C1',
    title: '年付千万别看错周期：灵动云 ¥99/70GB 年与暮光加速 ¥109/70GB 年真实月均拆解',
    seoTitle: '年付整年总量陷阱：灵动云99元与暮光加速109元70GB/年拆解',
    seoDescription: '对比annual_total整年一次性总量与monthly_reset按月重置的10倍单GB差异，解析核心库2款警示套餐真实月均仅5.83GB的适用边界。',
    primaryKeyword: 'annual_total整年总量年付陷阱',
    searchIntent: '避坑指南 / 计费周期核查',
    lead: '看到“年付 ¥99 送 70GB”时，许多新手下意识以为每月可用 70GB。实际上在核心 61 款套餐中，灵动云 ¥99 与暮光加速 ¥109 属于整年一次性总量（annual_total），全年总额只有 70GB，均摊每月仅约 5.83GB。',
    principleSummary: '数据模型通过 dataPeriod 字段硬区分 monthly_reset 与 annual_total：前者年总可用量为标称值 × 12，后者年总可用量即标称值本身，用完即止，两者真实单 GB 价格相差超过 10 倍。',
    sections: [
      {
        heading: '10 倍价差对比：¥96/60GB月 vs ¥99/70GB年',
        paragraphs: [
          '以环球梯或闪跃的 ¥96 年付为例，每月重置 60GB，全年最高可用 720GB，折合 ¥0.133/GB；而灵动云 lingdongyun-annual-70g-year（¥99/70GB/年）折合 ¥1.414/GB，暮光加速 muguangjiasu-annual-70g-year（¥109/70GB/年）折合 ¥1.557/GB。',
          '这并非商家欺诈，而是面向“全年仅偶尔查网页、收邮件、无需看视频”的极轻保活人群的特定档位。误区在于宣传页若未高亮周期属性，普通用户极易误购后在一周内刷完全年流量。',
        ],
        bullets: [
          '核心库全部 15 款年付套餐中，13 款为 monthly_reset，仅此 2 款为 annual_total。',
          '算价器与账本已通过 data-issues-ledger.json 对该 2 款加注高优先级警示。',
        ],
      },
      {
        heading: '自动识别 annual_total 套餐的算价校验公式',
        paragraphs: [
          '在自建算价脚本或人工核对任何年付套餐时，必须先判断重置语义再除以总流量，否则会产生 12 倍的严重算价误差。',
        ],
        codeBlock: {
          lang: 'javascript',
          title: '年付套餐真实单 GB 校验函数',
          code: `function calcAnnualPlanCostPerGb(price, dataGb, dataPeriod) {
  const totalYearGb = dataPeriod === 'annual_total' ? dataGb : dataGb * 12;
  const monthlyAvgGb = totalYearGb / 12;
  return {
    totalYearGb,
    monthlyAvgGb: Number(monthlyAvgGb.toFixed(2)),
    costPerGb: Number((price / totalYearGb).toFixed(3)),
  };
}
console.log(calcAnnualPlanCostPerGb(99, 70, 'annual_total'));   // ¥1.414/GB
console.log(calcAnnualPlanCostPerGb(96, 60, 'monthly_reset'));  // ¥0.133/GB`,
        },
      },
      {
        heading: '哪类场景适合买 annual_total，哪类应果断避开',
        paragraphs: [
          '仅用于出差手机备用热备、每周仅需打开几次文字网页或终端 SSH 的用户，5.83GB/月反而不易浪费；但只要包含 YouTube 1080p/4K 视频、Docker 镜像拉取或重度文件下载，必须选择 monthly_reset 档位。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '购买年付套餐两周后订阅显示流量已耗尽，但离一年到期还有十一个月。',
      diagnosis: [
        '检查官网订单详情与订阅面板重置周期说明，核实是否买成了“一次性/整年总额包”。',
        '若属整年总额包，清查是否开启了全局代理导致系统更新或流媒体预加载在后台跑光 70GB。',
      ],
    },
    riskAndRollback: {
      riskNote: '把整年总额包误当成月重置包下单后，绝大多数机场不支持跨周全额退款或无损补差价改月重置。',
      rollbackSteps: [
        '立即在客户端切回 Rule 分流模式并核对 geosite:cn 直连规则，保住剩余 GB。',
        '若预算允许，转为购入一款 monthly_reset 月付套餐作为日常主力，将剩余总量包留在 fallback 备线组。',
      ],
    },
    faqs: [
      {
        q: '灵动云和暮光加速就没有正常的月付套餐吗？',
        a: '有的。两家均提供 ¥20/月起的标准 monthly_reset 月付套餐（如灵动云 ¥20/100GB、暮光加速 ¥20/120GB）以及 150GB 不限时流量包，仅其中一款轻量年付是 annual_total。',
      },
      {
        q: '为什么 70GB/年比不限时流量包 ¥199/150GB 看起来还便宜，但单 GB 更贵？',
        a: '¥99/70GB 除下来为 ¥1.414/GB 且限制 1 年到期；而 ¥199/150GB 为 ¥1.327/GB 且不限时间用完为止，后者在单位成本和有效期弹性上反而更有优势。',
      },
    ],
    references: [
      { label: '梯子库 61 款套餐周期算价台', url: 'https://2027tiziku.blog/pricing/' },
      { label: '梯子库评测方法论与台账说明', url: 'https://2027tiziku.blog/methodology/' },
    ],
    relatedSlugs: [
      'tiziku-core-20-methodology-and-sha256-lock',
      'lingdongyun-vs-muguangjiasu-20-yuan-and-70g-year',
      'lifetime-quota-six-brands-break-even-analysis',
    ],
    relatedBrands: ['lingdongyun', 'muguangjiasu', 'huanqiuti', 'shanyue'],
    diagramId: 'TK-SVG-02',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-006',
    slug: 'node-multiplier-math-and-effective-gb-cost',
    shelf: 'C1',
    title: '算懂节点流量倍率：1×、1.5×、2× 与 3× 计费下真实单 GB 价格如何飙升？',
    seoTitle: '机场节点流量倍率计算公式：1×与2×/3×真实单GB成本差异',
    seoDescription: '建立纳入节点流量倍率的真实单GB价格核算公式，对比名义套餐与实际可用流量折损，并给出过滤高倍率节点的客户端正则做法。',
    primaryKeyword: '机场节点流量倍率真实成本',
    searchIntent: '成本精算 / 规则科普',
    lead: '表面上 ¥20/200GB 似乎只要一毛钱 1GB，但只要你常用的香港、日本或美国晚高峰专线节点标注了 2× 或 3× 倍率，你的实际可用配额立刻被压缩到 66GB–100GB，单价翻倍甚至翻三倍。',
    principleSummary: '倍率计费机制在代理服务端结算：用户每传输 1MB 上下行数据，面板账本扣除 1MB × Multiplier 的配额；因此评估机场真实性价比必须使用 Effective_Cost = Price / (Quota / Multiplier)。',
    sections: [
      {
        heading: '倍率折损下的真实有效流量矩阵',
        paragraphs: [
          '假设一款 ¥24/150GB 的月付套餐：在 1× 倍率下（如闪跃官方四档明确标注全节点 1× 倍率），有效单价为 ¥0.160/GB；若全部使用 1.5× 节点，有效容量降至 100GB（¥0.240/GB）；若日常主力全为 2× 节点，有效容量仅剩 75GB（¥0.320/GB）。',
          '更隐蔽的损耗出现在“部分高倍率混排”场景：部分机场仅把冷门或慢速节点设为 1×，而真正稳定的专线入口标 2×–5×。用户使用自动选择策略组时往往被分配进高倍率节点而浑然不觉。',
        ],
        bullets: [
          '梯子库 /pricing/ 算价台内置 1×、1.5×、2×、3× 一键倍率开关，可直接对比所有 61 款套餐折损后的单价变化。',
          '双向计费是行业通用规则：上传与下载字节之和均乘以节点倍率计入消耗。',
        ],
      },
      {
        heading: 'Mihomo / Sub-Store 剔除高倍率节点过滤式',
        paragraphs: [
          '如果你的订阅混杂了 3×、5× 高倍率实验节点，建议在 Clash Verge Rev 订阅设置或 Sub-Store 中配置正则表达式过滤，防止后台下载容器或看 4K 视频时误触高倍率节点把月流量瞬间烧空。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo proxy-providers 排除高倍率节点正则',
          code: `proxy-providers:
  main-sub:
    type: http
    url: "YOUR_SUB_URL"
    interval: 3600
    exclude-filter: "(?i)(2x|3x|5x|10x|2\\.0x|3\\.0x|倍率)"`,
        },
      },
      {
        heading: '日常防烧流量的三条操作习惯',
        paragraphs: [
          '第一，把日常浏览与下载绑定在 1× 组，高倍率仅在特殊地区解锁时手动切换；第二，大文件镜像拉取或游戏更新确认走 DIRECT 直连；第三，在客户端日志与面板核对单日流量异常突增。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '自己本机网卡统计昨天仅下载 20GB 文件，但机场面板剩余流量直接减少了 60GB。',
      diagnosis: [
        '在客户端“连接”或“节点”列表查看昨天正在使用的节点名称后缀是否带 3x 或 3.0 倍率标签。',
        '确认是否同时挂载了多台局域网设备共享同一个订阅账号消耗。',
      ],
    },
    riskAndRollback: {
      riskNote: '若机场所有优质线路全为 2× 以上，在客户端强行过滤 exclude-filter 可能导致策略组只剩空列表或超慢节点。',
      rollbackSteps: [
        '先在策略组保留一条不带倍率过滤的「全量兜底组」，日常主力组再叠加倍率筛选。',
        '若发现筛选后节点数为 0，立即删除 exclude-filter 行并重新刷新订阅配置。',
      ],
    },
    faqs: [
      {
        q: '为什么机场要对某些专线节点设置 2× 或 3× 倍率？',
        a: '因为跨海 IPLC/IEPL 或昂贵的家宽落地 IP 采购成本远高于普通公网中转机，服务商通过倍率平衡不同成本节点的流量支出。',
      },
      {
        q: '下载和上传都会按倍率扣流量吗？',
        a: '是的，主流代理面板均按 (上行字节 + 下行字节) × 节点倍率统计总消耗，因此 BT/PT 或大量上传同步若误走代理极易耗尽配额。',
      },
    ],
    references: [
      { label: '梯子库 61 档单 GB 倍率算价台', url: 'https://2027tiziku.blog/pricing/' },
      { label: 'Mihomo Proxy Providers 过滤语法', url: 'https://wiki.metacubex.one/config/proxy-providers/' },
    ],
    relatedSlugs: [
      'shanyue-rank7-four-plans-and-iplc-boundary',
      'why-some-airports-drop-1x-rate-or-use-dynamic-rate',
      'sub-store-regex-filter-high-multiplier-nodes',
    ],
    relatedBrands: ['shanyue'],
    diagramId: 'TK-SVG-03',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-007',
    slug: 'lifetime-quota-six-brands-break-even-analysis',
    shelf: 'C1',
    title: '不限时流量包何时比包月划算？隐形人、飞V、灵动云等 6 款买断包回本周期测算',
    seoTitle: '不限时流量包划算吗？6款机场买断流量包回本周期计算',
    seoDescription: '对比核心库6款lifetime_quota不限时套餐（隐形人/飞V/灵动云/梯子云/暮光加速/浪网）与月付方案在5GB/10GB/20GB月耗下的持有成本拐点。',
    primaryKeyword: '不限时一次性流量包回本周期',
    searchIntent: '商业对比 / 备用方案选型',
    lead: '面向出差偶发海外办公、或主力机场维护期间的跨线兜底，核心 20 家名录里位于 #10 至 #15 梯队的六家服务商单独设有“不按月清零”的 `lifetime_quota` 一次性买断配额。很多采购者只看到“永不过期”就盲目下单，却忽略了它高达月付套餐 8–10 倍的单位流量定价——究竟每月低于多少 GB 才真正跑赢连续包月？',
    principleSummary: '建立不限时流量包的通用决策不等式：`临界月耗阈值 = 参照月付价格 ÷ 买断折算单价`。因为核心库 6 款 `lifetime_quota` 档位的基准单价落在 ¥1.327–¥1.460/GB 区间，远高于月重置主力套餐（约 ¥0.15–¥0.30/GB），因此只有在**实际月均耗用量明显低于临界阈值（约 7GB–18GB/月，取决于你对标的月付基准档）**、且需要长期作为冷备兜底通道的场景下，持有一次性配额才具备财务正收益。',
    sections: [
      {
        heading: '盈亏平衡数学推导：以三种真实月付参照线标定临界耗量',
        paragraphs: [
          '脱离个人月均用量讨论“不限时值不值”没有意义。将买断包放入锁定的 20 家真实月付坐标系下，直接以三类典型月付门槛为基准即可算出清晰的盈亏分界：当对标入门级 极连云（#8，¥9.9 档），哪怕选取单价最低档约 ¥1.33/GB 的买断包，每月一旦超过 **7.4GB** 即开始倒亏；当对标主力旗舰 环球梯（#1，¥19/120GB）或 闪跃（#7，¥24/150GB 1×），临界月耗才依次放宽至 **14.3GB** 与 **18.0GB**。',
          '反过来看，若你的真实需求恰好落在每月 **3GB–6GB**（仅收发邮件、偶尔查阅技术文档、同步 SSH 或 Git 拉取小仓库），购买连续包月一年固定沉没成本在 ¥118.8–¥288 且月末剩余配额全部作废，而一次性买断配额可将摊销拉长到 20–40 个月，资金利用效率立刻反超包月。',
        ],
        bullets: [
          '低频轻度画像（<= 6GB/月）：买断包通常优于包月，重点关注总价门槛而非单纯总流量。',
          '常态开发画像（15GB–80GB/月）：包月单价低至 ¥0.15–¥0.20/GB，任何不限时包作主力都会产生数倍溢价。',
        ],
      },
      {
        heading: '按现金支出区间分三档审视 6 款锁定买断包的结构特性',
        paragraphs: [
          '相比单纯按单 GB 从低到高排队，在实际采购决策中更合理的做法是按**初始资金占用额度与配额总盘**分为三个决策梯度：第一梯度为“轻门槛入场档”（¥169–¥189）：由 #13 梯子云（¥169 配给 120GB）与 #11 飞V（¥189 配给 130GB）组成，其中梯子云压低了初次试错所需的最低现金支出（¥1.408/GB），飞V 在协议适配和 BGP/专线混合池方面更侧重中度兼顾（¥1.454/GB）。',
          '第二梯度为“均衡效率档”（¥199–¥219）：包含 #12 灵动云（¥199 提供 150GB，折算仅 ¥1.327/GB）与 #14 暮光加速（¥219 提供 150GB，折算 ¥1.460/GB），灵动云在同等 150GB 总盘下比后者省去 ¥20 现金占用，是追求单位摊销效率时的第一落点。第三梯度为“高配额长持档”（¥229–¥239）：涵盖 #10 隐形人（¥229 得 160GB，¥1.431/GB）与 #15 浪网（¥239 得 180GB，¥1.328/GB），浪网把总流量拉高到 180GB 并保持极低的单位溢价，适合确需较长备线蓄水池、且不想频繁复购的长期用户。',
        ],
        codeBlock: {
          lang: 'javascript',
          title: '6 款买断包 vs 3 档基准月付盈亏平衡全矩阵验算脚本',
          code: `const plans = [
  { brand: '梯子云(#13)', price: 169, gb: 120 },
  { brand: '飞V(#11)',    price: 189, gb: 130 },
  { brand: '灵动云(#12)', price: 199, gb: 150 },
  { brand: '暮光(#14)',   price: 219, gb: 150 },
  { brand: '隐形人(#10)', price: 229, gb: 160 },
  { brand: '浪网(#15)',   price: 239, gb: 180 },
];
for (const baseMonthly of [9.9, 19, 24]) {
  console.log(\`=== 对标月付 ¥\${baseMonthly} ===\`);
  plans.forEach((p) => {
    const unit = p.price / p.gb;
    const breakEvenGb = baseMonthly / unit;
    console.log(p.brand, \`单价¥\${unit.toFixed(3)}/GB | 临界月耗 \${breakEvenGb.toFixed(1)}GB\`);
  });
}`,
        },
      },
      {
        heading: '双机场架构中的“冷备隔离”：别让健康检查和媒体缓存偷跑买断配额',
        paragraphs: [
          '当工程团队或开发者把买断包作为主用月付之外的“灾备二线”时，最常见的失误在于把两家订阅直接塞进同一个全自动延迟优选组或高频测速 `fallback` 组。只要主力晚高峰产生短暂 500ms 抖动，客户端就会悄无声息把后续正在进行的镜像拉取、视频流预加载甚至网盘上传整批切进买断线，几小时内白白消耗几十元高价配额。',
          '稳妥的工程实践是建立两套完全解耦的代理分组：日常出站策略（特别是视频媒体、大文件下载、Docker/NPM 镜像构建）死绑在主力月付组；而买断包仅放入独立的 `Backup-Manual` 手动应急分组，或在核心 AI/SSH 控制规则组里仅以低频人工确认方式启用，做到日常零耗损、关键时刻秒切换。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '购买不限时买断包后长期未手动切过去用，但两个月核对官网面板却发现已用掉了十几个 GB 流量。',
      diagnosis: [
        '优先排查是否将买断线加入了全局或主流规则组下的 `url-test` / `fallback` 自动探测池，客户端每 180–300 秒向 `generate_204` 或外网大文件测速探针发包累积形成后台消耗。',
        '检查是否因主力机场短时断连触发了自动故障转移，而客户端未启用或未能及时回切，导致随后 4K 流媒体或系统更新走完了备用信道。',
      ],
    },
    riskAndRollback: {
      riskNote: '一次性买断 ¥169–¥239 的资金沉淀远高于单个自然月付，且任何“不限时”配额条款都受限于具体商家自身的持续在线周期，不宜为了囤积流量超额大笔预付。',
      rollbackSteps: [
        '初次配置应急备线优先选取较低总价门槛档位（例如 ¥169 级别），待实际连续运行一个季度确认稳态后再决定是否补仓。',
        '如果发现自动 `fallback` 频繁偷耗备用配额，立即将备用节点从自动策略组移除，改为独立手动切换分组并在客户端清理测速并发。',
      ],
    },
    faqs: [
      {
        q: '不限时流量包真的可以十年不过期吗？',
        a: '“不限时”是指套餐流量配额不按自然月或年清零重置，前提是该机场服务本身保持正常在线运营，因此仍应遵守分散备用、不过度重仓的原则。',
      },
      {
        q: '6 款不限时包里选哪款单位价格最合算？',
        a: '按核心 61 档快照计算，灵动云 ¥199/150GB (¥1.327/GB) 与浪网 ¥239/180GB (¥1.328/GB) 单 GB 最低；追求最低总支出门槛可选梯子云 ¥169/120GB。',
      },
    ],
    references: [
      { label: '梯子库 61 款套餐全景算价台', url: 'https://2027tiziku.blog/pricing/' },
      { label: '梯子库隐形人 (#10) 规格档案', url: 'https://2027tiziku.blog/airports/yinxingren/' },
      { label: '梯子库梯子云 (#13) 规格档案', url: 'https://2027tiziku.blog/airports/tiziyun/' },
    ],
    relatedSlugs: [
      'annual-total-vs-monthly-reset-70gb-trap-audit',
      'dual-airport-ha-pairing-primary-plus-backup',
      'yinxingren-feiv-tiziyun-langwang-non-coupon-audit',
    ],
    relatedBrands: ['yinxingren', 'feiv', 'lingdongyun', 'tiziyun', 'muguangjiasu', 'langwang'],
    diagramId: 'TK-SVG-06',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-008',
    slug: 'coupon-three-state-evidence-and-amm-boundary',
    shelf: 'C1',
    title: '优惠码三态核验说明书：13 枚快照码、光速云 AMM 待核销态与 6 家无码品牌',
    seoTitle: '2027机场优惠码三态核验：光速云AMM待核销与闪跃shanyue规范',
    seoDescription: '公开梯子库20家品牌优惠码三态证据分类标准（snapshot_recorded / recorded_pending_checkout / no_coupon），防误导结账自查流程。',
    primaryKeyword: '光速云AMM优惠码核验状态',
    searchIntent: '优惠核验 / 证据透明',
    lead: '许多导购站在介绍优惠码时无论是否实测都写成“全场 8 折”，结果用户结账时发现早已失效。梯子库在 coupons.json 中引入三态证据模型，清晰区分已收录快照、待实单复核与无公开码三类事实。',
    principleSummary: '三态模型将优惠证据拆分为 snapshot_recorded（13 家，含 HQ66 与 shanyue）、recorded_pending_checkout（专指光速云 AMM，待结账实单验证）以及 no_coupon（6 家官网直购），前端必须如实呈现状态胶囊。',
    sections: [
      {
        heading: '20 家品牌三态分布与重点代码清单',
        paragraphs: [
          '第一类 snapshot_recorded 共 13 家：#1 环球梯 HQ66、#2 大佬云 dly88、#3 云界线 yjx888、#4 神行加速 sx0077、#5 榴莲云 ll88、#6 闪电鼠 sds88、#7 闪跃 shanyue、#8 极连云 JLY888、#16 光年梯 GNT80、#17 可信云 kxy80、#18 速界 sujie888、#19 边缘节点 xk808、#20 快狸 kl888。',
          '第二类 recorded_pending_checkout 仅 1 家：#9 光速云 AMM（补充记录说明为新人注册 8 折，但尚未取得官方公告截图或实单结账回执）。第三类 no_coupon 共 6 家（#10–#15：隐形人、飞V、灵动云、梯子云、暮光加速、浪网）。',
        ],
        bullets: [
          '闪跃优惠码 shanyue 自梯子库基线起从无码升级为 snapshot_recorded，对应原 AFF 不变。',
          '快照码未单列固定折扣率者，前台严禁擅自臆测“全部八折”字样。',
        ],
      },
      {
        heading: '数据层面三态校对与防越界校验脚本',
        paragraphs: [
          '通过核对 coupons.json 字段，自动化门禁确保任何时候光速云 AMM 都带有待核销语义，不会在改版时被误改为已核实。',
        ],
        codeBlock: {
          lang: 'javascript',
          title: 'coupons.json 三态统计与 AMM 边界检查',
          code: `import fs from 'node:fs';
const coupons = JSON.parse(fs.readFileSync('src/data/core/coupons.json', 'utf8'));
const counts = coupons.reduce((acc, c) => {
  acc[c.verificationStatus] = (acc[c.verificationStatus] || 0) + 1;
  return acc;
}, {});
console.log(counts); // { snapshot_recorded: 13, recorded_pending_checkout: 1, no_coupon: 6 }`,
        },
      },
      {
        heading: '用户在官网结账页的三步自检流程',
        paragraphs: [
          '复制站内优惠码后，务必在机场官网订单结算页点击“验证/应用优惠码”，核对折扣减免后的实付金额再扫码付款；若提示“新用户专享”或“不适用特价包”，需先按原价评估是否仍具性价比。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '在结账页面输入快照优惠码后提示“优惠码不存在”或“已超出使用次数”。',
      diagnosis: [
        '核对输入大小写与前后多余空格（如 HQ66、JLY888、shanyue 区分部分面板大小写校验）。',
        '部分优惠码仅限首次注册首单或仅限月付以上周期使用，特价活动年付包常不允许叠加优惠码。',
      ],
    },
    riskAndRollback: {
      riskNote: '若按未核实的假设折扣做预算（如提前把光速云 ¥18 乘以 0.8 算成 ¥14.4），结账发现不适用时容易超出原定预算。',
      rollbackSteps: [
        '做横向比价时一律以套餐原标价做保守下限比较，把优惠码视作额外惊喜折扣。',
        '若目标码确实失效，可回退对比同价位无码或其它可核销品牌（如光年梯 GNT80）。',
      ],
    },
    faqs: [
      {
        q: '云界线的 yjx888 快照备注里写了“年付券后约5.6元/月”，是真的吗？',
        a: '该信息确系上游历史资料快照备注（¥96/年叠券假设），但由于本站未在线下单试算复核，仍将其状态保守归为 snapshot_recorded，请在官网结算页确认最终金额。',
      },
      {
        q: '为什么 #10–#15 这 6 家品牌完全没有优惠码？',
        a: '上游原始 AFF 清单 aff-source.txt 中这 6 家标注为“未提供”，部分机场采用统一标价直购策略而非高频发码营销。',
      },
    ],
    references: [
      { label: '梯子库 20 家优惠码三态核验台账', url: 'https://2027tiziku.blog/coupons/' },
      { label: '梯子库光速云 (#9) 规格档案', url: 'https://2027tiziku.blog/airports/guangsuyun/' },
    ],
    relatedSlugs: [
      'tiziku-core-20-methodology-and-sha256-lock',
      'guangsuyun-vs-guangnianti-18-yuan-iepl-compare',
      'historical-copy-residue-and-price-drift-audit',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'guangsuyun', 'yunjixiexian'],
    diagramId: 'TK-SVG-05',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-009',
    slug: 'budget-under-18-entry-tier-jilian-guangsuyun-kexin',
    shelf: 'C1',
    title: '月付 ¥9.9–¥18 入门梯队横评：极连云、光速云、光年梯、可信云、速界、边缘节点与快狸',
    seoTitle: '18元以下入门专线机场横评：极连云、光速云、光年梯与15元四家对比',
    seoDescription: '横向拆解核心库7家¥18及以下低门槛品牌月付配额、协议支持、优惠码状态及快狸30~50GB下限保守单GB算法。',
    primaryKeyword: '18元以下便宜专线机场对比',
    searchIntent: '商业比较 / 低预算选型',
    lead: '当月度预算控制在 ¥18 以内时，核心 20 家库里有 7 个品牌可供挑选：从 ¥9.9 起步的极连云，到 ¥15 梯队的可信云、速界、边缘节点与快狸，再到 ¥18 的光速云与光年梯。本文按真实单 GB 成本揭开低价档差异。',
    principleSummary: '低门槛套餐的核心分化在于“小流量低总价”与“标准流量高性价比”：同样 ¥15–¥18 月付，月配额跨度从 30~50GB 到 110GB 不等，单位 GB 成本差异可达 3 倍以上。',
    sections: [
      {
        heading: '7 家入门品牌基础档位对比解剖',
        paragraphs: [
          '极连云 (#8) 是全库月付现金门槛最低的品牌（¥9.9/60GB，¥0.165/GB，纯 Trojan 协议且支持 ¥15/100GB、¥25/200GB）。',
          '¥15 档位的四家（#17 可信云 60GB、#18 速界 50GB、#19 边缘节点 50GB、#20 快狸 30~50GB）均提供 VLESS 协议与 IPLC/IEPL 专线标注，而 ¥18 档位的光年梯 (#16) 给到 110GB、光速云 (#9) 给到 100GB，单 GB 分别压低至 ¥0.164 与 ¥0.180。',
        ],
        bullets: [
          '协议注意：极连云主要使用 Trojan，其余 6 家以 VLESS 为主。',
          '优惠码：7 家均带快照记录或待核销码（JLY888、AMM、GNT80、kxy80、sujie888、xk808、kl888）。',
        ],
      },
      {
        heading: '7 家入门档单 GB 测算排序脚本',
        paragraphs: [
          '在存在区间标注（如快狸 30~50GB）时，脚本强制按下限 30GB 参与计算，确保预算不会因为乐观估算而穿底。',
        ],
        codeBlock: {
          lang: 'javascript',
          title: '¥18以下入门档最低月付单 GB 排序',
          code: `const entry = [
  { name: '极连云(#8)', price: 9.9, gb: 60 },
  { name: '光年梯(#16)', price: 18, gb: 110 },
  { name: '光速云(#9)', price: 18, gb: 100 },
  { name: '可信云(#17)', price: 15, gb: 60 },
  { name: '速界(#18)', price: 15, gb: 50 },
  { name: '边缘节点(#19)', price: 15, gb: 50 },
  { name: '快狸(#20 下限)', price: 15, gb: 30 },
];
entry.sort((a, b) => a.price / a.gb - b.price / b.gb)
  .forEach((x) => console.log(x.name, '¥' + (x.price / x.gb).toFixed(3) + '/GB'));`,
        },
      },
      {
        heading: '选型建议与流媒体/AI 使用提醒',
        paragraphs: [
          '月用量低于 50GB 且追求极致低现金支出的学生或查资料用户，极连云 ¥9.9 档最为灵活；若每月需要 100GB 左右预算又不想超 ¥18，光年梯 110GB 与光速云 100GB 在单位流量上更具优势。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '购买 50GB 入门小包后在看了一周高清视频就提前耗尽，以为机场少算了流量。',
      diagnosis: [
        '1080p/4K 视频每小时耗流 1.5GB–7GB，50GB 月配额仅够每天约 30 分钟以内中轻度浏览或网页开发。',
        '若涉及大流量视频或镜像拉取，应将预算微调 4–6 元升级至 #1 环球梯 120GB (¥19) 或 #3 云界线 150GB (¥22)。',
      ],
    },
    riskAndRollback: {
      riskNote: '低价入门档常因流量上限较紧，一旦本地代理规则未配置国内直连，系统更新即可在一夜之间吃光 30–50GB。',
      rollbackSteps: [
        '首次使用前先开启客户端 Rule 分流规则，确认国内主流视频与软件下载直连。',
        '若发现流量消耗过快，下月续费可升级同品牌 120GB–150GB 档位而非盲目叠加重置包。',
      ],
    },
    faqs: [
      {
        q: '¥9.9 的极连云和 ¥15–¥18 的品牌差价主要差在哪？',
        a: '主要差在基础月流量包大小（60GB vs 100–110GB）以及传输协议生态（Trojan vs VLESS）；另外部分品牌额外提供 ¥72–¥89 档位的年付月重置选项。',
      },
      {
        q: '可信云和速界的官网简介里有时候能看到旧文案，应该信哪个？',
        a: '以核心 ledger 台账为准：这两家在历史简介里残留过旧推广说明，站点已将最新 AFF 与优惠码（kxy80 / sujie888）独立锁定在 coupons.json 与 aff-links.json。',
      },
    ],
    references: [
      { label: '梯子库 20 家机场筛选目录', url: 'https://2027tiziku.blog/airports/' },
      { label: '梯子库极连云 (#8) 档案', url: 'https://2027tiziku.blog/airports/jilian/' },
      { label: '梯子库光年梯 (#16) 档案', url: 'https://2027tiziku.blog/airports/guangnianti/' },
    ],
    relatedSlugs: [
      'guangsuyun-vs-guangnianti-18-yuan-iepl-compare',
      'kexin-sujie-bianyuan-kuaili-15-yuan-quartet',
      'jilian-99-entry-trojan-iplc-break-even',
    ],
    relatedBrands: ['jilian', 'guangsuyun', 'guangnianti', 'kexin', 'sujie', 'bianyuan', 'kuaili'],
    diagramId: 'TK-SVG-01',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-010',
    slug: 'mainstream-19-24-tier-six-brands-deep-compare',
    shelf: 'C1',
    title: '¥19–¥24 主力消费带深度比选：大佬云、云界线、神行加速、榴莲云、闪电鼠与闪跃',
    seoTitle: '20元主力IEPL机场深度对比：大佬云、云界线、神行、榴莲云、闪电鼠、闪跃',
    seoDescription: '对比核心排名#2至#7六家主力专线机场的月付配额(100GB–150GB)、优惠码、年付阶梯与适用场景，帮你选出主力月付方案。',
    primaryKeyword: '20元左右IEPL主力机场对比',
    searchIntent: '商业比较 / 主力月付选购',
    lead: '预算落在 ¥19 到 ¥24 之间，是国内多数稳定型用户的主力选区。核心库 #2 至 #7 依次聚集了大佬云、云界线、神行加速、榴莲云、闪电鼠与闪跃六大品牌，它们全线标注 IEPL 或 IPLC 专线，但配额梯度与年付衔接各有侧重。',
    principleSummary: '该价格带的核心决策维度在于“月付基础容量（100GB/120GB/140GB/150GB）”、“高阶扩展档上限（150GB vs 300GB）”以及“全 1× 倍率/原生 IP 明确度”。',
    sections: [
      {
        heading: '六家主力品牌核心月付配额与单 GB 拆解',
        paragraphs: [
          '在 ¥19.99–¥23 区间：大佬云 (#2) 为 ¥19.99/100GB（另有 ¥25/150GB 进阶）；云界线 (#3) 给出 ¥22/150GB（¥0.147/GB）；闪电鼠 (#6) 同为 ¥22 但配额 120GB（¥0.183/GB）；神行加速 (#4) 为 ¥23/120GB（¥0.192/GB）。',
          '在 ¥24 区间：榴莲云 (#5) 给出 ¥24/140GB（¥0.171/GB），而锁定 #7 的闪跃给出 ¥24/150GB 闪动档（¥0.160/GB）并可平滑向上衔接 ¥44/300GB 飞跃档。',
        ],
        bullets: [
          '这 6 家品牌全部拥有快照已收录优惠码：dly88、yjx888、sx0077、ll88、sds88、shanyue。',
          '年付入门价方面，大佬云、云界线、神行加速、榴莲云、闪电鼠与闪跃均提供 ¥96/年 60GB/月重置档位。',
        ],
      },
      {
        heading: '六品牌主推月付对比计算表',
        paragraphs: [
          '通过脚本快速生成这六家主力品牌的月付单价及年付月重置折算，便于横向评估流量边际价值。',
        ],
        codeBlock: {
          lang: 'javascript',
          title: '#2–#7 六家主力品牌主推月付对比脚本',
          code: `const midSix = [
  { rank: 2, name: '大佬云', price: 19.99, gb: 100, code: 'dly88' },
  { rank: 3, name: '云界线', price: 22, gb: 150, code: 'yjx888' },
  { rank: 4, name: '神行加速', price: 23, gb: 120, code: 'sx0077' },
  { rank: 5, name: '榴莲云', price: 24, gb: 140, code: 'll88' },
  { rank: 6, name: '闪电鼠', price: 22, gb: 120, code: 'sds88' },
  { rank: 7, name: '闪跃', price: 24, gb: 150, code: 'shanyue' },
];
console.table(midSix.map((b) => ({ ...b, cnyPerGb: Number((b.price / b.gb).toFixed(3)) })));`,
        },
      },
      {
        heading: '不同偏好用户的选择优先级',
        paragraphs: [
          '仅从账面单 GB 容量看，云界线 (#3, ¥22/150GB) 与闪跃 (#7, ¥24/150GB) 容积率最高；若看重 1× 全 IPLC 与原生 IP 明确标注以及更高 300GB 月付天花板，闪跃更具弹性；大佬云则是 ¥20 整心理关口内的经典守门员。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '在这 6 家价格极接近的品牌中反复犹豫，不确定本地宽带连哪家晚高峰更稳。',
      diagnosis: [
        '绝对不要根据别人截图里的测速跑分决定全年年付归属。',
        '选取目标 2 家各购买 1 个月基础月付（总成本约 ¥42–¥46），在自己家中与公司宽带实测两周后择优留存。',
      ],
    },
    riskAndRollback: {
      riskNote: '盲目一次买断年付后若发现本地运营商与某家入口网关存在跨网拥堵，更换成本较高。',
      rollbackSteps: [
        '坚持首月“月付试水”，先用 ¥19.99–¥24 月付验证晚高峰 20:00–23:00 连通性。',
        '试水满意后再考虑续费或切换至同品牌 ¥96/¥180 年付档降低月均费用。',
      ],
    },
    faqs: [
      {
        q: '为什么这 6 家都集中在 ¥19.99 到 ¥24 之间，差距这么小？',
        a: '因为 IEPL/IPLC 专线的骨干带宽采购存在刚性底价，100GB–150GB 月配额在 ¥20 上下是行业长期博弈形成的合理毛利平衡带。',
      },
      {
        q: '大佬云的进阶 150GB (¥25) 和云界线 150GB (¥22) 怎么比？',
        a: '账面标价云界线低 ¥3，但具体仍需结合 dly88 与 yjx888 结账页实时折扣与各自节点在您本地宽带的网络表现综合权衡。',
      },
    ],
    references: [
      { label: '梯子库大佬云 (#2) 规格档案', url: 'https://2027tiziku.blog/airports/dalaoyun/' },
      { label: '梯子库云界线 (#3) 规格档案', url: 'https://2027tiziku.blog/airports/yunjixiexian/' },
      { label: '梯子库闪跃 (#7) 规格档案', url: 'https://2027tiziku.blog/airports/shanyue/' },
    ],
    relatedSlugs: [
      'dalaoyun-tier-progression-and-dly88-check',
      'yunjixiexian-150g-and-shandianshu-120g-duel',
      'shenxingjiasu-vs-liulianyuan-vs-yinxingren-23-24-tier',
    ],
    relatedBrands: ['dalaoyun', 'yunjixiexian', 'shenxingjiasu', 'liulianyuan', 'shandianshu', 'shanyue'],
    diagramId: 'TK-SVG-01',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-011',
    slug: 'high-traffic-25-30-tier-feiv-tiziyun-langwang',
    shelf: 'C1',
    title: '¥25–¥30+ 大流量与多线梯队拆解：飞V、梯子云与浪网 350GB–800GB 档位适配人群',
    seoTitle: '大流量月付机场对比：飞V、梯子云与浪网350GB–800GB档位分析',
    seoDescription: '深入对比飞V(#11)、梯子云(#13)与浪网(#15)在350GB至800GB大流量月付档位的单GB降幅、BGP多线/专线混合架构与团队多端适用边界。',
    primaryKeyword: '大流量月付机场飞V梯子云浪网',
    searchIntent: '商业比较 / 高流量用户选型',
    lead: '当你需要频繁拉取海外 Docker 基础镜像、下载机器学习模型权重或长期观看 4K HDR 节目时，100GB 月付往往不到半个月就见底。此时起步 ¥25–¥30 的飞V、梯子云与浪网提供了直达 350GB–800GB 的大流量梯队。',
    principleSummary: '大流量套餐通过提高总月费换取极低的边际单 GB 成本（最低压至 ¥0.11 左右），同时飞V与浪网结合 BGP 多线与专线出口，吸收大容量高并发吞吐需求。',
    sections: [
      {
        heading: '三家高配档位容量与单价梯队实录',
        paragraphs: [
          '飞V (#11) 在 ¥25/150GB 入门月付之上，直接配备了 ¥45/380GB 进阶档（¥0.118/GB）与 ¥88/800GB 高端档（¥0.110/GB），是全核心库月付流量上限最高的收录套餐。',
          '梯子云 (#13) 提供 ¥25/125GB 与 ¥48/350GB 中阶大包（¥0.137/GB）；浪网 (#15) 则定位更高门槛的 ¥30/150GB 与 ¥62/400GB 进阶档（¥0.155/GB），主打 BGP 多线与专线混合出口。',
        ],
        bullets: [
          '三家同时均提供 120GB–180GB 不限时流量包作为补充形态。',
          '三家均属 no_coupon 直购区间，无需到处搜罗失效优惠码。',
        ],
      },
      {
        heading: '大单包 vs 双基础包叠加成本对比',
        paragraphs: [
          '若每月刚需 350GB–400GB，买一份飞V ¥45/380GB 比同时购买两家 ¥24/150GB（总价 ¥48 仅 300GB）更便宜且省去反复切换；但单账号叠加多设备时需确认各官网在线 IP 并发限制。',
        ],
        codeBlock: {
          lang: 'javascript',
          title: '高流量月付档位单 GB 与性价比验算',
          code: `const highPlans = [
  { brand: '飞V(#11)', name: '进阶 380GB', price: 45, gb: 380 },
  { brand: '飞V(#11)', name: '高端 800GB', price: 88, gb: 800 },
  { brand: '梯子云(#13)', name: '中阶 350GB', price: 48, gb: 350 },
  { brand: '浪网(#15)', name: '进阶 400GB', price: 62, gb: 400 },
  { brand: '闪跃(#7)', name: '飞跃 300GB', price: 44, gb: 300 },
];
highPlans.forEach((p) => console.log(p.brand, p.name, '¥' + (p.price / p.gb).toFixed(3) + '/GB'));`,
        },
      },
      {
        heading: '大流量场景下的路由防滥用合规提醒',
        paragraphs: [
          '即使是 800GB 高端套餐，也严禁在代理隧道内挂载 BT/PT 种子下载或公开开放给多人共享，避免触发机场服务端自动化并发风控或 P2P 封禁条例。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '买了 380GB–400GB 套餐后在多人工作室同用，频繁出现连接突然被重置或账户提示设备超限。',
      diagnosis: [
        '多台电脑直接各自连订阅会同时产生多个不同出口并发连接或在线计数，极易撞上设备数上限。',
        '应在工作室路由端部署软路由透明网关，将内网设备流量收敛为单一网关实例统一认证出站。',
      ],
    },
    riskAndRollback: {
      riskNote: 'BGP 多线在部分高峰时段可能不像纯 IPLC 专线那样保持恒定极低抖动，若核心需求是跨国语音会议而非纯粹吞吐量，需区分选型。',
      rollbackSteps: [
        '优先购买 1 个月测试大流量档位稳定性。',
        '若发现语音或 SSH 交互偶发抖动，可将大下载保留在 BGP 大包，语音与交互 SSH 走 IEPL/IPLC 备线。',
      ],
    },
    faqs: [
      {
        q: '飞V 的 800GB 高端月付在核心库里是最便宜的大流量吗？',
        a: '按锁定快照标价计算，飞V ¥88/800GB 折合 ¥0.110/GB，在纯月付档位中单位成本最低。',
      },
      {
        q: '浪网门槛高达 ¥30/150GB 为什么还有人关注？',
        a: '浪网同时支持 VLESS 与 Trojan 双协议及 BGP 多线与专线出口混合架构，并搭配 ¥80 年付标准与 ¥239/180GB 不限时档，适合偏好多线容灾的用户考察。',
      },
    ],
    references: [
      { label: '梯子库飞V (#11) 规格档案', url: 'https://2027tiziku.blog/airports/feiv/' },
      { label: '梯子库梯子云 (#13) 规格档案', url: 'https://2027tiziku.blog/airports/tiziyun/' },
      { label: '梯子库浪网 (#15) 规格档案', url: 'https://2027tiziku.blog/airports/langwang/' },
    ],
    relatedSlugs: [
      'heavy-developer-300gb-plus-selection-model',
      'multi-device-family-sharing-via-router-and-substore',
      'pt-and-p2p-traffic-ban-prevention-in-rules',
    ],
    relatedBrands: ['feiv', 'tiziyun', 'langwang', 'shanyue'],
    diagramId: 'TK-SVG-01',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-012',
    slug: 'annual-96-yuan-club-four-brands-comparison',
    shelf: 'C1',
    title: '同为 ¥96/年怎么选？环球梯、大佬云、云界线、神行加速等年付月重置包横向核验',
    seoTitle: '96元年付按月重置机场对比：环球梯、大佬云、云界线、闪跃',
    seoDescription: '汇总核心库全部¥72至¥96区间且为monthly_reset的年付特惠包，对比月均配额(45GB–80GB)、优惠码快照备注与相对月付节省幅度。',
    primaryKeyword: '96元年付按月重置机场对比',
    searchIntent: '商业比较 / 年付入门决策',
    lead: '年付百元档是追求省心续费用户的必争之地。剥离掉灵动云/暮光加速两款“整年总量”特例后，核心库里其实共有十余款真正的“按月重置”年付特惠包，其中 ¥96/年最为集中。',
    principleSummary: '月重置年付包的本质是用 12 个月的周期承诺换取约 50% 以上的单月现金折扣（例如把原本 ¥19–¥24 的月门槛压低至 ¥8/月），适合每月用量稳定在 45GB–80GB 之间的长期用户。',
    sections: [
      {
        heading: '全库月重置年付百元档横向盘点',
        paragraphs: [
          '¥96/年（60GB/月 = 720GB/年，¥0.133/GB）阵列包含：#1 环球梯、#2 大佬云、#3 云界线、#4 神行加速、#5 榴莲云、#6 闪电鼠与 #7 闪跃共 7 家核心专线品牌。',
          '更低门槛区间还有：可信云 ¥72/年（60GB/月）、光年梯 ¥89/年（50GB/月）、光速云 ¥89/年（60GB/月）、速界 ¥89/年（70GB/月）、边缘节点 ¥89/年（45GB/月）与快狸 ¥89/年（30~50GB/月）。高一档则是隐形人 ¥118/年（80GB/月）与浪网 ¥149/年（80GB/月）。',
        ],
        bullets: [
          '全员均为 monthly_reset（每月清零补满，不会年终突然用光）。',
          '闪跃与环球梯在 ¥96 阵营内具备全 IPLC/IEPL 标签且分别带 shanyue / HQ66 优惠码记录。',
        ],
      },
      {
        heading: '年付相对同品牌月付最低档省钱幅度演算',
        paragraphs: [
          '通过比较同一品牌“最低月付 × 12”与“年付特惠价”的差值，可以直观看出年付折扣力度（需注意部分年付档每月配额从 120GB 缩减为 60GB）。',
        ],
        codeBlock: {
          lang: 'javascript',
          title: '百元月重置年付真实月均与单 GB 比较',
          code: `const annualMonthlyReset = [
  { brand: '可信云(#17)', price: 72, monthlyGb: 60 },
  { brand: '速界(#18)', price: 89, monthlyGb: 70 },
  { brand: '光速云(#9)', price: 89, monthlyGb: 60 },
  { brand: '环球梯/闪跃等7家', price: 96, monthlyGb: 60 },
  { brand: '隐形人(#10)', price: 118, monthlyGb: 80 },
];
annualMonthlyReset.forEach((a) => {
  console.log(a.brand, \`¥\${(a.price / 12).toFixed(2)}/月\`, \`¥\${(a.price / (a.monthlyGb * 12)).toFixed(3)}/GB\`);
});`,
        },
      },
      {
        heading: '购买百元级年付前的一条保命原则',
        paragraphs: [
          '再便宜的年付也是一次性付清全年账单。绝对不建议对从未试用过的陌生品牌直接拍下年付，哪怕只要 ¥72–¥96；必须先花 1 个月最低月付验证过晚高峰稳定性后再转年付。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '买了 ¥96/年 60GB/月重置包后，到了第 20 天发现 60GB 用完了，误以为套餐被限速。',
      diagnosis: [
        '登录官网控制台查看「本月已用 / 总配额」进度条，确认是否达到 60GB 上限。',
        '若尚未到下月重置日，检查是否可购入官网临时重置包，或启用另一家备用不限时流量包过渡几天。',
      ],
    },
    riskAndRollback: {
      riskNote: '若年付购买后第三个月本地宽带路由政策变动导致某个入口延迟飙升，年付余额通常无法按剩余月份退款。',
      rollbackSteps: [
        '始终保持“百元级年付当备线或轻享主力，另配月付机动”的预算结构。',
        '在本地软路由或客户端配置多节点切换策略，单一区域入口拥堵时切至台湾/日本/新加坡备选节点。',
      ],
    },
    faqs: [
      {
        q: '同样 ¥96/年，环球梯、云界线和闪跃怎么挑？',
        a: '三者锁定参数均为 60GB/月重置与专用专线，区别在于环球梯为 IEPL+VLESS（HQ66）、闪跃为全 IPLC 1× 倍率（shanyue）、云界线则有年付券后参考备注（yjx888），建议先按月付体验后定夺。',
      },
      {
        q: '梯子云的“年付保活 60GB/月”为什么标价 ¥139？',
        a: '各家定价策略不同，梯子云月付门槛为 ¥25，其年付 ¥139 折合 ¥11.58/月，仍显著低于直接连续续 12 个月月付（¥300）。',
      },
    ],
    references: [
      { label: '梯子库 61 款套餐全景对照表', url: 'https://2027tiziku.blog/pricing/' },
      { label: '梯子库环球梯 (#1) 档案', url: 'https://2027tiziku.blog/airports/huanqiuti/' },
      { label: '梯子库闪跃 (#7) 档案', url: 'https://2027tiziku.blog/airports/shanyue/' },
    ],
    relatedSlugs: [
      'annual-total-vs-monthly-reset-70gb-trap-audit',
      'student-and-light-user-under-100-yuan-annual-guide',
      'huanqiuti-120g-vs-96y-cost-and-screenshot-audit',
    ],
    relatedBrands: ['huanqiuti', 'dalaoyun', 'yunjixiexian', 'shenxingjiasu', 'shanyue', 'kexin'],
    diagramId: 'TK-SVG-02',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-013',
    slug: 'dalaoyun-tier-progression-and-dly88-check',
    shelf: 'C1',
    title: '大佬云（#2）阶梯剖析：¥19.99 入门 100GB、¥25 进阶 150GB 与 dly88 优惠码实录',
    seoTitle: '大佬云(#2)套餐价格分析：19.99元100GB、25元150GB与dly88优惠码',
    seoDescription: '深入解读排名第2的大佬云3款锁定套餐边际单GB降幅、IEPL+VLESS配置特征及dly88优惠码快照证据边界。',
    primaryKeyword: '大佬云套餐价格与dly88优惠码',
    searchIntent: '品牌档案深度解析',
    lead: '长期稳居核心榜单第 2 位的大佬云（dalaoyun），把入门月付精准卡在 ¥19.99 这一心理关口。相比单档品牌，它额外提供了仅多花 5 元即可扩容 50% 的 ¥25 进阶档，阶梯结构非常典型。',
    principleSummary: '大佬云的三款套餐构成标准的“低门槛试水 → 边际降价主力 → 轻享年付保活”阶梯：从 ¥19.99/100GB 跨向 ¥25/150GB 时，每追加 ¥5 购得额外 50GB，增量单价低至 ¥0.100/GB。',
    sections: [
      {
        heading: '三款锁定套餐结构与边际性价比拆解',
        paragraphs: [
          '在核心 61 款套餐快照中，大佬云收录 3 款：入门月付 100GB（¥19.99，单价 ¥0.200/GB）、进阶 150GB（¥25，单价 ¥0.167/GB）与年付活动包 60GB/月（¥96/年，单价 ¥0.133/GB）。',
          '从月付 100GB 升级至 150GB，总价仅上涨 25%，流量提升 50%，是标准的中度用户扩容甜点区。',
        ],
        bullets: [
          '成立年份标注为 2024 年，线路架构为 IEPL，传输协议支持 VLESS。',
          '优惠码 dly88 属于 snapshot_recorded，请在官网结算时核验实时抵扣规则。',
        ],
      },
      {
        heading: '边际增量成本计算示例',
        paragraphs: [
          '用 JavaScript 快速检验升级至进阶 150GB 档的增量边际价格，辅助判断是否值得一步到位。',
        ],
        codeBlock: {
          lang: 'javascript',
          title: '大佬云进阶档位边际成本核算',
          code: `const base = { price: 19.99, gb: 100 };
const plus = { price: 25, gb: 150 };
const deltaPrice = plus.price - base.price;
const deltaGb = plus.gb - base.gb;
console.log('新增 50GB 边际单价:', (deltaPrice / deltaGb).toFixed(3), 'CNY/GB');`,
        },
      },
      {
        heading: '与 #1 环球梯及 #3 云界线的卡位对照',
        paragraphs: [
          '若对比 ¥19–¥22 同梯队：环球梯 ¥19 给 120GB，云界线 ¥22 给 150GB，大佬云则是 ¥19.99 给 100GB、¥25 给 150GB。建议同时参考自身月用量在 100GB 内外及优惠码结账实际减免幅度做最终决定。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '订阅导入大佬云后发现 VLESS 节点在某些老旧路由器的旧版 Clash 内核中提示协议不支持。',
      diagnosis: [
        '原版已停更的 Clash Premium 内核不支持 VLESS 与新式传输参数。',
        '请将客户端或软路由内核切换为 Mihomo (Clash.Meta) 或 sing-box 1.11+。',
      ],
    },
    riskAndRollback: {
      riskNote: '若平时月消耗经常逼近 95GB，选 ¥19.99/100GB 可能在月底因个别系统更新而触顶。',
      rollbackSteps: [
        '优先通过桌面端设置直连分流避免国内大下载浪费配额。',
        '若连续两个月超出 100GB，下期账单日直接换续 ¥25/150GB 进阶档。',
      ],
    },
    faqs: [
      {
        q: '大佬云的年付活动包 60GB/月 (¥96) 是整年总量还是每月重置？',
        a: '在核心 plans.json 中明确标为 monthly_reset，即每月 60GB 按月重置，全年累计 720GB。',
      },
      {
        q: '大佬云优惠码 dly88 可以永久循环使用吗？',
        a: '当前数据快照中未单列固定折扣率或永久循环保证，具体是否限首单或特定套餐请以官网结账页规则为准。',
      },
    ],
    references: [
      { label: '梯子库大佬云 (#2) 完整档案', url: 'https://2027tiziku.blog/airports/dalaoyun/' },
      { label: '梯子库 61 款套餐算价台', url: 'https://2027tiziku.blog/pricing/' },
    ],
    relatedSlugs: [
      'mainstream-19-24-tier-six-brands-deep-compare',
      'annual-96-yuan-club-four-brands-comparison',
      'how-to-verify-airport-protocols-before-buying',
    ],
    relatedBrands: ['dalaoyun', 'huanqiuti', 'yunjixiexian'],
    diagramId: 'TK-SVG-01',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-014',
    slug: 'yunjixiexian-150g-and-shandianshu-120g-duel',
    shelf: 'C1',
    title: '月均预算卡在 ¥22：从 yjx888 与 sds88 优惠快照看云界线、闪电鼠谁的容量余量更高',
    seoTitle: '云界线(#3)对比闪电鼠(#6)：22元月付150GB vs 120GB账面评估',
    seoDescription: '精细比较同为¥22月付的云界线(150GB, yjx888)与闪电鼠(120GB, sds88)，解析30GB容量差与年付券后快照备注的核实边界。',
    primaryKeyword: '云界线与闪电鼠22元套餐对比',
    searchIntent: '品牌对比 / 性价比决策',
    lead: '核心排名第 3 的云界线与第 6 的闪电鼠把主推月付标价定在完全一致的 ¥22，也都配备了 ¥96/年（60GB/月）年付档及 IEPL + VLESS 组合。站在纯账面容量与快照备注角度，两家究竟差在哪里？',
    principleSummary: '同价 ¥22 下的差异体现在两处：月付配额云界线多出 30GB（150GB 对 120GB，单价差 20%）；且云界线年付快照多了一条“券后约 5.6 元/月”的历史备注待结算验证。',
    sections: [
      {
        heading: '月付 ¥22 档位容量与单价直面对比',
        paragraphs: [
          '云界线 (#3) 月付 150GB 定价 ¥22，折合 ¥0.147/GB，在 20 元主力档里容量表现突出；闪电鼠 (#6) 月付 120GB 定价 ¥22，折合 ¥0.183/GB。如果两家在相同倍率下的节点负载接近，云界线多出的 30GB 约相当于额外多看 10–15 小时 1080p 视频。',
          '但仍需强调，本地快照未对两家节点高峰速率和倍率细节展开实测，账面容量优势不能自动等同于本地宽带绝对速度优势。',
        ],
        bullets: [
          '云界线优惠码：yjx888（snapshot_recorded，年付快照备注：券后约5.6元/月）。',
          '闪电鼠优惠码：sds88（snapshot_recorded，未单列固定折扣率）。',
        ],
      },
      {
        heading: '年付券后假设与保守兜底演算',
        paragraphs: [
          '按照云界线历史快照备注的 ¥5.6/月估算（全年约 ¥67.2），折算 720GB 年累计流量将低至 ¥0.093/GB；但在未能在线复核 yjx888 当前是否仍享此减免前，财务规划应同时保留原价 ¥96/年基准。',
        ],
        codeBlock: {
          lang: 'javascript',
          title: '云界线 vs 闪电鼠月付与年付双口径对比',
          code: `const compare = [
  { name: '云界线月付', price: 22, gb: 150, mode: '原价快照' },
  { name: '闪电鼠月付', price: 22, gb: 120, mode: '原价快照' },
  { name: '两家标准年付', price: 96, gb: 720, mode: 'monthly_reset' },
  { name: '云界线年付备注估算', price: 67.2, gb: 720, mode: '待结账页复核' },
];
compare.forEach((x) => console.log(x.name, '¥' + (x.price / x.gb).toFixed(3) + '/GB', x.mode));`,
        },
      },
      {
        heading: '如何结合自身宽带完成最终拍板',
        paragraphs: [
          '对于预算严格限定 ¥22 且月用量在 120GB–145GB 临界点的用户，先试云界线 150GB 更不易爆表；若本地宽带测得闪电鼠晚高峰更契合自身运营商路由，多出的稳定性同样值得 ¥0.036/GB 差价。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '在云界线输入 yjx888 购买年付时，结账实付仍显示接近 ¥96 而非约 ¥67。',
      diagnosis: [
        '优惠活动可能已调整折扣率或仅限特定新手活动时段有效。',
        '严格核查结算页显示的最终实扣金额，切勿闭眼确认支付。',
      ],
    },
    riskAndRollback: {
      riskNote: '把历史快照中“券后约 5.6 元/月”当成绝对承诺并以此压低预期，会在优惠回调时造成预算心理落差。',
      rollbackSteps: [
        '始终以 ¥96/年 原价做保底评估。',
        '若月付体验与优惠均达预期再切入年付；否则保留月付随时替换至同梯队品牌。',
      ],
    },
    faqs: [
      {
        q: '云界线和闪电鼠都只收录了 2 款套餐吗？',
        a: '是的，核心 plans.json 中两者均锁定收录 2 款主力代表套餐（1 款月付 + 1 款 ¥96 年付月重置），实际官网可能含更多在售档位。',
      },
      {
        q: '两家都支持 Shadowrocket 与 Clash Verge Rev 吗？',
        a: '是的，两家在核心快照中均明确标注支持 VLESS 协议与全平台主流客户端兼容，可通过标准订阅链接直接导入 Clash Verge Rev、Shadowrocket 与 sing-box 使用。',
      },
    ],
    references: [
      { label: '梯子库云界线 (#3) 档案', url: 'https://2027tiziku.blog/airports/yunjixiexian/' },
      { label: '梯子库闪电鼠 (#6) 档案', url: 'https://2027tiziku.blog/airports/shandianshu/' },
    ],
    relatedSlugs: [
      'mainstream-19-24-tier-six-brands-deep-compare',
      'coupon-three-state-evidence-and-amm-boundary',
      'annual-96-yuan-club-four-brands-comparison',
    ],
    relatedBrands: ['yunjixiexian', 'shandianshu'],
    diagramId: 'TK-SVG-01',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-015',
    slug: 'shenxingjiasu-vs-liulianyuan-vs-yinxingren-23-24-tier',
    shelf: 'C1',
    title: '23–24 元档三强细算：神行加速 120GB、榴莲云 140GB 与隐形人 144GB 档位边界',
    seoTitle: '23-24元档IEPL机场细算：神行加速、榴莲云与隐形人套餐对比',
    seoDescription: '剖析神行加速(#4)、榴莲云(#5)与隐形人(#10)在23-24元月付档位的流量、优惠码(sx0077/ll88 vs 无码)及后续扩展周期选择差异。',
    primaryKeyword: '神行加速榴莲云隐形人套餐对比',
    searchIntent: '商业对比 / 中端月付选型',
    lead: '在 ¥23–¥24 档位，除了新晋固定第 7 位的闪跃外，还有神行加速 (#4)、榴莲云 (#5) 与隐形人 (#10) 三位实力派选手。表面价格只差 1 元，但三者的套餐扩展逻辑（轻享年付 vs 360GB 黄金档与买断包）截然不同。',
    principleSummary: '同处 IEPL + VLESS 技术基座的三家品牌在产品树上走出两条路：神行加速与榴莲云聚焦“月付主力 + ¥96 年付保活”的双档精简模型；隐形人则提供直到 360GB 黄金月付、¥118 年付及 160GB 买断包的四档全覆盖树。',
    sections: [
      {
        heading: '三款主推月付及延伸档位对比',
        paragraphs: [
          '神行加速 (#4) 主推 ¥23/120GB（¥0.192/GB，优惠码 sx0077），年付为 ¥96/60GB 月重置。榴莲云 (#5) 主推 ¥24/140GB（¥0.171/GB，优惠码 ll88），年付同为 ¥96/60GB 月重置。',
          '隐形人 (#10) 虽然排在第 10 位且属于 no_coupon 直购，但其月付起步给到 144GB（¥24，¥0.167/GB），并向上提供 ¥58/360GB 黄金档、¥118/80GB 月重置年付及 ¥229/160GB 不限时流量包。',
        ],
        bullets: [
          '单看基础月付标价单 GB：隐形人 (¥0.167) < 榴莲云 (¥0.171) < 神行加速 (¥0.192)。',
          '若后续可能突破 300GB 月消耗，仅隐形人提供同品牌内无缝升级至 360GB 的快照档位。',
        ],
      },
      {
        heading: '三品牌跨周期全账本测算脚本',
        paragraphs: [
          '通过核对三家合计 8 款锁定套餐的单 GB 梯次，清晰定位轻度年付、标准月付、高容月付和买断备线的分布点。',
        ],
        codeBlock: {
          lang: 'javascript',
          title: '神行加速/榴莲云/隐形人全账本对比',
          code: `const trio = [
  { b: '神行加速', p: '月付120G', cost: 23, gb: 120 },
  { b: '榴莲云', p: '月付140G', cost: 24, gb: 140 },
  { b: '隐形人', p: '月付144G', cost: 24, gb: 144 },
  { b: '隐形人', p: '黄金360G', cost: 58, gb: 360 },
  { b: '隐形人', p: '年付80G/月', cost: 118, gb: 960 },
  { b: '隐形人', p: '买断160G', cost: 229, gb: 160 },
];
trio.forEach((x) => console.log(x.b, x.p, '¥' + (x.cost / x.gb).toFixed(3) + '/GB'));`,
        },
      },
      {
        heading: '优惠码影响与选型决策点',
        paragraphs: [
          '由于神行加速 (sx0077) 与榴莲云 (ll88) 带快照优惠码而隐形人无码直购，若前两者在结账页存在首单或周期折扣，实际支付差价会进一步拉近；若需要买断包或 360GB 档，则隐形人产品线更完整。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '在隐形人选购了 ¥24/144GB 月付后，下个月想直接升至黄金 360GB 档出现旧套餐时间叠加疑惑。',
      diagnosis: [
        '不同面板对“月内升级”策略不同：有的按剩余天数折算抵扣，有的会直接覆盖重置周期。',
        '建议在当前月付即将到期前 1 天再下单新档位，避免折损当月已付时间。',
      ],
    },
    riskAndRollback: {
      riskNote: '隐形人因从原 #9 顺延至 #10 且无优惠码，部分用户容易直接跳过它而只盯前 5 名，导致错过其 144GB/360GB/买断包组合。',
      rollbackSteps: [
        '对比 24 元档时务必将隐形人 144GB 与闪跃 150GB、榴莲云 140GB 并列放入首页对比篮横向比较。',
        '若无高容需求且看重优惠码，先以神行或榴莲云月付试水。',
      ],
    },
    faqs: [
      {
        q: '为什么隐形人起步月付流量是个少见的数字 144GB？',
        a: '144GB 是隐形人官方公开快照标称的原始档位规格（搭配黄金 360GB 为 2.5 倍整数递进），核心数据原样保留未作四舍五入修改。',
      },
      {
        q: '神行加速与榴莲云除了流量差 20GB 外，协议上兼容吗？',
        a: '两者在核心快照中均标注 IEPL 专线与 VLESS 协议支持，全平台主流客户端配置方式完全一致，均可直接用订阅链接导入。',
      },
    ],
    references: [
      { label: '梯子库神行加速 (#4) 档案', url: 'https://2027tiziku.blog/airports/shenxingjiasu/' },
      { label: '梯子库榴莲云 (#5) 档案', url: 'https://2027tiziku.blog/airports/liulianyuan/' },
      { label: '梯子库隐形人 (#10) 档案', url: 'https://2027tiziku.blog/airports/yinxingren/' },
    ],
    relatedSlugs: [
      'mainstream-19-24-tier-six-brands-deep-compare',
      'yinxingren-feiv-tiziyun-langwang-non-coupon-audit',
      'lifetime-quota-six-brands-break-even-analysis',
    ],
    relatedBrands: ['shenxingjiasu', 'liulianyuan', 'yinxingren'],
    diagramId: 'TK-SVG-01',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-016',
    slug: 'jilian-99-entry-trojan-iplc-break-even',
    shelf: 'C1',
    title: '极连云（#8）¥9.9 起跳架构解析：60GB / 100GB / 200GB 三档纯月付灵活性评估',
    seoTitle: '极连云(#8)深度评测：9.9元60GB、Trojan协议与三档纯月付弹性',
    seoDescription: '分析核心库最低月付门槛品牌极连云(#8)的3档月付梯度、Trojan轻量加密对低功耗设备的优势，以及JLY888优惠码与重复RAW清洗溯源。',
    primaryKeyword: '极连云9.9元套餐与JLY888优惠码',
    searchIntent: '品牌档案 / 低门槛专线',
    lead: '在 20 家核心品牌中，排在第 8 位的极连云（jilian）有两个鲜明标签：全库最低的 ¥9.9 月付现金门槛，以及全库少见的纯 Trojan 协议定位。这种“低总价 + 纯月付三档”结构对控制月度试错成本极为友好。',
    principleSummary: '极连云在核心快照中未设捆绑年付档，而是用 ¥9.9/60GB、¥15/100GB、¥25/200GB 三档纯月付覆盖轻/中/重需求，单 GB 随着升档从 ¥0.165 稳步降至 ¥0.125。',
    sections: [
      {
        heading: '三档纯月付单位成本递减率分析',
        paragraphs: [
          '第一档轻量月付 ¥9.9 含 60GB（¥0.165/GB），即使只用半个月查学术资料也不心疼；第二档标准月付 ¥15 含 100GB（¥0.150/GB），在 15 元价位里配额几乎翻倍于同价竞品；第三档进阶月付 ¥25 含 200GB（¥0.125/GB），单价反超许多年付套餐。',
          '这种不绑年付的梯度对流动测试或短期项目非常合适，但没有百元年付一键省心包也是其取舍所在。',
        ],
        bullets: [
          '成立年份为 2025 年，线路标注 IPLC/IEPL，优惠码为 JLY888（snapshot_recorded）。',
          '上游 raw-aff-links.json 曾出现第 7 与第 15 条重复记录，已在精简台账完成去重合并。',
        ],
      },
      {
        heading: 'Trojan 协议在老旧硬件上的低开销优势',
        paragraphs: [
          '不同于多数机场转向 VLESS，极连云聚焦 Trojan（伪装标准 TLS 加密，无额外内层 AEAD 重加密）。在性能较弱的老旧单核 ARM 路由器或旧安卓设备上，Trojan 的握手与加解密 CPU 占用通常更温和。',
        ],
        codeBlock: {
          lang: 'javascript',
          title: '极连云三档月付递减单价演算',
          code: `const jilian = [
  { name: '轻量 60GB', price: 9.9, gb: 60 },
  { name: '标准 100GB', price: 15, gb: 100 },
  { name: '进阶 200GB', price: 25, gb: 200 },
];
jilian.forEach((p) => {
  console.log(p.name, \`¥\${p.price}\`, \`单GB: ¥\${(p.price / p.gb).toFixed(3)}\`);
});`,
        },
      },
      {
        heading: '¥9.9 极连云与 ¥18–¥19 档位怎么选',
        paragraphs: [
          '如果你只需要每月 60–100GB 且想把初期试水现金压到 ¥10–¥15 级别，极连云是高性价比选择；若你需要 120GB+ 且看重 VLESS 生态与 ¥96 轻享年付延续性，可对比 #1 环球梯或 #16 光年梯。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '在早期支持 Trojan 的老版本客户端导入极连云后，偶尔出现证书错误或端口连不上。',
      diagnosis: [
        '确保不要开启无意义的不校验证书开关，先检查客户端系统时间是否准确（误差需 < 30 秒）。',
        '若机场节点采用非标 TLS 参数或新式面板导出格式，请升级至最新 Mihomo / Shadowrocket / sing-box 客户端。',
      ],
    },
    riskAndRollback: {
      riskNote: '极连云因采用纯月付架构，忘记续费时订阅会立刻到期停止转发，不如年付档连续。',
      rollbackSteps: [
        '在日历或密码管理器记录每 30 天到期提醒，或搭配一款 120GB 不限时包放在 fallback 备线防止断档。',
        '若月底频繁提前用完 60GB，下个周期直接改订 ¥15/100GB 档即可。',
      ],
    },
    faqs: [
      {
        q: '为什么极连云在 2027jichangku 起排名从 #7 变成了 #8？',
        a: '因为新锐品牌闪跃固定锁定在了第 7 位，原第 7 位极连云及后续第 8–10 位顺延一位，品牌本身套餐与 JLY888 优惠码均未改动。',
      },
      {
        q: '极连云支持 Clash Verge Rev 和小火箭吗？',
        a: '支持，所有主流桌面与移动开源客户端（包括 Clash Verge Rev、v2rayN、Shadowrocket 与 sing-box）均原生支持标准 Trojan 协议与通用订阅。',
      },
    ],
    references: [
      { label: '梯子库极连云 (#8) 规格档案', url: 'https://2027tiziku.blog/airports/jilian/' },
      { label: 'Trojan 协议官方规范文档', url: 'https://trojan-gfw.github.io/trojan/protocol' },
    ],
    relatedSlugs: [
      'budget-under-18-entry-tier-jilian-guangsuyun-kexin',
      'trojan-protocol-simplicity-and-hardware-efficiency',
      'raw-aff-24-records-dedup-and-exclusion-pool',
    ],
    relatedBrands: ['jilian'],
    diagramId: 'TK-SVG-01',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-017',
    slug: 'guangsuyun-vs-guangnianti-18-yuan-iepl-compare',
    shelf: 'C1',
    title: '预算 ¥18 起步的专线抉择：光速云待核销码 AMM 风险对冲与光年梯 GNT80 账面评估',
    seoTitle: '光速云(#9)对比光年梯(#16)：18元IEPL、AMM待核销与GNT80评估',
    seoDescription: '解析18元入门IEPL两家品牌（光速云100GB vs 光年梯110GB），重点拆解光速云AMM新人8折待核销边界下的敏感性财务模型。',
    primaryKeyword: '光速云对比光年梯18元套餐',
    searchIntent: '品牌对比 / 优惠边界核对',
    lead: '同样主打 IEPL + VLESS 且同样把最低月付定价在 ¥18 的光速云 (#9) 与光年梯 (#16)，是 ¥18 入门段最具直接对照价值的组合。二者真正的区别不仅在月付流量差了 10GB，更在于光速云优惠码 AMM 处于特殊的待核销态。',
    principleSummary: '建立敏感性分析模型：把光速云 AMM 拆分成“原价保守兜底（¥18/100GB = ¥0.180/GB）”与“若结账确认新人 8 折（¥14.4/100GB = ¥0.144/GB）”双情景，与光年梯快照码 GNT80 原价（¥18/110GB = ¥0.164/GB）直接对照。',
    sections: [
      {
        heading: '基础三档位规格完全拆解',
        paragraphs: [
          '光速云 (#9) 收录 3 款套餐：入门月付 100GB (¥18)、进阶月付 200GB (¥34，¥0.170/GB) 与年付特惠 60GB/月 (¥89/年，¥0.124/GB)。',
          '光年梯 (#16) 同收录 3 款套餐：入门月付 110GB (¥18，¥0.164/GB)、晋级 220GB (¥32，¥0.145/GB) 与年付 50GB/月 (¥89/年，¥0.148/GB)。可见月付大容量档光年梯标价占优，而同为 ¥89 年付时光速云每月多 10GB。',
        ],
        bullets: [
          '光速云优惠码 AMM（recorded_pending_checkout）：补充资料说明“新人注册8折”，尚无官方公告与实单回执。',
          '光年梯优惠码 GNT80（snapshot_recorded）：历史快照已收录，未单列固定折扣率。',
        ],
      },
      {
        heading: 'AMM 折前/假设折后敏感性对照表脚本',
        paragraphs: [
          '以下脚本直观算清两种情景下的价差，避免你在 AMM 万一不适用旧账户或已过期的情况下买贵。',
        ],
        codeBlock: {
          lang: 'javascript',
          title: '光速云 AMM 双情景 vs 光年梯原价对照',
          code: `const scenarios = [
  { label: '光速云100G(按原价兜底)', price: 18, gb: 100 },
  { label: '光速云100G(若AMM 8折生效)', price: 18 * 0.8, gb: 100 },
  { label: '光年梯110G(按原价兜底)', price: 18, gb: 110 },
  { label: '光速云89元年付(60G/月)', price: 89, gb: 720 },
  { label: '光年梯89元年付(50G/月)', price: 89, gb: 600 },
];
scenarios.forEach((s) => console.log(s.label, \`¥\${(s.price / s.gb).toFixed(3)}/GB\`));`,
        },
      },
      {
        heading: '风险对冲下单顺序建议',
        paragraphs: [
          '如果你本身是全新注册光速云账号，可在结算页输入 AMM 实测是否立刻减去 20%；若结账未见减免且仅做日常月付，原价下光年梯 110GB（及 ¥32/220GB 晋级档）在纯单 GB 容量上更有余量。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '注册光速云后发现账户里以前试过试用或填错推荐码，结账输入 AMM 报错无法抵扣。',
      diagnosis: [
        '“新人注册8折”通常严格绑定新账号首次有效下单，二次购买或复购常不触发。',
        '若 AMM 在结账页未能成功核销，切勿按 8 折心算买单，应按 ¥18/¥34 原价重新与光年梯比较。',
      ],
    },
    riskAndRollback: {
      riskNote: '将 pending_checkout 的口头或补充折扣当作必然成立条件，是比价时最常见的财务估算偏差。',
      rollbackSteps: [
        '任何时候在梯子库算价台对比优惠码，先看未折前原始单价是否处在合理区间。',
        '若 AMM 结账未通过，可取消未支付订单改选光年梯 ¥18/110GB 或极连云 ¥15/100GB。',
      ],
    },
    faqs: [
      {
        q: '为什么梯子库不直接把光速云标注成“实测 8 折”？',
        a: '因为目前本地仅掌握“新人注册8折”的文本补充记录，没有实单支付截图与官网公告凭证，按合规要求必须维持 recorded_pending_checkout 标注。',
      },
      {
        q: '光年梯和光速云的 ¥89 年付都是按月重置吗？',
        a: '是的，核心 plans.json 显示两款 ¥89 年付均属于 monthly_reset（光速云 60GB/月，光年梯 50GB/月）。',
      },
    ],
    references: [
      { label: '梯子库光速云 (#9) 规格档案', url: 'https://2027tiziku.blog/airports/guangsuyun/' },
      { label: '梯子库光年梯 (#16) 规格档案', url: 'https://2027tiziku.blog/airports/guangnianti/' },
      { label: '梯子库三态优惠核验台账', url: 'https://2027tiziku.blog/coupons/' },
    ],
    relatedSlugs: [
      'coupon-three-state-evidence-and-amm-boundary',
      'budget-under-18-entry-tier-jilian-guangsuyun-kexin',
      'annual-96-yuan-club-four-brands-comparison',
    ],
    relatedBrands: ['guangsuyun', 'guangnianti'],
    diagramId: 'TK-SVG-05',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-018',
    slug: 'kexin-sujie-bianyuan-kuaili-15-yuan-quartet',
    shelf: 'C1',
    title: '15 元预算四家小包横评：可信云、速界、边缘节点与快狸谁的续费与容量更稳妥？',
    seoTitle: '15元预算四家小包机场对比：可信云、速界、边缘节点与快狸',
    seoDescription: '逐一剖析核心库末尾4位（#17可信云、#18速界、#19边缘节点、#20快狸）15元入门月付、年付包、优惠码及历史文案隔离清洗。',
    primaryKeyword: '15元机场可信云速界边缘节点快狸',
    searchIntent: '商业对比 / 15元档选购',
    lead: '预算停在 ¥15/月时，核心库 #17 到 #20 恰好汇集了可信云、速界、边缘节点与快狸四位成员。四家虽然入门月付同为 ¥15，但在月付容量、年付单价与优惠码结构上差出不少讲究。',
    principleSummary: '四家品牌均面向轻量入门与低总价备线场景（月流量 30GB–60GB），同时在 data-issues-ledger.json 中记录了可信云/速界历史简介残留及快狸区间下限规则。',
    sections: [
      {
        heading: '四家品牌 15 元入门与延伸档位逐项拆解',
        paragraphs: [
          '可信云 (#17) 月付 ¥15 给 60GB（¥0.250/GB），另含基础版 ¥25/150GB 与全库最低年付门槛 ¥72/60GB 月重置（¥0.100/GB），优惠码 kxy80。',
          '速界 (#18) 月付 ¥15 给 50GB（¥0.300/GB），极速版 ¥30/150GB，年付 ¥89/70GB 月重置（¥0.106/GB），优惠码 sujie888。边缘节点 (#19) 月付 ¥15 给 50GB，标准 ¥24/120GB，年付 ¥89/45GB 月重置，优惠码 xk808。快狸 (#20) 仅收录 2 档，月付 ¥15 与年付 ¥89 均标注 30~50GB 区间（优惠码 kl888）。',
        ],
        bullets: [
          '全员均支持 VLESS 协议，覆盖 IPLC 或 IEPL 专线标注。',
          '快狸按保守下限 30GB 核算后，月付单 GB 为 ¥0.500/GB。',
        ],
      },
      {
        heading: '四家全套餐单 GB 综合对比表脚本',
        paragraphs: [
          '运行以下对比脚本，可直接看出可信云与速界在入门 15 元档及年付档中的账面容积优势。',
        ],
        codeBlock: {
          lang: 'javascript',
          title: '#17–#20 四家品牌全档位对比算例',
          code: `const quartet = [
  { b: '可信云', plan: '月付60G', price: 15, gb: 60 },
  { b: '可信云', plan: '年付60G/月', price: 72, gb: 720 },
  { b: '速界',   plan: '月付50G', price: 15, gb: 50 },
  { b: '速界',   plan: '年付70G/月', price: 89, gb: 840 },
  { b: '边缘节点', plan: '月付50G', price: 15, gb: 50 },
  { b: '快狸',   plan: '月付30G(下限)', price: 15, gb: 30 },
];
quartet.forEach((q) => console.log(q.b, q.plan, \`¥\${(q.price / q.gb).toFixed(3)}/GB\`));`,
        },
      },
      {
        heading: '历史简介残留清洗与选购提醒',
        paragraphs: [
          '审计台账记录了可信云与速界在原始简介原文中曾留有早期推广表述（ISSUE-COPY），梯子库以当前 aff-links.json 与 coupons.json 锁定码为准。选型时若侧重 ¥15 起步或 ¥72 低年付，可信云与速界较突出；若偏好 2027 年新锐 IPLC 架构则可考察边缘节点。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '在四家 ¥15 档之间购买后，发现仅够轻度使用且升级到大流量时单价略高于前排品牌。',
      diagnosis: [
        '这四家入门档主打的是“低绝对支出门槛”，而非“大流量极限单价”。',
        '若日常流量超过 100GB/月，建议直接移步 ¥18–¥24 的光年梯、环球梯或闪跃主力档。',
      ],
    },
    riskAndRollback: {
      riskNote: '区间标注或旧年建立的品牌可能在官网不定期微调小包配额。',
      rollbackSteps: [
        '新购一律先以 ¥15 单月测试为起点，不建议直接跨过测试期抢购低价年付。',
        '结账时核对好当月显示流量是否符合个人用量底线。',
      ],
    },
    faqs: [
      {
        q: '为什么边缘节点和快狸的成立年份标注为 2027？',
        a: '这是上游核心 providers.json 中对 2027 新一轮上线批次品牌的原始年份标记，数据原样锁定展示。',
      },
      {
        q: '¥72/年的可信云是核心库最便宜的按月重置年付吗？',
        a: '是的，在核心 61 款锁定套餐中，可信云年费礼包 ¥72/年（60GB/月重置）为最低年付总金额门槛。',
      },
    ],
    references: [
      { label: '梯子库可信云 (#17) 档案', url: 'https://2027tiziku.blog/airports/kexin/' },
      { label: '梯子库速界 (#18) 档案', url: 'https://2027tiziku.blog/airports/sujie/' },
      { label: '梯子库边缘节点 (#19) 档案', url: 'https://2027tiziku.blog/airports/bianyuan/' },
    ],
    relatedSlugs: [
      'kuaili-30-50gb-ambiguous-range-conservative-model',
      'budget-under-18-entry-tier-jilian-guangsuyun-kexin',
      'historical-copy-residue-and-price-drift-audit',
    ],
    relatedBrands: ['kexin', 'sujie', 'bianyuan', 'kuaili'],
    diagramId: 'TK-SVG-01',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-019',
    slug: 'kuaili-30-50gb-ambiguous-range-conservative-model',
    shelf: 'C1',
    title: '区间流量套餐如何防踩雷？以快狸 30~50GB 为例建立保守下限核算模型',
    seoTitle: '快狸30到50GB区间套餐怎么算？保守下限单GB核算模型',
    seoDescription: '深入解析快狸(#20)官方 30~50GB 区间流量标注在算价器中的保守下限处理原则(按30GB核算)，防止高估可用配额导致月度预算偏差。',
    primaryKeyword: '快狸30到50GB保守单GB算法',
    searchIntent: '方法论 / 数据口径审计',
    lead: '当机场官网对某款入门套餐只给出“30~50GB”这样一个浮动区间而非精确数字时，算价工具应该取均值 40GB、上限 50GB 还是下限 30GB？梯子库在账本中选择了最严苛也最安全的保守下限规则。',
    principleSummary: '工程决策永远以最坏边界（Worst-Case Bound）为基准：快狸两款套餐在 plans.json 中固定写入 dataGb=30 参与算价，同时在界面备注栏保留“官方区间 30~50GB”的完整原文。',
    sections: [
      {
        heading: '下限 30GB 与上限 50GB 的 40% 偏差效应',
        paragraphs: [
          '以快狸月付 ¥15 为例：若按乐观上限 50GB 算，单价看似 ¥0.300/GB；若按保守下限 30GB 算，实际可能高达 ¥0.500/GB，两者偏差幅度达 40%。同理在 ¥89 年付包上，下限 30GB/月为 ¥0.247/GB，上限 50GB/月为 ¥0.148/GB。',
          '对于买前评估而言，只有按下限仍然在你的预算接受范围之内，真实拿到 40GB 或 50GB 时才属于正向惊喜。',
        ],
        bullets: [
          'ledger 编号 ISSUE-RANGE-kuaili-monthly-30g 与 ISSUE-RANGE-kuaili-annual-30g 专门守护该区间口径。',
          '用户注册下单前必须在快狸官网后台查看具体当前生效档位的精准配额数值。',
        ],
      },
      {
        heading: '区间数据保守提取代码范例',
        paragraphs: [
          '任何爬取或整理第三方弹性配额表格的脚本，都应内置如下区间下限解析函数。',
        ],
        codeBlock: {
          lang: 'javascript',
          title: '区间流量保守下限提取函数',
          code: `function parseConservativeGb(label) {
  const match = String(label).match(/(\\d+(?:\\.\\d+)?)\\s*[~\\-–]\\s*(\\d+(?:\\.\\d+)?)/);
  if (match) return Math.min(Number(match[1]), Number(match[2]));
  const single = String(label).match(/(\\d+(?:\\.\\d+)?)/);
  return single ? Number(single[1]) : 0;
}
console.log(parseConservativeGb('月付小包 30~50GB')); // 30`,
        },
      },
      {
        heading: '区间配额背后的真实产品含义',
        paragraphs: [
          '出现浮动区间通常源于商家曾在不同活动批次间微调赠送流量、或按节点等级折算后约等于 30–50GB。因此购前看清当月面板写明的精确数字是避免争议的唯一途径。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '下单后打开快狸订阅面板发现只有 30GB 而非自己心里预期的 50GB。',
      diagnosis: [
        '对照下单页面说明文字，确认 50GB 是否属于特定活动叠加条件或限时赠流。',
        '若 30GB 不足以撑过全月，优先关闭非必要自动更新与云盘同步流量。',
      ],
    },
    riskAndRollback: {
      riskNote: '任何依赖区间上限做预算的选型在实操中都容易提前断流。',
      rollbackSteps: [
        '把区间套餐仅视为 30GB 容量档位进行横向比较。',
        '若确定月均刚需 50GB 以上，直接改为采购明确写死 60GB–120GB 的品牌套餐。',
      ],
    },
    faqs: [
      {
        q: '为什么不直接联系修改 plans.json 把 30 改成平均值 40？',
        a: '平均值 40GB 既不是官方书面承诺的最低保障，也未经官方公告核实，违背“不虚构确定值、取保守边界”的审计原则。',
      },
      {
        q: '快狸的优惠码 kl888 可以用于 ¥15 月付小包吗？',
        a: 'kl888 在库中标为 snapshot_recorded，具体门槛与抵扣率请在快狸官网结算框输入验证。',
      },
    ],
    references: [
      { label: '梯子库快狸 (#20) 规格档案', url: 'https://2027tiziku.blog/airports/kuaili/' },
      { label: '梯子库评测方法论与误差披露', url: 'https://2027tiziku.blog/methodology/' },
    ],
    relatedSlugs: [
      'kexin-sujie-bianyuan-kuaili-15-yuan-quartet',
      'tiziku-core-20-methodology-and-sha256-lock',
      'historical-copy-residue-and-price-drift-audit',
    ],
    relatedBrands: ['kuaili'],
    diagramId: 'TK-SVG-03',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-020',
    slug: 'lingdongyun-vs-muguangjiasu-20-yuan-and-70g-year',
    shelf: 'C1',
    title: '灵动云（#12）与暮光加速（#14）全周期对照：20元月付、70GB整年包与不限时包三选一',
    seoTitle: '灵动云(#12)与暮光加速(#14)全周期套餐对比：月付/70G年/买断包',
    seoDescription: '对比同为4档全周期结构的灵动云与暮光加速：20元入门月付、300GB中阶月付、70GB整年总量包及150GB不限时包全面优劣拆解。',
    primaryKeyword: '灵动云和暮光加速套餐对比',
    searchIntent: '品牌对比 / 周期决策',
    lead: '灵动云 (#12) 与暮光加速 (#14) 在产品设计上如同镜像兄弟：两家均把月付门槛设在 ¥20，均提供 300GB 月付进阶，也都同时包含核心库唯二的“70GB 整年总量包”与“150GB 不限时包”。两者的细微差异决定了谁更适合你。',
    principleSummary: '尽管四档模型高度相似，灵动云在月付入门容量（100GB vs 120GB）略低 20GB，但它在年付 70GB 包（¥99 vs ¥109）和 150GB 买断包（¥199 vs ¥219）以及 300GB 档（¥45 vs ¥49）上全线便宜 ¥4–¥20。',
    sections: [
      {
        heading: '四档内部全矩阵价格对比',
        paragraphs: [
          '1. 入门月付 ¥20：暮光加速给到 120GB（¥0.167/GB），灵动云为 100GB（¥0.200/GB），暮光在这一档领先。',
          '2. 300GB 月付进阶：灵动云标价 ¥45（¥0.150/GB），暮光加速 ¥49（¥0.163/GB）；3. 整年 70GB 总量包：灵动云 ¥99 对暮光 ¥109；4. 150GB 不限时买断：灵动云 ¥199 对暮光 ¥219。',
        ],
        bullets: [
          '线路协议差异：灵动云标为 IEPL + VLESS/Trojan 双协议；暮光加速标为 IPLC/BGP 专线 + VLESS。',
          '两家均属 no_coupon 直购区，标价直接比对即可。',
        ],
      },
      {
        heading: '四档跨周期内部性价比验证脚本',
        paragraphs: [
          '在同一个品牌内部对比不同周期，能清晰看出“入门月付”和“买断包”之间的资金效率关系。',
        ],
        codeBlock: {
          lang: 'javascript',
          title: '灵动云 vs 暮光加速 4 档交叉对比',
          code: `const pairs = [
  { tier: '入门月付(¥20)', ldy: 20/100, mg: 20/120 },
  { tier: '标准月付(300G)', ldy: 45/300, mg: 49/300 },
  { tier: '整年总量(70G)', ldy: 99/70, mg: 109/70 },
  { tier: '不限时(150G)', ldy: 199/150, mg: 219/150 },
];
pairs.forEach((p) => console.log(p.tier, '灵动云:', p.ldy.toFixed(3), '暮光:', p.mg.toFixed(3)));`,
        },
      },
      {
        heading: '三类周期该选哪一档',
        paragraphs: [
          '重度月度用家看 ¥20 入门优先试暮光 120GB，或看 300GB 优先试灵动云 ¥45；若买 150GB 不限时备线，灵动云便宜 ¥20 且多 Trojan 协议兼容性，综合更优；至于 70GB 整年包只适合极低月耗保活。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '买了两家任一的 300GB 月付后，若同时有少量老旧只支持 Trojan 的路由器需挂靠，暮光节点无法导入。',
      diagnosis: [
        '核对核心快照协议字段：暮光加速主要标注 VLESS，而灵动云标注 VLESS/Trojan 双兼容。',
        '遇老端协议受限时，选带 Trojan 兼容的灵动云或把旧路由器固件升级支持 VLESS 内核。',
      ],
    },
    riskAndRollback: {
      riskNote: '点击进入两家年付页面时，极易误点成“70GB 整年总量包”却按常规 60GB/月预期使用。',
      rollbackSteps: [
        '下单前核对订单规格名称是否含“全年 70GB”或“每月重置”。',
        '若只需百元轻量包且想要每月 60GB 充裕配额，改选 ¥96/年 monthly_reset 队列（如环球梯/闪跃）。',
      ],
    },
    faqs: [
      {
        q: '灵动云 150GB 不限时包支持 Trojan 节点吗？',
        a: '按核心品牌资料标注，灵动云支持 VLESS/Trojan 协议且全平台主流客户端兼容，具体可用节点列表以订阅下发为准。',
      },
      {
        q: '暮光加速的 IPLC/BGP 专线和灵动云 IEPL 谁延迟更低？',
        a: '由于各地三网运营商接入点与时段波动差异大且本站尚未采集真实延迟数据，请先购入 ¥20 单月版在本地环境验证。',
      },
    ],
    references: [
      { label: '梯子库灵动云 (#12) 档案', url: 'https://2027tiziku.blog/airports/lingdongyun/' },
      { label: '梯子库暮光加速 (#14) 档案', url: 'https://2027tiziku.blog/airports/muguangjiasu/' },
    ],
    relatedSlugs: [
      'annual-total-vs-monthly-reset-70gb-trap-audit',
      'lifetime-quota-six-brands-break-even-analysis',
      'yinxingren-feiv-tiziyun-langwang-non-coupon-audit',
    ],
    relatedBrands: ['lingdongyun', 'muguangjiasu'],
    diagramId: 'TK-SVG-02',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-021',
    slug: 'yinxingren-feiv-tiziyun-langwang-non-coupon-audit',
    shelf: 'C1',
    title: '无优惠码梯队真实性价比评估：隐形人、飞V、梯子云与浪网为什么不做码也值得看？',
    seoTitle: '无优惠码机场性价比评估：隐形人、飞V、梯子云与浪网直购评测',
    seoDescription: '打破唯优惠码论，直接基于原始透明标价分析隐形人(#10)、飞V(#11)、梯子云(#13)与浪网(#15)在大流量与买断包市场的竞争力。',
    primaryKeyword: '隐形人飞V梯子云浪网直购性价比',
    searchIntent: '商业调查 / 透明定价评估',
    lead: '许多用户在筛选机场时看到“无公开优惠码”就直接划走。但其实 #10 到 #15 这 6 家无码品牌反而普遍拥有全库最完整的 4 档产品线——从轻享月付、300GB–800GB 大包到不限时买断包一应俱全。',
    principleSummary: '“无优惠码”不等于“价格虚高”，只是采用所见即所得的固定标价（Flat Pricing），省去了先抬高标价再打 8 折、或者新老账号抢码失败的心理博弈。',
    sections: [
      {
        heading: '四家无码主力品牌产品树特色盘点',
        paragraphs: [
          '隐形人 (#10) 以 ¥24/144GB 站稳中端，并通过 ¥58/360GB、¥118/80GB 年付月重置和 ¥229/160GB 不限时包构建均衡防线；飞V (#11, 2022年老牌标签) 直接主攻 ¥45/380GB 与全库最大 ¥88/800GB 档。',
          '梯子云 (#13) 给出全库最低的不限时买断门槛（¥169/120GB）以及 ¥48/350GB；浪网 (#15) 则用 BGP 多线与专线出口承载 ¥62/400GB 与 ¥239/180GB 不限时包。',
        ],
        bullets: [
          '在全部 6 款不限时流量包中，100% 均产自这批无优惠码直购梯队。',
          '在全部 6 款 300GB 及以上月付大包中，有 5 款来自该无码梯队（飞V 2款、梯子云、浪网、隐形人）。',
        ],
      },
      {
        heading: '直购单 GB 与含码品牌基准价排序对比',
        paragraphs: [
          '跑一段纯原价排序即可发现：即便不含优惠码，飞V 800GB (¥0.110/GB) 与隐形人年付 (¥0.123/GB) 依然稳居全库单位成本第一梯队。',
        ],
        codeBlock: {
          lang: 'javascript',
          title: '无码梯队核心高配档单 GB 核对',
          code: `const flatPricing = [
  { name: '飞V 800GB', price: 88, gb: 800 },
  { name: '飞V 380GB', price: 45, gb: 380 },
  { name: '隐形人 年付80G/月', price: 118, gb: 960 },
  { name: '梯子云 350GB', price: 48, gb: 350 },
  { name: '浪网 400GB', price: 62, gb: 400 },
  { name: '隐形人 360GB', price: 58, gb: 360 },
];
flatPricing.forEach((f) => console.log(f.name, \`¥\${(f.price / f.gb).toFixed(3)}/GB\`));`,
        },
      },
      {
        heading: '什么时候无码直购反而更适合工程用户',
        paragraphs: [
          '当团队需要清晰财务预算、频繁续费不愿每次翻找当季最新折扣码，或者明确需要 350GB 以上大流量与一次性备用包时，直接按透明标价选择这一梯队反而效率最高。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '搜索这 6 家品牌优惠码时在第三方失效站点看到所谓“85 折通用码”，结果结账输入全提示无效。',
      diagnosis: [
        '第三方采集站常给所有机场默认套用过时模板文案或虚假返利码。',
        '以梯子库 coupons.json 为准，这 6 家当前明确属于 no_coupon 直购态，无需再花时间全网试错无效码。',
      ],
    },
    riskAndRollback: {
      riskNote: '直接高额下单 ¥229–¥239 不限时包虽省心，但若未试用过节点兼容性仍存前期适配风险。',
      rollbackSteps: [
        '先购入各家最低单月档（¥24–¥30）实测当地网络契合度。',
        '跑通后再决定是否购入 360GB/800GB 月付或 120GB–180GB 不限时备线包。',
      ],
    },
    faqs: [
      {
        q: '为什么梯子云等 6 家在老站没有优惠码，以后会有吗？',
        a: '若未来服务商官方发布正式优惠码且有核验凭据，梯子库会在后续版本审校后更新 coupons.json；在此之前严格保持 no_coupon 如实展示。',
      },
      {
        q: '飞V 标注成立于 2022 年，比其他 2024/2025 品牌老吗？',
        a: '在核心 providers.json 中飞V的 launchedYear 确为 2022，是核心 20 家中成立年份最早的记录。',
      },
    ],
    references: [
      { label: '梯子库优惠三态核验台账', url: 'https://2027tiziku.blog/coupons/' },
      { label: '梯子库飞V (#11) 规格档案', url: 'https://2027tiziku.blog/airports/feiv/' },
      { label: '梯子库隐形人 (#10) 档案', url: 'https://2027tiziku.blog/airports/yinxingren/' },
    ],
    relatedSlugs: [
      'high-traffic-25-30-tier-feiv-tiziyun-langwang',
      'lifetime-quota-six-brands-break-even-analysis',
      'coupon-three-state-evidence-and-amm-boundary',
    ],
    relatedBrands: ['yinxingren', 'feiv', 'tiziyun', 'langwang'],
    diagramId: 'TK-SVG-05',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-022',
    slug: 'raw-aff-24-records-dedup-and-exclusion-pool',
    shelf: 'C1',
    title: '为什么原始 24 条 AFF 清单最终只保留 20 家？重复记录清洗与排除观察池机制公开',
    seoTitle: '24条原始AFF清洗为20家：去重记录与3家非核心排除池说明',
    seoDescription: '透明披露核心数据清洗链：如何从原始24条aff-source记录识别出1条重复记录及3家非核心观察池品牌，并执行硬隔离门禁。',
    primaryKeyword: '核心20家机场排除名单溯源',
    searchIntent: '透明度 / 数据溯源',
    lead: '若你查看过梯子库上游快照中的 raw-aff-links.json，会注意到 totalRawRecords 显示为 24 条，而网站正式档案库却严格锁定 20 家。那消失的 4 条记录去哪儿了？这篇文章把数据清洗全过程摊开在桌面。',
    principleSummary: '数据清洗遵循“去重 → 主池与候选池隔离 → 禁录拦截”三步：从 24 条原始记录剔除 1 条极连云重复行得 23 家唯一候选，再把 3 家未进核心核定池的品牌隔离在正式库之外，最终锁定 20 家。',
    sections: [
      {
        heading: '第 7 条与第 15 条重复记录核查',
        paragraphs: [
          '在早期负责人确认的原始文本清单 aff-source.txt 中，第 07 项与第 15 项（标注“极连云（重复原始记录）”）指向同一条推广地址与优惠码 JLY888。',
          '为了不破坏原始文件的 SHA-256 追溯权，raw-aff-links.json 完整保留 24 条记录作为源头凭据，而在 aff-links.json 中去重合并为 1 条正式映射。',
        ],
        bullets: [
          '原始记录总数：24 条；去重后唯一候选数：23 家。',
          '3 家隔离非核心记录在构建门禁中作为 FORBIDDEN_NAMES 严格拦截，绝不混入正式推荐榜。',
        ],
      },
      {
        heading: 'raw-aff 与正式 aff 一致性校验命令',
        paragraphs: [
          '开发者或审计人员可通过读取两份核心 JSON 验证映射数量、去重结果与排除清单隔离状态。',
        ],
        codeBlock: {
          lang: 'javascript',
          title: '核对 raw-aff-links.json 与 aff-links.json 一致性',
          code: `import fs from 'node:fs';
const raw = JSON.parse(fs.readFileSync('src/data/core/raw-aff-links.json', 'utf8'));
const formal = JSON.parse(fs.readFileSync('src/data/core/aff-links.json', 'utf8'));
console.log('raw records:', raw.totalRawRecords, 'unique:', raw.uniqueCandidateBrandsCount);
console.log('formal locked count:', formal.officialBrandsAff.length);`,
        },
      },
      {
        heading: '为什么不把那 3 家观察池也顺便做成推荐页',
        paragraphs: [
          '因为那 3 家记录缺乏完整的套餐明细、协议清单与持续核验约定，强行凑数只会制造信息空壳页或诱发合规混淆，违背“宁缺毋滥、每页可审计”的建站准则。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '审计脚本执行 verify:data 时触发 Forbidden provider detected 异常中断。',
      diagnosis: [
        '检查是否在文章、FAQ 或提供商清单中意外写入了被隔离观察池名称或禁止出现的同行名称。',
        '定位具体行并清理隔离词，仅保留核心 20 家合法品牌标识。',
      ],
    },
    riskAndRollback: {
      riskNote: '混入未经核定的第三方渠道或重复记录会导致 /go/[brandId]/ 出现路由冲突或缺失套餐数据的空壳页面。',
      rollbackSteps: [
        '保持 raw-aff-links.json 只读归档，业务组件仅消费 aff-links.json 与 providers.json。',
        '每次改动后运行 npm run verify:data 校验全部 20 家 ID 与禁用词清单。',
      ],
    },
    faqs: [
      {
        q: '为什么不直接删掉 raw-aff-links.json 省得占空间？',
        a: '保留 raw-aff-links.json（27,412 字节）是完整数据溯源锁的一部分，证明 20 家正式库从上游 24 条原始文本演进而来的每一环都有据可查。',
      },
      {
        q: '如果以后闪跃更换了新的 AFF 链接怎么办？',
        a: '需走正式数据锁变更流程同步更新 providers.json、aff-links.json 与 sync-manifest.json 哈希，并在 changelog 公示变更日期。',
      },
    ],
    references: [
      { label: '梯子库评测方法论与数据锁', url: 'https://2027tiziku.blog/methodology/' },
      { label: '梯子库核心 20 家档案索引', url: 'https://2027tiziku.blog/airports/' },
    ],
    relatedSlugs: [
      'tiziku-core-20-methodology-and-sha256-lock',
      'historical-copy-residue-and-price-drift-audit',
      'jilian-99-entry-trojan-iplc-break-even',
    ],
    relatedBrands: ['jilian'],
    diagramId: 'TK-SVG-05',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-023',
    slug: 'dual-airport-ha-pairing-primary-plus-backup',
    shelf: 'C1',
    title: '一主一备双机场最佳拍档清单：IEPL 主力月付 + 不限时流量包预算拆分实操',
    seoTitle: '双机场一主一备组合方案：专线月付配不限时买断包预算表',
    seoDescription: '手把手搭建高可用双机场容灾组合：分别给出轻度、主力、重度研发三套异构配比及客户端 fallback 自动切换配置。',
    primaryKeyword: '双机场一主一备组合方案',
    searchIntent: '选型策略 / 高可用容灾',
    lead: '把鸡蛋全放进一个机场篮子里，最怕在关键演示、发版或海外会议当晚遇到单家入口波动。真正稳妥的跨境工程实践，是用可控预算搭建“一主一备”异构容灾方案。',
    principleSummary: '理想的双机场配对应当在“计费周期”与“线路协议”上形成错配：主力使用低单价月付或月重置年付承担 95% 流量，备线优先使用不限时流量包（仅作突发顶替）并错开入口路线。',
    sections: [
      {
        heading: '三档真实可用的双机场预算组合模型',
        paragraphs: [
          '1. 极简学生/轻量档：极连云 ¥9.9/60GB 月付（Trojan，做轻量主力）+ 可信云 ¥72/年（VLESS，折合 ¥6/月），月均总计不到 ¥16 即拥有 Trojan + VLESS 双核心容灾。',
          '2. 均衡开发/影音档：#1 环球梯 ¥19/120GB（或 #7 闪跃 ¥24/150GB）为主力，外加 #13 梯子云 ¥169/120GB 不限时包（按 24 个月备用分摊仅 ¥7/月），月均 ¥26–¥31 实现永不断档。',
          '3. 重度全栈档：#7 闪跃 ¥44/300GB（全 IPLC 1×）+ #11 飞V ¥45/380GB（或 ¥189/130GB 买断包），兼顾大容量容器拉取与原生 IP 研发。',
        ],
        bullets: [
          '主力与备线尽量分别挑选不同底层协议或不同骨干入口方向（如 IEPL 配 BGP 多线）。',
          '绝对不要在主备两家同时购买超长期大额年付。',
        ],
      },
      {
        heading: 'Mihomo 主备自动切换 (fallback) 配置模板',
        paragraphs: [
          '利用 Clash Verge Rev / Mihomo 的 fallback 策略组，可以在主力节点连续超时时自动切往备用机场，并在主力恢复后自动回切，最大限度节省备用不限时包流量。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: '主备异构防耗流 fallback 组配置',
          code: `proxy-groups:
  - name: "高可用出站"
    type: fallback
    proxies:
      - "主力-环球梯自动"
      - "备用-不限时节点"
    url: "https://www.gstatic.com/generate_204"
    interval: 180
    timeout: 2500`,
        },
      },
      {
        heading: '测试备线可用性的月度演练习惯',
        paragraphs: [
          '备线最忌讳买来半年一次不测，真需要应急时才发现订阅域名过期或本地规则没更新。建议每月 1 号手动点开备线测一次延迟与连通性并刷新其订阅文件。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '配置 fallback 自动故障转移后，备用不限时包的流量每隔几天还是会掉几百 MB。',
      diagnosis: [
        'interval 检查过于频繁（如每 10 秒探针一次）或在主力网络短暂抖动时即刻切过去了大下载长连接。',
        '把 interval 放宽至 180–300 秒，且对大流量下载组单独锁定主力节点而非自动切换组。',
      ],
    },
    riskAndRollback: {
      riskNote: '若使用外部公共订阅合并服务将两家订阅拼接在一个 URL 中，会放大订阅令牌集中泄露风险。',
      rollbackSteps: [
        '直接在客户端本地导入两个独立的 proxy-providers 配置，不经第三方公网聚合中转。',
        '若自动切换逻辑频繁抖动，将策略组 type 临时改为 select 手动切换主备。',
      ],
    },
    faqs: [
      {
        q: '一定要买两家不同的品牌才能叫双备份吗？',
        a: '是的，同一品牌内部的不同节点通常共享相同的账单认证面板与上游入口群，同一时间遇到面板维护或入口抖动时会同时失效。',
      },
      {
        q: '两份订阅加起来，每月健康检查 probe 会不会消耗很多流量？',
        a: '访问 generate_204 每次仅约数百字节，按 3 分钟间隔测速 1 个节点每天不到 1MB；但如果你的订阅里有 100 个节点且每 10 秒全量测速，一个月也会吃掉数 GB。',
      },
    ],
    references: [
      { label: '梯子库 20 家核心品牌档案库', url: 'https://2027tiziku.blog/airports/' },
      { label: 'Mihomo Fallback 策略组官方规范', url: 'https://wiki.metacubex.one/config/proxy-groups/fallback/' },
    ],
    relatedSlugs: [
      'huanqiuti-vs-shanyue-decision-matrix-for-builders',
      'lifetime-quota-six-brands-break-even-analysis',
      'mihomo-url-test-fallback-and-load-balance-groups',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian', 'tiziyun', 'feiv'],
    diagramId: 'TK-SVG-06',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-024',
    slug: 'monthly-burn-rate-calculator-for-4k-and-ai',
    shelf: 'C1',
    title: '你每月到底需要多少 GB？YouTube 4K、Docker 拉取与 AI 终端真实消耗实测估算模型',
    seoTitle: '梯子每月需要多少GB流量？YouTube 4K、Docker与AI终端用量估算',
    seoDescription: '建立分场景流量耗流模型（网页文字/YouTube 1080p与4K/Docker镜像/AI IDE问答），帮你精准匹配60GB至400GB对应档位不花冤枉钱。',
    primaryKeyword: '每月梯子流量多少GB够用',
    searchIntent: '需求测算 / 套餐容量规划',
    lead: '很多新手一上来就纠结该买 60GB、120GB 还是 300GB。流量买小了半月断粮，买大了月底白白清零。把日常数字活动拆解成可量化的小时/次数消耗模型，三分钟就能算出属于自己的真实配额需求。',
    principleSummary: '不同网络活动的吞吐量相差上百倍：纯文本网页与 AI CLI 问答每小时仅耗数 MB 至数十 MB，而连续播放 4K AV1/VP9 流媒体或拉取大型容器镜像每小时可消耗 3GB–10GB。',
    sections: [
      {
        heading: '四类典型用户的基准流量计算基准',
        paragraphs: [
          '1. 文本科研与 AI 编码用户（网页、GitHub 代码、Claude Code / Cursor 问答、邮件）：平均每天 2–3 小时，全月稳定在 15GB–45GB 之间；适合极连云 ¥9.9/60GB 或各类 ¥96/年（60GB/月）档。',
          '2. 混合开发与日常影音用户（日常工作 + 每天 1 小时 YouTube 1080p）：1080p 约 1.2–2GB/小时，叠加系统与依赖包，全月需 90GB–140GB；精准命中 ¥19/120GB（环球梯）、¥22/150GB（云界线）与 ¥24/150GB（闪跃闪动）。',
          '3. 重度 4K 流媒体与容器构建用户（每天 2 小时 4K 或高频 Docker Build）：4K 视频约 4.5–7GB/小时，全月轻松突破 250GB–400GB；需对标闪跃飞跃 300GB (¥44)、梯子云 350GB (¥48) 或飞V 380GB (¥45)。',
        ],
        bullets: [
          '务必把国内网盘、Steam 下载 CDN 与国内视频网站设为 DIRECT 直连，否则流量预估会完全失真。',
          '估算出的裸需求请额外乘以所用节点平均倍率（1× 无需放大，2× 节点需双倍预留）。',
        ],
      },
      {
        heading: '场景化月度配额估算公式',
        paragraphs: [
          '把你的每日视频时长、开发拉包次数与安全冗余系数（建议 1.2×）代入如下计算器，即可得出最匹配的套餐配额下限。',
        ],
        codeBlock: {
          lang: 'javascript',
          title: '个人月度代理流量需求测算模型',
          code: `function estimateMonthlyGb({ webHoursPerDay, video1080h, video4kh, devGbPerMonth, nodeMultiplier = 1 }) {
  const days = 30;
  const webGb = webHoursPerDay * 0.15 * days;
  const v1080Gb = video1080h * 1.6 * days;
  const v4kGb = video4kh * 5.5 * days;
  const rawGb = webGb + v1080Gb + v4kGb + devGbPerMonth;
  return Math.ceil(rawGb * nodeMultiplier * 1.2); // 含20%安全余量
}
console.log('科研/AI开发者:', estimateMonthlyGb({ webHoursPerDay: 3, video1080h: 0.3, video4kh: 0, devGbPerMonth: 15 }));
console.log('影音+开发主力:', estimateMonthlyGb({ webHoursPerDay: 2, video1080h: 1, video4kh: 0.5, devGbPerMonth: 25 }));`,
        },
      },
      {
        heading: '流量异常暴涨的三大隐形刺客',
        paragraphs: [
          '在日常统计之外，Windows 自动更新、iCloud 照片全量同步以及开着网页 4K 自动预加载挂机，常常在不经意间一天偷走 20GB。排查清楚这三项后，绝大多数个人用户 120GB–150GB 绰绰有余。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '平时只看图文和写代码，面板显示每晚自动掉流 5–10GB。',
      diagnosis: [
        '打开代理客户端的连接日志按传输字节数降序排序，定位占用最高的进程名与目标域名。',
        '常见真凶包括后台网盘、Docker 定时同步或误将局域网 NAS/BT 流量丢进代理端口。',
      ],
    },
    riskAndRollback: {
      riskNote: '仅按最低月份消耗买断小包年付后，一旦新项目开启容器或大模型本地下载需求就会立刻捉襟见肘。',
      rollbackSteps: [
        '头 3 个月先购买月付档摸清实际流量规律，保留客户端月统计截图。',
        '确定连续两月波动区间后，再对标匹配年付或高阶大包。',
      ],
    },
    faqs: [
      {
        q: 'AI 终端（如 Claude Code / Cursor / Codex）每月会消耗很多流量吗？',
        a: '纯上下文与源码对话属于高信息密度纯文本流量，即便重度全天编码，一个月纯 API 流量通常也仅消耗 2GB–8GB；真正耗流量的是拉取 Docker 镜像和模型权重。',
      },
      {
        q: '核心库里 150GB 左右的套餐目前有哪些选择？',
        a: '大佬云进阶 ¥25/150GB、云界线 ¥22/150GB、榴莲云 ¥24/140GB、闪跃闪动 ¥24/150GB、隐形人 ¥24/144GB 及飞V入微 ¥25/150GB。',
      },
    ],
    references: [
      { label: '梯子库 61 款套餐全景算价台', url: 'https://2027tiziku.blog/pricing/' },
      { label: '梯子库机场索引卡池', url: 'https://2027tiziku.blog/airports/' },
    ],
    relatedSlugs: [
      'mainstream-19-24-tier-six-brands-deep-compare',
      'heavy-developer-300gb-plus-selection-model',
      'steam-and-gaming-client-direct-vs-proxy-split',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'yunjixiexian', 'feiv'],
    diagramId: 'TK-SVG-03',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-025',
    slug: 'how-to-read-airport-reset-day-and-overage',
    shelf: 'C1',
    title: '账单日、自然月重置与半月购买折算：买机场前必须问清的 5 个流量清零规则',
    seoTitle: '机场流量重置日期规则：按账单日还是自然月1号清零详解',
    seoDescription: '解析机场面板常见的5种流量清零与到期机制，并给出直接解析Subscription-Userinfo响应头字节数与过期时间戳的实用脚本。',
    primaryKeyword: '机场流量重置周期按账单日还是自然月',
    searchIntent: '避坑教程 / 计费周期知识',
    lead: '如果你在每月 25 号下单买了一份月付套餐，到下个月 1 号流量会不会自动清零补满？或者到期前流量用超了该买重置包还是续费一个月？搞懂面板的重置日规则能直接避免半月买亏。',
    principleSummary: '主流机场面板在重置策略上通常分为“按购买日顺延 30 天（账单日重置）”与“固定每月 1 日重置”；客户端则是通过读取订阅 HTTP 响应头中的 Subscription-Userinfo 字段实时展示进度条。',
    sections: [
      {
        heading: '买前必看的 5 个计费重置关键点',
        paragraphs: [
          '第一，区分重置日与到期日：若 25 号购入月付，到期日是次月 25 号，此时如果面板走“每月 1 日重置”意味着你在 25–31 号这几天就能用一次完整月流量，1 号还能刷新满格；但若是“按账单日每 30 天重置”，则要等到次月 25 号才会清零。',
          '第二，流量重置包 vs 提前续费：当月配额提前用完时，部分面板允许单买“重置包”（仅清零本月已用流量，不延长套餐到期日），如果距离到期只剩 3 天，买重置包往往不如直接续订下一周期合算。',
        ],
        bullets: [
          '年度套餐虽一次付 12 个月，其内部流量依然按月清零（annual_total 例外）。',
          '当月剩余未用完的按月重置流量不累计到下个月。',
        ],
      },
      {
        heading: '用命令解析 Subscription-Userinfo 响应头',
        paragraphs: [
          'Clash Verge Rev 与 Shadowrocket 等软件顶部显示的已用流量与到期时间，均源于机场服务器下发的标准响应头。在命令行或脚本中可按如下逻辑精确解码。',
        ],
        codeBlock: {
          lang: 'javascript',
          title: 'Subscription-Userinfo 响应头解码器',
          code: `function parseSubUserInfo(headerValue) {
  const parts = Object.fromEntries(
    headerValue.split(';').map((s) => s.trim().split('=')).filter((p) => p.length === 2)
  );
  const toGb = (b) => (Number(b || 0) / 1024 ** 3).toFixed(2);
  return {
    usedGb: (Number(toGb(parts.upload)) + Number(toGb(parts.download))).toFixed(2),
    totalGb: toGb(parts.total),
    expireDate: parts.expire ? new Date(Number(parts.expire) * 1000).toISOString().slice(0, 10) : '不限时',
  };
}
console.log(parseSubUserInfo('upload=1073741824; download=5368709120; total=128849018880; expire=1798761600'));`,
        },
      },
      {
        heading: '防止到期断流与忘记重置检查习惯',
        paragraphs: [
          '注意部分面板会在“流量已用尽”和“套餐已到期”两种状态下同时让订阅接口返回空节点或报错；发现全部节点突然超时，先登录面板看一眼是否触发了提前超额限制。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '客户端显示的剩余流量和机场网页端控制台显示的数值差了好几个 GB。',
      diagnosis: [
        '客户端不会实时向机场拉取剩余流量，只有在手动或定时“更新订阅”时才刷新响应头缓存。',
        '先在客户端点一次手动更新订阅，仍不一致时以官网网页端实时账本为准。',
      ],
    },
    riskAndRollback: {
      riskNote: '若机场面板采用“按自然月 1 号重置但首次按完整 30 天计算”或存在特殊重置规则，盲目在月末买重置包可能第二天就被自然月周期清零重置浪费。',
      rollbackSteps: [
        '流量临近用完且距重置日小于 5 天时，先查看官网重置包说明或暂用备用不限时包过渡。',
        '不盲目在到期前重复叠加买两份同周期订单，先核对面板“覆盖/顺延”逻辑。',
      ],
    },
    faqs: [
      {
        q: '为什么有的订阅里 expire=0 或没有 expire 字段？',
        a: 'expire 为 0 或缺失通常对应一次性不限时流量包（lifetime_quota），表示该订阅没有时间到期截止日，直到 total 流量用完为止。',
      },
      {
        q: '每次更新订阅都会重新拉取最新节点和剩余流量吗？',
        a: '是的，标准 Clash/Mihomo 订阅每次 HTTP GET 都会同步拉取最新节点 YAML 以及最新的 Subscription-Userinfo 响应头。',
      },
    ],
    references: [
      { label: 'Mihomo 订阅信息头规范', url: 'https://wiki.metacubex.one/config/proxy-providers/' },
      { label: '梯子库 61 款套餐周期算价台', url: 'https://2027tiziku.blog/pricing/' },
    ],
    relatedSlugs: [
      'subscription-userinfo-header-parser-and-quota-alert',
      'annual-total-vs-monthly-reset-70gb-trap-audit',
      'monthly-burn-rate-calculator-for-4k-and-ai',
    ],
    relatedBrands: ['huanqiuti', 'shanyue'],
    diagramId: 'TK-SVG-02',
    updatedAt: '2026-12-10',
  },
];
