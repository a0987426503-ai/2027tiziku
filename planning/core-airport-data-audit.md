# 核心机场数据溯源与 SHA-256 锁定审计报告 (`core-airport-data-audit.md`)

- **审计对象**：本机可访问的原始 AFF 清单、图库截图、早期上游 JSON 及 4 个演进节点快照
- **审计日期**：2026-12-10 (UTC+8)
- **合规准则**：逐字节读取实际文件并由 PowerShell `Get-FileHash` / Node.js 计算 SHA-256，严禁凭历史报告盲抄；缺失或未实测证据如实标注「待核实 / 未提供」，严禁编造。

---

## 1. 原始数据源演进链与跨快照 SHA-256 实测台账

经本机文件系统实际扫描与逐文件哈希计算，核心机场数据的真实演进链如下（共 5 个关键节点）：

### 节点 0：最早期文本与上游 JSON（`D:\公司赞助\2027tizishangwang.blog`）
| 文件路径 | 字节数 | 实测 SHA-256 (小写) | 数据形态说明 |
| :--- | ---: | :--- | :--- |
| `D:\公司赞助\2027tizishangwang.blog\aff-source.txt` | 2,490 | `6b1e912660f9c0419e6bf2f5ba598a87ff337933fb268afe7603a3dc3f1d1cb0` | 负责人确认版本原始 24 条 AFF 文本清单（`# 环球梯最新AFF推广链接清单`） |
| `D:\公司赞助\2027tizishangwang.blog\src\data\brands\brands.json` | 30,210 | `c08499aebac954a7ccd0737ffc501abe59d74e4be3e5bdf70eca1afc4a4ecce4` | 20 家正式品牌初始 JSON（含 31 个字段，实测字段多标 `"待验证"`） |
| `D:\公司赞助\2027tizishangwang.blog\src\data\plans\plans.json` | 19,654 | `dfb6bc30f9bdeba5652319cee75f83f11a1a17287180ab89f4a44c2def113b80` | **57 条**套餐（`shanyue` 当时 0 条） |
| `D:\公司赞助\2027tizishangwang.blog\src\data\aff-links.json` | 12,443 | `e8874ed7b520bcb6f99d225478d72b0f0550d11d7f9b16e260fb602a132e107b` | 去重后 20 家正式 AFF（闪跃当时为旧链接 `https://7k7k.flapro.lol/#/?code=bXTk7wDp`） |
| `D:\公司赞助\2027tizishangwang.blog\src\data\raw-aff-links.json` | 27,412 | `ec889b8f51d95075d44b7a612da729d10909292bdf76cd8897856ecb8f745f8e` | **24 条原始 AFF 记录**（含 3 条非核心候选：`云图机场`/`鲲鹏加速`/`瞬云`，及 1 条极连云重复记录） |

### 节点 1：`D:\公司赞助\2027kexueshangwang.homes\src\data`
| 文件名 | 字节数 | 实测 SHA-256 | 相对节点 0 变化 |
| :--- | ---: | :--- | :--- |
| `providers.json` | 29,714 | `4748ce022b1e9c4b799e42d95a7a5c123d6d82b539dfb334cb9b88b941638902` | 从 `brands.json` 清洗整合为 `providers.json`（20 家） |
| `plans.json` | 19,711 | `addffa1d64d38b7c321551cf62c60c93243069facf10fdc1753bb17971d1e57a` | 仍为 57 条（`shanyue` 0 条） |
| `aff-links.json` | 12,443 | `e8874ed7b520bcb6f99d225478d72b0f0550d11d7f9b16e260fb602a132e107b` | 与节点 0 字节一致 |
| `raw-aff-links.json` | 27,412 | `ec889b8f51d95075d44b7a612da729d10909292bdf76cd8897856ecb8f745f8e` | 与节点 0 字节一致 |
| `data-issues-ledger.json` | 22,763 | `7bbdce5ba9125b84ee7554878910a9699d44a02f5583faff5b22312c4c154dbe` | 建立 27 项问题台账 |

