# 网站信息架构与全栈 SEO 技术规划 (`website-information-architecture.md`)

- **站点域名**：`https://2027tiziku.blog`
- **架构底座**：Astro 7 (`output: 'static'`) + TypeScript 严格模式 + Cloudflare Pages 兼容静态产物

---

## 1. 差异化导航架构设计（无悬停下拉菜单、无左侧固定黑栏）

为彻底打破历史博客“顶部 7 项悬停下拉菜单”或“左侧暗黑固定轨道”的固定套路，梯子库设计 **「桌面双层命令导航 + 移动端底部 App Tab Bar」** 的全新导航体系：

### 1.1 桌面端导航架构（`>= 1024px`）
1. **第一行 · 主功能工作栏 (`58px` 高度，Sticky 吸顶)**：
   - **左区（品牌锚点）**：`梯子库` Logo + `2027TIZIKU.BLOG` 徽章（返回 `/`）。
   - **中区（内置命令搜索框）**：宽度自适应的搜索框（提示 `搜索 20家机场 / 61款套餐 / 250篇手册 / 576条FAQ（按 / 聚焦）`），直接内联下拉匹配 Top 6 结果，回车直达 `/search/?q=...`。
   - **右区（4 个高纯度一级直链，零悬停下拉遮挡）**：
     - `机场档案` (`/airports/`) — 20 家核心品牌库与对比篮
     - `套餐算价` (`/pricing/`) — 61 档单 GB/倍率精算台（含优惠码 Tab 切换与 `/coupons/` 直达）
     - `专题文库` (`/library/`) — 6 大主题馆与 250 篇完整目录
     - `FAQ 与图示` (`/faq/`) — 576 条问答库与 36 张 SVG 图示入口
2. **第二行 · 场景与专题快选胶囊带 (`42px` 高度，常规文档流或轻粘附)**：
   - 清晰承担**二级高优先级直达入口**，单行胶囊可横向滚动且支持键盘 Tab 聚焦，彻底无需鼠标悬停展开大块遮罩下拉框：
     - `#1 环球梯` (`/airports/huanqiuti/`)
     - `#7 闪跃` (`/airports/shanyue/`)
     - `优惠核验` (`/coupons/`)
     - `C1 档案算价` (`/library/airport-audits/`)
     - `C2 客户端工程` (`/library/client-apps/`)
     - `C3 协议内核` (`/library/protocols/`)
     - `C4 专线路由` (`/library/network-routing/`)
     - `C5 隐私与DNS` (`/library/privacy-security/`)
     - `C6 AI与排障` (`/library/ai-troubleshooting/`)
     - `技术图示 (36)` (`/diagrams/`)
3. **页脚（双层档案跋文式 `.tk-colophon` · 严禁显示协议文件文字入口）**：
   - 视觉布局区别于历史 5 站均分 Grid：采用「上层品牌介绍 + 核心关键词胶囊导航带」→「中层非对称三列：一级核心栏目 / 二级专题分类 (C1–C6) / 关于本站与免责声明链接」→「下层独立免责声明摘要与商业合作披露 (AFF Disclosure) 横幅」。
   - **强制页脚屏蔽红线**：
     1. 页脚**不显示** `Sitemap` 文字入口；
     2. 页脚**不显示** `RSS 订阅` 文字入口；
     3. 页脚**不显示** `llms.txt` 文字入口；
     4. 不得在页脚其他栏目（如关于、站务、关键词带或版权栏）重复或变相添加上述三个入口；
     5. 不得为了隐藏页脚入口而修改标准 URL、Canonical、`robots.txt` 或 Sitemap 配置。

### 1.2 移动端导航架构（`< 1024px`，实测覆盖 `360×800` / `390×844` / `768×1024`）
- **顶部极简 Header (`52px`)**：左 Logo + 右「快捷搜索图标 (`/search/`)」与「全站索引菜单按钮（打开全屏/上拉目录）」。
- **底部固定 4 键 App Tab Bar (`56px + env(safe-area-inset-bottom)`)**：
  1. `首页` (`/`)
  2. `机场库` (`/airports/`)
  3. `算价/优惠` (`/pricing/`)
  4. `文库目录`（点击拉起 **Bottom Sheet 索引抽屉**，内分「6 大主题馆」「FAQ 576 & SVG 36」「合规与方法论」三组触控按钮，最小点击热区 `>= 44×44px`）。

