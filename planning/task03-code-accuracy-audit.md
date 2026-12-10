# TASK 03 · 代码块语法、命令准确性与高危回滚审计报告

**数据核查源**：`node scripts/audit-articles.mjs` + `node scripts/task03-metrics.mjs` + `npm run typecheck` (`astro check && tsc --noEmit`) + `npm run verify:security`

---

## 一、全库 252 个代码块语言分布实测

| 代码类型 (`lang`) | 代码块数量 | 典型应用场景与语法/格式审查方式 |
|---|---:|---|
| `bash` | 95 | Linux/macOS/OpenWrt Shell、`curl`、`mtr`、`tcpdump`、`nft`、`systemd`、`ufw`、Docker、Git/SSH 调试 |
| `yaml` | 66 | Mihomo / Clash Verge Rev、DNS (`fake-ip`/`proxy-server-nameserver`)、规则集、Proxy Providers |
| `javascript` | 40 | 算价算法公式验证、Playwright/Undici/Axios 代理注入、`Sub-Store` 脚本与校验脚本 |
| `json` | 21 | `sing-box` 1.11+ `route.rules`/`dns.servers`、VS Code `settings.json`、`devcontainer.json`、Docker `daemon.json` |
| `powershell` | 15 | Windows `Set-NetIPInterface`、`netsh`、PowerShell `$PROFILE`、`pnputil`、Hyper-V 端口排障 |
| `ini` | 8 | Windows `%USERPROFILE%\.wslconfig`、`.npmrc`、`.gitconfig`、Proxifier/系统环境变量配置文件 |
| `text` | 5 | 结构化矩阵对比、路由规则语法模板（如 `.srs` 兼容清单与端口矩阵） |
| `nginx` | 1 | 反向代理 WebSocket/XHTTP 缓冲与超时示范配置 |
| `toml` | 1 | `cargo` / Rust 网络代理配置文件 `.cargo/config.toml` |
| **总计** | **252** | **100% 唯一互异（`uniqueCodeBlocks: 252`）** |

---

## 二、语法准确性与自动化校验发现的修复项

1. **严格 JSON 解析门禁（21 / 21 个 JSON 代码块 `JSON.parse` 通过）**：
   - `audit-articles.mjs` 对所有 `lang: 'json'` 块执行严格 `JSON.parse()`，杜绝尾部逗号与 `//` 注释污染纯 JSON 配置文件（在 Batch 09 `TK-221` 与 Batch 10 `TK-233` 审计期间已及时剔除内嵌注释，使玩家直接复制进 `sing-box` / VS Code / `daemon.json` 即刻生效）。
2. **TypeScript / ES 模块字面量与模板转义审计 (`astro check && tsc --noEmit` 0 errors)**：
   - 修复 Batch 06–10 中出现的多处命令文本单引号嵌套（如 `sticky='1'`、`mtu_fix='1'`、`port='5353'`、PowerShell `-match 'proxy'`、Playwright `'en-US'`）及 Batch 10 `TK-243` `devcontainer.json` 代码块内 `\${localEnv:CONTAINER_PROXY}` 模板插值转义。
3. **环境变量与跨机器路径净化（`verify:security` 317 件产物 0 泄漏）**：
   - 修复 `TK-191` (`hosts-file-behavior-under-system-proxy-vs-tun`) 中的字面量 Windows 盘符路径并规范为 `%SystemRoot%\System32\drivers\etc\hosts`，并将 `.wslconfig` 示例统一为 `%USERPROFILE%\.wslconfig`，确保无硬编码真实本地用户名或环境路径暴露。
4. **核心现代客户端版本字段核实**：
   - `sing-box` 1.11+ 示例遵循官方移除旧版 `geosite`、`geoip`、`inbound`、`outbound` 等弃用字段后的 `rule_set` (`.srs`) 与 `route.rules` 结构，符合现代官方 schema。
   - `OpenWrt 24.x` 示例遵循 `firewall4` (`nftables`) 体系而非已淘汰的传统 `iptables` 语法。
   - PowerShell 5.1 教程显式提示使用 `curl.exe` 避开 `Invoke-WebRequest` 别名冲突。

---

## 三、高危系统变更回滚说明覆盖率

对涉及到以下高危变更领域的全部文章均强制核查具备独立的 `riskAndRollback`（风险边界警示 + 可逆命令行恢复步）：
- 路由器 `firewall4` / `nftables` / `dnsmasq` 53 端口接管（提供恢复 `uci set dhcp.@dnsmasq[0].port="53"` 急救步骤）；
- Windows 注册表、WinHTTP `netsh`、`pnputil` 删装 `Wintun.dll`、Hyper-V 保留端口与 `WSL2` 镜像网络；
- Linux `systemd`、`iptables/nft` 劫持、`ulimit`、`daemon.json` 与公司企业代理根证书导入（强调禁用 `NODE_TLS_REJECT_UNAUTHORIZED=0`）。