### 节点 2：`D:\公司赞助\tiziznz2027.mom\src\data\group-a`
| 文件名 | 字节数 | 实测 SHA-256 | 相对节点 1 变化 |
| :--- | ---: | :--- | :--- |
| `providers.json` | 29,719 | `ade3e3fd798b8539f2dd29444d300b8350244b9298cb873b71298bf151e75e5f` | 补充闪跃官网 4 档套餐摘要 |
| `plans.json` | 21,450 | `cf72bdaee894476cb9eca2879a3502976185156f4e5243441ededd051a42c56c` | **写入闪跃 4 款官方套餐，总量升至 61 条**（后续所有站均锁定该版本） |
| `aff-links.json` | 12,443 | `e8874ed7b520bcb6f99d225478d72b0f0550d11d7f9b16e260fb602a132e107b` | 与节点 0/1 一致 |
| `raw-aff-links.json` | 27,412 | `ec889b8f51d95075d44b7a612da729d10909292bdf76cd8897856ecb8f745f8e` | 与节点 0/1 一致 |
| `data-issues-ledger.json` | 22,845 | `b93997d3d38f23166b8e5b8a9c057a88b2721188a1d1197fda6f5ad511199f83` | 台账同步更新 |

### 节点 3：`tizizhijia2027.click\src\data\core` 与 `jichangtu2027.top\src\data\core`（字节一致）
| 文件名 | 字节数 | 实测 SHA-256 | 相对节点 2 变化 |
| :--- | ---: | :--- | :--- |
| `providers.json` | 31,552 | `fa387276268a4f435086bef9517301ecb4ac2a27de9f3dded9e76e8deabe0eb1` | 更新光速云优惠码 `AMM`（`recorded_pending_checkout`）、闪跃新 AFF `https://pps123.flashleapaff.com/#/?code=bXTk7wDp`（此时闪跃仍在 `#11`，无优惠码） |
| `plans.json` | 21,450 | `cf72bdaee894476cb9eca2879a3502976185156f4e5243441ededd051a42c56c` | 与节点 2 完全一致（61 条） |
| `aff-links.json` | 16,713 | `c0c93c8a7cc6f8457f297b6b1beb4f14ad1f4af71f9a70b6d4b4dcd49d722a60` | 更新闪跃 AFF 为 `pps123.flashleapaff.com` |
| `raw-aff-links.json` | 27,412 | `ec889b8f51d95075d44b7a612da729d10909292bdf76cd8897856ecb8f745f8e` | 全程未变，保留原始 24 条追溯链 |
| `coupons.json` | 11,737 | `582500954bc57512926e3dcb264a911318529362b52860bcd10194abf7624598` | 独立拆分 20 家优惠码与三态核验台账 |
| `data-issues-ledger.json` | 8,679 | `88b19bdb7c8b507159a8a20e5065b7e170a07dd7389fb2500406b2a9305471f1` | 精简结构性问题台账 |

