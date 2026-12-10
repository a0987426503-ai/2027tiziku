# TASK 03 · 参考资料来源真实性与域名审计报告

**数据核查源**：`scripts/audit-articles.mjs` (`ALLOWED_REF_HOSTS` 强制白名单校验) + `scripts/task03-metrics.mjs`

---

## 一、参考资料总体统计

- **总参考条目数**：**514 条**（平均每篇 `2.06` 条，满足 `>= 2` 条硬性要求，无一篇缺失）。
- **协议与格式**：100% 使用标准 `https://` 真实公开网址与明确中文/英文官方文档标题。
- **覆盖独立官方域名数**：**72 个**已审官方与标准技术文档域名。
- **外链安全属性**：全站模板 `src/pages/articles/[slug].astro` 对每一条参考资料超链接均严格添加 `target="_blank" rel="noopener noreferrer"`，并通过 `verify:security` 317 件产物扫描（0 遗漏）。

---

## 二、高频权威来源域名实测分布（Top 20）

| 域名 (`hostname`) | 引用次数 | 来源性质说明 |
|---|---:|---|
| `2027tiziku.blog` | 80 | 本站自建方法论页 / 价格数据边界 / 锁定台账声明 |
| `wiki.metacubex.one` | 78 | Mihomo (Clash Meta) 官方核心文档与配置规范 |
| `github.com` | 45 | Clash Verge Rev / v2rayN / Xray-core / aria2 / Karing 等开源官方仓库与 Release |
| `sing-box.sagernet.org` | 40 | sing-box 官方核心路由、DNS 与规则集文档 |
| `datatracker.ietf.org` | 39 | IETF RFC 互联网标准文档（TLS 1.3 / QUIC / HTTP/3 / IPv6 / Happy Eyeballs / DNS） |
| `openwrt.org` | 23 | OpenWrt 官方路由器、fw4 (`nftables`)、mwan3、dnsmasq 与无线网关文档 |
| `learn.microsoft.com` | 19 | 微软官方 Windows Wintun / NetSH / WSL2 / PowerShell / WinHTTP 文档 |
| `curl.se` | 12 | `curl` 官方手册页与代理 / TLS 参数说明 |
| `developers.cloudflare.com` | 11 | Cloudflare Workers / Pages / CDN / WARP / Turnstile 官方开发者文档 |
| `nodejs.org` | 7 | Node.js 官方 HTTP/Undici 环境变量与 TLS 文档 |
| `xtls.github.io` | 7 | Project X (Xray-core) 官方 VLESS / Reality / XHTTP 规范与说明 |
| `docs.docker.com` | 7 | Docker 官方引擎守护进程代理、BuildKit 与容器网络文档 |
| `www.peeringdb.com` | 6 | 全球网络互联与 BGP/IXP ASN 公开数据库 |
| `developer.apple.com` | 6 | 苹果官方 NetworkExtension / NEPacketTunnelProvider 与 macOS 文档 |
| `support.apple.com` | 6 | 苹果官方系统代理、App Store 与隐私中继帮助支持文档 |
| `developer.android.com` | 6 | Android 官方 `VpnService`、Doze 省电机制与网络权限文档 |
| `www.kernel.org` | 6 | Linux 内核 TCP BBR / Tun / Socket 网络子系统官方文档 |
| `man7.org` | 6 | Linux `man-pages`（systemd、capabilities、sysctl、iptables/nft）权威手册页 |
| `docs.github.com` | 6 | GitHub Actions Self-hosted Runner / Git / SSH over 443 官方文档 |
| `www.openssl.org` | 5 | OpenSSL 命令行 `s_client`、证书链与加密套件官方手册 |

> 其余 52 个域名包含 `www.rfc-editor.org`、`support.anthropic.com`、`platform.openai.com`、`wiki.nftables.org`、`www.netfilter.org`、`playwright.dev`、`www.chromium.org`、`git-scm.com`、`pip.pypa.io`、`go.dev`、`doc.rust-lang.org` 等一线技术社区与协议标准化组织官方网站。

---

## 三、真实性审查结论

1. **禁止来源排查**：72 个白名单域名内未包含任何内容农场、采集镜像站、死链占位符或无法追溯来源的个人小站链接。
2. **数据声称对齐**：所有涉及到本站 20 家核心品牌套餐、优惠码及待实单核验边界（如光速云 `AMM`）的引用均指向本站方法论及锁表规则，未伪造外部第三方「测速机构认证」。
