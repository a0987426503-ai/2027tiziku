# 行业知识图谱、FAQ 知识库与 36 张原创 SVG 规划 (`industry-knowledge-map.md`)

- **站点**：梯子库 (`2027tiziku.blog`)
- **内容组织模型**：彻底抛弃 `2027jichangku.homes` 的「D1–D8 八域矿石轨」与 `jichangtu2027.top` 的「四线地铁」，独立重构为 **6 大主题馆（6 Library Shelves, `C1`–`C6`）**。
- **总资产配比**：**250 篇原创工程长文** + **576 条实质 FAQ**（≥ 570 条要求）+ **36 张原创技术 SVG**（≥ 34 张要求）。

---

## 1. 六大主题馆（Library Shelves）知识版图总表

| 馆号 | 主题馆名称 | 路由 Slug | 规划文章数 | 规划 FAQ 数 | 规划 SVG 数 | 核心技术覆盖范围与用户决策价值 |
| :---: | :--- | :--- | :---: | :---: | :---: | :--- |
| **C1** | **机场档案与算价审计馆** | `/library/airport-audits/` | **42 篇** (`TK-001`–`TK-042`) | **96 条** | **6 张** (`TK-SVG-01`–`06`) | 20 家核心品牌建档、`#1 环球梯` 与 `#7 闪跃` 深度剖析、61 款套餐单 GB 财务模型、倍率损耗、`annual_total` vs `monthly_reset` 边界、`AMM`/快照优惠码核验与 AFF 透明披露 |
| **C2** | **全端客户端与规则工程馆** | `/library/client-apps/` | **44 篇** (`TK-043`–`TK-086`) | **96 条** | **6 张** (`TK-SVG-07`–`12`) | Clash Verge Rev / Mihomo 内核、sing-box 1.11+、FlClash、v2rayN、Shadowrocket、Stash、Karing、CMFA、`.mrs`/`.srs` 二进制规则、Sub-Store 订阅编排与 UWP/TUN 接管 |
| **C3** | **传输协议与抗干扰内核馆** | `/library/protocols/` | **42 篇** (`TK-087`–`TK-128`) | **96 条** | **6 张** (`TK-SVG-13`–`18`) | VLESS Reality / XHTTP (SplitHTTP)、AnyTLS、Hysteria 2 (Brutal / Port Hopping)、TUIC v5、Shadowsocks-2022、Trojan、uTLS 指纹模拟、0-RTT/1-RTT 握手延迟与丢包抗性 |
| **C4** | **专线路由与家庭网关馆** | `/library/network-routing/` | **40 篇** (`TK-129`–`TK-168`) | **96 条** | **6 张** (`TK-SVG-19`–`24`) | IEPL vs IPLC 二层专线差异、BGP Anycast、CN2 GIA / AS9929 / CMIN2、MTR 丢包判读、OpenWrt (`firewall4`/HomeProxy/OpenClash/PassWall2)、单臂旁路由、mwan3 与 PVE LXC 部署 |
| **C5** | **DNS 隐私、IPv6 与安全防护馆** | `/library/privacy-security/` | **40 篇** (`TK-169`–`TK-208`) | **96 条** | **6 张** (`TK-SVG-25`–`30`) | Fake-IP vs Redir-Host 机制、`proxy-server-nameserver` 防死锁、DoH/DoQ/DoT 分流、ECS 泄露、IPv6 AAAA 泄漏治理、WebRTC 暴露阻断、客户端 SHA-256 防投毒与订阅泄露止损 |
| **C6** | **AI 研发链路与故障排障馆** | `/library/ai-troubleshooting/` | **42 篇** (`TK-209`–`TK-250`) | **96 条** | **6 张** (`TK-SVG-31`–`36`) | Claude Code / Codex CLI / Cursor Agent / MCP Server 代理、Docker BuildKit / Git SSH 443 / uv / pip / npm 隧道、`curl --trace-time`、`tcpdump` 抓包、Wintun 修复与 Hyper-V 端口避让 |
| **合计** | **6 大主题馆** | `/library/` | **250 篇** | **576 条** | **36 张** | 形成「选型算价 → 客户端落地 → 协议传输 → 专线路由 → 隐私安全 → 研发排障」完整闭环 |

