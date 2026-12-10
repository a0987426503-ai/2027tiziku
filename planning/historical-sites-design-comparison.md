# 历史博客设计系统与架构深度对比报告 (`historical-sites-design-comparison.md`)

- **核查范围**：`tiziznz2027.mom`、`tizizhijia2027.click`、`jichangtu2027.top`、`2027kexueshangwang.homes`、`2027jichangku.homes`（5 个真实本地项目，只读检查源码 `src/`）
- **核心目标**：建立**差异化防重矩阵**，确保新项目 `梯子库（2027tiziku.blog）` 在视觉系统、首页结构、导航架构、内容组织、卡片列表、交互组件、移动端体验与 SVG 绘图语言上实现 100% 原创区隔。

---

## 1. 五大历史博客逐项拆解对比表

| 对比维度 | 1. `tiziznz2027.mom` (梯子指南针2027) | 2. `tizizhijia2027.click` (梯子之家2027) | 3. `jichangtu2027.top` (机场图) | 4. `2027kexueshangwang.homes` (2027科学上网) | 5. `2027jichangku.homes` (2027机场库) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **视觉主题** | 现代航海星盘与制图编年风 | 瑞士建筑杂志 × 家居工作室 | 四线地铁拓扑图谱风 | 精密工程蓝图风 (Daylight Cobalt) | 矿石冷岩档案库 × 工程终端 |
| **CSS 命名空间** | `--zn-*` | `--zh-*` | `--jt-*` | `--kx-*` | `--jk-*` |
| **核心色彩系统** | 暖米白 `#FAF9F6` + 深海青 `#0B4F6C` + 黄铜金 `#B87D14` | 雪瓷白 `#FAFAF8` + 曜石黑 `#141413` + 朱砂红 `#C93B2B` | 纯白 `#FFFFFF` + 微云灰 `#F5F7FA` + 松石翠 `#059669`（及紫/青/赭四线） | 冷灰 `#f2f5f9` + 钴蓝 `#1d4ed8` + 深海军蓝 `#0f294a` | 冷岩 `#F3F5F8` + 深曜青墨侧栏 `#0D1520` + 铜绿/钴蓝 |
| **字体栈** | 纯无衬线 (`PingFang SC` / `Microsoft YaHei UI`) + `ui-monospace` | 无衬线 (`PingFang SC` / `HarmonyOS Sans SC`) + `JetBrains Mono` | 无衬线 + `JetBrains Mono` | `IBM Plex Sans` + `IBM Plex Mono` | 无衬线 (`HarmonyOS Sans SC`) + `JetBrains Mono` |
| **桌面导航架构** | 顶部 Sticky Header（7 项：2 直显 + 5 个 hover 下拉菜单 `.zn-nav-dropdown`） | 顶部 Header（多频道 + `.zh-dropdown` 下拉菜单） | 顶部 Header（航线色标 + `.jt-dropdown` 下拉菜单） | 顶部双层栏（Topbar + 子条，无下拉，直接链接到 27 篇老路由） | 顶部简栏 + **左侧固定深色轨道侧栏 `.jk-rail`**（4 直链 + 1 全宽知识抽屉） |
| **移动端布局** | 汉堡按钮触发全屏抽屉菜单 | 汉堡按钮触发移动端抽屉 | 汉堡按钮触发移动端抽屉 | 汉堡按钮切换 `.kx-mobile-drawer` | 汉堡按钮触发 `.jk-rail` 抽屉化 |
| **首页结构** | 1. Masthead → 2. A组20家推荐矩阵 → 3. 知识航道 → 4. 原创原理图速览 → 5. B组扩展库 → 6. FAQ | 1. Masthead → 2. 20家公开参数与单GB账本表 → 3. 全栈知识矩阵 → 4. 算价预览 → 5. 高频问答 | 1. 交互坐标图舞台 → 2. 20家手风琴名录 → 3. 四线地铁横向导览 → 4. 算价实验台与SVG舞台 → 5. FAQ | 1. Hero → 2. 旗舰环球梯卡片 → 3. 用户问题入口 → 4. 速查表 → 5. 年付/月付账目拆解 → 6. FAQ | 1. 档案检索台 Masthead → 2. 旗舰卡片 → 3. VAULT-20 主从规格浏览器 → 4. KB-8 八域索引 → 5. AUDIT 优惠台账 → 6. SVG-34 → 7. FAQ |
| **核心列表/卡片形态** | 标准榜单表 + B组目录卡片 | 建筑网格粗线账本表（含 4 列参数） | 交互坐标散点图 + 手风琴折叠名录 | 问题导向卡片 + 简版对照表 | 左侧列表 + 右侧详情面板的主从浏览器 (`VaultExplorer`) |
| **内容分类体系** | 9 个 `[hub]` 路由（含 B 组目录） | 场景/客户端/协议/网络/AI/安全/排障多独立目录 | 4 条地铁线路分类（绿/紫/青/赭） | 5 个板块（仅 27 篇起步规模） | 8 大工程技术域 (`D1`–`D8` `/kb/[domain]/`) |
| **文章数 / 模板** | ~249 篇（`ArticleLayout.astro`） | 250 篇（`articles/[slug].astro`） | 250 篇（`articles/[slug].astro`） | 27 篇（早期示范底座） | 250 篇（`articles/[slug].astro`） |
| **FAQ 组织方式** | `faqs.ts` (14) + `faq-reserve.ts` (80) = 94 条（按 6 类组织） | `faqs.json` **601 条**（单页检索筛选） | `faqs.json` **604 条**（单页分类过滤） | `faq.ts` 核心 FAQ 注册表 | `faqs.json` **570 条**（关联 D1–D8 域） |
| **SVG 技术图示** | 首页内嵌简单示意图 | `DiagramSvg.astro` 内置 **4 张**基础 SVG | `DiagramSvg.astro` 内置 **2 个** `<svg>` 模板容器 | 无独立技术 SVG 图库 | `diagrams.ts` + `svg-renderers-a/b.ts` **34 张**独立绘制 SVG |
| **SEO 与检索** | Canonical、Sitemap、JSON-LD、离线 `search-index.json` | 同左 + IndexNow 脚本 + 链接完整性检查 | 同左 + 相似度检查 | 同左 + `seo-audit.json.ts` | 同左 + 全量 250 篇逐条 E2E 访问与 Chrome QA |

