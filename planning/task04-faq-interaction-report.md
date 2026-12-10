# TASK 04 — 576 条 FAQ 真实交互功能与双向导航测试报告

> 测试执行来源：`npm.cmd run verify:chrome` (`scripts/chrome-qa.mjs`) 驱动真实 Google Chrome Headless CDP 访问静态产物 `dist/`。结果持久化保存于 `planning/task04-chrome-acceptance.json`。

## 一、全量 DOM 加载核查

- `/faq/` 页面静态构建实际写入全部 **576 条** `<article class="tk-faq-item">`（六馆各 96 条），绝未做 `slice(0, 18)` 截断或分页伪装。
- 视口兼容检查：
  - `1440×900`: `576` 条，无横向溢出 (`overflow: false`)
  - `768×1024`: `576` 条，无横向溢出 (`faqOverflow: false`)
  - `390×844`: `576` 条，无横向溢出 (`faqOverflow: false`)
  - `360×800`: `576` 条，无横向溢出 (`faqOverflow: false`)

## 二、真实交互测试用例与通过记录

| 检验项目 | 执行动作 | 期望标准 | 实际观测结果 | 状态 |
| :--- | :--- | :--- | :--- | :--- |
| 六大主题分类筛选 | 依次点击 `[data-faq-shelf="C1".."C6"]` | 每馆精确过滤为 96 条 | C1=96, C2=96, C3=96, C4=96, C5=96, C6=96 | `PASSED` |
| 全文关键词即时检索 | 输入 `shanyue` / `excludedportrange` / `annual_total` | 精准实时匹配条目 | 命中分别 `34` / `3` / `6` 条，`当前匹配：34 / 576 条问答` | `PASSED` |
| 全部收起 (`#tkFaqCollapseAll`) | 点击全部收起按钮 | 0 条展开 | `afterCollapseOpen: 0` | `PASSED` |
| 全部展开 (`#tkFaqExpandAll`) | 点击全部展开按钮 | 全部 576 条展开 | `afterExpandOpen: 576` | `PASSED` |
| 单条展开/收起切换 | 点击首条 `.tk-faq-btn` | 开关正常切换 | 切换有效且保存桌面端截图 `faq-576-desktop-1440.png` | `PASSED` |
| URL 查询参数预过滤 | 导航至 `/faq/?shelf=C3&q=xhttp` | 自动激活 `C3` 与输入 `xhttp` | `activeShelf: "C3"`, `qVal: "xhttp"`, `visible: 13` | `PASSED` |
| URL 锚点自动展开定位 | 导航至 `/faq/?shelf=C5#TK-FAQ-385` | 自动展开对应卡片且保持可见 | `TK-FAQ-385` `isOpen: true`, `visible: true` | `PASSED` |
| FAQ → 文章 → 后退/刷新/前进 | 从 FAQ 点击跳转文章，后执行 `back()` + `reload()` + `forward()` | 路由、历史栈及重载均不报 404/JS错 | `/articles/tiziku-core-20-methodology-and-sha256-lock/` → `/faq/` → `/articles/.../`，`consoleErrors: 0` | `PASSED` |

## 三、文章详情页 ↔ FAQ 双向关联验收

- 在 Chrome 逐篇遍历全部 **250 篇文章详情页** 时，代码显式断言每篇文章 `#tk-faqs` 模块至少包含 `>= 4` 条折叠/绑定条目，且至少 **`>= 3` 个双向跳回链接** (`a[href^="/faq/?shelf="]`) 指向对应馆与精确 `#TK-FAQ-XXX` 锚点。250 / 250 篇文章 100% 通过验证。
