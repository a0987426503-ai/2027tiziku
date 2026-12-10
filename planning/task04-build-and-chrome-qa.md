# TASK 04 — 全站构建、安全与真实 Chrome 四视口回归验收报告

## 一、静态构建与自动化门禁执行摘要 (`npm.cmd run verify:all`)

执行命令：`npm.cmd run verify:all`（退出码 `0`，耗时 `1m24s`）：

| 门禁命令 | 检验范畴 | 实际观测输出摘要 | 结果 |
| :--- | :--- | :--- | :--- |
| `verify:data` | 核心数据完整性与 6 份 SHA-256 锁 | `20 core providers (#1 huanqiuti, #7 shanyue), 61 plans, 6 SHA-256 locks, 250-article registry intact.` | `PASSED` |
| `verify:articles` | 250 篇文章质量、代码块与引文域名 | `auditedTotal: 250, uniqueLeads: 250, uniqueCodeBlocks: 252, maxBody10GramOverlapPct: 4.4, refDomainsCount: 72` | `PASSED` |
| `verify:faqs` | 576 条 FAQ 完整性、覆盖率与查重 | `auditedCount: 576, withExamples: 195, boundArticlesCount: 250, maxQuestion6GramPct: 39.13, maxAnswer10GramPct: 19.82` | `PASSED` |
| `verify:svgs` | 36 张 SVG 几何边界、字体宽度与结构唯一性 | `auditedSvgs: 36, uniqueStructuralSignatures: 36` | `PASSED` |
| `typecheck` | `astro check && tsc --noEmit` | `0 errors, 0 warnings, 0 hints` | `PASSED` |
| `build` | `astro build` 全站静态编译 | `310 page(s) built in 2.33s` | `PASSED` |
| `verify:footer` | 页脚禁忌与 4 个协议文件存留检查 | `310 HTML footers clean (0 Sitemap/RSS/llms.txt links) & 4 protocol files verified.` | `PASSED` |
| `verify:seo` | 标题/描述唯一性、Canonical、Robots、JSON-LD、索引 | `310 HTML pages with unique titles, canonicals, meta robots, 541 valid JSON-LD blocks, 949 search-index rows.` | `PASSED` |
| `verify:links` | 全站站内链接与资源可达性扫描 | `checked 28358 internal href/src references across 310 pages, 0 broken.` | `PASSED` |
| `verify:similarity` | 跨历史 5 站文章相似度对照审计 | `historicalDocsScanned: 4821, exactTitleCollisions: 0, verbatimSentencesCopied: 0, maxPairwise12GramPct: 10.19` | `PASSED` |
| `verify:security` | 密钥、绝对路径隐私泄漏与安全头核查 | `scanned 317 dist artifacts, 0 leaks, _headers present.` | `PASSED` |
| `verify:indexnow` | IndexNow 钥匙文件验证及人工提交解耦检查 | `key 7c4e9a21b85f40d39e621c4a8d30f5b2.txt & sitemap.xml verified (manual submit decoupled from build).` | `PASSED` |

## 二、依赖安全漏洞扫描 (`npm.cmd audit --omit=dev`)

- 执行命令：`npm.cmd audit --omit=dev`
- 输出结果：`found 0 vulnerabilities`（退出码 `0`）

## 三、真实 Google Chrome CDP 四档视口验收 (`npm.cmd run verify:chrome`)

执行命令：`npm.cmd run verify:chrome`（使用本机 `C:\Program Files\Google\Chrome\Application\chrome.exe`，退出码 `0`，耗时 `1m50s`）：

1. **HTTP 200 逐页实访**：`272` 条核心路由与全量 `250` 篇文章 `/articles/<slug>/` 均返回 `200`，含合规 `<h1>` 与 Canonical URL。
2. **250 篇文章逐篇真实浏览器渲染 (`planning/task04-chrome-250-acceptance.json`)**：
   - `1440×900` 桌面全量遍历：`250 / 250 PASSED`（`bodyChars >= 400`, `codeBlocksValid`, `faqCount >= 4`, `faqBacklinksCount >= 3`, `svgCanvasCount === 1`, `brokenAssets === 0`, `overflow === false`）。
   - 多视口分组全量覆盖：`250 / 250 PASSED`（`768×1024`: 84 篇，`390×844`: 83 篇，`360×800`: 83 篇）。
   - `failedCount: 0`、`consoleErrorsCount: 0`、`pageErrorsCount: 0`、`networkErrorsCount: 0`。
3. **四档视口首页 + FAQ + SVG 页面检查 (`planning/task04-chrome-acceptance.json`)**：
   - `1440×900` / `768×1024` / `390×844` / `360×800` 均证实 `scrollWidth <= innerWidth`（零横向溢出），移动底栏 `.tk-bottom-bar` 及上拉 Bottom Sheet 正常开启。
   - `/faq/` 实测 `576` 条加载完整，筛选/搜索/全展开/全收起/URL 参数/Hash 跳转/刷新后退前进全部正常。
   - `/diagrams/` 实测 `36` 张 `.tk-svg-canvas` 完整加载且无障碍标签完备。
4. **屏幕视觉采样留档**：
   - `planning/qa-screenshots/faq-576-desktop-1440.png`
   - `planning/qa-screenshots/diagrams-36-desktop-1440.png`
   - `planning/qa-screenshots/diagrams-36-mobile-360.png`
   - `planning/qa-screenshots/article-detail-desktop-1440.png` / `article-detail-mobile-390.png` / `home-desktop-1440.png` / `home-mobile-390.png` / `home-mobile-360.png` / `home-tablet-768.png` 等。
