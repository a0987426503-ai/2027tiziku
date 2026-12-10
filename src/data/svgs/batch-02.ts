import type { SvgDiagramSpec } from '@/types/core';

export const SVG_BATCH_02: SvgDiagramSpec[] = [
  {
    id: 'TK-SVG-13',
    shelf: 'C3',
    title: 'VLESS + Reality 无证书伪装握手时序与 Fallback 探测防御',
    structureType: '双向 TLS 1.3 握手时序图',
    articleId: 'TK-087',
    summary: '说明非法探测器如何被无缝回落至真实目标网站。',
    viewBoxW: 840,
    viewBoxH: 380,
    ariaTitle: 'VLESS Reality握手与Fallback回落防御时序',
    ariaDesc: '展示合法客户端鉴权通过与非法探测器回落至真实伪装目标网站的分支流程',
    bodySvg: `
      <rect x="0" y="0" width="840" height="380" rx="10" fill="#FBF9F5" />
      <rect x="24" y="20" width="792" height="340" rx="8" fill="#FFFFFF" stroke="#DFD9CD" />
      <text x="44" y="52" font-size="16" font-weight="700" fill="#1A211D">TK-SVG-13 · VLESS + Reality 无自签证书握手与探测防御</text>
      <rect x="52" y="102" width="160" height="72" rx="6" fill="#EAF4F0" stroke="#14533C" stroke-width="2" />
      <text x="68" y="132" font-size="13" font-weight="700" fill="#14533C">合法客户端</text>
      <text x="68" y="154" font-size="12" fill="#37433D">uTLS + shortId 鉴权</text>
      <rect x="52" y="220" width="160" height="72" rx="6" fill="#FEF2F2" stroke="#B91C1C" stroke-width="2" />
      <text x="68" y="250" font-size="13" font-weight="700" fill="#B91C1C">未知探测流量</text>
      <text x="68" y="272" font-size="12" fill="#37433D">无有效临时会话标签</text>
      <rect x="330" y="140" width="180" height="114" rx="8" fill="#FDF3E7" stroke="#C86D1A" stroke-width="2" />
      <text x="350" y="176" font-size="14" font-weight="700" fill="#9A4F0C">Reality 入口节点</text>
      <text x="350" y="202" font-size="12" fill="#37433D">核对 X25519 派生密钥</text>
      <text x="350" y="224" font-size="12" fill="#37433D">决定代理转发或透明回落</text>
      <rect x="612" y="102" width="176" height="72" rx="6" fill="#EAF4F0" stroke="#14533C" />
      <text x="628" y="132" font-size="13" font-weight="700" fill="#14533C">正常出站代理隧道</text>
      <text x="628" y="154" font-size="12" fill="#37433D">免自签证书 TLS1.3</text>
      <rect x="612" y="220" width="176" height="72" rx="6" fill="#F1F5F9" stroke="#475569" />
      <text x="628" y="250" font-size="13" font-weight="700" fill="#1A211D">真实伪装网站 (H2)</text>
      <text x="628" y="272" font-size="12" fill="#37433D">返回原站真证书响应</text>
      <line x1="212" y1="138" x2="330" y2="178" stroke="#14533C" stroke-width="2.5" />
      <line x1="212" y1="256" x2="330" y2="216" stroke="#B91C1C" stroke-width="2.5" stroke-dasharray="6 4" />
      <line x1="510" y1="178" x2="612" y2="138" stroke="#14533C" stroke-width="2.5" />
      <line x1="510" y1="216" x2="612" y2="256" stroke="#475569" stroke-width="2.5" stroke-dasharray="6 4" />
      <text x="52" y="336" font-size="12" fill="#5E6B64">安全要点：伪装 dest 需支持 TLSv1.3 与 H2 且同机房地理延展合理</text>
    `,
  },
  {
    id: 'TK-SVG-14',
    shelf: 'C3',
    title: 'VLESS + XHTTP (SplitHTTP) 上下行分离双流穿 CDN 架构',
    structureType: '上行 POST / 下行 GET 分流架构',
    articleId: 'TK-091',
    summary: '展示前向与后向流彻底解耦如何穿越严格缓存代理。',
    viewBoxW: 840,
    viewBoxH: 400,
    ariaTitle: 'VLESS XHTTP SplitHTTP 上行 POST 与下行 GET 分离穿过双 CDN 架构图',
    ariaDesc: '说明 SplitHTTP 如何将客户端上行 POST 分片与服务端下行 GET 响应拆分为两条独立路径以穿越中间反代与 CDN',
    bodySvg: `
      <rect x="0" y="0" width="840" height="400" rx="10" fill="#FBF9F5" />
      <rect x="24" y="20" width="792" height="360" rx="8" fill="#FFFFFF" stroke="#DFD9CD" />
      <text x="44" y="52" font-size="16" font-weight="700" fill="#1A211D">TK-SVG-14 · VLESS + XHTTP (SplitHTTP) 上下行分离穿 CDN 架构</text>
      <rect x="44" y="120" width="144" height="162" rx="8" fill="#EAF4F0" stroke="#14533C" stroke-width="2" />
      <text x="116" y="168" font-size="14" font-weight="700" text-anchor="middle" fill="#14533C">XHTTP 客户端</text>
      <text x="116" y="196" font-size="12" text-anchor="middle" fill="#37433D">拆分 UUID 会话流</text>
      <text x="116" y="220" font-size="12" text-anchor="middle" fill="#37433D">xmux 定期轮换建连</text>
      <rect x="256" y="92" width="324" height="84" rx="8" fill="#FDF3E7" stroke="#C86D1A" stroke-width="1.5" />
      <text x="276" y="122" font-size="13" font-weight="700" fill="#9A4F0C">上行请求通路：分片 HTTP POST</text>
      <text x="276" y="148" font-size="12" fill="#37433D">scMaxEachPostBytes ≤ 1MB 绕过网关缓冲</text>
      <rect x="256" y="224" width="324" height="84" rx="8" fill="#F2EFE8" stroke="#14533C" stroke-width="1.5" />
      <text x="276" y="254" font-size="13" font-weight="700" fill="#14533C">下行响应通路：独立长连 GET (downloadSettings)</text>
      <text x="276" y="280" font-size="12" fill="#37433D">可独立配置备用 CDN 或直连回源节点降低延迟</text>
      <rect x="646" y="120" width="146" height="162" rx="8" fill="#14533C" />
      <text x="719" y="168" font-size="14" font-weight="700" text-anchor="middle" fill="#FFFFFF">Xray 服务端</text>
      <text x="719" y="196" font-size="12" text-anchor="middle" fill="#E6F4EE">按 session ID 重组</text>
      <text x="719" y="220" font-size="12" text-anchor="middle" fill="#E6F4EE">免受半双工网关掐断</text>
      <line x1="188" y1="162" x2="256" y2="134" stroke="#C86D1A" stroke-width="2.5" />
      <line x1="580" y1="134" x2="646" y2="162" stroke="#C86D1A" stroke-width="2.5" />
      <line x1="646" y1="242" x2="580" y2="266" stroke="#14533C" stroke-width="2.5" stroke-dasharray="6 4" />
      <line x1="256" y1="266" x2="188" y2="242" stroke="#14533C" stroke-width="2.5" stroke-dasharray="6 4" />
      <text x="44" y="352" font-size="12" fill="#5E6B64">工程收益：规避传统 gRPC / WebSocket 在严格 HTTP/1.1 缓冲反代网关下 100 秒断流或吞吐骤降问题</text>
    `,
  },
  {
    id: 'TK-SVG-15',
    shelf: 'C3',
    title: 'AnyTLS 抗 TLS-in-TLS 嵌套特征填充与多路复用会话池模型',
    structureType: '数据包帧结构与会话池对照',
    articleId: 'TK-094',
    summary: '以固定帧填充抹平内层 TLS 握手包长指纹。',
    viewBoxW: 840,
    viewBoxH: 410,
    ariaTitle: 'AnyTLS 帧填充防御 TLS-in-TLS 长度特征识别及会话池模型',
    ariaDesc: '对比裸 TLS 套壳暴露内层握手包长与 AnyTLS 分段随机填充后平滑隐藏内部握手指纹并复用底层连接',
    bodySvg: `
      <rect x="0" y="0" width="840" height="410" rx="10" fill="#FBF9F5" />
      <rect x="24" y="20" width="792" height="370" rx="8" fill="#FFFFFF" stroke="#DFD9CD" />
      <text x="44" y="52" font-size="16" font-weight="700" fill="#1A211D">TK-SVG-15 · AnyTLS 固定帧填充抹平 TLS-in-TLS 嵌套长度指纹</text>
      <rect x="44" y="84" width="752" height="114" rx="8" fill="#FEF2F2" stroke="#B91C1C" />
      <text x="64" y="112" font-size="13" font-weight="700" fill="#B91C1C">传统 Trojan / 裸 TLS 套娃特征（外部探针可观测到突发固定包长）</text>
      <rect x="64" y="130" width="160" height="44" rx="4" fill="#FFFFFF" stroke="#B91C1C" />
      <text x="144" y="157" font-size="12" text-anchor="middle" fill="#B91C1C">外层 TLS Record</text>
      <rect x="244" y="130" width="210" height="44" rx="4" fill="#FEE2E2" stroke="#B91C1C" />
      <text x="349" y="157" font-size="12" text-anchor="middle" fill="#B91C1C">517B ClientHello (暴露)</text>
      <rect x="474" y="130" width="190" height="44" rx="4" fill="#FEE2E2" stroke="#B91C1C" />
      <text x="569" y="157" font-size="12" text-anchor="middle" fill="#B91C1C">ServerHello + Cert 指纹</text>
      <rect x="44" y="218" width="752" height="122" rx="8" fill="#EAF4F0" stroke="#14533C" stroke-width="1.5" />
      <text x="64" y="246" font-size="13" font-weight="700" fill="#14533C">AnyTLS 策略填充 + 热连接池 (Session Pool)</text>
      <rect x="64" y="266" width="128" height="48" rx="4" fill="#14533C" />
      <text x="128" y="294" font-size="12" text-anchor="middle" fill="#FFFFFF">认证帧 + Salt</text>
      <rect x="208" y="266" width="148" height="48" rx="4" fill="#FFFFFF" stroke="#14533C" />
      <text x="282" y="294" font-size="12" text-anchor="middle" fill="#14533D">动态 Padding 碎片</text>
      <rect x="372" y="266" width="168" height="48" rx="4" fill="#FFFFFF" stroke="#14533C" />
      <text x="456" y="294" font-size="12" text-anchor="middle" fill="#14533D">复用池空闲 TLS 流</text>
      <rect x="556" y="266" width="218" height="48" rx="4" fill="#FDF3E7" stroke="#C86D1A" />
      <text x="665" y="294" font-size="12" text-anchor="middle" fill="#9A4F0C">首包免反复握手降延迟</text>
      <text x="44" y="370" font-size="12" fill="#5E6B64">核心效果：前几个交互数据包强制填充混淆字节并复用已有隧道，外网侧难以仅凭长度斜率识别嵌套 TLS</text>
    `,
  },
  {
    id: 'TK-SVG-16',
    shelf: 'C3',
    title: 'Hysteria 2 Brutal 拥塞控制 vs 传统 CUBIC 高丢包吞吐率曲线',
    structureType: '丢包率-吞吐量性能对照曲线',
    articleId: 'TK-098',
    summary: '比较 1%–10% 公网丢包下 Brutal 与传统算法的带宽保持率。',
    viewBoxW: 840,
    viewBoxH: 400,
    ariaTitle: 'Hysteria 2 Brutal 与传统 TCP CUBIC 在高丢包率下的吞吐保持对比曲线图',
    ariaDesc: '展示从0%至10%网络丢包率变化下传统CUBIC大幅回退窗口与Brutal基于声明上限带宽和丢包补偿的曲线差异',
    bodySvg: `
      <rect x="0" y="0" width="840" height="400" rx="10" fill="#FBF9F5" />
      <rect x="24" y="20" width="792" height="360" rx="8" fill="#FFFFFF" stroke="#DFD9CD" />
      <text x="44" y="52" font-size="16" font-weight="700" fill="#1A211D">TK-SVG-16 · 弱网高丢包率 (1%–10%) 下 Hysteria 2 Brutal vs CUBIC 理论趋势</text>
      <line x1="94" y1="90" x2="94" y2="302" stroke="#1A211D" stroke-width="2" />
      <line x1="94" y1="302" x2="758" y2="302" stroke="#1A211D" stroke-width="2" />
      <text x="82" y="102" font-size="11" text-anchor="end" fill="#5E6B64">100%</text>
      <text x="82" y="200" font-size="11" text-anchor="end" fill="#5E6B64">50%</text>
      <text x="82" y="302" font-size="11" text-anchor="end" fill="#5E6B64">0%</text>
      <text x="112" y="324" font-size="12" text-anchor="middle" fill="#5E6B64">0%丢包</text>
      <text x="318" y="324" font-size="12" text-anchor="middle" fill="#5E6B64">3%丢包</text>
      <text x="528" y="324" font-size="12" text-anchor="middle" fill="#5E6B64">6%丢包</text>
      <text x="738" y="324" font-size="12" text-anchor="middle" fill="#5E6B64">10%丢包</text>
      <polyline points="112,102 318,116 528,132 738,154" fill="none" stroke="#14533C" stroke-width="3.5" />
      <polyline points="112,106 215,198 318,256 528,284 738,294" fill="none" stroke="#B91C1C" stroke-width="3" stroke-dasharray="7 4" />
      <circle cx="318" cy="116" r="5" fill="#14533C" />
      <circle cx="318" cy="256" r="5" fill="#B91C1C" />
      <rect x="466" y="148" width="290" height="54" rx="6" fill="#EAF4F0" stroke="#14533C" />
      <text x="482" y="172" font-size="12" font-weight="700" fill="#14533C">Hysteria 2 Brutal 声明速率补偿</text>
      <text x="482" y="192" font-size="11" fill="#37433D">受服务端 down_mbps 与真物理丢包补偿支撑</text>
      <rect x="466" y="218" width="290" height="54" rx="6" fill="#FEF2F2" stroke="#B91C1C" />
      <text x="482" y="242" font-size="12" font-weight="700" fill="#B91C1C">传统单路 TCP CUBIC 遇丢包退避</text>
      <text x="482" y="262" font-size="11" fill="#37433D">误将物理丢包当全链路拥塞大幅折半降窗</text>
      <text x="44" y="360" font-size="12" fill="#5E6B64">边界提醒：Brutal 必须真实填写本地与线路实际带宽上限，盲目超配虚高带宽参数会触发运营商 UDP QoS 丢包</text>
    `,
  },
  {
    id: 'TK-SVG-17',
    shelf: 'C3',
    title: 'Hysteria 2 UDP 端口跳跃 (Port Hopping) DNAT 映射与 QoS 规避',
    structureType: '端口区间动态映射状态图',
    articleId: 'TK-100',
    summary: '通过周期更换目的端口打散运营商单五元组 UDP 限速。',
    viewBoxW: 840,
    viewBoxH: 410,
    ariaTitle: 'Hysteria 2 多端口范围跳跃通过服务端 iptables DNAT 收敛至单守护端口拓扑',
    ariaDesc: '展示客户端每隔数十秒从 20000-50000 区间切换目的 UDP 端口，经服务端内核 DNAT 无感知回导核心监听端口打散 QoS 限制',
    bodySvg: `
      <rect x="0" y="0" width="840" height="410" rx="10" fill="#FBF9F5" />
      <rect x="24" y="20" width="792" height="370" rx="8" fill="#FFFFFF" stroke="#DFD9CD" />
      <text x="44" y="52" font-size="16" font-weight="700" fill="#1A211D">TK-SVG-17 · Hysteria 2 UDP 端口跳跃 (Port Hopping) 与内核 DNAT 收敛</text>
      <rect x="48" y="106" width="200" height="196" rx="8" fill="#EAF4F0" stroke="#14533C" stroke-width="2" />
      <text x="148" y="138" font-size="14" font-weight="700" text-anchor="middle" fill="#14533C">客户端 Hop 调度</text>
      <text x="148" y="168" font-size="12" text-anchor="middle" fill="#37433D">ports: 20000-50000</text>
      <text x="148" y="194" font-size="12" text-anchor="middle" fill="#37433D">hop-interval: 30s</text>
      <rect x="68" y="218" width="160" height="58" rx="6" fill="#FFFFFF" stroke="#B8D9CC" />
      <text x="148" y="242" font-size="12" text-anchor="middle" fill="#14533C">T1 → UDP :21409</text>
      <text x="148" y="262" font-size="12" text-anchor="middle" fill="#9A4F0C">T2 → UDP :44812</text>
      <rect x="316" y="96" width="212" height="216" rx="8" fill="#FDF3E7" stroke="#C86D1A" stroke-width="1.5" />
      <text x="422" y="128" font-size="14" font-weight="700" text-anchor="middle" fill="#9A4F0C">中间网络 &amp; 服务端 DNAT</text>
      <text x="422" y="156" font-size="12" text-anchor="middle" fill="#37433D">1. 运营商仅见短时新五元组</text>
      <text x="422" y="180" font-size="12" text-anchor="middle" fill="#37433D">   避开单端口 UDP 限速惩罚</text>
      <line x1="336" y1="202" x2="508" y2="202" stroke="#F3C89A" />
      <text x="422" y="228" font-size="12" font-weight="700" text-anchor="middle" fill="#1A211D">2. nftables / iptables DNAT</text>
      <text x="422" y="252" font-size="12" text-anchor="middle" fill="#37433D">将 20000-50000 统一改写</text>
      <text x="422" y="276" font-size="12" text-anchor="middle" fill="#14533C">指向内部单监听端口 :443</text>
      <rect x="596" y="130" width="196" height="148" rx="8" fill="#14533C" />
      <text x="694" y="172" font-size="14" font-weight="700" text-anchor="middle" fill="#FFFFFF">Hy2 核心进程</text>
      <text x="694" y="200" font-size="12" text-anchor="middle" fill="#E6F4EE">仅监听单口 UDP :443</text>
      <text x="694" y="226" font-size="12" text-anchor="middle" fill="#E6F4EE">连接无损持续不断流</text>
      <line x1="248" y1="158" x2="316" y2="158" stroke="#14533C" stroke-width="2" />
      <line x1="248" y1="248" x2="316" y2="248" stroke="#C86D1A" stroke-width="2" stroke-dasharray="5 3" />
      <line x1="528" y1="204" x2="596" y2="204" stroke="#14533C" stroke-width="2.5" />
      <text x="48" y="362" font-size="12" fill="#5E6B64">参数建议：hop-interval 不宜过短（推荐 20s–60s），避免路由表 NAT 状态映射条目高频暴涨</text>
    `,
  },
  {
    id: 'TK-SVG-18',
    shelf: 'C3',
    title: 'SS-2022 (2022-blake3-aes-128-gcm) 防重放时间戳窗口与 Salt 校验',
    structureType: '报文头结构与滑动时间窗',
    articleId: 'TK-096',
    summary: '解释 ±30s 时间窗与 BLAKE3 密钥派生如何防御重放攻击。',
    viewBoxW: 840,
    viewBoxH: 415,
    ariaTitle: 'Shadowsocks 2022 BLAKE3 会话密钥派生与正负 30 秒防重放滑动时间窗图解',
    ariaDesc: '描绘 SS-2022 请求头包含的 Salt、BLAKE3 子密钥派生结构及服务端接收校验正负30秒时间戳防重放过滤器',
    bodySvg: `
      <rect x="0" y="0" width="840" height="415" rx="10" fill="#FBF9F5" />
      <rect x="24" y="20" width="792" height="375" rx="8" fill="#FFFFFF" stroke="#DFD9CD" />
      <text x="44" y="52" font-size="16" font-weight="700" fill="#1A211D">TK-SVG-18 · SS-2022 (blake3-aes-gcm) 密钥派生头与 ±30s 防重放时间窗</text>
      <rect x="48" y="88" width="180" height="66" rx="6" fill="#EAF4F0" stroke="#14533C" stroke-width="1.5" />
      <text x="138" y="116" font-size="13" font-weight="700" text-anchor="middle" fill="#14533C">Random Salt (16/32B)</text>
      <text x="138" y="138" font-size="11" text-anchor="middle" fill="#37433D">全站防查重缓存校验</text>
      <rect x="240" y="88" width="270" height="66" rx="6" fill="#FDF3E7" stroke="#C86D1A" stroke-width="1.5" />
      <text x="375" y="116" font-size="13" font-weight="700" text-anchor="middle" fill="#9A4F0C">AEAD 加密 Header (含 Epoch 秒级时间戳)</text>
      <text x="375" y="138" font-size="11" text-anchor="middle" fill="#37433D">BLAKE3(PSK, Salt) → 严格独立会话子密钥</text>
      <rect x="522" y="88" width="270" height="66" rx="6" fill="#F2EFE8" stroke="#8C7E65" />
      <text x="657" y="116" font-size="13" font-weight="700" text-anchor="middle" fill="#1A211D">Padding + Target + Payload</text>
      <text x="657" y="138" font-size="11" text-anchor="middle" fill="#37433D">强制首包长度随机数填充隐藏特征</text>
      <line x1="88" y1="224" x2="752" y2="224" stroke="#8C7E65" stroke-width="2" />
      <rect x="276" y="198" width="288" height="52" rx="6" fill="#EAF4F0" stroke="#14533C" stroke-width="2" />
      <text x="420" y="222" font-size="13" font-weight="700" text-anchor="middle" fill="#14533C">合法受理窗口：|T_req - T_now| ≤ 30s</text>
      <text x="420" y="240" font-size="11" text-anchor="middle" fill="#37433D">且 Salt 未在防重放滤波器出现过</text>
      <circle cx="152" cy="224" r="6" fill="#B91C1C" />
      <text x="152" y="252" font-size="12" text-anchor="middle" fill="#B91C1C">&lt; -30s 直接丢弃</text>
      <circle cx="688" cy="224" r="6" fill="#B91C1C" />
      <text x="688" y="252" font-size="12" text-anchor="middle" fill="#B91C1C">&gt; +30s 或时钟偏差拒接</text>
      <rect x="48" y="286" width="744" height="62" rx="6" fill="#F4EFE6" stroke="#DFD9CD" />
      <text x="68" y="312" font-size="12" font-weight="700" fill="#1A211D">高频故障根因：双系统电脑时区错乱或长时间休眠系统时间落后 1 分钟，即刻触发服务端拒绝并报错 EOF</text>
      <text x="68" y="334" font-size="12" fill="#48544D">修复：确保终端实时开启 NTP 自动校时（Linux 启用 timedatectl set-ntp true，Windows 核查 w32tm）</text>
    `,
  },
  {
    id: 'TK-SVG-19',
    shelf: 'C4',
    title: '公网直连 vs BGP 中转 vs IPLC/IEPL 跨境二层专线物理路径解剖',
    structureType: '三通道跨境骨干网跃点图',
    articleId: 'TK-129',
    summary: '对比二层内网专线与普通公网路由在跨境出口上的根本区别。',
    viewBoxW: 840,
    viewBoxH: 430,
    ariaTitle: '公网直连、BGP中转与IPLC/IEPL跨境二层专线三条骨干网物理路径解剖图',
    ariaDesc: '并行展示直连公网经过国际拥堵互联、BGP优化入口转接以及IPLC/IEPL独立封闭二层过境专线到达海外落地的路径差异',
    bodySvg: `
      <rect x="0" y="0" width="840" height="430" rx="10" fill="#FBF9F5" />
      <rect x="24" y="20" width="792" height="390" rx="8" fill="#FFFFFF" stroke="#DFD9CD" />
      <text x="44" y="52" font-size="16" font-weight="700" fill="#1A211D">TK-SVG-19 · 公网直连 vs BGP 公网中转 vs IPLC/IEPL 专线过境路径对比</text>
      <rect x="48" y="84" width="744" height="78" rx="6" fill="#FEF2F2" stroke="#E5B4B4" />
      <text x="64" y="110" font-size="13" font-weight="700" fill="#B91C1C">路径 1：普通公网直连 (高丢包风险)</text>
      <text x="64" y="136" font-size="12" fill="#37433D">家用宽带 → 本地三网汇聚 → 民用国际出口 (晚高峰 20:00–23:00 严重拥塞/Qos) → 海外机房 IP</text>
      <rect x="48" y="178" width="744" height="82" rx="6" fill="#FDF3E7" stroke="#C86D1A" />
      <text x="64" y="204" font-size="13" font-weight="700" fill="#9A4F0C">路径 2：国内 BGP 多线中转公网过境 (稳态折中)</text>
      <text x="64" y="230" font-size="12" fill="#37433D">家用宽带 → 就近省内 BGP 机房 (降跨网抖动) → 商业精品网 / 公网中继转发 → 海外落地机</text>
      <rect x="48" y="276" width="744" height="86" rx="6" fill="#EAF4F0" stroke="#14533C" stroke-width="2" />
      <text x="64" y="302" font-size="13" font-weight="700" fill="#14533C">路径 3：IPLC / IEPL 商业二层专线内网过境 (低延迟极稳)</text>
      <text x="64" y="328" font-size="12" fill="#1A211D">家用宽带 → 国内接入口 (深港/沪日) ══[ 独立封闭专网光缆不过民用出口 ]══▶ 海外端出网 → 目标服务</text>
      <circle cx="310" cy="346" r="4" fill="#14533C" />
      <circle cx="520" cy="346" r="4" fill="#14533C" />
      <text x="48" y="388" font-size="12" fill="#5E6B64">注意：IEPL/IPLC 过境稳定性极高，但国内至入口端仍须同城或同网就近接入以保障最后几公里顺畅</text>
    `,
  },
  {
    id: 'TK-SVG-20',
    shelf: 'C4',
    title: 'MTR 跳数分析法：区分中间跳 ICMP 限速假丢包与真实拥塞点',
    structureType: '多跳链路探针热力定位',
    articleId: 'TK-132',
    summary: '直观分辨路由器控制面限速与终点数据面真丢包。',
    viewBoxW: 840,
    viewBoxH: 410,
    ariaTitle: 'MTR 逐跳分析区分中间路由器 ICMP 限速与真实终点拥塞判断图',
    ariaDesc: '展示跳数表中 Hop 3 高丢包但后续 Hop 4 与终点 Loss 为 0% 属于假丢包，对比第4跳之后全线攀升属于真故障点的区别',
    bodySvg: `
      <rect x="0" y="0" width="840" height="410" rx="10" fill="#FBF9F5" />
      <rect x="24" y="20" width="792" height="370" rx="8" fill="#FFFFFF" stroke="#DFD9CD" />
      <text x="44" y="52" font-size="16" font-weight="700" fill="#1A211D">TK-SVG-20 · MTR 跃点诊断：区分控制面 ICMP 限速 vs 真实线路拥塞</text>
      <rect x="48" y="88" width="356" height="224" rx="8" fill="#EAF4F0" stroke="#14533C" stroke-width="1.5" />
      <line x1="64" y1="130" x2="388" y2="130" stroke="#B8D9CC" />
      <rect x="64" y="186" width="324" height="26" rx="4" fill="#FFFBEB" stroke="#F3C89A" />
      <rect x="64" y="216" width="324" height="26" rx="4" fill="#ECFDF3" stroke="#B8D9CC" />
      <text x="66" y="118" font-size="14" font-weight="700" fill="#14533C">案例 A：中间跳控制面限速 (虚惊一场)</text>
      <text x="72" y="152" font-size="12" fill="#37433D">Hop 1 网关        Loss: 0.0%   Avg: 1ms</text>
      <text x="72" y="176" font-size="12" fill="#37433D">Hop 2 宽带汇接    Loss: 0.0%   Avg: 6ms</text>
      <text x="72" y="203" font-size="12" font-weight="700" fill="#B45309">Hop 3 核心路由器  Loss: 60%    Avg: 12ms</text>
      <text x="72" y="233" font-size="12" font-weight="700" fill="#14533C">Hop 4 落地节点    Loss: 0.0%   Avg: 24ms</text>
      <text x="66" y="276" font-size="12" fill="#14533C">结论：后续跳 0% 丢包，证明线路极其健康</text>
      <rect x="436" y="88" width="356" height="224" rx="8" fill="#FEF2F2" stroke="#B91C1C" stroke-width="1.5" />
      <line x1="452" y1="130" x2="776" y2="130" stroke="#E5B4B4" />
      <rect x="452" y="186" width="324" height="26" rx="4" fill="#FEE2E2" stroke="#FCA5A5" />
      <rect x="452" y="216" width="324" height="26" rx="4" fill="#FEE2E2" stroke="#B91C1C" />
      <text x="454" y="118" font-size="14" font-weight="700" fill="#B91C1C">案例 B：真跨境互联点拥塞 (故障延续到底)</text>
      <text x="460" y="152" font-size="12" fill="#37433D">Hop 1 网关        Loss: 0.0%   Avg: 1ms</text>
      <text x="460" y="176" font-size="12" fill="#37433D">Hop 2 宽带汇接    Loss: 0.0%   Avg: 6ms</text>
      <text x="460" y="203" font-size="12" font-weight="700" fill="#B91C1C">Hop 3 跨境出口    Loss: 12.5%  Avg: 145ms</text>
      <text x="460" y="233" font-size="12" font-weight="700" fill="#B91C1C">Hop 4 落地终点    Loss: 13.0%  Avg: 152ms</text>
      <text x="454" y="276" font-size="12" fill="#B91C1C">结论：丢包一直透传到终点 → 真丢包拥塞</text>
      <circle cx="226" cy="312" r="5" fill="#14533C" />
      <circle cx="614" cy="312" r="5" fill="#B91C1C" />
      <text x="48" y="362" font-size="12" fill="#5E6B64">实操建议：看排障报告先盯「最后一跳 Loss% 与延迟 StdDev 抖动」，不要被中间核心网路由器的假丢包误导</text>
    `,
  },
  {
    id: 'TK-SVG-21',
    shelf: 'C4',
    title: 'OpenWrt firewall4 (nftables) 流量打标与 TProxy 透明拦截环',
    structureType: 'Linux netfilter 钩子路径',
    articleId: 'TK-135',
    summary: '解析 fw4 时代包标记 fwmark 与本地策略路由表联动。',
    viewBoxW: 840,
    viewBoxH: 420,
    ariaTitle: 'OpenWrt fw4 nftables TProxy 包标记与策略路由防回环链路图',
    ariaDesc: '说明数据包从 LAN 端进入 fw4 PREROUTING 经 bypass 豁免与 fwmark 打标后重定向至 TProxy 端口，核心出站附带免标记防止自环',
    bodySvg: `
      <rect x="0" y="0" width="840" height="420" rx="10" fill="#FBF9F5" />
      <rect x="24" y="20" width="792" height="380" rx="8" fill="#FFFFFF" stroke="#DFD9CD" />
      <text x="44" y="52" font-size="16" font-weight="700" fill="#1A211D">TK-SVG-21 · OpenWrt firewall4 (nftables) TProxy 打标与策略路由闭环</text>
      <rect x="44" y="114" width="128" height="72" rx="6" fill="#F2EFE8" stroke="#8C7E65" />
      <text x="108" y="146" font-size="13" font-weight="700" text-anchor="middle" fill="#1A211D">LAN 终端设备</text>
      <text x="108" y="168" font-size="11" text-anchor="middle" fill="#48544D">SYN TCP/UDP 流量</text>
      <rect x="220" y="94" width="186" height="114" rx="8" fill="#FDF3E7" stroke="#C86D1A" stroke-width="1.5" />
      <text x="313" y="122" font-size="13" font-weight="700" text-anchor="middle" fill="#9A4F0C">nftables PREROUTING</text>
      <text x="313" y="148" font-size="12" text-anchor="middle" fill="#37433D">1. 跳过 RFC1918/CN</text>
      <text x="313" y="172" font-size="12" text-anchor="middle" fill="#37433D">2. 打标 fwmark 0x1</text>
      <text x="313" y="194" font-size="12" text-anchor="middle" fill="#9A4F0C">3. tproxy to :7893</text>
      <rect x="454" y="94" width="166" height="114" rx="8" fill="#EAF4F0" stroke="#14533C" stroke-width="2" />
      <text x="537" y="124" font-size="13" font-weight="700" text-anchor="middle" fill="#14533C">ip rule 策略表 100</text>
      <text x="537" y="152" font-size="12" text-anchor="middle" fill="#37433D">lookup local lo</text>
      <text x="537" y="176" font-size="12" text-anchor="middle" fill="#14533C">无改包透明送核心</text>
      <rect x="668" y="114" width="128" height="72" rx="6" fill="#14533C" />
      <text x="732" y="146" font-size="13" font-weight="700" text-anchor="middle" fill="#FFFFFF">Mihomo / sing-box</text>
      <text x="732" y="168" font-size="11" text-anchor="middle" fill="#E6F4EE">规则裁决与转发</text>
      <line x1="172" y1="150" x2="220" y2="150" stroke="#8C7E65" stroke-width="2" />
      <line x1="406" y1="150" x2="454" y2="150" stroke="#C86D1A" stroke-width="2" />
      <line x1="620" y1="150" x2="668" y2="150" stroke="#14533C" stroke-width="2.5" />
      <rect x="220" y="254" width="576" height="90" rx="8" fill="#F4EFE6" stroke="#14533C" stroke-dasharray="4 3" />
      <text x="240" y="284" font-size="13" font-weight="700" fill="#14533C">防死环回闭门键：核心自己发出的外网加密流必须带 routing-mark (如 0xff / uid 排除)</text>
      <text x="240" y="310" font-size="12" fill="#37433D">OUTPUT 链识别该排除标记后立刻 return 放行走物理 WAN 出口 → 严防自己拦截自己瘫痪全网</text>
      <line x1="732" y1="186" x2="732" y2="254" stroke="#B42318" stroke-width="2" stroke-dasharray="5 3" />
      <text x="44" y="378" font-size="12" fill="#5E6B64">注意：OpenWrt 22+ 全面弃用 legacy iptables，统一改用 nft list ruleset 审计真实拦截规则</text>
    `,
  },
  {
    id: 'TK-SVG-22',
    shelf: 'C4',
    title: '单臂旁路由 DHCP 指定网关与 LAN 口非对称回程防环流向',
    structureType: '局域网二层交换与网关拓扑',
    articleId: 'TK-140',
    summary: '展示旁路由防环路与禁用硬件加速冲突点。',
    viewBoxW: 840,
    viewBoxH: 410,
    ariaTitle: '单臂旁路由非对称转发防环流向与硬件加速关闭节点图',
    ariaDesc: '对比主路由拨号发 Wi-Fi 并将旁路由接在 LAN 口、通过 DHCP 指定旁路由为默认网关的去程与直连回程交换链路',
    bodySvg: `
      <rect x="0" y="0" width="840" height="410" rx="10" fill="#FBF9F5" />
      <rect x="24" y="20" width="792" height="370" rx="8" fill="#FFFFFF" stroke="#DFD9CD" />
      <text x="44" y="52" font-size="16" font-weight="700" fill="#1A211D">TK-SVG-22 · 单臂旁路由 (LAN 口串联) 去回程路径与防丢包设置</text>
      <rect x="52" y="122" width="166" height="82" rx="8" fill="#F2EFE8" stroke="#8C7E65" />
      <text x="135" y="154" font-size="13" font-weight="700" text-anchor="middle" fill="#1A211D">电脑 / 手机终端</text>
      <text x="135" y="178" font-size="11" text-anchor="middle" fill="#48544D">GW: 192.168.1.2 (旁)</text>
      <rect x="336" y="92" width="168" height="86" rx="8" fill="#EAF4F0" stroke="#14533C" stroke-width="2" />
      <text x="420" y="124" font-size="13" font-weight="700" text-anchor="middle" fill="#14533C">旁路由 (单臂 LAN)</text>
      <text x="420" y="148" font-size="11" text-anchor="middle" fill="#37433D">192.168.1.2 · 仅启用 LAN</text>
      <text x="420" y="166" font-size="11" text-anchor="middle" fill="#14533C">GW 指向 .1 · 禁用 DHCP</text>
      <rect x="336" y="232" width="168" height="86" rx="8" fill="#FDF3E7" stroke="#C86D1A" stroke-width="2" />
      <text x="420" y="264" font-size="13" font-weight="700" text-anchor="middle" fill="#9A4F0C">主路由 (PPPoE 拨号)</text>
      <text x="420" y="288" font-size="11" text-anchor="middle" fill="#37433D">192.168.1.1 · 发射 Wi-Fi</text>
      <text x="420" y="306" font-size="11" text-anchor="middle" fill="#9A4F0C">DHCP 推送网关=.2 / DNS=.2</text>
      <rect x="616" y="162" width="172" height="82" rx="8" fill="#14533C" />
      <text x="702" y="196" font-size="13" font-weight="700" text-anchor="middle" fill="#FFFFFF">公网光猫 / 外网出口</text>
      <text x="702" y="218" font-size="11" text-anchor="middle" fill="#E6F4EE">加密代理与国内直连分流</text>
      <line x1="218" y1="150" x2="336" y2="135" stroke="#14533C" stroke-width="2.5" />
      <line x1="420" y1="178" x2="420" y2="232" stroke="#C86D1A" stroke-width="2" />
      <line x1="504" y1="274" x2="616" y2="218" stroke="#C86D1A" stroke-width="2" />
      <line x1="616" y1="186" x2="218" y2="180" stroke="#8C7E65" stroke-width="1.5" stroke-dasharray="5 4" />
      <text x="44" y="366" font-size="12" fill="#B42318">排雷要点：非对称路径下旁路由开 SNAT(动态伪装) 防跨路由状态表错乱，并务必关闭冲突的 Flow Offload</text>
    `,
  },
  {
    id: 'TK-SVG-23',
    shelf: 'C4',
    title: 'OpenWrt mwan3 双宽带叠加 + 双机场 fallback 异构高可用容灾',
    structureType: '双 WAN 故障切换决策树',
    articleId: 'TK-142',
    summary: '保证主宽带或主机场任一失效时的平滑切换。',
    viewBoxW: 840,
    viewBoxH: 410,
    ariaTitle: 'OpenWrt mwan3 双宽带切换叠加上游双机场 Fallback 高可用决策架构',
    ariaDesc: '表现底层主备双 WAN 线路故障检测与上层主备两家机场异构灾备组协同确保全天候生产无感连续性',
    bodySvg: `
      <rect x="0" y="0" width="840" height="410" rx="10" fill="#FBF9F5" />
      <rect x="24" y="20" width="792" height="370" rx="8" fill="#FFFFFF" stroke="#DFD9CD" />
      <text x="44" y="52" font-size="16" font-weight="700" fill="#1A211D">TK-SVG-23 · mwan3 双 WAN 冗余 + 上游异构双机场 High Availability</text>
      <rect x="44" y="138" width="160" height="106" rx="8" fill="#F2EFE8" stroke="#8C7E65" />
      <text x="124" y="176" font-size="13" font-weight="700" text-anchor="middle" fill="#1A211D">全屋工作流接入</text>
      <text x="124" y="202" font-size="11" text-anchor="middle" fill="#37433D">CI / AI IDE / NAS</text>
      <rect x="262" y="90" width="246" height="88" rx="8" fill="#EAF4F0" stroke="#14533C" stroke-width="2" />
      <text x="385" y="120" font-size="13" font-weight="700" text-anchor="middle" fill="#14533C">逻辑层：机场策略故障组</text>
      <text x="385" y="144" font-size="12" text-anchor="middle" fill="#37433D">主：#1 环球梯 ↔ 备：#7 闪跃</text>
      <text x="385" y="164" font-size="11" text-anchor="middle" fill="#14533C">Fallback 自动探测切流 (15s)</text>
      <rect x="262" y="212" width="246" height="92" rx="8" fill="#FDF3E7" stroke="#C86D1A" stroke-width="2" />
      <text x="385" y="242" font-size="13" font-weight="700" text-anchor="middle" fill="#9A4F0C">物理层：mwan3 双路检测</text>
      <text x="385" y="266" font-size="12" text-anchor="middle" fill="#37433D">主 WAN 电信 + 备 WAN 联通/5G</text>
      <text x="385" y="286" font-size="11" text-anchor="middle" fill="#9A4F0C">主断光纤时 10s 切入备用物理链路</text>
      <rect x="576" y="96" width="212" height="76" rx="6" fill="#14533C" />
      <text x="682" y="128" font-size="13" font-weight="700" text-anchor="middle" fill="#FFFFFF">目标海外研发站点</text>
      <text x="682" y="150" font-size="11" text-anchor="middle" fill="#E6F4EE">单线断网仍不断连</text>
      <rect x="576" y="220" width="212" height="76" rx="6" fill="#48544D" />
      <text x="682" y="252" font-size="13" font-weight="700" text-anchor="middle" fill="#FFFFFF">境内办公直连服务</text>
      <text x="682" y="274" font-size="11" text-anchor="middle" fill="#E6F4EE">mwan3 sticky 保银行稳定</text>
      <line x1="204" y1="168" x2="262" y2="134" stroke="#14533C" stroke-width="2" />
      <line x1="204" y1="212" x2="262" y2="254" stroke="#C86D1A" stroke-width="2" />
      <line x1="508" y1="134" x2="576" y2="134" stroke="#14533C" stroke-width="2" />
      <line x1="508" y1="258" x2="576" y2="258" stroke="#48544D" stroke-width="2" />
      <text x="44" y="356" font-size="12" fill="#5E6B64">最佳实践：主备两条宽带分别绑定不同节点组，同时开启 Sticky 连接黏着以免 HTTPS 网银会话频繁跳 IP</text>
    `,
  },
  {
    id: 'TK-SVG-24',
    shelf: 'C4',
    title: 'PVE LXC 容器直通 /dev/net/tun 权限映射与桥接网口安全边界',
    structureType: '宿主机-容器设备映射架构',
    articleId: 'TK-143',
    summary: '非特权容器运行虚拟网卡必需的 cgroup2 设备放行模型。',
    viewBoxW: 840,
    viewBoxH: 405,
    ariaTitle: 'Proxmox VE 非特权 LXC 容器 cgroup2 直通 tun 设备节点与网桥安全边界图',
    ariaDesc: '说明 Proxmox VE 8+ 宿主机通过 lxc.cgroup2.devices.allow 与 mount.entry 将 /dev/net/tun 安全透传给非特权 OpenWrt LXC 容器',
    bodySvg: `
      <rect x="0" y="0" width="840" height="405" rx="10" fill="#FBF9F5" />
      <rect x="24" y="20" width="792" height="365" rx="8" fill="#FFFFFF" stroke="#DFD9CD" />
      <text x="44" y="52" font-size="16" font-weight="700" fill="#1A211D">TK-SVG-24 · PVE 非特权 LXC 容器直通 /dev/net/tun (cgroup2) 安全配置</text>
      <rect x="48" y="88" width="256" height="224" rx="8" fill="#F2EFE8" stroke="#8C7E65" stroke-width="1.5" />
      <text x="68" y="118" font-size="14" font-weight="700" fill="#1A211D">PVE Linux 宿主机内核</text>
      <rect x="68" y="138" width="216" height="62" rx="5" fill="#FFFFFF" stroke="#DFD9CD" />
      <text x="80" y="162" font-size="12" font-weight="700" fill="#14533C">物理字符设备节点 c 10:200</text>
      <text x="80" y="184" font-size="11" fill="#48544D">/dev/net/tun (主设备号 10:200)</text>
      <rect x="68" y="218" width="216" height="72" rx="5" fill="#FFFFFF" stroke="#DFD9CD" />
      <text x="80" y="244" font-size="12" font-weight="700" fill="#1A211D">虚拟网桥 vmbr0 / vmbr1</text>
      <text x="80" y="266" font-size="11" fill="#48544D">二层桥接宿主机物理网卡</text>
      <rect x="356" y="122" width="170" height="156" rx="8" fill="#FDF3E7" stroke="#C86D1A" stroke-width="2" />
      <text x="441" y="154" font-size="13" font-weight="700" text-anchor="middle" fill="#9A4F0C">10x.conf 授权挂载</text>
      <text x="441" y="184" font-size="11" text-anchor="middle" fill="#37433D">lxc.cgroup2.devices.</text>
      <text x="441" y="202" font-size="11" text-anchor="middle" fill="#14533C">allow: c 10:200 rwm</text>
      <text x="441" y="232" font-size="11" text-anchor="middle" fill="#37433D">mount.entry: dev/net/tun</text>
      <text x="441" y="252" font-size="11" text-anchor="middle" fill="#9A4F0C">chown 100000:100000</text>
      <rect x="578" y="88" width="214" height="224" rx="8" fill="#EAF4F0" stroke="#14533C" stroke-width="2" />
      <text x="598" y="118" font-size="14" font-weight="700" fill="#14533C">非特权 OpenWrt LXC</text>
      <text x="598" y="148" font-size="12" fill="#37433D">• 共享宿主机高性能内核</text>
      <text x="598" y="174" font-size="12" fill="#37433D">• TUN 代理不再报权限拒</text>
      <text x="598" y="200" font-size="12" fill="#37433D">• UID 映射隔离宿主机根</text>
      <text x="598" y="246" font-size="12" font-weight="700" fill="#14533C">✓ 内存开销仅约 ~60MB</text>
      <text x="598" y="274" font-size="11" fill="#5E6B64">不可混用旧版 cgroup v1 语法</text>
      <line x1="284" y1="168" x2="356" y2="188" stroke="#C86D1A" stroke-width="2" />
      <line x1="526" y1="200" x2="578" y2="200" stroke="#14533C" stroke-width="2.5" />
      <text x="48" y="356" font-size="12" fill="#5E6B64">升级提醒：宿主机升级内核小版本后，应执行 systemctl restart pve-container@ID 检查 tun 设备挂载正常</text>
    `,
  },
];
