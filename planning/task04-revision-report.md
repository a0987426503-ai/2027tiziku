# 梯子库（2027tiziku.blog）TASK 04-R 最终修订与补充验收报告

- **项目目录**：`D:\公司赞助\2027tiziku.blog`
- **任务目标**：在不推倒重做 576 条 FAQ 与 36 张 SVG 成果的前提下，深入执行 FAQ 最高相似 Top-30 核验、250 篇文章 ↔ 36 张 SVG 真实语义映射审计、576 条 FAQ ↔ 250 篇文章双向关联核验，定位并修复全部实质问题后执行完整回归。

---

## 一、三项核心审计发现与实际修复详情

### 1. 576 条 FAQ 最高相似度专项审计 (`planning/task04-faq-similarity-top30.md`)

- **审计发现**：在问句 6-gram / 答句 10-gram Top-30 对及全部同文章配对遍历中，识别出 **`11` 条** 虽分属同文章却存在实质场景或原理复述的重复提问（`TK-FAQ-161`, `184`, `185`, `186`, `192`, `253`, `263`, `276`, `527`, `558`, `567`）；其余高分对（最高问句 `39.13%` 为 `TK-FAQ-100 vs TK-FAQ-169`，最高答句 `19.82%` 为 `TK-FAQ-154 vs TK-FAQ-533`）均因共享技术协议、端口、系统命令或 20 家核心品牌名等术语导致，实质主题完全正交。
- **修复行动**：针对上述 11 条全部采取**不作机械同义换词、重新确立独立子问题视角与排错参数**的方式原创改写（覆盖 `src/data/faqs/c2.ts` / `c3.ts` / `c6.ts`），维持 `576` 条总量、`96` 条/馆及 `250` 篇文章全关联完整不变。
- **复测结论**：修订后最高问句 6-gram `39.13%`（远低于 `65%` 阈值）、最高答句 10-gram `19.82%`（低于 `22%` 阈值），且所有同文章双条 FAQ 彻底消灭内容雷同，`example` 实用示例增加至 `197` 条。

### 2. 250 篇文章 ↔ 36 张 SVG 映射审计 (`planning/task04-svg-article-mapping.json`)

