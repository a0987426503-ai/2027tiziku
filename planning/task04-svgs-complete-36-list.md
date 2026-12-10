# TASK 04 — 36 张原创技术 SVG 完整清单

> 来源文件：`src/data/svgs/batch-01.ts` (`TK-SVG-01`–`12`)、`src/data/svgs/batch-02.ts` (`TK-SVG-13`–`24`)、`src/data/svgs/batch-03.ts` (`TK-SVG-25`–`36`) 统一导出于 `src/data/svgs/index.ts`。每张图均含独立结构、清晰 `role="img"` / `<title>` / `<desc>` 无障碍语义与 `viewBox="0 0 840 H"` 响应式宽度适配。

| 编号 | 馆别 | 绑定文章 | viewBox 尺寸 | 图形原语数 | 文本节点数 | 独立图形结构 | 图表主题 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| TK-SVG-01 | C1 | TK-001 | 840×380 | 11 | 10 | 坐标系散点与象限分区 | 20 家核心品牌「月付门槛 × 最低单 GB 成本」四象限散点矩阵 |
| TK-SVG-02 | C1 | TK-005 | 840×380 | 11 | 9 | 双折线累计配额面积对照 | monthly_reset (60GB×12) vs annual_total (70GB/年) 年内配额曲线 |
| TK-SVG-03 | C1 | TK-006 | 840×400 | 13 | 14 | 阶梯折损柱状 + 斜率线 | 流量倍率 (1×/1.5×/2×/3×) 对实际可用 GB 与成本的压缩斜率 |
| TK-SVG-04 | C1 | TK-003 | 840×410 | 11 | 18 | 双品牌横向价格带与配额尺 | 闪跃 (#7) 四档官方套餐与环球梯 (#1) 档位成本带比较 |
| TK-SVG-05 | C1 | TK-008 | 840×380 | 13 | 20 | 三态流转状态机 | 优惠码三态核验状态机 (snapshot_recorded / pending / no_coupon) |
| TK-SVG-06 | C1 | TK-023 | 840×420 | 8 | 15 | 堆叠预算配比与容灾触发流 | 61 款套餐「主力月付 + 不限时流量包」容灾组合预算分布 |
| TK-SVG-07 | C2 | TK-043 | 840×380 | 10 | 14 | 操作系统网络协议栈分层 | Windows WinINet 系统代理 vs WinHTTP vs Wintun 三层截获 |
| TK-SVG-08 | C2 | TK-058 | 840×430 | 10 | 16 | 自上而下规则漏斗匹配流 | Mihomo 规则匹配优先级流水线 (PROCESS → IP-CIDR → DOMAIN → MATCH) |
| TK-SVG-09 | C2 | TK-063 | 840×400 | 8 | 16 | JSON 配置模块与指针引用 | sing-box 1.11+ route.rules 与 .srs 二进制规则集内存加载机制 |
| TK-SVG-10 | C2 | TK-065 | 840×390 | 9 | 15 | ETL 多源订阅转换管道 | Sub-Store 多源订阅聚合、去重、正则过滤倍率与导出管道 |
| TK-SVG-11 | C2 | TK-049 | 840×415 | 8 | 12 | 双列网关接口对照拓扑 | macOS Clash Verge Rev / Stash / Surge 增强模式 utun 路由表接管 |
| TK-SVG-12 | C2 | TK-054 | 840×405 | 9 | 16 | 移动端生命周期与心跳时序 | Android 后台保活：VPNService 守护、Doze 白名单与内存回收对抗 |
| TK-SVG-13 | C3 | TK-087 | 840×380 | 11 | 13 | 双向 TLS 1.3 握手时序图 | VLESS + Reality 无证书伪装握手时序与 Fallback 探测防御 |
| TK-SVG-14 | C3 | TK-091 | 840×400 | 10 | 12 | 上行 POST / 下行 GET 分流架构 | VLESS + XHTTP (SplitHTTP) 上下行分离双流穿 CDN 架构 |
| TK-SVG-15 | C3 | TK-094 | 840×410 | 11 | 11 | 数据包帧结构与会话池对照 | AnyTLS 抗 TLS-in-TLS 嵌套特征填充与多路复用会话池模型 |
| TK-SVG-16 | C3 | TK-098 | 840×400 | 10 | 13 | 丢包率-吞吐量性能对照曲线 | Hysteria 2 Brutal 拥塞控制 vs 传统 CUBIC 高丢包吞吐率曲线 |
| TK-SVG-17 | C3 | TK-100 | 840×410 | 10 | 16 | 端口区间动态映射状态图 | Hysteria 2 UDP 端口跳跃 (Port Hopping) DNAT 映射与 QoS 规避 |
| TK-SVG-18 | C3 | TK-096 | 840×415 | 10 | 13 | 报文头结构与滑动时间窗 | SS-2022 (2022-blake3-aes-128-gcm) 防重放时间戳窗口与 Salt 校验 |
| TK-SVG-19 | C4 | TK-129 | 840×430 | 7 | 8 | 三通道跨境骨干网跃点图 | 公网直连 vs BGP 中转 vs IPLC/IEPL 跨境二层专线物理路径解剖 |
| TK-SVG-20 | C4 | TK-132 | 840×410 | 12 | 14 | 多跳链路探针热力定位 | MTR 跳数分析法：区分中间跳 ICMP 限速假丢包与真实拥塞点 |
| TK-SVG-21 | C4 | TK-135 | 840×420 | 11 | 15 | Linux netfilter 钩子路径 | OpenWrt firewall4 (nftables) 流量打标与 TProxy 透明拦截环 |
| TK-SVG-22 | C4 | TK-140 | 840×410 | 10 | 12 | 局域网二层交换与网关拓扑 | 单臂旁路由 DHCP 指定网关与 LAN 口非对称回程防环流向 |
| TK-SVG-23 | C4 | TK-142 | 840×410 | 11 | 14 | 双 WAN 故障切换决策树 | OpenWrt mwan3 双宽带叠加 + 双机场 fallback 异构高可用容灾 |
| TK-SVG-24 | C4 | TK-143 | 840×405 | 9 | 18 | 宿主机-容器设备映射架构 | PVE LXC 容器直通 /dev/net/tun 权限映射与桥接网口安全边界 |
| TK-SVG-25 | C5 | TK-169 | 840×410 | 14 | 10 | 双模式 DNS 解析时序对比 | Fake-IP (198.18.0.0/16) 零往返解析 vs Redir-Host 二次连接对比 |
| TK-SVG-26 | C5 | TK-171 | 840×380 | 10 | 14 | 三级 DNS 分流决策树 | nameserver / fallback / proxy-server-nameserver 三域防死锁路由 |
| TK-SVG-27 | C5 | TK-176 | 840×410 | 11 | 12 | 双栈流量泄漏路径警示图 | IPv6 双栈泄露机理：仅代理 IPv4 时系统直连 AAAA 暴露真实源 IP |
| TK-SVG-28 | C5 | TK-178 | 840×410 | 12 | 15 | 浏览器 ICE 候选地址收集 | WebRTC STUN/TURN 穿透本地代理泄露真实 IP 链路与防护开关 |
| TK-SVG-29 | C5 | TK-180 | 840×400 | 10 | 19 | 供应链安全核验四步流程 | 开源客户端安装包 SHA-256 签名核验与假冒站点钓鱼链路拦截 |
| TK-SVG-30 | C5 | TK-181 | 840×410 | 11 | 26 | 应急响应时间轴与处置环 | 机场订阅 URL Token 泄露后的攻击面扩散与 30 分钟应急止损闭环 |
| TK-SVG-31 | C6 | TK-209 | 840×410 | 11 | 20 | CLI 运行时出站环境变量 | Claude Code / Codex CLI / Cursor Agent 与 HTTP_PROXY / TUN 边界 |
| TK-SVG-32 | C6 | TK-212 | 840×410 | 8 | 15 | AI IDE-MCP-远端 API 三段链 | MCP Server 本地 Stdio vs 远程 SSE/HTTP 代理透传与证书信任链 |
| TK-SVG-33 | C6 | TK-216 | 840×410 | 7 | 12 | 宿主机-BuildKit-容器网络桥 | Docker Daemon (daemon.json) vs BuildKit 容器构建期代理穿透架构 |
| TK-SVG-34 | C6 | TK-215 | 840×405 | 12 | 13 | Git 客户端多通道隧道图 | Git HTTPS vs ssh.github.com:443 走 SOCKS5/HTTP ProxyCommand 隧道 |
| TK-SVG-35 | C6 | TK-224 | 840×405 | 8 | 18 | 抓包双点对照与阶段计时条 | curl --trace-time 耗时拆解与 tcpdump 在 TUN0/eth0 双接口抓包定位 |
| TK-SVG-36 | C6 | TK-225 | 840×405 | 9 | 13 | 端口段冲突检测与重分配 | Windows Hyper-V / WinNAT 动态保留端口 (ExcludedPortRange) 冲突图 |
