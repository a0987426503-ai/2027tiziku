import registryRaw from '@/data/articles/registry.json';
import type { PlannedArticleRecord, ShelfCode } from '@/types/core';

export interface ShelfMeta {
  code: ShelfCode;
  slug: string;
  name: string;
  shortName: string;
  hubPath: string;
  plannedArticles: number;
  plannedFaqs: number;
  plannedSvgs: number;
  tagline: string;
  description: string;
  focusKeywords: string[];
}

export const LIBRARY_SHELVES: ShelfMeta[] = [
  {
    code: 'C1',
    slug: 'airport-audits',
    name: '机场档案与算价审计馆',
    shortName: '档案与算价',
    hubPath: '/library/airport-audits/',
    plannedArticles: 42,
    plannedFaqs: 96,
    plannedSvgs: 6,
    tagline: '20 家锁定排名、61 档周期与单 GB 数学边界',
    description: '剖析 #1 环球梯、#7 闪跃官方四档、光速云 AMM 待核销边界、annual_total 年付误区与不限时买断包回本模型。',
    focusKeywords: ['环球梯', '闪跃 shanyue', '单GB精算', 'annual_total'],
  },
  {
    code: 'C2',
    slug: 'client-apps',
    name: '全端客户端与规则工程馆',
    shortName: '客户端工程',
    hubPath: '/library/client-apps/',
    plannedArticles: 44,
    plannedFaqs: 96,
    plannedSvgs: 6,
    tagline: 'Win / Mac / iOS / Android / Linux 与二进制规则集',
    description: '覆盖 Clash Verge Rev、v2rayN、FlClash、Shadowrocket、Stash、Karing、Mihomo .mrs、sing-box 1.11+ .srs 与 Sub-Store。',
    focusKeywords: ['Clash Verge Rev', 'sing-box .srs', 'Mihomo .mrs', 'Sub-Store'],
  },
  {
    code: 'C3',
    slug: 'protocols',
    name: '传输协议与抗干扰内核馆',
    shortName: '协议内核',
    hubPath: '/library/protocols/',
    plannedArticles: 42,
    plannedFaqs: 96,
    plannedSvgs: 6,
    tagline: 'VLESS Reality / XHTTP、AnyTLS、Hysteria 2 与 SS-2022',
    description: '深入传输层握手时序、TLS 指纹 (uTLS)、Brutal 拥塞控制、UDP 端口跳跃与多路复用性能取舍。',
    focusKeywords: ['VLESS Reality', 'XHTTP', 'AnyTLS', 'Hysteria 2'],
  },
  {
    code: 'C4',
    slug: 'network-routing',
    name: '专线路由与家庭网关馆',
    shortName: '专线与网关',
    hubPath: '/library/network-routing/',
    plannedArticles: 40,
    plannedFaqs: 96,
    plannedSvgs: 6,
    tagline: 'IEPL/IPLC、MTR 判读、OpenWrt firewall4 与旁路由',
    description: '覆盖二层专线拓扑、三网骨干差异、HomeProxy/Nikki/OpenClash、单臂旁路由防环、mwan3 双线容灾与 PVE LXC。',
    focusKeywords: ['IEPL vs IPLC', 'OpenWrt firewall4', '单臂旁路由', 'MTR 判读'],
  },
  {
    code: 'C5',
    slug: 'privacy-security',
    name: 'DNS 隐私、IPv6 与安全防护馆',
    shortName: '隐私与DNS',
    hubPath: '/library/privacy-security/',
    plannedArticles: 40,
    plannedFaqs: 96,
    plannedSvgs: 6,
    tagline: 'Fake-IP 防死锁、DoH/DoQ、IPv6 AAAA 与供应链校验',
    description: '治理 DNS 泄露与鸡生蛋死锁、IPv6 静默暴露、WebRTC STUN 泄露、安装包 SHA-256 核验与订阅泄露止损 SOP。',
    focusKeywords: ['Fake-IP', 'proxy-server-nameserver', 'IPv6泄漏', 'SHA-256防投毒'],
  },
  {
    code: 'C6',
    slug: 'ai-troubleshooting',
    name: 'AI 研发链路与故障排障馆',
    shortName: 'AI 与排障',
    hubPath: '/library/ai-troubleshooting/',
    plannedArticles: 42,
    plannedFaqs: 96,
    plannedSvgs: 6,
    tagline: 'Claude/Codex/Cursor/MCP 与 curl/tcpdump 抓包定位',
    description: '打通 Claude Code、Codex CLI、Cursor Agent、Docker BuildKit、Git 443 与 WSL2，提供系统化抓包与 Hyper-V 端口排障方案。',
    focusKeywords: ['Claude Code', 'MCP Server', 'Docker BuildKit', 'tcpdump TUN'],
  },
];

export const PLANNED_ARTICLES = registryRaw as PlannedArticleRecord[];

export function getShelfBySlug(slug: string): ShelfMeta | undefined {
  return LIBRARY_SHELVES.find((s) => s.slug === slug);
}

export function getShelfByCode(code: ShelfCode): ShelfMeta {
  const found = LIBRARY_SHELVES.find((s) => s.code === code);
  if (!found) throw new Error(`Unknown shelf code: ${code}`);
  return found;
}

export function getPlannedArticlesByShelf(code: ShelfCode): PlannedArticleRecord[] {
  return PLANNED_ARTICLES.filter((a) => a.shelf === code);
}
