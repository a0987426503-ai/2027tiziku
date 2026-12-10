# TASK 03 · 250 篇文章原创度与跨站去重审计报告

**审计工具**：`scripts/audit-articles.mjs`（站内 250 篇自检）+ `scripts/similarity-check.mjs`（跨 5 历史站点对比 + `--tk-*` CSS 隔离检查）

---

## 一、站内 250 篇自身独立性检验结果（`verify:articles`）

执行命令：`npm.cmd run verify:articles`（底层运行 `node scripts/audit-articles.mjs`）  
退出码：`0`

```json
{
  "auditedTotal": 250,
  "batchScoped": "ALL",
  "uniqueLeads": 250,
  "uniqueOpenings": 250,
  "uniqueCodeBlocks": 252,
  "maxBody10GramOverlapPct": 4.4,
  "maxLead6GramOverlapPct": 17.36,
  "refDomainsCount": 72
}
```

- **标题 / Slug / 主关键词唯一性**：`250 / 250` 全部唯一，无一撞车。
- **导语 (Lead) 唯一性与重复率**：`250 / 250` 独立导语，6-gram 最大成对重合仅 **`17.36%`**（远低于模板化阈值）。
- **正文首句 (Opening) 与正文字段 10-gram 重合度**：`250 / 250` 独立首句，全库任意两篇正文 10-gram 最大重合度仅 **`4.4%`**，彻底杜绝换词凑数与段末套话。
- **代码块差异性**：252 段实操代码块实现 `252 / 252` 完全互异。

---

## 二、跨 5 历史博客全量文档比对结果（`verify:similarity`）

对比目标为本地只读目录中的 5 个历史站点，共提取解析 **4,821 个历史文档/文章数据块**（`tiziznz2027.mom`、`tizizhijia2027.click`、`jichangtu2027.top`、`2027kexueshangwang.homes`、`2027jichangku.homes`）。

执行命令：`node scripts/similarity-check.mjs`  
退出码：`0`

```json
{
  "status": "verify:similarity PASSED",
  "distArticlesRendered": 250,
  "historicalDocsScanned": 4821,
  "historicalSitesChecked": {
    "tiziznz2027.mom": { "found": true, "files": 28, "docs": 600 },
    "tizizhijia2027.click": { "found": true, "files": 29, "docs": 1886 },
    "jichangtu2027.top": { "found": true, "files": 28, "docs": 1134 },
    "2027kexueshangwang.homes": { "found": true, "files": 13, "docs": 102 },
    "2027jichangku.homes": { "found": true, "files": 18, "docs": 1099 }
  },
  "exactTitleCollisions": 0,
  "verbatimSentencesCopied": 0,
  "maxPairwise12GramPct": 10.89,
  "maxPairInfo": "TK-007 vs 2027jichangku.homes:ART-010",
  "top5Pairs": [
    { "id": "TK-007", "pct": 10.89, "matched": "2027jichangku.homes:ART-010" },
    { "id": "TK-225", "pct": 10.19, "matched": "jichangtu2027.top:ART-230" },
    { "id": "TK-056", "pct": 9.95, "matched": "tiziznz2027.mom:systemd-unit" },
    { "id": "TK-074", "pct": 8.96, "matched": "tiziznz2027.mom:backup-paths-mac" },
    { "id": "TK-213", "pct": 8.48, "matched": "tizizhijia2027.click:gemini-aistudio-domain-list" }
  ],
  "cssNamespace": "--tk-* isolated"
}
```

### 最高重合样本人工核判说明

1. **`TK-007` vs `2027jichangku.homes:ART-010`（`10.89%`）**：均讨论同一核心机场保护库中 6 家带不限时流量包的相同品牌及固定档位规格数值，重合 12-gram 主要源于核心品牌名与套餐数字，文章结构、算价案例及行文逻辑均独立重构，**逐句原句重合为 0**。
2. **`TK-225` vs `jichangtu2027.top:ART-230`（`10.19%`）**：均解析 Windows Hyper-V/WSL2 固定命令 `netsh interface ipv4 show excludedportrange protocol=tcp`，标准命令行字符串之外的诊断阐述与防错内容完全原创。
3. **逐句原话查重**：跨 4,821 个历史区块检测 `>=28` 字符完整归一化语句，**`verbatimSentencesCopied: 0`**（零逐句复制）。
4. **工程样式独立性**：`dist/_astro/*.css` 与源码均已检验严格使用 `--tk-*` 命名空间，零泄漏历史博客前缀。