---

## 2. 全站路由地图与 URL 规范

全站强制开启 `trailingSlash: 'always'` 与 `build.format: 'directory'`，所有路由均生成确定性静态目录 `index.html`：

| 路由路径 | 页面定位 | 页面数量 | 数据源依赖 |
| :--- | :--- | :---: | :--- |
| `/` | 决策工作台首页（过滤首屏 + 对比卡池 + 6馆书架 + 优惠标尺 + SVG/FAQ 预览） | 1 | `providers` / `plans` / `coupons` / `registry` / `diagrams` / `faqs` |
| `/airports/` | 20 家核心机场档案库总览（含多维筛选、对比篮） | 1 | `providers.json` + `plans.json` + `coupons.json` |
| `/airports/[brandId]/` | 单品牌深度档案页（含完整套餐、AFF 跳转、优惠三态、相关文章） | 20 | `providers.json` + `plans.json` |
| `/pricing/` | 61 档全量套餐对比矩阵 + 单 GB/倍率实时算价工作台 | 1 | `plans.json` + `data-issues-ledger.json` |
| `/coupons/` | 20 家优惠码三态核验台账（重点标注 `shanyue` 与光速云 `AMM` 边界） | 1 | `coupons.json` |
| `/library/` | 6 大主题馆总索引（C1–C6 馆藏概览） | 1 | `shelves.ts` + `registry.json` |
| `/library/[shelf]/` | 单馆专题聚合页（馆藏介绍 + 所属 SVG + 所属文章列表 + 精选 FAQ） | 6 | `shelves.ts` + `registry.json` + `diagrams` |
| `/articles/` | 250 篇文章完整注册索引页（支持按馆别、关键词筛选） | 1 | `registry.json` |
| `/articles/[slug]/` | 文章详情页（目录 TOC、正文、代码块复制、关联 SVG、关联 FAQ、上下篇/同馆推荐） | 250 | `articles/*.ts` + `diagrams` + `faqs.json` |
| `/diagrams/` | 36 张原创技术 SVG 总图库（支持按馆过滤与灯箱放大） | 1 | `diagrams.ts` |
| `/faq/` | 576 条独立 FAQ 知识库（即时搜索、馆别/专题过滤、一键展开、关联文章直跳、URL 状态保持） | 1 | `faqs.json` |
| `/search/` | 全站离线检索页（同时检索品牌、套餐、250 篇文章、576 条 FAQ、36 张 SVG） | 1 | `/search-index.json` |
| `/go/[brandId]/` | 规范化外链中转页（`noindex, nofollow` + `rel="sponsored noopener noreferrer"` + 静态兜底跳转按钮） | 20 | `aff-links.json` |
| `/methodology/`、`/changelog/`、`/about/`、`/disclaimer/`、`/404.html` | 数据方法论与误差披露、更新日志、关于、免责声明、404 页面 | 5 | 静态页面 |
| `/robots.txt`、`/sitemap.xml`、`/rss.xml`、`/llms.txt`、`/search-index.json` | 搜索引擎协议、标准站点地图、RSS Feed、大模型说明文件、离线搜索索引（前三者正常对外开放抓取，但严禁写入页脚文字入口） | 5 | Astro 构建生成 / `public/` 静态提供 |
| **预计总静态路由数** | — | **312+ 页面与资源** | **100% 静态产物** |

---

## 3. SEO、内链、搜索与 Cloudflare Pages 工程方案

1. **Canonical 与 Meta 规范**：
   - 全站由 `src/lib/seo.ts` 统一生成绝对路径 `<link rel="canonical" href="https://2027tiziku.blog/..." />`；`/go/[brandId]/` 与 `/404` 强制输出 `noindex, nofollow`，其余所有内容页明确 `index, follow`。
   - 每页具备唯一 `<title>`（带品牌后缀 `| 梯子库`）与 80–160 字高信息密度 `<meta name="description">`，以及完整 Open Graph (`og:title`, `og:description`, `og:url`, `og:type`, `og:site_name`) 与 Twitter Card 标签。
