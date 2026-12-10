import type { FullArticleRecord } from '@/types/core';

export const BATCH_05_ARTICLES: FullArticleRecord[] = [
  {
    id: 'TK-101',
    slug: 'tuic-v5-quic-0rtt-and-bbr-udp-relay',
    shelf: 'C3',
    title: 'TUIC v5 深度解析：QUIC 原生多路复用、0-RTT 握手与 BBR 模式下与 Hysteria 2 的定位区分',
    seoTitle: 'TUIC v5和Hysteria 2区别对比：QUIC 0-RTT、BBR与udp_relay_mode解析',
    seoDescription: '深入对比TUIC v5与Hysteria 2在QUIC协议之上的不同工程哲学，解析TUIC v5 BBR友好拥塞控制、0-RTT快速建连以及native/quic两种UDP中继模式差异。',
    primaryKeyword: 'TUIC v5和Hysteria 2区别对比',
    searchIntent: '协议对比 / QUIC',
    lead: '在基于 QUIC/UDP 构建的高速代理协议阵营里，Hysteria 2 以暴力的 Brutal 发包算法吸粉无数，但同样站在 QUIC 肩膀上的 **TUIC v5** 却选择了截然不同的温和路线：不虚报带宽、不拼命硬抗、坚持遵循优雅的拥塞退让标准。理解这两者的设计分歧，能帮你判断自己到底需要激进冲刺还是稳重流畅。',
    principleSummary: 'TUIC v5 基于标准 QUIC 流特性最大化压榨“低耦合延迟”：它利用标准 **BBR 拥塞控制** 平滑探测信道瓶颈，消除网页并发加载的队列阻塞，同时支持 **QUIC 0-RTT** 极速热重连；面对 UDP 转发场景，它专门提供 `native`（原生 QUIC Datagram 不可靠数据报直接对应发包，避免二次队列延迟）与 `quic`（把 UDP 塞进有序可靠 QUIC Stream 防丢包）双模式切换。',
    sections: [
      {
        heading: '为什么 TUIC v5 不学 Hysteria 2 用 Brutal，而死守 BBR？',
        paragraphs: [
          'Hysteria 2 的 Brutal 需要明确填入本地物理带宽，且遇到高丢包会按 `1/(1-loss)` 倍增补发；如果在一个本身网络并不算太烂、甚至多人共享一台母鸡或专线出口的节点上跑大量 Brutal，激进超发包容易把共享缓冲区撑满引起邻居延迟剧烈飙升。',
          'TUIC v5 的设计初心恰恰是做一台“**最大限度减小代理引入的额外协议延迟，同时友好接入标准拥塞控制体系**”的轻量级极速传输工具。在中等或轻微丢包的常规专线/优质直连网络中，TUIC v5 配合内置 BBR 算法不仅首包反应极其干脆利落，也极少把家用路由器挤爆出现 Bufferbloat 卡顿。',
        ],
      },
      {
        heading: '核心差异配置：`udp_relay_mode` (native vs quic) 与 0-RTT 参数',
        paragraphs: [
          '针对需要实时低延迟的游戏联机与语音通话包，`native` 模式借助 QUIC RFC 9221 Datagram 扩展不重传过期废包，彻底消除语音卡滞拖尾；而若环境掉包略高追求数据包必达，可选 `quic` 模式利用可靠流发送。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo 中 TUIC v5 客户端标准配置模板',
          code: `- name: "Node-TUIC-v5"
  type: tuic
  server: tuic.example.com
  port: 443
  uuid: 00000000-0000-0000-0000-000000000000
  password: "strong_tuic_v5_password"
  alpn:
    - h3
  congestion-controller: bbr
  udp-relay-mode: native
  reduce-rtt: true
  request-timeout: 8000`,
        },
      },
      {
        heading: '与 Hysteria 2 的互补用法与机场落地现实',
        paragraphs: [
          '如果遇到跨太平洋深夜丢包飙到 15% 的劣质直连垃圾路线，BBR 加持下的 TUIC v5 还是会按规则自觉降速，此时跑不过满速 Brutal 的 Hysteria 2；反之在延时较低、丢包率低于 3% 的高品质香港/日本/新加坡节点或校园网受限带宽环境下，TUIC v5 启动既快又不必烦心估算调整 `up/down` 数值，体验相当清爽丝滑。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '导入 TUIC 节点配置后提示 auth failed 或卡在连接阶段没有任何流量。',
      diagnosis: [
        'TUIC v4（已彻底淘汰的老版，只用 `token`）与 TUIC v5（必须拆开 `uuid` 与 `password` 两个字段）互不兼容！检查客户端配置中是否错误沿用了 v4 旧订阅写法。',
        '确认服务端与客户端系统时钟偏差未超允许边界，并且本地防火墙或公司 Wi-Fi 没有截断目标节点的 UDP 443 端口入出通信。',
      ],
    },
    riskAndRollback: {
      riskNote: '开启 `reduce-rtt: true` (即 QUIC 0-RTT) 在理论上允许攻击者重放极短时间内的早期请求数据；虽然常规网页代理影响极低，但涉及严谨状态写入请求应依靠内层 HTTPS 自身 TLS 保障重放免疫。',
      rollbackSteps: [
        '若某些企业防火墙干扰 QUIC Datagram (`native`) 传输造成游戏断联，将 `udp-relay-mode` 切换回 `quic` 观察稳定性。',
        '当本地网络完全禁止 UDP 通行导致 TUIC 全挂时，切回同组内的 VLESS TCP 或 Trojan 备用线路恢复工作。',
      ],
    },
    faqs: [
      {
        q: '为什么现在市面上看到提供 TUIC v5 的商业机场比 Hysteria 2 少一些？',
        a: '因为早期 TUIC 原作者仓库停更转由开源社区接手维护并整合进 sing-box 与 Mihomo，而 Hysteria 2 文档齐全且在弱网拉宽带表现最具话题度，面板对接率更高；但目前主流新内核（Clash Verge / Karing / Shadowrocket）全都已经稳健内置 TUIC v5 支持。',
      },
      {
        q: 'TUIC v5 中的 `alpn` 必须填 `["h3"]` 吗？',
        a: '需严格与服务端配置保持一致。多数现代服务默认设为 `h3` 以贴合标准 HTTP/3 特征，但若服务端为了极简省略或改为特定值，客户端也必须同步对齐才能完成 QUIC TLS 握手。',
      },
    ],
    references: [
      { label: 'sing-box Official TUIC Outbound Spec', url: 'https://sing-box.sagernet.org/configuration/outbound/tuic/' },
      { label: 'Mihomo TUIC Proxy Configuration', url: 'https://wiki.metacubex.one/config/proxies/tuic/' },
    ],
    relatedSlugs: [
      'hysteria2-brutal-congestion-control-explained',
      'quic-0rtt-handshake-vs-tcp-tls-1-3-latency',
      'http3-and-quic-blocking-on-enterprise-wifi',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-16',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-102',
    slug: 'quic-0rtt-handshake-vs-tcp-tls-1-3-latency',
    shelf: 'C3',
    title: '网页秒开的延迟密码：TCP+TLS 1.3 (1-RTT) 与 QUIC (0-RTT/1-RTT) 建连耗时拆解',
    seoTitle: 'QUIC 0-RTT和TLS 1.3握手延迟对比：curl分段测试冷启动与热重连RTT',
    seoDescription: '逐跳拆解TCP三次握手叠加TLS 1.3握手的2-RTT冷启动过程，对比QUIC如何把传输层与加密层握手二合一压缩到1-RTT甚至0-RTT，附curl分段实测脚本。',
    primaryKeyword: 'QUIC 0-RTT和TLS 1.3握手延迟对比',
    searchIntent: '网络基础 / 延迟分析',
    lead: '同一台物理延迟同样是 50ms 的服务器，为什么用普通 HTTPS 页面冷启动得等大约 150ms 才吐出第一个字节，而换上 HTTP/3 QUIC 甚至连热缓存几乎刚按回车就出了响应？差别就在“到底来回跑了几趟路”——在跨海远距离场景里，省下一趟来回往返（RTT）比把服务器 CPU 再升级一代还管用。',
    principleSummary: '传统的基于 TCP 的安全传输在冷连接时必须排队完成两套独立握手：**TCP 三次握手（SYN/SYN-ACK/ACK，耗时 1 个 RTT 才准发内容） + TLS 1.3 握手（ClientHello/ServerHello，又耗费至少 1 个 RTT，即共 2-RTT 才开始送加密网页数据）**。而基于 UDP 的 **QUIC (RFC 9000)** 将传输层建连与加密层密钥交换强强合二为一：首次冷连接 `Initial` 包里即自带加密公钥协商，**1-RTT** 即可同时敲定信道与解密数据；若携带上次记忆会话票据做 **0-RTT** 重连，连这 1 趟等待都能直接砍光，第一发包内夹带加密 HTTP 请求立刻奔向服务器。',
    sections: [
      {
        heading: '把建连耗时拆给肉眼看：100ms 线路下的冷启动计算',
        paragraphs: [
          '设本机到东京或美国西雅图代理/目标服务器的物理单次往返时间（RTT）是 `120 ms`。在纯冷启动环境下：',
          '如果是老式 **TCP + TLS 1.2**：TCP 建连 120ms + TLS 1.2 密钥两轮交互 240ms = **360 ms** 后才终于发送真正的 HTTP GET；升级到 **TCP + TLS 1.3**：省掉一轮密钥确认变成 TCP 120ms + TLS 1.3 120ms = **240 ms**。而如果直接跑 **QUIC (HTTP/3) 1-RTT**：Initial 报文第一趟同时搞定连接 ID 和 TLS 1.3 握手，**120 ms** 即发出有效载荷；如果命中先前保留的票据进入 **0-RTT**，更是零额外握手延迟直接抢跑！',
        ],
      },
      {
        heading: '用 `curl --http2` vs `curl --http3` 实测分段握手延迟',
        paragraphs: [
          '借助新版 curl（内置 HTTP/3 QUIC 引擎支持，或 Cloudflare 端点配合 `--write-out`），一行命令就可以把解析耗时、TCP 建立时间与 TLS 应用协商总耗时的差额清楚量化出来。',
        ],
        codeBlock: {
          lang: 'bash',
          title: 'curl 对比 HTTP/2 (TCP+TLS) 与 HTTP/3 (QUIC) 各阶段建立时间',
          code: `# 测试标准 TCP + TLS 1.3 (HTTP/2) 分阶段毫秒耗时
curl -s -o /dev/null --http2 -w "H2 | Connect: %{time_connect}s | TLS_Done: %{time_appconnect}s | TTFB: %{time_starttransfer}s\n" https://cloudflare-quic.com/

# 测试 QUIC (HTTP/3) 建连与首包耗时（需系统 curl 编译支持 ngtcp2/quiche HTTP3）
curl -s -o /dev/null --http3-only -w "H3 | Connect: %{time_connect}s | TLS_Done: %{time_appconnect}s | TTFB: %{time_starttransfer}s\n" https://cloudflare-quic.com/`,
        },
      },
      {
        heading: '理解 0-RTT 的安全交易代偿：不可重放幂等原则',
        paragraphs: [
          '既然 0-RTT 可以不经服务端新随机数验证直接抢发加密应用数据，它就无法百分百免疫“中间恶意重放这第一帧请求”的风险（攻击者截获后复制重发给服务器，服务器在极短时间内解开无法区别是否重复提交）。因此在严格规范（RFC 8446 / 9001）下，客户端只允许在 0-RTT 首包里携带无副作用的只读 `GET` 等幂等查询（或机场节点中仅仅携带隧道认证头等待建立代理信道），绝不可用 0-RTT 直接放行“银行转账 POST 提交”。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '终端里执行 curl --http3 报错 option --http3-only: is unknown。',
      diagnosis: [
        '许多 Linux 发行版源（如旧版 Ubuntu）或 Windows 自带系统 `curl.exe` 尚未集成 QUIC 库支持。可通过 `curl --version` 查看 Features 列是否包含 `HTTP3`。',
        '若需实验实测，可安装支持 HTTP/3 的新版 Homebrew curl、Docker 静态 curl-impersonate 镜像，或直接在桌面 Chrome 开发者工具 → Network 面板开启 `Protocol` 列观察 `h3` 标记的请求 `Initial connection` 时间。',
      ],
    },
    riskAndRollback: {
      riskNote: '若某些企业出口路由器或地区网关存在严厉的 UDP 丢包策略，虽然 QUIC 在理想下省出了 1 个 RTT，但反复丢包等待超时降级回退 TCP (`Happy Eyeballs`) 的几百毫秒卡顿甚至会比老老实实走 TCP 更慢。',
      rollbackSteps: [
        '遇到局部企业 Wi-Fi 拦截 UDP 导致网页总是转圈半天突然快起来（Happy Eyeballs 超时切回），直接在浏览器或代理规则中禁用 HTTP/3 测试是否立刻变跟手。',
        '代理客户端内将 `0-RTT / reduce-rtt` 相关设置恢复为关闭，排查个别老旧服务端不兼容票据导致的握手重置错误。',
      ],
    },
    faqs: [
      {
        q: '为什么我走着机场开启代理后，浏览器显示还是用 HTTP/2 连外部网站多，而不走 HTTP/3？',
        a: '原因有两方面：首先如果你的客户端和电脑使用的是经典基于 TCP 的 HTTP 系统代理接口，浏览器根本不知道外部能通 QUIC；哪怕走 TUN 接管了全局 UDP，只要代理客户端/机场网关或目标站未开启/丢弃 UDP 443，现代浏览器都会聪明地回落到 HTTP/2 保证稳定不断连。',
      },
      {
        q: '既然 TCP 需要 2 个 RTT，那开启 TLS 会话恢复（Session Resumption）能缩短一点吗？',
        a: '能！TLS 1.3 配合 TCP 本身在正常情况下就已经只要 1-RTT 加密协商（即一共 2-RTT）；如果启用了 TCP Fast Open (TFO) 再加 TLS 1.3 0-RTT PSK，理论上连 TCP 都能压缩，但现实公网大量老路由器直接拦截 TFO 导致极难普及。',
      },
    ],
    references: [
      { label: 'IETF RFC 9000: QUIC Transport Protocol', url: 'https://datatracker.ietf.org/doc/html/rfc9000' },
      { label: 'curl HTTP/3 & QUIC Documentation', url: 'https://curl.se/docs/http3.html' },
    ],
    relatedSlugs: [
      'tuic-v5-quic-0rtt-and-bbr-udp-relay',
      'tls-session-resumption-and-0rtt-ticket-risks',
      'browser-ech-http3-bypassing-system-proxy-audit',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'shandianshu'],
    diagramId: 'TK-SVG-16',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-103',
    slug: 'utls-clienthello-fingerprint-mimicry-explained',
    shelf: 'C3',
    title: '为什么 Go 原生 TLS 握手一秒就被认出？uTLS 浏览器 `ClientHello` 指纹伪装原理全解',
    seoTitle: 'uTLS浏览器TLS指纹伪装原理：JA3/JA4指纹与client-fingerprint选择指南',
    seoDescription: '深入解释Go标准库TLS握手特征如何暴露代理身份，拆解ClientHello中的Cipher Suites、Extensions顺序、GREASE机制与JA3/JA4指纹提取原理，给出uTLS伪装选型规则。',
    primaryKeyword: 'uTLS浏览器TLS指纹伪装原理',
    searchIntent: '协议底层 / 指纹对抗',
    lead: '很多人买了一台没人用过的新 IP 小鸡、自己申请了货真价实的正规 Let\'s Encrypt TLS 域名证书、后面也挂了正经静态网站，以为万无一失——结果代理刚连上没两天 IP 就莫名被阻断。其实对方根本不用费劲去猜你证书假不假，仅看你代理软件建立连接第一句发出去的 **TLS ClientHello 明文指纹**，一眼就看出敲门的不是普通 Chrome 浏览器，而是 Go 语言写的自动化代理程序。',
    principleSummary: '尽管 TLS 加密了后续应用流量，但连接最初发起的第一声问候 **`ClientHello`** 是完全明文发送的！不同客户端网络库（Go `crypto/tls`、OpenSSL、BoringSSL/Chrome、Apple Safari）支持的密码套件顺序、扩展列表 (`Extensions`)、压缩方法、椭圆曲线与专属随机占坑 **GREASE** 值各不相同。对这组明文参数计算哈希就得到了著名的 **JA3 / JA4 指纹**。Go 原生库的指纹在正常日常网页用户占比几乎为零，简直是全网最显眼的靶子；**`uTLS`** 通过魔改底层结构体直接按字节精准复刻真实 Chrome、Firefox、Safari 乃至 iOS 系统的 `ClientHello` 序列，让审查设备分不清敲门的是代理客户端还是真实浏览器。',
    sections: [
      {
        heading: 'JA3 与新一代 JA4 指纹都“偷看”了 ClientHello 里的什么信息',
        paragraphs: [
          '当你在电脑上点开任何一条 HTTPS 链接，内核第一包发送约 500 字节明文 `ClientHello`。早期的 **JA3** 会把其中的 TLS 版本、支持的加密算法码表、所有扩展编号以及椭圆曲线格式按短横线拼在一起做一次 MD5 算术哈希。比如 Go 1.22 默认标准库算出来永远是一条固定单调的指纹，在互联网常规浏览器流水线上极其突兀。',
          '后来很多语言开始故意打乱 Extensions 顺序试图绕过死板的 JA3，结果催生出了更强悍的新标准 **JA4**：它聪明地把密码套件列表与扩展列表重新按字母数字**排序后再提取关键特征（比如看 ALPN 第一项、前几项扩展及是否支持签名算法特征）**，打乱顺序也不管用。因此唯一靠谱的长久之道是老老实实使用实时跟着主流 Chrome / Safari 更新的真浏览器指纹模板（如 `chrome` / `ios`）。',
        ],
        bullets: [
          'Chrome 浏览器每包 ClientHello 都会故意往密码套件和扩展槽位里随机填几组毫无实际用处的 **GREASE** 无效码（防止服务器代码写死僵化），Go 原生库根本不会自己随手塞 GREASE。',
          'uTLS 不仅复刻这些码表与 GREASE 机制，还同时精确调整 TLS 扩展里的 `key_share` 和 `compress_certificate` 算法种类，实现高度一致性伪装。',
        ],
      },
      {
        heading: '核对客户端支持清单与测试当前软件实际吐出的 TLS 指纹',
        paragraphs: [
          '在 Mihomo、sing-box 或 Xray 配置中，这一项通常对应 `client-fingerprint` 或 `utls.fingerprint`。尽量保持跟你的**物理真实平台习惯接近**（如在 Windows/macOS 桌面常用 `chrome`，在 iPhone/iPad 小火箭场景选 `ios` 或 `safari`），或选跟随节点推荐的 `randomized`（仅在纯随机不固定时使用，注意部分商业防火墙更警惕极罕见全随机组合，稳定首选 `chrome`）。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: '在 Mihomo 与 sing-box 中设置 uTLS 指纹并与真实指纹对比命令',
          code: `# 1. Mihomo 全局或单节点启用真实 Chrome 指纹伪装
global-client-fingerprint: chrome

# 2. sing-box JSON TLS 节点段写法：
# "tls": {
#   "enabled": true,
#   "utls": { "enabled": true, "fingerprint": "chrome" }
# }

# 3. 验证本地终端或代理连出的真实 JA3 / JA4 指纹（可查测试接口观察一致性）：
curl -fsS https://tls.browserleaks.com/json | head -n 20`,
        },
      },
      {
        heading: '切忌指望“随便选个冷门指纹”反而自曝行踪',
        paragraphs: [
          '不要把所有配置统一写成极其古怪罕见的 `qq`、`360` 甚至过期多年老旧 `edge_85` 版本标签。想象一下一个半夜连往境外机器的 Linux 进程或者某台服务器，发出的指纹居然是一台几年前的旧版本浏览器，而且跟内层宣称的 HTTP User-Agent 矛盾，这种在人群统计学极边缘的小众标签反而更容易被异常检测器拎出来重点关照。永远选市场占有率绝对霸主 `chrome` 或对应平台的原生 `firefox` / `safari` / `ios`。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '配置完 uTLS fingerprint: chrome 之后，少数极老旧的机场自签后台或者 Nginx 老版本反而握手报错连接重置。',
      diagnosis: [
        '排查极老旧服务端 OpenSSL 版本（如不支持 Chrome 现行默认 `compress_certificate` brotli 压缩扩展或不支持 X25519MLKEM768 新扩展的远古设备）。',
        '若是使用 `randomized` 指纹随机出错，立即将其固定修改回明确稳定值 `chrome` 或 `firefox` 并升级客户端内置 uTLS 库到最新版本。',
      ],
    },
    riskAndRollback: {
      riskNote: '只配置了 `uTLS` 假装 Chrome 外观，却把连接发给了根本不抗主动探测、使用弱密码或明文返回 400 的裸 Nginx 漏洞老服务器，一旦审查端回访探查立刻暴露，不可本末倒置仅靠 uTLS 替代强协议（Reality/Vision/AnyTLS）。',
      rollbackSteps: [
        '如果在某家旧机场导入节点后发现加了全局 `global-client-fingerprint: chrome` 反而全部报 TLS 错误，移除该全局强制覆盖开关让各节点回归原始下发属性。',
        '保留一份默认非特定指纹（留空由核心决定）的备用配置验证是服务端 TLS 版本过旧还是 uTLS 库兼容问题。',
      ],
    },
    faqs: [
      {
        q: '我的节点用的是 Shadowsocks 或 Hysteria 2，配置里面的 `client-fingerprint` 还有效吗？',
        a: 'Shadowsocks 自身根本不用 TLS 握手（除非你外层套了 ShadowTLS），写了通常不生效；Hysteria 2 基于 QUIC 原生 TLS 1.3，其本身使用 QUIC 特定库栈（部分客户端不支持或无需用传统 TCP 版 uTLS Chrome 模板套用，避免混淆结构报错）。uTLS 主要在走 TCP+TLS、Reality、WS+TLS、gRPC+TLS 及 Trojan 时起到核心防识别作用。',
      },
      {
        q: '选 `random` 随机指纹不是更让对手摸不清吗？为什么大家都推荐固定选 `chrome`？',
        a: '真实物理世界上网的主力人口 70% 以上都长得像标准 Chrome 浏览器——藏在茫茫大海的“正常绝大多数人群”中远比变成一万条每条都长得谁也不像的“怪物随机指纹”要安全隐蔽得多！',
      },
    ],
    references: [
      { label: 'uTLS Official Repository (refraction-networking/utls)', url: 'https://github.com/refraction-networking/utls' },
      { label: 'Mihomo Client Fingerprint Docs', url: 'https://wiki.metacubex.one/config/general/#global-client-fingerprint' },
    ],
    relatedSlugs: [
      'vless-reality-handshake-and-dest-selection-rules',
      'server-cipher-negotiation-and-post-quantum-x25519',
      'ech-encrypted-client-hello-and-sni-privacy',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-13',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-104',
    slug: 'ech-encrypted-client-hello-and-sni-privacy',
    shelf: 'C3',
    title: 'ECH (Encrypted Client Hello) 来了之后：SNI 加密与代理软件、CDN 兼容现状实测',
    seoTitle: 'ECH加密SNI原理与代理兼容性：DNS TYPE65 HTTPS记录查询与排障',
    seoDescription: '深入解读Encrypted Client Hello (ECH)如何利用DNS HTTPS记录加密隐藏TLS握手中的明文SNI，分析现阶段代理客户端开ECH的坑与dig查询验证步骤。',
    primaryKeyword: 'ECH加密SNI原理与代理兼容性',
    searchIntent: '前沿标准 / 隐私加密',
    lead: '哪怕你在浏览器开着最先进的 TLS 1.3，哪怕你用着 DoH 加密 DNS，但在真正发起连接的毫秒瞬间，TLS `ClientHello` 里依然有一行极其扎眼的明文字段裸奔在公网上——**SNI（Server Name Indication，服务器名称指示）**，它赤裸裸写着你要访问 `openai.com` 还是别的什么域名。直到 **ECH（Encrypted Client Hello）** 正式定稿普及，这块最后的裸奔拼图才迎来封堵。',
    principleSummary: '传统的 TLS 握手必须在加密频道建成前告诉服务器“我找哪个域名（SNI）”以便服务器拿出对应证书，所以 SNI 只能明文发送。**ECH** 采用双层信封机制解决这个先有鸡还是先有蛋的悖论：支持 ECH 的域名（如托管在 Cloudflare 的站点）会提前把一组公钥配置写入 DNS 的 **TYPE 65 (`HTTPS`) 记录**中；浏览器先用 DoH 安全查到这把公钥，然后将包含真实目的域名的 `ClientHelloInner` 彻底加密塞进载荷，在最外层明文信封 `ClientHelloOuter` 里只填一个无害的公共 CDN 外壳域名（如 `cloudflare-ech.com`）。中间件与拦截设备只能看到外层外壳域名，彻底盲视真正访问目标。',
    sections: [
      {
        heading: '为什么 ECH 高度依赖加密 DNS 与前置 CDN 共同配合',
        paragraphs: [
          '如果 DNS 本身被污染或运营商剥离了 `TYPE 65 HTTPS` 记录（传统 UDP 53 明文查 DNS 极易被拦截抹去 ECH 配置公钥），客户端拿不到公钥只能退回普通明文 SNI。因此现代浏览器（Chrome / Firefox）只有在检测到**安全加密 DNS（DoH / DoT）正常工作并返回了携带 `ech=...` Base64 公钥块的 HTTPS 记录**时，才会触发真 ECH 握手。',
          '而且 ECH 必须有提供“前沿剥壳代收网关（Client-Facing Server）”的托管架构才能完成：边缘路由器（如 Cloudflare 边缘节点）收到包后用公钥解开外皮，再路由到背后真实站点。个人单一小主机单点如果不配网关转发，极难独自完整演进这套机制。',
        ],
      },
      {
        heading: '命令行用 dig 检验站点是否已经支持 ECH 公钥下发',
        paragraphs: [
          '想知道某个网站或你挂在 Cloudflare 上的备用域名是否已正常推送 ECH 配置，不需要靠猜，一条标准 `dig` 查询 `HTTPS` 资源记录就能看到是否存在 `ech=` 参数字段。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '查询域名 TYPE 65 HTTPS 记录与 ECH 公钥负载验证命令',
          code: `# 查询支持 ECH 的代表域名 HTTPS (TYPE65) DNS 记录
dig +short HTTPS crypto.cloudflare.com @1.1.1.1

# 预期正常返回中应包含类似字段：
# 1 . alpn="h3,h2" ipv4hint=... ech="AEX+DQBB..."`,
        },
      },
      {
        heading: '代理环境下为什么经常出现“ECH 导致部分规则失效或反被干扰”？',
        paragraphs: [
          '听起来 ECH 很美，但一放到「国内本地客户端 + 机场分流」实战里却存在隐秘冲突：**一旦外部明文 SNI 变成了 Cloudflare 统一外壳，本地依靠 TLS SNI 嗅探（Sniffer）复原域名的代理规则就会以为你在访问 `cloudflare-ech.com` 而失效**（除非靠提前接管的 Fake-IP DNS 记住了真实域名）！此外，部分极严的网络防火墙直接针对包含 ECH 扩展标记或者访问通用公共 ECH 壳域名的直连请求实施一刀切丢包。所以在自己使用机场代理隧道时，外网流量本身已经全盘走机场密道出去了，一般无需强行去折腾直连 ECH 绕过，反而应注意浏览器里的 ECH 与代理 DNS 劫持之间别产生规则错乱。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '在配置了个人域名自建代理或开启了浏览器安全 DNS 后，部分托管在 Cloudflare 的站点忽然死活握手超时。',
      diagnosis: [
        '使用带完整抓包诊断或 `curl -v` 检查目标网站是否正尝试协商 ECH（外层 SNI 变成了 `cloudflare-ech.com`），而你当前环境又试图用基于直连伪装或直连抢跑连接该站，遭到线路精准阻断。',
        '在本地代理中开启准确的 DNS 接管（确保代理规则内目标域不走本地直连，直接进加密隧道），或若为自建 CDN 节点可在服务端控制台临时检查/关闭 ECH 调试兼容性。',
      ],
    },
    riskAndRollback: {
      riskNote: '若在开启了本地透明代理网关的路由上却忘了关闭浏览器自带的独立加密 DoH，浏览器自己私下拿了 ECH 公钥跳过路由器 DNS 缓存后直连外网，会导致分流系统把原本该进机场节点的连接丢给国内直连网卡撞墙。',
      rollbackSteps: [
        '检查代理设置，在确保由代理客户端统一管理 DoH 与分流时，关闭浏览器内部的“使用安全 DNS (DoH)”避免抢跑绕过分流表。',
        '若自建服务器启用 sing-box ECH 配置后出现部分老版本软件解析异常，暂时关闭 `ech.enabled` 回归传统 TLS SNI 兼容模式。',
      ],
    },
    faqs: [
      {
        q: 'ECH 普及之后，是不是以后再也不需要机场和代理协议了，直接开着 Chrome 就能穿透？',
        a: '绝对不要产生这种错觉。ECH 隐藏了访问的具体域名，但它**必须依赖未被封锁的外层载体 IP（例如能稳定连上的公共 CDN Edge IP）**以及不被干扰的 DoH；一旦地区防火墙直接封锁或限速整个境外托管 IP 段或拦截包含 ECH 扩展特征的直连握手包，不靠加密代理中转隧道依旧寸步难行。',
      },
      {
        q: 'sing-box 和 Mihomo 支持我在自己代理端配置中开启 ECH 吗？',
        a: 'sing-box 与新版 Mihomo 均已加入了底层 ECH 客户端支持（甚至支持自建服务端配好 ECH 密钥后下发），可用于在特定合规自建中转端加密外层真实 SNI，但在商业机场大规模直接实用还非常少见，日常以机场主流隧道为主即可。',
      },
    ],
    references: [
      { label: 'Cloudflare Announcing Encrypted Client Hello (ECH) Guide', url: 'https://developers.cloudflare.com/ssl/edge-certificates/ech/' },
      { label: 'sing-box ECH TLS Outbound Configuration Docs', url: 'https://sing-box.sagernet.org/configuration/shared/tls/#ech' },
    ],
    relatedSlugs: [
      'browser-ech-http3-bypassing-system-proxy-audit',
      'utls-clienthello-fingerprint-mimicry-explained',
      'clash-sniffer-tls-sni-and-http-host-domain-recovery',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'langwang'],
    diagramId: 'TK-SVG-13',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-105',
    slug: 'udp-nat-mapping-and-full-cone-for-gaming',
    shelf: 'C3',
    title: '游戏联机 NAT 类型变严格？解释 Full Cone (NAT1) 与 Symmetric NAT 在代理链路的穿透差异',
    seoTitle: '梯子Full Cone NAT1游戏联机设置：UDP NAT映射与Switch/PS5/语音穿透',
    seoDescription: '解析代理节点下主机联机显示NAT Type D/Strict的原因，彻底讲清Endpoint-Independent Mapping (Full Cone NAT1)与Symmetric NAT的区别及开启udp转发条件。',
    primaryKeyword: '梯子Full Cone NAT1游戏联机设置',
    searchIntent: '游戏网络 / UDP 代理',
    lead: '给家里的 Nintendo Switch 或 PlayStation 5 接上旁路由代理后，商店买游戏总算不转圈了，可刚点开《喷射战士》或《怪猎》联机测试却看到刺眼的 **NAT Type: D / Strict**，匹配半天进不去别人房间——这往往不是带宽不够，而是因为你的代理软件、机场节点或外层服务器把标准的全锥形映射给“缩紧”成了最苛刻的对称型 NAT。',
    principleSummary: '游戏 P2P 联机需要外部陌生玩家的 UDP 语音/坐标数据包反向打洞敲你的门。在 RFC 4787 规范下，如果出口代理服务器与本地内核做到 **Endpoint-Independent Mapping（俗称 Full Cone / NAT1，或开放 A/B 级）**：只要你从本地端口 `5000` 向任意一个外网 STUN 服务器打过一次洞拿到了公网分配端口 `60000`，此后全宇宙任何其他游戏好友的 IP 都能向那个 `60000` 端口发包并原路转回你内网主机。相反，若任意一跳退化为 **Symmetric NAT（对称 NAT / NAT4）**，每换一个通信对象 IP 就会强行重分配新外网端口，彻底断绝 P2P 联机互连。',
    sections: [
      {
        heading: '全链路木桶效应：只要有一层不支持 Full Cone，游戏就是严格 D 级',
        paragraphs: [
          '一条主机经过代理联机的完整链条跨越四道关口：`主机设备 → 本地路由器/代理客户端 (如 OpenClash / HomeProxy) → 机场中转节点 → 最终落地机公网防火墙`。这四个环节中只要有一环没有完整启用或支持 Endpoint-Independent Mapping（例如机场用的旧版内核限制了 UDP 映射、某协议强行转成 TCP 回送、或者你在本地代理配置中漏开了 `udp: true` 甚至开了严格对称策略），最终给主机端呈现的就是残废 NAT Type D / C。',
          '部分老牌纯网页加速机场在设计之初会主动弱化或限制机场入口上的长时 UDP 会话数（防止海量 P2P BT 下载滥用消耗节点端口），导致只适合看 4K 和写代码而不适合强依赖 NAT A 级的纯联机大作。',
        ],
      },
      {
        heading: '利用 STUN 协议核验与 Clash / sing-box 全锥形参数配置',
        paragraphs: [
          '除了在代理节点参数中确认携带 `udp: true` 之外，还要确认 Mihomo 与 sing-box 的路由表及路由器系统内核（如 OpenWrt 启用 Full Cone NAT 支持）别把来自陌生外部对手 IP 的回包挡在半路。可以用标准的 STUN 测试工具检验代理出口真实返回属性。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: '确保代理客户端放行全双工 UDP 及 STUN 验证思路',
          code: `# 1. Mihomo 节点及全局确保开启 UDP 转发，避免丢失游戏数据包
proxies:
  - name: "Gaming-FullCone-Node"
    type: ss
    server: jp.example.com
    port: 443
    cipher: 2022-blake3-aes-128-gcm
    password: "key"
    udp: true

# 2. TUN 模式必须保障开启完整 UDP 拦截：
tun:
  enable: true
  stack: system # 或 mixed
  dns-hijack:
    - any:53

# 3. 命令行测试方法提示（配合代理网卡）：
# 使用开源 stunclient 工具指向 stun.cloudflare.com:3478 检测 Mapping behavior`,
        },
      },
      {
        heading: '机场普通梯子与专门游戏加速器的定位区分',
        paragraphs: [
          '必须实话实说：就算把普通商用机场和家里路由调成了完美的 NAT Type A/B，遇到高竞技对抗游戏（如 CS2、Apex、COD 等 FPS）也依然比不上专门的网游加速器稳定。因为商业综合机场设计偏向大流量网页流媒体和抗封锁加密，多跳加解密和晚高峰共享带宽的抖动依然高于裸跑专职游戏节点；**代理梯子最适合解决 Switch/PS5/Xbox 商店下载、跨区验证、轻度联机以及主机固件更新**，重度竞技网游建议各司其职、直连放行或上专门游戏隧道。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '打开游戏主机网络测速提示获得 IP 与正常联网，但「NAT 类型测试失败」或直接变成 F（无任何 UDP 连通性）。',
      diagnosis: [
        '优先排查机场节点本身是不是在订阅下发配置里直接写着 `udp: false`，或者机场当前所选线路干脆在服务器防火墙禁用了所有除 DNS 外的 UDP 转发。',
        '如果是通过 OpenWrt 旁路由转发游戏机，确认已正确放行主机静态 IP 经由路由 TUN/TProxy 接管全部非局域网 UDP 流量（不能只拦截 TCP 端口）。',
      ],
    },
    riskAndRollback: {
      riskNote: '若为了追求主机游戏极度宽松的 NAT 类型而在家庭主路由器上贸然开启无边界的 UPnP 加 DMZ 全端口暴露给公网，同时又没有隔离开内网设备，将使局域网主机极易面临来自公网侧的主动扫描风险。',
      rollbackSteps: [
        '如果调整路由器防火墙 Full Cone 模组导致普通局域网宽带卡死或内网互访中断，关闭高级 NAT 模块，还原默认对称网关规则即可。',
        '将游戏主机单独设置进旁路由自定义白名单策略组测试，以免影响家里其他办公电脑正常连接公司 VPN。',
      ],
    },
    faqs: [
      {
        q: '我的节点用的是 VLESS Reality 或者 Trojan，它们支持 Full Cone NAT1 吗？',
        a: '主流协议本身（如 SS-2022、Trojan、VLESS、Hysteria 2）在协议规范与现代 Mihomo/sing-box/Xray 内核实现上都**已支持 Endpoint-Independent Mapping (NAT1)** 特性；能不能跑出 NAT A/B，取决于你的节点服务商后端是否开启以及路由前端防火墙是否拦截反向回流 UDP。',
      },
      {
        q: '为什么同一家机场，昨晚测试还显示 NAT Type B，今天变成 Type D 了？',
        a: '大概率是自动测速策略组切换到了另外一台不同后端架构的中转机（或者昨晚某节点刚好直通而新节点套了严格对称策略的二级落地负载均衡），手动固定一个确定支持完好 UDP 的特定节点往往能立即恢复。',
      },
    ],
    references: [
      { label: 'IETF RFC 4787: NAT Behavioral Requirements for Unicast UDP', url: 'https://datatracker.ietf.org/doc/html/rfc4787' },
      { label: 'Mihomo Proxies UDP Configuration', url: 'https://wiki.metacubex.one/config/proxies/' },
    ],
    relatedSlugs: [
      'gaming-console-ps5-switch-xbox-router-proxy',
      'telegram-desktop-mtproto-vs-socks5-local-proxy',
      'udp-over-tcp-uot-for-restricted-tcp-tunnels',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'feiv'],
    diagramId: 'TK-SVG-17',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-106',
    slug: 'http-h2-vs-ws-vs-tcp-raw-overhead-benchmark',
    shelf: 'C3',
    title: '同为专线入口，裸 TCP、WebSocket 与 HTTP/2 传输层封装开销到底差多少？',
    seoTitle: '代理协议裸TCP和WebSocket性能差距：IPLC专线封装开销与有效载荷比计算',
    seoDescription: '定量计算裸TCP、WebSocket与HTTP/2 (gRPC)在IEPL/IPLC专线下的包头额外字节开销(Payload Efficiency)、掩码算力差异及对真实千兆吞吐的影响。',
    primaryKeyword: '代理协议裸TCP和WebSocket性能差距',
    searchIntent: '性能基准 / 传输对比',
    lead: '看机场节点列表的时候，经常发现同一家机场的香港 IEPL 专线里既有直接走裸 TCP 的 Trojan/SS-2022 节点，也有带 `-WS` 或 `-gRPC` 后缀的同机房节点。不少人随手瞎点着连，或者疑惑“反正底层都是一模一样那条专线，跑 WebSocket 和直接裸 TCP 到底会不会白白耗流量、拉慢速度？”',
    principleSummary: '在同等底层的 IEPL/IPLC 物理专线隧道里，每加一层应用传输封装（比如从裸 TCP 套进 WebSocket 帧，或塞进 HTTP/2 帧头），每一个数据包都要付出两笔隐形成本：**字节有效载荷率损耗（Overhead Bytes）** 和 **CPU 打包解包算力**。例如 WebSocket 按照 RFC 6455 标准规定，客户端发往服务端的所有数据帧都**必须强制按 4 字节 Mask 掩码逐字节异或混淆**——虽然单核现代电脑几乎无感，但在百元老路由或万并发网关服务器上累加起来就形成了实打实的吞吐天花板差距。',
    sections: [
      {
        heading: '量化拆解三大传输容器每帧“偷走”的带宽比',
        paragraphs: [
          '以一个典型的 `1400 字节` 净应用数据（Payload）为例计算各层的封装膨胀代价：',
          '**1. 裸 TCP 承载（如 Trojan / SS-2022 / VLESS-TCP）：** 几乎零额外封装头（除了首包握手鉴权头之外，后续成千上万个数据包全都是纯粹对齐底层的净加密字节流），有效载荷传输效率接近 **~100%**（除常规 TCP/IP 40 字节固有人人皆有之外，无多余应用帧头）。',
          '**2. WebSocket (RFC 6455) 容器：** 在 TCP 握手外需要先发一次约 200–400 字节的明文 HTTP Upgrade 请求握手多吃 1 个 RTT；进入稳定长传期后，每一个 WS Data Frame 额外附上 `2 到 10 字节` 头部（上行客户端还硬性附加 `4 字节 Masking Key` 并将整个负载按字节循环 XOR 异或），实际载荷利用率大约 **99% 左右**，但大量小碎片包连续传输加上高并发掩码计算会耗掉更多边缘服务器 CPU。',
          '**3. HTTP/2 (gRPC) 容器：** 每个独立小块要带上 9 字节固定 HTTP/2 Data Frame Header（再加上最初一次静态/HPACK 头压缩初始化约 50–100 字节），而且单条 TCP 连接跑多个并发小流遇到一次公网细微抖动就能拖住全员陷入队列停滞，适合过反代与网关兼容性，绝对算不上追求纯高速专线的最佳载体。',
        ],
      },
      {
        heading: '各传输协议封装帧头计算对照表验证脚本',
        paragraphs: [
          '我们可以用一段清晰的 Node 计算表还原在高频极小交互包（比如 SSH 敲命令、游戏高频小包每帧仅 128 字节）与常规大文件块（1400 字节）下，各层传输容器实际额外吞噬的字节比率。',
        ],
        codeBlock: {
          lang: 'javascript',
          title: '各传输容器有效载荷率 (Payload Efficiency) 计算验证模型',
          code: `const payloads = [128, 1400]; // 小包交互帧 vs 大文件满MTU帧
for (const size of payloads) {
  const rawTcpOverhead = 0;         // 裸流式零应用帧头
  const wsClientOverhead = 8;       // 2~4字节Frame头 + 4字节MaskKey(约6~8B)
  const h2DataFrameOverhead = 9;    // 固定9字节 HTTP/2 DATA Frame Header
  console.log({
    payloadBytes: size,
    rawEfficiencyPct: ((size / (size + rawTcpOverhead)) * 100).toFixed(2),
    wsEfficiencyPct: ((size / (size + wsClientOverhead)) * 100).toFixed(2),
    h2EfficiencyPct: ((size / (size + h2DataFrameOverhead)) * 100).toFixed(2),
  });
}`,
        },
      },
      {
        heading: '总结专线环境选节点实操策略',
        paragraphs: [
          '结论极其干脆：只要你在一家靠谱的 IEPL/IPLC 专线机场同时见到了直接裸 TCP 类节点（比如 SS-2022、Trojan TCP、VLESS TCP）与强行套了 WS 或 gRPC 的同位置节点，**在能正常直通连接的前提下无脑优先选前者裸容器通道**！省掉了建连时的额外 RTT 握手，免去 WebSocket 的 Masking 循环运算和无意义的帧切分开销；只在遇到企业苛刻网关只许走标准 HTTP 反代过桥时，再去启用 WS 或 HTTP/2 兜底。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '在专线机场测速，同样的日本 1x 节点，选 WS 版跑满速 CPU 比裸 Trojan/SS 高出近一倍。',
      diagnosis: [
        '打开终端观察代理客户端在测速时的 CPU 占用情况；若在老旧单核软路由或低功耗设备中，WebSocket 上行客户端强制 Mask 异或运算叠加 WS 帧拆封确实可吃掉显著算力。',
        '切至机场同地区的原生裸 TCP 协议（如 SS / Trojan），并同时核实机场面板是否存在对旧 WS 兼容节点额外设置限速的策略差异。',
      ],
    },
    riskAndRollback: {
      riskNote: '如果在直连裸奔公网 VPS 上（没有经过任何正规 IPLC 专线入站）为了贪图这几个百分点效率而直接撤掉外层规范 TLS/WS 保护去跑无伪装普通明文头协议，极易遭遇运营商端口封禁导致全盘不通。',
      rollbackSteps: [
        '若发现自己所在的公司内网仅允许特定透明 Web 反代端口，发现裸 TCP 节点全部握手卡死时，一键切回机场提供的 WS + TLS 443 节点保活连通。',
        '保留不同传输层协议的独立策略备份分组（如主力裸流 + 备用 WS 组），随时应对局部网络波动。',
      ],
    },
    faqs: [
      {
        q: '为什么 WebSocket 标准非要画蛇添足强迫客户端给所有发送的数据包加上 Mask 掩码异或一下？',
        a: 'RFC 6455 设计初衷不是为了加密防窃听，而是为了防止极少部分早期有 Bug 的“老旧透明 HTTP 缓存代理服务器”错误把 WebSocket 载荷流当成了常规 HTTP 缓存响应（即防缓存投毒攻击），所以硬性要求客户端用随机 4 字节 Mask 搅乱流内容——而走 HTTPS TLS 隧道内部的代理其实完全没必要承受这个无谓异或算力成本。',
      },
      {
        q: '既然裸 TCP 最快，为什么过去前几年满世界都在搭建 VMess + WS？',
        a: '因为 VMess+WS 可以把后端端口藏在常规 Nginx 网站网页目录后面共用 443 端口并直接上车 Cloudflare 等免费公网 CDN 急救防断流，这是特殊直连抢救时代的产物；一旦有了现代 Reality 或商业专线架构，WS 已非日常首选主力。',
      },
    ],
    references: [
      { label: 'IETF RFC 6455: The WebSocket Protocol (Client-to-Server Masking)', url: 'https://datatracker.ietf.org/doc/html/rfc6455#section-5.3' },
      { label: 'IETF RFC 9113: HTTP/2 Frame Format', url: 'https://datatracker.ietf.org/doc/html/rfc9113#section-4' },
    ],
    relatedSlugs: [
      'grpc-vs-ws-vs-xhttp-cdn-transport-comparison',
      'trojan-protocol-simplicity-and-hardware-efficiency',
      'tls-alpn-http2-multiplexing-head-of-line-blocking',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-14',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-107',
    slug: 'naiveproxy-chrome-network-stack-anti-dpi',
    shelf: 'C3',
    title: 'NaiveProxy 为何被称为抗审查天花板？直接复用 Chrome Chromium 网络栈的代价与适用边界',
    seoTitle: 'NaiveProxy为什么抗封锁但机场少用：Chrome网络栈原理与sing-box配置',
    seoDescription: '客观分析NaiveProxy直接调用Chromium浏览器原生HTTP/2与HTTP/3网络栈实现极致TLS及流量特征伪装的原理，剖析其体积庞大与商用面板适配少导致机场稀缺的真实原因。',
    primaryKeyword: 'NaiveProxy为什么抗封锁但机场少用',
    searchIntent: '前沿协议 / 抗审查架构',
    lead: '不管是 uTLS 拼命去模仿浏览器握手字母表，还是 Padding 费尽心机去塞随机填充字节，说到底它们都只是在“尽力假装自己像 Chrome”。而网络抗封锁领域有个硬核思路直接摊牌不装了——**NaiveProxy 干脆直接把真正 Google Chrome 底层开源出来的 Chromium 网络栈（libcronet）搬过来自己用！** 这也是为什么至今它依然被称作抗深度流检测的天花板之一，但你翻遍主流机场列表却几乎见不到它的踪影。',
    principleSummary: '传统的代理软件不论再精巧，一旦进入拥塞控制节拍、HTTP/2 Window Update 帧发送策略、流量填充分帧间隔以及 TLS 栈实现细节上，仍是用 Go 或 C++ 自写的一套轮子，高阶机器学习流量分析模型总有办法寻找微妙破绽。**NaiveProxy** 跳过一切模仿：它的客户端本质就是一个裁剪掉图像显示渲染页面的正统 Chrome 网络进程！每次建立代理通道就是一次 100% 原汁原味、连每个时钟滴答和包头滑窗节奏都和隔壁正开着 Google 网页的 Chrome 浏览器毫无二致的规范 HTTP/2 / HTTP/3 加密代理连接（配合随机 Padding 补全包长特征）。',
    sections: [
      {
        heading: '真·Chrome 网络栈到底强在哪里（零指纹鸿沟）',
        paragraphs: [
          '当服务端用 Caddy 搭配 `forwardproxy` 插件接应前端标准 HTTPS 访问（对外暴露正常大网站页面），而客户端使用 NaiveProxy 拨通连接时，整条通道上展现出的不仅是 `JA3/JA4` 完全为真、就连基于 HTTP/2 协议内部 `SETTINGS` 帧次序、`PRIORITY` 权重树与 TCP 底层拥塞收发节奏的 **Akamai 指纹 / 时序流识别** 也拿它没有任何办法——要封它，几乎等价于连全球最核心的 Chrome 访问普通现代 HTTPS 网页的正常网络特征一并误杀。',
          '而且由于它在请求响应头部天然注入了受控的加密随机填充字符（Padding），彻底避免了传统代理打开小页面包、视频流传输时由于包长与内层固定交互产生的特征凸显。',
        ],
      },
      {
        heading: '为什么商用机场（哪怕最顶级的老牌集群）几乎绝迹不用 NaiveProxy？',
        paragraphs: [
          '既然防护能力堪称极品，商业机场为啥不全部标配它呢？原因极其现实且冰冷，全卡在**“工程交付体积、用户手机耗电与面板管理缺失”**三座大山：',
        ],
        bullets: [
          '体积与内存灾难：完整剥离出的 Chromium `cronet` 网络栈 C++ 静态编译后非常庞大，不像 Go 语言写几 MB 就能搞定多协议全部集成；在低端百元 OpenWrt 路由器 Flash 只有 16MB/32MB 的设备上根本塞不下。',
          '商业机场生态极差：市面商业面板与机场常见开源前端（SSPanel/Xboard 等）对单端口成千上万并发用户的动态限速、多端口快速下发及多租户审计原本就高度围绕 Xray/Mihomo 展开，维护一套笨重基于 Caddy+ForwardProxy 的独立服务端集群运维性价比极低；况且真走 IEPL 专线时也根本不需要拿这把重型抗审查狙击枪打蚊子。',
        ],
        codeBlock: {
          lang: 'json',
          title: 'sing-box 中配置 NaiveProxy 客户端出站节点（需确认带 cronet 编译版支持）',
          code: `{
  "type": "naive",
  "tag": "naive-backup-node",
  "server": "naive.example.com",
  "server_port": 443,
  "username": "personal_user",
  "password": "strong_random_password",
  "insecure_concurrency": 0,
  "udp_over_tcp": true,
  "tls": {
    "enabled": true,
    "server_name": "naive.example.com"
  }
}`,
        },
      },
      {
        heading: '给高阶折腾用户的定位建议：个人极低频“失联急救备份小鸡”',
        paragraphs: [
          '如果你自己有一台冷门廉价、常年挂在公网上以防万一的备用 VPS，同时需要随时在极端高压时期稳稳连通而不考虑跑千兆大下载（只刷文字文档和拉紧急配置），花 15 分钟用 Caddy + NaiveProxy 给它上一把锁绝对值得——不过要记得客户端必须选用带 `with_naive_outbound` 特性的兼容内核版（或者独立官方 Naive 二进制）方可启动运行。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '导入带有 naive 节点的配置给 sing-box 或 Mihomo，启动直接报错 outbound type naive not supported in this build。',
      diagnosis: [
        'Mihomo 标准官方版默认不编译进庞大体积的 Naive 驱动；而 sing-box 官网预编译发行版也往往因为版权及二进制大小原因，将 `with_naive_outbound` 作为需额外指定或特定构建标签才含有的可选模块。',
        '请检查下载版本编译 Tags（如运行 `sing-box version` 查看 `Tags:` 列是否含有 Naive 支持，或干脆在桌面直接下载 NaiveProxy 官方自带极简客户端映射个局部 SOCKS5 端口）。',
      ],
    },
    riskAndRollback: {
      riskNote: 'NaiveProxy 原生设计上在代理隧道内不提供真正独立原生 UDP 隧道支持，在部分支持方案上依靠 `UDP over TCP` 模拟传输——如果拿去在丢包严重的网络打实时高频 UDP 竞技游戏或打实时通话，延迟卡滞会非常难受。',
      rollbackSteps: [
        '如果客户端版本升级时不小心丢失了 Naive 构建特性标签导致节点罢工，下载官方独立版 Naive 二进制先在 `127.0.0.1:1080` 起一个本地 SOCKS 通道供主代理通过普通 `socks` 出站串联过渡。',
        '针对高频看视频与实时音视频需求，切回商业机场正规原生支持的 Reality / Hysteria 2 / 专线节点。',
      ],
    },
    faqs: [
      {
        q: '普通手机客户端（比如 iOS 小火箭、Stash）能直接连 NaiveProxy 吗？',
        a: 'iOS 的 Shadowrocket 在较新版本中已经通过内置移植支持了标准 NaiveProxy 节点导入（注意手机端内存严格受限在 50MB 左右，开并发千万别太激进）；但安卓某些轻量客户端和家用小路由器插件依然经常缺少该底层库，跨全平台兼容性远远不如 Trojan 或 VLESS。',
      },
      {
        q: '我在客户端看到 `insecure_concurrency` 这个参数调高能变快吗？',
        a: 'NaiveProxy 官方特地给这个并发参数加上 `insecure_`（不安全）前缀作为警告！它会在底层强行多开几条并行隧道提速，却会直接破坏掉模拟单路真实 Chrome HTTP/2 并发特征的初衷，增加流量统计异常暴露几率。',
      },
    ],
    references: [
      { label: 'klzgrad NaiveProxy Official Repository & Docs', url: 'https://github.com/klzgrad/naiveproxy' },
      { label: 'sing-box Naive Outbound Specification', url: 'https://sing-box.sagernet.org/configuration/outbound/naive/' },
    ],
    relatedSlugs: [
      'vless-reality-handshake-and-dest-selection-rules',
      'anytls-anti-nested-tls-and-session-multiplexing',
      'xray-core-vs-mihomo-vs-sing-box-core-comparison',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'langwang'],
    diagramId: 'TK-SVG-13',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-108',
    slug: 'shadowtls-v3-handshake-hijack-for-legacy-ss',
    shelf: 'C3',
    title: 'ShadowTLS v3 如何让老协议重获 TLS 伪装壳？HMAC 握手劫持机制与 Reality 路线异同',
    seoTitle: 'ShadowTLS v3和Reality有什么区别：HMAC握手劫持与sing-box detour配置',
    seoDescription: '深入解析ShadowTLS v3如何借用真实大站TLS 1.3证书并通过SessionID HMAC校验为老旧Shadowsocks等裸流穿上防探测外衣，对比它与XTLS Reality在技术架构上的异同点。',
    primaryKeyword: 'ShadowTLS v3和Reality有什么区别',
    searchIntent: '协议剖析 / 传输外衣',
    lead: '手头已经跑得很顺滑的 Shadowsocks-2022（或者其他完全不带 TLS 外壳的纯TCP代理流），能不能不用彻底推倒换成 VLESS，也能跟 Reality 一样白嫖别人的合法 TLS 域名证书抵抗主动探测？答案就是与 Reality 在同一时期大放异彩的另一件传输神兵利器——**ShadowTLS v3**。',
    principleSummary: 'ShadowTLS v3 的核心定位不是代理本身，而是一个**“纯外层 TLS 伪装转发中间件（Transport Wrapper）”**。跟 Reality 自己动手从底层魔改伪装 TLS 握手密钥不同，ShadowTLS v3 把整个真实的 TLS 1.3 握手全过程原汁原味交由外部选定的合规大型真实握手服务器（Handshake Server，例如某大厂云官网）真实完成——服务端只做纯洁的中间转发搬运，同时暗中靠 HMAC-SHA1 把口令指纹藏进 TLS 1.3 `SessionID` 字段，验证真身合法后把那条已经彻底像极了大站加密握手的通道无缝直接移交给身后的普通 Shadowsocks 等任意 TCP 代理进程。',
    sections: [
      {
        heading: '理解“借真身握手，验真身后切换透明管道”的 v3 架构',
        paragraphs: [
          '在早期 v1/v2 时代，ShadowTLS 因为只检查前几包是否出现明文标签、在面对严苛的「TLS-in-TLS 数据长度剥离」或服务器重放篡改时被找出了可探测点；**ShadowTLS v3** 彻底补齐了硬伤：',
          '第一步，你的客户端发出携带密码派生的 `HMAC` 验证标签混入 `ClientHello SessionID` 的请求包（必须配合 TLS 1.3 使用，因为只有 TLS 1.3 才会确保真服务器回应时把 `ServerHello` 里同一 `SessionID` 回写，并携带服务端随机密钥参与校验）；',
          '第二步，你的服务端先扮演完全透明的中转站，让客户端直接跟真实海外握手白名单大网站（如 `gateway.icloud.com` 或正规企业大站）真刀真枪把全套真 TLS 1.3 证书、ALPN、密钥交换走完——所以探测端拿到的响应百分之百真假难辨；一旦认证双方手握同份密匙对完暗号，服务端悄悄拔掉那个大网站连接，直接原地把这条通信链路切换进本地后面跑着的 `Shadowsocks` 服务端口！',
        ],
      },
      {
        heading: 'sing-box 中 `shadowtls` 搭配 `detour` 给 SS-2022 穿外衣写法',
        paragraphs: [
          '在日常客户端配置实战里，ShadowTLS 永远不是孤立存在的节点，必须靠策略组合字段（sing-box 用 `detour`，Mihomo 用 `shadow-tls-opts` 插件扩展字段）把它作为前置管道套给真正的核心代理协议。',
        ],
        codeBlock: {
          lang: 'json',
          title: 'sing-box 组合 ShadowTLS v3 (外层伪装) + SS-2022 (内层代理) 标准模板',
          code: `{
  "outbounds": [
    {
      "type": "shadowsocks",
      "tag": "ss2022-via-shadowtls",
      "method": "2022-blake3-aes-128-gcm",
      "password": "your_16byte_base64_psk",
      "detour": "stls-wrapper-v3"
    },
    {
      "type": "shadowtls",
      "tag": "stls-wrapper-v3",
      "server": "203.0.113.55",
      "server_port": 443,
      "version": 3,
      "password": "shared_shadowtls_v3_password",
      "tls": {
        "enabled": true,
        "server_name": "www.apple.com",
        "utls": { "enabled": true, "fingerprint": "chrome" }
      }
    }
  ]
}`,
        },
      },
      {
        heading: 'ShadowTLS v3 与 XTLS Reality 的本质定位差别',
        paragraphs: [
          '两者虽然在“无需自买域名和证书借用别人大站 TLS 抗探测”的终极画面上异曲同工，但工程架构各擅胜场：**Reality** 专门内置在 VLESS 核心中，与 `Vision` 流控深度融合，不仅完美伪装握手，还能在中途探测内层 TLS 后退出外层多余重复加密实现零拷贝卸载；**ShadowTLS v3** 则是一个极其通用解耦的外套，既可以套住传统 Shadowsocks、SS-2022，甚至能把纯内网私有协议套进这个真 TLS 外衣直接穿过最难啃的防火墙——不过它无法对内层协议做零拷贝解耦，依然得承担一次标准套外加密及握手延迟。',
        ],
      },
    ],
    troubleshooting: {
      symptom: 'ShadowTLS v3 配合 SS-2022 配置导入后连不上，服务器日志报错 handshake failed 或 invalid hmac。',
      diagnosis: [
        '确保客户端与服务端配置的 `"version": 3` 绝对一致（v2 和 v3 协议认证机制彻底不同，无法互通）。',
        '仔细排查 `server_name` 所选用的那个借壳握手大站到底支不支持严格的 **TLS 1.3**（如果它自己降级退回了 TLS 1.2，ShadowTLS v3 会判定安全前提失效并直接拒接）。',
      ],
    },
    riskAndRollback: {
      riskNote: '若服务端选用的借壳目标站恰好在本地节点出口访问超时、IP 被目标官网自身防机器人墙封锁或对方偷偷屏蔽了非正常 TLS SessionID 格式，你的服务器每次握手去敲门都会被直接卡死。',
      rollbackSteps: [
        '在服务端切换换一个同区高速、保证支持 TLS 1.3 的大型可靠商业站点作为新的 Handshake Server 并同步刷新客户端 `server_name`。',
        '客户端遇到旧软件不支持 ShadowTLS v3 时（例如老版本客户端），先拆掉 `detour` 直接临时使用机场常规自带的 Trojan 或 Reality 备用线路维持访问。',
      ],
    },
    faqs: [
      {
        q: 'ShadowTLS v3 需要给它配置 UDP 转发吗？它好像只能走 TCP？',
        a: 'ShadowTLS 自身工作在标准的 TCP TLS 1.3 信道之上；如果你要在外面套着它玩内层协议的 UDP 转发（比如穿 DNS 或通话包），在 sing-box 里需给里面的 `shadowsocks` 出站补充开启 `"udp_over_tcp": true`，让内层把 UDP 数据打包走这条 TCP 隧道带过去。',
      },
      {
        q: '既然有了 VLESS+Reality，还有必要自己学着用 ShadowTLS v3 吗？',
        a: '如果你是从零开始部署一套个人通用主力自建节点，直接选择一体性更好、带 Vision 零拷贝消除套娃特征的 `VLESS + Reality` 通常更加省心高效；只有当你的业务系统强绑定死用 Shadowsocks-2022、Snell 或其它非 XTLS 原生 TCP 协议，需要为它们紧急套一层抗探测真 TLS 外衣时，ShadowTLS v3 才是绝佳黄金搭档。',
      },
    ],
    references: [
      { label: 'ShadowTLS Official Repository (ihciah/shadow-tls)', url: 'https://github.com/ihciah/shadow-tls' },
      { label: 'sing-box ShadowTLS Outbound Docs', url: 'https://sing-box.sagernet.org/configuration/outbound/shadowtls/' },
    ],
    relatedSlugs: [
      'vless-reality-handshake-and-dest-selection-rules',
      'shadowsocks-2022-blake3-replay-protection',
      'udp-over-tcp-uot-for-restricted-tcp-tunnels',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'kexin'],
    diagramId: 'TK-SVG-13',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-109',
    slug: 'mieru-and-brook-niche-protocols-assessment',
    shelf: 'C3',
    title: '小众抗干扰协议盘点：Mieru 与 Brook 在高丢包或非标环境下的工程特征评估',
    seoTitle: 'Mieru和Brook代理协议特点评估：小众抗干扰协议优劣与兼容矩阵',
    seoDescription: '客观评估Mieru与Brook两大非主流开源代理协议的技术工程设计，对比其独立TCP/UDP多端口并发、无标准TLS伪装特征以及在Mihomo等主流生态下的兼容边界。',
    primaryKeyword: 'Mieru和Brook代理协议特点评估',
    searchIntent: '协议广度 / 技术调研',
    lead: '除了主流的 VLESS、Trojan、SS-2022 和 Hysteria 2，技术发烧友经常在开源趋势榜和少数小众独立机场看到 **Mieru** 和 **Brook** 这两个名字。它们究竟是因为极具颠覆性黑科技才深藏不露，还是存在特定适用局限才始终未能占领主流市场？一次客观的工程体检非常有必要。',
    principleSummary: '两个协议走的是颇具独创性却“非主流通用化”的技术路线：**Mieru**（已在部分较新版 Mihomo 中被实验或正式集成）设计强调面向高度干扰公网的**独立可靠传输拥塞控制 + 多路并发分摊（支持纯加密 TCP/UDP 多端口动态分配**，高包丢时能保持良好稳健不掉速，而不强求装成浏览器 TLS）；**Brook** 则历史悠久，自带极简跨平台单体工具，强调非特征化加密流（支持 WS/TLS 扩展并独立维护私有协议栈及自用客户端），但生态高度封闭自成一体，商业机场面板和通用路由插件适配极为有限。',
    sections: [
      {
        heading: '技术解构：Mieru 的高可靠性机制与纯随机流边界',
        paragraphs: [
          'Mieru 由开源工程师基于 Go 开发，早期瞄准与 Hysteria 相似的高丢包公网直连环境痛点，但它并不局限于单一 QUIC 库，而是实现了自己的轻量级确认机制、灵活多端口并发调度和加密分包重组。即使面对相当恶劣的单边 UDP 丢包率，通过切换 TCP 多连接复用模式也能跑出稳定吞吐。',
          '不过它同样面临所有“高熵非 TLS 伪装流（Fully Encrypted Protocol）”共同的物理风险：它在基础模式下并不试图模拟标准网站的 HTTPS ClientHello 或完整数字证书链，而是依靠长度分布伪装 + 加盐密文混淆来躲避常见特征规则。若遇针对全加密无伪装未知端口流量的极端地区清洗策略，稳定性不如规范伪装的 Reality 或过正经专线入口的节点。',
        ],
      },
      {
        heading: '主流客户端与商用机场生态兼容现状对照',
        paragraphs: [
          '在选择任何“非主流独创协议”时，真正需要警惕的不是它代码写得好不好，而是**明天当你换了一台苹果手机、公司的平板或想在 OpenWrt 家里路由器统一科学上网时，手里那十个常见 App 到底认不认识它**。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo 内核对 Mieru 等扩展协议的典型引用规范示例',
          code: `# 注意：Mieru 需要使用支持该协议类型的较新 Mihomo 分支内核
- name: "Lab-Mieru-Test"
  type: mieru
  server: lab.example.com
  port-range: 2010-2020
  transport: TCP
  multiplex: MULTIPLEX_LOW
  username: "test_user"
  password: "strong_password"`,
        },
      },
      {
        heading: '评估结论：何时作为个人备份玩具，何时应该坚拒依赖',
        paragraphs: [
          '对于个人折腾实验室小鸡且只用来传文件或当冷备逃生梯子的极客：**Mieru** 因为支持灵活 `port-range`、独立于常见主流特征库且自带不错抗丢包能力，值得放进备用清单以防全部通用 TLS 端口遭遇无差别定向屏蔽时留个后门；而 **Brook** 因为需要绑定其专属整套原生闭环生态工具，与当下主流 `Mihomo / sing-box` 大一统分流平台融合度极低，只适合喜欢一条命令全包搞定的极简孤立用途，**绝不要把只能靠非标小众专属客户端才能连上的服务作为团队协作与日常生产主力**。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '买到或搭建了标榜小众专属黑科技协议的节点，但在主力 OpenClash / iOS Stash / Shadowrocket 上找不到对应协议选项。',
      diagnosis: [
        '确认你所选的客户端内核是否明确在 Changelog 中合入该协议解析器（例如原版 Clash 肯定不支持 Mieru 与 Brook，sing-box 标准库亦不直接内置 Brook 协议）。',
        '若必须紧急对接该类节点且实在无对应原生集成，可测试查看该工具是否提供可在本地单独运行、吐出一个标准 `127.0.0.1:1080` SOCKS5 监听口的官方原厂程序来作本地转接中继。',
      ],
    },
    riskAndRollback: {
      riskNote: '凡是打着“独家绝对防封神秘私有协议”旗号，却强迫你下载来源闭源、未经签名验证且要求赋予管理员全局代理与系统证书权限的陌生独立 App 的所谓小众机场，存在极高的木马窃密安全隐患（详见 TK-034 专项避坑）。',
      rollbackSteps: [
        '一旦在尝试小众协议后发觉设备后台耗电激增、多端兼容折磨人或者突然在严厉节点断连，直接切换回标准化主流开放协议集群。',
        '若机场全面使用非开源标准私有二进制客户端且拒绝提供标准订阅导出，停止续费并清理卸除不明闭源驱动。',
      ],
    },
    faqs: [
      {
        q: '“冷门协议因为用的人少，所以防火墙根本懒得针对、永远更稳”这句话对吗？',
        a: '这属于非常危险的幸存者偏差逻辑。早期小众协议因为样本少确实少被单独建一条特征规则识别；但现代主动防御采用白名单思维或统计学通用高熵检测（只要长得既不像正常 HTTP/TLS 又跑出高频加密流就直接阻断或 QoS），不按标准 HTTPS 伪装的冷门随机流协议一旦被纳入通用高熵封杀池，全军覆没的速度比谁都快。',
      },
      {
        q: 'Mihomo 支持 Mieru 之后，能同时在电脑和苹果手机上共用一套订阅吗？',
        a: '只能跑在底层严格集成了新版 Mihomo（且启用了相关支持）的客户端里（比如基于新版 Mihomo 的桌面客户端和特定安卓核心）；但在 iOS 上诸如 Shadowrocket 等不基于 Mihomo 的商业内核闭源生态，不一定同步跟进支持所有小众实验性协议，混用前务必核实全部主力端支持度。',
      },
    ],
    references: [
      { label: 'Mihomo Mieru Proxy Support Documentation', url: 'https://wiki.metacubex.one/config/proxies/mieru/' },
      { label: 'enfein/mieru Official Protocol Repository', url: 'https://github.com/enfein/mieru' },
    ],
    relatedSlugs: [
      'proprietary-client-only-airports-vs-open-standard',
      'xray-core-vs-mihomo-vs-sing-box-core-comparison',
      'padding-and-packet-length-obfuscation-limits',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'bianyuan'],
    diagramId: 'TK-SVG-16',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-110',
    slug: 'wireguard-over-obfs-and-amneziawg-limits',
    shelf: 'C3',
    title: '为什么原生 WireGuard 在跨境环境下极易被 QoS 或阻断？AmneziaWG 加扰方案与专线机场对比',
    seoTitle: 'WireGuard为什么容易被封与加扰限制：协议魔数特征与AmneziaWG局限',
    seoDescription: '拆解原生WireGuard固定4字节魔数头与无混淆UDP握手包为何在跨境环境下极易被精准识别并限速阻断，分析AmneziaWG(AWG)垃圾包加扰机理及为何依然不如专线机场稳定灵活。',
    primaryKeyword: 'WireGuard为什么容易被封与加扰限制',
    searchIntent: '协议对比 / VPN vs 机场',
    lead: '内网开发和跨国团队组网里，**WireGuard** 凭借寥寥几千行极简 C/Rust 代码、内核级零拷贝极低延迟封神；但只要有人异想天开在海外买台机器搭个纯正原生 WireGuard 当梯子跨海翻墙，通常撑不过两三天——要么刚连上几分钟 UDP 端口就被直接黑洞屏蔽，要么晚高峰被无情限速成几百 KB/s 彻底摆烂。',
    principleSummary: '原生 WireGuard 在设计哲学上压根就**没有考虑“防流量特征探测 (Stealth / Anti-DPI)”**！它的 UDP 报文头从第一字节开始就带着绝对明文固定的 `4 字节魔数头 (0x01 0x00 0x00 0x00 表示握手启动，0x04 表示传输数据)` 以及几乎固定死板 `148 字节 / 92 字节` 握手尺寸。在跨境防火墙和运营商 QoS 分析设备眼里，拦截原生 WireGuard 连机器学习都用不着，写一条几微秒开销的精确报文偏移匹配规则就能做到 100.00% 精准识别掐断。即便后来衍生出 **AmneziaWG** 通过插入随机前缀垃圾包与更改魔数编号做加扰，依旧改变不了其依赖公网纯裸 UDP 穿过严控链路的天生局限。',
    sections: [
      {
        heading: '原生 WireGuard 握手包暴露了哪些一击致命的特征',
        paragraphs: [
          '当你的手机或电脑按下原生 WireGuard 开关的一刹那，客户端立即向外发出一记 `Handshake Initiation` 包。用 tcpdump 扒开它的 UDP Payload 看，前四个字节铁板一块写着 `01 00 00 00`，全包总长恒定死死卡在 `148 字节`；紧接着服务端如果合法匹配私钥，必定在下一跳回一个固定 `92 字节`、开头固定 `02 00 00 00` 的响应。',
          '在纯粹企业内网专线或者同国跨机房 VPN 互联（如自建公司内网、Tailscale / Cloudflare WARP 国内部分区域）时，这个极端简洁高效率的设计非常出色；但凡将其直接推向公网高敏感跨境边界出口，这组死板的特征就像穿着荧光背心跑马拉松，一秒被抓取封堵或者精准施加丢包 QoS 限流。',
        ],
      },
      {
        heading: 'AmneziaWG (AWG) 的 `Jc / Jmin / H1~H4` 加扰能拯救多少？',
        paragraphs: [
          '为了挽救那些必须依赖 WireGuard 结构（例如连着某些原生支持它的家庭设备）的跨界用户，社区推出了兼容衍生版 **AmneziaWG**：它在真正 WireGuard 握手启动前预先狂喷几个指定大小范围（`Jmin` 至 `Jmax`）的全随机“混淆垃圾 UDP 包 (`Jc`)”，并修改了原先死板的 `0x01–0x04` 报头标识位为随机整数（`H1–H4`）以及拓展包长后缀 (`S1/S2`)，彻底废掉基于原版固定头和 `148B` 长度的傻瓜正则规则。',
        ],
        codeBlock: {
          lang: 'ini',
          title: 'AmneziaWG 混淆加扰关键参数对比标准 WireGuard 字段结构',
          code: `[Interface]
PrivateKey = <your-client-private-key>
Address = 10.8.0.2/24
# 以下为 AmneziaWG 核心加扰参数（原版 WireGuard 不识别）：
Jc = 4         # 每次握手前先发送 4 个随机干扰垃圾包
Jmin = 40      # 垃圾包最小长度
Jmax = 70      # 垃圾包最大长度
S1 = 15        # 握手请求包随机填充偏移量
S2 = 20        # 握手响应包随机填充偏移量
H1 = 10293847  # 替换原固定魔数 0x01
H2 = 56473829  # 替换原固定魔数 0x02`,
        },
      },
      {
        heading: '为什么即使套上 AWG 混淆，仍远不如成熟机场专线（IEPL）稳定好用？',
        paragraphs: [
          '第一是**载体与协议本质受限**：哪怕魔数换了样子，AmneziaWG 外面依然不带真实合规网站证书（不伪装 HTTPS/HTTP3），面对对未知非标 UDP 实施强制 QoS 限速到 1M 甚至夜间整段黑洞丢包的省份运营商网关时，同样寸步难行；第二是**线路品质瓶颈**：单台公网自建直连小鸡就算用 AWG 勉强没被拦截，晚高峰海底光缆照样堵得妈都不认识；而商业专线机场走的是高成本物理私有跨境 IPLC/IEPL 链路加优质多协议切换调度，遇到任何波动随时切走备用协议（SS-2022 / Trojan / Reality），根本不在一个稳定性维度的量级。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '导入带有 Jc/H1 等参数的新版 AWG 配置到系统原装官方 WireGuard 客户端，提示 Unable to import tunnel: Unrecognized key。',
      diagnosis: [
        '原版标准 WireGuard 客户端软件不支持一切非标扩展字段！必须确保使用的是支持 AmneziaWG 扩展的最新 Mihomo / sing-box / 专门兼容版客户端才行。',
        '如配置好后依然完全不通，查看是否忘记在服务端与客户端把对应的 `H1–H4` 以及 `S1/S2` 填得一模一样，哪怕差 1 位都会造成解包直接丢弃。',
      ],
    },
    riskAndRollback: {
      riskNote: '不要把原本跑在国内或企业内部的纯净普通 WireGuard 组网设备顺手乱改参数并企图强连海外直连出口；某些公司网管防火墙直接全面一刀切封堵除常见白名单端口外的全部高熵长 UDP 隧道。',
      rollbackSteps: [
        '如果是纯国内或内网组网需要，请继续保持老老实实的标准合规 WireGuard 或 Tailscale，配合机场的 `ip-cidr` 分流直连不碰它。',
        '若跨境自建 WireGuard / AmneziaWG 遭遇夜间死卡或彻底断绝 UDP 连不上，立刻切换至正规机场主线基于 TCP TLS/专线隧道节点的备用订阅继续工作。',
      ],
    },
    faqs: [
      {
        q: 'Cloudflare WARP 底层也是 WireGuard 吧？为什么有时候还能在国内勉强连上甚至配合机场当落地？',
        a: '部分区域直连 WARP 确实经常直接被抢断或严重限速（所以直连 WARP 早就不太稳了）。如今大家把 WARP 放进实用场景，主要都是采用 **“先走高速机场专线节点作前置 (`dialer-proxy` / `detour`)，在海外落地再去连接 Cloudflare WARP”**——把 WARP 当作海外免费清洁出口 IP 获取工具来解锁部分风控，而非拿国内裸直连硬穿防火墙。',
      },
      {
        q: '如果一定要在不支持复杂代理客户端的老设备上使用，可以拿什么连接 WireGuard 吗？',
        a: '推荐家里购置或刷入一台跑 OpenWrt 的硬件旁路由/软路由，把所有复杂的机场分流协议（SS-2022/Trojan/Reality）都在旁路由集中解掉，然后再在家里纯内网局域网范围内跑原生 WireGuard 连回家里旁路由，兼顾安全与便捷。',
      },
    ],
    references: [
      { label: 'WireGuard Official Protocol Specification', url: 'https://www.wireguard.com/protocol/' },
      { label: 'sing-box WireGuard Outbound Reference', url: 'https://sing-box.sagernet.org/configuration/outbound/wireguard/' },
    ],
    relatedSlugs: [
      'commercial-vpn-vs-proxy-airports-in-2027',
      'wireguard-home-vpn-plus-openwrt-outbound-proxy',
      'asn-policy-routing-and-cloudflare-warp-chaining',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-17',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-111',
    slug: 'sing-box-multiplex-smux-yamux-h2mux-guide',
    shelf: 'C3',
    title: 'sing-box 多路复用 `multiplex` (`smux`/`yamux`/`h2mux`) 开关准则：何时加速、何时反卡？',
    seoTitle: 'sing-box multiplex smux h2mux要不要开：多路复用收益与队头阻塞忌讳',
    seoDescription: '清晰梳理sing-box多路复用(Multiplex)协议选项smux、yamux和h2mux的设计初衷与padding/brutal组合用法，明确指出在QUIC类协议(Hy2/TUIC)与大下载下禁开的死规则。',
    primaryKeyword: 'sing-box multiplex smux h2mux要不要开',
    searchIntent: '协议调优 / 并发复用',
    lead: '看懂配置文档最怕一知半解照搬“优化神器”：不少初学者在 sing-box 里发现一个听上去高大上的 `multiplex` 多路复用开关，里面还列着 `smux`、`yamux`、`h2mux` 几个酷炫名字，于是二话不说往所有节点配置上一通塞进去打开。结果第二天不仅网速不见长，看高清 4K 反而断成一截一截的、连本来高速飞奔的 Hysteria 2 都突然报错掉链子。',
    principleSummary: '多路复用 (`Mux`) 存在的唯一核心意义，是把无数个零碎微小的 TCP 短请求（比如打开一个包含 40 个静态图标 API 的现代网页）合并塞进同一根已经建好的长期大管道里传走，从而省掉频繁对远方高延迟服务器重复发起几十遍 TLS 握手的漫长等待。**然而一旦你的目的传输本身就是高速流式大图/视频大下载、或者你的节点外层自己就已经运行在天然自带多路复用的 QUIC (Hysteria 2 / TUIC) 以及 HTTP/2 (gRPC) 之上**，强行在外层甚至内层叠床架屋加上一层用户态 Mux，反而把全部并发请求压进了同一条底层的重传锁死队列里，制造出严重加倍的 **TCP-over-TCP / HoL 队头阻塞** 灾难。',
    sections: [
      {
        heading: '三剑客协议区别：smux、yamux 与推荐主力 h2mux',
        paragraphs: [
          '在 `sing-box` 的共享复用模块中一共内置了三种实现流派：`smux` 与 `yamux` 是 Go 开源社区早期极常见的传统多路流分发库（其中 `yamux` 相对较老，小部分大负载场景流控窗口受限容易抢速失衡）；而 `h2mux` 则是 SagerNet 团队专门结合现代 HTTP/2 流控哲学重写改造的王牌首选协议，无论流控平滑度还是与 Padding / TCP Brutal 扩展组件的深度兼容性，均大幅领先前两者。',
          '同时务必注意：**启用 sing-box Multiplex 要求客户端和你的服务端双方都明确启用并且配置协议相匹配**！你单方面在连接普通商业机场或者自己没配 `inbound.multiplex` 的节点配置文件里硬打开 `multiplex.enabled: true`，发过去的握手头服务器压根不认识，结果百分百全部断连失败。',
        ],
      },
      {
        heading: '标准 sing-box `h2mux` + `padding` 合法开关范例',
        paragraphs: [
          '如果确定你接入的正是开启了服务端对应多路复用支持的高延迟传统单流 TCP 协议（如普通 TCP 下的 VLESS/Trojan/SS，且未启用 `xtls-rprx-vision`，注意 **Vision 与 Mux 彻底互斥！**），可以采用带 `padding` 混淆增强的 `h2mux` 加速高频页面访问，甚至支持与实验性 TCP Brutal 搭配抵抗高丢包慢速公网。',
        ],
        codeBlock: {
          lang: 'json',
          title: 'sing-box 正确配置 h2mux 复用（仅适用于服务端同步开启的场景）',
          code: `{
  "multiplex": {
    "enabled": true,
    "protocol": "h2mux",
    "max_connections": 4,
    "min_streams": 4,
    "padding": true
  }
}`,
        },
      },
      {
        heading: '铁律四禁：这 4 种情况下绝对不要强开 Multiplex！',
        paragraphs: [
          '宁可全部默认保持关闭（现代协议大多已经自带足够优异的复用或者低成本连接策略），遇到以下四大情景更需严格避坑：',
        ],
        bullets: [
          '禁开场景 1：**Hysteria 2 与 TUIC**。它俩基于 QUIC 原生底盘，协议内部就已经具备独立的零队头阻塞 UDP/Stream 多路复用，套娃开 Mux 属于多此一举破坏原生 QUIC 优势。',
          '禁开场景 2：**VLESS + Vision (`xtls-rprx-vision`)**。Vision 必须独占原生流以便识别撤除外层加解密，强混 Mux 会让内核直接报错禁止启动。',
          '禁开场景 3：**商业机场普通节点**。除非机场官方公告明确指出“支持并推荐客户端开启 Mux/H2mux”，否则擅自打开只会让你在连接机场面板节点时直接全挂超时。',
          '禁开场景 4：**稳定千兆大下载场景**。开启 `max_connections: 1` 式单连接复用跑下载会令多线程下载无法发挥出带宽聚合优势。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '打开 multiplex 之后连接完全失败，或者所有带 xtls-rprx-vision 的节点在保存配置时直接红字报错。',
      diagnosis: [
        '查日志是否出现 `multiplex is conflicted with vision flow` 或服务端返回未知协议头断线；先将 `"enabled": false` 恢复直连验证节点原状态。',
        '确认对接的是商业机场节点还是自己手控后端服务端，若是机场订阅，绝不擅自用覆写脚本暴力给节点插入 `multiplex: true`。',
      ],
    },
    riskAndRollback: {
      riskNote: '在公网跨海丢包率高于 5% 的廉价单线路上强开 `max_connections: 1` 且高 `max_streams` 复用，一旦那根唯一复用的底层 TCP 丢了 1 个包陷入重传超时，整台设备当前开启的全部几十个标签页与聊天窗口会同时一起卡住几秒钟。',
      rollbackSteps: [
        '将对应节点 JSON 中的 `"multiplex"` 块整段删去或设为 `{"enabled": false}` 并重载内核配置。',
        '针对频繁打开碎片文档网页慢且支持高丢包的公网链路，相比老式 TCP Mux，更建议直接改用原生支持无队头阻塞多流的 QUIC 协议（Hysteria 2/TUIC）或直接购买专线机场通道。',
      ],
    },
    faqs: [
      {
        q: '那早些年 v2rayN 里也有一个叫 `Mux.Cool` 的全局开关，和这里的 sing-box `multiplex` 是一回事吗？',
        a: '概念目标相通，协议细节不同。v2rayN 早期内置的 `Mux.Cool` 是 Xray/V2Ray 体系早期自带的私有复用帧；而 `sing-box` 使用标准 `smux/yamux/h2mux`，两者互相**完全不能跨体系兼容对接**。如今在主流 Xray VLESS Vision 时代，官方自己也早就明确建议默认关闭老旧 `Mux.Cool`。',
      },
      {
        q: '如果开启了 `h2mux` 同时打开 `"padding": true`，会明显耗费额外流量吗？',
        a: '会的，虽然单包影响往往集中在控制帧和前几组关键短帧上（占比通常几个百分点），但如果你的机场或自建服务器按极紧缺 GB 计费且本身已经跑在专线之上，不开启或不使用非必要 Mux 能让每一 MB 都花在纯载荷上。',
      },
    ],
    references: [
      { label: 'sing-box Shared Multiplex Configuration Docs', url: 'https://sing-box.sagernet.org/configuration/shared/multiplex/' },
      { label: 'sing-box Padding & h2mux Technical Spec', url: 'https://github.com/SagerNet/sing-mux' },
    ],
    relatedSlugs: [
      'tls-alpn-http2-multiplexing-head-of-line-blocking',
      'vless-vision-flow-and-tls-in-tls-mitigation',
      'grpc-vs-ws-vs-xhttp-cdn-transport-comparison',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'shandianshu'],
    diagramId: 'TK-SVG-15',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-112',
    slug: 'padding-and-packet-length-obfuscation-limits',
    shelf: 'C3',
    title: '流量长度分析如何识别代理？随机填充 (Padding) 对抗包长统计模型的有效性与带宽代价',
    seoTitle: '代理流量填充Padding抗长度分析原理：机器学习直方图对抗与带宽代价',
    seoDescription: '从网络安全流量识别分类器视角解读包长序列分析如何抓住加密隧道，详细评估Padding包长随机填充技术(如TLS/Padding-Scheme)对抗统计建模的能力边界及流量损耗测算。',
    primaryKeyword: '代理流量填充Padding抗长度分析原理',
    searchIntent: '安全理论 / 流量分析',
    lead: '很多人存在一个根深蒂固的直觉误区：“只要我把密码加密算法拉到 AES-256，数据包里面全是连神仙都解不开的乱码，谁还能知道我在翻墙？”——现实中恰恰相反，**现代深度包检测 (DPI) 与机器学习流量分类器根本懒得尝试破解你的密码**。它们只需要在旁边默不作声地当个秒表和游标卡尺，单凭数包的大小与收发节奏就能把你抓个正着。',
    principleSummary: '加密能锁死“内容文字”，却隐藏不了**元数据轮廓（Side-Channel Metadata）**：每个包的字节大小（Packet Size）、上下行交互顺序（Direction）与到达时间间隔（Inter-arrival Time）。正常访问静态图片或流媒体有典型的分布规律，而代理隧道承载交互式连接、内层重嵌套 TLS 握手或高频 RPC 调用时，会呈现非常显著特征的特定包长脉冲簇。**Padding 填充**即是在关键握手帧或控制记录末尾故意插入一定分布范围的废弃随机填充字节，抹平尖锐的长度峰值与固定字节间隙，把流量分布伪装成无法区分的均质噪音或接近常规浏览直方图——当然，每一个填充上去的无用字节都会吃掉实打实的带宽。',
    sections: [
      {
        heading: '流量分析仪眼中的“三原色”：包长序列、流向交替与熵值',
        paragraphs: [
          '举个贴近生活的小例子：即便你在隔音门后面用外星加密黑话聊天，门口保安听不懂字面意思，但他仅靠记录你们敲门节奏“咚咚（停 0.2 秒）哒哒哒（停 1 秒）”照样能分辨出屋里是在按电报发请求还是在单纯播放音乐广播。',
          '同理，统计机器学习模型把一段加密 TCP 会话切出最初 10–30 个数据包的大小序列 `[+517, -1420, -1420, +64, +328...]`。你会惊讶地发现：无论是早期没有经过特殊处理的嵌套 TLS、还是特定客户端内置的网页控制心跳、甚至是某款特定即时通讯工具发送文字，其长度统计直方图高度可预测，召回率往往能超过 95%。',
        ],
      },
      {
        heading: '抓包统计观察与合理 Padding 策略的设计平衡',
        paragraphs: [
          '不过盲目在每个数据包不管三七二十一都用最大填充量补齐 1500 字节（俗称恒定码率整形 Constant Bitrate Shaping）在真实互联网工程中是不可承受的：假设你原本只是用微信发一句 50 字节的文字确认包或玩手游，强行填充到 1500 字节意味着直接制造出 **30 倍**的纯垃圾流量膨胀，不仅把服务器宽带瞬间吃垮，机场每月 100GB 套餐三天就耗尽了！因此现代实用协议（如 AnyTLS、Vision、H2mux）普遍采纳**“仅对最敏感的前数帧握手交互字节执行精准可控分段随机填充”**的精细化妥协方案。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '利用 tshark 统计观察连接初期数据包字节长度分布直方图思路',
          code: `# 仅限个人自测网卡抓包统计前 30 个 TCP 包净长度分布（排查异常规律包长脉冲）
tshark -i eth0 -f "host 203.0.113.10 and tcp port 443" -c 30 \
  -T fields -e frame.number -e ip.src -e tcp.len

# 若观察到每次连接都精准重复同一组极窄区间包长（如固定连续 521 / 89），
# 即表明缺乏首包打散填充，应优先改用具备动态 Padding 或零拷贝卸载的协议。`,
        },
      },
      {
        heading: '在商业机场环境下用户该如何看待 Padding 的额外流耗？',
        paragraphs: [
          '对于个人搭建公网抗检测机器的用户，多付出 **3% 到 8% 左右**的首包轻量填充流量开销换取IP 存活长久半年不封号，这是一笔稳赚不赔的买卖。而在商业 IPLC/IEPL 专线机场环境里，由于过境流量在物理二层隧道里面通行不走普通公网边界敏感特征点，机场本身往往已经从架构端把成本优化到了最佳点，个人用户保持机场原配推荐规则与默认开箱参数即可。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '自己写极度复杂的随机超大 Padding 脚本试图加严保密，结果开启后连接异常频繁卡顿甚至速率暴跌。',
      diagnosis: [
        '排查单帧填充加上外层封装头之和是否不小心超过了本地物理链路 MTU（如 PPPOE 1492 或 Wi-Fi 1500 限制），引发极其致命的底层大量 IP 分片重传掉包。',
        '检查服务端与客户端 Padding 协议规范版本是否严格一致，老版本解码器不认扩展 Padding 记录头会直接触发解帧报错退出。',
      ],
    },
    riskAndRollback: {
      riskNote: '不要轻信网络上任何宣称“通过手动修改系统网卡 MTU 设为奇葩小数来替代协议填充对抗审查”的民间偏方，乱压全局物理 MTU 会让大量合法服务器拒绝正常传包并引入全系统碎片计算开销。',
      rollbackSteps: [
        '将客户端内一切魔改过的超标手工 `padding_scheme` 删掉恢复各内核（AnyTLS / Vision / H2mux）自带标准默认策略。',
        '使用上述 `tshark` 或客户端日志核实是否存在大量由超长分片引起的数据重传异常并即时还原网卡 MTU=1500。',
      ],
    },
    faqs: [
      {
        q: '既然包长这么容易被识别，为什么 VLESS+Vision 不管后面的数据包长，只管前面几帧？',
        a: '因为一旦越过连接建立最初的握手交互阶段，进入真正大规模的 TLS Application Data 应用正文流传输，不同网页和视频本身的原始加密数据块长度就足够五花八门且随机；而 Vision 此刻直接撤销外层多余重复加解密转入原生零拷贝，剩下的流量跟正常访客原汁原味访问该大型网页没有任何物理特征可区分，既高明又省下了大量填补垃圾流量的钱！',
      },
      {
        q: '我的客户端有填充配置选项，那是不是能把机场原本 `1x` 套餐的流量撑爆翻倍？',
        a: '在规范协议的正常合理配置下，有效 Padding 通常集中在建立连接或控制帧的初期交互，占整场高清视频或源码下载总流量比例往往不到 1%–3%，不会造成肉眼感知的套餐流量大比例缩水。',
      },
    ],
    references: [
      { label: 'Wireshark / tshark Network Analysis Official Docs', url: 'https://www.wireshark.org/docs/' },
      { label: 'AnyTLS Padding Scheme Specification', url: 'https://github.com/anytls/anytls-go' },
    ],
    relatedSlugs: [
      'anytls-anti-nested-tls-and-session-multiplexing',
      'vless-vision-flow-and-tls-in-tls-mitigation',
      'tun-mtu-1500-vs-1400-vs-9000-performance-tuning',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'langwang'],
    diagramId: 'TK-SVG-15',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-113',
    slug: 'bbr-v1-vs-bbr-v3-server-and-proxy-throughput',
    shelf: 'C3',
    title: 'TCP 拥塞控制对代理吞吐的决定性影响：CUBIC、BBRv1 与 BBRv3 在长肥管道上的表现差异',
    seoTitle: 'BBRv3和BBRv1对代理速度影响：CUBIC高BDP丢包跌速解析与sysctl核验',
    seoDescription: '深入解释高延迟宽带宽跨海长肥管道(LFN)中传统CUBIC一旦丢包速度暴跌的原理，对比Google BBRv1与新版BBRv3在真实发送吞吐、公平性与重传率控制上的差异。',
    primaryKeyword: 'BBRv3和BBRv1对代理速度影响',
    searchIntent: '网络调优 / 传输性能',
    lead: '用过自建 VPS 或者租过同机房服务器的人都经历过这种魔幻对比：同样一台 1Gbps 端口美国洛杉矶机器，没改设置之前默认配置下载测速跌到可怜的 3Mbps 惨不忍睹；仅仅执行两条指令把 Linux 拥塞控制从默认 `cubic` 切到 `bbr`，同一时刻同一线路速度直接起飞冲破 200Mbps！决定这近百倍天壤之别的，就是操作系统发送 TCP 数据包时的**拥塞控制大脑**。',
    principleSummary: '跨太平洋海底光缆属于典型的 **长肥管道（Long Fat Network，即极高的带宽延迟积 BDP = Bandwidth × RTT）**。传统的 **CUBIC** 属于「基于丢包反馈（Loss-based）」算法：它极其天真地认为只要网络路上少收了几个 ACK 丢包就必定代表路由器大塞车了，于是立刻果断将当前发包拥塞窗口砍掉一半甚至猛退回低速爬行——在动辄 150ms 延迟兼带 2% 随机跨境抖动的环境下，CUBIC 还没等爬回全速就又撞上下一次丢包再被腰斩，速率永远死在谷底！而 Google **BBR（Bottleneck Bandwidth and RTT）** 则压根不再把单次随机丢包当作拥堵死令，转而动态估算管道物理最大瓶颈带宽 `BtlBw` 与最小真实传输延迟 `RTprop`，主动平滑注入最恰当的数据流而不填满冗余缓存；进化到 **BBRv3** 时更是直接修正了 v1 时期高重传率及和同网其它设备抢速过激导致延迟膨胀的问题。',
    sections: [
      {
        heading: 'BBRv1 的激进高吞吐 vs BBRv3 的低重传平滑改良',
        paragraphs: [
          '如果你自己租用过小众廉价线路机（比如丢包严重、且没有上千兆并发混合用户的个人独立 VPS），Linux 4.9+ 原生内置的开箱即用 **BBRv1** 已经能够发挥出惊人的拉升威力——因为它偶尔忽略一些中等拥塞直接“硬送”并持续试探上限，在个人测试下载时经常跑出极亮眼的大数字。',
          '不过 BBRv1 一直有个公开的工程毛病：当同一根线上并发多条 BBR 流与普通 CUBIC 流共同挤占一条窄口径链路，或面临浅缓冲交换机（Shallow Buffer）限制时，BBRv1 周期性探测带宽的动作偏莽撞，会制造偏高比例的无意义重传数据包（Retransmission Rate 有时高达数个百分点）。**BBRv3** 对此作出了根本优化：把丢包率明确纳入动态调节边界约束之中、收紧发包速率平滑区间、降低了不必要的过剩队列堆积（Queuing Delay），让高并发大流量跑得又稳又不明显推高实时语音或网页延迟。',
        ],
      },
      {
        heading: '服务端检查并启用系统内核 BBR 与观察真实传输链路状态',
        paragraphs: [
          '要让 BBR 在一台服务器真正彻底发挥效力，不能只换了拥塞算法名字，还必须搭配公平队列数据包调度器 **`fq`**（Fair Queue），由它配合做微秒级精准发包步长控制（Pacing）把突发大波峰拆平。对于购买商业机场的用户而言，一般优质机场中转机群服务端内核早就全局标配了 BBR 优化与 `fq` 调度；自建用户可通过下面命令行一秒核查现状。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '核验 Linux 当前拥塞控制算法、队列规则及查看实时活跃 TCP 连接 BBR 参数',
          code: `# 1. 查看系统当前可用与已开启算法及队列调度器
sysctl net.ipv4.tcp_available_congestion_control
sysctl net.ipv4.tcp_congestion_control
sysctl net.core.default_qdisc

# 2. 写入永久启用原生 BBR + fq 调度标准指令（无需安装不明外部内核魔改脚本）
# echo "net.core.default_qdisc=fq" | sudo tee -a /etc/sysctl.d/99-bbr.conf
# echo "net.ipv4.tcp_congestion_control=bbr" | sudo tee -a /etc/sysctl.d/99-bbr.conf
# sudo sysctl --system

# 3. 使用 ss -tin 实时查看当前连接是否真的运行在 bbr Pacing 模式下
ss -tin state established '( sport = :443 )' | head -n 12`,
        },
      },
      {
        heading: '警惕网上来历不明的一键“魔改 BBR / 暴力锐速脚本”',
        paragraphs: [
          '多年以前为了榨干旧时代老旧 3.x Linux 内核服务器带宽，圈内流行过各种第三方私有编译内核的所谓“BBR 魔改版 / BBR Plus / LotServer 锐速”。到了 Linux 6.x 时代，强烈不建议在生产服务器上往里乱塞无源码安全审计甚至不知作者的老旧第三方替换 `.deb/.rpm` 内核，不仅随时引发虚拟化驱动崩溃挂死开机报错（Kernel Panic），许多云厂商新式 KVM 虚拟盘在被胡乱覆盖老内核后更是直接无法启动失联。现代标准主流发行版自带的官方 BBR（或合规 XanMod / 官方主线较新内核测试 BBRv3）已然极其优秀。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '确定服务器上开启了 BBR，可跨海传输还是死活卡在几兆每秒动弹不得。',
      diagnosis: [
        '执行 `sysctl net.core.default_qdisc` 检查是否不小心维持着旧默认 `pfifo_fast`，缺少 `fq` 调度器支持会让 BBR 精确 Pacing 步长退化失灵。',
        '别盲目神化 BBR！如果服务器机房出入口物理国际宽带在晚高峰已经被同宿主机邻居挤满或被运营商直接按 UDP/TCP 硬丢包限流 5Mbps（Policer Shaping），换 BBRv100 也不可能凭空变出不存在的带宽。',
      ],
    },
    riskAndRollback: {
      riskNote: '在某些内存极小（如仅 128MB/256MB）且采用极早期老式 OpenVZ 容器架构的极低端服务器上强行修改内核参数或企图硬装非容器原生支持的系统内核模块将直接报错失败，甚至彻底搞崩启动引导。',
      rollbackSteps: [
        '修改 `/etc/sysctl.d/99-bbr.conf` 后出现异常，删除该文件并执行 `sudo sysctl -w net.ipv4.tcp_congestion_control=cubic && sudo sysctl --system` 立即安全恢复默认设置。',
        '注意：BBR 控制的是**数据发送端**行为。如果客户端主要是下行看视频下载大文件，生效起到决定加速作用的是**机场或 VPS 服务器端**的 BBR，不要只顾着在本地 OpenWrt 路由盲折腾修改接收端参数。',
      ],
    },
    faqs: [
      {
        q: '电脑和路由器上开启 BBR，对改善我从机场服务器下载东西的速度有用吗？',
        a: '因为 TCP 拥塞控制算法管辖的核心职责是“我往外发包的节奏有多快”，所以看 Youtube 4K 或下载海外文件时，起到决定加速作用的是**远在天边的那台服务器怎么把数据包吐给你**；你本地机器开 BBR 主要只影响你向上传递大文件（如网盘备份或推送代码）的上传速率。',
      },
      {
        q: '如果已经上了 Hysteria 2 协议，服务端系统上还用配置 BBR 吗？',
        a: '需要清楚层级分工：Hysteria 2 的 Brutal 跑在用户态 UDP QUIC 上，不走 Linux 内核的 TCP `tcp_congestion_control` 开关；但同一台服务器往往兼顾跑 VLESS TCP/Trojan/网页业务，开启内核原生 `bbr + fq` 有益无害。',
      },
    ],
    references: [
      { label: 'Linux Kernel Official TCP Congestion Controls Docs', url: 'https://www.kernel.org/doc/html/latest/networking/congestion_control.html' },
      { label: 'IETF Draft: BBR Congestion Control Architecture', url: 'https://datatracker.ietf.org/doc/html/draft-cardwell-iccrg-bbr-congestion-control' },
    ],
    relatedSlugs: [
      'hysteria2-brutal-congestion-control-explained',
      'tuic-v5-quic-0rtt-and-bbr-udp-relay',
      'tls-alpn-http2-multiplexing-head-of-line-blocking',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'dalaoyun'],
    diagramId: 'TK-SVG-16',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-114',
    slug: 'tls-session-resumption-and-0rtt-ticket-risks',
    shelf: 'C3',
    title: 'TLS 会话恢复 (Session Ticket) 与代理性能：降延迟收益与跨节点复用失败报错排查',
    seoTitle: 'TLS Session Ticket代理握手失败排查：会话恢复与Anycast集群秘钥同步',
    seoDescription: '深入解读TLS Session Ticket会话恢复机制怎样省去重复密钥交换降低建连延迟，剖析当机场负载均衡或多节点Anycast后端Ticket Key不同步时导致偶发握手报错的排查方案。',
    primaryKeyword: 'TLS Session Ticket代理握手失败排查',
    searchIntent: 'TLS 底层 / 故障排查',
    lead: '如果你维护过套了负载均衡的代理集群（或者连过使用多个后端实例共同响应同一个域名入口的高级机场），偶尔可能遇到过极难复现的“抓狂灵异事件”：前九次打开网站都飞快秒开，唯独第十次新开个页面忽然卡住断连、客户端甩出一句毫无头绪的 `TLS handshake failure` 或重新被迫从头大喘气建立连接。究其幕后推手，往往是几台后端服务器之间忘记对齐一把看不见的小钥匙——**TLS Session Ticket Key**。',
    principleSummary: '为了免去用户每次重开新网页都要再经历耗时且费 CPU 的完整非对称密钥交换（X25519/ECDHE），现代 TLS 允许服务器首次握手完毕后给客户端塞一张用服务器内部私密主密钥加密签发的小票据（**Session Ticket**）。下次客户端再敲门，直接甩出这张票据申请“老熟人快速通道（PSK Resumption）”免除一轮往返 RTT；然而一旦客户端带着机器 A 签发的加密票据被负载均衡器甩给了并没有同步同一把 Ticket 密钥的机器 B 处理，B 解不开那张票据，就会报错退回耗时完整的重新握手，或在某些强校验实现下直接中止会话。',
    sections: [
      {
        heading: '会话恢复的两把利器：节省 RTT 与保护前向安全性取舍',
        paragraphs: [
          '在延迟动辄 150ms 起步的跨洋直连节点上，启用健康的 Session Resumption 带来的体验提升非常实在：结合 TLS 1.3 PSK 模式，客户端甚至可以带着先前回发下来的票据在一跳之内就完成会话恢复直接推业务数据（甚至结合 0-RTT early data）。',
          '不过在注重极限隐私安全领域有个微妙隐患：**如果服务器管理员图省事死死写死一张静态永不轮换的 Ticket 加密钥匙**，一旦那台老服务器的磁盘私钥哪天被攻破盗走，过去数年内被截获录下带着这些老票据加速通信的数据记录都有被一举逆向破解的风险（破坏前向保密 PFS）。成熟部署都是由集群控制中心定期每隔几小时自动向集群内全部节点轮换推送共享短期 Ticket 密钥。',
        ],
      },
      {
        heading: '用 `openssl s_client -reconnect` 实测节点会话恢复支持度',
        paragraphs: [
          '不确定你的自建 TLS 节点或代理入口服务器是否正确响应并正常支持 Session Ticket 复用？只需一行带 `-reconnect` 标志的原生 OpenSSL 检测脚本即可一次性模拟五次连续重连，从回显中 `Reused, TLSv1.3` 字样即可验证无误。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '利用 openssl s_client -reconnect 验证目标端点会话恢复工作状态',
          code: `# 向目标 443 服务连发 5 次连续重连请求，观察后面几次是否触发 Reused 复用
openssl s_client -connect gateway.example.com:443 -tls1_3 -reconnect </dev/null 2>&1 \
  | grep -E "New, TLS|Reused, TLS|Session-ID:"

# 若第 2~5 次全部显示 Reused, TLSv1.3，说明会话恢复机制完全正常工作；
# 若每次都反复输出 New, TLSv1.3，则证明服务端关闭或未配置共用 Ticket 池。`,
        },
      },
      {
        heading: '面对强指纹对比下为何有时需要刻意控制 Session Ticket 使用？',
        paragraphs: [
          '需要注意的是在部分追求极高匿名性的抗探测协议下（例如对外的裸端口直接与真浏览器相比），部分安全规范也对客户端是否应该盲目发 Session Ticket 提出了边界思考：在 TLS 1.3 下重连带着 `pre_shared_key` 扩展会让连接第一包长度剧增、与刚冷启的新连有显著形态差。不过大多数常规 HTTPS 浏览器访问自己日常也会带着 Ticket 复用，保持与真实主流浏览器一致行为模式通常最安全自然。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '在连机场某几个标注“负载均衡”或“多线入口”节点时，偶发性刷页面出现间歇重置报错。',
      diagnosis: [
        '打开代理客户端底层内核报错日志（设置 `log-level: debug`），确认是否频繁出现 TLS 握手重连异常或 EOF 突然中断。',
        '通过连续运行 `openssl s_client -reconnect` 观察多次解析分配到的不同后端是否交替出现复用失效退化，如果确认是集群后端没同步配置导致的抖动，直接手动挑选机场名单里固定的单线实体入口节点取代不稳定的泛播自动入口。',
      ],
    },
    riskAndRollback: {
      riskNote: '若使用 Nginx/Caddy 自建多层集群反代却自己盲目开启 `ssl_session_tickets on` 并放进不同虚拟机同时没有同步共享 `ssl_session_ticket_key` 文件，将会持续发生跨机器票据解析失败强制打回慢速握手的折腾隐患。',
      rollbackSteps: [
        '在自建多节点无中心键同步器的普通集群上，如果不打算配共享密钥，干脆显式配置关闭跨机无共享 Ticket（或者交由同源 IP 粘滞调度 Sticky IP 保证同一用户回访同一节点）。',
        '若怀疑客户端本地持有了错误/损毁缓存的旧会话状态引发某域名打不开，完全重启代理软件内核以刷新内存中持有的 TLS 会话池。',
      ],
    },
    faqs: [
      {
        q: 'VLESS + Reality 协议里边需要我自己额外操心配置 Session Ticket 吗？',
        a: '不需要操心！Reality 的合法身份确认完全直接依托每条新请求由共享公私钥加密混进 32 位 SessionId 校验并动态跟后端交互协商，不走普通传统 Web 服务器自签 Ticket 池机制。',
      },
      {
        q: '会话恢复开着会占用客户端很多额外的内存空间吗？',
        a: '几乎为零，每条域名缓存的一份会话状态票据仅仅占用数百字节内存空间，现代哪怕百元手机上都能轻轻松松存储成千上万条没有任何压力。',
      },
    ],
    references: [
      { label: 'IETF RFC 8446: TLS 1.3 Pre-Shared Key & Session Resumption', url: 'https://datatracker.ietf.org/doc/html/rfc8446#section-2.2' },
      { label: 'OpenSSL s_client Command Reference', url: 'https://www.openssl.org/docs/manmaster/man1/openssl-s_client.html' },
    ],
    relatedSlugs: [
      'quic-0rtt-handshake-vs-tcp-tls-1-3-latency',
      'bgp-anycast-edge-ingress-and-latency-trap',
      'tls-unexpected-eof-and-ssl-certificate-errors-in-cli',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'yinxingren'],
    diagramId: 'TK-SVG-15',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-115',
    slug: 'early-data-0rtt-ws-and-trojan-compatibility',
    shelf: 'C3',
    title: 'WebSocket `max-early-data: 2048` (`?ed=2048`) 到底节省了什么？实测首包合并与网关截断兼容问题',
    seoTitle: 'WebSocket ed=2048 early-data原理与报错：省去1 RTT与反代头长度超限修复',
    seoDescription: '解析WebSocket代理节点尾部携带?ed=2048与Mihomo max-early-data参数的工作原理，展示如何借Sec-WebSocket-Protocol节省1个RTT，同时警示Nginx/CDN标头超限引发400/502报错的规避规范。',
    primaryKeyword: 'WebSocket ed=2048 early-data原理与报错',
    searchIntent: '参数调优 / WS',
    lead: '翻看机场导入出来的节点详情参数，哪怕同样是跑 WebSocket (WS)，细心一点就能发现有些节点地址栏末尾乖乖挂着一串像小尾巴似的 `path: /ws?ed=2048`，或者单独多出一行 `max-early-data: 2048`。有些老手一拍大腿教人“无脑加上这玩意能降延迟翻倍”，结果自己一抄配置把 `ed` 加到别人没开支持的机场节点上，所有节点直接报 400 错误停摆！',
    principleSummary: '普通 WebSocket 连接有个天生痛点：客户端必须先发一通标准 HTTP GET Request 申请“Upgrade 到 WebSocket”，死死干等远方服务器回一句“101 Switching Protocols”过来——**整整白白浪费掉 1 个宝贵的往返 RTT** 才开始发第一组真正你想浏览的数据。为了抢回这趟等待时间，支持 Early Data 机制的内核允许把这最初的一小截净载荷（如前 `2048 字节` Base64 编码）直接生塞进那第一条 HTTP Upgrade 握手请求里面的 **`Sec-WebSocket-Protocol` HTTP 请求头**，跟建连请求一并直发服务端实现 **WS 0-RTT** 抢跑！',
    sections: [
      {
        heading: '为什么最多常设 `2048`，不能填个 `65535` 一把梭发完？',
        paragraphs: [
          '原因全都写在浏览器和网关的 HTTP Header 限制死框框里！你想啊，把第一批流量编码塞进 `Sec-WebSocket-Protocol` 本质上就是把传输的数据流伪装拼接成一条超长无比的 HTTP Request Header。',
          '大部分公网 Nginx 默认整个请求头缓冲上限只有 `4KB–8KB`，而经过 Base64 编码后数据体又会膨胀足足 33%！如果你填入 `max-early-data: 2048`，折算成 Base64 字符串加上原本的路径、Host 和 Cookie 等头已经快逼近 3KB 以上。如果你自己敢异想天开手贱写个 `8192` 或 `16384`，前置 Cloudflare CDN、Nginx 反代甚至某些严苛网关一看 HTTP 头部畸形超大直接一巴掌甩回 **`HTTP 400 Bad Request`** 或 **`431 Request Header Fields Too Large`** 瞬间掐死连接！',
        ],
      },
      {
        heading: 'Mihomo 与 Xray 配置中 `max-early-data` 与标头名称的严格协同',
        paragraphs: [
          '更易栽跟头的细节在于两端“暗号对齐”。在 Mihomo/Clash 家族写法里，`max-early-data: 2048` 必须和 `early-data-header-name: Sec-WebSocket-Protocol` 成双成对；但在某些由机场自己拼装 `path: /ray?ed=2048` 的订阅转入时，客户端的解析引擎会自动识别这串 URI query 参数将其拆解映射到核心对应配置上去。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo 中合法且安全的 WebSocket Early Data (0-RTT) 节点示范',
          code: `- name: "WS-ZeroRTT-Demo"
  type: vless
  server: cdn-edge.example.com
  port: 443
  uuid: 00000000-0000-0000-0000-000000000000
  network: ws
  tls: true
  ws-opts:
    path: "/stream"
    headers:
      Host: cdn-edge.example.com
    max-early-data: 2048
    early-data-header-name: Sec-WebSocket-Protocol`,
        },
      },
      {
        heading: '重要安全避坑：不要给不支持 `?ed=` 的后端强行开启并核查服务端版本',
        paragraphs: [
          '并不是全宇宙所有接受 WebSocket 的服务器都听得懂 Early Data 魔法。如果机场节点服务端根本是老版本配置或者自写普通中转网关（没有解析 `Sec-WebSocket-Protocol` 内嵌首包的逻辑），你单方面硬给客户开启后发过去，服务器极有可能拿这串超长加密乱码当作普通的未知子协议名拒接、或者因为后面紧跟的载荷缺了头部认证信息直接断开连接。因此只有明确确认过服务端（Xray-core / sing-box / Mihomo）兼容支持时才应启用它。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '手工加上 ?ed=2048 或 max-early-data 后，连 CDN 节点报 400 Bad Request / 502 Bad Gateway。',
      diagnosis: [
        '优先排查是否 `max-early-data` 数值设得偏大，或者节点同时自带了极长无比的自定义路径/额外 `Cookie/Headers` 导致最终 HTTP 头部总和超过了前置 CDN 的最大尺寸限额（尝试调小到 `2048` 或 `1024`，甚至临时删掉测试）。',
        '若把 `max-early-data` 彻底删除恢复正常连通，说明当前选用的中间过桥服务器（或特定 WAF 网关）明确屏蔽过滤了超长 `Sec-WebSocket-Protocol` 头字段。',
      ],
    },
    riskAndRollback: {
      riskNote: '在极度严格的特定公网审查与检测设备视野里，每次常规访问网站都要带上一大串几千字节无意义的随机高熵 Base64 字符塞进 `Sec-WebSocket-Protocol` 头部发出，在特征统计分布上比起纯洁正常的短 WS 握手更加突兀反常。',
      rollbackSteps: [
        '如果遇到节点在加上 Early Data 之后频繁被中间企业路由丢包或遭到未知错误拦截，删掉 `max-early-data` 与 `early-data-header-name` 两项回退常规标准 1-RTT 握手即可。',
        '记住日常看大码率视频或下载文件时，这省下来的几十毫秒单次握手体感极小，切勿为了省这 1 个 RTT 去硬扛兼容性故障。',
      ],
    },
    faqs: [
      {
        q: '为什么有的链接路径里已经写了 `/ws?ed=2048`，配置底下却不用再单独写 `max-early-data`？',
        a: '这是 Xray/V2Ray 订阅分享 URI 衍生出的便捷解析习惯：当你把 `/ws?ed=2048` 作为路径写入节点数据时，Xray-core 以及兼容它的现代内核（如 sing-box/Mihomo 部分导入解析器）会自动识别 `?ed=` 后缀，内部自动拆分并把对应的 2048 字节设定映射给 `early-data` 执行。当然为了防止解析器不识别，直接在 YAML 里明写 `max-early-data: 2048` 最标准明确。',
      },
      {
        q: '开启 Early Data 是不是让普通 Trojan-WS 也能瞬间变更快？',
        a: '是的，只要你的传输层用的是 WebSocket（不管是搭配 VMess-WS、VLESS-WS 还是 Trojan-WS）且后端服务端支持解析对应头部，均可用同等机制砍掉握手阶段多出的那一个来回 RTT；但对于直连纯裸 TCP 的 Trojan/VLESS 则完全用不到也不存在 WS Early Data 的概念。',
      },
    ],
    references: [
      { label: 'Mihomo WebSocket Early Data Configuration Docs', url: 'https://wiki.metacubex.one/config/proxies/#websocket' },
      { label: 'sing-box WebSocket Transport Reference', url: 'https://sing-box.sagernet.org/configuration/shared/v2ray-transport/#websocket' },
    ],
    relatedSlugs: [
      'grpc-vs-ws-vs-xhttp-cdn-transport-comparison',
      'http-h2-vs-ws-vs-tcp-raw-overhead-benchmark',
      'quic-0rtt-handshake-vs-tcp-tls-1-3-latency',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'tiziyun'],
    diagramId: 'TK-SVG-14',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-116',
    slug: 'dial-timeout-and-tcp-keepalive-idle-tuning',
    shelf: 'C3',
    title: '移动端切网或久置后第一下网页打不开？代理内核 `keep-alive-interval` 与空闲连接清理策略',
    seoTitle: '代理软件闲置后第一次打开网页卡顿：keep-alive-interval与TCP保活调优',
    seoDescription: '揭秘手机切WiFi或电脑休息十来分钟后重启浏览第一下必定卡死十秒钟的NAT状态表超时根因，详解Mihomo的keep-alive-idle/keep-alive-interval精准参数调优策略。',
    primaryKeyword: '代理软件闲置后第一次打开网页卡顿',
    searchIntent: '客户端调优 / 断流修复',
    lead: '用手机或笔记本挂着代理干活，你一定遇过这种超级烦人的体验：出去接杯水或者切一下台，电脑锁屏十多分钟没动网络，回来坐下刷新一下刚才挂着的网页标签或 ChatGPT——页面像掉线一样白屏转圈足足卡死十来秒才突然猛地弹出来，可紧接着后面的浏览又飞快流畅！这个经典的“回光返照式初见卡死”，全因中间路由器的 NAT 状态表早就偷偷把你的连接扔了，你的客户端却还蒙在鼓里死等半开连接超时。',
    principleSummary: '为了节省路由表内存，家里光猫、运营商宽带网关和小区 NAT 设备都会悄悄定期清理静默超过 `120–300 秒` 无数据包交互的 TCP 连接记录；等到你端着咖啡回来恢复操作时，客户端程序根本不知道旧 TCP 早就被中间路由器单方面销户（Half-Open Connection），依然尝试沿那根实际上已经不通的“死管子”发请求——结果只能硬生生干熬到系统 TCP 指数退避重传超时（RTO，常耗掉 `5–15 秒`）才发觉死了重新建连！借助合理的 **`keep-alive-idle`** 与 **`keep-alive-interval`** 心跳保活探测，就能提前在几秒内快速侦测踢掉废连接或续命活连接。',
    sections: [
      {
        heading: '如何正确设置 `keep-alive-idle` 与 `keep-alive-interval`',
        paragraphs: [
          '现代桌面/路由代理核心（如 Mihomo）自带了细粒度长连接维护调优参数：`keep-alive-idle` 设定在连接毫无动静多少秒后才开始派出保活探测帧（默认有时长达 600 秒太懒散了！远远晚于普通路由器 180 秒 NAT 老化时间）；`keep-alive-interval` 控制在没收到对端回复后隔几秒发下一个试探，连续失败几回合即立刻狠心撕毁重建，无需傻傻苦等几十秒操作系统超时。',
          '不过在**手机客户端（电池供电设备）上设定保活必须保持极其克制！** 如果你脑子一热把客户端心跳设为每 `3 秒` 全局扫一遍保活，原本在口袋里休眠的 5G 射频模组就会被你全天候强行高频唤醒，手机不用半天电就耗空发烫。在移动端一般由系统切换事件自动清池，或者设定保守些的 30–60 秒，仅向当前存在持久待机池子的节点放行轻量探针。',
        ],
      },
      {
        heading: '桌面客户端/软路由防半开卡死调优片段',
        paragraphs: [
          '如果你的日常环境是在插着电源办公的台式机、笔记本或者家里的 OpenWrt 软路由网关上用代理，可以在通用全局参数区块适度收紧空闲探测周期（如 `keep-alive-idle: 60`、`keep-alive-interval: 15`）同时配合 `tcp-concurrent` 并发探测策略，几乎能在回到工位的瞬间斩断僵尸连接零感知建新流。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo 桌面及常电网关防假死 KeepAlive 配置参考',
          code: `# 适用于插电办公笔记本、台式机及旁路由（降低死连接造成的十秒级卡顿）
keep-alive-idle: 60
keep-alive-interval: 15

# 并发尝试（同时向双栈/多IP发起并选取最先回应，防单边黑洞僵死）
tcp-concurrent: true`,
        },
      },
      {
        heading: '为什么“手动切网络（Wi-Fi 切热点）”仅靠 KeepAlive 也得等好几秒？',
        paragraphs: [
          '要注意物理层面切换网卡（IP 地址直接变成了另一个）与单纯静默久置的不同：刚切完 IP 后你本机上的所有老 TCP Socket 原本绑着的还是旧源 IP 地址，注定已经彻底物理作废。这种场景下与其苦等任何心跳检测，不如开启现代客户端界面自带的**“网络变动时自动清理旧活跃连接”**功能（在 Clash Verge / FlClash / Stash 中往往在系统设置里有类似网络切换自动断开重连或刷新开关），让内核瞬间大刀阔斧清空废池直接以新 IP 立即发流。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '哪怕调了 keep-alive，使用 Claude Code / SSH / Docker 等长连接终端只要呆 3 分钟不动，就必报错 Broken pipe / EOF。',
      diagnosis: [
        '注意分清到底是谁先掐断的闲置长连接！除了本地路由器会清理闲置 NAT，部分机场落地机自己的 Nginx/Xray 入站端也可能会有较短的空闲 Timeout（如 `300s` 无流量断开）。',
        '针对 SSH 或长耗时工具自身，除了在代理层设置保活，必须在应用工具自身（如 `~/.ssh/config` 设置 `ServerAliveInterval 30`）也发送应用层心跳帧以保持信道实质活跃（KeepAlive 仅在传输层试探，部分中间件不认纯零字节 KeepAlive 仅认有效载荷交互）。',
      ],
    },
    riskAndRollback: {
      riskNote: '把 `keep-alive-idle` 设定得极端短促（比如 `5` 秒）配合海量并发连接（上千条活跃代理流），不仅会狂刷大量毫无用处的空心跳包唤醒移动基站费尽手机电量，还可能让部分严控端口包频率的老旧企业网关将其视作异常空扫描。',
      rollbackSteps: [
        '在手机/移动设备上若发现配置后发烫耗电剧增，立即删除客户端自定义覆写里的极短 `keep-alive` 参数，回退系统内置的温和默认间隔。',
        '若启用 `tcp-concurrent: true` 后在家里老旧低规格光猫上引起连接表 `conntrack` 并发数激增卡死，关闭并发拨号即可恢复稳健。',
      ],
    },
    faqs: [
      {
        q: '浏览器打不开卡十秒的时候，把代理软件页面开关重新按一下马上就好了，这是为什么？',
        a: '因为你在开关重启（或点界面“断开全部连接”）的那一刻，代理内核强行把系统里所有已经变成僵尸的半开旧连接句柄瞬间摧毁释放；你再刷网页，内核只能老老实实通过新建立的生龙活虎 TCP 连接出去，所以马上恢复秒开。',
      },
      {
        q: 'sing-box 里面有类似的空闲清理和保活控制字段吗？',
        a: '有的，在 sing-box 的 Outbound Dial Fields（共享拨号参数）中可以使用 `"tcp_keep_alive"`、`"tcp_keep_alive_interval"` 以及 `"connect_timeout"` 来精确控制每个连接建立与保活探测的耐心上限。',
      },
    ],
    references: [
      { label: 'Mihomo General Keep-Alive Options Docs', url: 'https://wiki.metacubex.one/config/general/' },
      { label: 'sing-box Shared Dial Fields (tcp_keep_alive)', url: 'https://sing-box.sagernet.org/configuration/shared/dial/' },
    ],
    relatedSlugs: [
      'windows-tun-interface-metric-and-wifi-switch',
      'wifi6-and-wifi7-roaming-dropouts-with-tun',
      'ssh-over-socks5-jump-host-and-keepalive',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'shandianshu'],
    diagramId: 'TK-SVG-16',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-117',
    slug: 'http3-and-quic-blocking-on-enterprise-wifi',
    shelf: 'C3',
    title: '公司/校园 Wi-Fi 封死全部 UDP 443 端口怎么办？Hysteria 2 / TUIC 回落至 VLESS TCP 策略',
    seoTitle: '公司网络屏蔽UDP导致Hysteria2连不上：Fallback混合策略组毫秒切换配置',
    seoDescription: '解决企业办公WiFi、酒店或校园网一刀切拦截UDP 443与高位UDP端口导致QUIC代理全挂的问题，教你配置Mihomo fallback策略组并在毫秒内回落至标准TCP 443节点。',
    primaryKeyword: '公司网络屏蔽UDP导致Hysteria2连不上',
    searchIntent: '受限网络 / 协议回落',
    lead: '昨晚在家里用 Hysteria 2 或 TUIC 节点刷得畅快淋漓，第二天兴冲冲拎着笔记本连上公司内网或者大学校园网——好家伙，软件里面点测速这批节点全军覆没显示 `timeout` 变红，可换成普通 TCP 443 节点马上又恢复如初！这不是节点宕机了，而是绝大多数企业级边界防火墙默认把“所有非 DNS 的外发 UDP 端口”一刀切地扼杀在了摇篮里。',
    principleSummary: '出于防范企业内部带宽被视频会议/云游戏 P2P/BT 抽空以及安全审计简化等考量，校园网和公司硬件防火墙对出站规则常采取最严苛的放行白名单：只允许正常网页 **TCP 80 与 TCP 443** 出网，除了内网指定 53 端口以外的所有 UDP 包（包括 `UDP 443` 用于 HTTP/3、QUIC 甚至部分高位端口）一律悄无声息丢弃黑洞（Silent Drop）。面对这种硬物理隔离，客户端必须同时备有基于常规 TCP 443 的备用路径，借助 `fallback` 或 `url-test` 故障自动转移分组无缝无缝接管。',
    sections: [
      {
        heading: '快速检验是不是公司网关硬封了所有出网 UDP 端口',
        paragraphs: [
          '在动手疯狂改代理配置怀疑自己软件出 Bug 之前，花三秒钟在终端用工具测试一下外网已知高可用 UDP 接口（比如尝试直连外部公共 DNS 或 QUIC 测试口），就能秒级断案确认是不是单位网络根本不准发 UDP 出门。',
        ],
        codeBlock: {
          lang: 'bash',
          title: 'Linux / macOS 排查当前 Wi-Fi 是否全面拦死 UDP 出网连通性',
          code: `# 1. 尝试探测公网可信节点 UDP 443（注意 UDP 无连接状态，需配合工具或直接观测 curl --http3）
nc -zvu -w 3 1.1.1.1 443

# 2. 若单位网管仅放行 TCP 80/443，同时可测试 TCP 443 是否通畅对照
nc -zv -w 3 1.1.1.1 443`,
        },
      },
      {
        heading: '部署 Mihomo `fallback` 跨协议容灾混合策略组',
        paragraphs: [
          '切勿把你主力唯一策略组死死全部锁在纯 Hy2 / TUIC 协议群里！最稳妥的工程方案是打造一个由不同底层协议混编的 `fallback`（故障自动转移）策略组：排位靠前放你爱用的低延迟高速节点（或主力专线），**末尾压阵必须塞入经过真实验证走纯正 `TCP 443` 端口的标准节点（如 Trojan-443 / VLESS-TLS-443 / WS-TLS-443）**。平时在家 UDP 通畅就自动走前面；一旦进到严封 UDP 的企业环境，探针测不到前排响应，策略组自动瞬间切换末尾 TCP 443 保底节点实现“不断网无感知上班”。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo 跨越企业 UDP 封锁的混合协议 fallback 策略组写法',
          code: `proxy-groups:
  - name: "🚀 自动防封切线"
    type: fallback
    url: "https://www.gstatic.com/generate_204"
    interval: 180
    tolerance: 50
    proxies:
      - "HK-Hy2-高速节点"      # 在家里时优先使用（若在公司超时即自动跳过）
      - "JP-TUIC-低延迟"       # 备选 QUIC
      - "HK-Trojan-TCP443"    # 穿透公司 TCP 443 防火墙核心保底
      - "US-VLESS-WS-443"     # 极端环境下纯 HTTPS 特征兜底`,
        },
      },
      {
        heading: '警惕更深一步的限制：强制走企业内网 HTTP 显式网关（Proxy Gate）',
        paragraphs: [
          '极少数金融、国企、涉密研发内网甚至连直接的 `TCP 443` 都不许终端裸连，所有电脑访问互联网必须经过公司指定的一台内网 `10.x.x.x:8080` HTTP 代理网关才能吐出去！碰到这种最顶级的封闭局域网，别说 UDP 死光光，连普通 TCP 直连都会卡死，切忌违反公司明令合规规定强绕安全审计——个人私有笔记需求应当使用自带流量手机热点并彻底做好设备网络物理边界切分。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '在公司明明已经切到了 TCP 443 备用节点，可打开网页还是老转圈甚至部分软件报错。',
      diagnosis: [
        '查一下是不是开了浏览器默认的 HTTP/3 (QUIC) 开关或代理配置里忘了关直连 QUIC，导致虽然走代理选了 TCP 节点，可部分绕开代理直连走本地直出的请求或内部探测被公司网关拦下。',
        '打开代理软件日志，确认当前公司分配下发的内网 DNS 是否劫持拦截了机场域名，如果是请启用客户端内置受保护加密 DoH（并直接经由那条通畅的 TCP 443 代理出站解析）。',
      ],
    },
    riskAndRollback: {
      riskNote: '如果单位企业 IT 政策明确严令禁止在办公内网接入设备私自架设外部加密代理网关或强制实行内网透明流量审计，擅自使用个人梯子接入公司内网存在触发内部信息安全告警甚至违反劳动纪律的风险，切勿以身试法。',
      rollbackSteps: [
        '在高度严格的办公网中遇 `fallback` 不断疯狂轮询报错或触发内网安全报警，立即断开办公机上的第三方 TUN 连接并切回公司授权的办公内网环境。',
        '个人学习资料检索等操作改由自己独立的手机 5G 网络或合规自带私人设备连接手机热点完成，做到物理环境完全合规隔离。',
      ],
    },
    faqs: [
      {
        q: '为什么 `UDP 443` 明明也是 443，公司防火墙还要连它也封死？',
        a: '因为传统企业安全合规审计设备大多深度擅长拆解并管理基于 TCP 的 HTTP/HTTPS 流量，对相对难以深度审计追踪且易产生爆量 P2P 的 UDP 443 (QUIC/HTTP3) 干脆默认封禁，逼迫 Chrome 等浏览器自己回落成老老实实的 TCP HTTP/2 以方便企业防火墙监控管理。',
      },
      {
        q: 'Fallback 的 `interval`（测速间隔）设为几秒才不会一直浪费机场流量或漏掉检测？',
        a: '设为 `120` 到 `300` 秒（2–5 分钟）之间最合适；太短如 10 秒会让客户端整天不停向外发探测包浪费机场额外连接数且容易打乱长连接状态；如想离开公司回屋瞬间切换，手动点开软件点一次“测延迟”立即就能跳回首选高速节点。',
      },
    ],
    references: [
      { label: 'Mihomo Proxy-Groups (fallback) Spec', url: 'https://wiki.metacubex.one/config/proxy-groups/fallback/' },
      { label: 'IETF RFC 9000 & Enterprise QUIC Fallback Practice', url: 'https://datatracker.ietf.org/doc/html/rfc9000' },
    ],
    relatedSlugs: [
      'hysteria2-port-hopping-dnat-and-isp-throttling',
      'corporate-proxy-pac-and-personal-proxy-isolation',
      'mihomo-url-test-fallback-and-load-balance-groups',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-17',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-118',
    slug: 'alpn-negotiation-h2-http11-h3-mismatch-errors',
    shelf: 'C3',
    title: 'ALPN 协商不匹配直接握手断开：`["h2", "http/1.1"]` 与 `["h3"]` 在不同协议中的正确填写规范',
    seoTitle: '代理配置ALPN h2 http/1.1报错排查：Trojan/gRPC/Hy2协议ALPN对照规范',
    seoDescription: '彻底讲清TLS应用层协议协商(ALPN)在Trojan、VLESS WebSocket、gRPC及Hysteria 2中的正确填写规则，避免因填写h2或h3错配导致服务器直接RST连接断开，附openssl探测命令。',
    primaryKeyword: '代理配置ALPN h2 http/1.1报错排查',
    searchIntent: '排障实操 / TLS 参数',
    lead: '自己微调订阅或者手工抄写一条节点参数时，其他 IP、端口、UUID 甚至密码都核对得一字不差，偏偏怎么连接都是直接 `connection reset by peer` 握手瞬间秒断——把所有参数扒出来一行行对照，才发现卡在一个平时极其不起眼的两个字数组上：**`alpn`**。',
    principleSummary: 'ALPN（Application-Layer Protocol Negotiation，应用层协议协商，规范见 RFC 7301）是藏在 TLS `ClientHello` 扩展包里的一张小清单，客户端用它提前向服务端打招呼：“我接通 TLS 后准备说哪种高层 HTTP 协议方言？（`h2` HTTP/2、`http/1.1` 还是 QUIC 专用的 `h3`？）”。如果客户端乱写了一个对方服务器端口根本没启用的 ALPN（比如给后台只跑 `HTTP/1.1` WebSocket 升级的服务端硬塞了个 `alpn: ["h2"]`，或者给基于 TCP 的 Trojan 错塞进了 `h3`），服务端安全网关会直接拒绝对话断开！',
    sections: [
      {
        heading: '主流代理传输层协议各自对 ALPN 的严苛死要求',
        paragraphs: [
          '填写 ALPN 时最常见的工程故障重灾区，集中发生在“不同底层传输协议之间跨界胡乱套用现成参数模板”导致服务端协商握手立即中止的场景，各协议硬性要求对照如下：',
        ],
        bullets: [
          '**VLESS + gRPC / HTTP/2 通道**：底层跑死 HTTP/2，ALPN 必须支持且强烈建议明确写为 `["h2"]`（绝不能写死只有 `http/1.1`，否则直接废掉 HTTP/2 多路复用直接断联）。',
          '**VLESS / VMess + WebSocket (WS)**：传统基于 `HTTP/1.1 Upgrade` 机制！如果经过前面挂有强制只提供 H2 而不支持 WS over H2 回源的反代时，客户端乱写成仅 `["h2"]` 就会卡死在无法触发 `101 Switching Protocols`！正确安全做法是写 **`["http/1.1"]`** 或者遵循标准兼容排序留空。',
          '**Trojan / VLESS TCP (及通用伪装 TLS)**：若后端反代同时支持完整网站响应，经典 Chrome 默认顺序是 `["h2", "http/1.1"]`。',
          '**Hysteria 2 / TUIC v5 (QUIC 协议群)**：运行于 QUIC 之上，对应的专属标准值是 **`["h3"]`**（不可误填成 `http/1.1`）。',
        ],
      },
      {
        heading: '用 `openssl s_client -alpn` 探测目标节点真实可接受清单',
        paragraphs: [
          '万一买了个新面板参数不全、或者自己调整服务器反代忘记配全兼容，不需盲目瞎猜，直接在终端用 OpenSSL 往目标端口投石问路，服务端协商后真实选定哪个标签一秒原形毕露。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '探测某 TLS 节点端口服务端真实回吐的 ALPN 协议值',
          code: `# 1. 尝试带 h2, http/1.1 问路，看 Server ALPN protocol 最终选中项
openssl s_client -connect edge.example.com:443 -alpn h2,http/1.1 </dev/null 2>&1 | grep -i "ALPN protocol"

# 2. 如果明确连接 WebSocket 节点总失败，单独测试仅带 http/1.1 是否能成功握手
openssl s_client -connect ws-node.example.com:443 -alpn http/1.1 </dev/null 2>&1 | grep -E "Verify return code|ALPN protocol"`,
        },
      },
      {
        heading: 'Reality 协议下需要手动乱改 `alpn` 吗？',
        paragraphs: [
          '使用 **VLESS + Reality** 的读者尤其注意一点：Reality 没有自己真实的服务器配置，它是靠实时透传你配置里填写的伪装大站（`serverNames`）去完成客户端端握手应答的。在通用客户端规则下，Reality 通常并不由用户手工强设冲突 `alpn`，而是直接把一切 TLS 参数全权托管给对应的 uTLS `client-fingerprint`（比如模拟 Chrome 会自然发出真实 `["h2", "http/1.1"]`）去匹配目的真站。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '导入 WebSocket 过 CDN 的节点之后，客户端日志反复抛出 websocket: bad handshake 或 TLS 协商立刻中止。',
      diagnosis: [
        '优先排查节点 `alpn` 数组中是不是被人手误多填了 `h2` 到最前面（对普通依赖 HTTP/1.1 Upgrade 的 WS 代理而言，把 `alpn` 修改成仅保留 `["http/1.1"]` 或彻底清空留默认往往一秒迎刃而解）。',
        '针对 `gRPC` 节点报错连不上时反过来查：确保服务端及前置反代都明确打开了 HTTP/2 支持且客户端 `alpn` 包含 `h2`。',
      ],
    },
    riskAndRollback: {
      riskNote: '强行向追求隐蔽拟态的节点配置文件注入不伦不类、极罕见顺序的自定义 `alpn` 字符串清单（比如故意在常规 TCP 443 请求里带入完全奇怪的不合标准标识），会瞬间破坏 uTLS 精心构造的指纹一致性导致极易被特征识别。',
      rollbackSteps: [
        '若是修改本地个人覆写脚本后突然无法连接某几条机场线路，删掉覆盖的 `alpn` 字段回归机场原始下发值即可瞬间恢复。',
        '若自己搭服务面对不同客户端总报不兼容错，排查前端 Nginx `listen 443 ssl http2;` 指令及证书配置确保能稳妥向下优雅协商兼容。',
      ],
    },
    faqs: [
      {
        q: '如果我在配置文档里干脆完全不填 `alpn` 这一行，让客户端留空可以吗？',
        a: '对于大部分传统基于标准默认逻辑的场景是可以的——很多内核在留空时会根据当前选定的传输类型自动套入合理默认 ALPN（比如 WS 自动带 `http/1.1` 甚至省略、QUIC 自动默认 `h3`、普通 TCP TLS 带全双默认列表）。只有遇到特殊强制指定协议（如某服务端严格检验 `alpn` 必须等于某种单一标记才放行）或错用订阅转换模板错填了冲突值时，才必须精准人工干预纠正。',
      },
      {
        q: '配置里写成 `alpn: [h2]` 和写 `alpn: ["h2", "http/1.1"]` 对速度有什么实质影响吗？',
        a: '速度完全不会因为这一项写 1 个还是 2 个而变快！数组本质上是给客户端和服务器协商提供按优先级排序的备选能力表，真正决定后续跑在哪个版本上的，是服务器看了你的列表挑出它自己能支持的最高优先级哪一项。',
      },
    ],
    references: [
      { label: 'IETF RFC 7301: TLS Application-Layer Protocol Negotiation (ALPN)', url: 'https://datatracker.ietf.org/doc/html/rfc7301' },
      { label: 'Mihomo TLS & ALPN Proxy Specs', url: 'https://wiki.metacubex.one/config/proxies/' },
    ],
    relatedSlugs: [
      'grpc-vs-ws-vs-xhttp-cdn-transport-comparison',
      'utls-clienthello-fingerprint-mimicry-explained',
      'skip-cert-verify-security-risk-and-mitm-defense',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-18',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-119',
    slug: 'skip-cert-verify-security-risk-and-mitm-defense',
    shelf: 'C3',
    title: '永远不要盲目开启 `skip-cert-verify: true`：跳过证书校验如何让你的机场流量暴露在中间人劫持下',
    seoTitle: 'skip-cert-verify开启安全风险解析：中间人MITM劫持原理与正确修复指南',
    seoDescription: '用直观网络工程视角剖析在Clash/sing-box节点中盲目打开skip-cert-verify(insecure: true)带来的严重安全危机，演示关闭CA验证如何令机场订阅密码及传输明文直接遭中间人窃取，并给出安全替代方法。',
    primaryKeyword: 'skip-cert-verify开启安全风险解析',
    searchIntent: '安全原则 / TLS 校验',
    lead: '在论坛问答区或某些不负责任的视频教学里，只要有人问“我的机场或自建节点报错 `x509: certificate signed by unknown authority` 怎么办”，底下一堆回复想都不想就甩一句：“在配置里把 `skip-cert-verify` 改成 `true` 不就完事了嘛！”——这种图一时痛快直接**废掉全链路最核心加密防线**的操作，堪称代理安全习惯里的头号坏榜样。',
    principleSummary: '加密算法（AES/ChaCha20）只能保护数据传给“正在跟你对话的那个对象”路上不被旁人偷看，但它**回答不了“对面跟你握手的到底是不是真机场服务器，还是藏在半路假冒你服务器的中间人黑客（MITM）”**——完成身份验真全靠系统去核对服务器发来的数字证书是不是由受信任权威机构（CA）颁给真正域名的。一旦你在配置里冷漠地写下 `skip-cert-verify: true`（或 Xray/sing-box 里的 `insecure: true`），就等于蒙上眼睛对全天下所有自称服务器的人说：“不管你是谁、拿一张用记事本胡乱伪造的假证书过来我照信不误！”',
    sections: [
      {
        heading: '打开 `skip-cert-verify: true` 之后中间人能偷走你什么',
        paragraphs: [
          '设想一个真实存在的危险场景：你连着一家咖啡店、酒店的公共 Wi-Fi，甚至身处一条存在恶意流量监控嗅探的受控网关内网，正使用着 `Trojan` 并且开了 `skip-cert-verify: true` 去连机场节点。',
          '此时处于中间路段的攻击者不需要去攻破远在海外的真机场服务器——他只需直接就在网关上面自己用软件 1 秒生成一张写着你机场域名、却由攻击者自己私钥签发的**虚假冒牌自签证书**，拦截你的连接并假扮机场完成 TLS 握手！因为你开启了跳过验证，你的代理客户端毫无察觉、乖乖信任了这个假冒节点，下一秒就把你账号里能鉴权的 **Trojan 明文 SHA-224 凭证哈希或密码** 直接双手送进攻击者口袋，同时连着你随后在管道内发的所有非强端到端 HTTPS 报文以及访问意图（SNI/DNS 查询全部明细）都在网关面前一览无余！',
        ],
      },
      {
        heading: '不用 `skip-cert-verify: true` 的四大正确排障解法',
        paragraphs: [
          '遇到节点证书验证报错时，先搞清楚为什么报错（95% 情况并非证书真坏了，而是 `sni` 填错或系统 CA 陈旧），绝不第一时间靠蒙住眼睛解决报错：',
        ],
        codeBlock: {
          lang: 'yaml',
          title: '正确利用 sni 对齐或证书指纹 (fingerprint/pcs) 替代危险的跳过校验',
          code: `# ❌ 极度危险：彻底关闭所有证书合法性审核（任人假冒）
# skip-cert-verify: true

# ✅ 正解 A：当 server 写的是直连节点 IP 时，必须补充显式正确的真实域名 sni
- name: "Safe-IP-Direct-Node"
  type: trojan
  server: 203.0.113.10
  port: 443
  password: "password"
  sni: node-real-domain.example.com   # 按真实签发域名核验
  skip-cert-verify: false

# ✅ 正解 B：若自建服务端无商业域名只有自签证书，请钉死校验明确 SHA-256 指纹！
# fingerprint: "a1b2c3d4e5f6..."     # 仅信任这唯一一把自建证书公钥哈希`,
        },
      },
      {
        heading: '商业机场批量给全订阅节点加上 `skip-cert-verify: true` 是怎么回事？',
        paragraphs: [
          '你可能发现不少机场一键导出的模板里就是自带 `skip-cert-verify: true`！这是因为很多机场中转入口直接给客户下发了高频变动的直连中转 IP 或共享泛解析边缘域名（中转机上没一一给几十台独立 IP 实时续签匹配单独 TLS 域名证书），为了避免在大量不懂调整 `sni` 的小白手机上动不动报错无法使用而做出的“偷懒免报错降级处理”。作为清醒用户，如果发现自己机场某些正经绑有合法域名的节点根本不需要这个开关，完全可以使用本地脚本覆写强制将其修正为 `false` 提升防劫持等级；而在必须依赖自签证书自建时，请严格使用 **`certificate` 公钥锁死或 SHA-256 指纹固定校验**。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我把 `skip-cert-verify` 改回 `false` 后，所有节点立马全部失效报错 certificate is valid for *.other.com, not xxx。',
      diagnosis: [
        '仔细看报错提示里写着证书本来是签给哪个域名（比如签给 `relay-cdn.example.net`），而机场下发节点把 `server` 填了裸中转 IP 却忘了配对正确的 `sni`。只要如实填入该合法对应域名至 `sni`，即可在严格校验下完全跑通。',
        '如果确实是机场采用偷懒的“假证书甚至过期多年假域名”（如中转机随便挂了个自签 `bing.com` 证书充当载体）且无法改变对方服务器配置，在彻底更换更规范可靠的机场前，需明确认知在此类节点上切忌走非加密 HTTP 明文流量或极高敏感内部系统凭证。',
      ],
    },
    riskAndRollback: {
      riskNote: '若你所处的不受信任网络在发现你的连接忽略证书检验时发起主动代理重放欺骗，除了中间信息泄密外，还可能把你导流进诱导钓鱼的恶质网页返回页。',
      rollbackSteps: [
        '如果在覆写脚本中全局将全部未知结构的第三方旧机场订阅一刀切设置 `skip-cert-verify: false` 后导致急需用网全断，先针对单条真正用有合法规范证书（有正确配置域名与 `sni`）的专线主力节点保持严格校验启用；对确实使用无正规域名中转机的临时节点做孤立分组降级处理并尽快替换服务商。',
        '在本地系统层面若遇到所有正规知名大型网站（Google/GitHub）走代理都报证书未知错，立刻检查是不是本机系统日期时间退回到十年前或被不良流氓工具篡改注入了伪造根证书。',
      ],
    },
    faqs: [
      {
        q: '如果机场用的外层 TLS 开了 `skip-cert-verify: true`，但我在里面用浏览器访问的网站是正经 `https://`（如银行/GitHub），那我的银行密码会被中间人偷走吗？',
        a: '因为你在浏览器端访问 HTTPS 时，浏览器自己对内层站点有严苛独立的 CA 证书验证（绝不会跟着你的代理软件一起跳过检验），所以内层真实银行账号和密码内容依然处于安全端到端加密之下不被外层假机场偷看；**但是！你的代理订阅认证密码本身、以及你在里面访问了哪些域名记录（DNS/内层 SNI）以及那些老旧没开 HTTPS 的网站内容会被假冒代理中间人一览无余**。',
      },
      {
        q: '我在 Clash 配置里经常同时看到 `fingerprint` 和 `client-fingerprint`，这两个很容易搞混是一个东西吗？',
        a: '完全不是一回事！`client-fingerprint` 是用来告诉代理程序假扮什么浏览器的 **uTLS 握手指纹**（防审查识别）；而节点下的 `fingerprint`（在部分核心写法中指证书指纹 Pinning）则是你用来**反过来精准验证服务端证书公钥哈希值防假冒**的防盗门锁！写错字段会导致严重解析异常。',
      },
    ],
    references: [
      { label: 'Mihomo Certificate Pinning & Fingerprint Docs', url: 'https://wiki.metacubex.one/config/proxies/#fingerprint' },
      { label: 'IETF RFC 5280: X.509 Public Key Infrastructure Certificate Validation', url: 'https://datatracker.ietf.org/doc/html/rfc5280' },
    ],
    relatedSlugs: [
      'tls-ca-trust-boundary-never-install-unknown-root-ca',
      'alpn-negotiation-h2-http11-h3-mismatch-errors',
      'verify-official-mirror-and-anti-phishing-aff',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-13',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-120',
    slug: 'server-cipher-negotiation-and-post-quantum-x25519',
    shelf: 'C3',
    title: '后量子密钥交换 `X25519MLKEM768` 对 TLS 代理的影响：ClientHello 膨胀与旧防火墙截断隐患',
    seoTitle: '后量子TLS X25519MLKEM768代理影响：ClientHello超MTU分片与旧中间盒丢包',
    seoDescription: '科普Chrome、OpenSSL与Go内核全面部署后量子抗量子混合密钥交换(X25519MLKEM768)后，TLS ClientHello暴涨超1400字节跨两个TCP段引发老旧中间盒防火墙截断或代理uTLS报错机理及抓包诊断方法。',
    primaryKeyword: '后量子TLS X25519MLKEM768代理影响',
    searchIntent: '前沿技术 / 后量子 TLS',
    lead: '密码学界近两年的头等大事是防范“现在截获加密包存起来，等未来量子计算机出现再全盘解密”的威胁，因此 Chrome、Cloudflare 乃至 Go 语言最新标准库都在全面切换进 **后量子混合密钥交换（如标准定稿的 `X25519MLKEM768`）**。这在安全上是一场跨越，却在现实代理工程与老旧网关之间意外埋了一颗体积炸弹：**你的握手第一包突然变得太大，塞不进一根网线包里了！**',
    principleSummary: '传统的经典 `X25519` 公钥只有小巧精致的 **32 字节**，整个浏览器发出的标准 TLS `ClientHello` 加在一起才 **500 多字节**，稳稳当当缩在单一标准以太网帧（MTU ~1460–1500 字节）里发出。而混合了后量子格密码的 **`X25519MLKEM768`** 光是一次密钥分享载荷就暴增足足 **1216 字节**，把本就带有一堆扩展字段的 `ClientHello` 直接顶到 **`1600–1800+ 字节`** 以上，被迫强行撕裂成**两个连续 TCP 分段数据包**传输——于是许多老式低端防火墙、硬编码限制单包长度的路由器与老旧 DPI 解析器由于只懂得查第一个分片包头而不做流重组，直接把这条“奇怪的超级长拆包握手”丢入黑洞或强行掐断！',
    sections: [
      {
        heading: '当后量子握手跨过单个 TCP 分片边界（> 1460B）会发生什么',
        paragraphs: [
          '如果你正好处在一台几年前买的老旧企业级路由器、某种校园网硬防网关后方，或者正在通过一个不认分段重组的简陋自建转发器访问已经强制默认打开后量子 TLS 1.3 的现代网站（例如 Cloudflare/Google 全系列边缘及内嵌新版 Go `1.24+` 的客户端直连），就会撞上莫名其妙的「TLS 握手僵死不动、几分钟后报错超时，可换个老版本 `curl` 工具一试居然丝滑连通」的诡异现象。',
          '因为那些死板的中间盒设备默认假设“全天下所有正常合法的 `ClientHello` 都必须舒舒服服完整躺在同一个 TCP 数据帧（第一个 `PSH, ACK` 分片）里”：面对劈成两半发送的 `ClientHello`，中间盒在第一片里根本找不到结尾处的 SNI 字段或读取偏移错位，干脆认为这是恶意畸形攻击包直接扔掉不给过！',
        ],
      },
      {
        heading: '使用 `tshark` 观察当前 TLS 握手究竟是不是因为分片被截断',
        paragraphs: [
          '不用自己拍脑门胡乱猜测是不是网络丢包还是运营商刻意封锁：如果在本地电脑通过系统代理直连或者走自建网关遇到某些开着后量子站点的奇怪挂起，只需要本地开启抓包工具观察 ClientHello 字节数与有没有收到紧随其后的服务器回包就能一目了然。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '利用 tshark 观测 TLS ClientHello 分片体积及后量子密钥组支持情况',
          code: `# 1. 抓包查看发往目标端口 443 的首个 TLS ClientHello 总字节长及携带的 Key Share 组名
tshark -i eth0 -Y "tls.handshake.type == 1" -T fields \
  -e frame.len -e ip.dst -e tls.handshake.extensions_key_share_group

# 2. 若需暂时让特定版本 Go 或测试环境排查回退验证（比如在开发排障场景禁掉 Go ML-KEM 实验开关）：
# GODEBUG=tlskyber=0 ./your-go-binary`,
        },
      },
      {
        heading: '对代理软件用户与协议开发者有什么真实启示？',
        paragraphs: [
          '在**你与代理机场服务器这一段外层握手**中，务必保持高度同步认知：当你更新了带有新版底层 uTLS `chrome_131+` 指纹模板的代理客户端去连接 Reality 伪装站点或老服务器时，不仅要求你客户端发出完整合规的现代指纹，而且如果你所伪装的目标真大站（比如选了个还没升级或前端硬件均衡器不支持大长度 KeyShare 的冷门边缘站）卡住了，握手就会瞬间报废！另外对国内老式旁路由或者存在古董企业防火墙环境的设备而言，给本地代理内核升级配套同步新版支持分片重组或者选用兼容良好的稳定服务端集群变得格外关键。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '升级桌面最新版本 Chrome 或更新某个基于新版 Go 1.24+ 编译的代理工具后，访问部分老企业内网 HTTPS 服务或冷门地区站点卡死挂起。',
      diagnosis: [
        '使用不带后量子默认开启的老旧版本工具或带显式禁用 flag 的 Chrome 启动测试（或在命令行对比 `curl --curves X25519` 强制指定经典单曲率测试），若一秒连通则 100% 坐实正是中间盒截断了超级 `X25519MLKEM768` 长包！',
        '若发现通过自建节点代理出去访问反而秒开，恰好证明你的本地宽带网关/公司路由器或部分直连审查对大 `ClientHello` 分片存在阻塞过滤。',
      ],
    },
    riskAndRollback: {
      riskNote: '在自己开发部署的网关服务端上绝不可为了彻底逃避分片检查而私下倒退降级成极不安全的 TLS 1.1 或老旧过时弱加密曲线；若因现实古董中间路由器兼容冲突暂需关闭抗量子特性，只应限制在标准 `X25519` 安全现代曲线降级排障。',
      rollbackSteps: [
        '如果是自研/本地运行的开源工具升级到新 Go 编译版后在极端老硬件内网报错，临时设定环境变量 `GODEBUG=tlskyber=0` 验证是否是新特性导致。',
        '针对 Reality 节点出现特定大站伪装突然失灵报错，在客户端更新到匹配的新指纹版本并更换一个确认支持现代 TLS 1.3 大长度标准扩充的知名大型目标伪装网站。',
      ],
    },
    faqs: [
      {
        q: '普通用户用的主流机场（比如 Trojan、SS-2022），现在已经被后量子加密影响到了吗？',
        a: '对于跑在内层的浏览器流量（你打开的网页与服务）：当通过靠谱专线机场把加密流量透传出去时，由于机场本身只管搬运加密后的数据流并不会自己像蠢笨的老企业路由器那样把超长包丢弃，你在浏览器里早就无缝享受着与 Cloudflare/Google 等站点的完整端到端后量子 `X25519MLKEM768` 保护了！受影响的主要是在直连无代理环境下遭遇陈旧老中间网关过滤的人群，以及需要模拟现代浏览器指纹的 uTLS 客户端更新同步问题。',
      },
      {
        q: '为什么不能直接把 `X25519` 删掉只用 `ML-KEM`，这样包不就能稍微短一点了吗？',
        a: '安全工程不敢赌单一刚出炉的新算法万无一失！行业目前严格采用“混合式 (`X25519` 经典算法 + `MLKEM768` 后量子算法共同派生产生钥匙)”设计：哪怕将来发现 ML-KEM 数学结构上有意想不到的后门漏洞，至少还有历经检验的 X25519 保底；两者共同存在，才撑大了 `ClientHello` 体积。',
      },
    ],
    references: [
      { label: 'Cloudflare Blog & Post-Quantum Cryptography Docs', url: 'https://developers.cloudflare.com/ssl/post-quantum-cryptography/' },
      { label: 'IETF Draft: Hybrid Key Exchange in TLS 1.3', url: 'https://datatracker.ietf.org/doc/html/draft-ietf-tls-hybrid-design' },
    ],
    relatedSlugs: [
      'utls-clienthello-fingerprint-mimicry-explained',
      'ech-encrypted-client-hello-and-sni-privacy',
      'tun-mtu-1500-vs-1400-vs-9000-performance-tuning',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-13',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-121',
    slug: 'tcp-fast-open-tfo-pros-and-cons-in-proxies',
    shelf: 'C3',
    title: '代理开启 `tfo: true` (TCP Fast Open) 值得吗？在中间网络设备丢弃带数据 SYN 包时的副作用',
    seoTitle: 'Clash TFO TCP Fast Open要不要开启：原理、Linux核验与中间盒丢包反效果',
    seoDescription: '彻底讲清代理节点配置文件中的tfo: true参数到底有什么用，为何国内公网复杂中间盒防火墙经常直接丢弃携带Payload数据的SYN包导致开启TFO反而让首开更卡顿，附cat tcp_fastopen状态查看命令。',
    primaryKeyword: 'Clash TFO TCP Fast Open要不要开启',
    searchIntent: '参数科普 / 内核选项',
    lead: '看懂机场订阅或者网上所谓“极端防卡顿调优参数大全”，最常出现一个带刺的开关叫 **`tfo: true`**（TCP Fast Open，TCP 快速打开）。字面上“Fast Open”三个英文词看着就觉得速度肯定要起飞，很多人不管三七二十一通过脚本把名下全部节点的 `tfo` 一键全部强制刷成 `true`——殊不知在今天的实际公网环境里，随意硬开它经常不仅没加快哪怕 1 毫秒，反而平白给每次连接加上长达几秒钟的超时重试惩罚。',
    principleSummary: '传统 TCP 建立连接，客户端第一包发出一个光溜溜没有任何应用内容数据的 `SYN` 请求包；非要等到远方服务端回个 `SYN-ACK` 后才允许在第三步带上真实请求数据（耗费了整 1 个空闲握手 RTT）。**TCP Fast Open (RFC 7413)** 试图打破这规则：首次连上后让服务器发给客户端一枚小型加密 Cookie，下次再重连时，**客户端直接就在第一步发的 `SYN` 敲门包里顺手把前面一小段数据载荷一并塞进去一起冲过网线**，理论能实实在在砍掉 1 整个 RTT！然而，由于现代安全防护策略对非规范“第一记敲门 SYN 包里竟然夹带着异常未知 Payload”极度警觉且大量廉价路由器根本未适配该扩展，直接一刀丢弃或卡死整根连接。',
    sections: [
      {
        heading: '理论很美 vs 现实骨感：中间盒 (Middlebox) 为什么封杀带数据的 SYN',
        paragraphs: [
          '正常互联网世界上 99% 以上的普通 TCP 交互，第一步 `SYN` 握手包体都是干净的 `0` 字节数据。早期很多企业级硬件防火墙、光猫老式网关甚至运营商抗 SYN Flood 防御设备干脆在固件硬件逻辑层面写死了一条死规则：**“凡是 `SYN` 标志位为 `1` 却附带有应用层净数据字节的包，统统视作可疑畸形恶意攻击数据包直接悄悄扔掉（Silent Drop）！”**',
          '这下悲剧就发生了：当你强开 `tfo: true` 且拿到了历史 Cookie、兴奋地往刚发出去的 `SYN` 里面塞了代理请求发过去，包半路直接掉进中间盒黑洞；你的客户端死死傻等整整 `1 到 3 秒` 超时没收到任何响应后，操作系统才无奈回滚重发一个普通不带数据的干净 `SYN` 包再走一遍标准流程——不但没抢快 1 步，反而比原先老实人直连平白白等了好几秒钟发呆！',
        ],
      },
      {
        heading: 'Linux 宿主机 / 路由器中检验系统原生 TFO 支持度与开启规范',
        paragraphs: [
          '如果你确实是在完全由你掌控路由链路（比如自建 VPS 确认机房上游不拦截，或者家庭专线环境且客户端内核系统已经彻底放开权限）的场合，首先必须在**客户端本地操作系统内核**和**服务端内核**两边同步打开 TFO 位掩码支持（`3` 代表同时作为客户端和服务端生效，单填 `1` 仅作客户端，单填 `2` 仅作服务端），缺一不可。若操作系统层面压根就是 `0`，你在 YAML 写一万遍 `tfo: true` 也只是内核空转。',
        ],
        codeBlock: {
          lang: 'bash',
          title: 'Linux / macOS 查看当前系统内核对 TCP Fast Open 的真实状态权限',
          code: `# 1. 查看 Linux 是否已开启 TFO 位掩码 (0=关闭, 1=仅出站客户端, 2=仅入站服务端, 3=双向全部启用)
cat /proc/sys/net/ipv4/tcp_fastopen

# 2. 如果要在自己测试可控机器临时开启双向支持用于验证对比：
# sudo sysctl -w net.ipv4.tcp_fastopen=3

# 3. 验证系统有没有实质产生 TFO FastOpen 发送成功的计数累积：
netstat -s | grep -i -E "FastOpen|TCPOpen"`,
        },
      },
      {
        heading: '面向商用机场节点与跨平台日常使用明确建议：默认留 `false` 或遵循下发',
        paragraphs: [
          '到今天，哪怕连谷歌 Chrome 和微软 Edge 等全球一线浏览器也早已逐步把对公网随意启用 TFO 的默认开关砍掉停用（转由协议上直接跨步过渡向基于 UDP 零历史兼容负担的 **QUIC / HTTP/3** 去抢那个 0-RTT/1-RTT 优势）。因此对绝大部分使用商业机场节点或在手机、公网办公室电脑切换网络的用户，**强烈不要手痒乱改覆写加开 `tfo: true`**——老老实实保持默认关闭状态，反而避开无数无头隐性掉包顿挫。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '自己通过配置覆写脚本开启了全局 tfo: true 后，打开部分网站第一下反而偶现莫名其妙 2–3 秒卡住才开始加载。',
      diagnosis: [
        '使用 Wireshark/tcpdump 过滤 `tcp.flags.syn == 1 and tcp.len > 0` 查看本机往外发出的带数据 SYN 包有没有被连发几次重传直到第 2 秒退回纯净普通 SYN 才收到对面 `SYN-ACK`。',
        '立刻关闭 `tfo: true` 恢复默认并重启核心对比冷启动网页首包速率，几乎在绝大多数复杂家庭宽带与公网环境下能直接消除这种无意义卡顿。',
      ],
    },
    riskAndRollback: {
      riskNote: '在部分极少数安全配置极端激进的反 DDOS 清洗高防清洗中心（常见于机场采用的高防 BGP/专线前置入口）里，一旦检测到同一个源 IP 高频向外轰击自带载荷的不常规 SYN 包，有可能直接误拉进黑名单短时阻断连接！',
      rollbackSteps: [
        '在代理软件界面检查节点参数及全局覆写规则，把全部强制写死为 `tfo: true` 的语句撤除或显式设为 `false`。',
        '如果在 Linux 路由器曾修改 `sysctl` 强开了 TFO 测试且引起部分站点报错，执行 `sudo sysctl -w net.ipv4.tcp_fastopen=0` 立即归零复位恢复常规老实握手。',
      ],
    },
    faqs: [
      {
        q: '为什么有的机场自己导出的节点里面带了 `tfo: true`？我需要手动替它全删掉吗？',
        a: '如果你在使用该机场节点期间觉得响应迅速且没有任何随机卡顿两三秒的征兆，说明它的特定入口通道和你的本机系统搭配没踩中丢包黑洞，留着原配置不动即可；一旦某天切到新宽带发现节点总爱起手停滞两秒，用规则覆写关掉 `tfo` 就是重点排除排查对象之一。',
      },
      {
        q: 'Windows 系统支持给代理开 TFO 吗？',
        a: 'Windows 10/11 在底层网络栈虽然从特定版本后理论引入了 TFO 注册表与实验接口，但在现实跨软件通用代理内核驱动生态里兼容性坑洞多端（甚至和某些安全防火墙/杀毒网络组件冲突），同样不建议人工强行去修改 Windows 注册表激活全局 TFO。',
      },
    ],
    references: [
      { label: 'IETF RFC 7413: TCP Fast Open (TFO)', url: 'https://datatracker.ietf.org/doc/html/rfc7413' },
      { label: 'Linux Kernel IP Sysctl Reference (tcp_fastopen)', url: 'https://www.kernel.org/doc/html/latest/networking/ip-sysctl.html' },
    ],
    relatedSlugs: [
      'quic-0rtt-handshake-vs-tcp-tls-1-3-latency',
      'dial-timeout-and-tcp-keepalive-idle-tuning',
      'early-data-0rtt-ws-and-trojan-compatibility',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'dalaoyun'],
    diagramId: 'TK-SVG-16',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-122',
    slug: 'socks5-vs-http-proxy-protocol-for-local-tools',
    shelf: 'C3',
    title: '本地软件填代理选 HTTP 还是 SOCKS5？深入解析域名在本地解析 vs 远程解析 (`socks5h://`) 的本质区别',
    seoTitle: 'socks5和socks5h和http代理区别：本地DNS解析泄露与curl对比实测',
    seoDescription: '彻底厘清本地应用填写代理时http://、socks5://与socks5h://的根本区别，揭示普通socks5://默认在本地做DNS查询导致域名污染和彻底打不开网页的陷阱及curl测试验证法。',
    primaryKeyword: 'socks5和socks5h和http代理区别',
    searchIntent: '基础概念 / 开发必懂',
    lead: '给命令行 `curl`、Git、Python 脚本或者桌面下载器手动填写本地代理地址 `127.0.0.1:7890` 时，不少人常常困惑到底前面该填 `http://` 还是 `socks5://`；更诡异的是，**有时候明明把 `http://127.0.0.1:7890` 换成了 `socks5://127.0.0.1:7890`，原本通畅无阻的请求竟然瞬间报连接重置甚至直接解析出一个假 IP**！这背后藏着的，正是本地开发必须懂死的「DNS 解析归属权陷阱」。',
    principleSummary: '三者的核心差别全在**“域名 (`example.com`) 到底在哪一步由谁去查出 IP 地址”**。使用 **`http://`（HTTP CONNECT 隧道）** 时，客户端直接把完整域名字符串原文写进 `CONNECT domain:443 HTTP/1.1` 送给代理软件处理（属于远程代理端解析 DNS）。而使用常规协议标注 **`socks5://`** 时，绝大多数程序遵循传统逻辑：**自己先在本地操作系统用国内未受保护的 DNS 强查出域名假/污染 IP 后，再拿那个已经污染废掉的假 IP 通过 SOCKS5 协议请求代理连过去！** 唯有使用显式远程解析后缀标记 **`socks5h://`**（多出的那个 `h` 代表 Hostname 远程由代理端自解），客户端才老老实实把真域名送交代理内核内部分流与远程安全解析！',
    sections: [
      {
        heading: '为什么 `socks5://` 常常把“被污染假 IP”硬生生喂给机场节点？',
        paragraphs: [
          '想象你在没有全局开启 TUN 虚拟网卡的系统环境里（仅开了常规系统混合端口 `7890`），在终端执行 `export ALL_PROXY=socks5://127.0.0.1:7890` 准备拉一段 GitHub 或 HuggingFace 资源。',
          '因为协议头写了没有 `h` 的纯 `socks5://`，你的终端底层程序首先乖乖向家里宽带光猫默认发去一条明文 UDP 53 查询：“请问 HuggingFace 的 IP 是多少？”——国内网关一秒给你甩回一个被彻底污染作废的无效死 IP 地址！紧接着客户端拿这个假 IP 封装成 `SOCKS5 ATYP=0x01 (IPv4)` 请求推给 7890 端口的机场节点，哪怕机场节点远在香港也是神仙难救，对着一个假 IP 发包必定超时死翘翘！（这也是为什么没有全局 Fake-IP 接管时，光配传统 SOCKS5 会连连碰壁。）',
        ],
      },
      {
        heading: '一句 curl 命令瞬间现形：对比 `socks5://` 与 `socks5h://` 行为差异',
        paragraphs: [
          '如果你自己想观察本地终端究竟把域名直接交给了谁解析，或者正在给手头各种自动化脚本配置 `ALL_PROXY` / `HTTPS_PROXY` 变量，请立刻养成先跑 `-v` 细节输出的诊断习惯，看看第一行输出究竟是 `Trying 真实/虚假IP...` 还是明确交给代理远端 `Trying 127.0.0.1:7890...`。',
        ],
        codeBlock: {
          lang: 'bash',
          title: 'curl -v 对比验证 socks5:// 本地解析污染 vs socks5h:// 远程安全解析',
          code: `# ❌ 危险写法：curl 先在本地向系统 DNS 查询域名，再仅送解析出的 IP 给代理！
curl -v -x socks5://127.0.0.1:7890 https://www.google.com 2>&1 | head -n 12

# ✅ 安全写法 1：加 'h' 后缀，把完整原始域名送给代理内核解析（防本地 DNS 污染泄露）
curl -v -x socks5h://127.0.0.1:7890 https://www.google.com 2>&1 | head -n 12

# ✅ 安全写法 2：使用 HTTP 代理方式，天然默认以域名文本发送 CONNECT 请求给代理端解析
curl -v -x http://127.0.0.1:7890 https://www.google.com 2>&1 | head -n 12`,
        },
      },
      {
        heading: '不同软件界面的写法习惯大盘点（别被不统一词汇搞晕）',
        paragraphs: [
          '需要注意不同开发语言生态对 `socks5h` 的叫法并不完全相同：**curl、Git、Docker、Node/Python requests (`PySocks`)** 支持且严谨区分 `socks5://` 与 `socks5h://`；在 **Chrome/SwitchyOmega/Firefox** 设置界面里则是单独给出一个显式勾选框叫做 **“使用 SOCKS v5 时通过代理服务器解析 DNS (Proxy DNS when using SOCKS v5)”**——点上那个勾，就等价于强行启动 `socks5h://`！在 **Telegram / Proxifier** 中也有对应的“远程解析主机名”独立切换。而如果软件压根找不到这个勾也不支持 `h` 后缀，最不容易出错的懒人保险填法就是统一填写 **`http://127.0.0.1:7890`**！',
        ],
      },
    ],
    troubleshooting: {
      symptom: '在终端导出 ALL_PROXY=socks5://127.0.0.1:7890 后运行下载脚本报错 SSL connection timeout，但浏览器同端口完全秒开。',
      diagnosis: [
        '立即核对环境变量里的协议方案名，将其修改替换成 `socks5h://127.0.0.1:7890` 或者直接换成通用标准兼容最好的 `http://127.0.0.1:7890`。',
        '如果用的是某特殊不支持 `socks5h` 的第三方 Python/CLI 工具（某些库看到 `socks5h` 直接报 Unknown scheme 崩溃），排查文档改填 `http://` 往往能一秒兼容且避免 DNS 泄露。',
      ],
    },
    riskAndRollback: {
      riskNote: '当你以为挂上了 `socks5://127.0.0.1:7890` 隐私已经绝对安全去检索敏感资源或调用外网接口，其实你的每一次访问域名都被先偷偷发了一通纯明文 UDP 请求给你家门口的小区运营商 DNS 记录在案（严重 DNS Leak 隐私泄漏）！',
      rollbackSteps: [
        '统一检查 `~/.bashrc`、`~/.zshrc` 与 Windows 用户系统环境变量中的 `HTTP_PROXY`、`HTTPS_PROXY`、`ALL_PROXY`，彻底将所有不带 `h` 的裸 `socks5://` 替换为 `socks5h://` 或 `http://`。',
        '如果部分开发脚本实在无法掌控底层网络库是否尊重代理且总是偷连本地 DNS，开启桌面版代理客户端的 **TUN 虚拟网卡（搭配 Fake-IP + 劫持 53 端口）** 在操作系统底部一锅端全部收拢托管。',
      ],
    },
    faqs: [
      {
        q: '如果我配置了代理变量 HTTPS_PROXY=http://127.0.0.1:7890，注意前面也是 http://，那发出的流量岂不是变成了不加密明文？',
        a: '绝对不会变成明文！环境变量 `HTTPS_PROXY` 的值填 `http://127.0.0.1:7890` 仅指明**你电脑本地软件与本地自己机箱里的代理客户端端口 `127.0.0.1` 之间**使用标准 HTTP `CONNECT` 握手打通本地内环通道；等到了真实跨海出站时，整条发给目的网站的端到端 HTTPS 加密流量是完好无损原样封进机场加密隧道飞出去的。',
      },
      {
        q: '既然 `http://` 既能远程解析兼容性又高，为什么大家开发 SSH、Telegram 还要用 `socks5h://`？',
        a: '因为部分软件协议天生不走基于 HTTP 风格的 `CONNECT` 握手逻辑（如某些需要支持底层二进制流式传递或非 TCP 的原生 UDP 关联控制流），或者早期工具仅封装好了 SOCKS5 协议对接，此时必须采用且务必配合带远程域名解析的 `socks5h` 模式。',
      },
    ],
    references: [
      { label: 'curl Official Manual: -x Proxy Protocols (socks5 vs socks5h)', url: 'https://curl.se/docs/manpage.html#-x' },
      { label: 'IETF RFC 1928: SOCKS5 ATYP Domain Name Support', url: 'https://datatracker.ietf.org/doc/html/rfc1928#section-5' },
    ],
    relatedSlugs: [
      'clash-mixed-port-vs-separate-http-socks-ports',
      'dns-leak-testing-and-fallbacks-leakage-fix',
      'powershell-and-cmd-proxy-env-persistence-trap',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-18',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-123',
    slug: 'protocol-benchmark-in-high-latency-mobile-network',
    shelf: 'C3',
    title: '高铁、地下室与弱网 4G/5G 环境下的协议韧性：为什么单靠 TCP 的节点会瞬间卡死？',
    seoTitle: '高铁弱网环境代理协议怎么选：QUIC Connection Migration与无感断网续传',
    seoDescription: '分析高铁高速移动基站频繁切换、地下室信号丢包与IP漫游环境下纯TCP代理频繁断线卡死的根因，解释QUIC连接迁移(Connection Migration)技术如何让Hysteria 2/TUIC实现切换无感续传。',
    primaryKeyword: '高铁弱网环境代理协议怎么选',
    searchIntent: '场景分析 / 弱网移动',
    lead: '平时坐在家里用百兆宽带，觉得传统稳定低耗的 TCP 协议节点表现比任何花哨协议都要顺滑；可一坐上时速 350 公里呼啸而过的高铁，或者进到 Signal 飘忽不定的地下商场车库，原本极其稳妥的纯 TCP 节点竟然每隔几分钟就彻底卡死刷新不出图，非得你手动关开一次开关甚至杀掉重开才能连上——而切到支持 QUIC 的 **Hysteria 2 或 TUIC** 后却能神奇地丝滑过渡。',
    principleSummary: '造成高铁弱网“死结”的罪魁祸首有两个：**物理基站高频切换引发的源 IP/NAT 端口重构**，以及**高突发丢包下的 TCP 指数退避停摆**。标准 TCP 连接在架构骨子里是一根死死绑死在 `[本地IP:端口 ↔ 节点IP:端口]` 四元组上的实体管子：高铁列车每经过几个基站更换分配给手机的新 NAT 出口地址，旧四元组立刻作废！客户端与旧服务端谁也找不到谁，正在下载的文件和网页请求卡死等待数十秒直至连接报废；反观基于 QUIC 构建的 **Hysteria 2 与 TUIC** 凭借着协议内建的 **连接迁移（Connection Migration）**：只要设备底层还能向服务器送出一个带原汁原味 **Connection ID** 的有效 UDP 数据包，哪怕手机本地已经瞬间换了一张全新基站 IP，服务器瞬间就地认出还是这位老用户，毫秒接续传输不断联！',
    sections: [
      {
        heading: '高铁移动场景“基站接力赛”是如何撕裂普通 TCP 的',
        paragraphs: [
          '当高铁以每秒将近 100 米的恐怖速度飞驰在基站铁塔之间时，手机每隔不到半分钟就要进行一次蜂窝小区切换（Handover），并且极容易跨省界或跨地市运营商核心网关重新分配外网出口 NAT 地址；同时穿梭隧道引发连续几秒彻底零信号的盲区断流。',
          '普通走 TCP 的节点（哪怕套着豪华专线的 Trojan/SS/Reality）：只要进出隧道几秒内没及时完成确认重试，本地 TCP 栈立刻陷入 `Retransmission Timeout`（重传退避超时，动辄翻倍拉长到 4s→8s→16s 等待期），即便此时火车早就出了隧道 5G 信号满格，你依然要对着白屏干瞪眼好一会儿！一旦外网 NAT 地址被重刷改写，这条连接更是直接宣布死亡，必须全部应用软件报超时错误后重新起头发起握手。',
        ],
      },
      {
        heading: '启用 QUIC 连接迁移与移动弱网调优实操设置',
        paragraphs: [
          '为了最大化释放移动漫游时的抗折腾生命力，出行前可以提前给手机客户端建一个专为移动旅行预设的低耗能弱网切换策略组（优先排在前面的 Hysteria 2 / TUIC 节点务必**不要写死过高的虚标 `up/down` 带宽**，建议留空默认跑温和 BBR 避免基站信号一弱就自己炸掉缓存！）。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: '高铁与移动弱网专用代理组与保守 QUIC 配置参考',
          code: `proxies:
  - name: "Travel-Hy2-BBR"
    type: hysteria2
    server: edge.example.com
    port: 443
    password: "hy2_password"
    # 留空 up/down，让移动弱网下优雅退守温和 BBR 算法防止基站拥塞雪崩
    sni: edge.example.com

# 搭配短时间断流切换检查，确保基站 IP 漫游切换不长期锁死死通道
proxy-groups:
  - name: "🚄 高铁弱网精选组"
    type: url-test
    url: "https://www.gstatic.com/generate_204"
    interval: 60
    tolerance: 80
    proxies:
      - "Travel-Hy2-BBR"
      - "HK-Trojan-备线"`,
        },
      },
      {
        heading: '千万别在高铁上干这几件事（防止把仅剩一丝微弱信号彻底堵死）',
        paragraphs: [
          '出远门切记顺手关掉那些激进的多并发测速选项、关掉客户端后台强行开启的 `TCP Concurrent` 大批并发抢连，也绝不开启高带宽下载脚本或后台相册云同步。当车厢里上百位乘客正一起挤抢同一面刚接上的单一基站信道时，使用克制稳定的单一 QUIC 会话通道只传必要文本对话与低码率资讯，远比开二十个疯狂报错重连的 TCP 窗口更有希望始终在线。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '高铁出隧道后手机信号明明已经变回 5G 满格，所有 App 却还是半天不动必须开关一次飞行模式。',
      diagnosis: [
        '查一下当前是不是使用老旧客户端且勾选了极其滞后的 `url-test` 重连或者死守着纯 TCP 长连接，试试在代理 App 面板里手动点击关闭现有全部死连接。',
        '若启用了 Hysteria 2 或 TUIC 仍然在切换基站瞬间断流半天，极可能是所处地域蜂窝核心网关对长时间大包非标 UDP 有限速或更换了本地隧道接口未触发客户端内 `rebind`（地址绑定重绑事件）清理旧路由。',
      ],
    },
    riskAndRollback: {
      riskNote: '如果在信号只有微弱一格的列车环境下仍保持客户端高强度填写几十 Mbps `up/down` 强制开启 Brutal，极微弱链路下超高百分比丢包补偿会把仅有那点极窄通道塞死并直接搞断正常微信收发甚至电话接入体验！',
      rollbackSteps: [
        '在移动设备上彻底清除掉 `up/down` 限制设定，让节点按安全 BBR 逻辑运行。',
        '若正好途经某一强限制省份的移动核心网彻底封锁了 UDP QUIC 端口号导致一直不通，果断切换组内预先配置好的常规标准 TCP 443 备用节点。',
      ],
    },
    faqs: [
      {
        q: '为什么我坐地铁/高铁的时候，微信连消息都没发出去，反而看到手机右下角一直提示本地网络正在无止境重连？',
        a: '因为微信等国内 App 当时被未彻底放行或错误挂进代理隧道时，基站每过一站卡死一次就牵连代理断开一次，它们只能不断被迫重认证 MMTLS 会话；按前面推荐做好高优先级纯正国内直连规则或应用按 App 黑名单绕行免经过代理，能立刻解放微信保持与蜂窝基站的原生快速连接！',
      },
      {
        q: '苹果手机端 Shadowrocket / Stash 连接 Hysteria 2 时支持 QUIC 连接迁移吗？',
        a: '现代版本的商业核心客户端以及基于最新 sing-box / Mihomo 的移动端内核对基础的 QUIC Connection ID 迁移都具有内置支持（当 iOS 系统切换蜂窝网络或从 Wi-Fi 跌回 5G 的一瞬由底层触发 socket 迁移继续传包），在真实出行网络切换体验上比纯 TCP 客户端顺滑许多。',
      },
    ],
    references: [
      { label: 'IETF RFC 9000: QUIC Connection Migration Mechanism', url: 'https://datatracker.ietf.org/doc/html/rfc9000#section-9' },
      { label: 'Hysteria 2 Official Architecture Docs', url: 'https://v2.hysteria.network/docs/' },
    ],
    relatedSlugs: [
      'tuic-v5-quic-0rtt-and-bbr-udp-relay',
      'hysteria2-brutal-congestion-control-explained',
      'wechat-and-domestic-finance-apps-bypass-list',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'guangsuyun'],
    diagramId: 'TK-SVG-16',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-124',
    slug: 'xray-core-vs-mihomo-vs-sing-box-core-comparison',
    shelf: 'C3',
    title: '三大开源代理核心横评：Xray-core、Mihomo (Clash.Meta) 与 sing-box 的定位演进与选型建议',
    seoTitle: 'Xray Mihomo sing-box三大核心对比：2027年架构区别、协议矩阵与客户端选型',
    seoDescription: '全面横向对比三大开源网络代理引擎Xray-core、Mihomo (Clash.Meta)及sing-box的设计定位、支持协议全集、规则配置文件格式、系统内存占用及跨平台GUI前端生态现状。',
    primaryKeyword: 'Xray Mihomo sing-box三大核心对比',
    searchIntent: '技术选型 / 核心对比',
    lead: '不管是买手机 App、给桌面配软件还是给软路由刷固件，你每天绕不开底层三大巨头名字：**Xray-core**、**Mihomo**（原 Clash.Meta）和 **sing-box**。很多人对这三者糊涂得紧：“既然都用来干同一件事，它们到底谁先进、谁更快、谁将来会一统天下？”其实这三颗引擎根本不是单纯替代关系，它们的历史分工、协议强项与规则哲学各有鲜明界线。',
    principleSummary: '三核各占山头：**Xray-core** 是当仁不让的“**协议发明源头与服务端/单核极端抗封锁王者**”（VLESS、Vision、Reality、XHTTP 皆由它首发定型，但生态配置结构偏传统，原汁原味分流配置较繁重）；**Mihomo (Clash.Meta)** 是**“全端机场分流与规则治理生态霸主”**（继承极其庞大完美的 YAML 规则语法、策略组测速架构、所有主流商用机场订阅 100% 开箱直出无缝兼容，桌面 GUI 极其成熟）；**sing-box** 则是面向未来的**“全栈极简通用协议平台”**（C/Go 架构高度洁净规范统一、强统一 JSON 配置接口、路由动作 Sniffing 与内存极低占用，越来越成为现代新秀客户端与高效开源路由器固件的新基石）。',
    sections: [
      {
        heading: '设计哲学与工程优势全方位对照',
        paragraphs: [
          '站在普通商业机场用户角度：**Mihomo** 依然拥有最无缝的开箱即用护城河——全世界几乎所有机场后端下发的第一条主流订阅天然就是标准 Clash YAML 风格，打开 Clash Verge Rev、FlClash、Mihomo Party 或 OpenWrt 上的 Nikki 一键贴入直接就能跑出漂亮的速度测绘和精准分流组，学习成本极低。',
          '站在极端协议尝鲜与自建后端角度：**Xray-core** 永远走在最前线：一旦官方发布任何打破旧框架的全新抗审查绝技（例如最早出世的 Reality 与最新代的 XHTTP SplitHTTP 全套 `xmux` 扩展分离参数），只有基于正统 Xray-core 的客户端（如 v2rayN / Shadowrocket 同步跟进）能在第一时间用上完整原生态功能；同时服务端方面全球海量独立节点后端都在直接部署运行 Xray。',
          '站在极简嵌入式架构、精细路由规则编排与统一多平台角度：**sing-box** 抛弃了早期老核历史包袱，用极其严谨干净的规则引擎（`route.rules` Action 分发、`ruleset .srs` 高效二进制检索、统一 `inbound/outbound` 模块对接以及对 Fake-IP 持久化和现代协议 Hy2/TUIC/AnyTLS/ShadowTLS 原生丝滑支持），在低内存软路由和跨平台统一软件（如 Karing、Hiddify、HomeProxy）中迅速扩张。',
        ],
      },
      {
        heading: '三核配置文件格式与核心差异直观代码样例对比',
        paragraphs: [
          '直观感受一下三家核心在定义「规则匹配与分流动作」这一高频配置上完全不同的思维语法（Mihomo 用简洁直观的平铺行 YAML 规则，sing-box 采用严谨模块化的 JSON 流式 Action，而 Xray 采用结构化 Routing Rules 对象）：',
        ],
        codeBlock: {
          lang: 'yaml',
          title: '同一条拦截局域网+大陆直连分流在 Mihomo (上) vs sing-box (下) 的语法呈现',
          code: `# === 1. Mihomo (YAML 直观平铺流) ===
rules:
  - GEOSITE,cn,DIRECT
  - GEOIP,CN,DIRECT,no-resolve
  - MATCH,PROXY

# === 2. sing-box (JSON 结构化路由规则与 SRS 规则集) ===
# "route": {
#   "rules": [
#     { "action": "sniff" },
#     { "protocol": "dns", "action": "hijack-dns" },
#     { "rule_set": ["geosite-cn", "geoip-cn"], "outbound": "direct" }
#   ],
#   "final": "proxy"
# }`,
        },
      },
      {
        heading: '现实日常到底怎么选才不折腾？',
        paragraphs: [
          '完全没有必要非黑即白死磕单一阵营，甚至像 `v2rayN` 或 `Karing` 这类现代集成壳干脆可以按节点类型自动在后台同时给你切换调用对应最优核心！通用口诀如下：**纯机场订阅省心主力日常用，桌面选基于 Mihomo 的客户端最契合机场原配策略组；追求软路由低占用或者现代全端统一管理规则工程，重点拥抱 sing-box；需要自建最新代最前沿的 XHTTP 上下行分离抗穿透，配好最新 Xray-core 随时准备急救**。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '同一条机场订阅链接，在用 Mihomo 内核的软件里能完美导入所有分组，放进纯 sing-box 软件却提示报错或者无法认识面板规则。',
      diagnosis: [
        '绝大多数机场后端原生输出的是 Clash/Mihomo 专用的 YAML 配置格式；如果直接拿 YAML 去硬喂只认识严格 JSON Schema 的 sing-box 内核自然会解析报错。',
        '解决办法要么通过支持自动内置转换适配的壳软件（如 Karing / sing-box 兼容客户端自带本地解析器），要么采用本地自托管的 Sub-Store 安全转出原生标准 sing-box JSON 订阅。',
      ],
    },
    riskAndRollback: {
      riskNote: '不要从不知名的第三方钓鱼网站、非官方网盘搬运打包来路不明的所谓“魔改三合一精简中文特别版核心执行文件”，极其容易在替换核心二进制（`mihomo.exe`/`xray.exe`）时遭遇植入远控或后门劫持！所有核心更新必须认准各自官方 GitHub Releases 并核对 SHA-256。',
      rollbackSteps: [
        '如果在 Clash Verge / v2rayN 更新某版核心后发现配置大面积报错不兼容，可以在软件「内核管理」菜单里一键退回刚才正常使用的上一个稳定版本内核号。',
        '保留两款不同生态的桌面独立工具互为备份（例如日常装 Clash Verge Rev + 留一个绿色版 v2rayN 备用）应对紧急格式变迁。',
      ],
    },
    faqs: [
      {
        q: '同样连接同一个机场节点，在硬件完全相同的电脑上用 Mihomo 和 sing-box 测速，网速会相差很大吗？',
        a: '现代电脑芯片性能充裕，在单机桌面客户端上两者的传输极限速度几乎一模一样，根本测不出实质差异；两者真正的感知分水岭主要体现在**极小内存嵌入式软路由上的常驻 RSS 内存占用差距**（使用 `.srs`/`.mrs` 优化后的 sing-box 和精简 Mihomo 均相当优秀）以及对极其冷僻前沿新特性协议的更新跟进时间差上。',
      },
      {
        q: 'Clash 原版停更之后，Mihomo（Clash.Meta）现在还靠谱和继续保持更新维护吗？',
        a: '非常活跃可靠。Mihomo 开源社区在原始核心停止后早已彻底接过接力棒持续保持高频高水准开发迭代，不论是对现代新型抗封锁协议（AnyTLS/Hy2/TUIC/Reality/SS2022）的支持、`.mrs` 极致性能规则格式还是全球广泛开源前端工具的兼容性，目前依然处于一线顶级健康状态。',
      },
    ],
    references: [
      { label: 'MetaCubeX (Mihomo) Official Wiki Documentation', url: 'https://wiki.metacubex.one/' },
      { label: 'SagerNet (sing-box) Official Documentation', url: 'https://sing-box.sagernet.org/' },
    ],
    relatedSlugs: [
      'sing-box-1-11-srs-rulesets-and-dns-refactor',
      'mihomo-mrs-binary-rulesets-migration-guide',
      'vless-xhttp-splithttp-cdn-and-packet-splitting',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-15',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-125',
    slug: 'tls-alpn-http2-multiplexing-head-of-line-blocking',
    shelf: 'C3',
    title: '为什么 HTTP/2 传输代理在丢包 3% 时速度骤降？TCP 队头阻塞 (HoL Blocking) 图解',
    seoTitle: 'HTTP2代理丢包队头阻塞原因：TCP单管多流卡顿与QUIC独立流验证方法',
    seoDescription: '清晰图解HTTP/2与gRPC多路复用在公网产生3%丢包时导致全部并发流集体停摆的TCP队头阻塞(Head-of-Line Blocking)底层机制，给出tc netem仿真压测及对比QUIC的解决方法。',
    primaryKeyword: 'HTTP2代理丢包队头阻塞原因',
    searchIntent: '原理科普 / 性能瓶颈',
    lead: '用常规机场或者个人自建过 Cloudflare gRPC 代理的朋友常怀疑人生：明明自己电脑同时连了一堆网站（几十条资源并发请求全塞进同一条 HTTP/2 / gRPC 复用总管道），在直连不丢包的时候确实比普通老链接干脆利落；可只要到晚高峰公网出现哪怕区区 `2%–3%` 的小幅度丢包，整个画面所有网页加载突然全军一起“窒息凝固”几秒！究其源头，正是跨越数十年的顽疾——**TCP 队头阻塞 (Head-of-Line Blocking)**。',
    principleSummary: 'HTTP/2 本身确实在应用层面用心良苦把 100 个网页图片和文字脚本切分成了互不干扰的逻辑小流（Stream #1..#100），期望实现各走各的并发高速路。**遗憾的是，它们在操作系统最底下共同死死挤在“同一根单一的底层 TCP 物理管子”里面传输！** 因为 TCP 协议是一根死板讲究绝对顺序收货的传送带——只要传送带上哪怕第 `5` 号包裹（属于一个毫不相干的小广告图片 Stream #5）在海缆半路丢了包，接收端操作系统的 TCP 内核就绝不准把早已经先到家、排在它后面完好无损的 `6–100` 号全部数据包递交上去（包含正等待的 AI 对话文本 Stream #12），所有上百路请求全部在缓冲区里死等那 1 个丢了的小包裹重传回来！',
    sections: [
      {
        heading: '理解“一根坏包拖垮一车厢正常数据”的两级卡顿',
        paragraphs: [
          '其实如果采用最古早不加复用的「HTTP/1.1 并发 6 条独立 TCP 连接」，或者采用不开启 Mux 的裸连接：即便其中第 2 条管道倒霉恰好丢了一个包陷入等待重传，另外 5 条彼此独立、相互不知情的 TCP 管道照样呼呼地正常向上层浏览器输送其他图片和数据，用户体感只是偶尔有一张小图晚了半秒钟加载完。',
          '然而当我们将成百上千条互无关连的上网连接全盘压进 **单根 HTTP/2 (或 gRPC / H2mux / 单线程 SSH 隧道)** 之后，所有人的身家性命全系在了同一份 TCP 序号递增序列里面。原本极轻微可忽略不计的 3% 公网随机抖动丢包，在 `150ms RTT` 跨太平洋高延迟下意味着每传几百 KB 就要撞车一次全员停顿重传，最终有效吞吐跌得惨不忍睹甚至跑不过单线程老连接。',
        ],
      },
      {
        heading: '用 Linux `tc netem` 在本地复现 3% 丢包下 TCP 单复用 vs QUIC 独立流压测对比思路',
        paragraphs: [
          '如果你自己想在测试虚拟机或内网实验环境下亲眼验证什么是真正可怕的队头阻塞，Linux 内核自带强大的流量控制仿真神器 `tc netem` 能随时凭空制造出精确的 `3%` 丢包与 `150ms` 人为延迟环境进行对比压测。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '利用 Linux tc netem 仿真 150ms 延迟与 3% 丢包测试指令（记得测试完清理撤除）',
          code: `# ⚠️ 警告：仅限在实验虚机测试网卡上模拟测试，切勿在生产物理主路由直接长期遗留！
# 1. 在测试网卡 eth0 注入 150ms 延迟与 3% 随机丢包率：
sudo tc qdisc add dev eth0 root netem delay 150ms loss 3%

# 2. 此刻使用多流 curl / iperf3 测试基于单条 TCP 复用的 gRPC/H2 vs 基于 UDP QUIC 的 H3/Hy2 性能差异
# 观察 QUIC 因为单个 Stream 丢包不阻碍其它独立 Stream 吐出而明显领先的曲线

# 3. 测试完成后务必立刻清除模拟丢包规则还原网卡原貌：
sudo tc qdisc del dev eth0 root`,
        },
      },
      {
        heading: '真正的解法在哪里？为什么互联网全面倒向 QUIC（HTTP/3）与独立流控制',
        paragraphs: [
          '要从物理机制根子上干掉 TCP 队头阻塞，在现有老 TCP 架构里几乎已经到头了（除非拆散减少单一管道复用密度，也就是为什么前面说 VLESS Vision 坚持不开 Mux 一对一用原生裸管道、而 XHTTP 的 `xmux` 主动控制单条连线限制最多承载十几条并发就拆开换新通道）。最彻底的协议变革正是用 **UDP 承载的 QUIC**：QUIC 把原先全靠内核傻傻捆绑的顺序校验搬上用户态，每一个逻辑 Stream #1, #2 彼此彻底独立维护自己的重传确认队列——Stream #5 丢了就让它自己慢悠悠在角落补，丝毫不耽误旁边 Stream #12 秒级继续丝滑呈现！',
        ],
      },
    ],
    troubleshooting: {
      symptom: '直连不怎么用 gRPC 或开启了多路复用的节点时很稳，一用过 CDN 的 gRPC 节点或者全局开了单连接复用反而看网页像幻灯片一样一顿一顿的。',
      diagnosis: [
        '优先排查并果断关闭自己手工在客户端强塞入的多路复用 Mux 参数（尤其 `max_connections: 1` 式单连接复用）。',
        '若为公网高丢包环境下自建过 CDN 的通道，对比将传统强迫单路复用 `gRPC` 切换到支持更好独立并行并发调度的 `XHTTP`（控制单通道适中上限 + 多通道分散），或者直接换成原生的 **IEPL/IPLC 专线（极低丢包环境根本触发不了高频率队头冻结）**。',
      ],
    },
    riskAndRollback: {
      riskNote: '若在个人实验环境测试使用了 `tc qdisc add ... loss 3%` 而忘记顺手清除或者中间掉线失联，会导致该实验机本身全网产生人为持久 3% 丢包延迟（好在重开机也会随临时规则消散）。',
      rollbackSteps: [
        '遇到任何疑似高丢包场景引起的并发全盘堵车故障，立即检查节点是否强套了单一长管道 Multiplex 或老式 gRPC，一键切回传统并发独立的标准 Trojan / VLESS Reality / SS-2022。',
        '试验网卡做完 `tc` 测试务必立即执行 `sudo tc qdisc del dev eth0 root` 并检查 `tc qdisc show` 确认恢复至默认 `fq`/`fq_codel`。',
      ],
    },
    faqs: [
      {
        q: '如果用了商业专线机场（比如榜单里环球梯、闪跃这类自带 IPLC/IEPL 的专线），HTTP/2 和 gRPC 还会这么严重降速吗？',
        a: '在零丢包甚至丢包率 `< 0.1%` 的优质物理专线内部，由于根本几乎很少出现丢失数据包要求全队停下等待的情况，TCP 队头阻塞极少被大量触发——这也是为何部分专线机场节点里面即便放着标准 HTTP/2 或 TLS 节点照样稳健快速。只有走到跨公网高丢包晚高峰时段时，该物理缺陷才会被放大得体无完肤。',
      },
      {
        q: '浏览器访问网站打开多个图片时，开启多条并行连接岂不是比复用更占服务器资源？',
        a: '是的，全都是工程权衡取舍。HTTP/2 减少了服务器并发 socket 句柄与频繁 TLS 握手资源消耗，在丢包极低的有线光缆环境下优势尽显；只是跨国公网劣质丢包环境让人们重新看清了它受制于底层单一 TCP 传送带的先天短板，才孕育出今天 QUIC/HTTP3 与多通道拆分 XHTTP 的崛起。',
      },
    ],
    references: [
      { label: 'IETF RFC 9000: QUIC Stream Multiplexing vs TCP HoL Blocking', url: 'https://datatracker.ietf.org/doc/html/rfc9000#section-2' },
      { label: 'Linux man7 tc-netem Network Emulator Manual', url: 'https://man7.org/linux/man-pages/man8/tc-netem.8.html' },
    ],
    relatedSlugs: [
      'grpc-vs-ws-vs-xhttp-cdn-transport-comparison',
      'sing-box-multiplex-smux-yamux-h2mux-guide',
      'xhttp-extra-parameters-xmux-and-download-settings',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-14',
    updatedAt: '2026-12-10',
  },
];