---

## 2. 576 条独立 FAQ 知识库规划（≥ 570 条，严禁模板批产）

### 2.1 数据结构与质量铁律
每条 FAQ 必须作为独立结构化记录存储于 `src/data/faqs/faqs.json`（TASK 02/04 生产），字段定义如下：
```ts
interface LibraryFaqItem {
  id: string;                // TK-FAQ-001 ~ TK-FAQ-576
  shelfCode: 'C1' | 'C2' | 'C3' | 'C4' | 'C5' | 'C6';
  categoryLabel: string;     // 对应主题馆细分标签（共 24 个细分专题，每专题 24 条）
  question: string;          // 唯一真实用户疑问，严禁“X品牌和Y品牌哪个好”式换词批产
  answer: string;            // 不少于 70 字的实质解答：含明确判断依据、具体参数/命令/公式或口径边界
  relatedArticleId: string;  // 强绑定至 TK-001 ~ TK-250 中最相关的文章 ID
  relatedArticleSlug: string;// 真实文章路径 `/articles/<slug>/`
  relatedBrandIds?: string[];// 若涉及特定机场品牌（如 huanqiuti, shanyue, guangsuyun），显式标注
  verifiedBasis: 'locked_core_json' | 'protocol_rfc_or_core_spec' | 'reproducible_cli_procedure';
}
```
- **去模板化与双向导航门禁**：
  1. 自动化脚本 `audit-faqs.mjs` 将检查任意两条 FAQ 的 4-gram Jaccard 文本相似度（阈值 `< 0.55`），严禁同构句式机械替换 20 个品牌名；
  2. 校验 `relatedArticleId` 与 `relatedArticleSlug` 100% 匹配 `registry.json`，保证每篇核心文章平均被 2–3 条 FAQ 精准绑定；
  3. **双向导航闭环**：`/faq/` 页面的每条问答卡片必须提供直达 `/articles/<slug>/` 的「查看关联实战文章 →」按钮；同时每篇 `/articles/<slug>/` 文章底部必须渲染本篇绑定的 FAQ 折叠区并提供「进入完整 576 FAQ 知识库按本馆筛选 (`/faq/?shelf=CX`) →」回链；
  4. `/faq/` 页必须支持即时关键词搜索、6 馆/24 专题分类筛选、单条展开/收起与一键全部展开/收起（状态同步 URL 参数）。

### 2.2 六大主题馆 24 个 FAQ 细分专题分布（24 × 24 = 576 条）