### 节点 4：最新核定基线 `D:\公司赞助\2027jichangku.homes\src\data\core`（已锁定闪跃 #7 与 `shanyue` 优惠码）
| 文件名 | 字节数 | 实测 SHA-256 | 与梯子库要求对齐情况 |
| :--- | ---: | :--- | :--- |
| `providers.json` | 31,667 | `35367b560471f5e4e500e6ba906b80ce190346cf18d13249c61124a31588a5bd` | **完全匹配要求**：环球梯 `#1`、闪跃 `#7`、极连云 `#8`、光速云 `#9`、隐形人 `#10`、飞V `#11`、#12–#20 顺延；闪跃优惠码为 `shanyue` |
| `plans.json` | 21,450 | `cf72bdaee894476cb9eca2879a3502976185156f4e5243441ededd051a42c56c` | **61 条套餐完整**，含闪跃 4 款官方套餐 |
| `aff-links.json` | 16,828 | `e593e35b51b8c0d49b575286a00162cdeca4faad980a0b9ebc33d8c6744881b7` | 锁定 20 家正式 AFF（闪跃为 `https://pps123.flashleapaff.com/#/?code=bXTk7wDp` + 优惠码 `shanyue`） |
| `raw-aff-links.json` | 27,412 | `ec889b8f51d95075d44b7a612da729d10909292bdf76cd8897856ecb8f745f8e` | 与所有上游节点完全一致 |
| `coupons.json` | 11,852 | `db00209d66a57aa35f92df6075d873e06bd8b554ae87925e265986dcdd656846` | 闪跃 `shanyue` (`snapshot_recorded`)、光速云 `AMM` (`recorded_pending_checkout`)、其余 18 家对齐 |
| `data-issues-ledger.json` | 8,679 | `88b19bdb7c8b507159a8a20e5065b7e170a07dd7389fb2500406b2a9305471f1` | 保护年付整年总量、模糊区间、历史文案残留与重复原始记录 |

> **基线选定结论**：`梯子库（2027tiziku.blog）` 在 TASK 02 数据导入时，将以 `D:\公司赞助\2027jichangku.homes\src\data\core` 作为只读核定基线复制到本项目 `src/data/core/`，并写入独立 `sync-manifest.json`（强制校验上述 6 个 SHA-256）。

---

## 2. 20 家核心机场品牌完整核验台账（排名锁定 1–20）

