import type { FullArticleRecord } from '@/types/core';

export const BATCH_08_ARTICLES: FullArticleRecord[] = [
  {
    id: 'TK-176',
    slug: 'ipv6-dual-stack-leak-when-proxy-only-handles-ipv4',
    shelf: 'C5',
    title: '三大运营商已普及家庭 IPv6：当你的机场仅代理 IPv4 时，AAAA 记录是如何静默泄露真实 IP 的？',
    seoTitle: '机场不支持IPv6导致真实IP泄漏修复：RFC 6724双栈优先与过滤AAAA策略',
    seoDescription: '解析家庭宽带与4G/5G全面下发原生IPv6后，当代理机场或规则仅支持IPv4时操作系统如何遵循RFC 6724默认优先通过原生IPv6直连海外网站从而暴露真实身份及撞墙断流，提供Mihomo ipv6: false及防火墙禁发修复方案。',
    primaryKeyword: '机场不支持IPv6导致真实IP泄漏修复',
    searchIntent: '隐私安全 / IPv6 必读',
    lead: '明明打开软件连上了香港的纯正代理节点，访问普通英文科技站都正常，偏偏去测一下“我的公网 IP 泄露检测页”，页面顶部居然赫然顶着一条长长的 **`2409:8a55:...` 中国移动/电信原生 IPv6 地址**，甚至打开原生支援双栈的 Google 或 ChatGPT 时卡在那里死等半天进不去！这不是代理失效，而是你的家庭宽带早已经默默为你配好了直通外网的原生 IPv6。',
    principleSummary: '根据互联网双栈连接优先级标准 **RFC 6724**（以及现代浏览器的 Happy Eyeballs 竞速机制），只要一个目标网站同时拥有 `A (IPv4)` 和 `AAAA (IPv6)` 两条 DNS 记录、而且你电脑本地网卡也拿到了可用的运营商公网 IPv6 地址，**系统会默认把 IPv6 的通信优先级排在 IPv4 前面**！如果你购买的商业机场大部分节点、或者本地路由器代理配置只接管转发了 IPv4 流量（未开启 `tun.inet6` 接管及机场落地不支持 IPv6 出站），浏览器拿到海外站点的 `AAAA` 记录后就会直接顺着你家物理网卡上的原生 IPv6 网关直飞出国——既在国际墙边撞得头破血流、又白纸黑字地向对手网站直吐你家真实物理省份的 IPv6 地址。',
    sections: [
      {
        heading: '理解“双栈撕裂漏网”的三步发生路径',
        paragraphs: [
          '想象你在客厅连上家里普通 Wi-Fi（运营商光猫早已自动通过 SLAAC/DHCPv6 下发了一串全球可达的公网 IPv6 前缀给你的手机和电脑），再打开了一家仅仅提供纯 IPv4 出口节点或者在本地配置关闭了 IPv6 拦截的代理软件。',
          '当你在浏览器访问支持双栈的某海外站点（比如 Cloudflare 托管博客、Google 或 YouTube）时：第一步，DNS 解析回吐了目标站点的 IPv6 (`AAAA`) 地址；第二步，你的代理软件在本地接管配置里面（比如只拦了 `0.0.0.0/0` IPv4 路由或机场落地压根没接入 IPv6）放过或根本不认 `::/0` 默认 IPv6 路由；第三步，操作系统毫不犹豫选了原生 IPv6 网卡一溜烟直接发包出境——轻则瞬间触发地区拦截报错，重则完全绕出你以为安全包裹着的代理隧道之外！',
        ],
      },
      {
        heading: '四平台及内核堵漏方案：从代理内核过滤 `AAAA` 与关闭 `ipv6: false` 起步',
        paragraphs: [
          '除非你明确知道自己租用的专线机场全部主力落地均原生提供稳定可用的全球高质量 IPv6 出站（并且你在本地全端路由器已经配妥了完整的双栈代理策略），否则最安全省心零踩坑的工业标准规范就是：**在代理核心层面明确关闭对代理侧无益的 IPv6 响应 (`ipv6: false`)，同时视环境在路由器拦截或由代理内核丢弃返还给客户端的外部 `AAAA` 记录（或在 TUN 模式下同步接管 `::/0` 将不需要的海外 IPv6 流量拦截转回 IPv4 / 禁止漏出直连）**！',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo 中防止 IPv4-only 机场环境下双栈 IPv6 偷跑直连泄露的规范设置',
          code: `# 1. 顶级配置开关：关闭内核自身解析及主动向节点拨号 IPv6（若机场不支持 IPv6 出站）
ipv6: false

dns:
  enable: true
  ipv6: false        # 核心：禁止 DNS 向下游客户端吐出海外站点 AAAA (IPv6) 解析记录！
  enhanced-mode: fake-ip

# 2. 若使用 TUN 模式防止手机/电脑走其它路径偷发 IPv6 出外网：
# 强烈建议使用支持双栈拦截的现代版本，并确保不要轻易放行未知 IPv6 直接逃出直连；
# 或者在旁路由场景直接关闭主路由下发至客户端的公网 IPv6 通告 (RA/DHCPv6) 最干净彻底！`,
        },
      },
      {
        heading: '如果你家里有公网 IPv6 想留给 NAS BT/远程连回家用，怎么“仅放内网及国内直连，绝对堵死海外 IPv6 漏出去”？',
        paragraphs: [
          '很多 NAS 玩家其实极其舍不得为了防止代理泄露就把家里好不容易要来的原生公网 IPv6 全家一刀切关掉——因为外网连回家里看 NAS 全靠 IPv6 免费穿透！既想留着家里合法的国内 IPv6 直连、又要绝对杜绝它漏去海外暴露或卡断网页，只需要做到以下两步分离：第一，NAS 设备与做种机器本就不走旁路由代理网关（见 TK-145），自然畅快享用完整原汁原味 IPv6；第二，对于所有连进代理客户端或经过旁路由分流的手机电脑，在 Mihomo 设 **`dns.ipv6: false`**（让代理引擎绝不返回任何海外 `AAAA` 地址，电脑拿到只有纯正 Fake-IP 或 IPv4 结果，迫使应用程序老老实实通过隧道发送 IPv4 请求！），同时对于确实只允许直连国内使用的站点（例如国内 PT Tracker）用规则放过或留直连通道即可兼得鱼与熊掌！',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我在客户端明明已经设了 `dns.ipv6: false`，可打开测试网检测 IPv6 泄露还是偶尔闪现自己真实的家里宽带 IPv6 地址！',
      diagnosis: [
        '优先排查 **浏览器内建 DoH 与 OS 并发直连解析**！如果浏览器开着自带加密安全 DNS（跳过了你软件设了 `ipv6: false` 的代理内核直接问外部拿回了 `AAAA` 记录），或者你只开了普通的“系统 HTTP 代理”却在跑某个底层直连支持 WebRTC/QUIC UDP 的桌面 App，它们直接拿着外部 IPv6 绕过 HTTP Proxy 端口一溜烟直飞出去！',
        '针对开启了系统代理却依然泄露 IPv6：果断切换开启 **TUN 模式** 并在 TUN 里确保接管并正确拒绝/封堵了海外 IPv6 出站（或者暂时在你的桌面网卡属性菜单取消勾选「Internet 协议版本 6 (TCP/IPv6)」测试对比，立即就能确认是否为双栈网卡直出泄露）。',
      ],
    },
    riskAndRollback: {
      riskNote: '如果在配置 OpenWrt 旁路由或者某单机桌面版强行暴力封杀全网一切 IPv6 数据包（比如在物理网卡下直接用极粗暴的一刀切防火墙 DROP 掉全网包括局域网 `fe80::/10` 链路本地通信的所有 IPv6 帧），可能导致苹果 AirDrop 隔空投送、Matter 智能家居配网或局域网内置邻近发现出现小范围降级故障！屏蔽直连泄密应优先针对公网全球单播前缀 (`2000::/3`) 与 `AAAA` 解析返回进行精准限制，保留基础链路本地通信。',
      rollbackSteps: [
        '若发现关闭全屋路由器 IPv6 之后导致特定需要纯 IPv6 连入的学校校园网内部系统或 PT 站点完全失联，立即在主路由恢复开关，改为仅在自己办公电脑代理端设置 `dns.ipv6: false` 与针对海外域名丢弃 `AAAA` 记录处理。',
        '若机场本身已经明确保障全线落地升级支持了双栈高速 IPv6，可尝试开启 `ipv6: true` 并用专业泄露站验证出口显示为香港/海外机房 IPv6 而非国内家宽地址后再长期保持。',
      ],
    },
    faqs: [
      {
        q: '“我直接把电脑网卡设置里的 `IPv6 协议` 勾取消掉”，会不会影响平时我国内上网看淘宝、刷抖音或者微信速度？',
        a: '对于绝大多数常规国内宽带用户日常桌面办公娱乐来说，取消勾选自己某台常用工作电脑的 IPv6（同时留着家里 NAS 自己正常用）**几乎感受不到任何负面影响**！国内 99.9% 以上所有商业应用、网站与网盘依然维持着完备极速的纯 IPv4 基础设施支持；只有在校园网（教育网免流只走 IPv6 场景）或者明确依赖纯 IPv6 内网穿透回家的设备才必须保持开启并用内核规则精细治理。',
      },
      {
        q: '如果我的机场正好支持双栈节点且我也想用 IPv6 看流媒体，应该怎么在客户端正确开启而不至于只用一半时出错？',
        a: '先决条件是必须**确定本地路由器代理软件本身处于能够完整拦截处理 IPv6 默认路由的状态**（例如在 Mihomo 开启 `ipv6: true` 及确保 TUN 配置的 `inet6-address` 正常就位、防火墙未丢弃 IPv6 TProxy 包），然后打开专业的双栈检测站点，亲眼看到“你的 IPv4 出口是新加坡节点 + 你的 IPv6 出口同样是那台新加坡节点”双绿全对，才算彻底合格！但凡出现“IPv4 在新加坡、IPv6 依然显示是中国杭州移动”，立刻把代理侧 `ipv6` 关回 `false` 别逞强！',
      },
    ],
    references: [
      { label: 'IETF RFC 6724: Default Address Selection for IPv6', url: 'https://datatracker.ietf.org/doc/html/rfc6724' },
      { label: 'Mihomo General & DNS IPv6 Configuration Docs', url: 'https://wiki.metacubex.one/config/general/#ipv6' },
    ],
    relatedSlugs: [
      'sing-box-ipv6-strategy-prefer-ipv4-vs-ipv4-only',
      'dns-leak-testing-and-fallbacks-leakage-fix',
      'ipv6-ula-vs-gua-and-nat66-controversy-in-proxy',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-27',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-177',
    slug: 'sing-box-ipv6-strategy-prefer-ipv4-vs-ipv4-only',
    shelf: 'C5',
    title: 'sing-box 里的 `domain_strategy` (`prefer_ipv4` vs `ipv4_only`) 与 `disable_dnscache` 正确搭配',
    seoTitle: 'sing-box domain_strategy prefer_ipv4配置：多处strategy与DNS缓存避坑',
    seoDescription: '清晰梳理sing-box配置中令人极易混用的三处domain_strategy与1.11/1.12版本新路线规则Resolve Action迁移差异，比较prefer_ipv4与ipv4_only的实战表现以及为何慎开disable_cache。',
    primaryKeyword: 'sing-box domain_strategy prefer_ipv4配置',
    searchIntent: '配置实战 / sing-box IPv6',
    lead: '刚从 Clash YAML 语法转学到 `sing-box` JSON，新手最常发懵的一个字段就是到处都在重复出现的 **`domain_strategy`**：入站 `inbounds` 里面有一个 `domain_strategy`，`dns` 全局和单条 DNS 规则里居然也有 `strategy`，甚至连出站拨号 `outbounds` 底下还藏着一个！更头疼的是随手填了 `prefer_ipv4` 以为万事大吉，一遇到老节点依然狂报错或者新版本警告字段已过时 (`deprecated`)。',
    principleSummary: 'sing-box 极度讲求模块化职责隔离，不同层级的解析策略管辖完全不同的链路段落：**DNS 规则与服务端全局 `dns.strategy`** 决定内核向外部 DNS 查询时到底拉不拉回 `AAAA` 记录（`ipv4_only` 彻彻底底连问都不问不返回任何 IPv6，最彻底防止未接管 IPv6 漏泄！`prefer_ipv4` 依然会拿到双栈但优先把 IPv4 排前面）；**Outbound 拨号 `domain_resolver` / 旧版 `domain_strategy`** 控制代理客户端自己去连你的**机场物理域名节点本身**时到底用 IPv4 还是 IPv6 敲门！而在新版 **sing-box 1.11+ / 1.12** 中，传统放在 `inbound` 的嗅探解析策略更正式全面演进收拢成了清晰的 **`route.rules` 中的 `"action": "resolve"` 独立路由动作**！',
    sections: [
      {
        heading: '理清三个位置各自管什么：DNS 层、入站路由解析层、出站连机场节点层',
        paragraphs: [
          '**1. `dns.strategy`（全局 DNS 返回过滤策略）与规则 `dns.rules[].strategy`**：当你家机场不支持 IPv6 或你想杜绝一切双栈泄露，请毫不犹豫在全局或者针对境外规则写 **`"ipv4_only"`**！记住它比 `"prefer_ipv4"` 更强悍：`prefer_ipv4` 仅仅把 IPv4 排在回答第一位，如果恰巧某个目标海外小站只有 `AAAA` 或某端应用非要查 `AAAA` 仍会放行返回；而 `ipv4_only` 则一刀剪断屏蔽对 AAAA 的所有应答响应！',
          '**2. 出站节点的节点域名解析策略 (`domain_resolver` / 旧 `domain_strategy`)**：当你导入了一台机场节点写了域名 `hk.airport.com`，如果你的本地家庭宽带没有通畅稳定的出境 IPv6 或者机场国内入口只在电信 IPv4 端口监听，却偏偏那个入口域名自己顺手挂了条残废测试 IPv6 AAAA 记录——此时你**必须给节点出站（或者 `direct` 直连默认出站）配好 `ipv4_only` / `prefer_ipv4`**，不然 sing-box 每次拨号敲门先傻傻去撞死那条不通的 IPv6 地址，报错连接超时！',
        ],
      },
      {
        heading: 'sing-box 1.11+ 标准 `dns` 与 `route` Resolve 动作完整 JSON 范例',
        paragraphs: [
          '顺便留意配置中的 `disable_cache` / `disable_expire` 开关：**除非你在做极其严格的实时测绘开发调试，永远不要盲目在全局 DNS 开 `"disable_cache": true`**！关闭 DNS 缓存会导致每一个重复小网页图标每次点击都重新跑完高延迟远端域名查询，不仅拖慢网页响应几十倍，还会极高频轰炸上游加密服务器招致限流屏蔽！',
        ],
        codeBlock: {
          lang: 'json',
          title: 'sing-box 1.11+ 规范配置 ipv4_only、resolve 路由动作与合理 DNS 缓存示范',
          code: `{
  "dns": {
    "strategy": "ipv4_only",
    "disable_cache": false,
    "rules": [
      { "rule_set": ["geosite-cn"], "server": "dns-direct", "strategy": "ipv4_only" },
      { "rule_set": ["geosite-geolocation-!cn"], "server": "dns-remote", "strategy": "ipv4_only" }
    ]
  },
  "route": {
    "rules": [
      { "action": "sniff" },
      { "protocol": "dns", "action": "hijack-dns" },
      { "rule_set": ["geosite-cn", "geoip-cn"], "outbound": "direct" }
    ],
    "default_domain_resolver": {
      "server": "dns-direct",
      "strategy": "ipv4_only"
    }
  }
}`,
        },
      },
      {
        heading: '何时把 `ipv4_only` 改成 `prefer_ipv4` 甚至 `prefer_ipv6`？',
        paragraphs: [
          '假设你身处极少数特殊的环境：**比如你的高校教育网只有 IPv6 才免流不计费、且你租到了明确完美支持原生 IPv6 入口连接的特殊机场或者自建双栈服务器**——那么针对 `proxy` 出站节点域名解析 (`default_domain_resolver` / 出站节点拨号层)，就该巧妙反过来指定 `prefer_ipv6` 让你的机场流量顺着宽敞免费高速 IPv6 通道直奔机场入口！而在节点穿透出去之后的内部业务流量侧 (`dns` 内部转发)，若机场落地机没有健全 IPv6 能力依然继续死守 `ipv4_only` 保护内层业务绝不掉链。分层控权，游刃有余。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我按老版本教程给 sing-box 的 `inbounds` 里面写了 `"domain_strategy": "ipv4_only"`，升级到新版核心后启动终端疯狂刷黄字警告 `deprecated` 甚至未来版本直接报语法解析错！',
      diagnosis: [
        '从 sing-box **1.11.0 及 1.12.0** 的重大规则体系重构之后，原来放在 `inbound` 里面的 `sniff` 和 `domain_strategy`（以及原本出站拨号上的简单旧写法）被官方宣布废弃并全面规范迁移成独立的 **`route.rules` 中的 `"action": "sniff"`、`"action": "resolve"` 动作及 `default_domain_resolver`**（参考 TK-063）！',
        '参照官方迁移文档或上面新版标准 JSON 写法，将旧式 `inbound` 内置选项删除并挪移到规范的 `route.rules` 顶部与 `default_domain_resolver` 结构中一秒消除警告。',
      ],
    },
    riskAndRollback: {
      riskNote: '若在一台专门依赖纯 IPv6 连入服务器（无合法通畅 IPv4 出口）的纯单栈 IPv6 VPS 或特定教育网直连环境下盲目把最外层全局都死板写死成了 `"ipv4_only"`，这台设备会当场彻底盲掉找不到任何可用的出站节点服务器地址直接断网失联。',
      rollbackSteps: [
        '若是升级核心遇到旧 JSON 报错无法启动服务，先立刻在终端执行 `sing-box check -c config.json` 精准读取哪一行已被弃用或报错并依报错指引调整结构。',
        '针对原本开着 `ipv4_only` 导致国内某必须依赖仅提供 IPv6 解析才能接入的纯 IPv6 内网资源/PT 站点失联时，在 `dns.rules` 最靠前位置为该特定专属域名单开一条例外规则设回 `"strategy": "prefer_ipv6"` 或 `"prefer_ipv4"` 放行即可。',
      ],
    },
    faqs: [
      {
        q: '“在 `dns` 设置了 `"strategy": "ipv4_only"` 之后，我电脑通过 `Fake-IP` 访问网站还会产生真实的远端解析限制吗？”',
        a: '如果命中了启用 Fake-IP 的路由规则，sing-box 会立即在本地生成虚假 IPv4 并把原本域名原文发去远端机场节点处理（远端节点自己按其自己出站环境选择访问目标站最稳的一侧，不受你本地策略阻挠）；而所有走向直连 (`direct`) 或者 `Redir-Host` 真实查询的条目才会严格应用你写的 `strategy: ipv4_only` 砍掉 AAAA，防止本机发生双栈直出泄漏！',
      },
      {
        q: '如果开启了 DNS 缓存（即保持 `disable_cache: false` 默认），但某个网站刚换了服务器 IP 怎么办？它会一直卡死在过期缓存吗？',
        a: '放心！现代内核的 DNS 缓存是严格遵守上游权威返回记录自带的 **TTL（Time To Live 存活时间秒数）** 机制自动到期淘汰重查的——只要记录一到期（大多数现代 CDN 为 60–300 秒）就会优雅自动重新拉取最新地址；真正拖垮性能且无意义的仅是把整个缓存引擎全部暴力关掉 (`disable_cache: true`) 逼着每微秒查一次。',
      },
    ],
    references: [
      { label: 'sing-box Official DNS Strategy & Rules Docs', url: 'https://sing-box.sagernet.org/configuration/dns/' },
      { label: 'sing-box 1.11+ Route Actions & Migration Notes', url: 'https://sing-box.sagernet.org/migration/' },
    ],
    relatedSlugs: [
      'sing-box-1-11-srs-rulesets-and-dns-refactor',
      'ipv6-dual-stack-leak-when-proxy-only-handles-ipv4',
      'sing-box-rule-actions-sniff-and-hijack-dns',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-25',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-178',
    slug: 'webrtc-stun-ip-leak-in-browsers-and-electron',
    shelf: 'C5',
    title: '只靠代理无法拦住 WebRTC STUN 探测？Chrome、Edge、Firefox 与指纹浏览器的真 IP 防护设置',
    seoTitle: 'WebRTC泄露真实IP怎么关闭防护：Chrome策略与TUN接管STUN机制解析',
    seoDescription: '深入解释浏览器内嵌WebRTC引擎绕过常规系统HTTP/SOCKS代理端口直连STUN服务器暴露本机私网及家庭公网IP的底层机理，对比Chrome/Firefox防护设置与使用全局TUN接管UDP的区别。',
    primaryKeyword: 'WebRTC泄露真实IP怎么关闭防护',
    searchIntent: '隐私加固 / 浏览器安全',
    lead: '做海外账号、跨境业务或者极度在意匿名性测试的人常被吓出一身冷汗：已经在 Chrome 上配好了严密代理扩展（比如 SwitchyOmega 连着 127.0.0.1:7890）、检查 IP 查询页显示明明是纽约地址——结果刚一点开 **WebRTC Leak Test** 检测网站，屏幕竟然白纸黑字打印出了你**中国家里的真实公网宽带 IP 和甚至内网网卡 IP `192.168.10.50`**！明明代理开着好好的，浏览器自己怎么把老底全掀给了人家？',
    principleSummary: '问题出在传输协议隔层：**传统 Chrome 系统 HTTP 代理或常规 PAC 脚本只管得了浏览器的 TCP HTTP/HTTPS 页面请求**，而设计用来支持网页端实时音视频通话与低延迟点对点传输的 **WebRTC 引擎** 底层会跳过浏览器常规 HTTP 代理通道，直接由底层 C++ 套接字向外发送原汁原味 **UDP STUN 探测包**（比如悄悄敲一下 `stun.l.google.com:19302`），问清你电脑物理网卡直接对外的真公网 IP 并打包进 ICE 候选列表中发还给当前浏览网页的 JavaScript！想堵死它只有两条路径：**要么在应用侧把浏览器的 WebRTC 策略改死为 `disable_non_proxied_udp`（禁止绕开代理偷发裸 UDP）；要么直接在电脑系统层打开代理客户端完整的 `TUN` 虚拟网卡模式且确保机场节点完整开启 `udp: true` 接管全网一切 UDP 包！**',
    sections: [
      {
        heading: '理解为什么“装个普通扩展插件”防 WebRTC 经常防了个寂寞（甚至暴露更明显）',
        paragraphs: [
          '不少新手看见商店里有一大堆所谓免费“WebRTC Leak Shield / Disable WebRTC”小扩展，兴冲冲装上去测了一把确实看不见真实 IP 了，于是以为万事大吉。殊不知很多简单粗暴的第三方小扩展原理仅仅是暴力向网页注入 JS 劫持覆盖掉 `RTCPeerConnection` 对象甚至直接把整个接口弄崩报 Undefined。',
          '在一些严格的高风控海外平台（比如跨境电商店铺后台、海外金融合规页、严格反爬虫 AI 验证页面）眼里，**一个正常人使用的正版桌面浏览器绝对不应该完全报错丧失 WebRTC 原生对象，或者故意返回乱编的假异常参数**！正确规范且极其自然隐蔽的防护手段应当通过**浏览器官方支持的原生隐私策略（如 `WebRTCIPHandlingPolicy: disable_non_proxied_udp`）+ 系统级全真 UDP 转发代理 (`TUN` 模式)** 协同实现——让 WebRTC 要么安静只报告走完代理后的纯净出口 IP（如果必须用在线网页语音会议），要么优雅收紧绝不绕过代理网卡吐露真实直连接口。',
        ],
      },
      {
        heading: 'Chrome / Edge / Firefox 防 WebRTC 绕过泄露实操配置命令',
        paragraphs: [
          '在现代 **Firefox** 里你可以直接输入 `about:config` 一键改动标准隐私配置项；而在 **Google Chrome / Edge** 中如今已经将过去那个 `flags` 菜单下的老选项彻底收归到了系统企业管理政策或隐私扩展官方标准 API **`disable_non_proxied_udp`**（或通过开启系统本地全流量 TUN 接管 UDP STUN 绕行，但请注意如果你用了 **Clash/Mihomo + 前面讲过的 `fake-ip-filter`** 排除列表里写着把 `stun.*.*` 放走给真实直连……停！思考一下你刚才是不是正好写进了 `stun.*` 排除直连！如果既要防 WebRTC 泄真 IP 又在配置写了放走所有 `stun` 去直连，那 STUN 依然会从直连网卡吐真公网 IP 出去！务必按自身场景取舍！）。',
        ],
        codeBlock: {
          lang: 'bash',
          title: 'Firefox / Chrome / macOS 策略层强制约束 WebRTC 绝不绕过代理偷发非代理 UDP',
          code: `# 1. Firefox 浏览器直接在地址栏打开 about:config 精准设置：
#    - media.peerconnection.enabled = false (彻底禁用WebRTC，注意网页语音视频如Meet将不能用)
#    - 或更优雅且不影响正常走代理打语音的限制模式：
#      media.peerconnection.ice.proxy_only_if_behind_proxy = true
#      media.peerconnection.ice.no_host = true  (隐藏内网局域网私网 IP)

# 2. Chrome / Edge 桌面管理员系统级官方策略（macOS 终端示范 / Windows 注册表同理）：
# 仅允许使用经由已配置代理或默认路由且隐藏非代理直出 UDP 接口：
# defaults write com.google.Chrome WebRtcIPHandlingPolicy -string "disable_non_proxied_udp"`,
        },
      },
      {
        heading: '核心权衡警告：千万别把“国内开黑/腾讯会议 STUN 防漏需求”跟“海外高度匿名防追踪需求”搞混！',
        paragraphs: [
          '刚才细心的读者肯定发现了一个超级精微的矛盾：为什么在 **TK-170** 讲日常使用的时候，建议在 `fake-ip-filter` 里放行 `stun.*`（直连解析拿到真实公网打通国内联机打洞和国内微信语音高清 P2P）；而到了这一篇讲匿名和海外账号风控防护时，又提醒警惕 WebRTC 通过 STUN 探测直接漏出真家庭 IP？',
          '答案就在**用途隔离分流**！对于普通日常混合上国内国外网站（需要打国内音视频通话和游戏）的主力电脑：常规日常下把代理开成 **`TUN` 全托管** 且保持对**国内直连 App** 放行（或者国内软件走白名单）、海外浏览器若在极高风控场景（如海外专门做电商或高严格防关联工作区）则专门**使用独立的隔离 Chrome Profile / 专职浏览器窗口，在该浏览器窗口中严密启用 `disable_non_proxied_udp` 策略（甚至关停本地非代理 UDP 且确保规则里发往国外检测域名和 STUN 一律强制进 `PROXY` 节点且绝不直出）**！把“日常便利娱乐”与“绝对隐私严格隔离工作区”划开两个浏览器配置文件，一辈子不吵架。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我已经开启了客户端的全局 TUN 模式并选了美国节点，可测 WebRTC Leak 时依然出现了 `192.168.x.x` 局域网 IP 甚至国内真 IP！',
      diagnosis: [
        '优先看是哪类 IP 漏了：**如果仅仅只是一串 `.local` 结尾或者内网 `192.168.x.x` (Host Candidate)**，现代浏览器已启用 mDNS 隐身技术替代大部分场景下的真实内网 IP 暴露，但在开启本地扩展或特殊设置下有时依然会吐露内网本地接口地址，通过设置浏览器 `no_host` 或使用 `disable_non_proxied_udp` 即可屏蔽局域网候选者。',
        '**如果赫然出现了真实的中国公网 IP (Server Reflexive Candidate)**，则说明你发的 STUN UDP 请求彻底滑出代理跑到家宽出去了！立刻检查三件事：① 客户端配置节点有没有忘记加 `udp: true`（或机场本身干脆禁用了 UDP）；② 你的配置里是不是顺手把 `stun.*` 或检测所用 STUN 站点的域名（如 `stun.l.google.com`）误加进 `DIRECT` 或者 `fake-ip-filter` 且后续匹配到了国内 IP 走直连出了门；③ 你的规则 `MATCH` 前面有没有放过非标端口直接 `DIRECT` 导致 UDP 19302/3478 溜走！',
      ],
    },
    riskAndRollback: {
      riskNote: '如果在日常平时还需要正常在网页浏览器打开 Google Meet、Zoom Web 版、Discord Web 语音或某些线上视频协作工具的主力浏览器里面暴力一刀切彻底关死整个 `media.peerconnection.enabled = false`，会导致这批纯网页在线视频会议系统瞬间麦克风摄像头彻底无法通话！切忌用一刀切彻底毁掉引擎方式代替优雅的代理策略控制。',
      rollbackSteps: [
        '如发现设置策略后网页端视频会议打不通声音画面，将 Firefox 配置从 `enabled=false` 改回 `true` 并改为仅开启 `proxy_only_if_behind_proxy`，或针对 Chrome 将全局强控改回到更加兼容正常的常规通道模式并依靠开齐全局 `TUN` 接管 UDP 路由来替代浏览器硬阉割。',
        '针对普通需要强匿名或跨境账户操作，永远使用**独立的干净浏览器配置文件（或独立浏览器环境）配好 `disable_non_proxied_udp`**，绝不把它跟日常国内开会看剧混在同一个浏览器容器里互相干扰。',
      ],
    },
    faqs: [
      {
        q: '像 Electron 套壳软件（比如桌面版 Discord、Slack、Notion 或者某些游戏客户端）里面也内置了 Chromium WebRTC 泄露真 IP 吗？',
        a: '会的！因为 Electron 本质上就是把完整 Chromium 内核塞进桌面应用程序里，同样带有内建网络引擎和 WebRTC；在只打开系统普通 HTTP 代理而没开底层系统全托管 **TUN** 的状态下，Electron 软件的实时语音包和网络探测非常容易自己直接绕过 `127.0.0.1:7890` 系统代理走物理网卡直连出门。开启可靠的客户端 **TUN 模式** 并在分流中把该语音域/进程完整包进来处理是保护各种桌面 Electron 客户端最省心的办法。',
      },
      {
        q: '“在电脑上装那种跨境电商专用的收费指纹浏览器”跟用“普通正版 Chrome + 多用户配置 + 靠谱代理”区别很大吗？',
        a: '如果是正经日常软件研发、用 ChatGPT/Claude、看文档以及个人跨境隐私安全防护，**正版 Google Chrome 配合独立 User Profile + 强健的本地 TUN / 干净独享代理 + 规范系统时区与 `disable_non_proxied_udp` 防护** 不仅足够干净可靠，更免去了将全部敏感登录 Cookie 上传同步给闭源第三方商业云指纹浏览器的额外供应链泄露风险！指纹浏览器仅仅主要服务于商业运营团队同时批量管理几百个高关联电商/社媒矩阵号防硬件指纹连坐的场景。',
      },
    ],
    references: [
      { label: 'Chrome Enterprise Policy: WebRtcIPHandling (disable_non_proxied_udp)', url: 'https://developer.chrome.com/docs/extensions/reference/api/privacy' },
      { label: 'W3C WebRTC Architecture & ICE Candidate Privacy Guidance', url: 'https://www.w3.org/TR/webrtc/' },
    ],
    relatedSlugs: [
      'dns-leak-testing-and-fallbacks-leakage-fix',
      'browser-ech-http3-bypassing-system-proxy-audit',
      'timezone-locale-and-browser-fingerprint-hygiene',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'shandianshu'],
    diagramId: 'TK-SVG-28',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-179',
    slug: 'browser-ech-http3-bypassing-system-proxy-audit',
    shelf: 'C5',
    title: 'Chrome 开启实验性 QUIC / DoH 后居然绕过了系统 HTTP 代理？浏览器内核直连隐患排查',
    seoTitle: 'Chrome QUIC绕过系统代理排查关闭：#enable-quic与DoH旁路安全审计',
    seoDescription: '揭秘仅开启桌面系统HTTP/SOCKS代理(非TUN)时，现代浏览器内部启用QUIC(HTTP/3)与内置安全DNS(DoH)后可能出现的直连旁路泄露或连接错乱现象，教你在chrome://flags核实与代理日志对比审计。',
    primaryKeyword: 'Chrome QUIC绕过系统代理排查关闭',
    searchIntent: '安全审计 / 浏览器',
    lead: '用机场很久的朋友最熟悉的习惯：日常电脑开个“开启系统代理 (System Proxy)”不爱开管理员权限 TUN 网卡，觉着轻量不干涉游戏和公司工具。然而近来不少人惊讶地发现，自己在仅挂系统 HTTP 代理时打开代理软件后台连接监控，怎么某几个明明白白支持新协议的现代大网站（比如某些 Cloudflare 边缘或谷歌服务）半条请求记录都没有留下，或者偶尔莫名卡在连接重置——其实浏览器自己正踩着 **QUIC (HTTP/3)** 跟 **Built-in DoH** 这两条暗道试图自己溜出去！',
    principleSummary: '传统的操作系统 HTTP 代理接口（`127.0.0.1:7890`）本质上是一条建立在普通 **TCP** 之上的转发命令。虽然正常情况下 Chrome 如果老老实实遵循系统显式 HTTP Proxy 配置会将大多数连接以 `HTTP CONNECT` 推入该代理口，但一旦涉及如下两种边角情景就会发生行为背离：**1. 当浏览器配置了自主内部加密 DoH 解析，其后台内部直接发起的 DNS 探测与 QUIC UDP 直连竞速测试（或者使用了不支持的扩展插件规则冲突）有时会触发不经由显式代理口直接试探物理网卡出站的直连旁路；2. 即使表面没偷跑成功，开着不匹配的浏览器 QUIC 竞速策略结合仅支持传统 TCP 代理的外部扩展常引发延迟抽风或奇怪握手卡顿**。唯有打开完整 **TUN 模式** 或精确核查关闭不协同的实验特性，才能够实现彻底无盲区治理。',
    sections: [
      {
        heading: '理解系统代理 (System Proxy) 的先天天花板与浏览器“自主意识”',
        paragraphs: [
          '千万记住：操作系统提供的“系统代理设置”（Windows Internet Options 或 macOS 网络里的 HTTP/HTTPS Proxy）其实是一份**“毫无强制约束力的君子协定通知”**！它仅仅向运行在系统上的程序广播告知“我这里有个 `127.0.0.1:7890` 代理口，麻烦你尽量把你的连接转过来”，至于某一个应用到底听不听话、什么时候因为某个特性（比如内置 QUIC UDP 直探、内置 DoH 解析、或者软件写死了跳过代理）绕开它直奔网卡——系统代理自己毫无防拦截权！',
          '这正是为什么现代代理工程越来越大力推行 **TUN 虚拟网卡（或者终端软件内严格配齐本地规则和禁止浏览器独自乱开两套方案）** 的最深层原因：在网络层直接一刀切死夺走系统默认路由门卫权，哪怕软件再有想法，发出去的一切 TCP 和 UDP 包在离开电脑物理接口那一微秒都逃不脱代理内核的法眼。',
        ],
      },
      {
        heading: '自查审计方法：核对 `chrome://flags`、`chrome://net-export` 与代理软件实况对照',
        paragraphs: [
          '如果你受限于单位环境权限或个人偏好暂时仍希望只开轻量级「系统 HTTP 代理」工作，怎么亲手审计确认浏览器究竟有没有越界私连呢？只需两步对比测试：打开浏览器隐私测试页或重点海外站点，同时在终端抓本地除 `127.0.0.1:7890` 之外对物理网卡外网地址发出的异常流量（尤其 UDP 443），以及检查 Chrome 设置中安全 DNS 与 QUIC 配置状态。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '浏览器 QUIC / DoH 配置核查项及终端验证物理网卡是否发生意外直连泄露',
          code: `# 1. Chrome / Edge 地址栏核心状态核查页面：
#    - chrome://settings/security  -> 排查并关闭「使用安全 DNS」，避免绕过代理内核规则自己发查询！
#    - chrome://flags/#enable-quic -> 若遇仅用系统HTTP代理频发卡顿或直出异常，排查调整 Disabled 对比
#    - chrome://net-internals/#dns -> 清除浏览器内置过时 DNS 缓存与主机解析池

# 2. Linux/macOS 快速抓包核实：在仅开启系统代理时，看真实物理网卡 (如 en0) 是否漏发了直往外部 443 UDP QUIC 包：
# sudo tcpdump -i en0 -n "udp port 443" -c 20`,
        },
      },
      {
        heading: '结合“ECH + HTTP/3 + DoH”新标准时代，日常到底应该怎么设置浏览器？',
        paragraphs: [
          '这里给出明确干脆的工程标准化落地结论：**第一步，如果你使用的是标准代理软件的 `TUN` 虚拟网卡模式（强烈推荐日常主力首选！），你可以放心让浏览器保留现代特性开启（或者把安全 DNS 关掉唯一交给底层的代理核心的加密分流 DoH+Fake-IP 来总管避免双头马车），因为代理内核自己会把一切 UDP 443 / TCP 443 统一收入囊中，甚至连基于 TUN 下能正常跑的节点都能享受真实 HTTP/3！** 第二步，如果你处于**只开了轻量化系统 HTTP 代理（不开 TUN）且使用了第三方浏览器分流扩展如 SwitchyOmega/ZeroOmega** 的场景：切记去关闭浏览器自身内建的加密 DoH，并随时对照观察代理控制台实时连接日志，确保高敏感访问行为确确实实经过了你指定的海外节点出站而不曾从本地漏网偷跑。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '仅开桌面代理软件的「系统代理」没有开 TUN，每次打开部分托管在 Cloudflare 上的海外博客，偶尔卡半天突然显示无法连接或者代理连接面板里面死活看不到这一条日志！',
      diagnosis: [
        '查明是不是开启了类似浏览器自带的某些“安全预加载/预解析 (Preload pages)”以及浏览器内置安全 DNS 在偷偷用当前本地默认网络（直连！）向外面尝试抢连或者查出真实污染 IP 后触发异常降级。',
        '打开 `chrome://settings/security` 关闭浏览器自带安全 DNS 与预加载网络动作、打开 `chrome://flags/#enable-quic` 尝试设为 `Disabled` 测试验证——或者直接一劳永逸激活桌面端客户端内置的 **TUN 服务模式** 让内核接管一切不再心悬！',
      ],
    },
    riskAndRollback: {
      riskNote: '如果在公用甚至未经严密隔离保护的不安全办公网络仅开启了“浏览器的扩展代理 + 关闭本地浏览器加密 DoH”，虽然防止了浏览器与代理打架，但一旦你在某个瞬间不小心关掉了桌面代理软件又没开启安全 DNS，那浏览器此后的普通访问就会短暂退回纯明文裸 UDP 53 查询状态！切换模式时需做到心里有数。',
      rollbackSteps: [
        '在验证调试禁用 `chrome://flags/#enable-quic` 后如果日后全部工作机已迁移至稳定顺畅的 `TUN` 虚拟网卡全栈接管体系且未见兼容性障碍，随时可将 Flags 拨回 `Default` 恢复标准现代浏览器全协议演进。',
        '保留一条命令行终端验证脚本（或打开客户端面板实时 Connections 窗口刷新网页观察是否有命中记录）作为验证新机器防绕过漏网的常规质检动作。',
      ],
    },
    faqs: [
      {
        q: '如果浏览器启用了实验性 ECH（加密 SNI），但我电脑开了系统 HTTP 代理，那 Chrome 发给代理的 `HTTP CONNECT` 请求头还会被隐藏吗？',
        a: '非常直击本质的观察！如果使用传统 HTTP 系统代理 (`127.0.0.1:7890`)，浏览器**在隧道建立步骤必须把你访问的真实目标域名明文写在 `CONNECT yourdomain.com:443 HTTP/1.1` 发给你本地电脑里的代理软件**（代理软件靠它才知道要去连谁、匹配什么规则分流，本地环回内并不会经过外网公网），紧接着建立加密直通隧道之后，你真正送给海外机场落地机再外发去目标网站的端到端内层加密握手里边，如果浏览器拿到了公钥就可以完整携带加密过的 ECH 载荷保护不被机场出口落地端以外路径偷看真 SNI！——唯独需要注意如果采用本地 `Fake-IP` 时浏览器自查外部加密 DoH 会导致无法配合核心正确走分流，所以核心总控还是交还代理内核自身统筹最好。',
      },
      {
        q: '为什么很多人一提起“仅开系统代理不够安全”，最爱拿 Chrome 跟命令行程序说事？',
        a: '因为现实世界远不止一个浏览器在联网：终端里的 `curl`、`git`、Python `pip`、Node `npm`、桌面软件更新器和某些原生客户端压根不看你 Windows/macOS 的「系统代理开关」，甚至部分 Electron 或后台进程即便看见也会在特定 UDP 与 DNS 查询阶段跳过系统 HTTP 代理！只有底层开启了规范配置过防泄露的 **TUN 虚拟网卡**，才能做到真正在操作系统的网卡大门处兜底一切应用程序。',
      },
    ],
    references: [
      { label: 'Chromium Network Stack & Proxy Resolution Mechanics', url: 'https://www.chromium.org/developers/design-documents/network-stack/' },
      { label: 'Cloudflare HTTP/3 (QUIC) & ECH Compatibility Reference', url: 'https://developers.cloudflare.com/ssl/edge-certificates/ech/' },
    ],
    relatedSlugs: [
      'ech-encrypted-client-hello-and-sni-privacy',
      'dns-leak-testing-and-fallbacks-leakage-fix',
      'webrtc-stun-ip-leak-in-browsers-and-electron',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-28',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-180',
    slug: 'verify-client-github-release-sha256-and-sigstore',
    shelf: 'C5',
    title: '警惕搜索引擎广告里的“假 Clash 官网投毒包”：用 PowerShell / Terminal 校验 GitHub Release SHA-256',
    seoTitle: '如何校验代理客户端安装包SHA256防投毒：识别假Clash官网木马全攻略',
    seoDescription: '揭露通过搜索引擎竞价广告高仿Clash Verge、v2rayN、Shadowrocket中文假官网捆绑远控木马盗窃助记词与浏览器Cookie的高危骗局，手把手教你核对GitHub真仓地址并用PowerShell/macOS终端算出SHA-256校验和比对验真。',
    primaryKeyword: '如何校验代理客户端安装包SHA256防投毒',
    searchIntent: '供应链安全 / 防木马',
    lead: '新电脑装系统、重找客户端，随手在常见搜索引擎框里敲一句“Clash 下载”或者“v2rayN 中文官网”，点开排在第一二条挂着“官方中文站 / 高速直连版”的精美网站把安装包装上电脑——**恭喜你，很有可能你的电脑已经在后台静默跑起了一套带远控权限、专偷加密钱包助记词与浏览器明文 Cookie 的定制版特洛伊木马！** 因为这些工具开源界根本极少搞什么中文付费官网，高仿域名全是黑产投广告钓鱼的完美诱饵。',
    principleSummary: '黑产团伙买通精准搜索关键词投放大量高度仿冒的“中文官网”，把正牌开源代码下载下来再顺手加壳混入远控木马重新打包放上高速国内下载站——界面打开跟正版长得一模一样甚至照样能用你的订阅连机场！然而正因为被私下篡改混入了哪怕 1 个字节的恶意代码，那个被污染安装包的 **SHA-256 密码学哈希指纹** 与正版开源项目 **GitHub Releases** 页面下官方自动化 CI/CD 构建产物公布的校验码（或者官方 Sigstore 数字签名）绝对百分百截然不同！养成“认准原始仓库域名 + 算一遍哈希比对再双击安装”的五秒习惯，能挡掉 99% 的供应链投毒灾难。',
    sections: [
      {
        heading: '认清三大常见“中文假冒钓鱼官网”套路，彻底戒除搜索盲点下载',
        paragraphs: [
          '第一大套路：**山寨域名买搜索广告排第一**。比如注册 `clashverge-cn.com`、`v2rayn-download.org`、`clashforwindows-official.net` 等极其逼真的域名加上精良中文图文说明书，直接骗过初来乍到的新手。记住：**主流开源核心工具几乎只托管在官方 `github.com` 仓库的 Releases 页面中！** 如果在非官方渠道看见所谓“直接提供 exe 高速安装包下载”而连真正开发者仓库地址都不敢贴出来的中文网页，百分之百打一个巨大红叉！',
          '第二大套路：**连“软件内部热更新”也要看源码可信源**。切勿从聊天群陌生人直接发来的 `xxx绿色免安装打包.zip` 解压运行，因为哪怕外层的 GUI 壳干净，黑产也可以悄悄把里面包裹着的内核二进制（如 `mihomo.exe` 或 `xray.exe`）替换掉！',
        ],
      },
      {
        heading: '用 Windows PowerShell / macOS / Linux 十秒核算 SHA-256 哈希指纹',
        paragraphs: [
          '下完正经渠道文件之后千万别急着狂点下一步！去 GitHub 官方 Releases 页面下方点开它官方公布的 `checksums.txt`（或发布页内直接标注的一长串 64 位十六进制 SHA256 值），然后在你电脑终端里对刚才躺进“下载”目录里的那个安装程序执行下面这唯一条校验指令，**逐位核对首尾及整段 64 个字母数字完全一致才准放行安装**！',
        ],
        codeBlock: {
          lang: 'powershell',
          title: 'Windows / macOS / Linux 三端校验客户端安装程序真实 SHA-256 哈希指令',
          code: `# 1. Windows PowerShell 计算刚下载安装包的 SHA-256（与 GitHub Release 页完全逐字对比）：
Get-FileHash -Path "$env:USERPROFILE\Downloads\Clash.Verge_setup.exe" -Algorithm SHA256

# 2. macOS 终端验证 dmg / pkg 安装包校验和：
# shasum -a 256 ~/Downloads/Clash.Verge_aarch64.dmg

# 3. Linux 终端验证 AppImage / deb 包校验和（支持自动配合官方 sha256sum.txt 文件检验）：
# sha256sum ~/Downloads/clash-verge.AppImage`,
        },
      },
      {
        heading: '除了核对包校验和，安装软件时的权限警惕底线',
        paragraphs: [
          '一个纯粹可靠的开源代理客户端在正常安装使用过程中，**绝对不会要求你关闭系统的 Windows Defender 杀毒防线“加入永久排除文件夹”**（偶有早期老旧开源打包因为没买高价商业微软代码签名被系统弹出 SmartScreen 未知发布者温和提醒属于正常，但绝不应当成借口把整个杀软关掉运行陌生黑盒程序！）；更**绝对不需要往电脑操作系统受信任根证书列表 (`Root CA`) 里静默强行装入任何一张来历不明的自签证书**！发现任意两条之一，立刻中止运行并全盘彻底查杀！',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我按着教程把文件算出了 SHA-256，可是官方 GitHub 发布页似乎忘记贴出校验码文件，我怎么知道手头下的包是不是真官方货？',
      diagnosis: [
        '优先直接点击确认浏览器地址栏当前所在的 URL 确实属于 **官方真实作者的 `github.com/<真实官方组织>/.../releases`**（而非拼写极其接近的高仿字母替换仓库，如把 `l` 换成 `I` 或 `1`），并且关注该官方仓正常的 Star 数、Commits 连续历史以及 GitHub Actions 官方自动化构建标记（带有官方 CI 构建记录与绿钩签名 `Verified` 的自动化产物最难假冒）。',
        '另外部分严谨大项目即使没单独放 `sha256.txt`，你直接点击 GitHub Releases 列表里下载资产旁边自带的绿色小图标或点开详情有时会自动展示官方由 GitHub 系统直接实时计算出的原生 `sha256:...` 指纹，核对无误即可安心！',
      ],
    },
    riskAndRollback: {
      riskNote: '一旦不小心从假官网下载并运行了带后门的木马修改版客户端（哪怕下一秒发觉不对立刻手动右键删掉了安装包！），恶意后台进程极其可能早已注入系统计划任务、篡改了浏览器配置并将你本地硬盘上的加密资产私钥、密码本数据库及登录状态全套拷贝窃取发送至攻击者服务器——简单“卸载那个假软件”**绝对不够补救**！',
      rollbackSteps: [
        '若确认曾运行过任意非官网可信源渠道的来历不明压缩打包代理软件，**第一时间直接将该机器彻底断网**！',
        '使用另外一台确定 абсолютно干净未受污染的健康设备，立即更改全部重要账号密码（邮箱、GitHub、云厂商、财务账户）、刷新所有网站已登录 Session 并果断转移全部数字钱包资产到重新生成的新离线安全地址；随后对那台感染电脑执行**全盘彻底抹除重装正版纯净操作系统**，切勿心存侥幸留着隐患继续用！',
      ],
    },
    faqs: [
      {
        q: '“如果不幸连 GitHub 官网自己在我这连都打不开，我第一次装代理软件怎么安全下到真正官方包？”',
        a: '极其实际的新人“鸡生蛋破冰问题”！如果电脑裸机还上不去 GitHub：千万别去百度随便搜一个陌生野鸡网站或者小网盘下载！最稳妥安全的破冰路径只有三条：① 找一位可靠且懂技术的熟人朋友，让他在海外环境直接从真 GitHub 官方仓下好顺便把官方 `SHA-256` 校验码发给你一起核对传过去；② 使用自带合规手机流量或者已经跑好可信软件的手机端（例如 iPhone 在正统外区 App Store 严密审核下载正版官方 Shadowrocket/Stash）安全下载后用手机开局域网共享端口（见 TK-168）连笔记本直奔真实 `github.com` 官网拉包；③ 对已知开源透明高公信力镜像，依然必须坚持拿另一独立途径核对真 GitHub 网页原版发布的 `SHA-256` 完全逐字匹配才运行！',
      },
      {
        q: 'Windows 的 `Defender` 有时候提示 `Trojan` 把某款开源免费小软件直接隔离了，那到底是真的有毒还是误报？',
        a: '如果那个文件**是从百分之百确认的原作者真 GitHub 官方仓库 Releases 页面下载、且经过了你亲手查验核对 `SHA-256` 一字不差**、而且仓库拥有上万 Star 长期开源透明受全社区安全审计——它偶尔触发 Defender 的启发式误报往往是因为 Go/Rust 编译出来的网络虚拟驱动或没买每年昂贵的商业 EV 代码签名证书引发的“无签名特征误判”；反之，只要文件**不是直接来自真实官方 GitHub 且算不出匹配校验和**，一旦杀毒报毒必须毫不犹豫视为 100% 真实木马立即隔离清除！',
      },
    ],
    references: [
      { label: 'GitHub Docs: Verifying Release Attestations & Artifacts', url: 'https://docs.github.com/en/actions/security-for-github-actions/using-artifact-attestations/using-artifact-attestations-to-establish-provenance-for-builds' },
      { label: 'Microsoft PowerShell Get-FileHash Reference', url: 'https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/get-filehash' },
    ],
    relatedSlugs: [
      'tls-ca-trust-boundary-never-install-unknown-root-ca',
      'browser-extension-privacy-hygiene-and-minimal-perms',
      'subscription-token-leakage-emergency-playbook',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-29',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-181',
    slug: 'subscription-token-leakage-emergency-playbook',
    shelf: 'C5',
    title: '机场订阅链接不小心传到 GitHub 或分享给陌生人怎么办？30 分钟应急重置与审计止损 SOP',
    seoTitle: '机场订阅链接泄露怎么紧急重置止损：30分钟权限注销与Git历史清除SOP',
    seoDescription: '清晰阐明为什么一条看似普通URL的机场订阅链接本身就是免密访问全额流量的最高权限凭据，提供不小心将包含Token的YAML/配置误提交至公开仓库或外传后的紧急30分钟重置审计与git filter-repo清理SOP。',
    primaryKeyword: '机场订阅链接泄露怎么紧急重置止损',
    searchIntent: '应急响应 / 账号安全',
    lead: '调试完路由器配置顺手推了一波备份上 GitHub，结果忘了设成私有仓库或者代码里直接硬塞着一条带有 `token=a8f9...` 的个人机场订阅链接；或者为了在群里问排错，直接原图截了一张带着完整订阅地址栏的画面甩进了百人微信大群——不用五分钟，有人悄悄把链接一贴自己软件里，你花钱买的年度几百 G 流量直接化身全网公共福利被狂吸见底，账号还随时可能因为“几十个异地 IP 同时狂刷”被机场封禁！',
    principleSummary: '在几乎所有现代机场面板体系中，**那条看起来平平无奇的 HTTPS 订阅 URL（以及上面携带的长串 `token=` 或随机 UUID）就是等效于免密码登录节点集群的全部最高授权通行证！** 拥有它的人无需知道你登录机场网站时的邮箱与密码，即可直接下载你全部节点 IP、端口与真实密码并无感消耗你的配额。发生泄露后，**“删掉公开文字/删掉 GitHub 仓库最新提交记录”本身毫无安全意义（互联网爬虫早已毫秒级抓取留底！）——唯一真正有效的止损动作是立即在机场官网控制台作废旧令牌 (`Reset Subscription Link`)、同步清理旧代码历史并更新名下其他连带设备！**',
    sections: [
      {
        heading: '为什么“在 GitHub 多推一个删掉链接的新 Commit”等于掩耳盗铃？',
        paragraphs: [
          '这是开发者在发生泄露事故时犯下的第一大天真错误：慌乱中赶紧打开编辑器把写错漏出来的 URL 删了重新 `git push` 提交一版盖上去。殊不知 Git 是全历史版本可回溯系统，随便任何人点开 **Commit History（提交历史）** 照样一眼看得一清二楚！而且更可怕的是，互联网上常年驻扎着成千上万只 7×24 小时死死盯着 GitHub 公开事件流（Public Events Firehose）专门扫描 `?token=`、`clash.yaml` 与密钥正则的自动盗号爬虫，一旦推上公网，**留给你的安全抢救窗口往往只有几秒到几分钟**。',
          '同理，千万记住：**只要你向任何人、任何第三方不知名的网页订阅转换器、任何社区讨论区展示并发送过真实订阅链接**，在安全审计意义上它就已经等于“永久性公开广播暴露”，绝对必须立刻执行重置销毁流程。',
        ],
      },
      {
        heading: '黄金 30 分钟应急止损与全面洗白 SOP 四步行动清单',
        paragraphs: [
          '一旦意识到自己不小心漏出了真实订阅链接或者节点配置文件：立刻停止手头其他所有工作，严格按这四步精准行动：',
        ],
        bullets: [
          '**第 1 步（0–2 分钟内最高优）：立即登录购买机场官方网页控制面板，找到「重置订阅信息 / 重置节点密码 (Reset Subscription Token / UUID)」按钮点击确认！** 这一步瞬间从机场后端根部切断了所有拿着旧订阅或已经导出旧 YAML 文件的白嫖者继续连接你节点与消耗流量的权力。',
          '**第 2 步（5 分钟内）：紧接着修改机场网站自己的账号登录密码**（防止万一同一处误传的截图中还捎带暴露了网站登录会话或者常用关联口令），查看后台“在线活跃设备/流量统计记录”确认是否产生了突增异常消耗。',
          '**第 3 步（15 分钟内）：用新重置出来的干净订阅链接替换更新回你自己所有安全受控的手机、电脑及软路由**（并留意在自建脚本中彻底脱离明文硬编码写死配置，改用 `.env` 或局部私密不被 Git 跟踪的 `.gitignore` 独立文件存放机密链接！）。',
          '**第 4 步（30 分钟内）：如果确实误提交进了 GitHub 等版本仓库，利用 `git filter-repo` 彻底重写重写洗净全库历史提交记录并强制覆盖推送**（注意：即使清洗后，对于泄露出去的那个旧 Token 也绝不允许偷懒不重置，清洗仅为合规卫生与彻底擦除残留）。',
        ],
        codeBlock: {
          lang: 'bash',
          title: 'Git 历史彻底清除泄露订阅 URL 文件或敏感字符串标准命令 (git filter-repo)',
          code: `# 1. 绝不仅依赖普通 git rm！使用官方推荐的 git filter-repo 彻底抹除全历史某泄露配置文件：
# (假设不小心将包含明文节点和密码的 my-clash-secret.yaml 推上去了)
git filter-repo --path my-clash-secret.yaml --invert-paths

# 2. 若需替换抹除某文件历史出现过的特定敏感 token 字符串：
# echo "old_leaked_token_here==>***REDACTED***" > /tmp/replacements.txt
# git filter-repo --replace-text /tmp/replacements.txt

# 3. 强制推送刷新远端并通知协同人重新拉取：
# git push --force --all`,
        },
      },
      {
        heading: '平时分享配置文件或问排错时的标准“防呆脱敏前置习惯”',
        paragraphs: [
          '在平时养成任何时候都要坚持的分享铁律：需要把 YAML/JSON 发给朋友帮忙排错、甚至喂给公共在线 AI 对话排查语法异常时，**永远先将 `proxies:` 那一整块包含 `server / port / password / uuid / public-key` 的区块、以及顶部注释里附带的订阅 URL 字符串全数整段删掉或者用 `***` 取代**——排查规则分流错误、DNS 冲突或格式语法错误，99.9% 的情况根本不需要看你具体那几个真实节点密码！此外，配置个人同步文件夹（例如用 iCloud / 网盘 / Git 同步跨电脑策略配置文件）时，把节点订阅和规则模板彻底拆分：公开仅同步纯规则模板与覆写逻辑，敏感个人订阅只留每台设备客户端加密本地存放。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我在官网已经点击过“重置订阅链接”并且更新好了我自己的电脑，可为什么面板里看着好像还是有人在扣我流量或者之前借过节点的朋友依然连着没掉？',
      diagnosis: [
        '查清楚机场后台提供的究竟是 **“仅重置了拉取订阅链接的地址随机码 (`sub_token`)”，还是连同“每个具体代理节点验证身份用的 `UUID / SS 密码` 一并彻底随机重新生成刷新”！**',
        '部分较老旧的机场面板把「重置订阅地址」和「重置节点连接密码 (`UUID/Password`)」做成了**两个分开的按钮**！如果你只重置了订阅网址而没点「重置 UUID/节点连接密钥」，已经提前下载了你昨天旧版节点列表 YAML 文件的盗刷者拿着里面的旧密码照样连得上节点狂抽你的流量！务必到账户面板里找找并同时刷新**节点连接密码 / UUID** 直到旧链接立刻实测全断为止！',
      ],
    },
    riskAndRollback: {
      riskNote: '不要图省事把自己常用的主机场账户或者自己手里的订阅链接直接以分享截图或文本形式长期分发给半熟不熟的微信群友“借用测试两天”——一旦对方随意开启高速多人分享或者顺手又转发给第三方，不仅很快彻底榨干套餐流量，更会瞬间触发机场自动化“审计账号共享/超限 IP 异常告警”而遭到无申诉余地的冻结销号！',
      rollbackSteps: [
        '如果不幸在机场系统后台发现已经被不明 IP 盗刷引起异常并发或流量超限警示，第一时间执行完整全套重置动作（重置订阅 URL + 重置连接 UUID/密码 + 重置账户登录密码）之后立即主动向工单说明情况，展现安全补救动作通常能获得合理协助。',
        '针对日常需借出临时测试网络给家人朋友的场景，宁可自己多掏十几块钱帮对方单独注册购买一张独立月付小套餐或者使用单月独立隔离小号，切忌拿主力大号到处散播主订阅令牌！',
      ],
    },
    faqs: [
      {
        q: '如果把机场配置上传到一个我设置成了 **Private（私密）** 的个人 GitHub 仓库里同步多台电脑使用，安全吗？',
        a: '比公开推上去安全无数倍，但仍非绝对无虞：一旦未来哪天你不小心手抖误把仓库权限切换成了 Public，或者同账号接入的某一个第三方授权 GitHub App 遭撞库攻击泄密，里面的全套明文凭证还是会瞬间沦陷；最佳实践仍然是把只包含分流规则、DNS 设置与插件的公共模板放私人/公开 Git 同步，而把核心敏感订阅密钥留在客户端本身（或放进加密的密码管理器如 Bitwarden / 1Password 保管，换新电脑复制一下即可）。',
      },
      {
        q: '“我把整个包含订阅链接的旧 GitHub 公开仓库直接一刀删掉了 (`Delete this repository`)”，那之前推上去的订阅还会被盗用吗？',
        a: '会的！千万别心存侥幸！开源安全社区早已反复验证过：只要公开推送到过 GitHub 超过 **1 分钟**，全球成百上千个自动化抓取归档引擎、AI 代码训练爬虫乃至专门扫 Token 的地下机器已经把那几 KB 提交快照拷贝下载到了别人的本地离线硬盘里，删掉原始仓库已经拦不住已经泄露出去的字符串；**只有去机场后端点按钮强制废除注销旧 Token + 重置节点连接密钥**，才能让拿到那串废字符串的黑客彻底一滴水都吸不出来！',
      },
    ],
    references: [
      { label: 'GitHub Official Docs: Removing Sensitive Data from a Repository (git filter-repo)', url: 'https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository' },
      { label: 'Sub-Store Security & Subscription Token Management Guide', url: 'https://sub-store.vercel.app/' },
    ],
    relatedSlugs: [
      'sub-converter-security-risk-and-local-binary-deployment',
      'airport-account-password-and-email-compartmentalization',
      'verify-client-github-release-sha256-and-sigstore',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-30',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-182',
    slug: 'airport-account-password-and-email-compartmentalization',
    shelf: 'C5',
    title: '机场账号安全隔离准则：为什么绝不能用微信常用密码或公司邮箱注册机场？',
    seoTitle: '注册机场用什么邮箱和密码最安全：防撞库隔离与密码管理器实践',
    seoDescription: '解析使用日常工作主力邮箱、微信支付宝常用相同密码注册边缘小众机场站点带来的严重撞库链式风险，提供基于密码管理器随机高强度密钥、邮箱加号别名或独立隔离注册邮箱的账号安全边界方案。',
    primaryKeyword: '注册机场用什么邮箱和密码最安全',
    searchIntent: '安全意识 / 账号隔离',
    lead: '平时上网填个注册表图省事，很多人习惯随手输进自己最顺手的那一套组合：“常用微信号关联主 QQ/公司工作邮箱 + 万年不变的那 1 套包含名字生日的常用密码”。拿这套去注册淘宝银行姑且还要担惊受怕，偏偏还有无数人拿着这把**身家性命万能钥匙**去随手注册网上买到的各种几十个不知名小网站甚至小众机场面板——某天小机场面板遇袭数据库一旦拖库流出，攻击者拿你的邮箱和密码一通自动化撞库，连你的核心工作邮箱、GitHub 甚至社交账号全部沦陷。',
    principleSummary: '账号安全管理的核心思维叫做 **“安全仓室隔离原则 (Compartmentalization)”**：把不同信任级别、不同运维安全实力的第三方站点之间彻底筑起防火墙，确保**哪怕最薄弱的一个边缘外部站点明天遭到全盘黑客脱库明文泄漏，它的伤害半径也死死锁死在那一个孤立的账号内部，绝对不可能通过“同邮箱 + 同密码撞库”或“暴露真实实名公司工作邮箱”顺藤摸瓜波及你的核心数字身份与财务命脉！** 落实下来只需两步：**独一无二绝不复用的高强度随机密码（20 位以上由密码管理器生成） + 非实名、与现实工作单位完全脱离的专属隔离注册邮箱**。',
    sections: [
      {
        heading: '拿真实公司邮箱/常用实名信息注册第三方边缘站点的三重隐患',
        paragraphs: [
          '第一重是 **密码撞库直接失守风险**：大量中小型商业面板往往缺乏大厂级别的加密存储与防暴力破解护盾（甚至极少数极其简陋早期的站点因为安全漏洞存在密码哈希脆弱、或者被黑客利用 SQL 注入整库导出打包卖进地下暗网数据池）。只要你在那个面板用的密码跟你的主 Gmail、GitHub、网银、甚至企业系统有哪怕一丁点规律复用，黑产自动撞库机三秒就会试着去撞开你的核心高价值账户。',
          '第二重是 **真实身份关联曝光风险**：试想如果注册邮箱直接用着 `zhangsan@your-company.com` 这样赤裸裸写着姓名与雇主公司名的官方企业邮箱，或者用实名制与手机号强绑定的主日常常用邮箱（一旦该邮箱在外部网站库中泄密连带上你的登录访问统计记录乃至付款时间点），相当于直接把自己单位背景和真实身份线索一起捆在了一起。',
        ],
      },
      {
        heading: '零成本打造绝佳数字隔离：密码管理器 + 独立隔离邮箱与别名生成规则',
        paragraphs: [
          '不用自己去费劲巴拉记住十套复杂乱码，更不需要买一大堆手机卡去开邮箱！现代密码工程配合 **开源密码管理器（如 Bitwarden / KeePassXC / 1Password）** 兼搭一个干净的 **非实名专属外区/独立隔离注册邮箱（或者支持别名功能的邮箱服务如 Proton / Fastmail / SimpleLogin / 独立域名路由）**，即可彻底完成全网一键完美隔离。',
        ],
        codeBlock: {
          lang: 'text',
          title: '账号安全仓室隔离注册标准检查清单 (Compartmentalization Checklist)',
          code: `1. 注册邮箱选择原则：
   ❌ 严禁使用：公司企业工作邮箱 (name@company.com)、与身份证强绑定的主力生活 QQ/163 邮箱
   ✅ 推荐做法：单独申请一只专用于注册非核心/边缘海外及工具类网站的匿名干净主邮箱
               配合 "+alias" (例如 dev.edge+tiziku01@example-mail.com) 或邮箱别名转发服务给每个站点发独立地址！

2. 登录密码生成原则：
   ❌ 严禁使用：任何含个人名字/生日/拼音的记忆规律密码，绝不允许在两个网站重复同一密码
   ✅ 推荐做法：使用密码管理器 (Bitwarden/KeePass) 自动随机生成 20~24 位含大小写数字字符完全无规律强密码！

3. 二次防护原则：
   ✅ 若服务面板支持，务必开启 TOTP 2FA 两步验证（防单纯密码撞库直入控制台偷订阅或篡改账户）。`,
        },
      },
      {
        heading: '警惕部分“免邮箱验证任意填”面板的找回密码反噬坑',
        paragraphs: [
          '有些极简机场面板注册时居然允许用户随手乱编一个根本不存在的假邮箱（比如 `aaa@111.com`）就直接登录买套餐！强烈警告：**千万不要图一时偷懒在花钱买长期包年服务的站点上面胡乱编造一个根本收不到邮件的假死邮箱**——一旦某天遭遇面板升级强制清空本地登录 Cookie 需要邮箱验证码重置密码、或者遭遇官方重大入口更换通知甚至账号发生纠纷需要证明“我是原账号持有者”，你连验证邮件都收不到，彻底眼睁睁把付费账号丢失在黑洞里！**既要独立隔离不关联真身，又要真真实实归自己掌控能稳定收信找回**，才是既安全又可靠的完美平衡。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '几年前已经稀里糊涂用自己最常用那套工作/生活邮箱和老密码注册过好多家边缘站点甚至买过好几家机场，现在想彻底补救隔离开怎么办？',
      diagnosis: [
        '优先登录那几个仍在使用的高价值核心阵地（如主要银行、GitHub、工作主力邮箱、微信苹果账号），确保它们全部已经切换成了 **彼此完全独立、绝不重复的 20 位强随机密码**，并全部绑定开启了基于 App 验证器 (`TOTP` 如 Bitwarden/Authenticator) 或硬件密钥的 **2FA 双重身份认证**！哪怕早年弱边缘库早就流露出了你的老密码，只要主阵地早就换过新密+开好 2FA 就安然无恙。',
        '接着逐个检查目前仍在续费的机场与工具站点账号，把登录密码全部换成管理器新生成的独立强随机密码；如果该站点支持安全更换账户邮箱，也一并替换为您专设的纯净隔离别名地址。',
      ],
    },
    riskAndRollback: {
      riskNote: '如果全盘依赖一个云端第三方密码管理器或者只靠单一加密 Vault 库，而自己却忘记做好定期离线安全备妥或者连登录密码库的主密码（Master Password）也没牢记/没留紧急纸质离线备份，一旦那唯一主钥匙遗失或者手机摔坏，会瞬间永久失去对全部数百个随机强密码账户的控制权！',
      rollbackSteps: [
        '始终将核心高价值邮箱和主密码管理器的主口令兼应急恢复恢复码（Recovery Code）通过物理安全方式（如离网纸质备份放安全保险处或加密离线硬件备份）妥善保留妥当。',
        '若怀疑你常用的邮箱近期曾在第三方已知泄露列表中出现过（可通过合法的 Have I Been Pwned 等公共漏洞查询库自查历史泄漏记录），立刻针对有关联密码复用风险的账户进行优先密码重置换血。',
      ],
    },
    faqs: [
      {
        q: '“利用邮箱 `+` 号别名（如 `myname+site1@gmail.com`）”去注册网站，黑客真的猜不到原邮箱吗？',
        a: '极其准确的认知纠正！**`+` 号别名防的不是“黑客藏匿你原本的邮箱名”，因为只要用正则去掉 `+...` 一眼就知道你本尊邮箱是 `myname@gmail.com`**！它真正极其好用的价值在于 **1. 一眼抓出究竟是哪家不老实站点悄悄把你的邮箱卖给了垃圾广告商或脱库（谁发的信带 `+site1` 就是谁卖的！）；2. 配合部分邮箱自带规则自动一键分拣进专设垃圾/工具标签文件夹**。如果追求就连原本真实邮箱字符串都不露给对方看的高阶隔离防护，应当使用 **真正随机生成毫无关联前缀的邮箱别名转发器（如 Apple 隐藏邮件地址 Hide My Email、DuckDuckGo Email Protection、SimpleLogin 或自建专属独立小域全转发）**！',
      },
      {
        q: '每次在机场支付买套餐的时候，用支付宝、微信或者加密币支付，跟账号邮箱隔离有冲突吗？',
        a: '这是两个各自独立维度层面需要各自冷静认知的安全边界（将在后文 TK-204 专项详谈）：账户邮箱密码隔离解决的是 **“一旦该网站数据库遭到外部拖库泄密、或者站方不地道时，绝不直接连累击穿你现实中其它重要网站（GitHub/主力邮箱/公司账号）”的技术安全防撞库防线**；至于支付渠道，只要你在正规大厂和合规消费框架下理性评估自己与风险需求即可，任何情况下都绝对不可把同一套敏感银行密码甚至主邮箱明文拿来乱注册边缘站！',
      },
    ],
    references: [
      { label: 'IETF BCP / Security Hygiene & Password Management Practices', url: 'https://datatracker.ietf.org/doc/html/rfc7258' },
      { label: 'Bitwarden Open Source Password Manager Repository (GitHub)', url: 'https://github.com/bitwarden/clients' },
    ],
    relatedSlugs: [
      'subscription-token-leakage-emergency-playbook',
      'payment-privacy-and-crypto-vs-alipay-risk-boundaries',
      'verify-client-github-release-sha256-and-sigstore',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-30',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-183',
    slug: 'tls-ca-trust-boundary-never-install-unknown-root-ca',
    shelf: 'C5',
    title: '哪些工具会要求你安装系统根证书 (Root CA)？看清 MitM 抓包解密与正常代理客户端的安全边界',
    seoTitle: '代理软件需要安装根证书安全吗：看清MitM解密抓包与正常VPN/Clash边界',
    seoDescription: '划定极度重要的客户端系统证书安全红线：明确指出正统Clash/Mihomo/sing-box/Shadowrocket及商业机场绝对无需向操作系统安装任何自定义Root CA根证书！解释Charles/Fiddler/Surge MitM抓包场景与恶意CA监听全部银行明文的风险，附Win/Mac审计检查指令。',
    primaryKeyword: '代理软件需要安装根证书安全吗',
    searchIntent: '安全边界 / 证书信任',
    lead: '买了一个不知哪找来的神秘专属加速器 App，或者按照网上半吊子教程点进了一个奇怪的提示框——屏幕弹窗一本正经要求你输入系统管理员密码：“**请信任并安装此根证书 (Install Root CA) 到受信任的根证书颁发机构以优化加速体验**”！千万把手停在半空中！只要你按了那个「永远信任」，从这一刻起你在电脑上输入的一字一句网银账号、微信网页消息、私钥传输，在发证人面前全部透明裸奔！',
    principleSummary: '正规的网络转发代理软件（Clash Verge / Mihomo / sing-box / v2rayN / Shadowrocket 常规代理模式）干的是 **四层/SOCKS/HTTPS 隧道的“加密盲运搬运工”** 活儿：你访问谷歌、GitHub 或网银时产生的真实端到端 TLS 加密数据，**由你的浏览器直接跟远方官网校验真证书完成端到端加密，代理软件与机场服务器只管搬运那层加了密的包，绝无权也绝不需要去拆开偷看里面明文！** 唯独只有像前端开发调试抓包工具（Charles / Fiddler / mitmproxy / Surge 开启特定高阶 HTTPS Decryption 模块修改响应脚本）才需要由**你自己在本机亲手生成、绝不外传私钥的纯本地临时根证书**来做局部主动中间人解密（MitM）。**任何第三方商业加速器或机场宣称“需装我发给你的根证书才能科学上网”，百分之百涉嫌极端危险的流量透明窃听劫持风险！**',
    sections: [
      {
        heading: '理解为什么一旦装进坏根证书，HTTPS 绿锁头立刻变成彻底的欺骗假锁',
        paragraphs: [
          '正常互联网依靠操作系统里面那几十家全球极其严格监管审核的权威根证书颁发机构（DigiCert、Let\'s Encrypt、GlobalSign 等）充当公证处。当有坏人想半路拦截篡改你发给银行官网的加密流量时，因为黑客拿不出真正的银行私钥证书，Chrome 浏览器立刻会跳出全屏红字警告阻止你继续访问。',
          '然而“系统受信任的根证书颁发机构 (Trusted Root CA)”拥有超越一切的最高特权：**只要你亲手把谁的 Root CA 证书装进了操作系统信任库里面，操作系统和浏览器就等于在法理上无条件承认：“从今往后，这位老板随手现场临时印出来冒充 Google、GitHub 甚至某家银行的任何一张假证书，我全都当成 100% 合法真证书亮起绿色安全小锁放行！”** 也就是说，安装未知第三方根证书相当于亲手把家门万能备用钥匙拆掉报警器交到了不知底细的人手里。',
        ],
      },
      {
        heading: '自查操作系统是否已潜伏陌生危险 Root CA 的快速命令行与图形检查入口',
        paragraphs: [
          '如果你以前曾经由于开发测试安装过各种未知免费加速器、某些流氓校园网安全认证软件、或者用过某不知名手机描述文件 (Mobileconfig Profile)，花一分钟跑一下下面对应的清单核查命令，确认系统底层受信任列表里面清清爽爽没有潜伏异常“自定义个人签发机构”。',
        ],
        codeBlock: {
          lang: 'powershell',
          title: 'Windows / macOS / Linux 盘点系统已安装的自定义第三方根证书 (Root CA) 列表',
          code: `# 1. Windows PowerShell 列出当前用户与本机受信任根证书颁发机构中的所有证书主题（筛选非微软常见机构）：
Get-ChildItem -Path Cert:\LocalMachine\Root, Cert:\CurrentUser\Root | Select-Object Subject, NotAfter | Format-Table -AutoSize
# (也可按 Win+R 运行 certmgr.msc 打开「受信任的根证书颁发机构 -> 证书」直观浏览检查)

# 2. macOS 终端查看系统钥匙串及登录钥匙串中添加的额外自定义信任根证书：
# security find-certificate -a -p /Library/Keychains/System.keychain | openssl x509 -noout -subject
# （更建议直接打开「钥匙串访问 (Keychain Access) -> 系统 / 登录 -> 证书」，看是否有陌生蓝标“始终信任”根证书！）`,
        },
      },
      {
        heading: '合法合理的 Root CA 使用情景与绝对守则：仅本地自生成且限期可控销毁',
        paragraphs: [
          '作为全栈开发人员或高级玩家，偶尔因本地调试手机 App 接口或使用 Surge/Stash 局部复写网页请求测试而打开 **`MitM HTTPS 解密`**，怎么守住底线安全？记住三大铁则：**第一，该根证书绝对必须由你自己的电脑或手机现场随机生成全新独一无二公私钥对，绝不从任何网上下载现成固定私钥证书包！第二，在 MitM 配置里面严密只写进你要调试的目标特定开发测试域名（比如 `api-dev.example.com`），绝不开启针对银行、邮件、金融、主流密码服务等任意未知通配域 `*` 的全解密！第三，用完调试随手关闭抓包并在必要时从系统钥匙串/描述文件彻底移除信任！**',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我在 iPhone / macOS 打开一家新买的小加速器专有客户端（非主流开源端），它一上来弹出提示要求前往「设置 → 已下载描述文件」里面安装并「在关于本机证书信任设置开启完全信任」才能用！',
      diagnosis: [
        '最高等级红色警报！对于纯正科学浏览上网需求（提供线路穿透出去），无论你用的是 SS、Trojan、VLESS 还是 Hysteria 2，iOS/macOS 唯一只需要你授权的仅仅是一个标准的 **VPN 网络扩展权限配置文件（允许添加 VPN 配置弹窗）**，**绝绝对对不需要、也不应该让你在「证书信任设置」里给任何根证书打开完全信任开关！**',
        '除非你用的是公认且你自己明确亲手在操作“本地去广告/抓包复写模块”的顶级纯工具（如自己给 Surge/QuantumultX 生成个人本地 MitM 证书调试），否则但凡任何不知名第三方机场专属客户端或宣称免费加速器伸手要系统根证书信任权——立即停用、彻底删除该描述文件并立刻清理卸载那个 App！',
      ],
    },
    riskAndRollback: {
      riskNote: '如果电脑曾经意外安装并完全信任了一张来自恶意第三方软件或来历不明描述文件下发的 Root CA，即使后来删除了这个软件客户端本体、**只要那张已信任 Root CA 依然残留在 Windows `certmgr.msc` 或 macOS 钥匙串里没有手动删掉**，任何持有配套私钥的中间人节点或同一网络恶意劫持者依然能继续悄无声息全盘破译欺骗你访问一切敏感 HTTPS 站点！',
      rollbackSteps: [
        '分别在 Windows `certmgr.msc`（管理员模式兼查本地计算机 `certlm.msc`）、macOS「钥匙串访问」及 iOS「设置 → 通用 → VPN与设备管理 & 关于本机 → 证书信任设置」逐一彻底排查并删除不再使用或身份可疑的非系统原生 Root CA 条目。',
        '若是在工作企业电脑上看到带有公司名字的合法内部根证书（这是公司用于企业安全合规审计或内网 Zscaler/EDR 网关使用的常规配置），务必遵守企业 IT 规定切勿擅自删改破坏办公工具，转而落实个人与公司物理设备彻底分家隔离！',
      ],
    },
    faqs: [
      {
        q: '“我看到不少教程里说 iOS 用小火箭 Shadowrocket 或者 Surge 去广告脚本需要‘生成并安装一个证书信任’？” 那是不是木马骗局？',
        a: '请一定看清核心区别：**由你在自己手机上的合法正版开源/主流纯工具内（如 Surge/Shadowrocket 局部脚本功能模块）本地现点“生成新 CA 证书”**，私钥死死锁在你自己这台物理手机内部不外发任何服务器、且只用于自己写规则剥除某特定视频页面内置广告，这是纯粹本地高级安全用法（只要你管好别随便把这份自己生成的 `.p12` 私钥导出来随便发给别人就行！）；而如果是**别人远程发给你安装的一个带固定私钥、或者强迫你装一个未知第三方独立小众加速器自带证书**，那就是极度危险且根本没有必要交出整个明文解密信任权限的红线行为！',
      },
      {
        q: '怎么一眼从 Chrome 打开一个网页时确认它没有被本地未知根证书静默中间人劫持呢？',
        a: '非常实用的快捷核实技巧：在怀疑有隐形软件抓包或者处在一个陌生的企业/公共内网时，打开任意权威大站（比如 `github.com` 或 `google.com`），点击浏览器地址栏左侧那个小图标 →「连接是安全的」→「证书有效」，查看“**颁发者 (Issued By)**”这一栏：正常情况下必定显示全球公认大 CA 名字（例如 `DigiCert`、`GlobalSign`、`Google Trust Services`、`Let\'s Encrypt`）；一旦赫然出现某个莫名其妙本地工具软件名、奇怪英文机构名或某个不认识的公司名称——说明你发往这个网站的每一次交互明文正被那台中间人设备实打实拆封盯着看！',
      },
    ],
    references: [
      { label: 'IETF RFC 5280: Public Key Infrastructure (X.509 Certificate & Root Trust)', url: 'https://datatracker.ietf.org/doc/html/rfc5280' },
      { label: 'Apple Support: Trust Manually Installed Certificate Profiles in iOS', url: 'https://support.apple.com/en-us/102390' },
    ],
    relatedSlugs: [
      'skip-cert-verify-security-risk-and-mitm-defense',
      'verify-client-github-release-sha256-and-sigstore',
      'corporate-proxy-pac-and-personal-proxy-isolation',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-29',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-184',
    slug: 'adguard-home-upstream-behind-mihomo-dns-loop',
    shelf: 'C5',
    title: 'AdGuard Home 配合 Mihomo / HomeProxy 去广告的正确串接顺序：避免 DNS 环路与客户端 IP 丢失',
    seoTitle: 'AdGuard Home和Clash联动顺序防环路：客户端IP统计与Fake-IP协同配置',
    seoDescription: '深入对比家庭软路由上AdGuard Home与Mihomo/sing-box串联的两种主流拓扑顺序（AGH前置接管53+Mihomo上游 vs Mihomo前置+AGH后置）对Fake-IP冲突、内网客户端IP保留统计与防DNS死循环的核心影响。',
    primaryKeyword: 'AdGuard Home和Clash联动顺序防环路',
    searchIntent: '网关组合 / DNS 去广告',
    lead: '想在软路由上兼得“全屋爽快去广告 (`AdGuard Home`)”和“精准智能分流科学出海 (`Mihomo / sing-box`)”，偏偏这俩家伙都非要争着当全屋 DNS 的唯一大管家！一旦没理清谁排前面收请求、谁排后面查上游，轻则 AdGuard Home 后台统计里全屋几百个请求通通显示来自同一个冷冰冰的 `127.0.0.1` 彻底看清不了哪台手机在作妖，重则俩进程互指上游瞬间陷入每秒狂打上万次的 **DNS 无限死亡死循环** 直接把路由器 CPU 烧满断网！',
    principleSummary: '两个组件串接的核心本质是一道**“先后顺序与职责切割权”**：在传统兼顾全屋统计与 Fake-IP 加速的推荐实战架构 **`拓扑 A：局域网设备 → (53端口) AdGuard Home [专司拦截广告与保留真实客户端源 IP 统计] → (非53端口如 1053) Mihomo/sing-box DNS 引擎 [专司国内外智能分流与加密出国及 Fake-IP 生成]`** 下，由 **AGH** 担任唯一站在一线的门卫保留每个局域网终端的真 IP 与过滤广告，只放行干净的合法查询递交背后代理核心的 `dns.listen` 解析（并且务必在 AGH 关闭多余二级缓存让渡给专业代理缓存，避免 Fake-IP 到期撕裂）；而若把 **Mihomo** 放前面当 53 门卫把干净非代理流再扔给 AGH 去广告，虽然不用处理 Fake-IP 被 AGH 缓存的问题，却会丧失在 AGH 里面按手机设备名统计与屏蔽广告的便利，且极易发生指向彼此形成环路自锁。',
    sections: [
      {
        heading: '方案对决：`客户端 → AGH → 代理内核` vs `客户端 → 代理内核 → AGH` 到底选谁',
        paragraphs: [
          '**1. 主流黄金架构 `客户端 → AdGuard Home (监听 53) → Mihomo/sing-box (监听 1053)`**：这种排法最大的爽点在于 **AdGuard Home 直面内网所有设备**！你的手机、Apple TV、电视机向网关 53 端口发来的每一条解析都会如实带着各自的内网 IP (`10.27.42.x`) 记录在 AGH 面板里——你能清晰看见客厅电视半夜偷偷联网狂打几千次广告追踪域名并在界面里一键单点拉黑！接着通过广告黑名单放行的合法域名，全部老老实实通过上游设定 **`127.0.0.1:1053`** 交由后面的 `Mihomo`（或者 `sing-box`）决定究竟是国内查真实阿里 DoH 还是给海外域生成 Fake-IP 出海。',
          '**关键细节注意（防 Fake-IP 污染缓存错乱！）**：由于这种串联下 **Fake-IP (`198.18.x.x`) 是由排在后面的 Mihomo 吐出来经由 AGH 转交给手机的**，所以你**必须在 AdGuard Home 设置 → DNS 设置里将「DNS 缓存大小 (`Cache size`)」直接设为 `0` 彻底禁用 AGH 自己的二次缓存**（并且千万别勾选 AGH 自带什么“乐观缓存 Optimistic Caching”）！否则明天 Mihomo 重启变更了一组 Fake-IP 分配映射，前面傲娇的 AGH 还抱着昨天缓存死的过时假 IP 往外派发直接撞崩连接！',
        ],
      },
      {
        heading: '最容易一不留神把系统搞爆的“环路死循环 (DNS Loop)”与防死锁配置实操',
        paragraphs: [
          '环路是怎么发生的？通常发生在**“原本就靠 `OpenWrt dnsmasq` 在收 53，同时又开了 AGH 监听另一个端口、又开了代理内核劫持，结果各自的上游服务器框框里写来写去最后居然兜回了自己”**！例如 AGH 设上游为 `127.0.0.1:1053` (Mihomo)，结果你顺手又去把 Mihomo 的 `default-nameserver` 或者 `proxy-server-nameserver` 填成了 `127.0.0.1:53` (指向刚刚那台 AGH 本身！)——恭喜！刚连线查机场节点域名的瞬间：AGH 把请求送给 Mihomo → Mihomo 为了查自己的节点域名又把请求打回给 53 端口的 AGH → AGH 又扔回给 1053 Mihomo……**秒级产生数十万条自杀查询直接把软路由内存和 CPU 烧至 100% 彻底死机！** 切记死命令：**处于下游位置的 Mihomo / sing-box 其上游永远只能填写外部物理真实高可用服务器 (`223.5.5.5` / DoH)，绝对禁止指回前端 AGH 或本地 `dnsmasq`！**',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'AGH前置接管(53) -> Mihomo核心分流(1053) 防死锁零环路对接配置示范',
          code: `# === 第一层：AdGuard Home 设置要点 ===
# - 监听 DNS 端口: 53 (彻底替代或接管 dnsmasq 外网解析入口)
# - 上游 DNS 服务器: 127.0.0.1:1053  (唯一仅指身后本地 Mihomo!)
# - Bootstrap DNS 服务器: 223.5.5.5
# - DNS 缓存大小 (Cache size): 0  (若 Mihomo 开启 Fake-IP 则必须关掉 AGH 缓存由核心统管！)

# === 第二层：Mihomo 核心 YAML 关键衔接段落 ===
dns:
  enable: true
  listen: 127.0.0.1:1053   # 静静在非53的1053端口专心收受来自前哨 AGH 的查询
  enhanced-mode: fake-ip
  # 注意铁律：Mihomo 自身的上游绝不允许写回 127.0.0.1:53！只能直指外部权威 IP！
  default-nameserver:
    - 223.5.5.5
    - 119.29.29.29
  proxy-server-nameserver:
    - https://223.5.5.5/dns-query`,
        },
      },
      {
        heading: '别忽略了 OpenWrt 原配老伙计 `dnsmasq`：怎么留住它管好内网主机名（`*.lan`）同时不抢 53 端口？',
        paragraphs: [
          '如果你把 `AdGuard Home` 推上了正门 `53` 端口接管全家，那 OpenWrt 原来本来默认霸占 `53` 端口的 `dnsmasq` 怎么办？（注意 `dnsmasq` 可不止管外部解析，它还管着内网 DHCP 分发地址时候同步记录好的局域网主机设备名如 `my-nas.lan` 反向查名！）。',
          '优雅的接力方式只有两种：要么在 OpenWrt 把 `dnsmasq` 的 DNS 服务端口改成比如 `5353` 退居幕后（`uci set dhcp.@dnsmasq[0].port="5353"`），并在 AdGuard Home 「私有反向 DNS 解析 (`Private reverse DNS servers`)」与特定内网后缀解析规则里填写 `[/*.lan/][/*.home.arpa/]127.0.0.1:5353` 让 AGH 把内网机器查名乖乖送去问 `dnsmasq`；要么把 `dnsmasq` 留在 `53` 口直接将它全部转发上游（禁用读取 `/etc/resolv.conf`）设为 `127.0.0.1#5553` (AGH) 再交 `1053` (Mihomo)——不过后者在 `dnsmasq` 不打开特定 ECS/Client Subnet 传递转发功能时会导致 AGH 日志里的访客 IP 变成冷冰冰单调的 `127.0.0.1`，所以强烈偏向 **让 AGH 独占门面 53 端口直接面对全屋终端**，清晰直观且保留真实客户端统计！',
        ],
      },
    ],
    troubleshooting: {
      symptom: '串接完 AdGuard Home 跟 Mihomo 后，软路由 CPU 占比瞬间爆表冲上 95%+，或者任何网页都无限等待一直报错 SERVFAIL！',
      diagnosis: [
        '优先排查 **DNS 死循环自咬现象**：打开 AdGuard Home 实时查询日志，只要看到一秒之内猛刷成百上千次同一两个域名的 `127.0.0.1` 来源请求，100% 坐实是后面代理软件里的某一项配置（比如 `default-nameserver` / `proxy-server-nameserver` / `fallback` 或 `nameserver` 里写着 `127.0.0.1` 或路由器本机内网 IP）把包又踢回了前面 `dnsmasq` 或 `AdGuard Home` 手里！全部清理改为外部真实公网解析 IP 立马降压恢复！',
        '其次检查是否在 **OpenWrt 插件配置（例如 OpenClash / HomeProxy / Nikki）里面顺手勾选了自动“劫持全屋 53 端口 (`DNS Hijack` / `Redirect 53`)”跳转到代理自己的非 53 端口上去了！**——如果代理插件自己开着防火墙强制重定向把所有去 `53` 端口的流量半路抓去给了代理端口 `7874`，等于直接架空甚至循环碰撞了你放在 `53` 端口的 AdGuard Home！因此采用 `AGH 前置` 方案时，**必须关闭代理插件中强制拦截内网去 53 端口转发的开关（确保 `dnsmasq`/`AGH` 正常独立占据管理权而不与代理插件的 `nftables redirect 53` 重叠冲突）**！',
      ],
    },
    riskAndRollback: {
      riskNote: '如果在配置了 AGH 屏蔽海量第三方几十万条极端狂热去广告大黑名单规则之后，可能导致极少数需要靠正常统计接口确认完成登录或者国内 App 领券页面、甚至某些国外网站必要静态框架文件被意外一刀拦截打不开！切忌一次性导入七八份重复且未清洗过的高误杀超级订阅去广告清单。',
      rollbackSteps: [
        '当家里人反馈“某个平时好好的 App 突然打不开页面或图片加载失败”，首先登录 AdGuard Home 后台首页点那唯一大按钮 **「禁用保护 (Disable protection) 5 分钟」**，立即可秒速定位究竟是不是去广告规则误杀。',
        '万一彻底被复杂的 `dnsmasq` + `AGH` + `Mihomo` 多角端口配置弄崩溃导致全屋解析失联，在终端立即先停掉 `AdGuardHome` 服务并把 `dnsmasq` 恢复默认监听 `53` 与直连上游 `223.5.5.5`，优先保证全家基础网页立即可通再慢慢从简拆解对接。',
      ],
    },
    faqs: [
      {
        q: '“为什么很多极客不用 AdGuard Home 去广告，说直接把那些几万条去广告规则直接塞进 Mihomo / sing-box 的规则列表里面一步解决不更省事省内存吗？”',
        a: '极佳视角！其实到 2027 年，**如果单纯只是想要极其轻便的域名屏蔽拦截（且不在乎每台设备的独立可视化图表与独立临时放行按钮）**，直接把精简版 `GEOSITE,category-ads-all,REJECT` 挂在 `Mihomo` 或 `.srs` 挂载进 `sing-box` 规则最前端确实**绝对零环路、省下一整份运行内存、零缓存打架问题**！之所以至今仍有很多家庭偏爱搭一座 **`AdGuard Home` 前门面**，核心不可替代价值在于 AGH 提供了“一眼看清是家里哪台设备、在几点几分请求过哪些恶心跟踪域，兼可指哪打哪一键单机暂停/永久放行”的极度友好图形控制体验。按需挑选，千万别为了装而硬强套娃增加复杂度！',
      },
      {
        q: '在 `AdGuard Home` 的查询日志里面看到一连串来自我内网某台电脑查出来的 `198.18.0.x` 结果，这样正常工作正常吗？',
        a: '100% 完全正常！而且恰好验证了 `客户端 → AGH (不缓存) → Mihomo Fake-IP` 这条黄金管道正极其精准高效工作：来自上游 Mihomo 引擎返回来的虚拟记号 `198.18.x.x` 顺顺利利透传回给了局域网电脑，电脑拿着这串记号立刻发 TCP 包穿过代理内核飞出海。记得一定确认关掉 AGH 自己的 Cache size (`0`) 即可确保不会产生过时失效冲突。',
      },
    ],
    references: [
      { label: 'AdGuard Home Official Configuration & Upstream Reference', url: 'https://adguard-dns.io/kb/adguard-home/overview/' },
      { label: 'Mihomo Official DNS Listening & Fake-IP Docs', url: 'https://wiki.metacubex.one/config/dns/' },
    ],
    relatedSlugs: [
      'respect-rules-in-mihomo-dns-and-edns-client-subnet',
      'mosdns-v5-split-dns-for-cn-and-overseas',
      'openwrt-dnsmasq-redirect-vs-singbox-dns-takeover',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-26',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-185',
    slug: 'mosdns-v5-split-dns-for-cn-and-overseas',
    shelf: 'C5',
    title: '极致纯净国内直连解析：MosDNS v5 分流国内 ECS + 剔除假 IP 与代理网关协同方案',
    seoTitle: 'MosDNS v5搭配Mihomo分流DNS教程：lazy_cache、剔除污染与极致直连体验',
    seoDescription: '面向高阶软路由玩家解析轻量高并发Go引擎MosDNS v5的核心能力，示范如何用插件化流式管道实现“乐观并发懒缓存(lazy_cache)、剔除污染IP、注入国内真实运营商ECS及协同代理网关零死角高速解析”。',
    primaryKeyword: 'MosDNS v5搭配Mihomo分流DNS教程',
    searchIntent: '高阶 DNS / 软路由',
    lead: '一般普通用户的代理 DNS 只要安安稳稳交由 Mihomo / sing-box 内置模块解决就已经八十分以上；但对于强迫症级的极客玩家或者百人以内团队软路由而言，还是会挑剔两点：**第一，能不能让全屋几百个常用国内站点无论什么时候都享有接近 `0.1ms` 局域网级别的极速秒回响应（乐观缓存 Lazy Cache）？第二，当国内 DNS 返回了非国内 IP 甚至是老旧污染结果时，有没有办法像精密流水线工厂一样精细过滤清洗后再分流交班？**——在软路由高性能 DNS 领域，答案永远是轻量神作 **`MosDNS v5`**。',
    principleSummary: '**MosDNS v5** 采用彻底重构的“纯粹线性流式执行链（Pipeline）”架构：每一个收进来的 DNS 请求犹如流水线上的产品，依次经过**高速缓存（支持 `lazy_cache` 异步后台静默刷新，用户在任何时刻查常用热门域永远毫秒瞬间拿缓存先出、同时后台悄悄帮它续命）** → **白名单/中国大陆列表精准判定** → **国内域发往阿里/腾讯加密 DoH 并支持精确提取当地实时/固定前缀注入或过滤脏数据（剔除境外域名不小心被本土返还的假 IP！）** → **非国内海外流安全导给后端代理核心去解（或直接交还给本地 Fake-IP）**。极低十余兆内存占用就能扛住几千 QPS 并发，彻底解放代理内核的杂牌 DNS 负担。',
    sections: [
      {
        heading: '理解 MosDNS v5 的两大杀手级机制：`lazy_cache` 乐观缓存在网速里的魔力',
        paragraphs: [
          '平时开一个网页感觉卡顿，其实往往头 50–150 毫秒浪费在了等待某个常用域名的 `TTL = 60` 秒刚好过期而重新跨省请求一次上游解析上。传统 DNS 一旦发现一条记录过期了 1 秒，就必须死死把你浏览器卡在门外干等重新查完网才吐结果。',
          '开启 MosDNS 的 **`lazy_cache_ttl`（比如设置成 `86400` 秒 1 天）** 后，奇迹诞生了：就算昨天查到的百度/淘宝/开发域名原始 TTL 早就到期，**这一秒你点击访问瞬间，MosDNS 先直接从内存里以 `0.2 毫秒` 速度瞬间先把旧但仍然极大概率有效的 IP 扔还给你让你浏览器 0 卡顿立即起步握手，与此同时自己在后台悄悄新派一个异步协程去问上游刷新那条记录，下次再用早已是最新的结果**！体感几乎跟所有网站全都写在本地 `hosts` 里一样犀利跟手！',
        ],
      },
      {
        heading: 'MosDNS v5 核心 v5 `sequence` 分流管线逻辑验证与协同防坑点',
        paragraphs: [
          '千万小心从老旧 `MosDNS v4` 网文时代照搬过来的各种繁杂老 YAML（v5 对配置树做了极其彻底的精简扁平大重构，老语法通通彻底报错不认！）；同时极其重要的一点在于与后面代理网关的协作分工：**如果后面的 `Mihomo / sing-box` 核心运行着 `Fake-IP` 模式，千万不要让 MosDNS 自己抢着拿“真实的海外 IP”去回答海外查询后再顺手还缓存进了 `lazy_cache`，否则 Fake-IP 机制直接失效且会变成普通 Redir-Host 漏过很多规则！** 因此，配合 Fake-IP 时，让 MosDNS 把一切“非国内站点（如命中 `geolocation-!cn` 与兜底）”**直接转发给后端的代理核心 DNS 端口 (`127.0.0.1:1053`) 并标记绕过 MosDNS 本地持久化懒缓存**（或者只在后端用 **Redir-Host + Sniffer** 模式才由 MosDNS 全权统筹缓存所有真实海外洁净无污染 IP）。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'MosDNS v5 配合国内直连与后端代理 DNS 端口的清晰流水线配置核心参考',
          code: `# 仅展示 MosDNS v5 关键流水线 (sequence) 分拣逻辑示范（依实际部署插件路径加载 dat 数据）：
plugins:
  - tag: lazy_cache
    type: cache
    args:
      size: 10240
      lazy_cache_ttl: 86400

  - tag: main_sequence
    type: sequence
    args:
      - matches: "qtype 65"            # 如对未支援 HTTPS/SVCB 或干扰环境可酌情处理
        exec: return
      - matches: "domain_set_cn"       # 1. 已明确确认的中国大陆域直接启用极速缓存 + 国内干净转发
        exec: jump cn_direct_pipeline
      - exec: forward 127.0.0.1:1053   # 2. 其余非国内及未知海外域名直接交由后端 Mihomo Fake-IP/远程DNS接管！`,
        },
      },
      {
        heading: '谁真的该上 MosDNS v5，谁完全没必要自找复杂度？',
        paragraphs: [
          '实话实说：**如果家里只有三五台设备，自己手里的路由器也本来跑得很顺滑（用着上面讲过的 Mihomo 三分域 `nameserver-policy + respect-rules` 或者原生 sing-box `.srs` DNS 体系），压根没必要非得额外再去硬塞一套 `AdGuard Home + MosDNS + Mihomo` 三层俄罗斯套娃**——每多加一层中间进程就多增加一倍排查端口死循环、数据文件版本过期不统一和固件大升级冲突的概率！只有当你极其迷恋精细化定制“国内直连零卡顿乐观懒缓存 + 自定义清洗国内劫持污染返回 + 双宽带运营商各自最优直出解析调度”，并且具备看懂命令行日志轻松排障能力时，MosDNS v5 才是大放异彩的神器。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '部署配置完毕 MosDNS v5 之后，打开测试软件居然一直报错 failed to load config 或日志疯狂弹出 plugin not found。',
      diagnosis: [
        '95% 原因是直接从某个旧教程复制粘贴了属于 **MosDNS v3/v4 老版本的配置写法**（例如老式 `fast_forward`、`dispatcher` 等在 v5 彻底改名废除成了 `forward` 与 `sequence` 分支逻辑！）。',
        '打开命令行运行核心自带校验命令 `mosdns check -c config.yaml` 直接抓出报错行号并对照官方 v5 Wiki 修正最新标准插件名称与结构即可一秒运行起来。',
      ],
    },
    riskAndRollback: {
      riskNote: '如果在配置 MosDNS v5 时对原本海外域名同样开启了无差别的极其激进长周期 `lazy_cache_ttl`（甚至把带动态高频更换后端的 CDN 或者依赖极短 30 秒 TTL 的机场动态入口解析一并强制拉长缓存整整一天），一旦某家机场遭到袭击更换 CNAME IP 或者某些云厂商流媒体切了节点 IP，你家庭网关全屋都会死死握着昨天的僵尸过期废地址一整天都打不开新网站！**务必把 `lazy_cache` 的作用精准限制在稳定的常规直连域，切忌去暴力覆写拉长节点自身域名与核心高变域名！**',
      rollbackSteps: [
        '怀疑 MosDNS 解析滞后或缓存了已失效的陈旧 IP，直接重启一次 MosDNS 服务进程（默认内存缓存即时全部清空刷新）验证是否瞬间恢复。',
        '若在软路由与 `dnsmasq` / `AdGuard Home` 三角联动发生任何环路卡死一时难解，立即在路由前端 `dnsmasq` 暂将转发上游临时脱离 MosDNS 直指 `223.5.5.5` 或直接全权退交 `Mihomo/HomeProxy` 自己唯一管理 DNS，20 秒恢复全屋顺畅使用再离线分析 YAML 管线逻辑。',
      ],
    },
    faqs: [
      {
        q: '听说 `MosDNS` 能够解决宽带用国内代理后开启全局依然遇到“微信/某些游戏返回海外 IP 甚至部分流媒体分流失败”的问题，它是怎么做到的？',
        a: '因为早期传统单层软件在分流上经常“分不清哪条该用国内解”，甚至有些国内小域名不在常见规则列表里结果误发去了国外拿到了国外 IP；而 MosDNS 内置极其灵活的 **`fallback`（并行竞速验证 IP 归属国）** 能力——例如对处于不确定灰区的域名，它一边同时问国内 DNS 一边问远端可信纯净 DNS，如果国内返回的是个实实在在经过检验在中国大陆 `GeoIP=CN` 网段以内的干净 IP，立即采纳最极速的直连结果；一旦国内吐出个非大陆 IP（十有八九是被污染篡改或者纯海外网站），当场狠心丢弃直接采用海外安全通道那一方吐出的真 IP，精准且安全度极高！',
      },
      {
        q: '“在 OpenWrt 上装 `luci-app-mosdns` 插件版”好，还是自己在 Debian/Ubuntu 容器上面写原生配置跑更好？',
        a: '对于不想折腾写数十行手写 v5 YAML 插件语法的日常 OpenWrt 软路由用户，`luci-app-mosdns`（v5 重写版）已经把最常用高效的“国内直连并发、屏蔽污染及配合 OpenClash/PassWall 按钮”都整理成了几格界面点选开箱即用非常省心；而在追求极客级自定义多级规则树分拣、精准按域分拨 ECS 前缀的玩家手里，手写标准纯净版 `mosdns v5 config.yaml` 跑在 systemd 或容器下则最为透明强悍毫无隐含黑盒改动。',
      },
    ],
    references: [
      { label: 'IrineSistiana MosDNS v5 Official Documentation & GitBook', url: 'https://irine.gitbook.io/mosdns-wiki/' },
      { label: 'MosDNS Official Open Source Repository (GitHub)', url: 'https://github.com/IrineSistiana/mosdns' },
    ],
    relatedSlugs: [
      'adguard-home-upstream-behind-mihomo-dns-loop',
      'respect-rules-in-mihomo-dns-and-edns-client-subnet',
      'edns-client-subnet-ecs-privacy-vs-cdn-speed',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-26',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-186',
    slug: 'windows-smart-multi-homed-name-resolution-leak',
    shelf: 'C5',
    title: 'Windows 10/11 多网卡并行 DNS 竞速机制 (SMHNR) 如何导致隐私泄露及组策略关闭方法',
    seoTitle: 'Windows关闭多宿主名称解析防止DNS泄露：DisableSmartNameResolution教程',
    seoDescription: '深度拆解Windows 10与Windows 11操作系统的Smart Multi-Homed Name Resolution (SMHNR)多线程多网卡竞速机制为什么会在开启VPN或Clash TUN模式时将所有海外请求域名同时向物理网卡明文外泄，提供PowerShell、注册表及gpedit.msc专业关闭配置步骤。',
    primaryKeyword: 'Windows关闭多宿主名称解析防止DNS泄露',
    searchIntent: 'Windows 安全 / 底层机制',
    lead: '用同一个机场节点、同一份分流配置文件，明明放在旁边的 MacBook 上去 DNS Leak 泄露检查网站一滴不漏、干干净净只吐出美国节点服务器；转头换到一旁的 Windows 11 主力台式机开着极其严密的 TUN 虚拟网卡测一趟——结果屏幕照样莫名其妙刷出两条中国电信或者移动本地 DNS 记录！很多人查遍所有客户端 YAML 改来改去都找不到毛病，最终凶手正是微软自 Windows 8 沿用至今极爱“好心办坏事”的底层特权机制：**SMHNR（智能多宿主名称解析）**。',
    principleSummary: '出于照顾普通插着双网线企业办公用户的极端防断网理念，微软在 Windows DNS 客户端服务 (`Dnscache`) 里面写死了一套并发赛跑策略：**每当电脑同时拥有超过一张活跃网络接口（例如你原本的物理有线网卡/Wi-Fi 拿着运营商光猫分配的国内 DNS `202.96.x.x`，外加代理软件刚刚开启的虚拟 `TUN` 网卡拿着内控 DNS `198.18.0.2`），Windows 默认绝不老实只问跃点数最高的那一张主卡，而是同步将你的每一条域名查询复制一份“并发赛马广播”给机箱里的全部网卡！** 谁回得快用谁——这就导致哪怕 TUN 最终赢下接管了网页连接，你的物理 Wi-Fi 那一边早就一字不漏把你查询海外域名的全量记录打包明文送出去了！',
    sections: [
      {
        heading: '理解为什么“调整 TUN 网卡的路由跃点数 (Metric) 比物理网卡小”也挡不住 SMHNR',
        paragraphs: [
          '这是无数懂一点路由表原理的朋友最容易大意跌坑的地方：过去大家以为把 TUN 虚拟网卡的 Metric 调成 `1`（远小于物理网卡的 `25`），Windows 就会绝对听话只往虚拟网卡发数据包吧？',
          '对于普通的 `TCP/UDP` 上网数据连接确实如此；**但 Windows 的 `DNS Client (Dnscache)` 系统服务完全不完全按常规路由 Metric 单选发包！** 因为它被硬编码开启了 `Smart Multi-Homed Name Resolution`：在同时存在物理网卡自带 DNS（光猫发来的直连 DNS）与虚拟 TUN DNS 的多宿主网络下，它默认会向**所有网卡接口配置的所有 DNS 服务器同时并发发送 UDP 53 查询请求**，等待第一份有效回答，同时把缓慢或超时那端扔进旁听记录——你的每一句外网查询几乎实时向你家里宽带光猫和上游 ISP 自动抄送了一份完全不加密的纯明文副本，而且有时如果本地国内 DNS 极其不幸更快 10 毫秒吐回了一个**污染的假公网 IP**，Windows 甚至当场兴冲冲采用那个假 IP 去连接彻底摧毁访问！',
        ],
      },
      {
        heading: '彻底封堵 SMHNR 泄露的两大规范方法：Windows 专业版组策略 vs 通用注册表指令',
        paragraphs: [
          '彻底治好 Windows 乱向多网卡抄送秘密的唯一官方标准开关，就是显式下发 **`DisableSmartNameResolution`** 战略政策——告诉 Windows DNS 客户端：“给我老老实实严格遵循接口跃点顺序，优先只问最高优跃点卡（TUN），彻底禁止同时向所有物理备用网卡盲目群发并发试探！”（同时搭配代理配置中的 `tun.dns-hijack: [any:53]` 双重硬防御，固若金汤）。',
        ],
        codeBlock: {
          lang: 'powershell',
          title: 'Windows 10/11 通过组策略或 PowerShell 一键永久关闭 SMHNR 多网卡泄露',
          code: `# 方法 A：全版本通用 (含 Windows 10/11 家庭版与专业版) —— 管理员 PowerShell 执行写入标准策略键：
$regPath = "HKLM:\SOFTWARE\Policies\Microsoft\Windows NT\DNSClient"
if (-not (Test-Path $regPath)) { New-Item -Path $regPath -Force | Out-Null }
Set-ItemProperty -Path $regPath -Name "DisableSmartNameResolution" -Value 1 -Type DWord

# 随后立即刷新系统策略缓存并清空旧 DNS 池：
gpupdate /force
ipconfig /flushdns

# 验证查询该注册表安全锁是否生效返回 1：
Get-ItemPropertyValue -Path $regPath -Name "DisableSmartNameResolution"`,
        },
      },
      {
        heading: '针对 Windows 专业版/企业版用户的图形组策略 (`gpedit.msc`) 核查路径与伴随设置',
        paragraphs: [
          '如果使用的是内置完整本地组策略编辑器 (`gpedit.msc`) 的 Windows 专业版或企业版用户，也可以按路径亲手核验这一条官方配置：按下 `Win + R` 运行 **`gpedit.msc`** → 展开左侧目录树 **`计算机配置 → 管理模板 → 网络 → DNS 客户端`** → 在右侧面板找到 **「关闭智能多宿主名称解析 (Turn off smart multi-homed name resolution)」**，双击将其改为 **「已启用 (Enabled)」** 确定应用即可（效果与上面写入的注册表策略百分百一致！）。此外顺便推荐在物理网卡属性里面把不必要自动拿来当后门且容易被外泄污染的 ISP DNS 换成仅做基础保底的高可用合规 IP 或由隧道稳健控制，做到双重安全。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我已经把 DisableSmartNameResolution 改成了 `1` 并且重启电脑了，为什么还是有一两个软件偶发泄露当地 DNS 记录？',
      diagnosis: [
        '优先排查 **两处极其顽固的独立旁路通道**：① **浏览器内建加密安全 DNS (DoH)**（比如 Chrome/Edge 自身开了安全 DNS 根本跳过 Windows `Dnscache` 系统服务自己向外部直发 HTTPS 请求！务必进浏览器关掉或严格由核心拦截）；② **一些特定极少数开启自身独立 UDP 解析库的应用程序**，如果代理软件的 TUN 模式忘记配置好 `dns-hijack: [any:53]` 在底层网卡截获发给任意 `53` 端口的裸 UDP 数据包，这些应用一样会自己拼装直奔 `223.5.5.5:53` 发包绕过系统！',
        '打开代理客户端内核控制台，仔细确认配置里面是否打开了 `tun.enable: true`、`auto-route: true` 与 `dns-hijack: [any:53]`；若使用老旧版本不支持全接管，果断升级最新版 Mihomo / sing-box 内核。',
      ],
    },
    riskAndRollback: {
      riskNote: '在公司内部连着多套复杂传统企业域控内网（例如既需要连着老式分流企业 VPN 查找内网打印机域控解析 `*.corp.local`、又同时插着普通互联网宽带上网，且那个企业 VPN 没有正确接管公网解析却也没有下发完整独立路由策略表）的极其特殊企业受管环境下，禁掉 SMHNR 后如果虚拟网卡把跃点抢到了最前面，可能导致公司原本依靠并发问询才能勉强拼通内网域控域名一时失灵！',
      rollbackSteps: [
        '如果在单位连上老式企业系统 VPN 后发觉内部 OA、域名服务器等怎么也找不到，立即临时关闭个人代理客户端，如果依旧不行通过管理员 PowerShell 执行 `Remove-ItemProperty -Path "HKLM:\SOFTWARE\Policies\Microsoft\Windows NT\DNSClient" -Name "DisableSmartNameResolution"` 并运行 `ipconfig /flushdns` 瞬间秒级恢复微软原厂多发默认机制！',
        '日常只连单一物理宽带 + 个人科学 TUN 虚拟网卡工作学习的 99% 标准桌面环境下，保持关闭 SMHNR (`DisableSmartNameResolution=1`) 非常稳固安全无任何不良反应。',
      ],
    },
    faqs: [
      {
        q: '如果我平时用 Windows 电脑只是习惯打开「系统代理 (HTTP 7890)」，从来不开 TUN 虚拟网卡，还需要关闭这个 SMHNR 吗？',
        a: '依然非常建议顺手把它关掉安全无害！虽然在仅仅开启传统 HTTP 系统代理且主要用支持该代理规范的浏览器上网时，浏览器会把访问请求和域名打包交给 `7890` 端口几乎不触发本地 OS 多网卡解析；但计算机后台跑着大量不看系统代理的独立应用、系统服务或偶尔开启特定连接探测，关上 `DisableSmartNameResolution=1` 再配合未来可能随时切换开启的 TUN 网卡，能把所有并发多卡泄露彻底扼杀干净。',
      },
      {
        q: '我听说在客户端配置 `tun:` 里启用 `strict-route: true`，跟关闭微软的 SMHNR 有啥区别？',
        a: '两把锁各自防不同的漏点，**配合一起开才叫天衣无缝**：在 Mihomo/sing-box 里面打开 `strict-route: true` 是为了在网络路由表层彻底锁死默认路由防止某些程序用绕过默认网关接口的方式私下逃出物理卡；而关闭 Windows 的 `SMHNR` 是从操作系统 DNS 调度进程层直接掐死它同时给其它物理网卡塞复制请求的软件级乱播机制。双管齐下才是 Windows 系统零泄漏标准满分做法！',
      },
    ],
    references: [
      { label: 'Microsoft Learn: Turn off smart multi-homed name resolution Policy Reference', url: 'https://learn.microsoft.com/en-us/windows-server/networking/dns/dns-client-settings' },
      { label: 'Mihomo Official Windows TUN Strict Route & DNS Hijack Docs', url: 'https://wiki.metacubex.one/config/inbound/tun/' },
    ],
    relatedSlugs: [
      'dns-leak-testing-and-fallbacks-leakage-fix',
      'win11-wininet-winhttp-wintun-three-layers',
      'browser-ech-http3-bypassing-system-proxy-audit',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-26',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-187',
    slug: 'linux-systemd-resolved-and-etc-resolv-conf-conflict',
    shelf: 'C5',
    title: 'Linux 开启 TUN 后 `/etc/resolv.conf` 被覆盖或 `systemd-resolved` 抢占 53 端口彻底解法',
    seoTitle: 'Linux systemd-resolved和Clash端口冲突：resolv.conf覆盖与53端口解耦',
    seoDescription: '彻底解决Ubuntu、Debian或Arch Linux桌面上部署Mihomo/sing-box透明代理或TUN模式时遇到的listen tcp :53 bind address already in use端口抢占报错及/etc/resolv.conf反复被NetworkManager洗掉覆盖难题。',
    primaryKeyword: 'Linux systemd-resolved和Clash端口冲突',
    searchIntent: 'Linux 排障 / DNS',
    lead: '在 Ubuntu 22.04/24.04、Arch 或 Debian 桌面与开发服务器上兴冲冲跑起自己精挑细选配置的原生 `mihomo` 或 `sing-box` 服务——配置文件明明在 Windows 和 Mac 好使极了，结果一放进 Linux 终端运行直接红字炸屏：`FATAL: start dns server failed: listen udp 127.0.0.1:53: bind: address already in use`；好不容易改了端口让它启动，睡一觉连了一下新 Wi-Fi，发现 `/etc/resolv.conf` 自己又悄悄变回去了导致外网全盲！',
    principleSummary: '现代主流 Linux 发行版为了统一管理多网卡的 mDNS、LLMNR 与本地 DNS 缓存，普遍默认在系统底层跑着系统级守护服务 **`systemd-resolved`**——而这个守护进程**强行默认霸占了本地回环的 `127.0.0.53:53`（部分版本甚至连带影响本地 `53` 口监听绑定冲突）**，并把 `/etc/resolv.conf` 接管成了一个每逢网络环境变动就由 NetworkManager 动态刷回 `nameserver 127.0.0.53` 的软链接。搞定冲突不需要野蛮把整个 `systemd-resolved` 强暴删光弄崩系统联网，只需遵循规范的两条优雅方案：**方案 A（零破坏推荐）：代理内核仅监听如 `127.0.0.1:1053`（或在 TUN 模式下靠 `dns-hijack` 劫持流经虚拟网卡的 53 请求），绝不跟主机本机 `53` 端口正面硬刚；方案 B（彻底交权给代理）：通过 `/etc/systemd/resolved.conf.d/` 规范覆写关闭 `DNSStubListener=no` 释放 53 并指定由独立安全通道接管解析！**',
    sections: [
      {
        heading: '看穿到底是“监听地址完全碰撞”还是“NetworkManager 抢写 `/etc/resolv.conf`”',
        paragraphs: [
          '当启动代理遇到端口绑定失败报错时，先用一条 `ss -tulnp | grep :53` 看看究竟是谁死死占着 53 端口不撒手！绝大多数 Ubuntu 桌面版打印出来的正是 `127.0.0.53:53 systemd-resolve`（甚至在某些带 `dnsmasq` / `libvirt` 虚拟机的开发机上还能见到 `192.168.122.1:53 dnsmasq`！）。',
          '明白谁占了座之后千万别盲目用网上流氓野路子教程教你 `chmod +i /etc/resolv.conf` 加死只读锁——加死锁一旦遇到换酒店 Wi-Fi、连公司企业 VPN 或启停系统服务，不仅会触发桌面 NetworkManager 疯狂报错日志，还容易让一些依赖动态接管 DNS 认证的公共门户 Wi-Fi 直接彻底失联！',
        ],
      },
      {
        heading: 'Linux 桌面/服务器零冲突与规范配置 `systemd-resolved` 的两大标准解法',
        paragraphs: [
          '其实绝大多数日常使用在 Linux 桌面安装 `Clash Verge Rev`、`FlClash` 或者运行原生 `sing-box` `TUN` 的玩家，根本用不到强迫代理内核直接在物理宿主机全局监听 `0.0.0.0:53`！**在启用了 TUN 模式的情况下，只要在配置里让 `dns.listen` 稳妥监听一个不冲突的高位端口（例如 `127.0.0.1:1053` 或仅靠内核内网虚拟入口监听），同时在 TUN 模块靠 `auto-route` + `dns-hijack: [any:53]` 直接截获从应用程序发出流入 TUN 接口的 53 请求**（甚至针对特定需要完全接管本地的 `systemd-resolved` 用官方标准 drop-in 配置安全释放），一切丝滑零报错！',
        ],
        codeBlock: {
          lang: 'bash',
          title: '检查占用 53 端口进程与使用规范 drop-in 安全关闭 systemd-resolved Stub 监听',
          code: `# 1. 排查究竟是谁占用了系统本机 53 端口 (重点看 127.0.0.53 vs 0.0.0.0):
sudo ss -tulnp | grep ':53 '

# 2. 查看当前 systemd-resolved 各物理与虚拟接口真实使用的 DNS 分配情况：
resolvectl status | head -n 35

# 3. 【仅当确需让代理内核直接独占监听本机 53 端口时】采用标准目录覆写，勿暴力改主配置文件：
# sudo mkdir -p /etc/systemd/resolved.conf.d
# printf "[Resolve]\nDNSStubListener=no\n" | sudo tee /etc/systemd/resolved.conf.d/no-stub.conf
# sudo systemctl restart systemd-resolved`,
        },
      },
      {
        heading: '使用 `resolvectl` 动态协同管理 TUN 虚拟网卡 DNS（连上 TUN 自动接管、退出瞬间完美还权）',
        paragraphs: [
          '在现代版 `sing-box`（Linux 官方安装包整合 systemd 服务下）以及优秀的桌面端工具上，Linux 早就提供了极其优雅的原生融合玩法——**完全不用去砍死 `systemd-resolved`！** 当 TUN 虚拟网卡启动拉起时，客户端或脚本调用规范的 `resolvectl dns tun0 198.18.0.2` 与 `resolvectl domain tun0 "~."`（将全局根域名查询路由权重优先指给 `tun0` 虚拟接口），由干净的系统级管理器接管一切请求并送进 `tun0`；等你工作完毕关闭代理销毁 `tun0` 网卡那一毫秒，系统自动无缝恢复原来的普通宽带网卡直出上网，半点残留都不会留下！',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我在 Ubuntu 服务器把代理内核设为开机 `systemd` 服务兼启动 `TUN` 模式，可一重启系统发现不仅无法解析外面站点，连自己主机上的 `apt update` 都提示 `Temporary failure in name resolution`！',
      diagnosis: [
        '优先排查 **两套 DNS 服务互相等死或 `/etc/resolv.conf` 指向了一个已被关闭的 `127.0.0.53`**：如果你刚才暴力把 `systemd-resolved` 彻底停用屏蔽了，却偏偏忘了把 `/etc/resolv.conf` 这个原先指着 `127.0.0.53` 的死软链接删掉重建指向本地真实监听端口 `127.0.0.1`（或外部可用服务器 `223.5.5.5`），系统所有终端软件全都成了盲人找不到 DNS！',
        '另外确保你跑在后台的代理服务在读取外网自己配置和初始化的时候，本身有配置妥当的 `default-nameserver` / `proxy-server-nameserver` 且该服务拥有足量内核权限（`CAP_NET_ADMIN`、`CAP_NET_BIND_SERVICE` 等）能够成功创建并配置 TUN 接口！',
      ],
    },
    riskAndRollback: {
      riskNote: '不要轻信部分冷门老网帖教人用 `systemctl stop systemd-resolved && systemctl disable systemd-resolved && chattr +i /etc/resolv.conf` 一顿猛操作把系统服务全砸碎加只读锁——一旦哪天你把那唯一挂在 `127.0.0.1` 的代理核心停掉升级或者改错了配置，整台 Linux 主机不仅立即彻底失去了 DNS 解析功能，就连许多依靠 DBus 调用 `systemd-resolved` 的现代桌面应用与虚拟机网络工具都会一并报诡异权限错甚至无法启动！',
      rollbackSteps: [
        '如果以前用过 `chattr +i /etc/resolv.conf` 给文件上了强制锁死导致现在切换任何网络都改不动解析配置，立刻运行 `sudo chattr -i /etc/resolv.conf` 解锁，随后恢复成标准的符号链接：`sudo ln -sf /run/systemd/resolve/stub-resolv.conf /etc/resolv.conf` 兼启用 `sudo systemctl enable --now systemd-resolved`。',
        '针对最稳妥极简排查原则：确保让 Mihomo 或 sing-box 自己的 `dns.listen` 老实躲开系统 `53` 口（例如听在 `127.0.0.1:1053` 仅服务外部/显式对接，而内部靠 TUN 的 `dns-hijack` + `resolvectl` 动态切换管理），立刻消灭几乎一切端口争抢烦恼！',
      ],
    },
    faqs: [
      {
        q: '“为什么 Ubuntu 里有时候明明代理内核听的是 `127.0.0.1:53`，也会和监听着 `127.0.0.53:53` 的 `systemd-resolved` 报错冲突呀？它俩 IP 地址不是不一样吗？”',
        a: '极其精彩的细节盲区！按理说如果两个程序各自精准绑定不同的单一 IP（`.1` 与 `.53`）一般确实互不干扰，但问题出在很多代理默认写法或特定软件配置写成了 **`0.0.0.0:53`**（即“通配监听机箱上一切所有网卡的 53 端口”）或者部分发行版版本下特定模块也一并侦听了回环，这就必定跟已经占住 `127.0.0.53:53` 的系统进程当场正面对撞触发 `address already in use`！所以如果一定要共存，绝对别把代理 DNS 写成 `:53` 或 `0.0.0.0:53`，务必老实听进专属高位端口（如 `1053` / `5353`）或规范关闭 stub 监听。',
      },
      {
        q: '在无图形界面的纯命令行 Ubuntu Linux 服务器（跑 Docker / 爬虫 / 模型训练）上面需要折腾 TUN 劫持吗？',
        a: '绝大多数无图形纯 Linux 生产/开发服务器环境里，**老老实实只开轻量极简的 `mixed-port: 7890`（不碰任何系统路由也不折腾 `53` 端口抢夺），再只给需要走外网的 Docker daemon、curl、Git 精准配置 `HTTP_PROXY=http://127.0.0.1:7890` / `HTTPS_PROXY` 环境变量**，才是最最稳健、永远不可能把服务器 SSH 搞失联的工业级极简标准做法！只有确需接管整机全部非标准应用流量且完全没条件填变量时，再去细致打通 Linux TUN 服务。',
      },
    ],
    references: [
      { label: 'freedesktop.org systemd-resolved & resolved.conf Official Docs', url: 'https://www.freedesktop.org/software/systemd/man/latest/resolved.conf.html' },
      { label: 'ArchWiki: systemd-resolved Configuration & Resolv.conf', url: 'https://wiki.archlinux.org/title/Systemd-resolved' },
    ],
    relatedSlugs: [
      'linux-sing-box-official-package-and-tun-config',
      'linux-desktop-and-headless-mihomo-systemd',
      'dns-leak-testing-and-fallbacks-leakage-fix',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-26',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-188',
    slug: 'timezone-locale-and-browser-fingerprint-hygiene',
    shelf: 'C5',
    title: 'IP 已经是原生美国，为什么 Claude / ChatGPT 依然秒拒？系统时区、语言与指纹一致性核查',
    seoTitle: 'IP纯净还是被Claude风控检查时区语言：Intl.DateTimeFormat与独立Profile自检',
    seoDescription: '解析很多用户买了极其纯净昂贵的美国静态家宽落地IP后在打开Claude、ChatGPT或海外SaaS时依然遭遇秒拒绝或Turnstile无限转圈的真相——IP归属地与浏览器时区(Asia/Shanghai)、系统语言及Canvas指纹严重不匹配的矛盾风控机制，附独立Chrome配置自检项。',
    primaryKeyword: 'IP纯净还是被Claude风控检查时区语言',
    searchIntent: 'AI 风控 / 指纹卫生',
    lead: '咬牙在靠谱机场买了最贵的原生解锁线、甚至专门自己搭好高价纯净美国家宽链式落地，一查 IP 欺诈分干净漂亮得像白纸一样——满怀激动打开浏览器去登录 Claude 或者某家海外 AI / 金融服务，刚输入密码一点登录居然当场弹出一句冰冷的“账号受限 / 存在异常活动请验证或禁用访问”！很多人盯着那个干净极致的美国 IP 百思不得其解，却丝毫没注意到自己的浏览器正兴冲冲向网站大声喊道：“你好，**虽然我的 IP 在美国洛杉矶，但我现在电脑系统时间正显示着东八区 `Asia/Shanghai` 北京时间，而且默认首语言是简体中文 `zh-CN`**！”',
    principleSummary: '当代海外核心 AI 平台与安全网关（Cloudflare WAF、Stripe、Anthropic、OpenAI）的反欺诈引擎绝不仅仅看单一维度 IP 归属，而是执行极其严密的多信号交叉评分（Cross-Signal Risk Scoring）。当浏览器客户端通过标准 Web API（`Intl.DateTimeFormat().resolvedOptions().timeZone`、`navigator.languages`、`Date.getTimezoneOffset()`）主动暴露出你的时区、本地系统语言、DNS 所在大洲和你的宣称出口 IP 所在地相隔十万八千里、兼带着满浏览器混乱不堪的老国内网站 Cookie 和历史指纹冲突时，风控模型在 10 毫秒内就会把这次连接直接标记成“可疑跨境代理伪装行为”加以严格质询或拦截。',
    sections: [
      {
        heading: '现代前端风控脚本都在浏览器里悄悄“读取”了哪四张核心底牌',
        paragraphs: [
          '不装任何黑客插件，网站在纯合规的合法公开浏览器前端 JavaScript 环境里就能直接一键读取下面这四项高度精准的环境变量来跟你的代理 IP 地理定位进行对齐核查：',
        ],
        bullets: [
          '**时区一致度（权重极高！）**：`Intl.DateTimeFormat().resolvedOptions().timeZone` 吐出如 `"Asia/Shanghai"`，时间偏移 `-480` 分钟，如果出口 IP 是美国纽约（理应为 `"America/New_York"` `+240/+300`），这就像一个站在纽约街头却死咬自己手表是中午的人一样刺眼。',
          '**首选界面语言与排版列表**：`navigator.language` 与 `navigator.languages` 是否全都是纯简体中文 `["zh-CN", "zh"]`？高风控海外站点往往结合偏好语言对可疑 IP 做显著风险加权。',
          '**历史残留 Cookie 与多地 IP 乱跳污染**：同一个浏览器账户上个月用香港、昨天用新加坡、今天上午刚掉线漏出一回国内直连 IP，下午又猛地瞬移到美国加州同一账号点击刷新——在服务器账本看来这就是个全世界瞬移的高危账号或共享黑号！',
          '**WebRTC 与剩余未擦干净的 DNS 出口矛盾**（参考 TK-176 / TK-178）。',
        ],
      },
      {
        heading: '零插件干净打造“完美地理一致专属 AI / 出海 Chrome Profile”自检脚本',
        paragraphs: [
          '没必要因为要用一下海外工具就把自己日常用着舒服顺手的整台电脑操作系统全部改成英文兼纽约时间弄得微信都报时混乱！最优雅干净、没有任何第三方可疑后门插件的工程解决方案就是：**专门在正版 Chrome / Edge 里面新建一个纯洁独立的「工作配置文件 (New Profile)」，专人专职只用固定稳妥区域节点访问对应服务；需要极端一致对齐高风控站点时，利用自带无害的 Chrome 开发者工具 Sensors 覆写时区或配合启动命令行语言参数兼独立洁净环境**，并在控制台跑下面一行标准 JS 代码自己验货通过率！',
        ],
        codeBlock: {
          lang: 'javascript',
          title: '在 Chrome DevTools Console 中运行自检脚本验证当前浏览器环境一致度',
          code: `// 打开 Chrome 按 F12 -> Console 粘贴执行，检查站点眼中的真实自己：
console.table({
  timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
  tzOffsetMinutes: new Date().getTimezoneOffset(), // 美国西海岸夏/冬令时应为 420 / 480，北京为 -480
  primaryLanguage: navigator.language,
  allLanguages: navigator.languages.join(', '),
  platform: navigator.platform,
});`,
        },
      },
      {
        heading: '固定节点与固定浏览器的黄金纪律：切忌在同一个核心账号下“全球一日游”',
        paragraphs: [
          '很多人把 AI 账号折腾死的原因压根不是指纹没调好，而是**打开了代理软件里的 `url-test` 自动测速切换组且不加节制把所有国家的节点混在同一组里**！早上日本、中午新加坡、晚上突然一个抖动把连接自动漂移切去了欧洲甚至美国——对于高风控极其敏感的账号系统来说，同一条登录状态一天内横跨三大洲 IP 地址高频切换是最高等级的异常黑产信号。面对核心账号，**死死锁住某一家靠谱机场固定且稳定单一支持区域节点的分流线路**（或自建独立低风控单一节点），保持长期平稳连续的使用轨迹远比折腾花哨伪装脚本重要得多！',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我按照上面建了全新的干净英文独立 Chrome Profile、时区也准确对齐成了美国洛杉矶，为什么用某家便宜机场的节点上去依然提示拒接或风控失败？',
      diagnosis: [
        '记住“软件层面指纹卫生”只是防止自曝破绽的及格线，它**绝无法洗白一个原本就已经在服务器后台臭名昭著、每天被上万个滥用机器人轮流轰炸的烂共享数据中心 IP！** 用专业 IP 风险度/纯净度检查确认当前那台机场节点的出口 IP 本身是不是已经被全网标注为高风险机房 / 已被目标平台整段拉黑！',
        '针对此类情况，优先切换至机场提供的明确标记了「**原生家宽 / AI 专线洁净落地**」的节点；如仍遇严控（比如部分强风控服务直接对所有已知大型商用共有云节点严防死守），参考 TK-085 走好可靠的「专线机场前置 + 自己租用的极冷门独享洁净静态住宅落地 IP」。',
      ],
    },
    riskAndRollback: {
      riskNote: '不要在网上乱搜并安装所谓能“一键任意改写全网浏览器底层全部 Canvas/WebGL/AudioContext/字体指纹的免费野鸡魔改浏览器插件”——大多数劣质反指纹插件不但用粗糙的伪随机噪点把浏览器改得不像地球上任何一台真实正常硬件机器（恰恰一眼触发反作弊“异常指纹篡改识别”秒封号！），且自身常伴随读取网站全权数据隐私风险！',
      rollbackSteps: [
        '如果在特定浏览器配置里手工调节 `DevTools → Sensors` 时区测试或者改了启动参数导致某些依赖本地时间协同的日常国内网页认证出错（如生成无效本地验证码/TOTP 时间漂移），立即新建切换回日常独立工作台 Profile，坚持“日常中文环境工作区”和“洁净隔离外区独立 Profile”分居两室。',
        '注意如修改的是整个计算机操作系统的系统时钟时区（非仅浏览器局部设置），**千万慎重！** 修改系统大时钟且如果伴随不精准的时间漂移会直接导致需要严格比对 UTC 的 SS-2022/VMess/2FA 动态验证码服务大面积验证失败，调整只应改地区时区标签 (`Timezone`) 且务必始终保持 NTP 精准自动对时，切勿去乱拨系统钟表上的小时数字！',
      ],
    },
    faqs: [
      {
        q: '如果我用的是一些专门支持在浏览器开发者工具或专用桌面沙盒环境（如 Playwright/独立 Profile 容器）调整时区与 `--lang=en-US` 的命令行工具，那和直接把 Windows 系统改成美国时区比有什么优势？',
        a: '优势巨大！仅仅对特定的独立 Chrome Profile 启动参数或沙盒会话设定目标时区（比如 `TZ=America/Los_Angeles` 环境变量启动独立进程或使用标准企业隔离配置）兼语言偏好 `en-US`，不仅完全不会干扰破坏你日常看国内微信、日程日历、时钟、Git 提交时间戳以及对时服务器，更能将多个完全不同的业务区（比如一个常驻日本的账号 Profile 和一个常驻美西的账号 Profile）在同一台物理电脑上同时完美无污染并发隔离运行！',
      },
      {
        q: '对于使用官方桌面原生 Client 或命令行工具（比如 `Claude Code CLI` 或 `OpenAI Codex CLI`），它也会检查系统时区和英文系统语言吗？',
        a: '对于官方开发工具 CLI 和 API 接口，它们主要高度敏感监控的还是 **账号支付方式历史、OAuth 网页登录一瞬间的浏览器会话风控信誉、以及每次发出 API 流量时的出口 IP 稳定性及机房声誉**（绝不乱跨国瞬移！）。在电脑终端本地做好纯净稳固的单一区域固定出口节点分流与正确无污染账号登录流程，比纠结终端文本本地语言更关键决定成败。',
      },
    ],
    references: [
      { label: 'W3C Internationalization (Intl.DateTimeFormat Specification)', url: 'https://www.w3.org/TR/ecma-402/' },
      { label: 'Chrome Developers: Browser Isolation & User Profiles Docs', url: 'https://developer.chrome.com/docs/' },
    ],
    relatedSlugs: [
      'native-ip-vs-broadcast-ip-for-ai-and-streaming',
      'claude-code-cli-proxy-and-clean-ip-stability',
      'custom-dialer-proxy-chaining-landing-ip',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-28',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-189',
    slug: 'doh-bootstrap-and-dot-ip-only-vs-domain-uri',
    shelf: 'C5',
    title: '加密 DNS 服务器写域名还是直接写 IP？引导解析 (`bootstrap`) 与证书 SAN 校验细节',
    seoTitle: 'DoH写IP还是域名bootstrap解析顺序：SAN IP证书校验与引导实战',
    seoDescription: '解析加密DNS地址究竟该填IP形式(https://223.5.5.5/dns-query)还是域名形式(https://dns.alidns.com/dns-query)，详解HTTPS证书SAN字段IP支持原理及域名型DoH/DoT为何严重依赖bootstrap default-nameserver配置，附openssl s_client查验命令。',
    primaryKeyword: 'DoH写IP还是域名bootstrap解析顺序',
    searchIntent: 'DNS 细节 / 配置规范',
    lead: '翻看各种顶级极客配置文件的 `dns:` 模块，细心对比就能发现两派写法：有人非要把加密解析写成人话可读的域名形式 **`https://dns.alidns.com/dns-query`**，而另一批老手则坚持在 `nameserver` 里面直接把 URL 写死成冰冷的一串数字 IP——**`https://223.5.5.5/dns-query`** 或者 `https://1.1.1.1/dns-query`！为什么用着加密 HTTPS 的链接里面居然能直接塞纯 IP？这两派写法在断网重启初始化和 TLS 证书验证上到底隐藏着什么天壤之别？',
    principleSummary: '核心分歧全在**“TLS 数字证书匹配校验机制 (`Subject Alternative Name / SAN`)”**以及**“是否需要额外一轮引导 DNS 查询 (`Bootstrap`)”**：像阿里云 DNS `223.5.5.5`、Cloudflare `1.1.1.1` 与 Google `8.8.8.8` 这种顶级公共基础设施服务，它们的 SSL/TLS 证书除了包含对应域名之外，**还专门花大力气向全球权威 CA 申请签进了具体的「纯 IP 地址 SAN 记录 (`IP Address: 223.5.5.5`)」**！因此你直接用 `https://223.5.5.5/dns-query` 敲门，电脑连一丁点明文引导 DNS (`bootstrap`) 都不需要动用、**0 毫秒瞬间直接直连 IP 兼完成严格 HTTPS 加密校验**，绝对免疫任何鸡生蛋死锁问题；反观使用域名形式（如 `https://dns.alidns.com/...`）或未申领 IP SAN 的小型加密站，就必须死死依赖前端提前查妥它的 IP 才能连，少配一条 `default-nameserver` 当场原地瘫痪！',
    sections: [
      {
        heading: 'IP 型加密 DNS vs 域名型加密 DNS：延迟、防劫持与稳定性拆解',
        paragraphs: [
          '在实际网络运行尤其是电脑从睡眠刚唤醒、路由器刚刚插电重启连上网的那零点几秒里，**IP 写法的 DoH/DoT 拥有无法撼动的工程确定性优势**：',
          '第一，**完全跳过 `Bootstrap (default-nameserver)` 明文暴露与死锁步骤**：当你填入域名 `https://dns.alidns.com/dns-query`，在代理内核刚开启的第一瞬间它自己压根不知道 `dns.alidns.com` 驻扎在哪个 IP 上，只能强迫自己先往你的 `default-nameserver` 发出一次未加密的明文 UDP 53 查询去定位它；万一此刻家里宽带门户或者光猫正在抽风劫持 53 端口，你这加密 DoH 第一关直接卡死甚至拿回错误假地址！而写入经过验证携带正规 IP SAN 证书的 **`https://223.5.5.5/dns-query`** 或 **`https://1.12.12.12/dns-query`**，客户端无需询问任何第三方即可当场直接握紧 TLS 1.3 直通道！',
          '第二，什么时候才非用**域名型（`dns.alidns.com` / `doh.pub`）** 不可？仅当那家机构因为使用了非常灵活随时飘移的全局 CDN 边缘节点（没固定唯一 IP 或者没有为几十个临时边缘服务器 IP 签出独立 IP SAN 证书），或者你所在地区对某几个单点公共知名 IP 实施了特别策略需要借助权威动态域名寻找备用边节点时，搭配可靠健壮的 `default-nameserver` 配合使用域名形式亦游刃有余。',
        ],
      },
      {
        heading: '用 `openssl s_client` 查验某个服务器 IP 到底有没有资格直接用来写进 IP 式 DoH/DoT',
        paragraphs: [
          '千万别以为随便把任意域名解析出来的 IP 直接塞进 `https://<IP>/dns-query` 都能跑通！市面上 90% 的普通个人自建节点或者未购买 IP 证书认证的小服务商域名证书里面仅仅写了 `DNS:doh.example.com`，绝没有包含 `IP Address:x.x.x.x`！只要你在终端不加任何跳过验证地敲一下 OpenSSL，立刻看到目标证书有没有为纯 IP 签发权威身份认证。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '利用 openssl s_client 验证 DoH 公共 IP (223.5.5.5) 证书是否合法包含 IP SAN',
          code: `# 验证 223.5.5.5 在标准 443 端口下发的 SSL 证书 SAN 扩展清单与验证结果
openssl s_client -connect 223.5.5.5:443 </dev/null 2>/dev/null \
  | openssl x509 -noout -ext subjectAltName -dates

# 预期在输出中应当清晰包含：IP Address:223.5.5.5 等字样！
# (同理可用于验证 DoT 853 端口：openssl s_client -connect 1.1.1.1:853 ...)`,
        },
      },
      {
        heading: '在 Mihomo 与 AdGuard Home 混合配置中妥善设好 `Bootstrap` 的规矩',
        paragraphs: [
          '哪怕你已经清一色使用了诸如 `https://223.5.5.5/dns-query` 这类稳如磐石的直连纯 IP DoH，也仍然建议在配置里的 `default-nameserver`（在 AdGuard Home 叫 `Bootstrap DNS`）老老实实保留至少两条靠谱不同运营源的纯数字高可用 IP（如 `[223.5.5.5, 119.29.29.29]`）。为什么呢？因为难保你在某份日后自动导入或别人帮忙合并出来的子规则配置片段里突然多出一行比如 `https://dns.google/dns-query` 或者 `quic://dns.adguard-dns.com` 这种必须依靠域名做引导定位的新成员——有现成健壮干净的 Bootstrap 托底保护，整个内核永不因为缺少一次开路问路而崩溃报错！',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我在配置里直接填了某家小众自建高速加密 DNS 的数字 IP 写成 `https://203.0.113.88/dns-query`，启动软件却一直红字报 `x509: cannot validate certificate for 203.0.113.88 because it doesn\'t contain any IP SANs`！',
      diagnosis: [
        '非常明确经典的证书匹配拒绝！这台服务器只申请了域名级别的证书而没有往数字证书 SAN 扩展里面写入对应的裸 IPv4 地址；浏览器或严谨 Go 代理客户端看到 TLS 握手域名位置填了个数字 IP 而证书里只认英文域名，立刻出于防欺诈保护拒绝通过！',
        '两种合规解决方式：**要么改回写它的官方域名形式（比如 `https://doh.thatservice.example/dns-query`）并在 `default-nameserver` 备好引导解析器；要么干脆换回自带完美权威 IP SAN 认证的国内/国际顶级公共基础设施服务端（如阿里 `223.5.5.5`、腾讯 `1.12.12.12`、Cloudflare `1.1.1.1`、Google `8.8.8.8`）**——千万不要为此专门去开启什么禁用证书校验！',
      ],
    },
    riskAndRollback: {
      riskNote: '有些极简懒人软件虽然允许你在某些奇怪后缀里面强行附加关闭校验绕过 SAN 错误参数或者干脆在自建中把 `tls_skip_verify` 勾选掉去硬连一个不匹配证书的 IP 型 DoH，这完全背离了加密防中间人劫持 DNS 的初衷，一旦在公共热点遭遇挟持照样会被任意篡改假造解析回包！',
      rollbackSteps: [
        '遇到任何填纯 IP 格式 DoH 启动报错 SAN 验证不通过时，一秒用上面提供的 `openssl s_client` 验证证书实际支持的字段内容，改写规范匹配名称的 HTTPS URI 并配合有效纯数字 `default-nameserver`。',
        '对于依赖经由代理出站才能顺畅连上的境外加密服务（如 `https://dns.google/dns-query`），务必确保配合 `#PROXY` / `respect-rules` 路由明确将它放入通道之内，免得国内直连敲门直接撞超时死锁。',
      ],
    },
    faqs: [
      {
        q: '“在 `https://223.5.5.5/dns-query` 与 `https://223.6.6.6/dns-query` 之间怎么写？为什么有时候国内节点还建议配上 `https://1.12.12.12/dns-query` 或 `120.53.53.53`？”',
        a: '阿里（`223.5.5.5` / `223.6.6.6`）和腾讯 DNSPod（`1.12.12.12` / `120.53.53.53`）是国内四大经过了顶级基础设施级验证且**全员自带合法 IP SAN 认证并全面原生支持高并发 HTTPS DoH**的纯数字 IP 解析地址！实际配置时推荐**跨厂商各挑一个组成异构双保险**（例如主备同时放入阿里的 `https://223.5.5.5/dns-query` + 腾讯的 `https://1.12.12.12/dns-query`），哪怕某一家云厂商局部路由出现短暂几分钟抽风，另外一家立刻顶上保证全系统毫秒级平稳不掉线！',
      },
      {
        q: '除了在 URI 里直接用 IP 写法，DoH 能不能写成“域名形式但我在本地直接通过配置里的 `hosts:` 或附加字段手动写死它的 IP 免去引导查询”呢？',
        a: '完全可以而且是极高明的高级技巧！很多内核（例如 Mihomo 支持在 URL 末尾直接携带自定义特定指定连接 IP 或配合 `hosts:` 静态映射，sing-box 也支持给单独 DNS 服务器配置 `"detour"` 与静态 IP 对接、甚至 curl 使用 `--resolve`）。如果你希望访问 `https://dns.alidns.com/dns-query` 既享有域名证书合规校验又彻底免去哪怕半次明文引导查询，将 `dns.alidns.com: 223.5.5.5` 写进核心内置 `hosts:` 表（注意确认核加载顺序及是否支持直读）即可完美做到既认权威证书又零引导暴露。',
      },
    ],
    references: [
      { label: 'IETF RFC 8484: DNS Queries over HTTPS (DoH) URI & TLS Mechanics', url: 'https://datatracker.ietf.org/doc/html/rfc8484' },
      { label: 'OpenSSL x509 Subject Alternative Name (SAN) Reference', url: 'https://www.openssl.org/docs/manmaster/man1/openssl-x509.html' },
    ],
    relatedSlugs: [
      'proxy-server-nameserver-and-dns-deadlock-fix',
      'doh-doq-dot-encrypted-dns-protocol-compare',
      'skip-cert-verify-security-risk-and-mitm-defense',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-26',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-190',
    slug: 'mdns-and-netbios-local-discovery-through-tun',
    shelf: 'C5',
    title: '开启 TUN 全局代理后找不到局域网打印机和 AirDrop？放行 mDNS (`5353/UDP`) 与链路本地网段',
    seoTitle: '开启Clash TUN后局域网打印机AirDrop失灵：放行5353 mDNS与私有段配置',
    seoDescription: '彻底解决电脑和手机开启TUN虚拟网卡后局域网无线打印机变离线、Mac隔空投送AirDrop及局域网NAS共享SMB邻居发现彻底失联的问题，提供完整tun.route-exclude-address标准私有网段+链路本地+组播排除表。',
    primaryKeyword: '开启Clash TUN后局域网打印机AirDrop失灵',
    searchIntent: '日常排障 / 局域网发现',
    lead: '刚把电脑桌面端切换到很多人大力推荐的强力 **`TUN 模式`**，网页终端秒开确实爽到飞起；可转头准备往办公桌旁边的惠普无线打印机打一份文件，电脑却死活转圈喊“打印机脱机找不到设备”——再拿手机往旁边 MacBook 传一张照片，**AirDrop（隔空投送）的图标怎么点都没反应**！千万别以为是无线网坏掉了，其实是那张威猛的 TUN 虚拟网卡把“专门用来在屋子里大喊找邻居”的局域网发现数据包一起收编带走了。',
    principleSummary: '局域网的零配置发现（包括苹果的 Bonjour / AirDrop / AirPlay、无线打印机发现、Windows 网络邻居共享、NAS 探测）不经过外网网关，它们极度依赖**三大本机及局部物理链路保留区**：**1. `224.0.0.251/32` (`ff02::fb/128`) 与 `5353/UDP` 端口（mDNS 组播发现服务）**；**2. `169.254.0.0/16` (`fe80::/10` 链路本地零配置地址段 Link-Local，无线直连及部分打印机必用！）**；**3. 标准私网三段 (`192.168.0.0/16`、`10.0.0.0/8`、`172.16.0.0/12`) 以及广播地址**。若自定义 TUN 配置没有把这些段严密列入 `route-exclude-address` / 路由绕过豁免名单，或者同时打开了破坏规则的 `strict-route`，所有近在咫尺的局域网探针一头扎进加密代理隧道就彻底人间蒸发了。',
    sections: [
      {
        heading: '核对究竟漏掉了哪几段“局域网发现生命线”',
        paragraphs: [
          '虽然绝大多数成熟的现代 GUI 软件（如最新版 Clash Verge Rev / FlClash / Stash）内建默认的 TUN 模板已经尽量替新手自动加好基本局部跳过表，可只要你用过第三方手写老版完整覆盖配置、在 Linux 下手动安装配置 `sing-box`、`mihomo` 服务，或者不小心打开了极其霸道强硬的全面路由接管参数却忘记配套写完整除外数组——就极易漏掉 **`169.254.0.0/16`** 与 **`224.0.0.0/4`** 这两条至关重要的非传统常见 `192.168` 私网段！',
          '甚至部分高安全企业工具或特殊无线打印驱动还会利用 `NetBIOS (137–139/UDP/TCP)` 或 `WSD (3702/UDP)` 进行同一子网广播寻找共享名字，一旦代理内核心的 `auto-route` 盲目全量劫持接管而不加精细局部广播排除，就会立刻失明找不见机器。',
        ],
      },
      {
        heading: '标准且完整覆盖私网、链路本地与 mDNS 的 TUN 除外配置模板',
        paragraphs: [
          '在自己的 Mihomo（或对应 sing-box `route_exclude_address`）配置文件里按下面这份工业级标准把该躲开全部非公网局部区写死放进去，同时确保 `fake-ip-filter` 中同样包含 `*.local`（切记让 `.local` mDNS 名字留给系统本机原生广播解决而不送到代理核去问阿里或谷歌！）。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo TUN 保障打印机、AirDrop 与局域网发现百分百正常的排除段标准示范',
          code: `dns:
  fake-ip-filter:
    - '*.local'       # 必加！保障 mDNS / Bonjour / 打印机零配置发现不进代理！
    - '*.lan'
    - '*.home.arpa'

tun:
  enable: true
  stack: system       # 或 mixed
  auto-route: true
  # 严格排除私网段、链路本地段(APIPA)、以及全部组播/广播地址不进 TUN 隧道：
  route-exclude-address:
    - 10.0.0.0/8
    - 100.64.0.0/10
    - 169.254.0.0/16      # 关键：Link-Local 链路本地地址与无线直连常用段
    - 172.16.0.0/12
    - 192.168.0.0/16
    - 224.0.0.0/4         # 关键：涵盖 224.0.0.251 (mDNS 5353/UDP) 全部组播发现
    - 255.255.255.255/32`,
        },
      },
      {
        heading: '使用 macOS AirDrop 与 Windows 共享文件夹时除了 TUN 之外的一个隐藏杀手',
        paragraphs: [
          '如果按照上面配好了所有跳过段，发觉 Mac 隔空投送 AirDrop 还是偶尔半天才刷出名字、甚至提示发送失败？顺手看一眼你系统自带防火墙或者代理软件本身是不是配置了奇怪的 **“阻断全部入站非代理流量 (Block Inbound)”**，同时确认苹果的 AirDrop 底层在搜索完成之后会动态建立一条 **点对点直连隐藏 `awdl0` (Apple Wireless Direct Link) 虚拟 Wi-Fi 接口**！绝不要自己写脚本误把 macOS 的 `awdl0` 或 `utun` 以外接口的 IPv6 Link-Local (`fe80::/10`) 链路通信全给防火墙暴力掐掉，因为 AirDrop 极度依靠 `fe80::` 在两台苹果设备间直接互传大文件！',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我按要求加完了全部 `route-exclude-address` 段，可是用域名名字（比如 `HP-Printer.local` 或 Windows 电脑名 `\\MY-NAS`）依然死活搜不到连不上；直接手敲它的数字 IP `192.168.x.x` 却能一秒打开！',
      diagnosis: [
        '这一幕简直把原因彻底摆在了明面上：**纯数字 IP 路由放行没问题，真正卡死的就是解析 `.local` 域名或无点号短主机名这一步！**',
        '第一时间打开代理核心配置文件核对 `dns.fake-ip-filter` 中有没有确实加上 **`*.local`** 及本地无后缀单名称解析绕过，并且检查电脑上的 TUN 配置是否开着极其霸道的 `dns-hijack: [any:53]` 顺带误吃了局域网内的广播或非单播发现；同时确认本地网络配置文件在 Windows 里处于 **「专用网络 (Private Network)」** 而不是被防火墙全面隔离发现的「公用网络 (Public Network)」！',
      ],
    },
    riskAndRollback: {
      riskNote: '如果错误地在 `route-exclude-address` 里面手抖写歪了一位掩码（比如把 `192.168.0.0/16` 手贱写成 `192.0.0.0/8` 甚至 `0.0.0.0/1`），相当于一下子把大半个真实公网海外 IP 统统放出了代理保护网全部直连撞墙曝光！',
      rollbackSteps: [
        '写完排除列表之后，强烈建议测试打开客户端「连接日志」访问几个海外测试网页并运行快速泄露检验确保非局部外网依然安稳走在代理之内。',
        '一旦实在紧急需要给急件打印文档或者给同事传几十 GB 大文件却怎么调也报错脱机，直接临时一键把客户端「TUN 模式」开关点关五秒钟传完/打完再点开即可从容收尾，毫不耽误正常急事。',
      ],
    },
    faqs: [
      {
        q: '“在电脑上装了代理软件之后连 `\\192.168.10.20` 这种纯 IP 的公司共享磁盘/SMB 都经常连不上报错”是怎么回事？',
        a: '请立刻检查是不是用了 Windows 版 Clash 且遇到了 **老版本客户端 `TUN` 默认路由劫持没放开同网段、或者代理规则把 `192.168.x.x` 的 `445` SMB 端口漏送去了海外甚至被某些客户端自带安全策略拦截了**（详见 TK-238 专题详拆）。确保 `192.168.0.0/16` 等私有三段既写进 `tun.route-exclude-address`，又置顶写进 `rules:` 作为 `IP-CIDR,192.168.0.0/16,DIRECT,no-resolve`，能根治 99% 的局域网 SMB/SSH 无法连通故障！',
      },
      {
        q: 'sing-box 里面的 `route_exclude_address` 也是完全直接写这七行地址就行吗？',
        a: '是的，在 **sing-box 1.10+** 版本中，只需在 `tun` 入站 JSON 对象里写入 `"route_exclude_address": ["192.168.0.0/16", "10.0.0.0/8", "172.16.0.0/12", "169.254.0.0/16", "224.0.0.0/4", ...]`（或者最新 1.11+ 直接使用更加清爽高度封装的 `"route_exclude_address_set"` 结合内置私有段规则集，同时同样配置 `dns.rules` 放行 `.local` 不进 Fake-IP），效果与上面 Mihomo 完全等价丝滑。',
      },
    ],
    references: [
      { label: 'IETF RFC 6762: Multicast DNS (mDNS .local & 224.0.0.251)', url: 'https://datatracker.ietf.org/doc/html/rfc6762' },
      { label: 'Mihomo Official TUN route-exclude-address Docs', url: 'https://wiki.metacubex.one/config/inbound/tun/#route-exclude-address' },
    ],
    relatedSlugs: [
      'iptv-multicast-and-upnp-coexistence-with-proxy',
      'clash-tun-breaks-local-smb-and-ssh-to-lan',
      'home-lab-reverse-proxy-and-bypass-local-domains',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-25',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-191',
    slug: 'hosts-file-behavior-under-system-proxy-vs-tun',
    shelf: 'C5',
    title: '改了系统 `hosts` 却在开启梯子后不生效？系统代理把域名直接交给远端解析的机制揭秘',
    seoTitle: '开启代理后本地hosts文件不生效原因：系统代理vs TUN与Mihomo内置hosts配置',
    seoDescription: '彻底解开全栈开发者常遇到的疑惑——在本地%SystemRoot%\\System32\\drivers\\etc\\hosts写了测试域名映射，为什么关掉代理有效、一挂上机场系统代理就全失效变成连远端真实IP？教你在代理内核配置hosts及use-hosts的优雅解法。',
    primaryKeyword: '开启代理后本地hosts文件不生效原因',
    searchIntent: '开发常识 / Hosts',
    lead: '前端兼后端调试项目时最经典的发疯瞬间：自己辛辛苦苦打开记事本，往电脑本机的 **`/etc/hosts`**（或 Windows `%SystemRoot%\\System32\\drivers\\etc\\hosts`）里加上了一句 `127.0.0.1 dev.mysite.com` 想本地调试接口——如果电脑没挂代理，浏览器一敲一秒完美跳到本地服务；偏偏只要顺手打开代理软件挂着查几眼文档回来再一刷新，网页怎么全连去了远在大洋彼岸真正线上的生产服务器 IP 上面去了？！',
    principleSummary: '造成“本地 `hosts` 在系统代理下彻底变隐形空气”的原因非常简单直白：**因为当你启用传统系统 HTTP/SOCKS5h 代理时，浏览器压根就没向操作系统去读 `/etc/hosts`！** 按照 HTTP 代理标准协议（`CONNECT dev.mysite.com:443`），浏览器是直接把纯英文字符串 **`dev.mysite.com`** 原封不动打包装进报文递交给了本机 `127.0.0.1:7890` 端口里的代理内核——接下来由代理软件内部自己的规则树裁决直接转发给了远方的香港机场落地机，远方香港服务器当然直接查公网 DNS 跑去真实线上地址了！唯有使用内核原生的 **`use-system-hosts: true` / `hosts:` 内置模块**（并注意将开发域标为直连！）或者在规则内正确放过不走代理绕开，才能让本地映射真正活过来。',
    sections: [
      {
        heading: '透视两种代理模式下操作系统 `hosts` 文件截然不同的命运',
        paragraphs: [
          '**情况一：只开启了“系统代理 (`http://127.0.0.1:7890`)”**——正如原理所述，遵循代理协议的 Chrome、curl、Edge 根本不经过系统底层的 `getaddrinfo` 本地文件检索流程（最多只看看绕过列表 `Bypass/NO_PROXY`），直接将域名送给代理端口，本地 `hosts` 文件几乎完全遭架空无视（除开浏览器自己跳过代理或者在代理软件开启了 `use-system-hosts` 读取该文件）。',
          '**情况二：开启了“TUN 虚拟网卡（且开启了 `Fake-IP` 模式）”**——此时由于浏览器以为自己在裸直连，确实可能会先瞄一眼本地 `hosts` 文件（视 OS 解析优先顺序定）。然而哪怕它读取了本地 `hosts` 拿到了一个比如指向内网服务器 `10.27.42.9` 或测试公网伪装 IP，**只要那个测试 IP 落在代理软件要拦截抢走的范围里面，且没有写好 `DIRECT`，它还是会被 TUN 扔进代理里发错方向**；更常见的是在很多配置与浏览器缓存下 `Fake-IP` 或内部规则接管了域名照样冲突乱套！',
        ],
      },
      {
        heading: '一劳永逸的正解：启用 `use-system-hosts: true` 并在核心里写好内网测试规则',
        paragraphs: [
          '其实最爽滑无痛且不管是开着“纯系统代理 (`7890`)”还是开着“全栈 `TUN`”都能百分百绝对听话生效的做法，就是彻底把原本零散改本地系统文件变成直接通知代理核心自己读取接管 **`hosts`**！以 Mihomo 为例：在主配置或者你的自定义个人覆写模板里加入下面这短短四行，不但自动同步接管系统原配 `/etc/hosts` 文件，还能在配置文件内部优雅地按域名、按泛通配符自由定义任意指向目标，并且记得对于本地 `127.0.0.1` 测试域配置直连放行规则（或者确保私有段自动 `DIRECT`）。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo / sing-box 接管本地系统 hosts 文件兼内置泛域名测试解析范例',
          code: `# === Mihomo 配置示范：让系统代理和 TUN 统统精准尊重你的本地调试域名映射 ===
hosts:
  'dev.mysite.com': 127.0.0.1
  '*.staging.example.org': 10.27.42.88

use-system-hosts: true   # 核心开关：同步自动读取操作系统的 /etc/hosts 文件！
use-hosts: true          # 在 dns 区块同步生效（如同时配在 dns 映射下）

rules:
  # 极其重要！若你的 hosts 指到了本地公网某自建调试测试机IP，务必确保该测试域走 DIRECT：
  - DOMAIN,dev.mysite.com,DIRECT
  - DOMAIN-SUFFIX,staging.example.org,DIRECT`,
        },
      },
      {
        heading: '极其常见的开发惨案：把真实线上域（如 `api.prod.com`）绑进 `hosts` 测试却走错线路',
        paragraphs: [
          '如果你并不是改绑 `127.0.0.1`，而是想临时把一个**真实公网域名**（例如为了抓测试机压测，在 `hosts` 里强行把 `api.prod.com` 指去另一台**海外测试机器公网 IP `203.0.113.99`**），注意看清楚这条高阶细节！当你设置 `use-system-hosts: true` 并配置了 `api.prod.com: 203.0.113.99` 之后，**千万记得如果那台海外测试机需要通过机场代理才连得上，那在 `rules:` 里就必须让 `api.prod.com` 依然保留走 `PROXY` 而不写 `DIRECT`！** 代理内核在本地读完你的 `hosts` 替换成目标 IP `203.0.113.99` 之后，顺手把这个新目标 IP 打包推进香港机场节点转发过去，完美实现“经由机场快速专线访问你手头指定的那一台海外灰度 IP”，既不断流又彻底治好系统代理忽略 `hosts` 的顽疾！',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我在配置文件里面加了 `use-system-hosts: true` 也加了 `hosts:`，为什么通过 `7890` 访问 `dev.mysite.com:3000` 还是显示无法连接到本地测试服务器或去了真线上站？',
      diagnosis: [
        '优先排查 **两处极易踩雷的配置细节**：① 你的 **`dns: enable`** 是不是没设为 `true`？（Mihomo 的 `use-hosts: true` 与 `hosts:` 块很多版本高度依赖内建 DNS 模块必须处于开启启用状态才参与拦截替换，兼查浏览器自己是不是保留了之前真线上的 `DNS/HSTS` 旧缓存或开了浏览器自带加密 DoH 抢跑！）；',
        '② **千万别忘了本地开发的 `dev.mysite.com` 如果指向的是 `127.0.0.1`，绝不能让它经过远方机场落地节点自己去解析它自己身上的 `127.0.0.1`！** 一旦配置缺少 `DOMAIN,dev.mysite.com,DIRECT`（或者 `IP-CIDR,127.0.0.0/8,DIRECT` 放错在后面、或者本地客户端的“系统代理绕过列表 `Bypass`”没有覆盖这个本地测试域名），代理如果把请求发给远端香港机器，香港机器找它自己服务器里的 `127.0.0.1` 肯定报错连接拒绝！务必保证指回本机开发调试环境的域名在 `rules:` 最高位放行 `DIRECT` 兼写入系统 Proxy Bypass！',
      ],
    },
    riskAndRollback: {
      riskNote: '如果在多人共用或者常年不清理的测试机系统 `/etc/hosts` 里面长期残存着半年前某次排查随便写死的某个大型线上站点老旧硬编码 IP（比如几年前随手把 `github.com` 写死了一堆所谓加速 IP 到 `hosts`），开启 `use-system-hosts: true` 后会立刻强行逼着你的正规高速机场也对着那堆早已过期甚至失效的坏 IP 发起连接从而大面积报超时与证书错误！**使用代理前切记先把早年乱七八糟凑在系统 `/etc/hosts` 里的各种历史残余“网传海外域名硬编码 IP”通通清干净！**',
      rollbackSteps: [
        '打开系统 `hosts` 文件，彻底删除任何几年前为了裸直连收集的海外站点硬编码 IP 行（只留真正局域网内开发调试条目），清一遍 `ipconfig /flushdns`。',
        '若调试期间由于自定义本地 `hosts:` 覆盖搞混了开发域名真实线上访问，只需把覆写段内的对应行直接注释删除兼重载配置即可两秒还原真实全网解析。',
      ],
    },
    faqs: [
      {
        q: '“在电脑上的本地调试域名（如 `*.localdev` / `dev.mysite.com` -> `127.0.0.1`），直接加进桌面代理软件「系统代理绕过列表 (`Bypass / Ignore`)」不就行了，为啥还要改内核配置？”',
        a: '对于仅依靠操作系统 HTTP 系统代理的浏览器与一般工具而言，把测试域名写进代理软件的 **「系统代理绕过列表 (System Proxy Bypass)」** 确实是最直接省力的第一道防线（浏览器直接跳过 `7890` 端口直读本地 `hosts` 发请求去 `127.0.0.1`，压根不劳动代理软件！）。然而一旦当你切到全面接管的 **`TUN` 模式**、或者需要利用上面提到的**“让机场专线替我连接指定灰度海外 IP”**高阶测试时，系统代理绕过列表彻底失去管辖权，此时在核心中开启 `use-system-hosts` 与精细规则路由才是真正的全局通杀解决法。',
      },
      {
        q: 'sing-box 新版生态里面怎么优雅配置类似 Clash 这种内置 `hosts` 映射呀？',
        a: '在现代 **`sing-box`** 中，同样支持极其标准干净的内置静态映射！只需在 `dns.servers` 数组下新增一个 **`"type": "hosts"`** 类型的专门 DNS Server（直接将键值对或者引用本地 `/etc/hosts` 路径写入 `"predefined"` 与 `"path"` 中），然后在 `dns.rules` 最靠前位置写明匹配的域名交给那个 `"hosts"` 服务器处理即实现同等丝滑效果，且天然完美适配其严格规范路由动作。',
      },
    ],
    references: [
      { label: 'Mihomo Official Hosts & use-system-hosts Configuration Docs', url: 'https://wiki.metacubex.one/config/dns/#hosts' },
      { label: 'sing-box Official Hosts DNS Server Specification', url: 'https://sing-box.sagernet.org/configuration/dns/server/hosts/' },
    ],
    relatedSlugs: [
      'home-lab-reverse-proxy-and-bypass-local-domains',
      'postman-apifox-insomnia-and-curl-local-bypass',
      'fake-ip-vs-redir-host-deep-mechanism',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-25',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-192',
    slug: 'dns-hijack-port-53-on-router-and-doh-bypass',
    shelf: 'C5',
    title: '路由器强制劫持 53 端口后，手机 App 自带硬编码 DoH 绕过分流怎么办？屏蔽常见公共 DoH IP',
    seoTitle: '路由器防App绕过53端口硬编码DoH拦截：屏蔽853与公共DoH IP策略',
    seoDescription: '解析在软路由全权劫持UDP/TCP 53端口之后，部分移动端App、电视盒与现代操作系统依然通过内置写死加密IP地址(1.1.1.1/8.8.8.8/223.5.5.5)偷偷跑出DoH/DoT绕过分流及去广告规则的现象，提供firewall4精确拦截443/853策略防线。',
    primaryKeyword: '路由器防App绕过53端口硬编码DoH拦截',
    searchIntent: '网关治理 / App 硬编码 DNS',
    lead: '明明在家庭 OpenWrt 软路由上面又是配全了 `firewall4` 强制全屋劫持转发 `53` 端口 DNS、又是挂了严丝合缝的 AdGuard Home 和分流路由——结果查看电视盒和几款移动端 App，竟然依旧照放开屏广告、照常偶尔直连翻车报污染！拿包一扫才气得直跺脚：原来现在越来越多的精明移动 App 和智能电视根本不稀罕去敲家里路由器的 `53` 号门牌，它们直接在代码肚子里**硬编码写死了纯数字 IP 版的公共加密 DoH/DoT（如直接朝 `223.5.5.5:443` 或 `8.8.8.8:853` 发 HTTPS 解析请求）**！',
    principleSummary: '传统的软路由 DNS 劫持（`Redirect TCP/UDP 53 to Router`）只能拦住按部就班发往 `53` 端口的标准传统 DNS 请求。一旦 App 开发者在内部 SDK 集成 HTTP/3 DoH 客户端直接对准公共知名 DNS 服务器的 `443` 或 `853` 端口直呼地址发加密请求：**一方面完全绕开了你在路由器建立的去广告过滤规则和私有域映射；另一方面若它在硬编码里写死 `8.8.8.8` / `1.1.1.1` 并直接直出撞上国内干扰墙，就会造成 App 明明家里大网全通却独自莫名加载失败报错！** 治本方案是在网关层增设防火墙阻断策略：**温和或强制拦截客户端直接外发向已知公共 DoT `853` 端口以及常见公共 DoH 节点 IP 的加密解析，逼迫应用乖乖老实优雅回退降级到系统默认 `53` 口交回软路由统一托管！**',
    sections: [
      {
        heading: '为什么强制阻断直接去 `853 (DoT)` 往往立竿见影，而屏蔽公共 IP `443 (DoH)` 需要极克制谨慎？',
        paragraphs: [
          '第一先看 **TCP/UDP `853` 端口 (DoT & DoQ 专用口)**：全互联网正规网页、视频流和网游压根没有任何业务走 `853` 端口，这个端口全世界就专门拿来跑加密 DNS 的！你在路由器防火墙针对局域网转发链（`forward`）一刀拒掉下游客户端直奔外部 `853` 的请求（**仅保留放行软路由自己本尊进程 `output` 去向外请求上游安全 DoT/DoQ 即可！**），几乎 `0%` 误杀正常上网，立刻把手机自带「私人 DNS (Private DNS)」或电视盒硬编码 DoT 全数逼回软路由 53 口统一分流管教。',
          '第二再看 **`443` 端口公共 DoH IP（如 `1.1.1.1`、`8.8.8.8`、`223.5.5.5`、`9.9.9.9`）**：这里隐藏一个极易翻车的坑！**千万别随手在全路由不分青红皂白把访问这些知名公共服务器 `443` 的所有流量通通一刀切死屏蔽掉**（尤其注意 **`1.1.1.1` 兼顾 Cloudflare 官网/部分测速探测服务**，**`223.5.5.5` 只是阿里解析一般倒不挂业务网页**，而如某些云盘、苹果、甚至你**软路由自己后台运行的 Mihomo/AdGuard Home 如果恰好正需要向外连 `223.5.5.5:443` 拉 DoH 解析怎么办？**）！必须精准区分 **`Forward` 转发链（针对局域网下游设备直接往外偷发）** 跟 **`Output` 本机发出链（你网关自己工作要用的）**！',
        ],
      },
      {
        heading: 'OpenWrt `firewall4 (nftables)` 精准拦截下游设备绕路公共加密 DNS 实战写法',
        paragraphs: [
          '千万不要写那种“把包全部悄悄丢弃 (`DROP`) 让 App 干等 15 秒超时才无奈回退”的蠢规则——正确的高级做法是用 **`REJECT`（主动立刻回复 ICMP unreachable 或 TCP RST 瞬间拒绝）**！客户端一敲门 `853` 或公共 DoH IP 秒收到干净利落的 `REJECT` 拒接通知，App 内部自带的降级容错代码不需要傻等超时，**在 5 毫秒之内当场瞬间无感退回标准系统 53 端口向你的软路由问路**，丝毫没有卡顿停滞！',
        ],
        codeBlock: {
          lang: 'bash',
          title: 'OpenWrt firewall4 / LuCI 防火墙拦截下游绕路 DoT(853) 与常见公共 DoH IP 示范',
          code: `# 仅在路由器 Forward 转发链阻断内网 LAN 下游设备私自直发（不误伤路由器本机自己 Outbound 请求！）：

# 1. 强迫拦截所有来自局域网经由路由器转发去往外部 DoT/DoQ 853 端口（立即 REJECT 逼其秒回退）：
# uci add firewall rule
# uci set firewall.@rule[-1].name='Reject-LAN-Direct-DoT-DoQ-853'
# uci set firewall.@rule[-1].src='lan'
# uci set firewall.@rule[-1].dest='wan'
# uci set firewall.@rule[-1].dest_port='853'
# uci set firewall.@rule[-1].proto='tcp udp'
# uci set firewall.@rule[-1].target='REJECT'

# 2. 对明确绕行偷连常见纯公共 DoH 节点 IP (如 223.5.5.5, 119.29.29.29, 8.8.8.8) 的客户端 443/853 做拦截策略：
# 同样使用 target='REJECT' 并在代理路由规则同步保证 Mihomo 自身不误入此链！
nft list ruleset | grep -E "853|223\.5\.5\.5"`,
        },
      },
      {
        heading: '针对个别“死不悔改的硬核 App”与 Apple 专用代理 (`mask.icloud.com`) 注意事项',
        paragraphs: [
          '也有极少数国产重度 App 或安全金融 SDK，如果发现 `REJECT` 掉它的内置硬编码公共 DoH 后它居然摆烂直接报错“网络无连接”而根本没做自动回退 53 端口兼容（尽管大厂正规客户端极少这么死板，往往多发一次降级即可恢复）；碰到这种流氓硬编码或者系统自身必须连通的组件（比如苹果 `mask.icloud.com` 与 iCloud 专用代理机制，见 TK-196），应该灵活给对应的极少数安全公共 IP 或苹果专用系统通道开放豁免，绝不因噎废食把正常刚需 App 全弄挂！',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我在防火墙加上针对 `223.5.5.5` 和 `853` 端口的拦截规则后，结果连路由器自己跑着的 Mihomo/AdGuard Home 全部一起崩溃查不到 DNS 彻底断网！',
      diagnosis: [
        '99% 是你在写防火墙拦截规则时把**拦截源区域 (`src`) 设成了空 / 全部接口（或者错放进了 `OUTPUT` 链里）**！结果路由器肚子里面自己运行着的 AdGuard Home 和 Mihomo `proxy-server-nameserver` 向外联系 `223.5.5.5` 时，自己把自己给一脚枪毙阻断掉了！',
        '认真核对防火墙规则的作用域：**必须严格限定 `src="lan"` 且只挂载在 `FORWARD`（从局域网设备经过路由器向外转发）链上！** 绝对绝不可阻挡源自网关本机自己发起 (`OUTPUT`) 的外连 DNS 解析需求。',
      ],
    },
    riskAndRollback: {
      riskNote: '如果在路由器端把针对 `1.1.1.1` 或者 `114.114.114.114` 等热门地址连同 `443` 端口一刀全封死了，要留意极少数用户拿浏览器打开 `https://1.1.1.1/` 官网配置页面、甚至部分正好借用 `1.1.1.1` 做测速判断的网络监控工具将同时无法打通。',
      rollbackSteps: [
        '只要在启用任何防绕过阻断规则后发觉特定办公软件或电视 App 突然彻底提示无网络报错，第一时间去 OpenWrt 防火墙规则列表取消勾选禁用刚才新增的那条 `REJECT-DoH` 规则保存应用，立刻观察是否还原（**保留仅拦截 `853` 通常最稳零误伤！**）。',
        '如确定只需要针对电视盒子或某个特定爱弹广告 App 屏蔽硬编码 DoH，可将这条防火墙规则里的 `src_ip` 进一步缩小限定死在该电视盒固定静态 IP 之上，而不波及办公电脑正常访问。',
      ],
    },
    faqs: [
      {
        q: '“我能不能不去写防火墙 `REJECT` 掉 `223.5.5.5:443`，而是用透明代理或 `DNAT` 把客户端发向外面公网公共 DoH `1.1.1.1:443` / `8.8.8.8:443` 的数据包强行重定向给路由器自己解决？”',
        a: '可以劫持 `53` 口却**绝对没法强行无缝 DNAT 重定向别人发给 `443` 的 HTTPS DoH 包！** 因为现代 DoH 运行在严格检验服务端数字证书和 SNI 的 TLS 1.3 加密之上！你在路由器拦截下来转给你自己本地进程，你拿不出 `Google` 或 `Cloudflare` 或 `Alibaba` 的正规私密签名证书来跟 App 握手，App 瞬间就以严厉的 **TLS 证书校验非法错误** 拒接中断！所以全行业面对私自跑暗号绕路的硬编码 DoH，唯一有效无痛的拦截方案只能是 **明确发 `REJECT` 拒绝包逼迫软件触发自带容错降级回到正常 `53` 端口**（或者如果是为了去广告且能直出则放行）。',
      },
      {
        q: '“如果在软路由上已经配置了代理转发并开启了 `TUN` 接管全部 `443` 端口，那手机 App 往国外 `8.8.8.8:443` 发的硬编码 DoH 包岂不是其实顺路进了代理，并没有走直连暴露呀？”',
        a: '没错！如果那个 App 内置写死的是远在海外的 `8.8.8.8/1.1.1.1`，由于这俩 IP 走代理规则往往直接落入了 `PROXY` 出站隧道（并不会从国内宽带直连漏出引发污染！），只是依然会偷偷**跳过你在家路由器部署的本地广告过滤 (`AdGuard Home`) 和特殊内网直连逻辑**——而更常见也最让你破防的则是不少国内视频/大厂 App 内置硬编码直敲 `223.5.5.5` 或 `119.29.29.29` 的 `443/853` 端口直接绕掉广告过滤甚至绕路！所以按照上面精准用 `REJECT` 拦下直出 `853` 与常见国产公共解析 DoH IP 就能兼收去广告与防逃逸效果。',
      },
    ],
    references: [
      { label: 'OpenWrt Official DNS Hijacking & Firewall Rules Guide', url: 'https://openwrt.org/docs/guide-user/firewall/fw3_configurations/intercept_dns' },
      { label: 'AdGuard Home Client & Encrypted DNS Bypass Discussion', url: 'https://adguard-dns.io/kb/adguard-home/overview/' },
    ],
    relatedSlugs: [
      'adguard-home-upstream-behind-mihomo-dns-loop',
      'dns-leak-testing-and-fallbacks-leakage-fix',
      'macos-and-ios-private-relay-conflict-with-proxy',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-26',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-193',
    slug: 'clash-sniffer-tls-sni-and-http-host-domain-recovery',
    shelf: 'C5',
    title: '代理内核流量嗅探 (`sniffer`) 工作原理：当客户端直接连接 IP 时如何还原真实域名做分流？',
    seoTitle: 'Clash sniffer域名嗅探原理与配置：TLS SNI还原及skip-domain排障',
    seoDescription: '深入解释在Redir-Host模式、旁路由网关接管或Telegram/开发工具直接使用纯IP建连时，Mihomo与sing-box内部流量嗅探引擎(sniffer)如何安全窥视首包TLS ClientHello SNI及HTTP Host头还原真实目标域名匹配分流规则，附安全跳过skip-domain配置清单。',
    primaryKeyword: 'Clash sniffer域名嗅探原理与配置',
    searchIntent: '内核机制 / 嗅探分流',
    lead: '使用 `Redir-Host` 模式（或者把电脑网关指向装好了代理软件的旁路由），经常发现一件让人挠头抓狂的事情：自己在分流规则里明明写清了 `DOMAIN-SUFFIX,openai.com,🚀 AI专线`、甚至在规则清清楚楚设置了 `DOMAIN-SUFFIX,icloud.com,DIRECT`，结果某些软件客户端就是死活不走对应的规则组，老是直接甩去最后的 `GEOIP` 或者 `MATCH` 兜底里迷了路！根源在于：**这些客户端压根没把域名文本交给代理看，而是直接用自己记好的纯数字 IP 敲的门**——要把丢掉的“真域名名字”从数据包兜里重新掏回来，全靠内核极其聪明的 **`Sniffer（流量域名嗅探）`**！',
    principleSummary: '当采用传统透明网关（如旁路由 TProxy）或者遇到某些应用自带内置 DNS 缓存直接带着纯目的数字 IPv4 (`104.18.x.x`) 建立 TCP 连接时，到达代理内核的仅仅是一个光溜溜的 IP 门牌号（如果走的是 Fake-IP 除外——Fake-IP 直接凭虚拟号牌反查出真名）。为了让那些只有裸 IP 进门的流量照样能享受到精准无比的 **`DOMAIN-SUFFIX` / `GEOSITE` 规则分流**，代理内核开启 **`sniffer`** 后，会在建立底层连接收到前端客户发来的**极最初那一两个数据包时窥视 (`Peek`) 一眼不篡改原文**：若是加密连接便直接从完全明文的 TLS `ClientHello` 扩展区读出 **SNI (Server Name Indication)**，若是传统网页则直接读出明文 **`HTTP Host` 标头**（以及 QUIC Initial 解密头中的 SNI），瞬间恢复还原出真域名重新走一遍完整分流路由树！',
    sections: [
      {
        heading: '理解 `sniffer` 如何拯救 `Redir-Host`、旁路由与直接按 IP 连线的 App',
        paragraphs: [
          '设想你开了一台运行 `Redir-Host` 模式的软路由，手机上自带某种系统或者浏览器先往路由器查到了某网站真 IP `142.250.76.100`，过了三分钟那个域名虽然没过期，但手机在同一个局域网缓存下来后直接就往 `142.250.76.100:443` 发起 TCP 连接！路由器的透明代理截到这根连接，眼前只有 `142.250.76.100` 一串冷冰冰数字——怎么可能还指望它识别出这究竟是 Google 搜索、YouTube 4K 视频还是 Google Play 商店去分往不同出口节点？！',
          '一旦打开了 **`sniffer`**（在 Mihomo 配置启用 `sniffer: enable: true`；在 sing-box 新版为 `route.rules` 头部添加 `{ "action": "sniff" }`），内核在放行握手前先等半毫秒瞥一眼客户端首包自带的 `TLS SNI = youtube.com`！瞬间恢复神智：“原来访问的是你啊！” 立即精确把它丢进给 `GEOSITE,youtube` 设定的高流专线节点组，零错误率兼零丢包！',
        ],
      },
      {
        heading: '谨防 `Sniffer` 过度嗅探搞死智能家居、微信和苹果服务：`skip-domain` 与协议白名单写法',
        paragraphs: [
          '虽然 Sniffer 极度神奇好用，却绝对不能开着 **`force-dns-mapping: true` / 无节制盲目覆盖一切端口**！因为互联网上有两类特殊流量是绝对禁止代理核心伸头进去“强等首包 TLS 窥探”的：**1. 非标准自创私有加密协议或先由服务端说话的协议（例如 SSH、FTP、数据库、部分内网智能设备米家 TCP 长连接 `Mijia Cloud` 等，等待客户端先吐出 TLS/HTTP 握手根本等不到直接把连接干死卡超时！）；2. 苹果极严格校验原生推送域名 (`*.push.apple.com`) 与某些不遵循标准明文 `SNI` 格式的特殊包**。务必配齐合理的端口范围 (`ports: [80, 443, 8080-8880]`) 及安全跳出名单 **`skip-domain`**！',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo 安全规范版 Sniffer 流量域名嗅探与防误杀跳过名单配置',
          code: `sniffer:
  enable: true
  force-dns-mapping: true
  parse-pure-ip: true
  override-destination: true
  sniff:
    HTTP:
      ports: [80, 8080-8880]
      override-destination: true
    TLS:
      ports: [443, 8443]
    QUIC:
      ports: [443, 8443]
  skip-domain:
    - 'Mijia Cloud'           # 重要：必须跳过小米智能家居私有 TCP 控制协议防止掉线！
    - '+.push.apple.com'      # 跳过苹果 APNs 系统消息推送域名保持极速轻量唤醒
    - '+.wechat.com'
    - '+.qq.com'`,
        },
      },
      {
        heading: '注意分清 `override-destination: true` 在代理连接远端落地时的微妙细节',
        paragraphs: [
          '注意上面代码中的 **`override-destination: true`** 这行关键设定！很多用户在开启 Sniffer 发现规则确实匹配对了（比如成功识别出是 `youtube.com` 进了香港专线），但如果遇到某些国内网络环境下终端一开始已经被本地不洁净 DNS 返回了一个**被污染的假 IP (`Fake Polluted IP`)** 跑过来建立连接——如果 `override-destination` 是关闭 (`false`) 的，代理内核虽然把它送进了香港节点，**却依然让香港节点对着那个已被国内污染废掉的假 IP 连过去（结果还是彻底打不开！）**；只有开启 `override-destination: true`，核心不仅用嗅探到的真域名来做分流，还直接果断把“真实域名”替换覆盖掉原包裹上那个可能脏掉的目标地址，交给远方节点干净重解析连接，救活大批污染连接！',
        ],
      },
    ],
    troubleshooting: {
      symptom: '打开 `sniffer` 之后，家里的小米智能插座/摄像头开始频繁提示离线，或者某公司开发使用的非标私有软件连 443 端口一直报错等待超时。',
      diagnosis: [
        '优先排查是否没有设置 `sniff` 端口范围导致把所有非 HTTP/TLS 端口都尝试嗅探等待超时，或者某个设备正好借用了标准 `443` 或 `80` 端口却跑着不遵循标准 HTTP/TLS 握手规则的私有二进制加密协议（常见典型就是部分智能家居心跳如 `Mijia Cloud`）！',
        '打开代理软件运行日志文件查明那个报错设备的连接域名或目标 IP，第一时间将其加入 **`skip-domain`**（或者 `skip-dst-address` / `skip-src-address` 把特定智能设备 IP 直接绕开不进核心嗅探），秒级恢复稳定连接！',
      ],
    },
    riskAndRollback: {
      riskNote: '如果在极高并发或者服务器自身跑在极低性能路由环境同时全局不设限端口无脑打开 `sniffer` 且 `parse-pure-ip: true`，每一个原本可以直接免检查按规则瞬间转发的合法纯连接都要停滞数微秒做报文嗅探扫描缓存（对极少数先发非标准数据帧导致缓冲阻塞的系统也可能触发小幅度延迟抖动）；且遇到开启 **ECH（加密 SNI）** 的现代浏览器请求时，`TLS` 嗅探读出来的是外层公共壳域名（如 `cloudflare-ech.com`）而非里面真实内域名！',
      rollbackSteps: [
        '发现某款关键工作软件或特定端口应用因为启用 `override-destination: true` 后发生意外地址冲突（例如本来刻意在用 `hosts` 指定的专属测试公网 IP 反被 `override-destination` 按 `SNI` 域名改回公网原版线上 IP 了！参考 TK-191！），立刻将对应特定测试域加入 `skip-domain` 或关闭 `override-destination` 验证复原！',
        '若日常彻底处于干净无泄漏的 **`Fake-IP` 纯代理环境**且没有外置纯 IP 透明拦截需求，可保留 `sniffer` 仅作特定端口补漏 (`override-destination: false`) 甚至按需精简只嗅探 `80/443` 保障纯正速度。',
      ],
    },
    faqs: [
      {
        q: '“既然开了 Fake-IP 就能直接在本地靠 `198.18.0.x` 反查到原始域名，那在 Fake-IP 模式下是不是压根完全不需要开 `sniffer` 了？”',
        a: '90% 的场景下确实大幅减少了对 `sniffer` 的依赖，但**哪怕开着 Fake-IP，保留轻量规范的 `sniffer`（尤其是针对 80/443）依然极具实战保底价值**！比如最典型的 **Telegram 桌面版/手机版** 以及部分自带内置缓存或直接连接裸 IPv4 的特定客户端——它们很多时候压根不经过代理软件系统的 DNS 请求（不拿 `198.18` 地址），而是自己捧着一串硬编码写死的服务器公网 IP (`149.154.x.x`) 直接发握手！没有 `sniffer` 的话碰到这类直连 IP 只能全靠写死几十条冗长且容易过时的 `IP-CIDR`，一旦开起 `sniffer` 立刻准确抓到真实 TLS SNI 匹配完美！',
      },
      {
        q: '在 `sing-box` 最新版本（1.11 / 1.12+）里面如何开启与上面等效的 `sniffer` 域名嗅探呀？',
        a: '在现代 **`sing-box`** 里面更加直观清晰且无隐晦开关：它彻底干掉了旧式 `inbound` 里面分散的 `sniff` 布尔字段，统一规范为在路由规则 `route.rules` 数组的第一顺位写上 **`{ "action": "sniff" }`**（还可加限定 `"port": [80, 443]` 与跳过特定客户端），需要强制覆盖目的域名则再按需接上 `{ "action": "sniff", "sniffer": ["tls", "http", "quic"] }` 与相应 `action` 处理规则，简洁明了极其强大。',
      },
    ],
    references: [
      { label: 'Mihomo Official Sniffer Configuration Reference', url: 'https://wiki.metacubex.one/config/sniff/' },
      { label: 'sing-box Official Sniff Rule Action Docs', url: 'https://sing-box.sagernet.org/configuration/route/rule_action/#sniff' },
    ],
    relatedSlugs: [
      'fake-ip-vs-redir-host-deep-mechanism',
      'sing-box-rule-actions-sniff-and-hijack-dns',
      'ech-encrypted-client-hello-and-sni-privacy',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-25',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-194',
    slug: 'doh-privacy-vs-airport-dns-logging-boundary',
    shelf: 'C5',
    title: '走机场代理时你的访问域名究竟谁能看到？本地 ISP、入口中转与落地节点三方可见性边界图谱',
    seoTitle: '用机场梯子运营商和机场主能看到什么：ISP、中转与落地端隐私可见性图谱',
    seoDescription: '以严谨密码学和传输物理链条拆解：在使用商业机场上网时，本地宽带运营商(ISP)、机场国内中转入口机房、海外落地机节点各自到底看不看得见你访问了什么网址(HTTPS内容、SNI、DNS请求与目标IP)，建立客观不盲从不恐慌的威胁模型认知。',
    primaryKeyword: '用机场梯子运营商和机场主能看到什么',
    searchIntent: '隐私科普 / 威胁建模',
    lead: '用上了梯子之后很多人容易走入两个极端心理误区：一种是盲目以为只要挂了机场我就彻底在互联网上隐身了，“神不知鬼不觉想干嘛都行”；另一种则是看完某些阴谋论视频吓得草木皆兵，以为机场老板坐在电脑后面就像盯着监控屏幕一样清清楚楚在看你微信聊了什么、浏览器网页输入了什么密码。其实网络通信全凭密码学说话，谁看得到什么、谁彻底是睁眼瞎，画一张三方可见性清单就一清二楚。',
    principleSummary: '使用常规加密机场访问现代全站 **HTTPS (`TLS 1.3`)** 网站时，通信保护由**外层机场加密隧道**和**内层你与目标官网之间的端到端 TLS 加密**双重嵌套守护：**1. 本地宽带运营商 (ISP) 与本地路由边界**（前提未发生 DNS 泄露）：只能看到你的设备连向了某一台机场国内入口 IP 与端口、花了多少 MB 上下流量，**绝看不到你到底逛了哪个海外网站、绝看不到访问任何页面正文内容**；**2. 机场国内入口中转机**（纯四层转发）：甚至连内部代理包层都懒得拆，仅负责加密流搬运给海外落地；**3. 机场海外落地节点（与出口端 DNS 解析器）**：必须替你向最终目标网站建立物理连接——因此落地机能记录“某用户在几点连接访问过 `openai.com` 这个**域名（DNS/SNI/目标 IP）**及消耗的带宽”，但**依旧彻底无法破解偷看你在 `https://` 网页里面真正输入、浏览或传出的任何具体正文、账号密码与聊天内容！**（前提严守绝不给机场安装任何系统根证书且不关闭 `skip-cert-verify` 校验！）',
    sections: [
      {
        heading: '三方视角大透明化对照表：从“完全看不见”到“必然能看到目标域名”',
        paragraphs: [
          '客观厘清在“已妥善解决好本地防 DNS 泄露、访问常规现代 HTTPS 网站”的标准健康链路里，整条路径上的每一个参与者手中究竟握有哪些情报元数据：',
          '**• 你家里小区宽带 / 运营商 (ISP) / 公共路由器**：只能看到一条由你家 IP 出发连向国内某 BGP 机房 IP（或海外直连节点 IP）的连续加密数据流。只要你没有搞漏本地 DNS 解析、也没拿浏览器乱泄露明文 HTTP，ISP **完全不知道你在隧道内部看的是维基百科、GitHub 还是 YouTube**。',
          '**• 机场的海外落地服务器（以及为你执行远程域名解析的机场侧 DNS）**：站在网络转发最后交界口位置——你不把目标主机域名/IP 告诉这位替你跑腿买票的“代购员”，代购员怎么可能替你联系目标官网取回数据呢？所以**落地节点从物理机制上就天然必定知道你请求的最终目标域名 (`youtube.com`、`github.com` 等)、目标服务器 IP 以及连接时间长度**（商业正规机场普遍有基础合规流量审计屏蔽高危滥用/反垃圾防封检测，如禁止 BT 甚至拦截恶意诈骗攻击扫描站点）；**但它依然拿你与目的网站之间端到端 TLS 内层加密的内容（具体搜了什么关键词、看了哪一条具体视频、账单账号秘密）毫无办法、一个明文汉字都偷窥不着！**',
        ],
        codeBlock: {
          lang: 'text',
          title: '各链路节点可观测隐私信息边界清晰对照矩阵（标准 HTTPS + 无 DNS 泄露前提）',
          code: `+-----------------------+--------------------+--------------------+--------------------+--------------------+
| 路径上的参与观察方    | 你的真实家庭宽带IP | 国内入口/直连节点IP| 访问的目标站点域名 | HTTPS内层正文密码  |
+-----------------------+--------------------+--------------------+--------------------+--------------------+
| 本地宽带 ISP / 路由器 | ✅ 可见 (发自你家) | ✅ 可见 (第一跳目的) | ❌ 不可见 (隧道保护)| ❌ 彻底不可见      |
| 机场国内纯端口中转机  | ✅ 可见 (收源来连) | ✅ 本机自己        | ❌ 不可见 (外层加密)| ❌ 彻底不可见      |
| 机场海外末端落地节点  | ⚠️ 视中转架构传递  | ❌ 仅承接内网转来  | ✅ 必然可见 (寻址用)| ❌ 彻底不可见 (TLS)|
| 最终目标海外网站服务器| ❌ 不可见 (看作落地)| ❌ 不可见          | ✅ 网站自身        | ✅ 仅与你端到端解密|
+-----------------------+--------------------+--------------------+--------------------+--------------------+`,
        },
      },
      {
        heading: '唯独三种自己作死情况下，机场主或者中间节点才有可能偷看到你的明文隐私！',
        paragraphs: [
          '正因为有强大端到端 TLS 加密兜底，平时无需过度恐慌；但下面这三种**主动放弃自己加密保护盾的作死操作**必须终身警觉绝不触碰：',
          '**作死 1**：访问极其老旧、浏览器地址栏直接写着不安全明文 **`http://`**（没有 `s`！）的古董小网站，并在上面填密码或聊敏感信息——不带 TLS 的明文内容在经过机场落地节点那一刻就像裸体游街，任何中转落地网卡都能抓包一览无余！',
          '**作死 2**：乱信陌生人，给自己的电脑或手机安装了某款不知底细的加速器要求挂载的 **不明第三方 Root CA 根证书**（见 TK-183）或者用了被修改过源码内置远控木马的盗版客户端！',
          '**作死 3**：手工把节点的 **`skip-cert-verify: true`** 随便打开且去连接完全来历不明缺乏信誉的公共免费野鸡节点，甚至连自己浏览器碰到内层站点弹出“您的连接不是私密连接（假证书风险警告）”时还硬点“继续前往不安全网页”！',
        ],
      },
      {
        heading: '高阶匿名隐私需求怎么办？（机场前置 + 自建海外落地链式隔离）',
        paragraphs: [
          '绝大多数正常日常用户及开发者只要做到上述合规无误、不涉明文传输和可信开源客户端就已经具备了极其健壮的数据保护水平。唯有极其少数极客（要求就连“我在几点几分访问了某冷门技术文档这个域名元数据”也不希望留在公共机场后台审计流水记录里），才需考虑采用前文介绍过的 **“靠谱专线机场作前跳 + 自建加密独立外网 VPS (或自己控制的带加密 DoH/Tor 落地层) 作终末解密”**——由于中间商业机场节点只看到你连向你自己那一台毫无特征的加密落地 IP 一根单一加密内管，里面访问的全部几万个真正目的域名全权收拢在你自己可控的那台落地机上，彻底从商业节点视野实现彻底匿名盲视！',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我在家里用着正常的机场，突然发现某家海外网站弹出一个警告页面，或者机场界面提示一条“审计阻断：您访问了当前规则限制站点”。',
      diagnosis: [
        '这一幕恰恰印证了我们前面讲的三方可见性机制：因为机场落地服务端在替你发起向外请求（或者代理内核读了内层域名清单）的瞬间，**落地方确实看得到你发出的那个具体目的域名/SNI**！商业正经机场为了防止部分恶意用户拿它的公网出口跑黑产诈骗、发垃圾邮件、扫漏洞甚至违规内容牵连母鸡封停，通常都会在服务端网关后台挂上开源标准的“恶意/高危/版权类域名审计封杀名单”。',
        '若纯属常规普通正经开发检索站点（例如某小众技术站误触发或部分机场默认自带屏蔽了某些敏感政治/成人/BT站提示），排查自己本地规则是不是没绕开或者换用合规纯净的节点/自建干净末端落地解决。',
      ],
    },
    riskAndRollback: {
      riskNote: '千万不要把工作上涉密等级极高、签署过严厉保密协议的内网公司核心机密文件、金融内部系统或者绝密代码通过来历完全不透明的极低价野鸡免费机场、免费公共 VPN 通道中转传输出去！“**当你不花钱或者贪图几十块买不限流量超低价野鸡节点时，你自己的访问行为记录与甚至明文请求极可能就是人家拿来变现售卖的产品！**”',
      rollbackSteps: [
        '严守使用底线：**1. 永远拒绝使用各种来源不明、无名开发者做的完全免费公益公共分享梯子或破解软件节点；2. 绝不在不明通道内使用纯 `http://` 明文提交任何有效账户密码与私密信息；3. 坚持只运行官方渠道验明正身且验证过 SHA-256 的正牌主流开源客户端（Mihomo / sing-box / Xray 系）。**',
        '若因某项重要业务涉及高度隐私敏感交互，配合使用可靠付费低审计商业大厂、独立自控终端且全程死死卡紧内层高标准 `HTTPS (TLS 1.3)` 端到端严密验证。',
      ],
    },
    faqs: [
      {
        q: '“既然商业机场落地节点都能看到我到底访问了哪几个域名 (`openai.com` / `youtube.com`)，那他们能看到我向 ChatGPT 问了什么具体提示词和聊天记录吗？”',
        a: '只要你的浏览器与 ChatGPT 官网 (`chatgpt.com`) 之间保持着正经绿色小锁 (`https://` TLS 1.3 加密且你绝对没有乱安装陌生根证书、没有乱关浏览器证书报错提示)，**机场老板和机场服务器绝对、百分之百、从物理密码学上根本看不见你问的任何一个汉字问题及回答内容！** 在机场落地节点手里能看到的仅仅是：“用户 #XX 在晚上 9 点向 `chatgpt.com` 发送并接收了共计 1.2 MB 的密文加密数据块”——至于这 1.2MB 密文里边到底是在让 AI 写周报还是在调试 Python 脚本，世界上除了你面前的电脑屏幕跟远方 OpenAI 的服务器外，没有任何中间环节能偷看到一个标点符号！',
      },
      {
        q: '“那如果我在打开某网页之前就先用了代理自带的 `DoH` 去解析域名，落地机不就不知道我连哪个域名了？”',
        a: '不是这样的！DoH 仅仅加密保护你到 DNS 解析服务器那一段查 IP 的过程；当你拿到了目标 IP 并通知机场落地节点：“请帮我跟这台服务器建立代理连接！”的时候，连接指令里**要不直接就带着明文目标域名原文让落地连过去，要不即使送过去了目标数字 IP 地址并在随后送过去外层内嵌 TLS 的时候，那第一句发给目的站点的内层 `ClientHello` 里也依然乖乖挂着明文 `SNI=目标域名`（除非目标站本身极其罕见完美开启全套 ECH！）**；况且目标 IP 本身反查一下也知道大概率对应着哪家公司。对中间代购员隐藏“我要去哪家店买东西”本质是相悖的（除非再自行套多层自己掌握的末端加密节点）。',
      },
    ],
    references: [
      { label: 'IETF RFC 8446: TLS 1.3 End-to-End Payload Confidentiality', url: 'https://datatracker.ietf.org/doc/html/rfc8446' },
      { label: 'Cloudflare Learning: What is TLS / HTTPS Encryption', url: 'https://www.cloudflare.com/learning/ssl/what-is-https/' },
    ],
    relatedSlugs: [
      'tls-ca-trust-boundary-never-install-unknown-root-ca',
      'skip-cert-verify-security-risk-and-mitm-defense',
      'custom-dialer-proxy-chaining-landing-ip',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-29',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-195',
    slug: 'public-wifi-airport-hotel-captive-portal-bypass',
    shelf: 'C5',
    title: '连机场/高铁/酒店 Wi-Fi 弹不出登录认证页？代理阻断 Captive Portal 探测域名一键放行指南',
    seoTitle: '开梯子连酒店WiFi弹不出认证页面解决：Captive Portal探测域名直连清单',
    seoDescription: '解决出差连上酒店、机场、咖啡厅公共Wi-Fi时因为手机/电脑开着代理软件(尤其是Fake-IP及接管53端口DNS)导致登录认证门户网页永远转圈打不开的问题，提供Apple/Android/Windows三大系统官方Captive Portal域名直连与临时放行策略。',
    primaryKeyword: '开梯子连酒店WiFi弹不出认证页面解决',
    searchIntent: '出行实用 / 认证页修复',
    lead: '拖着行李箱刚入住酒店或者走进星巴克连上免费 Wi-Fi，明明无线满格信号，偏偏死活弹不出那个“输入手机号验证码或点同意即可上网”的登录门户页面——强行打开浏览器不管输百度还是谷歌全部冷冰冰提示无法连接。最后突然想起把手机上的 Shadowrocket 或者电脑上的代理客户端一关……两秒钟后认证网页“嗖”地一下就自己弹出来了！这可不是酒店路由器挑软件，而是你的代理抢先一步把操作系统自动弹门户页用的“门铃域名”关进了黑屋里。',
    principleSummary: '几乎所有公共商业 Wi-Fi 都采用 **强制门户认证 (Captive Portal)**：在没通过登录页面认证前，酒店网关拦截放行之外的一切外网流量，并在你刚连进无线网的那一秒，用你电脑/手机自身向一个固定的 **官方明文 HTTP 连通性探针域名**（例如苹果连 `captive.apple.com`、安卓连 `connectivitycheck.gstatic.com`、Windows 连 `www.msftconnecttest.com`）发起的请求**中途主动拦截劫持并返回一个 `302` 重定向响应**，从而诱发系统自己弹起登录弹窗！**一旦你预先挂着极严密的代理客户端（特别是开了 Fake-IP 返回了假 IP `198.18.x.x` 或试图把请求塞进加密 DNS 与还没通外网的远端代理服务器里），这套依靠本地未认证网关半路劫持 HTTP 的机制瞬间哑火死锁，系统这辈子都等不到那个弹窗！**',
    sections: [
      {
        heading: '三大操作系统各自用来“唤醒公共 Wi-Fi 登录窗”的核心探测门铃地址',
        paragraphs: [
          '当你在写或者审阅自己的通用配置文件 `fake-ip-filter` 与高优先直连 `rules:` 时，千万记得把下面这一张全平台官方门铃探测域名清单牢牢焊死放在直连豁免前排（同时在没做完公共认证之前也千万别强制对未知局域网下开全局加密阻断！）：',
        ],
        bullets: [
          '**Apple iOS / macOS / iPadOS**：`captive.apple.com`、`www.apple.com/library/test/success.html`（以及网络质量检测关联域）。',
          '**Google Android / 常见国产安卓与 ChromeOS**：`connectivitycheck.gstatic.com`、`connectivitycheck.android.com`、`clients3.google.com`、`connect.rom.miui.com`（小米系）、`connectivitycheck.platform.hicloud.com`（华为系）。',
          '**Microsoft Windows 10/11 (NCSI)**：`www.msftconnecttest.com`、`www.msftncsi.com`、`dns.msftncsi.com`。',
        ],
      },
      {
        heading: '出差快速调校模板 + “遇到顽固门户弹出失败时的 5 秒急救大招”',
        paragraphs: [
          '把以下全部官方认证探测站点同时写入 **`fake-ip-filter`** 和最高优 **`DIRECT`** 直连规则（确保不仅不给它们 Fake-IP，而且让这几个特定请求真真切切走出物理网卡直奔当前酒店网关，从而顺利被半路网关拦截唤醒认证弹窗！）。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo 中保障全系统 Captive Portal 公共 Wi-Fi 登录窗完美自动弹出的必配直连组',
          code: `dns:
  fake-ip-filter:
    - 'captive.apple.com'
    - '+.msftconnecttest.com'
    - '+.msftncsi.com'
    - 'connectivitycheck.gstatic.com'
    - 'connectivitycheck.android.com'
    - 'connect.rom.miui.com'

rules:
  - DOMAIN,captive.apple.com,DIRECT
  - DOMAIN-SUFFIX,msftconnecttest.com,DIRECT
  - DOMAIN-SUFFIX,msftncsi.com,DIRECT
  - DOMAIN,connectivitycheck.gstatic.com,DIRECT
  - DOMAIN,connectivitycheck.android.com,DIRECT
  - DOMAIN,connect.rom.miui.com,DIRECT`,
        },
      },
      {
        heading: '很多公共 Wi-Fi 连完认证后还是连不上机场节点？顺便检查酒店防火墙端口限制',
        paragraphs: [
          '有时候认证登录明明弹出来点完了、国内微信也刷开了，切回打开代理却发现节点还是连不上！此时别傻等，**很多大型连锁酒店或商业公共 Wi-Fi 会默认屏蔽非标准高端口出网，甚至彻底封堵了除 80/443 外的绝大部分 UDP 端口（包括 Hysteria 2 与 TUIC）**——遇到这种公共限制网，立刻参考 TK-117 在面板里切到常规 **基于 `TCP 443` 的节点（如 Trojan-443 / VLESS-TLS-443 / WS-443）** 往往一秒秒通！',
        ],
      },
    ],
    troubleshooting: {
      symptom: '哪怕已经加完上面那组规则，连进某家顽固老旧酒店的 Wi-Fi 还是怎么也自动弹不出那个登录认证界面！',
      diagnosis: [
        '优先排查 **两件事**：① 既然还没连上网就别犹豫，**先彻底关闭手机/电脑上的代理软件开关十秒钟**，等点亮了系统联网认证、完成登录刷通百度后再重新拉开代理开关（这是出差最干脆零误差的万能动作！）；',
        '② 有时连“关完代理”浏览器也死活不跳认证页，原因往往是浏览器主页设了高严苛 HSTS 的 `https://` 网址（如默认打开 Google 或某个强制 HTTPS 站，而酒店网关根本没有 HTTPS 证书去劫持跳转！）。解决办法：在地址栏手动强制敲一个**绝对纯明文不跳 HTTPS 的普通测试 IP 或本地网关地址**——比如 **`http://1.1.1.1`**（注意不加 s 的 `http://`）、或者 **`http://neverssl.com`**，乃至直接打开本机刚拿到的路由器网关 IP（如 `http://192.168.x.1`），瞬间强制唤醒拦截跳转认证页面！',
      ],
    },
    riskAndRollback: {
      riskNote: '酒店、候机厅、咖啡馆等完全公开陌生商业 Wi-Fi 属于典型极其高危的 **不可信非安全公共局域网**（同网段潜伏着任意陌生访客甚至恶意 ARP 嗅探扫描设备）。在连这类开放热点的全过程中，**务必严密关闭一切“允许局域网设备访问本机 (`allow-lan: false`)”、关闭文件共享、千万不要允许跳出未知安全证书信任确认提示！** 并在认证完结后立即打开强安全加密代理接管全部海外与关键数据传输。',
      rollbackSteps: [
        '在酒店认证完成后切记立即检查代理客户端已经彻底处于安全开启接入态；如果酒店网络限制实在奇葩卡顿（或者需要输入重要敏感银行交易），果断断开不明公用 Wi-Fi 切回自己手机独立 5G 流量热点最安心。',
        '若发现上述规则中的 `connectivitycheck.gstatic.com` 放行直连反而导致日常国内家里部分安卓手机持续错提示“当前 WLAN 无法访问互联网 (出现小感叹号)”（因家里直连有时候谷歌该域在部分地区反而直出被丢包！），**注意把谷歌专属探测域从公共家庭默认规则摘除仅留给国内环境合规探测或干脆改回需要外出认证时临时关 10 秒开关**！',
      ],
    },
    faqs: [
      {
        q: '“在电脑上把 `connectivitycheck.gstatic.com` 放去走 `DIRECT` 后，我家里正常联网时安卓手机顶上 Wi-Fi 图标反而冒出一个小叉或者感叹号说断网！” 这怎么办？',
        a: '极其常见的安卓生态痛点！在国内宽带环境下，直连 `connectivitycheck.gstatic.com` 往往直接无法正常返回谷歌想要的 `HTTP 204` 确认响应，导致原生安卓/Pixel手机误以为网络断了！所以日常在家中正常使用梯子时，**安卓机其实非常依赖将 `connectivitycheck.gstatic.com` 放进代理走 `PROXY` 来消除 Wi-Fi 叹号**——唯独只在**刚住进陌生酒店需要唤醒弹认证登录门户的那几十秒钟**暂时关一下代理客户端，登上去之后再一开代理开关同时秒消感叹号！这正是为什么不建议盲目在家里把 `gstatic` 永远写死直连。',
      },
      {
        q: '为什么打开 **`http://neverssl.com`**（不加密的 HTTP）能一秒逼出酒店 Wi-Fi 登录页，而打 `baidu.com` 或 `taobao.com` 反而有时弹不出呢？',
        a: '因为各大主流知名大网站（百度、谷歌、淘宝、B站）早就在全网浏览器内置或者开启了严苛的 **HSTS (HTTP Strict Transport Security)** 强制锁定清单——哪怕你在地址栏手打 `http://baidu.com`，浏览器自己看一眼名单也会当场强制升级换成 `https://` 加密连接出去；而酒店网关因为没有真网站证书，强行半路插手拦截 `https://` 时直接触发浏览器认为遇到危险黑客攻击当场把画面阻拦锁死了！唯有像 `neverssl.com` 这样天生故意宣布永不上 HTTPS 也不进 HSTS 榜单的明文站点，才能顺滑让公共网关安全完成标准明文重定向跳转到登录页！',
      },
    ],
    references: [
      { label: 'IETF RFC 8910: Captive Portal Identification Architecture', url: 'https://datatracker.ietf.org/doc/html/rfc8910' },
      { label: 'Mihomo DNS fake-ip-filter Docs', url: 'https://wiki.metacubex.one/config/dns/#fake-ip-filter' },
    ],
    relatedSlugs: [
      'fake-ip-filter-essential-exclusions-list',
      'http3-and-quic-blocking-on-enterprise-wifi',
      'mobile-hotspot-sharing-proxy-to-other-devices',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-25',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-196',
    slug: 'macos-and-ios-private-relay-conflict-with-proxy',
    shelf: 'C5',
    title: 'iCloud 专用代理 (Private Relay) 与梯子打架：为什么 Apple 自带服务和 Safari 突然加载卡死？',
    seoTitle: 'iCloud专用代理和Clash冲突解决：MASQUE机制与mask.icloud.com排查',
    seoDescription: '解析iOS/macOS苹果用户同时开启iCloud+自带「专用代理 (Private Relay)」与第三方代理客户端(Shadowrocket/Stash/Clash)时导致的Safari加载白屏卡顿及双跳死锁原因，明确mask.icloud.com处理准则与系统冲突关闭方案。',
    primaryKeyword: 'iCloud专用代理和Clash冲突解决',
    searchIntent: 'Apple 生态 / 冲突排查',
    lead: '平时开了 iCloud+ 会员顺带在苹果设置里开了很高级的 **“iCloud 专用代理 (Private Relay)”**，可只要在 MacBook 或者 iPhone 上打开自己的梯子（Clash Verge / Shadowrocket / Stash）去刷网页，**Chrome 打开丝滑得不得了，偏偏苹果原生自带的 Safari 浏览器加载网页卡成一团泥甚至直接报“Safari 无法打开页面”，连系统自带苹果邮件加载图片也跟着抽风！** 其实并不是代理节点挂了，是你机子里正同时开着两套互抢方向的隧道在打内战。',
    principleSummary: 'Apple iCloud Private Relay 底层本身就是一套基于 **HTTP/3 MASQUE** 协议搭建的**“官方两跳加密匿名中继代理通道”**：Safari 浏览网页、部分系统请求以及非加密 HTTP 在开启它时，并不按照标准直连方式走系统路由，而是被苹果系统内核强制截留直奔特定专用域名 **`mask.icloud.com`** 与 **`mask-h2.icloud.com`**（而且它极依赖苹果原生对出口网络区域、UDP 443 QUIC 以及特定路由验证的掌控）。**当你本地同时叠加上一台需要按复杂规则分流国内外流量的代理梯子时**——Safari 先把自己流量送进苹果自家专用中继加密外壳（屏蔽掉了真实目标网站域名使得你的本地代理规则根本看不见你要去淘宝还是去油管，完全失明分流失败！），同时国内直连苹果中继服务器原本就受地区限制与 UDP 阻断频繁超时，结果引发双重套娃冲突当场彻底卡死！',
    sections: [
      {
        heading: '理解为什么“开了靠谱机场后，千万不要同时再开 iCloud Private Relay”',
        paragraphs: [
          '第一是 **国内网络环境下的功能局限与延迟翻倍**：iCloud 专用代理本身在部分地区网络环境下受制于政策可用性及路由限制；即便处于能够调通的边缘节点环境，让 Safari 流量“先钻过你的机场节点飞出去 → 再钻进苹果两层中继中转机转两圈 → 再吐出去目标网站”，等于生生变成了“三跳超长高延迟套娃”，速度暴跌同时看任何国内平台全都变成境外出口 IP 慢得要死且无法享受精准国内外分流！',
          '第二则是 **直接摧毁所有本地规则分流体系**：如果 Safari 把你原本想要正常高速浏览的 B 站、微博、国内办公页面统统打包封装进了发向 `mask.icloud.com` 的 MASQUE 隧道，站在外面接管的代理内核（Clash/sing-box/Shadowrocket）眼中看到的全部目的地统统只剩一个孤零零的 `mask.icloud.com`——你辛辛苦苦配的几万条 `GEOSITE,cn,DIRECT` 规则瞬间当场变瞎彻底失效！',
        ],
      },
      {
        heading: '彻底治好 Safari 抽风：关闭冲突开关或在极少数特定需求下处理 `mask.icloud.com`',
        paragraphs: [
          '最清澈痛快、苹果社区与所有现代代理文档一致推崇的唯一正解是：**在已经常驻使用专业多协议分流梯子的主力 Mac/iPhone 设备上，直接前往系统设置彻底关闭「iCloud 专用代理 (Private Relay)」！** 如果部分企业或者特定用户非要查看自己配置中对 `mask.icloud.com` 的拦截与防失效行为（比如在部分网络环境下为了让系统顺畅直接判定失效回退常规 Safari 浏览），部分标准分流规则库内会将 `mask.icloud.com` 设定为 **`REJECT`**（让 Safari 一秒干净利落判定无法启用专属中继、立即瞬间平滑退回正常由代理软件接管全部网页的分流路线！）。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: '处理 Apple Private Relay (mask.icloud.com) 避免双代理打架与卡死的两种规则处理思路',
          code: `# 思路 A（最推荐彻底根除）：直接前往 macOS/iOS 系统设置 -> Apple ID -> iCloud -> 专用代理 -> 关闭！

# 思路 B（若在软路由供多个不便逐台调系统的家人设备使用、防止各自乱开专用代理搞瘫分流）：
rules:
  # 对 mask.icloud.com 及 mask-h2.icloud.com 返回 REJECT，迫使 Safari 瞬间优雅跳过专用代理回归普通连接
  # (注：若确需使用原生直连专用代理通道而仅靠非代理直出，则需将以下两条改为 DIRECT 并确保不进代理组)
  - DOMAIN,mask.icloud.com,REJECT
  - DOMAIN,mask-h2.icloud.com,REJECT`,
        },
      },
      {
        heading: '注意分清「iCloud 专用代理 (Private Relay)」和「隐藏邮件地址 / 限制 IP 地址跟踪」的区别！',
        paragraphs: [
          '关闭冲突并不要求你把苹果生态所有好用的隐私功能一竿子打翻！在苹果「Safari 设置 → 隐私」里面那个 **「对跟踪器隐藏 IP 地址 (Hide IP Address from Trackers)」** 与全系统级别的 **「iCloud 专用代理」** 密切绑定——当你彻底关闭全系统级 `Private Relay` 之后，Safari 自身依然可以继续放心保留着基础的「防跨站跟踪」「隐私保护广告测量」以及 iCloud+ 自带的极其实用的 **「隐藏邮件地址 (Hide My Email，用来隔离注册各种第三方账号防止泄露主邮箱！见 TK-182)」** 与 iCloud 云同步照片服务完全不受一丝影响！',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我在 Mac/iPhone 上根本没印象自己主动打开过什么“专用代理”，或者已经关了它，可 Safari 打开任何网页还是慢悠悠甚至报“专用代理当前不可用”弹窗！',
      diagnosis: [
        '优先排查 **两处很容易漏看的地方**：① 打开 iPhone「设置 → 无线局域网 → 点击连着的 Wi-Fi 右侧 `i` 图标」，或者 macOS「系统设置 → 网络 → 当前 Wi-Fi 详细信息」，里面有一个单独针对每个特定 Wi-Fi 的 **「限制 IP 地址跟踪 (Limit IP Address Tracking)」** 开关——就算你关了全局或者在某些版本系统升级后，针对独立无线接口与蜂窝数据里面的这个小开关依然会悄悄单独调动苹果中继基础设施或加载提示！请把不使用的 Wi-Fi 下该选项一并查看关闭；',
        '② 如果你的规则或者订阅集里面默认把 `mask.icloud.com` 配置进了 `DIRECT` 而恰巧你本地直连它卡死等待十几秒超时（没干脆用 `REJECT` 快速拒绝也没彻底关掉系统开关），就会卡死触发那个弹出窗，务必彻底关闭系统选项并清理浏览器重启验证！',
      ],
    },
    riskAndRollback: {
      riskNote: '如果在纯苹果企业网络环境或者人已经身处海外本来就直接享受合规纯净的 iCloud 专用代理保护且完全没开外部第三方梯子时，千万别用别人复制过来的规则集顺手把 `mask.icloud.com,REJECT` 留着不删掉（或者误将苹果正常核心服务域 `*.icloud.com` 一并阻断），会误阻挡正常的隐私增强或图片同步下载！',
      rollbackSteps: [
        '一旦发现家里其它需要正常同步苹果服务的设备因为路由误加 `REJECT` 规则出现系统弹窗提示“专用代理已关闭/受网络管理员限制”产生困惑时，从规则列表移除该两条 `REJECT` 行并指导在具体设备系统设置直接手工关闭「专用代理」与「限制 IP 地址跟踪」即可。',
        '若人到国外出差、彻底无需挂任何国内科学代理软件时，随时可以打开设置重新启用 iCloud 专用代理保护公共热点下的 Safari 浏览匿名性。',
      ],
    },
    faqs: [
      {
        q: '“为什么我在 iPhone 开着小火箭 Shadowrocket 的时候，有时候即使没有专门去关掉专用代理，好像也没有觉得 Safari 彻底断网，只是看某些国内网站也莫名走去了海外甚至变慢了？”',
        a: '因为当苹果在现代版本中检测到本地已经存在活跃的第三方 VPN/PacketTunnel 插件（或者发现 `mask.icloud.com` 经由你开启的全局代理成功通向海外节点出站了！）时，不同 iOS 版本行为不一：部分场景下系统会智能感知存在活跃第三方代理并自动退让、而另一部分场景下（例如系统没察觉或你通过软路由外部网关接入没有在手机本身开 VPN 插件！），手机以为自己直连在普通路由器上于是拼命通过软路由节点去套娃连接苹果自己的 `mask.icloud.com`，导致全套流量全部逃逸出你软路由分流体系全部走海外绕行！所以在软路由家庭环境下尤为必须直接关闭或者做精准阻断回落治理。',
      },
      {
        q: 'Safari「禁止跨站跟踪」或者「防止指纹识别」跟 Clash 代理会有任何冲突吗？',
        a: '完全没有冲突！浏览器本地自带的反广告追踪 Cookie 清理和防指纹功能工作在纯页面渲染沙盒安全层，与底下代理软件怎么路由传输网络数据包彻底井水不犯河水，放心保持全部开启即可。',
      },
    ],
    references: [
      { label: 'Apple Support: About iCloud Private Relay Architecture', url: 'https://support.apple.com/en-us/102602' },
      { label: 'Apple Developer: Preparing Your Network for iCloud Private Relay (mask.icloud.com)', url: 'https://developer.apple.com/icloud/prepare-your-network-for-icloud-private-relay/' },
    ],
    relatedSlugs: [
      'macos-clash-verge-rev-vs-stash-vs-surge-utun',
      'apple-apns-push-notifications-direct-rule',
      'dns-hijack-port-53-on-router-and-doh-bypass',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-28',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-197',
    slug: 'browser-extension-privacy-hygiene-and-minimal-perms',
    shelf: 'C5',
    title: '浏览器插件别乱装：为什么宣称“一键加速”的免费 VPN 插件往往在偷偷劫持 Cookie 与返利链接？',
    seoTitle: '免费VPN浏览器插件安全隐患识别：权限审计与极简开源分流原则',
    seoDescription: '深入剖析Chrome商店与Edge插件市场里大量打着“永久免费一键高速梯子”旗号的闭源免费VPN浏览器扩展背后的灰色盈利陷阱，教你阅读manifest.json高危权限列表(<all_urls>/cookies/webRequestBlocking)并坚守开源系统客户端安全准则。',
    primaryKeyword: '免费VPN浏览器插件安全隐患识别',
    searchIntent: '安全避坑 / 浏览器扩展',
    lead: '平时图省事不想折腾配置桌面客户端，在 Chrome 网上应用店一搜“免费 VPN / 极速学术加速插件”，挑了一个几百万次下载、五星好评刷屏的免费工具一点安装，点个按钮马上就能打开网页！——慢着！可曾想过：海外带宽服务器和高速节点每分每秒都在烧真金白银，**一个一分钱不收、不限速还不弹半个窗口的神秘团队，到底是靠什么养活全球几十个机房并赚钱发家致富的？** 在互联网这片丛林里，你没掏出来的那几十块钱，往往正从你的购物车、Cookie 甚至你的账号后台一点一滴流进人家的腰包。',
    principleSummary: '浏览器扩展体系虽然比操作系统的 `.exe` 沙盒安全得多，但**一个只要拥有“控制代理设置 (`proxy`) + 读写全部网站页面 (`<all_urls>` / `webRequest` / `cookies`)”高危权限集的扩展，几乎等同于能站在你浏览器肩膀后面实时看着你在每一个页面上的一切举动**！大量来路不明的闭源免费 VPN/科学插件正是利用这一组合：**1. 悄悄注入隐形淘宝/亚马逊购物返利跳转劫持脚本或弹窗广告；2. 悄然把你的空闲宽带包装进恶意住宅代理网络池转手高价倒卖给灰产（即让别人拿你家里 IP 去干坏事连坐你）；3. 最致命的——直接在底层抓走登录高价值网站后留在浏览器里的有效 Session Cookie！**',
    sections: [
      {
        heading: '警惕浏览器扩展安装弹出框里面的四大高危“跨界越权组合”',
        paragraphs: [
          '如果你需要的仅仅是一个配合本机靠谱本地客户端（例如 `127.0.0.1:7890`）在浏览器切换不同工作规则的纯分流调度插件（例如纯粹开源极简的 **ZeroOmega / SwitchyOmega**），它唯一真正应当索要的关键权限只有 **`proxy`（调整浏览器本身代理地址）** 兼极其有限的接口交互！',
          '然而打开那些神秘免费加速器扩展的权限说明或者 `manifest.json`，经常会看到极其贪婪越权的豪华权限全家桶：**`cookies`（直接读取并导出你在全网登录的所有账号凭证饼干！）+ `webRequest` / `declarativeNetRequest` 拦截改写 + `<all_urls>`（读取和修改你在任何打开的网页上输入的所有文字、密码框兼网银表单内容！）**，这绝不是一个纯粹网络开关该碰的东西！',
        ],
      },
      {
        heading: '自己动手一分钟审查已安装插件的真实 `manifest.json` 危险权限清单',
        paragraphs: [
          '永远不要只凭应用商店里的几条好评文字就盲从信任插件！哪怕是老老实实装在自己 Chrome 里的常用辅助扩展，你也可以顺手点进扩展程序管理页找到对应安装本地目录打开里面的 **`manifest.json`**（纯文本 JSON 一眼看清全部权限申请与后台发包域），揪出那些暗度陈仓索取全部网站读取权与 Cookie 权的可疑家伙。',
        ],
        codeBlock: {
          lang: 'json',
          title: '浏览器扩展权限清单危险信号 vs 正常极简分流扩展安全边界对比',
          code: `// 🚨 高危警惕：某宣称“免费一键VPN”闭源插件常见越权配置特征（严禁在办公/隐私浏览器保留！）
// {
//   "permissions": ["proxy", "cookies", "webRequest", "webRequestBlocking", "<all_urls>"],
//   "host_permissions": ["<all_urls>"]  // 拥有篡改、嗅探并盗取全网任意页面登录Cookie及表单明文权！
// }

// ✅ 健康纯净标准：纯本地代理切换工具（仅控本地端口分发策略，零多余网页内容/Cookie接触）
{
  "name": "Clean-Local-Proxy-Switcher",
  "permissions": ["proxy", "storage", "alarms"]
}`,
        },
      },
      {
        heading: '坚守“系统级全开源纯净客户端 + 绝不给敏感主浏览器装陌生扩展”双铁律',
        paragraphs: [
          '安全高效的网络工具工程结构必须是清晰透明的：**由完全代码开源且经过社区多年交叉审计的独立原生代理软件（如 Clash Verge Rev、FlClash、v2rayN、Shadowrocket）负责接入加密购买节点并在系统层面干净隔离转发网络流**——尽量连 SwitchyOmega 之类的切换器也只在确需极其复杂多浏览器分流对比开发测试才精简装进指定极简开源版本；**永远绝不在存有网银支付记录、主力 GitHub 开发者令牌、公司核心邮件、加密货币插件钱包的同一只浏览器窗口里乱装任何免费 VPN 扩展、来历不明脚本管理器脚本与乱七八糟所谓抢票比价工具！**',
        ],
      },
    ],
    troubleshooting: {
      symptom: '前不久装过一两个免费加速插件后来卸载掉了，但最近打开某购物网站总是莫名跳转多出一个奇怪后缀参数，或者发觉某个海外平台提示陌生地方频繁登录！',
      diagnosis: [
        '赶紧核实你装的那款所谓免费插件在卸载前，有没有在浏览器同步账号里面把另外的隐藏辅助“伴随扩展”留在同步数据中自动重装，兼排查浏览器 **「设置 → 系统 → 重置设置」** 是否还残存被恶意篡改锁定主页、固定启动命令参数或者恶意代理 PAC URL！',
        '同时立刻参照账户安全应急止损措施：清光该浏览器曾经使用时期内全部已登录站点的历史 Cookie 并修改重要密码开启 2FA，确保没有任何后台残留继续偷拿有效令牌。',
      ],
    },
    riskAndRollback: {
      riskNote: '市面上还有一类极其隐蔽恶毒的所谓“**住宅 IP 免费共享互助加速器**”扩展：当你免费用着它的国外网站浏览加速时，它在后端静悄悄把你的家用电脑家庭宽带变成了全球暗黑市场按 GB 卖给灰产刷单者与暴力撞库黑客的出口节点！**陌生人拿着你的真实中国家庭宽带 IP 在全网扫漏洞和发诈骗邮件，警察与安全机构查到源头门牌直接拍你家的门！**',
      rollbackSteps: [
        '立即在浏览器输入 `chrome://extensions/`（Edge 输入 `edge://extensions/`），将所有非极高知名度全开源透明（且确实确有必要使用）的来路不明免费加速/科学上网插件、冷门购物比价及多余辅助扩展**全数彻底卸载移除**！',
        '利用 Chrome 原生多用户 Profile 特性隔离出“纯粹洁净无扩展的核心财务/研发窗口”与“偶尔测试未知扩展用的沙盒空配置文件”防一损俱损。',
      ],
    },
    faqs: [
      {
        q: '“既然浏览器扩展有 `<all_urls>` 权限这么危险，那大名鼎鼎的去广告开源扩展 `uBlock Origin` 不也申请读取所有网页数据才能屏蔽广告吗？”',
        a: '极好的对比思考！没错，去广告扩展与密码管理器确实出于工作本质必须获得页面 DOM 检查或填充授权——所以对于这类高权限工具，判断信任依据的唯一标准就是 **“是否 100% 全部代码公开透明开源 + 由极高公信力顶级开源社区多年严格同行审计 + 商业模式极其清白清晰不干灰产 + 严控只用官方商店正规作者发行版”**！而闭源的野鸡免费 VPN 扩展恰恰既没有公开透明源码接受审计、又烧着极其昂贵节点硬件成本却一毛钱不收，风险完全不在同一个量级！',
      },
      {
        q: '我已经买好了正规商业机场，还需要往 Chrome 里加装 `SwitchyOmega`（或新版 `ZeroOmega`）吗，还是直接开软件自带的桌面全局/规则即可？',
        a: '对于 90% 的普通桌面日常用户，打开桌面客户端（Clash Verge Rev 等）内置的“规则模式 (`Rule`) + 系统代理/TUN 模式”已经做到全自动无缝分流国内外，完全不装任何浏览器插件更加爽快零折腾！只有在你是前端工程师或者需要实现“**Chrome A 窗口走美国开发节点、Chrome B 窗口保持国内直连、本地测试不绕路同时互不打扰**”的多分流开发并发场景下，搭配使用纯开源洁净版的 `ZeroOmega` 才有极高的不可替代工作效率！',
      },
    ],
    references: [
      { label: 'Chrome Extensions Manifest & Permissions Security Docs', url: 'https://developer.chrome.com/docs/extensions/reference/permissions-list' },
      { label: 'ZeroOmega Open Source Proxy Switcher Repository (GitHub)', url: 'https://github.com/suziwen/ZeroOmega' },
    ],
    relatedSlugs: [
      'browser-switchyomega-zeroomega-profile-split',
      'verify-client-github-release-sha256-and-sigstore',
      'tls-ca-trust-boundary-never-install-unknown-root-ca',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-29',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-198',
    slug: 'dns-ttl-cache-poisoning-and-flush-commands',
    shelf: 'C5',
    title: '刚改好代理规则或换了节点，旧网页还连向老 IP？全平台强制刷新系统与浏览器 DNS 缓存全集',
    seoTitle: 'Windows macOS Linux刷新DNS缓存命令：兼清Chrome浏览器net-internals池',
    seoDescription: '汇总在修改代理DNS配置、调整Fake-IP/Redir-Host模式切换或刚刚修改hosts与机场入口切线后仍残留失效旧IP的排查方法，提供Windows、macOS、Linux及Chrome/Edge内置隐藏DNS缓存池的一键彻底清洗指令集。',
    primaryKeyword: 'Windows macOS Linux刷新DNS缓存命令',
    searchIntent: '排障实操 / 缓存清理',
    lead: '每次一遇到玄学断网故障好不容易查明了原因：可能是把一条误放行直连的域名改回了走代理，也可能是把 `Fake-IP` 切换成了 `Redir-Host`、或者机场刚发公告切换好了 CNAME 备用入口——可自己满怀期待保存点刷了一把浏览器，页面居然还死死卡在原来的旧报错状态一动不动！很多急躁的朋友于是又改回去怀疑人生，其实代理早就完全改对了，唯独你电脑系统和浏览器肚子里的 **多级 DNS 旧缓存（特别是残留的僵尸 `198.18.0.x` 或过期污染 IP）** 还死赖着没清掉！',
    principleSummary: '一个域名地址从请求到网页真正打开，中间经过了**至少四层互不通知彼此的独立缓存水池**：**1. 代理核心（Mihomo/sing-box）自己的内存/磁盘 `cache.db` 解析池**；**2. 家里路由器（OpenWrt `dnsmasq` / `AdGuard Home` / `MosDNS`）缓存池**；**3. 个人桌面操作系统的系统级 DNS 守护进程缓存（Windows `Dnscache` / macOS `mDNSResponder` / Linux `systemd-resolved`）**；**4. 最常让人忘得一干二净的一层——Chrome/Edge/Firefox 浏览器自己内心单独存了一份长达数分钟甚至还带并发 Socket 预连接池的内置私有 DNS 缓存表！** 你只重启了最前面代理软件，下面系统与浏览器照旧按老记号硬往旧 IP 敲门，可不就一直假性连不上嘛！',
    sections: [
      {
        heading: '四端一线清洗速查手册：System DNS + 浏览器隐藏净空页面',
        paragraphs: [
          '调完代理规则、切换完 DNS 模式或者修改了本地 `hosts` 之后想要立刻立竿见影看到真实改动效果，千万别傻傻光靠按浏览器 F5 刷新键——老老实实由里向外依次执行底下对应平台的彻底刷新缓存指令，特别是最后一步 **Chrome/Edge 内部两颗大按钮**，专治各种关了代理还死连 `198.18.x.x` 或旧故障节点的绝症！',
        ],
        codeBlock: {
          lang: 'bash',
          title: 'Windows / macOS / Linux + Chrome 浏览器彻底刷新全链 DNS 与 Socket 缓存指令集',
          code: `# === 1. Windows (CMD / PowerShell) ===
ipconfig /flushdns

# === 2. macOS (全现代 macOS Ventura / Sonoma / Sequoia 通用组合杀招) ===
sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder

# === 3. Linux (使用主流 systemd-resolved 系统) ===
sudo resolvectl flush-caches
# (验证剩余缓存已归零：resolvectl statistics)

# === 4. Chrome / Edge 浏览器内部私密缓存重置通道（直接复制粘进地址栏回车点击！）： ===
#   a) chrome://net-internals/#dns      -> 点击 "Clear host cache" (清光浏览器独立 DNS 记忆！)
#   b) chrome://net-internals/#sockets  -> 点击 "Close idle sockets" & "Flush socket pools" (断开僵尸老连接！)`,
        },
      },
      {
        heading: '理解为什么一定要同时点“Flush socket pools（刷新套接字连接池）”',
        paragraphs: [
          '很多人其实知道 `ipconfig /flushdns` 甚至点过 `Clear host cache`，却依然发现那一个刚切了节点、换了机场路线甚至改了代理规则的目标标签页怎么刷还是走原先的老旧出口！原因全出在现代 HTTP/2 与 HTTP/3 浏览器的极端省时间优化设计上：**只要底层那一条建立好的 TCP/TLS 长连接管道（Socket）还没彻底断死，就算你把 DNS 缓存全清光了，浏览器为了贪图省下重新三次握手的时间，在几分钟之内压根根本不再重新查 DNS，直接继续把你的新页面点击顺着那根留在 `socket pool` 里的老管道送去刚才那个旧连接出口！** 所以点完 `Clear host cache` 紧接着切进旁边的 `#sockets` 点一下 **`Flush socket pools`**，才能当场瞬间砍断老根强制全流程重走一遍新规！',
        ],
      },
      {
        heading: '预防为先：把代理软件本身的 `Fake-IP` 下发 TTL 与路由缓存生命周期设定在合理短阈值',
        paragraphs: [
          '其实只要懂得前面那两步手动刷洗只是针对紧急调试时刻；为了平时不用天天记这一长串命令，在部署家用软路由和客户端配置时也可以有意识做好预防控制：**例如不要把 `Fake-IP` 向下游局域网电脑派发的 TTL 盲目设为几小时甚至几天，主流内核默认保持极为克制的极短 `1 秒`（或者几秒）正是刻意防止你关停代理后操作系统长期抱死虚拟 IP 不撒手**！而在调试路由器网关配置变动时，随手多一步拔插电脑网线或手机关闭开关一次 Wi-Fi（立刻触发操作系统硬件断网回调，强制OS和大多 App 在一秒内自我清零废弃全部接口缓存及旧路由表），极其管用省心！',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我清遍了 Windows 系统缓存、清了 Chrome DNS 和 Sockets 池，为什么用网页测出来的某域名结果还是错的或者一直旧 IP 不变？',
      diagnosis: [
        '往上游再顺藤摸瓜追查一级！**检查是不是中间路由器（如 `AdGuard Home`、OpenWrt `dnsmasq` 甚至之前配置过的 `MosDNS lazy_cache`）以及本地代理软件自己还没清空！**',
        '打开代理软件 GUI 内置的「刷新 DNS 缓存」或者直接开关重启一遍代理核心（或软路由上执行 `/etc/init.d/dnsmasq restart`），随后再重新运行一遍终端 `nslookup` 测试核对每一级吐出结果。',
      ],
    },
    riskAndRollback: {
      riskNote: '点击 Chrome `chrome://net-internals/#sockets` 页面里面的 `Flush socket pools` 会立即强行切断浏览器当下所有正在进行的网页长连接——如果你另外的标签页刚好正在上传一个超大文件、或者正开着网页版会议/下载不带断点续传的大安装包，直接点击会造成那个下载或上传瞬间中断报错，**切记等大上传下载完再按**！',
      rollbackSteps: [
        '清洗 DNS 与连接池是纯粹的零副作用瞬时只读刷新动作，不存在弄坏系统配置需要回滚的危险；一旦发现刷新后某个正访问的网页突然彻底断连报错，恰好说明原先是靠着残留僵尸老通道苟延残喘、而你刚刚修改的新配置规则有问题——立刻重点回头审计最新改过的代理规则或节点连通度即可！',
        '如果遇到运行 `sudo resolvectl flush-caches` 报错 `command not found`，说明当前精简 Linux 发行版并没跑 `systemd-resolved`（可能是旧 `nscd`、`dnsmasq` 甚至根本无本机系统 DNS 缓存，无需强行安装，直接重启对应网络管理组件即可）。',
      ],
    },
    faqs: [
      {
        q: '“在电脑开启了代理客户端软件情况下，我在 CMD 命令行输入 `ipconfig /displaydns` 看系统所有缓存，为什么看到好多我明明只挂着 Chrome 却根本没看见或者全是 `198.18.x.x`？”',
        a: '两点合理解释：首先如果你只开启了普通系统 HTTP 代理模式而没有开 TUN，Chrome 等浏览器全通过 HTTP CONNECT 端口把名字丢给了代理软件，压根没通过 Windows `Dnscache` 系统缓存过一遍（当然你自己在 `displaydns` 里根本看不到！）；其次如果开启了 TUN 且开着 `Fake-IP` 模式，由于内核往系统回报的全都是内部标记地址 `198.18.0.x`，`displaydns` 里自然也就只老实躺着对应的 `198.18` 记号表。',
      },
      {
        q: 'iPhone 和 Android 手机端如果在切换网络或修改配置后死死记着旧 IP 缓存怎么快速一把清光？',
        a: '手机端没有方便敲命令行刷新 DNS 守护的方法，圈内经过千锤百炼最快最干净的一键清手机全身操作系统网络与 DNS 缓存极简大招是：**打开控制中心点击开启「飞行模式 (Airplane Mode)」等待足足 5 秒钟再关闭恢复连接**（或者彻底强退后台重置一下对应的 App 进程）！一次飞行模式开关会让手机无线基带与底层网络协议栈全部卸载重建、几乎一瞬间将滞留半开套接字与顽固 DNS 缓存清刷得干干净净。',
      },
    ],
    references: [
      { label: 'Microsoft Learn: ipconfig Command Options (/flushdns)', url: 'https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig' },
      { label: 'freedesktop.org resolvectl Official Manual', url: 'https://www.freedesktop.org/software/systemd/man/latest/resolvectl.html' },
    ],
    relatedSlugs: [
      'fake-ip-vs-redir-host-deep-mechanism',
      'hosts-file-behavior-under-system-proxy-vs-tun',
      'airport-entry-ddos-resilience-and-multi-cname',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-25',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-199',
    slug: 'corporate-proxy-pac-and-personal-proxy-isolation',
    shelf: 'C5',
    title: '工作电脑如何不越界？企业内网 PAC/Zscaler 与个人网络工具的安全隔离及合规提醒',
    seoTitle: '公司电脑安装代理软件合规风险隔离：企业MDM/EDR审计与物理分离准则',
    seoDescription: '深入阐述在配备企业MDM管控、EDR终端安全审计、Zscaler/企业PAC内网网关的公司配发电脑上私自安装个人代理与修改TUN网卡带来的高危合规及技术冲突风险，倡导绝对安全的个人设备物理隔离边界规范。',
    primaryKeyword: '公司电脑安装代理软件合规风险隔离',
    searchIntent: '办公合规 / 环境隔离',
    lead: '刚拿到公司新发的顶配 MacBook Pro 办公本或者入职配好台式机，有人就手痒准备把家里自己买的那套机场软件也装进公司电脑里顺便查资料用——**且慢动手！** 现代正规中大型企业的配发工作机普遍在出厂后台默默挂着全权受控的 **MDM (移动设备管理) + EDR (终端检测与响应安全审计 Agent) + 企业级 Zero Trust 网关 (如 Zscaler / GlobalProtect / 强制企业根证书)**。在别人彻底监控拥有的工作机器上胡乱装第三方未知TUN代理，不仅技术上立刻撞得你企业内网全部瘫痪，更可能直接一脚踩进公司《信息安全管理红线》！',
    principleSummary: '办公机器与个人机器的本质分歧是**“所有权与网络审计主权归属”**。受企业 IT 严管的工作终端（托管了 MDM 描述文件、安装有 EDR 安全探针与企业强制 Root CA / PAC 代理脚本），管理员后台随时能清晰审计看到上面安装过什么软件、跑了哪些可疑未备案隧道程序、甚至是否曾私自篡改企业代理与尝试跨过内网 DLP（防数据泄密）防线。**最稳妥负责的技术兼职业合规铁律只有一条：“工作归工作机（老老实实遵循公司提供的合规研发网络/合法公司通道），个人学习与私人事务永远使用完全属于自己的私人设备或完全隔离的个人网络！”**',
    sections: [
      {
        heading: '为什么硬要在公司电脑塞进个人梯子，极易引发技术与合规双翻车',
        paragraphs: [
          '**技术层面的死锁惨状**：企业配发的安全网关工具（例如 Zscaler Client Connector、Palo Alto GlobalProtect、Cisco AnyConnect 或内置强制锁定 `PAC` 代理脚本）为了保证员工即使出门在家也能安全访问公司内部机房同时防勒索病毒入侵，普遍本身就内置并占用了系统最高权限的 **`PacketTunnel / Wintun / WFP` 透明拦截驱动兼定制化公司私有内网 DNS**！你往里面再强硬塞一套个人版 Clash TUN 抢走默认路由，两个隧道驱动在操作系统里面当场互相掐架撕咬：不是瞬间彻底失去内网 Gitlab 和 OA 访问权限，就是把企业客户端逼得不停报错红字告警弹回 IT 服务台后台！',
          '**职场信息安全合规红线**：绝大多数正规企业入职协议都明确规定严禁在包含公司专有源代码与客户商业机密数据的公司配发电脑上私自搭设未经 IT 信息安全团队审批登记的外部网络隧道网关（尤其是将原本应经由公司合规通道与加密审计的网络数据流私自转投给任何不受公司法务管控审计的商业个人共享节点出口）——如果一旦因未知路径流转触发机密数据泄露质疑，哪怕你当时只是纯粹查个英文技术报错，背上的合规隐患也完全划不来！',
        ],
      },
      {
        heading: '怎么自查手头上这台电脑是不是已经处在企业严格监控隔离之内？',
        paragraphs: [
          '如果你自己拿不准新入职领到的电脑到底被 IT 部门装了多少深度的管理监控锁，不用心怀侥幸，在终端走两条纯粹只读常规自带查询命令即可心里有数（绝不触碰任何越界绕过破坏，仅用于清醒认识当前电脑归属边界）：',
        ],
        codeBlock: {
          lang: 'bash',
          title: '合规只读检查当前工作机是否已绑定企业 MDM 描述文件、企业根证书或PAC自动代理',
          code: `# 1. macOS 仅只读查看设备是否已受企业 MDM 管理及预装描述文件 (Profiles)：
profiles status -type enrollment

# 2. Windows PowerShell 只读查看当前用户/系统是不是下发强制锁定了企业代理 PAC URL：
Get-ItemProperty -Path "HKCU:\Software\Microsoft\Windows\CurrentVersion\Internet Settings" | Select-Object AutoConfigURL, ProxyEnable, ProxyServer

# 3. 核实确认如存在以上强制公司企业配置时：立即放弃在工作机私装任何个人网络工具念头！`,
        },
      },
      {
        heading: '最体面、安全且零冲突的“双机 / 热点隔离”优雅办公准则',
        paragraphs: [
          '那平时工作写代码碰上必须查资料却受限于公司内网封锁或者慢如龟速怎么办？首先**正当向直属主管与企业 IT 提出合规申请（如申请研发白名单或公司官方批准配备的正规出国开发专线接入权限）**；若涉及到完全纯粹属于个人业余探索研究、个人私有笔记同步（如个人 Obsidian、私人邮箱及自费买单学习的 AI 辅助），始终坚持：**在工位旁放置一台完全属于你自己私人出资购买、不连公司内网 Wi-Fi（连自己手机个人 5G 热点！）的私人笔记本电脑或 iPad**。两边账户密码、浏览器 Cookie、文件存储与网络出口 100% 物理级割裂——哪怕公司明天彻底审查收回办公电脑，你的全部私人数字资产干净清爽；哪怕你私人设备上折腾几十套开源内核，也绝对丝毫不沾染半点公司业务数据与安全红线！',
        ],
      },
    ],
    troubleshooting: {
      symptom: '如果我的公司比较小微，完全允许员工直接带自己私人买的笔记本电脑来上班接公司普通 Wi-Fi，那怎么保证既能畅通访问公司测试内网（`*.corp.internal` / `10.10.x.x`）又能用代理查资料还不泄密？',
      diagnosis: [
        '这种纯属个人自有机器 **BYOD (Bring Your Own Device)** 接入无强管普通公司办公网络的合法环境，只需遵循严格精确的内网避让原则：**把公司全部内部子网段（如 `10.0.0.0/8`、`172.16.0.0/12`、`192.168.0.0/16`）与公司内部专属内网域名后缀全部提前写入 `fake-ip-filter`、`tun.route-exclude-address` 及最高优 `DIRECT` 直连规则**，同时公司所有内部服务器域名全通过 `nameserver-policy` 指定回交公司路由器内网 DNS 处理（千万切记：**所有公司内部敏感文件系统与内部系统接口绝不可以一不小心误走过任何第三方外部个人节点出口**！）。',
        '如果公司的某些老系统仅靠浏览器配置一条企业自带 `PAC (Proxy Auto-Config)` 才能正常访问：要么只在“企业专用浏览器 Profile”保留绑定好企业 PAC、另开一扇互不打扰的独立网关端口给个人研发资料查询；要么在切换需要连上企业强校验 VPN 时第一时间先手动停掉个人代理 TUN 防止冲突！',
      ],
    },
    riskAndRollback: {
      riskNote: '绝对禁止使用任何试图破解、移除、禁用企业电脑预装的 MDM 管控工具、安全杀软 EDR 或者试图欺骗绕过企业防泄密透明代理证书的所谓“隐藏越权脚本”——这不仅极大概率直接导致电脑锁死报错触发公司顶级安全事件告警，甚至面临严重法律合规追责！',
      rollbackSteps: [
        '如果你曾经不小心在公司的办公电脑上面偷偷装过或者运行过非公司批准的个人代理客户端或第三方扩展，立刻正常合规卸载该软件并清理相关配置文件，还原公司出厂默认标准代理/PAC 与安全连接配置。',
        '在个人与工作设备彻底落实“**专机专用、网络分离、账户绝不互登**”的健康数字化职场安全规范。',
      ],
    },
    faqs: [
      {
        q: '“我能不能把个人家里用的手机打开热点连着个人代理端口，然后仅在公司电脑里开个无痕浏览器手填手机 IP 当代理临时查个资料、不往公司电脑里装任何软件呢？”',
        a: '从合规和审计角上依然需要极度清醒警觉！**只要你在用一台归属公司、且后台挂着企业级 EDR 进程监控与屏幕/网络监控审计的公司工作电脑**，即使你不去往上面安装客户端，仅仅是在浏览器里手动改系统代理或者通过未认证连接向外发包，对于企业极严安全策略依然是处于全面监控视野之下的异常出站行为（而且大多数严苛公司直接锁死了网卡修改与代理端口修改界面兼禁止接入未知非授权个人无线设备）！所以彻底解脱焦虑的黄金法则永远只有一个——**看自己的个人事务兼研究资料，用自己的私人物联网设备（哪怕一台轻便小平板或私机）连自己流量看！**',
      },
      {
        q: '我自己私人在家接了“公司合法批准接入的远程办公 VPN (比如企业分配的 Cisco AnyConnect / WireGuard)”连回家干活时，能开着自己电脑原本装的家庭代理软件吗？',
        a: '强烈建议**当你需要打开公司专属办公 VPN 干公司活儿的时候，先把你电脑本地这边的私人梯子或者 TUN 模式完全断开关闭退出**！一来绝不让两个虚拟隧道相互抢路由导致断连卡顿甚至把公司机密数据误绕进私人节点的可能性降至 `0%`，二来防止公司 VPN 检测发现客户端存在活跃冲突的第三方拦截器而拒绝建立认证连接。干完公司任务彻底退掉企业 VPN 之后再轻松切回私人工具。',
      },
    ],
    references: [
      { label: 'Microsoft Docs: Windows Network & PAC Proxy Auto-Configuration Reference', url: 'https://learn.microsoft.com/en-us/windows/win32/winhttp/autoproxy-support-in-winhttp' },
      { label: 'Apple Platform Security & MDM Device Management Overview', url: 'https://support.apple.com/guide/deployment/intro-to-mobile-device-management-depc0aadd3fe/web' },
    ],
    relatedSlugs: [
      'tls-ca-trust-boundary-never-install-unknown-root-ca',
      'ipv4-lan-subnet-conflict-with-company-vpn',
      'http3-and-quic-blocking-on-enterprise-wifi',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-30',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-200',
    slug: 'openwrt-dnsmasq-redirect-vs-singbox-dns-takeover',
    shelf: 'C5',
    title: 'OpenWrt 上 `dnsmasq` 到底该作为上游还是下游？厘清局域网 DHCP 内部解析与代理 DNS 职责边界',
    seoTitle: 'OpenWrt dnsmasq和代理DNS顺序怎么配：局域网DHCP域名与sing-box分工界限',
    seoDescription: '深入理顺OpenWrt软路由中最易搞混的架构冲突——老牌系统总管dnsmasq究竟应该站前门发DHCP并把外网转发给代理内核(Dnsmasq上游模式)，还是靠端口转移由sing-box/Mihomo直接抢占53接管全屋？对比分析两种模式对局域网设备名解析及防环路的影响。',
    primaryKeyword: 'OpenWrt dnsmasq和代理DNS顺序怎么配',
    searchIntent: '软路由架构 / DNS 链',
    lead: '用 OpenWrt 折腾透明代理，90% 的莫名断网、DNS 环路以及“怎么突然在浏览器敲 `nas.lan` 连不上家里硬盘了？”全都是因为没理清 OpenWrt 老大管家 **`dnsmasq`** 和后来的代理核心 **`sing-box / Mihomo`** 在 53 端口上的接班顺序。有人说直接把 `dnsmasq` 停掉、让插件接管全屋 53 端口最好；可停掉之后立马发现连新连上 Wi-Fi 的设备名字都查不着！到底谁该做前锋（下游收请求），谁该站后端（上游做安全出海）？',
    principleSummary: '`dnsmasq` 在 OpenWrt 系统里天然肩负着两副重担：**1. 局域网 DHCP 地址派发服务器与内网静态/动态机器主机名登记表（如自动记住每台连进客厅的设备叫 `my-mac.lan`）**；**2. 默认拦截收听 `53` 端口 DNS 解析门面**。因此现代极其清澈稳固且不遗失局域网内部互访解析的两条主路架构分别为：**架构一（推荐默认安全流：Dnsmasq 留守 53 当总前台负责 DHCP 与 `*.lan` 本地直接应答，仅把非局域网外部请求向上游转发至监听在高位端口的 `127.0.0.1#7874` Mihomo/sing-box，记得彻底关掉代理插件对 53 端口的无脑暴力劫持防重抢！）**；**架构二（极简纯净接管流：彻底令 `dnsmasq` 关闭 DNS 功能即 `port="0"` 专心只管 DHCP 发 IP，让 `sing-box` / `Mihomo` 独占全盘 53 口兼内建静态内网域映射）**。最忌讳的是两者互把对方填进各自上游！',
    sections: [
      {
        heading: '深剖两条路线的架构图与最致命陷阱所在',
        paragraphs: [
          '先看 **路线 A：`客户端 → (53) Dnsmasq → (非53端口如 7874/1053) 代理引擎 (Mihomo/sing-box)`**。这是 `OpenClash` 及 `PassWall` 等许多老牌成熟架构长期沿用至今非常稳妥的模式：你的家庭手机连上来先找 `dnsmasq`，凡是 `*.lan`、DHCP 登记过的局域网主机、甚至路由自己写的静态本机服务名，`dnsmasq` 当场毫秒自答消化掉完全不打扰代理；凡是要出公网域名，`dnsmasq` 通过唯一的 **`server=127.0.0.1#7874` + `noresolv=1`** 乖乖丢进代理引擎处理！',
          '**关键防踩坑铁律**：在运行路线 A 时，千万千万注意检查代理软件（尤其如果开启了自研 TUN 的 `dns-hijack`）和 `dnsmasq` 两边千万别打架！**1. `dnsmasq` 绝对必须关闭读取 `/tmp/resolv.conf.d/resolv.conf.auto`（即勾上 `noresolv="1"`，否则 `dnsmasq` 自己偷偷一边问代理一边又拿运营商直连光猫明文 DNS 去抢答泄露！！）；2. 代理内核自身解析上游（如 `default-nameserver` / `proxy-server-nameserver`）死也不允许指回 `127.0.0.1:53`！**',
          '再看 **路线 B：`Dnsmasq 关闭 DNS (port=0 仅保留纯 DHCP 服务) + 代理核心 (或者前置 AdGuard Home / nftables 重定向) 独占 53 接管权`**。这是最新生代纯 `HomeProxy (sing-box)` / 极简派 `Nikki` 非常推崇的新路：少掉一层 `dnsmasq` 在上面转来转去，所有外部访问零中间转手直达核心速度极高；唯独需要注意的是在关闭 `dnsmasq` DNS 后，如果有内网动态主机名 `.lan` 互相访问需求，可以靠设置 `dnsmasq` 改监听冷门端口（例如 `5353`）由代理核心按 `.lan` 后缀反查回来、或者全用 `.home.arpa` 静态映射接管！',
        ],
      },
      {
        heading: 'OpenWrt 终端两行指令诊断当前 `dnsmasq` 究竟在把流量转去哪里、有没有暗自泄露！',
        paragraphs: [
          '千万别以为界面点完绿灯就代表配置真正生效了！SSH 登上你的 OpenWrt 软路由，分别核对 UCI 配置中 `dnsmasq` 当前端口、是否有忽略物理 WAN 口自动下发的运营商 DNS (`noresolv`) 以及 `/tmp/resolv.conf.d/` 运行目录里的真实分配指向，十秒抓出隐藏泄露黑洞！',
        ],
        codeBlock: {
          lang: 'bash',
          title: '检查 OpenWrt dnsmasq 运行端口、上游转发指向及是否违规读取 ISP 运营商 DNS',
          code: `# 1. 核对 dnsmasq 配置核心参数（检查 port, noresolv, server 指向状态）：
uci show dhcp.@dnsmasq[0] | grep -E "port|noresolv|server|resolvfile"

# 2. 查看实际运行生成的 dnsmasq 完整实时配置与当前本机自身 resolv 指向文件：
grep -v "^#" /tmp/etc/dnsmasq.conf.* /tmp/resolv.conf 2>/dev/null

# 3. 确定本机端口 53 到底现在正握在谁的手里监听（dnsmasq 还是 sing-box/mihomo）：
netstat -tulnp | grep ':53 '`,
        },
      },
      {
        heading: '在 `sing-box / HomeProxy` 中配合 `dnsmasq` 实现内网域名不丢失极简实践',
        paragraphs: [
          '如果你使用的是像 `HomeProxy` 这类天然喜欢让 `sing-box` 接管全屋 DNS 的新生代体系（`dnsmasq` 被防火墙拦截重定向 53 端口给 `sing-box`，或者 `dnsmasq` 退居二线到 `5353`）：只要在 `sing-box` 配置里面的 `dns.servers` 添置一条专门指向局部本地 `127.0.0.1:5353`（或读取标准局域网主机映射）的内部域名分拣规则，把 `domain_suffix: [".lan", ".home.arpa"]` 全数交还 `dnsmasq` 内部查询表去处理——既享受到 `sing-box` 极其丝滑纯洁的 `.srs` 直连分流防泄露体系，又一丁点没弄丢家里便捷的设备局域网域名！',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我在 OpenWrt 开启某透明代理插件后，不仅测出中国电信 DNS 泄露严重，而且每隔一会儿全网突然解析变慢掉包甚至报错 `maximum number of concurrent DNS queries reached`！',
      diagnosis: [
        '第一时间运行上文 `uci show dhcp.@dnsmasq[0]` 与 `grep -v "^#" /tmp/etc/dnsmasq.conf.*` 核查：极高概率发现了极其致命的 **`dnsmasq` 并未设定 `noresolv=1` 或者同时留着多条直指向光猫 WAN 口电信/联通 DNS 的 `resolvfile`**（每次电脑查境外域名，`dnsmasq` 同时发给本地代理内核兼同步发向运营商光猫 DNS，瞬间制造 100% DNS Leak 与抢答返回污染假 IP！）。',
        '如果出现狂刷 `maximum concurrent queries reached`，则 100% 坐实发生了前面警告过的 **`dnsmasq` 指去代理，代理又发回来指回 `dnsmasq` 端口的死亡死循环**！立即停用代理插件重设代理侧所有上游强制为非本机回环的真实外网物理节点（如 `223.5.5.5`）即可立即瞬间停止雪崩！',
      ],
    },
    riskAndRollback: {
      riskNote: '若手动修改 UCI 把 `dnsmasq` 的主监听端口强行关停成 `port="0"` 或改走 `5353` 后，有朝一日你自己调试停用卸载掉了透明代理软件或 `nftables 53 端口劫持链`，**整台路由器会在没有任何程序守门 `53` 端口的状态下导致全家断网打不开任何网页**（哪怕其实物理宽带和网关全活得好好的，就是没有 DNS 服务回答地址）！',
      rollbackSteps: [
        '记住紧急 5 秒修复指令：一旦因关闭或迁移 `dnsmasq` 端口而代理服务又崩了导致全屋失去 DNS 解析，立即登录路由器执行 `uci set dhcp.@dnsmasq[0].port="53"; uci delete dhcp.@dnsmasq[0].noresolv; uci delete dhcp.@dnsmasq[0].server; uci commit dhcp && /etc/init.d/dnsmasq restart`，瞬间让最原汁原味的官方 `dnsmasq` 恢复常规本地解析功能急救全家上网！',
        '始终坚持每次仅由同一套成熟的代理插件自动管理维护防火墙 53 端口劫持及与 `dnsmasq` 的接驳关系（不要两个代理插件、三个第三方魔改 DNS 工具手动叠加硬改 `/etc/config/dhcp`）。',
      ],
    },
    faqs: [
      {
        q: '“我看到有的路由器日志里写着 `dnsmasq` 自身已经把缓存设成了 `0`（禁用缓存），这会不会拖慢家里看淘宝国内网页的速度呀？”',
        a: '一点也不用担心慢下来！之所以各大代理插件自动把站前门卫的 `dnsmasq` 缓存置零（`cache-size=0`），是因为紧跟在它背后的 **`Mihomo` 或 `sing-box`（或者前置 `MosDNS/AGH`）自己肚子里就已经有着更加先进精细且兼顾了 Fake-IP 与 TTL 管理的超级缓存引擎！** 把 `dnsmasq` 缓存设零只是为了把缓存记忆权统一收拢交由后端专业总管处理，**绝不让呆板的 `dnsmasq` 错误缓存死掉过期的 `Fake-IP (198.18.x.x)`**——你查淘宝照样从后面真正拥有高速缓存的代理核心毫秒级闪电取回，半毫秒都不会多卡！',
      },
      {
        q: '“既然 `dnsmasq` 既要负责发 DHCP IP 地址，又要协调 53 端口，那如果我家主路由用原厂硬路由发 DHCP，旁边另插个只装了 `sing-box/Nikki` 旁路由发不发 DHCP，跟 `dnsmasq` 还有关系吗？”',
        a: '非常核心的好问题！如果你采用的是“单臂旁路由（主路由硬路由器稳稳负责 DHCP，旁路由已经彻底关掉自己网卡上的 DHCP 服务）”，那旁路由里面的 `dnsmasq` 本来就压根不用服务全屋的局域网 DHCP 分配任务了——它只是一台安安静静站在 `.2` 门口专门接听手填/下发指过来的 DNS 请求的纯转发站而已（此时按路线 B 彻底让 `sing-box`/`Mihomo` 直接占领旁路由自己的 `53` 端口监听收单，免去多此一举先经过一层旁路由 `dnsmasq`，架构清爽到极点！）。',
      },
    ],
    references: [
      { label: 'Thekelleys Official Dnsmasq Manual & Configuration Options', url: 'https://thekelleys.org.uk/dnsmasq/docs/dnsmasq-man.html' },
      { label: 'OpenWrt Official DHCP and DNS (dnsmasq) Documentation', url: 'https://openwrt.org/docs/guide-user/base-system/dhcp_configuration' },
    ],
    relatedSlugs: [
      'adguard-home-upstream-behind-mihomo-dns-loop',
      'mosdns-v5-split-dns-for-cn-and-overseas',
      'openwrt-homeproxy-singbox-native-setup',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-26',
    updatedAt: '2026-12-10',
  },
];