| 馆号 | 细分专题（每专题 24 条 FAQ，共 96 条/馆） | 典型高价值问题示例（确保实战与口径准确） |
| :---: | :--- | :--- |
| **C1** | 1. 排名与核心快照口径<br>2. 套餐周期与 `annual_total` 排雷<br>3. 倍率损耗与单 GB 数学精算<br>4. 优惠码三态与 AFF 核验边界 | • 为什么闪跃固定第 7 位且仅收录 4 档套餐，而环球梯快照与图库截图存在档位差异？<br>• 灵动云 99 元/年 70GB (`annual_total`) 与环球梯/闪跃 96 元/年 60GB/月 (`monthly_reset`) 实际单 GB 相差多少倍？<br>• 光速云优惠码 `AMM` 的 `recorded_pending_checkout` 状态在实际下单时应如何复核？ |
| **C2** | 5. Windows (Clash Verge Rev / v2rayN)<br>6. macOS 与移动端 (Shadowrocket / Stash / CMFA)<br>7. Mihomo `.mrs` 与 sing-box `.srs` 规则<br>8. Sub-Store 编排与客户端保活 | • Clash Verge Rev 开启 TUN 模式后为什么部分 UWP/Microsoft Store 应用仍提示无网络？<br>• Mihomo 如何把老式 `RULE-SET` 文本规则迁移为二进制 `.mrs` 以降低路由内存占用？<br>• Android 后台被杀导致断流时，CMFA 与 FlClash 的电池豁免与 KeepAlive 参数应如何设置？ |
| **C3** | 9. VLESS Reality 与 XHTTP 传输<br>10. AnyTLS 与 TLS 指纹 (uTLS)<br>11. Hysteria 2 与 TUIC v5 UDP 传输<br>12. SS-2022 / Trojan 与加密开销 | • VLESS Reality 的 `shortIds` 与 `serverNames` 为什么不能随意填国内大厂域名？<br>• Hysteria 2 的 `up_mbps` / `down_mbps` 填得远高于物理宽带带宽为什么反而导致丢包暴增？<br>• Shadowsocks-2022 (`2022-blake3-aes-128-gcm`) 报时间戳校验失败时应检查哪几端时钟偏差？ |
| **C4** | 13. IEPL / IPLC / BGP / CN2 线路判别<br>14. MTR 链路诊断与抖动识别<br>15. OpenWrt HomeProxy / OpenClash 实战<br>16. 单臂旁路由、mwan3 与 PVE LXC | • 如何通过入口 ASN、ICMP 延迟和晚高峰丢包区分真 IEPL 专线与普通公网中转？<br>• MTR 报告中中间某跳出现 60% 丢包但终点 0% 丢包，是否代表机场线路故障？<br>• OpenWrt 24.10 纯 `nftables` (`firewall4`) 环境下为什么传统 `iptables` 透明代理脚本全部失效？ |
| **C5** | 17. Fake-IP 与 Redir-Host 深度治理<br>18. DoH / DoQ / DoT 与防 DNS 泄露<br>19. IPv6 双栈优先权与 AAAA 阻断<br>20. WebRTC、校验防投毒与订阅止损 | • 开启 Fake-IP 后导致本地 Docker 容器、内网 NAS 或公司 VPN 域名解析异常该如何排除？<br>• 为什么配置了 `default-nameserver` 后还会出现“先连代理才能解析节点域名”的鸡生蛋死锁？<br>• 怀疑订阅链接意外泄露到公共脚本或仓库时，应按什么顺序执行重置与审计？ |
| **C6** | 21. Claude Code / Codex / Cursor 终端代理<br>22. MCP Server / Docker / Git / Python 包管理<br>23. `curl` / `tcpdump` / Wireshark 抓包排障<br>24. Hyper-V 端口冲突与 Wintun 故障修复 | • 浏览器能打开 Claude 官网但终端运行 `claude` 或 `codex` 报超时/403，通常是哪个环节未走代理？<br>• Windows 开启 Hyper-V/WSL2 后导致 Clash 7890 端口绑定报错 (`bind: An attempt was made...`) 如何永久解决？<br>• 如何使用 `curl -w` 与 `curl --trace-time` 精确拆分 DNS 解析、TCP 建连、TLS 握手与 TTFB 耗时？ |

---

## 3. 36 张原创技术 SVG 规划蓝图（`TK-SVG-01` ~ `TK-SVG-36`）

所有 SVG 均采用梯子库专属视觉语言（暖亚麻底 `#FBF9F5` / 纯白节点框 `#FFFFFF` / 深松林绿主连线 `#14533C` / 暖琥珀高亮关键路径 `#C86D1A` / 等宽刻度标尺），统一 `viewBox="0 0 840 420"`（或分场景高画布 `840x480`），由独立 TypeScript 绘图生成器渲染，禁止复刻旧站静态文案拼块或仅靠换色换标题制造重复图表。

- **移动端可读性与无障碍 (a11y) 强制规范**：
  1. **响应式缩放与最小字号**：外层容器设置 `width: 100%; height: auto; display: block;`，图内正文标签基础字号不低于 `12px`（注释不低于 `11px`），确保在 `360px` / `390px` 手机视口下不溢出，且点击图表可唤起全屏横向放大灯箱 (`DiagramLightbox`) 查看高清细节；
  2. **无障碍语义**：每张 `<svg>` 必须包含 `role="img"`、`aria-labelledby="tk-svg-XX-title tk-svg-XX-desc"` 以及对应的 `<title>` 与 `<desc>` 结构描述节点，供屏幕阅读器准确播报；颜色对比度遵循 `>= 4.5:1`，关键状态不仅靠颜色区分，还必须叠加文字标签或线型（虚线/实线/图标）区分；
  3. **几何越界门禁**：由 `audit-diagrams.mjs` 扫描全部 `<text>` 坐标与包围盒，要求左右安全边距 `>= 20px`、无负坐标或超出 `viewBox` 边界。

