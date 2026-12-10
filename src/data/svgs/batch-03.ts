import type { SvgDiagramSpec } from '@/types/core';

export const SVG_BATCH_03: SvgDiagramSpec[] = [
  {
    id: 'TK-SVG-25',
    shelf: 'C5',
    title: 'Fake-IP (198.18.0.0/16) 零往返解析 vs Redir-Host 二次连接对比',
    structureType: '双模式 DNS 解析时序对比',
    articleId: 'TK-169',
    summary: '量化 Fake-IP 省去本地阻塞解析的毫秒优势及兼容限制。',
    viewBoxW: 840,
    viewBoxH: 410,
    ariaTitle: 'Fake-IP 零等待解析与 Redir-Host 传统阻塞解析往返时序对照',
    ariaDesc: '对比 Redir-Host 需先阻塞查询本地 DoH 获得真 IP 再发起代理解析，与 Fake-IP 瞬时分配假 IP 并将真实域名交给远端落地解析',
    bodySvg: `
      <rect x="0" y="0" width="840" height="410" rx="10" fill="#FBF9F5" />
      <rect x="24" y="20" width="792" height="370" rx="8" fill="#FFFFFF" stroke="#DFD9CD" />
      <text x="44" y="52" font-size="16" font-weight="700" fill="#1A211D">TK-SVG-25 · Fake-IP (198.18.0.0/16) 零往返解析 vs Redir-Host 二次连接</text>
      <rect x="44" y="88" width="752" height="114" rx="8" fill="#FDF3E7" stroke="#C86D1A" stroke-width="1.5" />
      <text x="64" y="116" font-size="13" font-weight="700" fill="#9A4F0C">模式 A：Redir-Host（需先完成本地 DNS 查询，再建立代理隧道）</text>
      <rect x="64" y="136" width="174" height="46" rx="5" fill="#FFFFFF" stroke="#C86D1A" />
      <text x="151" y="164" font-size="12" text-anchor="middle" fill="#37433D">1. 浏览器查 api.x.com</text>
      <rect x="272" y="136" width="218" height="46" rx="5" fill="#FEE2E2" stroke="#B91C1C" />
      <text x="381" y="164" font-size="12" text-anchor="middle" fill="#B91C1C">2. 阻塞等本地 DoH (~40ms)</text>
      <rect x="524" y="136" width="250" height="46" rx="5" fill="#FFFFFF" stroke="#C86D1A" />
      <text x="649" y="164" font-size="12" text-anchor="middle" fill="#37433D">3. 拿真 IP 后再经代理连接</text>
      <line x1="238" y1="159" x2="272" y2="159" stroke="#C86D1A" stroke-width="2" />
      <line x1="490" y1="159" x2="524" y2="159" stroke="#C86D1A" stroke-width="2" />
      <rect x="44" y="220" width="752" height="118" rx="8" fill="#EAF4F0" stroke="#14533C" stroke-width="2" />
      <text x="64" y="248" font-size="13" font-weight="700" fill="#14533C">模式 B：Fake-IP（内存瞬间返回假 IP，零 RTT 启动并由远端节点落地解析）</text>
      <rect x="64" y="268" width="206" height="48" rx="5" fill="#14533C" />
      <text x="167" y="297" font-size="12" text-anchor="middle" fill="#FFFFFF">1. 0.1ms 回 198.18.0.12</text>
      <rect x="304" y="268" width="224" height="48" rx="5" fill="#FFFFFF" stroke="#14533C" />
      <text x="416" y="297" font-size="12" text-anchor="middle" fill="#14533D">2. 还原真实域名走代理</text>
      <rect x="562" y="268" width="212" height="48" rx="5" fill="#FFFFFF" stroke="#14533C" />
      <text x="668" y="297" font-size="12" text-anchor="middle" fill="#14533D">3. 落地就近解析直达目标</text>
      <line x1="270" y1="292" x2="304" y2="292" stroke="#14533C" stroke-width="2" />
      <line x1="528" y1="292" x2="562" y2="292" stroke="#14533C" stroke-width="2" />
      <text x="44" y="368" font-size="12" fill="#5E6B64">注意：国内直连应用/NAS 私网域名须加进 fake-ip-filter 跳过假 IP 注入</text>
    `,
  },
  {
    id: 'TK-SVG-26',
    shelf: 'C5',
    title: 'nameserver / fallback / proxy-server-nameserver 三域防死锁路由',
    structureType: '三级 DNS 分流决策树',
    articleId: 'TK-171',
    summary: '彻底打破节点域名解析先连代理的鸡生蛋死锁环。',
    viewBoxW: 840,
    viewBoxH: 380,
    ariaTitle: 'DNS三域防死锁解析路由模型',
    ariaDesc: '区分default-nameserver、proxy-server-nameserver与nameserver的解析链路避免鸡生蛋死锁',
    bodySvg: `
      <rect x="0" y="0" width="840" height="380" rx="10" fill="#FBF9F5" />
      <rect x="24" y="20" width="792" height="340" rx="8" fill="#FFFFFF" stroke="#DFD9CD" />
      <text x="44" y="52" font-size="16" font-weight="700" fill="#1A211D">TK-SVG-26 · Mihomo DNS 三域分工防死锁拓扑</text>
      <rect x="48" y="102" width="224" height="184" rx="8" fill="#FDF3E7" stroke="#C86D1A" stroke-width="2" />
      <line x1="64" y1="146" x2="256" y2="146" stroke="#F3C89A" />
      <text x="64" y="134" font-size="13" font-weight="700" fill="#9A4F0C">1. default-nameserver</text>
      <text x="64" y="170" font-size="12" fill="#37433D">纯 IP 直连 (223.5.5.5)</text>
      <text x="64" y="196" font-size="12" fill="#37433D">只解 DoH 域名本身</text>
      <text x="64" y="222" font-size="12" fill="#5E6B64">Bootstrap 引导解析</text>
      <line x1="272" y1="194" x2="308" y2="194" stroke="#14533C" stroke-width="2" stroke-dasharray="4 3" />
      <rect x="308" y="102" width="224" height="184" rx="8" fill="#EAF4F0" stroke="#14533C" stroke-width="2" />
      <line x1="324" y1="146" x2="516" y2="146" stroke="#B8D9CC" />
      <text x="324" y="134" font-size="13" font-weight="700" fill="#14533C">2. proxy-server-nameserver</text>
      <text x="324" y="170" font-size="12" fill="#37433D">直连快查机场节点域名</text>
      <text x="324" y="196" font-size="12" fill="#37433D">不经过尚未建立的代理</text>
      <text x="324" y="222" font-size="12" fill="#14533C">彻底打破鸡生蛋死锁</text>
      <line x1="532" y1="194" x2="568" y2="194" stroke="#1A211D" stroke-width="2" stroke-dasharray="4 3" />
      <rect x="568" y="102" width="224" height="184" rx="8" fill="#F2EFE8" stroke="#1A211D" stroke-width="1.5" />
      <line x1="584" y1="146" x2="776" y2="146" stroke="#DFD9CD" />
      <text x="584" y="134" font-size="13" font-weight="700" fill="#1A211D">3. nameserver / policy</text>
      <text x="584" y="170" font-size="12" fill="#37433D">国内域名走国内加密 DNS</text>
      <text x="584" y="196" font-size="12" fill="#37433D">境外域名由代理远端解析</text>
      <text x="584" y="222" font-size="12" fill="#5E6B64">防止污染与 CDN 绕远</text>
      <text x="48" y="330" font-size="12" fill="#5E6B64">注：仅当节点配置域名而非纯 IP 时，第 2 域配置对冷启动连通性具有决定作用</text>
    `,
  },
  {
    id: 'TK-SVG-27',
    shelf: 'C5',
    title: 'IPv6 双栈泄露机理：仅代理 IPv4 时系统直连 AAAA 暴露真实源 IP',
    structureType: '双栈流量泄漏路径警示图',
    articleId: 'TK-176',
    summary: '演示 RFC 6724 IPv6 优先策略下未防护 AAAA 记录的直连泄漏。',
    viewBoxW: 840,
    viewBoxH: 410,
    ariaTitle: 'IPv6 双栈环境仅接管 IPv4 导致真实公网 IPv6 直连泄漏路径警告图',
    ariaDesc: '说明家宽带分配公网 IPv6 后，如代理客户端未开启 ipv6 或 TUN 仅接管 inet4，应用按 RFC 6724 优先直连 AAAA 暴露物理源地址',
    bodySvg: `
      <rect x="0" y="0" width="840" height="410" rx="10" fill="#FBF9F5" />
      <rect x="24" y="20" width="792" height="370" rx="8" fill="#FFFFFF" stroke="#DFD9CD" />
      <text x="44" y="52" font-size="16" font-weight="700" fill="#1A211D">TK-SVG-27 · 双栈环境下仅接管 IPv4 引发的 IPv6 (AAAA) 旁路泄漏警示</text>
      <rect x="44" y="132" width="176" height="122" rx="8" fill="#F2EFE8" stroke="#8C7E65" />
      <text x="132" y="168" font-size="13" font-weight="700" text-anchor="middle" fill="#1A211D">浏览器 / 双栈应用</text>
      <text x="132" y="196" font-size="11" text-anchor="middle" fill="#37433D">RFC 6724 策略：</text>
      <text x="132" y="218" font-size="11" text-anchor="middle" fill="#9A4F0C">原生 IPv6 优先级 &gt; IPv4</text>
      <rect x="292" y="88" width="248" height="88" rx="8" fill="#EAF4F0" stroke="#14533C" stroke-width="2" />
      <text x="416" y="118" font-size="13" font-weight="700" text-anchor="middle" fill="#14533C">通道 1：A 记录 (IPv4 走代理)</text>
      <text x="416" y="144" font-size="12" text-anchor="middle" fill="#37433D">被代理核心成功接管加密出海</text>
      <rect x="292" y="208" width="248" height="104" rx="8" fill="#FEF2F2" stroke="#B91C1C" stroke-width="2" />
      <text x="416" y="238" font-size="13" font-weight="700" text-anchor="middle" fill="#B91C1C">通道 2：AAAA (直连逃逸路径)</text>
      <text x="416" y="264" font-size="12" text-anchor="middle" fill="#B91C1C">代理核仅设 ipv6: false 没拦截路由</text>
      <text x="416" y="288" font-size="11" text-anchor="middle" fill="#37433D">直出宽带网卡 → 对方看见真家宽 IP</text>
      <rect x="606" y="102" width="186" height="64" rx="6" fill="#14533C" />
      <text x="699" y="139" font-size="12" font-weight="700" text-anchor="middle" fill="#FFFFFF">目标站看见机场落地 IP</text>
      <rect x="606" y="226" width="186" height="68" rx="6" fill="#B91C1C" />
      <text x="699" y="258" font-size="12" font-weight="700" text-anchor="middle" fill="#FFFFFF">双栈测漏站直显家宽 IPv6</text>
      <line x1="220" y1="170" x2="292" y2="132" stroke="#14533C" stroke-width="2" />
      <line x1="220" y1="214" x2="292" y2="254" stroke="#B91C1C" stroke-width="2.5" stroke-dasharray="5 3" />
      <line x1="540" y1="132" x2="606" y2="132" stroke="#14533C" stroke-width="2" />
      <line x1="540" y1="260" x2="606" y2="260" stroke="#B91C1C" stroke-width="2.5" stroke-dasharray="5 3" />
      <text x="44" y="362" font-size="12" fill="#14533C">防漏铁律：要么 TUN 同时接管 inet6 与节点双栈，要么明确屏蔽/截断未代理 AAAA 响应并关闭泄漏网卡 IPv6</text>
    `,
  },
  {
    id: 'TK-SVG-28',
    shelf: 'C5',
    title: 'WebRTC STUN/TURN 穿透本地代理泄露真实 IP 链路与防护开关',
    structureType: '浏览器 ICE 候选地址收集',
    articleId: 'TK-178',
    summary: '对比普通代理下 UDP STUN 探测与禁用非代理 UDP 后表现。',
    viewBoxW: 840,
    viewBoxH: 410,
    ariaTitle: '浏览器 WebRTC STUN ICE 穿透传统 HTTP 代理泄露内网与真实公网 IP 图解',
    ariaDesc: '说明仅开浏览器 7890 HTTP 代理时 WebRTC 仍通过底层 UDP 向外部 STUN 服务器打洞收集真实公网与局域网 IP 的防范机制',
    bodySvg: `
      <rect x="0" y="0" width="840" height="410" rx="10" fill="#FBF9F5" />
      <rect x="24" y="20" width="792" height="370" rx="8" fill="#FFFFFF" stroke="#DFD9CD" />
      <text x="44" y="52" font-size="16" font-weight="700" fill="#1A211D">TK-SVG-28 · WebRTC STUN/ICE 穿透传统 HTTP 系统代理泄露与防护路径</text>
      <rect x="48" y="96" width="212" height="206" rx="8" fill="#F2EFE8" stroke="#8C7E65" />
      <text x="154" y="128" font-size="14" font-weight="700" text-anchor="middle" fill="#1A211D">浏览器网页 JS 调用</text>
      <text x="154" y="158" font-size="12" text-anchor="middle" fill="#37433D">RTCPeerConnection</text>
      <text x="154" y="182" font-size="12" text-anchor="middle" fill="#37433D">gather ICE candidates</text>
      <rect x="68" y="210" width="172" height="68" rx="6" fill="#FFFFFF" stroke="#DFD9CD" />
      <text x="154" y="236" font-size="11" text-anchor="middle" fill="#48544D">HTTP/HTTPS 走 7890</text>
      <text x="154" y="260" font-size="11" text-anchor="middle" fill="#B91C1C">但 STUN 发往 UDP 3478</text>
      <rect x="316" y="96" width="224" height="92" rx="8" fill="#FEF2F2" stroke="#B91C1C" stroke-width="2" />
      <text x="428" y="126" font-size="13" font-weight="700" text-anchor="middle" fill="#B91C1C">未防护：直出物理网卡 UDP</text>
      <text x="428" y="152" font-size="12" text-anchor="middle" fill="#37433D">绕过浏览器 HTTP 代理，暴露真实</text>
      <text x="428" y="172" font-size="12" text-anchor="middle" fill="#B91C1C">公网 IP (srflx) + 本地网卡地址</text>
      <rect x="316" y="210" width="224" height="92" rx="8" fill="#EAF4F0" stroke="#14533C" stroke-width="2" />
      <text x="428" y="240" font-size="13" font-weight="700" text-anchor="middle" fill="#14533C">已防护：Disable Non-Proxied</text>
      <text x="428" y="266" font-size="12" text-anchor="middle" fill="#37433D">Chrome Policy 禁用非代理 UDP</text>
      <text x="428" y="286" font-size="12" text-anchor="middle" fill="#14533D">或经 TUN 且开启远端 UDP 转发</text>
      <rect x="598" y="114" width="190" height="64" rx="6" fill="#B91C1C" />
      <text x="693" y="151" font-size="12" font-weight="700" text-anchor="middle" fill="#FFFFFF">STUN 返回真实宽带 IP</text>
      <rect x="598" y="224" width="190" height="64" rx="6" fill="#14533C" />
      <text x="693" y="261" font-size="12" font-weight="700" text-anchor="middle" fill="#FFFFFF">仅显示代理出口或 mDNS</text>
      <line x1="260" y1="150" x2="316" y2="142" stroke="#B91C1C" stroke-width="2" stroke-dasharray="5 3" />
      <line x1="260" y1="246" x2="316" y2="256" stroke="#14533C" stroke-width="2" />
      <line x1="540" y1="142" x2="598" y2="142" stroke="#B91C1C" stroke-width="2" stroke-dasharray="5 3" />
      <line x1="540" y1="256" x2="598" y2="256" stroke="#14533C" stroke-width="2" />
      <text x="48" y="356" font-size="12" fill="#5E6B64">注意：完全屏蔽所有 WebRTC 会令部分会议软件失声；推荐使用 disable_non_proxied_udp 保会议兼防泄</text>
    `,
  },
  {
    id: 'TK-SVG-29',
    shelf: 'C5',
    title: '开源客户端安装包 SHA-256 签名核验与假冒站点钓鱼链路拦截',
    structureType: '供应链安全核验四步流程',
    articleId: 'TK-180',
    summary: '从 GitHub Release 到本地哈希比对的完整验真防线。',
    viewBoxW: 840,
    viewBoxH: 400,
    ariaTitle: '开源客户端供应链防钓鱼下载与本地 SHA-256 指纹验真四步闸门流程',
    ariaDesc: '对比百度/SEO 广告假冒官网投毒安装包危害，及从官方 GitHub Release 获取安装包并核对 sha256sum 的四步防线',
    bodySvg: `
      <rect x="0" y="0" width="840" height="400" rx="10" fill="#FBF9F5" />
      <rect x="24" y="20" width="792" height="360" rx="8" fill="#FFFFFF" stroke="#DFD9CD" />
      <text x="44" y="52" font-size="16" font-weight="700" fill="#1A211D">TK-SVG-29 · 开源客户端四步验真门禁与仿冒站点投毒拦截</text>
      <rect x="48" y="96" width="166" height="148" rx="8" fill="#EAF4F0" stroke="#14533C" stroke-width="1.5" />
      <text x="131" y="128" font-size="13" font-weight="700" text-anchor="middle" fill="#14533C">1. 锚定权威源</text>
      <text x="131" y="156" font-size="11" text-anchor="middle" fill="#37433D">只进项目官方 GitHub</text>
      <text x="131" y="178" font-size="11" text-anchor="middle" fill="#37433D">核对 Star / Releases</text>
      <text x="131" y="202" font-size="11" text-anchor="middle" fill="#B91C1C">拒绝搜索页首条广告站</text>
      <rect x="242" y="96" width="166" height="148" rx="8" fill="#FDF3E7" stroke="#C86D1A" stroke-width="1.5" />
      <text x="325" y="128" font-size="13" font-weight="700" text-anchor="middle" fill="#9A4F0C">2. 同步取清单</text>
      <text x="325" y="156" font-size="11" text-anchor="middle" fill="#37433D">下载二进制包同时记录</text>
      <text x="325" y="178" font-size="11" text-anchor="middle" fill="#37433D">sha256sums.txt 或</text>
      <text x="325" y="202" font-size="11" text-anchor="middle" fill="#9A4F0C">Release 页官方指纹</text>
      <rect x="436" y="96" width="166" height="148" rx="8" fill="#F2EFE8" stroke="#14533C" stroke-width="1.5" />
      <text x="519" y="128" font-size="13" font-weight="700" text-anchor="middle" fill="#1A211D">3. 本地计算校验</text>
      <text x="519" y="156" font-size="11" text-anchor="middle" fill="#37433D">Win: Get-FileHash</text>
      <text x="519" y="178" font-size="11" text-anchor="middle" fill="#37433D">Mac/Linux: shasum</text>
      <text x="519" y="202" font-size="11" text-anchor="middle" fill="#14533C">64 位十六进制逐字对比</text>
      <rect x="630" y="96" width="162" height="148" rx="8" fill="#14533C" />
      <text x="711" y="128" font-size="13" font-weight="700" text-anchor="middle" fill="#FFFFFF">4. 安全安装放行</text>
      <text x="711" y="156" font-size="11" text-anchor="middle" fill="#E6F4EE">完全一致后才可解压运行</text>
      <text x="711" y="178" font-size="11" text-anchor="middle" fill="#E6F4EE">任意 1 位偏差立刻销毁</text>
      <text x="711" y="202" font-size="11" text-anchor="middle" fill="#E6F4EE">并排查是否劫持下载器</text>
      <line x1="214" y1="170" x2="242" y2="170" stroke="#14533C" stroke-width="2" />
      <line x1="408" y1="170" x2="436" y2="170" stroke="#C86D1A" stroke-width="2" />
      <line x1="602" y1="170" x2="630" y2="170" stroke="#14533C" stroke-width="2" />
      <rect x="48" y="274" width="744" height="58" rx="6" fill="#FEF2F2" stroke="#E5B4B4" />
      <text x="68" y="300" font-size="12" font-weight="700" fill="#B91C1C">高危警告：极度警惕各类带“破解版/中文精简整合版/内置免费节点”非官方打包 exe/dmg 携带远控木马</text>
      <text x="68" y="320" font-size="12" fill="#37433D">PowerShell 极速验证命令：Get-FileHash .\installer.exe -Algorithm SHA256</text>
    `,
  },
  {
    id: 'TK-SVG-30',
    shelf: 'C5',
    title: '机场订阅 URL Token 泄露后的攻击面扩散与 30 分钟应急止损闭环',
    structureType: '应急响应时间轴与处置环',
    articleId: 'TK-181',
    summary: '发现订阅意外提交至公开仓库后的紧急重置与审计流。',
    viewBoxW: 840,
    viewBoxH: 410,
    ariaTitle: '机场订阅 URL 令牌误泄露至公开仓库后 30 分钟应急止损响应时间轴',
    ariaDesc: '说明仅 git rm 无法清除 Git 历史提交中的订阅 Token，必须首先到机场面板点击重置订阅地址以立即作废旧令牌',
    bodySvg: `
      <rect x="0" y="0" width="840" height="410" rx="10" fill="#FBF9F5" />
      <rect x="24" y="20" width="792" height="370" rx="8" fill="#FFFFFF" stroke="#DFD9CD" />
      <text x="44" y="52" font-size="16" font-weight="700" fill="#1A211D">TK-SVG-30 · 订阅 URL Token 意外泄露后的 30 分钟黄金止损应急响应</text>
      <line x1="88" y1="112" x2="752" y2="112" stroke="#C86D1A" stroke-width="3" />
      <circle cx="116" cy="112" r="10" fill="#B91C1C" />
      <text x="116" y="92" font-size="12" font-weight="700" text-anchor="middle" fill="#B91C1C">T+1 min</text>
      <circle cx="316" cy="112" r="10" fill="#C86D1A" />
      <text x="316" y="92" font-size="12" font-weight="700" text-anchor="middle" fill="#9A4F0C">T+5 min</text>
      <circle cx="520" cy="112" r="10" fill="#14533C" />
      <text x="520" y="92" font-size="12" font-weight="700" text-anchor="middle" fill="#14533C">T+15 min</text>
      <circle cx="722" cy="112" r="10" fill="#14533C" />
      <text x="722" y="92" font-size="12" font-weight="700" text-anchor="middle" fill="#14533C">T+30 min</text>
      <rect x="44" y="142" width="174" height="162" rx="6" fill="#FEF2F2" stroke="#B91C1C" />
      <text x="60" y="170" font-size="13" font-weight="700" fill="#B91C1C">1. 立即作废令牌</text>
      <text x="60" y="196" font-size="11" fill="#37433D">进官网面板点击</text>
      <text x="60" y="218" font-size="11" font-weight="700" fill="#1A211D">「重置订阅地址」</text>
      <text x="60" y="242" font-size="11" fill="#37433D">兼重置连接密码/UUID</text>
      <text x="60" y="266" font-size="11" fill="#B91C1C">重于删文件动作</text>
      <rect x="234" y="142" width="174" height="162" rx="6" fill="#FDF3E7" stroke="#C86D1A" />
      <text x="250" y="170" font-size="13" font-weight="700" fill="#9A4F0C">2. 排查流量与设备</text>
      <text x="250" y="196" font-size="11" fill="#37433D">核对面板在线 IP</text>
      <text x="250" y="218" font-size="11" fill="#37433D">与最近 1 小时消耗</text>
      <text x="250" y="242" font-size="11" fill="#37433D">修改关联登录密码</text>
      <text x="250" y="266" font-size="11" fill="#9A4F0C">防多端盗用与超额</text>
      <rect x="424" y="142" width="174" height="162" rx="6" fill="#EAF4F0" stroke="#14533C" />
      <text x="440" y="170" font-size="13" font-weight="700" fill="#14533C">3. 重写清理历史</text>
      <text x="440" y="196" font-size="11" fill="#37433D">勿只提交新删改</text>
      <text x="440" y="218" font-size="11" fill="#37433D">用 git-filter-repo</text>
      <text x="440" y="242" font-size="11" fill="#37433D">抹平历史 commit 记录</text>
      <text x="440" y="266" font-size="11" fill="#14533C">并配置 .gitignore</text>
      <rect x="614" y="142" width="178" height="162" rx="6" fill="#F2EFE8" stroke="#8C7E65" />
      <text x="630" y="170" font-size="13" font-weight="700" fill="#1A211D">4. 全设备换新订阅</text>
      <text x="630" y="196" font-size="11" fill="#37433D">手机 / 电脑 / 软路由</text>
      <text x="630" y="218" font-size="11" fill="#37433D">逐端填入全新 URL</text>
      <text x="630" y="242" font-size="11" fill="#37433D">截图标明脱敏习惯</text>
      <text x="630" y="266" font-size="11" fill="#14533C">加入 pre-commit 检查</text>
      <text x="44" y="356" font-size="12" fill="#5E6B64">核心认知：公网 Git / 镜像缓存每秒在抓取历史 commit；已泄露过的 Token 视作永久作废，只可重签</text>
    `,
  },
  {
    id: 'TK-SVG-31',
    shelf: 'C6',
    title: 'Claude Code / Codex CLI / Cursor Agent 与 HTTP_PROXY / TUN 边界',
    structureType: 'CLI 运行时出站环境变量',
    articleId: 'TK-209',
    summary: '明晰 Node 24 undici、Electron 与 TUN 各自的代理生效层级。',
    viewBoxW: 840,
    viewBoxH: 410,
    ariaTitle: 'Claude Code、Codex CLI 与 Cursor Agent 底层 HTTP 客户端与代理接管层级图',
    ariaDesc: '比较桌面端 IDE 走系统代理、Node 24 fetch/undici 需显式 NODE_USE_ENV_PROXY 与全局 TUN 透明全包捕获的区别',
    bodySvg: `
      <rect x="0" y="0" width="840" height="410" rx="10" fill="#FBF9F5" />
      <rect x="24" y="20" width="792" height="370" rx="8" fill="#FFFFFF" stroke="#DFD9CD" />
      <text x="44" y="52" font-size="16" font-weight="700" fill="#1A211D">TK-SVG-31 · Claude Code / Codex CLI / Cursor 运行时出站代理生效边界</text>
      <rect x="44" y="88" width="232" height="196" rx="8" fill="#FDF3E7" stroke="#C86D1A" stroke-width="1.5" />
      <line x1="60" y1="128" x2="260" y2="128" stroke="#F3C89A" />
      <text x="64" y="118" font-size="13" font-weight="700" fill="#9A4F0C">Node.js CLI (Claude Code)</text>
      <text x="64" y="150" font-size="12" fill="#37433D">• 原生 fetch (undici) 默认无视</text>
      <text x="64" y="172" font-size="12" fill="#37433D">  系统浏览器代理配置</text>
      <text x="64" y="198" font-size="12" font-weight="700" fill="#9A4F0C">• 须传 HTTPS_PROXY=7890</text>
      <text x="64" y="222" font-size="12" fill="#37433D">• Node 24+ 加配 env 开关或开</text>
      <text x="64" y="244" font-size="12" fill="#14533C">  NODE_USE_ENV_PROXY=1</text>
      <line x1="276" y1="186" x2="304" y2="186" stroke="#8C7E65" stroke-width="2" stroke-dasharray="4 3" />
      <rect x="304" y="88" width="232" height="196" rx="8" fill="#F2EFE8" stroke="#8C7E65" stroke-width="1.5" />
      <line x1="320" y1="128" x2="520" y2="128" stroke="#DFD9CD" />
      <text x="324" y="118" font-size="13" font-weight="700" fill="#1A211D">Codex CLI / Rust 工具</text>
      <text x="324" y="150" font-size="12" fill="#37433D">• 读取 HTTPS_PROXY / ALL_PROXY</text>
      <text x="324" y="172" font-size="12" fill="#37433D">• 需排除 NO_PROXY=127.0.0.1</text>
      <text x="324" y="198" font-size="12" fill="#37433D">• 注意末尾斜杠及大写区分</text>
      <text x="324" y="222" font-size="12" fill="#B42318">• 若用低质共享节点易出</text>
      <text x="324" y="244" font-size="12" fill="#B42318">  HTTP 429 限流或验证挑战</text>
      <line x1="536" y1="186" x2="564" y2="186" stroke="#14533C" stroke-width="2" stroke-dasharray="4 3" />
      <rect x="564" y="88" width="228" height="196" rx="8" fill="#EAF4F0" stroke="#14533C" stroke-width="2" />
      <line x1="580" y1="128" x2="776" y2="128" stroke="#B8D9CC" />
      <text x="584" y="118" font-size="13" font-weight="700" fill="#14533C">TUN 全栈虚拟网卡接管</text>
      <text x="584" y="148" font-size="12" fill="#37433D">• 无须逐个工具配环境变量</text>
      <text x="584" y="170" font-size="12" fill="#37433D">• 统一接管 IDE 插件与后台</text>
      <text x="584" y="196" font-size="12" font-weight="700" fill="#14533C">• AI API 域名锁定干净固定区</text>
      <text x="584" y="220" font-size="12" fill="#37433D">• 防频繁跨国切换风控锁号</text>
      <text x="584" y="242" font-size="12" fill="#14533C">• 本地回环不加进出站代理</text>
      <rect x="44" y="306" width="748" height="52" rx="6" fill="#F4EFE6" stroke="#DFD9CD" />
      <text x="64" y="337" font-size="12" fill="#1A211D">推荐搭配：日常研发 AI 接口域名绑定独立固定低风控地区专线策略组，避免和视频自动测速混用</text>
    `,
  },
  {
    id: 'TK-SVG-32',
    shelf: 'C6',
    title: 'MCP Server 本地 Stdio vs 远程 SSE/HTTP 代理透传与证书信任链',
    structureType: 'AI IDE-MCP-远端 API 三段链',
    articleId: 'TK-212',
    summary: '解决子进程环境隔离导致的 fetch failed 故障。',
    viewBoxW: 840,
    viewBoxH: 410,
    ariaTitle: 'AI IDE 启动 MCP Server 子进程时环境变量隔离与代理及证书透传三段架构图',
    ariaDesc: '说明 IDE 派生本地 MCP Stdio 子进程常截断父环境代理变量导致 fetch failed，需在 mcpServers.env 显式注入并补全证书',
    bodySvg: `
      <rect x="0" y="0" width="840" height="410" rx="10" fill="#FBF9F5" />
      <rect x="24" y="20" width="792" height="370" rx="8" fill="#FFFFFF" stroke="#DFD9CD" />
      <text x="44" y="52" font-size="16" font-weight="700" fill="#1A211D">TK-SVG-32 · AI IDE — MCP Server 子进程 — 远端 API 代理透传链</text>
      <rect x="48" y="114" width="194" height="162" rx="8" fill="#F2EFE8" stroke="#8C7E65" />
      <text x="145" y="148" font-size="13" font-weight="700" text-anchor="middle" fill="#1A211D">1. 宿主 AI IDE</text>
      <text x="145" y="176" font-size="11" text-anchor="middle" fill="#37433D">本身吃系统代理</text>
      <text x="145" y="200" font-size="11" text-anchor="middle" fill="#B91C1C">spawn 子进程时默认清理</text>
      <text x="145" y="222" font-size="11" text-anchor="middle" fill="#B91C1C">未声明的 env 字段</text>
      <rect x="312" y="96" width="222" height="198" rx="8" fill="#FDF3E7" stroke="#C86D1A" stroke-width="2" />
      <text x="423" y="128" font-size="13" font-weight="700" text-anchor="middle" fill="#9A4F0C">2. 本地 MCP Server (Stdio)</text>
      <text x="423" y="156" font-size="12" text-anchor="middle" fill="#37433D">于 mcp_config.env 显式注入：</text>
      <rect x="332" y="172" width="182" height="62" rx="5" fill="#FFFFFF" stroke="#F3C89A" />
      <text x="423" y="196" font-size="11" text-anchor="middle" fill="#14533C">HTTPS_PROXY=127.0.0.1:7890</text>
      <text x="423" y="218" font-size="11" text-anchor="middle" fill="#14533C">NODE_USE_ENV_PROXY=1</text>
      <text x="423" y="264" font-size="11" text-anchor="middle" fill="#48544D">或直走系统全域 TUN 网卡</text>
      <rect x="604" y="114" width="188" height="162" rx="8" fill="#EAF4F0" stroke="#14533C" stroke-width="2" />
      <text x="698" y="148" font-size="13" font-weight="700" text-anchor="middle" fill="#14533C">3. 远程 SSE / HTTP</text>
      <text x="698" y="176" font-size="11" text-anchor="middle" fill="#37433D">若在企业内网审计环境</text>
      <text x="698" y="200" font-size="11" text-anchor="middle" fill="#37433D">需附 NODE_EXTRA_CA_CERTS</text>
      <text x="698" y="224" font-size="11" text-anchor="middle" fill="#14533C">防 fetch failed / SSL 错误</text>
      <line x1="242" y1="195" x2="312" y2="195" stroke="#C86D1A" stroke-width="2" />
      <line x1="534" y1="195" x2="604" y2="195" stroke="#14533C" stroke-width="2.5" />
      <text x="48" y="352" font-size="12" fill="#B42318">安全警告：接入第三方社区 MCP Server 前须隔离文件目录权限，防凭据与配置被非预期外传</text>
    `,
  },
  {
    id: 'TK-SVG-33',
    shelf: 'C6',
    title: 'Docker Daemon (daemon.json) vs BuildKit 容器构建期代理穿透架构',
    structureType: '宿主机-BuildKit-容器网络桥',
    articleId: 'TK-216',
    summary: '区分镜像 pull 与 Dockerfile RUN 构建的独立代理路径。',
    viewBoxW: 840,
    viewBoxH: 410,
    ariaTitle: 'Docker Daemon 拉取镜像代理与 BuildKit RUN 构建阶段容器内穿透代理双向路径图',
    ariaDesc: '解析为何只配 daemon.json 只能拉通 docker pull 却依然卡死在 Dockerfile RUN apt update，必须追加 build-arg 传入宿主机网关 IP',
    bodySvg: `
      <rect x="0" y="0" width="840" height="410" rx="10" fill="#FBF9F5" />
      <rect x="24" y="20" width="792" height="370" rx="8" fill="#FFFFFF" stroke="#DFD9CD" />
      <text x="44" y="52" font-size="16" font-weight="700" fill="#1A211D">TK-SVG-33 · Docker Daemon (pull) 与 BuildKit (build) 代理作用域差异图</text>
      <rect x="44" y="90" width="352" height="206" rx="8" fill="#EAF4F0" stroke="#14533C" stroke-width="2" />
      <text x="64" y="120" font-size="14" font-weight="700" fill="#14533C">路径 A：docker pull 拉取镜像阶段</text>
      <text x="64" y="150" font-size="12" fill="#37433D">发起方：宿主机 dockerd 守护进程本身</text>
      <text x="64" y="176" font-size="12" fill="#37433D">读取源：daemon.json 中的 proxies 段</text>
      <rect x="64" y="198" width="312" height="72" rx="5" fill="#FFFFFF" stroke="#B8D9CC" />
      <text x="80" y="224" font-size="12" font-weight="700" fill="#14533C">可用地址：http://127.0.0.1:7890</text>
      <text x="80" y="250" font-size="11" fill="#48544D">因为 dockerd 直接跑在宿主机同一环回上</text>
      <rect x="444" y="90" width="352" height="206" rx="8" fill="#FDF3E7" stroke="#C86D1A" stroke-width="2" />
      <text x="464" y="120" font-size="14" font-weight="700" fill="#9A4F0C">路径 B：docker build RUN 构建阶段</text>
      <text x="464" y="150" font-size="12" fill="#37433D">发起方：独立容器命名空间 (127.0.0.1≠宿)</text>
      <text x="464" y="176" font-size="12" fill="#37433D">须传：--build-arg HTTP_PROXY=...</text>
      <rect x="464" y="198" width="312" height="72" rx="5" fill="#FFFFFF" stroke="#F3C89A" />
      <text x="480" y="224" font-size="12" font-weight="700" fill="#B91C1C">禁用 127.0.0.1 (在容器内指向自身!)</text>
      <text x="480" y="250" font-size="11" fill="#14533C">应写 host.docker.internal:7890 (+Allow-LAN)</text>
      <line x1="396" y1="193" x2="444" y2="193" stroke="#8C7E65" stroke-width="2" stroke-dasharray="4 4" />
      <text x="44" y="348" font-size="12" fill="#5E6B64">安全铁律：切勿把内部代理地址写死进 ENV Dockerfile 层；改用临时 --build-arg 让它仅存于构建期不落盘镜像</text>
    `,
  },
  {
    id: 'TK-SVG-34',
    shelf: 'C6',
    title: 'Git HTTPS vs ssh.github.com:443 走 SOCKS5/HTTP ProxyCommand 隧道',
    structureType: 'Git 客户端多通道隧道图',
    articleId: 'TK-215',
    summary: '仅针对 GitHub 仓库生效而不污染国内仓库的局部隧道配置。',
    viewBoxW: 840,
    viewBoxH: 405,
    ariaTitle: 'Git 局部作用域针对 GitHub 配代理而国内仓库保持全速直连路由架构图',
    ariaDesc: '说明通过 ~/.gitconfig http.https://github.com.proxy 与 ~/.ssh/config 针对 Host github.com 配 ssh.github.com:443 及 ProxyCommand 防止污染全局',
    bodySvg: `
      <rect x="0" y="0" width="840" height="405" rx="10" fill="#FBF9F5" />
      <rect x="24" y="20" width="792" height="365" rx="8" fill="#FFFFFF" stroke="#DFD9CD" />
      <text x="44" y="52" font-size="16" font-weight="700" fill="#1A211D">TK-SVG-34 · Git 按域名局部配置 HTTPS &amp; SSH 443 穿透隧道 (零全局污染)</text>
      <rect x="48" y="132" width="166" height="122" rx="8" fill="#F2EFE8" stroke="#8C7E65" />
      <text x="131" y="170" font-size="14" font-weight="700" text-anchor="middle" fill="#1A211D">本地 git CLI</text>
      <text x="131" y="198" font-size="11" text-anchor="middle" fill="#48544D">clone / push / pull</text>
      <rect x="282" y="84" width="268" height="72" rx="6" fill="#EAF4F0" stroke="#14533C" stroke-width="1.5" />
      <text x="298" y="112" font-size="12" font-weight="700" fill="#14533C">1. HTTPS (github.com)</text>
      <text x="298" y="136" font-size="11" fill="#37433D">http.https://github.com.proxy → :7890</text>
      <rect x="282" y="172" width="268" height="76" rx="6" fill="#FDF3E7" stroke="#C86D1A" stroke-width="1.5" />
      <text x="298" y="200" font-size="12" font-weight="700" fill="#9A4F0C">2. SSH (~/.ssh/config 仅对 github)</text>
      <text x="298" y="224" font-size="11" fill="#37433D">Hostname ssh.github.com:443 + ProxyCommand</text>
      <rect x="282" y="264" width="268" height="58" rx="6" fill="#F1F5F9" stroke="#64748B" />
      <text x="298" y="290" font-size="12" font-weight="700" fill="#475569">3. 内网 / 国内代码托管库</text>
      <text x="298" y="310" font-size="11" fill="#475569">不匹配 github.com → 100% 原路直连</text>
      <rect x="614" y="102" width="176" height="130" rx="8" fill="#14533C" />
      <text x="702" y="148" font-size="13" font-weight="700" text-anchor="middle" fill="#FFFFFF">GitHub 远端服务器</text>
      <text x="702" y="176" font-size="11" text-anchor="middle" fill="#E6F4EE">稳定拉推不掉线</text>
      <text x="702" y="200" font-size="11" text-anchor="middle" fill="#E6F4EE">绕开 22 端口阻断</text>
      <line x1="214" y1="168" x2="282" y2="120" stroke="#14533C" stroke-width="2" />
      <line x1="214" y1="194" x2="282" y2="210" stroke="#C86D1A" stroke-width="2" />
      <line x1="214" y1="224" x2="282" y2="292" stroke="#64748B" stroke-width="2" />
      <line x1="550" y1="120" x2="614" y2="148" stroke="#14533C" stroke-width="2" />
      <line x1="550" y1="210" x2="614" y2="188" stroke="#C86D1A" stroke-width="2" />
      <text x="48" y="356" font-size="12" fill="#5E6B64">Windows 排雷：无 nc 命令时可改用 Git 自带 connect.exe -S 127.0.0.1:7890 %h %p 替代</text>
    `,
  },
  {
    id: 'TK-SVG-35',
    shelf: 'C6',
    title: 'curl --trace-time 耗时拆解与 tcpdump 在 TUN0/eth0 双接口抓包定位',
    structureType: '抓包双点对照与阶段计时条',
    articleId: 'TK-224',
    summary: '精准切分本地路由卡顿与远端落地超时责任边界。',
    viewBoxW: 840,
    viewBoxH: 405,
    ariaTitle: 'curl -w 耗时切分与本地 TUN / 物理网卡双点抓包责任定位对比图',
    ariaDesc: '将完整一次请求耗时分为 DNS解析、本地代理握手、远端 TLS 建连与服务端 TTFB 首字节四个分段并配合双接口抓包定位卡点',
    bodySvg: `
      <rect x="0" y="0" width="840" height="405" rx="10" fill="#FBF9F5" />
      <rect x="24" y="20" width="792" height="365" rx="8" fill="#FFFFFF" stroke="#DFD9CD" />
      <text x="44" y="52" font-size="16" font-weight="700" fill="#1A211D">TK-SVG-35 · curl 耗时切分阶段条与 tun0 / eth0 双点抓包责任定位</text>
      <rect x="48" y="88" width="160" height="58" rx="4" fill="#F2EFE8" stroke="#8C7E65" />
      <text x="128" y="114" font-size="12" font-weight="700" text-anchor="middle" fill="#1A211D">1. time_namelookup</text>
      <text x="128" y="134" font-size="11" text-anchor="middle" fill="#48544D">本地 DNS 阻塞诊断</text>
      <rect x="216" y="88" width="180" height="58" rx="4" fill="#FDF3E7" stroke="#C86D1A" />
      <text x="306" y="114" font-size="12" font-weight="700" text-anchor="middle" fill="#9A4F0C">2. time_connect</text>
      <text x="306" y="134" font-size="11" text-anchor="middle" fill="#48544D">入口链路与 TCP 握手</text>
      <rect x="404" y="88" width="190" height="58" rx="4" fill="#EAF4F0" stroke="#14533C" />
      <text x="499" y="114" font-size="12" font-weight="700" text-anchor="middle" fill="#14533C">3. time_appconnect</text>
      <text x="499" y="134" font-size="11" text-anchor="middle" fill="#48544D">远端 TLS/Reality 协商</text>
      <rect x="602" y="88" width="190" height="58" rx="4" fill="#14533C" />
      <text x="697" y="114" font-size="12" font-weight="700" text-anchor="middle" fill="#FFFFFF">4. time_starttransfer</text>
      <text x="697" y="134" font-size="11" text-anchor="middle" fill="#E6F4EE">目标站首字节 TTFB</text>
      <rect x="48" y="176" width="356" height="128" rx="8" fill="#F4EFE6" stroke="#8C7E65" />
      <text x="68" y="206" font-size="13" font-weight="700" fill="#1A211D">抓包探针 A：tun0 虚拟口</text>
      <text x="68" y="232" font-size="12" fill="#37433D">tcpdump -ni tun0 port 443</text>
      <text x="68" y="256" font-size="12" fill="#37433D">无流进入 → 查系统本地路由表 / NO_PROXY</text>
      <text x="68" y="280" font-size="12" fill="#14533C">确认请求已离开操作系统内核栈</text>
      <rect x="436" y="176" width="356" height="128" rx="8" fill="#EAF4F0" stroke="#14533C" stroke-width="1.5" />
      <text x="456" y="206" font-size="13" font-weight="700" fill="#14533C">抓包探针 B：eth0 / Wi-Fi 物理口</text>
      <text x="456" y="232" font-size="12" fill="#37433D">tcpdump -ni eth0 host 机场入口IP</text>
      <text x="456" y="256" font-size="12" fill="#37433D">有 SYN 无 SYN-ACK → 入口端口被阻或维护</text>
      <text x="456" y="280" font-size="12" fill="#9A4F0C">出现大量 [TCP Retransmission] → 线路丢包</text>
      <text x="48" y="352" font-size="12" fill="#5E6B64">实用模板：curl -so /dev/null -w "dns:%{time_namelookup} conn:%{time_connect} ttfb:%{time_starttransfer}\n" URL</text>
    `,
  },
  {
    id: 'TK-SVG-36',
    shelf: 'C6',
    title: 'Windows Hyper-V / WinNAT 动态保留端口 (ExcludedPortRange) 冲突图',
    structureType: '端口段冲突检测与重分配',
    articleId: 'TK-225',
    summary: '定位 7890 端口被保留段吞掉后的检测与保护步骤。',
    viewBoxW: 840,
    viewBoxH: 405,
    ariaTitle: 'Windows Hyper-V WinNAT 动态占用 7890 端口冲突及保留保护操作标尺图',
    ariaDesc: '说明开启 Hyper-V 与 WSL2 后 WinNAT 占用大量 100 跨度随机端口区吞掉 7890 代理监听端口的检测命令及避让改口步骤',
    bodySvg: `
      <rect x="0" y="0" width="840" height="405" rx="10" fill="#FBF9F5" />
      <rect x="24" y="20" width="792" height="365" rx="8" fill="#FFFFFF" stroke="#DFD9CD" />
      <text x="44" y="52" font-size="16" font-weight="700" fill="#1A211D">TK-SVG-36 · Windows Hyper-V / WSL2 动态保留端口冲突检测与保护尺</text>
      <rect x="48" y="90" width="744" height="58" rx="6" fill="#F4EFE6" stroke="#DFD9CD" />
      <rect x="64" y="102" width="160" height="34" rx="4" fill="#EAF4F0" stroke="#14533C" />
      <text x="144" y="124" font-size="12" text-anchor="middle" fill="#14533C">可用低位 (1024–7700)</text>
      <rect x="236" y="102" width="220" height="34" rx="4" fill="#FEE2E2" stroke="#B91C1C" stroke-width="2" />
      <text x="346" y="124" font-size="12" font-weight="700" text-anchor="middle" fill="#B91C1C">WinNAT 保留段 (7841–7940!)</text>
      <rect x="468" y="102" width="308" height="34" rx="4" fill="#EAF4F0" stroke="#14533C" />
      <text x="622" y="124" font-size="12" text-anchor="middle" fill="#14533C">建议改绑安全高位段 (例 17890 / 27890)</text>
      <circle cx="346" cy="148" r="5" fill="#B91C1C" />
      <rect x="48" y="176" width="356" height="128" rx="8" fill="#FEF2F2" stroke="#B91C1C" />
      <text x="68" y="206" font-size="13" font-weight="700" fill="#B91C1C">故障症状与检测命令</text>
      <text x="68" y="232" font-size="12" fill="#37433D">报：bind: An attempt was made to access a socket</text>
      <text x="68" y="256" font-size="12" font-weight="700" fill="#1A211D">netsh int ipv4 show excludedportrange tcp</text>
      <text x="68" y="280" font-size="11" fill="#48544D">7890 被标 [*] 锁死在随机保留区间，重启即可能撞车</text>
      <rect x="436" y="176" width="356" height="128" rx="8" fill="#EAF4F0" stroke="#14533C" stroke-width="1.5" />
      <text x="456" y="206" font-size="13" font-weight="700" fill="#14533C">一劳永逸根治三步</text>
      <text x="456" y="232" font-size="12" fill="#37433D">1. 优先把 mixed-port 改为 17890 等高稳端口</text>
      <text x="456" y="256" font-size="12" fill="#37433D">2. 或重启 winnat 前用管理员提前 add excluded</text>
      <text x="456" y="280" font-size="12" fill="#14533C">3. 重设终端 HTTP_PROXY 至新端口同步生效</text>
      <text x="48" y="352" font-size="12" fill="#5E6B64">提示：每次系统更新或切换 Docker Desktop 引擎时，Windows 动态保留段都可能重新抽签调整</text>
    `,
  },
];