2. **结构化数据 (JSON-LD)**：
   - 首页：`WebSite`（带 `SearchAction` 指向 `/search/?q={search_term_string}`）+ `Organization`。
   - 文章详情页：`TechArticle` / `Article` + `BreadcrumbList`（首页 → 主题馆 → 文章）。
   - FAQ 页：`FAQPage`（精选核心结构化问答，避免超长单页 JSON 体积过大）+ `BreadcrumbList`。
   - 品牌档案页：`Product` / `Review` 合规中性摘要（不编造虚假星级评分）+ `BreadcrumbList`。
3. **Sitemap、RSS Feed、llms.txt 与 Robots.txt 完整保留规范**：
   - **Sitemap (`/sitemap.xml`)**：保留完整可访问的 `/sitemap.xml`（包含全部可索引内容页面：首页、20 家品牌档案、6 专题馆、250 篇文章、算价/优惠/FAQ/图示/合规页，自动过滤 `/go/*` 与 `/404*`；若由 `@astrojs/sitemap` 生成 `sitemap-index.xml`，同步提供确定性 `/sitemap.xml` 入口或索引确保 `/sitemap.xml` 与 `robots.txt` 完全对齐并直接返回 HTTP 200 XML）。
   - **RSS Feed (`/rss.xml`)**：构建期由 `src/pages/rss.xml.ts` 输出符合 RSS 2.0 规范的完整订阅 XML（`application/rss+xml; charset=utf-8`），包含站点元信息与最新核心工程文章条目，并在 `<head>` 可选保留标准 `<link rel="alternate" type="application/rss+xml" ...>` 供阅读器自动发现，但**绝不写入页脚文字入口**。
   - **llms.txt (`/llms.txt`)**：于根目录 `public/llms.txt`（或 `src/pages/llms.txt.ts`）保留完整 `text/plain; charset=utf-8` 站点索引摘要（概述 20 家核心数据锁边界、6 大主题馆导航、核心页面 URL 与禁止虚构引用提示），开放所有 AI/搜索引擎正常抓取，**绝不写入页脚文字入口**。
   - **Robots.txt (`/robots.txt`)**：`User-agent: *`、`Allow: /`、`Disallow: /go/`，并保留准确声明 `Sitemap: https://2027tiziku.blog/sitemap.xml`；严禁屏蔽 `/sitemap.xml`、`/rss.xml`、`/llms.txt`。
4. **全站与文章-FAQ 双向内链架构**：
   - **双向闭环**：每篇文章详情页 (`/articles/<slug>/`) 顶部带面包屑与馆内目录返回链接 (`/library/<shelf>/` 与 `/articles/`)，底部必含「同馆延伸 3 篇 + 关联品牌档案 1–2 个 + 本篇绑定的 FAQ 折叠区（附跳往 `/faq/?shelf=...` 全库入口）+ 关联技术 SVG 1 张」；
   - **FAQ 反向导流**：`/faq/` 的每条问答（共 576 条）均绑定真实存在的 `relatedArticleSlug`，提供一键直达 `/articles/<slug>/` 按钮，形成「文章目录 ↔ 文章详情页 ↔ FAQ 知识库」无断点双向导航。
5. **离线搜索（Zero-Backend Search）**：
   - 构建期生成 `/search-index.json`，囊括 20 家机场 + 61 款套餐 + 250 篇文章 + 576 条 FAQ + 36 张 SVG 的轻量索引（字段压缩至 `< 450KB` gzip），支持完全离线本地预览（`file://` 或本地 HTTP）与线上零延迟检索。
6. **IndexNow 集成**：
   - 预置 `scripts/indexnow-verify.mjs` 与 `scripts/indexnow-submit.mjs`（TASK 02/05 生成 Key 文件并校验 URL 清单，TASK 01 期间不触发任何外网推送）。
7. **Cloudflare Pages 兼容与性能安全策略**：
   - 纯静态构建 (`dist/`) + `public/_headers` 安全响应头（`X-Content-Type-Options: nosniff`、`X-Frame-Options: DENY`、`Referrer-Policy: strict-origin-when-cross-origin`、`Permissions-Policy`）；
   - 不使用任何需要 Node 运行时的 SSR 适配器或未白名单外域脚本/CDN 字体，保障首屏零外部阻塞请求，Lighthouse 性能与可访问性达标；
   - 所有 `/go/[brandId]/` 跳转必须带 `rel="sponsored noopener noreferrer"`，并通过 `security-audit.mjs` 检查无 XSS、无 `innerHTML` 注入用户输入、无泄漏本机路径或私钥。
