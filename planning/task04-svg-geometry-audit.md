# TASK 04 — 36 张 SVG 结构多样性与几何边界审计报告

## 一、静态几何与无障碍审计 (`npm run verify:svgs`)

- 检测脚本：`scripts/audit-svgs.mjs`
- 退出码：`0`
- 实测总数：`36 / 36` (`TK-SVG-01` ~ `TK-SVG-36`)
- 结构指纹唯一数：`36 / 36`（无任何换色或换标题克隆图）
- 原语与画布检查：全部 36 张 `rect` / `circle` / `line` / `polygon` / `polyline` / `path` 均严格落于 `0 <= x <= 840` 与 `0 <= y <= viewBoxH` 画布边界内；全中文宽字符启发式文本边界估算及同行水平重叠检查 `0` 越界、`0` 遮挡、`0` 截断。

## 二、分批生产中拦截并当批解决的问题

1. **`TK-SVG-02` / `TK-SVG-05` / `TK-SVG-20` / `TK-SVG-31` 原语密度不足（< 7 个几何原语）**：
   - 修复：为 `TK-SVG-02` 增加纵轴刻度及终点标记圆；为 `TK-SVG-05` 增加三态间虚线跳转连线、状态灯与分隔线；为 `TK-SVG-20` 增加第 3–4 跳高亮探针条；为 `TK-SVG-31` 增加三列分隔条与连接连线。
2. **`TK-SVG-09` 同行文字水平接近重叠风险**：
   - 修复：`TK-SVG-09` 原中间卡片第 2 行 JSON 字段过长向右侧文字逼近（y=174），通过加宽中间卡片（234px → 250px）并精简展示文段，消除碰撞告警。
3. **`TK-SVG-36` 模板字符串反引号提前闭合缺陷**：
   - 修复：`TK-SVG-36` 内文中 `` `*` `` 误闭合 TS 模板字面量导致解析失败，已改用 `[*]` 安全符号表达，并通过 `--batch=03` 与全库 `36/36` 验证。

## 三、真实 Chrome 四档视口实测验收结果

来自 `planning/task04-chrome-acceptance.json` 的真实 Chrome Headless CDP 检测：
- `1440×900` 桌面端：`/diagrams/` 全量渲染 **36 张** `.tk-svg-canvas`，`badSvgs: 0`（每张均验证具备 `role="img"`、非空 `<title>`、非空 `<desc>`、有效绘制包围盒 `width >= 200` 且 `height >= 80`）；`[data-diag-shelf="C4"]` 筛选点击精确显示 `6` 张；`scrollWidth <= innerWidth` 无横向溢出。
- `768×1024` 平板端：`36` 张全渲染、`zeroBox: 0`、`diagramsOverflow: false`。
- `390×844` 移动端：`36` 张全渲染、`zeroBox: 0`、`diagramsOverflow: false`。
- `360×800` 紧凑手机端：`36` 张全渲染、`zeroBox: 0`、`diagramsOverflow: false`，保留截图 `planning/qa-screenshots/diagrams-36-mobile-360.png` 与 `diagrams-36-desktop-1440.png`。
- **全站 250 篇文章页实测**：在 250 篇长文的 Chrome 遍历验收 (`planning/task04-chrome-250-acceptance.json`) 中，每篇页面均实测 **`svgCanvasCount === 1`**、`brokenAssets === 0`。
