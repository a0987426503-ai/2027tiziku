# 项目环境与历史资产审计报告 (`project-environment-audit.md`)

- **项目名称**：梯子库
- **正式域名**：`https://2027tiziku.blog`
- **项目目录**：`D:\公司赞助\2027tiziku.blog`
- **审计时间**：2026-12-10 (UTC+8)
- **审计原则**：只读核验本机环境、新项目目录及历史站点资产，严禁修改任何历史项目、历史文章、历史 JSON 与历史域名。

---

## 1. 本机运行环境实测记录

以下均通过终端命令现场执行验证（Windows x64 / PowerShell 5.1）：

| 检查项 | 实测结果 | 执行命令与备注 |
| :--- | :--- | :--- |
| **操作系统平台** | `win32` / `x64`（Windows） | `node -e "console.log(process.platform, process.arch)"` |
| **Node.js 版本** | `v24.21.0` | `node -v` → `v24.21.0`（满足 Astro 7 要求的 `>=22.23.4`） |
| **npm 版本** | `11.19.0` | PowerShell 默认执行策略禁止直接执行 `npm.ps1`，需使用 `npm.cmd -v`（输出 `11.19.0`）；后续 `package.json` 脚本与本地验收命令应统一使用 `npm.cmd` 或设置进程级兼容调用 |
| **Git 版本** | `2.56.0.windows.1` | `git --version` |
| **Astro 版本（全局 vs 本地历史项目）** | 全局 `astro` CLI 未安装；历史项目 `node_modules` 内实装 Astro **`7.4.14`**（`tiziznz2027.mom`、`tizizhijia2027.click`、`jichangtu2027.top`、`2027kexueshangwang.homes`）及 **`7.5.0`**（`2027jichangku.homes`） | 新项目将在 TASK 02 通过 `npm.cmd install` 锁定安装 Astro `7.4.x / 7.5.x` 与 `@astrojs/sitemap`、`@astrojs/check`、`typescript`、`zod` |
| **Google Chrome 版本** | `158.0.8127.109` | 路径：`C:\Program Files\Google\Chrome\Application\chrome.exe`（可用于 TASK 03/05 无头 Chrome CDP 真浏览器多视口自动化验收） |

---

## 2. 新项目目录与现有文件核查

- 检查路径：`D:\公司赞助\2027tiziku.blog`
- 执行结果：`(Get-ChildItem -Force "D:\公司赞助\2027tiziku.blog").Count` 返回 **`0`**。
- 目录状态：**完全为空目录**，尚未初始化 `.git`、`package.json` 或 `src/`，确保不会继承任何残留模板或旧站点文件。
- 在 TASK 01 阶段，除本规划目录 `planning/`（含规划报告与只读规划自检脚本）外，**不提前创建 Astro 工程源码或 `package.json`**，严格等待 TASK 01 审阅批准后再进入 TASK 02。

---

## 3. 历史博客建设标准继承清单（只读核查）

通过对本机 5 个近期 Astro 博客（`tiziznz2027.mom`、`tizizhijia2027.click`、`jichangtu2027.top`、`2027kexueshangwang.homes`、`2027jichangku.homes`）及早期上游源头站点（`2027tizishangwang.blog`）的目录与脚本只读盘点，提炼本项目必须继承的完整工程建设标准：

| 维度 | 历史站建设成果摘要 | `梯子库 (2027tiziku.blog)` 继承标准 |
| :--- | :--- | :--- |
| **技术底座** | Astro 7 静态输出 (`output: 'static'`) + `@astrojs/sitemap` + TypeScript 严格检查 (`astro check && tsc --noEmit`) + Zod 数据校验 | 全量继承，并独立新建全新项目脚手架与样式命名空间 `--tk-*` |
| **核心数据门禁** | `prebuild` 强制运行 `verify-core-data.mjs`，对 `sync-manifest.json` 中全部核心 JSON 做 SHA-256 校验与屏蔽词检查 | 继承并升级：写入新站点独立的 `sync-manifest.json` 与 SHA-256 锁，防篡改、防同行名/排除池混入 |
| **内容规模** | `tizizhijia2027.click` / `jichangtu2027.top` / `2027jichangku.homes` 均达到 **250 篇原创文章**、**570–604 条 FAQ**；`2027jichangku.homes` 达到 **34 张原创技术 SVG** | 设定更高基准：**250 篇**全量去重原创文章 + **576 条**非模板化实质 FAQ + **36 张**原创技术 SVG |
| **SEO 与检索** | 规范 Trailing Slash URL、`canonical`、`robots.txt`、`sitemap-index.xml`、JSON-LD、OG Meta、本地离线 `search-index.json` 搜索与 IndexNow 推送支持 | 继承完整 SEO 基础设施，并增强 FAQ/搜索页真实交互与文章关联链路 |
| **全链路质量门禁** | 数据锁校验、文章质量与引用核查、SVG 边界审计、内链完整性、跨站相似度去重、安全扫描、无头 Chrome CDP 多视口真实点击与刷新/前进/后退验收 | 全部继承为不可跳过的发布门禁，不得以 `astro build` 通过替代真浏览器验收 |

---

## 4. 历史项目保护清单（只读隔离红线）

以下历史项目、数据源及域名在本项目全周期内列为 **严格只读保护资产（Zero-Mutation Protection List）**：

| 资产类型 | 受保护路径 / 对象 | 保护约束 |
| :--- | :--- | :--- |
| **核心对比历史站点（5 个）** | `D:\公司赞助\tiziznz2027.mom`<br>`D:\公司赞助\tizizhijia2027.click`<br>`D:\公司赞助\jichangtu2027.top`<br>`D:\公司赞助\2027kexueshangwang.homes`<br>`D:\公司赞助\2027jichangku.homes` | 严禁写入、重命名、删除、改 Git 提交、改文章或改 JSON；仅允许只读采集去重标题与溯源基线 |
| **早期原始数据源与历史站点** | `D:\公司赞助\2027tizishangwang.blog`（含 `aff-source.txt`、`brands.json`、`plans.json`、`raw-aff-links.json`）<br>其余 `D:\公司赞助\*`（如 `2027jichangsys.blog`、`2027jichangcesu.homes` 等）<br>`C:\Users\Administrator\Desktop\博客\*`（如 `环球梯` 等） | 严禁修改、严禁在运行时跨目录读取（新站点必须独立持有经过校验的静态副本） |
| **原始图库证据目录** | `C:\Users\Administrator\Desktop\图库` 与 Desktop 根目录截图（`eabf3716...png`、`4403e5c1...png`、`56824ebf...png`） | 仅作只读核验记录 |
| **历史域名与外部生产态** | `tiziznz2027.mom`、`tizizhijia2027.click`、`jichangtu2027.top`、`2027kexueshangwang.homes`、`2027jichangku.homes` 等所有已部署域名 | TASK 01 期间不推送 GitHub、不部署 Cloudflare、不改 DNS、不新购域名 |

---

## 5. 环境风险提示

1. **PowerShell `npm.ps1` 执行策略限制**：当前系统 ExecutionPolicy 阻止直接运行 `npm`，后续构建与测试脚本必须显式调用 `npm.cmd` 或通过 `node scripts/...` 直接执行，避免脚本在 CI/本地 PowerShell 中因策略报错中断。
2. **数据完全独立性**：新站点 `D:\公司赞助\2027tiziku.blog` 必须将核定后的 20 家核心机场数据静态副本收归自身 `src/data/core/`（在 TASK 02 执行），构建与运行时绝不跨目录引用任何历史项目文件。
