import type { FullArticleRecord } from '@/types/core';

export const BATCH_02_ARTICLES: FullArticleRecord[] = [
  {
    id: 'TK-026',
    slug: 'device-limit-vs-online-ip-limit-explained',
    shelf: 'C1',
    title: '不限设备数 ≠ 允许共享合租：并发连接数、在线 IP 风控与路由器单 IP 优势解析',
    seoTitle: '机场设备数限制与在线IP数区别：并发风控与路由器共享原理',
    seoDescription: '拆解机场后端如何统计在线设备与IP数，分析为何标称不限设备依然触发合租风控，以及使用软路由汇聚内网单IP的合规架构优势。',
    primaryKeyword: '机场设备数限制与在线IP数区别',
    searchIntent: '选型避坑 / 风控规则',
    lead: '看到“不限设备数”就和几位室友拼单合租，结果没两天账号直接被风控封停。原因在于代理面板限制的往往不是你装了几个客户端，而是同一时间窗口内的活跃出口 IP 数量与异常并发特征。',
    principleSummary: '服务端审计进程会在 60–300 秒滑动时间窗内统计同一用户 UUID 连接同一落地机的不同源公网 IP 数；当不同省份宽带或手机基站 IP 同时发起并发会话时，系统自动判定为违规多户共享。',
    sections: [
      {
        heading: '设备数限制、在线 IP 限制与并发连接数三概念区分',
        paragraphs: [
          '第一，“设备安装数”只取决于你手头有几台电脑和手机，机场通常并不统计你导入过多少次配置；第二，“在线 IP 限制”才是最核心的防合租闸门，比如只允许同时 3–5 个公网出口 IP 活跃；第三，“并发连接数”限制单账号同时打开的 TCP/UDP 会话总数，防止异常爬虫或 P2P 打满服务器句柄。',
          '在核心 20 家品牌的规范快照中，deviceLimitType 统一标注为「以官网实时并发规则为准」，购前务必确认该条款是否支持多端同步在线。',
        ],
        bullets: [
          '家里同一 Wi-Fi 下电脑和手机共用一个宽带公网出口 IP，在服务端眼里往往只计为 1 个在线 IP。',
          '手机切 5G 出门、家人用另一省宽带、公司用办公网，三个不同公网 IP 同时挂后台才会同时占用 3 个名额。',
        ],
      },
      {
        heading: '本地排查高并发与幽灵多 IP 占用脚本',
        paragraphs: [
          '如果自己只有一台电脑却频繁触发并发告警，往往是某些下载器或开发爬虫开启了数百个并发连接，或者开了多个客户端进程重复建立隧道。可通过统计本机发往代理端口的 ESTABLISHED 数量定位。',
        ],
        codeBlock: {
          lang: 'powershell',
          title: 'Windows 统计本地发往 7890 端口的活跃连接数',
          code: `Get-NetTCPConnection -RemotePort 7890 -State Established |
  Group-Object OwningProcess |
  ForEach-Object {
    $proc = Get-Process -Id $_.Name -ErrorAction SilentlyContinue
    [PSCustomObject]@{ PID = $_.Name; Process = $proc.ProcessName; Connections = $_.Count }
  } | Sort-Object Connections -Descending`,
        },
      },
      {
        heading: '路由器统一网关汇聚单 IP 的合规优势',
        paragraphs: [
          '在家庭场景中，把代理客户端跑在 OpenWrt 软路由或常开小主机上，全家手机、电视和笔记本全部通过内网路由汇聚从同一个家庭宽带 IP 出去，既符合单户使用范围，又避免多设备各自维护订阅和重复心跳。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '没有把订阅发给外人，但面板提示在线 IP 超限并临时踢掉部分节点连接。',
      diagnosis: [
        '检查是否同时在电脑、平板和手机开着“自动测速 / URL-Test”，或使用了双栈宽带导致同一个终端交替从 IPv4 和 IPv6 两个公网地址连机场入口。',
        '若机场对双栈各算一个 IP，可在本地客户端关闭代理入口的 IPv6 解析优先，或在路由器端收敛出口。',
      ],
    },
    riskAndRollback: {
      riskNote: '多人跨城市合租同一账号极易因同时在线 IP 分布异常直接触发服务商封号且不予退款。',
      rollbackSteps: [
        '若发现疑似他人盗用或跨城异地登录记录，立即前往官网后台重置订阅链接 Token 与 UUID。',
        '家庭或团队多人刚需请购买对应允许多 IP 的高阶档位，或由各自独立账号分别采购 ¥9.9–¥19 入门月付。',
      ],
    },
    faqs: [
      {
        q: '手机开着梯子在家里连 Wi-Fi，同时电脑也连同一个 Wi-Fi 开梯子，算 2 个在线 IP 吗？',
        a: '在 IPv4 家庭宽带 NAT 下，两台设备对外呈现同一个家用公网 IP，服务端通常仅识别为 1 个在线 IP；但若你同时开启移动数据分流或双栈 IPv6 公网前缀不同，可能被记作 2 个来源。',
      },
      {
        q: '为什么不建议把个人订阅链接直接贴到第三方在线测试平台？',
        a: '公共测速平台在跑分瞬间会使用全国各地十余个探针节点同时并发拉取你的订阅，极易被机场面板判定为大规模恶意共享并直接封禁账号。',
      },
    ],
    references: [
      { label: '梯子库 20 家核心品牌规格索引', url: 'https://2027tiziku.blog/airports/' },
      { label: 'Microsoft PowerShell Get-NetTCPConnection 文档', url: 'https://learn.microsoft.com/en-us/powershell/module/nettcpip/get-nettcpconnection' },
    ],
    relatedSlugs: [
      'multi-device-family-sharing-via-router-and-substore',
      'subscription-token-leakage-emergency-playbook',
      'dual-airport-ha-pairing-primary-plus-backup',
    ],
    relatedBrands: ['huanqiuti', 'shanyue'],
    diagramId: 'TK-SVG-06',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-027',
    slug: 'why-some-airports-drop-1x-rate-or-use-dynamic-rate',
    shelf: 'C1',
    title: '为什么廉价高倍率节点的真实成本可能比 1× 专线更贵？动态倍率背后的账本逻辑',
    seoTitle: '机场动态倍率成本陷阱：表面低价与真实单GB加权核算对比',
    seoDescription: '拆解机场动态倍率与分时段高倍率节点的真实扣费逻辑，以加权单 GB 模型对比看似低价的高倍率套餐与全节点 1× 倍率专线真实成本差异。',
    primaryKeyword: '机场节点动态倍率成本陷阱',
    searchIntent: '选型教育 / 成本分析',
    lead: '表面上看“¥15 买 200GB”比“¥24 买 150GB”便宜近一半，但如果前者把晚高峰可用节点全部设为 2× 甚至 3× 倍率，用户实际能用出来的流量可能还不到 80GB，真实每 GB 账单反而反超 1× 专线。',
    principleSummary: '多倍率混合订阅的有效总容量等于标称总量除以实际加权倍率（Weighted_Quota = Nominal_Quota / Σ(w_i × m_i)）；动态倍率则会在晚高峰拥堵窗口临时拉高倍率，进一步稀释名义流量。',
    sections: [
      {
        heading: '动态倍率与静态高倍率对预算的隐性侵蚀',
        paragraphs: [
          '在运营成本上，高倍率最常见于两条路径：一是为了吸引眼球把“月流量”写得极大但把热门地区标 2×–5×；二是普通节点白天 1×、晚间 20:00–23:00 切为动态 2× 以上。',
          '与此对照，闪跃 (#7) 在官方四档资料中显式承诺全节点 1× 倍率，意味着闪动 150GB (¥24) 无论白天还是晚高峰均按 1:1 扣除。账面上的 ¥0.160/GB 就是实打实的最终单价。',
        ],
        bullets: [
          '遇到 3× 倍率节点看 1 小时 4K 视频（约 5GB），面板实扣配额高达 15GB。',
          '动态倍率往往在节点名后不写死数字而改由面板定时任务调整，普通玩家极难在月内察觉。',
        ],
      },
      {
        heading: '多节点混用加权有效单价演算器',
        paragraphs: [
          '假设某月付 ¥18/200GB 套餐中，你有 30% 时间用 1× 冷门节点、50% 时间用 2× 主力专线、20% 时间用 3× 特殊解锁节点，实际加权平均倍率高达 1.9×，真实单价立刻跳至 ¥0.171/GB。',
        ],
        codeBlock: {
          lang: 'javascript',
          title: '混合倍率下真实加权单 GB 成本测算',
          code: `function weightedUnitCost(price, nominalGb, usageWeights) {
  // usageWeights: [{ share: 0.3, mult: 1 }, { share: 0.5, mult: 2 }, { share: 0.2, mult: 3 }]
  const avgMultiplier = usageWeights.reduce((s, u) => s + u.share * u.mult, 0);
  const effectiveGb = nominalGb / avgMultiplier;
  return {
    avgMultiplier: Number(avgMultiplier.toFixed(2)),
    effectiveGb: Number(effectiveGb.toFixed(1)),
    effectiveCostPerGb: Number((price / effectiveGb).toFixed(3)),
  };
}
console.log(weightedUnitCost(18, 200, [{ share: 0.3, mult: 1 }, { share: 0.5, mult: 2 }, { share: 0.2, mult: 3 }]));`,
        },
      },
      {
        heading: '购前如何一眼识别“名义大流量、实际高倍率”',
        paragraphs: [
          '下单一月试水后，查看订阅下发的全部节点后缀标签：如果香港、日本、新加坡、美国主力全部带 1.5x/2x/3x，只有南极或冷门直连才是 1x，那么做年度预算时必须直接按 2× 打折。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '订阅列表没有写倍率数字，但面板扣费总是比本机客户端流量统计快一倍。',
      diagnosis: [
        '在连续传输 100MB 单文件前后记录机场官网面板的精确剩余字节数，对比本机客户端统计值。',
        '若面板扣减接近 200MB–300MB，即说明该节点在服务端后台启用了未标明的高倍率系数。',
      ],
    },
    riskAndRollback: {
      riskNote: '把标称 200GB 高倍率套餐当成足额 200GB 来规划团队或 4K 视频消耗，必然导致月底提前断流并被迫高价买重置包。',
      rollbackSteps: [
        '在梯子库 /pricing/ 算价台切换至 2× 倍率视图重新评估候选品牌。',
        '长期主力优先选择明确全节点 1× 扣费或主流地区不加倍的套餐。',
      ],
    },
    faqs: [
      {
        q: '1× 倍率是不是意味着连接速度一定比 2× 节点慢？',
        a: '不是。倍率只反映服务端对不同成本线路的配额结算比例，许多全 IPLC 专线采用统一定价模型（如闪跃四档），直接按全节点 1× 核算。',
      },
      {
        q: '客户端里看到的“已用流量”包含节点的倍率吗？',
        a: 'Clash/Mihomo 本地流量统计面板只记录本机实际收发的字节数（1×）；只有刷新订阅头 Subscription-Userinfo 或登录官网才能看到乘以倍率后的面板扣减额。',
      },
    ],
    references: [
      { label: '梯子库 61 档单 GB 倍率算价台', url: 'https://2027tiziku.blog/pricing/' },
      { label: '梯子库闪跃 (#7) 1× 规格档案', url: 'https://2027tiziku.blog/airports/shanyue/' },
    ],
    relatedSlugs: [
      'node-multiplier-math-and-effective-gb-cost',
      'shanyue-rank7-four-plans-and-iplc-boundary',
      'sub-store-regex-filter-high-multiplier-nodes',
    ],
    relatedBrands: ['shanyue'],
    diagramId: 'TK-SVG-03',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-028',
    slug: 'dedicated-iplc-vs-iepl-vs-bgp-pricing-logic',
    shelf: 'C1',
    title: 'IPLC、IEPL 与 BGP 多线为什么定价差一倍？从跨海传输成本看懂机场套餐溢价',
    seoTitle: 'IPLC、IEPL与BGP中转成本解析：跨境专线机场定价差异真相',
    seoDescription: '基于核心20家品牌lineCategory统计与海底光缆采购经济学，拆解IPLC二层专线、IEPL以太专线与公网BGP中转的真实定价边界。',
    primaryKeyword: 'IPLC和IEPL专线成本差异',
    searchIntent: '技术经济学 / 线路科普',
    lead: '同样是 150GB 月付，有的普通公网直连只要几块钱，而标注 IEPL 或 IPLC 的核心品牌却集中在 ¥19–¥30。这中间的价差究竟交给了谁？答案藏在企业跨境传输端口与 BGP 清洗成本里。',
    principleSummary: '公网直连或低价 VPS 中转走公共互联网拥堵交换点，每 Mbps 成本极低但晚高峰丢包严重；IPLC/IEPL 属于租用运营商物理隔离的跨境二层电路，单位带宽采购成本高出一个数量级，直接决定套餐定价底线。',
    sections: [
      {
        heading: '核心 20 家机场线路分布与起步价格统计',
        paragraphs: [
          '统计梯子库 providers.json 全部 20 家核心品牌：其中 19 家标有 dedicated（包含 IEPL、IPLC、IPLC/IEPL 或 IPLC/BGP 混合专线架构），最低月付覆盖 ¥9.9 至 ¥25，中位数落在 ¥20 上下；仅浪网 (#15) 标注 BGP 多线/专线出口且最低月付为 ¥30。',
          '值得注意的是，IPLC（国际专线租用电路）传统面向点对点高可靠性传输，IEPL（国际以太网专线）以更灵活的以太网帧封装承载多业务，两者在机场实际工程中均体现为“境内入口机 → 跨境内网专线 → 境外落地机”结构。',
        ],
        bullets: [
          '公网直连机场极易在夜间受到国际出口骨干拥塞影响，即使百兆宽带也常出现视频卡顿。',
          '真正的 IEPL/IPLC 成本刚性决定了“¥10 买 1TB 真专线无限用”在商业账本上无法长期成立。',
        ],
      },
      {
        heading: '核心 20 家品牌线路类型分布实时聚合脚本',
        paragraphs: [
          '直接读取项目本地锁定的 providers.json，可定量验证 20 家核心机场在专线与 BGP 分类上的价格区间。',
        ],
        codeBlock: {
          lang: 'javascript',
          title: '统计 providers.json 线路架构与最低月付分布',
          code: `import fs from 'node:fs';
const providers = JSON.parse(fs.readFileSync('src/data/core/providers.json', 'utf8'));
const summary = {};
for (const p of providers) {
  const cat = p.lineCategory;
  summary[cat] = summary[cat] || { count: 0, prices: [] };
  summary[cat].count++;
  summary[cat].prices.push(p.minMonthlyPrice);
}
console.log(summary);`,
        },
      },
      {
        heading: '警惕把普通国内中转包装成真专线的营销话术',
        paragraphs: [
          '部分非核心低价服务商把“国内阿里云/腾讯云公网中转机”直接标榜为 IPLC。用户可通过观察夜间 21:00–23:00 的连续延迟抖动与重传率来反向检验其线路成色。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '购买了标榜 IEPL 专线的机场后，白天延迟 30ms 但晚上 21 点延迟跳到 200ms 且丢包。',
      diagnosis: [
        '优先排查“你家宽带 → 国内入口机”第一段是否发生跨网拥塞（如移动宽带连了电信单线入口）。',
        '若切换同机场不同省市入口后依然全线晚高峰剧烈抖动，则可能遭遇了出口超售或伪专线公网中转。',
      ],
    },
    riskAndRollback: {
      riskNote: '盲信“越贵一定是真专线”或“几块钱就能买 1TB IPLC”都会在体验或跑路风险上付出代价。',
      rollbackSteps: [
        '对照行业合理甜点价位（100GB–150GB 月付 ¥18–¥25），警惕明显违背带宽成本规律的年付终身特价。',
        '始终先购单月试用并对照家宽实际稳定度做取舍。',
      ],
    },
    faqs: [
      {
        q: 'IPLC 和 IEPL 对普通用户日常体感差异大吗？',
        a: '对终端使用者而言，两者只要底层不过度超售且境内入口匹配本地运营商，体感上均表现为极低的晚高峰抖动与高连通稳定性，区别主要在于底层运营商传输封装标准。',
      },
      {
        q: '为什么 BGP 多线接入对跨境体验同样重要？',
        a: '再好的跨海专线也需要用户在本地能顺畅连上国内入口服务器；BGP 多线入口能同时照顾电信、联通、移动用户就近不绕路接入。',
      },
    ],
    references: [
      { label: '梯子库核心 20 家机场档案库', url: 'https://2027tiziku.blog/airports/' },
      { label: 'PeeringDB 全球网络互联与自治域库', url: 'https://www.peeringdb.com/' },
    ],
    relatedSlugs: [
      'iepl-iplc-vs-bgp-transit-physical-routing',
      'cross-isp-peering-bottleneck-china-mobile-to-telecom',
      'full-61-plans-tier-distribution-and-sweet-spots',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'langwang'],
    diagramId: 'TK-SVG-03',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-029',
    slug: 'verify-official-mirror-and-anti-phishing-aff',
    shelf: 'C1',
    title: '防进假官网：如何核验机场最新发布页、AFF 跳转域名与一次性邮箱注册隔离',
    seoTitle: '辨别真假机场官网：防克隆钓鱼站、证书核验与邮箱隔离指南',
    seoDescription: '总结克隆钓鱼机场站常见伪装手法，提供openssl TLS证书检验命令、官网域名核对清单及注册邮箱与密码完全隔离安全方案。',
    primaryKeyword: '如何辨别真假机场官网防钓鱼',
    searchIntent: '安全避坑 / 注册规范',
    lead: '在搜索引擎里直接搜热门机场名字时，排在前几位的广告或高仿镜像域名往往暗藏克隆钓鱼站——界面一模一样，但你付完款后拿到的是假面板或被盗取登录凭据。建立核验习惯是资金与账号安全的第一道防线。',
    principleSummary: '克隆钓鱼站的核心破绽在于：域名拼写存在细微字符替换（Typo-squatting）、TLS 证书签发机构与注册周期极短、或要求下载安装来历不明的闭源客户端可执行文件。',
    sections: [
      {
        heading: '真假官网五项快速交叉校验法',
        paragraphs: [
          '第一，核对来源通道是否源自固定锁定的发布页或受信任记录（例如梯子库 /go/[brandId]/ 跳转映射源自经 SHA-256 校验的 aff-links.json）；第二，查看官网是否支持标准 Mihomo/Clash 通用订阅，凡是一进门就强迫下载 EXE/APK 安装包的站点风险极高。',
          '第三，严格执行邮箱隔离：绝对不要使用日常绑定银行、微信、支付宝或公司办公的邮箱直接注册机场。建议使用邮箱“+ 别名”或独立隔离邮箱专门用于账号登录。',
        ],
        bullets: [
          '每家机场使用独立随机 16 位以上密码，彻底杜绝撞库波及。',
          '关注机场官网发布页域名变化历史，切勿轻信社交平台私信发来的陌生短链。',
        ],
      },
      {
        heading: '命令行快速检查目标官网 TLS 证书有效期与 SAN',
        paragraphs: [
          '发现可疑新域名时，可在本地终端通过 OpenSSL 快速检查其证书主域名列表（SAN）与签发日期，突击新注册几天的陌生单域证书需加倍警惕。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '利用 openssl 检查目标站 TLS 证书信息',
          code: `echo | openssl s_client -servername example.com -connect example.com:443 2>/dev/null | \
  openssl x509 -noout -subject -issuer -dates -ext subjectAltName`,
        },
      },
      {
        heading: '梯子库 /go/ 中转安全披露边界',
        paragraphs: [
          '梯子库对核心 20 家品牌的推广链接统一经由带 rel="sponsored noopener noreferrer" 与 noindex 的 /go/[brandId]/ 页面清晰展示完整目标域名，绝不玩跳转黑盒。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '在搜索引擎点进某个自称某品牌“最新官网”的地址并注册后，发现登录无法识别老订单或页面弹出一堆无关弹窗广告。',
      diagnosis: [
        '很大概率进入了高仿克隆站或恶意采集站。',
        '立刻停止在该页面进行任何扫码支付，并通过密码管理器修改刚才误输入的同类密码。',
      ],
    },
    riskAndRollback: {
      riskNote: '若用常用主密码在假机场注册过一次，攻击者即可用同一套账号密码尝试撞库你的 GitHub、主邮箱或云服务控制台。',
      rollbackSteps: [
        '立即核查并更换所有使用了相同邮箱与密码组合的高价值互联网账户，开启 2FA 双重验证。',
        '清空浏览器在该钓鱼域名下保存的自动填充与 Cookie 数据。',
      ],
    },
    faqs: [
      {
        q: '为什么很多机场的官方域名隔几个月就会换一次前缀？',
        a: '由于部分旧域名在国内局部运营商容易遭遇 DNS 污染或 HTTP SNI 阻断，正规服务商常会准备多个备用镜像域名或发布页确保老用户登录面板更新订阅。',
      },
      {
        q: '用临时一次性邮箱注册机场有什么缺点吗？',
        a: '有很大缺点：忘记密码或换新域名需要收验证码找回时，公共临时邮箱已失效或被他人重复查看会导致账户永久丢失。推荐使用自己可控的独立别名邮箱。',
      },
    ],
    references: [
      { label: '梯子库外链安全披露说明', url: 'https://2027tiziku.blog/disclaimer/' },
      { label: 'OpenSSL x509 官方命令行手册', url: 'https://www.openssl.org/docs/manmaster/man1/openssl-x509.html' },
    ],
    relatedSlugs: [
      'airport-account-password-and-email-compartmentalization',
      'verify-client-github-release-sha256-and-sigstore',
      'airport-exit-scam-warning-signs-and-stop-loss',
    ],
    relatedBrands: ['huanqiuti', 'shanyue'],
    diagramId: 'TK-SVG-05',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-030',
    slug: 'pre-purchase-trial-protocol-and-speed-test-pitfalls',
    shelf: 'C1',
    title: '为什么别人测速跑满千兆你却卡顿？买前短周期试线与晚高峰本地化验证清单',
    seoTitle: '机场晚高峰稳定性自测教程：破除TCPing假延迟与本地化验线清单',
    seoDescription: '解释三网与地区差异导致测速无法直接照搬的原因，提供curl TTFB连续采样命令与20:00–23:00真实晚高峰五步验证方法。',
    primaryKeyword: '机场晚高峰怎么自己测试稳定性',
    searchIntent: '选型实操 / 测试方法论',
    lead: '评测区里常常能看到某个节点跑满 800Mbps 的测速图，可你自己买回来晚上九点连 YouTube 1080p 都转圈。这不是别人一定造假，而是单次峰值跑分与跨省三网真实晚高峰连续稳定性完全是两回事。',
    principleSummary: '机场体验受“本地运营商（电信/联通/移动）× 所在省份国际出口 × 晚高峰 20:00–23:00 并发波峰”三维耦合决定，任何脱离自身物理网络的静态跑分都不具备 100% 迁移价值。',
    sections: [
      {
        heading: '测速图里的三大常见认知陷阱',
        paragraphs: [
          '第一，单点突发测速陷阱：凌晨三点或使用服务器机房千兆 BGP 测出的跑分极高，但并不反映晚高峰家用宽带的拥堵程度；第二，TCPing 假低延迟：只测到了“本地 → 国内入口机”的 25ms，却没反映出“入口 → 境外落地”之间是否在丢包。',
          '第三，仅用单线程测极速不如测连续 30 次小包建连的 P95 抖动与 TTFB（首字节响应时间），后者才是决定网页秒开、Claude 流式输出和视频不缓冲的核心。',
        ],
        bullets: [
          '试线时间必须卡在工作日晚间 20:30–22:30 这一最严苛窗口。',
          '重点观察香港、新加坡、日本、美国至少 3 个区域节点的表现，避免单节点故障误判全盘。',
        ],
      },
      {
        heading: '通过本地代理连续采样 TTFB 稳定性脚本',
        paragraphs: [
          '购入最低月付档后，可在晚高峰打开代理在终端执行连续 10 次带时间拆解的 curl 探测，一眼看出延迟抖动是否平稳。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '晚高峰连续 10 次经代理测真实海外 TTFB 耗时',
          code: `for i in $(seq 1 10); do
  curl -s -o /dev/null -x http://127.0.0.1:7890 \
    -w "run#$i code:%{http_code} connect:%{time_connect}s tls:%{time_appconnect}s ttfb:%{time_starttransfer}s\n" \
    https://www.gstatic.com/generate_204
  sleep 1
done`,
        },
      },
      {
        heading: '五步短周期试线自查打分表',
        paragraphs: [
          '分别检查：1. 晚高峰 1080p/4K 起播等待时间（是否 < 2 秒）；2. 连续 SSH/终端连接 15 分钟是否意外断线；3. 目标 AI 或开发依赖下载速度；4. 备用地区节点切换成功率；5. 订阅刷新响应是否流畅。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '测试时发现只有某一个节点极慢，切换同一机场另外同地区编号节点立刻恢复满速。',
      diagnosis: [
        '单个编号节点可能正在被同服其他大户压满带宽或遭受临时波动。',
        '将客户端从固定死某节点改为针对同区域（如 HK/SG）的 url-test 策略组并设置合理 tolerance 容差。',
      ],
    },
    riskAndRollback: {
      riskNote: '仅凭白天试了十分钟“秒开网页”就直接补差价买下两年或三年长期套餐，是最容易翻车的决策习惯。',
      rollbackSteps: [
        '新购一律锁定最低月付试水周期至少连续观察 7–14 天。',
        '任何阶段发现晚高峰达不到预期，及时在次月更换候补列表而无沉没负担。',
      ],
    },
    faqs: [
      {
        q: '为什么梯子库不帮我们测好 20 家机场的速率直接打分排名？',
        a: '因为单一城市单一宽带测出来的数值无法代表全国电信、联通、移动所有用户；梯子库在当前基线如实将动态测速标为待核实，鼓励并教用户用最低月付在本地宽带独立验证。',
      },
      {
        q: '测速用 Speedtest 网页准还是看油管统计信息准？',
        a: '看实际应用最准：Speedtest 多线程测速有时会触发节点临时 QoS 或仅反映单节点突发带宽，而连续 curl TTFB 与播放器 Buffer 状态更贴近真实体感。',
      },
    ],
    references: [
      { label: 'curl --write-out 官方指标手册', url: 'https://curl.se/docs/manpage.html' },
      { label: '梯子库评测方法论与误差披露', url: 'https://2027tiziku.blog/methodology/' },
    ],
    relatedSlugs: [
      'icmp-ping-vs-tcp-handshake-vs-http-url-test',
      'curl-write-out-and-trace-time-latency-profiling',
      'youtube-4k-buffering-and-video-nerd-stats-debug',
    ],
    relatedBrands: ['huanqiuti', 'shanyue'],
    diagramId: 'TK-SVG-03',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-031',
    slug: 'native-ip-vs-broadcast-ip-for-ai-and-streaming',
    shelf: 'C1',
    title: '原生 IP 与广播 IP 的商业真相：为什么解锁 ChatGPT、Claude 与 TikTok 如此看重落地质量？',
    seoTitle: '机场原生IP与广播IP区别：ChatGPT/Claude/TikTok解锁核心影响',
    seoDescription: '解析原生IP、ISP家宽与机房广播IP在Whois归属地、ASN类型及风控库信誉分上的差异，并提供命令行查询出口IP属性的验证方法。',
    primaryKeyword: '机场原生IP和广播IP区别',
    searchIntent: '选型要点 / AI与流媒体',
    lead: '用海外节点打开 ChatGPT 时频频弹人机验证、上 Claude 刚发两句就 403、看 TikTok 却总是黑屏零播放。许多用户以为是软件没设好，其实核心卡在机场落地出口使用的 IP 类型：原生 IP 与机房广播 IP 待遇截然不同。',
    principleSummary: '原生 IP（Native IP）指 IP 段的 Whois 注册归属国家与物理服务器所在机房及 ASN 注册地完全一致，且多属于当地 ISP 宽带/纯净商宽序列；广播 IP 则是跨国租借 IP 段并在异地机房通过 BGP 宣告广播，常被风控库标为高风险代理或地区错配。',
    sections: [
      {
        heading: '三类常见落地 IP 商业成色与风控等级',
        paragraphs: [
          '1. 纯净 ISP / 家宽级原生 IP：ASN 归属当地主流消费或商宽运营商，受流媒体（Netflix 非自制剧、Disney+、TikTok）与 Anthropic/OpenAI 风控系统信任度最高。',
          '2. 普通机房原生 IP：虽然地区一致，但 ASN 明确标记为 Hosting（数据中心，如 DigitalOcean/Vultr 等）。若共享人数过多，依然容易触发 Cloudflare Turnstile 人机验证循环。',
          '3. 异地广播 IP：例如把原本注册在欧美或非洲的 IP 段广播到香港或新加坡机房，极易出现“连的是新加坡节点，Google 却把你定位到欧洲甚至被 AI 拒绝服务”。',
        ],
        bullets: [
          '核心 20 家中，闪跃 (#7) 在官方资料中明确标注月付闪动与飞跃档提供原生 IP 解锁主流流媒体及 ChatGPT、TikTok。',
          '需注意：即使原生 IP，任何机场仍严禁使用极端高并发共享或频繁跳地区登录 AI 账号。',
        ],
      },
      {
        heading: '一行命令行自测当前出口 IP 归属与 ASN 类型',
        paragraphs: [
          '开启代理后，直接通过终端请求公开 IP 信息接口，确认返回的 country、org（ASN 名称）是否符合预期地区且未出现严重地域漂移。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '核查代理出口 IP 国家、城市与 ASN 归属',
          code: `curl -s -x http://127.0.0.1:7890 https://ipinfo.io/json | \
  node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8')); console.log({ip:d.ip, country:d.country, region:d.region, org:d.org})"`,
        },
      },
      {
        heading: '配合客户端“地区分流锁定”降低 AI 封号率',
        paragraphs: [
          '不要让 AI 流量随着自动测速在香港、台湾、美国、日本之间来回跳转。尤其是香港地区节点通常不在 Claude 与 Gemini 官方支持列表中，必须把 AI 相关域名固定指向美/日/新/台稳定节点。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '节点名字写着“美国原生”，但打开某 AI 网站仍显示当前地区不支持。',
      diagnosis: [
        '使用上方命令行核实真实出口 IP 的国家代码，检查该落地是否属于跨国广播 IP 或某家数据中心被上游数据库误判地区。',
        '同时检查本地浏览器是否开启了残留的境内语言时区定位，或开启匿名无痕窗口清除旧区域 Cookie 后重试。',
      ],
    },
    riskAndRollback: {
      riskNote: '把机场自用公共节点用于批量注册账号或高频率并发爬取，会迅速拉黑整段落地 IP 的信誉分，连累其他正常用户。',
      rollbackSteps: [
        '若某个常用节点突然频弹验证，切往冷门高序号节点或启用独立落地链式代理 (dialer-proxy)。',
        '始终遵守单一固定地区登录重要海外 AI 账号，避免短时间内跨国切换。',
      ],
    },
    faqs: [
      {
        q: '是不是所有机场的香港节点都不能用 ChatGPT 和 Claude？',
        a: '主流官方 AI 服务均明确限制香港 IP 直连访问；部分机场通过后端 DNS 解锁或落地分流将 AI 域名透明二次转发到美国/新加坡出口，但稳定度与风控率仍建议优先手动切到美/日/新/台节点。',
      },
      {
        q: '普通看网页和拉 GitHub 代码需要追求原生 IP 吗？',
        a: '完全不需要。GitHub、Docker、文档站与普通网页浏览对原生 IP 无特殊要求，普通纯净机房专线即可胜任。',
      },
    ],
    references: [
      { label: '梯子库闪跃 (#7) 原生 IP 档位档案', url: 'https://2027tiziku.blog/airports/shanyue/' },
      { label: 'Hurricane Electric BGP 自治域查询', url: 'https://bgp.he.net/' },
      { label: 'Google AI Studio 官方支持地区列表', url: 'https://ai.google.dev/available_regions' },
    ],
    relatedSlugs: [
      'claude-code-cli-proxy-and-clean-ip-stability',
      'gemini-cli-and-google-ai-studio-region-routing',
      'custom-dialer-proxy-chaining-landing-ip',
    ],
    relatedBrands: ['shanyue', 'huanqiuti'],
    diagramId: 'TK-SVG-04',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-032',
    slug: 'student-and-light-user-under-100-yuan-annual-guide',
    shelf: 'C1',
    title: '全年预算控制在 ¥100 以内：学生与轻量查资料用户的包年 vs 买断流量最优路径',
    seoTitle: '百元以内全年稳定梯子攻略：学生轻量查资料年付vs月付对比',
    seoDescription: '针对全年预算不超过100元的轻量学术与查资料用户，对比按学期9个月月付、百元月重置年付(¥72-¥96)及70GB整年总量包的真实总账。',
    primaryKeyword: '百元以内全年稳定梯子怎么选',
    searchIntent: '人群推荐 / 低成本方案',
    lead: '如果你是高校学生或日常仅需要查文献、刷 GitHub、收发邮件与偶尔问 AI，其实全年预算完全可以牢牢压在 ¥100 元以内。关键在于算清“按学期按需月付”和“月重置百元年付”两本账。',
    principleSummary: '轻量用户的典型月消耗仅 15GB–45GB；在 ¥100 全年天花板内，应当优先锁定 monthly_reset 年付包（¥72–¥96），或者按在校 8–9 个月活跃期分月续订 ¥9.9 极连云，避开仅 70GB 全年的局限。',
    sections: [
      {
        heading: '四套 ¥100 内全年可行方案账目明细',
        paragraphs: [
          '方案 A（最低总支出年付）：可信云 (#17) ¥72/年，每月重置 60GB，全年总支出仅 ¥72（折合 ¥6/月），还剩 ¥28 预算冗余。',
          '方案 B（主力大牌入门年付）：#1 环球梯、#2 大佬云、#3 云界线、#4 神行加速、#5 榴莲云、#6 闪电鼠、#7 闪跃均提供 ¥96/年（每月 60GB，折合 ¥8/月），刚好卡在百元红线内。方案 C（¥89 年付区）：光速云 60GB/月 (¥89) 与速界 70GB/月 (¥89)。方案 D（按需机动）：极连云 ¥9.9/60GB 月付，寒暑假停用 3 个月，其余 9 个月共花 ¥89.1，且零跨年风险。',
        ],
        bullets: [
          '注意避开把灵动云 ¥99/70GB 当成每月 70GB，其全年总量只有 70GB。',
          '学生党在高校宿舍往往面临校园网认证和 UDP 限制，优先选择兼容 VLESS/Trojan 443 端口的品牌。',
        ],
      },
      {
        heading: '在校 9 个月分月付 vs 12 个月包年财务对照脚本',
        paragraphs: [
          '对比“每年只用 9 个月极连云”与“全年包年 ¥72–¥96”的支出差异，帮助控制试错风险。',
        ],
        codeBlock: {
          lang: 'javascript',
          title: '百元以内方案全年总账与可用总流量对比',
          code: `const plansUnder100 = [
  { name: '可信云年付(60G/月)', totalCost: 72, totalGb: 720, lockMonths: 12 },
  { name: '速界年付(70G/月)', totalCost: 89, totalGb: 840, lockMonths: 12 },
  { name: '极连云9个月按需(60G/月)', totalCost: 9.9 * 9, totalGb: 540, lockMonths: 1 },
  { name: '环球梯/闪跃年付(60G/月)', totalCost: 96, totalGb: 720, lockMonths: 12 },
];
console.table(plansUnder100);`,
        },
      },
      {
        heading: '省流量的两项学术客户端技巧',
        paragraphs: [
          '一是在 Zotero / Obsidian 规则中直连国内镜像源，二是在浏览器屏蔽 YouTube 自动 4K 高清预载（改默认 720p/1080p），每月 60GB 足以轻松覆盖全天候学习研究。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '在校园网环境下导入百元年付订阅后发现部分节点全部超时，回手机 5G 热点却秒连。',
      diagnosis: [
        '高校校园网核心路由器常封禁非标准高端口或严格限制 UDP 出站。',
        '在节点列表挑选端口为 443 且采用 TCP/VLESS/Trojan 传输的节点，关闭 Hysteria 2 等纯 UDP 协议组。',
      ],
    },
    riskAndRollback: {
      riskNote: '学生生活费有限，一次性直接买 ¥96 年付若不幸遇到校园网屏蔽，整年无法退费。',
      rollbackSteps: [
        '开学第一周先花 ¥9.9–¥19 买 1 个月在宿舍校园网和图书馆 Wi-Fi 下做完测试。',
        '确认校园网稳定放行后，次月再转入 ¥72–¥96 年付包。',
      ],
    },
    faqs: [
      {
        q: '百元以内能不能买到不限时流量包？',
        a: '核心库 6 款不限时流量包最低门槛是梯子云 ¥169/120GB，暂无 ¥100 以内的不限时买断档；百元预算内最优解仍为月重置年付或极连云按需月付。',
      },
      {
        q: '每月 60GB 够用文献检索和 GitHub 吗？',
        a: '非常充裕。文献 PDF 与代码仓库克隆每次仅数 MB 到数十 MB，除非每天重度刷高清长视频，否则 60GB 很难用完。',
      },
    ],
    references: [
      { label: '梯子库 61 款套餐算价台', url: 'https://2027tiziku.blog/pricing/' },
      { label: '梯子库极连云 (#8) 档案', url: 'https://2027tiziku.blog/airports/jilian/' },
      { label: '梯子库可信云 (#17) 档案', url: 'https://2027tiziku.blog/airports/kexin/' },
    ],
    relatedSlugs: [
      'annual-96-yuan-club-four-brands-comparison',
      'jilian-99-entry-trojan-iplc-break-even',
      'obsidian-zotero-and-academic-sync-proxy-rules',
    ],
    relatedBrands: ['kexin', 'sujie', 'jilian', 'huanqiuti', 'shanyue'],
    diagramId: 'TK-SVG-02',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-033',
    slug: 'heavy-developer-300gb-plus-selection-model',
    shelf: 'C1',
    title: '重度开发者与媒体工作室（300GB+/月）怎么选？闪跃飞跃、隐形人黄金与飞V高端档拆解',
    seoTitle: '300GB以上大流量机场对比：闪跃飞跃、隐形人黄金、飞V、梯子云',
    seoDescription: '横向对比核心库 300GB 至 800GB 月付高配档位（闪跃飞跃、隐形人黄金、飞V与梯子云），按单GB成本排序并给出工作室主备容灾拆解。',
    primaryKeyword: '每月300GB以上大流量机场对比',
    searchIntent: '人群推荐 / 高配套餐',
    lead: '面向频繁构建海外 Docker 镜像、训练拉取 HuggingFace 权重、或者需要全天处理 4K 素材的媒体工作室，100GB 小包完全不够看。梯子库核心 61 档套餐中共有 6 款月付容量跨过 300GB 门槛，最高直达 800GB。',
    principleSummary: '进入 300GB+ 梯队后，选择重点不再是最低起步价，而是单 GB 规模效益（¥0.110–¥0.163/GB）、全 1× 倍率透明性（避免高峰被 2× 砍半）以及专线稳定性。',
    sections: [
      {
        heading: '6 款 300GB+ 高配月付档单 GB 排序榜',
        paragraphs: [
          '核心库 300GB 以上月付按单 GB 从低到高依次为：1. 飞V高端 800GB（¥88，¥0.110/GB）；2. 飞V进阶 380GB（¥45，¥0.118/GB）；3. 梯子云中阶 350GB（¥48，¥0.137/GB）；4. 闪跃飞跃 300GB（¥44，¥0.147/GB，全 IPLC 1× + 原生 IP）；5. 灵动云进阶 300GB（¥45，¥0.150/GB）；6. 浪网进阶 400GB（¥62，¥0.155/GB）；7. 隐形人黄金 360GB（¥58，¥0.161/GB）；8. 暮光加速标准 300GB（¥49，¥0.163/GB）。',
          '注：实际共有 8 款 300GB+ 档位覆盖 7 个品牌（飞V 占据其中 2 档），覆盖面非常充足。',
        ],
        bullets: [
          '单 GB 最省钱：飞V 800GB (¥0.110/GB) 与 飞V 380GB (¥0.118/GB)。',
          '兼顾 1× 全 IPLC 与 AI 原生 IP 解锁：闪跃飞跃 (Leap) 300GB (¥44)。',
        ],
      },
      {
        heading: 'Docker / 模型重度用户的“容灾拆分架构”',
        paragraphs: [
          '与其把所有鸡蛋押在单个 800GB 账号上，工作室更聪明的做法是“路由分流双持”：大容器拉取和视频素材同步走飞V ¥45/380GB，而交互式 SSH、Claude Code / Cursor 研发与客户会议走闪跃 ¥24/¥44 全 IPLC 原生 IP，互不挤占隧道缓冲区。',
        ],
        codeBlock: {
          lang: 'javascript',
          title: '全库 >=300GB 档位自动提取与单价排榜',
          code: `import fs from 'node:fs';
const plans = JSON.parse(fs.readFileSync('src/data/core/plans.json', 'utf8'));
const bigPlans = plans
  .filter((p) => p.period === 'month' && p.dataGb >= 300)
  .map((p) => ({ id: p.id, price: p.price, gb: p.dataGb, perGb: Number((p.price / p.dataGb).toFixed(3)) }))
  .sort((a, b) => a.perGb - b.perGb);
console.table(bigPlans);`,
        },
      },
      {
        heading: '警惕部分开发工具后台重复拉取造成配额空转',
        paragraphs: [
          '配置本地 Docker Registry Mirror 缓存或 pnpm store 共享目录，并做好 NO_PROXY 排除局域网地址，往往能让 300GB 月配额省下三分之一的重复消耗。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '拉取几十 GB 权重文件时速度突然掉到 1MB/s 或断连，重连后又恢复高速。',
      diagnosis: [
        '单条长连接持续满速跑吞吐可能触发中转出口或落地机单流限速保护。',
        '使用支持多段断点续传或合理限制并发线程数 (aria2c -x 4 / huggingface-cli resume) 的工具，避免单流打死。',
      ],
    },
    riskAndRollback: {
      riskNote: '工作室多台机器若各自直接导入大流量账号，容易在高峰同时发起大下载触发并发 IP 或异常流量风控。',
      rollbackSteps: [
        '把工作室主网关统一架设在局域网软路由或专用构建宿主机，集中控制并发与路由分流。',
        '将生产 AI 接口与下载容器拆分到不同策略组或不同品牌备线。',
      ],
    },
    faqs: [
      {
        q: '为什么飞V ¥45/380GB 比闪跃 ¥44/300GB 便宜，该如何取舍？',
        a: '飞V 380GB 主打大容量性价比（IEPL/BGP 混合），而闪跃飞跃 300GB 明确标注全 IPLC 1× 倍率与原生 IP 解锁；大下载看重吞吐成本选飞V，兼顾 AI/流媒体原生解锁选闪跃。',
      },
      {
        q: '如果一个月需要 1TB 以上流量，买两份 800GB 还是用别的方式？',
        a: '1TB 以上超重度流量需确认服务商是否允许大带宽商用，必要时采用双品牌分流叠加，并先核查能否将部分公共开源镜像切换至合法国内镜像缓存减轻跨境带宽压力。',
      },
    ],
    references: [
      { label: '梯子库 61 档单 GB 算价台', url: 'https://2027tiziku.blog/pricing/' },
      { label: '梯子库飞V (#11) 规格档案', url: 'https://2027tiziku.blog/airports/feiv/' },
      { label: '梯子库闪跃 (#7) 规格档案', url: 'https://2027tiziku.blog/airports/shanyue/' },
    ],
    relatedSlugs: [
      'high-traffic-25-30-tier-feiv-tiziyun-langwang',
      'docker-daemon-pull-vs-buildkit-container-proxy',
      'python-uv-pip-conda-huggingface-download-proxy',
    ],
    relatedBrands: ['feiv', 'shanyue', 'tiziyun', 'lingdongyun', 'langwang', 'yinxingren', 'muguangjiasu'],
    diagramId: 'TK-SVG-04',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-034',
    slug: 'proprietary-client-only-airports-vs-open-standard',
    shelf: 'C1',
    title: '专有客户端 vs 通用订阅：为什么工程用户应优先选择支持 Mihomo / sing-box 标准订阅的机场？',
    seoTitle: '机场专有客户端与通用开源订阅对比：为什么工程用户避开闭源端',
    seoDescription: '对比只允许自家闭源客户端的机场与支持Mihomo/sing-box通用订阅的核心品牌在透明分流、终端CLI接管、软路由同步与隐私安全上的本质差距。',
    primaryKeyword: '机场自研客户端和通用订阅区别',
    searchIntent: '选型原则 / 客户端生态',
    lead: '不少商家宣传“零配置一键安装自家专属客户端”，看似省去折腾，但对于开发者、软路由玩家及隐私敏感用户而言，不支持通用开源订阅的闭源白牌客户端往往意味着失去分流掌控权与系统级审计能力。',
    principleSummary: '通用开源协议生态（Mihomo / sing-box / Xray）将“节点接入凭据”与“路由规则策略”解耦：用户拥有明文可读的规则控制权、全平台一致体验以及独立 GitHub 源码校验保障。',
    sections: [
      {
        heading: '闭源一键端与开源通用端的五大工程鸿沟',
        paragraphs: [
          '第一，无法部署进 OpenWrt 软路由或 headless Linux 服务器，Docker 构建和 SSH 隧道几乎无法使用；第二，缺乏精细化规则覆写（如自定义把公司内网段、Docker、Steam CDN 或特定 AI 域名拆分进独立策略组）。',
          '第三，安全可信度差异：开源端（如 Clash Verge Rev、v2rayN、sing-box）源码公开且可通过 SHA-256 校对构建产物；而闭源魔改客户端你无法得知它在后台是否劫持 DNS、收集浏览历史或自带冗余遥测模块。',
        ],
        bullets: [
          '核心 20 家品牌在 providers.json 中全部标注为「全平台主流客户端兼容」，无强制锁死闭源端限制。',
          '通用订阅支持 Clash YAML、Base64 节点列表及 sing-box JSON 等跨客户端标准导入。',
        ],
      },
      {
        heading: '标准 Clash 订阅结构兼容性速查清单',
        paragraphs: [
          '当你拿到一条机场通用订阅 URL 时，可通过加挂 Clash UA 在终端拉取前 30 行结构核实其是否为规范的 proxies + proxy-groups 标准配置。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '以 Clash Verge UA 安全检测标准订阅格式头（脱敏）',
          code: `curl -sSL -A "clash-verge/v2.0" "YOUR_SUBSCRIPTION_URL" | head -n 25
# 正常应见 mixed-port / proxies: / - name: / type: vless|trojan|ss 等规范 YAML 键`,
        },
      },
      {
        heading: '小白用户如何无痛上手开源客户端',
        paragraphs: [
          '如今的 Clash Verge Rev、FlClash 与 Karing 早已做到图形化向导与一键导入订阅 URL，学习成本与闭源端几乎相同，却能带来未来向软路由、WSL2 和 AI 终端无缝平滑升级的巨大回报。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '导入某些机场链接到 Clash Verge Rev 时提示“Invalid YAML”或只弹出网页登录界面。',
      diagnosis: [
        '核对复制的链接是否为专用的「Clash 订阅地址」而非“官网首页地址”或 Base64/v2rayN 专用链接。',
        '若机场仅下发 Base64 纯节点串，可使用本地 Sub-Store 或在 v2rayN / Karing 中直接解析导入。',
      ],
    },
    riskAndRollback: {
      riskNote: '若已安装过不知底细的第三方闭源一键端，卸载时可能残留系统代理配置、开机后台守护进程甚至自定义根证书。',
      rollbackSteps: [
        '卸载未知闭源客户端后，检查 Windows 注册表代理设置与系统受信任根证书颁发机构列表。',
        '转回官方 GitHub 校验过 SHA-256 的 Clash Verge Rev、FlClash 或 sing-box 客户端导入通用订阅。',
      ],
    },
    faqs: [
      {
        q: '通用开源客户端支持一键测速和自动选最快节点吗？',
        a: '完全支持，无论是 Clash Verge Rev 还是 Shadowrocket 都内置一键延迟测速与 url-test 自动择优策略组，体验并不输专属端。',
      },
      {
        q: '如何保证自己从 GitHub 下载的开源端不是假冒站？',
        a: '务必认准官方开源仓库 Releases 页面并核对安装包 SHA-256 摘要，切勿点击搜索引擎推广广告里的“高速中文下载站”。',
      },
    ],
    references: [
      { label: 'Clash Verge Rev 官方项目仓库', url: 'https://github.com/clash-verge-rev/clash-verge-rev' },
      { label: 'sing-box 官方文档', url: 'https://sing-box.sagernet.org/' },
    ],
    relatedSlugs: [
      'verify-client-github-release-sha256-and-sigstore',
      'clash-verge-rev-service-mode-and-tun-setup',
      'karing-unified-singbox-client-cross-platform',
    ],
    relatedBrands: ['huanqiuti', 'shanyue'],
    diagramId: 'TK-SVG-05',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-035',
    slug: 'airport-exit-scam-warning-signs-and-stop-loss',
    shelf: 'C1',
    title: '机场失联与跑路预警信号库：从超低价永久套餐到频繁换面板的 7 个风险特征',
    seoTitle: '如何识别机场跑路前兆：7个高危预警信号与突发失联止损清单',
    seoDescription: '汇总跨境机场服务失联跑路前常见 7 大高危运营信号，建立买前财务风险自查打分表以及突发断联后的账号密码与订阅止损 SOP。',
    primaryKeyword: '怎么判断机场会不会跑路',
    searchIntent: '避坑指南 / 风险控制',
    lead: '在跨境代理行业，再炫酷的推广文案也抵不过一条铁律：远离任何反常识低价、拒不退出的超长年限预售以及频繁失联的面板。提前识别这 7 个早期信号，能把最大潜在损失压在几十元以内。',
    principleSummary: '机场跑路往往伴随现金流枯竭或上游链路被封却无力补足的财务恶性循环——商家为了迅速回笼现金，会在崩盘前推出“3 年 5 折 / 永久 50 元 / 充 100 送 300”等违背带宽成本规律的清仓促销。',
    sections: [
      {
        heading: '7 大高危风险预警信号全清单',
        paragraphs: [
          '1. 兜售“终身永久无限流量”或“三年/五年极低价清仓包”；2. 刚成立不到几个月便主推大额充值返现、拉人头传销分佣高达 50% 以上；3. 工单系统与官方群组连续多日禁言或无人回复技术故障。',
          '4. 节点列表大面积长期红字离线，却不断删除老节点并提示“正在升级新架构”；5. 支付渠道突然全面切往不可追溯的个人转账且取消常规支付；6. 官网多次无预告变更面板数据丢失历史订单；7. 过度依赖某单一大区且无任何备线。',
        ],
        bullets: [
          '核心防线：永远坚持“新站首月付、老站最多买一年、大额不重仓”。',
          '始终维持 1+1 双品牌或月付+小买断包备份，单家失效不至于瞬间断网失联。',
        ],
      },
      {
        heading: '购前风险自检与成本违背检测脚本',
        paragraphs: [
          '下面这组简单规则可以作为你评估任何外部陌生套餐的硬性安全底线：单 GB 低于骨干专线底价且强制长年预付时直接红灯拦截。',
        ],
        codeBlock: {
          lang: 'javascript',
          title: '陌生套餐购前高危风控自检逻辑',
          code: `function evaluateOfferRisk({ months, totalCny, monthlyGb, isUnlimitedClaim }) {
  const warnings = [];
  if (isUnlimitedClaim) warnings.push('高危：声称永久/无限流量不限速');
  if (months > 12) warnings.push('高危：强制预付超过12个月长周期');
  const costPerGb = totalCny / (months * monthlyGb);
  if (costPerGb < 0.05) warnings.push('警示：单GB显著低于正常专线带宽底价');
  return warnings.length ? warnings : ['未触发基础财务红线，仍建议先单月试水'];
}
console.log(evaluateOfferRisk({ months: 36, totalCny: 99, monthlyGb: 500, isUnlimitedClaim: true }));`,
        },
      },
      {
        heading: '遭遇服务商突发失联后的 3 步止损动作',
        paragraphs: [
          '第一，立刻启用备用机场确保网络通信不中断；第二，检查注册该机场时是否复用了其他重要平台密码，若是则立刻全部修改；第三，关闭客户端对该失效订阅的后台高频重试请求并清理残余配置。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '突然所有节点无法连接且机场官网域名打不开，不确定是本地被屏蔽还是商家失联。',
      diagnosis: [
        '使用手机 5G 网络切换不同浏览器打开该官网或发布页，排除单一家庭宽带 DNS 污染。',
        '观察其他正常海外网站是否可达；若仅该机场官网域名彻底 NXDOMAIN 且全网备线全断超过 48 小时无公告，立即启用备线。',
      ],
    },
    riskAndRollback: {
      riskNote: '最危险的心理是“都已经花钱买过年付了，凑合等它修好”，结果耽误关键工作交付或错失改密止损黄金期。',
      rollbackSteps: [
        '在客户端立刻切换到备用策略组（如不限时流量包或另一家月付机场）恢复正常工作。',
        '复核关联密码管理器并剔除失效机场的自动更新任务。',
      ],
    },
    faqs: [
      {
        q: '为什么梯子库里的 20 家核心品牌大多在 2024–2027 年间起步？是不是老站更绝对安全？',
        a: '运营时长只是维度之一而非免死金牌，历史上不少多年老牌也会因内部团队变动或上游变动退出；最可靠的防护永远是“分散备份 + 控制单次预付周期”。',
      },
      {
        q: '碰到机场短暂维护半天就算跑路吗？',
        a: '不算。正规机房切换入口或遭受短暂攻击维护通常会在几小时内修复并发布说明，超过 48–72 小时完全失联无音讯才视作高危风险。',
      },
    ],
    references: [
      { label: '梯子库免责声明与周期风险提示', url: 'https://2027tiziku.blog/disclaimer/' },
      { label: '梯子库评测方法论', url: 'https://2027tiziku.blog/methodology/' },
    ],
    relatedSlugs: [
      'dual-airport-ha-pairing-primary-plus-backup',
      'verify-official-mirror-and-anti-phishing-aff',
      'airport-account-password-and-email-compartmentalization',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-06',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-036',
    slug: 'how-to-verify-airport-protocols-before-buying',
    shelf: 'C1',
    title: '买前看协议支持列表：纯 Trojan、纯 VLESS 与多协议混合对旧设备及软路由的影响',
    seoTitle: '机场支持VLESS还是Trojan怎么选：旧设备与软路由内核兼容性对照',
    seoDescription: '统计核心20家机场协议分布（VLESS、Trojan与混合协议），剖析不同协议对旧版客户端、老旧路由器与新内核的适配要求。',
    primaryKeyword: '机场支持VLESS还是Trojan怎么选',
    searchIntent: '选型指导 / 协议适配',
    lead: '有些朋友买完机场一导入老款软件，却提示“Unsupported proxy type: vless”导致全部节点空白。下单前花十秒核对品牌支持的底层传输协议与自家设备客户端内核版本，能省去九成兼容性折腾。',
    principleSummary: '核心 20 家机场已全面迈入 VLESS 与 Trojan 现代加密协议时代，彻底淘汰过时的明文或脆弱 SSR/老式 Shadowsocks；但对仍跑在旧版 OpenWrt 或停更版 Clash 上的老硬件来说，协议适配存在硬门槛。',
    sections: [
      {
        heading: '核心 20 家品牌协议分布全景统计',
        paragraphs: [
          '梳理 providers.json 全部 20 家：纯 VLESS 标注占 16 家（#1 环球梯、#2 大佬云、#3 云界线、#4 神行加速、#5 榴莲云、#6 闪电鼠、#9 光速云、#10 隐形人、#11 飞V、#13 梯子云、#14 暮光加速、#16–#20 光年梯/可信云/速界/边缘节点/快狸）。',
          '极连云 (#8) 为 Trojan 协议；灵动云 (#12) 与浪网 (#15) 标注 VLESS/Trojan 双兼容；闪跃 (#7) 标注为主流兼容协议（核心映射归入 VLESS 与现代开源客户端全兼容）。',
        ],
        bullets: [
          '旧版已停更的 Clash for Windows (原版 CFW) / ClashX 旧核不支持 VLESS 与新参数，必须迁往 Clash Verge Rev (Mihomo) 或 sing-box。',
          '老款 OpenWrt 19/21 若未更新 PassWall/OpenClash 至 Mihomo/sing-box 内核，仅能稳定接入 Trojan。',
        ],
      },
      {
        heading: '统计核心 20 家协议覆盖与内核要求脚本',
        paragraphs: [
          '从 providers.json 动态统计各协议占比，确认不同端对应的最低客户端内核选型。',
        ],
        codeBlock: {
          lang: 'javascript',
          title: '核心 20 家协议覆盖统计脚本',
          code: `import fs from 'node:fs';
const providers = JSON.parse(fs.readFileSync('src/data/core/providers.json', 'utf8'));
const map = {};
for (const p of providers) {
  map[p.protocolsRaw] = (map[p.protocolsRaw] || 0) + 1;
}
console.log(map);`,
        },
      },
      {
        heading: '不同平台设备的推荐客户端内核对齐',
        paragraphs: [
          'Windows/macOS/Linux 桌面统一上 Clash Verge Rev (Mihomo) 或 v2rayN (Xray/sing-box)；iOS 使用 Shadowrocket、Stash 或 Karing；Android 选用 CMFA 或 FlClash；OpenWrt 选用 HomeProxy (sing-box) 或 Nikki (Mihomo)，即可 100% 吃透全部 20 家协议。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '导入机场 YAML 后，客户端报错“unknown protocol vless”或节点列表只剩一条提示信息。',
      diagnosis: [
        '大概率仍在运行几年前停更的旧版 Clash 内核（未升级至 Mihomo/Meta）。',
        '先从官方 GitHub 下载最新的 Clash Verge Rev 或开启新版内核切换后重新拉取订阅。',
      ],
    },
    riskAndRollback: {
      riskNote: '在低闪存（如 16MB Flash）老路由器上强行塞入同时支持全协议的大体积单文件内核，会导致空间写满无法保存配置。',
      rollbackSteps: [
        '老旧小内存硬路由无法升级新内核时，可在 20 家中优先选择明确支持 Trojan 的极连云、灵动云或浪网，或用单臂旁路由小主机接管。',
        '保留旧内核备份后再执行跨大版本固件升级。',
      ],
    },
    faqs: [
      {
        q: 'VLESS 比 Trojan 一定更快吗？',
        a: '在相同的 IEPL/IPLC 专线底层下，两者的传输速度几乎没有可感知差距；主要区别在于 VLESS 生态与扩展传输层（如 Reality / Vision / XHTTP）在公网抗探测上更具前瞻性。',
      },
      {
        q: '为什么闪跃标注“主流兼容协议（官网实时同步）”？',
        a: '上游资料说明其持续跟随现代主力客户端标准协议同步更新，在系统协议兼容性列表里支持包括 VLESS 在内的主流开源客户端导入。',
      },
    ],
    references: [
      { label: '梯子库核心 20 家规格索引', url: 'https://2027tiziku.blog/airports/' },
      { label: 'Mihomo 支持协议列表文档', url: 'https://wiki.metacubex.one/config/proxies/' },
      { label: 'sing-box 出站协议总览', url: 'https://sing-box.sagernet.org/configuration/outbound/' },
    ],
    relatedSlugs: [
      'proprietary-client-only-airports-vs-open-standard',
      'xray-core-vs-mihomo-vs-sing-box-core-comparison',
      'trojan-protocol-simplicity-and-hardware-efficiency',
    ],
    relatedBrands: ['jilian', 'lingdongyun', 'langwang', 'huanqiuti', 'shanyue'],
    diagramId: 'TK-SVG-04',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-037',
    slug: 'multi-device-family-sharing-via-router-and-substore',
    shelf: 'C1',
    title: '全家 5 台设备共用一个机场账号不超并发限制的合规架构与流量分摊方案',
    seoTitle: '家庭多设备共用机场方案：旁路由单IP汇聚与流量限额管理',
    seoDescription: '解决家庭多台手机、电脑与电视同时连接触发在线 IP 并发限制的难题，详解家庭旁路由单出口汇聚与客厅影音分设备流量限额控制架构。',
    primaryKeyword: '家庭多设备共用机场不超IP限制',
    searchIntent: '场景方案 / 家庭共享',
    lead: '家里手机、平板、笔记本加上客厅的 Apple TV 很容易凑出五六台设备。如果每台设备单独装软件直接连机场，切换 Wi-Fi 与流量时经常把并发 IP 占满；通过家庭网关收敛是更优雅的解法。',
    principleSummary: '将所有家庭内网终端的代理路由汇聚至同一台局域网 OpenWrt 软路由或常驻小主机，在机场后端视角仅表现为单一固定家庭宽带 IP 出口，同时可在网关层对高清电视单独控制流媒体分流。',
    sections: [
      {
        heading: '家庭网关集中出站 vs 每台终端各自挂代理',
        paragraphs: [
          '终端各自直连模式下，外出手机切 5G、家里电视看片、书房电脑连公司网络会并发出多个不同源端口与 IP，且每台手机端都得开后台保活耗电。',
          '采用“室内走软路由透明网关 + 外出手机按需单端开启”混合架构：全屋 5–10 台设备在室内共用唯一的家庭出口，既不超并发限制，又免去给电视/游戏机逐台折腾客户端的麻烦。',
        ],
        bullets: [
          '手机外出切 5G 时，在家已由网关接管的室内平板/电脑仍在同一个家庭 IP 下，总体最多只占 2 个 IP。',
          '高耗流的 BT/PT 下载设备与智能家居 IoT 必须在网关层排除出代理通道。',
        ],
      },
      {
        heading: 'OpenWrt 局域网按设备 MAC 限流与分组示例',
        paragraphs: [
          '若担心客厅电视无限刷 4K 挤光书房办公所需的月流量，可以在旁路由/主路由的 nftables 或策略规则中单独给电视指定低消耗/特定策略，或限速带宽保护。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo 按内网设备源 IP 拆分办公与影音出站',
          code: `rules:
  - SRC-IP-CIDR,192.168.10.50/32,电视4K大流量组
  - SRC-IP-CIDR,192.168.10.10/32,办公低抖动专线组
  - GEOSITE,cn,DIRECT
  - GEOIP,CN,DIRECT,no-resolve
  - MATCH,默认出海组`,
        },
      },
      {
        heading: '流量配额选型与家庭成员用量匹配',
        paragraphs: [
          '若家庭有电视 4K 刚需，建议起步直接上 300GB–380GB 档位（如闪跃飞跃 ¥44 或飞V ¥45）；若仅多人手机网页与轻度视频，¥22–¥24 的 144GB–150GB 档位（云界线、闪跃闪动、隐形人）配合网关直连分流足够支撑。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '把手机设成走旁路由后，带出门忘关手机 Wi-Fi 静态网关导致在外面完全连不上任何网络。',
      diagnosis: [
        '切忌直接在手机 iOS/Android 强行写死固定的“旁路由静态 IP 与网关”。',
        '正确做法是在家庭主路由 DHCP 服务中下发旁路由为网关（或仅在特定 SSID 下发），手机出门连接外部 Wi-Fi 或 5G 时自动重新 DHCP 拿回正常网关。',
      ],
    },
    riskAndRollback: {
      riskNote: '家庭全屋流量直接经网关转发时，若未把国内银行/微信视频/游戏下载彻底设为 DIRECT，极易消耗掉大额机场月流量。',
      rollbackSteps: [
        '在部署初期打开客户端连接面板观察 3 天，核实国内主流 App 命中策略确认为 DIRECT。',
        '一旦软路由配置故障引起全屋断网，立刻把主路由 DHCP 默认网关改回主路由自身 IP 即可 10 秒恢复全屋直连。',
      ],
    },
    faqs: [
      {
        q: 'Apple TV 和 Switch 没法跑命令行，怎么走家庭梯子？',
        a: '软路由旁路方案对 Apple TV 与 Switch 最友好，只需在设备 Wi-Fi 设置或路由器 DHCP 给它们分配旁路由网关，即可零客户端直接解锁。',
      },
      {
        q: '家里宽带没有公网 IPv4（大内网 CGNAT），影响旁路由吗？',
        a: '完全不影响出站代理。只要宽带能正常访问互联网，家里所有设备经由软路由发往机场入口都共享运营商出口 NAT，稳定如常。',
      },
    ],
    references: [
      { label: 'Mihomo SRC-IP-CIDR 规则语法', url: 'https://wiki.metacubex.one/config/rules/' },
      { label: 'OpenWrt DHCP 配置官方文档', url: 'https://openwrt.org/docs/guide-user/base-system/dhcp' },
    ],
    relatedSlugs: [
      'device-limit-vs-online-ip-limit-explained',
      'single-arm-side-router-dhcp-and-asymmetric-routing',
      'apple-tv-tvos-stash-surge-vs-router-gateway',
    ],
    relatedBrands: ['shanyue', 'feiv', 'yunjixiexian'],
    diagramId: 'TK-SVG-06',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-038',
    slug: 'commercial-vpn-vs-proxy-airports-in-2027',
    shelf: 'C1',
    title: '2027 跨境连网选商业 VPN 还是代理机场？从抗封锁协议、分流灵活性与成本做客观对照',
    seoTitle: '商业VPN与机场梯子区别对比：协议抗阻断、分流精度与价格真相',
    seoDescription: '客观对比海外老牌商业VPN(WireGuard/OpenVPN)与国内专线机场(VLESS/Trojan/IEPL)在境内连通率、国内外分流及月付费用上的本质差异。',
    primaryKeyword: '商业VPN和机场梯子有什么区别',
    searchIntent: '概念对比 / 入门决策',
    lead: '刚接触跨境连网的新人常常会在网上看到各类高价国际商业 VPN 评测，花好几百元买完一年却发现国内连不上、连上后打开淘宝和微信也跟着变卡。搞清商业 VPN 与代理机场的底层设计差异能省掉一大笔学费。',
    principleSummary: '国际商业 VPN（主用 WireGuard / OpenVPN / IKEv2）设计初衷是在自由公网环境加密保护隐私，而非绕过深度包检测与跨海骨干拥塞；代理机场则专攻精细化内外分流（Rule）与专有跨境专线中转架构。',
    sections: [
      {
        heading: '四项核心维度硬核对比',
        paragraphs: [
          '1. 境内连通率：原生 OpenVPN 与 WireGuard 握手包携带固定魔数与 TLS 特征，在严苛网络环境中极易触发主动阻断或 UDP QoS 丢包；机场采用 VLESS Reality / Trojan / XHTTP 叠加境内入口中转，连通韧性远高于传统 VPN。',
          '2. 分流灵活性：绝大多数商业 VPN 默认“全局隧道”接管，虽有简单 Split Tunneling 但远不如 Mihomo / sing-box 的百万级域名与 IP 规则分流精准；开着全局 VPN 看国内视频与玩国服游戏体验极差。',
        ],
        bullets: [
          '3. 价格差异：主流海外商业 VPN 月付普遍折合 ¥70–¥90/月；核心 20 家专线机场月付主要集中在 ¥15–¥25/月。',
          '4. 隐私与审计场景：若身处海外公共 Wi-Fi 需要单纯全局端到端 VPN 隧道且对国内直连无需求，商业 VPN 仍具其传统价值。',
        ],
      },
      {
        heading: '分流延迟与连通性对照检验方法',
        paragraphs: [
          '在同一宽带下测试“访问国内 Bilibili/百度”与“访问 GitHub/Google”的双边延迟，是检验是否实现真正智能分流的最快手段。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '检验本地是否实现“国内直连低延迟 + 海外代理低延迟”双通',
          code: `# 1. 测试国内目标应走 DIRECT，延迟应接近物理裸网 (10-35ms)
curl -s -o /dev/null -w "CN_TTFB:%{time_starttransfer}s\n" https://www.baidu.com
# 2. 测试海外目标应经由本地代理端口顺畅出站
curl -s -o /dev/null -x http://127.0.0.1:7890 -w "GLOBAL_TTFB:%{time_starttransfer}s\n" https://www.google.com`,
        },
      },
      {
        heading: '企业出差与个人研发的选型建议',
        paragraphs: [
          '国内常驻开发、学术与日常使用首选支持开源分流与专线入口的机场服务；若需接入公司指定的商业 IPsec/WireGuard 企业内网，可配合客户端策略共存而不冲突。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '用了某海外商业 VPN 后电脑连接失败，即使偶尔连上速度也只有几百 KB/s。',
      diagnosis: [
        '传统商业 VPN 服务器多位于海外直连公网，无境内中转入口且标准 WireGuard/OpenVPN 端口常被限速。',
        '不要继续无限购买其它同质海外 VPN，改用支持 VLESS/Trojan 的专线代理架构即可根本改善。',
      ],
    },
    riskAndRollback: {
      riskNote: '某些海外商业 VPN 虽提供“30天退款保证”，但使用国内部分卡种退款周期长达数周甚至因汇率产生手续费亏损。',
      rollbackSteps: [
        '国内场景优先选用单月仅 ¥9.9–¥24 的机场月付档位验证效果，绝不在未试通前预付大额海外 VPN 年费。',
        '卸载传统 VPN 后检查虚拟网卡与系统路由表是否清理干净。',
      ],
    },
    faqs: [
      {
        q: '为什么网上的英文评测站总把某些商业 VPN 排在第一名，机场却榜上无名？',
        a: '面向欧美用户的商业 VPN 评测只关心能否在咖啡馆加密浏览或看当地流媒体，不面对跨网骨干拥塞和精细分流需求，且商业 VPN 给海外博主的联盟返佣极高。',
      },
      {
        q: '用了机场梯子后，本地银行卡密码会被别人窃取吗？',
        a: '不会。所有正规银行与现代网站都强制使用端到端 HTTPS/TLS 加密，且分流规则会直接让国内网银走 DIRECT 直连不进代理；切忌盲目安装来历不明的根证书或开启 skip-cert-verify。',
      },
    ],
    references: [
      { label: '梯子库核心 20 家机场档案', url: 'https://2027tiziku.blog/airports/' },
      { label: 'WireGuard 协议白皮书架构', url: 'https://www.wireguard.com/papers/wireguard.pdf' },
    ],
    relatedSlugs: [
      'dedicated-iplc-vs-iepl-vs-bgp-pricing-logic',
      'wireguard-over-obfs-and-amneziawg-limits',
      'tls-ca-trust-boundary-never-install-unknown-root-ca',
    ],
    relatedBrands: ['huanqiuti', 'shanyue'],
    diagramId: 'TK-SVG-06',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-039',
    slug: 'subscription-userinfo-header-parser-and-quota-alert',
    shelf: 'C1',
    title: '用脚本监控你的机场剩余流量：解析 Subscription-Userinfo 响应头与自动告警实战',
    seoTitle: '解析机场订阅剩余流量：Subscription-Userinfo自动监控脚本',
    seoDescription: '详解机场订阅HTTP响应头Subscription-Userinfo结构，提供可直接运行的Node/Bash脚本监控余量与到期时间并实现低余额预警。',
    primaryKeyword: '解析机场订阅剩余流量请求头',
    searchIntent: '自动化运维 / 额度监控',
    lead: '如果你在无界面的 Linux 服务器、软路由后台或者 NAS 里跑代理，没有桌面客户端的状态栏可看，很容易用到彻底耗尽才突然断网。其实只要一条轻量的 HEAD/GET 请求读取标准响应头，就能把余量监控接进定时任务。',
    principleSummary: '几乎所有主流机场面板在客户端以标准 Clash UA 拉取订阅时，都会在 HTTP Response Header 中携带形如 upload=...; download=...; total=...; expire=... 的元数据，单位均为字节和 Unix 秒级时间戳。',
    sections: [
      {
        heading: 'Subscription-Userinfo 四字段精确数学语义',
        paragraphs: [
          'upload 代表累计已计入倍率的上行字节；download 代表已计入倍率的下行字节；total 为本周期或总配额上限字节；expire 为套餐到期的 Unix Epoch 秒数（部分不限时流量包返回 0 或省略 expire）。',
          '注意计算换算进率通常使用 1024^3 (GiB) 或 1000^3 (GB)，绝大部分面板与 Clash 内核采用二进制 1024^3 换算显示。',
        ],
        bullets: [
          '已用百分比 = (upload + download) / total * 100%。',
          '部分面板仅在特定 User-Agent（如 clash-verge / Mihomo）下返回该响应头，普通浏览器或默认 curl UA 可能拿不到。',
        ],
      },
      {
        heading: '可直接用于 Linux Cron 的 Node.js 余额检查脚本',
        paragraphs: [
          '将订阅链接放在本地受保护的环境变量 SUB_URL 中（切忌明文写死进公开 Git 仓库），运行脚本即可打印剩余 GB、占比与到期预警。',
        ],
        codeBlock: {
          lang: 'javascript',
          title: '安全拉取并解析机场订阅余量的自动化脚本',
          code: `const url = process.env.SUB_URL;
if (!url) throw new Error('Set SUB_URL env var first');
const res = await fetch(url, { headers: { 'User-Agent': 'clash-verge/v2.0.0' } });
const raw = res.headers.get('subscription-userinfo') || '';
const kv = Object.fromEntries(raw.split(';').map((x) => x.trim().split('=')).filter((p) => p.length === 2));
const used = (Number(kv.upload || 0) + Number(kv.download || 0)) / 1024 ** 3;
const total = Number(kv.total || 0) / 1024 ** 3;
const remainPct = total > 0 ? ((total - used) / total) * 100 : 0;
console.log({ usedGb: used.toFixed(2), totalGb: total.toFixed(2), remainPct: remainPct.toFixed(1) + '%' });`,
        },
      },
      {
        heading: '低频率轮询与订阅链接防泄露规范',
        paragraphs: [
          '把检查周期设为每 6–12 小时一次即可，切忌每分钟频繁刷订阅接口引发防火墙速率限制；若使用告警推送通知，仅推送“剩余百分比”数字，绝不在通知消息里回显原始订阅 URL。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '运行脚本请求订阅链接后，headers.get("subscription-userinfo") 返回空字符串。',
      diagnosis: [
        '检查 User-Agent 是否设为标准代理客户端标识（例如 clash-verge/v2.0.0 或 Quantumult%20X）。',
        '确认部分中转 Sub-Store 托管链接是否关闭了“透传上游流量头”开关，开启后即可正常下发。',
      ],
    },
    riskAndRollback: {
      riskNote: '把包含订阅 Token 的监控脚本连同环境变量文件 .env 直接提交到 GitHub，等同于把全套机场使用权公之于众。',
      rollbackSteps: [
        '始终把包含 SUB_URL 的配置文件写进 .gitignore，并在本地设置 chmod 600 权限。',
        '若发现敏感订阅 Token 曾误上传，立即去机场后台点击“重置订阅地址”。',
      ],
    },
    faqs: [
      {
        q: '为什么有时会看到 subscription-userinfo 里的 upload+download 超过 total？',
        a: '部分面板在刚刚触发超额、尚未执行下一轮定时断流作业的几分钟窗口内，会允许累计计费短暂超出 100% 边界。',
      },
      {
        q: '这个请求本身会消耗机场套餐流量吗？',
        a: '不会。订阅接口由机场网页控制面板服务器直接下发，不走代理隧道节点转发，不扣取隧道流量配额。',
      },
    ],
    references: [
      { label: 'Mihomo 订阅用户信息头标准', url: 'https://wiki.metacubex.one/config/proxy-providers/' },
      { label: 'Node.js Fetch API 官方文档', url: 'https://nodejs.org/api/globals.html#fetch' },
    ],
    relatedSlugs: [
      'how-to-read-airport-reset-day-and-overage',
      'subscription-token-leakage-emergency-playbook',
      'sub-store-docker-self-hosted-subscription-manager',
    ],
    relatedBrands: ['huanqiuti', 'shanyue'],
    diagramId: 'TK-SVG-06',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-040',
    slug: 'historical-copy-residue-and-price-drift-audit',
    shelf: 'C1',
    title: '为什么老评测博客的价格常与官网对不上？解析静态快照滞后与优惠码失效治理',
    seoTitle: '机场评测价格与官网不一致原因：静态快照滞后与数据治理边界',
    seoDescription: '结合梯子库data-issues-ledger.json实战案例，解释老博客价格、AFF域名与优惠码漂移的根因，教用户用三步法交叉核对官网实时价。',
    primaryKeyword: '机场评测价格和官网不一致原因',
    searchIntent: '数据素养 / 防误导',
    lead: '网上搜出来的某篇“2025/2026 机场推荐”，点进去一看价格已经涨了五块钱、或者优惠码早过期了，甚至原本的官网地址打不开。这不是所有文章都在故意骗人，而是静态内容天然存在快照时间漂移问题。',
    principleSummary: '互联网优惠与价格具有强时变性，而静态博客或开源清单记录的是特定抓取时刻的快照；解决信任问题的正确方式不是假装永久实时有效，而是明确时间戳、保留差异台账并指引结账页终验。',
    sections: [
      {
        heading: '从梯子库异常台账看清三大常见历史漂移',
        paragraphs: [
          '1. 简介历史推广文案残留（如账本 ISSUE-COPY-kexin 与 ISSUE-COPY-sujie）：早期简介文字中曾写过旧期活动价或旧优惠码，但随后官网切换了新版优惠码（如 kxy80 / sujie888），如果不建台账就会出现同一页面前后打架。',
          '2. AFF 链接域名与活动码迭代：例如闪跃从更早期链路更新为 pps123.flashleapaff.com 并锁定优惠码 shanyue；光速云则在后来补充了新人 8 折码 AMM（pending_checkout）。',
        ],
        bullets: [
          '梯子库把历史发现的 20 余项差异全部记入 data-issues-ledger.json，不掩盖、不随手乱改源记录。',
          '所有套餐 verifiedAt 当前标为 null，显式提醒读者这是静态核定快照基线。',
        ],
      },
      {
        heading: '核对静态推荐与官网实时状态的 3 步检查脚本逻辑',
        paragraphs: [
          '用户在读取任何评测网站时，可以遵循如下校验优先级：先看页面时间戳，再比对当前官网结账页周期与最终折扣金额，发现差异以官网结账页为准。',
        ],
        codeBlock: {
          lang: 'javascript',
          title: '查看梯子库异常台账分类分布',
          code: `import fs from 'node:fs';
const ledger = JSON.parse(fs.readFileSync('src/data/core/data-issues-ledger.json', 'utf8'));
const byCat = {};
for (const i of ledger.issues) byCat[i.category] = (byCat[i.category] || 0) + 1;
console.log('Total tracked issues:', ledger.totalIssuesCount, byCat);`,
        },
      },
      {
        heading: '如何鉴别“恶意伪造实时状态”的内容农场',
        paragraphs: [
          '有些站点为了显得每天都在更新，会在网页顶部用 JavaScript 自动输出 `今天是 new Date()` 的“今日实时最新核验”，却连多年前早已跑路停运的机场都还挂在上面。看文章是否诚实披露“待核实项与快照边界”，是最靠谱的照妖镜。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '在第三方老博客看到某品牌有“5折码”或“¥10/月档”，点去官网发现只剩 ¥20 起步。',
      diagnosis: [
        '该老文章展示的是数年前开业促销期的过时快照，且作者未做历史档案修订。',
        '以最新锁定基线与服务商官网现行价目表为唯一决策依据，勿被过时低价锚定误导。',
      ],
    },
    riskAndRollback: {
      riskNote: '直接复制过时博客里的老域名、老客户端下载链接甚至已失效第三方域名，存在极高的域名过期被恶意抢注投毒风险。',
      rollbackSteps: [
        '优先通过活跃维护、标注明确快照时间与校验机制的入口访问官网。',
        '核对页面标注的优惠码核验状态，未实时核销前一律按原价评估预算。',
      ],
    },
    faqs: [
      {
        q: '为什么梯子库里有 dataUpdatedAt 标注为 2027-01-01，却还有优惠码写着 2026-12-10？',
        a: 'providers.json 中的 dataUpdatedAt 是核心 20 家 2027 年度档案周期的基准标记，而 discountVerifiedAt 如实记录了本次核对快照与核验规则的真实操作日期 2026-12-10，绝不虚标日期。',
      },
      {
        q: '如果发现官网价格确实变动，梯子库多久会同步一次？',
        a: '运营团队会按季度及重大版本审计节奏复核核心 20 家公开菜单，经 SHA-256 升级并更新 changelog 后上线。',
      },
    ],
    references: [
      { label: '梯子库评测方法论与台账说明', url: 'https://2027tiziku.blog/methodology/' },
      { label: '梯子库建设更新日志', url: 'https://2027tiziku.blog/changelog/' },
    ],
    relatedSlugs: [
      'tiziku-core-20-methodology-and-sha256-lock',
      'coupon-three-state-evidence-and-amm-boundary',
      '2027-tiziku-annual-maintenance-and-verification-roadmap',
    ],
    relatedBrands: ['kexin', 'sujie', 'guangsuyun', 'shanyue'],
    diagramId: 'TK-SVG-05',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-041',
    slug: 'cross-border-remote-work-stable-tier-budget',
    shelf: 'C1',
    title: '远程办公与出海团队稳定连网预算规划：Zoom、Slack 与 GitHub 场景下的专线选型',
    seoTitle: '远程办公与出海团队机场选型：Zoom、Slack与GitHub低抖动方案',
    seoDescription: '针对跨国远程办公与出海团队场景规划专线机场选型、UDP 实时语音低抖动优先法则，以及国内会议与海外协同工具精细分流规则列表。',
    primaryKeyword: '远程办公稳定梯子机场选型',
    searchIntent: '人群推荐 / 远程办公',
    lead: '跨国远程办公与看电影完全不同：视频卡两秒还能靠缓冲掩盖，而 Zoom 分享屏幕花屏、Slack 通知丢失或者 Git Push 卡在 90%，直接影响团队沟通口碑与工作效率。低抖动与高在线率远比极限跑分重要。',
    principleSummary: '办公通信的核心指标是“低延迟方差（Jitter）与稳定的 UDP 双向通道”；建议将月度预算安排在 ¥24–¥50（主力月付 + 不限时备线），并严格把国内企业微信/飞书/腾讯会议拆分出代理通道。',
    sections: [
      {
        heading: '远程办公场景下的三大硬性选型标准',
        paragraphs: [
          '第一，线路架构优先挑选标注 IEPL/IPLC 专线而非单纯公网中转（核心库 #1–#9 均位于专线阵营）；第二，确保协议层支持稳定的 UDP 转发（Zoom/Teams/Google Meet 音视频媒体流高度依赖 UDP，且客户端需打开 udp: true）。',
          '第三，必须配置主备双机场：在关键季度汇报或外企面试前，一条不限时备线能给你 100% 的底气。',
        ],
        bullets: [
          '120GB–150GB 月付（¥19–¥24，如环球梯、云界线、闪跃闪动）足以承载全月音视频会议、Slack 与 GitHub 协同。',
          '重度多仓库 CI 同步或团队共享可考察闪跃飞跃 300GB (¥44) 或飞V 380GB (¥45)。',
        ],
      },
      {
        heading: '办公软件国内外精确分流规则片段',
        paragraphs: [
          '千万别让腾讯会议、钉钉、飞书或企业微信也跟着绕道美国或新加坡，否则国内同事听你说话延迟半秒且画面模糊。以下规则将内外办公软件干净切分。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: '混合办公中外会议软件分离规则示例',
          code: `rules:
  # 国内办公与会议绝对直连
  - DOMAIN-SUFFIX,meeting.tencent.com,DIRECT
  - DOMAIN-SUFFIX,dingtalk.com,DIRECT
  - DOMAIN-SUFFIX,feishu.cn,DIRECT
  - DOMAIN-SUFFIX,work.weixin.qq.com,DIRECT
  # 海外协同走低抖动办公专线组
  - DOMAIN-SUFFIX,zoom.us,办公低抖动专线
  - DOMAIN-SUFFIX,slack.com,办公低抖动专线
  - DOMAIN-SUFFIX,github.com,办公低抖动专线
  - DOMAIN-SUFFIX,linear.app,办公低抖动专线`,
        },
      },
      {
        heading: '公司受管终端的合规物理隔离原则',
        paragraphs: [
          '如果雇主发放了安装有公司 MDM 监控与专属企业 VPN（如 Zscaler/GlobalProtect）的笔记本，请务必遵守企业 IT 合规，不建议私自覆盖系统核心网络层，可通过个人设备或独立工作网络物理区隔。',
        ],
      },
    ],
    troubleshooting: {
      symptom: 'Zoom 连海外会议时能看到别人 PPT 但自己一开麦对方就说声音断断续续或像机器人。',
      diagnosis: [
        '检查当前节点本地代理是否开启了 udp: true，或者本地公司防火墙是否屏蔽了高端口 UDP 造成回退 TCP 媒体流阻塞。',
        '改用延迟方差更低、丢包接近 0 的 IPLC/IEPL 邻近区域节点（如日本或新加坡），并关闭浏览器后台大型视频下载。',
      ],
    },
    riskAndRollback: {
      riskNote: '开会中途如果触发了某个“自动测速 30 秒切一次节点”的脚本，Zoom 媒体流 IP 突变会直接导致会议断线重连十余秒。',
      rollbackSteps: [
        '建立专用的「办公专线组」并使用 type: select 手动锁定单一高稳节点，绝不对实时会议使用频繁自动切换组。',
        '重要会议前 15 分钟测试一遍备用机场的备选节点确保可用。',
      ],
    },
    faqs: [
      {
        q: 'Zoom 1 小时高清双人视频大约消耗多少机场流量？',
        a: '720p 常规屏幕共享加语音每小时约耗 600MB–1GB；1080p 多人高清画廊视图每小时约耗 1.5GB–2.2GB。每日 2 小时外会一个月约需 80GB–110GB。',
      },
      {
        q: 'GitHub 与 Figma 在远程办公时建议用香港节点还是日本/美国？',
        a: 'Figma 与 GitHub 对节点地区不挑剔，一般延迟越低（如香港、台湾、日本、新加坡）交互拖拽画布与拉取仓库体感越跟手；涉及 AI 协同插件时才需切出香港。',
      },
    ],
    references: [
      { label: 'Zoom 官方防火墙端口与网络要求', url: 'https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0060548' },
      { label: '梯子库双机场容灾指南', url: 'https://2027tiziku.blog/airports/' },
    ],
    relatedSlugs: [
      'dual-airport-ha-pairing-primary-plus-backup',
      'zoom-slack-teams-split-audio-packet-loss-fix',
      'corporate-proxy-pac-and-personal-proxy-isolation',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'feiv'],
    diagramId: 'TK-SVG-06',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-042',
    slug: 'full-61-plans-tier-distribution-and-sweet-spots',
    shelf: 'C1',
    title: '核心 61 款套餐全景统计学：从 ¥9.9 到 ¥239 的价格甜点区与边际收益拐点',
    seoTitle: '61款机场套餐全景统计分析：价格中位数、单GB分布与甜点区间',
    seoDescription: '使用Node.js对plans.json全部61款锁定套餐执行全量统计学聚合，揭示月付、年付月重置、整年总量与买断包的成本分布与拐点。',
    primaryKeyword: '2027机场套餐价格分布统计',
    searchIntent: '数据报告 / 全局俯瞰',
    lead: '前面我们拆解了单个品牌和各个价位带，那么把核心 20 家全部 61 款锁定套餐放进同一张统计分布图里，整体呈现怎样的价格斜率与容量中位数？本文用真实代码交出一份无修饰的数据全景报告。',
    principleSummary: '61 款套餐按周期结构严格划分为 40 款月付、13 款按月重置年付、2 款整年总量年付以及 6 款不限时流量包；月付单 GB 中位数集中在 ¥0.16–¥0.19，年付月重置压低至 ¥0.13 左右。',
    sections: [
      {
        heading: '全量 61 档周期构成与核心统计指标',
        paragraphs: [
          '通过统计脚本实测：40 款月付套餐价格跨度从极连云 ¥9.9 至飞V高端 ¥88，容量跨度从保守 30GB 至 800GB；其中 ¥19–¥25（100GB–150GB）聚集了全库密度最高的甜点套餐群。',
          '13 款 monthly_reset 年付价格集中在 ¥72–¥180，单 GB 普遍比同品牌基础月付便宜 15%–35%；6 款 lifetime_quota 价格集中在 ¥169–¥239，承担备份与极低耗角色。',
        ],
        bullets: [
          '拐点 1（¥18–¥24 档）：告别 30–60GB 紧约束，迈入 100GB–150GB 舒适月区（单 GB 跌破 ¥0.18）。',
          '拐点 2（¥44–¥48 档）：跨越 300GB–380GB 大流量门槛，单 GB 下探至 ¥0.12–¥0.15。',
        ],
      },
      {
        heading: 'plans.json 全量聚合统计输出脚本',
        paragraphs: [
          '在梯子库本地任意目录下运行此脚本，即可实时复现全量 61 款套餐的分布与各周期均值指标。',
        ],
        codeBlock: {
          lang: 'javascript',
          title: '全量 61 款套餐统计学聚合报告脚本',
          code: `import fs from 'node:fs';
const plans = JSON.parse(fs.readFileSync('src/data/core/plans.json', 'utf8'));
const groups = {};
for (const p of plans) {
  const key = \`\${p.period}:\${p.dataPeriod}\`;
  groups[key] = groups[key] || [];
  const totalGb = p.period === 'year' && p.dataPeriod === 'monthly_reset' ? p.dataGb * 12 : p.dataGb;
  groups[key].push({ price: p.price, unit: p.price / totalGb });
}
for (const [k, arr] of Object.entries(groups)) {
  const avgUnit = arr.reduce((s, x) => s + x.unit, 0) / arr.length;
  console.log(k, 'count:', arr.length, 'avg ¥/GB:', avgUnit.toFixed(3));
}`,
        },
      },
      {
        heading: '从统计全景回归理性消费决策',
        paragraphs: [
          '数据清楚表明：没有任何一家完美垄断所有场景的品牌。按自身月耗落点挑甜点档、坚持首月试水、防住 2 款 annual_total 年付盲区并留好备线，便能用最低总持有成本获取最稳连网体验。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '对照算价表发现某些品牌年付单 GB 比月付贵很多，怀疑是不是表格算错了。',
      diagnosis: [
        '优先排查该行周期徽章是否标为「年付 · 整年一次性总量 (annual_total)」。',
        '灵动云 ¥99/70GB 与暮光加速 ¥109/70GB 全年总额仅 70GB，因此单 GB 高达 ¥1.41–¥1.56 是公式如实反映。',
      ],
    },
    riskAndRollback: {
      riskNote: '只盯着表格里“单 GB 最低”的 ¥88/800GB 或 ¥180 年付下单，若实际每月只用 40GB，绝对浪费率反而超过 80%。',
      rollbackSteps: [
        '先估算自身绝对总消耗，再在满足需求的基础上追求低单 GB，而非反过来为了低单价买过剩容量。',
        '随时利用 /pricing/ 页面倍率与周期过滤器筛选最适合自己当下的 2–3 款候选。',
      ],
    },
    faqs: [
      {
        q: '为什么 61 款里只有 #1 到 #20 各 2–4 款，没有把所有品牌的季付半年付全收进来？',
        a: '核心快照聚焦各品牌最具代表性的月付主力、入门年付和特殊买断包以保持标准化横评口径；部分品牌官网在售季付或补充档位可在 /go/[brandId]/ 进入官网查看。',
      },
      {
        q: '全部 61 款算下来，整体平均最推荐哪个区间？',
        a: '对于绝大多数个人研发和综合用户，¥19–¥24 月付（120GB–150GB）与验证稳定后的 ¥96/年（60GB/月）是目前性价比与抗风险平衡最佳的两大核心甜点。',
      },
    ],
    references: [
      { label: '梯子库 61 款套餐算价工作台', url: 'https://2027tiziku.blog/pricing/' },
      { label: '梯子库评测方法论', url: 'https://2027tiziku.blog/methodology/' },
    ],
    relatedSlugs: [
      'tiziku-core-20-methodology-and-sha256-lock',
      'mainstream-19-24-tier-six-brands-deep-compare',
      'monthly-burn-rate-calculator-for-4k-and-ai',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'feiv', 'lingdongyun'],
    diagramId: 'TK-SVG-01',
    updatedAt: '2026-12-10',
  },

  // C2 前 8 篇 (TK-043 ~ TK-050)
  {
    id: 'TK-043',
    slug: 'win11-wininet-winhttp-wintun-three-layers',
    shelf: 'C2',
    title: '看懂 Windows 三套网络出口：浏览器走 WinINet、系统服务走 WinHTTP、全量接管靠 Wintun',
    seoTitle: 'Windows 11代理三层机制：WinINet系统代理、WinHTTP与Wintun区别',
    seoDescription: '深入解释Windows 11浏览器、微软商店UWP、系统服务与CLI终端各自走的底层网络栈差异，提供netsh与PowerShell诊断指令。',
    primaryKeyword: 'Windows WinINet WinHTTP Wintun区别',
    searchIntent: '原理科普 / Windows 网络',
    lead: '用 Windows 挂代理时最让人摸不着头脑的问题莫过于：明明 Edge 和 Chrome 都能秒开 Google，可旁边的 PowerShell、Git、Docker 或者微软商店偏偏提示“无法连接到网络”。这并非梯子坏了，而是它们走了三套互不相通的出口。',
    principleSummary: 'Windows 内部将网络请求分为用户态会话的 WinINet（读取 IE/系统代理注册表）、系统后台服务使用的 WinHTTP（独立配置表），以及工作在三层 IP 驱动层的 Wintun 虚拟网卡（统一捕获所有进程 TCP/UDP 报文）。',
    sections: [
      {
        heading: '三套网络体系各自覆盖的软件边界',
        paragraphs: [
          '第一层 WinINet：对应我们在系统设置“代理”开关里看到的 HTTP 代理（本质写入当前用户的 HKCU Internet Settings 注册表）。Edge、Chrome、Firefox（默认使用系统代理时）及部分 Electron 桌面软件会主动读取它。',
          '第二层 WinHTTP：winget（部分场景）、Windows Update 与系统后台服务读取这一层，它默认直连且完全无视你在控制面板设置的系统代理，必须单独通过 netsh 导入或走 TUN。第三层 Wintun：由代理软件以管理员服务创建的虚拟三层网卡，直接修改系统路由表将流量全盘截获，终端 CLI、游戏与旧应用无感通行。',
        ],
        bullets: [
          '注意 UWP / Microsoft Store 即使开了系统代理也会被 AppContainer 沙箱拦截访问 127.0.0.1 回环地址。',
          '开发 CLI 工具（curl / git / python / node）普遍无视 WinINet，只认环境变量 HTTP_PROXY 或 Wintun。',
        ],
      },
      {
        heading: '三层状态现场核查与诊断命令行',
        paragraphs: [
          '在管理员 PowerShell 中运行以下两条指令，即可立刻看清本机系统代理、WinHTTP 以及 Wintun 虚拟网卡的当前生效状态。',
        ],
        codeBlock: {
          lang: 'powershell',
          title: '查看 WinINet、WinHTTP 与 Wintun 网卡状态',
          code: `# 1. 查看 WinINet 注册表系统代理状态
Get-ItemProperty 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Internet Settings' |
  Select-Object ProxyEnable, ProxyServer, ProxyOverride
# 2. 查看 WinHTTP 代理状态
netsh winhttp show proxy
# 3. 检查 Wintun / Meta 虚拟网卡接口跃点
Get-NetIPInterface -AddressFamily IPv4 | Sort-Object InterfaceMetric`,
        },
      },
      {
        heading: '日常桌面与开发的最优组合建议',
        paragraphs: [
          '普通轻度浏览仅需系统代理，关闭后干净无残留；一旦涉及终端编码、MCP 调用或容器构建，最省心的方案是在 Clash Verge Rev 中安装 Service Mode 并开启 TUN 虚拟网卡，一劳永逸接管全系统出站。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '开启系统代理后不仅终端不通，就连微软商店和 Copilot 桌面应用也报错无网络。',
      diagnosis: [
        '终端不通是因为未设 HTTP_PROXY 且未开 TUN；商店不通则是 Windows AppContainer 沙箱阻止应用回环连接本机 127.0.0.1:7890。',
        '开启 TUN 模式或用 CheckNetIsolation LoopbackExempt 对目标 UWP 包放行即可解决。',
      ],
    },
    riskAndRollback: {
      riskNote: '若强行使用 netsh winhttp set proxy 写入全局代理，关闭梯子软件后系统后台服务依然会卡死在断网的 127.0.0.1 端口。',
      rollbackSteps: [
        '避免长期写死 WinHTTP 全局代理，优先使用可随关闭软件自动移除路由表的 TUN 模式。',
        '若曾修改过 WinHTTP，随时运行 netsh winhttp reset proxy 即可一键还原直连。',
      ],
    },
    faqs: [
      {
        q: '同时开启“系统代理”和“TUN 模式”会冲突或者流量算两倍吗？',
        a: '不会扣两倍机场流量，但在少数场景下应用先发给系统代理端口、本地核心再处理一次略微多余；开启 TUN 后通常可关闭系统代理开关，但保留浏览器扩展配合也不冲突。',
      },
      {
        q: 'Wintun 需要每天重新输入管理员密码弹窗吗？',
        a: '不需要。只要初次以管理员权限安装 Clash Verge Rev 的系统服务 (Service Mode)，后续常规启动与开关 TUN 均无需反复弹 UAC 提权框。',
      },
    ],
    references: [
      { label: 'Microsoft WinHTTP 与 WinINet 官方对比', url: 'https://learn.microsoft.com/en-us/windows/win32/wininet/wininet-vs-winhttp' },
      { label: 'Wintun 官方三层驱动文档', url: 'https://www.wintun.net/' },
    ],
    relatedSlugs: [
      'clash-verge-rev-service-mode-and-tun-setup',
      'uwp-microsoft-store-loopback-exemption-fix',
      'windows-proxy-registry-cleanup-after-unclean-exit',
    ],
    relatedBrands: [],
    diagramId: 'TK-SVG-07',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-044',
    slug: 'clash-verge-rev-service-mode-and-tun-setup',
    shelf: 'C2',
    title: 'Clash Verge Rev 安装服务模式与开启 TUN 虚拟网卡完整步骤（含权限与防火墙放行）',
    seoTitle: 'Clash Verge Rev配置教程：安装Service Mode与开启TUN模式',
    seoDescription: '详述Clash Verge Rev Windows端安装服务模式(Service Mode)、启用TUN虚拟网卡、堆栈选择(mixed/system)及Defender防火墙放行步骤。',
    primaryKeyword: 'Clash Verge Rev服务模式TUN开启',
    searchIntent: '实操教程 / Windows 客户端',
    lead: '很多刚切换到 Clash Verge Rev 的 Windows 用户点开 TUN 开关时发现图标灰掉、提示无权限或者开了之后整机直接断网。原因九成出在没有正确安装系统服务 (Service Mode) 或 TUN DNS 未配合开启。',
    principleSummary: 'TUN 模式需要在系统内核层注册 Wintun 虚拟适配器并修改默认路由表，这要求系统服务级权限；同时 Mihomo 要求开启内置 DNS（如 Fake-IP 或 Redir-Host）接管虚拟网卡过来的纯 IP 请求，否则网页全部无法解析域名。',
    sections: [
      {
        heading: '安装 Service Mode 与开启 TUN 的标准五步',
        paragraphs: [
          '1. 在官方 GitHub Releases 核对 SHA-256 后安装 Clash Verge Rev；2. 打开「设置 → Clash 设置」，找到「服务模式 (Service Mode)」右侧小盾牌图标点击安装，遇到 UAC 提示点确定并等待状态变为绿灯激活；3. 重启客户端核心。',
          '4. 在「TUN 模式」配置面板中将 stack 设为 mixed（推荐兼容稳妥）或 system（高吞吐），勾选 strict-route，并确保「DNS 设置」中 dns.enable 已开启；5. 点亮 TUN 开关。',
        ],
        bullets: [
          '首次开启若弹出 Windows Defender 防火墙提示，务必同时勾选专用网络与公用网络允许 mihomo 核心通信。',
          '务必确保 route-exclude-address 已排除局域网私有网段，防止内网 NAS 与打印机打不开。',
        ],
      },
      {
        heading: 'Clash Verge Rev 推荐的稳健 TUN 覆写配置',
        paragraphs: [
          '如果机场原订阅没有下发完整的 TUN 配置块，可通过 Verge 全局扩展配置写入如下最小可用参数。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo 桌面端稳定 TUN 配置核心块',
          code: `tun:
  enable: true
  stack: mixed
  auto-route: true
  auto-detect-interface: true
  strict-route: true
  dns-hijack:
    - "any:53"
  route-exclude-address:
    - 192.168.0.0/16
    - 10.0.0.0/8
    - 172.16.0.0/12`,
        },
      },
      {
        heading: '开启后验证虚拟网卡与全链路接管',
        paragraphs: [
          '打开命令行运行 ipconfig /all 查看是否新增了一张名为 Meta 的 Wintun 适配器；然后关闭浏览器系统代理，直接用 PowerShell 测试访问海外站点是否成功。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '安装 Service Mode 时提示安装失败、被杀毒软件拦截，或者服务装上后依然灰灯。',
      diagnosis: [
        '检查 360、火绒或第三方安全管家是否拦截了 clash-verge-service.exe 注册为系统服务。',
        '若系统之前装过老版 Clash 残留服务，先以管理员命令行运行 sc delete clash-verge-service 清理后重新安装。',
      ],
    },
    riskAndRollback: {
      riskNote: '若关闭了 dns.enable 却强行启用 TUN + strict-route，会导致所有请求被吸入 TUN 网卡却找不到 DNS 解析而彻底断网。',
      rollbackSteps: [
        '断网时第一时间在 Verge 界面先关掉 TUN 开关，仅保留常规 Rule 系统代理恢复网络。',
        '若服务异常卡死，右键任务管理器结束 mihomo 进程并卸载 Service Mode 后重装。',
      ],
    },
    faqs: [
      {
        q: '为什么不能直接右键“以管理员身份运行”Clash Verge Rev 代替装服务模式？',
        a: '以管理员权限运行主程序虽然也能开 TUN，但会导致从普通权限软件拖拽文件、或者开机自启被 Windows UAC 拦截失效；安装 Service Mode 把提权隔离在后台服务才是最优雅稳定的设计。',
      },
      {
        q: 'TUN 模式下游戏加速效果比系统代理好吗？',
        a: '系统代理无法接管绝大多数游戏的 UDP 联机数据包，而 TUN 可以在三层同时接管 TCP 与 UDP，因此联机游戏和语音通话必须开 TUN。',
      },
    ],
    references: [
      { label: 'Clash Verge Rev 官方文档', url: 'https://www.clashverge.dev/' },
      { label: 'Mihomo TUN 官方配置规范', url: 'https://wiki.metacubex.one/config/inbound/tun/' },
    ],
    relatedSlugs: [
      'win11-wininet-winhttp-wintun-three-layers',
      'tun-stack-system-vs-gvisor-vs-mixed-selection',
      'wintun-driver-corrupted-or-blue-screen-recovery',
    ],
    relatedBrands: [],
    diagramId: 'TK-SVG-07',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-045',
    slug: 'v2rayn-core-routing-and-tun-migration-2027',
    shelf: 'C2',
    title: 'v2rayN 新版本多内核实战：Xray-core 与 sing-box 内核切换、自定义路由集与 TUN 接管',
    seoTitle: 'v2rayN 2027配置指南：切换sing-box内核、自定义路由与TUN模式',
    seoDescription: '详述v2rayN多内核切换（Xray-core vs sing-box）、开启TUN接管、导入新规则集以及处理VLESS XHTTP与Hysteria 2兼容性设置。',
    primaryKeyword: 'v2rayN切换sing-box内核TUN配置',
    searchIntent: '实操教程 / Windows 客户端',
    lead: '老牌极客最爱的 v2rayN 早已不再是早期只能切单节点的工具。现在的 v2rayN 同时兼容 Xray-core 与 sing-box 双引擎，支持开启内置 TUN 模式并细粒度定制路由规则集。',
    principleSummary: 'v2rayN 本身作为轻量前端壳，负责解析各类通用订阅与组装 JSON；在遇到 Hysteria 2、TUIC v5 或 AnyTLS 等协议及 TUN 接管时，将特定类型或全局内核切往 sing-box 能获得原生一体化的更好表现。',
    sections: [
      {
        heading: '双内核分工策略与版本切换设置',
        paragraphs: [
          '在 v2rayN 设置「Core 类型设置」中，默认 VLESS/VMess/Trojan 既可跑 Xray-core 也可切至 sing-box；但当节点采用 Hysteria 2、TUIC、WireGuard 或要求全量稳定 TUN 接管时，推荐启用 sing-box 核心统一调度。',
          '而若遇到机场最前沿的 VLESS + XHTTP (SplitHTTP) 参数，目前 Xray-core 原生支持度最新最全，可针对该协议单独保留 Xray 内核映射。',
        ],
        bullets: [
          '开启 TUN 前同样需要以管理员权限运行 v2rayN（或配置对应的自动提升权限选项），避免虚拟网卡创建报错。',
          'v2rayN 界面底部状态栏可直观看到当前内核实际运行的混合端口与入站模式。',
        ],
      },
      {
        heading: '自定义 JSON 路由规则排除内网与局域网示例',
        paragraphs: [
          '在 v2rayN 的「路由设置 → 基础规则 / 自定义规则」中，可按如下结构把内网段、国内 GeoSite 以及目标研发域名分入对应 outbounds。',
        ],
        codeBlock: {
          lang: 'json',
          title: 'v2rayN sing-box 路由规则导出片段示例',
          code: `{
  "rules": [
    { "ip_is_private": true, "outbound": "direct" },
    { "rule_set": ["geosite-cn", "geoip-cn"], "outbound": "direct" },
    { "domain_suffix": ["anthropic.com", "github.com"], "outbound": "proxy" }
  ]
}`,
        },
      },
      {
        heading: '实时日志窗口排查路由命中技巧',
        paragraphs: [
          '打开 v2rayN 主界面底部「日志信息」并将等级调至 info，每条新访问请求都会打印命中了哪一条 rule 与最终出站标签（direct / proxy / block），非常直观。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '在 v2rayN 打开 TUN 后系统弹出报错或核心立刻退出，日志提示找不到 sing-box 可执行文件。',
      diagnosis: [
        '下载了不含内置核心的精简压缩包，缺少 bin/sing-box 目录下的内核文件。',
        '通过 v2rayN 菜单「检查更新 → 检查 sing-box 更新」（或在已代理下同步核心）补齐内核二进制并校验 SHA-256。',
      ],
    },
    riskAndRollback: {
      riskNote: '随意导入来源不明的第三方完整路由 JSON 会覆盖自带私有网段直连规则，导致公司内网与路由器后台打不开。',
      rollbackSteps: [
        '在修改自定义路由前先点击「导出配置备份」保存默认规则。',
        '若出现异常，直接将路由规则切回软件内置的「绕过大陆(Whitelist)」默认预设并重启内核。',
      ],
    },
    faqs: [
      {
        q: '普通用户用 Clash Verge Rev 好还是用 v2rayN 好？',
        a: '习惯传统节点列表、想玩 Xray XHTTP 与精细路由 JSON 且需要低内存占用的用户偏爱 v2rayN；偏爱复杂策略组联动、Sub-Store 与好看图形界面的用户偏爱 Clash Verge Rev。',
      },
      {
        q: 'v2rayN 支持直接导入 Clash YAML 订阅吗？',
        a: 'v2rayN 主要原生解析通用节点链接与 Base64 订阅及 sing-box JSON；遇到纯 Clash 格式订阅可先用标准通用链接或启用对应内置适配能力。',
      },
    ],
    references: [
      { label: 'v2rayN 官方 GitHub 仓库', url: 'https://github.com/2dust/v2rayN' },
      { label: 'sing-box Route 官方配置文档', url: 'https://sing-box.sagernet.org/configuration/route/' },
    ],
    relatedSlugs: [
      'win11-wininet-winhttp-wintun-three-layers',
      'xray-core-vs-mihomo-vs-sing-box-core-comparison',
      'vless-xhttp-splithttp-cdn-and-packet-splitting',
    ],
    relatedBrands: [],
    diagramId: 'TK-SVG-09',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-046',
    slug: 'flclash-cross-platform-mihomo-architecture',
    shelf: 'C2',
    title: 'FlClash 多端一致体验拆解：基于 Flutter + Mihomo 内核的桌面与移动配置迁移',
    seoTitle: 'FlClash配置教程：Flutter+Mihomo跨Windows/macOS/Android同步实战',
    seoDescription: '解析FlClash基于Flutter与Mihomo内核的多端一致界面与配置逻辑，讲解脚本覆写、WebDAV同步及内存优化要点。',
    primaryKeyword: 'FlClash跨平台配置教程',
    searchIntent: '客户端评测 / 跨端同步',
    lead: '如果你每天在 Windows 台式机、macOS 笔记本和 Android 手机三台设备间切换，装三款界面和规则逻辑完全不同的客户端会非常割裂。基于 Flutter 编写的 FlClash 用一套界面把 Mihomo 核心带上了全端。',
    principleSummary: 'FlClash 以 Flutter 统一 UI 渲染层并与原生 Go 编译的 Mihomo 核心通过本地通道通信，从而实现了桌面与安卓共享同一套 Profile 格式、覆写脚本与操作交互习惯。',
    sections: [
      {
        heading: '跨端迁移最省心的配置结构设计',
        paragraphs: [
          '在 FlClash 中，「配置（Profiles）」负责拉取机场订阅，「覆写（Scripts/Rules）」负责追加自定义分流与直连白名单，两者分离存储。这意味着你把同一条 WebDAV 同步目录关联到手机和电脑时，所有节点组和自定义脚本只需写一遍。',
          '在移动端开启增强模式或 TUN 时，FlClash 会自动接管 Android VpnService，并在桌面端提供虚拟网卡支持。',
        ],
        bullets: [
          '相比 Electron 架构软件，Flutter 渲染在某些精简环境下启动更快，且安卓端无需单独学另一套 UI。',
          '同步配置时建议关闭“同步敏感密钥到公网未加密空间”，使用个人私有加密 WebDAV。',
        ],
      },
      {
        heading: '通用 Mihomo 覆写清理与追加脚本示例',
        paragraphs: [
          '在 FlClash 覆写模块中添加极简脚本，可自动确保自定义 AI 与工作直连规则置于最前而不破坏原订阅节点组。',
        ],
        codeBlock: {
          lang: 'javascript',
          title: '跨端 Mihomo 安全前置规则追加脚本',
          code: `function main(config) {
  const customRules = [
    'DOMAIN-SUFFIX,anthropic.com,PROXY',
    'IP-CIDR,192.168.0.0/16,DIRECT,no-resolve',
  ];
  config.rules = [...customRules, ...(config.rules || [])];
  return config;
}`,
        },
      },
      {
        heading: 'Android 与桌面端功耗和后台内存差异注意',
        paragraphs: [
          '虽然内核相同，Android 端依然要遵从系统电池白名单保护并适当调低无用规则集体积（优先开启 .mrs），防止系统在锁屏后杀掉 Flutter UI 与后台代理进程。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '在电脑写好脚本后同步到手机 FlClash，结果手机端打开报错无法解析配置。',
      diagnosis: [
        '检查覆写规则中是否硬编码了桌面端才存在的本地文件路径（如 Windows C 盘路径或本地 hosts 路径）。',
        '跨端覆写脚本应只使用纯内存字段操作或远程 HTTPS rule-providers 链接，避免依赖本机盘符。',
      ],
    },
    riskAndRollback: {
      riskNote: '若同步工具在断网冲突时把空配置文件覆盖回 WebDAV 云端，会导致多台设备同时拉到坏配置。',
      rollbackSteps: [
        '在本地保存一份经过验证的导出备份包后再启用双向云端自动覆盖。',
        '一旦报错，在 FlClash 配置页暂时禁用自定义覆写脚本，恢复裸订阅运行。',
      ],
    },
    faqs: [
      {
        q: 'FlClash 和 Clash Verge Rev 都是 Mihomo 内核，主要差在哪里？',
        a: 'Clash Verge Rev 基于 Rust + Tauri，在桌面端服务模式、系统集成与精细插件化调试上非常成熟；FlClash 基于 Flutter，主打 Windows/macOS/Linux/Android 四端同一套界面与极简轻快体验。',
      },
      {
        q: 'FlClash 支持 iOS 吗？',
        a: '受限于苹果 iOS NetworkExtension 严苛的 50MB 内存红线与 App Store 分发环境，iOS 端一般选用原生 Swift 开发的 Shadowrocket、Stash 或基于 sing-box 裁剪优化的 Karing。',
      },
    ],
    references: [
      { label: 'FlClash 官方 GitHub 仓库', url: 'https://github.com/chen08209/FlClash' },
      { label: 'Mihomo 官方配置手册', url: 'https://wiki.metacubex.one/' },
    ],
    relatedSlugs: [
      'clash-verge-rev-service-mode-and-tun-setup',
      'android-cmfa-clash-meta-setup-and-per-app-proxy',
      'mihomo-override-script-js-and-yaml-merge',
    ],
    relatedBrands: [],
    diagramId: 'TK-SVG-08',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-047',
    slug: 'uwp-microsoft-store-loopback-exemption-fix',
    shelf: 'C2',
    title: '微软商店、Xbox 与 Copilot 桌面端无法走代理？UWP 应用回环隔离 (AppContainer) 解除方法',
    seoTitle: 'Windows UWP微软商店不走代理：AppContainer回环解除教程',
    seoDescription: '解析Windows UWP应用为何被安全沙箱禁止访问127.0.0.1本地代理端口，提供CheckNetIsolation命令行解除与恢复标准操作。',
    primaryKeyword: 'Windows UWP微软商店不走代理修复',
    searchIntent: '问题排查 / Windows 权限',
    lead: '明明系统代理开着、浏览网页丝滑流畅，可一点开 Microsoft Store、Xbox、Mail 或系统内置应用，转圈半天后无情报错“检查你的连接”。这不是代理端口挂了，而是 Windows UWP 安全沙箱主动拦住了本地回环访问。',
    principleSummary: '出于进程安全隔离，Windows AppContainer (UWP) 进程在默认情况下被系统内核禁止与本机环回地址 127.0.0.1 / ::1 建立 TCP 通信，导致它们即使读取了系统代理地址也无法把流量交给本机 7890 端口。',
    sections: [
      {
        heading: 'CheckNetIsolation 命令行放行与图形助手双路径',
        paragraphs: [
          '现代客户端（如 Clash Verge Rev 侧边栏工具箱）均自带一键“UWP 工具 (EnableLoopback)”弹窗，勾选微软商店或全选即可瞬间放行；若追求脚本化批量部署或在无界面排障时，Windows 原生自带的 CheckNetIsolation.exe 更加直接干净。',
          '放行之后无需重启电脑，只需彻底关闭微软商店窗口再重新打开，请求就能正常落入本地 7890 代理端口并走分流规则。',
        ],
        bullets: [
          '仅对真正需要连外网或走代理的 UWP 应用解除限制，保持最小权限原则。',
          '若已经全系统稳定开启 Wintun TUN 模式，多数 UWP 流量在发出物理网卡前即被虚拟网卡接管，往往无需额外解除回环（除非部分强制读取系统代理端口的应用）。',
        ],
      },
      {
        heading: 'Windows 原生 CheckNetIsolation 查看、放行与撤销指令',
        paragraphs: [
          '在管理员权限 PowerShell 中运行以下命令，可精准列出已放行的 UWP 应用容器并按包系列名添加或撤回。',
        ],
        codeBlock: {
          lang: 'powershell',
          title: '查看与配置 Microsoft Store 回环豁免',
          code: `# 1. 查看当前已经解除回环限制的 UWP 列表
CheckNetIsolation LoopbackExempt -s

# 2. 为 Microsoft Store 添加本地回环豁免
CheckNetIsolation LoopbackExempt -a -n="Microsoft.WindowsStore_8wekyb3d8bbwe"

# 3. 如需撤销该豁免，使用 -d 参数
# CheckNetIsolation LoopbackExempt -d -n="Microsoft.WindowsStore_8wekyb3d8bbwe"`,
        },
      },
      {
        heading: '系统代理下微软商店下载卡在“正在获取”的补充原因',
        paragraphs: [
          '有时放行后商店列表能加载，但点下载安装依然慢或报错。这是因为大安装包由境内 CDN 与海外校验交织，建议将 *.mp.microsoft.com 等微软大文件下载 CDN 加入直连规则，同时让账号鉴权走代理。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '执行 CheckNetIsolation 放行后，打开 Xbox 应用依然无法登录微软账户。',
      diagnosis: [
        'Xbox 客户端登录实际会拉起多个关联系统组件容器（如 XboxIdentityProvider 与 SignInAssistant）。',
        '可在客户端内置的 UWP Loopback 工具里同时勾选全部 Microsoft.Xbox 相关条目后重试。',
      ],
    },
    riskAndRollback: {
      riskNote: '若一股脑对电脑上所有陌生来源的 UWP 容器全部无差别解除回环隔离，会削弱 AppContainer 本身防止应用探测本机内网调试端口的隔离边界。',
      rollbackSteps: [
        '排查完毕后若不再使用系统代理而改用 TUN 模式，可运行 CheckNetIsolation LoopbackExempt -c 清理自定义列表。',
        '保留只针对 Microsoft.WindowsStore 与确实需要代理的特定 UWP 包豁免。',
      ],
    },
    faqs: [
      {
        q: '普通桌面安装的 Chrome、VS Code 或微信会受 UWP 回环限制影响吗？',
        a: '不会。传统 Win32 桌面程序不运行在 AppContainer 沙箱内，可直接连接 127.0.0.1 本地端口，只有从 Microsoft Store 安装的 UWP/MSIX 容器化应用才受此约束。',
      },
      {
        q: '为什么开启了 TUN 模式有时候商店还能直连或依然不需要管回环？',
        a: '当系统代理开关关闭、仅依靠 TUN 虚拟网卡时，UWP 进程直接向真实公网域名发起连接而不连接 127.0.0.1，自然不会撞上回环禁止策略。',
      },
    ],
    references: [
      { label: 'Microsoft AppContainer Loopback 文档', url: 'https://learn.microsoft.com/en-us/previous-versions/windows/apps/hh780593(v=win.10)' },
      { label: 'Clash Verge Rev 工具箱说明', url: 'https://www.clashverge.dev/' },
    ],
    relatedSlugs: [
      'win11-wininet-winhttp-wintun-three-layers',
      'clash-verge-rev-service-mode-and-tun-setup',
      'windows-winget-chocolatey-scoop-proxy-setup',
    ],
    relatedBrands: [],
    diagramId: 'TK-SVG-07',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-048',
    slug: 'windows-proxy-registry-cleanup-after-unclean-exit',
    shelf: 'C2',
    title: '代理软件异常闪退导致电脑彻底断网？清理 Windows 注册表残留代理的 3 种快捷方式',
    seoTitle: '关闭梯子后电脑打不开网页修复：清理Windows残留代理设置教程',
    seoDescription: '定位代理客户端非正常退出或死机导致Windows浏览器全盘断网的根因，提供图形设置、PowerShell一键重置与PAC清理三种快速恢复方法。',
    primaryKeyword: '关闭梯子后电脑打不开网页修复',
    searchIntent: '故障恢复 / Windows 应急',
    lead: '电脑突然蓝屏重启、或者直接从任务管理器强杀了代理软件，结果再次打开网页时不管国内百度还是海外网站统统报 ERR_PROXY_CONNECTION_FAILED。这是典型的系统代理开关残留没有被优雅清理导致的“假断网”。',
    principleSummary: '代理软件开启“系统代理”时会在 Windows 注册表写入 ProxyEnable=1 与 ProxyServer=127.0.0.1:7890；只有正常退出才会将其改回 0，若进程异常崩溃，浏览器就会一直傻等一个已无人监听的本地死端口。',
    sections: [
      {
        heading: '三种从快到稳的断网急救恢复方案',
        paragraphs: [
          '方法一（零命令图形恢复）：按 Win+I 打开「Windows 设置 → 网络和 Internet → 代理」，把「使用代理服务器」与「使用设置脚本 (PAC)」两个开关手动拨回关闭并点保存。',
          '方法二（重新打开代理软件再正常关闭）：重新启动一遍原来的客户端，哪怕连不上节点，只要点一下界面右下角托盘图标的「退出」即可自动触发清理钩子。方法三（终端脚本强制清空）：当图形界面卡死或 PAC 脚本锁死时，PowerShell 一行指令直接把注册表打回出厂直连态。',
        ],
        bullets: [
          'QQ 能登、微信能收消息但网页打不开，几乎 100% 是残留了死掉的系统 HTTP 代理。',
          '排查时务必同时检查 AutoConfigURL（部分 PAC 模式下软件写入的脚本字段）。',
        ],
      },
      {
        heading: 'PowerShell 一键清理全部系统代理残留脚本',
        paragraphs: [
          '可以把下面这段 4 行脚本存成 desktop 应急 bat/ps1 文件，往后遇到任何异常断网双击即可瞬间恢复浏览器直连。',
        ],
        codeBlock: {
          lang: 'powershell',
          title: '一键清除 Windows 残留 HTTP 与 PAC 代理配置',
          code: `$regPath = 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Internet Settings'
Set-ItemProperty -Path $regPath -Name ProxyEnable -Value 0
Remove-ItemProperty -Path $regPath -Name ProxyServer -ErrorAction SilentlyContinue
Remove-ItemProperty -Path $regPath -Name AutoConfigURL -ErrorAction SilentlyContinue
netsh winhttp reset proxy`,
        },
      },
      {
        heading: '预防再次卡死的习惯调整',
        paragraphs: [
          '关机或重启电脑前习惯性给代理软件几秒钟正常收尾时间；或者在开发工作流中直接切换到服务模式 TUN（若进程意外中止，部分虚拟接口驱动也会自动清理路由），减少频繁写入全局系统代理。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '确定把系统代理关掉了，但 Chrome 依然显示无法连接代理服务器。',
      diagnosis: [
        '检查 Chrome 右上角是否安装了 ZeroOmega / SwitchyOmega 浏览器扩展并手动锁定在某个情景模式。',
        '将浏览器扩展切回「直接连接」或「系统代理」，或关闭扩展自带的独立 SOCKS5 监听。',
      ],
    },
    riskAndRollback: {
      riskNote: '如果电脑运行在公司域控内网环境下，IT 部门可能通过组策略下发了强制企业 PAC 地址，强行清空可能导致访问不了公司内部系统。',
      rollbackSteps: [
        '删除 AutoConfigURL 前先查询并抄录原本的值，以便在公司内网需要时填回。',
        '个人家用电脑执行上述清理脚本完全安全无副作用。',
      ],
    },
    faqs: [
      {
        q: '为什么我卸载了代理软件，过两天系统代理还是自己被改回来了？',
        a: '检查后台是否还有其他加速器、网银安全控件、或者老旧浏览器插件在悄悄重写 HKCU Internet Settings 键，可用事件或启动项核查清理。',
      },
      {
        q: '重启电脑能自动修复这种系统代理残留吗？',
        a: '不能！因为 ProxyEnable=1 已经持久化写进了硬盘注册表，重启之后系统依然会继续读取这个错误配置，必须手动关闭或用脚本归零。',
      },
    ],
    references: [
      { label: 'Windows Internet Settings 代理注册表参考', url: 'https://learn.microsoft.com/en-us/troubleshoot/windows-client/networking/configure-proxy-server-settings' },
      { label: 'netsh winhttp 官方命令文档', url: 'https://learn.microsoft.com/en-us/windows-server/networking/technologies/netsh/netsh-winhttp' },
    ],
    relatedSlugs: [
      'win11-wininet-winhttp-wintun-three-layers',
      'browser-switchyomega-zeroomega-profile-split',
      'clash-verge-rev-service-mode-and-tun-setup',
    ],
    relatedBrands: [],
    diagramId: 'TK-SVG-07',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-049',
    slug: 'macos-clash-verge-rev-vs-stash-vs-surge-utun',
    shelf: 'C2',
    title: 'macOS 代理三选一：Clash Verge Rev、Stash 与 Surge 在 Apple Silicon 上的 utun 路由接管对比',
    seoTitle: 'macOS代理软件对比：Clash Verge Rev、Stash与Surge增强模式评测',
    seoDescription: '对比Apple Silicon Mac环境下Clash Verge Rev、Stash与Surge在utun虚拟网卡接管、休眠唤醒稳定性、规则兼容性与软件生态的优劣。',
    primaryKeyword: 'macOS Clash Verge Rev和Stash对比',
    searchIntent: '客户端选型 / macOS',
    lead: '换上 M 系列 Apple Silicon Mac 后，很多用户纠结到底该用免费开源的 Clash Verge Rev，还是买断制原生端 Stash 或老牌专业工具 Surge。这三者在 macOS 核心层 utun 增强模式上的差异非常鲜明。',
    principleSummary: 'macOS 原生通过 utun 虚拟网络接口与 scutil/pf/DNS 接口控制全系统转发；Surge 与 Stash 使用原生 Swift/ObjC 深度整合苹果 NetworkExtension 或底层框架，而 Clash Verge Rev 基于 Tauri 驱动 Mihomo Go 核心接管系统代理与 TUN。',
    sections: [
      {
        heading: '三款桌面端核心能力与工程成本对比',
        paragraphs: [
          '1. Clash Verge Rev：完全免费开源、跨平台一致性最高、直接支持完整 Mihomo 最新 .mrs 规则与 JS 覆写，搭配 TUN 后可无缝打通终端 zsh 与 Docker Desktop。',
          '2. Stash：基于苹果原生 UI 开发并与 iOS/tvOS 形成 iCloud 联动，内存极轻量，直接兼容多数 Clash YAML 规则体系；缺点是跨 Windows/Linux 无桌面端且高阶插件生态偏苹果体系。3. Surge Mac：功能最极致的网络调试与代理套件，但商业许可单价高且采用自有配置语法，需用 Sub-Store 等转换机场订阅。',
        ],
        bullets: [
          'M1/M2/M3/M4 芯片均需下载 arm64 (Apple Silicon) 原生构建包，切勿误装 Intel x86_64 转译版造成耗电上升。',
          '注重性价比与全平台统一规则选 Clash Verge Rev；重度苹果全家桶选 Stash；追求 HTTP 抓包重放调试选 Surge。',
        ],
      },
      {
        heading: '检查 macOS utun 接管路由与 DNS 生效命令',
        paragraphs: [
          '无论开启哪款客户端的增强模式 / TUN，都可以在 macOS 终端运行以下命令核实系统是否真实生成了 utun 接口及默认分流路由。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '查看 macOS utun 虚拟网卡与系统 DNS 状态',
          code: `# 1. 查看新创建的 utun 接口及接管路由网段
netstat -rn -f inet | grep utun

# 2. 查看当前 macOS Resolver 系统 DNS 配置变化
scutil --dns | head -n 30`,
        },
      },
      {
        heading: 'MacBook 合盖休眠唤醒后的网络重连表现',
        paragraphs: [
          'macOS 在合盖深度睡眠（Dark Wake）后常会挂起后台非原生套接字。在 Verge 中适当调短 keep-alive-interval 并确保使用原生 arm64 服务模式，能大幅减少开盖后前 5 秒网页打不开的延迟感。',
        ],
      },
    ],
    troubleshooting: {
      symptom: 'macOS 开启 Clash Verge Rev TUN 模式后，提示需要授权安装辅助工具 (Helper) 但反复弹出失败。',
      diagnosis: [
        '确认已把 Clash Verge.app 拖入系统的 /Applications 应用程序目录，不要直接在下载目录或磁盘镜像 DMG 里运行。',
        '打开「系统设置 → 隐私与安全性 → 登录项与扩展」，确保已允许对应后台服务运行。',
      ],
    },
    riskAndRollback: {
      riskNote: '如果同时在 Mac 上开了多个都号称接管增强模式或接管系统 DNS 的工具（例如 Stash 配 Tailscale 或 Surge 配 Verge），双方会互相覆盖 scutil --dns 造成全面解析异常。',
      rollbackSteps: [
        '同一台 Mac 上任何时刻只启用一套增强模式接管，测试另一款前彻底退出前一款。',
        '若退出软件后 DNS 仍卡在 198.18.x.x，在终端运行 sudo dscacheutil -flushcache 并去 Wi-Fi 高级设置里点“续租 DHCP”立即还原。',
      ],
    },
    faqs: [
      {
        q: 'Mac 上用系统代理和用增强模式 (TUN) 哪个更省电？',
        a: '平时纯网页浏览时系统代理更轻量省电；只要需要跑 Homebrew、Docker、Cursor/Claude 终端或苹果内置服务，开启 TUN 带来的功耗增量微乎其微且体验完整得多。',
      },
      {
        q: 'Stash 导入机场的 Clash 订阅需要单独转换吗？',
        a: '大多数情况下不需要，Stash 原生兼容主流 Clash YAML 规则集和代理协议格式。',
      },
    ],
    references: [
      { label: 'Clash Verge Rev macOS 安装指引', url: 'https://www.clashverge.dev/' },
      { label: 'Apple NetworkExtension 开发文档', url: 'https://developer.apple.com/documentation/networkextension' },
    ],
    relatedSlugs: [
      'macos-homebrew-curl-git-terminal-proxy-profile',
      'ios-and-macos-tailscale-with-proxy-coexistence',
      'macos-and-ios-private-relay-conflict-with-proxy',
    ],
    relatedBrands: [],
    diagramId: 'TK-SVG-11',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-050',
    slug: 'macos-homebrew-curl-git-terminal-proxy-profile',
    shelf: 'C2',
    title: 'macOS zsh 终端走代理优雅写法：一键开关函数、NO_PROXY 排除列表与 Homebrew 提速',
    seoTitle: 'macOS zsh终端代理配置：proxy_on函数、NO_PROXY与Homebrew加速',
    seoDescription: '提供优雅可控的macOS zsh终端环境变量开关脚本，包含NO_PROXY排除内网和localhost、git与Homebrew走本地代理验证实操。',
    primaryKeyword: 'macOS zsh终端代理与Homebrew配置',
    searchIntent: '实操教程 / macOS 开发',
    lead: '许多开发者习惯在 ~/.zshrc 里直接写死两行 export http_proxy=127.0.0.1:7890。结果哪天忘记开桌面代理软件，或者需要本地调试 localhost 后端接口、拉取国内内网仓库时，终端瞬间报错 502。把写死变量改成按需开关函数才优雅。',
    principleSummary: 'macOS 默认终端 Shell (zsh) 不主动读取系统网络设置里的网页代理，必须显式读取 HTTP_PROXY / HTTPS_PROXY / ALL_PROXY 与 NO_PROXY 环境变量，或由桌面客户端开启 utun 虚拟网卡透明接管。',
    sections: [
      {
        heading: '写死全局变量 vs 快捷函数 proxy_on / proxy_off',
        paragraphs: [
          '固定写死的最大痛点是“只要关了梯子，整个终端里 curl、brew、pip 全都跟着失灵”，甚至影响 IDE 启动的本地测试进程。',
          '封装一对轻巧的 `proxy_on` 与 `proxy_off` 函数到 `~/.zshrc`，需要加速 Homebrew、GitHub 或终端下载时敲一个指令秒开，用完随时清空。',
        ],
        bullets: [
          '务必设置完整的 NO_PROXY=localhost,127.0.0.1,::1,10.0.0.0/8,172.16.0.0/12,192.168.0.0/16。',
          '注意 curl 与 Python requests 遇到 ALL_PROXY=socks5:// 时可能仍尝试本地解析 DNS，写 ALL_PROXY=socks5h://127.0.0.1:7890 或直接用 http://127.0.0.1:7890 最稳。',
        ],
      },
      {
        heading: '可直接粘贴至 ~/.zshrc 的完整终端代理函数',
        paragraphs: [
          '这段配置同时兼容大小写环境变量（部分老旧 CLI 只认小写，部分新框架只认大写），末尾附带 brew update 与 ipinfo 快速校验命令。',
        ],
        codeBlock: {
          lang: 'bash',
          title: 'macOS ~/.zshrc 开关式终端代理与验证命令',
          code: `proxy_on() {
  export http_proxy="http://127.0.0.1:7890"
  export https_proxy="http://127.0.0.1:7890"
  export all_proxy="socks5h://127.0.0.1:7890"
  export HTTP_PROXY="$http_proxy" HTTPS_PROXY="$https_proxy" ALL_PROXY="$all_proxy"
  export NO_PROXY="localhost,127.0.0.1,::1,192.168.0.0/16,10.0.0.0/8,172.16.0.0/12"
  export no_proxy="$NO_PROXY"
  echo "Proxy ON -> 127.0.0.1:7890"
}
proxy_off() {
  unset http_proxy https_proxy all_proxy HTTP_PROXY HTTPS_PROXY ALL_PROXY no_proxy NO_PROXY
  echo "Proxy OFF"
}
# 验证：proxy_on && env | grep -i proxy && curl -I https://github.com`,
        },
      },
      {
        heading: '配合 Homebrew 更新大包的混合提速思路',
        paragraphs: [
          '执行 `proxy_on` 后再运行 `brew update && brew upgrade`，原本卡死在 GitHub API 或 Bottle 二进制下载的步骤即可恢复满速；如果装了桌面端 utun 增强模式，甚至无需手敲函数也能直通。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '运行 proxy_on 后执行 curl 测试本地开发的 localhost:3000 却返回 502 Bad Gateway。',
      diagnosis: [
        '检查 NO_PROXY 变量中是否漏掉了 localhost 或 127.0.0.1，或者个别老旧二进制工具只识别小写的 no_proxy。',
        '确保脚本同时导出了大小写两份 NO_PROXY 与 no_proxy，并排除所有私有网段。',
      ],
    },
    riskAndRollback: {
      riskNote: '若在全局 ~/.zprofile 中永久导出了指向某端口的环境变量，一旦该代理端口被占或客户端没开，所有新开 GUI 工具的子进程都会连环超时。',
      rollbackSteps: [
        '不要在 ~/.zprofile 写入硬编码代理，只放在按需触发的函数里并及时调用 proxy_off。',
        '修改 ~/.zshrc 后运行 source ~/.zshrc 即可立刻生效或回退。',
      ],
    },
    faqs: [
      {
        q: '我的客户端端口不是 7890（比如是 7897 或 10808）怎么办？',
        a: '打开你的桌面客户端“设置”查看当前的 Mixed Port（混合端口）具体数字，替换上方脚本里的 7890 即可完全适用。',
      },
      {
        q: '为什么设置了 https_proxy，写的地址开头却还是 http:// 而不是 https://？',
        a: '因为环境变量里的协议前缀指的是“你的软件连往本地客户端端口所使用的代理协议类型”（本地明文 HTTP 代理隧道），并非目标网站协议；如果错写成 https://127.0.0.1:7890 反而会因本地端口不是 TLS 服务而报错握手失败。',
      },
    ],
    references: [
      { label: 'curl 官方环境变量代理文档', url: 'https://curl.se/docs/manual.html' },
      { label: 'Homebrew 官方文档', url: 'https://docs.brew.sh/' },
    ],
    relatedSlugs: [
      'macos-clash-verge-rev-vs-stash-vs-surge-utun',
      'socks5-vs-http-proxy-protocol-for-local-tools',
      'git-https-and-ssh-over-443-proxycommand',
    ],
    relatedBrands: [],
    diagramId: 'TK-SVG-11',
    updatedAt: '2026-12-10',
  },
];
