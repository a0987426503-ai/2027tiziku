import type { FullArticleRecord } from '@/types/core';

export const BATCH_04_ARTICLES: FullArticleRecord[] = [
  {
    id: 'TK-076',
    slug: 'telegram-desktop-mtproto-vs-socks5-local-proxy',
    shelf: 'C2',
    title: 'Telegram Desktop 加载媒体慢？内建 SOCKS5 127.0.0.1:7890 与 TUN 模式下语音通话配置',
    seoTitle: 'Telegram代理设置与语音通话不通：本地SOCKS5 127.0.0.1:7890与TUN排障',
    seoDescription: '解析Telegram Desktop媒体加载转圈与语音通话无法接通的根因，给出本地SOCKS5与TUN模式下的UDP连接配置及P2P关闭步骤。',
    primaryKeyword: 'Telegram代理设置与语音通话不通',
    searchIntent: '应用优化 / 即时通讯',
    lead: 'Telegram 桌面端并不总是老实走系统的 HTTP 代理设置：尤其在下载高码率视频、预览预览图以及发起一对一语音通话时，客户端会混合使用 MTProto over TCP 与 WebRTC/libtgvoip UDP 通道，一旦连接策略失配就会出现“消息能收但图片永远转圈，通话永远 Connecting”。',
    principleSummary: 'Telegram Desktop 对文字和文件传输默认支持系统代理、内建 SOCKS5 代理或 MTProto 代理；而实时语音与视频通话默认尝试 Peer-to-Peer 直连（暴露本地真实 IP 且在国内跨境链路极易丢包），只有开启“Try system proxy”或直接交给本地代理软件的 TUN 虚拟网卡接管，同时按需限制 P2P 范围，才能让音视频流稳定经由机场 UDP 转发。',
    sections: [
      {
        heading: '为什么只开系统代理后 Telegram 图片还是慢甚至语音卡在 Connecting',
        paragraphs: [
          '系统代理（Windows WinINET 或 macOS HTTP/SOCKS 系统设置）仅提供给遵循系统接口的 TCP 连接使用。Telegram Desktop 的底层网络库在系统代理不可靠或端口未开启 UDP 转发时，会降级重连多个 Data Center (DC1–DC5) 节点导致超时阻塞。',
          '更常见的情况是语音通话启用了默认 P2P（Peer-to-Peer with Everyone 或 Contacts）。直连模式会直接用你的家庭宽带尝试与对方端到端 UDP 握手，跨境情况下大概率被运营商 QOS 或 NAT 类型卡死；关闭 P2P 或仅限特定联系人后，语音流会自动回退到 Telegram 中继服务器，从而完整穿过本地 SOCKS5/TUN 代理通道。',
        ],
        bullets: [
          'DC 数据中心分布不同：亚洲账号常用 DC5（新加坡），欧美账号多在 DC1/DC2/DC4，确保分流组里的代理支持稳定 UDP Relay。',
          '开启客户端內建 SOCKS5 代理（127.0.0.1:7890）并勾选「使用代理进行语音通话」，通常比单纯依赖 HTTP 系统代理延迟更低。',
        ],
      },
      {
        heading: '本地 SOCKS5 联动与 Mihomo Telegram CIDR 分流核验',
        paragraphs: [
          '在 Telegram Desktop 中打开「Settings → Advanced → Connection type → Use custom proxy → Add proxy → SOCKS5」，填入 Hostname `127.0.0.1` 与客户端混用端口 `7890`，同时打开底部的 `Use proxy for calls`。若已在本地 Clash Verge Rev / sing-box 中启用 TUN，可反过来选择「Disable proxy in Telegram」防止流量双重绕行，把 CIDR 与域名交给内核统一处理。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo 中防止 Telegram 走直连漏网的官方段规则',
          code: `rules:
  - IP-CIDR,91.108.4.0/22,PROXY,no-resolve
  - IP-CIDR,91.108.8.0/22,PROXY,no-resolve
  - IP-CIDR,91.108.12.0/22,PROXY,no-resolve
  - IP-CIDR,91.108.16.0/22,PROXY,no-resolve
  - IP-CIDR,91.108.20.0/22,PROXY,no-resolve
  - IP-CIDR,91.108.56.0/22,PROXY,no-resolve
  - IP-CIDR,149.154.160.0/20,PROXY,no-resolve
  - DOMAIN-SUFFIX,t.me,PROXY
  - DOMAIN-SUFFIX,telegram.org,PROXY`,
        },
      },
      {
        heading: 'Privacy Settings 中的 P2P 与 MTProto 安全取舍',
        paragraphs: [
          '在隐私与安全设置「Settings → Privacy and Security → Calls → Peer-to-Peer」中建议勾选「Never」，强制音视频流量经由 Telegram 中继服务器转发，避免语音通话时暴露本机家庭公网 IP 或被运营商跨网丢包拖垮。此外不要轻易使用来源不明的第三方免费 MTProto 代理，因为部分非官方 MTProto 节点会附带广告频道置顶甚至流量劫持分析风险。',
        ],
      },
    ],
    troubleshooting: {
      symptom: 'Telegram 显示 Connected 但下载大视频一直转圈，或通话 5 秒后自动挂断。',
      diagnosis: [
        '使用带端口测试功能的终端或客户端日志，观察 91.108.x.x 与 149.154.x.x 段流量是否误命中了 DIRECT 规则。',
        '若同时打开了 Telegram 内建代理与 Clash TUN 模式，关闭其中一方的重复代理（保留 TUN + Telegram 直连模式，或关闭 TUN 单独开内建 SOCKS5）。',
      ],
    },
    riskAndRollback: {
      riskNote: '若忘记勾选“记住本地配置”，删除或切换机场配置后未补上 Telegram IP-CIDR 规则会导致 DC IP 直连超时。使用官方 GEOSITE:telegram 规则集能减少手动维护 IP 段过时的风险。',
      rollbackSteps: [
        '打开 Telegram → Settings → Advanced → Connection type，切换回「Use system proxy settings」测试恢复。',
        '在隐私设置中如确认双方均为同省市宽带需要最低延迟，可临时将 Peer-to-Peer 改回 My Contacts。',
      ],
    },
    faqs: [
      {
        q: 'Telegram 开启 TUN 后还要不要在客户端里面填 127.0.0.1:7890？',
        a: '不需要双重设置。开启 TUN 虚拟网卡后，操作系统会把去往海外 IP 的 TCP 与 UDP 流量直接注入代理内核，此时将 Telegram 连接方式设为默认系统路由即可避免冗余封包与端口争抢。',
      },
      {
        q: '机场节点必须支持 UDP 转发才能打 Telegram 语音通话吗？',
        a: '是的，高质量语音和视频通话高度依赖 UDP Relay 降低抖动；如果节点禁用了 UDP，虽然部分链路可回退 TCP，但延迟波动与卡顿率会显著升高。',
      },
    ],
    references: [
      { label: 'Telegram Official Proxy & Network FAQ', url: 'https://telegram.org/faq#q-how-can-i-connect-via-a-proxy-server' },
      { label: 'Mihomo Rules Reference (IP-CIDR)', url: 'https://wiki.metacubex.one/config/rules/' },
    ],
    relatedSlugs: [
      'clash-mixed-port-vs-separate-http-socks-ports',
      'tun-stack-system-vs-gvisor-vs-mixed-selection',
      'udp-nat-mapping-and-full-cone-for-gaming',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-10',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-077',
    slug: 'steam-and-gaming-client-direct-vs-proxy-split',
    shelf: 'C2',
    title: '开启全局规则却拖慢 Steam 下载与国内网游？游戏平台 CDN 下载域名直连规则清单',
    seoTitle: 'Steam下载直连分流避免消耗机场流量：CDN域名拆分与防误代理规则',
    seoDescription: '详解如何将Steam商店、社区与好友联机分流至代理，同时让steamcontent.com大文件下载CDN走宽带直连，防止机场流量被百GB游戏包瞬间抽空。',
    primaryKeyword: 'Steam下载直连分流避免消耗机场流量',
    searchIntent: '场景优化 / 游戏下载',
    lead: '许多新手按月买了一份 100GB 或 120GB 的主流机场套餐，结果某天晚上给 Steam 下载一个大型更新包，第二天早上发现整月流量直接清零。根源在于很多简陋规则把整套 Steam 域名一把梭塞进了代理组，导致原本国内就能跑满千兆的下载 CDN 白白经由海外中转。',
    principleSummary: 'Steam 将身份认证、社区浏览与真实游戏安装包分发严格拆分在不同域名下：`store.steampowered.com` 与 `steamcommunity.com` 需要代理保证正常访问与创意工坊加载；而实际传输几十 GB 区块数据的 `steamcontent.com`、`steamserver.net` 及各大国内联合 CDN 则完全可以直接走本地宽带直连。',
    sections: [
      {
        heading: '商店社区走代理，下载流量走直连的分层逻辑',
        paragraphs: [
          '当你在 Steam 客户端点击“安装”时，客户端会先通过控制 API 获取下载服务器列表（CM 与 Content Server）。只要把实际承载 HTTP Chunk 分片下载的 CDN 域名以及国内运营商缓存域名排在规则列表靠前位置并指向 `DIRECT`，哪怕开启着代理，下载流速依然跑本地物理带宽上限，且不会消耗机场一丝流量。',
          '需要注意的是，部分用户在 Steam 下载设置中勾选了香港、日本或新加坡作为“下载地区”后，分发的 CDN 域名可能解析到海外节点。只要把 Steam 下载地区改回国内就近城市（如上海、北京、广州），配合直连规则即可实现最高速拉取。',
        ],
      },
      {
        heading: 'Mihomo 与 sing-box 分流顺序实战写法（先直连 CDN 后代理社区）',
        paragraphs: [
          '规则匹配遵循自上而下「First Match Wins」铁律。因此下载 CDN 的 `DOMAIN-SUFFIX` 或 `GEOSITE:steam@cn` 必须放在通用 `GEOSITE:steam` 之前，否则前一条规则没挡住就会掉进代理策略组。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo 精确拆离 Steam 下载 CDN 直连片段',
          code: `rules:
  # 1. 优先将大流量游戏下载分片 CDN 与国内节点放行直连
  - DOMAIN-SUFFIX,steamcontent.com,DIRECT
  - DOMAIN-SUFFIX,steamserver.net,DIRECT
  - DOMAIN-SUFFIX,cs.steampowered.com,DIRECT
  - DOMAIN-SUFFIX,xz.pphimalayanrt.com,DIRECT
  - GEOSITE,steam@cn,DIRECT
  # 2. 其余社区、商店、好友与创意工坊走代理
  - GEOSITE,steam,PROXY`,
        },
      },
      {
        heading: '千万别开代理打国服竞技与开启联机反作弊注意事项',
        paragraphs: [
          '对于《无畏契约》《英雄联盟》国服或包含内核级反作弊的联机游戏，开启系统全局 TUN 可能导致延迟暴涨甚至被反作弊误判异常隧道环境。建议利用客户端「进程跳过」或分流列表让本地国服游戏主程序彻底走 `DIRECT`，切忌用机场流量节点硬扛实时竞技联机，高延迟高抖动对局不如专职低延迟游戏加速器。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '加上 DIRECT 规则后，Steam 依然在疯狂扣机场面板流量。',
      diagnosis: [
        '检查 Steam 客户端内「设置 → 下载 → 下载地区」是否误选成了东京或新加坡，先切回中国内地城市。',
        '打开代理客户端「连接 (Connections)」实时列表，筛选端口或进程 `steam.exe`，确认当前大流量连接的域名是否已命中 `DIRECT` 而非 `MATCH` 兜底。',
      ],
    },
    riskAndRollback: {
      riskNote: '若机场订阅采用托管外部不可编辑模式，手动修改本地 YAML 会被下一次订阅自动更新覆盖；必须借助客户端的「覆写 (Override / Prepend Rules)」功能注入前排直连规则。',
      rollbackSteps: [
        '暂停正在进行的百 GB 级游戏下载任务，避免测试期间继续损耗套餐流量。',
        '移除自定义前置 Override 脚本后刷新配置，恢复默认订阅规则再逐条验证。',
      ],
    },
    faqs: [
      {
        q: 'Epic Games、Battle.net 和 EA App 下载也有同样避免耗光机场流量的写法吗？',
        a: '原理完全一致。OpenClash、Mihomo 与 sing-box 的社区规则集内置了 `category-game-platforms-download` 或 `@cn` 子集，将这些游戏下载域规则置顶为 DIRECT 即可放行直连。',
      },
      {
        q: '为什么我设置了 steamcontent.com 直连，游戏库封面还是加载很快？',
        a: '因为游戏库页面和商店图片依然走代理通道正常拉取，真正按字节消耗流量的游戏数据包才匹配 `steamcontent.com` 走直连，两者互不冲突。',
      },
    ],
    references: [
      { label: 'MetaCubeX Rule-Set & Geosite CN 属性文档', url: 'https://wiki.metacubex.one/config/rules/' },
      { label: 'Valve Steamworks Content Distribution 架构说明', url: 'https://github.com/MetaCubeX/meta-rules-dat' },
    ],
    relatedSlugs: [
      'monthly-burn-rate-calculator-for-4k-and-ai',
      'mihomo-rule-matching-order-and-no-resolve',
      'mihomo-override-script-js-and-yaml-merge',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'dalaoyun'],
    diagramId: 'TK-SVG-07',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-078',
    slug: 'wechat-and-domestic-finance-apps-bypass-list',
    shelf: 'C2',
    title: '微信传图慢、企业微信卡顿与国内银行页面报错？建立高频国内 App 绝对直连白名单',
    seoTitle: '代理软件导致微信卡顿银行报错解决：fake-ip-filter与国内App直连清单',
    seoDescription: '解决开启TUN或Fake-IP后微信传图缓慢、企业微信断线及手机银行报风控异常的问题，提供fake-ip-filter和白名单直连规范配置。',
    primaryKeyword: '代理软件导致微信卡顿银行报错解决',
    searchIntent: '日常避坑 / 国内软件兼容',
    lead: '开启代理后最破坏日常体验的现象不是外网慢，而是国内沟通与支付软件出异常：微信发送小视频一直在转圈、企业微信审批打不开、国内各大银行 App 弹出“环境异常”甚至提示网络劫持风险。罪魁祸首几乎都是国内应用被意外卷入了 Fake-IP 伪装地址池或二次绕路经由海外 DNS 解析。',
    principleSummary: '国内银行、政务与大型即时通讯 App 拥有强校验的端到端风控机制与内建 HTTP/DNS 探测逻辑。若软件发送的域名请求被 Fake-IP 拦截返回一个 `198.18.0.x` 虚拟 IP，某些客户端 SDK 就会判定本地存在恶意网关抓包；正确做法是通过 `fake-ip-filter` 与高优先级 `PROCESS-NAME / DOMAIN-SUFFIX` 白名单让这些应用从 DNS 解析到出站连接全程保持原生直连。',
    sections: [
      {
        heading: 'Fake-IP 伪装段如何引发国内客户端报错或图片卡顿',
        paragraphs: [
          '当你在代理内核中使用 Fake-IP 模式时，系统收到的 DNS 查询不会被真解析成目标服务器公网 IP，而是返回一个内网映射保留地址（如 `198.18.0.0/16`）。一般浏览器没感觉，但微信内建的 MMTLS、银行风控组件以及部分使用 IP 直连兜底的 App 如果看到 DNS 返回是 `198.18.x.x`，或者检测到出口 IP 变成了香港/新加坡节点，就会立刻阻断交易请求。',
          '另一个隐性损耗是微信图片 CDN（如 `qpic.cn`、`weixin.qq.com`）误用了海外 DNS 解析，返回了距离海外服务器较近的节点，导致数据先跨海绕一圈再回来，发一张高清图片慢如蜗牛。',
        ],
      },
      {
        heading: 'Mihomo fake-ip-filter 与直连白名单组合写法',
        paragraphs: [
          '把国内核心高频通讯、金融网关与操作系统网络探针加入 `fake-ip-filter` 后，内核碰到这些域名会直接向本地 `default-nameserver`（如 `223.5.5.5`）获取真实国内 IP，配合后续规则走 `DIRECT`，速度与未开代理完全一致。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo 核心 fake-ip-filter 与国内高频应用白名单',
          code: `dns:
  enable: true
  enhanced-mode: fake-ip
  fake-ip-filter:
    - '*.lan'
    - '*.local'
    - '+.weixin.qq.com'
    - '+.qq.com'
    - '+.qpic.cn'
    - '+.tencent.com'
    - '+.alipay.com'
    - '+.icbc.com.cn'
    - '+.cmbchina.com'
    - 'msftconnecttest.com'
    - 'captive.apple.com'

rules:
  - DOMAIN-SUFFIX,weixin.qq.com,DIRECT
  - DOMAIN-SUFFIX,qpic.cn,DIRECT
  - GEOSITE,cn,DIRECT
  - GEOIP,CN,DIRECT`,
        },
      },
      {
        heading: '移动端按应用分流（Per-App Bypass）的终极干净解法',
        paragraphs: [
          '如果你使用的是 Android（Clash Meta for Android / sing-box / v2rayNG）或 Windows Clash Verge 进程规则，把各大手机银行、支付宝、微信、高德地图直接列入「黑名单分流模式（绕过列表）」是最彻底的：它们的流量连 TUN 虚拟网卡都会在应用沙盒入口级被系统豁免，既不费电也不经过任何第三方代码转发。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '修改完 fake-ip-filter 重载后，微信和银行 App 依然提示连接失败。',
      diagnosis: [
        '重启微信或强制结束手机银行后台，清除 App 内部已经缓存下来的 `198.18.x.x` 旧 DNS 记录。',
        '检查桌面端命令行执行 `ipconfig /flushdns`（Windows）或 `dscacheutil -flushcache`（macOS），验证 `nslookup mp.weixin.qq.com` 返回的是不是真实公网 IP 而非 `198.18.x.x`。',
      ],
    },
    riskAndRollback: {
      riskNote: '不要把泛解析 `*` 或海外常用 AI/开发域名误塞进 `fake-ip-filter`，否则这些域名的真实 IP 会被迫在本地发起无保护 DNS 解析并引发 DNS 污染或泄露。',
      rollbackSteps: [
        '若加完规则造成其他国内网站打不开，临时把 `enhanced-mode` 切回 `redir-host` 验证问题是否与 Fake-IP 相关。',
        '通过 Mihomo 日志面板过滤 `weixin` 相关请求，删除误匹配规则并重载配置。',
      ],
    },
    faqs: [
      {
        q: '国内银行电脑网银需要插 U 盾，开着 TUN 模式会不会连不上网银助手？',
        a: '部分国密控件依赖本地回环 `127.0.0.1` 或固定局域网通讯。只要保留 `skip-proxy` 与 `tun.route-exclude-address` 中包含了 `127.0.0.0/8` 和本地私网网段，或者在做网银转账时临时暂停 TUN 开关，就能保证百分百稳定。',
      },
      {
        q: '为什么苹果 iPhone 上没配置这些白名单也能正常刷微信支付？',
        a: '主流 iOS 代理配置（如 Shadowrocket / Stash）的预设规则通常自带较全的 `GEOIP,CN,DIRECT` 与常用微信域名直连兜底；只有遇到偏冷门地方小银行域名未进规则库时，才需要手动增补该行域名到白名单。',
      },
    ],
    references: [
      { label: 'Mihomo DNS fake-ip-filter 官方文档', url: 'https://wiki.metacubex.one/config/dns/' },
      { label: 'sing-box FakeIP DNS 配置指南', url: 'https://sing-box.sagernet.org/configuration/dns/fakeip/' },
    ],
    relatedSlugs: [
      'fake-ip-filter-essential-exclusions-list',
      'android-cmfa-clash-meta-setup-and-per-app-proxy',
      'clash-process-name-vs-domain-routing-pitfalls',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'guangsuyun'],
    diagramId: 'TK-SVG-08',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-079',
    slug: 'clash-mixed-port-vs-separate-http-socks-ports',
    shelf: 'C2',
    title: '为什么现代客户端推崇 `mixed-port: 7890`？HTTP CONNECT 与 SOCKS5 自动协议嗅探原理',
    seoTitle: 'Clash mixed-port是什么意思：单端口同时支持HTTP与SOCKS5原理及安全边界',
    seoDescription: '深入解释Mihomo/Clash中的mixed-port与早期port/socks-port的区别，展示HTTP CONNECT与SOCKS5首字节嗅探机理，附curl同端口双协议实测命令。',
    primaryKeyword: 'Clash mixed-port是什么意思',
    searchIntent: '基础架构 / 端口理解',
    lead: '翻看几年前的代理配置，常能同时看到 `port: 7890` 和 `socks-port: 7891` 两个端口；而 2027 年的主流 Clash Verge Rev、FlClash 和 Mihomo 默认都精简成了单一的 `mixed-port: 7890`。这不仅省去记住两套端口号的麻烦，背后还依赖代理服务端非常精巧的「连接首字节协议嗅探」机制。',
    principleSummary: 'TCP 握手完成后，客户端发出的第一个数据包首字节就暴露了它的协议身份：SOCKS4 协议首字节必为 `0x04`，SOCKS5 协议版本号首字节必为 `0x05`；而 HTTP 代理请求永远以 ASCII 明文动词开头（如 `CONNECT` 的 `0x43`、`GET` 的 `0x47`、`POST` 的 `0x50`）。`mixed-port` 监听套接字只需窥视 (`Peek`) 首字节不消费缓冲，即可零损耗将该连接无感移交给对应的 HTTP 或 SOCKS 状态机处理。',
    sections: [
      {
        heading: '传统分离端口 vs 现代 mixed-port 工程差异',
        paragraphs: [
          '在早期代理内核中，HTTP 代理与 SOCKS5 代理需要开启两套独立的监听 Listener，不仅占用两个端口，用户在终端配置环境变量或浏览器插件时还经常混淆 HTTP 用 7890 还是 SOCKS5 用 7891。一旦填错（比如让只说 HTTP 语言的程序连向 SOCKS5 端口），服务端直接断开连接。',
          '采用 `mixed-port` 后，不管是 Chrome、Windows 系统代理（走 HTTP 代理接口），还是 Telegram、Git SSH `ProxyCommand`、curl `--socks5-hostname`（走 SOCKS5 接口），全都能指向同一个 `127.0.0.1:7890`，由内核自动自适应派发，大幅降低了新手配错端口的概率。',
        ],
        bullets: [
          '当设置了 `mixed-port` 时，通常不再需要重复填写 `port` 与 `socks-port`，避免端口冲突报错 `bind: address already in use`。',
          'HTTP 代理适合绝大多数浏览器和 CLI 工具；SOCKS5 支持标准认证及 UDP Associate（前提客户端与内核开启），更适合即时通讯或底层网络工具。',
        ],
      },
      {
        heading: '用 curl 验证同一 mixed-port 同时通吃 HTTP 与 SOCKS5',
        paragraphs: [
          '如果你怀疑本地 7890 端口到底是不是一个标准的 mixed-port，只需要在终端先后用 `-x http://` 和 `-x socks5h://` 对同一个海外接口发起请求（注意 `socks5h://` 代表将域名解析也交给远程代理端执行，避免本地 DNS 污染）。',
        ],
        codeBlock: {
          lang: 'bash',
          title: 'curl 验证同端口双协议响应命令',
          code: `# 测试 HTTP CONNECT 隧道能力
curl -I -x http://127.0.0.1:7890 https://www.google.com

# 测试 SOCKS5 远程域名解析 (socks5h) 能力
curl -I -x socks5h://127.0.0.1:7890 https://www.google.com`,
        },
      },
      {
        heading: '开启 allow-lan 时的监听安全警告',
        paragraphs: [
          '虽然 `mixed-port` 非常方便，但默认应该始终让 `bind-address` 保持 `127.0.0.1` 仅本机环回监听、关闭 `allow-lan: false`。如果你因给旁路由或局域网游戏机共享而打开 `allow-lan: true`，此时端口绑定在 `0.0.0.0:7890`，千万注意不要处于陌生公共 Wi-Fi 或开启公网端口映射环境，且最好配置 `authentication` 用户名密码或防火墙限制内网段访问，防止代理被扫描沦为公网肉鸡或消耗光机场流量。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '日志出现 listen tcp 127.0.0.1:7890: bind: Only one usage of each socket address is normally permitted。',
      diagnosis: [
        '使用 `netstat -ano | findstr 7890` (Windows) 或 `lsof -i :7890` (macOS/Linux) 查找是否残留了未退出的旧内核进程或同时打开了两个代理软件。',
        '若端口被 Windows Hyper-V 动态保留端口段占用，参考 Hyper-V 保留范围排查，或将客户端 `mixed-port` 改为非常用高位端口如 `17890`。',
      ],
    },
    riskAndRollback: {
      riskNote: '在开启局域网共享 `allow-lan: true` 且未加密码验证的情况下暴露至校园网或公共热点，同网段任何人都可以扫描并使用你的 7890 端口偷跑机场流量甚至进行违法转发。',
      rollbackSteps: [
        '在客户端常规设置中关闭「允许局域网连接 (Allow LAN)」，立即恢复仅限 `127.0.0.1` 回环监听。',
        '若配置完自定义端口后无法启动内核，在设置页重置端口号为默认 `7890` 并重启软件服务。',
      ],
    },
    faqs: [
      {
        q: 'sing-box 里面有像 Clash 一样的 mixed-port 吗？',
        a: '有的，sing-box 的 `inbounds` 中将 `"type": "mixed"` 即可实现同端口同时监听 HTTP 与 SOCKS5 连接请求，设计思路与 Mihomo 完全一致。',
      },
      {
        q: 'HTTP 代理和 SOCKS5 代理在网速上有什么差异吗？',
        a: '对于常规网页浏览和 HTTPS 请求，两者的传输速率几乎没有差别，因为加密载荷都在隧道内部走；差异主要在于协议兼容性和 SOCKS5 对非 HTTP 协议与 UDP 的原生支持能力。',
      },
    ],
    references: [
      { label: 'Mihomo Inbound Port 官方配置规范', url: 'https://wiki.metacubex.one/config/inbound/' },
      { label: 'IETF RFC 1928: SOCKS Protocol Version 5', url: 'https://datatracker.ietf.org/doc/html/rfc1928' },
    ],
    relatedSlugs: [
      'socks5-vs-http-proxy-protocol-for-local-tools',
      'windows-hyper-v-excluded-port-range-conflict',
      'linux-sing-box-official-package-and-tun-config',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'kexin'],
    diagramId: 'TK-SVG-08',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-080',
    slug: 'geodata-loader-standard-vs-memconservative',
    shelf: 'C2',
    title: '低内存设备运行 Clash 频繁 OOM 崩溃？`geodata-loader: memconservative` 与规则瘦身实操',
    seoTitle: 'Mihomo内存过高OOM memconservative优化：小内存路由器防崩溃指南',
    seoDescription: '分析路由器与低配Linux运行Mihomo/OpenClash内存暴涨触发OOM的原因，讲解geodata-loader memconservative与MRS二进制规则集的降耗效果。',
    primaryKeyword: 'Mihomo内存过高OOM memconservative优化',
    searchIntent: '嵌入式优化 / 内存控制',
    lead: '许多用户在百元级硬路由（256MB 或 512MB RAM）或 512MB 小内存手机/Linux 容器里运行完整规则订阅时，刚启动还一切正常，过几小时刷个规则更新就突然掉线——查系统日志才发现被 Linux 内核的 `oom-killer` 强行杀掉了。问题往往不是节点有多吃内存，而是默认 GeoSite 规则加载方式在“吞”内存。',
    principleSummary: '默认的 `geodata-loader: standard` 模式会一次性把动辄十几 MB 的 `geosite.dat` 与 `geoip.dat` 全量解析展开为内存 Go 结构体树，解析瞬间峰值内存可轻松飙破 150MB–250MB；将其切换为 `memconservative`（内存保守模式），或者将庞大的 dat 规则集替换为按需懒加载与二进制前缀树紧凑存储的 `.mrs` 规则集合，可将稳态常驻内存（RSS）与解析峰值压降 60% 以上。',
    sections: [
      {
        heading: '为什么 10MB 的规则文件能吃掉 200MB 运行内存',
        paragraphs: [
          '磁盘上的 `geosite.dat` 属于 Protobuf 序列化二进制压缩格式，文件体积看似不大，但传统 `standard` 加载器在解码时需要把成千上万个分类（例如全球数万条域名正则表达式、字符串切片）同时反序列化到堆内存中并构造检索表。在 Go 语言垃圾回收（GC）来不及归还内存的瞬间，物理内存极易触顶。',
          '更糟糕的是许多重度订阅会一口气挂载二三十个第三方 `.list` 文本 Rule-Provider，每个列表里又含有大量重复或过时的正则匹配项。这些冗余规则不仅拖慢每次数据包匹配耗时，还把本就紧张的嵌入式路由器内存榨干。',
        ],
      },
      {
        heading: '启用 memconservative 与查询进程实际 VmRSS 内存',
        paragraphs: [
          '在核心配置文件顶部加入 `geodata-loader: memconservative` 与 `geodata-mode: true` 后重启内核，并在 Linux/OpenWrt 终端观察进程真实物理内存占用（`VmRSS`）。若条件允许，进一步精简冗余 `rule-providers`，优先选用官方编译的 `.mrs` 格式，内存降幅最为立竿见影。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo 低内存防 OOM 配置与 Linux RSS 检查命令',
          code: `# 1. 配置文件核心参数（Mihomo YAML 顶层）
geodata-mode: true
geodata-loader: memconservative
tcp-concurrent: false

# 2. 终端实时查看内核实际物理内存占用 (VmRSS)
# Linux / OpenWrt Shell 执行：
# grep -E "VmRSS|VmPeak" /proc/$(pidof mihomo)/status`,
        },
      },
      {
        heading: '配合 GOGC 环境变量约束 Go 运行时堆内存激进膨胀',
        paragraphs: [
          '除了调整 `geodata-loader`，如果是在 256MB RAM 的嵌入式设备上通过 systemd 或 OpenWrt init 启动内核，还可以设置 Go 运行时参数（如 `GOGC=30` 或 `GOMEMLIMIT=96MiB`），强制 Go 垃圾回收器更频繁地清理临时对象、把峰值限制在安全红线之下，用轻微的 CPU 换取绝不触发 OOM 崩溃的稳态运行。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '已经改成 memconservative，但每天凌晨自动更新订阅时还是会瞬间崩溃掉线。',
      diagnosis: [
        '通过 `dmesg | grep -i -E "oom|killed"` 确认触发杀进程的元凶是否确实是 `Out of memory`。',
        '检查配置是否引用了全量 `GEOSITE,geolocation-!cn` 等巨型规则组，改用细分按需规则（如仅保留 `openai`、`youtube`、`netflix`、`cn`）或直接启用 `.mrs` 规则集。',
      ],
    },
    riskAndRollback: {
      riskNote: '把 `GOMEMLIMIT` 压得过低（比如 32MiB）会导致 Go 垃圾回收器频繁停顿，引发网络延迟抖动升高；请结合设备实际可用 RAM 设置留有余量。',
      rollbackSteps: [
        '若启用 `memconservative` 后发现特定冷门正则规则匹配缓慢，删除该行还原为默认加载模式测试对比。',
        '若因自定义 `GOMEMLIMIT` 造成高负载卡顿，清空该环境变量并重启 systemd 服务即可恢复默认回收节奏。',
      ],
    },
    faqs: [
      {
        q: 'geodata-loader: memconservative 和切换到 .mrs 格式有什么区别？',
        a: '前者仍加载传统 `.dat` 数据库但在读取时减少冗余内存对象驻留；后者 `.mrs` 是 Mihomo 专属预编译二进制集合格式，只下载和映射你明确用到的几个分类，内存开销最小。',
      },
      {
        q: '电脑有 16GB/32GB 内存，还需要开 memconservative 吗？',
        a: '普通桌面 PC 内存充裕，使用默认的 `standard` 即可获得极快的冷启动和检索速度，一般只有 1GB 及以下小内存设备或移动端后台保活才强烈建议开启。',
      },
    ],
    references: [
      { label: 'Mihomo General Configuration (geodata-loader)', url: 'https://wiki.metacubex.one/config/general/' },
      { label: 'Go Runtime Memory Guide (GOMEMLIMIT)', url: 'https://go.dev/doc/gc-guide' },
    ],
    relatedSlugs: [
      'mihomo-mrs-binary-rulesets-migration-guide',
      'openwrt-nikki-mihomo-tproxy-new-generation',
      'proxy-memory-leak-and-fd-limit-ulimit-tuning',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'langwang'],
    diagramId: 'TK-SVG-08',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-081',
    slug: 'ios-and-macos-tailscale-with-proxy-coexistence',
    shelf: 'C2',
    title: 'Tailscale 组网与代理梯子打架怎么办？Mac/iOS 双 VPN 冲突原理与 Sub-net 协同解法',
    seoTitle: 'Tailscale和Clash同时开启冲突解决：双VPN互斥与100.64.0.0/10分流协同',
    seoDescription: '解析iOS/macOS同时开启Tailscale异地组网与代理工具出现掉线冲突的原因，提供双端协同规则、Subnet避让与Fake-IP排障配置。',
    primaryKeyword: 'Tailscale和Clash同时开启冲突解决',
    searchIntent: '多网共存 / 异地组网',
    lead: '开发者和远程办公用户常遇到一对经典矛盾：在 MacBook 或 iPhone 上既想开着 Tailscale 访问家里 NAS 和公司内网机器，又需要挂着代理客户端访问海外 AI 与文档。结果在 iOS 上开一个就自动踢掉另一个；到了 macOS/Windows，两个虚拟网卡虽能共存，却经常互相劫持 DNS 导致两边都断网。',
    principleSummary: 'iOS 的 `NEPacketTunnelProvider` 系统级沙盒机制天然只允许激活一条全流量 VPN 隧道，因此无法在手机端“双开”两个独立 Tunnel App；必须把代理与 WireGuard/Tailscale 能力收敛或使用旁路由网关。而在 macOS/Windows 桌面端双方虽可并发启动两个 `utun`/`wintun` 接口，但必须由主代理将 `100.64.0.0/10`（Tailscale CGNAT 网段）及 `*.ts.net` 彻底豁免直连，防止企业内网包被错误转发去机场节点。',
    sections: [
      {
        heading: '分清平台边界：iOS 硬件互斥 vs 桌面端路由重叠',
        paragraphs: [
          '在 iPhone / iPad 上，苹果操作系统规定同一时间只能存在一个活跃的 Packet Tunnel VPN 实例。你刚刚打开 Tailscale，Shadowrocket/Stash 就会立刻被系统掐断；反之亦然。手机端想同时兼得两条通路，最靠谱的路径是家里路由器跑 Tailscale Subnet Router + 透明代理，或者在手机外连时切进单一支持混合策略的工具，不要硬在 iOS 上同时按两个开关。',
          '在 macOS 与 Windows 上则可以并存，只是要注意「谁接管系统默认 DNS」以及「Tailscale 网段谁来处理」。如果主代理开启了全局 Fake-IP 且没有过滤 `.ts.net`，你在终端访问 `nas.tailnet.ts.net` 时被解析成了 `198.18.0.x`，直接把内网请求送到大洋彼岸的香港机场节点，必然超时。',
        ],
      },
      {
        heading: 'macOS / Windows 桌面端协同防冲突配置要点',
        paragraphs: [
          '核心规则就是两条：第一，`dns.fake-ip-filter` 放行 `*.ts.net` 并直通 Tailscale 内建魔法 DNS `100.100.100.100`；第二，路由与 `tun.route-exclude-address` 豁免 `100.64.0.0/10`，让内网穿透数据包直交 Tailscale 自己的虚拟接口处理。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo 与 Tailscale 并行防互斥规则配置',
          code: `dns:
  fake-ip-filter:
    - '*.ts.net'
    - 'tailscale.com'
  nameserver-policy:
    '*.ts.net': '100.100.100.100'

tun:
  enable: true
  route-exclude-address:
    - 100.64.0.0/10

rules:
  - IP-CIDR,100.64.0.0/10,DIRECT,no-resolve
  - DOMAIN-SUFFIX,ts.net,DIRECT`,
        },
      },
      {
        heading: '关闭 Tailscale 的 Accept DNS 或调整 Exit Node 优先级',
        paragraphs: [
          '在冲突严重难以排查时，一个经受实战检验的技巧是在客户端关闭 Tailscale 的 `Use Tailscale DNS settings`（即不让 Tailscale 抢写系统 `/etc/resolv.conf` 或网卡 DNS），全部由代理客户端内置 `nameserver-policy` 按后缀转发 `.ts.net` 到 `100.100.100.100`；同时确认未在 Tailscale 上错误勾选 `Exit Node` 接管全网出口。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '两个软件都亮绿灯，但 ping 不通 100.x.y.z 内网设备，同时浏览器网页也变慢。',
      diagnosis: [
        '执行 `route -n get 100.64.0.1` (macOS) 或 `route print` (Windows)，确认去往 `100.64.0.0/10` 的下一跳是不是 Tailscale 虚拟网卡而不是代理 TUN 网卡。',
        '若使用了 Tailscale 客户端版本带有的 `--exit-node`，先断开 Exit Node 让流量只做内网组网而不抢夺 `0.0.0.0/0` 默认路由。',
      ],
    },
    riskAndRollback: {
      riskNote: '在公司办公电脑同时运行多层虚拟网卡与自定义路由表可能导致原有企业 VPN 无法认证回包；上线前请确认当前未与企业专网策略冲突。',
      rollbackSteps: [
        '在终端执行 `tailscale down` 临时暂停组网，验证单开代理客户端时外网与 DNS 是否瞬间恢复正常。',
        '从 Mihomo 配置文件中撤回 `nameserver-policy` 及 `route-exclude-address` 后重启核心。',
      ],
    },
    faqs: [
      {
        q: 'iOS 上有没有办法让同一个 App 同时连 Tailscale 和机场节点？',
        a: '因为协议栈不同，Tailscale 并非标准裸 WireGuard 配置而包含自定义控制平面 DERP 与协同密钥，主流代理 App 目前通常直接支持标准 WireGuard 出站节点（可连自建静态 WireGuard 服务端），而官方原版 Tailscale App 在 iOS 下仍无法与另一个 Packet Tunnel 客户端并发。',
      },
      {
        q: 'Windows 上 Clash TUN 和 Tailscale 谁应该先启动？',
        a: '只要配置好了 `route-exclude-address: 100.64.0.0/10` 与 DNS 过滤，启动先后顺序通常不影响路由精确度；但如果发生某次切换 Wi-Fi 后不通，重新切换一次代理 TUN 开关即可重建正确跃点。',
      },
    ],
    references: [
      { label: 'Tailscale MagicDNS & 100.64.0.0/10 CGNAT 规范', url: 'https://tailscale.com/kb/1081/magicdns' },
      { label: 'Mihomo TUN route-exclude-address 文档', url: 'https://wiki.metacubex.one/config/inbound/tun/' },
    ],
    relatedSlugs: [
      'wireguard-home-vpn-plus-openwrt-outbound-proxy',
      'fake-ip-filter-essential-exclusions-list',
      'corporate-proxy-pac-and-personal-proxy-isolation',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'feiv'],
    diagramId: 'TK-SVG-11',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-082',
    slug: 'windows-tun-interface-metric-and-wifi-switch',
    shelf: 'C2',
    title: '笔记本合盖休眠或切换 Wi-Fi/热点后代理假死？Windows 网卡跃点数与自动重连机制调优',
    seoTitle: 'Windows切换WiFi后TUN模式断网修复：网卡跃点数与interface-name排查',
    seoDescription: '解决Windows笔记本合盖唤醒或切换手机热点后TUN模式全部断网的故障，讲解route print排查路由跃点冲突与interface-name自动绑定策略。',
    primaryKeyword: 'Windows切换WiFi后TUN模式断网修复',
    searchIntent: '移动办公 / 稳定性排障',
    lead: '带着 Windows 笔记本去咖啡馆办公，合上盖子休眠，打开重新连上公司 Wi-Fi 或手机热点，结果所有网页瞬间打不开、终端全部超时——右下角明明显示 Wi-Fi 已连接，其实是被开着 TUN 模式的代理内核网卡抢走了旧的底层出站出口或发生了跃点数 (Metric) 路由死锁。',
    principleSummary: 'TUN 模式工作时会在 Windows 注册一张高优先级的虚拟网卡（如 `Meta` / `sing-tun`），写入更小的默认路由跃点数（Metric）强行接管全系统外发包，同时内核底层必须知道真实物理出口网卡的名字（或依赖系统默认路由表）把加密代理流量从物理网卡发出。当电脑从网线切换到 Wi-Fi 或从休眠唤醒时，物理网卡的 IPv4 网关变化，若内核仍死死锁着旧 `interface-name` 或旧连接未及时 RESET，数据包便会掉进黑洞造成假死。',
    sections: [
      {
        heading: '固定写死 interface-name 是移动笔记本最大的隐形炸弹',
        paragraphs: [
          '不少网上搬运来的懒人 YAML 模板里喜欢硬写一行 `interface-name: 以太网` 或 `interface-name: WLAN`。在固定插网线的台式机上它能防止自环，可一旦放到频繁切换家里 Wi-Fi、公司有线扩展坞、外勤手机热点的笔记本电脑上，当前物理活动网卡不再叫预设名字，Mihomo 就彻底找不到物理出口，从而全盘断网。',
          '正确做法是在桌面笔记本上完全删除手动写死的 `interface-name`，改为打开 `auto-detect-interface: true`（对于 sing-box 则是 `auto_detect_interface: true`），让核心每次建立出站 Socket 时动态跟着系统当前跃点数最优的活跃网卡走。',
        ],
      },
      {
        heading: '用 route print 检查跃点数与出站自动切换配置文件',
        paragraphs: [
          '遇到休眠唤醒断网时，最直观的诊断方式是在 PowerShell 运行 `route print -4` 查看目标网络为 `0.0.0.0` 的各条目 Metric 值。正常状态下，TUN 网卡（如 `198.18.0.1`）跃点最低用于兜底全系统流量，而物理出口路由则指向你的真实路由器网关。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: '桌面笔记本 Mihomo 防切换断网配置与 Windows 路由核对命令',
          code: `# 1. 在 Mihomo 配置中不要写死 interface-name，改用自动检测
# 删除 interface-name 行，改为：
auto-detect-interface: true
find-process-mode: strict

# 2. Windows PowerShell 排查默认 0.0.0.0 路由跃点冲突：
# route print -4 0.0.0.0`,
        },
      },
      {
        heading: '建立“一键断开重连服务 + 清除旧连接”习惯',
        paragraphs: [
          '如果因为刚切换完热点导致客户端内部持有的长连接池还挂在旧网卡 IP 上（表现为旧网页卡半分钟、新开连接其实通了），此时无需重启电脑，直接在代理客户端界面点击一次「关闭活跃连接 (Close All Connections)」或开关一下 TUN 按钮，内核立即销毁滞留 Socket 并用新物理网关重新握手。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '拔掉网线换连手机热点，显示已连互联网但浏览器与系统彻底断网，关掉代理软件才恢复。',
      diagnosis: [
        '打开正在使用的 Profile 或覆写 YAML，搜索 `interface-name`，将其注释掉并用 `auto-detect-interface: true` 替换。',
        '若打开过多个 VPN 或虚拟机软件（VMware / Docker NAT / Clash 多个版本残留），打开控制面板「网络连接」检查是否存在残留虚拟网卡占着极低跃点数。',
      ],
    },
    riskAndRollback: {
      riskNote: '若极少数同时插双网线的台式机确实需要指定特定副网卡出站，关闭 `auto-detect-interface` 并重新写死正确的物理网卡名称即可，但务必确认名称与系统网络连接一致。',
      rollbackSteps: [
        '在客户端关闭 TUN 模式切换回仅「系统代理」，确认当前物理 Wi-Fi 本身网络连通正常。',
        '打开命令行运行 `ipconfig /renew` 刷新新 Wi-Fi 分配的局域网 IP 与网关，再重新开启 TUN 模式。',
      ],
    },
    faqs: [
      {
        q: 'Clash Verge Rev 的“自动路由（auto-route）”和 auto-detect-interface 是一个意思吗？',
        a: '不是一回事。`auto-route` 控制 TUN 网卡自己向操作系统注入默认路由规则接管进来的流量；而 `auto-detect-interface` 控制代理内核在向外连机场节点时自动选中哪一块物理网卡把加密包发出去。',
      },
      {
        q: '为什么合盖一晚，打开以后老的 ChatGPT 或终端连接断掉半天才报错？',
        a: '休眠期间 TCP 连接保活失效但本机状态机还没察觉，必须等到写超时或服务端返回 RST。在配置里设置合理的 `keep-alive-interval` 或唤醒后一键关闭残留连接最省心。',
      },
    ],
    references: [
      { label: 'Microsoft Docs: Automatic Metric feature for IPv4 routes', url: 'https://learn.microsoft.com/en-us/troubleshoot/windows-server/networking/automatic-metric-for-ipv4-routes' },
      { label: 'Mihomo General auto-detect-interface 配置文档', url: 'https://wiki.metacubex.one/config/general/' },
    ],
    relatedSlugs: [
      'clash-verge-rev-service-mode-and-tun-setup',
      'wifi6-and-wifi7-roaming-dropouts-with-tun',
      'wintun-driver-corrupted-or-blue-screen-recovery',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'shandianshu'],
    diagramId: 'TK-SVG-07',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-083',
    slug: 'sing-box-clash-api-and-cache-file-persistence',
    shelf: 'C2',
    title: '让 sing-box 记住上次手动选中的节点：`experimental.cache_file` 持久化与策略保存配置',
    seoTitle: 'sing-box重启后记住节点选择配置：experimental.cache_file持久化指南',
    seoDescription: '详解sing-box中experimental.cache_file的store_selected、store_fakeip与cache_id用法，解决内核重启或设备重启后手动节点选择重置的问题。',
    primaryKeyword: 'sing-box重启后记住节点选择配置',
    searchIntent: '配置进阶 / sing-box',
    lead: '用惯了图形客户端的用户第一次手写纯 JSON 部署 `sing-box` 服务（比如在 Linux 网关或容器里挂着 MetacubeXD 面板）时，最容易困惑的一点是：昨晚明明在网页面板里把「AI 专属组」从自动测速切换到了美国原生节点，今天重启一下服务，它怎么又默默退回默认列表第一个节点了？原因很简单——sing-box 默认不会写磁盘缓存状态。',
    principleSummary: 'sing-box 把内核路由核心与状态持久化彻底解耦。除非你在顶层 `experimental` 对象中显式配置了 `cache_file` 并开启 `enabled: true` 与 `store_selected: true`，否则通过 Clash API 面板手动修改过的 `selector` 分组状态仅存在于内存中，进程一退出便随之销毁。同理，Fake-IP 历史域名映射和远程 `.srs` 规则集离线缓存也全靠这张 BoltDB（`cache.db`）磁盘文件托底。',
    sections: [
      {
        heading: '理解 cache_file 的三大状态保存能力',
        paragraphs: [
          '`store_selected`: 将面板里通过 Clash API 手动点击过的策略组（`selector`）节点选择状态持久化到磁盘，服务重启、路由器断电重新上线后自动还原你最后一次选定的落地线路。',
          '`store_fakeip` 与 `store_rdrc`: 分别用来持久化 Fake-IP 地址分配表（防止重启后客户端里缓存了昨天的 `198.18.0.x` IP 与新分配的域名张冠李戴）以及存储规则集下载缓存/拒绝 DNS 解析缓存（RDRC），大幅减少重新启动时的冷加载阻塞。',
        ],
      },
      {
        heading: '标准 experimental.cache_file + clash_api 生产级配置块',
        paragraphs: [
          '如果你在同一台主机上并行跑了多个 sing-box 配置实例或者想同时接入不同面板测试，建议加上独有的 `cache_id` 做命名空间区分，并确认 `path` 指向有写入权限的可写持久化目录（不要放到系统重启即清空的 `/tmp` 里）。',
        ],
        codeBlock: {
          lang: 'json',
          title: 'sing-box 1.11+ 状态持久化与控制面板完整配置片',
          code: `{
  "experimental": {
    "cache_file": {
      "enabled": true,
      "path": "/var/lib/sing-box/cache.db",
      "cache_id": "tiziku-gateway-main",
      "store_fakeip": true,
      "store_rdrc": true
    },
    "clash_api": {
      "external_controller": "127.0.0.1:9090",
      "secret": "replace-with-strong-local-token",
      "external_ui": "/var/lib/sing-box/ui"
    }
  }
}`,
        },
      },
      {
        heading: '避坑：store_selected 与 cache_id 迁移及文件损坏重置',
        paragraphs: [
          '注意当机场下发了新版节点列表并且更改了策略组名（`tag`）或删除了昨晚选中的那个老节点名时，sing-box 会自动安全回退到当前 `default` 默认节点而不至于崩溃。但如果遇到升级 sing-box 大版本后启动报错 `cache.db` 格式不兼容，无需改动核心逻辑，直接停掉服务删除旧 `cache.db` 文件重新生成一份全新空白状态库即可。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '配置了 cache_file，但重启 sing-box 依然报 permission denied 或节点选择没保存下来。',
      diagnosis: [
        '使用 systemd 运行时，检查 service 用户对 `/var/lib/sing-box/` 是否有真实读写权限，或直接使用 `StateDirectory=sing-box` 托管目录权限。',
        '确认你在 `clash_api` 里操作切换的策略组类型确实为 `selector`（只有 `selector` 需要人为记住选择，`urltest` 会按周期继续自动优选）。',
      ],
    },
    riskAndRollback: {
      riskNote: '在 OpenWrt 等采用低寿命 NAND Flash 闪存的嵌入式设备中，如果 `store_fakeip` 产生过于频繁的小额写入而未放进定期同步内存盘，长期可能加速闪存擦写损耗。',
      rollbackSteps: [
        '停用 sing-box 服务后删除损坏或陈旧的 `/var/lib/sing-box/cache.db`（`rm -f /var/lib/sing-box/cache.db`）。',
        '在配置 JSON 中临时把 `"enabled": false` 即可回归纯无状态模式验证其他模块稳定性。',
      ],
    },
    faqs: [
      {
        q: 'sing-box 1.11 以后的版本还要手动写 store_selected: true 吗？',
        a: '在 sing-box 新版本规范中，只要开启 `cache_file.enabled: true`，`selector` 选节点状态的记忆默认即可通过 Clash API 自动关联持久化；而 `store_fakeip` 与 `store_rdrc` 则按需显式声明开关，具体以你安装版本的 Schema 为准。',
      },
      {
        q: 'clash_api 的 external_controller 为什么推荐填 127.0.0.1:9090 而不是 0.0.0.0？',
        a: '填 `0.0.0.0` 会把代理节点切换与连接监控控制权暴露给整条局域网甚至公网主机；只要不加密码 (`secret`) 就会允许他人篡改节点。建议仅监听 `127.0.0.1` 或强校验 `secret` 后配合内网 SSH 隧道访问。',
      },
    ],
    references: [
      { label: 'sing-box Official Experimental Cache File Docs', url: 'https://sing-box.sagernet.org/configuration/experimental/cache-file/' },
      { label: 'sing-box Clash API Reference', url: 'https://sing-box.sagernet.org/configuration/experimental/clash-api/' },
    ],
    relatedSlugs: [
      'linux-sing-box-official-package-and-tun-config',
      'metacubexd-and-yacd-web-dashboard-local-usage',
      'openwrt-flash-wear-and-tmpfs-log-protection',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-09',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-084',
    slug: 'linux-tproxy-vs-tun-throughput-and-cpu-overhead',
    shelf: 'C2',
    title: 'Linux 网关选 TProxy 还是 TUN？用户态上下文切换损耗与千兆带宽实测剖析',
    seoTitle: 'Linux透明代理TProxy和TUN性能对比：软中断上下文切换与吞吐分析',
    seoDescription: '深入剖析Linux软路由旁路由架构中TProxy内核透明代理与TUN虚拟网卡的原理差别，通过CPU软中断与内存拷贝路径分析为何高负载下TProxy更省资源。',
    primaryKeyword: 'Linux透明代理TProxy和TUN性能对比',
    searchIntent: '架构对比 / Linux 性能',
    lead: '在 x86 软路由、ARM 开发板或 Linux 旁路由网关上部署透明代理时，架构派别常分成两路：一边力推开箱即用、配置极简的 `TUN` 模式；另一边则坚持配置 nftables 规则略显繁琐却追求极致的 `TProxy`。在百兆宽带下两者几乎感受不到区别，可一旦迈入千兆对称宽带或全屋 4K 下载场景，CPU 核心占用率却能拉出明显差距。',
    principleSummary: 'TUN 是三层虚拟网络设备接口：内核收到物理网卡数据包后，要先经过一遍内核协议栈路由判定，将其封装/拷贝到 `/dev/net/tun` 字符设备，唤醒用户态代理软件里的用户态 TCP/IP 协议栈（如 gVisor / lwIP）重新拆解重组出 Payload，再开出一条外发 Socket；来回多次拷贝与中断开销集中压在单核。而 TProxy 工作在四层内核原生 `nf_tproxy` 模块：由 Linux 内核自己完成原汁原味的 TCP 三次握手与滑动窗口缓存，仅把已经拆好的应用层字节流经由 Socket 直接递给代理进程，彻底免除了额外的虚拟网卡封包与用户态协议栈重算功耗。',
    sections: [
      {
        heading: '数据路径拆解：两次内核协议栈 vs 内核原生透明接管',
        paragraphs: [
          '当一台手机把数据包发到启用了 `TUN` 的旁路由时，数据包经历：`物理 NIC → Linux 内核 IP 路由 → TUN 虚拟网卡驱动 → 跨用户态读取 IP 原始帧 → 用户态 TCP 协议栈 (gVisor) 解析 → 代理封装 → 再次通过系统 Socket 写出`。若选用 `system` 栈可略微减轻用户态运算，但仍逃不开额外的虚拟网口环转与 IP 帧二次收发。',
          '反观 `TProxy`（Transparent Proxy）：nftables 规则直接在 `prerouting` 钩子里用 `tproxy to :7893 meta mark set 1` 拦截特定非直连流量，内核网络栈按真机地址响应握手并做好 BBR/CUBIC 拥塞平滑控制，用户态 `mihomo` 或 `sing-box` 进程压根不碰底层 IP 包头与分片细节，只从标准 TCP/UDP 套接字读出净数据。对于弱鸡单核 ARM（如双核 A53 路由器），TProxy 往往能在同样 CPU 占用下跑出比纯 gVisor TUN 高出一截的峰值吞吐。',
        ],
      },
      {
        heading: 'TUN 依然在桌面与跨平台领域占据统治地位的工程理由',
        paragraphs: [
          '尽管 TProxy 在纯 Linux 透明网关上极具性能优势，为什么 Windows、macOS 与大多数入门 OpenWrt 插件（如 HomeProxy 默认）依然更青睐 TUN？原因在于兼容性：Windows 根本没有 Linux netfilter TProxy 机制，只能在 Wintun 驱动上跑 TUN；而在 Linux 上手动折腾 nftables TProxy 如果忘了配置 `ip rule add fwmark 1 table 100` 和本机回环绕行防自环，整台软路由立刻断网。TUN 一键拉起路由表的低心智负担，使它成了通用端最安全的选择。',
        ],
        codeBlock: {
          lang: 'bash',
          title: 'Linux 上通过 iperf3 与 top 对比评估透明代理 CPU 软中断压力',
          code: `# 1. 在局域网旁路由终端开启CPU软中断(si)及用户态(us)与内核态(sy)观测
vmstat 1 10

# 2. 局域网压测吞吐对照命令（服务端/客户端替换真实测试IP）
iperf3 -c 192.168.10.2 -P 4 -t 20

# 3. 检查 Linux 内核 TProxy 模块加载状态
lsmod | grep -E "xt_TPROXY|nf_tproxy"`,
        },
      },
      {
        heading: '选型黄金法则：何时用 TProxy，何时用 TUN',
        paragraphs: [
          '桌面全平台终端（Windows/macOS/Android/iOS）：无条件优先 TUN（桌面端选 `mixed/system` 栈）。OpenWrt/Linux 专职旁路由且带有千兆宽带压测或低算力 ARM 处理器：强烈推荐采用支持原生 nftables TProxy 的方案（如 Nikki 或 sing-box TProxy 模式），并用 `geosite-cn` 提前在 nftables/IPSet 层绕过国内段，做到国内大流量不进用户态进程。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '开启 TProxy 后局域网电脑能上网，但旁路由宿主机自己运行 curl 或 apt 更新全超时。',
      diagnosis: [
        'TProxy 默认只拦截经过 `PREROUTING` 钩子的局域网转发流量，宿主机自身发出的包走 `OUTPUT` 链；需补全 `output` 链策略路由打标（`fwmark`）或让宿主机自身 CLI 走 `http_proxy` 本地端口。',
        '确认路由器没有打开内核 `rp_filter=1`（反向路径校验）导致非对称打标路由包被丢弃，通常旁路由场景下需将其设为 `0` 或 `2`。',
      ],
    },
    riskAndRollback: {
      riskNote: '编写 `nftables` TProxy 策略路由一旦缺少绕过内网保留地址（`192.168.0.0/16`）或自身局域网出口 IP 规则，会导致局域网管理面板甚至 SSH 连接被抓进代理黑洞，断联无法管理。',
      rollbackSteps: [
        '在旁路由控制台执行 `nft flush table inet mihomo`（替换为实际自定义表名）与 `ip rule del fwmark 1 table 100` 清空自定义透明规则。',
        '保留一份备用不带 TProxy 规则的原始 `/etc/nftables.conf`，出问题时立即覆写并 `systemctl restart nftables`。',
      ],
    },
    faqs: [
      {
        q: '如果开启了 TProxy，国内流量还要经过 Mihomo/sing-box 核心做判断吗？',
        a: '完全不需要。只要在 `nftables` 过滤阶段先行加载大陆常见 CIDR IPSet（或先经 Fake-IP 分离，仅把命中海外虚拟 IP 段 `198.18.0.0/16` 的包引流进 TProxy），纯国内下载就能留在内核转发层全速直通，几乎零 CPU 消耗。',
      },
      {
        q: 'Windows 下也有人说自己用了类似 TProxy 的工具，那是真的吗？',
        a: 'Windows 没有原生 Linux TProxy，某些进程注入工具依靠驱动级 WFP（Windows Filtering Platform）或 WinDivert 做进程截获实现类似效果（如 Netch / Proxifier），在机制和稳定性上依然不及 Wintun 驱动规范。',
      },
    ],
    references: [
      { label: 'Linux Kernel Official TPROXY Documentation', url: 'https://www.kernel.org/doc/html/latest/networking/tproxy.html' },
      { label: 'sing-box TProxy Inbound Reference', url: 'https://sing-box.sagernet.org/configuration/inbound/tproxy/' },
    ],
    relatedSlugs: [
      'tun-stack-system-vs-gvisor-vs-mixed-selection',
      'openwrt-nikki-mihomo-tproxy-new-generation',
      'linux-gateway-rp-filter-and-conntrack-tuning',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-11',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-085',
    slug: 'custom-dialer-proxy-chaining-landing-ip',
    shelf: 'C2',
    title: '用机场专线作前置、自建纯净 VPS 作落地：`dialer-proxy` / `detour` 链式代理防风控配置',
    seoTitle: 'Clash dialer-proxy机场前置自建落地：sing-box detour链式代理防风控',
    seoDescription: '详解如何通过Mihomo的dialer-proxy与sing-box的detour实现专线机场前置加速+自建独享静态家宽/VPS落地，彻底解决共享出口IP触发AI或流媒体风控问题。',
    primaryKeyword: 'Clash dialer-proxy机场前置自建落地',
    searchIntent: '高阶玩法 / 链式落地',
    lead: '用公用机场享受稳定的 IEPL/IPLC 跨境专线，却总在关键时刻碰壁：几百人共享的同一个香港或日本落地出口 IP，被 OpenAI / Claude 频繁弹人机验证甚至封号，或者部分海外银行干脆禁止已知机房广播 IP 登录。要想既有专线的低延迟不丢包，又拥有完全属于你一人的纯净独享静态住宅 IP，标准解法就是“机场前置 + 自建落地”的链式代理。',
    principleSummary: '链式代理把「跨境公网传输」和「目标站点出口身份」解耦成两跳：第一跳（Dialer / Detour 前置节点）选用优质机场的香港、日本或美国专线节点，专门负责跨越最拥堵的跨境骨干段；第二跳（落地节点）则是你自己租来的美国家宽或原生低风控小鸡 VPS，但你本机不去直连它，而是告诉代理内核：“拨号连这台落地 VPS 的底层 TCP/TLS 流，强制从机场前置节点隧道钻出去”。这样落地机享受到稳定专线通道，目标网站看到的也只有你独一无二的干净 IP。',
    sections: [
      {
        heading: '理解双跳延迟预算与协议轻量化取舍',
        paragraphs: [
          '采用两段加密套娃后，总延迟约为「本机→机场专线入口→机场出口→自建落地机→目标服务器」。为了不白白浪费延时会，遵循地理位置“顺路就近”原则：如果你想落到美国原生纯净家宽上，第一跳前置机场节点最好选与该机房跨海最稳的日本东京、新加坡或洛杉矶节点，切忌选一个欧洲机场节点绕地球一圈再连回美国落地机。',
          '其次，由于第一跳机场专线本身已经完成了可靠加密传输，第二跳落地的加密没必要叠床架屋（例如把第一跳连 Hysteria2 里面再包一层厚重的 Xray 传输很容易触发 MTU 分片丢包）。落地上推荐极简轻量的 Shadowsocks-2022 或 TLS 轻量配置即可。',
        ],
      },
      {
        heading: 'Mihomo (dialer-proxy) 与 sing-box (detour) 双端实战写法',
        paragraphs: [
          '在 Mihomo 内核里字段名为 `dialer-proxy`，它既可以写死成某一个机场节点名，也可以巧妙地填入一个 `url-test` 自动测速策略组名称（例如 `"前置专线组"`），让前置通道坏掉一个节点时自动切换备线而不影响落地 IP。而在 sing-box 中对应字段为 `"detour"`，直接填前置 outbound 的 `tag` 即可。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo dialer-proxy（顶部）与 sing-box detour（底部对照）',
          code: `# === Mihomo YAML 链式落地片段 ===
proxies:
  - name: "My-Clean-US-Landing"
    type: socks5 # 亦可换成 ss / vless 等
    server: 203.0.113.88
    port: 10800
    username: landing_user
    password: strong_password
    dialer-proxy: "🚀 机场前置选择组"

# === sing-box JSON 等价 detour 写法说明 ===
# {
#   "type": "vless",
#   "tag": "My-Clean-US-Landing",
#   "server": "203.0.113.88",
#   "detour": "airport-selector-group"
# }`,
        },
      },
      {
        heading: '务必保护落地节点自身加密与防中转嗅探',
        paragraphs: [
          '虽然机场前置承担着过境传输，但从机场节点出口再到你落地 VPS 这一段属于境外公网明文互联（尤其是假如你为了图省事在落地机上裸跑无 TLS/无加密的普通 SOCKS5）。切忌在落地端使用无加密裸奔 SOCKS5！否则你的所有敏感请求会在机场出口服务器上完全明文裸露。落地端至少要跑强加密 AEAD（如 SS-2022）或带完整 TLS 验证的 VLESS/Trojan，保障端到端机密性让中间前置方无从窥探内层载荷。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '配置了 dialer-proxy 后连接瞬间报错 dialing timeout 或 loop detected。',
      diagnosis: [
        '严禁将 `dialer-proxy` 指回包含落地节点自己的策略组，否则内核会陷入 A 连 A 的死循环报错！前置组里只能包含纯净的机场直连节点。',
        '检查落地机防火墙端口是否对机场出口 IP 放行；同时尽量用落地机真实公网 IP 而非套了 Cloudflare CDN 的域名做落地地址，避免双重 CDN 握手冲突。',
      ],
    },
    riskAndRollback: {
      riskNote: '如果落地机采用无认证或未加密裸 SOCKS5/HTTP，不但容易被公网扫描盗刷 VPS 流量，还会在机场出口侧暴露真实访问数据；务必配强密钥 + 防火墙限制或加密隧道。',
      rollbackSteps: [
        '在策略组中把 AI 与流媒体规则暂时改回直指普通机场自带的高级原生节点，保障即时业务可用。',
        '单独使用本地终端测试直接访问落地机节点端口（不挂 dialer-proxy），快速定位究竟是前置不通还是落地机挂了。',
      ],
    },
    faqs: [
      {
        q: '走一次前置机场再走落地机，会消耗双倍的机场套餐流量吗？',
        a: '在机场计费面板里只会计算一次，因为穿过机场出站并到达你落地机的真实传输包长就是实际消耗体积，不会变双倍；但记得看前置节点的倍率（如 `1x` 还是 `2x`）正常计入扣费。',
      },
      {
        q: '用 Sub-Store 可以自动给整组订阅挂上 dialer-proxy 吗？',
        a: '可以，Sub-Store 提供了便捷的「前置代理」脚本操作节点属性，一行操作就能把你自建的一批落地节点统一打上 `dialer-proxy: 前置组` 输出现成订阅。',
      },
    ],
    references: [
      { label: 'Mihomo dialer-proxy 官方文档', url: 'https://wiki.metacubex.one/config/proxies/#dialer-proxy' },
      { label: 'sing-box Outbound Detour Dial Fields', url: 'https://sing-box.sagernet.org/configuration/shared/dial/#detour' },
    ],
    relatedSlugs: [
      'native-ip-vs-broadcast-ip-for-ai-and-streaming',
      'sub-store-docker-self-hosted-subscription-manager',
      'multi-hop-relay-chain-latency-budget-model',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-10',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-086',
    slug: 'sub-converter-security-risk-and-local-binary-deployment',
    shelf: 'C2',
    title: '别再把机场订阅贴进陌生公网转换网站！Subconverter 本地化部署与敏感参数脱敏规范',
    seoTitle: '公网订阅转换泄露风险与本地部署：Subconverter安全实践指南',
    seoDescription: '揭示把付费机场订阅URL粘贴到陌生公网在线转换网站带来的Token泄露与盗刷流量风险，提供127.0.0.1本地Docker/CLI转换与脱敏规范。',
    primaryKeyword: '公网订阅转换泄露风险与本地部署',
    searchIntent: '隐私安全 / 订阅工具',
    lead: '买了一家只提供 Clash 链接的机场，却想导进 Shadowrocket 或 sing-box，很多人随手在搜索引擎点开一个免费“在线订阅转换”网站，直接把带着自己专属 Token 的真实机场订阅 URL 贴进输入框点生成——殊不知，这一秒你的机场账号订阅凭证就已经明文躺在了别人陌生后端服务器的访问日志甚至数据库里。',
    principleSummary: '机场订阅链接并不是无害网址，它通常包含与账号绑定的随机 UUID/Token 鉴权密钥（谁拿到这条链接就能免密码下载你的全部节点密码和服务器端口）。公共第三方在线转换后台为了拉取节点列表再重新编译，必须在服务器端主动 HTTP 请求你的完整订阅链接：一旦站长记录请求日志或遭遇注入漏洞，攻击者就可以直接白嫖你的全额流量、重置限额甚至封禁你的账号。',
    sections: [
      {
        heading: '现代生态下“能原生就别转换”的优先级法则',
        paragraphs: [
          '其实到了 2027 年，绝大多数主流核心机场和客户端已经大幅减少对第三方老旧 Subconverter 的强依赖：像环球梯、闪跃等提供原厂适配面板链接，或者直接在 Clash Verge / Karing / Shadowrocket 中导入通用节点集合。如果只是微调几条个人规则或屏蔽高倍率节点，客户端自带的「脚本覆写 (Merge/JS Override)」在纯本地完成转换，零网络外泄风险。',
          '只有在确有必要将格式（如单链接转特定客户端模板）重构时，才应该在自己受控的本机环境（`127.0.0.1`）拉起开源后端工具（如 Docker 版 Sub-Store 或本地二进制 `subconverter`），转换完成后立刻导出静态本地配置或自托管，绝不把明文付费订阅暴露在公共互联网域名下。',
        ],
      },
      {
        heading: '纯本地 127.0.0.1 部署 Subconverter 安全测试示范',
        paragraphs: [
          '通过 Docker 把监听地址死死限制在 `127.0.0.1:25500` 环回网卡上运行转换服务，保证同一局域网和公网均无法探测该端口；生成完目标配置文件保存下来后随时可随用随停。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '仅限本机 127.0.0.1 监听运行本地订阅转换器',
          code: `# 仅绑定 127.0.0.1 环回端口，防止外部网络扫到转换后端
docker run -d --name local-subconv --restart=unless-stopped \
  -p 127.0.0.1:25500:25500 \
  tindy2013/subconverter:latest

# 验证服务健康状态（注意提问时不要把真实 Token 打印在历史记录中）
curl -fsS http://127.0.0.1:25500/version`,
        },
      },
      {
        heading: '如何排查订阅是不是已经被别人盗刷，以及分享报错前的脱敏规范',
        paragraphs: [
          '平时在论坛、GitHub Issue 或向朋友求助排查订阅报错时，截图和复制 URL 之前务必把链接里的 `token=`、`sub=` 后端长串字符、以及 YAML 节点里的 `uuid:`、`password:`、`server:` 字段全部替换为 `***REDACTED***`。一旦怀疑曾粘贴进可疑网站且看到机场后台流量异常非本人消费暴涨，请立即前往机场官网「重置订阅链接 (Reset Subscription URL)」使旧链接瞬间作废，同时修改官网登录密码。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '自己本地跑起了订阅转换，但提示拉取原订阅超时或 SSL 证书错误。',
      diagnosis: [
        '如果机场订阅面板本身需要经过特定线路才能拉取，给 `subconverter` 容器配置本机代理变量或先用浏览器下载原订阅文件转成纯本地文件路径进行转换。',
        '若本地 `subconverter` 对新型协议（如 VLESS Reality / Hysteria2 / AnyTLS）支持滞后导致节点丢失，请立即淘汰老版内核转换，改用原生支持新协议的 `Sub-Store` 或直接更新机场原生订阅。',
      ],
    },
    riskAndRollback: {
      riskNote: '老旧 Subconverter 模板如果长时间无人维护，往往缺失最新协议（如 Reality `short-id`、Hysteria2 带宽、AnyTLS 等字段）并在生成时默默丢弃大量节点字段导致节点连不上。',
      rollbackSteps: [
        '停掉并移除本地测试容器：`docker rm -f local-subconv`。',
        '若发现任何第三方转换疑似引起账户流量偷跑，立刻前往购买机场的官网用户中心点击「重置订阅链接」并重新导入客户端。',
      ],
    },
    faqs: [
      {
        q: '如果我把自建的 Sub-Store 部署在公共 VPS 上方便手机更新，是不是也会泄露？',
        a: '如果你部署在自己租的独立公网 VPS 上，一定要开启强密码路径认证或通过 Cloudflare Zero Trust / Tailscale 内网访问，绝不能裸跑一个无鉴权链接放在公网上，否则同样会被恶意爬虫扫到端点并读取明文订阅。',
      },
      {
        q: '机场官网自带的“复制 Clash 订阅 / 复制小火箭订阅”安全吗？',
        a: '只要是在官网真实域名（对照防钓鱼镜像验证过）直接生成的原生订阅链接，它直接在官网后端下发且直达你本机客户端，不经手任何第四方中转服务器，是相对最干净规范的官方渠道。',
      },
    ],
    references: [
      { label: 'Sub-Store 自托管与访问控制安全文档', url: 'https://sub-store.vercel.app/' },
      { label: 'tindy2013/subconverter 官方开源仓库', url: 'https://github.com/tindy2013/subconverter' },
    ],
    relatedSlugs: [
      'sub-store-docker-self-hosted-subscription-manager',
      'subscription-token-leakage-emergency-playbook',
      'verify-official-mirror-and-anti-phishing-aff',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-10',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-087',
    slug: 'vless-reality-handshake-and-dest-selection-rules',
    shelf: 'C3',
    title: 'VLESS + Reality 为什么不用自己买域名证书也能抗主动探测？握手机制与 `serverNames` 选型铁律',
    seoTitle: 'VLESS Reality原理与伪装域名选择：XTLS官方规则与RealiTLScanner实战',
    seoDescription: '深度剖析VLESS+Reality无需自购域名TLS证书即可抵抗主动探测的密码学原理，详解dest与serverNames选型铁律（TLS1.3+H2同区低延迟）及实测命令。',
    primaryKeyword: 'VLESS Reality原理与伪装域名选择',
    searchIntent: '协议原理 / 深度学习',
    lead: '传统 TLS 代理一直有个绕不过的宿命：你得先自己买域名、挂靠 Nginx 套上免费或付费 TLS 证书伪装网站；即使这么做，防火墙依然能通过证书链特征、静态网页指纹和 TLS-in-TLS 嵌套异常盯上你。直到 `XTLS Reality` 出现——服务端连域名和证书都不用买，直接实时“借用”全球顶尖合规大站的真实握手签名去回应审查者。',
    principleSummary: 'Reality 利用客户端与服务端共享的 X25519 公私钥派生临时会话秘钥，把不可察觉的鉴权标记隐蔽地塞进标准 TLS 1.3 `ClientHello` 的 `SessionId` 字段中。当合法用户连接时，服务端解密识别并完成加密代理；一旦遭遇未知爬虫或防火墙的「主动探测」，服务端便充当透明 TCP 转发器，将探测包的 `ClientHello` 原封不动透传到指定的真实海外大站（`dest`）——探测方收到的证书、ALPN、指纹与响应时间完全出自正规大厂之手，无懈可击。',
    sections: [
      {
        heading: '密码学鉴权与无损 Fallback 回落机理拆解',
        paragraphs: [
          '在标准 TLS 1.3 握手前夕，真实浏览器发出的 `ClientHello` 带有用于兼容老协议的 `SessionId` 32 字节字段。Reality 客户端用提前写好的服务端 `PublicKey` 和本机临时密钥计算共享对称秘钥，加密当前时间戳、客户端版本号与 `ShortId` 并填满这 32 字节区域。整个握手包从外观上看就是一个再普通不过的 Chrome/Edge 访问苹果或微软官网的 TLS 1.3 握手包。',
          '当外部主动探测设备伪装正常访客向你服务器 443 端口发送普通请求时，由于它解不开这 32 字节校验，服务端直接把数据无缝转发给后端真实 `dest` 站点；在侦察者视角中，你的服务器就像一条完全透明的合法反向代理，证书是真的、网站页面也是真的，根本抓不到把柄。',
        ],
      },
      {
        heading: '目标伪装站 `dest` / `serverNames` 选型的五大铁律',
        paragraphs: [
          '不是随便写个 `www.google.com` 或国内外随意一个域名就叫会用 Reality。选错目标站点会立刻让伪装露馅，甚至引发高频断流。根据 XTLS 官方规定，挑选的 `dest` 站点必须同时满足严苛的硬件网络与协议条件。',
        ],
        bullets: [
          '必须强制支持 **TLS 1.3** 且完整协商 **HTTP/2 (`h2`)**，不可降级回 TLS 1.2 或仅支持 HTTP/1.1。',
          '绝不能指向已被阻断、国内直连会超时，或者使用了泛播导致跨洲往返延迟过高的站点（优先找跟 VPS 同一大洲甚至同一机房 ASN 相近的大型科技企业或软件镜像域名）。',
          '严禁指向自己同 IP 的其它服务器造成自环（Loop）或者指向大流量 CDN 导致对方将你 VPS IP 误判成恶意 DDoS 攻击源而封禁 IP。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '用 curl 与 openssl 验证目标域名是否符合 Reality TLS1.3+H2 前置条件',
          code: `# 1. 测试目标域名是否正常协商 TLSv1.3 与 h2 ALPN
curl -Ivs --tlsv1.3 --http2 https://www.apple.com 2>&1 | grep -E "SSL connection|ALPN|server certificate"

# 2. 使用 openssl 快速查验支持 TLS 1.3 与 X25519 密钥协商
openssl s_client -connect www.apple.com:443 -tls1_3 -alpn h2 </dev/null 2>&1 | grep -E "Protocol|Cipher|ALPN"`,
        },
      },
      {
        heading: '机场用户需要关注 Reality 节点的哪些关键字段？',
        paragraphs: [
          '在使用已配备 Reality 协议的机场（如闪跃等主流多协议集群或自建补充）时，用户一般无需手动配 `dest`，只需要确认客户端支持并正确写入了订阅下发的 `flow: xtls-rprx-vision`、`fingerprint` (uTLS 客户端拟态，如 `chrome`)、`public-key`（服务端 X25519 公钥，切忌泄漏或写错位）以及 `short-id`。',
        ],
      },
    ],
    troubleshooting: {
      symptom: 'Reality 节点配置导入后完全连不上，服务端或客户端日志出现 TLS handshake timeout 或 EOF。',
      diagnosis: [
        '逐字检查客户端内的 `public-key`（Base64 编码）和 `short-id`（偶数位十六进制如 `0123abcd`）是否被旧版订阅转换工具截断或丢失。',
        '若为自建节点，检查你服务器上填写的 `dest` 网站是不是从你那台 VPS 上去 ping 延迟极高甚至已被目标站拉黑禁止连接。',
      ],
    },
    riskAndRollback: {
      riskNote: '切忌在多台不同机器或者公开教程里原封不动照抄“某著名游戏站或测速域名”当伪装站——同一目标域名被百万台 VPS 集体当作 Fallback 跳板集中请求时，不仅容易在运营商指纹库里形成畸形统计分布，还可能引来目标站拉黑你的服务器 IP。',
      rollbackSteps: [
        '若发现原有 `serverNames` 目标网站停服或升级改版禁用 TLS 1.3，临时切换同区域同 ASN 下另一个满足 `TLS1.3+H2` 的非 CDN 站点域名重新生成配置。',
        '对于不支持 Reality 协议的老旧路由器或旧核心客户端，通过策略组临时退回到兼容性好的 Trojan+TLS 或 VLESS+XHTTP 备用节点保障不断网。',
      ],
    },
    faqs: [
      {
        q: '我用 Reality 伪装成了某某大型官网域名，对方网站服务器会收到我的真实隐私数据吗？',
        a: '不会。只有当“非授权探测者”连接你的 VPS 时，握手包才被回落透传给目标官网；所有你本人正常发出的授权代理流量都在你的 VPS 内部用共享加密公钥提前拦截解密，绝对不会送给伪装官网。',
      },
      {
        q: '为什么说 Reality 最好一定要和 `xtls-rprx-vision` 搭配，而不要再配什么 WebSocket 或 gRPC？',
        a: '因为 Reality 旨在彻底模拟原生 HTTPS over TCP/H2 的外层真实流量特性，配合 Vision 流控直接消除了嵌套 TLS 特征；强行再加 WS 或 gRPC 层反而画蛇添足制造了二次握手结构异常。',
      },
    ],
    references: [
      { label: 'XTLS Official REALITY Design & Spec (GitHub)', url: 'https://github.com/XTLS/REALITY' },
      { label: 'Project X (Xray-core) Reality 配置说明文档', url: 'https://xtls.github.io/config/transports/reality.html' },
    ],
    relatedSlugs: [
      'vless-vision-flow-and-tls-in-tls-mitigation',
      'reality-spiderx-and-shortid-misconfiguration-fix',
      'utls-clienthello-fingerprint-mimicry-explained',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'yunjixiexian'],
    diagramId: 'TK-SVG-13',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-088',
    slug: 'vless-vision-flow-and-tls-in-tls-mitigation',
    shelf: 'C3',
    title: '为什么旧版 VLESS+TLS 容易被识别出“套娃特征”？XTLS Vision 流控消除 TLS-in-TLS 揭秘',
    seoTitle: 'XTLS Vision消除TLS套TLS特征原理：flow xtls-rprx-vision兼容对照',
    seoDescription: '深入解释TLS-in-TLS代理数据包长度指纹暴露机制，剖析XTLS Vision流控如何通过首包填充与识别内层TLS自动转为直接零拷贝转发消除特征。',
    primaryKeyword: 'XTLS Vision消除TLS套TLS特征原理',
    searchIntent: '协议原理 / 抗特征检测',
    lead: '早期的 VLESS + TLS、Trojan 或者 VMess + TLS 在原理上都能加密通信，但到了严苛网络审计面前，它们都在犯同一个无法靠加强外层密码学解决的暴露弱点——“TLS 套 TLS（TLS-in-TLS）”。当你用浏览器访问一个 HTTPS 网站时，内层的加密握手竟然被外层的 TLS 隧道再次加密包装发送，在网络流分析仪的包长序列图眼里，这种“双重握手指纹”就像夜晚打开了双闪灯一样刺眼。',
    principleSummary: '当用户在代理隧道里面访问 HTTPS 站点时，内层 TLS ClientHello 与 ServerHello 会在最初 3–5 个数据包内呈现高度规律的包长大小与往返间隔（500B→1500B→双向小确认），紧接着一旦内层 TLS 加密完成进入传输阶段，外层代理还要再给已经高度乱序加密过的内层包做一次加密，既暴露包长规律又浪费服务端双倍算力。`xtls-rprx-vision` 在握手伊始对内层特征帧进行随机化长度 Padding 填充抹除包长规律，并在探测到内层 TLS Application Data 开始后彻底撤销外层二次加解密，切换成直通转发（Direct Copy）。',
    sections: [
      {
        heading: 'DPI 如何不解密就能抓出 TLS-in-TLS 套娃特征',
        paragraphs: [
          '审查设备根本不需要破译 AES 密文内容，只需要统计连续几个数据包的「字节长度（Packet Length）」、「方向交替（Upstream vs Downstream）」与「时间间隔」。正常直连浏览器向一个 Web 服务器发起 HTTPS 请求时，只在连接极早期出现一次标准尺寸的 ClientHello；而打开了一个代理长连接之后，每当你在浏览器里开新网页，一条外层已经建立很久的稳定长链接内部会凭空再次规律性地爆发一小波“标准握手大小”的加密包。',
          '这种周期性重复在已加密隧道内反复出现的内层 TLS 握手序列，就是学术界论文曾反复探讨的「Nested TLS Fingerprint（嵌套 TLS 指纹）」。一旦特征命中率达标，连接就极易被干扰或重置。',
        ],
      },
      {
        heading: 'XTLS Vision 的“先填充打散、后直接透传”两段式解法',
        paragraphs: [
          '启用 `flow: xtls-rprx-vision` 后，客户端与服务端同时对这股数据流执行两步精确拦截处理。第一阶段（针对最初的握手中转包）：Vision 会自动识别出内层包含 TLS 握手信息（如 `0x16 0x03` 特征头），强制把这几个关键小包拆包或注入随机 Padding，彻底搅乱外层看到的发包体积分布规律。',
          '第二阶段：当 Vision 双方检测到内层流量已经跨过了握手认证期，进入到纯加密的 `Application Data (0x17 0x03)` 应用传输段，而且确认内层本身用的是受信任的安全加密传输（如 TLS 1.3）时，双方干脆果断退出外层对内部数据的二次封包加密，直接通过底层 TCP 套接字零拷贝（Zero-Copy）转发已加密数据——既抹掉了长稳流量的嵌套畸变，又节省了一半加解密 CPU 资源。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Vision 流控在 Mihomo (上) 与 sing-box (下) 中的严格对应字段',
          code: `# 1. Mihomo YAML 节点写法
- name: "Node-Vision-Reality"
  type: vless
  server: example.com
  port: 443
  uuid: 00000000-0000-0000-0000-000000000000
  network: tcp
  tls: true
  udp: true
  flow: xtls-rprx-vision
  client-fingerprint: chrome

# 2. sing-box JSON 对应的必要字段提示
# "flow": "xtls-rprx-vision"  (仅适用于 transport 未开启 ws/grpc/xhttp 的裸 TCP + TLS/Reality)`,
        },
      },
      {
        heading: '严格前提：Vision 只工作在纯粹 TCP + TLS/Reality 裸通道之上',
        paragraphs: [
          '不少新手配配置最常踩的一坑就是：既开启了 `network: ws` 或 `grpc` 走 CDN，又给节点强行塞进一句 `flow: xtls-rprx-vision`。这种互斥组合会直接触发客户端配置解析报错甚至启动内核失败。Vision 需要接管底层原生流控制权，必须确保传输层是单纯 TCP（无 WS/gRPC/SplitHTTP 中间套壳），外层配合普通标准 TLS 1.3 或 Reality 才是正统完整形态。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '节点填了 xtls-rprx-vision 后客户端日志报错 vision only supports tcp + tls/reality 或连接立刻重置。',
      diagnosis: [
        '检查节点配置中的 `network` / `transport` 字段是否错误写成了 `ws`、`httpupgrade` 或 `grpc`，有中转传输协议时必须清空 `flow` 字段。',
        '若内核版本过旧（如使用已停更的老版 Clash 原版），是不认识 `xtls-rprx-vision` 的，需升级至 Mihomo 1.18+ / sing-box 1.10+ / Xray-core 最新版。',
      ],
    },
    riskAndRollback: {
      riskNote: '若机场订阅本身节点使用的是 VMess 协议、Trojan 协议或已经过了 Cloudflare CDN 的 VLESS+WS，强行通过重写脚本给所有节点追加 `flow: xtls-rprx-vision` 会让这批节点集体报格式错误停摆。',
      rollbackSteps: [
        '使用订阅 Override 注入脚本时，增加严谨前置条件判断：`if (proxy.type === "vless" && proxy.network === "tcp" && proxy.tls)` 才允许保留或修正 Vision 流控。',
        '发现某旧终端无法兼容导致无法加载配置，将该条节点的 `flow` 删除留空降级回兼容基础 TLS 模式排查连通性。',
      ],
    },
    faqs: [
      {
        q: '如果我在 Vision 隧道里访问一个完全没有 TLS 的明文 HTTP 站点，Vision 也会跳过外层加密直接明文转发吗？',
        a: '绝对不会！Vision 只在精确确认内层流量本身是完整可靠的 TLS 1.3 加密会话后才退出外层二次加解密（即退出“套娃”）；一旦发现内层是明文 HTTP 或非 TLS 流量，外层加密依然全程严密保护，绝不裸奔泄露。',
      },
      {
        q: '现在主流多协议机场节点里，看见名称标注 Vision 或 Reality 的节点优先度如何？',
        a: '在支持 TCP 裸连直通的场景下，VLESS + Vision + Reality 组合依然属于高隐蔽与低 CPU 开销兼备的主力一线协议之一；若是走机场的 IEPL/IPLC 专线隧道，专线节点往往采用更轻量的 SS-2022 或 Trojan 以追求吞吐。',
      },
    ],
    references: [
      { label: 'XTLS Vision Official Spec (GitHub)', url: 'https://github.com/XTLS/Xray-core/discussions/1295' },
      { label: 'Mihomo VLESS Proxy Spec (flow)', url: 'https://wiki.metacubex.one/config/proxies/vless/' },
    ],
    relatedSlugs: [
      'vless-reality-handshake-and-dest-selection-rules',
      'anytls-vs-vless-vision-architecture-tradeoffs',
      'xray-core-vs-mihomo-vs-sing-box-core-comparison',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-15',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-089',
    slug: 'vmess-deprecation-trend-and-time-sync-pitfall',
    shelf: 'C3',
    title: '2027 还要用 VMess 吗？AEAD 演进、高延迟环境时钟偏差 (±90s) 断流排查与迁移建议',
    seoTitle: 'VMess时间不同步断流与AEAD迁移：2027年VMess协议排障与取舍指南',
    seoDescription: '分析2027年为何不再优先推荐裸跑VMess，解读禁用alterId旧MD5鉴权转向AEAD加密及系统时间偏差超过90秒导致节点全红断流的底层机理与NTP修复命令。',
    primaryKeyword: 'VMess时间不同步断流与AEAD迁移',
    searchIntent: '协议评估 / 排障',
    lead: '“为什么同一条订阅，放在室友电脑上好好的，放到我刚重装完系统的旧台式机或者双系统电脑上，整组 VMess 节点全红超时、测速全部 `-1`？”——这是跨代理社区高频榜首的玄学故障。其实这跟机场节点是否宕机毫无关系，真正掐死你连接的，正是计算机主板右下角快了两分钟的系统时钟。',
    principleSummary: 'VMess（以及后继的 Shadowsocks-2022）为了防止攻击者把昨天捕获到的老旧合法加密数据原封不动重放给服务端（重放攻击 / Replay Attack），在协议请求头里内嵌了一个以当前 UTC 秒数为基准的动态时间戳校验密钥；服务端只承认客户端与自己系统时间差距在 **±90 秒**（SS-2022 更严，部分版本在 ±30 秒）以内的握手。任何超出范围的时间漂移都会让服务端直接丢弃鉴权包并无声静音超时，且早年基于 MD5 头加密且设置 `alterId > 0` 的旧 VMess 已被彻底废除。',
    sections: [
      {
        heading: '从 `alterId` 淘汰到强制 AEAD，为什么 2027 年新增部署不再首选 VMess',
        paragraphs: [
          '在早期 `alterId` 时代，VMess 使用基于系统时间与 MD5 认证的头部结构，后续安全研究发现其老式头部认证可被主动重放甚至长包特征精确统计识别。因此 V2Fly 社区早已强制全面启用 `VMess AEAD` 头部认证（必须严格将客户端及面板中的 `alterId` 设为 `0`）。',
          '然而即便彻底过渡到了 AEAD，VMess 相比于后辈 `VLESS` 依然背负着复杂的协议历史包袱：每次连接必须额外传输固定格式的元数据冗余，高并发下 CPU 开销高于 VLESS，且本身不提供任何类似 Reality 的外层 TLS 反探测借壳能力（除非再套 TLS/WS 走 CDN）。如今在机场生态里，它主要作为兼容早期老旧节点或旧路由固件的后备兼容项存在。',
        ],
      },
      {
        heading: '±90 秒时间窗锁死故障及全平台一键校时修复',
        paragraphs: [
          '常见引发时间漂移的两大高频人群是：第一，在同一台笔记本装了 Windows 与 Linux 双系统（Windows 默认把主板 CMOS 时间当本地东八区时间，Linux 则默认当 UTC，两者互相覆盖立刻差出 8 小时）；第二，虚拟机休眠挂起唤醒后未自动同步 NTP 时钟，或台式机主板纽扣电池没电。修复方案非常简单：切齐标准 NTP 校时。',
        ],
        codeBlock: {
          lang: 'bash',
          title: 'Linux / macOS / Windows 排查系统 UTC 时间同步修复指令',
          code: `# 1. Linux (systemd) 检查时钟是否完成 NTP 同步
timedatectl status
sudo timedatectl set-ntp true

# 2. Windows 管理员 PowerShell 强制重新向时间服务器校时
w32tm /resync /force

# 3. 确认当前真实 UTC 戳（与标准权威时间比对不可相差超 30 秒）
date -u`,
        },
      },
      {
        heading: '老节点迁移与双协议共存策略',
        paragraphs: [
          '如果你手上还有历史遗留的只能运行 VMess+WS+TLS 过 Cloudflare CDN 的老节点，务必确保客户端订阅中没有强行写入 `alterId: 64` 这种早已过时且容易触发节点拒绝响应的老配置（确保归零 `alterId: 0`）。而面向全新架构挑选机场或搭建中转时，建议逐步向 `VLESS+Reality / XHTTP`、`Trojan` 或 `SS-2022` 平滑迁移。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '电脑提示所有节点均超时，换手机同一网络立刻秒连，查看客户端日志频现 invalid user 或 EOF。',
      diagnosis: [
        '优先核对电脑右下角时钟和北京时间网站相比是不是误差了 2 分钟以上甚至错过了日期（或时区设定为非东八区且关闭了自动同步）。',
        '若使用手改节点 JSON/YAML，检查配置内的 `alterId` 是否非 `0`，强制修改为 `0` 后重载配置测试。',
      ],
    },
    riskAndRollback: {
      riskNote: '若强行要求某运行极老旧版本 V2Ray 4.x 核心的古董服务器端关闭兼容性支持开启纯 AEAD，可能让仅支持非 AEAD 认证的老版本客户端无法接入。',
      rollbackSteps: [
        '若是双系统时间抢写引发，在 Windows 注册表设置 `RealTimeIsUniversal=1` 或在 Linux 执行 `timedatectl set-local-rtc 1` 统一标准后重启。',
        '客户端节点临时切往同一家机场下发的 Trojan 或 ShadowSocks 节点验证本机网络通路无误，彻底隔离协议侧原因。',
      ],
    },
    faqs: [
      {
        q: '我在路由器 OpenWrt 里用 VMess 或 SS-2022，重启路由器总是全节点报错连不上怎么破？',
        a: '家用路由器大多没有主板纽扣电池，每次拔电重启系统时间都会倒退回固件出厂编译日期，在还没有连上代理时如果先启动代理核心就必卡时间校验。只需提前在系统启动项确保直连国内 `ntp.aliyun.com` 自动同步完系统时间再拉起节点连接。',
      },
      {
        q: '同样是 0 alterId，VMess AEAD 在纯专线机场上还能安全用吗？',
        a: '可以继续使用。在端到端本身已经过 IEPL/IPLC 二层内网专线或安全传输加密的环境里，VMess AEAD 本身加密强度依然可靠，只是没有必要在全新架构部署中作为首选推荐。',
      },
    ],
    references: [
      { label: 'V2Fly Official VMess AEAD Specification', url: 'https://www.v2fly.org/developer/protocols/vmess.html' },
      { label: 'Project X VMess AEAD 升级迁移说明', url: 'https://xtls.github.io/config/outbounds/vmess.html' },
    ],
    relatedSlugs: [
      'shadowsocks-2022-blake3-replay-protection',
      'ss-2022-clock-skew-and-aes-vs-chacha20-arm',
      'trojan-protocol-simplicity-and-hardware-efficiency',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'sujie'],
    diagramId: 'TK-SVG-18',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-090',
    slug: 'trojan-protocol-simplicity-and-hardware-efficiency',
    shelf: 'C3',
    title: '为什么部分专线机场至今保留 Trojan？从 TLS 伪装开销、MIPS 路由器性能与生态兼容说起',
    seoTitle: '专线机场用Trojan还是VLESS好：Trojan协议轻量开销与MIPS硬件兼容性',
    seoDescription: '分析为什么部分专线机场（如极连云等节点）至今保留Trojan协议：从简单首包鉴权格式、极低软路由CPU开销及全客户端生态零障碍兼容三大维度对比。',
    primaryKeyword: '专线机场用Trojan还是VLESS好',
    searchIntent: '协议选型 / 专线场景',
    lead: '新协议层出不穷，XHTTP、Reality、AnyTLS 轮番刷屏，但当你打开一批专注于专线稳定性的老牌或高性价比机场（例如榜单中的极连云等服务）的节点面板时，依然会看到清一色的 `Trojan` 身影。这并非运营方懒得升级，而是在特定线路结构与用户跨端兼容性要求下，Trojan 至今仍具备不可轻易替代的工程算账优势。',
    principleSummary: 'Trojan 协议本身的协议头轻到几乎可以忽略不计：它直接依赖外层标准 TLS（甚至在纯专线内部直接由隧道承载）建立信道，并在数据流最开始发送一段固定 56 字节十六进制密码 SHA-224 哈希 + CRLF + SOCKS5 风格的 ATYP 目标地址后，便直接变成纯流式透明搬运工。没有内部复杂对称加解密层（外层 TLS 已经做完加密，内层省去冗余 AEAD），既免除了旧款路由器硬件双层算力抖动，又能无缝跑在从 5 年前老 iOS 小火箭到全新 sing-box 的每一款软件上。',
    sections: [
      {
        heading: '零冗余内层加密：为什么专线内部跑 Trojan 格外轻快',
        paragraphs: [
          '当传输路径本身走的是高可靠物理专线（IPLC/IEPL）或配合可靠前端入口中转时，防御重点从“防止单点直连公网被 DPI 极限探测”转向了“最小化服务端集群百万并发 CPU 消耗”和“最大化客户端低配置兼容性”。',
          '早期在弱性能家用路由器（比如古老单核 MIPS 或无加密指令集的 ARM 处理器）上如果跑多层加密套件，带宽只要飙到 50Mbps CPU 就先跑满 100% 掉包；而 Trojan 直接交由底层成熟极度优化过的 OpenSSL / Go TLS 状态机完成一次标准硬件加速（若硬件支持 AES）或轻量纯软件加解密后不再嵌套额外加解密算法，单核连接效率非常亮眼。',
        ],
      },
      {
        heading: 'Trojan 头部帧构造与“无死角跨端兼容”护城河',
        paragraphs: [
          '很多职场用户并不是一个设备用到底——手里可能同时有公司的老版本 Windows 软件、家里的开源路由器固件、MacBook 与家人的老款 iPad。最新协议（比如 AnyTLS 或极新版本 XHTTP）经常陷入“电脑跑通了，路由器固件还没跟进支持该协议字段导致一键更新全报错”的窘境；而 Trojan 从 2019 年确立格式规范起至今未做破坏性改动，连冷门精简开源工具都能 100% 解析运行。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: '标准 Mihomo Trojan 节点与 TLS 指纹模拟配置结构',
          code: `- name: "专线-HK-Trojan-01"
  type: trojan
  server: gateway.example.net
  port: 443
  password: your_trojan_password_token
  sni: gateway.example.net
  alpn:
    - h2
    - http/1.1
  client-fingerprint: chrome
  udp: true`,
        },
      },
      {
        heading: '直连公网环境下 Trojan 的边界与劣势',
        paragraphs: [
          '必须客观指出 Trojan 协议的局限：如果脱离了机场专线的入口中转，拿一台普通海外直连 VPS 裸奔跑原版 `Trojan + 普通证书`，它同样无法豁免传统「TLS 嵌套 TLS」的特征识别风险，同时对被动端口扫描要求配置真实且合规的后端 Web Fallback 站点配合。因此在纯公网直连抗封锁战场里，人们优先转向 VLESS+Reality 或 AnyTLS；但在成熟商业机场全链路中转内，Trojan 依旧是一块极稳的基石。',
        ],
      },
    ],
    troubleshooting: {
      symptom: 'Trojan 节点在客户端导入能看到，但测试全部提示 TLS certificate verify failed。',
      diagnosis: [
        '核对配置中 `sni`（Server Name Indication）域名是否误删或被第三方不规范工具改写成了和服务器下发证书域名不匹配的字符串。',
        '若使用高龄系统（如长期不升级根证书的 Win7 或旧 Linux 镜像），先更新系统 CA 根证书库再尝试握手，**不要随意**直接把 `skip-cert-verify: true` 当作永久常规选项。',
      ],
    },
    riskAndRollback: {
      riskNote: '在无真实可信赖 CA 签发证书且盲目开启 `skip-cert-verify: true` 的客户端节点里，你的全部 Trojan 流量理论上可被中间人劫持并替换证书偷窥密码及通讯内容。',
      rollbackSteps: [
        '在客户端配置检查是否人为强制覆盖了错误 `sni`，还原机场原版下发参数并重新更新订阅。',
        '在公网恶意探测激烈的极端时间段，如觉 Trojan 直连节点遇到间歇干扰，切往该机场提供的备用 Shadowsocks 或 Hysteria2 / VLESS 入口。',
      ],
    },
    faqs: [
      {
        q: '同样都是机场节点，Trojan 和 Shadowsocks 哪个速度更快？',
        a: '在实际跨海使用中，决定你跑多快的 95% 因素是机场的入口网络质量（是否 IEPL/IPLC 专线还是普通公网）以及晚高峰节点负载率；单论协议自身开销，Trojan 与现代 SS-AEAD 在常规家用电脑芯片上差异微乎其微，均能跑满百兆乃至千兆宽带。',
      },
      {
        q: 'Trojan 默认支持 UDP 转发吗（比如游戏或 Discord 语音）？',
        a: 'Trojan 原生协议设计之初就内置支持通过内嵌标准 UDP 报头转发 UDP 包，只要节点所在服务端开放且客户端启用 `udp: true`，即可完整转发语音与 DNS 请求。',
      },
    ],
    references: [
      { label: 'Trojan Protocol Official Design Spec', url: 'https://trojan-gfw.github.io/trojan/protocol' },
      { label: 'Mihomo Trojan Proxy Configuration', url: 'https://wiki.metacubex.one/config/proxies/trojan/' },
    ],
    relatedSlugs: [
      'jilian-99-entry-trojan-iplc-break-even',
      'vless-vision-flow-and-tls-in-tls-mitigation',
      'skip-cert-verify-security-risk-and-mitm-defense',
    ],
    relatedBrands: ['jilian', 'huanqiuti', 'shanyue'],
    diagramId: 'TK-SVG-15',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-091',
    slug: 'vless-xhttp-splithttp-cdn-and-packet-splitting',
    shelf: 'C3',
    title: 'VLESS + XHTTP (SplitHTTP) 深度拆解：上下行分离如何穿透严苛防火墙与 CDN 缓冲',
    seoTitle: 'VLESS XHTTP SplitHTTP原理与配置：上下行分离穿越CDN抗封锁教程',
    seoDescription: '深度拆解Xray-core新一代核心传输协议VLESS+XHTTP (SplitHTTP)的工程架构，对比stream-up与packet-up模式及穿透过Cloudflare CDN抗阻断原理。',
    primaryKeyword: 'VLESS XHTTP SplitHTTP原理与配置',
    searchIntent: '前沿协议 / Xray 新架构',
    lead: '当 TCP 直连端口被高强度阻断、UDP 又遭遇运营商暴躁 QoS 时，无数人重新把希望寄托在「套 CDN 节点复活」上。但传统 WebSocket (WS) 特征老旧、gRPC 走 HTTP/2 多路复用容易被单点队列阻塞以及部分免费 CDN 根本拦截长双工流——在此背景下，Project X 推出了颠覆性的 **XHTTP（原名 SplitHTTP）**，把代理原本死绑在同一根双向管道里的上传与下载彻底“大卸两块”。',
    principleSummary: '传统的传输隧道必须用同一条 TCP/HTTP 连接承担“请求上传”和“数据下传”。XHTTP 彻底推翻这一成见：在普通标准 HTTP（`packet-up` 发送切片 POST、分离 GET 流下载，或 `stream-up` / `stream-one` 自适应）之上运行，它既能像普通网页浏览器加载多个静态/表单 API 一样走极其自然的多通道 HTTP/1.1、H2 或 H3 路径，甚至还允许客户端将**上行请求交给 A 服务器（如某个 CDN 边缘）发出、下行大流量让 B 通道（另一个不同 CDN 节点或直连 VPS）吐出**，将传统流量模型彻底化整为零。',
    sections: [
      {
        heading: '理解 packet-up 与 stream-up 两种核心发包模式',
        paragraphs: [
          '为什么过去有的 Web 服务器/反代网关死活跑不通单条全双工 HTTP 流？因为许多企业级 WAF（防火墙网关）或 CDN 在遇到请求还没写完、服务端就已经同时在回复内容（Full-Duplex）时，会死锁缓冲或者强行掐断连接。',
          '`packet-up` 模式聪明地把上行上传流量切片包装成无数个短平快的普通带序号独立 HTTP `POST` 请求发出去，而下载则专职用一条标准流式 `GET` 请求接收数据——全天下再严格的 CDN 和企业代理网关都能完美理解这种纯粹的“上传 POST + 下载 GET”普通网页行为；而在网络通畅允许全双工 HTTP/2 或 HTTP/3 的情况下，`stream-up` / `stream-one` 则可进一步跳过 POST 分片开销提供更低延迟的流式表现。',
        ],
      },
      {
        heading: 'Xray-core 客户端 XHTTP 标准 JSON 配置范例',
        paragraphs: [
          '部署和连接 XHTTP 需要使用现代版本 Xray-core（如 v24.11 及后续演化版本）或兼容的最新内核客户端（如新版 v2rayN / Karing）。如果把 `mode` 保留默认 `auto`，内核会自动根据当前是否过 TLS/CDN、H2/H3 支持度自行切换至最优连接拓扑。',
        ],
        codeBlock: {
          lang: 'json',
          title: 'Xray-core 客户端配置 VLESS + XHTTP (auto / packet-up)',
          code: `{
  "protocol": "vless",
  "settings": {
    "vnext": [
      {
        "address": "cdn.example.com",
        "port": 443,
        "users": [{ "id": "00000000-0000-0000-0000-000000000000", "encryption": "none" }]
      }
    ]
  },
  "streamSettings": {
    "network": "xhttp",
    "security": "tls",
    "tlsSettings": {
      "serverName": "cdn.example.com",
      "alpn": ["h2"]
    },
    "xhttpSettings": {
      "path": "/api/v2/stream",
      "mode": "auto"
    }
  }
}`,
        },
      },
      {
        heading: '为什么机场极少大面积用 XHTTP，而它是急救/自建神器？',
        paragraphs: [
          '如果开过多个独立小 POST 请求处理 `packet-up`，在每分钟高频千万并发的商业大型机场里，会对中转反代（Nginx/Caddy）网关带来更大的 HTTP 请求解析头负担，同时部分 Clash/Mihomo 衍生系客户端生态初期更倾向 AnyTLS / Reality。但对于**个人防失联急救小鸡**以及**极度卡严苛 CDN 中转绕行**的工程师而言，XHTTP 极高的穿透率（尤其是上下行还能跨两个不同 CDN 回源）让它极具战略价值。',
        ],
      },
    ],
    troubleshooting: {
      symptom: 'Nginx 或 Cloudflare 反代前面跑着 XHTTP，开启 packet-up 却卡在 POST 请求超时报 400/502。',
      diagnosis: [
        '检查前置 Nginx/Caddy 反代配置是否开启了强制请求缓冲（必须确保配置了 `proxy_request_buffering off;` 与禁用 gzip 压缩），否则包攒不够尺寸会被反代扣留不放行。',
        '若前置为免费 CDN（如 Cloudflare），核对域名 TLS 模式是否开启了 Full (Strict) 且在后端路径正确剥离斜杠冲突，尽量避免在 XHTTP URL 尾部错配通配符路由。',
      ],
    },
    riskAndRollback: {
      riskNote: '若客户端开启过多盲目并发的 `packet-up` 上传 POST 请求并且遇到较严格 CDN WAF，极高频率的短 POST 动作可能会意外触发 CDN 的防 CC 攻击/Bot 质询风控屏蔽节点 IP。',
      rollbackSteps: [
        '若发现频繁触发 CDN 503/429 限制，立刻将 `mode` 切换为 `stream-up` 或调低 `xmux` 的并发请求上限降低高频建连动作。',
        '针对普通日常高速使用场景，确保手上订阅至少保留一条标准的 TCP+Reality 或 WS+TLS 备用路径防升级不兼容。',
      ],
    },
    faqs: [
      {
        q: 'XHTTP 和以前的 SplitHTTP 到底是不是同一个东西？',
        a: '是的。它早期开发代号就叫 SplitHTTP，随着演进加入分片增强、`xmux` 复用与 `downloadSettings` 上下行分离后，Project X 官方在后续 Xray-core 版本将其统一命名为 XHTTP。',
      },
      {
        q: 'Mihomo (Clash Meta) 内核现在原生支持 VLESS XHTTP 节点了吗？',
        a: '部分社区分支或更新内核持续跟进 HTTPUpgrade 等传输协议，对完整复杂参数版 XHTTP 的第一时间原汁原味支持依然以 Xray-core（搭配 v2rayN / Shadowrocket / Karing 等前端）最完备；买节点前需看清你主力客户端的支持版本表。',
      },
    ],
    references: [
      { label: 'Project X (Xray-core) XHTTP Official Spec', url: 'https://xtls.github.io/config/transports/splithttp.html' },
      { label: 'XTLS XHTTP Design Discussion (GitHub)', url: 'https://github.com/XTLS/Xray-core/discussions/4113' },
    ],
    relatedSlugs: [
      'xhttp-extra-parameters-xmux-and-download-settings',
      'grpc-vs-ws-vs-xhttp-cdn-transport-comparison',
      'xray-core-vs-mihomo-vs-sing-box-core-comparison',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'bianyuan'],
    diagramId: 'TK-SVG-14',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-092',
    slug: 'xhttp-extra-parameters-xmux-and-download-settings',
    shelf: 'C3',
    title: '调优 XHTTP 并发与抗抖动：`xmux` 连接池生命周期与 `downloadSettings` 分离落地参数指南',
    seoTitle: 'XHTTP xmux参数设置与上下行分离：downloadSettings高级参数调优教程',
    seoDescription: '详解Xray XHTTP高级extra字段配置，包括xmux并发控制（maxConcurrency/maxConnections/hMaxRequestTimes）防止CDN阻断，以及downloadSettings跨CDN分离下行架构。',
    primaryKeyword: 'XHTTP xmux参数设置与上下行分离',
    searchIntent: '协议进阶 / XHTTP 调优',
    lead: '刚上手 XHTTP 时很多人只填个 `path` 和 `mode: auto` 就直接起飞，确实能通，可真正长期拿来跑高并发开发拉流或者开大量标签页时却常遭遇两个莫名现象：要么刷了几百个请求突然整条通道假死十几秒，要么过免费 CDN 时老出现莫名的间歇重置。其实真正决定 XHTTP 高阶表现的灵魂参数，全藏在那个常被忽略的 `extra` 配置里。',
    principleSummary: 'XHTTP 的 `extra` 字段主要掌握两把手术刀：一是 `xmux` 复用寿命控制器——它不像死板的传统 H2 连接那样一根单管道跑到死引发队头阻塞，也避免每次发小包都重新建立新连接触发风控，而是通过设置每根连接最大并发、最大复用时长和最大总请求次数让池子动态新陈代谢；二是 `downloadSettings` 上下行双路分离——允许同一个代理配置的上行 POST 走一台服务器/域名（例如直连优化好的中转机甚至另一个 CDN），而大字节下行 GET 直接从另外一套节点或优选 IP 吐出，从拓扑根部打乱流量相关度审计。',
    sections: [
      {
        heading: '解剖 `xmux` 核心限流阀：防 CDN 断连与并发死锁',
        paragraphs: [
          '当浏览器一口气并发打开十多个视频缩略图或发起多端大文件上传时，如果只有 1 根 HTTP/2 底层流承载所有子通道，一旦其中一条 TCP 包在公网丢包重传，整条大管道上面的十几个连接统统跟着一起卡住（这就是 TCP 队头阻塞）。而如果我们任由它一口气狂开上百个新 HTTPS 连接去过 Cloudflare，Cloudflare 边缘也会觉得你像恶意的异常并发扫描。',
          '在 `xmux` 中设定合理的范围值（如 `maxConcurrency: "16-32"` 或结合 `hMaxRequestTimes: "600-900"`、`hMaxReusableSecs: "1800-3000"`），让一条底层连接的请求额度到达百级或半小时生命期限时自动平滑轮替销毁，在隐蔽度与性能间找到最优折中。',
        ],
        bullets: [
          '`maxConcurrency`：单条底层 H2/H3 连接允许塞入多少个并发子请求，填区间（如 `"16-32"`）会在每次构建时做随机波动打散特征。',
          '`hMaxRequestTimes`：单条连接最多服务几次 HTTP 请求后强制淘汰重建，Cloudflare 对单根超长连接有限额，设定在 `800-900` 内能主动避坑。',
        ],
      },
      {
        heading: '用 `extra` 配置 `xmux` 与跨通道 `downloadSettings` 示例',
        paragraphs: [
          '如果你还想实现上行与下行完全分离（例如上行上传包体积很小，直连走低延迟的原生 Reality 小鸡；而下行几十 GB 大流量改由套着 CDN 优选 IP 的高速通道返回），只需将完整目标传输配置写入 `downloadSettings` 即可。注意双路共享同一个后端服务的同一个 XHTTP `path` 与身份认证。',
        ],
        codeBlock: {
          lang: 'json',
          title: 'XHTTP extra 中的 xmux 区间控制与 downloadSettings 分离示范',
          code: `{
  "xhttpSettings": {
    "path": "/edge/stream-split",
    "mode": "packet-up",
    "extra": {
      "scMaxEachPostBytes": 1000000,
      "scMinPostsIntervalMs": 30,
      "xmux": {
        "maxConcurrency": "16-32",
        "maxConnections": 0,
        "cMaxReuseTimes": 0,
        "hMaxRequestTimes": "600-900",
        "hMaxReusableSecs": "1800-3000",
        "drainTimeout": "0s"
      },
      "downloadSettings": {
        "address": "cdn-download-edge.example.com",
        "port": 443,
        "network": "xhttp",
        "security": "tls",
        "tlsSettings": { "serverName": "cdn-download-edge.example.com", "alpn": ["h2"] },
        "xhttpSettings": { "path": "/edge/stream-split" }
      }
    }
  }
}`,
        },
      },
      {
        heading: '警惕参数过度随机化导致的服务器文件描述符耗尽',
        paragraphs: [
          '别以为把 `hMaxRequestTimes` 填成 `"5"` 频繁撕毁重连就越安全——极其短命的高频连接销毁会让你自己 VPS 服务端处于大量 `TIME_WAIT` 端口滞留状态，在并发多用户时极大增加本地 TLS 握手 CPU 压力。对于个人长期稳定使用的频道，采用官方推荐区间的默认策略足矣，不要在未压测前激进调极小阈值。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '加上 downloadSettings 分离下行之后，请求能发出去但完全收不到任何回包。',
      diagnosis: [
        '确保 `downloadSettings` 指向的那台分离节点或 CDN 域名最终回源到达的是**同一个后端 Xray 服务器进程**和**同一个 inbound `path`**，两端若未接入同一会话 ID 映射器必报 404/超时。',
        '用 JSON 校验工具检查 `extra` 对象内字符串数字格式（例如 `"16-32"` 为带引号的区间字符串，而 `scMaxEachPostBytes` 为整数），避免类型错误被内核直接跳过解析。',
      ],
    },
    riskAndRollback: {
      riskNote: '调小 `scMinPostsIntervalMs` 到 0 且大幅度放宽 `maxConnections` 会在上传大文件时向过路免费 CDN 疯狂轰炸小型 POST 报文，可能触发目标 CDN 账号触发异常风控告警或限制速率。',
      rollbackSteps: [
        '怀疑 `downloadSettings` 引入路径不通时，先整体删除 `downloadSettings` 块，验证单通道上下行收发是否立刻恢复。',
        '将 `xmux` 字段全部留空使用内核保守内建默认值，逐步逐项加上区间调优参数对比稳定性。',
      ],
    },
    faqs: [
      {
        q: '普通用户有必要自己手搓超复杂的 downloadSettings 上下行分离吗？',
        a: '对于 99% 日常浏览或使用商业机场的用户来说完全没必要。这是面对极端运营商阻断策略（如单向丢包）或构建抗关联高级独立自建通道时的专项高阶工程用法。',
      },
      {
        q: '为什么示例里 `xmux` 很多参数填成了 `"16-32"` 而不是单个数字？',
        a: 'Xray-core 的 XHTTP 针对该参数特别支持范围语法：在建立底层连接时从最小与最大范围之间随机取一个值生效，旨在避免每台连接都按一成不变的死板计数断开，抹平流统计异常。',
      },
    ],
    references: [
      { label: 'Xray-core XHTTP Extra & XMUX Official Docs', url: 'https://xtls.github.io/config/transports/splithttp.html' },
      { label: 'XTLS SplitHTTP XMUX Architecture Discussion', url: 'https://github.com/XTLS/Xray-core/discussions/4113' },
    ],
    relatedSlugs: [
      'vless-xhttp-splithttp-cdn-and-packet-splitting',
      'grpc-vs-ws-vs-xhttp-cdn-transport-comparison',
      'tls-alpn-http2-multiplexing-head-of-line-blocking',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'muguangjiasu'],
    diagramId: 'TK-SVG-14',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-093',
    slug: 'grpc-vs-ws-vs-xhttp-cdn-transport-comparison',
    shelf: 'C3',
    title: '过 CDN 传输层三代同堂：WebSocket、gRPC 与 XHTTP 在 Cloudflare 下的首包延迟与断流率对照',
    seoTitle: 'WebSocket gRPC XHTTP过Cloudflare对比：三代CDN穿透传输层优劣实测方法',
    seoDescription: '横向对比过CDN场景下WebSocket、gRPC与XHTTP的握手RTT、HTTP/2多路复用队头阻塞影响以及防火墙阻断特征，附curl基准测速验证命令。',
    primaryKeyword: 'WebSocket gRPC XHTTP过Cloudflare对比',
    searchIntent: '传输层对比 / CDN',
    lead: '买来的直连小鸡如果遭遇了严厉的端口屏蔽，套一层 Cloudflare CDN 节点“复活”几乎是大家通用的保底急救办法。然而同样是过 CDN 的 `443` 端口，后端该搭历史最悠久的 WebSocket (WS)、前几年兴起的 gRPC，还是新一代 XHTTP？在实际用起来你会发现：它们不仅在网页点击首开延迟上有落差，连刷高清视频时的并发韧性也天差地别。',
    principleSummary: '三者同在 CDN 边缘节点回源，架构差异却跨越三代：`WebSocket (HTTP/1.1 Upgrade)` 每次内部代理连接往往需要一条独立的持久 TCP 通道（即使做前端复用，老旧单线程流也容易积压握手特征，且默认每次升级握手需要较显眼的 `Upgrade: websocket` 头部）；`gRPC` 运行在原生 HTTP/2 多路复用之上，节省了反复握手，却受制于单根外层 TCP 触发严格 HTTP/2 队头阻塞及严格 WAF 对 `application/grpc` 内容类型与尾部帧的检测；新一代 `XHTTP` 吸收了浏览器原生 HTTP/2、HTTP/3 特征，并彻底允许 POST/GET 上下行拆包跑满单流和并发通道。',
    sections: [
      {
        heading: '三代过 CDN 传输协议结构与抗干扰面面观',
        paragraphs: [
          '第一代老将 **WebSocket (WS)** 胜在生态通用性无人能敌：不仅 Nginx、Caddy 一两行就能配置完成反代，哪怕十年古董代理终端都能原生识别它。但在高延迟跨境环境下，每新打开几个网页资源如果前端不配复用（Mux），都要经历完整的 WS Upgrade 握手流程；同时由于明文层之上的 HTTP/1.1 协议版本偏老，在晚高峰边缘丢包时速度拉起偏慢。',
          '第二代 **gRPC** 曾凭借 HTTP/2 Stream 多路复用风靡一时，连接复用到一条持久 H2 管道里显著压低了冷启动卡顿。但它的硬伤同样明显：首先，在公网高丢包环境，同一根底层 TCP 里的任意一个 gRPC 子流发生包丢失重传，整根大通道上的几十条并发请求必须全部陪着暂停等待（Head-of-Line Blocking）；其次，Cloudflare 对超长空闲静默的 gRPC 会无情掐断重置，且国内公网传输中带有标准 `application/grpc` 特征的流量近年也屡受更细粒度的指纹审查。',
          '第三代 **XHTTP** 几乎是专治前两者的痛点而生：利用常规伪装路径、支持 `xmux` 主动管理生命池控制多路并发数目以分散队头阻塞风险，同时对浏览器与主流 CDN 常见的 H2 与 H3 (QUIC) 兼容性天然更好。',
        ],
      },
      {
        heading: '利用 curl --http2 与 --write-out 评估 CDN 边缘真实首包响应基线',
        paragraphs: [
          '在确定使用哪种 CDN 传输层之前，务必先在你的本地宽带下验证你所连接的 CDN 节点（或优选域名）本身开启 HTTP/2 与 HTTP/3 握手耗时到底稳不稳，免得底层边缘网络都在狂掉包，换啥上层协议都救不回来。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '基准测试本机到目标 CDN 边缘的 TCP+TLS+HTTP/2 握手开销',
          code: `# 测量 TLS 1.3 + HTTP/2 到某 Cloudflare CDN 边缘的真实建立耗时明细
curl -s -o /dev/null --http2 --tlsv1.3 -w \
  "DNS解析: %{time_namelookup}s\nTCP连接: %{time_connect}s\nTLS握手: %{time_appconnect}s\n首包TTFB: %{time_starttransfer}s\n总耗时: %{time_total}s\n" \
  https://www.cloudflare.com/cdn-cgi/trace`,
        },
      },
      {
        heading: '面向商用机场与个人应急通道的务实取舍建议',
        paragraphs: [
          '千万注意不要拿过免费 CDN（比如普通 Cloudflare 免费版）的速度去碰瓷正经商业机场的 IEPL/IPLC 专线（像环球梯、闪跃等主力通道）。免费公网 CDN 绕美/绕欧洲回源带宽在晚高峰普遍非常有限且延迟动辄两百毫秒起步，它只适合充当极低成本、永不彻底失联的最后保底备份路径：如果所有主流客户端都要通吃选 WS（可加开 `early-data` 降低一次首包 RTT）；如果是仅自己与极客终端高吞吐使用直接上 XHTTP。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '在 Cloudflare 上开了 gRPC 或 XHTTP，每次刚连上前十秒能刷网页，搁置一分钟再点就断流报错。',
      diagnosis: [
        '前往 Cloudflare 控制台 → Network 面板，检查是否开启了 **gRPC** 支持以及 **HTTP/2 to Origin** 开关（尤其免费版如果关了底层转接直接返回异常状态码）。',
        '部分 CDN 默认 Idle Timeout 较短，需调整客户端连接的 Keep-Alive 保活心跳过期时间或缩小 `xmux` 空闲寿命限制提前主动轮换新连接。',
      ],
    },
    riskAndRollback: {
      riskNote: '在过普通公共 CDN 节点时千万不要采用网上流传的非法扫描劫持别人网站域名的所谓“白嫖优选 IP 泛滥配置”，不仅可能大面积失效被拉黑，还有违反 Cloudflare 服务条款导致域账号连带封禁的风险。',
      rollbackSteps: [
        '如果新版 XHTTP 在某些公司限制严苛的企业局域网（仅允许极普通 HTTP/1.1 代理网关透出）下卡死，临时切换到最老牌保守的 WS + TLS 端口 443 往往能神奇恢复。',
        '保留一条基于非 CDN 直连或可靠专线机场的备用订阅配置，避免 CDN 单点区域性路由绕远拖垮紧急工作流。',
      ],
    },
    faqs: [
      {
        q: '同样开启 TLS，为什么浏览器开网页没问题，而 WebSocket 代理却总是容易卡一拍？',
        a: '因为传统 WS 在传输真正代理载荷之前，还要多执行一轮明文载荷前的 `HTTP Upgrade` 往返请求，在高延迟链路下会凭空多出一个完整 RTT（来回耗时）；通过添加 `?ed=2048` Early Data 机制才能抢回这一步延迟。',
      },
      {
        q: 'Cloudflare 开启 HTTP/3 (QUIC) 后，走 XHTTP 是不是一定比 HTTP/2 更快？',
        a: '不一定。国内部分省份运营商在晚高峰对 UDP 443 存在严厉丢包与限速 QoS，强行让 CDN 客户端走 H3 (QUIC) 反而可能比踏实走 TCP H2 更易断流。建议保持两端均可回落或用上文 curl 工具分别实测对比。',
      },
    ],
    references: [
      { label: 'Cloudflare Network Settings (gRPC & HTTP/2) Docs', url: 'https://developers.cloudflare.com/network/' },
      { label: 'Xray-core Transport Protocols Reference', url: 'https://xtls.github.io/config/transports/' },
    ],
    relatedSlugs: [
      'vless-xhttp-splithttp-cdn-and-packet-splitting',
      'xhttp-extra-parameters-xmux-and-download-settings',
      'early-data-0rtt-ws-and-trojan-compatibility',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'langwang'],
    diagramId: 'TK-SVG-14',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-094',
    slug: 'anytls-anti-nested-tls-and-session-multiplexing',
    shelf: 'C3',
    title: 'AnyTLS 新协议前瞻：如何用统一填充帧和复用会话池根治 TLS 嵌套特征识别？',
    seoTitle: 'AnyTLS协议原理与客户端支持：统一填充与复用会话池抗TLS套娃详解',
    seoDescription: '深度剖析新兴抗审查代理传输层协议AnyTLS的设计原理，解析其如何通过可定制Padding填充方案与热会话复用池消除TLS-in-TLS包长特征，附sing-box与Mihomo兼容版本说明。',
    primaryKeyword: 'AnyTLS协议原理与客户端支持',
    searchIntent: '前沿协议 / 抗审查',
    lead: '如果你了解 XTLS Vision 消除嵌套 TLS 特征的思路，就会发现它的局限在于和 VLESS + Xray 生态死死绑定——那如果我底层承载的根本不是 VLESS 流量，或者需要在高并发多路复用的场景里既跑代理载荷又同时隐蔽内层握手特征呢？近年来快速崛起的极简协议 **AnyTLS**，给出了一个跨越内核限制的清爽工程方案。',
    principleSummary: 'AnyTLS 的名字直译就是“适用于任意内部代理载荷的通用抗探测 TLS 传输外壳”。它不做复杂的底层零拷贝卸载（因为不同内层协议特征各异），而是干脆在标准的 TLS 握手建连后引入两项核心机制：第一，**精细的包长填充策略 (`padding_scheme`)**——把最容易暴露内层握手统计特征的前几个交互数据包用伪装帧统一拉齐混淆；第二，**持久的空闲会话复用池 (`idle_session`)**——在客户端与服务端之间维持一组预先经历过 TLS 握手的常驻安全会话，后续上层请求直接塞进热池极速发送并按时限优雅回收，把连接启动延迟压到极低同时隐藏新旧握手节奏。',
    sections: [
      {
        heading: 'Padding Scheme 填充是如何糊弄流量分析器的',
        paragraphs: [
          '不论内层跑的是网页请求还是内层 TLS 加密访问，最致命的特征破绽全都在连接建立后最初发出的那几帧字节大小上（例如固定出现约 517 字节包长跟着一段服务器回发包）。AnyTLS 在协议层强制按用户或服务端协商的一套规则化 `padding_scheme` 动态往这些初期包体尾部写入填充随机数。',
          '对外界观察者而言，一条普通的 HTTPS 网页请求流与这条内藏着新网页访问任务的 AnyTLS 加密通道，在最初几 KB 数据交换的长度统计直方图里变得几乎不可区分，彻底瓦解基于前几包长度提取特征的 DPI 过滤规则。',
        ],
      },
      {
        heading: 'sing-box 1.12+ 与 Mihomo 对 AnyTLS 的支持与配置语法对照',
        paragraphs: [
          'AnyTLS 由开源社区推进后很快被两大现代跨平台代理内核（`sing-box` 与 `Mihomo`）迅速原生吸纳合并，使得它不再只是少数极客自用的实验品，而已逐渐成为各大前沿机场和个人自建服务器在传统 TLS/Reality 之外的新一代标准备选选项。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo 与 sing-box 中的 AnyTLS 标准化客户端节点结构',
          code: `# 1. Mihomo YAML 节点定义示范（需支持 AnyTLS 的新版 Mihomo 内核）
- name: "Node-AnyTLS-Demo"
  type: anytls
  server: edge.example.com
  port: 443
  password: "your-anytls-auth-password"
  sni: "edge.example.com"
  alpn:
    - h2
    - http/1.1
  client-fingerprint: chrome
  idle-session-check-interval: 30
  idle-session-timeout: 30
  min-idle-session: 0`,
        },
      },
      {
        heading: '会话池复用（Idle Session Pool）与移动端省电平衡',
        paragraphs: [
          '需要注意参数中提到的 `min-idle-session` 与 `idle-session-timeout`。在桌面电脑高带宽环境下，维持一定数量的预热空闲 TLS 会话能让打开网页几乎实现“零冷启动延迟”；但若在手机移动网络下设置了过长的空闲心跳保活（如几分钟疯狂保持十几条空连接），不仅增加手机后台耗电，在地铁切换基站 IP 变动后还可能引发一批死连接的清理卡顿。移动终端推荐保持默认按需复用和适度的检查周期。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '导入带有 anytls 节点的订阅配置，在旧版手机或电脑客户端报错 unsupported proxy type: anytls。',
      diagnosis: [
        '核对当前使用的客户端核心版本：如 sing-box 需处于 `1.12.0` 及以上规范支持周期，Mihomo/Clash Verge Rev 也需更新至合入 AnyTLS PR 后的稳定发布版。',
        '若暂受限于某个老旧路由器固件短期无法升核，可在订阅配置中先切换机场下发的常规 Trojan / Hysteria2 / VLESS 节点过渡。',
      ],
    },
    riskAndRollback: {
      riskNote: '若自行在服务端随意盲目修改出极端的超大全局 Padding（比如每帧不管多大都强行填到 1400 字节），不仅完全丧失特征伪装反而制造明显反常包长，还会造成有效带宽吞吐暴跌和流量虚耗。',
      rollbackSteps: [
        '服务端与客户端保持原厂推荐默认 `padding_scheme` 即可，勿手动拍脑袋编写激进字节填充脚本。',
        '在连接出现反复断开或移动端耗电明显增加时，将 `min-idle-session` 调归 `0` 测试。',
      ],
    },
    faqs: [
      {
        q: 'AnyTLS 为什么能够脱离具体内层代理协议存在？里面还加密吗？',
        a: 'AnyTLS 本质把“密码验证 + 多路复用帧封装 + 流量整形填充”封装在一个极简安全的 TLS 隧道中；连接通过服务端身份认证后，内部可以直接像发 TCP/UDP 流一样传递各种代理需求，既不用像传统做法一样写死只能配合某一个底层插件，又比裸 Trojan 多了强大的防嵌套探测机制。',
      },
      {
        q: '普通人用商业机场，怎么知道自己的电脑软件支不支持 AnyTLS？',
        a: '打开你的客户端（如 Clash Verge Rev、FlClash、Karing 或 Stash）检查内置内核名称与版本号，对照该客户端官方 GitHub Release Note 中关于 `Support AnyTLS` 的更新日志即可一目了然。',
      },
    ],
    references: [
      { label: 'AnyTLS Protocol Official Repository (GitHub)', url: 'https://github.com/anytls/anytls-go' },
      { label: 'sing-box Official AnyTLS Outbound Documentation', url: 'https://sing-box.sagernet.org/configuration/outbound/anytls/' },
    ],
    relatedSlugs: [
      'anytls-vs-vless-vision-architecture-tradeoffs',
      'vless-vision-flow-and-tls-in-tls-mitigation',
      'xray-core-vs-mihomo-vs-sing-box-core-comparison',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-15',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-095',
    slug: 'anytls-vs-vless-vision-architecture-tradeoffs',
    shelf: 'C3',
    title: 'AnyTLS 对比 VLESS Vision：当传输不局限单一内核时，两种抗探测思路的核心取舍',
    seoTitle: 'AnyTLS和VLESS Vision区别：架构对比、会话复用与跨内核适用性选型',
    seoDescription: '深入对比AnyTLS与VLESS+XTLS Vision在解决嵌套TLS检测上的完全不同技术路线，分析握手RTT、空闲会话池内存代价与多端生态兼容的核心取舍。',
    primaryKeyword: 'AnyTLS和VLESS Vision区别',
    searchIntent: '协议对比 / 架构分析',
    lead: '面向对抗深度包检测中的「TLS 套娃（Nested TLS）」识别难题，现代代理技术演进出了两条截然不同的路线：一条是 XTLS 家族极具外科手术感的 **VLESS Vision**，另一条则是极具抽象统合思维的新生代 **AnyTLS**。很多运维搭建节点甚至机场升级架构时都在问：我到底该押注哪一个，两者谁更省内存、谁更隐蔽？',
    principleSummary: '两者核心分歧在于「是否介入内层协议的剥离与卸载」：**VLESS + Vision** 选择深入读取流内最初几帧数据，一旦确认为安全的 TLS 应用流量便直接拆除自己外层加密做零拷贝直通（省去双倍加解密算力，但受限于裸 TCP+TLS/Reality，无池化复用每次新开网页都要一次外层握手）；**AnyTLS** 则刻意不剥离任何内层封装、不挑具体负载格式，选择依靠**外层连接池化（Hot Session Pool）+ 规范化前导 Padding 填充**把各种不同协议的数据流一律重塑成安全特征分布。',
    sections: [
      {
        heading: '四大工程维度正面交锋：算力、RTT 延迟、生态与场景边界',
        paragraphs: [
          '第一看**服务端 CPU 性能压榨**：在高并发万兆大流量中转或转发本身就已经是 HTTPS 的海量网页资源时，Vision 触发直通卸载后的表现犹如裸传输，几乎省下一半加解密计算负载；而 AnyTLS 始终包裹在外层 TLS 之内（相当于外加了一层高强度保护壳），如果遇到极其弱小的老旧单核 VPS 进行满速吞吐，AnyTLS 付出的 CPU 代价高于 Vision 直通期。',
          '第二看**网页连续刷新的体感延迟与连接复用**：由于 Vision 为防止特征粘连强制一对一独立开启底层 TCP+TLS（在搭配 Reality 走公网时尤为典型），每次浏览器新开独立外域都要付出一次独立 TLS 握手往返 RTT；而 AnyTLS 原生内建会话复用池，如果热池中早已握好手等待就绪，新的代理请求流直接复用现成物理通路几乎感受不到首包冷启动停顿，日常刷网页与碎片 API 响应极其跟手。',
        ],
        bullets: [
          '协议生态中立性：Vision 绑定 XTLS/VLESS 规范逻辑；AnyTLS 可独立作用于广泛内核与极简代理封装上。',
          'CDN/中转兼容度：Vision 与 Reality 强绑定原生 TCP 底层流，无法套着传统 WebSocket 过 CDN；AnyTLS 依然属于标准的自定义 TLS 应用流，必须由服务器原生开放端口对接或专有支持。',
        ],
      },
      {
        heading: '双协议握手 RTT 与热连接复用延迟对比模型脚本验证',
        paragraphs: [
          '虽然现实延迟取决于线路路由与硬件配置，我们可以用抽象状态流模型直观推算在高 RTT 跨境直连网络下（设单程 RTT = 150ms），两者各自面对突发短请求时的握手耗时差异与空闲资源代价。',
        ],
        codeBlock: {
          lang: 'javascript',
          title: '高 RTT 环境下冷握手 vs 会话复用首包延迟算术估算模型',
          code: `// 假设跨境物理单程 RTT = 150ms (TCP handshake 1 RTT + TLS 1.3 handshake 1 RTT)
const baseRttMs = 150;

// 1. VLESS Vision + Reality 冷启动新建连接首包送达耗时估算：
// TCP SYN/ACK (1 RTT) + TLS 1.3 ClientHello (1 RTT) + 内层首包发起 = ~2 RTT
const visionColdStartMs = baseRttMs * 2; // 约 300ms

// 2. AnyTLS 命中已预热 idle-session 复用池发起子流估算：
// 跳过物理建连与外层 TLS 握手，直接沿既有热 TLS 会话写流 = 0 RTT 额外建连开销
const anytlsWarmReuseMs = baseRttMs * 0; // 建连本身额外耗时 0ms，直接进入内层 150ms 传输

console.log({ visionColdStartMs, anytlsWarmReuseMs });`,
        },
      },
      {
        heading: '机场落地与个人自建，各该怎么选才最明智？',
        paragraphs: [
          '如果你自己租用高延迟（例如美国西海岸 150ms）甚至容易丢包的纯公网直连 VPS，不想买域名挂证书，**VLESS + Vision + Reality** 是历经多年实战检验的极致防探测基石；而如果你需要同时部署多设备复用热池，看重类似商业专线般极快的碎包点击响应，或者追求更干净纯粹的代码审计和跨内核支持，**AnyTLS** 则是极具魅力的下一代强力选项，在支持它的最新客户端中两者完全可以做主备互相兜底。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '同时测速 AnyTLS 与 VLESS Vision，发现下载大文件速度差不多，但打开陌生英文论坛瞬间响应感不同。',
      diagnosis: [
        '打开终端运行持续多并发 HTTP 小资源访问测试（连续非复用新请求），观察是否存在热连接池命中带来的首包差异，而非仅仅盯着单线程大文件带宽均值。',
        '若发现 AnyTLS 在弱手机或低配路由上满载降速，检查是否发生加密 CPU 占满（可观察客户端及服务器 `top` 进程负载）。',
      ],
    },
    riskAndRollback: {
      riskNote: '不要拿一个刚出炉仅少数小众分支支持的试验性协议参数作为你唯一保命通道；外出出差或工作环境网络变动时，身边设备必须保留老牌高兼容协议作为逃生备用线。',
      rollbackSteps: [
        '出现某个特定客户端版本无法兼容某一项最新扩展参数时，在客户端内临时把策略切往机场同机房提供的标准 `Trojan` 或基础 `VLESS` 通道验证故障隔离。',
        '在网关路由器环境如观察到 AnyTLS 会话池空闲维持数量导致内存增长过大，下调热池配置参数并重启服务释放连接句柄。',
      ],
    },
    faqs: [
      {
        q: 'AnyTLS 可以和 Reality 一起组合套用，变成“AnyTLS + Reality”吗？',
        a: '按标准原始设计，AnyTLS 本身是一套完备携带密码认证与 Padding 策略的标准 TLS 外壳协议，设计目标就跟 Vision+Reality 并列；虽然部分衍生讨论探索过结合借壳证书，但在主流官方标准实现（如 sing-box）中两者属于各自独立的协议路线，不作强行套叠。',
      },
      {
        q: '为什么不能看“冷启动理论快 150ms”就说 AnyTLS 全面碾压 Vision？',
        a: '因为现实网络还有服务端额外并发维持空连接池的内存负担、运营商长连接静默超时踢断风险，以及在极高压主动探测环境下借用真实大站证书回落的 Reality 机制带来的独特欺骗抗性，两者工程侧重点并不完全重合。',
      },
    ],
    references: [
      { label: 'AnyTLS Project Design Notes (GitHub)', url: 'https://github.com/anytls/anytls-go' },
      { label: 'XTLS Xray-core Vision Architecture', url: 'https://github.com/XTLS/Xray-core/discussions/1295' },
    ],
    relatedSlugs: [
      'anytls-anti-nested-tls-and-session-multiplexing',
      'vless-vision-flow-and-tls-in-tls-mitigation',
      'vless-reality-handshake-and-dest-selection-rules',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'yunjixiexian'],
    diagramId: 'TK-SVG-15',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-096',
    slug: 'shadowsocks-2022-blake3-replay-protection',
    shelf: 'C3',
    title: 'Shadowsocks-2022 彻底翻身了吗？`2022-blake3-aes-128-gcm` 防重放时间窗与纯专线适用性',
    seoTitle: 'Shadowsocks 2022协议安全与防重放：SIP022 BLAKE3加密及专线应用分析',
    seoDescription: '深入解读Shadowsocks-2022 (SIP022)协议如何用固定长度头部+64位时间戳+BLAKE3密钥派生修复传统SS AEAD主动探测短板，附PSK密钥规范与兼容客户端清单。',
    primaryKeyword: 'Shadowsocks 2022协议安全与防重放',
    searchIntent: '协议深度 / SS-2022',
    lead: '曾几何时，Shadowsocks（SS）成了“直连必封、过时脆弱”的代名词。哪怕后来升级成 AEAD 套件，由于早年协议头部缺乏强制防重放时间校验以及不规则的变长结构，遇到系统级重放探测依旧瞬间现原形。直到 **SIP022（Shadowsocks-2022）** 定稿落地，它不仅在多款顶级专线机场中挑起绝对大梁，连严格的安全研究者也重新认可它的密码学工程水准。',
    principleSummary: '传统的 SS-AEAD 仅凭一个极易通过收集重放的 Salt 防止部分攻击，没有硬性服务端时钟校验且没有在会话初始字节做严格的请求/响应双向绑定；而 **Shadowsocks-2022** 彻底重铸了协议包头：采用**固定长度加密包头**嵌入 **64 位精准时间戳** 防重放（服务端只接纳时间误差窗口内的新建包），并用现代超高速密码学哈希 **BLAKE3** 按次为每个连接从 PSK 主密钥派生独立的临时会话密钥（支持多用户 PSK 分隔鉴权 `serverPSK:userPSK`），直接堵死了所有重放攻击与已知纯重放探测逻辑。',
    sections: [
      {
        heading: '传统 SS-AEAD 到底弱在哪里，SIP022 如何打满补丁',
        paragraphs: [
          '老版 `aes-256-gcm` 的致命漏洞在于：攻击方不需要破译密文，只需拦下你昨天访问网站时发往服务器的前 100 字节加密包，改天原封不动地重放发给你的 VPS，同时结合观察你的服务端是否因为内部解开错误长度而拖延等待或立刻关闭（TCP 行为差异），就能稳稳识别出服务器跑着老旧 Shadowsocks。',
          'SIP022 为协议补上了两道钢筋护甲：其一，TCP 与 UDP 会话首包强绑定 8 字节 Unix 时间戳（超窗直接无声扔掉或按标准阻断），彻底灭绝重放回放；其二，所有响应头也要求绑回对应的客户端初始 Salt 进行对称确认，大幅削减服务端被盲目诱导触发状态可观测泄露的机会；最后采用极高速无锁并行计算的 **BLAKE3** 替代笨重的老式 KDF，显著降低极高并发下机场单台服务器的算力占用。',
        ],
      },
      {
        heading: '生成合规 SIP022 PSK 密钥与客户端兼容矩阵',
        paragraphs: [
          '使用 SS-2022 最易碰到的低级语法报错是「随手打一个纯英文普通字符串充当密码」。跟老款 SS 允许随便设 `"password123"` 不同，SS-2022 的 `method` 加密长度直接决定了 PSK 密钥**必须是一个严格指定长度的 Base64 随机二进制密钥**（128-bit 加密固定对应 16 字节随机数的 Base64，256-bit 对应 32 字节 Base64），一个字母多或少立刻启动报错。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '生成严格符合 SIP022 规范的 Base64 密钥与 Mihomo 配置对比',
          code: `# 1. 为 2022-blake3-aes-128-gcm 或 chacha20 生成标准密钥 (16字节/32字节)
openssl rand -base64 16   # -> 适用于 2022-blake3-aes-128-gcm (16字节)
openssl rand -base64 32   # -> 适用于 2022-blake3-aes-256-gcm 或 chacha20 (32字节)

# 2. Mihomo 配置文件对应合法示例：
# - name: "SS2022-IPLC-HK"
#   type: ss
#   server: iplc.example.com
#   port: 20443
#   cipher: 2022-blake3-aes-128-gcm
#   password: "生成的16字节Base64或serverPSK:userPSK"
#   udp: true`,
        },
      },
      {
        heading: '重要认知边界：为什么“专线机场用 SS-2022”完美，但“直连公网裸跑”依然需谨慎',
        paragraphs: [
          '虽然 SIP022 彻底修复了加密协议层的安全缺陷，但从网络外部流量统计形态来看，Shadowsocks-2022 协议数据流**依然不伪装成标准 TLS（没有 ClientHello、没有数字证书结构）**，特征呈高度均匀全随机分布（Full-Random Entropy）。在已经进入全加密隧道的机场 IEPL/IPLC 专线（因为过境阶段走专线隔离而不经过公网裸 TLS 特征查验）上，SS-2022 具备极致的速度、最低开销和抗重放多用户隔离，表现堪称王者；但在高度严苛的公网直连环境下直接裸跑无壳纯随机流量，依然容易触发「高熵加密全随机流量识别」，直连小鸡建议额外配合 ShadowTLS v3 外壳或者直接采用 VLESS Reality / AnyTLS。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '自己配置了一台 SS-2022 节点，导入客户端后提示 invalid key length 或连接被立即拒接。',
      diagnosis: [
        '仔细对照加密套件位数与 Base64 原字节长度：选用 `aes-128-gcm` 时密钥解开必须是 **16 字节**；而选用 `aes-256-gcm` 或 `chacha20-poly1305` 时密钥解开必须是 **32 字节**。',
        '若密钥格式无误但连接仍全挂，立刻排查客户端与服务端系统时间误差，确认差值没有突破 ±30 秒容错边界。',
      ],
    },
    riskAndRollback: {
      riskNote: '若机场面板后台把旧用户直接一键全部升级改写成 `2022-blake3-aes-128-gcm`，仍停留在古老 Clash 0.18 原版内核或数年前未更新老版本插件的路由器设备会因不认识新加密名称导致配置解析全面崩溃。',
      rollbackSteps: [
        '在老旧不兼容设备上改用该机场同步下发的兼容备用协议组（如传统 `aes-128-gcm` 或 `Trojan`）。',
        '自建场景若遭直连高熵特征干扰，不要换密码硬刚，直接在 SS-2022 前方套上一层 `ShadowTLS v3` 或切往原生 TLS 伪装协议。',
      ],
    },
    faqs: [
      {
        q: '日常使用下，选 `2022-blake3-aes-128-gcm` 还是 `aes-256-gcm` 更好？',
        a: '个人使用选 `128-gcm` 已经具备极高的密码学强度保障，同时加解密轮次少、速度更快更省手机电量；仅在极少数强制合规要求下才需上到 256-gcm。',
      },
      {
        q: '为什么机场后台经常给我的 SS-2022 密码里出现一个冒号 `:`（比如 `xxx:yyy`）？',
        a: '这正是 SS-2022 专为商业机场及多租户设计的一大亮点——「Extensible Identity (EIH) 多用户隔离密钥」。冒号前半部分是服务器共用主钥，后半部分是你个人专属子密钥，服务端无需为每个用户单独开不同端口，单端口就能高效区分用户计费。',
      },
    ],
    references: [
      { label: 'SIP022 Shadowsocks 2022 Protocol Specification', url: 'https://github.com/Shadowsocks/shadowsocks-org/blob/master/sip/sip022.md' },
      { label: 'sing-box Shadowsocks Outbound & 2022 Methods Docs', url: 'https://sing-box.sagernet.org/configuration/outbound/shadowsocks/' },
    ],
    relatedSlugs: [
      'ss-2022-clock-skew-and-aes-vs-chacha20-arm',
      'shadowtls-v3-handshake-hijack-for-legacy-ss',
      'vmess-deprecation-trend-and-time-sync-pitfall',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'shenxingjiasu'],
    diagramId: 'TK-SVG-18',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-097',
    slug: 'ss-2022-clock-skew-and-aes-vs-chacha20-arm',
    shelf: 'C3',
    title: 'SS-2022 报错连接拒绝？检查系统时间窗与 ARM 软路由 AES-NI / ChaCha20 硬件加速选择',
    seoTitle: 'SS-2022选AES还是ChaCha20硬件加速：时间窗排障与ARM架构算力实测命令',
    seoDescription: '解决SS-2022常见系统时间偏移30秒断开问题，详解无AES加密指令集老旧ARM/MIPS软路由为何应避开AES-GCM转投2022-blake3-chacha20-poly1305，附openssl speed基准测试指令。',
    primaryKeyword: 'SS-2022选AES还是ChaCha20硬件加速',
    searchIntent: '性能优化 / SS-2022',
    lead: '把宽带升级到了千兆，却发现挂在百元级老旧 OpenWrt 路由器上的高速 SS-2022 专线节点最高只能跑出 120Mbps，打开后台发现路由器 CPU 四核之一早已经直接吃满 100%！很多人怪罪是机场节点限速了，其实用同一条节点给旁边的现代手机或 x86 PC 测却能瞬间狂飙八百兆——卡住你网速的，根本不是网线，而是芯片硬件加密指令集选反了算法。',
    principleSummary: '现代电脑（Intel/AMD x86 AES-NI）与主流手机及中高端 ARMv8 芯片（搭载 Crypto Extension）拥有**专门硬化蚀刻的 AES 硬件电路**，计算 `aes-128-gcm` 时吞吐可直奔每秒数 GB 而不耗 CPU；但许多廉价百元硬路由（如老款 MT7621 MIPS 或残血无 AES 硬件模块的低端 ARM 架构）如果硬跑软件模拟实现的 AES-GCM，吞吐跌落数十倍甚至变成软中断瓶颈。反之，专门为纯软件通用 ALU 寄存器优化设计的 `ChaCha20-Poly1305` 在无 AES 硬件加速的老芯片上算力往往是纯软 AES 的 **3 至 5 倍**！',
    sections: [
      {
        heading: '先排查 30 秒极严时间漂移，再检芯片加速指令集',
        paragraphs: [
          '当你在终端部署 SS-2022 遭遇全站无响应或服务端日志大面积刷 `invalid timestamp` 时，首先用 NTP 确认本机误差不可超过 30 秒（SIP022 部分服务端配置比 VMess 的 ±90 秒更苛刻）。',
          '一旦确认时间同步且连通无阻后想压榨极限高带宽吞吐，先别急着瞎猜该用哪套密码，只需登进设备终端跑一趟 3 秒钟的 OpenSSL 与系统 CPU 特征指令体检，芯片支持什么直接原形毕露。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '实测设备本机 AES vs ChaCha20 硬件算力与指令集探测命令',
          code: `# 1. 探测 CPU 是否支持 AES 硬件扩展 (x86 查 aes / ARM 查 aes 或 pmull)
grep -E "aes|pmull" /proc/cpuinfo || lscpu | grep -i aes

# 2. 用 OpenSSL 进行 3 秒极速本地算力对比基准测试 (1KB~8KB块最接近真实代理帧)
openssl speed -elapsed -evp aes-128-gcm chacha20-poly1305`,
        },
      },
      {
        heading: '读懂测速输出表格：决定选 `aes-128-gcm` 还是 `chacha20`',
        paragraphs: [
          '执行完 `openssl speed` 后只需紧盯输出底部的 `1024 bytes` 与 `8192 bytes` 两列吞吐数值。如果你的测试设备显示 `aes-128-gcm` 在 `1024 bytes` 下能飙出 `1,500,000k` 以上（约 1.5 GB/s）而 `chacha20` 只有 `600,000k`，说明你的芯片具备强劲 AES 硬件引擎，死守 `2022-blake3-aes-128-gcm` 就对了！',
          '相反，如果在某台老式树莓派 3/4 或廉价路由芯片上发现 `aes-128-gcm` 被压在可怜的 `40,000k`（约 40 MB/s）以下，而 `chacha20-poly1305` 却高达 `140,000k` 以上，证明它是一颗没有硬件 Crypto 模块的芯片——对于这台设备上的自建服务端或节点协议选择，`chacha20` 是翻倍救命丹。',
        ],
      },
      {
        heading: '如果商用机场只下发 AES-128-GCM 怎么救？',
        paragraphs: [
          '实际中大多数现代机场后台默认发放的多为 `2022-blake3-aes-128-gcm` 或 `Trojan`（考虑到现在绝大多数手机、电脑、现代 ARMv8/x86 软路由均自带 AES 硬件加速）。若你手中正好只有一块无 AES 硬解能力的老路由器，又确实想跑千兆高速代理，最稳妥划算的做法不要强迫旧硬件软件扛加解密，而是干脆把代理任务甩给内网里一台支持硬件加速的现代 Mac mini、N100 软路由或电脑桌面端处理。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '路由器跑 `2022-blake3-aes-128-gcm` 刚起速就卡顿掉 ping，降回百兆以内反而正常。',
      diagnosis: [
        '测速同时另开一个终端窗口执行 `top` 或 `htop`，观察代理进程以及系统软中断 CPU 占用率是否打到了单一核心 100%。',
        '若证实 CPU 瓶颈且设备完全无 `aes` 指令加速（例如老式双核 MIPS/无扩展 ARMv7），更换成支持 ChaCha20 套件的节点或升级至支持硬件 Crypto 的设备。',
      ],
    },
    riskAndRollback: {
      riskNote: '在无任何硬件 AES 指令集支持的极低端嵌入式芯片上使用 SS-2022 `aes-256-gcm`（比 128 多出 40% 加密轮次），不仅网速惨不忍睹，还可能因为长期满载过热引起路由器主动降频死机。',
      rollbackSteps: [
        '若因手改混淆加密配置导致服务端握手报错无法连通，确保客户端 `cipher` 字符串与服务端配置严丝合缝（支持套件列表仅包含特定几种严格枚举）。',
        '针对时间窗引起的瞬断故障，先执行时间同步重启路由 NTP 服务确保时差小于 5 秒，立刻恢复。',
      ],
    },
    faqs: [
      {
        q: '为什么同样用苹果手机或 iPhone/Android 旗舰芯片，大家几乎都推荐首选 AES 而不是 ChaCha20？',
        a: '因为近代所有 iPhone（A 系列芯片）与主流高通/联发科 Android SoC 早就全部内建了专用的 ARMv8 AES 硬件单元，开启 AES-128-GCM 甚至比纯算力跑 ChaCha20 更省电池电力、发热更小。',
      },
      {
        q: '2022-blake3-chacha20-poly1305 的安全性会比 AES 版本低很多吗？',
        a: '完全不会。ChaCha20-Poly1305 与 AES-GCM 同属当代互联网 TLS 1.3 标准的顶级认证加密套件（如 Chrome 与谷歌服务器长期广泛使用），两者的密码学安全壁垒在当前算力时代均坚不可摧。',
      },
    ],
    references: [
      { label: 'SIP022 Cipher Suites & Hardware Recommendations', url: 'https://github.com/Shadowsocks/shadowsocks-org/blob/master/sip/sip022.md' },
      { label: 'OpenSSL Speed Benchmark Command Manual', url: 'https://www.openssl.org/docs/manmaster/man1/openssl-speed.html' },
    ],
    relatedSlugs: [
      'shadowsocks-2022-blake3-replay-protection',
      'vmess-deprecation-trend-and-time-sync-pitfall',
      'openwrt-nikki-mihomo-tproxy-new-generation',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'dalaoyun'],
    diagramId: 'TK-SVG-18',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-098',
    slug: 'hysteria2-brutal-congestion-control-explained',
    shelf: 'C3',
    title: 'Hysteria 2 为何能在高丢包公网跑满带宽？Brutal 速率控制原理与传统 BBR/CUBIC 本质差异',
    seoTitle: 'Hysteria 2 Brutal拥塞控制原理：高丢包公网跑满带宽算法及参数填写指南',
    seoDescription: '深入解释Hysteria 2 (Hy2)基于QUIC魔改的Brutal拥塞控制算法原理，图解1/(1-loss_rate)发包补偿机制与CUBIC/BBR的本质区别及up_mbps正确测量方法。',
    primaryKeyword: 'Hysteria 2 Brutal拥塞控制原理',
    searchIntent: '协议原理 / QUIC 拥塞控制',
    lead: '用普通 TCP 代理连上一台晚高峰跨境丢包率高达 10% 的普通公网美国小鸡，原本千兆服务器往往直接萎缩成几百 KB/s 甚至刷不出网页头像；可只要换上 **Hysteria 2**，同一条烂线居然又能奇迹般飙出几十上百兆满速流。这绝非什么突破物理极限的黑魔法，全赖它内置的堪称“蛮不讲理”的 **Brutal 速率控制引擎**。',
    principleSummary: '传统的拥塞控制算法（CUBIC、Reno 乃至 Google BBR）都是按照共享公共互联网的「绅士协议」设计的：只要在路上发现一定比例的数据包丢包（Packet Loss），算法立刻假定前面路口大塞车了，于是大幅度腰斩自己的发包速度给别人让道——但在跨境劣质线路或人为干扰的随机丢包面前，这种绅士退让简直是灾难，速度永远爬不起来。**Hysteria 2 Brutal** 则完全抛弃“猜网速”：它由你直接告诉客户端和服务器物理管道的真实带宽天花板，再通过实时统计真实丢包率 `loss_rate`，严格按 **TargetRate / (1 - loss_rate)** 自动超发补发，用强硬的稳态速率暴力冲穿高丢包泥潭。',
    sections: [
      {
        heading: '理解 `1 / (1 - loss_rate)` 补偿公式与双向速率约束',
        paragraphs: [
          '假设你实际本地宽带下行能力是 `100 Mbps`，此时跨境骨干网处于恶劣的 `20%` 随机丢包环境下：正常 TCP 协议遇到 20% 丢包早把窗口缩成乌龟爬；而 Brutal 会拿着你给的 `down: 100 Mbps` 目标值，结合刚刚收到的 ACK 反馈算出当下真实丢包率 `0.2`，于是直接按 `100 / (1 - 0.2) = 125 Mbps` 的发送脉冲平滑往外喷射 QUIC UDP 包。即使路上丢掉 20% 废包，刚好剩下稳稳的 100 Mbps 净有效数据完整抵达接收端！',
          '而且 Hysteria 2 最关键的一项机制优化是**协议握手阶段强制双向协商带宽参数**（Client `up` 与 Server `down` 取交集小值）。也就是说客户端没法自己虚报一个大数去攻击压垮服务器，服务端也有权通过自身的流控上限给单用户封顶保护整体集群平稳。',
        ],
      },
      {
        heading: '在 Mihomo 与官方 Hy2 配置中科学填入真实带宽基数',
        paragraphs: [
          '要想让 Brutal 像精密手术刀一样工作而不至于演变成破坏全网的盲目 UDP 洪水，核心前提只有一个：**必须用本机实测真实物理上限（或者略低于物理带宽的 85%）来填写 `up` 与 `down`**。哪怕你的机场/VPS 自称万兆，只要你家宽带上传只有 30Mbps、下载只有 300Mbps，这里也老老实实围绕真实宽带瓶颈去填。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo 中标准的 Hysteria 2 带宽参数与 Salamander 混淆配置',
          code: `- name: "Hy2-US-Brutal"
  type: hysteria2
  server: hy2.example.com
  port: 443
  password: "strong_hy2_password"
  # 严格填物理宽带实测上限的 80%~90%，如 30M 上传 / 300M 下载家庭宽带：
  up: "25 Mbps"
  down: "260 Mbps"
  sni: hy2.example.com
  alpn:
    - h3`,
        },
      },
      {
        heading: '必须清醒看待 Brutal 在共享专线中的双刃剑副作用',
        paragraphs: [
          '为什么高标准商业机场在主力的 IPLC/IEPL 专线上往往谨慎使用甚至禁用无限制 Brutal？因为在低丢包甚至零丢包的高品质专线内部，BBR 和常规协议本身就能跑满全部带宽，无端超发只会制造无意义冗余流量（白白花掉两倍成本的昂贵专线流量费）；且一旦十来个老哥同时开着满额 1000M Brutal 死扛专线带宽，会瞬间挤爆同机房其他用户的实时交互包。因此，Brutal 天生更适合直连低价公网高丢包路线、移动/长宽弱网晚高峰抢救。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '配置了 Hysteria 2 却连 BBR 都不如，跑起来一会儿掉网、路由器断流、视频甚至卡死。',
      diagnosis: [
        '优先核查你填入的 `up` / `down` 是不是写了盲目虚高的“1000 Mbps”，一旦超过物理宽带真实极限，超发包自己就会把家里光猫缓存堵爆触发运营商直接丢弃全部 UDP 包。',
        '测试当前本地运营商环境（尤其校园网、部分地区移动宽带和公司 Wi-Fi）是否存在彻底拦截一切高频 UDP 443/高位端口的阻断策略，如果确认被强硬 QoS 限制，需尝试配合端口跳跃或切回基于 TCP 的协议。',
      ],
    },
    riskAndRollback: {
      riskNote: '填错过大 `up/down` 参数，在低带宽环境（例如手机开着 4G 流量或酒店弱 Wi-Fi）继续强行 Brutal 喷射大流量 UDP 包，极易引发运营商防 UDP Flood 风控机制，甚至连累宽带账号短时间内全网 UDP 通信全断。',
      rollbackSteps: [
        '将客户端中的 `up` 与 `down` 设为物理实测带宽的 70% 重新测速，如若不想填写甚至可以全部留空（未设置具体数值时 Hysteria 2 会优雅地自动退回标准的友好型 BBR 拥塞控制）。',
        '若遭遇极端地区运营商夜间彻底封杀 UDP，果断切往备选标准 TCP+TLS/Reality 或 XHTTP 节点恢复稳定上网。',
      ],
    },
    faqs: [
      {
        q: '听说如果不填 `up` 和 `down`，Hysteria 2 就没效果了是真的吗？',
        a: '不是没效果，当客户端或者服务端不填带宽限制时，Hysteria 2 会优雅自动退化并采用标准安全的 QUIC **BBR** 算法运行。虽然没有 Brutal 那种极端高丢包下强行压路机的霸道拉升能力，但在常规网络下依然比普通老协议迅速而且完全杜绝了自爆堵车风险。',
      },
      {
        q: '为什么我开了 Hysteria 2 看后台消耗的机场流量似乎比普通节点略多一点？',
        a: '因为只要链路途中确实出现了 10% 的真丢包，Brutal 就实打实多发了 10%+ 的补偿重传包裹才把你的视频拉满，发出去撞丢在路上的那部分封包依然经过了服务器出口，自然真实消耗带宽流量（不过这通常只在重丢包链路显著感知）。',
      },
    ],
    references: [
      { label: 'Hysteria 2 Official Brutal Architecture Docs', url: 'https://v2.hysteria.network/docs/advanced/Brutal/' },
      { label: 'Mihomo Hysteria 2 Configuration Spec', url: 'https://wiki.metacubex.one/config/proxies/hysteria2/' },
    ],
    relatedSlugs: [
      'hysteria2-bandwidth-overshoot-and-isp-udp-qos',
      'hysteria2-port-hopping-dnat-and-isp-throttling',
      'tuic-v5-quic-0rtt-and-bbr-udp-relay',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'muguangjiasu'],
    diagramId: 'TK-SVG-16',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-099',
    slug: 'hysteria2-bandwidth-overshoot-and-isp-udp-qos',
    shelf: 'C3',
    title: 'Hysteria 2 带宽填太大反而断流卡死？解析虚标带宽引发 ISP UDP QoS 限速与缓冲膨胀',
    seoTitle: 'Hysteria 2带宽设置过大断流QoS限速：缓冲膨胀排查与临界值校准',
    seoDescription: '解析在Hysteria 2中虚标up_mbps/down_mbps超过物理宽带上限引发光猫缓冲膨胀(Bufferbloat)与ISP UDP QoS断流的机理，给出渐进降档测试找出安全临界值的实操方法。',
    primaryKeyword: 'Hysteria 2带宽设置过大断流QoS限速',
    searchIntent: '调优避坑 / Hysteria 2',
    lead: '“不是说 Hysteria 2 跑得快吗？我家里拉的千兆宽带，故意填了个 `down: 1000 Mbps` 想让它跑满，结果不仅速度没过百兆，反而在开始下载 5 秒钟后整个浏览器掉光、连国内网页一并全部失联十几秒！”这个反直觉的经典踩坑，完美演示了盲目调高 Brutal 目标带宽是如何自己把自己“撑爆”的。',
    principleSummary: 'Brutal 并不具备“感知路由器本地光猫物理堵塞”的直觉（一旦遇到拥堵引起的假性丢包，它不会放慢，反而误以为是运营商线路丢包并更加疯狂地执行 `1/(1-loss)` 乘法倍增发包！）。如果你填写的目标带宽超出了你真实宽带上限（比如实际手机只有 40Mbps Wi-Fi 吞吐却填写 500Mbps，或百兆猫上传只有 20M 却填 100M），数据包刚出你电脑就把光猫缓存队列瞬间填溢，造成极其严重的 **缓冲膨胀 (Bufferbloat)** 甚至触发宽带网关侧的 **UDP Flood 防护与 QoS 直接掐断连接**。',
    sections: [
      {
        heading: '理解致命的“虚标正反馈雪崩环路”',
        paragraphs: [
          '当真实的瓶颈就发生在你自家光猫、路由器 Wi-Fi 信号隔了两堵墙或者小区 30Mbps 上行限制上，而非跨境海缆时，你填写了 `up: 100 Mbps`。于是 Brutal 坚定地每秒往你家光猫塞入 100Mbps 数据流，光猫喘不过气被迫随机丢弃 70% 超额 UDP 包。',
          '灾难就在下一秒发生：服务器一看丢包高达 70%，以为是跨太平洋线路太烂，Brutal 立即把发包目标疯狂乘到 `100 / (1 - 0.7) = 333 Mbps` 往你家里猛砸！直接用无效垃圾数据包淹没整个家庭无线路由器队列，结果就是不仅代理挂掉，连带着微信、王者、系统全部一起卡成 PPT 直到连接彻底断流。',
        ],
      },
      {
        heading: '渐进降档测试找出不触发断流的物理甜点值',
        paragraphs: [
          '面对千兆宽带名义指标（实际上行极窄、甚至老旧笔记本 5GHz Wi-Fi 跨屋衰减）等复杂环境，切忌靠想象填数字。正确做法是在不走代理的原生本地网络下先测算真实上下行极限，然后按照 **80% 起步并执行渐进降档步测** 锁定零卡顿临界数值。',
        ],
        codeBlock: {
          lang: 'bash',
          title: 'Hy2 渐进降档寻优步骤与 Bufferbloat 延迟监控自检',
          code: `# 第 1 步：代理处于关闭状态，另开终端持续 ping 本地网关监控延迟基线（正常应 < 2ms）
ping -t 192.168.1.1   # Linux/macOS 用 ping 192.168.1.1

# 第 2 步：在直连测速网站获取此时实际上传 U0 和下载 D0 (例如 U0=35M, D0=300M)
# 初始填入 Hy2：up = 0.8 * U0 (28M), down = 0.8 * D0 (240M)

# 第 3 步：启动 Hy2 满速拉取大文件，同时紧盯第一步终端的网关 ping 延迟：
# - 若本地网关延迟暴涨到 50ms+ 且出现丢包，证明你的输入数值突破了本地硬件极限！
# - 每次按 20% 降档调整 up/down，直到满载下载时网关依然稳定在 < 5ms 且速度平滑不波动。`,
        },
      },
      {
        heading: '移动端出外网动态变化时的配置策略：开启自动 BBR 保平安',
        paragraphs: [
          '你在家里千兆 Wi-Fi 下测好的 `down: 300 Mbps`，到了第二天出门坐高铁切成信号只有 2 格的弱 4G（真实带宽跌到 15Mbps），如果你忘了修改配置，手机端依然会疯狂冲击 300M 直接把脆弱的基站无线接口干卡死。因此，移动端及频繁移动外出的设备**最省心健康的配置方式就是删掉 `up/down` 数值**，或者干脆设为极端保守值（例如 `up: 10 Mbps` / `down: 50 Mbps`），把狂暴流控留给有稳定固定宽带的家里桌面终端。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '每次一旦开启 Hysteria 2 看高码率视频，不仅视频没看上，家里同 Wi-Fi 下家人看抖音也直接跟着卡死。',
      diagnosis: [
        '第一时间调小并限制客户端里的 `up` 与 `down` 参数，或直接注释掉让算法回落成温和的 BBR 拥塞控制，通常立刻停止拖垮全屋网络。',
        '打开代理软件运行同时观察家里路由器后台或光猫页面，如果设备内置 QoS 极其简陋，在路由器开启 CAKE/FQ_CoDel SQM 队列管理也能极大防止单台机器霸占无线队列。',
      ],
    },
    riskAndRollback: {
      riskNote: '若使用部分机场或个人设置时未开带宽限制上限且遇国内省份严防大流量 UDP 攻击，持续暴走发包可能让你的家庭宽带公网 IP 短暂遭到运营商“夜间单方面丢弃 UDP 端口”惩罚策略锁定。',
      rollbackSteps: [
        '一旦发现整个家庭网络重启路由器之后依然对某几个海外 UDP 端口彻底哑火，立即停掉所有 Hysteria 2 / TUIC 类大发包客户端 15–30 分钟冷却恢复。',
        '直接清除客户端节点上的激进 `up` / `down` 字段覆盖，用回标准 TCP 协议节点继续工作。',
      ],
    },
    faqs: [
      {
        q: '为什么明明用的是商用机场的 Hysteria 2 节点，我没写 up/down 也会自己断流？',
        a: '如果未配置客户端限速且机场后台自己同样限制宽容度极低，同时遇到当地省级运营商在夜间 20:00–23:00 针对大流量非标准加密 UDP 实施强硬“QoS 切流（阻断或限速 1Mbps）”，哪怕不触发 Brutal 暴走也会断连，此时需要尝试搭配下文提到的端口跳跃机制或直接切换专线节点。',
      },
      {
        q: '如果我只限制 `down`，不填 `up` 行不行？',
        a: '不建议留一半填一半。由于上传通道（例如传图、并发高频小包发包请求）在国内普通家庭宽带上行窄得可怜（经常只有 30Mbps 左右），一旦上传侧没被约束住触发了丢包，同样会把整个连接的控制双向确认帧挤掉线。',
      },
    ],
    references: [
      { label: 'Hysteria 2 Official Bandwidth Configuration & Pitfalls', url: 'https://v2.hysteria.network/docs/getting-started/Configuration/' },
      { label: 'Bufferbloat & SQM Technical Overview (OpenWrt)', url: 'https://openwrt.org/docs/guide-user/network/traffic-shaping/sqm' },
    ],
    relatedSlugs: [
      'hysteria2-brutal-congestion-control-explained',
      'hysteria2-port-hopping-dnat-and-isp-throttling',
      'qos-sqm-cake-bufferbloat-under-proxy-load',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'sujie'],
    diagramId: 'TK-SVG-16',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-100',
    slug: 'hysteria2-port-hopping-dnat-and-isp-throttling',
    shelf: 'C3',
    title: 'UDP 单端口晚高峰被运营商 QoS 限速到 1Mbps？Hysteria 2 端口跳跃 (Port Hopping) 原理与配置',
    seoTitle: 'Hysteria 2端口跳跃Port Hopping配置：nftables DNAT映射绕过UDP QoS限速',
    seoDescription: '解析UDP单一目的端口在晚高峰遭ISP精准QoS限速的原因，给出Hysteria 2端口跳跃机制原理、服务端nftables DNAT端口段映射以及客户端ports周期切换写法。',
    primaryKeyword: 'Hysteria 2端口跳跃Port Hopping配置',
    searchIntent: '抗限速实操 / Hysteria 2',
    lead: '用 Hysteria 2 经常遭遇一种令人血压飙升的“灰犀牛现象”：刚连上那一分钟，测速跑出惊艳的两百多兆，满心欢喜开始看 4K 视频；结果才看三五分钟，带宽就像被人拉了手闸一样断崖暴跌死死卡在 `1Mbps`（或干脆丢包断开），更诡异的是只要手动换个端口或者重连一下，头两分钟又能再快起来。这正是遭遇了典型精准的**单五元组 UDP QoS 惩罚机制**，而专克它的杀手锏就是 **Port Hopping（端口跳跃）**。',
    principleSummary: '运营商骨干网和省网关路由器往往配置了动态策略流监控（DPI Flow Policer）：对于同一条长时间持续大吞吐传数据的 `[源IP:源端口 → 目的IP:固定UDP端口]` 五元组会话，一旦累计流量超过阈值，网关即自动对其打标并限速为 1–3Mbps 甚至掐断。**Port Hopping** 允许服务端其实依然只静静监听单一主端口（比如 `443`），而在服务器前端内核防火墙层面配置一组**大范围端口段 DNAT 转发**（例如 `20000–50000` 全部重定向给 `443`）；同时客户端每隔固定周期（如默认 30 秒）平滑无感地在 QUIC 连接底层主动换用端口段内的另一个全新目的端口发包。在运营商监控流眼里，它看到的永远是一连串刚开启几秒钟还没触发累充惩罚阈值的全新短连接，而 QUIC 自身的 Connection ID 机制完美保证上层所有视频观看和文件下载不断线、零感知切换！',
    sections: [
      {
        heading: '为什么能一边频繁换目的端口，一边却不踢断已经打开的下载连接？',
        paragraphs: [
          '如果换作传统基于四元组的 TCP 协议，客户端一旦中途更换服务器目标端口号，服务器必然不认这个全新四元组直接回复 RST 断开重连，一切正在传输的 SSH 终端或下载任务瞬间崩溃。',
          '但 Hysteria 2 根植于 **QUIC 协议**，而 QUIC 天生不靠 IP+端口认人，而是靠数据报文头明文区域的 **Connection ID（连接标识符）** 匹配会话！就算客户端从上一秒往服务器 `23456` 端口发包，下一秒切去打服务器的 `48912` 端口，只要经过服务器防火墙转手送进后端同一个进程，服务端一看报头里面的 Connection ID 完全没变，直接无缝无缝接续传递刚才的数据帧，做到真正丝滑不断线的迁移（Connection Migration）。',
        ],
      },
      {
        heading: '服务端 nftables/iptables 端口范围 DNAT 映射与客户端写法',
        paragraphs: [
          '想用端口跳跃必须同时满足“服务端开放转发范围”与“客户端写上 `ports` 范围字段”。千万注意别去直接暴力监听几万个真实进程端口（会导致操作系统句柄爆表），标准姿势是服务端内核只监听一个 `443` 端口，借助现代 Linux `nftables` 的一句 `redirect to :443` 低损耗无状态接管整段入向 UDP 流量。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: '服务端 nftables 端口映射命令 与 客户端 Mihomo ports 配置',
          code: `# 1. Linux 服务端用 nftables 将 UDP 20000-50000 映射给后端 443 端口
# nft add table inet hy2_hop
# nft add chain inet hy2_hop prerouting { type nat hook prerouting priority dstnat \; policy accept \; }
# nft add rule inet hy2_hop prerouting iifname "eth0" udp dport 20000-50000 counter redirect to :443

# 2. Mihomo 客户端节点 YAML 添加 ports 与 hop-interval 启用跳跃
- name: "Hy2-PortHopping-Node"
  type: hysteria2
  server: hy2.example.com
  port: 443
  ports: 20000-50000
  hop-interval: 30
  password: "strong_hy2_password"`,
        },
      },
      {
        heading: '使用端口跳跃避坑要点：防火墙同步放行与不要盲目开得太密',
        paragraphs: [
          '如果在云厂商控制面板（如阿里云轻量、AWS Security Group、Oracle OCI 等外部防火墙）上面还套了一层外置安全组，千万别忘了去厂商网页控制台把对应的 `UDP 20000–50000` 也全部放行入站，否则数据包在进你的云服务器操作系统之前就已经被云商外网盾给直接黑洞拦掉了。另外客户端的 `hop-interval` 切换间隔不要设得太极短（比如 1 秒钟跳一次），太高频的连续换端口反倒会撑爆家里老旧路由器的 NAT 状态表（conntrack 溢出）导致家用路由断网！保持 `30` 至 `60` 秒跳一次最为稳妥。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '配置了 ports: 20000-50000 后，客户端根本连不上节点或者恰恰跳了 30 秒第一次切端口时瞬间断流。',
      diagnosis: [
        '逐层排查服务端外层云厂商控制台「安全组 / 防火墙」与本机 `ufw` / `firewalld` 是否真的全放行了该 UDP 端口范围段。',
        '用 `nft list ruleset` (或旧版 `iptables -t nat -L -n -v`) 观察对应 `redirect` 规则命中计数器 (`packets/bytes`) 有没有在跳动增长。',
      ],
    },
    riskAndRollback: {
      riskNote: '若客户端设备位于极其老旧甚至限制严格的公网 NAT 网络后面（如老款仅支持极小 `nf_conntrack_max` 会话容量的劣质公寓路由），高频 Port Hopping 每次切换目标端口都会占用一条全新防火墙 NAT 映射表项，持续满负载下有可能撑满路由转发内存表。',
      rollbackSteps: [
        '删除客户端配置中的 `ports` 与 `hop-interval` 两行，立即退回默认单主端口 443 验证基本连接是否流畅。',
        '在服务端若操作防火墙规则失误影响既有业务，执行 `nft delete table inet hy2_hop` 一秒彻底拆除范围 DNAT 重定向规则恢复原状。',
      ],
    },
    faqs: [
      {
        q: '商用机场面板支持 Hysteria 2 端口跳跃吗？还是只能自己自建？',
        a: '部分专门针对高并发流媒体优化或主打 Hy2 的商业机场已经直接在服务端部署了端口段池并下发带 `ports` 参数的订阅；如果你发现机场原厂 Hy2 依然在本地运营商晚上卡 1M，先别急着自己硬加 `ports`（对方服务端根本没映射那几个端口段你加了反而必断！），需先确认机场公告明确支持及给出合法端口号段。',
      },
      {
        q: '我的服务器开启了端口跳跃之后，除了主端口 443 还能用这个段位里的端口给其它业务吗？',
        a: '只要 `prerouting` 阶段配置了整段 `20000-50000` 全向 `:443` 拦截转向，这三万个 UDP 端口就都被专权导流进 Hy2 服务里去了（注意规范仅仅是 **UDP** 协议被转发，同端口范围的 TCP 服务一般不受影响，但为了条理清晰仍建议划出独立不被其它 UDP 软件占用的清洁区间段）。',
      },
    ],
    references: [
      { label: 'Hysteria 2 Official Port Hopping Guide', url: 'https://v2.hysteria.network/docs/advanced/Port-Hopping/' },
      { label: 'Netfilter nftables Redirect & NAT Wiki', url: 'https://wiki.nftables.org/wiki-nftables/index.php/Performing_Network_Address_Translation_(NAT)' },
    ],
    relatedSlugs: [
      'hysteria2-brutal-congestion-control-explained',
      'hysteria2-bandwidth-overshoot-and-isp-udp-qos',
      'tuic-v5-quic-0rtt-and-bbr-udp-relay',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'langwang'],
    diagramId: 'TK-SVG-17',
    updatedAt: '2026-12-10',
  },
];
