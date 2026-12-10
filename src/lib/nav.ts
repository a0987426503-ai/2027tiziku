export const SITE_NAME = '梯子库';
export const SITE_DOMAIN = '2027tiziku.blog';
export const SITE_TAGLINE = '暖亚麻档案书库 × 20 家核心机场算价与六馆工程决策工作台';
export const SITE_ORIGIN = (import.meta.env.SITE || 'https://2027tiziku.blog').replace(/\/+$/, '');

export interface DirectNavEntry {
  label: string;
  href: string;
  matchPrefix: string;
}

/**
 * 桌面端第一行 4 枚精简直链（零 hover 下拉遮罩、零左侧固定黑栏）
 */
export const PRIMARY_NAV_LINKS: DirectNavEntry[] = [
  { label: '机场档案', href: '/airports/', matchPrefix: '/airports' },
  { label: '套餐算价', href: '/pricing/', matchPrefix: '/pricing' },
  { label: '专题文库', href: '/library/', matchPrefix: '/library' },
  { label: 'FAQ 与图示', href: '/faq/', matchPrefix: '/faq' },
];

/**
 * 桌面端第二行可横向滚动快选胶囊带
 */
export const QUICK_RIBBON_PILLS = [
  { label: '#1 环球梯', href: '/airports/huanqiuti/', accent: 'amber' as const },
  { label: '#7 闪跃', href: '/airports/shanyue/', accent: 'amber' as const },
  { label: '优惠核验', href: '/coupons/', accent: 'forest' as const },
  { label: 'C1 档案算价', href: '/library/airport-audits/', accent: 'neutral' as const },
  { label: 'C2 客户端工程', href: '/library/client-apps/', accent: 'neutral' as const },
  { label: 'C3 协议内核', href: '/library/protocols/', accent: 'neutral' as const },
  { label: 'C4 专线路由', href: '/library/network-routing/', accent: 'neutral' as const },
  { label: 'C5 隐私与DNS', href: '/library/privacy-security/', accent: 'neutral' as const },
  { label: 'C6 AI与排障', href: '/library/ai-troubleshooting/', accent: 'neutral' as const },
  { label: '技术图示库', href: '/diagrams/', accent: 'forest' as const },
];

/**
 * 页脚核心关键词导航（独立设计，不与历史站重复，且严禁出现 Sitemap / RSS / llms.txt）
 */
export const FOOTER_KEYWORD_TAGS = [
  { label: 'IEPL / IPLC 专线', href: '/airports/?line=dedicated' },
  { label: '闪跃四档 1× 倍率', href: '/airports/shanyue/' },
  { label: '环球梯 HQ66 档案', href: '/airports/huanqiuti/' },
  { label: 'annual_total 年付防坑', href: '/pricing/#billing-guard' },
  { label: '光速云 AMM 核验', href: '/coupons/' },
  { label: 'Clash Verge Rev TUN', href: '/library/client-apps/' },
  { label: 'VLESS Reality / XHTTP', href: '/library/protocols/' },
  { label: 'OpenWrt HomeProxy', href: '/library/network-routing/' },
  { label: 'Fake-IP 防死锁', href: '/library/privacy-security/' },
  { label: 'Claude Code 终端代理', href: '/library/ai-troubleshooting/' },
];

/**
 * 页脚中层非对称三列栏目（严禁出现 Sitemap / RSS / llms.txt）
 */
export const FOOTER_COLUMNS = [
  {
    title: '一级核心栏目',
    links: [
      { label: '20 家机场索引库', href: '/airports/' },
      { label: '61 款套餐单 GB 算价台', href: '/pricing/' },
      { label: '三态优惠码核验台账', href: '/coupons/' },
      { label: '六大主题馆总览', href: '/library/' },
      { label: '250 篇选题目录表', href: '/articles/' },
      { label: '原理解剖 SVG 图示库', href: '/diagrams/' },
      { label: '常见问答知识库 (FAQ)', href: '/faq/' },
      { label: '全站离线快捷检索', href: '/search/' },
    ],
  },
  {
    title: '二级专题分类（C1–C6）',
    links: [
      { label: 'C1 · 机场档案与算价审计', href: '/library/airport-audits/' },
      { label: 'C2 · 全端客户端与规则工程', href: '/library/client-apps/' },
      { label: 'C3 · 传输协议与抗干扰内核', href: '/library/protocols/' },
      { label: 'C4 · 专线路由与家庭网关', href: '/library/network-routing/' },
      { label: 'C5 · DNS 隐私与安全防护', href: '/library/privacy-security/' },
      { label: 'C6 · AI 研发链路与故障排障', href: '/library/ai-troubleshooting/' },
    ],
  },
  {
    title: '关于与治理声明',
    links: [
      { label: '关于梯子库', href: '/about/' },
      { label: '评测方法论与数据锁', href: '/methodology/' },
      { label: '数据变更与更新日志', href: '/changelog/' },
      { label: '免责声明与服务边界', href: '/disclaimer/' },
      { label: '#1 环球梯公开规格档案', href: '/airports/huanqiuti/' },
      { label: '#7 闪跃四档官方规格', href: '/airports/shanyue/' },
    ],
  },
];
