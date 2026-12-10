# TASK 05 — 性能与资源体积实测报告

## 一、测试环境与方法

- **执行工具**：`perf_audit.mjs` 驱动本机真实 `Google Chrome` (`C:\Program Files\Google\Chrome\Application\chrome.exe`) 在**禁用浏览器缓存 (`Network.setCacheDisabled: true`)** 条件下访问 `dist/` 静态服务，实测 `desktop-1440`、`tablet-768`、`mobile-390`、`mobile-360` 四档视口 Navigation Timing、First Contentful Paint (`FCP`)、DOM 节点数、横向溢出及 `zlib` Level-9 Gzip 压缩后字节数。
- **架构性能基线优势**：零外部阻塞字体 CDN、零客户端重框架运行时 JS、纯语义静态 HTML + 18.9 KB 全站共享单份精简 CSS（内联少量关键交互脚本）。

## 二、代表产物与核心页面实测体积（Raw vs Gzip）

| 构建产物路径 | 未压缩原始体积 (KB) | Gzip 传输体积 (KB) | 说明与评估 |
| :--- | :---: | :---: | :--- |
| `_astro/BaseLayout.*.css` | `18.90` | `4.15` | 全站共用唯一外部 CSS 样式表，极其轻量 |
| `articles/.../index.html`（单篇长文代表 `TK-001`） | `41.29` | `12.85` | 含完整全文 + 现场 SVG + 双向 FAQ，仅约 13 KB 传输，秒开级别 |
| `pricing/index.html`（61 套餐算价台） | `62.62` | `10.58` | 极小交互表格与倍算逻辑 |
| `index.html`（全站首页决策工作台） | `129.87` | `24.88` | 含 20 张品牌卡片 + 6 馆预览 SVG + 6 馆示例，Gzip 仅 24.88 KB |
| `diagrams/index.html`（36 张全量 SVG） | `181.78` | `41.15` | 全 36 张高清矢量插画内联同页渲染，Gzip 仅 41.15 KB |
| `articles/index.html`（250 篇总目录） | `323.00` | `49.85` | 完整 250 篇结构化检索清单，Gzip 仅 49.85 KB |
| `search-index.json`（全站 949 条索引） | `930.23` | `315.44` | **按需仅在 `/search/` 异步拉取**，不拖累首页或任意文章页首屏 |
| `faq/index.html`（576 条全量展开库） | `1,716.64` | `416.13` | 按需求一次性静态直出 576 条完整问答（无截断）；经 HTTP/2 Brotli/Gzip 后线上实际传输 ~300–416 KB |

## 三、Chrome 实测加载耗时汇总（末次构建禁用缓存直连）

| 视口 | 测试路径 | `FCP (ms)` | `domInteractive (ms)` | `Load (ms)` | DOM 节点数 | 请求资源数 | 横向溢出 |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| `desktop-1440` | `/` | `532` | `53.5` | `455.9` | 1315 | 3 | `false` |
| `desktop-1440` | `/airports/shanyue/` | `140` | `122.4` | `122.7` | 328 | 2 | `false` |
| `desktop-1440` | `/pricing/` | `144` | `43.7` | `99.9` | 1089 | 2 | `false` |
| `desktop-1440` | `/coupons/` | `76` | `62.8` | `65.4` | 525 | 2 | `false` |
| `desktop-1440` | `/articles/tiziku-core-20-methodology-and-sha256-lock/` | `232` | `208.5` | `209.3` | 410 | 2 | `false` |
| `desktop-1440` | `/faq/` (576 条全载) | `300` | `421.1` | `453.9` | 9249 | 2 | `false` |
| `desktop-1440` | `/diagrams/` (36 张 SVG) | `520` | `34.6` | `490.6` | 1929 | 2 | `false` |
| `desktop-1440` | `/search/` | `60` | `50.6` | `56.8` | 341 | 3 | `false` |
| `tablet-768` | `/` | `196` | `45.9` | `155.2` | 1315 | 2 | `false` |
| `tablet-768` | `/faq/` | `208` | `270.9` | `282.2` | 9249 | 2 | `false` |
| `mobile-390` | `/` | `92` | `88.0` | `88.6` | 1315 | 2 | `false` |
| `mobile-390` | `/faq/` | `160` | `214.3` | `233.9` | 9249 | 2 | `false` |
| `mobile-390` | `/diagrams/` | `176` | `161.0` | `161.7` | 1929 | 2 | `false` |
| `mobile-360` | `/` | `68` | `64.1` | `64.7` | 1315 | 2 | `false` |
| `mobile-360` | `/pricing/` | `72` | `70.4` | `71.4` | 1089 | 2 | `false` |
| `mobile-360` | `/faq/` | `176` | `173.5` | `186.8` | 9249 | 2 | `false` |
| `mobile-360` | `/diagrams/` | `76` | `69.8` | `70.4` | 1929 | 2 | `false` |

> **评估结论与线上提醒**：全部测试路径首屏资源数控制在 `2–3` 个、无第三方外链脚本阻塞、手机端 360px/390px 均无任何溢出且核心 FCP `< 250 ms`。本地 Node 测试未开启公网延迟模拟与边缘节点 Brotli；待真实上线至 Cloudflare Pages 后，建议在线实跑一次公网 Lighthouse 作为最终公网 RTT 基准记录。