| 锁定排名 | 品牌 ID | 品牌名称 | 最低月付 | 线路 / 协议 | 核定 AFF 推广链接 | 优惠码 | 优惠力度与适用说明 | 优惠码证据状态 | 更新日期 |
| :---: | :--- | :--- | :---: | :--- | :--- | :---: | :--- | :--- | :---: |
| **1** | `huanqiuti` | **环球梯** | ¥19 | IEPL / VLESS | `https://123pps01.huanqiutiaff.com/#/?code=j5VBUvw0` | `HQ66` | 未单列固定折扣率（以官网结算页实时抵扣为准） | `snapshot_recorded` | 2027-01-01 |
| 2 | `dalaoyun` | 大佬云 | ¥19.99 | IEPL / VLESS | `https://ppsvip01.dalaoyunaff.com/#/?code=Iz1GlCVa` | `dly88` | 未单列固定折扣率（以官网结算页实时抵扣为准） | `snapshot_recorded` | 2027-01-01 |
| 3 | `yunjixiexian` | 云界线 | ¥22 | IEPL / VLESS | `https://pps12.yunjiexianaff.com/#/?code=6Y9vSMcc` | `yjx888` | 未单列固定折扣率（年付快照备注：券后约5.6元/月） | `snapshot_recorded` | 2027-01-01 |
| 4 | `shenxingjiasu` | 神行加速 | ¥23 | IEPL / VLESS | `https://pps123.shenxingaff.com/#/?code=6tQ7zHUc` | `sx0077` | 未单列固定折扣率（以官网结算页实时抵扣为准） | `snapshot_recorded` | 2027-01-01 |
| 5 | `liulianyuan` | 榴莲云 | ¥24 | IEPL / VLESS | `https://pps123.liulianyunaff.com/#/?code=MsZP3u7G` | `ll88` | 未单列固定折扣率（以官网结算页实时抵扣为准） | `snapshot_recorded` | 2027-01-01 |
| 6 | `shandianshu` | 闪电鼠 | ¥22 | IEPL / VLESS | `https://ppsvip01.shandianshuaff.com/#/?code=QbLF8tjB` | `sds88` | 未单列固定折扣率（以官网结算页实时抵扣为准） | `snapshot_recorded` | 2027-01-01 |
| **7** | `shanyue` | **闪跃** | ¥24 | IPLC / 主流兼容协议 | `https://pps123.flashleapaff.com/#/?code=bXTk7wDp` | `shanyue` | 未单列固定折扣率（以官网结算页实时抵扣为准） | `snapshot_recorded` | 2027-01-01 |
| 8 | `jilian` | 极连云（原#7） | ¥9.9 | IPLC/IEPL / Trojan | `https://haozevpn.jlyvipaff.com/#/?code=jwCMOvQO` | `JLY888` | 未单列固定折扣率（以官网结算页实时抵扣为准） | `snapshot_recorded` | 2027-01-01 |
| 9 | `guangsuyun` | 光速云（原#8） | ¥18 | IEPL / VLESS | `https://qscvd.guangzssytt.buzz/#/?code=E0h6nk90` | `AMM` | 新人注册8折（暂无官方公告/实单截图） | `recorded_pending_checkout` | 2027-01-01 |
| 10 | `yinxingren` | 隐形人（原#9） | ¥24 | IEPL / VLESS | `https://rfadteb.invisibleattt.sbs/#/?code=eoNgb3g7` | `-` | 无公开优惠码 | `no_coupon` | 2027-01-01 |
| 11 | `feiv` | 飞V（原#10） | ¥25 | IEPL/BGP专线 / VLESS | `https://5qf0zkp6ut.flyvttt.sbs/#/?code=gpjPGyNB` | `-` | 无公开优惠码 | `no_coupon` | 2027-01-01 |
| 12 | `lingdongyun` | 灵动云 | ¥20 | IEPL / VLESS/Trojan | `https://eascaa.lingdongyunttt.homes/#/?code=RpGCuoDH` | `-` | 无公开优惠码 | `no_coupon` | 2027-01-01 |
| 13 | `tiziyun` | 梯子云 | ¥25 | IEPL / VLESS | `https://hbgfko.ladderttt.sbs/#/?code=Sp0UiVhB` | `-` | 无公开优惠码 | `no_coupon` | 2027-01-01 |
| 14 | `muguangjiasu` | 暮光加速 | ¥20 | IPLC/BGP专线 / VLESS | `https://wfsdaz.twilightttt.sbs/#/?code=JSEqkYiV` | `-` | 无公开优惠码 | `no_coupon` | 2027-01-01 |
| 15 | `langwang` | 浪网 | ¥30 | BGP多线/专线出口 / VLESS/Trojan | `https://nasitj.wavenetttt.sbs/#/?code=eX0eW9FH` | `-` | 无公开优惠码 | `no_coupon` | 2027-01-01 |
| 16 | `guangnianti` | 光年梯 | ¥18 | IEPL / VLESS | `https://gnt001.gntvipaff.cc/#/?code=PQhPFDhO` | `GNT80` | 未单列固定折扣率（以官网结算页实时抵扣为准） | `snapshot_recorded` | 2027-01-01 |
| 17 | `kexin` | 可信云 | ¥15 | IPLC/IEPL / VLESS | `https://everett7623.kosingaff.com/#/?code=sFKkfEYs` | `kxy80` | 未单列固定折扣率（以官网结算页实时抵扣为准） | `snapshot_recorded` | 2027-01-01 |
| 18 | `sujie` | 速界 | ¥15 | IEPL / VLESS | `https://pygllc.speedworldaff.cc/#/?code=kcoensXG` | `sujie888` | 未单列固定折扣率（以官网结算页实时抵扣为准） | `snapshot_recorded` | 2027-01-01 |
| 19 | `bianyuan` | 边缘节点 | ¥15 | IPLC / VLESS | `https://wep.edgenovaaff.com/#/?code=mLLL6h6F` | `xk808` | 未单列固定折扣率（以官网结算页实时抵扣为准） | `snapshot_recorded` | 2027-01-01 |
| 20 | `kuaili` | 快狸 | ¥15 | IPLC/专线 / VLESS | `https://fanxiaobin.kuailiaff.com/#/?code=e0cAmK7F` | `kl888` | 未单列固定折扣率（以官网结算页实时抵扣为准） | `snapshot_recorded` | 2027-01-01 |

