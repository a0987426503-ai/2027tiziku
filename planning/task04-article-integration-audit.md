# TASK 04 — 250 篇文章 × 576 FAQ × 36 SVG 全站生态关联完整性报告

## 一、全站内容生态接线清单

| 页面 / 端点 | 接入内容范围 | 实际接入机制与核验依据 |
| :--- | :--- | :--- |
| 首页 `src/pages/index.astro` | 20 家核心品牌、6 馆书架切换带 6 张现场 SVG、6 馆高光 FAQ | `C1:TK-SVG-01, C2:07, C3:13, C4:19, C5:26, C6:31` + 六馆代表条 (`ALL_FAQS[0,96,192,288,384,480]`) 直连 `/faq/?shelf=...#...` |
| 六馆落地页 `src/pages/library/[shelf].astro` | 每馆全量文章列表、本馆全部 6 张 SVG 图卡、本馆 96 条 FAQ 入口与前 8 条精选 | 通过 `getSvgsByShelf(shelf.code)` 与 `getFaqsByShelf(shelf.code)` 完成按馆挂载 |
| 文章详情页 `src/pages/articles/[slug].astro` | 250 篇全栈长文直出真实内联 SVG + 双向 FAQ 联动区 | 取消旧占位降级回落，直接渲染 `<DiagramPreviewSvg />`（`TK-SVG-01..36`）并接入 `getFaqsByArticleId(article.id)` |
| FAQ 总目录 `src/pages/faq/index.astro` | 全部 576 条独立非模板 FAQ（六馆各 96 条） | 全静态输出、关键词检索、按馆筛选、展开收起、URL 参过滤与 hash 定位 |
| SVG 图示库 `src/pages/diagrams/index.astro` | 全部 36 张无障碍 SVG 图卡 + 结构总表 + 绑定长文链接 | 按馆筛选、每卡实时呈现 `<svg class="tk-svg-canvas">` 及绑定长文跳转 |
| 离线搜索索引 `src/pages/search-index.json.ts` | 全站 **949 条** 检索索引记录 | 20 品牌 + 61 套餐 + 6 主题馆 + **576 FAQ** + **36 SVG** + **250 长文** (`verify:seo` 验证 `949 rows`) |

## 二、关联覆盖度与断链核验结果

1. **文章 ↔ FAQ 双向关联覆盖率**：`250 / 250` 篇文章（100%），每篇文章至少拥有 `2` 条（最多 `4` 条）专属关联 FAQ 映射，经 `scripts/audit-faqs.mjs` 与 Chrome 全遍历验证无一缺失或错馆。
2. **文章 ↔ SVG 关联覆盖率**：`250 / 250` 篇文章详情页均绑定并渲染 1 张核心 `<svg class="tk-svg-canvas">` 技术解剖图（36 张原始图元分别主绑定 `TK-001`–`TK-225` 并在专题间共享关联展示），`chrome-qa.mjs` 对 250 篇文章逐一证实 `svgCanvasCount === 1` 且 `brokenAssets === 0`。
3. **全站内链一致性 (`verify:links`)**：扫描构建后 `dist/` 共 **310 个 HTML 页面**、累计检查 **28,358 条站内链接/资源引用**，实现 **0 断链**。
