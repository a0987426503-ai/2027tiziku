# TASK 05 — Chrome 真实浏览器终轮回归验收报告

- **执行命令**：`npm.cmd run verify:chrome`（`scripts/chrome-qa.mjs`，执行于末次修改之后）
- **浏览器引擎**：`C:\Program Files\Google\Chrome\Application\chrome.exe`（Headless Chrome + CDP 真实渲染）
- **执行耗时**：`1m58s`
- **退出码**：`0`（`status: "CHROME_QA_PASSED"`）

---

## 一、核心逐项验收记录

1. **全量 URL HTTP 200 访问验证**：
   - 覆盖 `22` 个全站枢纽与协议路由（含 `/`, `/airports/`, `/airports/shanyue/`, `/pricing/`, `/coupons/`, `/library/`, `/faq/`, `/diagrams/`, `/search/`, `/go/shanyue/`, `/disclaimer/`, `/sitemap.xml`, `/rss.xml`, `/llms.txt`, `/robots.txt`, `/search-index.json`）外加全部 **`250` 篇**文章 `/articles/<slug>/`，共 **`272` 条 URL 100% HTTP 200**。
2. **250 篇文章逐篇 Chrome 真实渲染与四视口响应验收** (`planning/task04-chrome-250-acceptance.json`)：
   - **桌面 `1440×900` 全量遍历**：`250 / 250 PASSED`（每篇均校验标题、H1、正文 `>= 400` 字符、完整代码块、参考外链、`>= 4` 条 FAQ 折叠/联动块、`>= 3` 个 `/faq/?shelf=...` 双向跳转、`svgCanvasCount === 1`、`brokenAssets === 0`、页脚隐藏禁忌、无横向溢出）。
   - **三档移动/平板分组全量覆盖**：`250 / 250 PASSED`（`768×1024`: 84 篇，`390×844`: 83 篇，`360×800`: 83 篇），底部 4 键 Tab Bar 在全部移动端/平板正常显示且零横向溢出。
   - **文章交互测试**：点击复制代码显示 `已复制`，点击折叠问答成功切换 `is-open`。
3. **首页决策工作台、算价台、576 FAQ 与 36 SVG 全量交互验收**：
   - 首页桌面 20 张品牌卡完整；预算档筛选命中 `当前匹配：7 / 20 家品牌`；对比篮勾选 2 家后弹出并计数 `2`；六馆书架切换正常；移动端 Bottom Sheet 正常开启。
   - `/pricing/` 切换 `2×` 倍率后单价从 `¥0.158/GB -> ¥0.317/GB` 实时重算。
   - `/faq/` 实测 DOM 完整渲染 `576` 条；C1–C6 分类按钮各自精确筛选 `96` 条；检索 `shanyue` (`34`) / `excludedportrange` (`3`) / `annual_total` (`6`) 正常；全部收起 `0`、全部展开 `576`；URL `/faq/?shelf=C3&q=xhttp` 预过滤正常；`/faq/?shelf=C5#TK-FAQ-385` 自动展开并可见；点击 FAQ 链接跳转正文后 `back()` -> `reload()` -> `forward()` 状态完整闭环。
   - `/diagrams/` 在 `1440×900` / `768×1024` / `390×844` / `360×800` 四档视口实测 `36` 张 `.tk-svg-canvas` 均具备 `role="img"` / `<title>` / `<desc>` 及正常包围盒、零溢出，筛选 `C4` 显示 `6` 张。
4. **浏览器运行健康度**：
   - `consoleErrors`: **`0`**
   - `pageErrors`: **`0`**
   - `networkErrors`: **`0`**
