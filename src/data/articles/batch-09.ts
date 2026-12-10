import type { FullArticleRecord } from '@/types/core';

export const BATCH_09_ARTICLES: FullArticleRecord[] = [
  {
    id: 'TK-201',
    slug: 'stun-turn-and-ice-leak-in-electron-video-apps',
    shelf: 'C5',
    title: 'Zoom、Discord 与腾讯会议同时使用时的媒体流分离：保障海外会议高清同时不让国内会议绕远路',
    seoTitle: 'Zoom Discord和腾讯会议分流配置：进程与域名分离防音视频绕路卡顿',
    seoDescription: '解决远程工作同时开启Zoom、Discord与国内腾讯会议/飞书视频时，因音视频媒体UDP/STUN走错出口导致画质糊成马赛克及隐私IP互漏的问题，给出基于PROCESS-NAME与媒体域名的精准直连/代理分流规范。',
    primaryKeyword: 'Zoom Discord和腾讯会议分流配置',
    searchIntent: '音视频优化 / 混合办公',
    lead: '跨国研发日常经常上午用腾讯会议、飞书同国内团队对齐需求，下午切换 Zoom 或 Discord 语音跟海外客户、开源贡献者连麦讨论架构。可只要同一套粗放代理规则笼统罩上去：不是腾讯会议卡顿掉包声画不同步，就是连着 Discord 语音房间全程转圈报错 `RTC Connecting`——根本症结在于**音视频媒体流高度依赖实时无状态 UDP 通道，一旦国内外会议软件走错管子甚至互相漏出 STUN 候选路径就会立刻丢帧**。',
    principleSummary: '实时音视频通讯 (WebRTC/ICE) 的通信流程与普通网页完全不同：信令与聊天登录通过 `TCP 443` 维持，而真正承载声音与屏幕共享画面的是基于 **`UDP` 的媒体协商池 (ICE/STUN/TURN)**——如果客户端仅启用普通系统 HTTP 代理，腾讯会议/Zoom 的媒体包通常直接绕过 HTTP 代理直奔物理网卡；但如果启用了全盘接管 UDP 的 **`TUN` 虚拟网卡**，所有会议包都会落入代理核心裁决。只有通过 **`PROCESS-NAME` 进程级精准切分**（国内会议应用直出 `DIRECT`，海外专用通讯走明确开启 `udp: true` 的低抖动专线节点），才能兼得双边高清与真实 IP 边界安全。',
    sections: [
      {
        heading: '理解媒体流（ICE/STUN）为何对绕路和禁 UDP 零容忍',
        paragraphs: [
          '当你在腾讯会议点击共享屏幕，每秒钟客户端都会向国内就近接入的音视频媒体中继服务器狂喷几十上百帧高优先级 UDP 报文。一旦配置失误把腾讯会议的进程或媒体 IP 丢进了香港甚至美国节点再弯回上海接入节点，本来 12ms 的本地媒体延迟直接暴涨到 180ms 并发往境外绕大圈，还白白消耗大量付费机场流量！',
          '反观连接 **Discord 语音频道或海外国际版 Zoom 会议**时：不仅要求走稳定的海外线路绕开国际公网跨洋晚高峰丢包，还**极其挑剔节点对 `UDP Relay` 的支持完整度**！如果选了一条悄悄禁掉了 UDP 转发或者丢包严重的劣质单线路节点，Discord 会瞬间陷入经典的 `No Route / RTC Connecting` 无限等待。',
        ],
      },
      {
        heading: 'Mihomo 桌面端按进程兼域名精确拆流配置（国内会议直连 + 海外语音高稳 UDP 专线）',
        paragraphs: [
          '在桌面客户端（Windows / macOS）开启 `TUN` 且设置 `find-process-mode: strict`（严格精确抓取本地应用进程名）后，就能写出犹如外科手术般干脆利落的音视频分离清单——国内会议应用全部走第一顺位 `DIRECT` 绝不拐弯；海外协作工具指派到专门筛选过带稳定 UDP 支持的低抖动节点组。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo 桌面端隔离腾讯会议/飞书与 Discord/Zoom 媒体流分流方案',
          code: `find-process-mode: strict

rules:
  # 1. 国内音视频会议客户端进程直接全盘免代理直出（低延迟兼零流量消耗）
  - PROCESS-NAME,wemeetapp.exe,DIRECT
  - PROCESS-NAME,TencentMeeting,DIRECT
  - PROCESS-NAME,Feishu.exe,DIRECT
  - PROCESS-NAME,Lark,DIRECT

  # 2. 海外高交互音视频工具走明确开启 UDP 转发且稳定的低抖动专线分组
  - PROCESS-NAME,Discord.exe,🎙️ 海外低抖动语音组
  - DOMAIN-SUFFIX,discord.gg,🎙️ 海外低抖动语音组
  - DOMAIN-SUFFIX,discord.media,🎙️ 海外低抖动语音组
  - DOMAIN-SUFFIX,zoom.us,🎙️ 海外低抖动语音组`,
        },
      },
      {
        heading: '如果是软路由透明代理接管，无法获取电脑进程名怎么分流？',
        paragraphs: [
          '千万记住：软路由（OpenWrt）处于局域网网关边界，它看不到远在笔记本上面运行的 `Discord.exe` 进程名！因此在路由器端，应确保把常见国内会议服务端域集（`GEOSITE,tencent`、`DOMAIN-SUFFIX,wemeet.qq.com`、`DOMAIN-SUFFIX,feishu.cn`）与 `GEOIP,CN,DIRECT` 置顶，并额外放行常用国产实时通讯的 **STUN/媒体中转网段** 走直连；而面向海外团队使用的专用 `discord.media`、`zoom.us` 后缀则交由明确支持 `udp: true` 的高可用节点。',
        ],
      },
    ],
    troubleshooting: {
      symptom: 'Discord 聊天文字发图都很快，但一进语音频道左下角就一直卡着黄色 `RTC Connecting` 甚至直接报 `No Route`。',
      diagnosis: [
        '第一时间排查你目前选用的那个代理节点配置文件中是否漏开 **`udp: true`**（或者机场后台干脆对这组低价节点禁用了 UDP 转发支持），尝试在面板换一个确认支持全双工 UDP 的香港/日本/新加坡主力节点测试！',
        '打开代理软件的「连接 (Connections)」面板并搜索 `UDP` 或 `discord.media`，查看语音数据包到底有没有正常钻进代理隧道——如发现它走错了直连 `DIRECT` 撞墙超时，需立即将 `discord.media` 与 `discord.gg` 明确加进代理列表（并检查客户端 TUN 模式是否已启动接管 UDP）。',
      ],
    },
    riskAndRollback: {
      riskNote: '如果在高度注重隐匿本地公网位置的特定跨国会议或独立敏感浏览器窗口下使用了上述放行全部媒体直连的配置，注意不要误把同样需要隐藏本地位置的海外 WebRTC 会话划进直连 STUN 白名单，以免直接吐露真实家宽地址。',
      rollbackSteps: [
        '开腾讯会议突然声音卡顿时，最直接 3 秒钟救急办法：直接暂停电脑本地代理客户端的 TUN 模式（或者点击系统托盘将办公模式切至仅规则系统代理），腾讯会议原生直出流立刻恢复满格清晰！',
        '若启用 `find-process-mode: strict` 后部分特殊老客户端或软路由报错无法识别进程匹配规则，在软路由上移除 `PROCESS-NAME` 语句改为纯 `DOMAIN-SUFFIX` / `GEOSITE` 规则实现跨设备通用分流。',
      ],
    },
    faqs: [
      {
        q: '“开着国内腾讯会议或微信桌面语音通话，明明没有卡顿，但代理面板连接数里却一直在增长，正常吗？”',
        a: '正常。因为只要在配置里通过 `PROCESS-NAME` 把它们正确拦截并路由去 `DIRECT` 直连了，面板连接监测里面确实还会显示出一行 `wemeetapp.exe -> DIRECT` 的记录代表“内核看见了这个请求并帮它走了直连”，只要出口策略写的是 `DIRECT` 而非你的付费节点，就既不吃机场一分钱流量也没有走任何海外绕路！',
      },
      {
        q: 'Zoom 国内版和国际版域名规则会不会混在一起导致登录企业内部会议失灵？',
        a: '需要注意区分！不少跨国企业或国内分公司使用的 Zoom 会自动接入中国内地特设接入域（如 `*.zoom.com.cn`）以获得十几毫秒超低延迟，而访问国际主站或跨国多方会议时走 `zoom.us`。在规则中确保把 `.cn` 结尾的国内商业会议域名留在 `DIRECT`，只让国际域按需要分流给稳健海外低抖动节点。',
      },
    ],
    references: [
      { label: 'Zoom Network Firewall & Proxy Ports Requirements', url: 'https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0060548' },
      { label: 'Mihomo Process Matching & Rules Spec', url: 'https://wiki.metacubex.one/config/rules/#process-name' },
    ],
    relatedSlugs: [
      'webrtc-stun-ip-leak-in-browsers-and-electron',
      'zoom-slack-teams-split-audio-packet-loss-fix',
      'clash-process-name-vs-domain-routing-pitfalls',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-28',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-202',
    slug: 'ipv6-ula-vs-gua-and-nat66-controversy-in-proxy',
    shelf: 'C5',
    title: '家宽每次重拨 IPv6 前缀都变怎么办？ULA 内网地址 vs GUA 公网前缀与代理网关 NAT66 利弊分析',
    seoTitle: '动态IPv6前缀旁路由NAT66代理问题：ULA vs GUA前缀漂移治理方案',
    seoDescription: '深入解释家用光纤宽带每逢断线重拨运营商即动态更改分配的IPv6 PD公网前缀(/60或/64)后导致家庭软路由与旁路由IPv6失效甚至外泄的机制，冷静权衡ULA+NAT66折中模式与直接精简关闭IPv6代理的工程代价。',
    primaryKeyword: '动态IPv6前缀旁路由NAT66代理问题',
    searchIntent: 'IPv6 架构 / 软路由',
    lead: '家里宽带每次光猫重连或每周例行重拨，三大运营商下发下来的 IPv6 公网前缀（Prefix Delegation）就会悄悄变一个新号！在单机或者硬路由直出场景下这不算啥大事，可一旦放进讲究严密前缀匹配的 **OpenWrt 单臂旁路由 / 家庭透明代理网关**——昨晚手填或绑死的旧 IPv6 旁路由网关一觉睡醒彻底失联，甚至电脑身上还死挂着昨天失效的旧前缀兼带着今天新发下来的公网 GUA 地址直冲出国彻底甩开旁路由！',
    principleSummary: '家庭网关下全屋终端拿到的主要有两类 IPv6 地址：**GUA (`2xxx:...` 全球唯一单播公网地址，每次拨号极可能变化，且按 RFC 6724 具有最高出网优先级)** 与 **ULA (`fd00::/8` 本地唯一私网地址，类似 IPv4 里的 `192.168.x.x`，永久不变却绝不可直接路由上公网)**。在动态前缀家宽中运行旁路由代理如果非要死磕支持双栈 IPv6，就会撞上一道艰难抉择：要么放开复杂脆弱的**无状态前缀跟踪 + 静态旁路路由（极难调试且易残存旧前缀引发泄密！）**，要么借鉴 IPv4 思维给设备配 **ULA 固定地址并配合网关上的 `NAT66`（把内网恒定 ULA 转换成出站实时动态 GUA 或送进代理内核）**——虽然违背“纯洁端到端不用 NAT”的学院派 IPv6 教条，却能把稳定旁路由的复杂度降到普通人可控级别。',
    sections: [
      {
        heading: '动态 PD 前缀变化如何搞崩单臂旁路由的 IPv6 透明接管',
        paragraphs: [
          '设想你有一台纯正硬主路由拨号发着不停变化的新前缀 `2408:8240:1234:...`，旁边挂着 OpenWrt 旁路由。如果你像 IPv4 一样试图告诉手机“请手动把你的网关指给旁路由，顺便拿上公网地址上网”：',
          '第一天主路由通过 RA 广播给全屋发公网前缀，手机兴冲冲连上了主路由自己的原生 IPv6 网关（压根彻底跳过了你的旁路由，详见 TK-140 问答！）；而即使你费尽九牛二虎之力把主路由关掉只留旁路由通告新前缀，第二天半夜光猫重拨换了号变成 `2408:8240:9999:...`，整个局域网在过渡期间新旧两组地址并存撕裂，甚至防火墙写死的旧前缀规则全员抓瞎！',
        ],
      },
      {
        heading: '查看路由器当前 GUA/ULA 分配状况与实用折中治理策略',
        paragraphs: [
          '面对动态前缀家宽，不要一上来就盲目迷信“全屋开启炫酷纯正无 NAT 双栈透传兼科学代理”！先用命令行搞清路由器自己当前到底拿到的是几位的 `PD`（有些省只给你下发极小没法继续往下切分子网的 `/64`，甚至干脆是单层），再冷静从底下三套实战策略挑选最适合自己精力预算的那一条。',
        ],
        codeBlock: {
          lang: 'bash',
          title: 'OpenWrt 终端核对当前宽带分发的动态 IPv6 PD 前缀长度与 ULA/GUA 状态',
          code: `# 1. 查看 WAN6/LAN 口获得的全球单播 IPv6 地址(scope global dynamic)及 ULA(fdxx)
ip -6 addr show | grep -E "inet6 |scope global"

# 2. 观察当前路由器默认向局域网分配的 IPv6 默认路由与有效剩余寿命 (valid_lft)
ip -6 route show

# 3. 检查是否配置启用了 OpenWrt ULA 本地固定前缀：
uci get network.globals.ula_prefix`,
        },
      },
      {
        heading: '面向家庭用户的三条现实稳妥路径：别为了虚荣去背无底洞运维债',
        paragraphs: [
          '**路径 1（最省心高可用、95% 用户首选）：仅在“不走旁路由的 NAS / 直连主机”保留直接用主路由的原生动态 IPv6（用于外网 BT 和 DDNS 连回家），而把一切需要科学代理分流的电脑/手机全权留在纯净稳定的 IPv4 旁路网关（关掉旁路由向客户端派发外网 GUA、仅配 `dns.ipv6: false`）**！机场出口绝大多数本就主要是纯 IPv4 优化专线，这一招一秒消除全网 99% 动态前缀漂移和泄露事故！',
          '**路径 2（一体式主软路由全栈直管全屋）**：直接放弃单臂旁路由架构，上高性能软路由自己担纲 PPPoE 主拨号（详见 TK-141），由主软路由亲自收管真实原生 PD 兼在本地运行 **`HomeProxy / Nikki` 开启本地原生 IPv6 TProxy**，并在规则内严密屏蔽未经代理许可的国际 IPv6 放行。',
          '**路径 3（极客单臂旁路由折中妥协：`ULA` 静态网关 + 软路由 `NAT66`）**：彻底在主路由闭嘴禁止向客户端瞎广播变动的 GUA，只允许旁路由向手机发一个恒久不变的 `fdxx::/64` ULA 内部固定地址及 `::1` 默认网关，旁路由出口借助 `NAT66 (Masquerade6)` 接住并把要直连国内的那部分流量无缝映射回宽带实时变化的新生 `WAN6` GUA 上网——完全消除旧前缀残存泄露，缺点是设备直连国内网站不再有独立公网 IPv6 被直接反向入站连入且需要较扎实防火墙理解基础。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我给家里软路由同时配好了 ULA 跟 GUA，但在浏览器跑双栈网站测试时系统居然直接无视代理，总是默认跳回纯 IPv4 或者彻底卡顿几秒才打开！',
      diagnosis: [
        '优先排查 **RFC 6724 的地址选择优先级大坑**：如果设备身上既有 `fd00::/8` ULA 私网前缀，又有公网 IPv4 (`10.27.42.x`)，**绝大多数现代操作系统遵循 RFC 6724 规定：觉得“ULA 是非公网内网私有地址，而公网 IPv4 有真实互联网路由能力，所以当一个站点同时有 A 记录 (IPv4) 和 AAAA 记录 (IPv6) 且系统本身只有 ULA 而没有公网 GUA 前缀时，OS 默认会自动把 IPv4 排在 ULA IPv6 前面（从而完全无视 ULA 的 IPv6 出站代理！）”**——这正是为什么搞半天 ULA+NAT66 常常突然莫名不工作或者全走回 IPv4 的根本设计规矩！',
        '若确定机场落地本身根本不提供靠谱全球高速原生 IPv6 出口，强求 ULA+NAT66 去跑双栈不仅白费精力还毫无速度收益；老老实实遵循 **路径 1** 在代理分支干脆利落关闭对外网 `AAAA` 响应和隔离 GUA 通告才是最优雅工程选择。',
      ],
    },
    riskAndRollback: {
      riskNote: '在不懂原理的情况下胡乱跟风照搬开启路由器 `NAT66` 全盘地址转换兼强行给设备广播非标私有 IPv6 前缀，除了引发上文提及的协议优先级倒挂降级、还极易导致内网依赖公网 IPv6 直连 P2P 的设备出现端口映射彻底失败以及无法远程精准溯源。',
      rollbackSteps: [
        '一旦发觉家庭网启用复杂 ULA/NAT66 后出现打开国内网银、淘宝莫名白屏等两三秒的 Happy Eyeballs 超时降级症状，立即进入 OpenWrt 接口设置撤销自定义的 ULA 广播及关闭试验性 `NAT66` 伪装规则。',
        '退守至极其纯净稳固的分工体系：核心需要科学分流的桌面/移动端老老实实通过单一清晰的 IPv4 隧道出站，NAS 等纯内网直出设备走原生主路由无障碍双栈通道，各安其道互不扯皮。',
      ],
    },
    faqs: [
      {
        q: '“我能不能直接用光猫主路由分配动态公网 GUA 给手机，只是在旁边写个脚本每天定时改一下代理旁路由的地址就行？”',
        a: '极其痛苦且脆弱的折腾路！国内很多地区宽带光猫不仅改完重拨会发新前缀，而且**断网重连那一瞬间旧前缀在操作系统网卡里还有几十分钟甚至两小时的“已弃用但未消失残留有效期 (Preferred/Valid Lifetime)”**，更要命的是只要主路由自己在局域网里喊着通告（Router Advertisement），苹果和安卓手机都会把这台**主路由自己**加进默认网关列表里去——根本不经过你的旁路由！除非主路由彻底哑火不喊或者使用一体化主软路由，否则在单臂旁路由上面硬玩动态真实 GUA 远比想象中麻烦百倍。',
      },
      {
        q: '“那为什么现在大家总说要支持 IPv6 了，但绝大多数靠谱高端机场还是默认几乎清一色只推纯 IPv4 落地节点居多？”',
        a: '因为现实世界跨境中转与服务生态极其复杂：大量廉价流媒体解锁或风控极严的数据中心反而在 IPv6 段风控极其混乱、很多三方核心分流数据库针对千变万化的 `/64` IPv6 归属维护精准度也远不如成熟稳定的 IPv4，外加大量国内家庭用户连本地双栈分流都极易写漏导致瞬间暴露真地址！所以在稳定高于一切的生产力代理领域，成熟可靠的双栈防泄露屏蔽 (`ipv4_only`) 反而是保证体验稳如泰山的务实共识。',
      },
    ],
    references: [
      { label: 'IETF RFC 6724: Default Address Selection (ULA vs IPv4 Precedence)', url: 'https://datatracker.ietf.org/doc/html/rfc6724' },
      { label: 'OpenWrt Official IPv6 Configuration & NAT6 Docs', url: 'https://openwrt.org/docs/guide-user/network/ipv6/ipv6.nat6' },
    ],
    relatedSlugs: [
      'ipv6-dual-stack-leak-when-proxy-only-handles-ipv4',
      'single-arm-side-router-dhcp-and-asymmetric-routing',
      'sing-box-ipv6-strategy-prefer-ipv4-vs-ipv4-only',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-27',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-203',
    slug: 'apple-apns-push-notifications-direct-rule',
    shelf: 'C5',
    title: 'iPhone 开梯子后微信、外卖消息延迟推送？确保 Apple APNs (`*.push.apple.com`) 直连与绕过嗅探',
    seoTitle: 'iPhone开代理后微信推送延迟APNs直连：17.0.0.0/8规则与skip-sniffer配置',
    seoDescription: '彻底解决苹果iPhone/iPad长开Shadowrocket/Stash或连入家中软路由后，锁屏状态下微信、支付宝、外卖通知莫名延迟十几分钟甚至不弹通知的故障，解释Apple APNs推送长连接17.0.0.0/8直连与免嗅探机制。',
    primaryKeyword: 'iPhone开代理后微信推送延迟APNs直连',
    searchIntent: 'iOS 日常痛点 / 推送修复',
    lead: '用苹果 iPhone 的人每天都在享受极度省电的统一消息推送：就算把微信甚至外卖 App 从后台划掉杀光，只要别人给你发一条语音，手机黑屏状态照样 0.5 秒准时震动亮起！可奇怪的是，一挂上某些刚搜来的复杂规则模板或者连回家里配置得稀里糊涂的软路由，微信消息经常要在熄屏时石沉大海——非要你自己点亮屏幕解开锁、打开微信等顶部转两秒“收取中…”才哗啦啦全涌进来！罪魁祸首正是你一不小心把苹果的后台消息大动脉 **APNs 推送长连接** 给塞进代理隧道里切得七零八落了。',
    principleSummary: 'iPhone 全机器所有系统和应用（微信、快递、银行入账、iMessage）的消息推送根本不是每个 App 自己偷偷在后台连网！全部依赖苹果系统内核唯二维持的那一条极低功耗 TCP 长连接直连 **Apple APNs（Apple Push Notification Service，固定归属苹果全网专有 A 类超级保留段 `17.0.0.0/8`，主流端口 `5223` 及部分备用 `443/2197` 与域名 `*.push.apple.com`）**。一旦你没在分流和嗅探白名单里绝对放走它，每次节点测速重连或者闲置清理就会亲手掐断那条脆弱的唯一系统推送长连接，而且如果开启了代理核 `sniffer` 强行去嗅探某些专有认证推送包更会直接把苹果长连接卡死重置！',
    sections: [
      {
        heading: '苹果 APNs 推送流量的独有特征与“千万别送进代理”的原因',
        paragraphs: [
          '苹果公司在互联网刚起步的时代就极其霸道地注册了整整一个 `/8` 超级 IPv4 巨型地址段——**`17.0.0.0/8`**（包含一千六百万个 IP 地址，全地球上**百分之百纯粹只有苹果 Apple 一家公司自己用**，绝无任何第三方夹杂污染！），而其中全天候推送长连接最常使用 **TCP `5223` 端口**（并在受限网络回落 `443`）去连 `courier.push.apple.com` 一类的集群。',
          '而且国内哪怕最严的网络环境也几乎保持着对 Apple 官方全球推送服务器 `push.apple.com` 稳定高速直连的良好互通状态！如果你强行让这根连接绕道飞去你机场那个隔几分钟测速切一次线的香港节点（或者遇上节点晚高峰断流重连一次，手机后台长连接一旦断开又没唤醒系统重新抢注令牌，往往要等整整 `15–28 分钟` 心跳超时重探后系统才会重启推送通道！），难怪消息全部丢失滞后！',
        ],
      },
      {
        heading: '全端通吃完美救命规则：APNs 直连置顶 + 禁用 Fake-IP + 强制 `skip-sniffer` 豁免！',
        paragraphs: [
          '千万别以为光在最后写一行 `DOMAIN-SUFFIX,push.apple.com,DIRECT` 就万事大吉！由于 iOS 系统底层维护推送守护进程 (`apsd`) 极其特殊，常常**直接拿着纯 IP 连向 `17.x.x.x:5223`**（甚至压根不经过你的高层域名判断或者带有特定苹果内部凭证交互）。因此必须立下完整**“四维一体护卫盾”**：① 放行域名进 `fake-ip-filter` 拿真 IP；② 规则顶端置顶加死 **`IP-CIDR,17.0.0.0/8,DIRECT,no-resolve`** 与域名后缀直连（注：若是外区 Apple TV 看流媒体或者 iCloud 私有同步需求另有讲究，对纯推送 `*.push.apple.com` 与 `5223` 端口绝无争议必直连！）；③ 代理内核 **`sniffer` 明确把 `+.push.apple.com` 加进 `skip-domain` 白名单**绝不伸手窥探打断！',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo / Clash 全端确保 iPhone 消息零延迟推送的标准 APNs 豁免方案',
          code: `dns:
  fake-ip-filter:
    - '+.push.apple.com'

sniffer:
  skip-domain:
    - '+.push.apple.com'   # 关键：绝对禁止对苹果官方推送握手包执行 Sniffer 嗅探等待！

rules:
  # 置顶最前排位置放行苹果推送专属域名及经典推送 5223 端口与苹果 17 段核心服务直连：
  - DOMAIN-SUFFIX,push.apple.com,DIRECT
  - DST-PORT,5223,DIRECT
  # 若你日常无需通过代理访问苹果官网特定外区美区商店功能(如需美区商店购买请仅对推送域名与5223直连，勿全放行整个 17/8！)
  # 更稳妥精细做法（不误伤美区 App Store 浏览加载）：仅直连推送域名与 5223 端口兼局部推送段！`,
        },
      },
      {
        heading: '极其关键的细节纠正：为什么更推荐放行 `push.apple.com` 与 `5223` 而非粗暴放行整个 `17.0.0.0/8`？',
        paragraphs: [
          '看到很多老旧教程写着无脑置顶一条 `IP-CIDR,17.0.0.0/8,DIRECT,no-resolve`！且慢——想一想今天你买苹果手机上梯子的另一个重要需求是什么？可能是顺手挂着美区 Apple ID 去 App Store 下个海外软件、或者看 **Apple TV+ 剧集**（全在 `17.0.0.0/8` 苹果自己的自建数据中心与 CDN 网段里！）。如果你不加分辨把整个 `17.0.0.0/8` 一刀全部打死走 `DIRECT`，不仅上面说的美区商店下载缓慢（因为国内直连某些海外区域苹果边缘速度惨不忍睹）兼 Apple TV+ 彻底失灵，甚至苹果内置一些需要特定海外区域才触发的服务全部被迫直连国内暴露！**精准置顶放行 `DOMAIN-SUFFIX,push.apple.com,DIRECT` + `DST-PORT,5223,DIRECT` + `fake-ip-filter` 与 `skip-domain` 才是不误伤任何海外苹果服务的最高雅精确解法！**（如果完全不看美区资源仅用国区账号，顺便放行 `GEOSITE,apple@cn` 即可享国内 App Store 跑满千兆高速下载！）',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我在配置文件里加好了全部推送直连白名单，怎么 iPhone 熄屏之后微信和支付宝偶尔还是卡着不弹提示？',
      diagnosis: [
        '查两个系统自身状态坑：**① 检查 iOS 客户端软件本身的运行稳定性和「按需连接 / 断开时清除活跃连接」设置**——如果你开了极其频繁每分钟自动重连重启隧道的激进脚本（或者使用了老版存在内存泄漏被 iOS 系统每 5 分钟暴力查杀重启一次的劣质客户端！），每次 `PacketTunnel` 被杀重拉会导致整个系统重新分配路由表引起短暂全网闪断；',
        '② **进入 iPhone 「设置 → 通用 → 后台 App 刷新」与确认没有开启全局超级「低电量模式 (Low Power Mode)」**，极端省电模式下 iOS 自身会大幅拉长外部通知与后台唤醒间隔。排查时最简单对比法是暂时关掉软件一晚上对比确定是否确由隧道插件引发。',
      ],
    },
    riskAndRollback: {
      riskNote: '若在没有区分国内区与美区服务的前提下，随手在软路由最顶端硬抄了一句涵盖全苹果家族全部地址的 `IP-CIDR,17.0.0.0/8,DIRECT` 兼强行 `GEOSITE,apple,DIRECT`，将会导致你美区 Apple Store 刷不出图、下载慢如牛爬甚至 Apple Music 美区高音质与 Apple Intelligence 区域验证失败失效！',
      rollbackSteps: [
        '发现美区 App Store 突然极其缓慢或某些苹果海外专属服务报错地区不支持时，立即删去大而化之的宽泛 `17.0.0.0/8` 直连行，改用精细的 `GEOSITE,apple@cn,DIRECT`（仅放行苹果中国区 CDN 更新、国内 iCloud 云上贵州与本地下载加速）配合 **`push.apple.com`** 与 **`5223`** 精准放行！',
        '手机遇到刚改完规则长连接依然还挂着刚才错误通道上没断开的残留连接，开启 iPhone 飞行模式等 5 秒关闭即可强制 `apsd` 服务重拨一条崭新直连干净通道！',
      ],
    },
    faqs: [
      {
        q: '“在 iPhone 小火箭 Shadowrocket 里勾选配置里面的 `bypass-system = true` 能直接救活微信消息推送吗？”',
        a: '能救活大部分情况！在 Shadowrocket 的 `[General]` 模块默认加上 `bypass-system = true` 与 `skip-proxy` 相关设置就是苹果生态极其贴心的系统保底机制——它允许由苹果操作系统自己发起的某些特殊系统级守护进程（含默认 `apsd` 推送及系统定位/校时等核心系统组件）安全绕开包拦截直连，兼顾稳定性与极低省电开销！但如果你是从软路由 Wi-Fi 外部透明接管整台 iPhone（此时手机根本没装代理软件，数据包全是出了手机才砸进你的路由器里！），路由器看不到这是不是“系统进程”，此时就全靠本文那一套 `push.apple.com` + `5223` + `skip-domain` 规则来挽救！',
      },
      {
        q: '为什么安卓手机（如小米、华为、OV）挂上梯子之后通常不会因为什么 APNs 而收不到微信通知？',
        a: '因为各大国产安卓手机拥有各家系统厂商深度内置在国行 ROM 里面的本土系统级推送通道（小米推送、华为 HMS Push、OPPO/vivo Push，走国内大厂自有服务器端口）以及部分 App 自己驻留白名单后台心跳——只要按照 TK-078 和前面讲过的做好 `GEOSITE,cn,DIRECT` 与应用黑名单绕过（让微信和国产软件压根不走 VPN 通道），国产推送渠道本身安稳无比不受一丝外网代理波及！（相反，如果是用海外谷歌全家桶 Pixel 手机依赖 **FCM `mtalk.google.com:5228`** 推送，那就反过来务必保证 `mtalk.google.com` 与端口 `5228` 稳稳畅通穿过一条不断线的代理通道兼绕过不合理短休眠！）',
      },
    ],
    references: [
      { label: 'Apple Support: TCP and UDP Ports Used by Apple Software Products (APNs 5223)', url: 'https://support.apple.com/en-us/103229' },
      { label: 'Mihomo Sniffer Skip-Domain Documentation', url: 'https://wiki.metacubex.one/config/sniff/' },
    ],
    relatedSlugs: [
      'clash-sniffer-tls-sni-and-http-host-domain-recovery',
      'apple-app-store-slow-download-via-cdn-direct',
      'ios-shadowrocket-deep-guide-and-apple-id-safety',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-28',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-204',
    slug: 'payment-privacy-and-crypto-vs-alipay-risk-boundaries',
    shelf: 'C5',
    title: '机场购买付款安全边界：为什么大额资金账户应避开不明跳转、优先检查 HTTPS 收银台域名？',
    seoTitle: '购买机场付款方式安全注意事项：收银台域名核对与小额月付风险边界',
    seoDescription: '冷静梳理购买网络工具服务时的支付消费风控与安全合规边界：核查付款跳转域名的真实性避免二次钓鱼篡改、防范高额预充长期年付跑路损失，坚守按月/按季极简小额消费守则。',
    primaryKeyword: '购买机场付款方式安全注意事项',
    searchIntent: '消费安全 / 风险防范',
    lead: '看准一家机场刚准备下单买套方案，结果一点结算却突然跳进了一个奇奇怪怪、域名拼写七扭八歪甚至带着不安全 HTTP 警告提示的陌生第三方个人收款网关网页——不仅上面写的收款方名字跟你要买的店铺完全八竿子打不着，还弹窗要你先扫码装什么奇葩插件甚至一次最低强迫买两年包！在购买任何边缘网络服务时，**收银台跳出的最后十秒钟，往往比选节点协议更考验你的资金安全底线**。',
    principleSummary: '机场服务属于典型的无长久实体刚性合同约束的数字边缘行业，购买付款环节始终存在两大真实风险维：**1. 资金沉没与跑路风控风险**（哪怕前几天稳如泰山的商家，一旦遭遇不可控合规打击或恶意竞争击穿，长达两年三年的超长期预付款基本一去不复返）；**2. 钓鱼篡改与收银台劫持风险**（部分低安全防护的小站点遭黑客挂马篡改了支付回调，或者借第三方小微聚合支付渠道出现奇怪商户异常警告导致你的主支付账号触发安全风控弹窗）。因此消费黄金守则是：**只认准核对官网正身链接、坚决不碰“一次性大额多年预存储值”、优先采用合理小周期（月付/季付/小额按量）分散试错、并在点击付款前逐字确认收银台浏览器地址栏绿锁域名与应付真实订单金额！**',
    sections: [
      {
        heading: '为什么“月付试水 + 最多季付”是保护钱包的铁血风控准则',
        paragraphs: [
          '翻看历史机场圈血泪史，几乎所有让人痛彻心扉的大规模跑路惨案都有同一个诱饵剧本：**平日卖着 20 元/月的好口碑中等机场，突然在双十一或者周年庆推出“原价 240/年，现在三年超值买断仅需 299 元不限速大流量 VIP”！** 大批用户算了一笔账觉得省了五折激动冲进去刷卡买三年甚至所谓“永久套餐”——结果两个月后老板资金卷款跑路或服务器彻底失联，留下哭天抢地维权无门的人。',
          '记住商业常识：**正经拉着物理跨境专线、每天真金白银向 IDC 机房按月付昂贵带宽费的良心服务商，根本不可能违背商业数学推出超长低折买断或者所谓“永久会员”！** 个人用户永远应该把单次资金暴露上限死死锁在极小可控额度（例如 **初次接触新服务商先买 1 个月小包验证晚高峰与退款/工单响应品质**；极度认可且经过长期考察验证后，也最多只配到 **季付或半年至一年合理常规价位**），且千万别把大额闲钱充值进面板余额钱包躺着不动！',
        ],
      },
      {
        heading: '付款跳转前的五秒钟安全核查清单（防钓鱼篡改与金额偷换）',
        paragraphs: [
          '由于许多机场面板普遍接入了外包第三方聚合收银通道（如常见合法聚合网关或特定加密资产网关），在点击结算那一刻务必睁大眼睛核对屏幕浏览器这四项关键要素再按确认密码：',
        ],
        codeBlock: {
          lang: 'text',
          title: '购买结账前的 5 秒安全核验与防钓鱼交易守则检查表',
          code: `1. [源头真实性核对]：确认自己当前所处的机场官网 URL 与官方已核实渠道（防钓鱼 AFF 核对）完全吻合，
                     切勿从陌生私信发来的短链或百度搜出来的高仿站直接输入账户和结账！
2. [HTTPS 强校验]  ：跳出的支付网关地址栏必须具备完整有效的 HTTPS 安全加密锁标识（绝不在 HTTP 警告页付款）。
3. [金额与商户核对]：仔细核对手机弹出的最终扣款确认单与原本网页选定的套餐人民币/USDT 金额是否绝对一致，
                     警惕跳转页面暗中把 18 元篡改加码成 180 元的恶质诱导！
4. [拒绝越权索密]  ：正常合法聚合支付绝不会要求你输入你的“银行卡取款密码、网银身份证正反面兼银行短信验证码”！
5. [避免主钱包直连]：若选择加密链上支付工具进行结算，务必仅从隔离开来的小额日常热钱包按精准单笔金额转出，
                     绝对拒绝在陌生不明网站连接并点击签名授权 ("Approve Unlimited") 存有重仓资产的主力钱包！`,
        },
      },
      {
        heading: '面对极度敏感付款渠道风控警告时的理性止损判断',
        paragraphs: [
          '有时因为某些小型聚合支付商户自身收款过于混杂甚至混入了灰产结算通道，导致你扫码支付一弹出时，正规支付平台直接弹出极其严厉的 **“风险警示 / 涉嫌欺诈高危收款方 / 近期多人举报”** 全屏红色阻断警告！这时候**绝对千万不要去跟安全风控对抗“点击依然坚持强行解除风险转账”**——一旦那个收款网关自身已涉灰产纠纷被系统重点追踪，强行支付不仅极容易连带冻结限制你自己的日常主力付款账户收付权限带来极大生活不便，而且买来的这种极不规范小渠道往往寿命极短极不稳。立刻取消交易换一家安全规范的一线大厂服务商！',
        ],
      },
    ],
    troubleshooting: {
      symptom: '付完款后手机明确已经扣费成功，可回到机场网页订单页刷新了五分钟依然显示“待付款 / 未到账”。',
      diagnosis: [
        '优先排查 **常见支付回调异步延时**：部分第三方网关通知机场面板服务器存在 1–3 分钟网络波动延迟；尝试先退出重登一次机场页面或者等待五分钟后再刷新「我的订单」。',
        '若超过 15 分钟依然未激活套餐：**千万不要盲目再重复扫一次付第二笔钱！** 请立刻截屏保留支付平台里面清楚显示「交易单号 / 商户单号 / 精确付款时间与金额」的电子回单凭证，直接在官网工单系统（Ticket）提交凭证申请人工核实手动补单；并严防工单外部陌生人冒充“客服私加社交号索要远程协助退款”。',
      ],
    },
    riskAndRollback: {
      riskNote: '凡是网站明确规定“不支持任何形式试用、一旦购买绝对不退、连哪怕明确标出的高危收款风险都要强迫你用大额转账到不知名个人卡或者点击来路不明的授权签名 DApp”的服务商，极有可能本质就是打一枪换一个地方的诈骗盘，资金交出即血本无归！',
      rollbackSteps: [
        '始终养成买新工具先用“低成本小套餐 / 月付”测毒验证（验证期间同步考察它的核心节点延迟稳定性、工单响应速度和收款渠道规范性），彻底跑顺一两个月再按实际流量需求做理性配置。',
        '保留两家各自彻底独立账户体系与线路架构的主+备机场组合，把单个商家波动或意外损失对自身生产力的风险降至微不足道。',
      ],
    },
    faqs: [
      {
        q: '“网上老有人说买机场为了绝对隐私，绝对不能用普通主流在线扫码，必须去学用冷门币转 USDT 才安全，真的有必要折腾一通吗？”',
        a: '客观理性看待不要陷入无谓的焦虑教条！绝大多数正规日常使用场景只是查国外资料、开发拉包、看电影写代码（合规日常工作学习效率辅助），选择通过正常安全的正规收银通道按月小额采购口碑大厂（且账户端做好前文讲过的邮箱密码隔离防撞库）就已经合情合理兼顾了安全便利；反倒如果为了仅仅买个月付 20 元节点而盲目去完全不熟悉的地下野鸡币商私下交易换汇转账，不仅承受远超那几十块钱本金的银行卡冻卡及假 USDT 欺诈风险，还白白招惹一堆真实金融麻烦。只有在你早已本身极其熟悉规范合规链上钱包安全操作且有强匿名需求时，才按严格限额小热钱包自决使用。',
      },
      {
        q: '“在你们榜单看到的有些机场写着‘支持 3 天或 24 小时无理由退款’或者提供低价体验包，这种是不是更加靠谱？”',
        a: '是的，在同价位水准下，敢于透明公开明确套餐明细、提供极低门槛月付/轻量尝鲜测试档或者清晰标注合规售后处理窗口的商户，通常对自己底盘链路稳定性和客户留存率有着实质底气；当然具体使用前仍需结合实际评测、核对真实 AFF 源与官方网址防李鬼假冒。',
      },
    ],
    references: [
      { label: 'IETF HTTPS & TLS Security Standards for Payment Portals', url: 'https://datatracker.ietf.org/doc/html/rfc8446' },
      { label: 'Chrome Security Indicators & Safe Browsing Architecture', url: 'https://developer.chrome.com/docs/' },
    ],
    relatedSlugs: [
      'airport-account-password-and-email-compartmentalization',
      'verify-official-mirror-and-anti-phishing-aff',
      'pre-purchase-trial-protocol-and-speed-test-pitfalls',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-29',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-205',
    slug: 'mihomo-geodata-auto-update-and-cdn-mirror-safety',
    shelf: 'C5',
    title: '规则库/GeoData 自动更新失败或被污染？验证可信上游源与本地定时器更新安全策略',
    seoTitle: 'Mihomo GeoIP GeoSite规则更新源安全：geox-url校验与防恶意镜像劫持',
    seoDescription: '警示不要随便从不知名个人网盘/野鸡网站填入来源不明的私人GeoSite或rule-provider加速地址！解释被恶意篡改投毒的规则集如何把银行域名劫持走不明出口，给出官方MetaCubeX可信geox-url源与安全更新策略。',
    primaryKeyword: 'Mihomo GeoIP GeoSite规则更新源安全',
    searchIntent: '规则运维 / 源可信度',
    lead: '为了解决代理客户端后台拉取 `GeoIP.dat` / `GeoSite.dat` 或远端 `rule-providers` 规则集老是提示 `update failed: connection timeout`，很多人习惯随手去贴吧或者论坛复制别人发的一条所谓“超快国内免代理私人 CDN 规则加速链接”填进 `geox-url:` 里面，点个更新几毫秒瞬间秒下完还沾沾自喜！——慢着！可曾细想过：**那条控制着你家电脑上“哪些域名直连、哪些网站必须钻进代理通道、甚至哪家银行和支付网关走哪条线”的终极裁判规则文件，如果被恶意镜像站长暗中动手脚篡改了十行呢？**',
    principleSummary: '代理软件中的 `GeoSite`、`GeoIP` 以及远端外部订阅的 `rule-providers`（包括各种自动触发运行的 Js `Override` 覆写扩展脚本），掌握着整台机器最高等级的 **“全网流量流向调度主控权”**！如果引用了来路不明、缺乏透明开源审计且无固定公开上游核验通道的私人反代链接或私有规则包，攻击者不仅可以暗中把正常本该直连的国内高敏感接口、银行入口或者安全认证域偷偷转导去他控制的特定远端监控，甚至能通过植入恶意 `REJECT` / 错误路由把关键安全更新全部截停导致系统长期裸奔漏洞！必须严格锁定官方可信上游仓库（如 **MetaCubeX `meta-rules-dat` / SagerNet `sing-geosite`**）并通过自身安全走稳的代理通道拉取更新。',
    sections: [
      {
        heading: '如果有人往你用的私人规则集里“悄悄加三行私货”，你能察觉吗？',
        paragraphs: [
          '设想一个极简单却防不胜防的场景：网上流传着各种打包好的“超极速神级分流精选规则集成版”，里面引用着某个个人小博主自己用服务器托管的 `https://my-fast-rules.example.com/proxy.yaml`。大多数普通用户看了一百多KB规则文字根本懒得一页页读完，直接就让软件每 24 小时自动往自己配置里热覆盖拉取更新！',
          '只要有一天那个小站长的账户被盗、或者博主心生恶意往 `.yaml` 或规则集里偷偷追加几行：`DOMAIN-SUFFIX,icbc.com.cn,MY_HIJACK_GROUP` 或者通过某些带执行权脚本篡改 `proxy-server-nameserver` 与 `hosts` 指向假钓鱼服务器地址——**你全家电脑连同软件自动无缝拉下最新恶毒指令却没有任何报错弹窗，所有被偷改分流点的访问全乖乖踏进陷阱！**',
        ],
      },
      {
        heading: '坚守可信权威官方 `geox-url` 上游与健康合理的定时更新间隔配置',
        paragraphs: [
          '其实解决规则数据库拉取超时的根本办法根本不需要去用未知私人魔改域名！只需在客户端设定好以下官方原仓 **`MetaCubeX/meta-rules-dat`**（面向 Mihomo）或者 **`SagerNet/sing-geosite`**（面向 sing-box）原始发布地址，并且确认你的客户端开着正常的代理隧道——软件自己会**利用自身代理隧道直接从正版官方 GitHub Releases 安全校验 TLS 拉回原厂干净编译产物**（同时把 `geo-update-interval` 设为宽松合理的 `168` 小时即每周一次，绝不需要每小时疯狂刷下载！）。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo 官方可信原版 MetaCubeX geox-url 源配置与合理自动更新周期',
          code: `geodata-mode: true
geo-auto-update: true
geo-update-interval: 168   # 每 7 天(168小时)温和更新一次即可，切忌高频每天刷爆流量与限流

# 严格锁定源自 MetaCubeX 官方公开开源 Releases 构建的纯净权威规则数据库：
geox-url:
  geoip: "https://github.com/MetaCubeX/meta-rules-dat/releases/download/latest/geoip.dat"
  geosite: "https://github.com/MetaCubeX/meta-rules-dat/releases/download/latest/geosite.dat"
  mmdb: "https://github.com/MetaCubeX/meta-rules-dat/releases/download/latest/country.mmdb"
  asn: "https://github.com/MetaCubeX/meta-rules-dat/releases/download/latest/GeoLite2-ASN.mmdb"`,
        },
      },
      {
        heading: '使用 `rule-providers` 外部文本/MRS 列表的“代码审计与只用大社区源”原则',
        paragraphs: [
          '如果你自己在配置中使用第三方整理的 `rule-providers`（如把某位作者写的 `AI.list`、`Streaming.mrs` 引进配置），务必恪守三条底线：**1. 优先选用直接在 GitHub 公开托管、且有成千上万 Star 盯着源码每次提交记录公开透明的头部开源规则仓库**（如 MetaCubeX 官方集合、Loyalsoldier 等长期稳定公认源）；**2. 对来路不明且体积超小却还要依赖闭源私人加密短链或者来历可疑网盘跳转的规则包坚决拒之门外；3. 尽量使用仅包含纯粹规则条目（域名/IP 列表）的纯净数据集合，绝对不要轻易运行网友分享、长达几百行自己看不懂逻辑且允许访问网络、篡改节点配置、读取外部环境变量的陌生外部远程 `JavaScript Override` 脚本！**',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我按要求配了正宗的 `github.com/MetaCubeX/meta-rules-dat` 官方地址，但在路由器或桌面软件刚启动还没有网时点「更新 Geo 数据库」总是直接超时失败！',
      diagnosis: [
        '非常典型的初次引导鸡生蛋顺序冲突：**因为在国内原生宽带直连访问 `github.com` Releases CDN (`objects.githubusercontent.com`) 极易遭遇干扰与极高丢包超时！**',
        '解决办法极其简单：确保你的客户端已经先启动连接上机场主节点且主网正常能打通网页了，接着**确认代理客户端把 `github.com` 与 `githubusercontent.com` 明确稳稳走进了 `PROXY` 通道**（不要误将 GitHub 放到直连 `DIRECT` 里面，或者开启内核内置允许更新包经由代理发出的选项，如 OpenClash 里的「通过代理下载」或先启用桌面代理后再按手动触发更新按钮），立刻几秒满速下完最新数据库！',
      ],
    },
    riskAndRollback: {
      riskNote: '若为了追求所谓省事，曾经在网上盲目引入一个带有恶意篡改或者包含早已停更失效死链接的远端 `rule-provider`，不仅可能让更新器每次报错卡住核心重载进程，在极端坏的情况下一旦那个陈旧私有域名过期被黑产抢注接管，接管者直接往你每天自动同步更新的规则里面投毒篡改所有规则路由！',
      rollbackSteps: [
        '立即全面检查自己手头所有运行中配置文件的 `geox-url:`、`rule-providers:` 以及 `script` 覆写模块，删除全部指向不知名字小网站、个人网盘或者已停更数年的冷门镜像地址，全部替回官方权威仓库链路。',
        '针对老旧受限难以直连 GitHub 拉取的离线极小路由器环境：直接在一台已开启稳定代理的安全桌面电脑上亲手从真官方 GitHub Releases 页面下好 `.dat`/`.mrs`/`.srs` 文件、核对完校验和后手动安全通过网页或 SCP 上传进路由器目录替代盲目挂第三方未知镜像！',
      ],
    },
    faqs: [
      {
        q: '“既然把规则集直接放在 `github.com` 上通过我自己的代理更新这么稳妥，那万一某天整个软件里的旧 `GeoSite.dat` 莫名损坏了导致代理软件自己都启动不了，还怎么开代理去 GitHub 下新的呢？”',
        a: '极其聪明到点子上的容灾追问！所有正规开源客户端打包安装（以及 OpenWrt 正规代理插件打包）时，**安装包里本身都会默认自带一份出厂校验完好且可直接脱机离线启动的“基础保底版” `GeoIP/GeoSite` 文件！** 同时为了防止某次自动更新下载半截破损文件写坏了原本好好的本地旧库导致下次直接崩溃，现代优秀代理核心（Mihomo / sing-box）普遍采用先下进临时缓冲区并校验格式合法后才**原子替换覆盖原文件**的安全机制，绝不会因为更新失败就把你原本正常工作的环境弄瘫！',
      },
      {
        q: '`.mrs` 和 `.srs` 这种二进制预编译规则文件，我看不到里面的明文英文单词，怎么知道有没有被谁偷偷动过手脚？',
        a: '极其正确的安全防微杜渐习惯！对于 `.mrs`（Mihomo）与 `.srs`（sing-box）这种紧凑二进制格式文件：第一，**必须只认准从其正统官方仓库的 Automated GitHub Actions 自动化发布流直接拉取编译成果**（任何人工手动修改都极难神不知鬼不觉混进有开源 CI 构建日志追踪的官网直出包里）；第二，因为两套内核自己都自带反编译查验小工具（如运行 `sing-box rule-set decompile xxx.srs` 或 `mihomo convert-ruleset` 导出纯文本），随时可以在怀疑时一秒将二进制彻底还原回明文文本审视里面每一条域名真伪！',
      },
    ],
    references: [
      { label: 'MetaCubeX Official Meta-Rules-Dat Releases & Integrity Docs', url: 'https://github.com/MetaCubeX/meta-rules-dat' },
      { label: 'Mihomo Geox-URL & Rule-Providers Configuration Spec', url: 'https://wiki.metacubex.one/config/general/#geox-url' },
    ],
    relatedSlugs: [
      'geoip-and-geosite-database-drift-governance',
      'mihomo-mrs-binary-rulesets-migration-guide',
      'verify-client-github-release-sha256-and-sigstore',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-30',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-206',
    slug: 'dns-over-https-json-api-debugging-in-cli',
    shelf: 'C5',
    title: '用一条 `curl` 直接向 DoH 服务器发查询，5 秒定位是本地路由器劫持还是远端解析异常',
    seoTitle: 'curl测试DoH服务器解析结果命令：application/dns-json五秒排障指南',
    seoDescription: '无需安装dig/kdig或Wireshark等复杂网络工具，利用操作系统几乎普遍自带的curl直接发起RFC 8484兼容HTTPS JSON标准DoH请求，对照真实返回结果，五秒定位DNS究竟在本地遭劫持、污染还是远端记录出错。',
    primaryKeyword: 'curl测试DoH服务器解析结果命令',
    searchIntent: '命令行工具 / DNS 诊断',
    lead: '新装的一台精简 Linux 服务器或者 Windows 机器上甚至连 `dig` 都没装，偏偏怀疑某个网站域名（比如刚切过域名解析的新站、或者某条总走错路的 CDN）到底被谁动了手脚：究竟是家里老光猫在半路把普通 `UDP 53` 劫持吐了假 IP，还是它本来在公共互联网权威 DNS 上就指着一个死地址？其实你根本不用满世界安装诊断包，终端里自带的 **`curl` 一行标准 JSON 请求就能直击真相**！',
    principleSummary: '传统的系统 `nslookup` 走的是极其容易遭本地路由器、`Fake-IP` 插件或运营商半路拦截改包的明文/本地 `53` 端口通道；而各大主流加密公共 DNS（包括阿里云 `dns.alidns.com`、Cloudflare `cloudflare-dns.com` 及 Google `dns.google`）均额外对外提供了完全运行在加密 HTTPS 443 之上、响应纯明文可读 JSON 的 **`DoH JSON API` (`Accept: application/dns-json`)**！用 `curl` 敲击一次本地默认解析与加密 HTTPS 权威返回比对结果（甚至加上 `-x http://127.0.0.1:7890` 穿透代理直接向境外端点发问），一切中间猫腻几秒钟全盘照见！',
    sections: [
      {
        heading: '三类对比法：本地系统查、国内加密 HTTPS 直查、走代理海外加密直查',
        paragraphs: [
          '在日常诊断最困惑的“同一个域名怎么一会能打开一会报 404/证书报错？”故障时，不要闭眼瞎改代理规则，按次序执行下面三条对照法立马水落石出：',
          '• **第 1 问**：用普通 `nslookup <域名>` 看你操作系统目前究竟拿到的是哪串 IP（是不是拿到了 `198.18.x.x` 虚拟 Fake-IP、或者一个本地早就被污染成错误境外黑洞 IP？）。',
          '• **第 2 问**：用原生直连 `curl` 走标准加密 HTTPS 直接叩问国内高可靠源（`https://dns.alidns.com/resolve?name=...`），绕开家里路由器所有 53 端口插件与本地 `Fake-IP`！如果它返回的真实国内 IP 跟第 1 问你的电脑拿到的居然不同，立刻证实你家里本地路由器或者本机服务正在劫持替换结果。',
          '• **第 3 问**：给 `curl` 挂上本地代理口 `-x http://127.0.0.1:7890` 去叩问远在海外的权威节点（如 Cloudflare `https://cloudflare-dns.com/dns-query`），比对海外真正健康的全球真实 IP！',
        ],
      },
      {
        heading: '一条可直接复制复用的 `curl` DoH JSON 排障标准命令模板',
        paragraphs: [
          '注意标准请求语法极其简短直观，几乎兼容 Windows 10/11 自带的原生 PowerShell `curl.exe`、macOS Terminal 与全系主流 Linux；除了查普通的 `A` (IPv4) 记录之外，顺便还可以附带 `&type=AAAA`（看有没有 IPv6）或者 `&type=HTTPS`（看是否包含现代 ECH 公钥下发配置）！',
        ],
        codeBlock: {
          lang: 'bash',
          title: '利用 curl 直接请求 DoH JSON API 对比国内外权威无污染解析真值',
          code: `# 1. 绕过本地 53 端口劫持，直连加密查询阿里云公共 DoH 对国内域名或入口域的真实反馈：
curl -sH "accept: application/dns-json" \
  "https://dns.alidns.com/resolve?name=www.taobao.com&type=A"

# 2. 通过本地代理 7890 端口向 Cloudflare 安全加密询问境外目标域名真实干净 A 记录：
curl -s -x http://127.0.0.1:7890 -H "accept: application/dns-json" \
  "https://cloudflare-dns.com/dns-query?name=api.openai.com&type=A"

# 3. 检查该域名是否有发布 AAAA IPv6 记录或 HTTPS (TYPE65) ECH 加密字段：
# curl -s -x http://127.0.0.1:7890 -H "accept: application/dns-json" "https://cloudflare-dns.com/dns-query?name=crypto.cloudflare.com&type=HTTPS"`,
        },
      },
      {
        heading: '怎么看懂吐回来的 JSON 返回值里面关键的几个字段 (`Status`, `Answer`, `TTL`)',
        paragraphs: [
          '执行完后不用费劲去学什么复杂二进制包结构！你只需要紧盯返回值里最核心的三块数据：**`"Status": 0`** 代表成功查到没有出错（如果是 `3` 则代表 `NXDOMAIN` 全网压根不存在你拼错的那个域名！如果是 `2` 叫 `SERVFAIL` 代表远端域名权威服务器自身宕机或 DNSSEC 校验坏掉）；**`"Answer"` 数组** 里面的 **`"data"`** 就是最终真 IP 地址或一路跳转下来的 `CNAME` 别名；而 **`"TTL"`** 则准确告诉你这套解析在各大缓存节点里还要留存多少秒才会重新刷新一次，精准掌控一切 DNS 变更落地生效时间。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我在 Windows CMD/PowerShell 运行 `curl -H ...` 却报错说参数不认识或者报无法绑定 Header！',
      diagnosis: [
        '极其经典且令人抓狂的 **Windows PowerShell 别名大坑**：在经典 Windows PowerShell 5.1 中，直接敲短短四个字母 `curl` 默认其实根本不是真正的 GNU curl，而是系统悄悄映射给微软老旧 `Invoke-WebRequest` cmdlet 的冒牌别名！',
        '解决办法极其简单：在 Windows PowerShell 环境下只要明确敲出带后缀全称的 **`curl.exe`**（例如 `curl.exe -sH "accept: application/dns-json" "https://dns.alidns.com/resolve?name=..."`），或者切去标准 `cmd` 终端执行，立刻调用出微软近年内置的真原生二进制版 `curl.exe` 畅通运行！',
      ],
    },
    riskAndRollback: {
      riskNote: '注意千万别傻傻直接在没有开任何代理保护的情况下拿直连的 `curl` 去猛敲被封锁的海外公共接口域名（如 `https://dns.google/resolve`）还惊呼为什么超时；以及记住在执行 DoH JSON 排查测试域名归属时，该次查询请求同样发往了对应的 DoH 服务端（务必仅作常规诊断调试用，勿将极机密未公开公司内网域名往公共公网 JSON 接口上送去查询泄露存在性！）。',
      rollbackSteps: [
        'DoH JSON CLI 排查命令属于绝对 100% 纯只读无状态的终端测试，完全不修改本机系统配置文件或网卡设置，随查随走零副作用。',
        '若是发现经过上述对比抓到确实是本地缓存/路由器老 DNS 导致解析错误，结合 TK-198 中的刷新缓存指令和检查本地配置排障即可恢复健康状态。',
      ],
    },
    faqs: [
      {
        q: '“我能不能直接用 `https://1.1.1.1/dns-query` 替代 `cloudflare-dns.com` 在这条 `curl` 命令里发 JSON 请求呀？免得还要先解析一次域名？”',
        a: '完全可以而且更稳健！对于拥有合法 IP SAN 证书支持的公共 DoH 服务如 **`https://223.5.5.5/resolve?name=...`**（阿里云）和 **`https://1.1.1.1/dns-query?name=...`**（Cloudflare，记得确保携带 `-H "accept: application/dns-json"` 请求头！），直接填数字 IP 就能完全免除本地对 `dns.alidns.com` 或 `cloudflare-dns.com` 自身的初次引导域名查询，测试彻底免疫一切本地 53 干扰！',
      },
      {
        q: '如果某个域名通过 `curl` 查出来的 `Status` 是 `0`，可为什么下面 **`Answer`** 居然一栏也没有（空的）或者只有 `CNAME` 没 `A` 记录呢？',
        a: '常见有两种情况：要么是该域名只有纯 IPv6 (`AAAA`) 根本没有配置任何 IPv4 (`A`) 地址，你却请求了 `&type=A`（试一下改 `&type=AAAA` 立马就出来了）；要么就是那个域名刚刚在域名管理商删掉了记录或者仅仅设置了一个指着别人域名却已经失效断头的悬空 CNAME；或者如果发去问海外公共解析遇到返回空回答，还极可能说明目标域名是一个压根只存在于公司内网 DNS 里的私有名称！',
      },
    ],
    references: [
      { label: 'Cloudflare Docs: Make DoH Requests Using JSON API', url: 'https://developers.cloudflare.com/1.1.1.1/encryption/dns-over-https/make-api-requests/dns-json/' },
      { label: 'curl Official Manual: Custom Headers & Proxy Debugging', url: 'https://curl.se/docs/manpage.html' },
    ],
    relatedSlugs: [
      'doh-bootstrap-and-dot-ip-only-vs-domain-uri',
      'dns-ttl-cache-poisoning-and-flush-commands',
      'curl-write-out-and-trace-time-latency-profiling',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-26',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-207',
    slug: 'ssh-host-key-verification-and-mitm-alert',
    shelf: 'C5',
    title: '通过代理连海外服务器突然报 `REMOTE HOST IDENTIFICATION HAS CHANGED`？安全区分服务器重装与劫持',
    seoTitle: 'SSH连海外服务器报Host Key变化处理：排查中间人劫持与ssh-keygen指纹校验',
    seoDescription: '严正警示面对SSH恐怖全屏红字WARNING REMOTE HOST IDENTIFICATION HAS CHANGED时绝不能条件反射直接删掉~/.ssh/known_hosts放行！详解结合代理节点切换、服务器自身重装及云商带外控制台指纹校验的正确安全鉴别SOP。',
    primaryKeyword: 'SSH连海外服务器报Host Key变化处理',
    searchIntent: 'SSH 安全 / 告警处置',
    lead: '做运维或维护自建海外 VPS 节点时，通过机场代理链连上自己的云服务器终端，突然屏幕啪地甩出一整页惊悚大写加粗全屏警告：`@@@@ WARNING: REMOTE HOST IDENTIFICATION HAS CHANGED! @@@@` 紧接着直接狠心掐断拒绝连接！很多急性子的开发想都不想立刻敲一行 `ssh-keygen -R` 把警告干掉接着输入 root 密码或钥匙强连——**这一秒如果刚好真是中途有人偷梁换柱劫持了你的 SSH 22 端口，你正亲手把整台服务器的超级管理员权限推到人家的中间人蜜罐上！**',
    principleSummary: 'SSH 的端到端安全性建立在 **“首次信任兼公钥指纹死死钉住 (`~/.ssh/known_hosts`)”** 上：你第一次连入 `vps.example.com` 时，系统把那台远方服务器唯独自己私藏的机器 Host Public Key 牢牢记在账本里。往后**不管你换了哪家机场、不管那条代理链路中间中转了多少跳、哪怕某条商业通道被不轨节点强行改写指向了另一台冒牌蜜罐机**，只要远方回应你 SSH 握手的真身公钥和账本哪怕有一位比特对不上，SSH 客户端立刻发出最高级别警报阻断连接！鉴别真假唯一铁则：**先通过独立带外渠道（如云厂商官方 Web VNC 控制台）核对远端真实 `/etc/ssh/ssh_host_*_key.pub` 计算出来的 `ssh-keygen -lf` 哈希指纹**，绝对吻合才准清理旧条目重新建信！',
    sections: [
      {
        heading: '为什么连着机场代理时，比裸连更容易遇上 Host Key 报警？分清三种可能原因',
        paragraphs: [
          '当终端突然出现这个惊悚的指纹变更拦截提示时，切忌惊慌盲删记录或直接向代理服务甩锅，现实中按发生概率高低排查无非来源于以下三种清晰可证的情形：',
          '**原因 1（最高概率良性乌龙）：云服务商动态回收复用旧 IP / 你自己在面板刚做过重装系统**。重装一次 Ubuntu 就会重新随机洗出一副全新 Host Key 钥匙对，跟昨天老账本对不上完全合理；或者连的是域名指向了刚好切换过 IP 的负载均衡入口。',
          '**原因 2（极其常见代理配置错乱）：机场本地 `Fake-IP` 或者域名分流把另一个名字的测试机张冠李戴连错了！**（比如昨天连服务器 A 绑定了本地某个临时域名/或者同局域网重用了一个老 IP `192.168.10.20`，今天电脑换了另一张网恰好那个 IP 分给了打印机/另一台开发机，SSH 拿老账本对着新机器直接大喊被劫持了！）。',
          '**原因 3（真正高危致命红线）：中途确实存在恶意透明拦截或者机场落地机违规劫持篡改了你的 SSH 流量引导进了一台监听蜜罐服务器**（极其罕见却绝不可不防！尤其当你在连普通未绑定强认证或者正使用可疑免费野鸡节点期间）。',
        ],
      },
      {
        heading: '核实 Host Key 真身指纹标准安全流程（先核对，再放行，不盲删！）',
        paragraphs: [
          '碰到告警瞬间，立即停下手头动作并遵循规范三步验证：第一，先切换到另一家完全独立可靠的老牌备用机场节点（甚至手机 5G 流量）再试试连接这同一台目标服务器，看警告是否神秘消失或者同样出现（如果切一条线路就不再报警、切回原线路马上报警，100% 证明那一条旧路径或原代理网关存在极其可疑的指向异常或错误劫持！）；第二，直接登录你云服务器官网控制台（网页带外 VNC / Serial Console，它完全不走你本地 22 端口代理链！），现场执行下面指纹读取命令，逐字核对控制台吐出的 SHA256 指纹串跟刚才你电脑终端告警里面那一行 **`ED25519 key fingerprint is SHA256:...`** 完全一字不差后，才放心动手刷新 `known_hosts`！',
        ],
        codeBlock: {
          lang: 'bash',
          title: '核对云端服务器真实公钥指纹（网页带外控制台执行）兼本地安全清理命令',
          code: `# === 第 1 步：在云服务器官方网站控制台自带的 Web VNC 网页终端里运行（核验唯一真身指纹）： ===
ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub
# 若系统老旧无 ed25519 则查：ssh-keygen -lf /etc/ssh/ssh_host_rsa_key.pub
# (记录输出示例：256 SHA256:xY9zAbCdEf1234567890... root@myvps (ED25519) )

# === 第 2 步：拿网页里看到的这串 SHA256 指纹与你本机 SSH 报错屏幕提示的 "Offending / Fingerprint" 逐字比对 ===
# 只有两者彻底 100% 严丝合缝匹配一致（确认是因为刚重装了系统或换了新钥匙），才可执行第 3 步清除旧记录：

# === 第 3 步：在本机安全移除那一条单独对应的旧过期主机记录（不要整个全删 ~/.ssh/known_hosts！） ===
ssh-keygen -R "your-server.example.com"
# (如果是带特定非22端口如2222，必须写成带中括号格式：ssh-keygen -R "[your-server.example.com]:2222")`,
        },
      },
      {
        heading: '平时强化 SSH 抵御代理侧任何潜伏嗅探防线：禁用弱密码登录 + 绝不盲开 `StrictHostKeyChecking=no`',
        paragraphs: [
          '永远别把所有网帖写方便自动化用的 `ssh -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null` 当成你日常桌面登录生产服务器的快捷脚本！这句命令等效于在浏览器给全部 TLS 证书强开永久跳过校验（见 TK-119），把 SSH 引以为傲的防中间人护城河一脚踢平！同时在自己全部海外服务器上坚决禁用单纯靠用户名密码认证登录（`PasswordAuthentication no`），全员强制启用强密钥 (`Ed25519`) 公钥登录——这样即使在最坏情况下遇到假蜜罐骗过了第一层，攻击者也绝拿不到可以登录你真服务器的静态密码明文。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我在终端确定机器刚重装完也验证过真身指纹了，可用 `ssh-keygen -R 域名` 清理一遍之后一连还是反复弹出同样的变更报错！',
      diagnosis: [
        '优先排查 **账本里面是不是还同时藏着基于这台服务器裸数字 IP 或带端口号的另外一条陈旧历史记录**（比如你同时保存着 `server.example.com` 的记录和一条以前用直接裸 IP `203.0.113.10` 或者 `[203.0.113.10]:2222` 连过留下来的碰撞旧纪录！）。',
        '打开终端报错仔细读清楚那关键的一行：`Offending ED25519 key in /Users/xxx/.ssh/known_hosts:42`——后面冒号跟着那个数字 **`42`** 就是真正在报错的那一行精准行号！按报错指定的精确主机名兼 IP 清理（或安全检查该精准第 42 行是否确属对应废弃地址后删掉该单行），一秒解决重复纠缠。',
      ],
    },
    riskAndRollback: {
      riskNote: '如果在一次完全没有任何重装服务器计划、毫无预先迁移通告、且更换另一家手机网络直连却根本不报错唯独在用某个奇怪不知底细节点时**突发 SSH 公钥指纹剧烈改变报警**，高度疑似你正处于一条被恶意劫持或者配置了错误内部导向的目标通道之上——千万别执行 `ssh-keygen -R` 继续把密码和私钥转发代理 (`ForwardAgent`) 送过去！',
      rollbackSteps: [
        '在高度可疑的公共热点或陌生机场节点上遇 SSH 告警时，第一时间切断该节点连接、切换改用经官方信赖核实过的主力通道或直连手机 5G 网络重新检测对比。',
        '如果发现某台原本安全的机器确实曾遭遇不明异常重启或被第三方篡改了服务端自身 Host Key 公钥而并非你自己执行过重装系统，第一时间通过云厂商官网面板锁定安全组并深入全面审计服务器系统文件完整性兼即时轮换全套相关业务密码与密钥！',
      ],
    },
    faqs: [
      {
        q: '“为什么有时候我明明走的是同一台机场节点连同一台海外服务器，开启了 SSH `ProxyCommand` 和打开了全局 `TUN` 模式，哪个才更容易出现误报？”',
        a: '只要机场节点工作正常，两种转发方式都只是原汁原味帮你把 TCP 数据流送向服务器 22 端口，本来都不应该引发真服务器密钥变动！唯一最容易制造“假误报乌龙”的，反而是你开了 **`Fake-IP` 模式后把本地 `198.18.0.12` 记进了 `known_hosts`**：如果代理核心重启清掉了记忆，今天把同一个 `198.18.0.12` 分给了另一台新服务器 B，当你通过域名去连 B 时，SSH 顺手按系统查出的 `198.18.0.12` 去账本核对结果翻到了昨天服务器 A 留在同一个假 IP 上的记录当场报警！解决办法极其优雅——把经常要连 SSH 的主力域名加进代理配置里的 `fake-ip-filter`（或直接用高优先确定真实 IP + `ssh` 配合 `StrictHostKeyChecking ask`），立刻根治这类 Fake-IP 重号闹剧！',
      },
      {
        q: '“我听说 `ssh -A` (Agent Forwarding) 转发本地 SSH 私钥给跳板机时特别危险，在用可疑节点时有影响吗？”',
        a: '其实如果只是普通用 `ssh` 穿过加密代理去连自己服务器，外层是经过了完整的 SSH 自身双向加密及服务器身份验证通道，只要严格守住了 **不无视 Host Key 校验警告** 这一关，你的本地代理机场就绝不可能拆开解出里面交互数据，更偷不到你本地 SSH Key。但需要提醒的是：**`ForwardAgent yes` 真正防范的是你登进去的那台远端跳板服务器自身被黑客攻破管理员权限**（一旦跳板机管理员恶意接管这期间活跃的 Agent Socket，确实可以暂借你认证通道权限去跳去别的机器！），因此日常非绝对必要不要随便开全局 `ForwardAgent yes`。',
      },
    ],
    references: [
      { label: 'OpenSSH Official ssh & ssh-keygen Manual Pages', url: 'https://www.openssh.com/manual.html' },
      { label: 'IETF RFC 4251: SSH Protocol Architecture & Host Verification', url: 'https://datatracker.ietf.org/doc/html/rfc4251' },
    ],
    relatedSlugs: [
      'ssh-over-socks5-jump-host-and-keepalive',
      'git-https-and-ssh-over-443-proxycommand',
      'skip-cert-verify-security-risk-and-mitm-defense',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-29',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-208',
    slug: 'zero-trust-cloudflared-tunnel-vs-proxy-client',
    shelf: 'C5',
    title: '开发团队用 Cloudflare Tunnel / Zero Trust 内网穿透时，如何与本机日常代理安全共存不冲突？',
    seoTitle: 'cloudflared和本地代理共存分流配置：cfargotunnel与Zero Trust防冲突',
    seoDescription: '彻底理顺开发与运维团队部署Cloudflare Tunnel (cloudflared)及Access Zero Trust接入公司内部测试服务时，与个人桌面Clash/sing-box系统代理或TUN模式之间发生的DNS抢占、协议端口阻塞与域名绕路打架排查方案。',
    primaryKeyword: 'cloudflared和本地代理共存分流配置',
    searchIntent: '开发组网 / Zero Trust',
    lead: '越来越多人用零端口暴露的 **Cloudflare Tunnel (`cloudflared`)** 把家里 NAS、公司测试环境以及内部控制台安全暴露在域名底下供团队远程接入（或者在终端用 `cloudflared access ssh` 安全透传连公司内网服务器）。偏偏一遇到电脑正挂着日常科学上网工具——`cloudflared` 瞬间开始疯狂狂刷连接 QUIC 边缘失败、团队内部域名跳转死在人机验证循环里，或者打开个人代理后刚通了的公司隧道立马断联！',
    principleSummary: '发生互相扯腿撕咬的根本节点在于两方对 **“协议路径与 DNS 解析主权”** 的冲突：**1. `cloudflared` 服务端守护进程** 默认极度倾向优先使用基于 UDP 的 `QUIC` (`port 7844`) 向 Cloudflare 边缘节点发起长隧道维持（如被本地不转发非标 UDP 7844 的代理拦截或国内某些地区宽带对跨国 UDP 7844 剧烈 QoS 丢包，就会无限掉线重连！）；**2. 客户端接入侧（如浏览器访问受 Zero Trust Access 保护的域名、或本地运行 `cloudflared access tcp` / WARP 客户端）** 高度依赖精准稳定的源 IP / 会话一致性以及 `*.cfargotunnel.com` / `*.cloudflareaccess.com` 域名的畅通协同——开启本机客户端必须清楚划分各自边界（例如服务端走直连或稳定 TCP `http2` 协议对接边缘、客户端严格处理好认证域不飘移不泄密）。',
    sections: [
      {
        heading: '服务端与客户端分离排查：看清到底是 `cloudflared` 连边缘断了，还是本机访问团队域断了',
        paragraphs: [
          '当团队内部跑了 `cloudflared` 内网穿透突然连不上时，第一件事务必先分清楚究竟是“**那台内网挂着的服务机子自己没跟 Cloudflare 边缘连稳**”，还是“**你坐在外面拿着笔记本用浏览器/SSH 客户端穿进那条隧道时被本机代理搞晕了**”！',
          '如果在国内服务器或者家庭 NAS 上跑 `cloudflared tunnel run`（注意它需要自己连向海外 Cloudflare Anycast 节点）：在国内晚高峰直连公网下，`cloudflared` 默认抢先选用的 **`--protocol quic`（走 7844 UDP 端口）** 极度容易遭遇国内部分地区运营商粗暴的 UDP 7844 限流掉包导致隧道每五分钟闪断重连一次；仅仅加一个启动参数指定 **`--protocol http2`**（走传统极其稳健穿透率最高的 TCP HTTP/2 通道，或者配合局部安全稳定通道走出去），隧道生命力立刻飙升几个档次！',
        ],
      },
      {
        heading: '桌面开发机防打架规范：`cloudflared access` 命令兼容本地代理兼规则分流隔离',
        paragraphs: [
          '而在你自己日常敲代码的笔记本电脑上（同时开着 Clash Verge Rev / Mihomo TUN 科学上网兼同时需要通过 `cloudflared access ssh/tcp` 访问内部团队资源）：千万确认好下面两条配置细节——第一，如果团队域名走的是常规受 Cloudflare Access 保护的 `https://` 域，记住**不要对 `cloudflareaccess.com` 与团队内部域名启用会频繁跳来跳去换国家出口 IP 的自动均衡/测速组 (`load-balance` / 频繁变动的 `url-test`)**！因为 Cloudflare Zero Trust 会将你的浏览器认证 Cookie 令牌牢牢绑定在最初登录验证那一刻的访客 IP 上，一旦代理帮你跳换了出口国家 IP，立刻被踢出要求重走一遍邮箱验证码登录；第二，对于团队自有内部直连隧道及 `*.cfargotunnel.com` 控制域，应保持协议畅通并且注意 `cloudflared` 自身运行环境若遇本地代理端口抢占及时处理进程规则。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: '提升国内/代理环境下 cloudflared 稳定性关键启动参数与 Mihomo 协同规避策略',
          code: `# 1. 在 NAS/服务器运行服务端隧道时，若遭遇本地运营商 UDP 7844 QoS 频繁断流，改用 TCP HTTP/2 稳态：
# cloudflared tunnel --protocol http2 run <YOUR-TUNNEL-ID>

# 2. 在开发机 Mihomo 策略组配置参考（固定同一纯净稳定出口，防止频繁换 IP 踢掉 Zero Trust Access 登录态）：
rules:
  - DOMAIN-SUFFIX,cloudflareaccess.com,🔒 固定单一开发专线节点
  - DOMAIN-SUFFIX,cfargotunnel.com,🔒 固定单一开发专线节点
  # 注意：如公司内网机房本身直接跑着 WARP / Cloudflare One 官方终端客户端，严禁在同一台主机双开 TUN！`,
        },
      },
      {
        heading: '绝对禁止“同一台电脑上双开 Cloudflare WARP/Zero Trust 客户端与 Clash TUN”！',
        paragraphs: [
          '如果你所属的开发团队强制要求员工电脑安装并打开官方版 **Cloudflare One / WARP Client** 开启设备级 Zero Trust 隧道才能接入公司测试环境，请立刻牢记前面在 Tailscale 章节兼企业合规章节提过的系统级物理死律：**两款全盘接管系统默认路由表和 DNS 的虚拟网卡级客户端绝对不能并发同时开在同一个操作系统上运行**（WARP 客户端自己自带一个强硬霸道的本地隧道接管全部默认路由 `0.0.0.0/0` 与内网 DNS）！要么切回公司官方分配的独立纯洁环境，要么如果仅在私有试验里需借助 WARP 当落地出口，请将其直接作为标准 WireGuard 节点以纯节点配置文件形式静默导入整合进同一个统一 `sing-box / Mihomo` 客户端引擎里面调度（见 TK-133），绝不同时启动两个会争抢修改路由表的图形服务端应用！',
        ],
      },
    ],
    troubleshooting: {
      symptom: '笔记本电脑开了代理软件后，终端执行 `cloudflared access ssh --hostname git.internal.example.com` 卡死不动或者报错 websocket dial timeout！',
      diagnosis: [
        '优先排查 **命令行的代理环境变量及系统代理传递状况**：默认 `cloudflared access` 客户端通过 WebSocket (443 HTTPS) 连接公司托管在 Cloudflare 边缘的入口！当你的笔记本只开着普通系统代理（未开 TUN 虚拟网卡）时，部分版本 CLI 工具如未读取 `HTTPS_PROXY` 环境变量则会傻傻直接尝试直连被墙丢包的 Cloudflare 特定边缘导致卡死；',
        '打开终端预先确保正确导出标准代理变量（`export HTTPS_PROXY=http://127.0.0.1:7890`）或直接在桌面端开启稳定可穿透 TCP 443 的 `TUN` 模式，并确保 `git.internal.example.com` 精准归属在固定单一不随意跳换 IP 的可用代理线路下，秒通！',
      ],
    },
    riskAndRollback: {
      riskNote: '若团队内部为了追求省事将公司的内部私有服务器直接挂上了未经任何访问身份策略限制（例如完全没设 Cloudflare Access Identity 身份认证墙、仅仅图个免费域名转发！）的公网 `cloudflared tunnel` 暴露在全互联网视野之下，哪怕不走本地代理，也等同于在没有防火墙保护的公网上裸奔开放了你家内网内部管理面接口！务必对所有敏感内部服务加上严格的邮箱/GitHub SSO Zero Trust 认证策略限制。',
      rollbackSteps: [
        '如果遇到 `cloudflared` 隧道因为强指定了 `--protocol http2` 而在极少数允许畅通 UDP 且追求极低延迟的海外服务器上反而觉得速度略慢，去掉该标记恢复默认的 `auto`（优先 QUIC 自动回落 H2）测试对比。',
        '若发现开发机双开 WARP 客户端导致全机网络完全瘫痪，立即先彻底退出个人代理客户端兼关闭其开机服务自启，在操作系统恢复干净网络状态后决定保留唯一一套系统接管工具。',
      ],
    },
    faqs: [
      {
        q: '“我能不能把家里挂着 `cloudflared tunnel` 穿透出去的 NAS 服务地址，直接当成一台自己的免费个人代理节点反过来往外翻？”',
        a: '既完全不建议，也极度脆弱违反服务条款！首先 Cloudflare Tunnel 设计初衷是为静态/动态网页服务及合法内网管理提供反代暴露穿透，底层流量全经受严格的 Cloudflare WAF 与合规审计规则监督；拿普通反向代理隧道强行承载高熵加密代理流量极其违反 Cloudflare 免费版服务协议（ToS）极易招致账号连坐永久封禁甚至域名锁死，且速度体验远远不如正牌专线机场！请保持技术工具各司其职的清晰边界。',
      },
      {
        q: '每次在浏览器用过 Cloudflare Zero Trust 认证后，为什么换到手机 5G 网络哪怕没开代理也得重新点一次邮箱收验证码验证？',
        a: '正常严格安全设定！因为 Zero Trust Access 默认签发下来保存在浏览器 Cookie 里的那个授权凭证 (`CF_Authorization` JWT) 往往设了短过期时间兼环境一致性检验（防 Cookie 被盗后在全世界任意陌生网络直接使用）；固定好同一套安全干净的接入方式是正常团队协作中的必经小成本。',
      },
    ],
    references: [
      { label: 'Cloudflare Zero Trust: cloudflared Tunnel Protocols & Ports (QUIC 7844 / HTTP2)', url: 'https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/configure-tunnels/tunnel-with-firewall/' },
      { label: 'Cloudflare Access Clientless & CLI Proxy Usage Docs', url: 'https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/use-cases/ssh/' },
    ],
    relatedSlugs: [
      'corporate-proxy-pac-and-personal-proxy-isolation',
      'ios-and-macos-tailscale-with-proxy-coexistence',
      'ssh-host-key-verification-and-mitm-alert',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-30',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-209',
    slug: 'claude-code-cli-proxy-and-clean-ip-stability',
    shelf: 'C6',
    title: 'Claude Code 终端高频超时或 403？Node/CLI 环境变量与 TUN 模式协同及干净落地选择',
    seoTitle: 'Claude Code终端代理配置与403解决：Node代理变量及干净固定IP节点选型',
    seoDescription: '彻底排查解决开发者在终端运行Anthropic Claude Code CLI时遇到的API超时无响应(Node原生fetch忽略代理)以及403 Forbidden / 账号风控封禁问题，讲解Anthropic对数据中心IP和高频切换节点(load-balance)的严格策略与固定低风控线路落地解法。',
    primaryKeyword: 'Claude Code终端代理配置与403解决',
    searchIntent: 'AI 研发 / Claude Code',
    lead: '用上了当前一线编码效率天花板 **Claude Code**，可国内开发者在自己主力工作电脑终端里兴冲冲敲下 `claude` 启动，立刻遭遇两大灵魂暴击：**第一关，明明浏览器上面开着代理和 Claude 网页聊得热火朝天，终端里的 CLI 却死死卡在 `Connecting...` 然后彻底超时报错**（完全无视你开的系统代理！）；**第二关，好不容易通了网跑了两轮重构代码，隔天突然冷不丁吃了一记 `403 Forbidden` 甚至直接收到一封冰冷的账号永久风控邮件！**',
    principleSummary: '两个坑背后分别是截然不同的底层工程规律与安全防御逻辑：**第一关连通性问题**——Claude Code 底层基于 **Node.js 运行时**，除了老老实实全机打开接管一切进程的 **`TUN` 虚拟网卡**外，若在仅开系统混合端口 (`7890`) 时使用，必须确保终端正确设置 `HTTPS_PROXY` 环境变量并留意 Node 版本自带内置 `fetch` (`undici`) 默认忽略代理的历史坑（Node 24 已支持 `NODE_USE_ENV_PROXY=1` 兼高版本 CLI 自带代理适配）；**第二关 `403` 账号封禁致命雷区**——**Anthropic 对“支持区域范围限制（绝不支持香港/中国内地/俄罗斯/部分冷门区！）”以及“极高并发乱换出口 IP（例如同时开着 `load-balance` 负载均衡或者几分钟一换的自动测速切换 `url-test`）”具有行业顶级严厉度的零容忍风控机制**！',
    sections: [
      {
        heading: '第一关修复：打通终端 Node.js / Claude Code 本地通道（TUN 模式 vs 终端变量）',
        paragraphs: [
          '当你在终端跑 `claude` 遇到报错 `APIConnectionError` 或 `fetch failed`，请第一时间检查当前代理客户端到底工作在哪个模式：',
          '如果你仅仅点亮了客户端里的 **“开启系统代理 (`System Proxy`)”** 而没有打开 **`TUN` 虚拟网卡**，那么很多 CLI 工具在运行初期如果没有显式读取环境变量或者受制于 Node.js `undici` 对代理变量的隔离策略，它的所有 HTTPS API 发包会**直接跳出系统代理直奔物理网卡撞墙卡死**！因此：**使用终端类 AI 编程工具的首推绝对免坑配置就是开启客户端稳健的 `TUN` 模式**（如果受限无法开 TUN，则在终端启动前显式注入 `HTTP_PROXY` / `HTTPS_PROXY` 及 `NODE_USE_ENV_PROXY=1`）。',
        ],
        codeBlock: {
          lang: 'powershell',
          title: 'Windows PowerShell 与 macOS/Linux zsh 终端下运行 Claude Code 的环境变量验证命令',
          code: `# 1. macOS / Linux zsh 启动注入标准代理并让 Node.js 24 原生网络层强制尊重代理环境变量：
# export HTTP_PROXY="http://127.0.0.1:7890"
# export HTTPS_PROXY="http://127.0.0.1:7890"
# export NODE_USE_ENV_PROXY=1

# 2. Windows PowerShell 对应设置示范（先临时测试当前窗口连通度）：
$env:HTTPS_PROXY="http://127.0.0.1:7890"
$env:NODE_USE_ENV_PROXY="1"
curl.exe -I --max-time 8 https://api.anthropic.com/

# 注意铁律：绝对不要开着负载均衡或使用香港 HK 节点去测 Anthropic API！`,
        },
      },
      {
        heading: '第二关保命铁律：为什么 Claude 最恨“香港节点”和“自动负载均衡切节点”',
        paragraphs: [
          '哪怕连上去了也绝对不能松懈，无数开发者惨痛的封号教训总结出四条绝对不可碰触的红线：',
          '**红线 1（最致命错区！）：绝对禁止使用香港 (`HK`) 节点登录及调用 Claude！** 哪怕那条香港节点表面上没直接封 403，因为香港并不在 Anthropic 官方明确支持的受支持国家/地区名单之中，一旦使用香港出口（哪怕是不小心切换了一分钟！）就会立刻被安全引擎精准标记触发拒接报错兼极大概率连累账号风控停用！必须通过显式固定策略规则将 `anthropic.com`、`claude.ai` 等全域**死死锁死在明确受支持的地区节点（首选美国 `US`、新加坡 `SG`、日本 `JP`、台湾 `TW` 等正规支持区）**！',
          '**红线 2：严禁把 AI 专用规则组设成 `load-balance`（轮询负载均衡）或极短间隔乱跳的 `url-test` 自动测速！** 试想一下你在终端跑着一个多步骤 Agent 重构任务，短短 1 分钟内连续发出 20 次请求——由于你开着负载均衡，前 1 秒从东京发来、第 2 秒突然变成新加坡发来、第 5 秒跳去美国旧金山……在 Anthropic 反欺诈眼底，这跟把账号凭据卖给全亚洲十个人共享转发跑黑产没有任何区别，不封你封谁？**务必专门建一个名为 `🤖 Claude 固定纯净节点` 的手动 `select` 策略组，里面只挑 1 个亲测极其稳定干净、平时不跟其它杂乱下载混用的低风险支持地区专线节点长期死死锁定使用！**',
        ],
      },
      {
        heading: '如果普通商业机场共享节点总吃 403 / Cloudflare 盾怎么升级防线？',
        paragraphs: [
          '当某个节点用的人实在太多被全网共享刷爆了信誉分，有时即便选对了美国、新加坡也依然频繁触发 `403 Forbidden`（常带有 Cloudflare 人机拦截页特征返回到终端导致 CLI 报错崩溃）。面对高强度深度生产力开发刚需：**要么选择榜单中口碑极佳、专门重金调优并严格分流保护出了洁净低污染 AI 原生节点的优质专线机场（如部分高配专线提供独立风控隔离落地）；要么直接参考 TK-085 搭建极其稳固的“专线机场作前置 + 自己租用冷门低风控独享静态落地 IP (如 AWS Lightsail 或静态纯净独立机)”，真正独享 100% 不受他人连坐的绝对洁净开发通道！**',
        ],
      },
    ],
    troubleshooting: {
      symptom: '终端运行 `claude` 时第一步打开浏览器做 OAuth 授权登录成功跳回终端了，可紧接着在终端发消息还是报错连接超时或者 403！',
      diagnosis: [
        '这一幕极其完美地证实了：**浏览器走了代理（所以 OAuth 网页授权通了），但终端里的 Node.js CLI 进程并没有走到代理（或者走到了不同的节点/直接裸连国内网卡撞墙了！）**。',
        '按照第一关验证：要么开启全机生效的代理软件 **TUN 模式** 并在分流规则里明确把 **`anthropic.com`** 与 **`claude.ai`** 及 **`statsig.anthropic.com` / `sentry.io`** 等全部相关联域统一绑进同一个固定合规区域策略组；要么排查终端有没有正确设置 `HTTPS_PROXY=http://127.0.0.1:7890` 以及对应 Node 版本下是否需要打开 `NODE_USE_ENV_PROXY=1`。',
      ],
    },
    riskAndRollback: {
      riskNote: '一旦在未核对当前所处策略组导出国家的情况下打开全局开启了香港 HK 节点的机场连接 Claude 官网或启动 `claude` CLI 身份鉴权，哪怕仅仅连接尝试了三次请求，也可能导致极具价值的已有付费订阅账号进入不可逆封禁审核期！修改规则或换用新电脑启动前，务必先用 `curl -x ... https://api.ipify.org` 或者客户端日志亲眼确认出口位于 `US`/`JP`/`SG` 等明确支持地区再登录操作！',
      rollbackSteps: [
        '如配置分流规则发现每次启动依然出现局部请求漏走香港主力节点的情况，先给客户端明确配齐 `GEOSITE,anthropic,🤖 Claude固定支持区节点` 且置顶放在 `GEOSITE,cn` 之外的一切通用全局组最上方；确保绝不触发漏出 `MATCH` 去香港组！',
        '万一遇到特定某一个原本正常的固定节点近期突然频繁报错 403，停止疯狂重试（疯狂带错误 403 连发重探更加刺激风控系统！），先冷静在面板改切去另一台事先核实过的干净备选美国/新加坡支持区节点测试恢复。',
      ],
    },
    faqs: [
      {
        q: '“我用的明明是支持香港直连高速低延迟的专线机场，如果我给 Claude 选了美国节点或者日本节点，响应延迟会不会变得慢到写不动代码？”',
        a: '一点不用担心！大语言模型推理生成耗时大头（通常是几秒到十几秒吐完一段长代码）全部花在服务端 GPU 推理计算本身，而从香港到日本/新加坡才多出二三十毫秒，哪怕跨去美西也就多出约一百多毫秒一次握手！把 `api.anthropic.com` 单独精准分流去高可用、极其稳定的**日本东京或美国西海岸专线节点**，首字输出体验依然极快跟手，还能彻底把封号风险压到最低！',
      },
      {
        q: '“为什么我在终端写 `export ALL_PROXY=socks5://127.0.0.1:7890`，`curl` 好使但有些 Node CLI 工具依然直接报错不认识或者报错？”',
        a: '因为绝大多数 JavaScript / Node.js HTTP 客户端代理库及内置环境解析器优先甚至**只完整认识标准 `http://127.0.0.1:7890` 格式**，对于纯 `socks5://` 甚至 `socks5h://` 经常在底层不支持直接解析抛出异常（参考 TK-122 与 TK-214）。在全栈开发终端环境下，只要你的软件用的 `mixed-port: 7890`，把 `HTTP_PROXY` 和 `HTTPS_PROXY` 统一设为 `http://127.0.0.1:7890` 才是兼容性之王！',
      },
    ],
    references: [
      { label: 'Anthropic Official Claude Code & Network Troubleshooting Docs', url: 'https://docs.anthropic.com/en/docs/claude-code/overview' },
      { label: 'Node.js Official CLI & Built-in Proxy Environment Support', url: 'https://nodejs.org/api/cli.html' },
    ],
    relatedSlugs: [
      'nodejs-fetch-undici-not-respecting-http-proxy',
      'timezone-locale-and-browser-fingerprint-hygiene',
      'native-ip-vs-broadcast-ip-for-ai-and-streaming',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-31',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-210',
    slug: 'openai-codex-cli-and-chatgpt-app-network-rules',
    shelf: 'C6',
    title: 'OpenAI Codex CLI 与桌面端 ChatGPT 稳定配置：分离 WebSocket 实时语音与 API 规则组',
    seoTitle: 'Codex CLI与ChatGPT桌面端代理规则：openai全域分流与WebSocket保活配置',
    seoDescription: '提供一份完备精准的OpenAI全家桶分流策略配置方案，全面覆盖chatgpt.com、openai.com、oaiusercontent.com文件下载与auth0.com登录回调全链路域名归属同一支持区，兼顾macOS/Windows桌面客户端与Codex CLI稳定性及实时语音WebSocket抗断连调优。',
    primaryKeyword: 'Codex CLI与ChatGPT桌面端代理规则',
    searchIntent: 'AI 研发 / Codex & ChatGPT',
    lead: '用桌面端 ChatGPT App 或者命令行里的 OpenAI Codex CLI 写代码，经常遇上特别让人抓狂的“残废连通”体验：明明能打开主聊天框，偏偏到了登录跳转那一步白屏卡住；或者文字对话顺顺当当，一旦点击上传截图附件、下载代码沙盒里生成的文件、以及打开即时语音对话时当场报红字断线！原因极其普遍——因为你的代理分流规则只粗心写了一句 `openai.com`，把散落在五六个不同外围域名下的认证、对象存储和实时音视频流拆分扔进了不同出站国家！',
    principleSummary: 'OpenAI 的整个现代化服务体系横跨多个高度依赖地理区域兼实时长连接一致性的域集群：**`openai.com` / `api.openai.com`**（核心推理与 API）、**`chatgpt.com` / `chat.openai.com`**（对话页面与桌面端入口）、**`oaiusercontent.com` / `oaistatic.com`**（静态界面、代码沙盒结果导出文件下载与上传附件存储！）、**`auth.openai.com` / `auth0.com`**（OAuth 身份鉴权网关）。如果这些组件没有绑定在**完全同一个固定支持区域的单一策略组**，一旦出现“登录在新加坡、API 在美西、图片传在默认香港组”的区域分裂，立刻触发防欺诈拒收与实时 WebSocket/WebRTC 语音瞬断。',
    sections: [
      {
        heading: '盘点 OpenAI / ChatGPT 桌面端与 CLI 最容易漏掉的边缘关联域',
        paragraphs: [
          '在很多过于简陋的旧分流名单里，往往只包含了 `openai.com` 与 `chatgpt.com` 两项。一旦开启默认香港直连为主流策略的普通机场订阅，下面这几个隐蔽的关键配角域会瞬间惨遭漏网落入 `MATCH` 或误判区：**1. `oaistatic.com` 与 `oaiusercontent.com`**（缺失它们会造成界面布局全碎、生成图表下载永远转圈报错）；**2. `auth0.com` 与 `identrust.com`**（负责登录身份跳转，漏掉这个直接登不进桌面应用）；**3. 桌面端语音聊天依赖的 WebSocket 长流与 LiveKit/WebRTC 媒体中继域名**——全部必须统一纳入同一条稳固支持国家专线池！',
        ],
      },
      {
        heading: 'ChatGPT Desktop + Codex CLI 全域统一分流标准 YAML 模板与 CLI 自测验证',
        paragraphs: [
          '和前面讲过的 Claude 原则一致：**必须避开香港等不受支持的地区节点**（强烈推荐在亚太使用干净稳定、风控宽松度表现优秀的**新加坡 `SG` / 日本 `JP` / 台湾 `TW` 或美国 `US` 原生专线**），并在 `proxy-groups` 采用稳定固定的选择策略，保证哪怕聊天聊到一半开即时语音也不轻易跳变国家。同时注意针对 macOS/Windows 官方桌面 App，**强烈建议开着客户端 `TUN` 模式**（因为桌面端原生 App 内嵌套了大量不完全遵循系统 HTTP Proxy 的后台组件和实时语音 UDP/WebSocket 模块）。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo OpenAI / ChatGPT 桌面端与 Codex CLI 全生态防裂散统一分流规则',
          code: `rules:
  # 使用权威维护的 openai 规则集涵盖全部已知认证与静态域，兼手动兜底新增关键域名：
  - GEOSITE,openai,🤖 OpenAI固定支持区组
  - DOMAIN-SUFFIX,openai.com,🤖 OpenAI固定支持区组
  - DOMAIN-SUFFIX,chatgpt.com,🤖 OpenAI固定支持区组
  - DOMAIN-SUFFIX,oaistatic.com,🤖 OpenAI固定支持区组
  - DOMAIN-SUFFIX,oaiusercontent.com,🤖 OpenAI固定支持区组
  - DOMAIN-SUFFIX,auth0.com,🤖 OpenAI固定支持区组
  - DOMAIN-SUFFIX,livekit.cloud,🤖 OpenAI固定支持区组  # 部分语音实时通讯媒体继发关联域

# 命令行一键排查终端环境向 OpenAI API 握手可达性与耗时情况（Windows 请换用 curl.exe）：
# curl -I -x http://127.0.0.1:7890 https://api.openai.com/v1/models`,
        },
      },
      {
        heading: '处理实时语音与长时间代码生成时的超时断连小秘籍',
        paragraphs: [
          '在使用 ChatGPT 桌面版“高级语音模式 (Advanced Voice)”或者通过 Codex CLI 让模型思考执行数十秒长文件改动时，它们极度依赖不间断的长生命周期 WebSocket 和流式 SSE 链接——如果你节点所在的代理链条配置了极其短促的空闲超时断流，或者在弱无线 Mesh 漫游中发生断包重传停顿，往往语音刚讲两句话就掉线显示 Reconnecting！确保选用的节点具备 **完整稳定 `udp: true` 兼容**（对于部分依赖 STUN/WebRTC 实时语音媒体传输的客户端场景至关重要），并在家里办公环境关闭激进省电断联选项即可大幅提升流畅度。',
        ],
      },
    ],
    troubleshooting: {
      symptom: 'macOS 或 Windows 官方桌面版 ChatGPT 打开弹出“Something went wrong”或者点登录按钮毫无反应转圈报错。',
      diagnosis: [
        '优先排查 **是否忘记打开 `TUN` 虚拟网卡模式**（或者在客户端里只开了系统 HTTP Proxy 而桌面 App 内部组件忽略了非加密本地代理端口且走了本地被污染或被阻断域名）！打开 TUN 模式重新彻底强退并重拉起 ChatGPT App 测试；',
        '打开代理客户端实时连接面板 (`Connections`) 搜索 `openai`、`chatgpt` 或 `auth`，仔细抓有没有某条子请求（例如发往 `statsig` / `intercom` / `oaiusercontent` / `cloudflare` 验证）掉去了另一组地区甚至香港节点，全数并入同一个支持区策略组立解！',
      ],
    },
    riskAndRollback: {
      riskNote: '和所有一线高强度 AI 账户同样忌讳：如果同一时刻在手机上用着台湾节点挂机登录着同一只 ChatGPT 账号，转头电脑上面开着另一家机场跑着随机自动切出的欧洲德国或者香港节点调取同一账户的桌面版/CLI Token，极高频率的“全球瞬间位移 + 不支持地区 IP 混杂请求”极易触发风控弹出人机甚至强制冻结 API/账户权限。',
      rollbackSteps: [
        '发现桌面 App 或者 CLI 突然全部持续报 403 / `Cloudflare Challenge` 验证循环时，先停手别狂按重试键；核查当前出口 IP 归属国及是否遭人滥用污染，切往该机场备选更干净的独立低负载支持区线路（或自有纯净落地）清缓存重新认证即可。',
        '若加进 `DOMAIN-SUFFIX,auth0.com` 导致某些恰好也寄宿在 Auth0 的其余普通国内工作工具异常绕路变慢，可考虑将其限制仅绑定具体登录子域或保留在通用海外规则组确保同组一致性。',
      ],
    },
    faqs: [
      {
        q: '“我电脑上面既同时有 Claude Code 又有用 OpenAI Codex CLI，它们两个能不能共用同一个干净稳定的美国或日本专线组？”',
        a: '非常明智且省心的做法！只要你选中的那个主力核心地区节点本身（例如高素质的 **新加坡 `SG`、日本 `JP` 或美国 `US` 原生节点**）同时支持解锁 OpenAI 和 Anthropic（两大平台目前主流支持的国家范围几乎高度重合，均明确避开香港！），完全可以将它们统归到一个名为 **`🤖 AI 专属洁净组`** 里面，少维护一套规则且同样保持极高出口稳定性。',
      },
      {
        q: '“为什么我在网页端已经登录顺畅，但跑 `codex` CLI 时每次发大长文代码修改都要突然断开报错 `Connection error`？”',
        a: '排查两处高发痛点：第一是 CLI 环境变量配置遗漏导致根本没走上稳定隧道（可参照下一篇查看是不是 Node/Python 运行时各自忽略系统变量！）；第二是某些廉价机场节点的网关在单条流长时间只停顿几秒等待服务端模型推理没发出回包字节时被极其苛刻的中转网关当成“假死空流”提前咔嚓掐断超时了——换用高品质正常保持长连接不粗暴超时断流的一线专线或调优 `keep-alive` 参数可彻底治好长推理中断。',
      },
    ],
    references: [
      { label: 'OpenAI Platform API & Connectivity Docs', url: 'https://platform.openai.com/docs/overview' },
      { label: 'MetaCubeX Rule-Set OpenAI Domain Coverage (GitHub)', url: 'https://github.com/MetaCubeX/meta-rules-dat' },
    ],
    relatedSlugs: [
      'claude-code-cli-proxy-and-clean-ip-stability',
      'cursor-ide-agent-http2-disable-and-proxy-fix',
      'openai-cloudflare-challenge-loop-and-turnstile',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-31',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-211',
    slug: 'cursor-ide-agent-http2-disable-and-proxy-fix',
    shelf: 'C6',
    title: 'Cursor Agent 思考到一半总转圈断连？关闭 HTTP/2 回退 HTTP/1.1 与 Electron 代理透传修复',
    seoTitle: 'Cursor Agent断连关闭HTTP2代理设置：disableHttp2与Electron透传修复',
    seoDescription: '彻底解决研发人员在使用Cursor IDE Agent/Composer写代码时经常遇到“Generating停滞半天弹出Connection failed / stalled”的高发难题，解析Electron底层HTTP/2多路复用连接池在代理环境下冲突机理兼给出cursor.general.disableHttp2与http.proxySupport核心修复方法。',
    primaryKeyword: 'Cursor Agent断连关闭HTTP2代理设置',
    searchIntent: 'AI 研发 / Cursor IDE',
    lead: '用 Cursor IDE 开着 Agent 模式跑大项目重构，最崩心态的事莫过于眼看着上下文读完、模型已经思考一半开始哗哗写代码了，界面进度条突然像死机一样定格转圈二十秒，紧接着冰冷地甩出一行弹窗：**`Connection failed. If the problem persists, please check your internet connection or VPN`**！而同一个时刻旁边的浏览器却稳得一匹——其实这根本不是节点网断了，而是 Electron 内核里那个强硬爱用 **HTTP/2 多路复用**的引擎和代理管道撞上了老毛病。',
    principleSummary: '基于 VS Code (Electron) 打造的 Cursor IDE 在与云端后台传输大量实时 Server-Sent Events (SSE) 流式补全和长上下文请求时，默认极力采用 **HTTP/2 (`h2`) / gRPC** 长连接复用管道；但在经过代理客户端、尤其是某些对 H2 长静默 Ping 帧 (`HTTP/2 PING` 保活) 容忍度不佳或底层存在轻微网络微抖动的跨海代理隧道时，一旦这条复用的唯一 H2 通道发生轻微半开死锁或者流控窗阻塞（Head-of-Line），整套 Agent 通信连带挂死直至报错超时！在设置中明确开启 **`"cursor.general.disableHttp2": true`** 强迫回退为极其皮实耐造、彼此独立并发的 **HTTP/1.1** 连接（配合正确设置 `http.proxySupport`），几乎立竿见影斩断 90% 以上的“思考一半掉线”诡异卡死！',
    sections: [
      {
        heading: '理解为什么“关掉 HTTP/2”反而救活了 Cursor 的流畅度',
        paragraphs: [
          '很多人会有个心理包袱：“HTTP/2 不是比 HTTP/1.1 更先进更快吗，关掉会不会变卡啊？”——在浏览器一次性加载几百张零碎网页图标时 HTTP/2 确实占优；可在一个编码 IDE 里面对大模型发起长连接对话流完全不是一回事！',
          'Cursor 每次让 Agent 执行几十步工具调用加长文本返回时，请求数量并没有上百个那么多，但每一根请求的**耗时周期和中途静默时间都很长**（等云端模型思考几秒没传字节、传完一大段又停两秒执行本地工具）。由于许多代理软件节点池或者中间商用代理链路会在几分钟内清理看似空闲的管道或者出现 H2 单流阻塞重传，HTTP/2 把你所有的工作通话死绑定在一根脆弱的单 TCP 连接上，**一根坏全盘僵死长达半分钟**；退回简洁朴素的 **HTTP/1.1** 后，每个请求独立干净、绝不互锁队头，即便某小流闪断也只重发这单次请求几乎毫秒级恢复！',
        ],
      },
      {
        heading: 'Cursor `settings.json` 一键终极稳态配置模板与命令行直开代理验证',
        paragraphs: [
          '打开 Cursor 按快捷键 `Ctrl/Cmd + Shift + P` 搜索打开 **`Preferences: Open User Settings (JSON)`**，将下面这组经受了无数开发者实战打磨的黄金参数直接写入保存生效（别忘了如果你没有开代理客户端 `TUN` 模式而只开着系统 HTTP 代理端口，同步配齐 `http.proxy` 与 `http.proxySupport: "on"` 防止 Electron 进程自己绕飞撞墙！）。',
        ],
        codeBlock: {
          lang: 'json',
          title: 'Cursor IDE settings.json 防 Agent 断连卡死推荐核心配置',
          code: `{
  "cursor.general.disableHttp2": true,
  "http.proxySupport": "on",
  "http.proxy": "http://127.0.0.1:7890",
  "http.proxyStrictSSL": true
}`,
        },
      },
      {
        heading: '搭配网络侧的两大黄金辅助：TUN 全拦截 + Cursor 全域锁定单一低丢包区域',
        paragraphs: [
          '改完 Cursor 内部 JSON 之后，再把外头机场代理这侧配合拉满：第一，依然强烈建议开启稳定顺畅的代理客户端 **TUN 虚拟网卡**（因为 Cursor 新版内部挂载的大量语言索引进程与部分扩展子进程并不全看 `http.proxy` 这个 VS Code 老设置，开 TUN 能一网打尽防止某个附属后台进程莫名超时）；第二，将 **`cursor.sh`、`cursor.com`、`cursorapi.com` 及内部 `googleapis` / `anthropic` 等关联域全部绑定在同一固定支持区稳定节点（如美西、新加坡或日本稳定线路）**，不要动不动切跳香港节点（许多服务在香港受限触发降级报错）或自动负载均衡。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我已经把 `cursor.general.disableHttp2` 设成了 `true`，可点击 Cursor 登录或者扩展市场安装插件还是转圈报超时错！',
      diagnosis: [
        '优先排查 **两处不同层的设置**：① **`http.proxy` 到底有没有指向正确的代理端口？** 不少同学客户端明明用的是 `10809` 或 `7897`（如新版 Clash Verge 默认往往变成 `7897` 而不再是旧的 `7890`！），却盲目照抄了 `7890` 填进 Cursor 里，相当于硬把编辑器流量塞进了一个压根没开门的死端口！切回代理软件主界面仔细核看一眼真正处于监听状态的混合端口号后再修正！',
        '② **如果已经开着 `TUN` 全局模式兼系统代理，反而可以把 `settings.json` 里手填死的 `http.proxy` 删掉（仅留下 `http.proxySupport: "on"` 或 `"override"` + `"cursor.general.disableHttp2": true`）**——这样不仅避免改天换了端口忘同步卡死整个 IDE，还能直接借 TUN 享受完全透明稳定接管。',
      ],
    },
    riskAndRollback: {
      riskNote: '在企业内部本身需要访问某些强制依赖自己内网私有 HTTP/2 网关或内部私有自签证书扩展仓库的开发环境下，如果随手为了连外网写进了 `"http.proxyStrictSSL": false` 忽略校验（切记绝不要乱关这个安全验证！）会直接埋下极危的插件下载中间人劫持风险；请保持 `proxyStrictSSL: true` 且勿错写端口锁死内网扩展源！',
      rollbackSteps: [
        '如果修改 `http.proxy` 后发觉导致访问本地公司内部 GitLab 插件或本地 Dev Server 预览被死板导去外部端口失效，立即将本地网段写入 Cursor 配置排查或删去手动硬填 `http.proxy` 并改回依赖正常 `TUN` 全局规则分流即可。',
        '在发现某些未来新版本客户端或升级后网络环境极好极稳时，可通过内置 Network Diagnostics 工具测试开启/关闭 `disableHttp2` 真实握手耗时决定是否维持回退 HTTP/1.1。',
      ],
    },
    faqs: [
      {
        q: '“我在 Cursor 图形界面「Settings → Network」里面也能看到一个叫 `HTTP Compatibility Mode` 的下拉框，跟在 JSON 里写 `disableHttp2: true` 是一回事吗？”',
        a: '是的，完全等价对应！在现代新版本 Cursor 设置面板中把这一功能更直观地呈现在了网络诊断兼容选项下拉框中（选择 **`HTTP/1.1`** 即等同于底层的 `cursor.general.disableHttp2: true` 甚至部分新版还提供了 `HTTP/1.0` 保守选项）。选定 `HTTP/1.1` 保存并彻底重启一下整个 Cursor 软件窗口即可立竿见影生效！',
      },
      {
        q: '“开着 Cursor 的代理后，在 Cursor 里面内置打开终端 (`Terminal`) 跑 `npm install` 或者 `git push`，它们会自动吃进 `http.proxy` 里的端口吗？”',
        a: '不一定自动继承生效，千万当心这个大误区！VS Code / Cursor 的 `"http.proxy"` 配置主要管住的是编辑器自己本身、内置插件市场和扩展主机发起的联网请求；而在里面集成开启的 **PowerShell / bash 终端子环境** 依然高度依靠操作系统终端本身的环境变量（或者必须开代理软件的 `TUN` 模式才能全面接管）。如果不想每次在内置终端手动配置环境变量，开好代理客户软件 **TUN 模式** 是全栈 IDE 一锅端兜底的最懒人王牌。',
      },
    ],
    references: [
      { label: 'Cursor Official Network & Proxy Troubleshooting Docs', url: 'https://docs.cursor.com/' },
      { label: 'VS Code Official Network Proxy Support Documentation', url: 'https://code.visualstudio.com/docs/setup/network' },
    ],
    relatedSlugs: [
      'claude-code-cli-proxy-and-clean-ip-stability',
      'mcp-server-stdio-and-remote-sse-proxy-setup',
      'tls-alpn-http2-multiplexing-head-of-line-blocking',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-31',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-212',
    slug: 'mcp-server-stdio-and-remote-sse-proxy-setup',
    shelf: 'C6',
    title: 'AI IDE 调用外部 MCP Server 报 `fetch failed`？为本地 Stdio 子进程与远程 SSE 注入代理环境',
    seoTitle: 'MCP Server调用外部API代理fetch failed：stdio env注入与undici代理修复',
    seoDescription: '解决在Cursor、Claude Desktop及Antigravity等AI IDE连接基于Node.js或Python运行的Model Context Protocol (MCP) Server时频繁报错fetch failed或连接超时的痛点，拆解Stdio子进程环境变量隔离与Node原生undici ProxyAgent适配写法。',
    primaryKeyword: 'MCP Server调用外部API代理fetch failed',
    searchIntent: 'AI 研发 / MCP 工程',
    lead: '兴高采烈给自己的 AI IDE 配好了 GitHub、Notion 或者浏览器检索类 **MCP Server (Model Context Protocol)**，可刚让 Agent 调用工具一查外部接口，控制台当场吐出一行冷酷无情的 **`TypeError: fetch failed`**！更让你困惑抓狂的是：明明自己电脑代理软件开得好好的、终端 `curl` 一下那个外部地址 200ms 秒开，偏偏通过 IDE 启动起来的那个 MCP 本地进程就是怎么连怎么超时！',
    principleSummary: 'MCP 工具失联往往由两个隐藏大坑叠加引爆：**坑 1：本地 Stdio 模式隔离的环境变量黑箱**——AI IDE 通过 `npx` 或 `uvx` 拉起本地 Stdio MCP 子进程时，如果只是在某个独立终端标签里手动输过 `export HTTPS_PROXY=...` 而没开全盘接管的 TUN 虚拟网卡，IDE 图形界面拉起来的新孤立子进程压根吃不到你的代理变量！**坑 2（极其致命的 Node.js 运行时暗礁！）**：90% 的热门社区 Node.js MCP Server 内部都在使用原生内置全局 **`fetch()`（底层基于 `undici` 引擎）**——而在 Node 24 强制开启开关之前，**Node 原生 `fetch()` 天生直接彻底无视 `HTTP_PROXY` 和 `HTTPS_PROXY` 环境变量，哪怕你注进 `env` 它照样直连撞墙！！**',
    sections: [
      {
        heading: '理解 Stdio 本地子进程与远程 SSE 两种接入方式的代理断裂点',
        paragraphs: [
          'MCP Server 主要有两类工作形态：**1. 本地 Stdio（标准输入输出）子进程模式**（IDE 自己在你本机后台静默启动 `node` 或 `python` 脚本，然后那个脚本去外网请求 GitHub/Brave/Notion API）；**2. 远程 SSE / Streamable HTTP 模式**（由 IDE 主进程直接去连接运行在远程海外服务器上的端点，例如 `https://mcp.remote.example/sse`）。',
          '如果是第二种 **远程 SSE/HTTP 模式** 连不上，说明 IDE 客户端自身或者系统环境没有走代理隧道；如果是第一种 **本地 Stdio 子进程报错 `fetch failed`**，则是这个刚刚被拉起来的 `node`/`uv` 子脚本没有拿到可出网的物理管道（要么缺少系统全局 **TUN 模式** 接管这只子进程，要么它自己用的 `undici fetch` 无视了环境代理！）。',
        ],
      },
      {
        heading: '三大工程治愈方案：`NODE_USE_ENV_PROXY=1` 环境变量注入 + `TUN` 全栈兜底',
        paragraphs: [
          '针对最常见的 `Node.js` (使用 `npx`) 与 `Python` (使用 `uvx` / `pip`) 编写的本地 MCP 工具，最稳妥立竿见影且完全不需要动手魔改人家开源源代码的方法如下：第一选择永远是**开启客户端稳健的 `TUN` 虚拟网卡模式**，直接从操作系统最底层管住所有衍生进程；如果无法开 TUN 必须走 HTTP 端口 (`7890` 等)，请在你的 `mcp_config.json`（或 Claude/Cursor MCP JSON 配置）的 **`env:` 字典**中同时注入代理地址加上 Node 22.21+/24 全新内置开关 **`"NODE_USE_ENV_PROXY": "1"`**（针对极其古老未升级到最新支持版本 Node 的 MCP 脚本，还可搭配 `--require global-agent/bootstrap` 或改用支持环境变量库调用）！',
        ],
        codeBlock: {
          lang: 'json',
          title: 'mcp_config.json 中为本地 Node/Python MCP Server 明确注入环境变量与 Node 代理支持',
          code: `{
  "mcpServers": {
    "github-mcp-example": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-github"],
      "env": {
        "HTTP_PROXY": "http://127.0.0.1:7890",
        "HTTPS_PROXY": "http://127.0.0.1:7890",
        "NODE_USE_ENV_PROXY": "1",
        "GITHUB_PERSONAL_ACCESS_TOKEN": "your_token_here"
      }
    }
  }
}`,
        },
      },
      {
        heading: '如果你自己正在从零开发专属企业内部或开源 MCP Server，怎么让它天生免疫代理失效？',
        paragraphs: [
          '作为 MCP 工具作者，千万注意别再把单纯调用一个裸全局 `fetch(url)` 的代码直接扔出去假设所有用户都开着全局透明 TUN 代理！除了在文档明确提示支持最新版 Node `NODE_USE_ENV_PROXY=1` 外，极客友好的标准工程习惯是检测 `process.env.HTTPS_PROXY`，一旦发现存在环境变量就主动实例化官方标准的 `undici` **`EnvHttpProxyAgent` / `ProxyAgent` 挂载到 `setGlobalDispatcher`**；而在 Python 生态开发 MCP 时，使用 `httpx`（默认 `trust_env=True` 极其友好自动读取 `HTTPS_PROXY` 环境变量，记住提醒使用者填 `http://` 而非缺额外 `socksio` 依赖的 `socks5://`！）。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我已经在 `mcp_config.json` 里塞进了 `HTTPS_PROXY` 和 `NODE_USE_ENV_PROXY="1"`，可 IDE 启动 MCP Server 依然报错说 `npx` 拉包直接超时根本没启动成功！',
      diagnosis: [
        '特别细心分辨清是**“MCP 跑起来以后调外网接口报 `fetch failed`”**，还是**“连最开始执行 `npx -y @xxx` 第一步从海外 NPM 仓库把脚本下载到本机电脑都卡死超时”**！',
        '因为在 `mcp_config.json` 里写进 `env:` 的环境变量，是 `npx` 运行期与目标脚本都能继承读取到的，但若你本机系统全局的 NPM 配置根本没设好代理、`npm config get proxy` 仍是空的且又没有打开 **TUN 全局网卡**，建议先手动打开客户端 **TUN 模式**（或者在电脑提前通过已配置代理的终端跑过一次 `npm config set proxy http://127.0.0.1:7890` 与预先全局安装好该工具包以免每次重拉）立刻顺滑！',
      ],
    },
    riskAndRollback: {
      riskNote: '若某些本地 MCP Server 恰恰既要向外部远程大模型/GitHub 接口发起调用，同时又要访问运行在你自己电脑 **`http://127.0.0.1:8080` 或公司局域网内网微服务 `192.168.10.5`**，往 `env:` 里面注入 `HTTP_PROXY` 却忘了配套加写 **`"NO_PROXY": "localhost,127.0.0.1,192.168.0.0/16"`**，会导致该 MCP 去敲你本地内网 API 时把请求转发去外网代理端从而报错连不上自己！',
      rollbackSteps: [
        '随时养成习惯：只要往任何程序或者 JSON `env` 字典里写入 `HTTP_PROXY` / `HTTPS_PROXY`，成对绑定加上 **`"NO_PROXY": "localhost,127.0.0.1,::1,10.0.0.0/8,172.16.0.0/12,192.168.0.0/16"`** 保平安！',
        '如发现手动维护各路 `env:` 实在过于繁琐或者运行着多语言混编 MCP 工具导致总有一两个库不认代理，直接启用经过验证的桌面级稳定 **TUN 模式** 接管全部子进程流量后再把繁杂的局部 `env` 代理删干净。',
      ],
    },
    faqs: [
      {
        q: '“为什么用 `uvx` 启动的 Python MCP Server 经常报错 `Missing dependencies for SOCKS support`？”',
        a: '因为你在系统的环境变量里设置成了 `ALL_PROXY=socks5://127.0.0.1:7890` 或者 `HTTPS_PROXY=socks5://...`！Python 的核心现代化网络库 `httpx` / `requests` 底层默认没有额外打包进 SOCKS 扩展驱动（`socksio` / `PySocks`），遇到 `socks5://` 直接崩溃罢工！只要把环境代理协议名全部统一改写为 **`http://127.0.0.1:7890`**（绝大多数现代代理软件 mixed-port 都同时支持 HTTP 握手且安全兼容），立刻迎刃而解！',
      },
      {
        q: '“我的远程 SSE MCP 服务器是搭在内网穿透或者自己测试机上面的，打开了代理反而连不上公司内网 MCP SSE 地址怎么办？”',
        a: '这正是典型的内网域或私网直连缺失问题！确保把远程公司内网 SSE 域名和私网 CIDR 加进个人规则最前排 `DIRECT`、`NO_PROXY` 以及系统代理绕过列表内（如果是经过域名解析的内网服务器则参照 TK-151 配齐内网直连 DNS），瞬间内外畅通。',
      },
    ],
    references: [
      { label: 'Model Context Protocol (MCP) Official Architecture & Servers', url: 'https://modelcontextprotocol.io/introduction' },
      { label: 'Node.js Official Undici ProxyAgent & Built-in Proxy Docs', url: 'https://nodejs.org/api/cli.html#node_use_env_proxy1' },
    ],
    relatedSlugs: [
      'nodejs-fetch-undici-not-respecting-http-proxy',
      'cursor-ide-agent-http2-disable-and-proxy-fix',
      'python-uv-pip-conda-huggingface-download-proxy',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-32',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-213',
    slug: 'gemini-cli-and-google-ai-studio-region-routing',
    shelf: 'C6',
    title: 'Gemini CLI 与 Google AI Studio 报地区不支持 (User location is not supported)？独立策略组分流',
    seoTitle: 'Gemini CLI提示地区不支持代理分流：Google AI Studio避开香港节点配置',
    seoDescription: '解决使用Google AI Studio或Gemini CLI时即使顺利连上Google搜索却仍然频繁报错User location is not supported的难题，清晰列出香港等不受支持地域避让与googleapis/aistudio核心关联域名统一划入美/日/新/台稳定策略组配置。',
    primaryKeyword: 'Gemini CLI提示地区不支持代理分流',
    searchIntent: 'AI 研发 / Gemini',
    lead: '用着延迟极低的香港机场节点看 YouTube 4K、搜 Google 一路畅通无阻，偏偏切进终端用 **Gemini CLI** 或者打开浏览器上 **Google AI Studio** 调两把最新模型接口——页面啪地跳出一行无情红字报错：**`User location is not supported for the API use`**！甚至有些时候已经紧急切到了日本或美国节点还是偶尔抽风报错。问题全在于 Google 的普通搜索服务与 AI 服务对地区白名单及域归属划分极其严格且极爱互相“穿帮”。',
    principleSummary: 'Google 常规基础服务（搜索、YouTube、Gmail）早已对包括香港在内的极广区域全面放开，且机场面板默认的 `GEOSITE,google` 分流大类往往跟随着用户的日常偏好全自动或默认飞去了延迟最低的 **香港 HK 节点**；**唯独 Google AI Studio (`aistudio.google.com`)、Gemini (`gemini.google.com`) 以及大模型 API (`generativelanguage.googleapis.com` / `proactivebackend-pa.googleapis.com` 等)** 严格把**香港、澳门、俄罗斯**排除在可用地理支持名单之外！只要核心那几个负责大模型与身份区域判断的关联子域名还跟着大流走在香港节点上，哪怕你嘴上觉得换了别的节点，页面依然秒秒钟弹窗拒绝服务！',
    sections: [
      {
        heading: '为什么明明把 `gemini.google.com` 切走了美国，还是经常照样提示不支持地区？',
        paragraphs: [
          '这是玩转 Gemini 与 AI Studio 时十个人有九个人踩中的精妙分流盲区：**Google 生态各个功能模块共享同一张庞大的域树，真实决定你“配额资格和所在地审查”的往往根本不是主页面那唯一一条网址，而是页面背后静悄悄向各种 `*.googleapis.com` API 和登录检查端点发送的请求！**',
          '如果你把通用 `GEOSITE,google` 指给了香港主力日常组（为了看 YouTube 极快不绕远），仅手写了区区一行 `DOMAIN-SUFFIX,gemini.google.com,🇺🇸 美国专线组`——当浏览器或 Gemini CLI 向 `generativelanguage.googleapis.com` 或 `alkalimakersuite-pa.clients6.google.com` 发请求验证区域时，它们没有匹配中那单一一行，直接掉进后面 `GEOSITE,google` 跑去香港出口撞个正着，后台一看：“哟，API 请求发自香港 IP！拒绝通过！”',
        ],
      },
      {
        heading: '精准抽离 Google AI 核心域至支持地区（US / JP / SG / TW）标准 YAML 规则',
        paragraphs: [
          '千万记住原则：**必须把所有 Google AI 核心服务以及关联 API 子域置于一般 `GEOSITE,google` 大规则的“更靠前顶部位置”！** 这样日常的 YouTube、Google 搜索照旧飞奔在极速香港 HK 线享受 30ms 低延迟，唯独那几个专职 AI 接口稳稳当当只往美国、日本或新加坡支持地区走，两全其美毫不互拖。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo 将 Gemini / Google AI Studio 与常规香港 Google 流量精准剥离配置',
          code: `rules:
  # ⚠️ 必须排在常规 GEOSITE,google,PROXY 之前最前排拦截生效！
  - DOMAIN-SUFFIX,gemini.google.com,🤖 AI支持区(US/JP/SG)
  - DOMAIN-SUFFIX,aistudio.google.com,🤖 AI支持区(US/JP/SG)
  - DOMAIN-SUFFIX,makersuite.google.com,🤖 AI支持区(US/JP/SG)
  - DOMAIN-SUFFIX,generativelanguage.googleapis.com,🤖 AI支持区(US/JP/SG)
  - DOMAIN-SUFFIX,proactivebackend-pa.googleapis.com,🤖 AI支持区(US/JP/SG)
  - DOMAIN-SUFFIX,alkalimakersuite-pa.clients6.google.com,🤖 AI支持区(US/JP/SG)
  - DOMAIN-SUFFIX,aisandbox-pa.googleapis.com,🤖 AI支持区(US/JP/SG)
  - DOMAIN,ai.google.dev,🤖 AI支持区(US/JP/SG)

  # 若直接使用官方公开标准 ruleset（已随社区维护更新收齐全部 Google AI 新生域名）：
  # - RULE-SET,google-gemini,🤖 AI支持区(US/JP/SG)

  # 下面才是原本的日常 Google 视频与搜索大包走香港高流高速节点组：
  - GEOSITE,youtube,📺 香港日常专线组
  - GEOSITE,google,📺 香港日常专线组`,
        },
      },
      {
        heading: '注意 Google 账号自身的“历史地区关联记录”与浏览器缓存清理',
        paragraphs: [
          '有时候即便改对全部规则切到干净美国 IP，打开浏览器还是照报不支持——这时极可能是两个原因：**1. 浏览器旧缓存还记忆着上次从香港节点拿到过的地理区域禁止判定状态或错误 `Cookie`（打开无痕窗口或清一下对应域名网站缓存兼 `ipconfig /flushdns` 重新请求立即好）；2. 若你的 Google 主账户本身早期通过特定流程绑定锁定了不受支持区域，或者所用低质量共享新加坡/日本机场节点出口 IP 其实是被机房广播过去但上游 BGP/GeoIP 库依然错误显示成“中国香港/未知地区（Send-to-HK Broadcast IP）”，务必切换至明确原生合规支持地区（首选干净的原生 `US` 美国节点验证最绝不会出意外！）**。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '浏览器里 AI Studio 好使了，可终端里的 Gemini CLI / Google AI SDK 调用 `generativelanguage.googleapis.com` 依然抛地区错误！',
      diagnosis: [
        '查明终端进程究竟是不是没有走代理规则（或走了系统代理但节点还是香港！）：在终端执行一句实测请求：`curl -v -x http://127.0.0.1:7890 "https://generativelanguage.googleapis.com/"`，并在代理客户端「连接记录」面板盯紧那条发出去的连接到底落进了 `AI支持区组` 还是掉进了 `日常香港组`！',
        '另外检查 `Node.js` / `Python` 工具链是否因为未开启系统全局 `TUN` 兼环境变量写法问题引发工具本身压根绕过分流走了另外一条错路线（参考前后两篇详细调通）。',
      ],
    },
    riskAndRollback: {
      riskNote: '不要随意在配置里因为图省事直接写死一整条宽泛 `DOMAIN-SUFFIX,googleapis.com,美国节点` 放到所有规则上面去——要知道 YouTube 视频播放器加载控制接口、Chrome 翻译、Android 安全更新与极多常用高速本地镜像全都会疯狂调用 `*.googleapis.com` 其他子域，全员丢去绕地球半圈的美西会导致日常各种 Google 服务瞬间平白慢出几十倍！精确拆分点名对应的 AI 专用子域即可。',
      rollbackSteps: [
        '如果配置好之后偶然因为某条 Google 服务新上线了未收录的 AI 子域接口导致页面依然抽风提示区域限制，直接在终端按 `F12 Network` 或看代理连接日志抓出当时正在红字报错的那唯一一条新增 `*.googleapis.com` 子域名加进上述顶部 AI 队列。',
        '临时急用某个特定接口时，也可以在独立隔离浏览器开一个纯洁新 Profile 手工把常规组暂时几分钟切到稳妥美国节点测试完事立刻切回。',
      ],
    },
    faqs: [
      {
        q: '“为什么同样一家机场里的日本节点或者新加坡节点，有的能正常打开 Gemini，有的却一样报错？”',
        a: '因为很多商业机场追求低价高带宽买进的是**“IP 注册归属地原本在香港或者其它公司，只是通过 BGP 强行广播宣布落地在日本/新加坡”**的**广播 IP (Broadcast IP)**！由于 Google GeoIP 地理定位数据库的判定有时相当顽固滞后，或者该段 IP 刚从香港机房划拨挪出来不久，Google 后端风控依然固执地把那串新加坡线路 IP 当作“香港 IP”看待进而拒绝对话！所以挑选 Gemini/Claude 节点最省力无脑的基准选择永远是 **正统原生美国 (`US`) 机房落地节点**（其次才是确认经过真实验证、归属准确更新完好的真日本/新加坡原生 IP 节点）。',
      },
      {
        q: '“Google 官方 AI 服务到底对共享机场 IP 容忍度怎么样？会像 Claude 那么容易一言不合就永久封杀 Google 主号吗？”',
        a: '相对温和很多（除非存在极端大规模自动化恶意脚本白嫖免费额度），Google 在正常交互下如果觉得你的 IP 归属地区不受支持或者存在高频滥用风险，主要表现是当场直接返回 `Location not supported` 或 `429` 限流提示报错，较少动辄连带直接永久连坐注销掉你存着十年照片邮件的主 Google 账号——**不过出于良好工程隔离习惯，任何高频跑未知测试实验和 API 批量调取，仍然绝对建议单独新建隔离开发 Google 小号而非拿存着全部重要个人数据的主力 Gmail 账号去冒险试错！**',
      },
    ],
    references: [
      { label: 'Google AI for Developers: Available Regions for Gemini API & AI Studio', url: 'https://ai.google.dev/gemini-api/docs/available-regions' },
      { label: 'MetaCubeX Ruleset Repository (google-gemini / google)', url: 'https://github.com/MetaCubeX/meta-rules-dat' },
    ],
    relatedSlugs: [
      'claude-code-cli-proxy-and-clean-ip-stability',
      'native-ip-vs-broadcast-ip-for-ai-and-streaming',
      'openai-codex-cli-and-chatgpt-app-network-rules',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-31',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-214',
    slug: 'nodejs-fetch-undici-not-respecting-http-proxy',
    shelf: 'C6',
    title: '为什么在终端设了 `HTTP_PROXY`，Node.js 24 脚本里的 `fetch()` 还是直连超时？`NODE_USE_ENV_PROXY` 详解',
    seoTitle: 'Node.js fetch不走HTTP_PROXY环境变量：undici机制与NODE_USE_ENV_PROXY=1详解',
    seoDescription: '深入解释Node.js 18/20/22/24中内置全局fetch (undici引擎)默认完全忽略终端HTTP_PROXY环境变量导致海外接口请求直连超时的历史原因，详解Node.js官方引入的--use-env-proxy与NODE_USE_ENV_PROXY=1标准解决方案及undici ProxyAgent代码写法。',
    primaryKeyword: 'Node.js fetch不走HTTP_PROXY环境变量',
    searchIntent: '研发排障 / Node.js',
    lead: '前端及全栈工程师写自动化脚本最经典的血压瞬间：明明在终端里面已经规规矩矩设置好了 `export HTTPS_PROXY=http://127.0.0.1:7890`，同一窗口里 `curl` 秒通、`git` 秒通、Python 也秒通——偏偏一运行自己的 Node.js 脚本调用内置原生的 `await fetch("https://api.openai.com/...")`，它却愣是无动于衷死等几十秒钟然后当场爆出 **`TypeError: fetch failed` (`ConnectTimeoutError`)**！',
    principleSummary: '这个坑曾折磨全球 Node 开发者长达数年：**Node.js 自 v18 内置全局 `fetch()` 以来，其底层核心网络库采用高性能的 `undici` 而非早期简单跟随环境变量的第三方包，且在设计哲学上为了追求“行为确定、不受宿主机系统盲目未知环境变量隐式突变干扰”，默认状态彻底完全无视操作系统里面的 `HTTP_PROXY`、`HTTPS_PROXY` 和 `NO_PROXY` 变量！** 直到官方响应社区千呼万唤在现代 **Node.js (v22.21+ 及 Node.js 24 系列)** 中正式内置了原生支持特性开关：**启动命令行加上 `--use-env-proxy` 或注入环境变量 `NODE_USE_ENV_PROXY=1`**，方才彻底唤醒官方 `fetch()` 和 `http/https` 模块遵循代理变量的能力。',
    sections: [
      {
        heading: '理解为什么老教程写的“只靠 `export HTTPS_PROXY`”对现代 Node 脚本彻底失灵',
        paragraphs: [
          '如果你以前用过第三方流行请求库如 `axios`、`node-fetch` 搭配老版本或外部包，不少开发者习惯了 `axios` 会自己好心顺带瞄一眼 `process.env.HTTP_PROXY`（甚至 `axios` 遇到代理层走 HTTPS 时也经常存在 TLS 隧道升级兼容性小怪癖！）。',
          '一旦全行业转向零额外依赖直接使用 Node.js 内置标准全局 **`fetch()`**，它背靠独立纯净极速的 **`undici` HTTP 客户端引擎**——在没有被明确显式注入 `dispatcher: new ProxyAgent(...)` 兼没有激活新环境标志之前，`undici.getGlobalDispatcher()` 死心眼地只认直连本地网卡 (`Agent`)，把你在终端敲的 `HTTPS_PROXY` 当成完全不存在的空气直飞外网！',
        ],
      },
      {
        heading: '三招治愈：`NODE_USE_ENV_PROXY=1` 一键开启、Node 代码内显式适配与 TUN 全局接管',
        paragraphs: [
          '今天在 Node.js 24（如本项目环境正是最新标准 Node v24 LTS/Current 周期）中运行脚本或者调试开源 AI 工具，你有三条极其干脆利落的正解可用：**方法 A（零代码侵入最强通用技巧！）**：直接在运行环境里追加开启 **`NODE_USE_ENV_PROXY=1`** 或加 flag **`node --use-env-proxy script.mjs`**；**方法 B（如果是自己写给别人用且无法强求对方版本或 CLI 启动变量的工程库）**：在项目入口代码内引入内置兼容/官方 `undici` 的 `EnvHttpProxyAgent` 设置为全局分发器；**方法 C（全能系统兜底）**：在开发机长期开启客户端的 **TUN 模式**。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '实测对比默认 Node.js fetch() 忽略代理 vs 开启 NODE_USE_ENV_PROXY=1 穿透成功',
          code: `# 1. 即使设了 HTTPS_PROXY，不加标志在非 TUN 环境下 Node fetch 默认直连极易超时失败：
HTTPS_PROXY=http://127.0.0.1:7890 node -e "fetch('https://www.google.com').then(r => console.log('Status:', r.status)).catch(e => console.error('Failed:', e.cause?.code || e.message))"

# 2. ✅ 加入 Node.js 24 官方内置开关 NODE_USE_ENV_PROXY=1 (或 --use-env-proxy) 瞬间走通代理！
NODE_USE_ENV_PROXY=1 HTTPS_PROXY=http://127.0.0.1:7890 node -e "fetch('https://www.google.com').then(r => console.log('Proxy OK Status:', r.status))"

# 3. 建议在经常跑 Node 工具链的开发机 ~/.zshrc 或 Windows 用户环境变量中永久写入：
# export NODE_USE_ENV_PROXY=1   (PowerShell: $env:NODE_USE_ENV_PROXY="1")`,
        },
      },
      {
        heading: '若必须兼容更早 Node 18/20 老版本的显式 `undici` 代码层安全写法',
        paragraphs: [
          '考虑到许多开源项目或企业团队受限仍旧锁死在 Node.js 18/20 老 LTS 上没有原生 `--use-env-proxy` 开关，自己在编写需要跨国内网络稳健跑外部请求（比如爬数据、调 OpenAI/Anthropic REST API、写 CI/CD 发布验证器）的脚本初始化头部，可以安全检测 `process.env.HTTPS_PROXY`，一旦发现就优雅挂载 `undici` 自带的 `EnvHttpProxyAgent`（注意它会自动同时尊重 `HTTP_PROXY`、`HTTPS_PROXY` 兼尊重 `NO_PROXY` 私网排除清单！），免去所有使用者抓狂排查时间。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我在项目里加了 `NODE_USE_ENV_PROXY=1`，跑脚本确实不报超时了，但控制台反而报错 `Unknown option --use-env-proxy` 或者依然连不上！',
      diagnosis: [
        '优先执行 `node -v` 检查实际正在运行的 Node 版本号！`--use-env-proxy` / `NODE_USE_ENV_PROXY=1` 是在 **Node.js v22.21.0+ / v24.x** 才正式合入主线的原生新特征——如果这台电脑还跑着旧版 Node 18 或 Node 20，这个环境变量根本不被认识！立刻通过 `nvm` 或官方安装包升级至最新稳定 Node 24 LTS（兼安全修复）或者在代码里配置 `undici.EnvHttpProxyAgent` 解决！',
        '其次如果运行环境里面写着 **`NODE_USE_ENV_PROXY=1`** 兼 **`HTTPS_PROXY=socks5://127.0.0.1:7890`**：务必检查错误堆栈是不是因为传入了 `socks5://`！Node 原生内建环境代理分发支持与 `undici EnvHttpProxyAgent` 主要是针对标准 **`http://` / `https://` CONNECT 代理设计**的，请将代理协议名老老实实修改写为 `http://127.0.0.1:7890`（走 mixed-port HTTP 协议即可完整全加密穿透请求目标 HTTPS 接口）。',
      ],
    },
    riskAndRollback: {
      riskNote: '若全局机器永远在终端后台设了 `NODE_USE_ENV_PROXY=1` 同时兼写死了 `HTTPS_PROXY=http://127.0.0.1:7890`，当你运行着需要跟本机另一个 `http://localhost:3000` 或内网服务器直接交谈的本地全栈 SSR 服务 (`Next.js` / `Astro` / `Vite`) 时，若没有配套设置好完整 **`NO_PROXY=localhost,127.0.0.1,::1,10.0.0.0/8,172.16.0.0/12,192.168.0.0/16`**，或者恰好某天你把本地 `7890` 代理软件退出了却忘了清空残留的全局代理环境变量——你本地的所有前端开发脚本全会瞬间挂掉报 `ECONNREFUSED 127.0.0.1:7890`！',
      rollbackSteps: [
        '在本地开发机器采用系统环境变量设置代理方案时，务必严格同步写好全面覆盖的 `NO_PROXY`，并且优先考虑使用便捷的 Shell 临时开关函数（如输入 `proxy_on` / `proxy_off` 按需仅在需要时临时激活终端代理变量！参考 TK-229）。',
        '一旦遇到本地服务器跑批或开发联调报错无法回环请求，先执行 `unset HTTP_PROXY HTTPS_PROXY ALL_PROXY NODE_USE_ENV_PROXY`（Windows 清环境变量）确认还原裸网开发链路正常后再逐步排查规则。',
      ],
    },
    faqs: [
      {
        q: '“既然 Node.js 24 原生有了 `NODE_USE_ENV_PROXY=1`，我还要不要自己花功夫去学装 `axios` 或 `global-agent` 那些第三方重型库了？”',
        a: '对于个人自动化脚本、最新基于 Node 24 跑的开源工具甚至现代 AI CLI 运行环境，**直接开启官方原生自带零外部依赖的 `NODE_USE_ENV_PROXY=1` 兼原生 `fetch()`** 是最干净安全、没有第三方包漏洞累赘的一流首选！唯有当你开发的是必须发布给无数停留在旧 Node 18/20 企业电脑用户跑的商业工具时，才需要靠代码引入轻量级 `undici` 的 `EnvHttpProxyAgent` 向下兜底。',
      },
      {
        q: '“为什么平时我在开着代理软件 `TUN` 模式时，不用管这些 `NODE_USE_ENV_PROXY` 参数，Node 的 `fetch()` 也好端端跑得很欢？”',
        a: '因为 TUN 模式根本不依赖应用层（Node/Python/Chrome）自己去懂什么环境配置开关！当你在 TUN 环境下运行原生 `fetch()` 时，Node 照旧傻乎乎自以为在直接连接外网 IP，可数据包刚离开 Node 准备上路时，就已经在操作系统底层网卡大门处被 TUN 虚拟网卡一口咬住顺着机场代理转发去海外了，全过程 Node 进程自己浑然不知所以零配置照跑！这也再次证明 TUN 模式对于开发机的极致省心价值（唯独注意 TUN 同样需要正常解决系统 DNS / Fake-IP，如果遇 Node 不走系统的 DNS，请确保 `tun.dns-hijack` 正常运行即可）。',
      },
    ],
    references: [
      { label: 'Node.js v24 Official Docs: --use-env-proxy & NODE_USE_ENV_PROXY', url: 'https://nodejs.org/api/cli.html#--use-env-proxy' },
      { label: 'Node.js Official Undici EnvHttpProxyAgent Documentation', url: 'https://nodejs.org/api/globals.html#fetch' },
    ],
    relatedSlugs: [
      'mcp-server-stdio-and-remote-sse-proxy-setup',
      'powershell-and-cmd-proxy-env-persistence-trap',
      'claude-code-cli-proxy-and-clean-ip-stability',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-31',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-215',
    slug: 'git-https-and-ssh-over-443-proxycommand',
    shelf: 'C6',
    title: 'Git Push 频繁报 `Failed to connect to github.com port 443` 或 SSH 22 端口被阻？HTTPS 与 SSH 443 双通道代理',
    seoTitle: 'Git HTTPS和SSH 443端口走代理配置：不污染Gitee兼ssh.github.com配置',
    seoDescription: '解决国内开发者git clone/push GitHub时频繁报443连接超时或SSH 22端口在公共WiFi被屏蔽的问题，提供仅针对github.com生效绝不污染国内Gitee/公司GitLab的精准git config写法以及走443端口ProxyCommand穿代理完美SSH配置。',
    primaryKeyword: 'Git HTTPS和SSH 443端口走代理配置',
    searchIntent: '研发基础 / Git',
    lead: '平时敲 `git pull`、`git push` 连 GitHub，最折磨人且高频出现的两句话是：用 HTTPS 仓库地址动不动报错 `Failed to connect to github.com port 443` 或 `Could not connect to server`；换用 SSH 协议推代码好了一段时间，一去出差连公司或酒店 Wi-Fi 立马连 `ssh -T git@github.com` 直接超时撞南墙——更灾难的是网上教程常教人写一句全局 `git config --global http.proxy`，结果第二天推公司内网 GitLab 或者国内 Gitee 代码时因为走了代理彻底连不上内网仓库！',
    principleSummary: '精准驯服 Git 代理的核心在于 **“只管该管的海外仓库，绝不误伤国内与内网仓库”**，且分清楚两种协议栈：**1. HTTPS 仓库 (`https://github.com/...`)** 利用 Git 原生内置精确域名段配置作用域语法 **`http.https://github.com.proxy`**（仅对 `github.com` URL 激活使用本地端口 `7890`，Gitee、公司内网 `gitlab.corp` 一丝一毫都不经过它！）；**2. SSH 仓库 (`git@github.com:...`)** 完全无视 Git 的 `http.proxy` 参数，它走的是系统原生 SSH！必须通过 `~/.ssh/config` 给 `Host github.com` 单独挂载 **`ProxyCommand`**（通过 `connect`/`nc`/`ncat` 穿本地 7890 端口出站，且当公司防火墙封杀 `22` 号端口时果断无缝切往 GitHub 官方公开支持的 **`ssh.github.com:443`** 备用安全入口！）。',
    sections: [
      {
        heading: '第一招：精准域作用域的 Git HTTPS 代理（零污染国内和公司内网库）',
        paragraphs: [
          '从今天起永远戒掉那个害人不浅的 `git config --global http.proxy http://127.0.0.1:7890`！Git 的配置引擎早就可以精细到只盯死某一个具体的外部域名发力！下面这条命令不仅精准把代理锁死在专门伺候 GitHub（甚至你可以同样方式单加一条给 `gist.github.com`）身上，还彻底免除了每次在公司 Gitee、内网私库切来切去还要反复清空代理配置的折磨。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '精准只对 GitHub HTTPS 生效的局部 git config 与 SSH 443 ProxyCommand 黄金配置',
          code: `# === 1. Git HTTPS 精准绑定：仅针对 github.com 走本地端口，国内 Gitee/GitLab 完全直连不绕！ ===
git config --global http.https://github.com.proxy http://127.0.0.1:7890
# (若需彻底取消清除：git config --global --unset http.https://github.com.proxy)

# === 2. Git SSH 精准绑定 (~/.ssh/config)：连端口 22 被企业 Wi-Fi 封死都能靠 443 稳稳穿出！ ===
# Host github.com
#   Hostname ssh.github.com
#   Port 443
#   User git
#   # macOS/Linux (带 netcat/ncat)：
#   ProxyCommand nc -X connect -x 127.0.0.1:7890 %h %p
#   # Windows Git Bash 自带自带官方 connect.exe，直接一行搞定！：
#   # ProxyCommand connect -H 127.0.0.1:7890 %h %p

# 3. 执行检验（确认看到 "Hi <你的GitHub用户名>! You've successfully authenticated"）：
ssh -T git@github.com`,
        },
      },
      {
        heading: '第二招：深入看懂为什么 `ssh.github.com:443` 是程序员出差保命底牌',
        paragraphs: [
          '哪怕你配置好了通过代理连常规的 `github.com` 22 端口，有时还会意外撞上一堵尴尬的墙：**部分极度严控安全的机场节点服务器本身（为了防范极个别恶意用户拿机场当跳板去暴力扫描全网服务器 SSH 22 端口搞入侵爆破！）干脆直接在落地防火墙主动封禁了所有出站的 `TCP 22` 端口连接！** 一遇到这种机场策略，普通 `git@github.com:22` 照样永远死在超时线上！',
          '此时把上面 `~/.ssh/config` 中的 `Hostname` 切换成 GitHub 官方专门提供的高可用容灾地址 **`ssh.github.com`** 并把端口号设为标准合规的 **`443`**——由于 `443` 端口畅通于天下每一家机场、甚至每一个酒店和公司防火墙，配合你的 `ProxyCommand` 稳稳当当钻过代理去完成 SSH 公钥鉴权推送，完美摆脱机场限封 22 端口和企业防 22 端口困扰！',
        ],
      },
      {
        heading: '如果平时本来就一直开着全局客户端 `TUN` 模式，这几行还有必要配吗？',
        paragraphs: [
          '客观说清楚：**如果本机稳妥开启了接管全部流量的 `TUN` 模式，普通 `git pull/push` (HTTPS) 与默认 `22` 端口 SSH 其实已经能直接跟着 TUN 自动分流走出**——唯有当遇上刚才说的**“所选机场节点本身封锁出站 `22` 端口”**或者**“某台服务器/办公环境根本没开 TUN 只允许开轻量端口 `7890`”**时，上面的精确域名域控加 `ssh.github.com:443` 的配置就成了无懈可击的保底双保险！',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我在 Windows 的 `~/.ssh/config` 里面写进了 `ProxyCommand nc ...` 后一推代码，报错 `nc: command not found` 或者报 `CreateProcessW failed error:2`！',
      diagnosis: [
        '极其典型的系统平台命令混用！`nc` (`netcat`) 主要是 macOS 与 Linux 自带的标准工具（留意不同发行版 `nc` 参数还分 OpenBSD `-X connect` 与 Ncat `--proxy-type http`）；而在 **Windows 10/11 环境安装官方 Git for Windows 之后，Git 自己附带打包了一枚专用的极其好用的代理转换器就叫 `connect.exe`（位于 `Git\mingw64\bin\connect.exe`）！**',
        'Windows 用户千万别瞎写 `nc`，直接写 `ProxyCommand connect -H 127.0.0.1:7890 %h %p`（走 HTTP 端口 7890）或者 `ProxyCommand connect -S 127.0.0.1:7890 %h %p`（走 SOCKS5），若 Git 不在默认 PATH 可写完整路径加双引号如 `"C:/Program Files/Git/mingw64/bin/connect.exe" -H 127.0.0.1:7890 %h %p` 立即跑通！',
      ],
    },
    riskAndRollback: {
      riskNote: '若自己电脑同时开了两个互斥的端口设置——比如上面写死了 `~/.ssh/config` 的 `ProxyCommand connect -H 127.0.0.1:7890`，某天偏偏因为某种原因把代理软件彻底退出关掉了、但又急着连 GitHub 测试直连（此时 `127.0.0.1:7890` 端口根本没人监听），就会每次跑 `git push` 直接秒报 `FATAL: Unable to connect to 127.0.0.1:7890` 动弹不得！',
      rollbackSteps: [
        '在本地桌面软件长期停用或换用非标准端口号（如改成 `7897`）的时候，记得同步更新或者注释 `~/.ssh/config` 的 `ProxyCommand` 与清除 `http.https://github.com.proxy`。',
        '如果是在纯直连无代理环境下希望直通某些特殊直连内网，或者开启了 `TUN` 仅保留解决 22 端口限制，可直接只写 `Hostname ssh.github.com` + `Port 443` 而去掉硬绑定的 `ProxyCommand` 让它自然顺着默认路由 / TUN 流量出网！',
      ],
    },
    faqs: [
      {
        q: '“GitHub 官方怎么会特地开一个 `ssh.github.com:443` 呢？走 443 端口的难道不是 HTTPS 网页服务吗，不会跟正常网页打架吗？”',
        a: '放心！`ssh.github.com` 是 GitHub 官方特地为全球处于企业严格防火墙（通常只放行标准 443/80 端口出去）下的开发者提供的专属独立主机名与 IP 集群！在 `ssh.github.com` 这组专门域名对应的服务器的 `443` 端口后面，运行监听着的根本不是 Nginx 网页服务，而是货真价实的 **SSH 守护服务进程 (`sshd`)**——所以不会有任何网页冲突，连安全性跟证书指纹校验都跟常规 22 端口完全同源合规！',
      },
      {
        q: '“我能不能使用类似于 `http.https://github.com.proxy` 的语法，给拉取大量 Git Submodule 时顺便连带着里面的 `objects.githubusercontent.com` 一起加速？”',
        a: '不需要操心这个跳转域名！因为 Git 客户端发起拉取动作时的基础请求域名是 `github.com`，当服务端响应重定向回传真实文件 CDN 时（如在内部调用底层 cURL），一般保持针对 `github.com` 的作用域或系统直接配好环境代理/TUN 即可妥善覆盖全部 Git LFS 大文件与子模块拉取链路；如果子模块引用着第三方其它海外小仓库域名（比如 `huggingface.co`），只需同样再追加一句 `git config --global http.https://huggingface.co.proxy ...` 即可完美精准覆盖！',
      },
    ],
    references: [
      { label: 'GitHub Docs: Using SSH over the HTTPS Port (ssh.github.com:443)', url: 'https://docs.github.com/en/authentication/troubleshooting-ssh/using-ssh-over-the-https-port' },
      { label: 'Git Official Configuration Manual (http.<url>.proxy)', url: 'https://git-scm.com/docs/git-config#Documentation/git-config.txt-httplturlgtproxy' },
    ],
    relatedSlugs: [
      'ssh-host-key-verification-and-mitm-alert',
      'vscode-remote-ssh-server-download-via-local-proxy',
      'powershell-and-cmd-proxy-env-persistence-trap',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-34',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-216',
    slug: 'docker-daemon-pull-vs-buildkit-container-proxy',
    shelf: 'C6',
    title: 'Docker `pull` 能走代理，`docker build` 里面 `apt-get`/`pip` 却超时？区分 Daemon 代理与 BuildKit 构建参数',
    seoTitle: 'Docker pull和docker build构建走代理区别：Daemon与BuildKit配置规范',
    seoDescription: '彻底厘清Docker最易困惑的两层完全隔离代理作用域——为什么配好了systemd dockerd代理顺利pull下基础镜像之后，运行docker build执行RUN apt/pip/npm时依然无网超时！讲解docker buildx/BuildKit --build-arg、--network=host与防止将本地代理地址打进成品镜像泄露的正确方法。',
    primaryKeyword: 'Docker pull和docker build构建走代理区别',
    searchIntent: '容器工程 / Docker',
    lead: '刚按官网文档给 Linux 机器配好了 `/etc/systemd/system/docker.service.d/http-proxy.conf`，试了一下 `docker pull python:3.12` 飞快拉下镜像心里一阵暗喜；紧接着执行一句 `docker build -t myapp .` 准备装几个系统软件包和 pip 依赖——进度条刚走到 `RUN apt-get update && pip install ...` 就彻底卡死报错 `Temporary failure resolving`！为什么明明刚下载镜像都飞起，一进构建内部就断了网？',
    principleSummary: '因为在 Docker 引擎的架构边界里，**“宿主机上负责向仓库拉取镜像的 `dockerd` 守护进程”** 与 **“构建时临时拉起的孤立沙盒构建容器内部运行命令 (`BuildKit / RUN` 阶段)”** 是完全分开的！你在 systemd 或者 `daemon.json` 里配置的代理，仅仅负责让 `dockerd` 自己出门拉镜像；而在执行 `docker build` 时内部运行的每一条 `RUN` 指令默认跑在一个与宿主机完全隔绝、既没有任何终端环境变量也没通到宿主机 `127.0.0.1` 的隔离网桥容器内——想要构建过程走通代理，必须通过 **`~/.docker/config.json` `proxies` 构建注入块** 或构建时传递 **`--build-arg` 兼 `--network=host`**（切记不可傻写 `ENV HTTP_PROXY` 进 Dockerfile 否则会把私网代理垃圾永久封死打进生产镜像内！）。',
    sections: [
      {
        heading: '理解两套完全井水不犯河水的配置位置：Pull 用 Daemon，Build 用 Config/BuildKit',
        paragraphs: [
          '第一层 **镜像拉取 (`docker pull` / `docker push`)**：完全由宿主机系统级后台进程 `dockerd` 亲自执行发起网络请求。因此只认 **systemd `/etc/systemd/system/docker.service.d/http-proxy.conf`**（或者现代 Docker `23.0+` 新增在 `/etc/docker/daemon.json` 直接内置支持的 `"proxies"` 配置块），绝不看你当前终端随手敲的一句 `export HTTP_PROXY`！',
          '第二层 **镜像构建 (`docker build` 执行 `RUN`)**：如果用上现代标准 `BuildKit`，不仅要注意在构建时注入代理变量，更关键的是：**你在自己笔记本的 Docker 默认孤立网桥 (`bridge`) 容器里面写 `http://127.0.0.1:7890` 时，`127.0.0.1` 指的是那个临时小构建容器自己内部（里面根本没有任何代理软件监听 7890！）**——要能真正顺着网线连上宿主机或外网，要么临时配合 **`--network=host`** 让构建容器直接分享宿主回环口 `127.0.0.1:7890`（仅限构建期生效，安全便捷！），要么写宿主内网/Docker 网关地址（如 Docker Desktop 上的 `http://host.docker.internal:7890`，注意代理软需开启允许局域网或绑全接口）！',
        ],
      },
      {
        heading: 'Pull 与 Build 安全隔离无缝打通配置实战模板（绝不往产生成品注入垃圾环境变量）',
        paragraphs: [
          '千万记住一条极重要容器安全红线：**永远不要直接在项目的 `Dockerfile` 里面手写死 `ENV HTTPS_PROXY="http://192.168.10.2:7890"`！** 一旦写在 `ENV` 里，不仅所有人拿去部署都会污染，打包传到线上生产集群后容器还在企图连接一个你家里根本不存在的内网网关 IP 导致全面报错崩溃！正确且优雅的标准做法是利用 Docker 官方内建 **`ARG` 隐式预定义变量**（`ARG` 天然只在 `build` 构建期间短命有效，绝不会残留打进成品运行时镜像里！），或者直接交由当前用户宿主机里的 **`~/.docker/config.json`** 自动注入。',
        ],
        codeBlock: {
          lang: 'bash',
          title: 'Docker Daemon 拉流代理 + BuildKit 安全仅限构建期临时传参标准命令',
          code: `# === 1. 让 Docker 守护进程 (docker pull) 走代理 (/etc/docker/daemon.json, Docker 23+ 原生支持) ===
# {
#   "proxies": {
#     "http-proxy": "http://127.0.0.1:7890",
#     "https-proxy": "http://127.0.0.1:7890",
#     "no-proxy": "localhost,127.0.0.1,*.internal,192.168.0.0/16"
#   }
# }

# === 2. 执行 docker build 时让内部 apt/pip/npm 通过宿主机代理出网（不污染最终镜像！）===
# 注意：Docker 内建识别预定义构建参数 HTTP_PROXY / HTTPS_PROXY，绝不留进成品 ENV！
docker build --network=host \
  --build-arg HTTP_PROXY=http://127.0.0.1:7890 \
  --build-arg HTTPS_PROXY=http://127.0.0.1:7890 \
  --build-arg NO_PROXY=localhost,127.0.0.1 \
  -t my-app:latest .`,
        },
      },
      {
        heading: 'Docker Desktop (Windows / macOS) 用户极简无脑加速指南',
        paragraphs: [
          '如果你并不是在纯命令行 Linux 服务器上，而是在 Windows / macOS 日常桌面使用官方图形端 **Docker Desktop**：恭喜你，官方早就把这一系列复杂分层全部做成了图形面板直给！只需点开右上角小齿轮设置 → **Resources → Proxies**，打开「Manual proxy configuration」开关填进 **`http://127.0.0.1:7890`**（Docker Desktop 引擎底层会自动聪明地帮你做宿主隧道转发转换，即使开着默认非 host 网桥模式构建镜像也能无缝借用宿主代理！）或者更痛快直接靠电脑系统开启稳固的 **`TUN` 虚拟网卡**兼配好允许容器内网通过即可！',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我在 Linux 宿主机上按上述配了 `--build-arg HTTPS_PROXY=http://127.0.0.1:7890`（没加 `--network=host`），结果构建的时候依然直接报错 Connection refused！',
      diagnosis: [
        '再温习一遍重点：**没加 `--network=host` 的常规 Docker 构建容器处于独立隔离网络命名空间之内！** 在里面执行 `curl` 请求 `127.0.0.1:7890`，请求根本敲不开宿主机，只会打进构建容器自己空荡荡的本地环回接口然后秒报拒绝连接！',
        '两种精准解决路线：① 像上面代码块里一样果断加上 **`--network=host`** 兼 `127.0.0.1:7890`（Linux 原生环境最快最稳，构建完成即销毁临时沙盒不带入成品，注意若宿主机本身防火墙严防死守记得检查兼容，或者在 Mac/Windows Docker Desktop 环境改填特殊别名 **`http://host.docker.internal:7890`** 同时在桌面代理客户端打开「允许局域网请求 Allow LAN」放行来自虚拟机的请求！）。',
      ],
    },
    riskAndRollback: {
      riskNote: '如果在配置 Docker `buildx`（多平台构建器默认往往启动了一个独立运行在后台 `docker-container` 驱动下的长期常驻 BuildKit 隔离容器！）时仅仅改好了宿主机 `daemon.json`，你会惊讶地发现 `docker buildx build` 照样抓不到你宿主机代理！因为 `buildx` 独立容器需要你在创建构建器的时候单独给它传入 `--driver-opt env.HTTP_PROXY=...` 参数！此外绝对严禁在公共共享开源仓库或生产镜像的 `Dockerfile` 内明文写入私密带用户名密码的代理链接，它会被完整留在 Docker 镜像 Layer 层历史纪录中供所有人 `docker history` 扒出来偷走！',
      rollbackSteps: [
        '只要怀疑某次改完 `/etc/docker/daemon.json` 导致 `dockerd` 服务起不来报错（注意 JSON 末尾不能多一个冗余逗号，否则整个 Docker 守护进程拒绝启动！），用 `jq . /etc/docker/daemon.json` 或 `python3 -m json.tool` 校验格式无误后再执行 `sudo systemctl restart docker`。',
        '如果不希望在当前服务器留下全局构建代理记忆导致拉内网本地私有仓库镜像 (`harbor.local` / `192.168.x.x`) 绕走外网超时，记得在 `no-proxy` 中补充加全私网段与内网私有域名后缀，或者仅在需要出境构筑特殊镜象时按需传入一次性 `--build-arg`。',
      ],
    },
    faqs: [
      {
        q: '“我听说 `docker run` 跑起来的普通业务容器里面，会不会自动继承宿主机 `/etc/docker/daemon.json` 里的那个 `proxies` 变量啊？”',
        a: '非常细心的安全防混区疑问！请仔细区分好这两者：配置在 **`/etc/docker/daemon.json`**（或 `systemd docker.service.d`）里面的代理仅仅给宿主机 **`dockerd` 拉推镜像**用，**绝对不会悄悄自动注入到你用 `docker run` 跑出来的普通运行业务容器里**；而如果你写在当前个人用户的 **`~/.docker/config.json`** 里的 `"proxies"` 配置块，默认是会自动在客户端调用 `docker run` / `docker build` 的时候当成环境变量注入给对应容器内部的（不想干扰其他本地容器不要乱往 `~/.docker/config.json` 写死全局，还是推荐写进独立需要走代理容器的 `docker-compose.yml` 里或用 `daemon.json` 专管拉流）！',
      },
      {
        q: '“我已经把代理软件开成电脑的 **`TUN` 全局网卡模式**了，那 Linux 下面跑 `docker build` 和 `docker pull` 是不是就再也不用搞上面这一堆复杂配置文件了？”',
        a: '对于 `docker pull` 确实直接通吃爽滑；但对于 **`docker build` 或一般容器内部（默认运行在隔离开的 `docker0` / `br-*` 私有网络内）** 却**依然常常会出意外报错！** 原因是很多桌面客户端或默认 TUN 设置会主动排除了 `172.16.0.0/12` 私有网段、或者某些 Linux 防火墙转发区没有放开 Docker 虚拟网桥接口进出 TUN 网卡并完成 DNS 接管（参考 TK-160），造成“宿主机飞快、容器里面依然卡在 DNS 解析超时的死穴”——搞明白 `daemon.json`、`--network=host` 及 Docker Bridge 对接 TUN 规则，才是真正永远打不通任督二脉的硬功夫！',
      },
    ],
    references: [
      { label: 'Docker Official Docs: Configure Docker Daemon & BuildKit to Use a Proxy', url: 'https://docs.docker.com/engine/daemon/proxy/' },
      { label: 'Docker Official CLI Config Reference (~/.docker/config.json proxies)', url: 'https://docs.docker.com/engine/cli/proxy/' },
    ],
    relatedSlugs: [
      'docker-bridge-network-gateway-to-side-router',
      'nas-synology-and-fnos-docker-proxy-separation',
      'esxi-and-unraid-virtual-gateway-bridge-tuning',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-33',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-217',
    slug: 'python-uv-pip-conda-huggingface-download-proxy',
    shelf: 'C6',
    title: 'Python 研发工具链提速：`uv`、`pip`、`conda` 与 `huggingface-cli` 的代理兼容及断点续传',
    seoTitle: 'Python uv pip huggingface走代理下载：解决PySocks报错与模型加速技巧',
    seoDescription: '汇总Python现代极速包管理器uv、传统pip、conda及AI模型神器huggingface-cli在挂用代理环境变量时的高频坑点，重点解决requests/urllib3碰到socks5://未装PySocks报错崩溃的通用解法兼HF断点续传加速指南。',
    primaryKeyword: 'Python uv pip huggingface走代理下载',
    searchIntent: 'AI 工程 / Python 环境',
    lead: '搞 AI 算法兼数据工程的终端日常最离不开四件套：**`uv`**、**`pip`**、**`conda`** 以及动辄要拖几十 GB 大模型权重文件的 **`huggingface-cli`**。明明开好了本地代理端，偏偏在终端执行一句 `pip install` 或者 `huggingface-cli download` 立马吐出一串血红错误 **`InvalidSchema: Missing dependencies for SOCKS support`**，或者几十个 G 的模型下到 98% 网络抽风一秒直接崩溃从头再来！',
    principleSummary: '造成 Python 工具链报错抓狂的核心原因几乎全都卡在一个极其简单的协议字面上：**绝大多数 Python 基础网络核心库（`requests`、`urllib3`、`httpx` 甚至部分包管理器内部逻辑）在纯出厂安装状态下，压根不带处理 `socks5://` / `socks5h://` 代理协议所需的扩展包（如 `PySocks` 或 `socksio`）——而如果你把环境代理统一改写设为标准的 HTTP 协议前缀 `http://127.0.0.1:7890`，整个 Python 生态 100% 原生内置无任何外部依赖直接流畅支持穿透！** 此外针对大型模型权重，结合 **`uv` 现代 Rust 并行下载器 + `hf_transfer` / 稳固专线断点续传**可发挥最大下载威力。',
    sections: [
      {
        heading: '秒杀 `Missing dependencies for SOCKS support`：为什么 Python 最爱 `http://` 而非 `socks5://`',
        paragraphs: [
          '哪怕你的代理工具后台是开着全兼容混用端口 `mixed-port: 7890`，只要你在环境变量一不留神写成了 `export ALL_PROXY=socks5://127.0.0.1:7890`（有些 GUI 客户端自己自带的“复制终端代理命令”按钮偏偏就爱往里面同时塞一行 `export all_proxy=socks5://127.0.0.1:7890`！），`pip`、`conda` 或 `huggingface-hub` 里的 `requests/httpx` 一启动扫描到环境变量里面竟然有个 `all_proxy=socks5://`，瞬间傻掉崩溃报错缺 SOCKS 依赖！',
          '治本守则极其清爽：**在 Python 与 AI 开发终端环境下，永远把 `HTTP_PROXY`、`HTTPS_PROXY` 乃至 `ALL_PROXY` 统一清一色设为 `http://127.0.0.1:7890`（直接走标准 HTTP CONNECT 隧道，同样安全穿透一切 HTTPS 与远端域名解析！），果断彻底删掉或不要去复制那个多余的 `socks5://` 变量！**',
        ],
      },
      {
        heading: '面向 `uv`、`pip`、`conda` 与 `huggingface-cli` 的安全稳态命令实战清单',
        paragraphs: [
          '到了 2027 年，强烈推荐优先将老旧单线程慢吞吞的传统 pip 迁往用 Rust 写的极速包工具 **`uv`**（不仅本身安装依赖快出几十倍，还极其标准兼容遵循现代 `HTTPS_PROXY` 环境变量兼高并发）。而在拉取高达几 GB 甚至数十 GB 的大型模型权重文件时，既可在确保高速大流量不肉疼的稳定专线通道下开启代理，也可以视实际环境按需搭配 `hf_transfer` 加速或官方合规断点续传参数确保大文件不断重来。',
        ],
        codeBlock: {
          lang: 'bash',
          title: 'Python uv / pip / conda / huggingface-cli 标准无冲突走代理拉取指令范本',
          code: `# === 1. 在当前 Shell 安全设置纯正 HTTP 代理格式（免疫缺失 PySocks/socksio 崩溃报错！） ===
export HTTP_PROXY="http://127.0.0.1:7890"
export HTTPS_PROXY="http://127.0.0.1:7890"
# 提示：若终端已有 all_proxy=socks5://... 强烈建议先行 unset all_proxy 或改写成 http://！

# === 2. 使用极速现代工具 uv 安装依赖包 (原生遵循 HTTP_PROXY/HTTPS_PROXY)： ===
uv pip install --system requests httpx

# === 3. 使用 huggingface-cli 稳定下载大模型并支持可靠本地断点续传（推荐加 --resume-download 等稳妥行为）： ===
# (注：新版 huggingface_hub 默认即已原生自动支持健壮断点续传机制，确保大文件中断不重来！)
huggingface-cli download Qwen/Qwen2.5-7B-Instruct --local-dir ./models/qwen2.5-7b

# === 4. Conda 若需写入固定环境配置（如不打算开全局变量时在 ~/.condarc 局部配置）： ===
# proxy_servers:
#   http: http://127.0.0.1:7890
#   https: http://127.0.0.1:7890`,
        },
      },
      {
        heading: '算账省钱警钟：几十 GB 大模型拉取走机场还是走合规国内开源镜像？',
        paragraphs: [
          '千万动手之前先看一眼自己手里机场每个月到底有多少 GB 流量！**如果随便拉一个 70B 量化模型动辄就是四五十 GB 甚至上百 GB——如果你的主力机场是按月仅有 `100GB–150GB` 的精品 IEPL 专线（甚至连着 `2x` 高倍率节点），拉一个大模型等于一晚上直接把一个月生产流量一炮干光！**',
          '因此对于 **基础 PyPI 开源库包及极其庞大（>5GB）且安全校验可通过 SHA-256 严格验真** 的公开模型仓库文件：除非遇到刚发布急切抢鲜同步滞后或涉及私有非公开令牌授权拉取，**平时大规模拉取常规开源大文件强烈建议合理分流**——要么单独在规则上切到廉价 `0.2x` 低倍率/大流量不肉疼节点，要么采用安全受控的合法可信高校/社区 PyPI / HuggingFace 镜像端点兼配合校验下载完毕原文件哈希，省下来的昂贵专线流量留给高质量实时对话与源码检索！',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我明明已经改了纯正的 `HTTPS_PROXY=http://127.0.0.1:7890`，为什么在运行老款 `pip` 或 `requests` 时依然冷不丁抛出 `SSLError: Max retries exceeded ... EOF occurred in violation of protocol`？',
      diagnosis: [
        '优先排查 **两处极高发版本历史问题**：① 某些老版本的 `urllib3 (<1.26)` 或极其陈旧打包格式，在早期面对 `HTTPS_PROXY=https://...`（注意这里是写成了 `https://` 而非 `http://`！）时无法协商处理 HTTPS over HTTPS 代理握手；请仔细核对你写的 **`HTTPS_PROXY` 等号右侧必须是以标准明文本地通信前缀 `http://127.0.0.1:7890` 开头！**（千万别顺手在 `127.0.0.1` 前面多写了一个 `s` 成 `https://127.0.0.1:7890`！本地软件根本没给 `127.0.0.1` 上 TLS 证书！）；',
        '② 如果协议前缀明明写着纯 `http://127.0.0.1:7890` 却还是在大下载中途抛 `EOF`，极可能你连接的那个海外代理节点目前正处在跨海极其不稳丢包重启状态、或者 `huggingface` 庞大的 LFS `cdn-lfs` 下载链接走到了被另一条限制分流拦截的节点，果断在代理后台切换一条稳定专线（或暂时切开 `hf_transfer` 超高并发以免炸穿脆弱小机场网关连接数上限！）即可平稳过关。',
      ],
    },
    riskAndRollback: {
      riskNote: '如果在下载或调试期间为了图省事在网上抄了一个来源完全不明的“个人私人第三方 PyPI / HuggingFace 加速代理站点”填进 `PIP_INDEX_URL` 或者 `HF_ENDPOINT` 且没有任何校验机制，面临极其严重的开源供应链投毒（下回来的并非原版包而是被偷偷替换植入恶意代码、甚至窃取显卡算力挖矿的后门 `.whl` 或恶意 Pickle `.bin` 模型权重文件！）风险；所有通过非原官方直出渠道拿下的模型或包，务必坚持优先使用官方 `safetensors` 安全格式且核验校验哈希！',
      rollbackSteps: [
        '如果配置了 `~/.condarc` 静态代理或者在 `pip.conf` 里面永久写死了 `proxy=` 导致电脑出门不挂梯子时连公司本地内网 PyPI 私仓都卡死，立即注释撤回配置文件里的静态代理字段，改回仅依靠系统灵活终端按需导入变量或者干净的 `TUN` 客户端按域自动直连/代理。',
        '遇到 `hf_transfer` 启用后引发某些弱路由设备或限并发机场直接断开所有连接报错，执行 `unset HF_HUB_ENABLE_HF_TRANSFER` 退回稳定温和的标准多片分块续传模式下载。',
      ],
    },
    faqs: [
      {
        q: '“为什么大家一再强调不要写 `HTTPS_PROXY=https://127.0.0.1:7890`，明明我是要去访问 `https://` 网站呀？”',
        a: '极其经典的命名误会！环境变量 **`HTTPS_PROXY` 名字前面那个 `HTTPS_`，意思是“当应用程序要去访问外部 `https://` 目标网址时，该去请哪一位代理管家出马”**；而**等号右边填的值（`http://127.0.0.1:7890`）描述的则是“你的 Python/终端脚本跟本机 `7890` 端口这层内环通信用什么协议打招呼”**——因为是都在同一台计算机内存里自己跟自己对话，代理工具开放的 `7890` 监听口绝大多数全是轻量无本地证书的 `http://`（通过 `HTTP CONNECT` 握手后，接下来内层去远方的真实目标站数据照样保持端到端全程严密 TLS 加密绝无半点明文泄露）！',
      },
      {
        q: '“我在国内用 `uv` 配着代理下载好 Python 包后，如果某天忘了代理软件没开在另一个项目只想纯直连国内镜像安装怎么办？”',
        a: '可以灵活掌握两套机制：**用自己常用的终端快捷开关别名，或者只在使用特定外网依赖时临时在命令行最前面一行注入 `HTTPS_PROXY=http://127.0.0.1:7890 uv pip install ...`**——条命令跑完变量自动烟消云散，完全绝不污染留存在系统后台影响下次直连国内源或者公司内网私库！',
      },
    ],
    references: [
      { label: 'Astral uv Official Network & Proxy Configuration Docs', url: 'https://docs.astral.sh/uv/configuration/environment/' },
      { label: 'Hugging Face Hub CLI & Environment Variables Docs', url: 'https://huggingface.co/docs/huggingface_hub/en/package_reference/environment_variables' },
    ],
    relatedSlugs: [
      'socks5-vs-http-proxy-protocol-for-local-tools',
      'powershell-and-cmd-proxy-env-persistence-trap',
      'npm-pnpm-bun-and-electron-binary-mirrors-vs-proxy',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-33',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-218',
    slug: 'npm-pnpm-bun-and-electron-binary-mirrors-vs-proxy',
    shelf: 'C6',
    title: '前端工程 `npm`、`pnpm`、`bun` 与 `node-gyp` / `playwright` 二进制下载卡死：代理透传与局部镜像抉择',
    seoTitle: 'npm pnpm playwright二进制下载走代理：避免乱设全局镜像导致的依赖失配',
    seoDescription: '解析前端工程在依赖安装期遇到npm、pnpm、bun本身或者底层隐藏的Electron、node-gyp、Playwright/Puppeteer Chromium二进制拉取超时卡死的真相，指导如何科学结合代理变量与精确局部二进制镜像配置避免污染团队lockfile与错过最新版发包。',
    primaryKeyword: 'npm pnpm playwright二进制下载走代理',
    searchIntent: '前端研发 / 包管理',
    lead: '新拉了一个开源前端项目在终端运行 `pnpm install`，前面几十个 JS 小库蹭蹭一下全下完了，结果进度条死死卡在最后那个正在执行 `postinstall` 脚本的安装包上面一动不动半小时——定睛一看正是底层在偷偷拉取几百兆的 **`Electron`**、**`node-gyp`** 头文件或者 **`Playwright Chromium`** 浏览器压缩包！很多新手图省事一拍脑门直接敲一句全局替换淘宝镜像源，结果不仅搞乱了团队的 `pnpm-lock.yaml` 里的仓库地址、甚至发不了新发布的私库包，最后还得挨个清理。',
    principleSummary: '前端安装体系卡死其实分**两截完全独立的下载通道**：**1. JS 纯包元数据与 `.tgz` 包体（由 `npm`/`pnpm`/`bun` 主体直接遵守 `HTTP_PROXY`/`HTTPS_PROXY` 或对应包管理器 `npmrc` 下载）**；**2. 原生 C++ 扩展与庞大无头浏览器二进制产物（例如 Electron、Playwright、Puppeteer、node-sass/sharp prebuilds）**——它们是在安装结尾触发 `node install.js` 子进程现发网络请求去 GitHub Releases 或特定 CDN 拉取几十到几百 MB 大文件！**这些独立下载脚本往往不读你在 `.npmrc` 写的常规 registry，有的老下载器甚至仅依靠系统全局环境变量 (`HTTPS_PROXY`) 或全面可靠的 `TUN` 模式才能完美透传！**',
    sections: [
      {
        heading: '为什么不推荐盲目永久硬改全局 `registry` 成第三方镜像？',
        paragraphs: [
          '虽然国内合规大厂维护的 npm 镜像源平常确实跑得飞快、很适合纯国内直连场景，但全栈项目团队协作往往隐藏三大头疼冲突：**第一，锁定文件污染**（部分包管理器会把下载时的绝对源 URL 写进 `package-lock.json` / `pnpm-lock.yaml`，一推上去就被海外 CI 机器或者同事批斗）；**第二，同步时差延误**（作者半小时前刚往 npm 官方推了紧急热修复版本，你这边镜像可能正处在同步延迟窗口期内死活报 404找不到最新版本）；**第三，企业私有范围包 (`@company/sdk`) 混淆冲突**。只要你手头拥有稳定的低延迟专线代理环境，让 `npm` / `pnpm` / `bun` 直接走官方源配合干净的代理透传或仅用局部二进制镜像，体验最为纯粹干净！',
        ],
      },
      {
        heading: '彻底治好 `npm`/`pnpm`/`bun` 与 `Playwright` 下载超时的标准命令写法',
        paragraphs: [
          '其实只要同时满足两个最朴素条件（**终端配置了正确纯 HTTP 代理环境变量** + **新版 Node 环境启用 `NODE_USE_ENV_PROXY=1`**，或者直接打开桌面客户端稳固的 **`TUN` 模式**），连带着最顽固的 `playwright install chromium` 和 `electron` 大二进制包也能一路高速直飞官方源不带卡壳的！同时下面示范如何在完全不想动原厂 `.npmrc` 主源的前提下验证各现代包管理器走代理状态。',
        ],
        codeBlock: {
          lang: 'bash',
          title: 'pnpm / npm / bun 与 Playwright 在代理环境下一键稳定拉取依赖与二进制产物',
          code: `# 1. 临时仅在当前安装会话开启标准代理变量兼支持 Node 24 原生内置 fetch 透传：
export HTTP_PROXY="http://127.0.0.1:7890"
export HTTPS_PROXY="http://127.0.0.1:7890"
export NODE_USE_ENV_PROXY=1

# 2. pnpm / bun 完美自动读取 HTTPS_PROXY 安装全量包与触发 postinstall 拉取原生二进制：
pnpm install
bun install

# 3. 单独安装 Playwright 无头浏览器（其内置下载脚本原生完整尊重 HTTPS_PROXY！）：
npx playwright install chromium

# 4. 【仅当确实处于极省流量或纯内网无梯子限制下的合法局部二进制镜像替代（不改主 registry）】：
# ELECTRON_MIRROR="https://npmmirror.com/mirrors/electron/" pnpm install electron`,
        },
      },
      {
        heading: '警惕 `npm config set proxy` 把失效老端口死锁在用户主目录 `~/.npmrc` 里面',
        paragraphs: [
          '如果多年前你曾经在终端运行过一句 `npm config set proxy http://127.0.0.1:7890` 或者 `https-proxy`，这俩参数会默默地永久躺进用户根目录 `~/.npmrc` 文件里面！日后哪怕你根本没开代理软件、甚至关掉代理变量想直连国内私库时，运行 `pnpm install` 照样死死去敲那个不存在的 7890 端口直接报连接错误！除非真的固定常驻单一不变端口，日常强烈推荐保持 `~/.npmrc` 干净无静态代理配置，全部交由**客户端 `TUN` 模式**或者**动态随用随关终端环境变量 `HTTPS_PROXY`** 来调度！',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我运行 `pnpm install` 时 `npm` 源小包全下完了，唯独执行 `playwright install` 或者某个包 `node-gyp rebuild` 下载时卡死不动报错！',
      diagnosis: [
        '优先排查 **三处常见断点**：① 执行 `npm config list` 查看是不是自己之前设过什么半残老旧代理端口或者错误镜像导致走偏了方向；② 查明该脚本内部是否运行在较老不支持环境变量的 Node.js `fetch()` 上（补加上 **`NODE_USE_ENV_PROXY=1`** 或打开系统级 **`TUN` 虚拟网卡**，特别是针对需要底层 `curl`/`python` 编译拉取的 `node-gyp` 极其管用！）；',
        '③ 如果是在下载几百兆的 Playwright Chromium / Electron 期间报错中途掉线，首先检查机场节点此时是不是在晚高峰出现丢包闪断（可切往稳定的香港/日本低延迟大流量高速主力专线加速，几秒钟拖下来不再半路卡断）。',
      ],
    },
    riskAndRollback: {
      riskNote: '如果在团队协同项目的根目录直接新建或者修改了项目自身的 `.npmrc` 文件并在里面硬写上私自指向某家代理港口或非团队统一的第三方定制仓库源甚至带鉴权参数，一旦忘记忽略提交进项目 Git 仓库，全团队同事兼生产自动化 CI 构建服务器拉下去会集体报错罢工！任何个人开发网络偏好只能置于自己本地用户主目录 `~/.npmrc` 或环境变量。',
      rollbackSteps: [
        '一旦发觉因为早期手滑设置过永久全局代理导致当前正常网络包管理彻底挂掉，立即执行以下全套彻底恢复指令重置清除静态残留：`npm config delete proxy && npm config delete https-proxy && npm config set registry https://registry.npmjs.org/`。',
        '若发现团队锁文件 `pnpm-lock.yaml` 已经被意外引入第三方镜像域名 URL，恢复官方 `registry` 后删掉受影响局部依赖并执行一次 `pnpm install` 重新刷新写回标准 `registry.npmjs.org` 干净锁定记录。',
      ],
    },
    faqs: [
      {
        q: '“我用着极其高速的 `bun install` 在终端挂载代理，怎么有时候跑着跑着依然非常卡或报错 SSL？”',
        a: '检查确认两点：**第一，环境变量协议格式必须是合法的 `http://127.0.0.1:7890`**（避免 `https://` 误加 s 或缺依赖协议）；**第二，升级至最新稳定的 Bun 官方版本**（早期极初期 0.x/1.0 极个别的版本在 HTTP/HTTPS 代理重定向处理跟大型压缩流处理曾有过局部小 Bug，现代最新稳定版 `bun` 已经极大地完善了对 `HTTPS_PROXY` 的高并发穿透支持），如果局部依然不稳打开系统级别 `TUN` 网卡总管即可零烦恼秒装完！',
      },
      {
        q: '“在电脑上装过一次 `playwright` 下载了一套 Chromium，怎么每次建个新项目开新工程又要重新拉好几百兆浪费我宝贵的机场流量？”',
        a: 'Playwright 其实默认非常贴心地把所有下载好的浏览器二进制统一放在了**系统级共有缓存目录里**（如 macOS 在 `~/Library/Caches/ms-playwright`，Windows 在 `%USERPROFILE%\AppData\Local\ms-playwright`，Linux 在 `~/.cache/ms-playwright`）！只有当你新建项目里面安装的 `playwright` 库小版本号更新了对应一个新的内部 Chromium 修订版本号时它才会去下载差异新版；平时保持统一主版本号或在已有旧项目复用相同小版本，完全零重复下载！',
      },
    ],
    references: [
      { label: 'pnpm Official Configuration & Proxy Settings Docs', url: 'https://pnpm.io/cli/config' },
      { label: 'Playwright Official Browsers Download & Proxy Environment Docs', url: 'https://playwright.dev/docs/browsers#download-behind-a-firewall-or-a-proxy' },
    ],
    relatedSlugs: [
      'nodejs-fetch-undici-not-respecting-http-proxy',
      'python-uv-pip-conda-huggingface-download-proxy',
      'rust-cargo-and-go-module-proxy-goproxy-vs-tunnel',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-33',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-219',
    slug: 'rust-cargo-and-go-module-proxy-goproxy-vs-tunnel',
    shelf: 'C6',
    title: 'Go (`GOPROXY`) 与 Rust (`cargo` crates.io sparse index) 在代理环境下的极速拉取配置',
    seoTitle: 'Rust cargo和Go模块代理配置加速：sparse稀疏索引与GOPROXY选型指南',
    seoDescription: '彻底治好Rust开发者运行cargo build同步crates.io索引耗时几十分钟卡死以及Go开发者拉取私有仓库/国外模块超时失败的痛点，详解Cargo默认开启sparse稀疏索引加速机制、[http] proxy配置兼Go语言中GOPROXY与直走本地代理通道的取舍规范。',
    primaryKeyword: 'Rust cargo和Go模块代理配置加速',
    searchIntent: '后端研发 / Go & Rust',
    lead: '用 Rust 或 Go 编译开源大项目，哪怕手头有一台极其顺滑的专线机场，新手刚拉下代码一运行 `cargo build` 却还是眼睁睁看着终端卡在 **`Updating crates.io index`** 死等好几分钟纹丝不动；而写 Go 的老兄更经常在公司内网或者混合开发时撞上一面墙：要不 `go get` 拉海外新包卡超时，要不配了某个外部公共 `GOPROXY` 以后连自己公司的私有内网 Git 库代码也跟着全部拉不下来！',
    principleSummary: '两大现代化后端编译器卡慢或报错其实踩了完全不同的底层设计机制：**1. Rust Cargo 生态**早期历史最拖慢速度的罪魁祸首是它每次必须靠 Git 去完整克隆下载一个体积突破好几百 MB、包含几十万次历史提交的庞大 `crates.io-index` 仓库！而从现代 Rust 1.68+（目前早成绝对默认标配）切换至 **`sparse`（HTTP 稀疏协议索引）** 后，Cargo 只通过标准极简 HTTPS 按需下载当前项目用得到那几十个包的微小清单文件，速度提升上百倍且**无缝兼容走普通 `HTTP_PROXY`！** **2. Go 语言 (`go get` / `go mod`)** 则拥有极为强大的原生加速环境变量 **`GOPROXY`** 兼 **`GOPRIVATE`**：绝大多数公开包可以通过合规安全高速的公共代理池秒下兼自带 `sum.golang.org` 密码学校验保证绝不篡改投毒；唯独遇到私有仓库或最新瞬时直发模块才需要用 `GOPRIVATE` + 稳定代理隧道精准接盘！',
    sections: [
      {
        heading: 'Rust Cargo 告别卡顿两件套：`sparse` 稀疏协议 + `[http] proxy` 规范配置',
        paragraphs: [
          '如果你还在一台较早安装的机器环境或老旧文档提示下留着传统 Git 索引协议，请务必确认 `~/.cargo/config.toml` 已完全启用极速 **`protocol = "sparse"`**。同时如果电脑没有开启全局 `TUN` 网卡、只跑着 `7890` 本地端口，Cargo 既能直接读取通用终端 `HTTPS_PROXY` 环境变量，也支持直接在 `~/.cargo/config.toml` 的 `[http]` 段配置优雅代理（记得一旦不用代理请同步调整，切勿把死端口锁死在配置文件里）。',
        ],
        codeBlock: {
          lang: 'toml',
          title: '~/.cargo/config.toml 与 Go GOPROXY/GOPRIVATE 极速无冲突开发配置范本',
          code: `# === 1. Rust Cargo (~/.cargo/config.toml) 确保启用极速 HTTP 稀疏索引与代理对接 ===
[registries.crates-io]
protocol = "sparse"

# 若电脑未开 TUN 仅用本机端口，可选择按终端临时传 HTTPS_PROXY，或在此写明局部代理：
# [http]
# proxy = "http://127.0.0.1:7890"
# [https]
# proxy = "http://127.0.0.1:7890"

# === 2. Go 语言开发环境变量最佳实践（安全校验+不污染公司私库）： ===
# go env -w GOPROXY="https://goproxy.cn,direct"
# go env -w GOPRIVATE="git.mycompany.com,github.com/my-private-org/*"
# 注：如果全权信赖并开着客户端 TUN 或 HTTPS_PROXY，甚至直接留着官方默认值：
# GOPROXY="https://proxy.golang.org,direct" 走代理也是闪电秒拉且全球零同步延迟！`,
        },
      },
      {
        heading: 'Go 模块拉取哲学：什么时候用国内 `goproxy.cn`，什么时候直接用官方 `proxy.golang.org` 走代理？',
        paragraphs: [
          'Go 语言有一个极度令人赞叹的密码学安全基石机制：**全局校验和数据库 (`GOSUMDB="sum.golang.org"`)**！无论你把模块下载源 `GOPROXY` 设为国内高速缓存镜像站点（如七牛维护的 `goproxy.cn`）还是官方源，Go 编译器在拉完哪怕 1KB 代码之后，都会对比通过官方 `sum.golang.org` 验证哈希指纹（绝对防住绝大多数第三方的静默镜像投毒修改源码！）。',
          '不过请注意一点现实小瑕疵：**第一，如果你电脑正在开着本地终端 `HTTPS_PROXY` 或全局代理且忘记配置正确直连规则，同时又设了 `GOPROXY=https://goproxy.cn`，相当于国内镜像站被你拖到香港绕一圈回来拉代码，反而变慢！第二，`sum.golang.org` 本身在国内直连环境经常超时导致验证不过卡死。** 因此：**有稳定高速的代理隧道（比如咱们的机场专线或 TUN 环境），直接维持原厂 `GOPROXY=https://proxy.golang.org,direct` 让它全部走干净代理不仅绝对零时差拉到 1 分钟前刚刚发的新包，而且连 `sum.golang.org` 校验一道打通畅通无阻；如果希望国内直连狂拉大开源框架不耗代理流量，则应设定 `GOPROXY=https://goproxy.cn,direct` 同时保证把 `goproxy.cn` 在代理规则里放行 `DIRECT` 兼配置配套受支持校验源！**',
        ],
      },
      {
        heading: '极容易坑惨公司的隐藏字段：`GOPRIVATE`（或者 `GONOPROXY`/`GONOSUMDB`）',
        paragraphs: [
          '千万小心这条开发企业铁律：一旦公司搭建了内部的私密 Git 仓库（例如 `gitlab.corp.local/team/core-pkg`），而你配了一套公开外部的 `GOPROXY`，当你执行 `go get gitlab.corp.local/...` 的瞬间——**Go 会企图先把你公司的内部私有包名字跑去问公开的互联网 `goproxy.cn` / `proxy.golang.org` 兼把路径提交给公共 `sum.golang.org` 验证日志！** 不仅根本拉不到内部包当场报 404/410 失败，还白白把你公司内部机密代码库路径名称广播泄露了出去！务必第一时间配置 **`go env -w GOPRIVATE="*.corp.local,git.mycompany.com"`**，强制私人业务模块彻底跳过一切外部公共加速池和外部验证账本、老老实实走本地直连仓库直拉！',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我在 Rust 配置加上 `sparse` 与开了代理后，遇到需要编译某个直接依赖特定 git commit URL 仓库 (`git = "https://github.com/..."`) 的 Rust 依赖时依然报错 timeout！',
      diagnosis: [
        '优先排查 **Cargo 底层调用的究竟是内嵌 Git 库 (`libgit2`) 还是系统自带外部 `git` CLI**！虽然 `sparse` 索引查询与常规 `crates.io` tar 包拉取完全走标准的 `curl/http` 引擎轻松顺应 `HTTPS_PROXY` 或 `[http].proxy`，但当 `Cargo.toml` 里面包含 **`git = "https://..."` 或者 `ssh://` 形式直接拉源码依赖**时，默认内嵌引擎偶尔遇到奇葩鉴权或者 SSH 环境变量不透传卡死！',
        '解决办法极其简单：要么开启最省心的桌面 **`TUN` 模式**一网全包；要么在 `~/.cargo/config.toml` 的 `[net]` 段加上 **`git-fetch-with-cli = true`**，强迫 Cargo 在遇到这种 `git` 源码依赖时直接唤醒我们在 TK-215 早已调校得极其顺滑标准的系统 `git` 命令行走通道拉取！',
      ],
    },
    riskAndRollback: {
      riskNote: '如果在配置完 `~/.cargo/config.toml` 的 `[http] proxy = "http://127.0.0.1:7890"` 或者 `go env -w` 设置了本地代理端口之后没有清理习惯，哪天电脑出了差断了代理或者在离线飞机高铁上编译已有本地缓存项目（即使加着 `--offline` 或误触更新）也会因为死磕找 `7890` 端口卡住；且极其不推荐在公共镜像和本地自配之间随意关闭 `GOSUMDB=off`（关闭全局哈希校验会使代码供应链失去防恶意篡改护城河！）。',
      rollbackSteps: [
        '遭遇任何不明所以的 Go 环境变量冲突或卡在奇怪老代理上，敲两行清理立马恢复原厂默认状态：`go env -u GOPROXY GOPRIVATE HTTP_PROXY HTTPS_PROXY`。',
        '针对 Cargo 出现端口死锁卡死，打开 `~/.cargo/config.toml` 将硬写的 `[http]` / `[https]` `proxy = ...` 注释删掉，改用系统终端的临时 `HTTPS_PROXY` 或可靠客户端 `TUN` 模式兜底。',
      ],
    },
    faqs: [
      {
        q: '“为什么有时候我明明给 `cargo` 配好了 `HTTPS_PROXY` 并且连网也通了，它在 `Updating crates.io index` 时虽然没报错却突然弹出一个极其恐怖的证书校验 SSL 错误 (`ssl connect error` / `certificate verify failed`)？”',
        a: '检查两个非常普遍的原因：**1. 你是不是正在通过 `cargo` 试图连向某家配置有极其古怪不规范中转代理或者安装了奇怪企业抓包根证书的内网？**（见 TK-183 / TK-227：`libcurl` 默认极严苛校验 CA 证书链，绝不轻饶自签证书）；**2. 在 Windows 环境里部分版本的 Cargo `http.cainfo` 没有同步认出来系统新装根证书**（此时设置使用 `http.check-revoke = false` 在特定仅因为公司防火墙拦截 CRL 证书吊销查询的极端局域网偶可救急，注意非不得已不乱关任何证书核心校验！）。如果确定是在自己私人宽带走正统机场出现，先检查系统日期时间准确性并测试换一个常规节点验证！',
      },
      {
        q: '“在 Rust 构建拉取 `rustup`（用来安装更新整个 Rust 工具链组件如 `rustup update` / `cargo` 自己）的时候，它也乖乖听 `HTTPS_PROXY` 的话吗？”',
        a: '听话！无论是官网安装器 `rustup-init` 还是命令行日常执行的 **`rustup update`**、**`rustup target add`**, 底层同样原生尊重标准终端变量 **`HTTPS_PROXY=http://127.0.0.1:7890`**（再次注意不能写 `socks5://` 或 `https://127.0.0.1`，务必是标准的 `http://127.0.0.1:7890`），或者直接借助桌面端可靠 TUN 模式即刻秒速更新完最新稳定工具链！',
      },
    ],
    references: [
      { label: 'The Cargo Book: Sparse Registry Protocol & Network Proxy Configuration', url: 'https://doc.rust-lang.org/cargo/reference/config.html#http' },
      { label: 'Go Modules Reference: GOPROXY, GOPRIVATE & Checksum Database', url: 'https://go.dev/ref/mod#module-proxy' },
    ],
    relatedSlugs: [
      'git-https-and-ssh-over-443-proxycommand',
      'tls-unexpected-eof-and-ssl-certificate-errors-in-cli',
      'powershell-and-cmd-proxy-env-persistence-trap',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-33',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-220',
    slug: 'wsl2-mirrored-networking-mode-proxy-sync',
    shelf: 'C6',
    title: 'Win11 WSL2 开启 `mirrored` 镜像网络与 `autoProxy=true`：告别每次重启手动查宿主机 IP',
    seoTitle: 'Win11 WSL2 mirrored镜像网络共享代理：autoProxy兼127.0.0.1直通教程',
    seoDescription: '彻底终结Windows 11 WSL2虚拟机模式下每次开机还要去/etc/resolv.conf翻找变化莫测的宿主机NAT网卡IP、还要关闭Windows Defender防火墙拦截的无尽折磨！讲解配置.wslconfig开启mirrored镜像网络模式兼autoProxy=true实现WSL2内直接连通127.0.0.1:7890。',
    primaryKeyword: 'Win11 WSL2 mirrored镜像网络共享代理',
    searchIntent: 'Windows 开发 / WSL2',
    lead: '用 Windows 11 的 **WSL2 (Windows Subsystem for Linux)** 搞开发的人几乎都曾经被一个世纪难题恶心哭过：每次兴冲冲进到 Ubuntu 子系统终端敲代码拉仓库，因为老式默认 WSL2 运行在孤立的 NAT 虚拟子网里——不仅每次重启电脑宿主机那张 Hyper-V 虚拟网关 IP 都会随机乱跳一次、必须写复杂脚本去翻 `/etc/resolv.conf` 拼 `http://<宿主机IP>:7890`，而且一忘打开客户端 `Allow LAN` 兼调整 Windows 防火墙允许入站，Linux 子系统里面当场全面断网干瞪眼！',
    principleSummary: '微软在 Windows 11 22H2+ (及更新现代版本) 彻底推翻重构了这个历史烂摊子，正式端出了革新性的 **`mirrored`（镜像网络模式）** 与 **`autoProxy=true`**：开启之后，WSL2 不再躲在自己另起炉灶的 NAT 私网角落，而是直接把 Windows 宿主机的网络接口特性原生镜像透传进 Linux 子系统之内——最直观神奇的变化就是：**在 WSL2 终端里边敲 `127.0.0.1:7890`，直接零隔阂打通了你 Windows 桌面上运行着的同一个 `127.0.0.1:7890` 代理端口！再也不用开危险的 `Allow LAN`、再也不用手动去改放行防火墙规则、再也不用满地找变动不居的网关 IP！** 兼有 `autoProxy=true` 实时自动把 Windows 系统代理变化同步进 WSL2 环境变量中。',
    sections: [
      {
        heading: '告别老式 NAT 黑箱时代：开启 `mirrored` 后发生了哪些根本变化',
        paragraphs: [
          '在昔日经典老版 NAT 模式时期，Windows 桌面和你的 Ubuntu 子系统其实是隔着一道冰冷虚拟路由防火墙的“两台机器”——Windows 上的 Clash 监听在 `127.0.0.1:7890` 时，WSL2 完全碰不到它，必须被迫开放给全网段加上去改 Windows Defender 防火墙放行才行，既不安全又脆弱。',
          '而在现代 **`networkingMode=mirrored`** 底下：**1. 回环地址完全打通共享 (`hostAddressLoopback` 兼直接同源 `127.0.0.1`)**——Ubuntu 子系统内发起请求给 `127.0.0.1:7890` 直通 Windows 客户端！**2. 无缝兼容 Windows 客户端的 `TUN` 虚拟网卡 (`dnsTunneling=true` 加 `autoProxy`)**——不仅不需要特殊黑魔法，连原本你在 Windows 开着 `TUN` 时因为 NAT 隔离经常闹脾气丢失 DNS 的老毛病（配合 `dnsTunneling=true` 把解析通过安全虚拟通道无缝塞回 Windows 宿主网络栈）也一并治得服服帖帖！',
        ],
      },
      {
        heading: '一步到位：配置 `%UserProfile%\.wslconfig` 并检验子系统无缝穿透',
        paragraphs: [
          '不需要动任何 Linux 子系统底层复杂防火墙！只需在你的 Windows 当前用户主目录（比如打开 PowerShell 敲入路径 `notepad "$env:USERPROFILE\\.wslconfig"`，注意这是 Windows 文件系统的主目录而非 Linux `~` 里面！）创建编辑这一份简洁工整的 `.wslconfig` 配置，紧接着执行彻底关闭拉起 **`wsl --shutdown`**，两秒即刻迈入现代化网络体验！',
        ],
        codeBlock: {
          lang: 'ini',
          title: 'Windows %UserProfile%\\.wslconfig 开启镜像网络、DNS隧道及自动代理同步模板',
          code: `# 文件路径：%USERPROFILE%\\.wslconfig (保存完务必执行 wsl --shutdown 重启子系统)
[wsl2]
networkingMode=mirrored
dnsTunneling=true
autoProxy=true
firewall=true

# 验证指南 (重启 WSL2 进 Ubuntu 后在终端运行下面两步检验)：
# 1. 查看 WSL2 是否已自动同步进 Windows 系统开启着的 HTTP_PROXY 变量：
#    env | grep -i proxy
# 2. 直接利用本地 127.0.0.1 访问代理接口秒通外网（不需要查宿主 IP！）：
#    curl -I -x http://127.0.0.1:7890 https://www.google.com`,
        },
      },
      {
        heading: '开启 `autoProxy=true` 时的一个超实用细节陷阱：你先开了 WSL 还是先开了代理？',
        paragraphs: [
          '使用 `autoProxy=true` 确实极爽：当你今天先打开 Windows 桌面的系统代理 (`7890`) 后拉起 WSL2，Linux 终端会自动被微软初始化进程静悄悄注入好了 `HTTP_PROXY` 和 `HTTPS_PROXY` 环境变量——甚至你在 Windows 点开关闭系统代理几秒之后，有些 WSL 新开窗口也会敏锐感知到通知！然而千万留意一点细节边界：**如果您使用的是只打开了桌面客户端 `TUN` 虚拟网卡模式、却故意把软件里的「系统代理 (`System Proxy`)」拨关了**——由于 Windows 系统注册表里根本没有写任何传统代理地址，`autoProxy` 此刻就不会同步代理变量进来，这时全靠您配置好上面写到的 **`dnsTunneling=true` + Windows 客户端的 `TUN` 全局接管能力**（或者自己在 `~/.bashrc` 加上快捷开关）兜底全部 Linux 子系统数据包直穿出去！',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我按文档建好了 `.wslconfig` 也运行了 `wsl --shutdown`，可重新开启 Ubuntu 后执行 `echo $HTTP_PROXY` 居然是空的，而且连 `curl` 127.0.0.1 也连不上报错！',
      diagnosis: [
        '优先排查 **Win11 系统版本与 `.wslconfig` 文件格式坑**：① 运行 `wsl --version` 看看你的 WSL 内核版本和 Windows 11 Build 版本（`mirrored` 需要 Windows 11 22H2 / 23H2 及以上版本配现代版从 Microsoft Store 更新过的 `WSL 2.0.0+` 才正式完整支持！老旧 Win10 或远古自带 WSL1/旧2.0 以下版本会直接静默忽略甚至开机提示警告 unsupported configuration）；',
        '② **注意 Windows 记事本另存为的隐藏扩展名大坑！** 用记事本保存时如果没改保存类型为「所有文件 (*.*)」，文件悄悄被保存成了 **`.wslconfig.txt`**！！在 PowerShell 执行 `dir $env:USERPROFILE\.wsl*` 亲眼确认文件真的就叫 `.wslconfig` 没有 `.txt` 尾巴，兼确保编码为纯净无 BOM 的 UTF-8 再重试重启 `wsl --shutdown`！',
      ],
    },
    riskAndRollback: {
      riskNote: '极少数情况下（例如某些旧版 Windows 客户端内置的 `Clash` 老代码甚至特定极老旧企业虚拟网卡驱动，遇上 `mirrored` 与 **`dnsTunneling=true`** + 桌面 `TUN` 同时在极老驱动上互咬，可能会触发 Docker Desktop for Windows 某些老版本或局域网特定跨网段容器内部地址互访偶尔小抖动或者产生端口复用碰撞警报！）。',
      rollbackSteps: [
        '如果在开启 `mirrored` 后发现家里某些特定老旧公司内网工具、某些多端口测试服务或者 Docker 出现了意想不到的端口绑定报错：只需把 `%UserProfile%\.wslconfig` 里的 `networkingMode=mirrored` 删掉或注释掉（兼关闭 `dnsTunneling`）再次执行 `wsl --shutdown` 即可 5 秒零损伤撤回传统稳健隔离 NAT 模式！',
        '如果在 `mirrored` 下开着桌面客户端 `TUN` 模式发现 WSL2 内出现奇怪局部 DNS 卡死（多发生在老版本系统），可尝试在 `.wslconfig` 仅保留 `networkingMode=mirrored` 兼 `autoProxy=true` 而单独将 `dnsTunneling=false` 测试比对谁解析最流畅。',
      ],
    },
    faqs: [
      {
        q: '“我在 Windows 开启了系统桌面客户端的 **TUN 模式** 兼 **`mirrored` 镜像网络**，那我在 WSL2 里面起了一个服务（比如跑了个本地网站 `localhost:3000`），跟外面代理不打架吧？”',
        a: '不但完全不打架，而且这正是 **`mirrored` 镜像网络带来的另一个神级开发福音**！在 `mirrored` 模式下，你在 WSL2 里面起的服务器不仅可以通过本机 `localhost:3000` 顺畅直接在 Windows 桌面浏览器里打开调试；而且只要代理规则里面正确排除了本地回环（`127.0.0.1` 和私网段不走隧道，兼把 `localhost` 写入了 `NO_PROXY`），跟平时直接用 Windows 原生跑一个服务体验一模一样丝滑！',
      },
      {
        q: '“我还在用老迈稳固的 **Windows 10** 系统，实在没条件升级 Win11 用不上 `mirrored` 模式，在 Win10 下运行 WSL2 怎么走代理最省心？”',
        a: '在 Windows 10 上用老式 NAT 架构 WSL2 只有两步极其经典的稳妥做法：**首选方案**：在 Windows 桌面的客户端直接打开强力的 **TUN 模式**（一般现代版 Clash Verge Rev / Mihomo 的 `TUN` 模式会自动兼容拦截转发来自 WSL2 `vEthernet (WSL)` 虚拟子网的流量，记住把 `vEthernet (WSL)` 纳入信任私网且确保 Windows Defender 防火墙没阻挡该网段访 `53`/UDP DNS）；**次选方案**：若不能开 TUN 仅用 HTTP 代理，则必须在代理软件打开 `Allow LAN` 且在 Windows 管理员防火墙针对 `vEthernet (WSL)` 接口放行入站 `7890` 端口，并在 WSL2 `~/.bashrc` 动态抓取 `/etc/resolv.conf` 中的 `nameserver` IP 导出作为代理地址使用。',
      },
    ],
    references: [
      { label: 'Microsoft Learn: WSL2 Advanced Network Settings (.wslconfig mirrored & autoProxy)', url: 'https://learn.microsoft.com/en-us/windows/wsl/wsl-config#configuration-settings-for-wslconfig' },
      { label: 'Microsoft Learn: Accessing Network Applications with WSL2', url: 'https://learn.microsoft.com/en-us/windows/wsl/networking' },
    ],
    relatedSlugs: [
      'win11-wininet-winhttp-wintun-three-layers',
      'windows-hyper-v-excluded-port-range-conflict',
      'powershell-and-cmd-proxy-env-persistence-trap',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-36',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-221',
    slug: 'vscode-remote-ssh-server-download-via-local-proxy',
    shelf: 'C6',
    title: 'VS Code / Cursor Remote-SSH 连上海外或国内无网服务器时卡在 `Downloading VS Code Server` 解法',
    seoTitle: 'VS Code Remote SSH下载Server卡住代理：localServerDownload配置与离线部署',
    seoDescription: '彻底解救全栈开发者使用VS Code或Cursor的Remote-SSH插件连接国内隔离内网服务器或无外网环境机房时永久卡死在Downloading VS Code Server阶段，讲解启用remote.SSH.localServerDownload=always通过本地桌面代理预下载并借SSH安全直传部署给远端的方法。',
    primaryKeyword: 'VS Code Remote SSH下载Server卡住代理',
    searchIntent: '远程开发 / IDE 排障',
    lead: '用 VS Code 或者 Cursor 的 `Remote-SSH` 连去公司一台隔绝公网的内网测试机器（甚至是一台国内根本连不通微软官方 CDN 下载包的云服务器），进度条刚刚弹出一行熟悉得让人绝望的文字：**`Downloading VS Code Server...`**，接着直接转圈挂死五分钟最后报下载超时的红叉退出！明明自己面前这台笔记本代理跑得欢快秒下文件，可为什么它偏偏要让那台根本没挂代理、甚至完全断绝外网的远端服务器自己去下载安装包？！',
    principleSummary: '默认情况下，`Remote-SSH` 扩展非常“懒省事”：它只用你电脑把一句简单的下载 Shell 命令通过 SSH 递给**远端目标 Linux 服务器**，让那台远端机自己直接运行 `curl/wget` 去连外网微软 CDN 拉取将近一百兆的 `vscode-server.tar.gz`——如果远端那台服务器处于国内公司隔离内网、根本没有挂梯子或者无法直通外网，当场必死无疑！好在官方极其贴心地内置了一把救命金钥匙开关：**`"remote.SSH.localServerDownload": "always"`**——强制改为由**你眼前这台畅通开着稳固代理的本地工作笔记本先在本地下完完整服务端压缩包，再自动沿着已经接通好的 SSH 加密管道原路打包 `scp/sftp` 安全推送到远端服务器上解压运行**！',
    sections: [
      {
        heading: '启用 `localServerDownload: "always"` 的瞬间丝滑工作原理',
        paragraphs: [
          '打开这唯一一行极其关键的配置开关之后，整套远程初始化流程彻底倒置调转过来：当你在电脑上点击连接那台国内隔离内网/无外网算力 GPU 服务器时，本地 VS Code / Cursor 的扩展主机立刻借着**你本地桌面已经开好的 `http.proxy` 或者强力 `TUN` 隧道**，几秒钟内就从微软官方高可用服务器把对应这台机器系统架构（如 `x64` 或 `arm64`）与精确 `Commit ID` 的 Server 包快速拖回你笔记本硬盘！',
          '紧接着不用你动一根手指头手动输传输命令，插件顺手把压缩包通过原本就已经在工作的这条加密 SSH 隧道直接推进远端服务器 `~/.vscode-server/`（或对应 `~/.cursor-server/`）目录下解包开机拉起——哪怕那台远端服务器压根插在一个完全拔了外网线的物理死机柜内网环境里，照样十秒钟亮起连接绿灯直接写代码！',
        ],
      },
      {
        heading: 'VS Code / Cursor `settings.json` 完整配置及极极端完全断网手动校验流',
        paragraphs: [
          '千万记住：如果除了远端没网、连你本地自己也是因为没有配好编辑器代理或者没有开 `TUN` 导致下载卡死，请把前一节讲的 `http.proxy` / `TUN` 一起配全；而在某些极其罕见连本地环境本身也完全限制联网（只能靠 U 盘拷入的绝对离线环境）下，下文同样附带从官方渠道精准根据 Commit ID 提取手动离线包解包路径的标准规范（记得核对版本匹配！）。',
        ],
        codeBlock: {
          lang: 'json',
          title: 'VS Code / Cursor 开启本地预下载兼极速免卡 Remote-SSH 核心配置',
          code: `{
  "remote.SSH.localServerDownload": "always",
  "remote.SSH.useLocalServer": true,
  "remote.SSH.connectTimeout": 30,
  "http.proxySupport": "on"
}`,
        },
        bullets: [
          '极端完全脱离网络环境手动校验：先点击本地 VS Code `Help -> About` 查看当前精确 `Commit Hash`；',
          '在有网且挂代理的机器从官方发布流下载匹配 `linux-x64/arm64` 服务端压缩包后通过安全途径拷入远端 `~/.vscode-server/bin/<Commit_ID>/` 解压即可激活。',
        ],
      },
      {
        heading: '连带提醒：装完了 `VS Code Server`，怎么把你在里面用的扩展插件也顺便装上远端服务器？',
        paragraphs: [
          '成功打通 `localServerDownload` 进入远程编写环境后，接着点击安装几个 Python、Rust 远程语言插件时有时还会遇到小插件卡在 `Installing` 转圈——道理一模一样！**Remote-SSH 下那些跑在远端的插件扩展默认同样是由远端服务器自己去敲微软 Marketplace，如果远端没网还是下不动**。解决办法也很有针对性：在官方 VS Code 里设置中搜查看插件下载方式（一般较新版遇到远端连不上 Marketplace 往往支持先由本地下载 `.vsix` 传送给远端，若仍失败直接去插件商店页点 Download `.vsix` 拖进远端窗口点击“Install from VSIX”秒装！），兼顾安全完全不需去动远端服务器的封闭防线！',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我已经把 `"remote.SSH.localServerDownload": "always"` 配进设置且重启了编辑器，怎么连上去的时候感觉还是卡死报错甚至弹出本地下载失败？',
      diagnosis: [
        '优先排查 **两处极其容易弄反的细节**：① **看清楚这个报错到底卡在本地，还是卡在传完以后的解压/运行权限上**——按下 Output 面板切换到 `Remote - SSH` 日志页！如果是 `Downloading VS Code Server locally...` 这一步本身就报错，说明你**本地电脑自己**开着没有配置 `TUN` 且编辑器 `http.proxy` 端口填错，导致本地也下不到！确认 `http.proxy` 或者开全机 TUN；',
        '② 如果是远端之前残留了一只半吊子损坏空文件导致卡死或报 tar 权限错误，干脆先从标准外部终端普通 SSH 连进远端那台服务器，直接清空残存旧缓存目录：`rm -rf ~/.vscode-server`（对于 Cursor 则是 `rm -rf ~/.cursor-server`）后再重新走一遍本地预传秒过！',
      ],
    },
    riskAndRollback: {
      riskNote: '若平时连去的是本来就身处海外、自身拥有万兆带宽秒拉官方安装包且跟你本地其实隔着远距离低带宽（比如家里只有极窄上行的老家宽去连境外机器），一直死开着 `"always"` 会强迫每次升级都用你的本地宝贵电脑下载并费劲用你家里窄上传通道去硬传 100MB 回传去远端！更灵活妥当的默认值其实是将它设为 **`"auto"`**（远端自己能直接连就自己秒拉；唯独明确连去国内隔离机房或无网环境频繁失败再设为 `"always"`）。',
      rollbackSteps: [
        '当你主要工作机迁移到连的都是海外原生畅通云服务器时，只需把 `"remote.SSH.localServerDownload"` 从 `"always"` 恢复改成 `"auto"`（由它智能先尝试远端高速自拉，实在失败再回落本地兜底传输！），最大化兼顾速度兼省流量。',
        '不要因为远端缺文件而随意从非官方网盘、不明个人博客下载第三方已经解包甚至重新修改封装打包好的所谓“一键集成万能 VSCode Server 懒人包”直接运行，避免植入木马窃走公司远程项目源码及密钥！',
      ],
    },
    faqs: [
      {
        q: '“在 Cursor IDE 里面也有同样叫 `remote.SSH.localServerDownload` 这个一模一样名字的开关吗？能直接拯救我连国内 GPU 算力机卡死的问题吗？”',
        a: '有的！由于 Cursor、Windsurf 等主流 AI IDE 全都深植于现代 VS Code 开源核心架构（加上各自维护的远程服务端分支），这个关键选项 **`remote.SSH.localServerDownload`**（设置成 `always` 或在图形配置里下拉修改）在 Cursor 中同样直接原生支持且效用完全一致——尤其当你经常租用国内算力平台（如 AutoDL、公司内网离线 GPU 节点）跑深度学习又爱用海外本地电脑开着梯子远程开发写代码时，这一开关简直就是绝对的刚需救命配置！',
      },
      {
        q: '“为什么有时候我明明设了 `auto`，它不肯自动帮我切本地传，非要等到卡死好几分钟才报错退出啊？”',
        a: '因为“远端服务器能不能连上微软 CDN”在很多国内弱网或局部屏蔽环境下，远端不是立刻拒绝连接 (`Connection refused`)，而是死等 TCP SYN 丢包超时挂起几十秒甚至一两分钟，把整个插件内置的超时逻辑直接拖崩溃了或者干脆触发中途中止而不够聪明地切换！所以只要明确自己日常要连的就是**国内开发机、公司内网隔离机或者已知没挂代理的服务器**，毫不犹豫死死锁定 **`"always"`** 跳过远端无意义试错才是最高效的痛快策略！',
      },
    ],
    references: [
      { label: 'Visual Studio Code Remote-SSH Tips & Local Server Download Docs', url: 'https://code.visualstudio.com/docs/remote/troubleshooting#_configuring-key-based-authentication' },
      { label: 'VS Code Network & Proxy Configuration Guide', url: 'https://code.visualstudio.com/docs/setup/network' },
    ],
    relatedSlugs: [
      'git-https-and-ssh-over-443-proxycommand',
      'cursor-ide-agent-http2-disable-and-proxy-fix',
      'ssh-host-key-verification-and-mitm-alert',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-34',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-222',
    slug: 'jetbrains-ide-and-gradle-maven-jvm-proxy-flags',
    shelf: 'C6',
    title: 'Java / Android 开发者必看：IntelliJ IDEA、Gradle (`gradle.properties`) 与 Maven 独立 JVM 代理参数',
    seoTitle: 'Gradle Maven IntelliJ IDEA代理配置：JVM独立proxyHost属性与私仓排除',
    seoDescription: '解决Android Studio/IntelliJ IDEA即便配置好了IDE外观代理、一点击Gradle Sync或Maven Build依然照样报错Connection timed out的根因，提供~/.gradle/gradle.properties独立JVM参数、~/.m2/settings.xml标准块及排除公司内部Nexus私仓规范写法。',
    primaryKeyword: 'Gradle Maven IntelliJ IDEA代理配置',
    searchIntent: '后端与移动开发 / JVM',
    lead: 'Java 与 Android 开发者换新电脑搭环境最崩溃的一幕绝对少不了它：已经在 IntelliJ IDEA / Android Studio 的设置面板「Appearance & Behavior → System Settings → HTTP Proxy」认真填好了 `127.0.0.1:7890`、点那个自带的 `Check connection` 甚至还弹出绿字 `Connection successful`！可满怀信心点一下右上角小象图标触发 **Gradle Sync** 或者终端敲下 **`mvn clean package`**——好家伙，等半分钟满屏照样红字报错：`Could not GET https://repo.maven.apache.org/...`！',
    principleSummary: '发生“IDE自己连得上、但编译期构建大象彻底瞎眼”的经典断裂根源是：**JVM 虚拟机自身具有极其独立的属性系统，而且 Gradle 在编译时会拉起完全独立隔离在后台的 `Gradle Daemon` 子 JVM 进程，Maven 也是独立终端 Java 进程——它们俩天生极其傲娇，绝不自动去读你电脑上的 `HTTP_PROXY` 环境变量，也常常不理会 IDEA UI 界面设置（除非由 IDEA 新建同步写入并重启 Daemon）！** 想要彻底打通 Java 构建与 Android SDK 同步通道，必须直接在专属全局配置文件（`~/.gradle/gradle.properties` 与 `~/.m2/settings.xml`）里面写明原汁原味的 JVM 标准参数 **`systemProp.http(s).proxyHost`** 兼明确放行公司私有 Nexus 仓库。',
    sections: [
      {
        heading: '为什么 IDEA 页面填好还要改文件？区分 IDE 本体、Gradle Daemon 与 Maven 各自地盘',
        paragraphs: [
          '当你在终端敲命令运行 `./gradlew build` 或者运行单独跑 CI 的 `mvn compile` 时，整个过程和 IntelliJ IDEA 界面压根半毛钱关系没有——全靠底层的 **`java` 运行时进程读取 `-Dhttp.proxyHost` 属性参数**工作！而哪怕在 Android Studio 内部点击按钮同步，如果背后早已有一个没带最新参数的僵尸老 `Gradle Daemon` 在后台静默驻留着没被杀掉重启，你点十次保存也还是连不上。因此直接在全局文件精准配置兼清理重启 Daemon 最彻底。',
        ],
      },
      {
        heading: 'Gradle (`gradle.properties`) 与 Maven (`settings.xml`) 标准独立配置块（附公司私仓豁免）',
        paragraphs: [
          '切记一个极其关键且最容易害死公司内网研发的细节参数：**`nonProxyHosts`**！Java 系极其注重精确格式分隔（注意在 Gradle Java 属性里各个排除域之间用**竖线 `|` 分隔**，支持通配 `*`，如 `localhost|127.0.0.1|*.internal|192.168.*`；而在 Maven `settings.xml` 同样用 `|` 分隔！），万一漏写导致去拉公司内部 Maven Nexus 私服的包也绕去香港走代理，瞬间直接全部构建爆红！',
        ],
        codeBlock: {
          lang: 'ini',
          title: '~/.gradle/gradle.properties (上) 与 ~/.m2/settings.xml (下) 独立 JVM 代理写法',
          code: `# === 1. Gradle 全局代理配置 (~/.gradle/gradle.properties) ===
systemProp.http.proxyHost=127.0.0.1
systemProp.http.proxyPort=7890
systemProp.https.proxyHost=127.0.0.1
systemProp.https.proxyPort=7890
systemProp.http.nonProxyHosts=localhost|127.0.0.1|*.local|nexus.corp.internal

# 修改完千万执行一次关闭驻留的旧守护进程，否则不生效！：
# ./gradlew --stop

# === 2. Maven 全局代理配置 (~/.m2/settings.xml 内的 <proxies> 块参考) ===
# <proxies>
#   <proxy>
#     <id>local-clash-http</id>
#     <active>true</active>
#     <protocol>http</protocol>
#     <host>127.0.0.1</host>
#     <port>7890</port>
#     <nonProxyHosts>localhost|127.0.0.1|*.corp.internal</nonProxyHosts>
#   </proxy>
# </proxies>`,
        },
      },
      {
        heading: 'Android Studio 专属特别提示：开启 `TUN` 模式比配几十份工具文件省事十倍！',
        paragraphs: [
          '做 Android 开发的同学应该深有体会：除了 IDE 本体和 Gradle，你还要在里面开 **Android SDK Manager 下载几 GB 的系统镜像、跑模拟器测试网络连接、用 `adb` 连手机调试兼下载 NDK/CMake 工具链**——每个小工具自己有一套毛病。在自己的私人开发电脑上运行桌面端代理软件的 **健康 `TUN` 虚拟网卡模式** 兼做好 `GEOIP,PRIVATE,DIRECT` 和国内私服放行，让所有独立 JVM、Gradle Daemon、SDK 管理器统统不用去改动那些死板配置文件就能透明直接出国拉包，在需要直连公司内网或者不挂梯子时一键关掉 TUN 也完全不留下任何死锁端口残渣！',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我已经在 `~/.gradle/gradle.properties` 配得一模一样，为什么跑编译或者打包的时候还是卡住甚至提示连接本地代理超时报错？',
      diagnosis: [
        '优先排查 **三件事**：① **是否忘记运行过 `./gradlew --stop` 彻底杀掉旧的残留 Gradle Daemon**？驻留内存里的老 Daemon 不会在运行中途热重载你修改的新全局配置；② **检查当前项目文件夹自身根目录下面是不是也躺着一份项目级的 `gradle.properties`** 并配置覆盖冲突了？（或者记得千万别把你个人电脑里的 `proxyHost=127.0.0.1` 写进团队共享项目的 `.gradle` 文件里提交上 Git，永远只写在个人用户目录 **`~/.gradle/gradle.properties`**！）；',
        '③ 如果同时开着代理软件 `TUN` 模式兼手写了配置文件，却突然在某个关掉了 7890 端口代理的日子跑打包构建——立马会因为全局文件里还死死写着 `proxyHost=127.0.0.1` 而当场报错拒绝！不需要走端口时记得及时清理或注释全局 `properties` 里手填的代理行。',
      ],
    },
    riskAndRollback: {
      riskNote: '在公司内部办公环境下切忌盲目给 `~/.m2/settings.xml` 或 `~/.gradle/gradle.properties` 加死代理且没有严格写全 **`nonProxyHosts`**，或者更危险地把个人公司项目根目录当成试验田写入 `proxyHost` 并随手 `git add .` 推去公司服务器——不仅害惨全组同事打包崩溃，甚至可能导致公司敏感内部依赖坐标泄漏被外部代理侧日志记下访问特征！',
      rollbackSteps: [
        '如果配置好文件后遇到平时国内阿里云镜像或者公司 Nexus 私服彻底拉不动包报错，立即打开 `~/.gradle/gradle.properties` 或 `~/.m2/settings.xml` 彻底删除/注释 `<proxy>` 与 `systemProp.*.proxy*` 相关配置（并运行 `./gradlew --stop`），一秒还原原生直接通信。',
        '若仅需在单次特定命令临时走代理而绝对不污染全局文件（比如临时紧急跑一次外部 Maven 下载），直接在单条命令行通过 `-D` 注入即可：`./gradlew build -Dhttps.proxyHost=127.0.0.1 -Dhttps.proxyPort=7890`，命令结束零残余！',
      ],
    },
    faqs: [
      {
        q: '“在 Maven 的 `<proxy>` 配置块里面，我看要填一个 `<protocol>http</protocol>`，那我去下载 `https://repo.maven.apache.org/` 的时候需要专门再另复制写一份 `<protocol>https</protocol>` 吗？”',
        a: '极其常见的 Maven 疑惑！如果像老旧某些企业代理系统分成了两个不同端口号监听 HTTP 和 HTTPS 那就各写一条；但在现代通用桌面软件（Clash/Mihomo/v2rayN 的 **`mixed-port: 7890`** 单一本地 HTTP CONNECT 通道）环境下，你只需要写**唯一一条 `<protocol>http</protocol>`（指向 `127.0.0.1:7890`）** 甚至部分版本按规范对应配好 HTTPS 请求转发即可——千万不要在 `<protocol>` 这里瞎填成 `socks5` 或者误以为本地端口走 `https://` 加密引发报错！当然为防极个别工具版差异，像上面 Gradle 示例里同时并列声明 `systemProp.http.proxyHost` 与 `systemProp.https.proxyHost` 指向同一个 `127.0.0.1:7890` 是最稳的零误会标准规范。',
      },
      {
        q: '“为什么用 `SOCKS` 代理写在 IntelliJ IDEA 设置里 (`SOCKS` 单选框)，有时候 Gradle 依然无法拉依赖而选 `HTTP` 就通畅？”',
        a: '因为 IntelliJ IDEA 允许选择 SOCKS 代理，但早期和许多特定环境下它往后台派生拉起的 `Gradle` 子 JVM 传参或者特定认证插件在转换 `socksProxyHost` 时兼容稳定性远不如纯标准 `http.proxyHost / https.proxyHost` 稳健可靠！全系列 Java 与 Android 构建生态，无条件首选填 **HTTP Proxy (`127.0.0.1:7890`)** 兼或直接使用全面底层的 **TUN 网卡模式**。',
      },
    ],
    references: [
      { label: 'Gradle Official Build Environment & Proxy Properties Docs', url: 'https://docs.gradle.org/current/userguide/build_environment.html#sec:accessing_the_web_via_a_proxy' },
      { label: 'Apache Maven Official Guide to Using Proxies', url: 'https://maven.apache.org/guides/mini/guide-proxies.html' },
    ],
    relatedSlugs: [
      'socks5-vs-http-proxy-protocol-for-local-tools',
      'android-emulator-and-ios-simulator-proxy-debug',
      'powershell-and-cmd-proxy-env-persistence-trap',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-33',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-223',
    slug: 'curl-write-out-and-trace-time-latency-profiling',
    shelf: 'C6',
    title: '抛弃主观“感觉有点慢”：用 `curl -w` 与 `--trace-time` 精确拆解 DNS、TCP、TLS 与 TTFB 毫秒数',
    seoTitle: 'curl trace-time拆解DNS TCP TLS耗时：定位代理慢在本地还是目标API',
    seoDescription: '拒绝靠感觉猜测“今天梯子好像变慢了”，提供一段工业级可复用curl -w耗时解剖模板与--trace-time日志分析思路，精准测量并打印出DNS解析、TCP握手、TLS加密完成与首字节TTFB毫秒级分布，一秒排查慢究竟卡在本地DNS、机场建连还是远方服务器自身。',
    primaryKeyword: 'curl trace-time拆解DNS TCP TLS耗时',
    searchIntent: '排障工具 / 性能定位',
    lead: '日常讨论网络体验最没有信息量的一句话莫过于：“感觉今天打开网站或者调 AI 接口怎么有点慢、卡一拍？”——究竟这卡住的 1.5 秒钟，是浪费在家里电脑本地 **DNS 解析卡顿**、卡在连接机场节点的 **TCP 握手丢包**、耗费在过洋端到端的 **TLS 握手来回**，还是人家远方的 **API 服务器后台自己慢悠悠思考**了整整 1 秒才吐出第一个字节？丢掉拍脑门盲猜，终端里原装免费的 **`curl -w`** 五秒钟就能给你印出一份像手术化验单一样冷酷精确的毫秒流水账。',
    principleSummary: '一个标准的 HTTPS 请求从你敲下回车开始依次经历了五个关键时间坐标 milestone（单位全可由 `curl --write-out` 极其精准地记录成绝对累计秒数）：**`time_namelookup`（本地解析结束时刻） → `time_connect`（底层 TCP 三次握手成功时刻，走系统代理时代表连到代理口时刻；或结合远端直连测算） → `time_appconnect`（完整端到端 TLS 1.3 / SSL 加密握手圆满结束时刻！**`appconnect - connect` 极其精准地直接揭示出经由机场节点跨海去往目标站点一趟加密握手的纯网络真实往返物理耗时！**） → `time_starttransfer`（即首字节 TTFB，收到目标服务端第一个有效内容响应字节！） → `time_total`（整个文档传完完毕耗时）**。',
    sections: [
      {
        heading: '手把手读懂化验单：怎么从五组小数一眼断案揪出瓶颈元凶',
        paragraphs: [
          '当你在终端跑完这段结构清晰的 `curl -w` 命令后，盯着屏幕上吐出的那几行精确到小数点后四位（即十分之一毫秒）的数值，只需用最朴素的小学减法就能瞬间断出是哪家出的问题：',
          '• **看 `DNS_Lookup` (`time_namelookup`)**：如果走 TUN 模式下或者直连测试这里竟然就已经耗掉了 **`0.200s–2.000s` (200ms 以上)**！说明网络根本还没出门就已经死在本地 DNS 上了（如没开 Fake-IP 兼本地配置了一条国内直连超时的老废上游 DNS！正常本地缓存或 Fake-IP 应当 `< 0.005s` 即 5 毫秒以内！）。',
          '• **看 `Proxy_TLS_Handshake` (`time_appconnect - time_connect`)**：如果这里猛地飙到 `1.5s–3.0s` 以上甚至直接报错超时，证明你的**机场出口到远方目标站的跨洋加密握手**遇到了严重丢包重传或者节点过载卡顿，应该立刻在面板更换测速节点！',
          '• **看 `Server_Processing` (`time_starttransfer - time_appconnect`)**：假设前面 DNS 1ms、连机场完成 TLS 握手总共才极其利落花了 `0.120s` (120 毫秒！)，唯独这最后一段服务器思考吐首包 (`TTFB - AppConnect`) 拖了足足 `2.800s`——**彻底放过你的机场和电脑吧！这证明连接通道早就像闪电一样打通了，纯粹是远端那个目标网站自己的后端数据库或者大模型服务器正在慢悠悠拼命算结果没回包给你！**',
        ],
      },
      {
        heading: '可直接保存作终端工具函数的高效 `curl -w` + `--trace-time` 剖析模板',
        paragraphs: [
          '把这个格式化诊断输出片段直接粘进终端敲一遍（注意区分在 Windows PowerShell 中请用 **`curl.exe`** 替代假别名 `curl`，且换行与引号按所处 Shell 略微对齐或者直接放成精简一行命令行执行）。加上 `-v` 或 `--trace-time` 还能顺道看到每一条 SSL 协商细节与证书交换精确到微秒的时间戳日志！',
        ],
        codeBlock: {
          lang: 'bash',
          title: '精准测量并拆解经过代理与直连全阶段毫秒级耗时的 curl -w 剖析命令',
          code: `# Linux / macOS / Git Bash 终端实测经由本地代理 7890 访问目标接口各阶段耗时（Windows 用 curl.exe）：
curl -s -o /dev/null -x http://127.0.0.1:7890 -w \
  "\n=== 网络耗时解剖报告 ===\nDNS解析耗时 (namelookup)  : %{time_namelookup} s\nTCP连接建立 (connect)     : %{time_connect} s\nTLS加密完成 (appconnect)  : %{time_appconnect} s\n首字节到达  (TTFB)        : %{time_starttransfer} s\n全请求总耗时 (total)      : %{time_total} s\n返回状态码 / 远端解析IP   : %{http_code} -> %{remote_ip}\n" \
  https://www.google.com/generate_204

# 进阶排障：若要亲眼盯着握手卡在哪一步协议包停住（每条详细步骤打精确时间前缀）：
# curl --trace-time -v -x http://127.0.0.1:7890 https://api.openai.com/`,
        },
      },
      {
        heading: '警惕用 `-x http://127.0.0.1:7890` 时 `time_connect` 变超快造成的认知误区！',
        paragraphs: [
          '跑上面那条挂了 `-x http://127.0.0.1:7890` 的命令时，细心的同学可能会惊呼：“哇，为什么 `TCP连接建立 (time_connect)` 显示出来只有区区 **`0.001 s` (1 毫秒)**？！我的节点真的延迟只有 1ms 吗？！”——**千万别看岔了！** 当你用显式 `-x http://127.0.0.1:7890` 代理参数运行 `curl` 时，`curl` 做的物理 TCP 三次握手仅仅是在跟你电脑本地机箱里自己跑着的 `127.0.0.1:7890` 端口建立内环管道（所以只要 `1ms` 就完成并返回了 `time_connect`！）；紧接着代理通过隧道真去跟海外服务器建立通道所花的时间、跟内层目标站点建立 TLS 握手所耗去的全程真功夫，**全部汇总累加反映在了接下来的 **`time_appconnect` (`TLS加密完成`)** 这一行数值减去 `time_connect` 上头**！而如果在开着全系统接管 **`TUN` 模式** 不写 `-x` 直接裸执行 `curl`，那 `time_connect` 才真正反映了经由 TUN 绕过第一跳建立连接的特征（依内部内核机制可能快速本地虚代 ACK 亦或直连透传，因此务必重点看 **`time_appconnect`** 与 **`time_starttransfer`** 才不会看走眼！）。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我运行 `curl -w` 检查时遇到报错返回 `HTTP_Code: 000`，所有耗时全显示为 `0.000` 或者只有一个时间飙到 `10.000` 然后卡掉！',
      diagnosis: [
        '输出返回状态码 `000` 意味着**根本没能成功拿到任何一层完整的 HTTP 响应报文就提前半路夭折了！**',
        '立刻去掉 `-s -o /dev/null` 并加上 **`-v` 和 `--trace-time`** 再跑一次亲眼看真实出错报错堆栈：究竟是卡死在 `Trying 127.0.0.1:7890... Connection refused`（代理根本没开/端口不对）、卡死在 `Proxy CONNECT aborted`（机场节点根本连不上或节点宕机）、还是已经通出了节点却停在了 `TLS handshake` 阶段被远端直接重置掉线（比如遇到了不匹配协议、节点墙封或者证书冲突），一秒精准定性。',
      ],
    },
    riskAndRollback: {
      riskNote: '不要在包含敏感鉴权凭证（如带着真实 `Authorization: Bearer sk-xxx` 密钥）的生产线上脚本里直接开启 `--trace` / `--trace-ascii` 或把完整 `--trace-time -v` 日志原封不动发给别人——`--trace` 会毫无遮拦把全部请求头兼密码和 Cookie 全盘一字不漏打印到控制台文字日志里！发给朋友或工单排错前务必用安全精简测试 URL（如 `generate_204`）或者彻底脱敏处理！',
      rollbackSteps: [
        '如发现测试时某一个重要海外 API 域名确实反复出现在 `time_appconnect` 阶段飙高卡死（同一台机器切换另一域名却秒过），高度怀疑当前所用单一机场落地点与该目标 API 网站路由劣化甚至局部被限流，立刻切换面板测试其它国家或线路的专线节点对照 `curl -w` 数字择优定线！',
        '针对频繁需要一键诊断接口延迟的工程开发机，可将上面这条简洁的 `curl -w` 格式化指令写成终端 `~/.zshrc` / PowerShell Profile 别名（如命名为 `netprof`），随时随地一键跑化验单告别瞎猜。',
      ],
    },
    faqs: [
      {
        q: '“跑了一次 `curl -w` 发现 `time_appconnect` 要 `0.350s`（350ms），这个数字算是正常还是偏慢了？”',
        a: '一定先要看**目标服务器到底落在地球哪一块区域以及你的节点在哪**！如果你用的香港节点访问部署就在香港或者亚太边缘的站点，正常极佳表现应该在 **`0.060s–0.120s` (60–120ms)** 左右；但如果你连接的是部署在美国东海岸甚至欧洲的原始 API 服务器（物理往返光速加一次 TCP 建连与 TLS 1.3 两趟跑完合计 3 个跨越太平洋 RTT：`160ms × 2 ≈ 320ms`！），那冷启动 **`0.350s`** 完全属于极度健康、零丢包的优质物理基准表现！衡量好不好不仅看总绝对数，连续连测 5 次看看是不是每一次都极其稳固平稳波动在 ±15ms 之内，如果前四次 `0.35s` 第五次突然跳成 `3.4s` 那就证明途中肯定发生了丢包超时重传。',
      },
      {
        q: '“为什么在同一个命令里面执行 `curl` 用了 HTTP/2 (`--http2`) 或复用长连接（连着请求两次相同域名），后面那次的各阶段耗时就变成几乎为 `0` 了？”',
        a: '因为**同一条 `curl` 命令窗口里传入两个连续 URL（如 `curl ... https://example.com/1 https://example.com/2`）会触发内部优雅的物理连接池复用（Keep-Alive Reuse）**：第一条花费了完整的 DNS、TCP、TLS 建立成本；第二条直接踏着刚才还没关闭的热管道极速飞出去，所以 `namelookup`、`connect`、`appconnect` 全省成了不可思议的 `0.000s`，直接一杆到底冲进 `starttransfer` 吐出数据！这正是现代浏览器日常点击下一页网页极其快手的底层秘密所在。',
      },
    ],
    references: [
      { label: 'curl Official Manual: -w / --write-out Timing Variables Reference', url: 'https://curl.se/docs/manpage.html#-w' },
      { label: 'curl Official Manual: --trace-time Debugging Guide', url: 'https://curl.se/docs/manpage.html#--trace-time' },
    ],
    relatedSlugs: [
      'multi-hop-relay-chain-latency-budget-model',
      'icmp-ping-vs-tcp-handshake-vs-http-url-test',
      'dns-over-https-json-api-debugging-in-cli',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-35',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-224',
    slug: 'tcpdump-and-wireshark-capture-on-tun-interface',
    shelf: 'C6',
    title: '代理内核报超时不知错在谁？用 `tcpdump` 在 `tun0` 与物理网卡 `eth0` 双点抓包定位黑洞',
    seoTitle: 'tcpdump抓包TUN虚拟网卡排查代理丢包：双口比对定位路由黑洞方法',
    seoDescription: '面向Linux/macOS软路由兼硬核开发者，教授最硬核直观的排障绝招——同时在代理创建的TUN虚拟网卡(tun0/Meta/utun)和外发物理网卡(eth0)上用tcpdump及Wireshark过滤器双面抓包比对，一眼判定故障究竟属于系统根本没把包送进代理、还是代理已经加密发出却死在外部通道上。',
    primaryKeyword: 'tcpdump抓包TUN虚拟网卡排查代理丢包',
    searchIntent: '硬核排障 / 抓包分析',
    lead: '看了一堆代理软件后台日志还是雾里看花，有时候软件甚至连半条日志都不吐出来，访问目标就莫名一直转圈不动——究竟是**操作系统路由表没配好、包根本压根没钻进 TUN 虚拟网卡就被半路扔了**，还是**包确确实实进了 TUN 网卡、也确实被 Mihomo/sing-box 加密送上了物理网卡直奔机场，结果机场或远方半路上没有回哪怕一个 ACK**？面对极难排查的玄学网络黑洞，**`tcpdump` 双网卡对照抓包** 是网工手里绝对不撒谎的终极“照妖镜”。',
    principleSummary: '开启 TUN 模式后，整个计算机就像在物理网口前面架起了一台透明安检闸机：任何正常出网流量必须经历 **步骤 ① 明文请求包穿过路由表跌入 `TUN` 虚拟网卡口 (`tun0` / `Meta` / `utunX`)** → **步骤 ② 被用户态代理进程读取分拣规则、包裹进加密外衣再转从 `物理网卡` (`eth0` / `en0`) 正式发向机场入口服务器公网 IP**。只要用两个终端分别守住这前后两道门各挂一只 `tcpdump` 看发出去跟回过来的数据包序号及 `SYN / ACK / RST` 响应，哪一跳出现单向有去无回的黑洞瞬间原形毕露！',
    sections: [
      {
        heading: '一眼辨出四种经典丢包断流现象的“双点对比图谱”',
        paragraphs: [
          '当你在终端开好两个窗口（一个盯 `TUN` 口，一个盯物理出口网卡连机场入口那段），往外发一条测试连接之后对照两边画面：',
          '**情况 A（TUN 口抓得一干二净，只有零星 `SYN` 重传却永远收不到半个回复；或者连 TUN 口根本抓不到目标包！）**：如果 **连 `TUN` 网卡里面压根半个包也没出现**——100% 是本地操作系统的路由优先级 (`Metric`)、多网卡冲突或者某一条错写的 `exclude-route` 规则让包压根没走 TUN 直接飞走或者原地被本地 `rp_filter` 掐死了！',
          '**情况 B（TUN 口顺利进去了，但在物理网卡盯着机场 IP:端口 看，却压根没见着代理软件把包加密送出去）**：说明包确实送进了软件手里，但卡在软件自己内部处理环节了（例如正在死等本地 DNS 解析卡死死锁、或者选了一个已经失效禁用且没超时切换的黑洞策略组/被内核自己防火墙本地拦了下来）。',
          '**情况 C（物理网卡清楚看见一连串向机场服务器发出的 `SYN` 加密包，对方机场入口却连一个 `SYN-ACK` 回包都没有，或者直接飞回一个冰冷的 `RST`）**：100% 实锤跟本地软件和路由半毛钱关系都没有——要么这台机场入口服务器正处在被彻底阻断黑洞/宕机维修状态，要么你家里宽带出口对这个端口实施了严厉单边拦截！',
        ],
      },
      {
        heading: 'Linux / macOS 查明真正虚拟网卡名字与双口精确抓包命令集',
        paragraphs: [
          '在敲 `tcpdump` 之前先花一秒查清楚你的操作系统给代理虚拟网卡起的具体名字（Linux 下常见为 `tun0`、`singtun0` 或 `Meta`；macOS 下苹果给所有 Tunnel 统一自动按序编号成 `utun3`、`utun4` 等，绝对不能闭着眼睛瞎填 `utun0` 抓个空！）。Wireshark 图形界面用户可直接双击对应网卡结合过滤器观察握手帧。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '定位实际活跃 TUN 网卡名与用 tcpdump 对照抓包排查黑洞步骤',
          code: `# 1. 首先查明当前系统中正在活跃的物理网卡和代理软件创建的 TUN 网卡精确名称兼分配段：
# Linux:
ip -br link show && ip route show default
# macOS (查看哪一张 utun 挂着代理专属如 198.18.0.x 网段):
# ifconfig | grep -A 3 "utun"

# 2. 【观察内门 TUN 网卡】抓取去往目标站点或 198.18 Fake-IP 段的明文进出数据包状态 (以 Meta 网卡示范)：
sudo tcpdump -i Meta -nn "tcp or udp port 443 or port 53" -c 30

# 3. 【同时观察外门物理网卡】另开窗口抓发往你机场真实服务器 IP 与端口的底层真实加密包有无 ACK 回应：
sudo tcpdump -i eth0 -nn "host <你的机场服务器实际IP> and port <节点端口>" -c 30`,
        },
      },
      {
        heading: '抓 TUN 口时的一个常见视觉错觉：`ICMP` 与 `UDP 53` 为何有时看见极快假回应',
        paragraphs: [
          '注意一点在观察 `TUN` 口抓包时别大惊小怪的现象：在运行 `Fake-IP` 与现代高性能用户态 TUN 栈（例如 `gVisor` 栈）的环境下，一旦数据包刚刚被丢进 `tun0` 口的一瞬间，你的代理内核出于加快响应和内部接管，**往往会抢先在远方机场节点还没真正建通之前，先在本地立刻以目标假 IP/目标端口的名义给本机系统回复一个本地模拟的 TCP `SYN-ACK` 确认建立本地内环管道！** 所以你在 TUN 抓包界面看到极快出现的 `SYN-ACK` 只代表“本地内核已经成功收进肚子准备接管处理”，真正到底能不能通达大洋彼岸的机场大门，必须去第二道物理网卡 `eth0` 上亲眼看机场服务器发没发回来真实的物理响应 ACK 与加密载荷才作数！',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我在 macOS 运行 `sudo tcpdump -i utun4` 抓包，屏幕死活抓不到半个字，或者干脆报错 `No such device`！',
      diagnosis: [
        '查两件极易搞错的小事：**第一，macOS 的 `utunX` 编号是每次重开关软件动态递增按顺序分出去的**（今天开着是 `utun4`，中间关一次又开启另一个 VPN 或重启客户端可能直接跳成 `utun7` 了！）。抓包前一秒务必运行 `ifconfig` 查看究竟是哪一个 `utunX` 正绑定着代理的内部地址段（如 `198.18.0.1`）再动手抓；',
        '第二，如果发现连所有 `utun` 都抓不到某一个特定应用的任何流量，别怀疑 `tcpdump` 坏了——极高概率证明**这个应用自己走了你电脑上开着的系统 HTTP 代理 (`127.0.0.1:7890`) 而不是 TUN 虚拟网卡！** 凡是通过 `127.0.0.1` 本地环回接口发进代理的流量，包在进入代理之前走在 **`lo` / `lo0`** 回环网卡上，当然在 `utun` 里一个影子也看不见！（此时抓 `sudo tcpdump -i lo0 port 7890` 一眼全看到！）',
      ],
    },
    riskAndRollback: {
      riskNote: '不要在流量极其庞大或者高并发跑着满千兆下载的生产网关服务器上长时间挂着不限包数 (`-c`) 且不写严格精准端口 `host` 过滤条件的 `tcpdump -w full.pcap` 把整块硬盘直接用几十分钟抓包文件塞爆崩溃！任何服务器抓包测试务必始终带着限制上限 `-c 50` 或 `-c 200` 及精确过滤器。',
      rollbackSteps: [
        '抓包动作本身属于完全只读旁路镜像侦听 (`libpcap`)，不修改任何防火墙兼不修改数据流转发轨迹（按下 `Ctrl+C` 终止抓包进程立即完全干净脱离无痕）。',
        '如果在抓包分析完毕确认保存导出过 `.pcapng` 文件拿去在笔记本 Wireshark 里仔细看，用完记得及时安全清理删除含有内网拓扑或真实访问历史特征的临时 `.pcap` 抓包档（兼绝对不要直接把原生态包含敏感交互数据的完整 `.pcap` 公开丢到网络论坛求教！）。',
      ],
    },
    faqs: [
      {
        q: '“我用 Windows 11 电脑遇到疑难断网，没有自带 Linux 那种简单的 `tcpdump` 命令，怎么像这样分别抓本地的 `Meta` 虚拟网卡和物理网卡比对呀？”',
        a: 'Windows 下的专业抓包神器就是极其直观强大的官方图形工具 **Wireshark**（安装包自带基于现代 **Npcap** 内核捕获驱动，支持抓 Windows 本地回环 `Npcap Loopback Adapter` 兼直接列出如 `Meta` / `sing-tun` 虚拟网卡接口！）。只需在打开 Wireshark 首页同时按住 `Ctrl` 键同时选中你的物理 `WLAN/以太网` 兼那张名为 `Meta` 或 `sing-tun` 的隧道接口点开始抓包，并在顶部显示过滤栏输入 `tls.handshake or dns` 就能一边看本地进代理、一边看物理口往机场发暗号，极其清晰！',
      },
      {
        q: '“在物理网卡 `eth0` 上看到发给机场服务器的包一直都在重传 (`TCP Retransmission`) 是怎么回事？”',
        a: '这就是最铁板钉钉的物理网络丢包死证！你的本地电脑兼本地代理软件完全尽职尽责工作正常，把封装好的数据一次次往外送出物理网口了，结果**包在半路上掉进海里了或者机场服务器因为过载/被墙丢弃没给确认回执 (`ACK`)**——赶紧直接停掉反复调试本地配置，直接打开客户端更换去另外一条不同地域入口甚至另一家备用机场立刻脱离这片黑洞海域！',
      },
    ],
    references: [
      { label: 'tcpdump & libpcap Official Manpage Reference', url: 'https://www.tcpdump.org/manpages/tcpdump.1.html' },
      { label: 'Wireshark Official Display Filter Reference (tls.handshake)', url: 'https://www.wireshark.org/docs/dfref/t/tls.html' },
    ],
    relatedSlugs: [
      'curl-write-out-and-trace-time-latency-profiling',
      'mtr-packet-loss-interpretation-false-vs-real',
      'win11-wininet-winhttp-wintun-three-layers',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-35',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-225',
    slug: 'windows-hyper-v-excluded-port-range-conflict',
    shelf: 'C6',
    title: '重启电脑后 Clash 7890 端口突然报错 `An attempt was made to access a socket`？Hyper-V 动态保留端口冲突清理',
    seoTitle: 'Windows Hyper-V占用7890端口冲突解决：netsh excludedportrange排障',
    seoDescription: '解决Windows 10/11开启Hyper-V、WSL2或Docker后重启电脑导致7890端口无法监听报错的问题，剖析WinNAT随机划走动态保留端口机制与netsh释放修复及永久避让方法。',
    primaryKeyword: 'Windows Hyper-V占用7890端口冲突解决',
    searchIntent: '高发故障 / Windows 端口',
    lead: '昨晚关机前还好端端顺畅无比的 Clash Verge / v2rayN，第二天一早打开电脑准备干活，客户端竟然当场红字弹出一段让所有人摸不着头脑的报错：**`listen tcp 127.0.0.1:7890: bind: An attempt was made to access a socket in a way forbidden by its access permissions`**！你气呼呼打开任务管理器跟 `netstat -ano` 查了一百遍 `7890` 端口——**根本没有任何别的软件在占用 7890！** 那到底是谁冷冰冰把你的门锁死了不让进？真凶正是昨晚你开启的 **WSL2 / Docker Desktop / Hyper-V**！',
    principleSummary: '微软 Windows 在启用了 **Hyper-V 虚拟化或 WSL2 / Windows 沙盒** 组件后，后台网络组件 `WinNAT` (`winnat` 服务) 每次开机都会默认向 TCP/IP 协议栈随机切走十来段、每段连续上百个的**“动态保留排除端口范围 (Excluded Port Ranges)”**留给虚拟机自己做临时转发池使用！而且极其流氓的是这些保留区范围往往随机落在 `7000–9000` 这个常见开发端口密集区，**即使这会儿没有任何一台虚拟机真正用掉 `7890`，系统也照样直接一刀把它锁死在禁用黑名单里不准任何普通用户程序绑定监听！**',
    sections: [
      {
        heading: '五秒确诊：一条 `netsh` 指令当场拿获被 Hyper-V 悄悄吞并的 `7890` 段',
        paragraphs: [
          '千万别以为是不是电脑中了木马或者杀毒软件把端口吞了白费力气重装客户端！只要在 PowerShell 或者 CMD 窗口运行系统自带网络诊断语句查看“TCP 排除端口范围列表 (`excludedportrange`)”：但凡在表里看到有一行刚好跨过了 `7890`（比如显示 `开始端口 7845 —— 结束端口 7944` 且旁边标着虚星号 `*` 管理保留），百分百破案！',
        ],
        codeBlock: {
          lang: 'powershell',
          title: '排查 Windows WinNAT/Hyper-V 保留端口吞噬 7890 兼瞬间释放与永久锁定避让命令',
          code: `# 1. 立即查看当前 Windows 操作系统已划归系统/Hyper-V 保留禁用的全部 TCP 端口区间：
netsh interface ipv4 show excludedportrange protocol=tcp

# 2. 【急救立即释放法】管理员身份 PowerShell 重启 winnat 服务（常立刻洗掉冲突保留区，随后立马打开 Clash 抢先占住）：
net stop winnat
net start winnat

# 3. 【终极永久绝育防撞车法】先趁 winnat 停着时用管理员命令把 7890 附近区间永久划给系统禁止 Hyper-V 再去抢！：
# net stop winnat
# netsh int ipv4 add excludedportrange protocol=tcp startport=7890 numberofports=10
# net start winnat`,
        },
      },
      {
        heading: '比跟 `winnat` 斗智斗勇更从容的“换位避坑”好习惯：调整动态起始高位端口或换冷门常用口',
        paragraphs: [
          '除了用 `netsh add excludedportrange`（注意：虽然名字也叫“添加排除范围”，但**由管理员主动手动提前运行 `add excludedportrange` 划定出的自定义保留记录，代表“交给其他程序预留、禁止 Windows 动态端口池与 WinNAT 自己胡乱拿去分配”——只要提前在 `winnat` 没开机占座前写进系统，就能防止它再去征用你的 `7890`！**）外，圈内老开发还有两个极其爽快绝不折腾的替代思路：',
          '**思路 1**：把你全局代理软件里的 **`mixed-port` 直接从烂大街容易落入 Windows 默认动态区间 (`1024–15000` 甚至常见 `49152–65535`) 调进极其高冷僻且避开常见保留池的专属数字（如 `17890` 或 `27890`）**，并且同步收窄 Windows 自己的动态端口起始区间 (`netsh int ipv4 set dynamicport tcp start=49152 num=16384` 让它滚回 RFC 规范的高位区间，绝不去乱抓 `7000–10000` 开发区！)！',
          '**思路 2**：干脆主要跑 **`TUN` 模式** 兼少开杂乱端口绑定依赖，即便偶尔某端口被征用也能正常保障上网不被卡死！',
        ],
      },
      {
        heading: '理解为什么昨天还好好的，唯独“今天清晨重启了一下 Windows”才忽然报错！',
        paragraphs: [
          '这个谜题一旦解开就无比合情合理：原来昨天你是**先开机顺手打开了 Clash（抢先把 `7890` 端口抓进自己进程怀抱占了座）**，随后才开启了 WSL2 或 Docker Desktop——所以 WinNAT 分配保留段的时候发现 `7890` 正在被占用只好聪明地绕开划走了别处；而今早你重启电脑后，**后台设为开机自启的 Docker / WSL / Hyper-V 抢先比你手点打开 Clash 早两秒启动完毕，`winnat` 一看 `7890` 空着，一脚踩上去划走成了保留池！** 明白这个竞争时序，只需把你常用的 `dynamicport` 起始口标准归位回 `49152` 就再也不会半夜打架！',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我在管理员 PowerShell 输入 `net stop winnat` 后接着运行 `add excludedportrange startport=7890`，结果提示“参数错误 / 拒绝访问：端口正被占用或仍在系统保留范围里”！',
      diagnosis: [
        '优先看提示到底是哪种情况：**① 如果在运行 `net stop winnat` 之后，系统里还开着另一个进程（或者已经拉起了 WSL2/Hyper-V 虚拟机、Docker Desktop 仍在后台运行）占死着动态口**，必须先彻底退出 Docker Desktop 并执行 `wsl --shutdown` 暂时停掉全部虚拟化会话，确保 `net stop winnat` 后重查 `excludedportrange` 表里 `7890` 已经不在任何带 `*` 的保留范围区间里之后，再执行添加命令并重新启动 `net start winnat`！',
        '② **注意先查一下 `netsh int ipv4 show dynamicport tcp`**：有些老 Win10/11 更新把整个动态起始端口（Start Port）直接改矮成了 **`1024`**（覆盖一万六千个常用开发端口！），只要按标准执行 `netsh int ipv4 set dynamicport tcp start=49152 num=16384` 把动态区推回正规高段后重启一遍电脑，几乎永久告别 `7890 / 8080 / 3000` 端口撞车！',
      ],
    },
    riskAndRollback: {
      riskNote: '不要在正在运行关键线上 Docker 业务容器、或者同事正连着你的 WSL2 服务调试的时候贸然执行 `net stop winnat`，停止和重启 Windows NAT 服务的那几秒钟内会中断所有正在依靠 NAT 网桥向外通讯的容器/虚机网络活动（必须先停止相关工作再操作重启）。',
      rollbackSteps: [
        '如果手动添加错了过宽大的永久 `excludedportrange`（例如手滑划走了 5000 个端口导致系统真不够端口可用），用管理员执行 `netsh int ipv4 delete excludedportrange protocol=tcp startport=7890 numberofports=10` 即可准确优雅撤除。',
        '若一时半会儿正急着用电脑没时间去重启服务或者重启系统解冲突，最敏捷一秒钟应急救火办法：**直接进 Clash 客户端常规设置面板把监听端口 `7890` 临时改成旁边没冲突的 `7891` 或 `17890` 保存生效，瞬间就能绿灯用上！**',
      ],
    },
    faqs: [
      {
        q: '“我查出来的 `excludedportrange` 输出列表最右边有一列标着 `*` 号的是什么意思，没有标 `*` 号的又是什么意思？”',
        a: '极其重要的区分标志！在 `netsh interface ipv4 show excludedportrange protocol=tcp` 的表格中，**右边带着 `*` 星号的端口段，是由微软管理员预设/系统组件强行加进去的“永久静态保留锁定区间”（重启都不会动摇）；而不带 `*` 星号、密密麻麻排在中间每块 100 个左右连号的，则是由 `Hyper-V / WinNAT` 开机随机抓取占用的“动态随机保留段”**——正是这批不带星号的家伙随手把你的 `7890` / `8080` 给框进去导致报错，停启 `winnat` 与调整 `dynamicport start=49152` 正是治它们的绝配！',
      },
      {
        q: '“听说很多新版开源客户端（例如最新版的 Clash Verge Rev）干脆把默认初始端口号改成了 `7897` 而不是原来的 `7890`，是不是也是为了躲避这个坑呀？”',
        a: '既是为了有效避让多年老旧软件互抢 `7890` 默认座次，也有助于在多软件并行切换升级测试时防止打架——不过只要你的电脑开着 `Hyper-V` 且动态端口起始位处在低区，不管 `7890` 还是 `7897` 理论上都有小概率被开机随机踩中！因此把 `dynamicport` 标准推回 `49152` 或者提前把你的常用代理端口号写进永久管理员保留段免抢占列表，才是真正治标又治本的长期工程好习惯！',
      },
    ],
    references: [
      { label: 'Microsoft Learn: Windows Default Dynamic Port Range & netsh excludedportrange', url: 'https://learn.microsoft.com/en-us/troubleshoot/windows-server/networking/default-dynamic-port-range-tcpip-chang' },
      { label: 'Mihomo Inbound Port Configuration Reference', url: 'https://wiki.metacubex.one/config/inbound/' },
    ],
    relatedSlugs: [
      'wsl2-mirrored-networking-mode-proxy-sync',
      'clash-mixed-port-vs-separate-http-socks-ports',
      'win11-wininet-winhttp-wintun-three-layers',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-36',
    updatedAt: '2026-12-10',
  },
];
