# 全站关键词研究与搜索意图矩阵 (`keyword-research-plan.md`)

- **目标站点**：梯子库 (`https://2027tiziku.blog`)
- **关键词总规划**：**250 个唯一主关键词**（1:1 绑定 250 篇原创文章，禁止任何两篇文章共享同一主关键词）+ 核心聚合页商业词/工具词矩阵 + 576 条长尾问答词。
- **诚实声明**：本机当前未接入 Google Ads Keyword Planner / Semrush / Ahrefs 付费 API，因此所有外部月搜索量（MSV）与关键词竞争度（KD）均标注为「待验证（站点上线后由 GSC / Bing Webmaster 实测数据校正）」，严禁虚构搜索量数值。

---

## 1. 全站级核心聚落与聚合页关键词分配（避免与 250 篇文章互相蚕食）

| 页面类型 | 目标路由 | 核心主词（Head Terms） | 搜索意图 | 与单篇文章的防蚕食边界 |
| :--- | :--- | :--- | :--- | :--- |
| **首页** | `/` | `梯子库`、`2027机场推荐`、`2027梯子评测`、`稳定IEPL机场库` | 导航 / 商业比较 | 聚合 20 家索引卡、算价入口与 6 馆导览，不替代单品牌深度评测 |
| **机场索引库** | `/airports/` | `20家核心机场对比`、`IEPL IPLC 专线机场名单` | 商业调查 | 提供 20 家锁定序筛选与 3 家对比篮，单品牌词留给 `/airports/<brandId>/` |
| **品牌档案页** (×20) | `/airports/<brandId>/` | `<品牌名>怎么样`、`<品牌名>官网AFF`、`<品牌名>优惠码`、`<品牌名>套餐价格` | 品牌交易/调查 | 聚焦基础档案、套餐、优惠码核验与 AFF 跳转；延伸横评/排雷留给 C1 文章 |
| **套餐算价台** | `/pricing/` | `机场单GB价格计算器`、`年付按月重置和整年总量区别` | 工具 / 精算 | 提供 61 档交互算价工具，方法论长文放 C1 专题 |
| **优惠核验台** | `/coupons/` | `2027机场优惠码汇总`、`光速云AMM优惠码`、`闪跃shanyue优惠码` | 交易优惠 | 聚焦三态证据状态与即时复制；优惠规则解析归文章 |
| **专题文库总目** | `/library/` | `科学上网工程手册`、`跨境代理全栈教程库` | 信息聚合 | 分 6 大馆导航；具体实操长尾词一对一映射 `TK-001`~`TK-250` |
| **技术图示库** | `/diagrams/` | `代理协议原理图`、`Fake-IP与TProxy原理图` | 信息 / 可视化 | 聚合 36 张 SVG 原理解剖图并互链对应文章 |
| **FAQ 知识库** | `/faq/` | `梯子常见问题解答`、`机场买前必看FAQ` | 问答 / 长尾 | 承载 576 条精准问答并导流至深度文章 |

---

## 2. 6 大主题馆关键词聚类与搜索意图分布

| 馆号 | 主题馆 | 覆盖关键词簇（Clusters） | 主导搜索意图分布 | 典型高意图长尾词模式 |
| :---: | :--- | :--- | :--- | :--- |
| **C1** (42词) | 机场档案与算价审计 | 品牌对比、单 GB 精算、倍率损耗、年付陷阱、`lifetime_quota`、优惠码核验 | 商业调查 (65%) + 交易决策 (35%) | `环球梯和闪跃哪个更适合开发者`、`年付70GB整年总量和月重置差多少`、`不限时流量包当备用怎么选` |
| **C2** (44词) | 全端客户端与规则工程 | Clash Verge Rev、Mihomo、sing-box、FlClash、Shadowrocket、Stash、Karing、`.mrs`/`.srs`、Sub-Store | 实操教程 (80%) + 排错 (20%) | `Clash Verge Rev开启TUN后UWP无网络`、`sing-box 1.11 srs规则集配置`、`Sub-Store过滤高倍率节点正则` |
| **C3** (42词) | 传输协议与抗干扰内核 | VLESS Reality、XHTTP、AnyTLS、Hysteria 2、TUIC v5、SS-2022、uTLS、Mux/Padding | 技术原理 (55%) + 选型对比 (45%) | `VLESS XHTTP穿CDN原理`、`Hysteria 2 Brutal带宽参数设置`、`AnyTLS解决TLS套TLS特征` |
| **C4** (40词) | 专线路由与家庭网关 | IEPL vs IPLC、BGP Anycast、MTR 丢包、OpenWrt、HomeProxy、OpenClash、旁路由、PVE LXC | 工程架构 (60%) + 实操教程 (40%) | `OpenWrt 24.10 firewall4 HomeProxy设置`、`旁路由单臂防环流配置`、`MTR中间跳丢包怎么判读` |
| **C5** (40词) | DNS 隐私、IPv6 与安全防护 | Fake-IP、Redir-Host、DoH/DoQ、DNS 死锁、IPv6 AAAA 泄漏、WebRTC、SHA-256 校验、订阅安全 | 安全治理 (50%) + 原理排错 (50%) | `proxy-server-nameserver防DNS死锁`、`仅代理IPv4导致IPv6真实IP泄漏`、`订阅链接泄露后应急止损` |
| **C6** (42词) | AI 研发链路与故障排障 | Claude Code、Codex CLI、Cursor Agent、MCP Server、Docker BuildKit、Git 443、`curl trace-time`、`tcpdump`、Hyper-V 端口 | 研发工具 (50%) + 排障诊断 (50%) | `Claude Code终端走TUN还是HTTP_PROXY`、`Docker BuildKit构建拉取代理`、`Hyper-V占用7890端口排查` |

---

## 3. 防重复与反同质化关键词门禁规则

1. **一词一篇唯一锁定**：`articles-registry.json`（TASK 02 构建）强制校验 250 篇文章的 `primaryKeyword` 全局唯一；且任何主关键词不得与历史 5 站已用主关键词完全撞词。
2. **禁止“20 品牌 × 统一模板标题”批产**：C1 馆虽覆盖 20 家核心品牌，但 42 篇文章按**场景组合对比、计费机制审计、路线演进、风险模型**切分，绝不写 20 篇“XX 机场 2027 评测与优惠码”同构水文（品牌基础档案由 `/airports/<brandId>/` 承担）。
3. **上线后真实词库校正机制**：部署并接入 GSC / Bing Webmaster 后，每两周导出高展示低点击长尾词，反哺调整 FAQ 标题与文章 H2 锚点，保持自然流量持续增长。