- **严重问题拦截**：TASK 04-R 逐篇审计揭露出 TASK 03 留下的 **`183` 处跨馆 `diagramId` 错配**（例如 `TK-216` Docker BuildKit 文章曾指向 `TK-SVG-12` Android 保活图、`TK-225` Hyper-V 文章曾指向 `TK-SVG-09` sing-box 图），且 `TK-SVG-23` 曾被套用高达 `54` 次，致使 `13` 张 SVG 原图表未在所属重点文章使用。
- **全局校准修复**：系统梳理全部 `250` 篇文章（`src/data/articles/batch-01.ts`–`batch-10.ts`），总计修正 **`190` 处 `diagramId`**：
  - 确保 **全部 36 张 SVG** (`TK-SVG-01`–`TK-SVG-36`) 均绑定至自身同主题同馆文章（每张覆盖 `2` 至 `13` 篇核心文章，含每张图计划主文章 `100%` 精确对口）。
  - **跨馆错配数降为 `0`** (`crossShelfMismatches: 0`)。
  - 在 [scripts/audit-svgs.mjs](file:///D:/公司赞助/2027tiziku.blog/scripts/audit-svgs.mjs) 永久写入代码级门禁：自动校验全部 250 篇文章配图同馆性及全 36 张 SVG 活跃覆盖率（每张 `< 2` 篇即直接报错阻断构建）。

### 3. 576 条 FAQ ↔ 250 篇文章双向关联审计 (`planning/task04-faq-article-mapping-audit.json`)

- **核验结果**：`576 / 576` 条 FAQ 的 `relatedTargetHref` 严格等于 `/articles/${article.slug}/`（`invalidHrefCount: 0`、`shelfMismatchCount: 0`）；全库 **250 篇文章**每篇稳稳绑定 **`2–4` 条**同馆且语义重合词 `>= 4` 个 (`weakSemanticCount: 0`) 的有效问答，页面双向互链畅通。

---

## 二、修订后完整回归验收清单（全部运行于最后一次修改之后）

### 1. 已实际执行并通过（`exit 0`）

| 验证命令 / 项 | 实际观测结果 | 状态 |
| :--- | :--- | :--- |
| `npm.cmd run verify:all`（`1m22s`） | `verify:data`, `verify:articles` (250), `verify:faqs` (576, examples 197), `verify:svgs` (36, 0 cross-shelf mismatch), `astro check && tsc --noEmit` (**0 errors / 0 warnings / 0 hints**), `astro build` (**310 pages in 2.42s**), `verify:footer` (310 pages clean + 4 protocol files), `verify:seo` (**541** JSON-LD + **949** search rows), `verify:links` (**28,358** links / **0** broken), `verify:similarity` (`maxPairwise12GramPct: 10.19%`), `verify:security` (317 dist files, 0 leaks), `verify:indexnow` (decoupled manual) | `PASSED` |
| `npm.cmd run verify:chrome`（`1m44s`） | `CHROME_QA_PASSED`：`272` HTTP targets 200 OK；全量 `250 / 250` 篇文章桌面 `1440×900` + 三档移动/平板 (`768×1024`, `390×844`, `360×800`) 均 **PASSED** (`0` 失败、每篇 `svgCanvasCount === 1`, `faqBacklinksCount >= 3`)；`/faq/` `576` 条加载与搜索/分馆/全展开/全收起/URL参/Hash定位/历史前进后退刷新全通；`/diagrams/` `36` 张 SVG 四视口零溢出；`0` console/page/network errors | `PASSED` |
| `npm.cmd audit --omit=dev` | `found 0 vulnerabilities` | `PASSED` |
| 核心数据锁与保护边界复核 | 20 家机场及 #1 环球梯 (`HQ66`) / #7 闪跃 (`shanyue`, 原 AFF, 4 档套餐) / #9 光速云 `AMM` (`recorded_pending_checkout`) / 61 款套餐完好；`.git` 不存在 (`gitExists: false`)；历史五站零改动 | `PASSED` |

### 2. 已执行但未通过

- **0 项**（复核发现的 `11` 条 FAQ 语义重叠、以及 `190` 处文章 SVG 映射失准问题均在回归前彻底修复并复测通过）。

### 3. 尚未执行（按阶段纪律禁止）

- **禁止提前进入 TASK 05**。
- **未初始化 Git，未推送 GitHub，未部署 Cloudflare，未修改 DNS，未自动执行 IndexNow 提交**。

### 4. 需要人工核实

- 请审阅 [task04-faq-similarity-top30.md](file:///D:/公司赞助/2027tiziku.blog/planning/task04-faq-similarity-top30.md)、[task04-svg-article-mapping.json](file:///D:/公司赞助/2027tiziku.blog/planning/task04-svg-article-mapping.json)、[task04-faq-article-mapping-audit.json](file:///D:/公司赞助/2027tiziku.blog/planning/task04-faq-article-mapping-audit.json) 与文章内配套 SVG 图表视觉展示效果后，决定是否批准进入下一阶段（TASK 05）。

---

## 三、TASK 04-R 新增交付文件列表

1. `planning/task04-revision-report.md`（本报告）
2. `planning/task04-faq-similarity-top30.md`（问句 6-gram & 答句 10-gram Top 30 全对比及 11 条重写纪录）
3. `planning/task04-svg-article-mapping.json`（全量 250 篇文章 ↔ 36 张 SVG 映射表与关联理由，0 跨馆错配）
4. `planning/task04-faq-article-mapping-audit.json`（全量 576 条 FAQ ↔ 250 篇文章双向映射完整审计数据）

**TASK 04-R 全部整改与回归验证至此完成并停止，等待最终审阅。**