> **注**：`2027tizishangwang.blog/aff-source.txt` 中的第 20 条记录曾为旧闪跃 AFF (`https://7k7k.flapro.lol/#/?code=bXTk7wDp`)，自 `tizizhijia2027.click` 起已升级为 `https://pps123.flashleapaff.com/#/?code=bXTk7wDp`，`2027jichangku.homes` 亦延续锁定该链接并新增优惠码 `shanyue`。`梯子库` 将严格保护该 AFF 与 `shanyue` 优惠码不被回退。

---

## 3. 闪跃 (`shanyue`) 四款套餐与 61 条全量套餐核查

### 3.1 闪跃 (`shanyue`) 4 款锁定套餐（`plans.json`）
| 套餐 ID | 套餐名称 | 周期 (`period`) | 价格 (`CNY`) | 流量 (`dataGb`) | 重置周期 (`dataPeriod`) | 倍率与说明 |
| :--- | :--- | :---: | :---: | :---: | :---: | :--- |
| `shanyue-annual-60g` | 闪跃年付版 60GB/月 | `year` | ¥96 | 60 GB/月 | `monthly_reset` | 全 IPLC 专线，x1 倍率，晚高峰不限速 |
| `shanyue-annual-120g` | 闪跃年付版（高）120GB/月 | `year` | ¥180 | 120 GB/月 | `monthly_reset` | 全 IPLC 专线，x1 倍率，晚高峰不限速 |
| `shanyue-monthly-150g` | 闪动 (Flicker) 150GB | `month` | ¥24 | 150 GB/月 | `monthly_reset` | 主推月付 (`isPrimaryMonthly: true`)，全 IPLC 专线，原生 IP 解锁流媒体及 ChatGPT/TikTok，x1 倍率 |
| `shanyue-monthly-300g` | 飞跃 (Leap) 300GB | `month` | ¥44 | 300 GB/月 | `monthly_reset` | 全 IPLC 专线，原生 IP 解锁流媒体及 ChatGPT/TikTok，x1 倍率 |

### 3.2 全量 61 款套餐结构与周期分布（经 Node 脚本实测核验）
- **总数**：61 条（20 个品牌各有 2–4 款；`verifiedAt` 在 JSON 中均为 `null`，属于迁移快照待实单复核态）。
- **周期与重置口径分布**：
  1. `monthly_reset`（月付 + 常规按月重置年付）：共 **53 款**（其中月付 40 款，年付按月重置 13 款，如环球梯 ¥96/60GB/月、闪跃 ¥96/60GB/月与 ¥180/120GB/月）。
  2. `annual_total`（**整年一次性总量，不按月重置**）：共 **2 款** — `lingdongyun-annual-70g-year`（灵动云 ¥99/70GB/年）与 `muguangjiasu-annual-70g-year`（暮光加速 ¥109/70GB/年），折合仅约 `5.83 GB/月`。算价器与套餐卡片必须显式隔离警示。
  3. `lifetime_quota`（一次性不限时流量包）：共 **6 款** — `yinxingren`（¥229/160GB）、`feiv`（¥189/130GB）、`lingdongyun`（¥199/150GB）、`tiziyun`（¥169/120GB）、`muguangjiasu`（¥219/150GB）、`langwang`（¥239/180GB）。
- **区间模糊保守处理**：`kuaili`（快狸）`30~50GB` 两款套餐在 `dataGb` 字段保守取下限 `30`，UI 同步显示 `30~50GB` 区间说明。
- **排除名单声明**：`raw-aff-links.json` 中的 3 个非核心品牌（`云图机场`、`鲲鹏加速`、`瞬云`）及一切同行竞品（如 `机场妈妈` 等）被禁止写入正式表或推荐榜。

---

