import type { FullArticleRecord } from '@/types/core';

export const BATCH_06_ARTICLES: FullArticleRecord[] = [
  {
    id: 'TK-126',
    slug: 'reality-spiderx-and-shortid-misconfiguration-fix',
    shelf: 'C3',
    title: 'VLESS Reality 连不上或握手超时？`shortId` 长度、`publicKey` 错配与 `spiderX` 语法排查清单',
    seoTitle: 'VLESS Reality握手失败shortId排查：publicKey与spiderX常见错误修复',
    seoDescription: '汇总新手部署VLESS+Reality或使用订阅转换时最易踩中的五大参数错配，包括shortId奇数位报错、publicKey与privateKey写反及spiderX路径格式排查。',
    primaryKeyword: 'VLESS Reality握手失败shortId排查',
    searchIntent: '排障指南 / Reality',
    lead: '搭好了服务器上的 Xray-core Reality 节点或者手动往客户端导入一条分享链接，明明服务器防火墙开了 443、进程也绿灯运行，客户端一测速却报死 `TLS handshake EOF` 或根本连不上。排查一百例 Reality 失败故障，超过八成都栽在 `shortId`、`publicKey` 与 `spiderX` 这几个看似微小实则容错率为零的密钥/字符串细节上。',
    principleSummary: 'Reality 通过椭圆曲线 X25519 密钥对衍生会话密钥，并将客户端特征 `shortId`（1 到 8 个字节的合法十六进制字符串）塞入握手载荷完成无声暗号鉴权。只要出现公钥私钥颠倒、Base64URL 与标准 Base64 混用或结尾丢失填充、或者 `shortId` 字符数不是偶数位（必须成对代表完整字节），服务端直接将你视作陌生不明访客无情 Fallback 给伪装大站导致客户端握手惨死。',
    sections: [
      {
        heading: '新手手填 Reality 最容易踩爆的五大低级错位',
        paragraphs: [
          '第一错：**把服务端配置文件的 `privateKey` 当成客户端的 `publicKey` 填进手机电脑**！在 Xray-core 生成钥匙对（`xray x25519`）时，一定要睁大眼睛看清哪一串是 Private（只留在服务器自己绝对保密），哪一串是 Public（下发到客户端里填给 `public-key`）。两者混填必死无疑。',
          '第二错：**`shortId` 格式错乱或服务端忘记放进 `shortIds` 白名单列表**。`shortId` 必须是偶数字节长度的十六进制字符串（长度只可以是 `2, 4, 6, 8, 10, 12, 14, 16` 位 `0-9a-f`），例如 `a1b2c3d4`，绝不能写个单数 5 位数或者含字母 `g-z`；如果使用空 `shortId` (`""`)，服务端配置的 `shortIds` 数组里必须存在那个空字符串元素 `""` 才允许多数默认客户端不传值通过。',
        ],
        bullets: [
          '第三错：`publicKey` 被老旧在线转换或剪贴板自动补了或删了尾部等号 / Base64Url (`-_`) 字符。Xray 生成的键采用无 `=` 填充的 RawURLEncoding Base64，勿强行加 `=`。',
          '第四错：`spiderX` 填写不规范（仅在部分内置爬虫回落客户端起作用），标准必须以 `/` 开头，例如 `"/"`，错误留空白或写完整 `https://` 会影响某些严格解析器。',
          '第五错：节点忘记设定兼容的 `client-fingerprint` (uTLS)，部分服务端若严格限制仅接纳合规浏览器握手或者某些客户端老版不带指纹容易暴露降级断开。',
        ],
      },
      {
        heading: '使用命令行一键体检 Reality 密钥字节长度与 Hex 格式脚本',
        paragraphs: [
          '不要用肉眼去死盯长达 43 个字符的公钥和各种长短不一的 shortId 猜到底错哪了。在终端跑一段简单 Node 校验指令，立刻查出到底是 `publicKey` 被截断少了一位，还是 `shortId` 掺进了非法字符或奇数长度。',
        ],
        codeBlock: {
          lang: 'javascript',
          title: 'Reality 节点 publicKey 与 shortId 格式合规快速验证脚本',
          code: `// 在命令行用 node 快速校验手头配置的 Reality 参数是否合规
function validateRealityParams(pubKey, shortId) {
  const rawKeyBuf = Buffer.from(pubKey.replace(/-/g, '+').replace(/_/g, '/'), 'base64');
  const isHexEven = shortId === '' || (/^[0-9a-fA-F]{2,16}$/.test(shortId) && shortId.length % 2 === 0);
  return {
    publicKeyBytes: rawKeyBuf.length, // 严格合法 X25519 公钥解码后必须等于 32 字节
    publicKeyValid: rawKeyBuf.length === 32,
    shortIdValid: isHexEven,
  };
}
console.log(validateRealityParams('mI6Q4v8o2P...exampleKey43chars...', '01ab23cd'));`,
        },
      },
      {
        heading: '不同客户端之间字段名混用的小心得（Mihomo / sing-box / Shadowrocket）',
        paragraphs: [
          '各软件字段命名细节并不完全统一：Mihomo 用嵌套块 `reality-opts: { public-key: ..., short-id: ... }`（带短横线），而 sing-box 用下划线 `reality: { enabled: true, public_key: ..., short_id: ... }`；此外千万记得同时把节点的 `servername` (SNI) 从服务端 `serverNames` 允许名单列表里挑一个原字填进去！只要漏了一个字，服务端立即触发转回落网站断开认证。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '确认公钥和 shortId 完全从服务器端拷贝过来却还是完全连不上，甚至服务器防火墙看得到连接日志进来了但认证不通过。',
      diagnosis: [
        '打开服务端配置与客户端对比：`serverNames` 数组里包含的域名（如 `www.apple.com`）与客户端设置的 `servername` / `sni` 是否**一字不差**且都在列表之内。',
        '如果客户端配置里写进了旧的 `flow: xtls-rprx-vision` 却错误配合了非 TCP 传输层（或服务端只开标准 TCP+Vision 而客户端漏填了 `flow` 字段），同样会引发无法对齐解码失败，务必保持两边 `flow` 对等开启或同步留空排查。',
      ],
    },
    riskAndRollback: {
      riskNote: '在公网教程截图、提问贴或社区贴配置时千万注意：**一定记得打码或彻底销毁自己的 `privateKey`**（好在客户端只拿 `publicKey`，泄露 `publicKey` 与普通 `shortId` 后别人依然无法伪装你的服务端私钥，但会暴露节点入口特征导致被蹭或者主动扫测；只有 `UUID` + `publicKey` 全泄露才会直接被免费白嫖流量！）。',
      rollbackSteps: [
        '一旦怀疑自己服务器私钥或完整分享链已经发到过公开群组被扫，直接上服务器重新运行 `xray x25519` 生成全新公私钥对并换新 `UUID` 与 `shortIds` 重载服务端。',
        '排障阶段先把伪装站临时切为本地确定支持 TLS 1.3 + H2 且绝对通畅的常见大厂域（如自己 VPS 所在地区大厂网站）排查完核心连通再逐步美化优化参数。',
      ],
    },
    faqs: [
      {
        q: 'Reality 参数里的 `spiderX` 对网速或者抗封锁有任何提升吗？我自己随便填了个域名路径会报错吗？',
        a: '在现代常规代理使用中，绝大部分内核其实早已忽略这个早期设想参数或者只在非常特定的内置探测行为里附带请求一下首页根目录。按标准保持默认为 `"/"` 即可，千万别手贱填入并不存在或返回异常 404/500 页面甚至巨大文件地址的奇葩路径导致客户端意外报错甚至白耗额外请求。',
      },
      {
        q: '可以把一个服务端的 `shortIds` 列表里放多个不同数值，给不同设备或朋友分别用吗？',
        a: '完全可以，而且这也是标准设计目的之一。你可以设置 `["1122aabb", "3344ccdd", ""]` 配合多个独立 `UUID`，方便分端管理及日后若发现某个单一参数外泄单独吊销清理。',
      },
    ],
    references: [
      { label: 'Project X (Xray-core) Reality Specification', url: 'https://xtls.github.io/config/transports/reality.html' },
      { label: 'Mihomo VLESS Reality Options Docs', url: 'https://wiki.metacubex.one/config/proxies/vless/' },
    ],
    relatedSlugs: [
      'vless-reality-handshake-and-dest-selection-rules',
      'vless-vision-flow-and-tls-in-tls-mitigation',
      'xray-core-vs-mihomo-vs-sing-box-core-comparison',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'yunjixiexian'],
    diagramId: 'TK-SVG-13',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-127',
    slug: 'udp-over-tcp-uot-for-restricted-tcp-tunnels',
    shelf: 'C3',
    title: '纯 TCP 传输层如何安全可靠地转发 UDP？sing-box `udp_over_tcp` (UoT) v2 封装拆解',
    seoTitle: 'sing-box udp_over_tcp UoT原理：纯TCP通道承载UDP查询与v2配置指南',
    seoDescription: '解析当公司防火墙禁封UDP或使用ShadowTLS等纯TCP通道时，sing-box如何通过udp_over_tcp(UoT) v2协议帧将DNS查询与UDP包封装在可靠TCP流内完成双向透传。',
    primaryKeyword: 'sing-box udp_over_tcp UoT原理',
    searchIntent: '协议工程 / UDP 隧道',
    lead: '有些代理链路天生“没有腿”——比如 `ShadowTLS v3` 跑在严丝合缝的 TCP 1.3 上、`WebSocket + CDN` 也根本传不了原生 UDP，或者你的校园/企业网络干脆死封全网一切非内网 UDP。如果此时你还想在这条只能走 TCP 的管子里用代理发 DNS 解析、玩联机乃至看带 UDP 请求的服务，直接发 UDP 包就会撞墙卡死。解决这难题的标准工程桥梁，就是 **`UDP over TCP (UoT)`**。',
    principleSummary: '传统的 Shadowsocks 等代理如果需要转发 UDP，协议规定另走一条独立的服务器端 UDP 端口通道发送。一旦外层被装进了只能流式传输字节的纯粹 TCP 外套（例如套了 ShadowTLS、NaiveProxy 或 WebSocket），那条独立 UDP 通路瞬间不复存在！**sing-box 的 `udp_over_tcp` (UoT v2)** 约定好了一套带有长度标记与目标地址头的二进制小帧：它把发出去的一个个离散 UDP 包打上小封装帧，当成普通流塞进已建立好的 TCP 通道传过防火墙，服务端解封后再以原汁原味独立 UDP 数据包吐向目标网站或远程 DNS。',
    sections: [
      {
        heading: '理解 UoT v1 与新版 UoT v2 的核心工程跃升',
        paragraphs: [
          '早期的 UoT v1 只简单把每个独立目标地址的 UDP 会话映射到一条单独对应 TCP 连接里，遇到像游戏打洞或并发发散式扫描多个目标服务器端口时，客户端瞬间向代理发起海量新 TCP 握手极其臃肿；同时完全丧失原本一个源 UDP 端口向万千目的地址多发单收（Full Cone / NAT1 映射）的能力。',
          '**UoT v2** 彻底弥补了这一结构缺陷：它引入显式多路分拣开关（`Connect` 单连接专属 vs `Packet` 复用到多个目的地址并携带完整目标地址帧），支持在仅仅维持**唯一一条持久 TCP 连接**的前提下完整承载复杂多目的地的 UDP NAT 映射！这也是现代 `sing-box` 默认且极力推荐打开 `version: 2` 的根本原因。',
        ],
      },
      {
        heading: 'sing-box Outbound 中正确开启 `udp_over_tcp` v2 示例',
        paragraphs: [
          '要注意启用 UoT 有个硬前提：**必须客户端与服务端（sing-box 或兼容服务端）两边同时认识并接纳 UoT 魔改目的地址识别标志**（即标准服务端把特殊魔改域名 `sp.v2.udp-over-tcp.arpa` 认作唤醒 UoT 解码信号）。你单方面对着一台根本不支持 UoT 的普通商业旧款 SS 节点乱开它，反而会把你的所有 UDP 查询发向死路！',
        ],
        codeBlock: {
          lang: 'json',
          title: 'sing-box Shadowsocks + ShadowTLS 配合 UoT v2 配置样本',
          code: `{
  "type": "shadowsocks",
  "tag": "ss-via-uot-v2",
  "method": "2022-blake3-aes-128-gcm",
  "password": "your_16byte_base64_psk",
  "detour": "shadowtls-tcp-wrapper",
  "udp_over_tcp": {
    "enabled": true,
    "version": 2
  }
}`,
        },
      },
      {
        heading: '清醒认识 UoT 的边界：它是“救火兼容性桥梁”，不是“物理加速神药”',
        paragraphs: [
          '尽管能完美带着 UDP 数据包绕穿 TCP 限制，务必理解它底层承受的物理代价：**TCP-over-TCP 的重传卡顿与序保滞后**。比如打 FPS 竞技网游或者跑远程实时语音通话时如果底层 TCP 丢了 1 个包，由于 TCP 硬性要求严格有序等待重传，里面包着的十几个已经过时的旧语音包全部被迫停住等待——所以 **DNS 解析查询、QUIC 回落兼容性打通、轻度应用 UDP 穿透开 UoT 非常完美；重度实时语音/高速 UDP 吞吐在原生通道可用时优先老老实实走真 UDP 转发**。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '在节点里打开了 udp_over_tcp: true 之后，不仅打不开网页里面需要 UDP 的服务，连代理发往 8.8.8.8 的 DNS 解析也全都超时失败。',
      diagnosis: [
        '核实当前连接的服务端内核究竟是不是真正支持 sing-box UoT 协议的最新版 sing-box（或带该支持的特定内核）；老旧 V2Ray-core 或原始单纯 shadowsocks-rust 默认并没有启用 UoT 魔改识别头！',
        '检查你的节点本身如果本来就能支持纯净直通 UDP 转发（比如裸专线），直接删掉或关闭 `udp_over_tcp` 让它回归最原生轻快转发方式。',
      ],
    },
    riskAndRollback: {
      riskNote: '若往不支持 UoT 协议的商业机场订阅里用脚本无脑统一注入 `udp_over_tcp: { enabled: true }`，相当于把所有原本正常的 UDP 请求全部封进对方服务器根本听不懂的特殊地址封包，造成全盘 DNS 和语音通话瞬间瘫痪。',
      rollbackSteps: [
        '把受影响节点的 `"udp_over_tcp"` 字段直接彻底删除或设定 `"enabled": false` 重载配置即可恢复标准原生 UDP 路径。',
        '若遭遇企业网络禁闭 UDP 导致连不上节点而又没有服务端 UoT 支持，最省心的替代办法是在路由器/客户端内开启全局远程 DoH 解析（让 DNS 请求变为标准 HTTPS TCP 流跑）而不依赖直发 UDP 53。',
      ],
    },
    faqs: [
      {
        q: 'Mihomo (Clash.Meta) 内核里支持 sing-box 这种 `udp_over_tcp` 参数吗？',
        a: '对于早期部分协议对接（如特定节点选项或新合入特性），不同内核支持度并不对等——在 sing-box 原生全栈生态中 UoT v2 是第一等标准公民配置；而在 Mihomo 中对接传统协议一般首先靠节点本身的 `udp: true` 与协议固有支持的 TCP 隧道封装（如 Trojan、VLESS 本来就把 UDP 帧写进单一 TLS TCP 流里转发！根本不用额外起个 UoT！）。',
      },
      {
        q: '这么说 Trojan、VLESS 内部自带的 UDP 转发跟这个 UoT 是同一个原理吗？',
        a: '本质物理思想高度相似！Trojan 与 VLESS 在设计协议帧之初就把目标地址类型标注和 UDP 帧长度一起封进了同一条底层可靠 TLS TCP 隧道流内（所以天然可以穿透一切只开 TCP 443 的防火墙）；而早期 Shadowsocks 设计时是 TCP 走 TCP、UDP 另起炉灶走裸 UDP，才需要后来在 sing-box 体系外挂补齐 `udp_over_tcp` 这座桥。',
      },
    ],
    references: [
      { label: 'sing-box Official UDP over TCP (UoT) Specification', url: 'https://sing-box.sagernet.org/configuration/shared/dial/#udp_over_tcp' },
      { label: 'SagerNet sing-box Shadowsocks UoT Architecture', url: 'https://sing-box.sagernet.org/configuration/outbound/shadowsocks/' },
    ],
    relatedSlugs: [
      'shadowtls-v3-handshake-hijack-for-legacy-ss',
      'udp-nat-mapping-and-full-cone-for-gaming',
      'http3-and-quic-blocking-on-enterprise-wifi',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'sujie'],
    diagramId: 'TK-SVG-17',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-128',
    slug: 'proxy-protocol-v1-v2-real-ip-preservation',
    shelf: 'C3',
    title: '中转机与落地机如何传递真实用户访问意图？HAProxy PROXY Protocol v1/v2 原理与防泄露注意',
    seoTitle: 'PROXY Protocol中转转发原理：HAProxy/Nginx v1与v2协议及防IP泄露安全规范',
    seoDescription: '深入讲解商业机场及多跳服务器架构中HAProxy与Nginx利用PROXY Protocol v1/v2向后端透明传递真实源客户端IP与端口的工程机制，附严格内网隔离防伪造安全规则。',
    primaryKeyword: 'PROXY Protocol中转转发原理',
    searchIntent: '中转架构 / 协议进阶',
    lead: '不管是高并发商用机场的国内中转入口集群，还是个人用一台前置机加一台落地机搭建“前置加速转发”，只要前端挂了一层 TCP 四层端口转发反代（Nginx stream、HAProxy 或 Caddy），后端真正的代理软件瞬间会变成一个“脸盲症”——它日志里看到的几千条连接源 IP 全变成了同一台前置中转机内网 IP（例如 `127.0.0.1` 或 `10.0.0.2`），导致限流、单用户设备数统计和故障风控全乱了套。解决这个四层反代失明症的工业通用标准，正是 **PROXY Protocol**。',
    principleSummary: '传统的 HTTP 有 `X-Forwarded-For` 请求头传递真实访客 IP，但四层裸 TCP/TLS 透明转发根本看不见也无法拆改内部加密的 HTTP 头！由 HAProxy 发明的 **PROXY Protocol (v1 纯文本可读头 / v2 紧凑高效二进制帧)** 在中转机刚跟后端落地建立好新 TCP 连接、发送哪怕第一字节 TLS `ClientHello` **之前**，抢先塞入一段极其简短的标准前置报头，主动向后端通报真实访客原本的源 IP 与源端口号。后端 Nginx/Xray/sing-box 读取剥离这段头部记录真实地址后，再继续正常接管后面的 TLS 握手。',
    sections: [
      {
        heading: 'PROXY Protocol v1 与 v2 的开销对比及 Xray/Nginx 启用方式',
        paragraphs: [
          '**v1** 是纯人类可读的 ASCII 文本行（如 `PROXY TCP4 203.0.113.5 198.51.100.1 54321 443\r\n`），方便排查捉包却略费解析；**v2** 则全改成了带标准 12 字节固定二进制签名头的高效率紧凑结构，解析速度快得多且兼顾支持 UDP 与扩展 TLV 携带元数据，现代生产环境几乎无一例外推荐上 **v2**。',
          '不过千万留意一点铁律：**这把开关一旦在发送端开启，接收端必须同步强制打开 `acceptProxyProtocol / proxy_protocol`！** 任何一端没开就会立刻把这几十字节协议头错当成错误 TLS 握手数据，秒杀全部连接。',
        ],
        codeBlock: {
          lang: 'nginx',
          title: 'Nginx Stream 四层中转开启 PROXY Protocol v2 与 Xray/sing-box 接管要点',
          code: `# 1. 前置转发层 Nginx stream 块配置（仅对内网/专用受信任落地隧道发送）
stream {
    server {
        listen 443;
        proxy_pass 10.10.0.8:8443;
        proxy_protocol on; # 向后端发送 PROXY Protocol 头（默认兼容 v1，支持按版本扩展）
    }
}

# 2. 若采用 HAProxy 发送效率更高的二进制 v2 格式：
# server landing 10.10.0.8:8443 send-proxy-v2

# 3. 后端对应服务 (如 Xray streamSettings.sockopt) 必须匹配启用：
# "sockopt": { "acceptProxyProtocol": true }`,
        },
      },
      {
        heading: '最容易被人忽视的致命安全隐患：绝对禁止暴露“接收 PROXY Protocol”端口到公网及严防伪造源 IP！',
        paragraphs: [
          '如果把开启了 `acceptProxyProtocol: true` 的落地机器监听端口（哪怕只开了几分钟测试）直接丢在完全开放的公网 `0.0.0.0` 上而不设任何前置白名单防火墙，等同于敞开大门邀请任何黑客！因为 PROXY Protocol **没有任何自带密码鉴权机制**：只要一个恶意攻击者自己手工构造发一条 `PROXY TCP4 127.0.0.1 ...` 过去，你的服务器就会像傻瓜一样乖乖相信对方是本机或任何他随口报的虚假 IP，轻则绕过你的地域封禁与限流封锁，重则破坏整个审计面板！',
          '此外在中转和跨境传输链路中更要严格遵守安全规范：**绝不要把真实家庭访客明文公网 IP 用不加密的裸头跨未经隔离保护的普通公网传输出去！** 商业成熟架构通常仅在中转同一内网集群内部（或已经套在全加密 WireGuard / GRE / TLS 专线内部）的最后一跳才开启内部信任的 PROXY Protocol 通信。',
        ],
      },
      {
        heading: '与 SNI 域名分流（Nginx `ssl_preread`）共存同机多业务的工程实操',
        paragraphs: [
          '在多业务共用单机 443 端口的经典布局中，前置 `nginx stream` 模块借助 `ssl_preread on;` 根据客户端首包明文 SNI 自动分拣路由：常规网页流量递交给本机后台 `127.0.0.1:8443` 静态站，而特定伪装/代理域名递交给本地 Xray/sing-box 实例。此时在本地环回 `127.0.0.1` 内部启用 `proxy_protocol on` 不仅绝不会穿过危险公网暴露源地址，还能让后方服务清晰记录每个独立访问客户端真实 IP 与设备并发统计，兼顾伪装共端口与风控精度。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '在中转机配置转发加上了 PROXY Protocol 之后，所有用户端全部握手秒断、日志显示 malformed TLS ClientHello。',
      diagnosis: [
        '经典的一端开一端没开错位：如果中转发送了 PROXY Protocol，检查后端接盘的 Nginx / Caddy / Xray / sing-box 入站配置里是不是忘了对应写入 `proxy_protocol` / `acceptProxyProtocol: true`。',
        '相反情况同样高频：如果个人用普通机场客户端直连测试直连这台后端机器却连不上，大概率正是你调试时忘记关掉后端那个端口的 `acceptProxyProtocol: true`，导致不发代理头的普通客户端连接全部被当成残废头部一刀踢走。',
      ],
    },
    riskAndRollback: {
      riskNote: '把支持接收 `acceptProxyProtocol` 的端口暴露给非受信任公网 IP 段接收直连，将允许任意外部攻击者伪造欺骗内部 IP 来源信誉记录，甚至引发部分基于来源 IP 信任的内部控制台提权风险。',
      rollbackSteps: [
        '在落地机配置防火墙仅允许指定前置中转机内网 IP 或专属固定可信公网中转 IP 访问该 `acceptProxyProtocol` 监听端口（其它一律 `DROP`）。',
        '若调试排障发现两端版本或协议错配全盘瘫痪，先在两台机器上同时注释/关闭 `proxy_protocol` 参数恢复最简洁透明 TCP 转发确认基础网络通畅。',
      ],
    },
    faqs: [
      {
        q: '普通买商业机场套餐上网的用户需要自己配置或打开这个 PROXY Protocol 吗？',
        a: '完全不需要，甚至客户端里压根不应该出现这个开关！PROXY Protocol 纯粹是机场运维人员、或者用多层自建服务器做前置后端调度时在“服务器与服务器之间”用来传达客户端信息的后端架构基础设施技术。',
      },
      {
        q: '我用家里的 Nginx 做域名反代，能用 `proxy_protocol` 对接到后端的 Reality 吗？',
        a: '可以的，在 Nginx `stream` 模块使用 SNI 分流把特定域名的流量直接原样转发（不解包 TLS！）交给后端监听本地端口且设置了 `acceptProxyProtocol: true` 的 Xray Reality 进程，就能既实现同一机器 443 端口共存多个业务网站，又能让 Reality 拿到真实连接源地址同时完整保留原汁原味的真实 TLS 1.3 证书回落能力！',
      },
    ],
    references: [
      { label: 'HAProxy Official PROXY Protocol v1/v2 Specification', url: 'https://www.haproxy.org/download/2.9/doc/proxy-protocol.txt' },
      { label: 'Nginx Official ngx_stream_proxy_module (proxy_protocol)', url: 'https://nginx.org/en/docs/stream/ngx_stream_proxy_module.html' },
    ],
    relatedSlugs: [
      'iepl-iplc-vs-bgp-transit-physical-routing',
      'custom-dialer-proxy-chaining-landing-ip',
      'xray-core-vs-mihomo-vs-sing-box-core-comparison',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-13',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-129',
    slug: 'iepl-iplc-vs-bgp-transit-physical-routing',
    shelf: 'C4',
    title: '从物理光缆到跨境内网：IPLC、IEPL 二层专线与普通公网 BGP 中转的核心路由架构剖析',
    seoTitle: 'IEPL IPLC和BGP中转线路架构区别：物理专线、晚高峰延迟抖动与traceroute对比',
    seoDescription: '深入解释商用机场核心概念IPLC、IEPL物理二层专线与普通公网BGP中转的本质架构差异，剖析为何物理专线端到端几乎不丢包不经公网防火墙审计及高成本构成，附mtr检验对照特征。',
    primaryKeyword: 'IEPL IPLC和BGP中转线路架构区别',
    searchIntent: '架构科普 / 专线原理',
    lead: '翻看机场介绍页面，满屏都是“全网顶级 IEPL 专线”“IPLC 物理直达”“三网 BGP 多线智能接入”——可它们价格相差两三倍，用起来体验天壤之别。究竟什么叫物理二层专线？普通的所谓“国内服务器挂个端口转发（公网中转）”和真正的跨境专网在网线和路由器那端到底走了几条截然不同的路？',
    principleSummary: '核心区别全在**是否横穿公共互联网出口边界防火墙（GFW/骨干拥堵队列）**：普通 **公网中转 (BGP Transit)** 仍需走普通企业公网出境光缆——国内用户先打到一家本地国内高带宽 BGP 入口机（把家里劣质跨网路由洗直），这台国内中转再把加密流量通过普通公网海缆发往海外落地，过境阶段依旧受骨干网晚高峰拥塞 QoS 与敏感审查波及；而 **IPLC / IEPL** 则是向三大基础运营商租用的**点对点隔离私有企业内网以太网/电路通道**（例如从广州物理机房二层直接牵通香港机房机柜，不配公网出口审查规则、不受普通民用网大堵塞排队影响），所以能实现极低且恒定如一的延迟表现。',
    sections: [
      {
        heading: 'BGP 智能接入 vs IPLC (SDH 电路) vs IEPL (以太网二层专线)',
        paragraphs: [
          '**BGP 智能入口**：注意区分“入口”和“过境”。很多优秀专线机场同样在前面挂着“BGP 多线入口”（例如电信、联通、移动三条线全拉进东莞或深圳同一台机房），保证全国不管什么宽带连进机场第一步绝不跨省绕远路；真正决定品质的分水岭在于流量收进大门之后——如果背后接着的是**普通公网出境**，晚高峰照样得看海缆拥堵和协议指纹眼色；如果背后直接跳进 **IEPL / IPLC 跨境内网电路**，则是从深港物理口岸光缆专用隔离信道里一步跨去香港机柜，过境不暴露于民用互联网拥堵队列。',
          '**IPLC 与 IEPL**：早年基于 SDH 传统时分复用电路叫 IPLC（成本极其吓人），如今机场行业主流采用基于大带宽高速分组交换网络（MPLS/OTN 以太网封装）的 **IEPL（国际以太网专线）**，弹性极高且单 GB 租用成本在规模摊薄后才让普通月付 18–25 元档（如环球梯、大佬云等规模商家与特定专线集群）得以面向个人用户维持稳健盈利运作。',
        ],
      },
      {
        heading: '用 traceroute / MTR 直观辨别普通公网绕行与专线内网特征',
        paragraphs: [
          '虽然用户自己电脑本地没法直接跨进人家企业二层内网去 Ping 对端专线私有网卡，但你可以观察从自己家里连往机场**入口节点域名**的路由追踪跳数，以及配合从节点内部再测目的地时的稳态基线。真正稳定的专线接入通常本地几跳直达国内核心直连高防机房后即告收敛，端到端全天候丢包率趋近 `0%` 且抖动长期锁在 `1–3 ms` 以内。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '用 MTR TCP 模式采样观察本机到机场入口链路的晚高峰稳态抖动情况',
          code: `# 连续采样 50 次向机场入口 443 端口发送 TCP SYN 探测（排除纯 ICMP 误判）
# Windows 可使用 WinMTR 或 PowerShell Test-NetConnection；Linux/macOS 用：
mtr -rwzc 50 -T -P 443 entry-domain.example.com

# 判断核心基准（查看最后一跳节点指标）：
# - Loss% 稳定 0.0% 
# - StDev (标准差/抖动率) 低于 3~5 ms 说明本地至入口端品质极其扎稳`,
        },
      },
      {
        heading: '谨防商业术语包装陷阱：“三网直连”≠“专线”，“中转”也不全是专线',
        paragraphs: [
          '市场上鱼龙混杂，经常有廉价小机场花几百块买台普通海外直连云甚至连境内入口都没配，就在标题吹嘘“拟真专线优化”；或者仅仅用国内几十块的廉价高带宽大流量的 Nat 鸡做了一层**普通公网转发**就敢对外打上 IEPL 标签！真正的区分铁律永远绕不过成本和晚高峰铁证：**纯正 IEPL/IPLC 带宽昂贵，一般极少敢把低价 9.9 元一个月套餐塞进无限流量且几乎不在节点群上跑 Hysteria2 暴力发包抢带宽**；同时在晚高峰 `20:30–22:30` 测试时，真专线节点看 4K 视频首开和稳定延迟几乎与凌晨 3 点无二致。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '用的是标榜高端专线机场的香港节点，晚高峰突然变得比普通直连还要卡顿甚至频繁超时。',
      diagnosis: [
        '第一时间排查是不是**本机家里这头到国内机场入口这一第一公里段**出了问题（如用错本地移动宽带接入到了仅有电信单线接入的无 BGP 优化入口）。执行 MTR 测量从家里到达机场提供入口 IP 的首跳和中途节点是否有剧烈丢包与几百毫秒延迟。',
        '向机场公告确认当前该专线入口是否正遭受外部同业恶意 DDoS 攻击触发清洗中心切流绕道，或临时手动切往该机场提供的其他地区备份入口（如从广港入口切换沪日或京港入口）避灾。',
      ],
    },
    riskAndRollback: {
      riskNote: '物理跨境专线虽免受公网审查阻断干扰，但它仍属于单一高价值物理聚集入口：一旦某个高调机场的单点国内入口 IP 遭到竞争对手大规模 UDP/TCP 流量 DDoS 打击或者被接入商例行合规清查拔线，会导致依赖于该单一入口的全网节点同时瞬时瘫痪。',
      rollbackSteps: [
        '永远在常用主力机场之外备份一家拥有**完全不同线路架构和不同入口骨干提供商**的备用机场（哪怕按量计费小额保底，见 TK-023 双机场高可用搭配策略）。',
        '若机场面板内提供同一出口区域的“多入口备选标签”（如 `[入口A-电信优化]` 与 `[入口B-BGP多线]`），发生抖动时及时切走尝试不要死磕单一条目。',
      ],
    },
    faqs: [
      {
        q: '既然 IEPL/IPLC 在物理不过防火墙，为什么我的专线机场在节点上依然还要跑加密的 Trojan 或 SS-2022 而不裸奔明文？',
        a: '原因有三层工程安全考量：一是因为从**你家里手机/电脑到达国内机场第一跳入口机**这一段跑的是正儿八经公开国内公网，不加密就会裸奔泄露；二是专线租用链路同样防止任何中间接入交换机旁路嗅探；三是利用加密协议本身内建的鉴权机制准确区分不同付费用户的账号、限速和用量审计！',
      },
      {
        q: '我平时只是查文档、聊 ChatGPT、看 YouTube，一定要多花钱买专线机场，不能用直连便宜机吗？',
        a: '完全看你对“确定性省心”的时间成本定价：如果不频繁在晚上 8–11 点高强度办公开会视频、或者愿意配合 Hysteria 2 等弱网重击协议忍受偶尔切节点排查，低价公网直连或普通中转机场（月均几元–十几元档）完全能凑合看视频。但只要你的海外工作流断一次网就影响研发、AI Coding CLI、会议协作或极怕折腾，选择成熟稳健的专线主线或 18–25 元核心档绝对回本。',
      },
    ],
    references: [
      { label: 'PeeringDB Global Interconnection & IXP Directory', url: 'https://www.peeringdb.com/' },
      { label: 'Hurricane Electric BGP Toolkit (AS Routing Lookup)', url: 'https://bgp.he.net/' },
    ],
    relatedSlugs: [
      'cn2-gia-as9929-cmin2-three-carriers-guide',
      'bgp-anycast-edge-ingress-and-latency-trap',
      'dual-airport-ha-pairing-primary-plus-backup',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-19',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-130',
    slug: 'cn2-gia-as9929-cmin2-three-carriers-guide',
    shelf: 'C4',
    title: '电信 CN2 GIA (AS4809)、联通 AS9929 与移动 CMIN2：三网精品直连线路怎么配合机场选？',
    seoTitle: 'CN2 GIA AS9929 CMIN2线路区别：三网精品路由AS号识别与选线建议',
    seoDescription: '彻底厘清中国三大宽带运营商的高端国际精品骨干网CN2 GIA(AS4809)、联通A网(AS9929)与移动CMIN2(AS58807)区别，分析去程与回程不对称路由特征，附traceroute AS识别命令。',
    primaryKeyword: 'CN2 GIA AS9929 CMIN2线路区别',
    searchIntent: '选线指南 / 三网差异',
    lead: '不管是自己租高价直连 VPS，还是在机场后台挑各种带标注名字的直连优化节点，“电信首选 CN2 GIA”“联通找 AS9929”“移动蹲 CMIN2”几乎成了圈内铁口直断的通用黑话。可这几个神秘的编号背后到底分别代表了运营商哪张骨干网？为什么有时候明明买了昂贵的 CN2 GIA，拿家里联通宽带去连反而卡得不如普通十块钱机场？',
    principleSummary: '国内三大基础运营商各自维护着一套**“拥堵平价大马路（民用 163/4837/CMNET）”**和一套**“贵价 VIP 专用高架桥（精品高优先级商务网）”**。其中，电信高级网号为 **AS4809 (CN2 GIA)**，联通高优精品网号为 **AS9929 (CUII)**，而移动最新一代高品质海外网则是 **AS58807 (CMIN2)**。它们之所以在晚上九点全网大堵塞时依然延迟丝滑、零丢包，全赖昂贵高冗余的物理带宽余量与严控的 QoS 调度等级——**核心难点在于“去程与回程分离”及“不跨网对接效率”**，买错网路或只买单程优化照样挨卡。',
    sections: [
      {
        heading: '三网精品网核心 AS 自治域编号与常见踩坑拆解',
        paragraphs: [
          '**1. 电信 CN2 (AS4809) — 注意区分 GT 与 GIA！**：中国电信普通民用网走的是拥挤不堪的 **163 网 (`AS4134`, `202.97.*.*`)**。商业宣传常提的 CN2 实际分为两档：**CN2 GT（Half-CN2）** 出国时只在国际出口踩一小脚 `59.43.*.*` 节点，国内骨干段及部分绕路依然用堵死的 `202.97`，晚高峰照样飙红丢包；只有去程、回程**全段严格咬死 `59.43.*.*` (`AS4809`)** 且从省干直接进出境的才是真正的顶配 **CN2 GIA**！',
          '**2. 联通 AS9929 (CUII) & 普通 4837**：联通日常家宽出口走的是 **AS4837**（平心而论因为早年负荷比电信 163 轻不少，很多 4837 直连节点白天表现甚至相当能打），而 **AS9929** 是原先网通留下给政企专线用的一张极纯净高端国际网，路由节点常见 `218.105.*.*` 与 `210.51.*.*`，在负载极轻的条件下表现能稳稳对标甚至偶胜 GIA。',
          '**3. 移动 CMIN2 (AS58807)**：早年移动家宽靠大带宽狂跑香港但晚高峰普通 `AS9808 (CMNET)` 国际段极易遭遇强 QoS 波动甚至绕路欧洲/美西；新一代 **CMIN2 (`AS58807`)** 则定位直接对标电信 CN2 GIA，针对重点亚太美西出海提供超低负载低抖动 VIP 车道。',
        ],
      },
      {
        heading: '使用 `traceroute` 携带 `-A` / `-a` 查路由跳中真实经过的 AS 号',
        paragraphs: [
          '商家标题写的什么天花乱坠都不作数，路由追踪跳点暴露出来的 IP 归属与 ASN 自治域编号永远不会撒谎！如果在终端里看见回程或去程满屏全是 `202.97.x.x` 却号称“全程 GIA”，那妥妥是拿半程 GT 甚至纯粹普通 163 糊弄人。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '查看当前宽带去往目标节点每一跳经过的真实运营商 ASN 编号',
          code: `# Linux/macOS 若安装了支持 -A (ASN查询) 的 traceroute 或 mtr：
mtr -rwzbc 10 -T -P 443 target-vps-or-node.example.com

# 快速查看输出关键路由跳转标识：
# - 看见连续出现 59.43.*.* (AS4809) -> 电信 CN2 精品通道特征
# - 看见 218.105.*.* / 210.51.*.* (AS9929) -> 联通 9929 精品通道特征
# - 出现大量 202.97.*.* (AS4134) -> 普通电信 163 民用阻塞网特征`,
        },
      },
      {
        heading: '既然直连精品这么贵，配合“中转/专线机场”怎么看才是聪明人？',
        paragraphs: [
          '要注意区分使用模式：**高价的 CN2 GIA / 9929 / CMIN2 主要是买给“自己租海外直连 VPS 自建梯子或建跨国个人站群”用的**！因为你要自己跨海直连，必须靠直连精品网保命。而如果买的是有国内高质量入口机房转发的成熟商业机场（特别是走国内多线 BGP 直连入 IEPL 专线的机场），你自己家里这台电脑连的根本就是本地（比如广州/上海/深圳/北京）的国内三网同省机房！在省内直连机房上不管你是电信 163、联通 4837 还是移动宽带，**国内段互通几乎本来就不到 15ms 且不堵国际出口**——这也是为什么用正经专线机场根本不用去多花几百块纠结去程是不是 CN2 GIA。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '自己买了一台标榜三网各自走 GIA/9929/CMIN2 的所谓优化节点，结果晚上电信测试飞快，换手机移动 5G 一连就卡死掉包。',
      diagnosis: [
        '查明该线路是不是只做了一侧优化（典型的比如只有**电信回程**走了 GIA，而给移动网分发的路由压根没接 CMIN2 而是绕回普通的拥挤 163 或绕美转一圈回国内！）。',
        '用回程测试脚本在服务器端向全国三网测试点各自打一趟 `mtr` / `traceroute`，亲眼确认三网双向每一程都落在各自的正确 ASN 骨干网之上，不要轻信单口评测。',
      ],
    },
    riskAndRollback: {
      riskNote: '不要轻信某一家极低价小商家突然推出的“年付一百块超低价三网 GIA 无限大带宽”：由于精品物理国际网带宽批发价格极其昂贵，低价无限量超卖结果往往会在三个月内变成比普通民用还挤的共享泥潭或者直接跑路失联。',
      rollbackSteps: [
        '对于单台普通直连自建机在晚高峰如果实在遭遇非本人对应运营商跨网绕路卡死，别硬撑直连，通过国内已有正规合租/高质量中转入口节点或直接切进商业多线专线机场充当日常保底主力。',
        '定期用 `mtr` 检查常用自建节点是否悄然被上游服务商“偷换线路（原本买时走 9929，半年后悄悄降级被切走普通 4837）”及时止损停续。',
      ],
    },
    faqs: [
      {
        q: '“去程走普通网、回程走 CN2 GIA”这种半残直连机器买起来值得吗？',
        a: '对于个人看视频、下载文件（绝大部分流量都是从海外服务器**回流**到你电脑上，去程只是极小几百字节网页点击请求），**回程优化的性价比远比去程重要得多**！只有去程严重丢包到连 TCP 握手发不过去，或者高要求游戏需要往外高频传操作指令时，才死苛双程双向均精品。',
      },
      {
        q: '我家宽带是广电宽带或者长城、鹏博士二级宽带，连机场或这些精品线路怎么选？',
        a: '二级/地方小宽带在国际出口几乎处处受制于上级租借路由（常出现各种诡异绕路与奇葩 UDP 劫持），最忌讳买纯直连海外小鸡。最踏实救星就是挑选在国内有丰富 **三网 BGP 大节点接入的国内中转/IEPL 专线机场**，利用国内高质量多线入口把流量收拢进去后再出国，彻底绕过二级运营商垃圾国际出口！',
      },
    ],
    references: [
      { label: 'Hurricane Electric BGP Toolkit (AS4809 CN2 / AS9929 / AS58807)', url: 'https://bgp.he.net/' },
      { label: 'PeeringDB Carrier Routing & Interconnection Reference', url: 'https://www.peeringdb.com/' },
    ],
    relatedSlugs: [
      'iepl-iplc-vs-bgp-transit-physical-routing',
      'bgp-anycast-edge-ingress-and-latency-trap',
      'cross-isp-peering-bottleneck-china-mobile-to-telecom',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'dalaoyun'],
    diagramId: 'TK-SVG-19',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-131',
    slug: 'bgp-anycast-edge-ingress-and-latency-trap',
    shelf: 'C4',
    title: '机场宣传的“BGP 多线智能入口”是什么原理？Anycast 任播就近接入与跨网绕行排查',
    seoTitle: '机场BGP多线Anycast入口原理：GeoDNS调度就近接入与EDNS绕行排障',
    seoDescription: '解析商业机场国内BGP多线入口与GeoDNS+Anycast任播就近调度背后的网络机制，说明为什么错填了海外DNS或关闭EDNS会导致机场把广州用户调度去北京入口引发延迟暴涨，附dig排查指令。',
    primaryKeyword: '机场BGP多线Anycast入口原理',
    searchIntent: '技术科普 / BGP',
    lead: '买了一家拥有全国多地入口（深圳、上海、北京一应俱全）的大型靠谱机场，却在面板里只看到唯一写着 `入口-香港` 的节点，并没有手动让你挑是从广州进还是上海进——这就是靠后台“智能入口调度”自动分配的。但为什么有时候你明明人在深圳，延迟却莫名飙到了 80ms 甚至抓出分配了一台北方节点？很可能是你自己的 DNS 设置骗了调度系统。',
    principleSummary: '智能多入口调度通常结合两种核心技术：**BGP 多线融合入口**（同一个国内物理机房同时拉通电信、联通、移动三大骨干路由，无论用啥网都能一跳直达不绕跨网），以及 **GeoDNS（智能按地理/运营商解析）或 Anycast（多个不同城市服务器共享同一 IP 由 BGP 路由协议自动引导至拓扑最近点）**。当你的客户端拿着配置里的机场入口域名去问路时，权威 DNS 会看请求来源 IP（或请求附带的 `EDNS Client Subnet` 真实子网前缀）判断你在哪里、是什么宽带，再发回距离你最近的那个专线大门 IP——**前提是这个请求千万别通过海外落地代理绕一圈再去问机场入口域名的地址！**',
    sections: [
      {
        heading: '致命调度翻车现场：用海外 DoH 去解析国内机场的入口域名！',
        paragraphs: [
          '这大概是分流新手配置 DNS 时最经典的一宗惨案！如果你一股脑把所有域名解析全都扔给远在美国甚至新加坡的加密 DNS（例如 `8.8.8.8` / `1.1.1.1`），并且走外网代理去查机场订阅中转入口 `sz-bgp.airport.example` 的 IP 地址：',
          '机场背后的智能 GeoDNS 抬头一看：“哟，来问路的 IP 是新加坡或者美国加州的啊，那它大概离中国境外更近或者无法精准识别国内宽带归属！”——于是大概率给它胡乱兜底指派了一台远在北方甚至备用高防清洗绕路入口 IP！导致原本广州到深圳 8ms 的极致体验，生生变成先飞去绕远转一圈、延迟直逼一两百毫秒且极其不稳。',
        ],
      },
      {
        heading: '用 `dig +subnet` 检测同一节点域名在不同地区及 DNS 下的真实调度偏差',
        paragraphs: [
          '借助支持 EDNS Client Subnet (`+subnet`) 参数的 `dig` 工具，在本地终端一眼就能看穿同一个机场节点入口域名，问本地国内直连 DNS（如阿里 `223.5.5.5`）和问海外 `1.1.1.1` 到底拿到了几组完全不同的物理接入 IP。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '利用 dig 对比核实机场入口域名的 GeoDNS 调度是否正常落地就近机房',
          code: `# 1. 询问国内直连公共 DNS (应当返回离你所在省份最近的 BGP 入口 IP)
dig +short ingress.airport.example @223.5.5.5

# 2. 强制模拟指定国内真实城市电信网段请求权威解析验证分流效果 (假设示例测试段)：
dig +short +subnet=113.108.0.0/16 ingress.airport.example @223.5.5.5

# 3. 如果配置在 Mihomo 中：务必设置 proxy-server-nameserver 永远强制直连走国内 DNS！
# proxy-server-nameserver:
#   - 223.5.5.5
#   - 119.29.29.29`,
        },
      },
      {
        heading: '为什么有时候明明本地直连解析了，BGP Anycast 还是走得有点绕？',
        paragraphs: [
          '如果机场宣称用了真正的跨省 **Anycast（任播）** 入口而不是分地域名 GeoDNS，实际路由决定权就交给了各大运营商省网关路由器之间的 BGP `AS_PATH` 路径长短计算与商业对等互联策略（Peering Policy）。国内三大运营商省网间由于历史结算原因偶尔存在“A 省移动绕远去 C 省再找 B 省联通汇合”的奇怪局部 BGP 次优路由，此时如果机场面板还提供了具体指名省市的独立手动分省入口备选（如专门标着 `[广州移动专入]` 或 `[沪港专属]` 的分支节点），人工切过去往往直接降一半延迟。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '换了一个所谓很高端的防泄露 DNS 配置，结果本来 15ms 的机场节点测速瞬间飙成 120ms 延迟还总掉线。',
      diagnosis: [
        '立即核查代理核心配置中的 **`proxy-server-nameserver`**（Mihomo）或 **`dns` 直连服务器对节点域名的解析规则**，确认解析“机场服务器自身节点域名”这一行为绝对没有走海外代理或者境外 `1.1.1.1/8.8.8.8`，必须直连走国内就近高可用 DNS（`223.5.5.5` / `119.29.29.29` / DoH-AliDNS）。',
        '若发现机场采用死板单一入口 IP 且本地 ISP 到那台机器恰好存在局部互联劣化，联系排查是不是本地路由器开启了奇特跨省网关或者测试换用机场提供的高兼容性域名/备用入口。',
      ],
    },
    riskAndRollback: {
      riskNote: '若为了追求国内解析快而在代理总配置里彻底把全部通用 DNS 都指向国内普通运营商 DNS，会导致所有你平时用浏览器的海外网站也走国内 DNS 解析从而引发严重 DNS 污染与访问追踪暴露；**仅限对“机场服务器节点域名本身 (`proxy-server-nameserver`)”和显式国内域名指定国内直连解析**，所有海外业务域名仍必须由安全加密远程解析保护！',
      rollbackSteps: [
        '在 Mihomo 配置 `dns:` 下明确独立指定 `proxy-server-nameserver`（专供代理连接服务器域名自身寻址），与常规负责网页访问的 `nameserver` / `fallback` 完美切开互不侵犯。',
        '如果使用 `sing-box`，在 `dns.rules` 最前端加上针对节点 `outbound` 域名与 `server` 匹配国内 `direct-dns` 通道，立竿见影解决调度飘移问题。',
      ],
    },
    faqs: [
      {
        q: '如果我的节点服务器地址本来就是写死的一个 `IP 地址`，还需要配置 `proxy-server-nameserver` 吗？',
        a: '如果机场下发的 `server` 字段直接是硬编码 IPv4 数字（不需要查域名），那就根本不涉及本地 GeoDNS 解析这一步了；只要是写了任何英文域名格式（例如 `hk01.node.airport.com`）的节点，强烈标配直连 `proxy-server-nameserver` 防止节点寻址陷入 DNS 死锁或绕路！',
      },
      {
        q: 'BGP 多线机房跟“单线电信高防机房”在体验上到底有多大区别？',
        a: '相差极其显著。单纯买了一台单线电信机器当入口，电信用户测起来确实稳如泰山，但一旦旁边连着手机中国移动 5G 或家里联通宽带的设备试图连上去，跨网互联的晚高峰丢包与高达百毫秒的跨网惩罚立刻让你怀疑人生；真正优质的三线 BGP 机房在同一网卡接入了三网直通线路，无论你回家用电信、在外切移动 5G 还是去朋友家连联通，延迟全都保持极低且平滑稳定。',
      },
    ],
    references: [
      { label: 'Mihomo DNS proxy-server-nameserver Documentation', url: 'https://wiki.metacubex.one/config/dns/#proxy-server-nameserver' },
      { label: 'IETF RFC 7871: Client Subnet in DNS Queries (EDNS0)', url: 'https://datatracker.ietf.org/doc/html/rfc7871' },
    ],
    relatedSlugs: [
      'proxy-server-nameserver-and-dns-deadlock-fix',
      'iepl-iplc-vs-bgp-transit-physical-routing',
      'edns-client-subnet-ecs-privacy-vs-cdn-speed',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'yinxingren'],
    diagramId: 'TK-SVG-19',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-132',
    slug: 'mtr-packet-loss-interpretation-false-vs-real',
    shelf: 'C4',
    title: '别被 MTR 中间跳 50% 丢包吓到！手把手区分路由器 ICMP 限速假象与真跨境拥塞点',
    seoTitle: 'MTR报告中间跳丢包怎么看真假：ICMP控制面降级与443 TCP真实丢包判读',
    seoDescription: '彻底纠正网络诊断最大误区，教你通过MTR/traceroute逐跳看懂“中间路由跳显示60%丢包但最后一跳0%丢包”属于控制面ICMP限速假象，提供-T -P 443真实业务端口TCP采样标准命令。',
    primaryKeyword: 'MTR报告中间跳丢包怎么看真假',
    searchIntent: '诊断教程 / MTR',
    lead: '每次一觉得网络卡顿或者想喷机场、骂机房线路烂，好多人第一反应就是甩出终端里跑出来的一张 `MTR` 截图大喊：“快看！第 4 跳和第 6 跳丢包率居然高达 **65%**！这破线绝对大堵塞烂透了！”——其实只要稍微往下多扫一眼最后一行目标终点，那里安安静静写着刺眼的 **`0.0% Loss`**。这并非 MTR 工具算错了，而是超过 90% 的网络新手都会跌进去的控制面假象陷阱。',
    principleSummary: '互联网主干路由器芯片内部严格划分了两条完全不同命的通道：**数据转发面 (Data Plane，ASIC 硬件线速极速直接转走你的网页与视频流量)**，和**控制管理面 (Control Plane，弱小的路由器自身 CPU 专门负责应付别人发来的 ICMP 超时探测回信并主动严格限速防攻击)**！当大量 MTR/Ping 探测发去触发中间路由器 TTL=0 要求它“抽空回一封超时 ICMP 报告”时，忙碌的骨干网路由器 CPU 会极其潇洒地限流丢弃过半无关紧要的回复信件——**它顺手转走你真实业务数据包依然跑得欢快 0% 丢包！**',
    sections: [
      {
        heading: 'MTR 判读三大核心铁律：永远“从最后一跳往回倒推”',
        paragraphs: [
          '看懂任何一张 MTR（或 Windows 下的 WinMTR / BestTrace）诊断图，第一步不是傻傻从第 1 跳往下瞎猜，而是遵循网工界铁口直断的三大定律：',
        ],
        bullets: [
          '**定律 1（单跳假丢包）**：如果第 4 跳显示丢包 70%、第 5 跳 50%，**只要最后目标服务器那一跳 (`Last Hop`) 丢包率是 `0%`**，前面所有高丢包全都是骨干网路由器对控制面 ICMP/探测回复包限速造成的视觉假象！你的真实业务根本没有丢包！',
          '**定律 2（真实拥塞断点）**：如果从第 5 跳开始突发高丢包（如 `15%`）或延迟猛增跳升 100ms，并且这个**糟糕的高丢包与高延迟原封不动地一直向下延续传递直到最后一跳终结点都降不回来**——恭喜你抓到真凶了！真正出故障限速拥塞的瓶颈就在第 4 到第 5 跳之间！',
          '**定律 3（警惕 ICMP 与 TCP 协议差别对待）**：不少防御极强的机场入口服务器或运营商高防节点对普通 `ICMP Echo/Ping` 干脆全局丢弃或限流 `100%`（导致默认 ICMP 模式下最后一跳显示全丢 100%），可其实真正承载业务流量的 **TCP 443 端口通畅无比**！此时用纯 ICMP 测纯属盲人摸象。',
        ],
      },
      {
        heading: '使用模拟真实业务端口的 `-T -P 443` TCP MTR 采样指令',
        paragraphs: [
          '为了最大程度绕过纯 ICMP 限流屏蔽、准确摸清节点端口真实的夜间质量表现，Linux/macOS 终端请直接携带 `-T` (TCP SYN 模式) 与 `-P 443` 参数连发至少 50 次采样（Windows 用户可使用工具切换至 TCP 探测，或直接借助 PowerShell 循环测试指定端口握手稳定耗时）。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '精准区分真实数据面丢包的 TCP MTR 采样命令（需 sudo/管理员权限构造 TCP 包）',
          code: `# 发送 50 轮针对目标 443 端口的 TCP SYN 追踪报告，-r 打印汇总，-w 宽格式展示全域名，-z 显示ASN
sudo mtr -rwzc 50 -T -P 443 ingress-node.example.com

# 若需要同时排查基于 QUIC UDP 443 (如 Hysteria 2) 的路径丢包状况，切换为 -u 参数：
sudo mtr -rwzc 50 -u -P 443 hy2-node.example.com`,
        },
      },
      {
        heading: '注意分清本地路由器内网第一跳（Hop 1/2）就开始掉包的高发家宽通病',
        paragraphs: [
          '许多时候跑完一看第 1 跳（你家里的无线路由器 `192.168.x.1`）或者第 2 跳（光猫/小区汇聚节点）自己就出现 `5%–10%` 丢包或者延迟抖动飙到 `80ms` 以上！这时候别再苦苦怪罪机场线路或者跨海海底光缆烂了——先把电脑插上一根实体超五类/六类网线直接测试对比 Wi-Fi 隔墙干扰、或者检查家里是不是有人开着迅雷/PT 全速满载上传把光猫上传缓存塞炸了导致全屋掉包！',
        ],
      },
    ],
    troubleshooting: {
      symptom: '运行标准 mtr 后，最后一跳主机显示 100% Loss 全部星号 ???，可是浏览器却明明能连着这个节点上网。',
      diagnosis: [
        '这是典型的服务端或前置防 DDoS 高防防火墙出于安全防护关闭了一切 ICMP Ping 应答；默认 `mtr` 用的正是普通 ICMP 包探测最后一跳，所以被对方防火墙全扔了！',
        '换成带 `-T -P 443`（与节点真实开放的商业 TCP 端口一致）参数的 TCP MTR 再跑一次，立刻就能看到真实的 0.0% Loss 与实际往返 RTT 数据。',
      ],
    },
    riskAndRollback: {
      riskNote: '不要用死循环超高频率发包（比如把 `-i 0.01` 设到一秒几百发往商业机场高防入口连续狂扫几分钟），过高的无意义高频 SYN 探测报文很容易被机场入口的防扫描安全盾拉黑你当前家庭公网 IP 半小时。',
      rollbackSteps: [
        '执行诊断采样保持默认间隔（每 1 秒 1 跳发包）且设定安全发包总额上限 `-c 30` 或 `-c 50` 完毕即自动退出即可。',
        '切记做网络排查时务必要先**断开或绕过本地代理软件自带的 TUN 虚拟网卡**后再跑 MTR，否则你的 MTR 数据包直接钻进了 `198.18.0.1` 虚拟网卡隧道里，查出来的第一跳全假且完全无法观测真实物理出口拓扑！',
      ],
    },
    faqs: [
      {
        q: '为什么不能在开着代理 Clash TUN 的时候直接在终端跑 MTR 测机场节点或者某个海外网站路由？',
        a: '因为 TUN 模式接管了电脑全部默认网卡流量，你测试海外目标网站时路由跳点全会一头扎进 `198.18.0.1` 的本地虚拟网卡通道被内部封装打包送走，物理中转路由节点完全隐形；而测量**机场自身入口域名/IP** 时由于该域名在客户端被豁免直连，只要确认没有被错误劫持就能真实观测到本机直奔机场入口网关的链路健康状况。',
      },
      {
        q: 'MTR 里的 `StDev`（标准差）和 `Wrst`（最差延迟）哪项对日常使用体验伤害更大？',
        a: '对于在线开会、终端编码 SSH 输入体验以及防断流，**高 `StDev`（抖动极其剧烈，时而 30ms 时而 300ms 上窜下跳）比稳定不变的偏高延迟（例如恒定 150ms、StDev < 2ms）更加折磨人**；平滑稳态的低抖动才是好线路的核心标志。',
      },
    ],
    references: [
      { label: 'BitWizard Official MTR (My Traceroute) Repository', url: 'https://github.com/traviscross/mtr' },
      { label: 'man7 Linux mtr(8) Manual Page', url: 'https://man7.org/linux/man-pages/man8/mtr.8.html' },
    ],
    relatedSlugs: [
      'iepl-iplc-vs-bgp-transit-physical-routing',
      'cn2-gia-as9929-cmin2-three-carriers-guide',
      'icmp-ping-vs-tcp-handshake-vs-http-url-test',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'guangsuyun'],
    diagramId: 'TK-SVG-20',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-133',
    slug: 'asn-policy-routing-and-cloudflare-warp-chaining',
    shelf: 'C4',
    title: '按自治域编号 (`ASN`) 与地区分流的高级用法：解决 CloudFlare 拦截或特定流媒体绕路',
    seoTitle: 'Clash按ASN分流与CF绕过规则：IP-ASN精准策略routing与WARP链式落地',
    seoDescription: '教你利用whois与BGP查询特定业务(Cloudflare/OpenAI/Oracle/AWS)的ASN自治域编号，通过Mihomo IP-ASN规则配合no-resolve或WARP链式出站解决风控拦截与区域绕路。',
    primaryKeyword: 'Clash按ASN分流与CF绕过规则',
    searchIntent: '路由工程 / 策略进阶',
    lead: '做分流规则最折腾的事莫过于“天天追着几百个不断新增变化的服务器散装域名和 IP 段后面人工添补”。其实整个互联网的大型云服务与企业基础设施（比如 Cloudflare 全网 CDN、AWS、Netflix 或知名 AI 算力机房）都归属在极少几个固定不变的全局 **ASN（自治系统编号）** 旗下。学会用一句 **`IP-ASN`** 写分流，能用一个编号顶掉几千条随时过期的新 IP。',
    principleSummary: 'BGP 路由在底层并不识别一个个具体的网站，它通过全球唯一编号 **AS Number**（如 Cloudflare 核心全网为 `AS13335`、Google 为 `AS15169`、中国电信主力骨干为 `AS4134`）来统一宣告并管理旗下名下全部上百万个 IPv4/IPv6 CIDR 网段。现代支持嵌入式 GeoIP ASN 数据库（如 `GeoLite2-ASN.mmdb`）的代理内核（Mihomo / sing-box），能把解析出来的远端目的 IP 瞬间反查对应出所属 ASN 编号并直接命中分流策略组，极其适合解决一类云托管厂商 IP 段连坐验证（如遇到托管于某特定严风控机房的网站必须自动切向高净值洁净家宽或套挂链式 WARP 出口）。',
    sections: [
      {
        heading: '怎么精确查出目标服务或目标机房的真实 ASN 编号',
        paragraphs: [
          '千万别猜，只需用浏览器查 `bgp.he.net`，或者在终端直接先拿到目标域名解析 IP 后往公共权威互联网路由注册库（RADB/Team Cymru）或 PeeringDB 问一嘴，三秒就能查得清清楚楚。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '快速查目标 IP 所属真实 ASN 自治系统编号与前缀网段命令行方法',
          code: `# 1. 查某个域名背后 IP（示例以 Cloudflare 公共解析网关 IP 为例）对应的 ASN
whois -h whois.radb.net 1.1.1.1 | grep -i -E "origin|route|descr"

# 2. 也可直接借助 Team Cymru 专查 ASN 公共 whois 端点一步出号：
whois -h whois.cymru.com " -v 104.16.132.229"`,
        },
      },
      {
        heading: 'Mihomo 中规范使用 `IP-ASN` 与避开多余 DNS 阻塞陷阱',
        paragraphs: [
          '编写 `IP-ASN` 规则时极其重要的一条配套纪律是：**如果是针对已经通过域名解析或者只需跟进 IP 阶段判定的规则，务必思考是否要配 `no-resolve` 与本地库完整性**。如果是用于解决诸如访问 Cloudflare CDN 站点遇到特定廉价节点无限弹 Turnstile 人机验证循环，可以把核心托管 ASN（例如判断目的站点是否属于常见容易弹盾的公共边缘）分流指向自己备选的高信誉纯净原生节点或通过 `dialer-proxy` 链式后接清洗后的原生导出通道。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo IP-ASN 精准调度与本地 ASN 数据库声明配置',
          code: `# 确保 Mihomo 已启用自动拉取 GeoLite2-ASN 数据库：
geox-url:
  asn: "https://github.com/MetaCubeX/meta-rules-dat/releases/download/latest/GeoLite2-ASN.mmdb"

rules:
  # 示例 1：指定访问 Telegram AS62041 全网直进稳固节点（不依赖过时散落 CIDR）
  - IP-ASN,62041,PROXY,no-resolve
  # 示例 2：针对访问某特定云服务/托管 ASN 精准指派专线洁净落地出口组
  - IP-ASN,13335,🚀 纯净洁净落地组`,
        },
      },
      {
        heading: '搭配机场前置 + WARP 链式处理风控站点思路边界',
        paragraphs: [
          '面对部分把大多数常见机房共享 IP 拉进高风控黑名单的服务（比如某些学术期刊查重、极少数商业 SaaS 或云端风控验证），用机场优质专线作为第一跳前置（保证本地到海外这段绝对不断、不丢包），把末端通过 WireGuard/WARP（利用其作为洁净异网中立 IP 跳板，需配合支持该特性规则）链式出口往往能奇效解开部分顽固风控。当然如果面对像 Netflix 或主流 AI 对 WARP 共用段同样实施严格封锁的情况，最根本稳固解法还是直接挑选榜单中本身即具备原生纯净解锁节点的高口碑机场或独立静态住宅 VPS 落地。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '配置文件写了 IP-ASN 规则，重加载重启核心却报错 GeoLite2-ASN database not found 或规则全部跳过未生效。',
      diagnosis: [
        'Mihomo 与部分精简版 OpenWrt 前端固件为了缩小出厂包体积，默认并不会内置安装十几 MB 大的 `GeoLite2-ASN.mmdb` 数据库文件！需检查客户端核心目录是否存在 `ASN.mmdb` 或配置好正确的 `geox-url.asn` 下载链路（若网络拉取受限可手动下载后传入配置根目录）。',
        '若规则中**没有加 `no-resolve`** 且放在极靠前位置，会强制迫使内核提前对之前纯域名类访问全部预先跑完一遍耗时的真实 DNS 解析触发不必要的额外等待甚至触发错域解析；对确定不需要提前强制解 domain 的段按需配合 `no-resolve` 调优。',
      ],
    },
    riskAndRollback: {
      riskNote: '不要轻率对涵盖面极其恐怖巨大的综合型云基础设施超级 ASN（比如 `AS13335` Cloudflare、`AS16509` Amazon AWS、`AS15169` Google）一刀切全盘指向单一 `DIRECT` 直连或者单一低带宽窄冷门节点——全球半壁江山的正经网页、API、CDN 静态资源和国内游戏联机服务器正巧有一大堆也寄宿在 AWS 或 Cloudflare 边缘之下！一刀切全改分流极其容易带来大面积意外绕路与流量暴走。',
      rollbackSteps: [
        '把宽泛大厂 ASN 规则降级放到所有高优先级精确 `DOMAIN-SUFFIX`（如明确已知某几个具体域名）与 `GEOSITE` 规则的**下方兜底位置**，只在必要细分精确排障时使用。',
        '若加完 `IP-ASN` 导致规则引擎崩溃或部分国内访问误入代理，立即注释对应 `IP-ASN` 行并清理重拉标准 `GeoIP/GeoSite` 库。',
      ],
    },
    faqs: [
      {
        q: '如果同一个目标域名既命中前面的 `DOMAIN-SUFFIX` 规则，又归属于后面的 `IP-ASN`，软件会听谁的？',
        a: '代理软件规则匹配遵循绝对严格的自顶向下「第一匹配胜出原则（First Match Wins）」。只要前面 `DOMAIN-SUFFIX` 拦截判给了 `DIRECT` 或某特定组，软件立刻按该结果直接建立连接放行，**根本不会再去往下查后面那堆 `IP-ASN` 规则**；只有前面全都没拦住的“漏网之鱼”才会进入后续 IP/ASN 规则裁决。',
      },
      {
        q: 'sing-box 也支持直接写 `IP-ASN` 这种规则分流吗？',
        a: '在现代版本 sing-box 中早期由于架构清理精简内置数据库格式变化（主要力推极致高速精确预编译的 `.srs` 二进制 Rule-set），目前社区也已经提供了按具体 ASN 提取转换编译好放进官方仓库可直接在线调用引用的专属 `geoip/asn` 二进制 `.srs` 规则集供轻松按需匹配。',
      },
    ],
    references: [
      { label: 'Mihomo Rules IP-ASN & Geox-url Specification', url: 'https://wiki.metacubex.one/config/rules/#ip-asn' },
      { label: 'Hurricane Electric BGP Toolkit (ASN Prefix Lookup)', url: 'https://bgp.he.net/' },
    ],
    relatedSlugs: [
      'mihomo-rule-matching-order-and-no-resolve',
      'geoip-and-geosite-database-drift-governance',
      'custom-dialer-proxy-chaining-landing-ip',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-19',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-134',
    slug: 'geoip-and-geosite-database-drift-governance',
    shelf: 'C4',
    title: '为什么国内新域名总被误送进代理、海外冷门站却走了直连？GeoIP/GeoSite 滞后与自维护覆盖方案',
    seoTitle: 'GeoSite分流不准国内域名误代理：数据库滞后原因与个人专属override列表治理',
    seoDescription: '深度解释开源GeoSite与MaxMind GeoIP2规则集滞后、域名CDN跨区漂移及国内新站误走境外机场消耗流量的根因，教你构建轻量高优先级个人direct/proxy精准覆盖防线。',
    primaryKeyword: 'GeoSite分流不准国内域名误代理',
    searchIntent: '规则治理 / 分流精确度',
    lead: '用机场最憋屈的事之一莫过于：明明挂的是“Rules 规则分流”而不是全局模式，偏偏每天打开某个刚上线不久的国内新网盘、国内冷门工具 API 甚至地方教育资源下载站，点开代理面板「连接监控」一看——好家伙，流量正呼呼地从香港/日本节点绕一圈飞回国内再回来！明明速度只有几百 KB 像老牛拉车，顺手还白烧光好几十 GB 套餐流量。这锅往往不在软件，而在于你依赖的那份规则库出现“数据漂移与更新滞后”。',
    principleSummary: '分流依靠两本静态离线参考字典：**`GeoSite`**（人工维护的一张巨型海外/国内域名后缀分类清单，永远赶不上每日暴增的成千上万个国内新兴域名与更换域名马甲）与 **`GeoIP`**（依据 MaxMind GeoLite2 等公共映射的 IP 所属国家库，但在全球 CDN 泛播 Anycast 普及、大量国内厂商租借边缘海外或香港节点测试、甚至部分跨国公司混用同一段 IP 块的情况下，极易出现国家归属错乱漂移）。想要长期实现真正丝滑无忧的分流，切忌死等庞大的通用全局数据库兜底一切，而是**建立极简轻量化“前排个人 `override` 高优先级黑白微调规则集”**。',
    sections: [
      {
        heading: '导致规则“走错门”的两大真实日常推手',
        paragraphs: [
          '第一大推手是 **“新建国内域名滞后与 CDN CNAME 跳板”**：一家刚融资上线的国内大模型公司或高并发网盘今天新注册了一个 `.ai`、`.io` 或 `.app` 结尾的国内镜像站域名，开源社区域名库 `dlc` 还没来得及被开发者提交收录进 `geosite:cn`。你的代理软件拿来一查没匹配进 `cn`，再顺手拿国内域名去碰 `MATCH, PROXY`（黑白名单制里的白名单漏网走代理），结果就是几百兆模型权重从你香港专线白白晃了一圈才传回本机！',
          '第二大推手则是 **“GeoIP 归属错乱与海外 DNS 预先解析污染混淆”**：如果某海外小众开发者文档博客站点刚刚搬家把 IP 换到了支持亚洲边缘访问的某国际混合 CDN 段，MaxMind 旧库还没更新或错误打上了 `CN` 标记；恰巧该域名又不在 `GeoSite` 列表内，落到最后的 `GEOIP,CN,DIRECT` 上直接按“国内站点”送往直连出口撞了大南墙打不开！',
        ],
      },
      {
        heading: '构造永不被订阅冲毁的“双层前置局部纠偏列表”',
        paragraphs: [
          '无论机场下发的远端订阅怎样每天自动刷新升级、里面内置的分流规则再庞大臃肿，我们只需要善用客户端支持的 **前置置顶覆写规则 (`prepend rules`)** 与自建的两份纯文本小清单（加起来可能还不到 30 行），把平时每天在用的特殊工具、新上线国产云站、公司内部平台和海外冷门技术社区域名提前写死固定在规则链条最顶端！',
        ],
        codeBlock: {
          lang: 'yaml',
          title: '利用前置 Rule-Providers 或 Override 为个人高频漏网域名建立绝对精准前哨',
          code: `# 通过客户端前置规则覆盖 (Prepend Rules)，在一切大库判定之前先一步抢断决定方向：
rules:
  # 1. 强行锁定曾被误走代理的新国内网盘/学术站点或大下载站绝对直连：
  - DOMAIN-SUFFIX,123pan.com,DIRECT
  - DOMAIN-SUFFIX,deepseek.com,DIRECT
  - DOMAIN-KEYWORD,tsinghua,DIRECT

  # 2. 强行拯救曾被 GeoIP 错归国内或漏出直连死活打不开的冷门海外技术域名：
  - DOMAIN-SUFFIX,huggingface.co,PROXY
  - DOMAIN-SUFFIX,anthropic.com,PROXY

  # 3. 底下才接着放机场订阅原来的 GEOSITE / GEOIP 大全规则...`,
        },
      },
      {
        heading: '养成每周花 30 秒瞄一眼「连接面板」找流量的习惯',
        paragraphs: [
          '千万别以为分流规则写完一劳永逸就再也不用看！平时当你觉得“今天下载某个国内软件资源慢得离谱”或者“打开某国外冷门小站居然直接连接重置”的瞬间，只需切到桌面客户端的 **「Connections（实时连接审计）」标签页**，按流量降序或搜索刚刚打不开的域名，一秒就能抓现行看到它刚才到底落到了 `MATCH` 还是 `GEOIP,CN` 哪条错规则手里，复制粘贴它的主根域名加进前置 `override` 列表中，从此永久秒开不走错路。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我在客户端手动加了 `DOMAIN-SUFFIX,xxx.com,DIRECT` 但它还是继续走代理，而且流量还显示在上升。',
      diagnosis: [
        '核对这条规则被放进了文件的位置顺序：**是否不小心追加在了默认兜底行 `MATCH,PROXY` 或 `GEOSITE,geolocation-!cn,PROXY` 的后面？** 放到 `MATCH` 之后等于永远没有执行机会！',
        '打开终端运行验证域名里面有没有隐藏的**真正大流量 CDN 域名独立跳板**（例如主网站域名是 `a-site.com` 被放直连了，结果里面下载的视频块其实发往 `v-cdn-other.net` 依然不在你添加的后缀范围里），须用抓包或连接面板追踪真正在狂涨字节的那条后端域加入规则。',
      ],
    },
    riskAndRollback: {
      riskNote: '不要在个人前哨直连列表中使用极端含糊短小的 **`DOMAIN-KEYWORD`**（比如瞎写一条 `DOMAIN-KEYWORD,ai,DIRECT` 或 `DOMAIN-KEYWORD,cloud,DIRECT`），它会无差别连坐截断全球成千上万个含有“ai”字母的海外网站（如 `openai.com`、`claude.ai` 等），造成大批正常海外工具惨遭直连打不开！精准治病必须首选 `DOMAIN` 或 `DOMAIN-SUFFIX`。',
      rollbackSteps: [
        '在客户端开启「配置覆写调试日志」观察哪条自建前置规则误拦了海外站点，立刻删掉宽泛的 Keyword 关键词匹配改为精确主后缀。',
        '若是某第三方极冷门自维护全量 rule-provider 源突然停止更新导致大面积过时，切回主流活跃保持日更的 MetaCubeX 官方 `.mrs` 或 sing-box 官仓规则集即可。',
      ],
    },
    faqs: [
      {
        q: '“黑名单模式（绕过大陆 CN）”和“白名单模式（仅常见海外名单走代理，其余全直连）”到底哪一种更不会搞错消耗流量？',
        a: '各有优缺点：**绕过大陆黑名单 (`GEOIP,CN,DIRECT` + `MATCH,PROXY`)** 能兜住全天下 99% 新出现的海外冷门网站都不至于打不开，代价就是偶尔漏网没被识别的中国新小众站会误吃一遍代理流量（需靠自己挑几个高频补上 `override`）；**白名单模式 (`MATCH,DIRECT`)** 对国内新软件绝对百分百不误用不费流量，却一碰未录入列表的冷门海外科研站就立马转圈卡死。一般建议日常熟悉后采用前哨精调的**绕过大陆黑名单模式**体验最自由省心。',
      },
      {
        q: '为什么开启了 GeoData 自动更新，有时候重开路由还是感觉分流库很老旧没变样？',
        a: '许多路由器或桌面客户端的自动更新地址默认直连 GitHub 官方下载，而在国内网络直连访问 `github.com` 拉取更新包极易超时静默失败（导致一直沿用半年前的旧出厂文件）！需确认客户端内置配置里开启了通过自身可用代理拉取 `geox-url` 更新包或配置可信可靠加速校验通道。',
      },
    ],
    references: [
      { label: 'MetaCubeX Official Meta Rules Dat Repository', url: 'https://github.com/MetaCubeX/meta-rules-dat' },
      { label: 'Mihomo Rules Reference & Matching Priority', url: 'https://wiki.metacubex.one/config/rules/' },
    ],
    relatedSlugs: [
      'mihomo-rule-matching-order-and-no-resolve',
      'mihomo-override-script-js-and-yaml-merge',
      'wechat-and-domestic-finance-apps-bypass-list',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'dalaoyun'],
    diagramId: 'TK-SVG-20',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-135',
    slug: 'openwrt-24-firewall4-nftables-architecture',
    shelf: 'C4',
    title: 'OpenWrt 24.10 全转向 `firewall4` (`nftables`) 时代：老旧 `iptables` 代理插件为什么全部失灵？',
    seoTitle: 'OpenWrt 24.10 firewall4 nftables代理：为何旧iptables插件失灵与迁移方向',
    seoDescription: '解析OpenWrt从22.03到24.10正式彻底淘汰fw3 iptables转向原生firewall4 (nftables)的架构变革，说明传统老旧透明代理插件失效根因及向HomeProxy、Nikki、OpenClash新核迁移方案。',
    primaryKeyword: 'OpenWrt 24.10 firewall4 nftables代理',
    searchIntent: '软路由升级 / OpenWrt',
    lead: '把手里的软路由兴冲冲升级到了崭新稳定的 **OpenWrt 24.10**，原本在旧固件跑得好好的某经典老代理插件一安装直接满屏幕报错、甚至连插件界面明明亮着绿灯实际却全屋流量原封不动一丝未动走过代理？不是固件出 Bug，而是整个 Linux 与 OpenWrt 防火墙基石彻底改朝换代了。',
    principleSummary: '自 OpenWrt 22.03 起彻底废除了沿用十余年的 `firewall3 (iptables)`，在最新的 **OpenWrt 24.10** 中整个系统默认只预装原生高效无兼容包袱的 **`firewall4 (nftables)`**。过去那些硬编码向系统注入 `iptables -t nat -A PREROUTING ...` 规则、甚至依赖老旧 `ipset` 表才能做透明转发与绕过大陆 IP 段的祖传代理插件，在新内核下要么因为根本没安装 `iptables-nft` 转译层直接崩溃报错，要么因为规则链挂错地方完全无法跟现代 `fw4` 表和平共处导致全屋断网或透明代理彻底空转。',
    sections: [
      {
        heading: '从 `fw3/iptables` 到 `fw4/nftables` 的实质技术进步',
        paragraphs: [
          '老旧的 `iptables` 每次增减一条规则，都需要把成千上万条表项整体拷贝进内核再写回重写，还要分别维护 `iptables` (IPv4) 与 `ip6tables` (IPv6) 两套重复逻辑以及外挂笨重 `ipset`。遇到机场透明网关高频刷新规则集时不仅性能卡顿，还极易出现两张表之间互相踩踏死锁。',
          '现代 **`nftables (firewall4)`** 引入统一的 **`inet` 双栈原生家族表**（一张规则表同时一把抓管好 IPv4 与 IPv6）、内置高速极简集合映射（不再需要额外靠外挂旧式 `ipset` 衔接），并且提供原子化规则替换更新——完全不闪断现有健康连接。',
        ],
      },
      {
        heading: '在 OpenWrt 终端用 `nft list ruleset` 查验代理规则是否真的成功挂上钩',
        paragraphs: [
          '当你在 OpenWrt 24.10 部署完成任何新版透明代理插件之后，最靠谱、最不撒谎的查错办法就是通过 SSH 连进路由器，直接打印内核现行激活生效的所有 `nft` 防火墙规则链，看看代理软件究竟有没有成功插进 `fw4` 链条里（如 `inet fw4`、或者独立建表 `inet homeproxy` / `inet nikki` / `inet openclash`）！',
        ],
        codeBlock: {
          lang: 'bash',
          title: 'SSH 登录 OpenWrt 24.10 检查 firewall4 与代理 nftables 钩子状态',
          code: `# 1. 验证系统防火墙确实处于纯正 fw4 (nftables) 状态
fw4 check

# 2. 查看当前激活的全部 nftables 规则表名字（观察代理插件独立表是否成功挂载）
nft list tables

# 3. 详细审阅特定插件建表的 TProxy/TUN 拦截与大陆绕行集合状态（以 homeproxy/nikki 示例）：
nft list table inet fw4 | head -n 40`,
        },
      },
      {
        heading: 'OpenWrt 24.10 代理插件三剑客安全迁移指南',
        paragraphs: [
          '既然底层都已彻彻底底迈进 `firewall4`，最愚蠢的做法就是为了死守一款几年前停更的老古董插件，到处去硬装残缺冲突的 `iptables-zz-legacy` 兼容层——这不仅经常在后续 `opkg/apk` 系统包升级时搞崩依赖导致变砖，而且双架构冲突下路由效能暴跌！正确出路是顺应时代：如果追求纯原生极限简洁并钟爱 **sing-box**，直奔 **HomeProxy**（ImmortalWrt 甚至将其纳入原生高质量默认体系）；钟情原汁原味 **Mihomo (Clash.Meta)** 与轻量极速纯粹体验，直奔原生 `nftables` 开发的 **Nikki**；需要极丰富复杂图形面板且愿意做好升级前版本核对的，选用已完整重构适配 `fw4` 模式的最新版 **OpenClash** 或 **PassWall 2**。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '在 OpenWrt 24.10 上装完旧版或来源混杂的代理安装包，一启用就弹出 iptables: command not found 或系统网页无法访问彻底断联。',
      diagnosis: [
        '通过串口或物理网线改回直连电脑静态 IP 登入路由器，运行 `opkg list-installed | grep -E "iptables|nftables|kmod-nft-tproxy"`，确认自己装入的插件是不是还死赖着老版 `iptables-mod-tproxy` 这类被 24.10 彻底淘汰的旧内核模块。',
        '卸载该老插件，确保系统已正确安装现代 `kmod-nft-tproxy` 与 `kmod-nft-socket` 内核组件后，换装为原生兼容 `firewall4` 编写的现代代理界面程序。',
      ],
    },
    riskAndRollback: {
      riskNote: '千万不要试图从某个老社区论坛随意下载来历不明针对旧款 OpenWrt 19/21/22 编译的闭源 `.ipk` 强塞进 OpenWrt 24.10 (`--force-depends`)！内核 ABI 与 Netfilter 钩子完全不兼容，极易引发无限崩溃重连甚至覆盖丢失核心系统防线引发安全风险。',
      rollbackSteps: [
        '如果升级插件调试防火墙规则期间不小心导致局域网再也收不到 DHCP 或连不上路由器管理页面，立即开启电脑网卡固定手动 IP（如 `192.168.1.100`，子网掩码 `255.255.255.0`，网关 `192.168.1.1`）SSH 连进后停用并卸载刚装的冲突包。',
        '在每次跨大版本刷新 OpenWrt 固件配置或安装防火墙级核心代理包前，务必执行系统备份（`sysupgrade -b` 保存完好配置压缩包至电脑本地），出问题两分钟即可还原一切。',
      ],
    },
    faqs: [
      {
        q: '我一直在使用极其稳定但老旧的 OpenWrt 21.02 + 老插件不想折腾，还有必要急着升级到 24.10 吗？',
        a: '对于工作稳定的内网生产/家用路由，软件工程有一条金科玉律：“如果没出现严重安全漏洞且满足现有千兆宽带吞吐不掉线，不必盲目跟风追第一波尝鲜升级！”不过只要遇到换购全新硬件（如 Wi-Fi 7 无线设备或新型 ARM/N100 软路由平台只能用新内核驱动），或者需要原汁原味享受现代 `nftables` 的高效率低占用和最新抗干扰内核时，全新部署安装 OpenWrt 24.10 + 原生新插件绝对是彻底告别历史包袱的最好时机。',
      },
      {
        q: '使用 TUN 模式的插件在 OpenWrt 24.10 上也必须依赖 `nftables` (`kmod-nft-tproxy`) 吗？',
        a: '使用 TUN 模式因为直接靠系统建立物理虚拟网卡并注入路由表转走数据包，其实并不依靠复杂的 `TProxy` 钩子；但任何负责“拦截局域网 53 端口 DNS 抢救劫持”以及“仅处理新连接绕行、控制防回环标志和放行局域网端口进出站”等现代路由插件前端依然必须通过向 `firewall4 (nftables)` 写规则来安全协调网络边界，确保完美安装配套 `kmod-tun` 及 `fw4` 规则整合仍然至关重要。',
      },
    ],
    references: [
      { label: 'OpenWrt Official Documentation: Firewall 4 (nftables)', url: 'https://openwrt.org/docs/guide-user/firewall/firewall_configuration' },
      { label: 'Netfilter nftables Official Wiki Documentation', url: 'https://wiki.nftables.org/' },
    ],
    relatedSlugs: [
      'openwrt-homeproxy-singbox-native-setup',
      'openwrt-nikki-mihomo-tproxy-new-generation',
      'openwrt-backup-and-rollback-before-proxy-upgrade',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-21',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-136',
    slug: 'openwrt-homeproxy-singbox-native-setup',
    shelf: 'C4',
    title: 'ImmortalWrt / OpenWrt 原生轻量首选：HomeProxy 搭配 sing-box 内核零冲突部署实战',
    seoTitle: 'OpenWrt HomeProxy sing-box配置教程：原生nftables透明代理与黑白名单控制',
    seoDescription: '手把手教学如何在ImmortalWrt与OpenWrt 24.10环境使用原生纯nftables与sing-box打造的高性能轻量插件HomeProxy，涵盖订阅导入、分流设置、DNS防泄露与局域网设备访问权限调控。',
    primaryKeyword: 'OpenWrt HomeProxy sing-box配置教程',
    searchIntent: '实操教程 / HomeProxy',
    lead: '如果你厌倦了传统老牌 OpenWrt 代理插件那像迷宫一样密密麻麻几百个互相套娃的开关选项卡，也不想动不动安装几十个臃肿兼容性第三方脚本补丁库，不妨试试由 ImmortalWrt 团队原生孵化并专门面向最新 **sing-box 内核** 与 **nftables 防火墙** 打造的一代神兵——**`HomeProxy`**。整套架构干净利落得如同艺术品，对小容量闪存和弱性能芯片路由器极度友好。',
    principleSummary: '与其他从老 `iptables` 历史代码一步步打补丁重构过来的传统前端插件截然不同，**HomeProxy 从诞生第一行代码开始就是纯粹原生基于 OpenWrt `firewall4 (nftables)` 与 `sing-box` 架构设计**。它完全抛弃过时复杂的脚本外挂和冗余二进制规则同步工具，全权交由 `sing-box` 一体化内核借助高效 `.srs` 二进制规则集统一接管规则分流、Fake-IP/DNS 防劫持及策略调度，通过最精简准确的原生 nftables 表安全导流，零兼容性冲突且启动速度极快。',
    sections: [
      {
        heading: '为什么 HomeProxy 极其适合现代 OpenWrt / ImmortalWrt 路由器',
        paragraphs: [
          '打开常规重度代理插件设置后台，很多普通家用用户看三分钟就晕了：什么内核版本分支切换、什么本地 DNSmasq 与上游多级互转、什么几十个外部脚本覆写冲突，稍微勾错一个不匹配的参数全屋断网！',
          '**HomeProxy** 把这些极其繁杂的耦合动作全在插件内部统一做成了傻瓜化、逻辑严密的**结构化生成模式**。所有从 LuCI 网页控制台配置好的局域网客户端过滤名单（比如“只代理电视和自己手机，家人的电脑不走代理”）、订阅自动拉取规则集、Fake-IP 过滤清单以及高优先国内绕过白名单，全都会瞬间准确地编译输出给唯一一颗强健的 `sing-box` 进程统一执行；同时路由器底层不遗留成堆零碎僵尸进程，千兆宽带跑起来温润如水。',
        ],
      },
      {
        heading: '关键配置路径与核心日志/nftables 健康排查命令行',
        paragraphs: [
          '首次在 LuCI 界面配置 HomeProxy 需按清晰四步走：第一，在「节点配置 → 节点订阅」添加服务商链接并触发更新获取节点（若原链接为标准 Clash 格式且服务端不支持原生 sing-box 转换，可在开启或使用兼容转化下发）；第二，在「常规设置 → 代理模式」挑选适合自己场景的模式（通常为 `绕过中国大陆 IP 与域名`）；第三，在「访问控制」按需要单独对 PS5/NAS/家人手机设定设备分流过滤；第四，点击保存并应用之后，建议通过终端看一眼 `logread` 与生成的实际规则表确认无报错再放手使用。',
        ],
        codeBlock: {
          lang: 'bash',
          title: 'OpenWrt 终端实时查看 HomeProxy 启动日志与 sing-box 生成配置状态',
          code: `# 1. 实时检查 HomeProxy 及底层 sing-box 运行日志（重点看有无规则或连接失败报错）
logread -e homeproxy -f

# 2. 检查 HomeProxy 生成给 sing-box 读取的最终完整 JSON 文件合法性
sing-box check -c /var/run/homeproxy/sing-box-c.json

# 3. 检查路由器 firewall4 里面 HomeProxy 的 nftables 转发链是否已经生效
nft list table inet homeproxy | head -n 30`,
        },
      },
      {
        heading: '实用技巧：用 HomeProxy 的「分流规则 (Routing Rules)」给 AI 和大下载分别开小灶',
        paragraphs: [
          '虽然界面极其精简，但 HomeProxy 同样内置了极其灵活强大的自定义精细路由模块！不需要自己硬手写整个大 JSON，直接在网页端「分流规则 (Routing Rules)」中建立两三条简单高优先级条目：例如把家里的 NAS 下载域名全部指向直连（Direct 出站），再把 `openai`、`anthropic` 等工作流专门指派给挑选好的某个高质量新加坡/美国原生洁净节点，普通视频流量全丢给高性价比大流量香港节点，瞬间完成全家多设备精细化无缝治理。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '点开启保存配置之后 HomeProxy 状态栏依然显示“未运行 (Not Running)”，没有任何流转生效。',
      diagnosis: [
        '第一时间登录 SSH 执行 `sing-box check -c /var/run/homeproxy/sing-box-c.json`，查看是不是缺少某个规则集下载失败导致核心启动直接报错中断！（常见问题是首次启用路由器在完全没有网状态下尝试去 GitHub 下载远程 `.srs` 规则数据库却无法下载而卡死）。',
        '针对初次安装下载 `.srs` 规则集超时卡壳的情况，先临时将规则更新源切至可用的镜像通道，或先选好主节点打通基础全局连上网之后再切换回正常绕过规则自动同步全部数据库。',
      ],
    },
    riskAndRollback: {
      riskNote: '如果在同一台 OpenWrt 固件系统里之前曾经装过诸如 OpenClash 或 PassWall，且没有彻底停止禁用旧服务并清空它遗留劫持的 `/etc/dnsmasq.conf` 或系统监听 53 端口设置，两者同时跑起来抢夺 DNS 端口与 TProxy 标志位，立刻会让两套系统全部打架断流。',
      rollbackSteps: [
        '部署 HomeProxy 前务必彻底停用并关闭开机自启其它一切同类透明代理插件（推荐彻底卸载清理干净后再配置）。',
        '若配置完发现国内微信或银行页面打不开报错，先暂时在「常规设置 → 路由设置」关闭激进实验开关或将「局域网访问控制」里将自己急需工作的电脑暂时加入“绕过代理设备列表”，保障工作正常不停顿后再慢慢调规则。',
      ],
    },
    faqs: [
      {
        q: '原版官方 OpenWrt（不是 ImmortalWrt）里面自带能搜到安装 HomeProxy 吗？',
        a: 'ImmortalWrt 官方仓库本身即深度原生维护集成了最新版本的 `luci-app-homeproxy` 可一键安装；如果是在纯粹的官方原版 OpenWrt 24.10 上，需前往 HomeProxy 官方 GitHub 仓库下载对应架构（如 `x86_64` 或 `aarch64`）与对应版本的适配安装包，安装好配套 `sing-box` 二进制与必要内核模块即可无缝运行。',
      },
      {
        q: '商用机场普遍只给 Clash YAML 订阅，HomeProxy 用的 sing-box 能直接吃进去吗？',
        a: '部分主流现代机场后台已经提供 `sing-box` 专属转换订阅链接；如果遇到只发标准 Clash 链接的老牌机场，可以在 HomeProxy 的订阅导入解析设置里开启（新版已内置支持常规通用节点 URI 及部分常见格式自动解析抽取转换，只提取纯净节点列表交给 HomeProxy 自己建好的分流框架调度），或者利用本地部署的 Sub-Store 直接吐出最干净的 sing-box 节点集喂给它！',
      },
    ],
    references: [
      { label: 'ImmortalWrt HomeProxy Official Repository', url: 'https://github.com/immortalwrt/homeproxy' },
      { label: 'sing-box Official SRS Rule-Set Spec', url: 'https://sing-box.sagernet.org/configuration/rule-set/' },
    ],
    relatedSlugs: [
      'openwrt-24-firewall4-nftables-architecture',
      'sing-box-1-11-srs-rulesets-and-dns-refactor',
      'openwrt-nikki-mihomo-tproxy-new-generation',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-21',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-137',
    slug: 'openwrt-openclash-fakeip-vs-redirhost-tuning',
    shelf: 'C4',
    title: 'OpenClash 性能与稳定性精调：Meta 内核切换、GeoData 自动更新与关闭冗余调试日志',
    seoTitle: 'OpenClash稳定配置Meta内核优化：内存精简、防写爆overlay及Fake-IP调优',
    seoDescription: '面向长时间稳态运行的OpenWrt软硬路由器提供OpenClash调优指南，重点讲解Mihomo(Meta)内核选择、关闭非必要冗余调试防止日志撑爆小内存与/overlay闪存空间、Fake-IP与Redir-Host正确抉择。',
    primaryKeyword: 'OpenClash稳定配置Meta内核优化',
    searchIntent: '实操教程 / OpenClash',
    lead: '谈起 OpenWrt 软路由生态里功能最全面、兼容各种花式机场订阅最傻瓜省心的老牌王者，非 **`OpenClash`** 莫属。但几乎每个老玩家也都领教过它“体态丰腴”的另一面：如果买来的固件或者随手点了一圈把默认开关全部打开，运行两周突然某天路由设置网页都打不开——SSH 登上去一看，原来几百兆甚至几十兆宝贵的 **`/overlay` 分区早就让狂刷不停的日志与巨大规则数据库撑到了 100%**！',
    principleSummary: 'OpenClash 本质上是一层功能极其丰富的可视化脚本与调度管理外壳，背后运行真正流量转发任务的是选定的内核（当下唯一推荐核心是 **Mihomo / Clash.Meta**，老原版 Clash 内核早已被淘汰禁用于生产）。想在嵌入式或家常软路由上实现长年累月跑半年不用重启的极高稳定性，核心治理关键在于三点：**收紧日志级别与清理定时写入防止挤爆闪存分区、规范 `Meta` 核心下的内存加载参数 (`memconservative`)、以及根据内网环境理智挑选 `Fake-IP` 或 `Redir-Host` 运行模式**。',
    sections: [
      {
        heading: '第一铁律：切进 Meta (Mihomo) 内核与精准选择运行模式',
        paragraphs: [
          '在 OpenClash「插件设置 → 版本更新」页面中，务必确认核心已成功拉取并切换激活为最新版 **`Meta` 内核**，千万别留在残缺不认识任何新型现代协议的古董老版核心。',
          '运行模式抉择上：在绝大多数普通纯家庭环境，推荐选用 **`Fake-IP（增强）模式`**——解析速度几乎 0 毫秒瞬间秒吐、完全杜绝底层 DNS 泄露风险，而且不必对上万条冷门海外 IP 逐条提前反向查域名。只有在需要极其繁杂的公司内网互访域名冲突严重、或家中有古董设备极度抗拒 `198.18.0.0/16` 虚拟 IP 时，再退回结合流嗅探的 **`Redir-Host` 模式**（搭配内置开启的域名 Sniffer 弥补防泄漏与精度）。',
        ],
      },
      {
        heading: '防闪存爆满和 OOM 自杀的核心保护实操检查指令',
        paragraphs: [
          'OpenWrt 硬路由器通常只有极其寒酸的几十 MB 到百余 MB Flash 可用空间（`/overlay`）；就算大硬盘 x86 软路由分配的空间往往也只有几百兆甚至默认分区紧凑。千万去 OpenClash「插件设置 → 日志设置」里确认没有不小心开启“Debug 调试全量日志持久化”并且保持自动定时精简清理！顺便在终端养成巡检磁盘剩余与内存情况的好习惯。',
        ],
        codeBlock: {
          lang: 'bash',
          title: 'OpenWrt 终端实时巡检 /overlay 分区剩余空间与 OpenClash 日志膨胀情况',
          code: `# 1. 核查 /overlay 可写闪存空间占用比例（严禁长期逼近 90% 以上！）
df -h /overlay

# 2. 查看 OpenClash 核心运行时目录及日志文件各自占用多大体积
du -sh /etc/openclash/* /tmp/openclash.log 2>/dev/null

# 3. 检查路由器总可用内存与当前 mihomo 核心进程占用的实际 RSS 内存
free -m && ps w | grep clash`,
        },
      },
      {
        heading: '启用内建开发者级“自定义覆写 (Custom Overwrite)”代替每次手改文件',
        paragraphs: [
          '千万别傻傻去直接打开 SSH 手动编辑 OpenClash 临时拼出来的配置文件！只要机场订阅一触发自动定期更新，你手工写的自定义规则和 DNS 调优分分钟被无情冲毁。正确姿势是在「覆写设置 → 开发者选项 / 自定义脚本」里维护一段干净的前置规则和 `geodata-loader: memconservative` 标志，无论上游怎么更新节点，你的核心规则保护罩永远屹立不倒。',
        ],
      },
    ],
    troubleshooting: {
      symptom: 'OpenClash 启用后国内某些机顶盒、小米电视或者某些微信小游戏突然转圈甚至报网络无连接。',
      diagnosis: [
        '优先排查是否处在 `Fake-IP` 模式且没有在「覆写设置 / Fake-IP Filter」里放行这些机顶盒专用的心跳检查域名与国内常见服务前缀（`*.qq.com`、`*.weixin.qq.com`、`msftconnecttest.com` 等）。',
        '打开「插件设置 → 流量控制」核查是否开启了强迫拦截 `UDP` 甚至错误禁用了本地局域网广播包，对于不需代理且有严格心跳检视的电视盒子，将其静默加入「访问控制 → 不走代理的局域网 IP 黑名单」立即省事解决。',
      ],
    },
    riskAndRollback: {
      riskNote: '如果在只有 `128MB` 至 `256MB` 物理内存的百元硬路由上不仅强装了庞大臃肿的全套 GeoSite/GeoIP 完整 `.dat` 库，还顺便把 OpenClash 里面的“流媒体全部全库规则自动拉取”全部勾满，极有可能每次开机加载完几十秒钟就直接吃死内存触发看门狗反复无限重启变半砖！',
      rollbackSteps: [
        '一旦路由器出现卡死无法管理，立即长按重置或网线断开重启进入 Fail-safe 模式，或通过管理界面先彻底停用 OpenClash 让普通宽带先通。',
        '小内存设备务必勾选使用 `GeoData 加载模式 = memconservative`、删掉一切用不上的庞大冗余规则集、或者直接迁移至对低内存极端友好的 `HomeProxy` 或 `Nikki`。',
      ],
    },
    faqs: [
      {
        q: 'OpenClash 里的「自定义上游 DNS 服务器」为什么推荐把阿里/腾讯国内 DNS 跟海外 DoH 分开，甚至配合 `fallback` 使用？',
        a: '因为只有分离开国内走国内直连解析（拿到全国最优 CDN 节点，看爱奇艺和下载极快）、而海外请求由通过代理加密或安全协议拿回干净结果（绝不遭受 DNS 污染），才能兼顾国内外网速度与安全防漏。在 OpenClash 已默认做好较为完整的默认双层结构，切忌在未完全理解原理时随手把 8.8.8.8 强行写死充当默认国内主 Nameserver！',
      },
      {
        q: '如果已经更新 OpenWrt 到了最新 24.10 firewall4，OpenClash 的兼容表现如何？',
        a: '最新版 OpenClash 早已完全更新支持通过底层判断识别系统是否为 `fw4` 并生成标准兼容的 `nftables` 表来运作；只要你确保装的是官方 GitHub 最新版而不是多年前第三方网站捆绑的陈年老安装包，且系统安装齐备了 `kmod-nft-tproxy`（或者选择 TUN 模式配全 `kmod-tun`）即可顺滑运行。',
      },
    ],
    references: [
      { label: 'vernesong OpenClash Official Repository & Wiki', url: 'https://github.com/vernesong/OpenClash' },
      { label: 'Mihomo Official Configuration Docs', url: 'https://wiki.metacubex.one/' },
    ],
    relatedSlugs: [
      'openwrt-nikki-mihomo-tproxy-new-generation',
      'geodata-loader-standard-vs-memconservative',
      'openwrt-flash-wear-and-tmpfs-log-protection',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-21',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-138',
    slug: 'openwrt-passwall2-singbox-and-xray-shunting',
    shelf: 'C4',
    title: 'OpenWrt PassWall 2 分流引擎实战：为 ChatGPT、YouTube 与 BT 下载各自指定独立出口组',
    seoTitle: 'OpenWrt PassWall2分流规则配置：sing-box/Xray分流器精细化多出口管控',
    seoDescription: '详解PassWall 2基于原生分流器引擎(Shunt)的工作流，实战示范在路由器上实现AI工具走洁净美国落地、流媒体走高流香港专线、以及PT/BT大下载强制直连隔离互不干扰。',
    primaryKeyword: 'OpenWrt PassWall2分流规则配置',
    searchIntent: '实操教程 / PassWall2',
    lead: '用机场最讲究“各走各的道”：如果所有流量都塞进同一个节点出口，就会陷入极其尴尬的境地——选香港节点速度超快看油管 4K 飞起，结果一打开 ChatGPT / Claude 直接被风控拒之门外；切换去美国节点 AI 通畅了，回头刷剧又慢了半截且不小心忘关后台 BT 下载还瞬间把机场套餐流量拖进泥潭。而在 OpenWrt 上专门以极强多路精细分发见长的 **`PassWall 2`**，正是解决这一“多线程分头出海”痛点的老牌利器。',
    principleSummary: '早期的 PassWall 1 代主要依靠传统的单一节点列表与相对朴素的 ipset/dnsmasq 外部分流，跨协议组合极不灵活；**PassWall 2** 彻底以现代内核原生分流引擎（**sing-box / Xray-core 内建高阶 Routing Shunt 分流引擎**）为核心，把“所有外发流量归总送进同一个分流总枢纽”，再依据预设规则条目精准拆劈分发——允许你同时维持七八条不同协议、不同地域、甚至自建直连与机场混合的底层管道同时并发工作，毫不串线干扰。',
    sections: [
      {
        heading: '打造黄金“三分天下”分流表：AI 专线、影音主力、国内直连与 BT 防护',
        paragraphs: [
          '在 PassWall 2 控制面板「分流规则 (Shunt Rules)」中，每个子分流项就是你手底下一个独立兵团的出站指向。不要把复杂的正则全堆死在一个地方，按业务切分成清晰易懂的四道明确边界最高效：',
        ],
        bullets: [
          '第一道防线（最高优先直接直连 **`Direct`**）：放入常见国内高速下载域、家庭 NAS 外联服务与明确定义的 `geosite:cn` / `geoip:cn`，同时**显式把 BitTorrent / PT 协议流量及常见国内下载站放进 Direct 出站**，防止 P2P 吞光付费流量及引发机场封号（详见 TK-159）。',
          '第二道防线（高频强风控 AI 专属 **`AI-Clean`**）：勾选内置的 OpenAI、Anthropic 等规则集合或自定义域名清单，强制路由去机场提供的“支持原生 AI 解锁的新加坡/美西/日本洁净节点”（或者你自己的独享链式落地）。',
          '第三道防线（日常 4K 流媒体主力 **`Media-HK`**）：绑定 YouTube、Netflix、Spotify 等视频规则，走高带宽低延迟香港 IEPL 专线组，确保拖进度条瞬间秒缓冲。',
          '第四道全局默认兜底 (**`Default`**)：上述都未精确命中的未知国际站点安全交由通用高可用备用主力节点接盘。',
        ],
      },
      {
        heading: '利用 CLI 核查 PassWall 2 生成的实际核心 JSON 与节点状态验证',
        paragraphs: [
          '当你觉得界面点完一大圈保存应用后某条规则似乎没有如预期发往正确通道时，千万别只在网页里瞎改猜盲调。SSH 进路由查看 PassWall 2 实时编译输出给后台内核运行的真实分流 JSON 配置段与路由匹配优先级，问题一眼见底。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '检查 PassWall 2 编译生成的核心 Shunt 分流配置文件与规则运行记录',
          code: `# 1. 检索查看 PassWall 2 运行时在临时目录生成的分流配置 JSON
ls -lh /tmp/etc/passwall2/

# 2. 提取并格式化查看其中关键 Shunt 路由规则匹配列表（如查 openai 走向）
grep -A 10 -i "openai" /tmp/etc/passwall2/*.json | head -n 30

# 3. 实时追踪查看 PassWall 2 核心进程运行异常报错：
tail -n 40 /tmp/log/passwall2.log`,
        },
      },
      {
        heading: 'sing-box 还是 Xray-core 作为 PassWall 2 的分流大脑？',
        paragraphs: [
          '在 PassWall 2 基本设置页面允许你亲自点选指定底层用 **`sing-box`** 还是 **`Xray`** 来做最终的 Shunt 分流指挥官。实战结论是：如果你使用的机场包含 Hysteria 2、TUIC v5、SS-2022、AnyTLS 等现代化主流混用协议，强烈选定 **`sing-box`**（原生新协议支援面最全、DNS 配合 `.srs` 规则效率极佳且内存相当温和）；唯有当你手里自建了一堆最前沿冷僻仅在 Xray 新版存在的复杂 `XHTTP extra` 参数节点时，才考虑切换为 **`Xray-core`** 作为分流主机。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我在分流规则里明明设置了“OpenAI 走美国节点”，可打开电脑浏览器去访问 ChatGPT 还是提示当前区域不在香港支持范围。',
      diagnosis: [
        '查两个极常见盲点：第一，分流器页面上面勾选开关到底**有没有启用且主代理开关选中的节点就是你配置好名字的那条“分流 (Shunt)”虚拟总控节点**（很多新手配置了半天分流表，结果主页面连的还是“单选节点香港-01”根本没切到“分流模式节点”上面！）。',
        '第二，排查本地电脑的浏览器的缓存与 DNS！如果你刚切完规则，记得关闭开启过香港访问记录的浏览器窗口刷新清空站点 Cookie，并在路由开启“域名嗅探 (Sniffing)”确保哪怕部分客户端只用 IP 访问也能还原真域名匹配 AI 分流表。',
      ],
    },
    riskAndRollback: {
      riskNote: '若在分流规则里把所有分流分支都指向了机场里的同一组冷门易掉线测试节点且没有留出自动健康 fallback 冗余，一旦那个孤零零的 AI 专用单一节点维护宕机，就会出现“油管和网页都飞快，偏偏全屋任何 AI 工具全部彻底失联”的断档。',
      rollbackSteps: [
        '在配置多出口分流时，为 AI 或流媒体关键分组搭配多条可切换的备用节点（借助 URL-Test/Fallback 动态池），避免死死绑定唯一单点。',
        '遇到实在无法排清的某一条复杂分流乱串问题，先将 PassWall 2 的「主节点」临时切回某一个确定全部畅通的单线优质全局节点保生产不断线，再从容对比测试 JSON 配置差异。',
      ],
    },
    faqs: [
      {
        q: 'PassWall 2 和原来的老版 PassWall 1 可以共存装在同一台路由器里吗？',
        a: '强烈禁止且完全不建议共存！两者不仅共享抢占底层端口及相同系统资源，更可能同时接管 DNS 劫持规则链引发严重冲突崩溃。升级选择其一并卸载干净另外一款即可。',
      },
      {
        q: '如果只想配置单一规则让某台公司电脑直连、其它全部走代理，用 PassWall 2 还是直接用机场自带 Clash 分流更简单？',
        a: '其实如果是针对“一整台指定设备的特定局域网 IP 走直连或走不同梯子”，PassWall 2、OpenClash 还是 HomeProxy 的「访问控制 (Access Control)」列表都能一键做到；只有当你真正需要“同一台电脑上不同外网 App / 网站同时并行精准走向世界四五个不同节点”且不想依赖机场笨重庞大自带规则时，PassWall 2 这种多管道原生分流架构才展现出无可替代的精细掌控快感。',
      },
    ],
    references: [
      { label: 'PassWall 2 Official GitHub Repository', url: 'https://github.com/xiaorouji/openwrt-passwall2' },
      { label: 'sing-box Official Route Rules Reference', url: 'https://sing-box.sagernet.org/configuration/route/rule/' },
    ],
    relatedSlugs: [
      'openwrt-homeproxy-singbox-native-setup',
      'openwrt-openclash-fakeip-vs-redirhost-tuning',
      'pt-and-p2p-traffic-ban-prevention-in-rules',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'shandianshu'],
    diagramId: 'TK-SVG-21',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-139',
    slug: 'openwrt-nikki-mihomo-tproxy-new-generation',
    shelf: 'C4',
    title: '专为 Mihomo + nftables 打造：OpenWrt 新一代插件 Nikki 透明代理架构与开箱体验',
    seoTitle: 'OpenWrt Nikki Mihomo插件教程：原生nftables TProxy新世代透明代理配置',
    seoDescription: '深入介绍OpenWrt 24.10新生代原生透明代理插件Nikki，解析其专为Mihomo (Clash.Meta)内核与firewall4 nftables TProxy构建的轻量化极简架构与开箱安装验证流程。',
    primaryKeyword: 'OpenWrt Nikki Mihomo插件教程',
    searchIntent: '新工具评测 / OpenWrt',
    lead: '很长一段时间里，想在 OpenWrt 上跑原汁原味的 Mihomo (Clash.Meta) 机场订阅分流，玩家手上几乎只有庞大繁重、满载大量旧脚本补丁的 `OpenClash` 一个选项；而如果转向极其清爽轻快的 `HomeProxy`，却又受限于它是强绑定 `sing-box` 生态的。于是专为 **OpenWrt `firewall4 (nftables)` + 纯净原生 `Mihomo` 内核** 量身重做的新一代神仙插件——**`Nikki`** 应运而生，迅速成了不少软路由洁癖玩家的心头好。',
    principleSummary: 'Nikki 的架构核心可以用一句话概括：**砍掉所有针对老旧 OpenWrt 固件和过时核心的历史兼容冗余代码，专心致志做好“用最纯正原生 `nftables TProxy / TUN` 接住局域网流量、喂给原汁原味 `Mihomo` 核心与 `.mrs` 二进制规则跑满千兆”这一件事**。相比动辄几百项让人头皮发麻的菜单配置，Nikki 把一切繁文缛节精简到了极致的现代面板：原生态拥抱机场标准订阅、`MetaCubeXD` 面板一键无缝拉起、甚至直接把精细化的 DNS 接管交还给 Mihomo 自身体系安全打点。',
    sections: [
      {
        heading: '为什么 Nikki 在千兆宽带与新架构下的口碑迅速蹿红',
        paragraphs: [
          '第一是**零历史包袱的高并发 `nftables TProxy` 效率**：Nikki 生在 `firewall4` 时代，从第一天就用纯洁统一的 `inet nikki` nftables 表写透明代理钩子，不仅免去了兼容老版 `iptables` 转译的额外开销，而且配合 TProxy 内核直接接管 TCP/UDP 包转发给 Mihomo（默认即可支持高效 TProxy 绕过大陆直连，无需像 TUN 一样经过繁琐的虚拟网卡封包拆包拷贝），在 ARM 低功耗芯片及双核软路由上跑大吞吐率时温度明显更低、CPU 软中断压降得非常好看。',
          '第二是**真正尊重并完整兼容商用机场生态**：你从各大机场直接复制来的原配 YAML 订阅链接贴进 Nikki「配置文件管理」里即可直接跑起来，原本内置的精美分流规则组、URL-test 测速全数保留；同时提供极其简洁透明的网页实时混合配置覆盖选项（Mixin），加几句 `fake-ip-filter` 或直连白名单轻松搞定。',
        ],
      },
      {
        heading: '查看 Nikki 运行状态与检查原生 `inet nikki` 透明代理表指令',
        paragraphs: [
          '安装并启动 Nikki 之后，不论是在网页上切换 TProxy 还是 TUN 模式，养成登录 SSH 验证底层网络拦截是否精准无误的习惯只需两条命令即可。注意首次启用前需先确保系统安装完毕对应的核心与 `kmod-nft-tproxy` 支持包。',
        ],
        codeBlock: {
          lang: 'bash',
          title: 'OpenWrt 终端验证 Nikki 服务健康、内核端口监听与 nft 表详情',
          code: `# 1. 查看 Nikki 官方服务状态与 Mihomo 后台日志
/etc/init.d/nikki status
cat /var/log/nikki/app.log 2>/dev/null | tail -n 25

# 2. 检查原生生成的 nftables 拦截规则表（确认局域网流量与直连绕过表均在生效）
nft list table inet nikki | head -n 45

# 3. 确认 mihomo 正稳妥在预设 TProxy / 混合端口与 DNS 端口正常监听：
netstat -tulnp | grep mihomo`,
        },
      },
      {
        heading: '选择 HomeProxy 还是 Nikki？看清你的订阅生态偏好',
        paragraphs: [
          '其实这两款新锐代表都代表着 OpenWrt 现代净洁化浪潮的最高水准：**如果日常主力高度依赖商业机场直接发放的标准 Clash/Mihomo 订阅（想原汁原味用好人家整理好的分流组与面板策略），`Nikki` 是目前最轻快直爽、丝滑无痛的首选！** 反之，如果你更偏爱自己用极简节点串起多地策略、或者深度沉迷 sing-box 的统一 JSON 与 `.srs` 原生态极客玩法，**`HomeProxy`** 则是另一座不可替代的高峰。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '装好 Nikki 填入订阅配置点启用后，电脑端无法上网，提示连不上网站但能登进路由器管理后台。',
      diagnosis: [
        '核对配置管理中「Mixin 覆写 / 外部 DNS 监听」是否冲突：确保没有把其它老插件停留在 53 端口劫持，或者检查配置里 Mihomo `dns.listen` 与 Nikki 设置好的接管端口互相打架！',
        '打开 `nft list table inet nikki` 查看 `bypass` 绕行集合与 `lan` 接口绑定的名称是不是跟你当前路由器实际的 LAN 口名称一致（例如某些双网口旁路由自定义改过桥接名导致默认 `lan` 没套对钩子）。',
      ],
    },
    riskAndRollback: {
      riskNote: '由于 Nikki 紧随最新 `OpenWrt firewall4` 与最新 Mihomo 核心快速演化，千万注意只能部署在**明确采用 `firewall4 (nftables)` 的新版 OpenWrt 23.05 / 24.10+** 及同源衍生固件之上；强行塞进极老的 `OpenWrt 19/21 (fw3 iptables)` 固件必定无法工作甚至引起系统报错！',
      rollbackSteps: [
        '排查不畅需要紧急让家里人立刻恢复上网时，在 OpenWrt 网页菜单「服务 → Nikki」点击关闭开关保存，或在 SSH 一键停掉服务：`/etc/init.d/nikki stop` 并立即清理恢复原网关。',
        '若启用了自定义 Mixin 配置块导致 Mihomo 解析出错拒绝启动，将 Mixin 内的手写覆盖全行暂时勾选关闭，还原纯默认参数启动排错。',
      ],
    },
    faqs: [
      {
        q: '用 Nikki 的 TProxy 模式和选 TUN 模式，在普通家庭千兆路由器下体感差很大吗？',
        a: '对于性能过剩的 Intel N100 x86 软路由来说，两者测速都能轻松跑满千兆你感受不到多大差异（不过 TProxy 依然内存和软中断占得更低更漂亮）；而一旦放在硬件能力较弱的百元 ARM 硬路由或需要稳定转发全系统含某些特殊非标准 UDP 协议时，选择默认设计极为扎实的原生 `nftables TProxy` 往往省资源且连接极稳，若偶遇与本地奇葩网卡桥接驱动有玄学不兼容再切去 TUN 验证。',
      },
      {
        q: '既然有了轻量又干净的 Nikki，那以前的老牌 OpenClash 是不是可以彻底卸载弃用了？',
        a: '如果你只用常规干净订阅、喜欢原汁原味管理面板并追求极低资源占用（尤其在全新部署的 OpenWrt 24.10 机器上），完全可以切换拥抱 Nikki 获得更加轻松痛快的运维体验。只有那些高度依赖 OpenClash 里特有的极复杂多年定制化旁路辅助脚本的老玩家，才需要继续守在老生态里按需慢调。',
      },
    ],
    references: [
      { label: 'Nikki (luci-app-nikki) Official OpenWrt Repository', url: 'https://github.com/nikkinikki-org/OpenWrt-nikki' },
      { label: 'MetaCubeX Mihomo TProxy & Listener Specification', url: 'https://wiki.metacubex.one/config/inbound/listeners/' },
    ],
    relatedSlugs: [
      'openwrt-24-firewall4-nftables-architecture',
      'linux-tproxy-vs-tun-throughput-and-cpu-overhead',
      'openwrt-openclash-fakeip-vs-redirhost-tuning',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-21',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-140',
    slug: 'single-arm-side-router-dhcp-and-asymmetric-routing',
    shelf: 'C4',
    title: '单臂旁路由防断网铁律：主路由不动、DHCP 下发旁路由网关与禁用 SYN Flood 伪丢包治理',
    seoTitle: '单臂旁路由设置网关和DNS防环路：非对称路由伪装SNAT与SYN Flood排障',
    seoDescription: '彻底讲透单臂旁路由（主路由保持硬核稳定负责拨号WiFi、仅一个网口连着单臂旁路由做透明网关）为何常出现“国内网站居然变卡或打不开”的非对称路由难题，给出防火墙MASQUERADE防丢包及主从DHCP标准接法。',
    primaryKeyword: '单臂旁路由设置网关和DNS防环路',
    searchIntent: '拓扑架构 / 家庭网络',
    lead: '不想折腾动光猫拨号、不敢让家人跟着自己每天试验路由器重启一起断网，于是无数家庭选用了口碑极高的“单臂旁路由”架构：买一台极稳定的原厂主路由只管稳定播号发 Wi-Fi，旁边单独插一根网线给一台低功耗单网口小主机（或老路由器刷 OpenWrt）专门跑机场分流。可刚按网上教程把手机网关改指过去，诡异的事来了——**外网是通了，怎么刷微博、开淘宝反而慢如乌龟或者甚至直接断流打不开？！**',
    principleSummary: '这个单臂旁路由头号鬼打墙，物理学名叫 **非对称路由（Asymmetric Routing）引起的网关状态防火墙误杀**！去程时，手机把访问国内的包交给**旁路由**，旁路由一看走直连直接再转给**主路由**出公网；等服务器回包到了主路由时，主路由翻路由表一看：“哎？手机跟我在同一个局域网同一个屋檐下，直接二层贴脸扔回给手机完事儿，干嘛还绕一圈经过旁路由！”——**去路过了旁路由、归路没过旁路由！** 手机（或旁路由上的 `iptables/nftables` 状态表）看着从未经过自己手完整握手 (`SYN → SYN-ACK → ACK`) 莫名其妙飞来的半截包，立刻判定为非法伪造畸形流或触发旁路由默认开启的 **SYN Flood 防御** 一巴掌给拍死丢掉！',
    sections: [
      {
        heading: '一招彻底解决“去程走旁路由，回程绕路不回头”的物理错位',
        paragraphs: [
          '要想把断了半截的状态链强行缝合得严丝合缝，目前有两条极其成熟可靠的工程标准路线（注意千万别两头乱混搭导致网速翻车）：',
          '**解法 A（极简推荐稳定版）：在旁路由开启 LAN 口 `IP 动态伪装 (SNAT / Masquerade)`，并在旁路由防火墙彻底关闭不适合单臂的严格“无效数据包丢弃 / SYN-Flood 防御”！** 开启 LAN 动态伪装后，旁路由转给主路由的数据包源地址统统假装换成了旁路由自己本尊的 IP。这样主路由收到海外或国内回包时，只能老老实实原路退还给旁路由，再由旁路由优雅送回给手机，实现去程回程完美闭环（缺点仅是在主路由网速榜里看到的流量全记在旁路由一个人头上）。',
          '**解法 B（保留真实局域网 IP 统计版）：关闭旁路由伪装且关闭主从无效状态过滤 + 主路由关掉任何跨设备包过滤干扰**——适合进阶用户，虽然各终端在主路由后台也能看到真 IP，但极其挑剔家里那台主路由本身防火墙实现（不少国产硬路由闭源固件死锁开启严格状态拦截或硬件加速根本关闭不彻底，导致怎么调国内网页依然抽风卡死！）。因此对于家庭求稳场景，**开启旁路由 LAN 口 MASQUERADE 动态伪装几乎是零踩坑的保底铁律**。',
        ],
      },
      {
        heading: '用 `tcpdump` 在旁路由实抓包验证是否出现单臂非对称丢包与标准主从接法',
        paragraphs: [
          '配置单臂结构最核心的操作规程在于 **“谁来统一派发局域网门牌号（DHCP）”**：必须严守全局唯一 DHCP 规则——千万不要在主路由开着 DHCP 的同时在旁路由也糊里糊涂开一个，俩人一起派发 IP 直接在客厅打架！最稳妥方案是**关闭旁路由自身全部 DHCP 服务（仅把它设为 LAN 静态 IP，如主路由 `192.168.10.1`，旁路由设为 `192.168.10.2` 网关指向 `.1`）**；只在**主路由后台的 DHCP 服务器里**把「默认网关」和「首选 DNS」优雅修改下发成旁路由的 `.2`（或者在自己常用的极客设备上直接手动把网关和 DNS 设为 `.2`，完全不影响家里其他人继续直通 `.1`！）。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '单臂旁路由检查防自环桥接、开启伪装规则与单臂抓包定位命令',
          code: `# 1. 在 OpenWrt 单臂旁路由 LAN 口确认必须关闭 DHCP 服务（防跟主路由抢夺地址）：
uci get dhcp.lan.ignore   # 输出 1 代表已正确彻底关闭旁路由自身 DHCP！

# 2. 检查旁路由 firewall4 是否在 lan 区域正确开启了动态 IP 伪装 (masq=1) 防回程撕裂：
uci get firewall.@zone[0].masq   # 确认输出 1（或者检查对应 lan zone 下配置）

# 3. 怀疑国内网站回包半路丢失时，在旁路由抓取目标设备交互包看是否只有单向出包无回包：
tcpdump -i br-lan -nn host 192.168.10.50 and tcp port 443 | head -n 20`,
        },
      },
      {
        heading: '千万别忘了在单臂旁路由把“硬件加速 / 无线无关服务 / SYN-Flood 防护”关掉',
        paragraphs: [
          '在 OpenWrt 旁路由控制面板「网络 → 防火墙 → 常规设置」中，把“启用 SYN-flood 防御”勾选去掉，同时禁用掉可能导致 `br-lan` 错乱桥接转发或丢弃畸形半包校验的选项（注意如果单臂仅用单一网口插上去，LAN 口配置里面记得别胡乱给唯一网口去勾选什么桥接 STP 环路阻断浪费几十秒建网等待时间，直接单一 LAN 接口绑定即可）。最后务必把旁路由里自己的 DNS 查询指向国内公共干净通道（或交由分流核心接管防止循环把自己网关指向自身出现死环！）。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '配置完单臂旁路由并将手机手动修改网关为旁路由 IP 之后，测外网代理速度正常，但是打开国内网页/刷短视频延迟暴涨甚至打开失败。',
      diagnosis: [
        '第一时间排查旁路由防火墙的 **`lan` 区域是否忘记勾选开启 `IP 动态伪装 (Masquerading)`**（且同时检查是不是开启了“SYN-flood 防御”正在疯狂杀掉回程未经完整记录的数据包）。',
        '检查旁路由本身的网关与 DNS 配置：**旁路由自己千万不要把自己网关指回自己 `192.168.x.2` 形成死环**！旁路由的“网关”必须死死填成真实负责宽带拨号上网的**主路由真实地址（`192.168.x.1`）**，旁路由的内部系统 DNS 填阿里 `223.5.5.5` 等外部真 IP，确保在没开代理插件前旁路由自己先能独立丝滑直接上网。',
      ],
    },
    riskAndRollback: {
      riskNote: '若采用“全屋在主路由 DHCP 统一下发旁路由网关 `.2`”模式运行期间，万一你某天半夜调试旁路由不小心折腾宕机重启，或者踢掉了旁路由网线电源，**全屋包括正在客厅看电视、上线上网课的家用电脑手机会瞬间一并彻底集体失联**（即使这期间主路由光猫其实一切完好）。',
      rollbackSteps: [
        '最快 10 秒抢救办法：用手机或者电脑把无线网里的 IP 获取设置从 DHCP 临时改成「静态 IP」，手动将网关与 DNS 两个输入框从旁路由 `.2` 改填回主路由 `.1` 一秒复活上网；或者干脆进主路由页面还原 DHCP 默认分配主路由自身！',
        '强迫追求 0 风险居家隔离推荐用“**主路由 DHCP 默认完全不变（下发主路由 `.1`），仅在个人手机/Mac/PS5/工作电脑手动把 Wi-Fi 静态配置里的网关和 DNS 指向旁路由 `.2`**”——无论旁路由怎么炸、怎么升级固件，家里电视老人机纹丝不动。',
      ],
    },
    faqs: [
      {
        q: '我的家里宽带同时分配了原生 IPv6 地址，用单臂旁路由之后为什么有些外网总是泄漏甚至直接打不开？',
        a: '因为绝大多数人只在旁路由配好了 IPv4 网关指向（比如只改了 IPv4 DHCP 默认网关为 `.2`），结果家里主路由依然悄悄给手机电视全屋直接通过 RA/DHCPv6 狂发着直通外网的原生 IPv6 路由！一遇到支持双栈的目标站点（Google/YouTube/GitHub），电脑直接顺着主路由下发的 IPv6 跳出去了，完全没走你辛辛苦苦配的旁路由，还顺带撞上一百堵墙！单臂旁路由若不打算精通配置复杂 IPv6 代理转发与防泄露，干脆直接在主路由里先关闭下发 IPv6 或仅让局域网特定需要设备上双栈最稳妥。',
      },
      {
        q: '单臂旁路由接一根千兆网线跟主路由相连，会不会因为同一条线里流量进进出出（一出一进）导致千兆宽带网速直接被砍半变 500M？',
        a: '完全放心不会！现代千兆以太网（1000BASE-T）本身是**全双工（Full-Duplex）**通信设计：物理网线里同时拥有独立的双工收发信道，理论能力是**同时上行 1000Mbps 兼并同时下行 1000Mbps**。除非你在同一个时刻自己一边从外网满速疯狂下载 1000Mbps、一边还以 1000Mbps 满速往国内上传东西，否则常规家庭宽带下单根单臂千兆线毫无瓶颈，跑满千兆下行绰绰有余。',
      },
    ],
    references: [
      { label: 'OpenWrt Official Network Routing & Firewall Masquerade Docs', url: 'https://openwrt.org/docs/guide-user/firewall/firewall_configuration' },
      { label: 'OpenWrt DNS and DHCP Configuration (dnsmasq)', url: 'https://openwrt.org/docs/guide-user/base-system/dhcp_configuration' },
    ],
    relatedSlugs: [
      'main-router-pppoe-vs-bypass-gateway-comparison',
      'openwrt-nikki-mihomo-tproxy-new-generation',
      'linux-gateway-rp-filter-and-conntrack-tuning',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'kexin'],
    diagramId: 'TK-SVG-22',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-141',
    slug: 'main-router-pppoe-vs-bypass-gateway-comparison',
    shelf: 'C4',
    title: '主路由直接拨号做透明代理 vs 光猫桥接+旁路由分流：家庭千兆宽带稳定性与风险对比',
    seoTitle: '代理放主路由好还是旁路由好：PPPoE全屋吞吐与一人折腾全家断网风控对照',
    seoDescription: '全面对比家庭组网两大主流拓扑方案——主路由一体化直跑透明代理与光猫桥接硬主路由+旁路由分工解耦模式，从故障容灾隔离、NAT与透明代理性能争抢、设备接入灵活性展开客观决策评测。',
    primaryKeyword: '代理放主路由好还是旁路由好',
    searchIntent: '方案选型 / 家居架构',
    lead: '新装了千兆宽带准备重新理清家里的机柜弱电箱接线，技术人必定面临一道灵魂哲学选择题：是咬牙干脆上一步到位的强大 x86 软路由（比如 N100 四网口），自己一手包办光猫桥接 PPPoE 拨号、内网 DHCP 兼顺带直接在上面开启 OpenClash/Nikki 全局透明代理当“全能主路由”；还是留着几年前那台稳定得一比的原厂硬路由专司拨号发 Wi-Fi，再单独在旁边接个旁路由专门负责科学分流？',
    principleSummary: '工程架构没有银弹，核心交易在于 **“极简拓扑少一跳性能极限 vs 业务故障高可用物理隔离”**。**主路由一体化方案** 消灭了一切单臂非对称回环坑洞、全屋无需任何手动网关指向或 IP 伪装转发，所有千兆内网大吞吐直接一次落地且配置最为直白清晰，致命弱点是“所有鸡蛋放在同一个篮子里”——一旦更新代理插件报错、内存 OOM 甚至不小心改乱防火规则，全家微信断联、监控离线、电视卡死；**旁路由解耦方案** 允许专业硬件路由器专心做 365 天 0 崩溃的 PPPoE NAT 硬转发，极客把全部折腾与代理服务都隔离在旁侧小机器中，最不济拔掉旁路由那根网线或将手机网关改回 `.1`，不到十秒家里立马正常恢复如初。',
    sections: [
      {
        heading: '两大方案在“稳定性、容灾代价、性能瓶颈、设备分流”上的四维解剖',
        paragraphs: [
          '第一看**“家人抗议容错率（容灾度）”**：如果你和家人、室友同住甚至家里装了一堆随时断网报离线警报的智能门锁摄像头和 NAS，主路由只要自己发癫一重启（例如升级内核或者插件崩溃），哪怕只是断了短短两分钟，客厅电视报错的抱怨声马上就响起来了。在采用**“专业稳定硬主路由 + 独立旁路由”**的解耦拓扑中，就算旁路由自己重启十遍、刷错系统彻底变砖，全屋 Wi-Fi、微信和智能家居**纹丝不动甚至根本感觉不到**（前提是采用白名单设备手动指定网关，或用专门的独立第二 Wi-Fi SSID 绑定给旁路由子网）。',
          '第二看**“千兆性能压榨与硬件加速限制”**：把代理直接装在**高性能主路由（如 Intel N100/8505 等 4 核现代 x86 软路由）**上，所有内网流量不用拐个单臂大弯再去经受两次转发和 NAT 状态表膨胀，也不用关闭那些专门跑普通国内高速宽带的硬件转发，算力绝对充沛到把双拨千兆甚至 2.5G 宽带吃干抹净毫无压力；相反，如果买了个垃圾性能单核老路由器硬要在上面一边播号、一边管 Wi-Fi 射频、一边又扛透明代理加解密，CPU 彻底直接崩塌拖慢全屋网速！',
        ],
      },
      {
        heading: '如果选择一体化主路由，必须做到“一键降级直通逃生方案”准备',
        paragraphs: [
          '其实只要备妥一个“最极简原生应急备份脚本”或者单独给路由器划分一个只进主拨号出口不走代理程序的访客/IoT VLAN 通道，主路由一体化同样可以具备极强健的韧性。以下提供在两种方案间进行决策核对以及主路由快速关闭接管排查的基础排查思路。',
        ],
        codeBlock: {
          lang: 'bash',
          title: 'OpenWrt 一体化主路由监控 PPPoE 拨号稳定性与代理并发负载均衡基线命令',
          code: `# 1. 检查主路由 PPPoE 真实出网接口速率与当前错误丢包计数
ip -s link show pppoe-wan

# 2. 查看多核系统整体 CPU 软中断 (si) 与平均负载，评估拨号 NAT + 透明代理混跑余量
uptime && mpstat -P ALL 1 3 2>/dev/null || top -bn1 | head -n 10

# 3. 应急瞬间剥离透明代理还原纯净主路由拨号上网命令（以 Nikki / HomeProxy 示例）：
# /etc/init.d/nikki stop && /etc/init.d/firewall reload`,
        },
      },
      {
        heading: '到底怎样搭配才是 2027 年最理想的居家终极答案？',
        paragraphs: [
          '给出三条贴合不同人群的清晰决策路径：**① 极怕折腾家人投诉型**：光猫改桥接 + 靠谱一线原厂商业硬路由（甚至带原生无线 Mesh 组网专责全屋发 Wi-Fi 拨号稳如磐石）+ 仅自己电脑/手机/Apple TV 手动填网关走旁路由（例如一台小 N100 或 Mac mini 常开网关）。**② 独居工程师 / 喜欢极简清爽单机统管全屋千兆高速型**：光猫桥接 + 纯正有线主软路由（N100 四网口跑 OpenWrt 24.10 + Nikki/HomeProxy，后台加挂纯无线 AP Mesh 面板），少一台机器耗电、少一条旁路环回弯路，把家里全部复杂策略一机统治清爽无比！**③ 纯粹只是个人办公用笔记本电脑和手机出海型**：压根别去给家里全屋改造路由器了！直接桌面电脑安装原生客户端开着 TUN，简单、彻底、绝不牵扯一台智能灯泡。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '决定用强悍软路由充当主路由拨号，配好之后家里其他苹果手机偶尔还是报告“此 Wi-Fi 似乎未接入互联网”然后自动切回 5G。',
      diagnosis: [
        '查一下是不是把系统默认的网络连通探测域名（如 `captive.apple.com`）强行塞进了代理隧道且刚好那台机场节点短暂波动，或者 DNS 劫持把苹果、华为的系统网络连通探测结果劫持丢包了！必须把常见操作系统联网探针域名放进绝对 `DIRECT` 且不进 Fake-IP。',
        '若软路由背后挂接的是家用无线路由器充当纯 AP 发信号，切记一定要彻底关闭那个无线 AP 自己的内置路由模式与 DHCP（选择正宗 AP 模式或者关 DHCP 后插 LAN 口级联），避免家里存在双重 NAT 甚至两层路由打架！',
      ],
    },
    riskAndRollback: {
      riskNote: '把“高稳定性核心基础拨号设施”和“高频变动折腾的科学代理内核/实验性软件”绑在一台没有任何离线应急预案的单一主机上，意味着只要你的代理配置语法少打了一个逗号或者更新固件中途卡住，整个家的宽带出口与智能中控立马同时哑火。',
      rollbackSteps: [
        '在家里书房抽屉永远多保留一根已经提前恢复出厂标准配置的廉价百元硬路由备份；或者保留一份原光猫的账号密码贴纸，一旦主软路由彻底宕机修理需要时间，两分钟改插回普通路由拨号保障家人正常工作不停顿。',
        '升级一体化主路由系统核心组件之前，先行执行 `sysupgrade -b` 在自己本地电脑留存完好全量配置备份包再动刀。',
      ],
    },
    faqs: [
      {
        q: '光猫到底一定要改成“桥接模式”由路由器 PPPoE 拨号，还是光猫直接拨号接下面也凑合能用？',
        a: '对于只要跑通高并发代理与稳定家庭网关的场景，强烈推荐找宽带运维或自己切改**光猫桥接 + 后端自己强力的主路由 PPPoE 拨号**！因为绝大多数运营商赠送的低价老旧光猫内部内存只有区区几十兆、NAT 并发连接数上限极少：一旦你挂上代理多开点标签页或跑个下载，垃圾光猫的硬件转发表分分钟被塞爆卡死重启；把路由拨号交给性能百倍的自己主路由，光猫只做老老实实的光电信号转换，稳定性立马跃升两个档次！',
      },
      {
        q: '“主路由负责 PPPoE + OpenWrt 全套，下面挂无线路由器开启 AP 模式”，这算旁路由吗？',
        a: '这不算旁路由，这叫标准的**“软路由作纯粹唯一主路由 + 独立无线 AP 扩展发无线信号”**！这种方案拥有极佳的物理单线洁净度——无线 AP 只当透明的二层傻瓜空中交换机，所有路由判断、防火墙、DHCP 和透明分流完全由那台大心脏主软路由一手直统，既没有非对称路由隐患也不用操心网关转发伪装！',
      },
    ],
    references: [
      { label: 'OpenWrt Official PPPoE & Router Gateway Guide', url: 'https://openwrt.org/docs/guide-user/network/wan/wan_interface_protocols' },
      { label: 'OpenWrt Dumb AP (Wireless Access Point) Architecture', url: 'https://openwrt.org/docs/guide-user/network/wifi/wifiextenders/bridgedap' },
    ],
    relatedSlugs: [
      'single-arm-side-router-dhcp-and-asymmetric-routing',
      'openwrt-nikki-mihomo-tproxy-new-generation',
      'openwrt-backup-and-rollback-before-proxy-upgrade',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-22',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-142',
    slug: 'openwrt-mwan3-dual-wan-and-airport-failover',
    shelf: 'C4',
    title: '双宽带 + 双机场极致高可用：OpenWrt `mwan3` 负载均衡配合代理 `fallback` 故障切换',
    seoTitle: 'OpenWrt mwan3双宽带与双机场容灾：粘滞规则防IP漂移断流方案',
    seoDescription: '解析家庭双线双宽带接入(电信+联通/移动)配合OpenWrt mwan3与机场多线fallback策略的高可用工程架构，重点解决传统负载均衡导致代理与HTTPS登录态因双WAN频繁切换IP而秒断的sticky粘滞配置。',
    primaryKeyword: 'OpenWrt mwan3双宽带与双机场容灾',
    searchIntent: '高可用工程 / 多线接入',
    lead: '居家重度研发或者经营小型工作室时，经常选择拉两条不同运营商的宽带（比如一条主电信 + 一条副联通/移动）插进 OpenWrt 上搞 **`mwan3`** 多线叠加或主备容灾，后面再同步供养着两家一线主力与备用机场（参考榜单高可用组合）。可很多人兴冲冲把 `mwan3` 默认均衡开起来不到五分钟，不仅下载速度没真正合二为一，连带着代理连接、公司后台乃至网银全部每隔一两分钟瞬间掉线重新认证！',
    principleSummary: '问题正出在未经精细治理的 **盲目按包/按新连接随机跨线双 WAN 负载均衡**：一旦同一次去往某机场入口服务器或者网银的相邻两次请求，一次被 `mwan3` 顺手扔给了电信公网 IP `1.2.3.4` 发出，紧接着下一条新并发请求又被分给联通公网 IP `5.6.7.8` 发出——不仅许多对多线风控极严的网站会直接认为账号异地跨省盗号登录并立刻踢下线；更糟的是，假如你的代理连接发往支持单线或者依赖 UDP NAT 会话表及多连接关联的节点池，外网来源 IP 在电信与联通之间来回跳水会把服务端连接计数或会话追踪彻底搞晕。因此双 WAN 高可用必须建立在 **“粘滞策略 (`sticky`) 绑定目标域/接口定向指派 + 主备容灾 (`failover`) 优先于无脑并发叠加”** 上！',
    sections: [
      {
        heading: '理解双宽带下正确对接两个机场的“两层解耦容灾模型”',
        paragraphs: [
          '千万别指望用 `mwan3` 让单线程看一段油管 4K 视频突破物理上限变成“电信 500M + 联通 500M = 1000M 单线程下载”——在基于单一加密代理节点的场景下，单条 TLS 隧道永远死死受制于建立连接那一秒所选定的那单条物理宽带口！',
          '真正高明的 **双宽带 + 双机场极致稳健策略** 是：**第一，利用 `mwan3` 的固定出口规则 (`policy`) + `sticky`（粘滞会话超时绑定）**——甚至可以让家里的“A 机场（偏爱电信优线）入口 IP”固定死走 `wan_telecom` 出口，而“B 备用机场（比如跨网或 BGP 多线）入口 IP”优先走 `wan_unicom` 出口，或者全部常规连接稳稳走主线并仅在连续检测主线 3 次 ping 丢包彻底断网时瞬间无缝切换整网去备线宽带；**第二，在代理核心（Mihomo/sing-box）内部配置 `fallback` 跨机场容灾策略组**，当 A 机场节点无响应（无论是机场炸了还是恰好对应的那条宽带正在闪断切线），内核毫秒级无缝接力切换去另一家路线畅通的机场出口节点。',
        ],
      },
      {
        heading: 'OpenWrt `mwan3` 防止 HTTPS/代理源 IP 疯狂跳变的粘滞 (`sticky`) 核心配置示范',
        paragraphs: [
          '如果你真的希望两条宽带都能平时干活分担不同电脑或并发下载（均衡模式 `balanced`），必须绝对打开规则里 **`sticky: "1"`** 以及设置充足的超时周期（如 `600` 秒），同时对于一切银行站点及敏感代理主连接节点强制设置单 WAN 绑定或 `main_backup` 故障切换模式。',
        ],
        codeBlock: {
          lang: 'bash',
          title: 'OpenWrt 检查与设置 mwan3 sticky 会话粘滞防跨网漂移指令参考',
          code: `# 1. 在 OpenWrt /etc/config/mwan3 中确保 HTTPS (443端口) 或关键规则开启会话粘滞：
# config rule 'https_sticky'
#   option dest_port '443'
#   option proto 'tcp'
#   option sticky '1'
#   option timeout '600'
#   option use_policy 'balanced'

# 2. 终端实时查看双线各自权重、在线连通状态以及探测是否出现闪断切换：
mwan3 status`,
        },
      },
      {
        heading: '警惕同时跑 `mwan3` + 透明代理 (`TProxy`/`TUN`) 的内核路由打架隐患！',
        paragraphs: [
          '这是一个极容易让高手翻车的底层技术细节：**`mwan3` 底层严重依赖向 Netfilter/ip rule 标记 `fwmark` 防火墙标签来决定数据包最后发去电信 WAN1 还是联通 WAN2**；而如果你同时开着的透明代理插件（比如 Nikki/OpenClash/PassWall TProxy）刚好也在用接近甚至同一组重叠的 `fwmark` 位掩码拦截局域网流量去给本地代理进程！两个家伙直接在内核数据包 `mark` 上互相抹除覆盖对方标签，结果要么代理全面失效绕不过去，要么永远死死锁在一条卡死的 WAN 上彻底丧失双线灾备能力。一定要先检查插件明确与 `mwan3` 兼容或把代理流量和出口策略分开配置不同的 `fwmark` 掩码（如用支持 `routing-mark` 自定义配置明确绑定物理外发 WAN 接口）。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '装完 mwan3 并打开均衡后，只要走代理上 HTTPS 网页或银行客户端就提示登录异常失效、游戏报错掉线或看一半视频突然全黑。',
      diagnosis: [
        '使用 `mwan3 status` 查看各接口活跃状态，并核实你在配置中把端口 443 或代理节点连接规则里的 `sticky` 是否忘设为 `1`。',
        '若发现与透明代理的 TProxy 发生路由标签 `fwmark` 打架冲突，查看 `ip rule show` 输出里面各方打标优先级是否互踩；一般最简免坑方案是将 `mwan3` 主要作为 **纯主备热切换 (Failover / Backup Policy)**，或者在 Mihomo 中直接利用两个分别由 `interface-name: pppoe-wan1` 和 `interface-name: pppoe-wan2` 定向出站的分组做到原生双线路各自直指对应宽带口。',
      ],
    },
    riskAndRollback: {
      riskNote: '若用同一账号的两家普通廉价网盘或者开启极高频的海外身份验证站点未加任何 `sticky` 锁死就在双公网 IP 之间横跳，可能引发对应海外账号风控系统误判成“账号遭恶意共享多人异地代登”而触发封禁风险！',
      rollbackSteps: [
        '出现严重跨线切网引发掉线报错时，立即进入 OpenWrt「网络 → 负载均衡 (`mwan3`)」，把默认政策从 `balanced`（双路均衡）直接改成极稳妥的 **`wan1_only` / `wan1_wan2_failover`（纯主线工作 + 断线才切备线）**，一秒平息全部 IP 漂移现象。',
        '若发现 `mwan3` 规则彻底扰乱了当前透明代理 `fwmark` 使全屋失联，在终端执行 `/etc/init.d/mwan3 stop` 立刻卸掉多线调度，先恢复主线路基础正常运转再梳理标记位掩码。',
      ],
    },
    faqs: [
      {
        q: '如果家里一条宽带能跑代理，另一条备用宽带不想折腾 `mwan3`，还有什么超稳双机场自动灾备用法吗？',
        a: '如果不涉及物理宽带自身断光纤，仅仅是为了防范某一家机场入口临时抽风维修或过载限速，你根本不需要去动麻烦的 `mwan3`！直接在单线稳健宽带下面的 Mihomo/sing-box 策略组里导入两家完全独立线路体系的机场订阅（例如 环球梯 + 闪跃 或 大佬云 组合），拉一个 `fallback` 策略组即可实现全自动毫秒级双机场灾备。',
      },
      {
        q: '如何验证 mwan3 的备用切换真的管用，而不是停留在纸面上？',
        a: '不要光看界面状态绿字！在确保不影响家人工作时，直接物理**拔掉主宽带（WAN1）那根光猫连接网线**，一边盯着终端持续 `ping` 外部验证主机或查看刷网页状态，观察究竟在几秒后无缝接通切至 WAN2 上网——并且**重新把主线插回去之后**看它能否自动健康恢复主线工作。这才是真正的容灾验收测试！',
      },
    ],
    references: [
      { label: 'OpenWrt Official mwan3 Multi-WAN Load Balancing Docs', url: 'https://openwrt.org/docs/guide-user/network/wan/multiwan/mwan3' },
      { label: 'Mihomo interface-name Outbound Binding Reference', url: 'https://wiki.metacubex.one/config/proxies/#interface-name' },
    ],
    relatedSlugs: [
      'dual-airport-ha-pairing-primary-plus-backup',
      'main-router-pppoe-vs-bypass-gateway-comparison',
      'http3-and-quic-blocking-on-enterprise-wifi',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-23',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-143',
    slug: 'pve-lxc-openwrt-vs-kvm-vm-network-passthrough',
    shelf: 'C4',
    title: 'Proxmox VE (PVE) 跑软路由选 KVM 虚拟机还是 LXC 容器？`/dev/net/tun` 透传与网卡直通对比',
    seoTitle: 'PVE LXC跑OpenWrt开启TUN权限配置：KVM虚拟机直通vs容器对比',
    seoDescription: '深入对比Proxmox VE (PVE) All-in-One环境下使用KVM全虚拟化与LXC轻量容器部署OpenWrt旁路由的利弊，手把手给出LXC配置cgroup2设备权限映射/dev/net/tun安全启动指令及防宿主机误断网经验。',
    primaryKeyword: 'PVE LXC跑OpenWrt开启TUN权限配置',
    searchIntent: 'All-in-One / 虚拟化',
    lead: '买了台多网口 N100 或桌面主机装好 **Proxmox VE (PVE)** 搞家庭 All-in-One 中心，第一件事往往就是在上面架设一台虚拟 OpenWrt 软路由网关。面对 PVE 创建向导提供的一对选项——笨重一点的 **KVM 虚拟机 (VM)** 还是极致轻薄耗能低的 **LXC 容器 (CT)**？不少人一拍大腿为了省内存挑了 LXC 跑起来，刚把代理客户端一开 TUN 模式立马红字报错 `open /dev/net/tun: Operation not permitted`，整晚都在权限死胡同里兜圈子。',
    principleSummary: '核心区别在于**“是否独占物理操作系统内核与硬件隔离权”**。**KVM 虚拟机**给 OpenWrt 配备了自己完全独立隔离的一颗完整 Linux 内核（随你怎么改写 sysctl 网络调优、加载任何 `kmod-nft-tproxy` 或随便挂载 `/dev/net/tun` 虚拟网卡，甚至将两块物理 Intel 网口通过 PCIe 直通进去），绝对稳定且完全不干涉同机器上的 NAS/Docker 容器，唯一代价是多耗几百兆内存及毫秒级虚拟网桥转换损耗；**LXC 容器** 则共享宿主机 PVE 的底层内核（极其省内存甚至跑几十兆稳稳当当、启动只要两秒钟），但正因它直接跑在宿主机共享内核与受限 Unprivileged 命名空间之下，默认严格禁止容器内部私自触碰创建字符网卡设备 `/dev/net/tun` 也不允许自加载任何 `kmod` 模块！',
    sections: [
      {
        heading: 'KVM 全虚拟化 vs LXC 容器运行代理软路由的客观优劣评判',
        paragraphs: [
          '如果你部署的是 **直接负责家庭光猫 PPPoE 拨号、统管全屋 Wi-Fi 的核心主路由**，哪怕你的服务器内存紧巴巴，也请毫不犹豫优先使用 **KVM 虚拟机**（并优先考虑把 WAN/LAN 网口做物理 `PCIe Passthrough` 直通或者干净的独立 `vmbr` VirtIO 桥接）！原因极其现实：主路由依赖高度稳定的独立内核模块（如特定 `pppoe`、`nftables` TProxy、独立的固件版本升级），把主路由做成 LXC 容器一旦哪天升级 PVE 宿主机官方 Debian 内核版本导致接口兼容变化，容器内路由可能当场趴窝导致全家断网并连带着连进 PVE 管理后台都费劲。',
          '反过来，如果你仅仅是想在已有稳健物理主路由的 PVE 主机上加开一个**专职负责跑 `sing-box` / `Mihomo` / `OpenWrt 旁路由` 的极简旁路网关容器**（或者顺手把单独一台极精简的 Debian/Alpine LXC 直接运行原生单一 `mihomo` 二进制服务当旁路由，比在容器里强塞整套 OpenWrt 还清爽一万倍！），**LXC 容器极低几毫秒延迟与区区 80MB 内存的占用优势** 就无比迷人。',
        ],
      },
      {
        heading: 'PVE LXC 正确透传 `/dev/net/tun` 字符设备（适配现代 cgroup2 规范）',
        paragraphs: [
          '如果依然想在 PVE 8.x+ 的现代 **cgroup2** 环境用无特权 (`unprivileged`) LXC 容器成功运行代理软路由的 TUN 虚拟网卡，千万别照搬网上一堆五年前老掉牙教程里已经完全失效的旧版 `lxc.cgroup.devices.allow`！现代 PVE 必须使用带数字 `2` 后缀的 **`lxc.cgroup2.devices.allow: c 10:200 rwm`** 以及正确的挂载条目。',
        ],
        codeBlock: {
          lang: 'ini',
          title: 'PVE 宿主机 /etc/pve/lxc/<CTID>.conf 开启 TUN 权限标准配置段落',
          code: `# 编辑对应容器配置（例如 ID 为 105 的容器：nano /etc/pve/lxc/105.conf）
# 1. 允许容器内部 cgroup2 访问内核主次设备号 c 10:200 (即 /dev/net/tun)
lxc.cgroup2.devices.allow: c 10:200 rwm
lxc.mount.entry: /dev/net/tun dev/net/tun none bind,create=file

# 2. 如果容器中需执行较高权限的特定 nftables/TProxy 操作，常需检查 nesting 或网络特性：
# features: nesting=1

# 3. 保存配置并重启该 LXC 容器后，进入容器终端检验权限是否正常生成：
# pct exec 105 -- ls -l /dev/net/tun`,
        },
      },
      {
        heading: '更极简清澈的选择：不要拿 LXC 强跑 OpenWrt，直接跑纯净 Debian LXC + sing-box/Mihomo！',
        paragraphs: [
          '其实技术圈早就醒悟过一个道理：OpenWrt 诞生是为了塞进 16MB 闪存物理路由器里的完整网络管理套件，里面带着一堆 `uhttpd`、`dnsmasq`、`opkg` 专攻固件。在资源丰富的 PVE 宿主机里，如果你已有稳定硬件主路由器担当拨号和 DHCP，**建一个极其干净原生 Ubuntu / Debian 12 LXC 容器，通过上面那两行开启 `/dev/net/tun` 之后直接从官方安装原汁原味的 `sing-box` 或 `mihomo` 系统原生服务充当家庭旁路由**，比在容器里各种改脚本强行揉进一套 OpenWrt 固件少掉 90% 的兼容报错和防火墙撕裂烦恼！',
        ],
      },
    ],
    troubleshooting: {
      symptom: '已经在 PVE 里加上了 lxc.cgroup2.devices.allow 和 mount，进到容器里代理软件却还是提示 Operation not permitted 或 cannot create tun interface。',
      diagnosis: [
        '优先排查你在编辑文件时是不是把老版 `cgroup` 和新版 PVE8 强制要求的 `cgroup2` 写混淆了，同时用 `ls -l /dev/net/tun` 确认设备文件确实正常在容器里映射了出来。',
        '如果是 **Unprivileged（非特权）LXC 容器** 运行在需要改写底层系统路由表和较高权限防火墙指令场景（比如部分 OpenWrt 容器或强用 TProxy 而非简单 TUN），确认是否在容器内为对应二进制赋予了 `CAP_NET_ADMIN` 能力，或排查 PVE 宿主机本身有没有预先加载 `tun` 模块（`modprobe tun`）。',
      ],
    },
    riskAndRollback: {
      riskNote: '在 All-in-One 宿主机里千万牢记 **“绝不要把 PVE 宿主机自己管理的 `vmbr0` 网关填成装在它肚子里面的那台虚拟 OpenWrt！”** 否则当 PVE 刚开机宿主机网络试图连网对时、或者有天你把里面那台软路由重启调整配置时，连 PVE 母鸡自己都瞬间彻底断网与外部失联无法进入管理页！',
      rollbackSteps: [
        '确保 PVE 宿主机自己的网关永远直接稳定指向光猫旁那台独立稳定的物理硬路由（或由 PVE 虚拟网桥直接负责基础静态内网管理访问，预留备用直接管理网口 IP 隔离）。',
        '万一改乱 LXC 配置导致容器卡在开机界面无法启动，在 PVE 宿主机终端直接注释掉 `/etc/pve/lxc/<id>.conf` 末尾那两行挂载指令并运行 `pct start <id>` 立即恢复容器原状态。',
      ],
    },
    faqs: [
      {
        q: '听说在 PVE 下跑 KVM OpenWrt，不做 PCIe 网卡物理直通，只用 VirtIO 半虚拟化网桥（vmbr0/vmbr1）速度会很慢吗？',
        a: '在现代主频的 x86 处理器（哪怕 N100 甚至老 N5105）之上，开启默认的多队列 `VirtIO (paravirtualized)` 虚拟网卡，跑满家庭千兆甚至 2.5G 宽带的线速转发毫无压力，CPU 开销微乎其微！PCIe 物理直通主要优势在于极致降低几微秒极客极限延迟及方便让特定物理网卡原厂私有驱动直接接管，代价则是这口直通出去以后再也无法分给其它兄弟虚拟机共享使用且稍微增加热备份迁移复杂度，一般家用 VirtIO 足够稳定省心。',
      },
      {
        q: '如果在 LXC 里跑原生代理，需要怎么在 PVE 宿主机提前放行 IPv4 转发和保证内核具备 `nf_tproxy` 吗？',
        a: '没错！这是 LXC 共享宿主机内核最重要的一点常识：**容器无法自己执行 `modprobe` 加载内核模块！** 如果容器里面运行的是依赖 TProxy 的核心，必须在 **PVE 宿主机本身** 确认开启 `net.ipv4.ip_forward=1` 并预先确保模块加载妥当（或者单纯使用纯正的 `/dev/net/tun` 透传加上原生 TUN 模式最为干脆利落几乎免宿主机改配置）。',
      },
    ],
    references: [
      { label: 'Proxmox VE Official Linux Container (LXC) Documentation', url: 'https://pve.proxmox.com/wiki/Linux_Container' },
      { label: 'sing-box Linux Official Package & TUN Docs', url: 'https://sing-box.sagernet.org/installation/package-manager/' },
    ],
    relatedSlugs: [
      'esxi-and-unraid-virtual-gateway-bridge-tuning',
      'openwrt-24-firewall4-nftables-architecture',
      'linux-sing-box-official-package-and-tun-config',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'yunjixiexian'],
    diagramId: 'TK-SVG-24',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-144',
    slug: 'esxi-and-unraid-virtual-gateway-bridge-tuning',
    shelf: 'C4',
    title: 'Unraid / ESXi 宿主机自身也想走代理更新 Docker？虚拟交换机混杂模式与宿主机路由指向配置',
    seoTitle: 'Unraid ESXi宿主机走软路由代理防环：虚拟交换机混杂模式与MACVLAN隔离',
    seoDescription: '彻底解决在Unraid或VMware ESXi单台主机上同时运行OpenWrt软路由与Docker/插件更新时出现的宿主机网死锁、MACVLAN同宿主机无法互访及vSwitch混杂模式配置错误难题。',
    primaryKeyword: 'Unraid ESXi宿主机走软路由代理防环',
    searchIntent: 'HomeLab / 虚拟化排障',
    lead: '用 Unraid 或 VMware ESXi 搭建 HomeLab 的玩家极爱在宿主机内顺带建个软路由虚拟机管全家网络，可等配好软路由想给宿主机自己拉个 Docker 镜像、或者刷新社区应用插件时经常碰到两桩绝望死局：要么刚把 Unraid 默认网关指向旁侧的 Docker/KVM 软路由 IP，立刻发现两台机器竟然**互相在虚拟网桥上死活 Ping 不通**（或者重启宿主机期间由于软路由还没启动，导致 Unraid 引导直接卡死几十秒）；要么软路由根本收不到局域网流经交换机发往多个虚拟 MAC 地址的数据包！',
    principleSummary: '这一系列奇怪断联全由虚拟化架构底层两项严格规则触发：**1. ESXi 标准虚拟交换机 (`vSwitch`) 的安全隔离机制**——默认禁用 `混杂模式 (Promiscuous Mode)` 与 `伪传输 (Forged Transmits)` 时，一个运行着透明路由转发代理、甚至需要替后台多个设备源源不断改写或转发不同 MAC/IP 流量包进出的虚拟网关端口，发出去的包极易被虚拟交换机当作“冒牌欺骗流量”现场拦截砍杀！**2. Linux `MACVLAN` 驱动先天安全铁壁与“鸡生蛋引导致死锁”**——在 Unraid 里把软路由/OpenWrt 直接塞进 Docker MACVLAN 网段运行，会导致 **Unraid 宿主机本身与挂载同一张物理网卡上的 MACVLAN 容器从内核物理层互相禁止通讯**！同时把依赖虚机启动后才活过来的软件网关填成宿主机的永久网关，更是在系统启动还没拉起虚拟机前直接掐断宿主机初始化外联网。',
    sections: [
      {
        heading: 'ESXi 运行 OpenWrt 软路由必看：vSwitch 三项关键安全策略核对',
        paragraphs: [
          '如果你把软路由跑在 **VMware ESXi** 的虚拟交换机港组（Port Group）里面（而非直接物理直通网卡），一旦发现同一台 ESXi 内网下其他虚拟机指过去当网关时出现奇怪的跨虚拟机 Ping 不通、ARP 不应答或流向外界包随机丢失，请务必排查给该软路由所连接对应的端口组安全选项，或将“混杂模式 / MAC 地址更改 / 伪传输”按需合理对软路由专用隔离端口组放行接收（注意若开启独立专供代理旁路由的 Port Group 建议单独划分出来，不要一股脑全打开影响整体管理安全）。',
        ],
      },
      {
        heading: 'Unraid 避坑核心：Docker 宿主机绝不乱套 MACVLAN 当自己网关，改用静态变量或 `br0` 允许互访',
        paragraphs: [
          'Unraid 玩家如果用 Docker 去运行代理客户端或者把一台 KVM 虚拟机当软路由，同时希望 Unraid 自己后台 `docker pull` 拉镜像、刷新 CA 插件也能飞速穿过代理通道，最稳定且完全没有开机断联死锁风险的黄金操作姿势如下：**Unraid 宿主机本身的固定网口网关继续安稳指回稳固的硬主路由（绝不指向还没有开机的容器自身！）**，转而在软路由或者单独的代理节点容器开出标准的 **`127.0.0.1 / 局域网 IP:7890` HTTP 混合端口**（或者在 Unraid 开启允许宿主机访问自定义网桥之后），仅把 HTTP 代理环境变量注入给 Unraid 自身的 `Docker Daemon` 和终端脚本，既丝滑提速又不影响哪怕宿主机先重启时的任何基础启动流程。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '为 Unraid Docker 守护进程安全配置独立代理（避免宿主机路由环死锁）',
          code: `# 1. 为 Unraid 宿主机本地 Docker Daemon 配置独立代理配置文件（假设旁路由代理端口 192.168.10.2:7890）
mkdir -p /etc/systemd/system/docker.service.d
cat << 'EOF' > /etc/systemd/system/docker.service.d/http-proxy.conf
[Service]
Environment="HTTP_PROXY=http://192.168.10.2:7890"
Environment="HTTPS_PROXY=http://192.168.10.2:7890"
Environment="NO_PROXY=localhost,127.0.0.1,192.168.0.0/16,10.0.0.0/8"
EOF

# 2. 如果不想在 Unraid 使用持久化配置，仅排查验证插件镜像拉取前也务必确保 NO_PROXY 覆盖私网！
# 注：Unraid 非标准 systemd 环境可在 /boot/config/go 脚本中加入导出参数并重载 docker 服务`,
        },
      },
      {
        heading: '如果必须在 Unraid 上给容器分配同网段独立 IP 兼跨层访问宿主机怎么办？',
        paragraphs: [
          '新版 Unraid 设置项里在「Settings → Docker → Host access to custom networks」提供了一个极其救命的开关：把它从 Disabled 改成 **`Enabled`**，或者从原先强制 `macvlan` 切换为现代更加友好的 **`ipvlan`** 驱动模式之后，Unraid 会自动在底层建立一块巧妙的 `shim-br0` 内部虚拟路由跳板接口，彻底打通宿主机与容器之间互相通信的僵局——不过依然切记上面说过的启动死锁防线：永远别把开机时依赖宿主机引导之后才慢慢启动的虚拟机变成宿主机本身的唯一核心静态网卡网关！',
        ],
      },
    ],
    troubleshooting: {
      symptom: 'Unraid 配置完了宿主机的代理或软路由网关之后，Docker 容器之间、或者 Unraid 自己完全拉不到任何应用列表并提示无法解析域名。',
      diagnosis: [
        '优先登录 Unraid SSH 检查是不是开启了 Docker MACVLAN 却没有打开「Host access to custom networks」，导致 Unraid 宿主机发往自己身上容器网关 `192.168.x.x` 的数据包全部直接哑火被系统底层直接丢弃！',
        '同时验证宿主机自身的 DNS 解析配置 (`/etc/resolv.conf`) 是否填了一个还没来得及启动的虚拟旁路由自己，先行改为有效直连可用的稳固主路由网关或可信公网 DNS（如 `223.5.5.5`）恢复面板引导，再按需仅把拉流端口交给 HTTP Proxy 接管。',
      ],
    },
    riskAndRollback: {
      riskNote: '直接篡改 `/boot/config/go` 或向 Unraid 宿主机硬塞入未充分验证的无超时自循环阻塞脚本，有可能导致 Unraid USB 启动U盘每次重新开机停留在加载网络步骤永远进不去 WebGUI 控制界面！',
      rollbackSteps: [
        '若 Unraid 或 ESXi 宿主机因乱改网关彻底失联管理页面，插上显示器键盘进入本地控制台（或接网线直连管理网口），直接恢复网关至稳健主路由地址（如 `192.168.1.1`），并重置 `/etc/resolv.conf` 立刻恢复出厂基础可控管理。',
        '修改系统级 `/boot/config/go` 之前务必先用备份工具保留原稿文本，出错直接拔下 U 盘插到 Windows 电脑用文本编辑器删改回来即可无损复活。',
      ],
    },
    faqs: [
      {
        q: '在 ESXi 下面跑虚拟 OpenWrt 软路由时，是给它用普通的 `VMXNET3` 虚拟网卡还是做物理网卡直通比较好？',
        a: '如果你装的是标准成熟版本如 OpenWrt 24.10（默认即已带齐稳定开源的 `vmxnet3` 高效能半虚拟化驱动），选择 **`VMXNET3`** 在保持千兆/万兆内网极低延迟的同时还能自由共享端口组和快照管理，完全够用极度稳健；只有在使用极其古董缺乏相应扩展驱动的冷门精简系统或者遇到极其严苛物理多队列硬件卸载需求时才非要牺牲灵活性去硬直通一整块物理网卡口。',
      },
      {
        q: 'Unraid 装了社区代理或者 Docker 挂着外挂加速之后，需要修改容器里面的什么设置才能不被代理连坐限速？',
        a: '所有跑在国内 PT 下载、内网 Plex 影音串流或者本地数据备份（如 Syncthing / Resilio）的常规容器，千万别给它们填什么 `HTTPS_PROXY` 环境变量——把这类容器配置与宿主全局拉取区分开，保持默认直连 `Host/Bridge` 原网桥通道直通物理主路由出去才是最快最安全方案！',
      },
    ],
    references: [
      { label: 'Docker Official Daemon Proxy Configuration', url: 'https://docs.docker.com/engine/daemon/proxy/' },
      { label: 'Linux Kernel MACVLAN Driver & Host Isolation Mechanics', url: 'https://www.kernel.org/doc/html/latest/networking/macvlan.html' },
    ],
    relatedSlugs: [
      'pve-lxc-openwrt-vs-kvm-vm-network-passthrough',
      'nas-synology-and-fnos-docker-proxy-separation',
      'docker-daemon-pull-vs-buildkit-container-proxy',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-24',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-145',
    slug: 'nas-synology-and-fnos-docker-proxy-separation',
    shelf: 'C4',
    title: '群晖 Synology、飞牛 fnOS 与 QNAP NAS 如何优雅拉取 Docker 镜像又不影响 PT 做种保活？',
    seoTitle: '群晖飞牛NAS设置代理不影响PT做种：Docker独立代理与流量直连隔离方案',
    seoDescription: '警示不要把整台NAS所有端口硬指给旁路由机场！详解群晖、飞牛fnOS及威联通NAS如何在保持PT/BT下载与远程直连丝滑满速的同时，精准仅为Docker Daemon与电影海报刮削器单独挂上代理。',
    primaryKeyword: '群晖飞牛NAS设置代理不影响PT做种',
    searchIntent: 'NAS 实战 / 精准分流',
    lead: '新入手一台群晖 Synology、飞牛 fnOS 或威联通 NAS，摆在面前的第一道拦路虎往往就是 Docker 镜像拉取失败超时、以及 Jellyfin/Emby 媒体库连不上 TMDB 海报刮削接口。可有些老哥嫌麻烦，直接在 NAS 网络设置界面把整台设备的默认网关一脚踢去旁路由机场——结果第二天刚一醒，不仅买来好几百 GB 的大流量机场套餐被 qBittorrent/Transmission 通宵跑 PT 瞬间刷空见底，连 PT 站长账号也因为代理出口多 IP 异常直接吃上红牌警告！',
    principleSummary: 'NAS 是家庭数据局域网中吞吐量最大、对公网端口直通（IPv4/IPv6 NAT 端口转发）和国内海量 P2P 连接并发数要求最极端的重型设备。**绝对禁止一刀切把 NAS 整机的默认网关扔给全局或粗放的代理网关！** 正确工业级分流架构叫做 **“宿主保持纯净主路由直出（确保 PT/BT 上下传及公网 DDNS/IPv6 做种完全零代理直通），仅将代理通过精准的应用级 `HTTP Proxy` 端口喂给真正需要出境的 Docker 镜像引擎和刮削工具容器”**。',
    sections: [
      {
        heading: '两大原则保平安：NAS 主路由网关不动 + 精准仅对 Docker Daemon 加壳',
        paragraphs: [
          '第一：**NAS 网络网关死死留指物理主路由（或物理出口）**。这样做的好处巨大：第一，你的 qBittorrent / Transmission 7×24 小时挂 PT 做种直连千百个国内同行 peer，完全享受到光猫桥接后的纯正公网 NAT1/UPnP 高连接率，不仅不吃一兆机场套餐流量，也不受任何机场高并发审计阻断干扰；第二，你的外网 DDNS 回连或者远程穿透访问家里的相册文档直接沿着主路由原通道秒开，绝对不发生“外网请求进去后又莫名其妙被旁路由转去香港转一圈”的断连灾难。',
          '第二：**利用图形界面「HTTP 代理设置」或 `docker.service` 环境变量专职加速镜像拉取**。现代群晖 DSM、飞牛 fnOS 等系统大多已在「控制面板 → 网络 / Docker → 代理服务器」中自带独立为系统/套件和 Docker 拉取服务设置的轻量代理入口——只填入家里电脑或旁路由开着“允许局域网接入”的混合端口（例如 `http://192.168.10.2:7890`），记得千万把本地内网网段添入 `NO_PROXY` 绕过列表即可完美分离！',
        ],
      },
      {
        heading: 'Docker 引擎独立配置 HTTP 代理规范（通用 Debian/fnOS/Linux NAS 实操）',
        paragraphs: [
          '如果你的 NAS 跑在基于现代标准 Docker systemd 结构的系统上（如飞牛 fnOS 底层 Debian、自组 Ubuntu/TrueNAS），并且不想牵扯系统里其它服务，直接给 `dockerd` 守护进程配置这四行环境变量是最干净隔离的高级操作——请注意，`dockerd` 配置只影响它自己后台向外**拉取镜像 (`docker pull`)**，运行在容器里面的各个业务本身完全不会无故乱撞代理！而如果你希望某个特定负责海报墙刮削的容器（如 Emby/MoviePilot）也走代理，只需要在它的单容器 Compose 变量里按需写入即可，PT 下载容器绝对保持空干净。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: '仅向特定刮削容器注入代理环境变量（同时保障同宿主机 PT 容器绝对纯净直连）',
          code: `# 示例 docker-compose.yml 局部展示精准隔离思想
services:
  # ✅ 业务 1：电影海报刮削服务 —— 按需单独填入局域网可用代理入口
  emby-scraper:
    image: emby/embyserver:latest
    environment:
      - HTTP_PROXY=http://192.168.10.2:7890
      - HTTPS_PROXY=http://192.168.10.2:7890
      - NO_PROXY=localhost,127.0.0.1,192.168.0.0/16

  # 🛡️ 业务 2：qBittorrent PT 做种容器 —— 绝不填入任何代理变量，彻底隔离直走主路由宽带
  qbittorrent-pt:
    image: linuxserver/qbittorrent:latest
    network_mode: host`,
        },
      },
      {
        heading: '万一还是希望部分 NAS 用旁路由，如何设置 PT 免疫死防线？',
        paragraphs: [
          '极少数玩家如果实在由于外网限制把整台 NAS IP 都走在了旁路由下面，那就**必须在旁路由代理前端做好极其狠辣的双重隔离**：首先把 NAS 的 IP 地址限制仅代理常见 `80/443` 端口（`仅代理常用网页端口` 模式），放过所有 P2P 高位随机 TCP/UDP 端口！并在规则头顶死死加上 `PROCESS-NAME,qbittorrent,DIRECT` 或把全部已知的国内外 PT Tracker 域名与高带宽端口段全部打入直连防偷跑保险，同时将机场面板内单日流量异常监控报警打开。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '在群晖 DSM 或者终端配置完 Docker 代理后运行 `docker pull` 依然卡住报 `context deadline exceeded` 或 `connection refused`。',
      diagnosis: [
        '优先排查你填上去的那台代理设备（例如另一台电脑桌面客户端或者旁路由）**是否真的打开了“允许局域网连接 (Allow LAN: true)”**？如果那台旁侧客户端默认只监听在它自己的 `127.0.0.1:7890`，同一局域网里的 NAS 跑过来敲它 7890 端口大门必被当场拒绝连接！',
        '其次检查提供代理机器自身的操作系统防火墙（Windows Defender 防火墙等）有没有拦住来自局域网 NAS IP 发向 `7890` 入站 TCP 的请求；可以在 NAS 终端运行一句 `curl -I -x http://192.168.10.2:7890 https://hub.docker.com` 秒验证中间通道到底通不通。',
      ],
    },
    riskAndRollback: {
      riskNote: '把 PT 做种流、P2P BT 吸血上传混入商用机场普通节点出站，不仅瞬间消耗光自己昂贵购买的高级流量配额，更严重违反全行业几乎 100% 机场的服务条款规则（机场服务端对涉 PT 版权高并发流非常敏感），极可能直接触发节点风控封禁连累账号停权处理！',
      rollbackSteps: [
        '一旦发觉开启机场代理后账号面板可用流量异常急剧雪崩流失，立即关闭正在运行的全部 PT/下载器容器/套件核查连接方向。',
        '立刻登录 NAS 控制台把默认网关还原直指家中物理主路由，清理并改用上述针对单一软件和 `dockerd` 守护的按需 HTTP 变量加速方法。',
      ],
    },
    faqs: [
      {
        q: '在群晖或威联通图形界面配置“网络代理服务器”之后，为什么我新建的一个网页下载器容器里却依然没吃到代理？',
        a: '因为群晖系统控制面板里的「网络代理」开关，主要负责宿主机自己检查系统固件更新、内置套件中心拉包等系统级行为，通常并不会强制把系统全局代理注入给所有独立隔离沙盒里面跑的 Docker 容器内！想让特定几个容器去用代理，必须去该容器的「环境变量设置」页精准加上 `HTTP_PROXY` / `HTTPS_PROXY` 才真正生效。',
      },
      {
        q: '如果我在群晖上给 Docker 配上了局域网另台电脑上的 `7890` 代理，白天我关机把电脑带去上班了，NAS 自己拉别的本地镜像会挂吗？',
        a: '如果你的代理地址填的是随时会关机带走的笔记本电脑，那电脑不在家时 `docker pull` 拉外网确实会报连不上代理超时（但不影响已经启动在运行的老旧国内直连服务、相册和 PT 做种继续稳定运行）；而且记得要把本地内网自建仓库或者本地环回地址写入 `NO_PROXY` 里边，避免影响内网工具。',
      },
    ],
    references: [
      { label: 'Docker Official Container Environment Variables & Daemon Proxy', url: 'https://docs.docker.com/engine/daemon/proxy/' },
      { label: 'Linux Network Namespaces & Container Traffic Isolation', url: 'https://man7.org/linux/man-pages/man7/network_namespaces.7.html' },
    ],
    relatedSlugs: [
      'pt-and-p2p-traffic-ban-prevention-in-rules',
      'docker-daemon-pull-vs-buildkit-container-proxy',
      'esxi-and-unraid-virtual-gateway-bridge-tuning',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-24',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-146',
    slug: 'router-hardware-offloading-and-tproxy-conflict',
    shelf: 'C4',
    title: '开启硬件加速 (Flow Offloading / HWNAT) 后代理分流规则失效？解析内核快转发跳过 Netfilter 原理',
    seoTitle: 'OpenWrt开启硬件加速后代理失效原因：Flow Offloading绕过Netfilter原理',
    seoDescription: '深入解释OpenWrt与硬路由开启Software/Hardware Flow Offloading (HWNAT)快路径转发后导致TProxy分流或访问控制彻底失灵的技术机理，并提供查看flowtable状态与针对性豁免策略。',
    primaryKeyword: 'OpenWrt开启硬件加速后代理失效原因',
    searchIntent: '硬路由排障 / 底层原理',
    lead: '新入手一款带高通、联发科 MT798x 硬件引擎的无线硬路由器，看着 OpenWrt 防火墙设置下面挂着两个诱人的勾选框——「**Software flow offloading**」与「**Hardware flow offloading (HWNAT)**」，心想开了肯定网速飞起不吃 CPU！结果钩一打上保存没过几分钟，不仅家里代理规则神出鬼没地彻底失灵失效、看一会海外网站突然直连撞墙掉包，甚至某些限速黑白名单规则也彻底不干活了。',
    principleSummary: '之所以称之“硬件卸载/快转发加速 (Flow Offloading / Fast Path)”，它的设计思路就是**极度精简干掉昂贵的 Linux 内核 Netfilter/Firewall4 逐包常规检查！** 当某条连接完成最初那几个建连数据包之后，一旦底层驱动认定它是一条已建立好的常规状态流（`ESTABLISHED`），就直接把后面成千上万个数据包塞入由路由器网卡硬件专用芯片（HWNAT/PPE）或内核短平快通道 **`flowtable`** 构建的硬件直通捷径里瞬间直接发出——**直接从物理底层绕开并跳过了所有高层的 `nftables prerouting/tproxy` 与路由表策略检查钩子！** 结果那些依赖钩子才能拐弯钻进用户态代理内核处理的后续数据包，全员顺着硬件快车直接冲出去撞墙！',
    sections: [
      {
        heading: '理解为什么“头两包进了代理，后半截却飞出去了”的割裂灵异现象',
        paragraphs: [
          '如果你碰巧装的是旧版并不完全识别硬件加速冲突的插件，或者系统采用基于策略标签拦截机制：**最初首包进入时系统确实认真核查了一次策略链**，可只要这条流的后续帧瞬间触发写入进了硬件快转表（Flowtable），交换芯片就自以为聪明地接手代管接下来的全量传包。',
          '对于老实跑原生直连上网的纯本地电信流，这确实能把单核百元弱小路由器原本吃满 100% 跑不动 300M 的芯片瞬间轻松推上千兆满血线；可一旦牵扯到需要每一个数据包都原汁原味交由用户态代理进程 (`mihomo`/`sing-box`) 重新包装加密的流量，被硬件直接偷送绕开规则钩子就成了纯粹的破坏分子。',
        ],
      },
      {
        heading: '用 `nft list flowtable` 与 `uci` 检查加速状态及精准处理解法',
        paragraphs: [
          '千万别迷信别人教程一句“不管三七二十一先把加速开满”或者听信玄学乱折腾。登进路由器 SSH 一查便知当前内核到底有没有生成 `flowtable` 拦截卸载流表；对于在运行 `OpenClash` / `Nikki` / `PassWall` 等任何高度依赖透明拦截插件的路由器而言，**在未针对代理标识做显式规则豁免之前，关闭 `Software/Hardware flow offloading` 是保稳第一准则**；如果芯片本身性能足够跑千兆（如 x86 N100 或四核 A53），本来就完全无需开启任何低层 Hack 卸载！',
        ],
        codeBlock: {
          lang: 'bash',
          title: 'OpenWrt 终端核实当前是否激活了 Flow Offloading 并对比检查对代理的影响',
          code: `# 1. 查看当前 firewall4 配置中是否打开了软/硬流量卸载选项
uci get firewall.@defaults[0].flow_offloading 2>/dev/null
uci get firewall.@defaults[0].flow_offloading_hw 2>/dev/null

# 2. 直接查看 nftables inet fw4 中是否已加载执行流加速快转发钩子 (flow offload)
nft list table inet fw4 | grep -i -E "flowtable|offload"

# 3. 遇到因开启加速导致代理分流或访控失效的立竿见影安全关停重加载命令：
# uci set firewall.@defaults[0].flow_offloading='0'
# uci set firewall.@defaults[0].flow_offloading_hw='0'
# uci commit firewall && /etc/init.d/firewall reload`,
        },
      },
      {
        heading: '如果硬件确实弱鸡（如 MT7981/7621）非要保住国内宽带加速兼顾代理怎么搞？',
        paragraphs: [
          '对于只有弱核 ARM/MIPS 芯片必须依赖 `HWNAT/Flow Offloading` 才能保住国内直连下载跑满千兆的极简硬件路由玩家，目前有两个靠谱工程出路：要么在支持与新式 `fw4` 协同的高阶固件插件（例如部分经过专项优化且只在匹配 `DIRECT` 无代理标识的数据包上精准追加 `flow offload`，而带有 `tproxy mark` 标记的海外代理流坚决 `not offload` 绕行卸载！）中精细开启局部加速；要么干脆顺手改用前面推荐的解耦格局——**让那台开满 HWNAT 的硬路由安安静静当纯粹千兆无线主路由发 Wi-Fi 跑国内满血速度，另外塞个几十块钱二手电视盒刷入原生小网关专司代理算力旁路，完美兼得两全其美！**',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我不仅关了 OpenWrt 里的 Flow Offloading，可只要把某几个大流量加速包装上（比如系统自带的 Shortcut-FE / 联发科私有闭源 HWNAT 驱动模块），代理流量照样大面积失效。',
      diagnosis: [
        '特别提醒购买或刷入第三方打包修改版魔改固件（尤其是主打强力超频硬加速的分支固件）的用户：不少此类固件直接在后台预装激活了第三方 **`kmod-shortcut-fe`** 或 **`mtkhnat` (联发科独立内核模块)**，它根本不听 OpenWrt 防火墙页面的开关使唤，直接在驱动底层静悄悄偷走全部流！',
        '用 `lsmod | grep -i -E "fast|sfe|hnat|offload"` 揪出隐藏的闭源/第三方快转发内核模块，确认是否在后台拦截了全部未标记端口流，彻底卸载或停用它或者干脆回归官方纯净标准 OpenWrt 固件根治玄学！',
      ],
    },
    riskAndRollback: {
      riskNote: '除了干死透明代理分流外，全面盲目开启某些不成熟的早期第三方 `Hardware Flow Offloading` 或闭源 `HWNAT` 驱动还经常诱发 SQM QoS 彻底失灵、IPv6 PPPoE 断流甚至在极其高频复杂 NAT 下产生未知内核死机重启（Kernel Panic）！',
      rollbackSteps: [
        '发现网速不稳定或任何代理插件出现时有时无、刚连两秒就停顿丢包的怪像时，第一时间前往「网络 → 防火墙 → 路由/NAT 卸载」彻底取消掉全部 Offloading 勾选并重启防火墙或整机重启验证恢复稳定。',
        '保留一份默认不带任何试验性第三方快路径内核补丁的原生稳定 OpenWrt 环境备查问题归属。',
      ],
    },
    faqs: [
      {
        q: '如果我用的根本不是 TProxy 模式，而是用 Mihomo/sing-box 开启了 **`TUN 虚拟网卡`**，开硬件加速也会破坏代理吗？',
        a: '同样有极大破坏隐患甚至导致更加诡异的死循环或单向断流！因为系统流向 TUN 设备的过程同样依赖严格遵循标准操作系统路由器表及 `firewall4` 规则链进行精细源地址与接口判断；任何绕开主 Netfilter 审核环节直接跳走物理加速通道的快捷指令都会破坏既有状态连接表一致性。在跑任何全系统代理网关的软硬路由上，关闭默认粗放式 Flow Offloading 才是保障万无一失的第一基石！',
      },
      {
        q: '我的 N100 x86 软路由跑千兆宽带不开 Flow Offloading 的时候，国内普通直连下载速度会被拖垮跑不到千兆吗？',
        a: '放心！N100 这类现代四核处理器别说不开加速跑普通千兆直连下载，就算全核同步开着防火墙规则加过滤加千兆宽带跑，CPU 占用率甚至都很难飙过 10%！所谓的 Flow Offloading 纯粹是昔日为了拯救算力极其贫瘠的老旧百元单核硬路由芯片硬凑出来的妥协方案，x86 软路由压根就不需要也绝不该去开它！',
      },
    ],
    references: [
      { label: 'OpenWrt Official Firewall 4 Flow Offloading Docs', url: 'https://openwrt.org/docs/guide-user/firewall/firewall_configuration' },
      { label: 'Netfilter nftables Flowtable Official Documentation', url: 'https://wiki.nftables.org/wiki-nftables/index.php/Flowtables' },
    ],
    relatedSlugs: [
      'openwrt-24-firewall4-nftables-architecture',
      'qos-sqm-cake-bufferbloat-under-proxy-load',
      'linux-tproxy-vs-tun-throughput-and-cpu-overhead',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-20',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-147',
    slug: 'gaming-console-ps5-switch-xbox-router-proxy',
    shelf: 'C4',
    title: 'PS5、Nintendo Switch 与 Xbox 无法装客户端？软路由对游戏机指定 MAC 地址接管与 NAT1 映射',
    seoTitle: 'PS5 Switch通过软路由走代理NAT类型：指定MAC策略组与游戏下载直连全解',
    seoDescription: '彻底解决PS5/Switch/Xbox游戏主机无法自己直接运行代理客户端的问题，教你用软路由按静态IP/MAC精准绑定接管主机，配置NAT Type A/B与商店/游戏包CDN分流。',
    primaryKeyword: 'PS5 Switch通过软路由走代理NAT类型',
    searchIntent: '客厅娱乐 / 主机网络',
    lead: '电脑和手机都能自己装软件挂上机场，偏偏客厅里最昂贵的那三台游戏机——**PlayStation 5、Nintendo Switch 和 Xbox Series X** 系统彻底封闭，连个插件都塞不进去。每当想逛逛外区 eShop/PS Store 买个打折游戏或者和朋友联个机，不是商店刷十分钟出不来封面，就是联机测试跳个刺眼 **NAT Type D / Strict** 连大厅都跨不进。其实搞定它们根本不用让家里全屋电脑手机跟着陪绑，靠软路由精准“点对点定点喂流量”即可轻松解决。',
    principleSummary: '游戏主机的流量特征极有规律，可分为两大完全独立的需求层：**1. 商店浏览、账号认证与成就同步（极少字节但最怕国内连不通或慢成狗，适合稳定走代理隧道）**；**2. 几十 GB 超大游戏本体包下载与本地低延迟联机打洞（对大吞吐低延迟要求极高且绝不能被高延迟加密代理平白抽走带宽及收窄 NAT 类型！）**。因此面对封闭主机，最佳方案是在软路由或家庭网关侧通过 **绑定主机固定内网静态 IP / MAC 地址**，把代理通道与 Full Cone 放行政策精准只赋予主机，同时按规则将已知大型下载 CDN 尽量切出直连跑满物理宽带。',
    sections: [
      {
        heading: '第一步：固定主机 IP 并解决“开了软路由之后 NAT 类型暴跌变 D 级”痛点',
        paragraphs: [
          '如果你选择让主机的默认网关指向装好了代理（如 Nikki / HomeProxy / PassWall2）的软路由：首先在主机「网络设置」或者在路由器 DHCP「静态地址分配 (Static Leases)」里为 PS5/Switch 绑定一个永久固定内网 IP（例如 `192.168.10.150`），防止每次休眠重连后 IP 变了脱离你的策略监管。',
          '其次也是最关键的一步：**想要 Switch 跑出绿色通畅的 NAT Type A/B，或者让 PS5 维持稳定 NAT Type 2 (Open/Moderate)**，必须在全链路同时保证两条命脉：① 软路由转发的代理节点必须完整开启并支持 **UDP Relay（在节点参数包含 `udp: true`，且你选用的机场后端允许非对称回流 UDP 映射，切忌挑把 UDP 彻底掐死的廉价限制节点！）**；② 软路由内部自身不要再叠加无谓的双重严苛对称 NAT 转换，同时针对 Switch/PS5 这几个特定静态 IP 做好透明全放行 UDP 规则接管。',
        ],
      },
      {
        heading: '游戏主机在代理分流侧的“按目的拆分策略”建议',
        paragraphs: [
          '别忘了最惨痛的流量教训：很多人给 PS5 配上旁路由，结果顺手买个新 3A 大作 120GB 下了一晚上，第二天直接把机场月度 150GB 流量给抽光！其实只要在代理分流规则顶端把索尼 PSN 游戏本体 CDN（例如部分国内网加速直连可满速节点域名）、任天堂下载与 Xbox 大下载 CDN（需根据实际国内直连连通状况，因为微软与索尼部分区服安装包直连能轻松跑满国内宽带，只有认证和联机验证卡顿；当然如果某时段你家当地网络连海外下载节点极慢，切换按量走高性价比专线大流量节点也能快速救场！）。下面以常见规则配置思路示例如下：',
        ],
        codeBlock: {
          lang: 'yaml',
          title: '针对客厅游戏主机接入路由的精准分流策略与局域网控制示例',
          code: `# 在 Mihomo 规则头部为主机优化区分商店认证 vs P2P/CDN 流量
rules:
  # 1. 对已知支持国内直连 CDN 跑满千兆的大下载域名视宽带情况放行 DIRECT 不烧机场流量：
  # (实际视所处地区宽带直连效果微调；若当地直连根本 0KB/s 则暂切去大流量高速备用节点)
  - DOMAIN-SUFFIX,dl.playstation.net,DIRECT
  - DOMAIN-SUFFIX,gst.prod.dl.playstation.net,DIRECT

  # 2. 主机商店主页、账号鉴权、在线匹配与联机语音接口必须稳妥经由支持 FullCone UDP 节点：
  - GEOSITE,sony,🎮 游戏专线低抖动组
  - GEOSITE,nintendo,🎮 游戏专线低抖动组
  - GEOSITE,xbox,🎮 游戏专线低抖动组`,
        },
      },
      {
        heading: '极简懒人替代：只为了偶尔逛商店、下载游戏并不想改全屋路由怎么办？',
        paragraphs: [
          '如果你平时懒得给整个家里铺设复杂的旁路由，完全不需要因为一个月上两次 eShop 就大动干戈改造全家网络！只需要在**你的笔记本电脑或台式机桌面客户端里勾选打开「允许局域网连接 (Allow LAN: true)」**，然后在 Switch/PS5 的 Wi-Fi 高级设置里把「代理服务器 (Proxy Server)」手动打开填上电脑的局域网 IP 与端口 `7890`！买完东西想联机或者下完大游戏想恢复直接满血连国内时，只要把主机上的这个 Proxy 开关点回关闭，一秒自由切换干净无痕！（注：主机内置 HTTP Proxy 仅支持 HTTP/TCP 商店浏览和下载加速，联机对战依赖原生路由层面 TUN/TProxy 接管 UDP 方可改善 NAT。）',
        ],
      },
    ],
    troubleshooting: {
      symptom: 'PS5/Switch 经由软路由接入机场后逛商店极快，但测试联机永远卡死在 NAT Type D / NAT Type 3 进不去好友房间。',
      diagnosis: [
        '优先排查在路由器透明代理控制面板里是不是只勾选拦截转发了「仅常用端口 / TCP 流量」，忘记把主机的 **UDP 全部外发端口流量** 一并拉入转发策略！',
        '如果已经确保路由器正确转发了主机全套 UDP，改用电脑安装 STUN 探测工具跑一下你当前绑定的那个游戏专用机场节点到底支不支持 **Full Cone (NAT1)**——若该机场服务器本身处于严格 Symmetric NAT 模式下（许多普通商业节点为了防护被滥用做了严格限制），换节点测试或者单独挑明确标注支持游戏 NAT 优化的专线节点！',
      ],
    },
    riskAndRollback: {
      riskNote: '不要在给主机设置代理之后把家里路由器上的常规防护彻底敞开（比如同时盲目开启对整个内网的 DMZ 全盘暴露或者给多台主机同时挂着来路不明的开放端口转发）。主机虽然相对封闭，局域网设备安全边界仍应恪守。',
      rollbackSteps: [
        '如果开启路由器代理接管主机后发觉连原本顺畅的本地国服或直连联机游戏延迟飙升、甚至出现丢包重连提示，立即把主机在路由器的「访问控制策略」临时加入直连白名单或清除主机上的手动网关指向还原自动获取。',
        '若机场面板流量报警发现一台主机把套餐刷爆，进主机详情查看是否游戏更新未排除直连下载 CDN，即时暂停大型更新下载任务并将主机下载域名改回本地宽带直通或低倍率大流量组。',
      ],
    },
    faqs: [
      {
        q: 'Nintendo Switch 填了电脑开的“局域网 HTTP 代理 (`192.168.x.x:7890`)”，能改变我的游戏联机 NAT 类型吗？',
        a: '不能！主机系统内置的那个“Proxy 代理设置输入框”仅仅走普通 HTTP 隧道，主要接管浏览器、eShop 商店网页加载和游戏本体的 HTTP 下载文件；真正在游戏里面建立的对等联机全都在走独立的高位 UDP 通讯流，它们会直接跳过那个 HTTP 代理配置！想要借助代理接管甚至优化联机传输和 NAT 类型，只能通过支持透明拦截全部 TCP+UDP 的 **旁路由/网关（或开启电脑双网卡热点接管 TUN）** 来实现！',
      },
      {
        q: '同样是让 Switch 和 PS5 上外网，商业游戏加速器盒子和自己搭好的软路由跑高质量机场哪个联机更稳？',
        a: '各有极其鲜明的主战场：**买专门成熟的游戏加速器**针对主流热门联机大作做了极其激进精准的“单游戏服务器 UDP 路由直出与多通道发包补包优化”（且完全不用你去动脑筋查几十个冷门 CDN 域名避坑免消耗流量，绝对全保联机稳定低抖动）；而**软路由配合优秀专线机场**则能够全能解决商店访问、跨区游戏平台、全屋终端、甚至是极冷门根本不在普通加速器列表里的小众联机或网页认证，且不用为了客厅三台主机每月单独再多交一份昂贵硬件加速会员订阅。',
      },
    ],
    references: [
      { label: 'IETF RFC 4787: NAT Behavioral Requirements for UDP', url: 'https://datatracker.ietf.org/doc/html/rfc4787' },
      { label: 'OpenWrt Official DHCP Static Leases & Routing Docs', url: 'https://openwrt.org/docs/guide-user/base-system/dhcp_configuration' },
    ],
    relatedSlugs: [
      'udp-nat-mapping-and-full-cone-for-gaming',
      'apple-tv-tvos-stash-surge-vs-router-gateway',
      'single-arm-side-router-dhcp-and-asymmetric-routing',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'feiv'],
    diagramId: 'TK-SVG-22',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-148',
    slug: 'apple-tv-tvos-stash-surge-vs-router-gateway',
    shelf: 'C4',
    title: 'Apple TV 4K 看奈飞/YouTube 选装 tvOS 端代理 App 还是软路由直接分流？功耗与画质对比',
    seoTitle: 'Apple TV用Stash还是软路由代理好：tvOS生态App与旁路由网关实战对比',
    seoDescription: '深入对比Apple TV 4K运行原生tvOS代理客户端（如Stash、Shadowrocket tvOS、Surge）与依靠家庭软路由透明接管两种方案的能耗稳定性、4K HDR码率峰值切换体验及适用人群抉择。',
    primaryKeyword: 'Apple TV用Stash还是软路由代理好',
    searchIntent: '客厅影音 / Apple TV',
    lead: '买了 Apple TV 4K 当作客厅影音娱乐中心（搭载着流畅绝伦的 tvOS 体系，彻底告别国区广告电视盒子），买好回来面对的第一步实操抉择立刻跳出来：由于苹果 tvOS 自 17.0 起正式向第三方开放了原生 `NEPacketTunnelProvider` 网络扩展接口，现在市面上涌现出 Shadowrocket、Stash、Surge、Quantumult X 等一系列 Apple TV 原生客户端。那么，我是该老老实实花钱去外区 Store 买一套原生 tvOS 客户端直接装进电视盒里，还是干脆把 Apple TV 网关往家里现成的软路由上一指完事？',
    principleSummary: '两种路径背后是**“极简全单机闭环运行”**和**“全屋共享统筹分流算力”**之间的经典权衡。原生 **tvOS 代理软件**直接运行在性能极其充沛的 Apple Silicon A 系列芯片上（算力完全碾压所有几百块钱普通 ARM 软路由，4K 60fps HDR 高码率秒点秒拖动，遥控器在电视上直切机场国家节点无需掏出电脑进路由器网页，甚至出门带盒子去酒店连 Wi-Fi 照样独立工作）；而 **软路由分流** 则做到了整个客厅零额外购买新软件预算、不用拿着遥控器极其折磨地给电视打长串订阅 URL、而且能直接顺带解决同一块屏幕前面插着的 Switch 与国内电视盒。',
    sections: [
      {
        heading: '全方位实测拆解：画质性能、便捷性与多场景维护差异',
        paragraphs: [
          '第一看 **4K HDR 极致吞吐性能与发热功耗**：千万别拿以前几十块钱老路由器的思维怀疑 Apple TV！最新代 Apple TV 4K 内置着极度强悍的 A15 及后续系列仿生芯片且带有一整套专职加密指令单元。不管是跑 `SS-2022`、`Trojan` 还是高负荷的 `Hysteria 2` 满速拉取 YouTube 4K VP9/AV1 高码率视频或者原盘级流媒体，电视盒自己解代理的 CPU 占用简直九牛一毛，丝毫不会引发卡顿掉帧与发烫；而家里若只有一台连百兆都跑喘气的老旧硬路由当软路由，一旦把电视这种几十兆连续吞吐大流灌进路由器反而更容易卡死掉包。',
          '第二看**遥控器切线便捷性 vs 首次输入订阅痛苦**：当你正在用奈飞（Netflix）看一部仅限日本区解锁的动漫，想立刻把出口节点切换回新加坡或者台湾解锁下一部剧——如果在 tvOS 装了 **Stash / Shadowrocket / Surge**，按两下遥控器切进 App 点选那个国家节点瞬间换好！如果依赖家里旁路由控制，你每次切换区域都得急急忙忙掏出手机打开旁路由后台网页甚至 MetacubeXD 面板划拉着去找那个隐藏在几十台机器里的策略组点切换。但话又说回来，第一次往电视里传订阅千万别拿着遥控器傻傻一个字母一个字母敲——现代 tvOS 客户端均支持与同账号下 iPhone iCloud 一键同步、或者直接用同一 Wi-Fi 下手机扫电视屏幕上二维码传入配置链接！',
        ],
      },
      {
        heading: 'Apple TV 挂用软路由旁路由网关时的“一分钟防坑手填参数法”',
        paragraphs: [
          '如果你家里本来早就铺设了一台稳稳运行、7×24 小时全年无休且带高性能 x86 芯片的 OpenWrt/HomeProxy 软路由，完全没必要为了客厅这一台设备重新从零掏钱购置多个闭源付费客户端！只需拿遥控器走进 Apple TV 的设定菜单改两个数字即可直接享受全屋共享规则与统一流媒体精准分组：',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Apple TV 网络设置手动接管旁路由填写示范与 Mihomo 策略对应规则',
          code: `# 1. 遥控器操作路径：Apple TV 设置 -> 网络 -> 选中当前 Wi-Fi/以太网 -> 配置 IP (设为手动)
#    - IP 地址：192.168.10.180 (固定分配防冲突)
#    - 子网掩码：255.255.255.0
#    - 路由器(网关)：192.168.10.2 (改为家里旁路由网关 IP!)
#    - DNS：192.168.10.2 (同步指给旁路由接管，防域名污染)

# 2. 软路由对应推荐仅针对流媒体解锁的分流规则组配置：
rules:
  - GEOSITE,netflix,🎬 奈飞解锁原生组
  - GEOSITE,disney,🎬 奈飞解锁原生组
  - GEOSITE,youtube,📺 YouTube高流专线组
  - DOMAIN-SUFFIX,icloud.com,DIRECT`,
        },
      },
      {
        heading: '使用 tvOS 原生 App 最易忽略的 Apple TV “iCloud 同步与休眠后台保活”坑',
        paragraphs: [
          '若选择把配置跑在 tvOS 原生代理客户端上，需要留意苹果生态独有的两个边界：首先，部分早期老款不完全遵循新版规范的应用可能存在系统待机唤醒后偶发几秒连接断连（需选支持良好且维持更新的主流软件确保开启按需常驻 On-Demand）；其次，如果你在家里既用 Apple TV 看外网流媒体（YouTube/Netflix），同时也经常在上面运行 **Infuse / VidHub 直接挂载家里本地局域网 NAS 看局域网蓝光原盘**，千万仔细核查你的 tvOS 配置文件里的 `skip-proxy` 与 `GEOIP,PRIVATE,DIRECT`（以及 `192.168.0.0/16` 私网豁免）写得完整准确！不然一按播放键，本地 NAS 电影视频差点要绕着香港跑一圈卡死！',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我在 Apple TV 装了 Stash/Shadowrocket 或者连进了软路由，但打开 Netflix 依然提示错误或提示正在使用代理/地区不可用。',
      diagnosis: [
        '优先排查目前选中的这个机场节点本身是不是支持原生流媒体解锁（如查榜单中部分纯直连或屏蔽风控较高的落地仅支持常规浏览但不解锁特定非自制剧集），手动切换至该机场明确标注了解锁地区（如「SG-流媒体原生」或「HK-NF解锁」）的节点试试。',
        '打开 Apple TV 网络检测与代理日志检查是否存在 **IPv6 抢跑直连泄露**！特别是直接连在支持 IPv6 的家庭主路由且单纯依靠手改 IPv4 网关去指向旁路由时，系统拿到局域网广播分发的 IPv6 DNS 和外网通告后直接走 IPv6 撞向了原生地区拒封节点导致出错。',
      ],
    },
    riskAndRollback: {
      riskNote: '若直接在家庭局域网使用共享账号买到的来路不明商店兑换码下载盗版或恶意共享包安装进 tvOS 同样存在 Apple ID 安全绑定和隐患；请始终在自己注册掌控的规范个人外区 Apple ID 下购买安装正版授权工具（注：许多 iOS 手机买断过的如 Shadowrocket 等均跨 tvOS 通用免再二次付费！）。',
      rollbackSteps: [
        '发现 Apple TV 安装客户端连接不稳定或跟家中内网 Infuse 播放冲突时，先在应用主页关闭隧道连接开关、测试裸直连 Infuse 确认是隧道规则问题还是本身 Wi-Fi 信号衰减。',
        '若采用手动填写旁路由网关方案遇到旁路由宕机导致客厅看不了电视，拿遥控器进入 Apple TV「网络 → 配置 IP」将方式切回「自动 (DHCP)」两秒恢复标准宽带直连看本地应用。',
      ],
    },
    faqs: [
      {
        q: '如果我之前 iPhone 已经花 2.99 美元买过小火箭 Shadowrocket，现在买了个 Apple TV 还需要再重新掏钱买一次吗？',
        a: '对于大部分支持 Apple 统一通用购买的应用（例如最经典的小火箭 Shadowrocket、Stash、Surge tvOS 版本或视具体开发者定价策略），只要在 Apple TV 上的 App Store 登录着当初你买过单的**同一只外区 Apple ID**，打开「已购项目」直接免费下载安装到电视盒里就能直接用，非常划算省钱（具体是否跨平台单独收费需以软件当前 App Store 商店标注说明为准）。',
      },
      {
        q: 'Apple TV 走手机热点出门旅游带去酒店看，也可以用自带的 tvOS 代理软件吗？',
        a: '可以的，而且这正是 **原生 tvOS 端代理软件最大的独有优势场景**！哪怕是在没有软路由的酒店电视前面，只要把 Apple TV 连进酒店 Wi-Fi 完成门户页面认证（先关掉代理完成认证再开代理开关！），立刻就可以安全追剧看 4K，彻底摆脱对回家那台庞大旁路由的物理依赖。',
      },
    ],
    references: [
      { label: 'Apple Developer Docs: NEPacketTunnelProvider (iOS & tvOS)', url: 'https://developer.apple.com/documentation/networkextension/nepackettunnelprovider' },
      { label: 'Netflix Help: VPN or Proxy Error Troubleshooting', url: 'https://help.netflix.com/en/node/277' },
    ],
    relatedSlugs: [
      'gaming-console-ps5-switch-xbox-router-proxy',
      'netflix-disney-proxy-detected-error-troubleshooting',
      'single-arm-side-router-dhcp-and-asymmetric-routing',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'shandianshu'],
    diagramId: 'TK-SVG-22',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-149',
    slug: 'linux-gateway-rp-filter-and-conntrack-tuning',
    shelf: 'C4',
    title: 'Linux 透明网关莫名丢包断连？`net.ipv4.conf.all.rp_filter` 反向路径校验与 `nf_conntrack` 上限调优',
    seoTitle: 'Linux TProxy rp_filter丢包内核参数：反向路径校验与nf_conntrack表满排障',
    seoDescription: '彻底剖析在Ubuntu、Debian或PVE主机自建Linux透明代理(TProxy/TUN)网关时遇到神秘单向丢包的元凶——内核rp_filter=1严格反向校验，兼论高并发下nf_conntrack状态表溢出丢包调优指令。',
    primaryKeyword: 'Linux TProxy rp_filter丢包内核参数',
    searchIntent: 'Linux 内核调优 / 排障',
    lead: '不用傻傻的现成 OpenWrt 打包面板，自己在干净纯正的 Debian/Ubuntu 机器手搭了一台极速透明代理网关，结果遇上极难抓摸的一类折磨病症：代理软件内部日志明明一条报错都没有、端口也稳稳监听着，可局域网连上来的电脑却偶尔打不开某半边网页、或者看高清多并发直接像噎住了一样半天毫无回音。翻开内核日志才抓出真凶——不是代理软件罢工，而是 Linux 内核安全防卫兵自己把流经多张网卡/TProxy 的数据包当成欺诈黑包无情枪毙了！',
    principleSummary: '造成 Linux 透明网关莫名丢包的两个经典内核阈值分别是 **`rp_filter`（反向路径过滤校验）** 与 **`nf_conntrack_max`（连接追踪状态表上限）**。现代主流发行版默认将 `rp_filter` 设成 `1`（严格模式）：每当网卡收到一个包，内核就倒查路由表看“如果我要从这张网卡回包给那个源 IP，是不是必须正巧还从这一模一样的网卡走？”——在配置了 `TProxy` 策略路由表（`ip rule fwmark` 强制分叉跳转本地回环 `lo`）或者单臂双网口路由拓扑下，包进物理网卡却在虚拟策略表内转向另一出口，严格模式的 `rp_filter=1` 直接判定路径非法把包当场静默扔进垃圾桶！同时一旦家庭或小团队开着高并发下载突破默认 `65536` 的状态表槽位，新进请求立刻被无情丢弃甚至整网假死。',
    sections: [
      {
        heading: '理解 `rp_filter` 三种取值的安全差别：为什么透明网关应设为 `2` 或 `0`',
        paragraphs: [
          '在 Linux 内核 `net.ipv4.conf.*.rp_filter` 参数里，数值意义完全不是简单的开和关：`0` 代表完全不做任何源地址反向路径检查（只要包进来了我就按路由转发，最宽松免冲突）；`1` 是 RFC 3704 定义的**严格模式 (Strict Mode)**，要求出入绝对走在同一块物理同口——恰恰是绝大多数双网卡/策略路由/TProxy 透明网关频发玄学掉包的罪魁祸首！',
          '而 **`2`（松散模式 / Loose Mode）** 是工业级透明网关最推荐的折衷黄金设置：内核依然检查源 IP 是否是一个合法的可到达路由地址（拦截明显胡说八道的伪造假私网公网源 IP），但**不再死板硬性要求“必须从进来的那同一块单一具体接口发回去”**，完美匹配多策略路由表与 TProxy 内部重定向的转手工作模式！（注意坑：在 Linux 中生效规则取 `all` 和特定网卡自身值之间的**最大值** `max(all, dev)`！必须确保把 `all` 和 `default` 及涉及物理网卡都一并调过去，单调 `all` 往往被网卡自己的 `1` 覆盖导致根本不生效！）',
        ],
      },
      {
        heading: '一键检查与调优 Linux 内核透明网关核心参数集 (`sysctl` + `conntrack`)',
        paragraphs: [
          '除了松绑 `rp_filter`，针对开启透明转发的高并发机器，别忘了盯紧追踪每条 TCP/UDP 会话状态的 `nf_conntrack` 状态表（常见报错 `nf_conntrack: table full, dropping packet`）。内存充裕如 2GB–8GB 以上的软路由或 Linux 网关，将其安全拔高至 `262144` 并缩短无效 `time_wait` 占用十分稳妥。',
        ],
        codeBlock: {
          lang: 'bash',
          title: 'Linux 透明网关排查 rp_filter 丢包及调整 conntrack 连接状态表上限',
          code: `# 1. 立即检查当前各接口真实生效的 rp_filter 与 conntrack 当前用量/上限：
sysctl -a 2>/dev/null | grep "\.rp_filter"
cat /proc/sys/net/netfilter/nf_conntrack_count /proc/sys/net/netfilter/nf_conntrack_max 2>/dev/null

# 2. 排查内核是否真实记录了因状态表满或异常丢包引发的 dmesg 告警：
dmesg -T | grep -i -E "conntrack|martian" | tail -n 15

# 3. 写入永久内核调优建议配置（/etc/sysctl.d/99-proxy-gateway.conf）：
# net.ipv4.ip_forward = 1
# net.ipv4.conf.all.rp_filter = 2
# net.ipv4.conf.default.rp_filter = 2
# net.ipv4.conf.eth0.rp_filter = 2   # 替换为真实连接物理网口名
# net.netfilter.nf_conntrack_max = 262144`,
        },
      },
      {
        heading: '开启 `log_martians` 抓出是不是真的因为反向校验被静默暗杀',
        paragraphs: [
          '如果不确定手头上这台机器莫名断包到底是不是 `rp_filter` 暗地搞鬼，排障时完全不用抓瞎！只需临时向对应的宿主机网络接口打开 `sysctl -w net.ipv4.conf.eth0.log_martians=1`，再用上面那条 `dmesg` 去听系统日志——如果立刻狂刷 `IPv4: martian source ... from ... on dev ...`，那就百分之百实锤拿获了元凶，改回松散模式 `2` 一秒见效（排查完记得关闭 `log_martians=0` 防日志刷爆磁盘！）。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我已经运行过 sysctl -w net.ipv4.conf.all.rp_filter=0，为什么检查具体网卡 eth0 之后 TProxy 还是照样丢包？',
      diagnosis: [
        '这是 Linux 内核网络栈极其著名的一个反直觉大坑：**实际对 `eth0` 起决定作用的规则等于 `max(conf.all.rp_filter, conf.eth0.rp_filter)`！** 如果 `Ubuntu/Debian` 在系统基础设置文件 `/etc/sysctl.d/10-network-security.conf` 里默认对每个具体接口单独设定为 `1`，你光把 `all` 改成了 `0` 或 `2` 压根覆盖不了单接口的 `1`！',
        '用上面给的 `sysctl -a | grep rp_filter` 把所有输出列里的每一张网卡（如 `eth0`, `ens18`, `enp1s0`, `tun0`）全看一遍，统统显式设定成 `2` 或 `0` 再执行 `sysctl --system` 立即全部打通！',
      ],
    },
    riskAndRollback: {
      riskNote: '不要在直接裸露拥有独立公网 IP 且完全面对外部公网攻击的云服务器上随意将全接口 `rp_filter` 改成宽松的 `0` 同时又缺失常规输入防火墙过滤——严格源校验原本有一层抵御外部伪造 IP 泛洪欺骗攻击的防线，内网专用透明旁路由或已做好前端过滤网关才适合放宽至 `2`（或精细对特定口放行）。此外盲目把 `nf_conntrack_max` 设进几百万级别在极小内存机上会吃空内核 Slab 内存引发系统崩盘！',
      rollbackSteps: [
        '发现改完 sysctl 调优参数引发其他管理网段冲突时，删除新添的 `/etc/sysctl.d/99-proxy-gateway.conf` 并执行 `sysctl --system` 即可完美还原出厂默认状态。',
        '如果测试打开过 `log_martians=1` 排查问题，定位清楚后第一时间关闭它 (`sysctl -w net.ipv4.conf.all.log_martians=0`)，避免长期狂写系统盘日志引发空间告警。',
      ],
    },
    faqs: [
      {
        q: '如果我只用纯粹的 `TUN` 虚拟网卡运行 sing-box / Mihomo，没折腾复杂的 TProxy 策略路由表，也需要调整 `rp_filter` 吗？',
        a: '依然经常需要！因为 TUN 虚拟网卡开启 `auto_route` 注入自定义路由或者在存在多张物理网口/策略网关跳转回包（比如单臂旁路由）时，同样极大概率造成入包网卡跟出包接口不重叠，许多人在 Ubuntu/Debian 上跑 sing-box TUN 碰到“客户端有连接日志但电脑完全收不到回包”同样是一句 `rp_filter=2`（或 `0`）救活的！',
      },
      {
        q: '怎么算自己设备内存能安全配置多大的 `nf_conntrack_max`？',
        a: '简单精确估算：Linux 内核每条 `nf_conntrack` 记录表项大约仅仅占 `300 字节` 不可换出核心内存；也就是配置到 `262144`（26 万条同时连接）大约仅消耗 **75 MB** 内存！所以只要设备总内存 >= 1GB，安心拉到 26 万条毫发无损，如果是只有可怜 256MB 的超老小路由器则保守稳妥控在 `32768–65536` 之间即可。',
      },
    ],
    references: [
      { label: 'Linux Kernel IP Sysctl Reference (rp_filter & conntrack)', url: 'https://www.kernel.org/doc/html/latest/networking/ip-sysctl.html' },
      { label: 'IETF RFC 3704: Ingress Filtering for Multihomed Networks', url: 'https://datatracker.ietf.org/doc/html/rfc3704' },
    ],
    relatedSlugs: [
      'linux-tproxy-vs-tun-throughput-and-cpu-overhead',
      'single-arm-side-router-dhcp-and-asymmetric-routing',
      'proxy-memory-leak-and-fd-limit-ulimit-tuning',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-20',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-150',
    slug: 'ipv4-lan-subnet-conflict-with-company-vpn',
    shelf: 'C4',
    title: '回家远程办公一连公司 VPN 就断网？避开常见的 `192.168.1.0/24` 网段冲突规划家庭 LAN',
    seoTitle: '家庭局域网网段与公司VPN冲突修改：避开192.168.1.0/24规划私有IP段',
    seoDescription: '彻底解决居家办公一连上公司OpenVPN/IPSec/WireGuard或使用机场TUN后立刻进不去家庭NAS或全面断网的经典网段重叠灾难，讲解如何挑选冷门RFC 1918私网段规划局域网与路由验证指令。',
    primaryKeyword: '家庭局域网网段与公司VPN冲突修改',
    searchIntent: '组网规划 / 办公兼容',
    lead: '平时在家里看着一切正常的家庭网络，偏偏一遇到需要居家加班连进公司 VPN（或者出差在酒店打开随身路由连回家里的 NAS），瞬间就上演了让人哭笑不得的瘫痪戏剧：**连上 VPN 的一刹那，不仅公司里那台要访问的服务器 `192.168.1.100` 找不着北，连客厅边上你自己的网关和 NAS 居然一起跟着彻底失联！** 这场无声打架背后的元凶几乎永远只有同一个坏习惯：大家都偷懒用了全宇宙撞车率高达九成的默认网段 **`192.168.1.0/24`**。',
    principleSummary: '全世界的消费级路由器、运营商光猫乃至大多数中小型企业办公室初始化内部局域网，不约而同把第一默认值全都设为 `192.168.1.0/24` 或 `192.168.0.0/24`（甚至连出差酒店 Wi-Fi 也爱分这个段）。根据 TCP/IP 最长前缀匹配与本地直连优先原则，当你家里路由器分给你电脑 `192.168.1.50`、而公司办公室的内部测试服务器恰恰也叫 `192.168.1.100` 时：**操作系统一看“哎，192.168.1.x 不就是我当前插着的局域网同屋直连段嘛！”，直接就在客厅 ARP 广播大吼寻找那个压根远在公司机房的 IP，根本不会通过公司 VPN 或代理隧道发出去！** 反之若公司强推送了强制高优先级路由覆盖 `192.168.1.0/24`，又直接把你身边的自家网关屏蔽黑掉造成瞬间全盘失联。',
    sections: [
      {
        heading: 'RFC 1918 私有网段改造黄金法则：挑一个“极其冷门独一无二”的号',
        paragraphs: [
          '花十分钟在家庭组网彻底安顿下来伊始，把主路由器 LAN 口地址从烂大街的 `192.168.1.1` / `192.168.0.1` / `192.168.31.1` 干脆利落地搬家！避开所有已知高频冲突地雷，在 RFC 1918 标准规定的三块安全私网空间里随便挑选一个“冷门吉利数”终身锁定：',
        ],
        bullets: [
          '避坑黑名单：`192.168.0.0/24`、`192.168.1.0/24`、`192.168.2.0/24`、`192.168.31.0/24`、`192.168.50.0/24`、`192.168.100.0/24`、`10.0.0.0/24`（各类光猫、小米/华硕原厂路由器、酒店 Wi-Fi 及企业标准初始化模板重度重名区间！）。',
          '高雅零撞车推荐段：挑选 **`192.168.177.0/24`**、**`10.27.42.0/24`**、**`172.24.16.0/24`**（注意避开 Docker 常用的 `172.17.0.0/16` 至 `172.23.0.0/16`！）这几段几乎绝不会和世界上任意咖啡馆、酒店或者公司办公网意外碰撞！',
        ],
      },
      {
        heading: '诊断排查当前系统是不是正遭遇子网覆盖冲突的命令工具',
        paragraphs: [
          '在修改或遇到连上远程公司客户端断网瞬间，打开电脑终端执行查看系统全局路由表命令。如果你赫然发现出现两条目的地网段完全一样（`192.168.1.0/24`），一条走着你电脑物理网卡，另一条写着公司 VPN 或代理虚拟接口，冲突真相立马抓获！',
        ],
        codeBlock: {
          lang: 'bash',
          title: 'Linux/macOS/Windows 排查本地与 VPN/代理子网路由重叠冲突命令',
          code: `# 1. Linux 系统核查重叠子网路由指向及 Metric 优先级
ip route show | grep -E "192\.168\.|10\.|172\."

# 2. macOS 核查去往指定内网 IP (如 192.168.1.100) 到底被操作系统扔去了哪个网卡：
route -n get 192.168.1.100

# 3. Windows PowerShell 查看 IPv4 路由表覆盖竞争状态：
# Get-NetRoute -AddressFamily IPv4 | Sort-Object DestinationPrefix`,
        },
      },
      {
        heading: '除了避开公司 VPN，改好冷门私网段还额外帮你防住两大坑',
        paragraphs: [
          '第一是在启用支持 **WireGuard / Tailscale 异地安全回连自家旁路由或 NAS** 时，无论你走到全国哪家连锁酒店、机场候机室、咖啡馆连了公共 Wi-Fi，那里的路由器大概率发着 `192.168.1.x` 或 `192.168.31.x`；正因为你家稳稳运行在比如 `10.27.42.0/24` 之上，在外地连回家看电脑、开局域网工具全程绝对丝毫不撞车。第二则是当你同时在自己工作电脑上跑着本地 Docker 服务 (`172.17.x.x`)、WSL2 默认网络 (`172.x`) 以及代理软件 TUN 接口时，规整清晰的网段划分能让 `tun.route-exclude-address` 白名单编写一眼清爽、不误伤局域网机器。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我已经下决心把主路由改成了一个冷门 10.27.x.1 网段并点保存，结果等了五分钟电脑再也进不去路由器页面了！',
      diagnosis: [
        '当你把路由器的 LAN IP 地址更改之后，电脑此时手里原先拿的还是旧网段旧租期 IP（比如 `192.168.1.50`），跟已经搬进 `10.27.42.1` 的路由器不在同一个子网通话频道上了！',
        '解决办法极其简单：拔插一下连接电脑的网线（或者手机断开 Wi-Fi 重新连一次），迫使电脑向路由器重新发一次 DHCP 请求拿下新段 IP（如 `10.27.42.100`），紧接着在浏览器地址栏输入新的 `http://10.27.42.1` 立刻秒进管理后台！（如果此前设过 NAS/旁路由固定静态 IP，记得在更改主路由之前先把静态 IP 一并调齐或者改完后直插电脑配同段临时静态 IP 改回来）。',
      ],
    },
    riskAndRollback: {
      riskNote: '若家里早已提前配置了大量依赖写死旧固定静态 IP (`192.168.1.x`) 互相连接的打印机、安防摄像头 NVR 或智能中控网关且没有开 DHCP 动态获取，在未经梳理记录就直接大刀阔斧修改主路由 LAN 网段前，**这批硬写死老 IP 的哑设备会立刻集体在局域网上“人间蒸发”失联**，必须提前逐一记录清点并计划好修改次序。',
      rollbackSteps: [
        '改网段前先导出一份当前路由器完好运行备份文件；万一中途遇到大片老物联网设备失联来不及改造，用电脑插网线手动静态设置新段临时地址进路由器改回原网段一分钟瞬间复原。',
        '针对暂时实在无法改造公司旧系统（或合租房东公共路由器禁止你修改网段）的场景，作为临时妥协可在工作本机开公司 VPN 时暂时暂停家用 TUN 或配置公司端精确子网豁免分流。',
      ],
    },
    faqs: [
      {
        q: '“`10.0.0.0/8`” 既然包含一千多万个 IP，我改成 `10.0.0.1` 不够冷门吗？为什么还说 `10.0.0.0/24` 属于冲突黑名单？',
        a: '因为 `10.0.0.0/24` 这个排头第一段在苹果 AirPort 遗留默认网段、大量海外商业运营商路由器、以及许多大中型互联网企业内网的“第一段起手配置”里出现率高得惊人！而你如果在整个庞大 `10.0.0.0/8` 私有空间中间随便取个稍微中间不起眼的组合（例如 **`10.27.42.0/24`** 或者 `10.168.88.0/24`），撞车的概率就从百分之几十暴跌到几乎为零！',
      },
      {
        q: '如果在 Mihomo 或 sing-box 已经配了标准私网排除，会不会帮我把这些冲突问题直接自动化解决？',
        a: '不能完全替代底层物理路由表！代理软件的 `route-exclude-address` 或 `skip-proxy` 只能决定“代理 TUN 网卡不要抢走你本机自己直连局域网的流量”；如果**你家里物理网关网段本身与远端公司 VPN 目标内网 IP 完全重名撞车（两边都用 `192.168.1.100`）**，任何高明的代理分流规则都没法凭空分辨你到底是要访问家里的 `.100` 还是公司机房里的 `.100`！改掉自家宽带默认网段才是治本斩根的唯一方法。',
      },
    ],
    references: [
      { label: 'IETF RFC 1918: Address Allocation for Private Internets', url: 'https://datatracker.ietf.org/doc/html/rfc1918' },
      { label: 'Mihomo TUN Route Exclude Address Spec', url: 'https://wiki.metacubex.one/config/inbound/tun/' },
    ],
    relatedSlugs: [
      'corporate-proxy-pac-and-personal-proxy-isolation',
      'ios-and-macos-tailscale-with-proxy-coexistence',
      'wireguard-home-vpn-plus-openwrt-outbound-proxy',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'guangsuyun'],
    diagramId: 'TK-SVG-22',
    updatedAt: '2026-12-10',
  },
];
