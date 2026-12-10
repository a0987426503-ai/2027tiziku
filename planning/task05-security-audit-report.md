# TASK 05 — 全站安全审计报告

## 一、构建产物安全扫描 (`npm run verify:security`)

- **扫描范围**：`dist/` 下全部 `317` 个 `.html`、`.js`、`.css`、`.json`、`.txt`、`.xml` 构建产物（脚本：`scripts/security-audit.mjs`）。
- **检查结论**：
  1. **敏感路径泄漏**：检查 `/[A-Z]:\\(?:Users|公司赞助|Windows)/i`，`0` 处泄漏（包括 250 篇正文与 576 条 FAQ 全量复核）。
  2. **凭证密钥模式**：检查 `sk-...`、`ghp_...` 及 `.env` 私密变量，`.env` 未创建/不存在，`.gitignore` 明确忽略 `.env` 与 `.env.*`，构建产物 `0` 处密钥模式。
  3. **危险 DOM / JSX API**：扫描 `dangerouslySetInnerHTML`、`eval(`、`document.write` 全部为 `0`；全站使用到的前端动态搜索展示（`BaseLayout.astro` 命令搜索栏 与 `search/index.astro`）均严格使用 `document.createElement` + `el.textContent` 构建节点（`innerHTML` 仅用于空串 `""` 清理容器），彻底规避 DOM-XSS 注入风险；服务端文章富文本渲染函数 `renderInlineRich` 预先执行 `escapeHtml` 转义全部 HTML 特殊字符后才替换行内标记。
  4. **外部链接安全性**：跨 310 页检查全部外链，`insecureHttpLinksCount: 0`（无外部明文 `http://` 跳转），全部出站推广与参考资料外链 `100%` 具备 `rel="noopener"` 与 `rel="noreferrer"`（推广中转还额外具备 `sponsored`）。

## 二、依赖供应链与安全头审计

1. **生产依赖漏洞审计 (`npm.cmd audit --omit=dev`)**：
   - 运行结果：**`found 0 vulnerabilities`**（退出码 `0`）。
2. **HTTP 安全响应头与反爬虫策略 (`public/_headers` → `dist/_headers`)**：
   - 全局 `/*` 部署 `X-Content-Type-Options: nosniff`、`X-Frame-Options: DENY`、`Referrer-Policy: strict-origin-when-cross-origin`、`Permissions-Policy: camera=(), microphone=(), geolocation=()`。
   - `/go/*` 额外下发 `X-Robots-Tag: noindex, nofollow`。

## 三、人工核实提示

- 静态站与浏览器安全基线已全部落地于构建物内；`public/_headers` 的 HTTP 响应头生效情况，需在真实部署到 Cloudflare Pages（TASK 06 阶段）后通过浏览器或 `curl -I https://2027tiziku.blog/...` 做线上头信息实测核验。
