# 全站质量门禁与真实浏览器验收体系 (`quality-gates-and-acceptance-plan.md`)

- **站点名称**：梯子库 (`https://2027tiziku.blog`)
- **核心原则**：**绝不能将 `astro build` 成功等同于网站功能正常！** 全站必须通过 17 项工程、内容、安全与真 Chrome 浏览器多视口交互验收门禁，方可进入上线审批。

---

## 1. 静态工程与数据内容门禁（Gate 01 – Gate 11）

| 门禁编号 | 门禁名称 | 拟建执行脚本 | 强制通过阈值与拦截红线 |
| :---: | :--- | :--- | :--- |
| **Gate 01** | **核心机场数据完整性** | `scripts/verify-core-data.mjs` | 20 家核心品牌顺序锁 (`#1 huanqiuti`、`#7 shanyue`、`#8 jilian` … `#20 kuaili`)；61 款套餐完整；`shanyue` 4 档套餐价格/流量/周期锁、优惠码 `shanyue` 及 AFF `https://pps123.flashleapaff.com/#/?code=bXTk7wDp`；光速云 `AMM` + `recorded_pending_checkout`；零排除池/同行品牌词出现 |
| **Gate 02** | **核心 JSON SHA-256 锁** | `scripts/verify-core-data.mjs` (`prebuild`) | `src/data/core/` 下 6 个 JSON 的 SHA-256 必须 100% 匹配 `sync-manifest.json`，任何未授权改动立即中止构建 |
| **Gate 03** | **250 篇文章数量与正文质量** | `scripts/audit-articles.mjs` | `registry.json` 与已编译文章正文精确 `=== 250` 篇；唯一 ID/Slug/Title/PrimaryKeyword 均为 `250/250`；无空段/占位符/TODO；每篇实字数 >= 1,600 字符且含结构化配置块/验证步骤/参考文献 |
| **Gate 04** | **576+ FAQ 数量与交互契约** | `scripts/audit-faqs.mjs` + Chrome E2E | `faqs.json` 记录数 `>= 570`（目标 576）；问题 100% 唯一、回答 `>= 70` 字、2-gram/4-gram 去模板化检测；100% 绑定存在的 `relatedArticleSlug` |
| **Gate 05** | **36+ 原创 SVG 几何边界** | `scripts/audit-diagrams.mjs` | 图表总数 `>= 34`（目标 36）；每张拥有唯一 `<svg viewBox>`、实际绘制节点/路径，检测 `<text>` 坐标与安全边界（左右内边距 `>= 20px`、无负坐标或超出 `viewBox` 越界） |
| **Gate 06** | **TypeScript / Astro 类型检查** | `npm.cmd run typecheck` | `astro check && tsc --noEmit` 返回 `0 errors`，无类型隐式 `any` 逃逸 |
| **Gate 07** | **全站静态构建** | `npm.cmd run build` | 生成纯静态 `dist/` 目录，页面总数 >= 310（含首页、20 品牌页、20 `/go/`、250 文章页、6 专题馆页、算价/优惠/FAQ/图示/搜索/合规页），零构建告警 |
| **Gate 08** | **SEO、协议资源与页脚隐藏门禁** | `scripts/seo-dist-check.mjs` + `scripts/verify-footer-and-feeds.mjs` | 校验所有索引页 `<title>` 唯一、`<meta name="description">` 非空、`<link rel="canonical">` 匹配 `https://2027tiziku.blog/.../`、`/go/*` 与 `404.html` 含 `noindex`、JSON-LD 可解析；校验 **`dist/sitemap.xml`、`dist/rss.xml`、`dist/llms.txt`、`dist/robots.txt`** 存在且格式合法、`robots.txt` 含正确 `Sitemap: https://2027tiziku.blog/sitemap.xml` 且不屏蔽三者；**强制断言全站所有 `<footer>` HTML 内不得包含 `sitemap`、`rss`、`llms.txt` 文字或超链接入口**，同时核验页脚 7 大专属板块（品牌介绍、一级栏目、二级分类、关键词导航、关于、免责、商业披露）存在且完整 |
| **Gate 09** | **全站内链完整性** | `scripts/link-integrity-check.mjs` | 扫描 `dist/` 全部 HTML `href` / `src` / `#anchor`：断链（404）、缺失资源文件（CSS/JS/SVG）、孤立无入链文章必须全部为 **`0`** |
| **Gate 10** | **跨站原创度与防重检查** | `scripts/similarity-check.mjs` | 站内 250 篇文章标题与正文两两比对无抄袭洗稿；与 6 个历史项目（1,025+ 篇标题与正文样本）标题重名率为 `0%`，正文结构/高相似度越界为 `0` |
| **Gate 11** | **安全与合规审计** | `scripts/security-audit.mjs` | 无硬编码私钥/Token、无本机绝对路径（`D:\` / `C:\Users\`）泄露进 `dist/`、无 `dangerouslySetInnerHTML` 拼接用户输入、外链含 `rel="sponsored noopener noreferrer"`、`public/_headers` 安全头配置完整 |

---

## 2. 真实 Google Chrome CDP 浏览器与离线可用性验收（Gate 12 – Gate 17）

全部通过本地 Node HTTP 静态服务器（模拟真实生产路径）+ **Google Chrome `158.0.8127.109` CDP 无头真实渲染驱动** + 离线预览真实点击验证执行：

| 门禁编号 | 验收场景 | 具体执行检查项与断言 |
| :---: | :--- | :--- |
| **Gate 12** | **真实 Chrome 页面与协议资源 HTTP 验收** | 启动本地 HTTP 服务托管 `dist/`，逐类挂载关键路由（`/`、`/airports/`、`/airports/huanqiuti/`、`/airports/shanyue/`、`/pricing/`、`/coupons/`、`/library/`、`/library/airport-audits/`、`/articles/`、代表文章页、`/diagrams/`、`/faq/`、`/search/`），并实际 HTTP GET 验证 **`/sitemap.xml`、`/rss.xml`、`/llms.txt`、`/robots.txt`** 均返回 `200 OK` 与合法载荷；断言页面 `console.error === 0`、`pageerror === 0`、HTTP 4xx/5xx 资源请求 `=== 0` |
| **Gate 13** | **桌面及移动端四档视口布局** | 强制在真实 Chrome CDP 下检验 **4 个视口**：**`360×800`**、**`390×844`**、**`768×1024`**、**`1440×900`**。断言 `document.documentElement.scrollWidth <= window.innerWidth`（零横向溢出）、顶部命令栏与底部 4 键 Tab Bar 无遮挡错位、SVG 与表格在 360px 下不溢出、点击热区 `>= 44×44px`，留存全视口真实截图至 `planning/qa-screenshots/` |
| **Gate 14** | **250 篇文章逐一 HTTP 访问与正文渲染** | 自动化遍历全部 250 条 `/articles/<slug>/` 发送真实 HTTP 请求：HTTP `200` 达成 `250/250`、`<h1>` 存在且与注册表标题一致、正文长度与 TOC 锚点可点击、无空壳页 |
| **Gate 15** | **576 条 FAQ 加载、交互与三端双向导航测试** | 在真实 Chrome 中访问 `/faq/`：断言页面完整加载 **576 条**问答数据（`>= 570`）、测试输入关键词实时检索、切换 6 馆分类筛选、单条/批量展开与收起确认 `aria-expanded` 与正文可见；随后实测 **文章目录 (`/articles/` & `/library/[shelf]/`) → 文章详情页 (`/articles/[slug]/`) → 底部绑定 FAQ → `/faq/?shelf=...` → 点击关联文章回到详情页** 的完整双向导航链路 |
| **Gate 16** | **浏览器刷新、前进与后退状态一致性** | 在 Chrome 中执行真实交互链路：`/faq/?shelf=C1` → 筛选并点击跳转文章 → 执行 `history.back()` / `Page.reload()` / `history.forward()`，验证页面不报错、筛选参数/内容状态与滚动/交互控件依旧可用；同步测试首页「3 秒选型过滤」「对比工作篮」「专题书架 Tab」「算价器倍率滑块/输入」在刷新与回退后的健壮性 |
| **Gate 17** | **离线预览真实点击测试** | 生成独立可双击离线浏览包，模拟无后端 API 环境下使用浏览器直接点击导航、Tab 切换、单 GB 算价器、复制优惠码、离线 `/search-index.json` 搜索与 `/faq/` 展开，确认离线可用率 `100%` |

---

## 3. 验收执行四态真实分类准则（贯穿 TASK 01-R 至 TASK 05）

任何阶段总结报告必须严格将所有检查项划分为以下四类，禁止混淆「规划已写」与「测试已跑通」：
1. **已实际执行并通过**：必须附真实命令行、退出码 (`0`) 与工具输出的实测数字/哈希；
2. **已执行但未通过**：如实记录报错原因与未闭合缺陷，不得跳过；
3. **尚未执行**：例如当前 TASK 01-R 阶段中所有依赖 TASK 02–05 构建产物（`dist/`、250 篇 HTML、576 条 JSON、Chrome 真实访问与 4 视口截图）的 Gate 03–17，必须明确标注为「尚未执行（待后续建站后实测）」；
4. **需要人工核实**：如闪跃官网原图归档、光速云 `AMM` 结账页实单抵扣验证、20 家实时晚高峰速度/延迟/AI 解锁探针、外部关键词商业月搜索量与 KD。

---

## 4. TASK 01 执行与发布顺序约束

- TASK 01（当前阶段）：**仅完成规划文档与规划一致性检查**，严禁初始化 Astro 源码或提前开发 TASK 02。
- 待用户审阅批准 TASK 01 报告后，依次推进：
  - **TASK 02**：Astro 7 工程初始化、核心 20 家 JSON 只读导入与 SHA-256 锁、设计令牌 `--tk-*`、全新导航与首页工作台、算价/优惠/对比/搜索与占位路由落地；
  - **TASK 03**：生产首批核心高优先级长文、36 张原创 SVG 绘图引擎与基础浏览器测试；
  - **TASK 04**：补齐完整 250 篇深度文章与 576 条非模板 FAQ 知识库；
  - **TASK 05**：运行 Gate 01–17 全量自动化脚本 + Chrome 多视口真浏览器验收并归档截图证据，确认全绿后等待用户上线部署指令。