---

## 2. 历史站点共性短板与梯子库避坑方向

1. **避免同质化首页五段式**：前 4 个站点普遍沿着「首屏大标题 → 20 家列表 → 知识分栏 → 算价 → FAQ」的纵向堆叠往下排；而第 5 站采用左侧暗黑固定轨（Sidebar Rail）。`梯子库` 必须打破这两种模式：采用 **「双栏决策工作台首屏 + 可勾选对比篮的索引卡池 + 专题书架页内 Tab + 优惠三态条 + 图廊与折叠抽屉」**。
2. **避免“顶部下拉菜单”或“左侧固定黑栏”**：`tiziznz2027.mom`、`tizizhijia2027.click`、`jichangtu2027.top` 全是顶部 `hover` 下拉菜单；`2027jichangku.homes` 是左侧黑栏。`梯子库` 采用 **顶部命令搜索栏 + 4 枚精简直链 + 第二行可横滑胶囊快选带**，桌面端零悬停遮挡；移动端采用 **底部 4 键固定 Tab Bar + 上拉目录 Sheet**，提供真正的单手应用感。
3. **避免纯冷色无衬线工程风撞车**：历史站全部使用纯无衬线标题，且最近两站（`2027kexueshangwang`、`2027jichangku`）偏冷灰+钴蓝。`梯子库` 切换至 **暖亚麻纸白 `#FBF9F5` × 深松林绿 `#14533C` × 暖琥珀 `#C86D1A`**，并引入 **衬线展示标题 (`Noto Serif SC`) + 无衬线正文 + 等宽数值表** 的图书索引库质感。
4. **避免内容域命名撞车**：历史 `D1`–`D8` 与 4 线地铁已固定在旧站。`梯子库` 独立重组为 **6 大主题馆 (`C1`–`C6` `/library/<shelf>/`)**，并且每篇文章的标题、关键词与切入角与已采集的 **1,025+ 条历史文章标题库** 做程序化查重，杜绝“换词凑篇”。
