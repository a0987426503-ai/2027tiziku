# TASK 03 · 全量静态构建与真实 Chrome 浏览器验收报告

**测试执行时间**：2026-12-11（对应最后一次源码调整 `.tk-toc-list` 之后的完整复测）  
**测试环境**：Windows + Node.js v24.21.0 + npm 11.19.0 + Astro ^7.5.0 + Google Chrome (`C:\Program Files\Google\Chrome\Application\chrome.exe`)

---

## 一、全链路门禁命令实测结果（`verify:all`）

执行命令：`npm.cmd run verify:all`  
退出码：**`0`**（总耗时 1m 32s 含 Chromium 验收串联）

| 门禁步骤 | 执行脚本 | 实测核心输出 | 退出码 |
|---|---|---|---|
| `verify:data` | `scripts/verify-core-data.mjs` | 20 家品牌 (#1 环球梯, #7 闪跃 shanyue)、61 套餐、6 SHA-256 锁、250 篇注册表全部吻合 | `0` |
| `verify:articles` | `scripts/audit-articles.mjs` | `auditedTotal: 250`, `uniqueLeads: 250`, `uniqueOpenings: 250`, `uniqueCodeBlocks: 252`, `maxBody10GramOverlapPct: 4.4`, `refDomainsCount: 72` | `0` |
| `typecheck` | `astro check && tsc --noEmit` | `Result (55 files): 0 errors, 0 warnings, 1 hint` | `0` |
| `build` | `astro build` | `310 page(s) built in 2.22s` | `0` |
| `verify:footer` | `scripts/verify-footer-and-feeds.mjs` | `310 HTML footers clean (0 Sitemap/RSS/llms.txt links) & 4 protocol files verified` | `0` |
| `verify:seo` | `scripts/seo-dist-check.mjs` | `310 HTML pages with unique titles, canonicals, meta robots, 541 valid JSON-LD blocks, 391 search-index rows` | `0` |
| `verify:links` | `scripts/link-integrity-check.mjs` | `checked 26958 internal href/src references across 310 pages, 0 broken` | `0` |
| `verify:similarity` | `scripts/similarity-check.mjs` | 对比 5 历史站 4,821 文档块：`exactTitleCollisions: 0`, `verbatimSentencesCopied: 0`, `maxPairwise12GramPct: 10.89`, `--tk-* isolated` | `0` |
| `verify:security` | `scripts/security-audit.mjs` | `scanned 317 dist artifacts, 0 leaks, _headers present` | `0` |
| `verify:indexnow` | `scripts/indexnow-verify.mjs` | `key 7c4e9a21b85f40d39e621c4a8d30f5b2.txt & sitemap.xml verified` | `0` |

---

## 二、真实 Google Chrome 与全量 250 篇文章 HTTP 200 验收（`verify:chrome`）

执行命令：`npm.cmd run verify:chrome` (`node scripts/chrome-qa.mjs`)  
退出码：**`0`**

```json
{
  "status": "CHROME_QA_PASSED",
  "httpTargetsChecked": 272,
  "articlesHttp200Verified": 250,
  "articlesDirStatsSample": "显示：42 / 250 篇已发布长文",
  "sampleArticlesDesktopVerified": 6,
  "viewportsVerified": ["1440x900", "768x1024", "390x844", "360x800"],
  "heroFilterSample": "当前匹配：7 / 20 家品牌",
  "compareTrayTested": true,
  "pricingCalcDelta": "¥0.158/GB -> ¥0.317/GB",
  "faqInteractive": {
    "stats1": "当前匹配：2 / 18 条核心问答",
    "openCount": 18
  },
  "navCycle": {
    "afterJumpUrl": "/airports/shanyue/",
    "afterBackReloadUrl": "/faq/",
    "afterFwdUrl": "/airports/shanyue/"
  },
  "mobileBottomSheetOpened": true,
  "consoleErrors": 0,
  "pageErrors": 0,
  "screenshotsDir": "planning/qa-screenshots/"
}
```

### Chrome 真机逐项验证细节
1. **250 篇全文 HTTP 访问测试**：本地启动预览服务器后，脚本逐一请求全部 250 条 `/articles/<slug>/` 与 22 条全站核心/协议路由（合计 **272 URL**），全部返回 **`HTTP 200`**，且验证每篇均含 `<h1>` 标题与精确匹配的 Canonical 标记。
2. **文章总目录筛选实测**：进入 `/articles/` 点击 `C3` 馆筛选按钮，计数器实时更新为 `显示：42 / 250 篇已发布长文`，250 条目录链接均指向正式正文详情页。
3. **六大主题馆代表文章桌面 1440px 详检**：依次在真 Chrome 打开 `TK-001` (C1)、`TK-043` (C2)、`TK-087` (C3)、`TK-135` (C4)、`TK-171` (C5)、`TK-226` (C6)，均无横向溢出 (`scrollWidth <= innerWidth`)、无缺段、均有 3 篇延伸阅读与 >=2 参考来源，页脚无禁止项，点击复制配置按钮及 FAQ 手风琴交互正常。
4. **移动端多视口 (`390x844` 与 `360x800`) 验证**：对带代码框长文章及首页完成多视口缩放实测，代码块内部滚动而不撑破页面，底部 4 键 Tab Bar 与 Bottom Sheet 正常显示，**控制台 Console 错误 0，运行时异常 0**。

---

## 三、实时渲染视觉截图归档清单（`planning/qa-screenshots/`）

- [home-desktop-1440.png](file:///D:/公司赞助/2027tiziku.blog/planning/qa-screenshots/home-desktop-1440.png)
- [articles-index-desktop-1440.png](file:///D:/公司赞助/2027tiziku.blog/planning/qa-screenshots/articles-index-desktop-1440.png)
- [article-detail-desktop-1440.png](file:///D:/公司赞助/2027tiziku.blog/planning/qa-screenshots/article-detail-desktop-1440.png)
- [article-detail-mobile-390.png](file:///D:/公司赞助/2027tiziku.blog/planning/qa-screenshots/article-detail-mobile-390.png)
- [pricing-desktop-1440.png](file:///D:/公司赞助/2027tiziku.blog/planning/qa-screenshots/pricing-desktop-1440.png)
- [shanyue-desktop-1440.png](file:///D:/公司赞助/2027tiziku.blog/planning/qa-screenshots/shanyue-desktop-1440.png)
- [faq-desktop-1440.png](file:///D:/公司赞助/2027tiziku.blog/planning/qa-screenshots/faq-desktop-1440.png)
- [home-tablet-768.png](file:///D:/公司赞助/2027tiziku.blog/planning/qa-screenshots/home-tablet-768.png)
- [home-mobile-390.png](file:///D:/公司赞助/2027tiziku.blog/planning/qa-screenshots/home-mobile-390.png)
- [home-mobile-360.png](file:///D:/公司赞助/2027tiziku.blog/planning/qa-screenshots/home-mobile-360.png)
- [mobile-sheet-390.png](file:///D:/公司赞助/2027tiziku.blog/planning/qa-screenshots/mobile-sheet-390.png)
