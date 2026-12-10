# TASK 05 — 核心数据真实性审计报告

## 一、审计对象与方法

核查 `src/data/core/` 下锁定文件（`providers.json`、`plans.json`、`aff-links.json`、`raw-aff-links.json`、`coupons.json`、`data-issues-ledger.json`、`sync-manifest.json`）的原始字节 SHA-256 指纹与结构一致性，并在构建产物 `dist/` 中复核重点品牌、套餐价格、周期语义与优惠码证据边界展示。

## 二、6 份核心数据文件 SHA-256 实测校验结果

由 `npm run verify:data` 及 `task05_deep_audit.mjs` 对磁盘实际文件重新哈希计算并与 `sync-manifest.json` 比对，**6 项全部 100% 匹配**：

| 文件路径 | 字节数 | SHA-256 核验值（实测匹配） | 状态 |
| :--- | :--- | :--- | :---: |
| `src/data/core/providers.json` | 31,667 | `35367b560471f5e4e500e6ba906b80ce190346cf18d13249c61124a31588a5bd` | `PASSED` |
| `src/data/core/plans.json` | 21,450 | `cf72bdaee894476cb9eca2879a3502976185156f4e5243441ededd051a42c56c` | `PASSED` |
| `src/data/core/aff-links.json` | 16,828 | `e593e35b51b8c0d49b575286a00162cdeca4faad980a0b9ebc33d8c6744881b7` | `PASSED` |
| `src/data/core/raw-aff-links.json` | 27,412 | `ec889b8f51d95075d44b7a612da729d10909292bdf76cd8897856ecb8f745f8e` | `PASSED` |
| `src/data/core/coupons.json` | 11,852 | `db00209d66a57aa35f92df6075d873e06bd8b554ae87925e265986dcdd656846` | `PASSED` |
| `src/data/core/data-issues-ledger.json` | 8,679 | `88b19bdb7c8b507159a8a20e5065b7e170a07dd7389fb2500406b2a9305471f1` | `PASSED` |

## 三、强制锁定品牌与特殊口径复核

| 核查项目 | 锁定要求 | 实测检查结果 | 状态 |
| :--- | :--- | :--- | :---: |
| 核心品牌总数 | 20 家连续排名 | `providersCount: 20`，`affsCount: 20`，`couponsCount: 20` | `PASSED` |
| 全库套餐总数 | 61 款锁定套餐 | `plansCount: 61`，单 GB 计算表在 `/pricing/` 全部呈现 | `PASSED` |
| `#1` 环球梯 | 排名第 1，快照码 `HQ66` | `rank: 1`, `code: "HQ66"`, `/airports/huanqiuti/` 完整渲染 | `PASSED` |
| `#7` 闪跃 | 固定第 7，码 `shanyue`，原 AFF 与 4 档套餐 | `rank: 7`, `code: "shanyue"`, `aff: "https://pps123.flashleapaff.com/#/?code=bXTk7wDp"`, 4 档套餐（¥96/年 60G、¥180/年 120G、¥24/月 150G、¥44/月 300G，全 `monthly_reset`）精确无误 | `PASSED` |
| `#9` 光速云 `AMM` | 保持待实单核验状态 | `discountVerificationStatus: "recorded_pending_checkout"`，站内 `/coupons/`、`/airports/guangsuyun/`、`llms.txt` 与算价器均保守按原价计算并标示待核实 | `PASSED` |
| 反虚构口径 | 严禁编造延迟、解锁率与折扣率 | 250 篇文章与 576 条 FAQ 均严守“不虚构主观跑分与延迟”红线 | `PASSED` |

> **需人工核实边界**：核心数据严格溯源至本地经 SHA-256 锁定的原始快照 JSON；上线运营前若需将 `#9` 光速云 `AMM` 从待核销更新为已核验，或确认第三方商户最新价格，需操作人员亲自访问外部官网结账页留证后经 `data:import` 正规流程更新。