## 4. 官方截图证据与实测缺失清单（诚实披露，严禁编造）

通过对本机 `C:\Users\Administrator\Desktop` 与 `C:\Users\Administrator\Desktop\图库` 的实地文件检查，核查到以下原始图片资产并发现必须公开说明的证据边界：

| 原始图片资产 / 数据字段 | 实地核查结果 | 可信度与缺失披露 |
| :--- | :--- | :--- |
| `Desktop\eabf371669f62e98125722a965b45cf4.png` | 实见为**环球梯**节点列表截图（香港01–20企业专线优选、台湾01–10寰宇枢纽、新加坡01–10狮城跃迁、日本01–10樱云专线、美国01–10自由星链） | **高（原始节点截图）** |
| `Desktop\图库\4403e5c1...png` & `56824ebf...png` | 实见为**环球梯**后台与前台套餐截图（包含学生 ¥96/60GB、微享 ¥12–¥15/70GB、轻享 ¥19/110GB 等共 11–12 档），与核心 JSON 仅录入的 2 档主力套餐（`120GB/¥19`、`60GB/¥96`）存在档位数量差异 | **重要差异审计**：本项目必须继承 `plans.json` 61 条锁定基准不擅自增删套餐记录，同时在环球梯档案页与方法论中标注“核心快照收录 2 档代表套餐，官网实际可能含更多在售档位，以结账页为准” |
| `Desktop\图库` 其余图片（`大佬云.jpg`/`大佬云价格.jpg`、`榴莲云LOGO.jpg`/`榴莲云价格.jpg`、`神行加速LOGO.jpg`/`神行加速价格.jpg`、`闪电术LOGO.jpg`/`闪电鼠价格.jpg`、`云界限.jpg`/`云界限图片.jpg`） | 实见存在，可作为历史前 6 名品牌快照佐证 | **高（原始图库）** |
| **闪跃 (`shanyue`) 4 款套餐原始官网截图文件** | 本机 `Desktop\图库` 与 `D:\公司赞助` 中**未检索到独立的闪跃套餐 PNG/JPG 原图文件**，其 4 款套餐规格源自 `tiziznz2027.mom/src/data/group-a/plans.json` 起的既有核定录入快照 | **如实标注缺失原图文件**：在保持 4 款结构化参数锁定的同时，明确标注“来源为历史核定快照录入，原截图文件未在本机图库归档” |
| **20 家实时测速、延迟、丢包、AI/流媒体实时解锁率、实单结账折扣率** | 核心 JSON 中 `verifiedAt: null`，早期 `brands.json` 原字段均为 `"待验证"` | **待核实**：禁止编造毫秒数、Mbps 测速图或虚假优惠码折扣百分比 |

---

## 5. 数据保护与 SHA-256 强制门禁设计

1. **独立副本存储**：TASK 02 将从 `2027jichangku.homes\src\data\core` 只读导入 6 个核心 JSON 至 `D:\公司赞助\2027tiziku.blog\src\data\core\`，并生成本站点专属 `sync-manifest.json`。
2. **构建前不可绕过门禁 (`prebuild`)**：`scripts/verify-core-data.mjs` 必须在每次 `npm.cmd run build` 之前自动触发，校验：
   - 6 个核心 JSON 的 SHA-256 字节级一致性；
   - 20 家 ID 顺序锁（`#1 huanqiuti`、`#7 shanyue`、`#8 jilian` … `#20 kuaili`）；
   - 61 条套餐数量、`shanyue` 4 款套餐金额/流量/周期锁；
   - `shanyue` 优惠码 `shanyue` 与 AFF `https://pps123.flashleapaff.com/#/?code=bXTk7wDp`；
   - `guangsuyun` 优惠码 `AMM` 与 `recorded_pending_checkout` 状态锁；
   - 禁用词拦截（禁止 `机场妈妈`、`云图机场`、`鲲鹏加速`、`瞬云` 出现在正式数据与页面中）。
