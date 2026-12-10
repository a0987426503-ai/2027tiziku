# TASK 05 — 商业合规与推广透明性审计报告

## 一、推广链接 (`Affiliate Links`) 与 `rel="sponsored"` 合规核查

1. **统一可控中转隔离机制**：
   - 全站 20 家机场官网商业推广跳出均统一指向站内 `/go/[brandId]/` 页面（实测在 `dist/` 全站 310 页中共计检出 **`739` 个 `/go/.../` 跳转链接**）。
   - `task05_deep_audit.mjs` 遍历检查全部 `739` 个 `/go/` 跳转锚点（排除仅作为示例文本说明页的 `/disclaimer/` 之外）与全站外链：`badExtRelCount: 0`——即 **100% 规范携带 `rel="sponsored noopener noreferrer"`**。
   - **零裸链外泄**：扫描全站非 `/go/` 页面是否存在直接绕过披露层写入原始 `aff-links.json` 商业 URL 的 `<a href>`，实测 **`directAffLinksCount: 0`**（仅 `/go/[brandId]/` 自身页内含目标 `affiliateUrl` 与披露卡片，且该页强制配置 `<meta name="robots" content="noindex, nofollow" />` + Cloudflare `_headers` 的 `/go/* -> X-Robots-Tag: noindex, nofollow` + `robots.txt` `Disallow: /go/` 三重拦截）。
2. **中转页面商业披露透明度** (`src/pages/go/[brandId].astro`)：
   - 明确告知访客：“本链接附带合作推广参数，不会增加您的官网实际下单费用。最终套餐价格、折扣率与服务条款请以官网结账页为准。”
   - 同时展示明文目标网址、锁定优惠码记录与真实核验标签，兼顾“立即打开官网 (`rel="sponsored noopener noreferrer"`)”和“返回品牌档案页”双路径选择。

## 二、站点级免责与商业披露页面审查

1. **全站页脚合规模块** (`src/layouts/BaseLayout.astro` + `verify-footer-and-feeds.mjs`)：
   - 全站 310 页页脚均实测完整包含独立商业板块「关于梯子库」「免责声明」「商业合作披露」，并禁止显示 Sitemap / RSS / `llms.txt` 文字入口（0 例违规）。
2. **`/disclaimer/` 专项披露页**：
   - 完整陈述第 1 条 Affiliate Disclosure（推广合作返佣不增购置成本）、第 2 条快照时效边界（价格与优惠码以官网结账页为准）、第 3 条技术用途合规声明（仅限软件开发测试、跨境学术与合法网络工程学习）。
3. **`/coupons/` 与 `/methodology/` 真实性规则**：
   - 区分三态核验标签：13 枚 `snapshot_recorded`、1 枚 `#9` 光速云 `recorded_pending_checkout`（不宣称已实单打折）、6 枚 `no_coupon`（不伪造虚假优惠码或满减率）。

## 三、人工核实提示

- 商业合作链接本身的远程可达性与第三方商户联盟返佣账户有效状态属于站外平台运营资产，建议项目负责人在上线前对 20 条原始 `affiliateUrl` 在真实浏览环境手工点验一次有效着陆。
