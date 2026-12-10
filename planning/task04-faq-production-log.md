# TASK 04 — 六批 576 条 FAQ 生产与质量修复记录

## 一、分批生产总览

严格执行“六大专题馆、每馆独立 96 条、当批校验当批闭环、杜绝模板批产与关键词替换”原则：

| 批次 | 专题馆 | 目标编号范围 | 源码文件 | 数量 | 携带示例 (`example`) | 绑定文章数 | 批内/全库核验结果 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Batch 1 | C1 · 档案建档与算价 | `TK-FAQ-001` ~ `TK-FAQ-096` | `src/data/faqs/c1.ts` | 96 | 24 | 42 | `PASSED`（复调 `TK-014/016/019/020/021/027/032/038` 等 8 条欠绑定后 PASS） |
| Batch 2 | C2 · 跨端配置与分流 | `TK-FAQ-097` ~ `TK-FAQ-192` | `src/data/faqs/c2.ts` | 96 | 44 | 44 | `PASSED`（复调 `TK-055/068/070/076/077/078/080/081/083/086` 后 PASS） |
| Batch 3 | C3 · 协议内核与探测 | `TK-FAQ-193` ~ `TK-FAQ-288` | `src/data/faqs/c3.ts` | 96 | 25 | 42 | `PASSED`（复调 `TK-091/115/121/123/125` 后 PASS） |
| Batch 4 | C4 · 专线、路由与硬件 | `TK-FAQ-289` ~ `TK-FAQ-384` | `src/data/faqs/c4.ts` | 96 | 24 | 40 | `PASSED`（复调 `TK-131/133/152/158/159` 后 PASS） |
| Batch 5 | C5 · 隐私、DNS 与泄漏 | `TK-FAQ-385` ~ `TK-FAQ-480` | `src/data/faqs/c5.ts` | 96 | 26 | 40 | `PASSED`（复调 `TK-194/202` 后 PASS） |
| Batch 6 | C6 · AI CLI、全栈排障 | `TK-FAQ-481` ~ `TK-FAQ-576` | `src/data/faqs/c6.ts` | 96 | 52 | 42 | `PASSED`（修复单引号转义及 Windows 路径字面量并复调 `TK-239/240` 后 PASS） |
| **合计** | **全六馆聚合索引** | `TK-FAQ-001` ~ `TK-FAQ-576` | `src/data/faqs/index.ts` | **576** | **195** | **250** | **exit 0（全库 100% PASS）** |

## 二、生产过程中发现的缺陷与当批修复记录

1. **Batch 6 语法与安全路径字面量缺陷**：
   - **问题**：`src/data/faqs/c6.ts` 第 695 行曾存在单引号冲突（`'nc'`）及真实路径字面量（`C:\Windows\...` 会触发安全审计路径泄漏门禁）。
   - **修复**：改为 `%SystemRoot%\\System32\\OpenSSH\\ssh.exe` 与双引号 `"nc"`，并对 `src/data/faqs/*.ts` 全文运行正则扫描 `[A-Z]:\\(?:Users|公司赞助|Windows)` 确认 0 处匹配。
2. **全库 32 篇文章 `< 2 条` FAQ 绑定欠均衡缺陷**：
   - **问题**：首次运行跨馆 `node scripts/audit-faqs.mjs` 全库校验报错：`32 article(s) have < 2 bound FAQs, e.g. TK-014,TK-016,TK-019,TK-020,TK-021`。原因是在每馆前 96 条中部分总纲型文章（如 `TK-001` 曾绑定 5 条、`TK-044` 曾绑定 5 条）吸纳了过多冗余提问。
   - **修复**：从各馆已存在 `>= 3` 条冗余问答的文章名下精选 32 条余量槽位，按对应 32 篇欠绑定文章的实际技术选题（包括 C1 `8` 篇、C2 `10` 篇、C3 `5` 篇、C4 `5` 篇、C5 `2` 篇、C6 `2` 篇）全部重新撰写并精确绑定正确 `articleId`、`relatedTargetHref`、`relatedTargetLabel` 与真实技术建议。
   - **复测**：再次运行 `node scripts/audit-faqs.mjs` 退出码 `0`，全库 **250 篇文章**每篇绑定数落在 **`2` 至 `4` 条** 区间。