| 编号 | 所属馆 | SVG 主题与知识价值 | 专属图形结构类型 | 关联核心文章 |
| :--- | :---: | :--- | :--- | :--- |
| `TK-SVG-01` | C1 | 20 家核心品牌「月付门槛 × 最低单 GB 成本」四象限散点矩阵 | 坐标系散点与象限分区图 | `TK-001` |
| `TK-SVG-02` | C1 | `monthly_reset` (60GB×12=720GB) vs `annual_total` (70GB/年) 年内配额阶梯曲线 | 双折线累计配额面积对照图 | `TK-005` |
| `TK-SVG-03` | C1 | 流量倍率 (`1×` / `1.5×` / `2×` / `3×`) 对实际可用 GB 与单 GB 成本的压缩斜率 | 阶梯折损柱状 + 斜率线图 | `TK-006` |
| `TK-SVG-04` | C1 | 闪跃 (`shanyue`) 四款官方套餐与环球梯 (`huanqiuti`) 档位成本带比较 | 双品牌横向价格带与配额尺 | `TK-003` |
| `TK-SVG-05` | C1 | 优惠码三态核验状态机 (`snapshot_recorded` / `recorded_pending_checkout` / `no_coupon`) | 三态流转状态机与边界标注 | `TK-008` |
| `TK-SVG-06` | C1 | 61 款套餐「主力月付 + 不限时流量包 (`lifetime_quota`)」容灾组合预算分布 | 堆叠预算配比与容灾触发流 | `TK-023` |
| `TK-SVG-07` | C2 | Windows 系统代理 (WinINet) vs WinHTTP vs Wintun TUN 三层流量拦截位置 | 操作系统网络协议栈分层图 | `TK-043` |
| `TK-SVG-08` | C2 | Mihomo 规则引擎匹配优先级流水线（PROCESS-NAME → IP-CIDR → DOMAIN → MATCH） | 从上到下规则漏斗匹配流 | `TK-058` |
| `TK-SVG-09` | C2 | sing-box 1.11+ `route.rules` 与 `.srs` 二进制规则集内存加载机制 | JSON 配置模块与指针引用图 | `TK-063` |
| `TK-SVG-10` | C2 | Sub-Store 云端/本地订阅聚合、去重、正则重命名与客户端分流导出管道 | ETL 多源订阅转换管道图 | `TK-065` |
| `TK-SVG-11` | C2 | macOS Clash Verge Rev / Stash / Surge 增强模式 `utun` 路由表接管对比 | 双列网关接口对照拓扑 | `TK-049` |
| `TK-SVG-12` | C2 | Android 后台保活：VPNService 守护、Doze 白名单与内存回收对抗时序 | 移动端生命周期与心跳时序图 | `TK-054` |
| `TK-SVG-13` | C3 | VLESS + Reality 无自签证书伪装握手时序与回落 (Fallback) 探测防御 | 双向 TLS1.3 握手时序图 | `TK-087` |
| `TK-SVG-14` | C3 | VLESS + XHTTP (SplitHTTP) 上下行分离双流穿 CDN 架构图 | 上行 POST / 下行 GET 分流架构 | `TK-091` |
| `TK-SVG-15` | C3 | AnyTLS 抗 TLS-in-TLS 嵌套特征填充与多路复用会话池模型 | 数据包帧结构与会话池对照 | `TK-094` |
| `TK-SVG-16` | C3 | Hysteria 2 Brutal 拥塞控制 vs 传统 CUBIC 在 10% 丢包链路下的吞吐率曲线 | 丢包率-吞吐量性能对照曲线 | `TK-098` |
| `TK-SVG-17` | C3 | Hysteria 2 UDP 端口跳跃 (Port Hopping) DNAT 映射与 QoS 规避模型 | 端口区间动态映射状态图 | `TK-100` |
| `TK-SVG-18` | C3 | SS-2022 (`2022-blake3-aes-128-gcm`) 防重放时间戳窗口与 Salt 校验流程 | 报文头结构与滑动时间窗图 | `TK-096` |
| `TK-SVG-19` | C4 | 公网直连 vs BGP 中转 vs IPLC/IEPL 跨境二层专线物理路径解剖 | 三通道跨境骨干网跃点图 | `TK-129` |
| `TK-SVG-20` | C4 | MTR 跳数分析法：区分中间跳 ICMP 限速假丢包与真实跨境拥塞点 | 多跳链路探针热力定位图 | `TK-132` |
| `TK-SVG-21` | C4 | OpenWrt `firewall4` (`nftables`) 流量打标 (fwmark) 与 TProxy 透明拦截环 | Linux netfilter 钩子路径图 | `TK-135` |
| `TK-SVG-22` | C4 | 单臂旁路由 (Side Router) DHCP 指定网关与 LAN 口非对称回程防环流向 | 局域网二层交换与网关拓扑 | `TK-140` |
| `TK-SVG-23` | C4 | OpenWrt `mwan3` 双宽带叠加 + 双机场 `fallback` 异构高可用容灾拓扑 | 双 WAN 故障切换决策树 | `TK-142` |
| `TK-SVG-24` | C4 | PVE LXC 容器直通 `/dev/net/tun` 权限映射与桥接网口安全边界 | 宿主机-容器设备映射架构图 | `TK-143` |
| `TK-SVG-25` | C5 | Fake-IP (`198.18.0.0/16`) 零往返解析 vs Redir-Host 二次连接对比时序 | 双模式 DNS 解析时序对比图 | `TK-169` |
| `TK-SVG-26` | C5 | `nameserver` / `fallback` / `proxy-server-nameserver` 三域防死锁解析路由 | 三级 DNS 分流决策树 | `TK-171` |
| `TK-SVG-27` | C5 | IPv6 双栈泄露机理：仅代理 IPv4 时系统直连 AAAA 触发真实源 IP 暴露 | 双栈流量泄漏路径警示图 | `TK-176` |
| `TK-SVG-28` | C5 | WebRTC STUN/TURN 穿透本地代理泄露真实内/外网 IP 链路与防护开关 | 浏览器 ICE 候选地址收集图 | `TK-178` |
| `TK-SVG-29` | C5 | 开源客户端安装包 SHA-256 签名核验与假冒站点钓鱼链路拦截矩阵 | 供应链安全核验四步流程 | `TK-180` |
| `TK-SVG-30` | C5 | 机场订阅 URL Token 泄露后的攻击面扩散与 30 分钟应急止损闭环 | 应急响应时间轴与处置环 | `TK-181` |
| `TK-SVG-31` | C6 | Claude Code / Codex CLI / Cursor Agent 在终端下与 `HTTP_PROXY` / TUN 交互边界 | CLI 运行时出站环境变量图 | `TK-209` |
| `TK-SVG-32` | C6 | MCP Server 本地 Stdio vs 远程 SSE/HTTP 代理透传与证书信任链 | AI IDE-MCP-远端 API 三段链 | `TK-212` |
| `TK-SVG-33` | C6 | Docker Daemon (`daemon.json`) vs `docker buildx` BuildKit 容器内代理穿透架构 | 宿主机-BuildKit-容器网络桥 | `TK-216` |
| `TK-SVG-34` | C6 | Git HTTPS vs `ssh.github.com:443` 走 SOCKS5/HTTP `ProxyCommand` 隧道示意图 | Git 客户端多通道隧道图 | `TK-215` |
| `TK-SVG-35` | C6 | `curl --trace-time` 耗时拆解与 `tcpdump` 在 TUN0/eth0 双接口抓包定位流 | 抓包双点对照与阶段计时条 | `TK-224` |
| `TK-SVG-36` | C6 | Windows Hyper-V / WinNAT 动态保留端口 (`ExcludedPortRange`) 冲突排查图 | 端口段冲突检测与重分配图 | `TK-225` |
