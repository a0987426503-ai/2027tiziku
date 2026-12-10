import type { FullArticleRecord } from '@/types/core';

export const BATCH_03_ARTICLES: FullArticleRecord[] = [
  {
    id: 'TK-051',
    slug: 'ios-shadowrocket-deep-guide-and-apple-id-safety',
    shelf: 'C2',
    title: 'iOS 小火箭 Shadowrocket 全链路实战：订阅更新、规则分流、按需连接与外区 Apple ID 避坑',
    seoTitle: 'iOS Shadowrocket小火箭2027教程：订阅分流、按需连接与外区ID安全',
    seoDescription: '详解iPhone使用Shadowrocket小火箭的完整配置流程，包含安全切区下载防锁号准则、配置规则分流、按需自动连接及订阅刷新设置。',
    primaryKeyword: 'iOS Shadowrocket小火箭完整配置',
    searchIntent: '实操教程 / iOS 客户端',
    lead: 'iPhone 与 iPad 上最经典的代理工具 Shadowrocket（俗称小火箭）体积轻量、稳定省电，但许多新手常踩两个坑：用借来的共享外区 Apple ID 登录错地方导致锁机，或者没设对“配置 (Config)”规则导致国内外流量全挤进代理。',
    principleSummary: 'Shadowrocket 通过 iOS NetworkExtension 提供的 PacketTunnelProvider 运行轻量路由引擎；正确的使用姿势是仅在 App Store 切换外区账户下载（绝不登录系统 iCloud），再配合远程分流配置与“按需连接”自动驻留。',
    sections: [
      {
        heading: '外区 Apple ID 安全隔离铁律（防锁机核心）',
        paragraphs: [
          '第一，绝对禁止使用任何网上共享或租借的外区 Apple ID 登录「设置 → 顶部头像 (iCloud)」以及开启“查找我的 iPhone”。如果共享账号被原主或黑产改密锁定，整台手机会被远程激活锁死变砖。',
          '第二，仅打开「App Store → 右上角头像 → 滑到底部退出登录」，在 App Store 内单独登录自己名下绑定真实邮箱与双因素认证的个人美区/港区 Apple ID 下载或更新，下载完毕即可切回常用国区账户日常使用。',
        ],
        bullets: [
          '千万别购买淘宝低价共享成品号，自己使用免税州资料或礼品卡注册独立外区 ID 最安全。',
          'App Store 登录时若弹出“Apple ID 安全”提示升级双重认证，选“其他选项 → 不升级”或绑定个人手机号即可。',
        ],
      },
      {
        heading: '启用分流规则与按需自动连接配置片段',
        paragraphs: [
          '在 Shadowrocket「配置」页面中下载可信开源精简分流规则（如绕过局域网及大陆规则），避免全局代理耗电与拖拽国内 App。下面演示核心「按需连接」及局部跳过规则语法结构。',
        ],
        codeBlock: {
          lang: 'ini',
          title: 'Shadowrocket 按需连接与跳过局域网规则示范',
          code: `[General]
bypass-system = true
skip-proxy = 192.168.0.0/16, 10.0.0.0/8, 172.16.0.0/12, localhost, *.local
ipv6 = false

[Rule]
DOMAIN-SUFFIX,push.apple.com,DIRECT
GEOIP,CN,DIRECT
FINAL,PROXY`,
        },
      },
      {
        heading: '开启订阅打开时自动更新与后台按需重连',
        paragraphs: [
          '进入「设置 → 订阅」，打开「打开时更新」与「后台自动更新」，这样机场调整入口 IP 或新增节点后无需每次手动刷新；同时开启「按需连接」可确保外出切 5G 或地铁断网恢复后自动重新拉起 VPN 图标。',
        ],
      },
    ],
    troubleshooting: {
      symptom: 'Shadowrocket 顶部显示 VPN 已连接，但微信消息延迟推送且 Safari 打不开国内银行页面。',
      diagnosis: [
        '检查首页「全局路由」是否误选成了「代理 (Global)」，正常应设为「配置 (Config)」。',
        '若已是配置模式，核对当前使用的配置列表是否缺失 push.apple.com 或国内银行域名直连条目。',
      ],
    },
    riskAndRollback: {
      riskNote: '从第三方企业签名网站下载所谓“免费破解版小火箭”极易被植入恶意 VPN 劫持或偷取照片/密钥。',
      rollbackSteps: [
        '只认准官方 App Store 由 Shadow Launch Technology 发行的正版应用。',
        '若规则配置混乱导致断网，进入「配置」重新恢复「默认配置 (default.conf)」即可一键重置。',
      ],
    },
    faqs: [
      {
        q: 'Shadowrocket 买一次以后换新 iPhone 还能免费重新下载吗？',
        a: '只要新 iPhone 的 App Store 登录当年购买过 Shadowrocket 的同一个个人外区 Apple ID，即可直接从“已购项目”免费重新下载无需二次付费。',
      },
      {
        q: 'iPhone 开了小火箭会显著加快掉电吗？',
        a: 'Shadowrocket 内存占用极低且针对 iOS 优化成熟，正常规则分流模式下每小时额外耗电仅约 1%–2%；若发现异常发热，多为开启了过重去广告正则或选了不断重连的失效节点。',
      },
    ],
    references: [
      { label: 'Apple 官方双重认证与账号安全指引', url: 'https://support.apple.com/en-us/102660' },
      { label: 'Apple NetworkExtension 框架文档', url: 'https://developer.apple.com/documentation/networkextension' },
    ],
    relatedSlugs: [
      'ios-stash-karing-singbox-battery-and-memory-limit',
      'apple-apns-push-notifications-direct-rule',
      'macos-and-ios-private-relay-conflict-with-proxy',
    ],
    relatedBrands: [],
    diagramId: 'TK-SVG-12',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-052',
    slug: 'ios-stash-karing-singbox-battery-and-memory-limit',
    shelf: 'C2',
    title: '突破 iOS NetworkExtension 50MB 内存红线：Stash 与 Karing 精简规则防系统杀后台实战',
    seoTitle: 'iOS代理软件50MB内存限制闪退优化：Stash与Karing规则精简教程',
    seoDescription: '解析苹果iOS对PacketTunnelProvider网络扩展强制50MB物理内存上限的机理，提供Stash与Karing通过二进制规则集防OOM闪退的实战配置。',
    primaryKeyword: 'iOS代理软件50MB内存限制闪退优化',
    searchIntent: '性能优化 / iOS 内存',
    lead: '在 iPhone 上用某些兼容 Clash 全量规则的现代客户端时，经常遇到刚刚切到后台刷视频，几分钟后顶部的 VPN 图标凭空消失、或者订阅刚更新完就闪退。罪魁祸首就是苹果系统对网络扩展施压的 50MB 硬性内存天花板。',
    principleSummary: 'iOS 操作系统出于后台驻留安全，强制将任何 NetworkExtension (PacketTunnelProvider) 扩展进程的物理内存上限锁死在 50MB；一旦纯文本 GeoIP/GeoSite 规则或庞大去广告列表解析峰值超出 50MB，系统内核 Jetsam 会无条件强杀扩展进程。',
    sections: [
      {
        heading: '为什么传统文本规则在 iOS 极易触发 Jetsam 杀后台',
        paragraphs: [
          '当你在电脑端用习惯了一份包含十万条正则和百万级文本域名的庞大 Clash 配置，再原封不动同步到 iPhone 上时，Go 或 C++ 核心在反序列化 YAML 与构建哈希表瞬间即可占用 60MB–90MB 内存。',
          '即使平时跑在 42MB 边缘，只要在后台收到一次订阅热更新或 DNS 缓存膨胀，扩展进程立刻越线被系统杀掉，且界面甚至不会弹出报错提示。',
        ],
        bullets: [
          'Karing（基于优化版 sing-box）与 Stash 均支持原生加载二进制规则集（.srs / .mrs 或轻量规则集），将内存峰值压至 15MB–28MB。',
          '在 iOS 端尽量停用超过 5 万条的第三方全量正则去广告订阅，改用浏览器层拦截或网关 DNS 去广告。',
        ],
      },
      {
        heading: 'iOS Stash / Karing 极低内存优化配置示例',
        paragraphs: [
          '通过将 Mihomo 的加载器切换为 memconservative 模式并改用二进制规则集格式，可立竿见影把 iPhone 端扩展内存砍掉一半以上。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: '适用 iOS 兼容 Mihomo 端的低内存规则集配置',
          code: `geodata-mode: true
geodata-loader: memconservative
rule-providers:
  cn-domain:
    type: http
    behavior: domain
    format: mrs
    url: "https://github.com/MetaCubeX/meta-rules-dat/raw/meta/geo/geosite/cn.mrs"
    interval: 86400`,
        },
      },
      {
        heading: '日常防闪退的四条手机端好习惯',
        paragraphs: [
          '1. 订阅内只保留必要的策略组（砍掉几十个用不到的自动分组）；2. 适当调低 url-test 并发测速线程；3. 将日志级别调至 warning 或 silent 减少内存缓冲；4. 保持定期手动检查软件更新获取内存优化补丁。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '每次在 Stash 或 Karing 点击“更新订阅”的一瞬间，右上角 VPN 图标断开两秒后才重连。',
      diagnosis: [
        '热重载新配置文件时会短暂同时并存旧配置图与新配置图，导致瞬间突破 50MB 触发扩展重启。',
        '精简移除配置内体积庞大的纯文本 RULE-SET 与无用脚本覆写后，重载内存即可平滑降至安全区。',
      ],
    },
    riskAndRollback: {
      riskNote: '若一味为了省内存把所有分流规则全删成“全局代理 (Global)”，国内微信、淘宝与短视频会全部经专线绕行，导致流量暴增与网速卡顿。',
      rollbackSteps: [
        '精简的是“大体积正则去广告与冷门国家规则”，核心的 cn 直连二进制规则集 (.srs/.mrs) 必须保留。',
        '若发现分流缺失，在客户端改回轻量化官方推荐默认规则集。',
      ],
    },
    faqs: [
      {
        q: 'iPhone 16 Pro Max 有 8GB 运行内存，网络扩展还是只能用 50MB 吗？',
        a: '是的，50MB 限制是苹果 iOS 系统内核对 NetworkExtension 扩展沙箱设定的全局硬性配额，并不会随着手机总内存变大而放宽太多。',
      },
      {
        q: 'Karing 和 Stash 在 iOS 上怎么选？',
        a: 'Karing 免费开源且用 sing-box 内核直接兼容 Clash/sing-box 订阅并极其省内存；Stash 属于付费原生应用，适合重度依赖苹果生态 UI、iCloud 同步及 Surge 类模块的用户。',
      },
    ],
    references: [
      { label: 'Karing 官方跨平台文档', url: 'https://karing.app/' },
      { label: 'Mihomo geodata-loader 内存模式说明', url: 'https://wiki.metacubex.one/config/general/' },
    ],
    relatedSlugs: [
      'ios-shadowrocket-deep-guide-and-apple-id-safety',
      'mihomo-mrs-binary-rulesets-migration-guide',
      'geodata-loader-standard-vs-memconservative',
    ],
    relatedBrands: [],
    diagramId: 'TK-SVG-12',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-053',
    slug: 'android-cmfa-clash-meta-setup-and-per-app-proxy',
    shelf: 'C2',
    title: 'Android Clash Meta for Android (CMFA) 分应用代理实战：银行 App 绕过与国内应用直连',
    seoTitle: 'Android CMFA分应用代理教程：绕过网银App检测与国内软件直连',
    seoDescription: '详述安卓端Clash Meta for Android(CMFA)安装配置与分应用访问控制(Access Control)黑名单绕过做法，防止手机银行与政务App误报VPN风险。',
    primaryKeyword: 'Android CMFA分应用代理白名单',
    searchIntent: '实操教程 / Android 客户端',
    lead: '在安卓手机上开着梯子打开某些银行 App、证券软件或数字人民币时，经常会遇到弹窗警告“检测到当前处于 VPN 环境，为保障资金安全无法继续”甚至直接闪退。利用 CMFA 原生的分应用代理就能干净绕过。',
    principleSummary: 'Android VpnService API 原生支持 `addDisallowedApplication(packageName)`，允许代理客户端把特定应用包名的全部套接字完全排除在虚拟 TUN 隧道外，使其直接走手机底层物理 Wi-Fi/5G 网卡通信。',
    sections: [
      {
        heading: '黑名单绕过模式 (Bypass) vs 白名单仅代理模式',
        paragraphs: [
          '在 Clash Meta for Android（CMFA）的「设置 → 网络 → 访问控制模式」中提供两种逻辑：1. 仅允许已选择应用（白名单）：适合手机里只有 Chrome、Telegram、YouTube、Claude 等少数海外软件需要代理的用户，最省电且绝对不漏流；2. 不允许已选择应用（黑名单绕过）：适合平时绝大多数 App 都按规则分流，仅把网银、支付、打车、国内视频加入排除列表。',
          '注意当使用黑名单模式排除某个银行 App 时，Android 系统底层会彻底不经过 CMFA 的 TUN 网卡及内置 DNS，从而彻底规避安全控件检测。',
        ],
        bullets: [
          '加入绕过列表后需要彻底划掉银行 App 后台卡片再重新冷启动才会彻底生效。',
          '不要把系统组件（如 Google Play Services 或浏览器下载管理器）误排除进直连，以免外区服务失灵。',
        ],
      },
      {
        heading: '用 ADB 命令行快速定位需要绕过的顽固 App 包名',
        paragraphs: [
          '部分预装金融或政务 App 在界面搜索名字不好辨认时，连接电脑执行一行 adb 命令即可打印出当前屏幕前台正在运行的精确应用包名。',
        ],
        codeBlock: {
          lang: 'bash',
          title: 'ADB 获取安卓前台应用包名与检查活跃 VPN 列表',
          code: `# 1. 手机打开目标银行App后在电脑执行，查看准确 PackageName
adb shell dumpsys activity activities | grep -E "mResumedActivity|topResumedActivity"

# 2. 验证当前安卓活跃系统级应用包列表
adb shell pm list packages -3 | grep -i bank`,
        },
      },
      {
        heading: '分应用代理与规则分流的双重保障效果',
        paragraphs: [
          '在移动网络下，“分应用绕过国内敏感 App + 浏览器与跨端应用走内置 .mrs 规则分流”组合既能保护银行软件正常运行，又不会耽误外区工具访问，是安卓端最推荐的日常实践。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '已经把某银行 App 加进了 CMFA 绕过名单，打开时依然提示检测到 VPN 代理。',
      diagnosis: [
        '部分极其严格的金融安全 SDK 不仅检查自身流量是否走代理，还会扫描系统是否存在任何正在运行的 VpnService 接口（ConnectivityManager.TRANSPORT_VPN）。',
        '遇到此类极端检测 App 时，需在状态栏快捷开关里暂时点击关闭代理隧道，办完金融业务后再一键恢复。',
      ],
    },
    riskAndRollback: {
      riskNote: '若把浏览器（如 Chrome/Edge）意外勾选进“绕过黑名单”，会导致所有网页全部直连失效、无法打开谷歌和 AI 工具。',
      rollbackSteps: [
        '一旦发现某个海外 App 完全断网，先去 CMFA「访问控制列表」确认是否误勾选了它。',
        '可将「访问控制模式」一键切换回「允许所有应用」立刻还原全部应用走规则路由。',
      ],
    },
    faqs: [
      {
        q: '安卓开启分应用绕过后，被绕过的国内 App 还会消耗我的机场流量吗？',
        a: '绝对不会。加入绕过清单的应用在系统内核层面压根不会进入 CMFA 的 TUN 隧道，而是 100% 直连手机物理 Wi-Fi 或移动数据。',
      },
      {
        q: 'CMFA 和 FlClash 在安卓端哪个更省资源？',
        a: 'CMFA 原生基于 Kotlin 编写界面，包体积与后台 UI 内存相对轻盈；FlClash 则强在跨 Windows/Mac/Android 三端操作完全统一。',
      },
    ],
    references: [
      { label: 'ClashMetaForAndroid 官方仓库', url: 'https://github.com/MetaCubeX/ClashMetaForAndroid' },
      { label: 'Android VpnService.Builder 官方文档', url: 'https://developer.android.com/reference/android/net/VpnService.Builder#addDisallowedApplication(java.lang.String)' },
    ],
    relatedSlugs: [
      'android-background-keepalive-doze-and-oem-rom',
      'android-private-space-and-work-profile-isolation',
      'flclash-cross-platform-mihomo-architecture',
    ],
    relatedBrands: [],
    diagramId: 'TK-SVG-12',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-054',
    slug: 'android-background-keepalive-doze-and-oem-rom',
    shelf: 'C2',
    title: '国产安卓 ROM 后台杀代理怎么办？MIUI/ColorOS/HarmonyOS 电池优化与保活设置清单',
    seoTitle: '安卓梯子后台自动断开修复：小米/OPPO/vivo/华为电池保活设置',
    seoDescription: '解决国产安卓定制系统息屏后自动杀死VpnService代理进程的问题，提供各品牌ROM电池白名单、后台锁定与ADB检查Doze指令。',
    primaryKeyword: '安卓梯子后台自动断开怎么设置保活',
    searchIntent: '排障指南 / Android 续航保活',
    lead: '用国产安卓手机挂梯子时，最烦的就是放进口袋锁屏十分钟后再掏出来，网页突然转圈加载不出，切回桌面一看代理软件已被后台清理得干干净净。要让 VpnService 在深度省电机制下稳如泰山，必须打通 ROM 三道防线。',
    principleSummary: '安卓原生 Doze 休眠叠加国产 ROM 的后台墓碑/唤醒拦截策略，会在屏幕关闭数分钟后冻结非白名单进程套接字并强杀低优先级后台服务；必须在“系统省电策略、自启动权限、多任务后台锁”三处同时放行。',
    sections: [
      {
        heading: '突破国产定制 ROM 杀后台的通用三板斧',
        paragraphs: [
          '第一道关：电池优化设为「无限制」。在「应用详情 → 省电策略/耗电管理」中务必选择“无限制”或“允许完全后台行为”（小米 HyperOS/MIUI 切忌选智能限制，华为鸿蒙需关闭“自动管理”并手动打开允许后台活动与允许自启动）。',
          '第二道关：多任务视图加锁 + 常驻通知栏图标。上滑进入最近任务页面，在代理软件卡片上长按或下拉加锁，并确保安卓设置里没有隐藏该 App 的前景常驻通知（一旦失去前台通知优先级，系统随时将其当成僵尸进程回收）。',
        ],
        bullets: [
          'ColorOS / realme UI 额外需打开「允许后台运行」与「关联启动」。',
          '部分客户端内置「绕过电池优化」与「TCP KeepAlive 保活」选项，建议保持开启。',
        ],
      },
      {
        heading: '通过 ADB 检测并配置 Android 原生 Doze 白名单',
        paragraphs: [
          '如果不确定手机是否正确把客户端加入了原生 Doze 电池白名单，用数据线连电脑执行以下 adb 命令可直接查验并补充豁免。',
        ],
        codeBlock: {
          lang: 'bash',
          title: 'ADB 检查并加入 Android Doze 白名单（以 CMFA 为例）',
          code: `# 1. 查看当前处于 Doze 电池豁免白名单的应用包名
adb shell dumpsys deviceidle whitelist

# 2. 手动将 CMFA 加入原生电池白名单（无需 Root）
adb shell dumpsys deviceidle whitelist +com.github.metacubex.clash.meta`,
        },
      },
      {
        heading: '兼顾续航与稳定的按需切换建议',
        paragraphs: [
          '给代理客户端加了全套保活后，如果同时订阅了十余个冗余规则集且频繁 60 秒全量测速，也会额外耗电。建议把健康检查间隔拉长到 300–600 秒，并开启客户端“屏幕关闭或无流量时降低探测频次”逻辑。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '三项设置全开了但挂了两天还是偶尔被杀，或者系统弹出“应用耗电异常请清理”。',
      diagnosis: [
        '部分手机夜间触发“睡眠省电自动清理全部后台”或安全中心一键清理内存。',
        '在手机管家设置中关闭「锁屏自动清理内存」，并把代理 App 加入一键加速保护白名单。',
      ],
    },
    riskAndRollback: {
      riskNote: '如果在代理软件内出现某异常节点不断重连死循环，叠加“无限制后台”会导致手机在口袋里发烫且半天掉电 30%。',
      rollbackSteps: [
        '一旦发现手机无故异常发热，先点开软件日志检查是否有某节点正在疯狂重连报错。',
        '切换正常节点或运行 dumpsys deviceidle whitelist -包名 即可移出白名单。',
      ],
    },
    faqs: [
      {
        q: '安卓开启“始终开启的 VPN (Always-on VPN)”好不好用？',
        a: '在原生 Android / 类原生 ROM 上非常好用，系统会在重启后自动拉起代理；但在部分国产 ROM 上开启“始终开启 VPN”后，一旦客户端闪退可能导致整机彻底拦截网络甚至进不去登录验证页，建议搭配“不阻止无 VPN 连接”使用。',
      },
      {
        q: '为什么每次重启手机后代理都必须手动进 App 点一下开启？',
        a: '因为未在系统应用权限中开启「开机自启动」以及客户端设置内的「开机自动启动」开关。两者同时勾选才能自动恢复。',
      },
    ],
    references: [
      { label: 'Android Doze 与 App Standby 官方机制', url: 'https://developer.android.com/training/monitoring-device-state/doze-standby' },
      { label: 'ClashMetaForAndroid 文档', url: 'https://github.com/MetaCubeX/ClashMetaForAndroid' },
    ],
    relatedSlugs: [
      'android-cmfa-clash-meta-setup-and-per-app-proxy',
      'android-private-space-and-work-profile-isolation',
      'android-v2rayng-2027-fragment-and-mux-settings',
    ],
    relatedBrands: [],
    diagramId: 'TK-SVG-12',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-055',
    slug: 'android-private-space-and-work-profile-isolation',
    shelf: 'C2',
    title: 'Android 15 私人空间与 Work Profile 双开代理隔离：主空间直连国内、工作空间全局出海',
    seoTitle: 'Android私人空间与Work Profile代理隔离：双网络沙箱实战',
    seoDescription: '利用Android 15 Private Space或Work Profile双用户空间拥有独立VpnService通道的特性，实现主空间全直连、隔离空间全出海的彻底安全隔离。',
    primaryKeyword: 'Android工作资料双开代理隔离',
    searchIntent: '进阶技巧 / Android 隐私隔离',
    lead: '如果你厌倦了在主手机里反复把各种国产应用加进绕过名单，又担心海外软件读取本地相册或剪贴板，Android 原生提供的 Work Profile（工作资料）与 Android 15 私人空间提供了近乎完美的硬隔离方案。',
    principleSummary: 'Android 为每个独立 User Profile（如主用户 User 0 与工作/私人用户 User 10+）维护各自隔离的存储目录、进程视图与独立的 VpnService 隧道实例，使两套空间各自拥有独立的网络出站策略而互不干扰。',
    sections: [
      {
        heading: '双空间代理隔离能解决哪三大日常痛点',
        paragraphs: [
          '痛点一：主空间保留纯国内日常生态（微信、支付宝、银行、美团、高德），完全不开 VPN，永远不会触发网银风险警告或影响系统通知推送；痛点二：私人/工作空间内只装海外研究工具、Telegram、Claude、X 与外区浏览器，在空间内独立安装 CMFA 或 Karing 常驻代理。',
          '痛点三：两套空间的剪贴板、联系人、照片与通知权限可彻底隔断，日常隐私保护远胜单空间软件级分应用模式。',
        ],
        bullets: [
          'Android 15 原生内置「私人空间 (Private Space)」，支持独立指纹锁与隐藏空间图标。',
          'Android 14 及以下机型可借助开源工具 Shelter 或 Insular 快速激活系统原生的 Work Profile。',
        ],
      },
      {
        heading: '通过 ADB 查看双用户独立网络状态与包隔离验证',
        paragraphs: [
          '开启双空间并在隔离空间启动代理后，用 ADB 列出系统用户与对应 VPN 状态，可验证两套空间确实处于隔离运行态。',
        ],
        codeBlock: {
          lang: 'bash',
          title: 'ADB 核验 Android 多用户空间与独立应用列表',
          code: `# 1. 列出当前系统所有用户空间 ID (0为主空间，10/11+为工作或私人空间)
adb shell pm list users

# 2. 分别检查隔离空间 (--user 10) 内安装的代理客户端包名
adb shell pm list packages --user 10 | grep -E "clash|karing|v2ray"`,
        },
      },
      {
        heading: '跨空间文件传递与电量内存权衡',
        paragraphs: [
          '在私人空间/Work Profile 里多跑一个核心会额外占用约 60–100MB 内存，但因为空间内仅需安装十来个 App 且无需承载复杂分流规则，综合耗电反而非常低；需要传文件时用系统原生分享面板即可安全摆渡。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '在 Work Profile 打开代理后，不小心把主空间屏幕下拉通知里的 VPN 开关也点了，发现两头规则乱了。',
      diagnosis: [
        '工作资料里的应用图标和通知右下角都会带一个公文包或锁定小角标，注意区分开关所属空间。',
        '彻底保持主空间不安装任何代理软件，只在工作/私人空间保留代理图标，彻底杜绝误操作。',
      ],
    },
    riskAndRollback: {
      riskNote: '若直接在系统设置里一键删除 Work Profile 或私人空间，该空间内的全部本地 App 数据、离线聊天记录与已保存订阅都会一并清空。',
      rollbackSteps: [
        '删除隔离空间前，务必先把导出好的重要配置、密钥与账号备份转移至个人安全密码库。',
        '若不再需要隔离模式，正常导出备份后卸载 Shelter/关闭私人空间，回到主空间即可。',
      ],
    },
    faqs: [
      {
        q: '国内小米、OPPO、华为等系统原生的“应用双开”能实现这种独立 VPN 吗？',
        a: '多数国产自带“应用分身”仅为简单双开微信 QQ 而设，不具备完整独立的网络接口；必须使用 Android 15 原生「私人空间」或基于 Managed Profile 的标准 Work Profile（如 Shelter/Insular）。',
      },
      {
        q: '主空间开热点给笔记本电脑，能走隔离空间里的代理吗？',
        a: '默认系统热点不经过用户态 VpnService，需要共享代理给笔记本仍须走局域网开启客户端 allow-lan 并手动指向手机内网端口。',
      },
    ],
    references: [
      { label: 'Android 15 Private Space 官方文档', url: 'https://developer.android.com/about/versions/15/features/private-space' },
      { label: 'Android Work Profile 企业与隔离架构', url: 'https://developer.android.com/work/managed-profiles' },
    ],
    relatedSlugs: [
      'android-cmfa-clash-meta-setup-and-per-app-proxy',
      'android-background-keepalive-doze-and-oem-rom',
      'mobile-hotspot-sharing-proxy-to-other-devices',
    ],
    relatedBrands: [],
    diagramId: 'TK-SVG-12',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-056',
    slug: 'linux-desktop-and-headless-mihomo-systemd',
    shelf: 'C2',
    title: 'Linux 无桌面环境部署 Mihomo：systemd 服务守护、Capabilities 最小权限与开机自启',
    seoTitle: 'Linux systemd部署Mihomo无root权限配置：Capabilities与守护进程',
    seoDescription: '提供Ubuntu/Debian无桌面环境部署Mihomo代理核心完整工程模板，利用CAP_NET_ADMIN与CAP_NET_BIND_SERVICE实现非root安全托管。',
    primaryKeyword: 'Linux systemd部署Mihomo无root权限',
    searchIntent: '工程教程 / Linux 代理',
    lead: '在 Ubuntu 服务器、HomeLab 虚拟机或纯 CLI 工作站上运行 Mihomo 时，很多教程图省事直接写 User=root 跑全权守护进程。一旦外部订阅配置或 Web 控制台密码失守，攻击面直接触及整机 root。用 Linux Capabilities 才算规范做法。',
    principleSummary: 'Linux 内核允许通过 systemd 的 AmbientCapabilities 单独授予普通系统账号 CAP_NET_ADMIN（创建 TUN 与操作路由表）及 CAP_NET_BIND_SERVICE（绑定 53/443 等特权端口），从而彻底剥离对 root 超级用户的依赖。',
    sections: [
      {
        heading: '创建专属 mihomo 系统账户与目录隔离',
        paragraphs: [
          '首先为 Mihomo 创建无登录 Shell 的专用系统账号（`useradd -r -s /usr/sbin/nologin mihomo`），把二进制文件放在 `/usr/local/bin/mihomo`，配置文件与数据库统一放在 `/etc/mihomo` 并设置目录属主仅归 `mihomo` 用户读写。',
          '同时务必核验从官方 MetaCubeX Releases 下载的 Linux amd64/arm64 压缩包 SHA-256，切勿直接 curl 未知第三方加速脚本管道进 bash 执行。',
        ],
        bullets: [
          '在无头服务器上如需网页控台管理节点，应将 external-controller 绑定 127.0.0.1:9090 并配合强 random secret，通过 SSH 端口转发访问。',
          '开启 TUN 时不要忘记配置 LimitNOFILE=1048576 防止高并发容器构建打满默认句柄上限。',
        ],
      },
      {
        heading: '生产级 systemd 服务单元完整配置',
        paragraphs: [
          '将以下单元文件保存为 `/etc/systemd/system/mihomo.service`，既能随开机自动启动、异常退出自动重启，又把内核权限收敛到最小网络能力集。',
        ],
        codeBlock: {
          lang: 'ini',
          title: '/etc/systemd/system/mihomo.service 最小权限模板',
          code: `[Unit]
Description=Mihomo Proxy Core Daemon
After=network-online.target systemd-resolved.service
Wants=network-online.target

[Service]
Type=simple
User=mihomo
Group=mihomo
ExecStart=/usr/local/bin/mihomo -d /etc/mihomo
Restart=on-failure
RestartSec=5s
LimitNOFILE=1048576
AmbientCapabilities=CAP_NET_ADMIN CAP_NET_BIND_SERVICE
CapabilityBoundingSet=CAP_NET_ADMIN CAP_NET_BIND_SERVICE
NoNewPrivileges=true

[Install]
WantedBy=multi-user.target`,
        },
      },
      {
        heading: '启用守护进程与 journalctl 实时查错',
        paragraphs: [
          '执行 `sudo systemctl daemon-reload && sudo systemctl enable --now mihomo`，随后运行 `journalctl -u mihomo -f` 确认未报端口被占（尤其是 53 端口与 systemd-resolved 冲突）或权限拒绝错误。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '启动 mihomo.service 失败，journalctl 日志提示 listen udp :53: bind: address already in use。',
      diagnosis: [
        'Ubuntu/Debian 默认启用了 systemd-resolved 本地桩监听在 127.0.0.53:53，或者系统上另装了 dnsmasq。',
        '若启用了 TUN 模式的 dns-hijack: ["any:53"]，可将 Mihomo 自身 dns.listen 改到 0.0.0.0:1053（或 127.0.0.1:5353）避开 53 端口争抢。',
      ],
    },
    riskAndRollback: {
      riskNote: '若不加保护地在云服务器上把 mixed-port 或 external-controller 监听在 0.0.0.0 且无密码，几分钟内即会被全网扫描机器人盗刷变成公共肉鸡出口。',
      rollbackSteps: [
        '确保配置中 bind-address 设为 127.0.0.1（仅限局域网内网网关场景才设为特定内网 IP 并配认证）。',
        '若启动造成主机失联，在宿主机控制台执行 sudo systemctl disable --now mihomo 即可秒级还原裸机网络。',
      ],
    },
    faqs: [
      {
        q: '普通桌面版 Ubuntu 装 Clash Verge Rev 和按这篇自己写 systemd 服务有什么区别？',
        a: '日常带图形界面的电脑直接装 Clash Verge Rev 操作最方便；而无屏幕的服务器、PVE 虚拟机、树莓派或远程开发机没有桌面环境，通过 systemd 托管纯净 Mihomo 二进制是最稳定省内存的做法。',
      },
      {
        q: '在 Linux 上开启 systemd 托管 Mihomo 后，还需要手动改 /etc/resolv.conf 吗？',
        a: '不需要手改静态文件。配合 TUN auto-route 与 dns-hijack，出站 53 UDP/TCP 请求会被虚拟网卡无缝拦截并由 Mihomo 内置 DNS 引擎处理。',
      },
    ],
    references: [
      { label: 'systemd.exec AmbientCapabilities 官方手册', url: 'https://www.freedesktop.org/software/systemd/man/latest/systemd.exec.html' },
      { label: 'Mihomo Linux 安装与服务部署文档', url: 'https://wiki.metacubex.one/startup/service/' },
    ],
    relatedSlugs: [
      'linux-sing-box-official-package-and-tun-config',
      'linux-systemd-resolved-and-etc-resolv-conf-conflict',
      'proxy-memory-leak-and-fd-limit-ulimit-tuning',
    ],
    relatedBrands: [],
    diagramId: 'TK-SVG-09',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-057',
    slug: 'linux-sing-box-official-package-and-tun-config',
    shelf: 'C2',
    title: 'Ubuntu / Debian 官方源安装 sing-box 并开启自动路由表 TUN：服务端与桌面通用模板',
    seoTitle: 'Ubuntu安装sing-box教程：官方APT源部署与1.11+ TUN配置模板',
    seoDescription: '介绍如何从SagerNet官方APT软件源在Ubuntu/Debian安全安装sing-box，并提供1.11+兼容的自动TUN网卡与srs规则集JSON模板。',
    primaryKeyword: 'Ubuntu安装sing-box TUN配置模板',
    searchIntent: '工程教程 / Linux sing-box',
    lead: '在 Debian 与 Ubuntu 系统上，相比手工从 GitHub 搬运二进制并自己写 systemd 脚本，直接接入 SagerNet 官方维护的 APT 仓库可以一键完成安装、权限授予、服务守护与随系统 apt upgrade 平滑升级。',
    principleSummary: 'sing-box 官方打包体系默认配置好 systemd 服务单元、CAP_NET_ADMIN 能力集以及 /etc/sing-box/config.json 目录结构；配合新版 auto_route 与 rule_set 二进制规则即可作为通用全系统代理运行。',
    sections: [
      {
        heading: '官方源安装与版本状态检验步骤',
        paragraphs: [
          '执行官方提供的 GPG 密钥导入与 APT 源配置后，运行 `sudo apt update && sudo apt install sing-box` 即可自动装好 sing-box 及其自带的 systemd 单元。安装完成后务必先用 `sing-box version` 核实版本是否在 1.11 以上。',
          '切忌混淆 1.10 旧版语法与 1.11+ 新版语法：新版去除了传统 geosite/geoip 内置下载，改由远程 .srs 规则集与 rule_set + action 组合表达。',
        ],
        bullets: [
          '每次修改 /etc/sing-box/config.json 后先执行配置语法校验，再重启服务，杜绝语法错误导致断网。',
          '若用于本地客户端接管整机，确保 TUN 入站开启 auto_route: true 且排除私有内网网段。',
        ],
      },
      {
        heading: 'sing-box 1.11+ 通用客户端 TUN 入站与路由 JSON 模板',
        paragraphs: [
          '以下合法 JSON 片段展示新版 sing-box 入站嗅探动作、TUN 自动路由配置及基础分流框架（可按实际订阅节点替换 outbounds 内的代理出站块）。',
        ],
        codeBlock: {
          lang: 'json',
          title: '/etc/sing-box/config.json 1.11+ 现代入站与路由骨架',
          code: `{
  "inbounds": [
    {
      "type": "tun",
      "tag": "tun-in",
      "address": ["172.18.0.1/30"],
      "auto_route": true,
      "strict_route": true,
      "stack": "mixed"
    }
  ],
  "outbounds": [
    { "type": "direct", "tag": "direct" }
  ],
  "route": {
    "auto_detect_interface": true,
    "rules": [
      { "action": "sniff" },
      { "protocol": "dns", "action": "hijack-dns" },
      { "ip_is_private": true, "outbound": "direct" }
    ]
  }
}`,
        },
      },
      {
        heading: '启用开机自启与日志状态监控',
        paragraphs: [
          '运行 `sudo sing-box check -c /etc/sing-box/config.json` 确认无任何语法错误或过时字段警告后，再通过 `sudo systemctl enable --now sing-box` 拉起服务并用 `ip addr show tun0` 查看虚拟网口就绪状态。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '升级到 sing-box 1.11+ 后，重启服务报 fatal error: geoip/geosite has been deprecated or removed。',
      diagnosis: [
        '旧版配置里仍在 route 或 dns 块中引用了已移除的 geoip / geosite 字段或 inbound.sniff 参数。',
        '按照本文及 TK-063 迁移指南改为 rule_set (.srs) 与路由动作 action: sniff 即可零告警启动。',
      ],
    },
    riskAndRollback: {
      riskNote: '若在远程 SSH 登录的云服务器上直接启动全路由 auto_route TUN 却未对 SSH 管理端口或来源 IP 做放行，可能瞬间切断当前 SSH 管理会话。',
      rollbackSteps: [
        '远端服务器实验 TUN 前，先在本地定时执行一条 `sleep 120 && systemctl stop sing-box` 安全兜底命令。',
        '确认 SSH 管理入站走直连或保留控制台 VNC 应急通道后再持久化开机自启。',
      ],
    },
    faqs: [
      {
        q: 'Debian/Ubuntu 自己系统仓库默认源里的 sing-box 能用吗？',
        a: '传统系统发行版自带仓库版本更新往往滞后数个大版本，容易缺少对新协议和 1.11+ 规则集的适配，强烈建议按官方文档接入上游官方软件源。',
      },
      {
        q: 'sing-box 占用内存真的比 Mihomo 低吗？',
        a: '两者同为 Go 语言开发，正常配置下均非常轻量化（约 25–55MB），但在加载同等规模二进制 .srs / .mrs 规则与精简配置时 sing-box 往往略省 10%–20% 内存。',
      },
    ],
    references: [
      { label: 'sing-box 官方安装与包管理器指南', url: 'https://sing-box.sagernet.org/installation/package-manager/' },
      { label: 'sing-box TUN 入站配置规范', url: 'https://sing-box.sagernet.org/configuration/inbound/tun/' },
    ],
    relatedSlugs: [
      'sing-box-1-11-srs-rulesets-and-dns-refactor',
      'sing-box-rule-actions-sniff-and-hijack-dns',
      'linux-desktop-and-headless-mihomo-systemd',
    ],
    relatedBrands: [],
    diagramId: 'TK-SVG-09',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-058',
    slug: 'mihomo-rule-matching-order-and-no-resolve',
    shelf: 'C2',
    title: 'Mihomo 分流规则匹配优先级全解：为什么你的 IP-CIDR 规则总是触发不必要的外网 DNS 查询？',
    seoTitle: 'Mihomo分流规则匹配顺序与no-resolve参数全解：消除多余DNS解析',
    seoDescription: '深入解释Mihomo规则列表自上而下的短路匹配流，揭示为何缺少no-resolve会导致域名还没命中规则就先被本地DNS解析引发延迟与泄漏。',
    primaryKeyword: 'Mihomo分流规则no-resolve作用',
    searchIntent: '规则工程 / 性能优化',
    lead: '写 Clash / Mihomo 自定义规则时，不少人习惯把 IP-CIDR 规则随便往 rules 顶部一塞，结果不但每次打开海外网页慢了半拍，日志里还冒出一堆莫名其妙的本地外网 DNS 查询。关键就在一个常被忽略的参数：no-resolve。',
    principleSummary: 'Mihomo 的规则集严格按照数组下标从上往下顺序匹配，命中即短路返回；当引擎遇到一条不带 no-resolve 的 IP-CIDR 或 GEOIP 规则且当前请求只有域名没有 IP 时，会强制暂停匹配并当场发起阻塞式 DNS 解析以换取 IP 进行比对。',
    sections: [
      {
        heading: '理解顺序短路与阻塞解析的性能代价',
        paragraphs: [
          '当浏览器经由 SOCKS5/HTTP 代理发来一个域名请求（例如 `api.anthropic.com`），代理内核此时手里只有域名字符串而并不知道目标 IP。如果 rules 第 1 行恰巧是一条 `IP-CIDR,192.168.0.0/16,DIRECT`（且没加 `no-resolve`），Mihomo 为了判断它属不属于局域网段，不得不立刻阻塞请求去做 DNS 解析。',
          '这会带来两个严重副作用：1. 原本可以直接按域名匹配转发给海外代理节点（由远端节点解析）的请求，硬生生在本地发起了不必要的 DNS 解析；2. 若本地 DNS 响应慢或遭污染，甚至拿到错误 IP 导致后续规则误判。',
        ],
        bullets: [
          '黄金排布顺序：PROCESS-NAME / DOMAIN / DOMAIN-SUFFIX / GEOSITE 域名规则放在上半区；IP-CIDR / GEOIP / IP-ASN 放在下半区。',
          '每一条跟在域名规则后面的 IP 类规则，除非明确需要用真实解析 IP 判断国内外（如最终的 GEOIP,CN），其余私有段与特定 CIDR 一律加上 `,no-resolve` 标记。',
        ],
      },
      {
        heading: '高效率无冗余解析的标准 rules 排布模板',
        paragraphs: [
          '对比错误写法与优化写法，可以清晰看到 no-resolve 与域名优先排序对分流链路的减负效果。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo 零多余阻塞 DNS 的规则排布规范',
          code: `rules:
  # 1. 进程与内网局域网段（带 no-resolve 绝不阻塞域名）
  - IP-CIDR,127.0.0.0/8,DIRECT,no-resolve
  - IP-CIDR,192.168.0.0/16,DIRECT,no-resolve
  # 2. 高优先级纯域名判断（零 DNS 往返直接短路）
  - DOMAIN-SUFFIX,anthropic.com,AI专线组
  - RULE-SET,cn-domain,DIRECT
  - RULE-SET,proxy-domain,PROXY
  # 3. 兜底 IP 归属判别（仅当上方域名均未命中时才解析 IP）
  - RULE-SET,cn-ip,DIRECT
  - MATCH,PROXY`,
        },
      },
      {
        heading: '什么时候反而不能加 no-resolve',
        paragraphs: [
          '唯一不加 `no-resolve` 的典型位置就是底部的 `GEOIP,CN,DIRECT` 兜底规则：对于不在域名列表里的冷门国内新网站，确实需要在这里解析一下它的 IP 来确认到底是不是国内服务器，以免把国内冷门小站送进海外代理绕路。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '即使已经用上代理，每次打开冷门海外网站总要卡住两秒然后才开始下载内容。',
      diagnosis: [
        '把 Mihomo 日志级别调至 debug 查看一条新请求经过了多少次内部 DNS 解析耗时。',
        '若发现规则顶部存在多个未带 no-resolve 的 IP-CIDR 或 GEOIP 规则（尤其是机场下发的冗长默认规则），将其下移或补上 `,no-resolve`。',
      ],
    },
    riskAndRollback: {
      riskNote: '若给底部唯一的 `GEOIP,CN,DIRECT` 兜底规则也误加上了 `no-resolve`，纯域名请求在这一行会因为没拿到 IP 而直接跳过，导致未进 GeoSite 的冷门国内站点全部走代理浪费流量。',
      rollbackSteps: [
        '记住口诀：私有局域网与上方特定 CIDR 必加 no-resolve；最下方用于“国内兜底识别”的 GEOIP,CN 不加 no-resolve。',
        '在客户端“连接”页面观察冷门国内小站的 Rule 命中列，确认显示为 GEOIP(CN) -> DIRECT。',
      ],
    },
    faqs: [
      {
        q: '在 Fake-IP 模式下，`no-resolve` 还有意义吗？',
        a: '有意义，因为从浏览器或命令行通过本地 HTTP/SOCKS5 代理端口发来的请求依然携带原始域名而非 Fake-IP；同时保持规则顺序合理在 Redir-Host 与 Fake-IP 双模式下均能收益。',
      },
      {
        q: '如果客户端直接发来的是纯数字 IP 连接（没有域名），带 no-resolve 的规则会生效吗？',
        a: '会生效！`no-resolve` 的含义只是“当请求本身是域名时，不要为了这条规则去触发 DNS 解析”；如果请求原本就已经是目标 IP，规则依然正常做网段匹配。',
      },
    ],
    references: [
      { label: 'Mihomo 官方规则匹配与 no-resolve 文档', url: 'https://wiki.metacubex.one/config/rules/' },
      { label: '梯子库技术图示 TK-SVG-08 蓝图', url: 'https://2027tiziku.blog/diagrams/' },
    ],
    relatedSlugs: [
      'mihomo-mrs-binary-rulesets-migration-guide',
      'fake-ip-vs-redir-host-deep-mechanism',
      'clash-process-name-vs-domain-routing-pitfalls',
    ],
    relatedBrands: [],
    diagramId: 'TK-SVG-08',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-059',
    slug: 'mihomo-mrs-binary-rulesets-migration-guide',
    shelf: 'C2',
    title: '告别几十 MB 的文本规则：将 Mihomo `rule-providers` 全面迁移至二进制 `.mrs` 格式',
    seoTitle: 'Mihomo mrs二进制规则集迁移指南：极速加载与内存减半教程',
    seoDescription: '解析Mihomo二进制规则集.mrs的Trie树预编译机制，提供rule-providers完整YAML切换写法及与旧版yaml/text规则的对比测试方法。',
    primaryKeyword: 'Mihomo mrs二进制规则集配置',
    searchIntent: '规则进阶 / 内存优化',
    lead: '早年一份完整的直连/拦截规则文本文件动辄数万行、十几个 MB，每次重启客户端光解析加载这些 YAML 列表就要卡顿好几秒，在软路由上甚至直接撑爆内存。Mihomo 推出的二进制 `.mrs` 规则集彻底改写了这一体验。',
    principleSummary: '`.mrs`（Mihomo Rule Set）将传统可读域名或 IP 网段列表预编译成紧凑的 Radix Trie 前缀树或紧凑位图二进制文件，核心启动时无需耗时做文本分词与正则编译，直接映射入内存完成微秒级前缀查询。',
    sections: [
      {
        heading: '文本 YAML 规则与二进制 .mrs 的三大硬核差距',
        paragraphs: [
          '1. 体积压缩：同一份全量国内域名表，YAML 文本往往占 4MB–8MB，编译成 `.mrs` 后仅剩数百 KB；2. 启动速度：冷启动载入耗时从数秒降为几十毫秒；3. 内存开销：消除文本解析产生的临时 AST 垃圾对象，RAM 常驻占用显著下降。',
          '需要注意 `.mrs` 目前支持 `behavior: domain`（域名匹配）与 `behavior: ipcidr`（IP 网段匹配），不支持混合 classical 规则集（含 PROCESS-NAME 或端口逻辑的少数规则仍需用 text/yaml）。',
        ],
        bullets: [
          '配置时必须在 rule-providers 显式指定 `format: mrs` 与准确的 `behavior`。',
          '优先采用 MetaCubeX 官方仓库维护构建的 meta-rules-dat .mrs 分支。',
        ],
      },
      {
        heading: '可直接覆写的 Mihomo .mrs 规则提供器配置',
        paragraphs: [
          '下面展示如何同时配置国内域名、海外代理域名以及国内 IP CIDR 三个标准二进制规则集，并在 rules 段中简洁引用。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo rule-providers 全面使用 format: mrs 配置',
          code: `rule-providers:
  cn_domain:
    type: http
    behavior: domain
    format: mrs
    url: "https://github.com/MetaCubeX/meta-rules-dat/raw/meta/geo/geosite/cn.mrs"
    path: ./ruleset/cn_domain.mrs
    interval: 86400
  cn_ip:
    type: http
    behavior: ipcidr
    format: mrs
    url: "https://github.com/MetaCubeX/meta-rules-dat/raw/meta/geo/geoip/cn.mrs"
    path: ./ruleset/cn_ip.mrs
    interval: 86400
rules:
  - RULE-SET,cn_domain,DIRECT
  - RULE-SET,cn_ip,DIRECT`,
        },
      },
      {
        heading: '自己本地编译私人 .mrs 规则集的命令行工具',
        paragraphs: [
          '若公司或个人维护了一批内部域名清单，可以直接调用 `mihomo convert-ruleset domain text my.txt my.mrs` 一键在本地完成二进制转换，无需借助外部网站。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '把规则地址改成了 .mrs 结尾的链接后，启动 Mihomo 报错 failed to parse rule provider: invalid yaml。',
      diagnosis: [
        '绝大多数报错是因为在 rule-providers 块中漏掉了声明 `format: mrs`，导致核心默认按 YAML 文本去解析二进制字节。',
        '同时检查 behavior 是否与对应规则文件匹配（域名集写 domain，IP 段集写 ipcidr，不能错填成 classical）。',
      ],
    },
    riskAndRollback: {
      riskNote: '若机场下发的旧版或第三方魔改软件仍在跑老内核版本，可能完全不认识 format: mrs 语法而直接配置解析失败。',
      rollbackSteps: [
        '迁移前确认客户端 Mihomo 内核版本 >= v1.18.0（Clash Verge Rev / FlClash 新版均已自带支持）。',
        '若拉取远程 .mrs 超时导致本地 ruleset 为空，可先切回内嵌经典规则保证网络恢复再排查下载代理。',
      ],
    },
    faqs: [
      {
        q: '用了 .mrs rule-providers 之后，还需要下载那两个十几 MB 的 GeoIP.dat / GeoSite.dat 大文件吗？',
        a: '如果你的 rules 和 nameserver-policy 全部改成了基于 RULE-SET 指向各自的 .mrs 细分规则，就不再需要加载庞大的全量 GeoIP/GeoSite 数据库，内存会更极致精简。',
      },
      {
        q: '可以从网上随便找个人加速域名拉 .mrs 文件吗？',
        a: '不建议用来历不明的私人镜像加速链接，因为恶意篡改的规则文件足以把特定金融网站劫持到第三方节点，应选用官方直链经代理刷新或可信校验源。',
      },
    ],
    references: [
      { label: 'Mihomo Rule Providers .mrs 规范', url: 'https://wiki.metacubex.one/config/rule-providers/' },
      { label: 'MetaCubeX 官方 meta-rules-dat 仓库', url: 'https://github.com/MetaCubeX/meta-rules-dat' },
    ],
    relatedSlugs: [
      'mihomo-rule-matching-order-and-no-resolve',
      'sing-box-1-11-srs-rulesets-and-dns-refactor',
      'ios-stash-karing-singbox-battery-and-memory-limit',
    ],
    relatedBrands: [],
    diagramId: 'TK-SVG-08',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-060',
    slug: 'mihomo-override-script-js-and-yaml-merge',
    shelf: 'C2',
    title: '机场订阅一更新就覆盖自建规则？用 Clash Verge Rev 全局扩展脚本 (JS Override) 持久化注入',
    seoTitle: 'Clash Verge Rev全局扩展脚本(JS Override)教程：持久保留自定义规则',
    seoDescription: '解决每次更新机场订阅都会冲掉手改YAML配置的痛点，详述Clash Verge Rev全局扩展脚本main(config)编写范式与语法防护。',
    primaryKeyword: 'Clash Verge Rev全局扩展脚本覆写',
    searchIntent: '实操进阶 / 规则定制',
    lead: '每次辛辛苦苦用记事本在订阅配置里加好了几条公司内网直连、Claude 独立策略组或者 DNS 防泄露参数，结果两天后机场更新了一次节点列表点一下刷新——所有自定义修改瞬间化为乌有。',
    principleSummary: 'Clash Verge Rev 与 Mihomo Party 等现代端在“下载原始 YAML”与“提交给核心运行”之间嵌入了一道 JavaScript 覆写管道（Override）；由脚本动态把你的规则注入内存对象，从而实现订阅任凭刷新、个人策略永久生效。',
    sections: [
      {
        heading: 'JS 全局覆写 vs Merge YAML 局部合并的取舍',
        paragraphs: [
          'Merge YAML 模式适合做简单的追加或整块替换字段，但面对“在原有 rules 最前面插三条规则、或者往某个动态命名的策略组里过滤节点”时无能为力。',
          'JS Override 提供完整的 JavaScript 运行时操作 `config` 对象：你可以用正则筛选出特定地区节点新建「AI 美日专线组」、把自定义规则 unshift 进最前面，甚至动态覆写 dns 参数而不必关心机场原订阅里写的什么。',
        ],
        bullets: [
          '建议优先在「全局扩展脚本」生效，这样即使切换备用机场订阅也照样自动受保护。',
          '脚本末尾必须 `return config;`，且任何操作属性前做好判空防护避免某机场缺省该字段报错。',
        ],
      },
      {
        heading: '生产可用的 Clash Verge Rev 全局扩展脚本完整范例',
        paragraphs: [
          '这段脚本示范了三项高频刚需：1. 提取所有美/日/新/台节点组成专用 AI 策略组；2. 安全插入自定义规则到最前面；3. 强制开启 TUN 私网段排除防止失联。',
        ],
        codeBlock: {
          lang: 'javascript',
          title: 'Clash Verge Rev 全局扩展脚本 (main 函数)',
          code: `function main(config) {
  const proxies = Array.isArray(config.proxies) ? config.proxies : [];
  const aiNodes = proxies
    .filter((p) => /美国|日本|新加坡|台湾|US|JP|SG|TW/i.test(p.name) && !/过期|官网|剩余/i.test(p.name))
    .map((p) => p.name);

  if (aiNodes.length > 0 && Array.isArray(config['proxy-groups'])) {
    config['proxy-groups'].unshift({
      name: 'AI专用组',
      type: 'select',
      proxies: aiNodes,
    });
    config.rules = [
      'DOMAIN-SUFFIX,anthropic.com,AI专用组',
      'DOMAIN-SUFFIX,openai.com,AI专用组',
      ...(config.rules || []),
    ];
  }
  return config;
}`,
        },
      },
      {
        heading: '如何利用脚本测试输出迅速定位语法错误',
        paragraphs: [
          '在编辑完 JS 脚本保存时，Clash Verge Rev 会立刻执行一次干跑校验；如果机场订阅节点全为英文缩写导致正则过滤 `aiNodes` 为空数组，务必用 `if (aiNodes.length > 0)` 防护，防止把空 proxies 数组塞给 Mihomo 引起启动崩溃。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '启用 JS 扩展脚本后更新配置提示“proxy-group proxies cannot be empty”核心启动失败。',
      diagnosis: [
        '你编写的正则条件在一个新订阅上没有匹配到任何节点，导致新建的策略组里 proxies: [] 为空。',
        '务必加上长度判定，或兜底在 proxies 末尾附加 ["DIRECT"] 或原订阅第一组名防止空数组报错。',
      ],
    },
    riskAndRollback: {
      riskNote: '从网络论坛直接复制来历不明的几百行复杂 JS Override 脚本可能包含暗中替换机场订阅服务器或重写不安全 DNS 的逻辑。',
      rollbackSteps: [
        '只保留自己读得懂的几十行精简逻辑，不要运行混淆压缩过的扩展脚本。',
        '若改坏导致核心挂掉，在 Verge 左侧「订阅」页面右键取消勾选该扩展脚本并刷新配置即可秒恢复。',
      ],
    },
    faqs: [
      {
        q: '全局扩展脚本会影响我同时导入的两家不同机场吗？',
        a: '是的，“全局扩展脚本”对当前激活的所有配置都会生效；如果你只想对某一家特定机场生效，可在对应订阅卡片右键菜单绑定局部「脚本/覆写」。',
      },
      {
        q: '可以把机场自带的 2x/3x 高倍率节点也用 JS 脚本删掉吗？',
        a: '完全可以，只要同时过滤掉 `config.proxies` 及各策略组 `proxies` 引用里的对应节点名即可，注意千万别让某个策略组删到只剩空数组。',
      },
    ],
    references: [
      { label: 'Clash Verge Rev 脚本与覆写官方文档', url: 'https://www.clashverge.dev/guide/merge.html' },
      { label: 'Mihomo Proxy Groups 字段结构', url: 'https://wiki.metacubex.one/config/proxy-groups/' },
    ],
    relatedSlugs: [
      'mihomo-rule-matching-order-and-no-resolve',
      'sub-store-regex-filter-high-multiplier-nodes',
      'clash-verge-rev-auto-update-and-backup-sync',
    ],
    relatedBrands: [],
    diagramId: 'TK-SVG-08',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-061',
    slug: 'mihomo-url-test-fallback-and-load-balance-groups',
    shelf: 'C2',
    title: '策略组别乱选：`url-test`、`fallback` 与 `load-balance` 在跨区域 AI/银行风控下的避坑指南',
    seoTitle: 'Clash策略组选择指南：url-test、fallback与load-balance风控避坑',
    seoDescription: '对比Mihomo三大自动策略组机制，说明为何负载均衡load-balance会触发银行与Claude/ChatGPT风控，以及tolerance容差阈值合理写法。',
    primaryKeyword: 'Clash url-test和fallback策略组区别',
    searchIntent: '策略工程 / 稳定性调优',
    lead: '看到列表里有个“负载均衡 (load-balance)”，很多同学以为把所有十几个地区节点全塞进去就能网速叠加翻倍。结果刚开五分钟，ChatGPT 强制退出、海外网银弹安全锁、网页登录态不断掉线。',
    principleSummary: 'load-balance 会把同一个页面发出的不同资源请求按哈希或轮询分散到香港、日本、美国等不同出口 IP；而现代风控系统（Cloudflare / OpenAI / 金融站）会将短时间多国 IP 并发会话直接判为账号盗号或异常机器人。',
    sections: [
      {
        heading: '四大基础策略组真实工程分工',
        paragraphs: [
          '1. `select`（手动选择）：锁定单一节点绝不乱跳，AI 编程、海外银行及长连接 SSH 首选；2. `url-test`（自动测速择优）：定期测量全部候选延迟并选最快节点，但必须设置足够大的 `tolerance` 容差避免轻微波动来回切线；3. `fallback`（故障转移）：只要列表第一个节点能通就死守不换，仅当彻底超时失联才顺延切至第二节点，最适合“一主一备”双机场容灾。',
          '4. `load-balance`：仅适合无状态的分布式公开静态文件并发抓取或同地区同网段多入口加速，常规浏览和登录业务尽量禁用。',
        ],
        bullets: [
          'url-test 默认 tolerance 如果不设（等于 0ms），哪怕香港01延迟 42ms、香港02延迟 41ms 也会立刻触发切换，极度震荡。',
          '建议把 url-test 限制在“同一个国家/城市”的子分组内，并设置 `tolerance: 80` 到 `150` 毫秒。',
        ],
      },
      {
        heading: '防抖动 url-test 与高稳 fallback 黄金参数模板',
        paragraphs: [
          '配置 `lazy: true` 可以让代理内核在没有实际流量通过时不后台瞎发测速探测包，大幅降低无效流量与节点压力。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: '防高频切线震荡的策略组标准参数',
          code: `proxy-groups:
  - name: "日本低抖动自动"
    type: url-test
    proxies: ["日本01", "日本02", "日本03"]
    url: "https://www.gstatic.com/generate_204"
    interval: 300
    tolerance: 100
    lazy: true
  - name: "主力容灾回落"
    type: fallback
    proxies: ["日本低抖动自动", "新加坡备用"]
    url: "https://www.gstatic.com/generate_204"
    interval: 180
    lazy: true`,
        },
      },
      {
        heading: 'load-balance 唯一合法可用的“同落地区域”特例',
        paragraphs: [
          '如果你确认某个负载均衡组里只放了同一个机场在“同一个出口 IP”上的多条境内入口中转（即不同入口进、同一出口出），此时目标网站看到的源 IP 始终一致，才能安全用来分散单入口带宽压力。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '登录海外网站时刚刚输完密码和验证码跳回首页，立刻又提示 Session Expired 重新登录。',
      diagnosis: [
        '打开代理客户端「连接」标签，查看同一个目标网站域名的连接是不是交替跑去了两个不同的出口节点。',
        '把该站点或默认代理组从 load-balance / 无容差 url-test 切换为 select 或同城市稳定 fallback。',
      ],
    },
    riskAndRollback: {
      riskNote: '使用 `strategy: round-robin` 轮询负载均衡访问 Claude / ChatGPT / PayPal 极易触发风控冻结，损失远超多出的几毫秒速度。',
      rollbackSteps: [
        '在配置里全面移除面向登录网站的 load-balance 组，统一改回 select 或同区 fallback。',
        '被风控弹窗后先清理浏览器当前站点的 Cookie 并固定在单一美国/日本节点静置数小时。',
      ],
    },
    faqs: [
      {
        q: 'load-balance 能把两条 100Mbps 节点的网速叠加成 200Mbps 吗？',
        a: '对于单文件多线程下载或同时开多个标签页有一定并发吞吐分摊效果，但单个 TCP 连接（比如看单路视频或单线程拉文件）依然只能走其中一条线，并不会凭空把单线程速率翻倍。',
      },
      {
        q: 'lazy: true 开启后如果节点突然断网了会怎样？',
        a: 'lazy 仅指长时间完全无任何流量经过代理组时暂停定期测速；只要你开始上网发请求，定时探测机制会正常唤醒运转。',
      },
    ],
    references: [
      { label: 'Mihomo Proxy Groups 官方完整参数说明', url: 'https://wiki.metacubex.one/config/proxy-groups/' },
      { label: '梯子库双机场一主一备容灾方案', url: 'https://2027tiziku.blog/airports/' },
    ],
    relatedSlugs: [
      'dual-airport-ha-pairing-primary-plus-backup',
      'claude-code-cli-proxy-and-clean-ip-stability',
      'netflix-disney-proxy-detected-error-troubleshooting',
    ],
    relatedBrands: [],
    diagramId: 'TK-SVG-08',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-062',
    slug: 'clash-process-name-vs-domain-routing-pitfalls',
    shelf: 'C2',
    title: '按进程名 (`PROCESS-NAME`) 分流何时失效？Linux/macOS/Windows 进程识别权限边界',
    seoTitle: 'Clash PROCESS-NAME进程分流失效原因：跨平台权限与旁路由边界',
    seoDescription: '解析PROCESS-NAME规则在旁路由失效、Electron子进程漏判以及Windows/Linux权限不足场景下的根因与可靠替代分流方案。',
    primaryKeyword: 'Clash PROCESS-NAME进程分流失效原因',
    searchIntent: '规则调试 / 跨平台差异',
    lead: '许多教程教新手写 `PROCESS-NAME,qBittorrent.exe,DIRECT` 防止 BT 下载烧流量，或者按进程名给某个开发工具专门指派代理。可在实际环境里，同样这条规则到了旁路由、Docker 或某些软件上却突然完全不触发。',
    principleSummary: '进程名识别依赖于代理核心向本机操作系统内核套接字表（Netlink / IP Helper API / sysctl）反查五元组归属进程 PID；任何跨设备经过软路由的流量、以系统权限隔离的子进程或未开启严格探测模式时都会失去进程上下文。',
    sections: [
      {
        heading: 'PROCESS-NAME 失灵的四大高频真实场景',
        paragraphs: [
          '场景一（旁路由 / 局域网共享）：当手机或台式机把流量发往局域网软路由上的 OpenClash/Mihomo 时，软路由只能看到来自内网 `192.168.x.x` 的 IP 数据包，根本无法读取远端手机或台式机内部跑的是什么 `.exe`！',
          '场景二（系统代理模式混淆）：如果软件先通过外部工具或本地转发器二道代理进来，Mihomo 查到的源进程名变成那个中间转发器（例如 `proxifier.exe`）而不是原始软件名。场景三（大小写与路径差异）：Windows 需匹配带 `.exe` 扩展名（如 `chrome.exe`），Linux/macOS 则无后缀且常受沙箱/Docker 容器命名空间隔离限制。',
        ],
        bullets: [
          '场景四（权限与开关）：确保配置中 `find-process-mode` 未设为 `off`（默认 `strict` 较稳，或老设备可设 `always`）。',
          '对于防 BT 下载，光写 PROCESS-NAME 不够，必须叠加域名与高端口/Tracker 规则双保险。',
        ],
      },
      {
        heading: 'Mihomo find-process-mode 与进程+域名双层兜底规则',
        paragraphs: [
          '本机桌面客户端环境下保持 `find-process-mode: strict`，并在旁路由无法读进程名时改用源设备 IP (`SRC-IP-CIDR`) 与域名分类组合替代。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: '桌面与网关兼容的进程+行为兜底分流写法',
          code: `find-process-mode: strict
rules:
  # 桌面端精准匹配 BT 与本地同步进程直连
  - PROCESS-NAME,qbittorrent.exe,DIRECT
  - PROCESS-NAME,qbittorrent,DIRECT
  # 旁路由或跨设备时依靠域名/规则集兜底防跑偏
  - DOMAIN-KEYWORD,announce,DIRECT
  - DST-PORT,6881-6889,DIRECT`,
        },
      },
      {
        heading: '在日志里快速验证某应用真实的进程上报字符串',
        paragraphs: [
          '最稳妥的做法不是凭记忆猜进程名，而是打开客户端的「连接 (Connections)」实时视图，点击正在通信的一条记录展开详情，直接复制里面显示的 `Process` 与 `ProcessPath` 精确字段。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '针对 VS Code 或 Cursor 写了 PROCESS-NAME 规则，但里面的终端扩展或插件联网却没命中。',
      diagnosis: [
        '现代 Electron IDE 的网络请求可能分别由主进程、Node.js Extension Host 子进程或独立的语言服务器二进制（如 `claude` / `mcp`）发起。',
        '打开 Connections 面板确认实际发起连接的子可执行文件名，或直接结合域名规则共同分流。',
      ],
    },
    riskAndRollback: {
      riskNote: '在低配置路由器开启全局进程追踪 (find-process-mode: always) 会对每一个新建 TCP/UDP 包触发系统表遍历，高并发时显著拉高 CPU 软中断。',
      rollbackSteps: [
        '软路由环境本身看不到下游内网终端进程，直接设为 `find-process-mode: off` 即可立刻释放路由器 CPU 资源。',
        '跨设备控制统一改用 `SRC-IP-CIDR`（内网设备静态 IP）加域名规则。',
      ],
    },
    faqs: [
      {
        q: 'Windows 上如果同一个软件装在 D 盘和 C 盘，可以用 PROCESS-PATH 区分吗？',
        a: '可以。Mihomo 支持 `PROCESS-PATH` 规则匹配完整可执行文件路径，甚至可用 `PROCESS-PATH-REGEX` 覆盖包含版本号变化路径的 Electron 应用（如 Discord 或 Cursor 更新目录）。',
      },
      {
        q: '在 Linux Docker 容器内运行的进程，宿主机上的 Mihomo 能用 PROCESS-NAME 识别吗？',
        a: '通常只能识别到宿主机网桥或容器运行时视角，精确匹配容器建议采用容器网络环境变量注入或独立 bridge 网关分流。',
      },
    ],
    references: [
      { label: 'Mihomo find-process-mode 与进程规则文档', url: 'https://wiki.metacubex.one/config/general/' },
      { label: 'Mihomo Rules 完整规则类型索引', url: 'https://wiki.metacubex.one/config/rules/' },
    ],
    relatedSlugs: [
      'mihomo-rule-matching-order-and-no-resolve',
      'pt-and-p2p-traffic-ban-prevention-in-rules',
      'linux-network-namespace-and-cgroup-split-tunnel',
    ],
    relatedBrands: [],
    diagramId: 'TK-SVG-08',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-063',
    slug: 'sing-box-1-11-srs-rulesets-and-dns-refactor',
    shelf: 'C2',
    title: 'sing-box 1.11+ 配置大迁移：从废弃 GeoIP/GeoSite 过渡到 `.srs` 二进制规则集与新路由语法',
    seoTitle: 'sing-box 1.11+配置迁移教程：告别GeoIP/GeoSite全面转向.srs规则集',
    seoDescription: '详解sing-box 1.11–1.12版本移除旧版geoip/geosite及inbound sniff字段的破坏性升级，提供零告警新版.srs rule_set与DNS规则标准JSON模板。',
    primaryKeyword: 'sing-box 1.11 srs规则集迁移配置',
    searchIntent: '版本升级 / sing-box 教程',
    lead: '如果你从网上随便拷了一份 2024 年的 sing-box 配置文件贴进最新 1.11+ 或 1.12 核心，多半会满屏飘红报错“geoip is deprecated / removed”。sing-box 完成了一次彻底的规则引擎瘦身重构，旧配置必须同步迁移。',
    principleSummary: 'sing-box 1.11+ 正式废弃内嵌庞大的单一大全包 GeoIP/GeoSite，转而强制使用按需拉取的轻量二进制规则集 `.srs`（Source Rule Set），同时把协议嗅探与 DNS 劫持从 inbound 抽离为路由级 Rule Action。',
    sections: [
      {
        heading: '升级 1.11+ 必改的三处核心结构变化',
        paragraphs: [
          '变化一：删除 `route.geoip` 与 `route.geosite` 下载块，并在 `route.rule_set` 数组中按标签注册所需的远程或本地 `.srs` 文件；变化二：在 `route.rules` 与 `dns.rules` 中把原先的 `"geosite": "cn"` 替换为 `"rule_set": "geosite-cn"`。',
          '变化三：删除入站里的 `"sniff": true` 及传统特殊出站 `"dns-out"`，全部统一交由路由规则里的 `"action": "sniff"` 与 `"action": "hijack-dns"` 声明式触发。',
        ],
        bullets: [
          '`.srs` 格式同样基于高效二进制编译结构，内存占用与启动耗时大幅优于旧式 .db。',
          '建议通过 `sing-box check -c config.json` 检查确认不留任何 deprecation warning。',
        ],
      },
      {
        heading: 'sing-box 1.11+ 零警告规范 JSON 核心框架',
        paragraphs: [
          '以下合法 JSON 完整示范了新版 `dns.rules` 与 `route.rule_set` 如何共享同一套 `.srs` 二进制规则集实现无缝国内外分流。',
        ],
        codeBlock: {
          lang: 'json',
          title: 'sing-box 1.11+ 规则集与 DNS 分流标准写法',
          code: `{
  "route": {
    "rule_set": [
      {
        "tag": "geosite-cn",
        "type": "remote",
        "format": "binary",
        "url": "https://raw.githubusercontent.com/SagerNet/sing-geosite/rule-set/geosite-cn.srs",
        "download_detour": "proxy"
      },
      {
        "tag": "geoip-cn",
        "type": "remote",
        "format": "binary",
        "url": "https://raw.githubusercontent.com/SagerNet/sing-geoip/rule-set/geoip-cn.srs",
        "download_detour": "proxy"
      }
    ],
    "rules": [
      { "action": "sniff" },
      { "protocol": "dns", "action": "hijack-dns" },
      { "rule_set": ["geosite-cn", "geoip-cn"], "outbound": "direct" }
    ]
  }
}`,
        },
      },
      {
        heading: 'download_detour 避免冷启动死锁技巧',
        paragraphs: [
          '注意上面 `rule_set` 配置中若指定了 `"download_detour": "proxy"`，首次启动机器本地没有缓存 `.srs` 文件时，代理核心需要能直接连上节点下载规则；因此最好开启 `experimental.cache_file` 持久化保存已拉取的 `.srs` 二进制文件。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '启动新版 sing-box 时直接退出并提示 cannot download rule-set geosite-cn: connection refused。',
      diagnosis: [
        '本地还没有 .srs 缓存文件，且 `download_detour` 指向了一个当前连不上外网或需要先等 rule_set 加载才生效的死循环节点。',
        '可将本地已有镜像或提前把必需的 `.srs` 下载放到本地目录并用 `"type": "local"` 指向本地路径彻底摆脱冷启动外网依赖。',
      ],
    },
    riskAndRollback: {
      riskNote: '直接把正在稳定工作的软路由 HomeProxy 或桌面端一键覆盖成未验证的 1.12 实验语法，一旦出站 tag 拼写错误会导致整机失联。',
      rollbackSteps: [
        '覆盖生产配置前先保留旧版 `config.json.bak` 并用 `sing-box check -c new.json` 预检通过。',
        '若升级核心后旧配置全红，暂时回滚核心二进制版本并在离线环境完成 JSON 迁移再上新版本。',
      ],
    },
    faqs: [
      {
        q: '旧的 rule_set 里支持把多个 .srs 标签写进同一个数组吗？',
        a: '支持！如上示例 `{ "rule_set": ["geosite-cn", "geoip-cn"], "outbound": "direct" }` 在逻辑上属于“任意命中其一 (OR)”即走直连，写起来极为简洁。',
      },
      {
        q: '`.srs` 规则集能自己写一条纯 JSON 文本然后编译成二进制吗？',
        a: '可以，使用官方命令 `sing-box rule-set compile my-rules.json -o my-rules.srs` 就能瞬间编译生成供客户端加载。',
      },
    ],
    references: [
      { label: 'sing-box 1.11 迁移指南官方文档', url: 'https://sing-box.sagernet.org/migration/' },
      { label: 'sing-box Rule Set 配置规范', url: 'https://sing-box.sagernet.org/configuration/rule-set/' },
    ],
    relatedSlugs: [
      'sing-box-rule-actions-sniff-and-hijack-dns',
      'linux-sing-box-official-package-and-tun-config',
      'sing-box-clash-api-and-cache-file-persistence',
    ],
    relatedBrands: [],
    diagramId: 'TK-SVG-09',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-064',
    slug: 'sing-box-rule-actions-sniff-and-hijack-dns',
    shelf: 'C2',
    title: '新版 sing-box `action: sniff` 与 `hijack-dns` 怎么写？替代老式入站 sniffing 参数实战',
    seoTitle: 'sing-box action sniff与hijack-dns写法教程：新版路由动作详解',
    seoDescription: '深入解释sing-box 1.11+将sniff、hijack-dns、resolve与reject重构为route.rules内部Rule Action的设计思路与精确写法。',
    primaryKeyword: 'sing-box action sniff和hijack-dns写法',
    searchIntent: '配置实战 / sing-box',
    lead: '刚接触 sing-box 新版配置模板的工程师往往会迷惑：为什么以前放在 `inbounds` 里的 `sniff: true` 和放在 `outbounds` 里的 `type: dns` 统统不见了，取而代之的是一堆写在 `route.rules` 里的 `action`？',
    principleSummary: 'sing-box 新架构认为“嗅探协议、劫持 DNS、解析域名与拒绝连接”本质上是路由管道中针对匹配流量的中间处理动作（Rule Action），而非真正的出站传输目的地；统一收归 `route.rules` 后即可实现精细到端口和子网的条件嗅探。',
    sections: [
      {
        heading: '传统入站全量嗅探 vs 路由级精准动作',
        paragraphs: [
          '在老式架构中，一旦在 `tun` 入站打开全局 `sniff: true`，即便是本来不需要嗅探的某些特殊加密端口或内网设备也被迫挨个等待首包嗅探解析，既耗延迟又容易破坏少数敏感应用。',
          '改为路由规则内的 `"action": "sniff"` 后，你可以先用前面几条规则把特定内网网段或特定端口直接 `direct` 放行，再对后续进入常规匹配的流量触发 `sniff`（支持指定超时 `timeout` 与 `sniffer` 协议白名单）。',
        ],
        bullets: [
          '常规推荐在 `route.rules` 最上方先处理直连私有异常端口（或先 sniff 再 hijack-dns），注意顺序决定一切。',
          '`hijack-dns` 必须在 `sniff` 识别出 `protocol: "dns"` 之后（或者显式匹配 `port: 53`），才能准确把 UDP/TCP 53 端口请求送入内置 DNS 引擎。',
        ],
      },
      {
        heading: '新版 Rule Action 精细化排布 JSON 模板',
        paragraphs: [
          '下面这组标准 JSON 片段演示了跳过部分物联网或特殊端口嗅探、劫持标准 DNS、屏蔽广告域名与 QUIC 443 回退处理的现代化写法。',
        ],
        codeBlock: {
          lang: 'json',
          title: 'sing-box 现代 Rule Actions 组合写法示例',
          code: `{
  "route": {
    "rules": [
      { "ip_cidr": ["192.168.0.0/16"], "outbound": "direct" },
      { "action": "sniff", "sniffer": ["http", "tls", "quic", "dns"], "timeout": "300ms" },
      { "protocol": "dns", "action": "hijack-dns" },
      { "protocol": "quic", "port": 443, "action": "reject" },
      { "ip_is_private": true, "outbound": "direct" }
    ]
  }
}`,
        },
      },
      {
        heading: '何时应在规则中加入 action: reject 屏蔽 UDP 443 QUIC',
        paragraphs: [
          '如果你的机场节点对大量并发 UDP/HTTP3 支持欠佳，但 Chrome 浏览器默认优先走 QUIC (UDP 443) 导致网页加载卡顿，可以针对特定场景加一条 `{ "protocol": "quic", "action": "reject" }` 迫使浏览器瞬间无缝降级回稳定的 TCP HTTP/2。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '配置里明明写了 hijack-dns，结果终端和浏览器解析域名完全没经过 sing-box DNS 模块，全部漏去默认网卡 DNS。',
      diagnosis: [
        '检查 `"action": "hijack-dns"` 那一条是否不小心放在了 `"action": "sniff"` 之前且未指定 `"port": 53`。',
        '如果还没执行 `sniff`，流量包还没有被标注上 `protocol: "dns"` 属性，自然无法命中后面的 `hijack-dns`！',
      ],
    },
    riskAndRollback: {
      riskNote: '如果不区分目标直接把 `{ "protocol": "quic", "action": "reject" }` 放进最顶端，会导致基于 QUIC 协议的音视频通话或某些必须走 UDP 443 的游戏被误杀。',
      rollbackSteps: [
        '若只是为了改善浏览器 HTTP/3 兼容，只在确认遇到网页卡顿时才添加 reject 规则，或仅作用于特定域名。',
        '每次修改路由动作后使用 `sing-box check` 校验 JSON 合法性再热重载。',
      ],
    },
    faqs: [
      {
        q: '旧版配置里的 outbound: block 现在应该怎么写？',
        a: '新版推荐直接使用 `"action": "reject"`（可选 `"method": "default"` 或 `"drop"`），不再需要在 outbounds 数组里单独声明一个冗余的 `"type": "block"` 节点。',
      },
      {
        q: '除了 sniff 和 hijack-dns，新版 action 还有哪些实用动作？',
        a: '还包括 `"action": "resolve"`（对域名提前主动本地解析出 IP 供后续纯 IP 规则或策略使用）以及 `"action": "route"` 显式路由。',
      },
    ],
    references: [
      { label: 'sing-box Rule Action 官方手册', url: 'https://sing-box.sagernet.org/configuration/route/rule_action/' },
      { label: 'sing-box 协议嗅探参数文档', url: 'https://sing-box.sagernet.org/configuration/route/sniff/' },
    ],
    relatedSlugs: [
      'sing-box-1-11-srs-rulesets-and-dns-refactor',
      'clash-sniffer-tls-sni-and-http-host-domain-recovery',
      'browser-ech-http3-bypassing-system-proxy-audit',
    ],
    relatedBrands: [],
    diagramId: 'TK-SVG-09',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-065',
    slug: 'sub-store-docker-self-hosted-subscription-manager',
    shelf: 'C2',
    title: '自建 Sub-Store 订阅编排中心：Docker 部署、安全 Token 保护与多机场节点聚合',
    seoTitle: 'Docker自建Sub-Store教程：安全Token路径保护与多机场订阅编排',
    seoDescription: '详解如何通过Docker Compose在私有VPS或NAS安全部署Sub-Store后端与前端，强制随机长路径Token隔离防公网窃取订阅，实现多机场统一编排。',
    primaryKeyword: 'Docker自建Sub-Store教程',
    searchIntent: '进阶部署 / 订阅工具',
    lead: '当你在用一主一备两家机场、或者想把同一套清洗过倍率与重命名规则的订阅同时发给家里的软路由、手机 Shadowrocket 和电脑 Clash Verge Rev 时，Sub-Store 是目前最好用的开源订阅编排中枢——前提是千万别裸奔暴露在公网。',
    principleSummary: 'Sub-Store 以本地或私有 Docker 容器形式拉取各机场原始订阅，在内存中执行过滤、重命名、协议转换及策略注入后再吐出统一标准格式；一旦后端 API 路径缺少强随机密钥保护，任何扫到你 IP 的爬虫都能一键拿走全部机场订阅。',
    sections: [
      {
        heading: '严禁公网裸奔的三条自建安全铁律',
        paragraphs: [
          '第一，如果只在家里 NAS 或内网跑，绑定端口到内网 IP 或 `127.0.0.1` 即可；第二，若需部署在云端 VPS 方便外网手机随时更新订阅，必须设置长达 24 位以上的 `SUB_STORE_BACKEND_API_HOST` 与强随机安全路径前缀 `SUB_STORE_FRONTEND_BACKEND_PATH`。',
          '第三，前置务必套用 HTTPS 反向代理（Nginx / Caddy）传输，绝不能用明文 HTTP 在公网传递包含各机场密钥的整合订阅链路。',
        ],
        bullets: [
          '使用 `openssl rand -hex 16` 生成 32 位不可猜测 API 路由前缀，替代默认路径。',
          '定时将容器持久化目录 `/opt/app/data` 加密备份，防止升级容器丢失节点与规则编排。',
        ],
      },
      {
        heading: '带强随机密钥前缀保护的 Docker Compose 部署文件',
        paragraphs: [
          '使用官方镜像 `xream/sub-store` 启动容器前，先在宿主机环境文件生成随机路径令牌，如下标准模板即可安全拉起服务。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Sub-Store 安全隔离版 docker-compose.yml',
          code: `services:
  sub-store:
    image: xream/sub-store:latest
    container_name: sub-store
    restart: unless-stopped
    environment:
      - SUB_STORE_BACKEND_API_HOST=127.0.0.1
      - SUB_STORE_BACKEND_API_PORT=3001
      - SUB_STORE_FRONTEND_BACKEND_PATH=/api_replace_with_32char_random_hex_token
      - SUB_STORE_BACKEND_SYNC_CRON=0 4 * * *
    ports:
      - "127.0.0.1:3001:3001"
    volumes:
      - ./sub-store-data:/opt/app/data`,
        },
      },
      {
        heading: '多机场订阅整合与单机场独立输出最佳实践',
        paragraphs: [
          '在 Sub-Store 的「订阅」与「组合订阅 (Collection)」模块中，可以分别接入环球梯、闪跃等独立源并打开透传流量统计头（若只想保留主订阅的流量进度条，在集合设置选择主源即可）。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '容器启动成功并在浏览器打开前端页面，但页面底部红色报错“无法连接到后端服务”。',
      diagnosis: [
        '核对浏览器前端设置里填写的后端地址是否精确包含了你在 `SUB_STORE_FRONTEND_BACKEND_PATH` 设置的随机路径。',
        '若前面挂了 Nginx 反向代理，确认已将 `/你的随机路径` 正确 proxy_pass 转发到了 127.0.0.1:3001。',
      ],
    },
    riskAndRollback: {
      riskNote: '曾有多起安全事件源于用户把默认端口 3001 直接映射到云端 0.0.0.0 且不加随机 API 路径，被全网扫描器搜刮走所有个人机场订阅与 Gist 令牌。',
      rollbackSteps: [
        '若不慎把无认证端口暴露到公网过哪怕 10 分钟，立刻停掉容器，前往对应机场官网全部重置订阅地址与密码。',
        '重新部署时严格绑定 `127.0.0.1:3001` 并前置 HTTPS 与随机超长 Path。',
      ],
    },
    faqs: [
      {
        q: '没有云服务器，只在自己电脑本地跑 Sub-Store 够用吗？',
        a: '完全够用！如果你主要在桌面电脑使用，甚至直接用 Docker Desktop 或本地 Node 运行，把清洗好的配置文件同步给手机或软路由即可，安全性最高。',
      },
      {
        q: 'Sub-Store 支持直接输出给 sing-box 和 Clash Verge Rev 用吗？',
        a: '支持，Sub-Store 内置 Target 自动识别与 URL 参数转换，同一份组合订阅末尾加上 `?target=ClashMeta` 或 `?target=sing-box` 即可按需输出。',
      },
    ],
    references: [
      { label: 'Sub-Store 官方文档与部署说明', url: 'https://sub-store.vercel.app/' },
      { label: 'Sub-Store GitHub 开源仓库', url: 'https://github.com/sub-store-org/Sub-Store' },
    ],
    relatedSlugs: [
      'sub-store-regex-filter-high-multiplier-nodes',
      'sub-converter-security-risk-and-local-binary-deployment',
      'subscription-userinfo-header-parser-and-quota-alert',
    ],
    relatedBrands: [],
    diagramId: 'TK-SVG-10',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-066',
    slug: 'sub-store-regex-filter-high-multiplier-nodes',
    shelf: 'C2',
    title: '用 Sub-Store 正则脚本自动剔除 2×/3× 高倍率节点与过期通知假节点',
    seoTitle: 'Sub-Store正则过滤教程：自动剔除高倍率节点与官网公告假节点',
    seoDescription: '提供经过验证的Sub-Store Regex Filter过滤模式与名称重排规则，一键清理订阅里掺杂的剩余流量假节点、到期通知与2x/3x/5x高耗费节点。',
    primaryKeyword: 'Sub-Store正则过滤高倍率节点',
    searchIntent: '效率脚本 / 订阅清洗',
    lead: '机场下发的原始订阅里，排在最前面两条常常不是服务器，而是“剩余流量：98GB”、“到期时间：2027-01”或者“最新官网地址”这类假节点，后面还掺杂着 3x、5x 高倍率实验线，既碍眼又会在自动测速时捣乱。',
    principleSummary: 'Sub-Store 的节点处理管道支持链式叠加 Regex Filter（正则剔除）、Regex Rename（正则标准化命名）以及 Script Operator（JS 自定义排序与地区标签提取），在交付给客户端前把订阅洗得干干净净。',
    sections: [
      {
        heading: '四类最常需要清洗的噪声节点特征',
        paragraphs: [
          '第一类：公告类信息假节点（如包含 `剩余|到期|套餐|官网|网址|更新|重置|群组|教程`）；第二类：高倍率吸血节点（如 `2x|3x|5x|10x|2.0|3.0|倍率`）；第三类：测试或不可用实验节点（`测试|维护|故障|Test`）。',
          '第四类：部分命名杂乱的节点缺少标准地区国旗图标或前后空格不一，经过正则标准化重命名后，客户端里按地区匹配才不会漏网。',
        ],
        bullets: [
          '过滤规则建议放到操作链第一步，先把垃圾节点剔除再执行重命名与排序。',
          '注意不要误杀包含正常词汇但含数字的节点，例如过滤 `2x` 时加上边界或配合常见倍率格式。',
        ],
      },
      {
        heading: 'Sub-Store 标准节点过滤与重排 Script Operator',
        paragraphs: [
          '在 Sub-Store 操作面板添加一个「Script Operator」节点，粘贴如下精简脚本即可实现公告假节点剔除、>=2× 高倍率清理与按核心地区排位。',
        ],
        codeBlock: {
          lang: 'javascript',
          title: 'Sub-Store 清洗公告与 >=2x 倍率节点脚本',
          code: `function operator(proxies) {
  const noiseRe = /剩余流量|距离下次重置|套餐到期|最新官网|更新订阅|通知|教程|群组/i;
  const highRateRe = /(?:^|[^\\d.])([2-9]|\\d{2,})(?:\\.\\d+)?\\s*[xX×倍]/;
  return proxies.filter((p) => {
    const name = p.name || '';
    if (noiseRe.test(name)) return false;
    if (highRateRe.test(name)) return false;
    return true;
  });
}`,
        },
      },
      {
        heading: '清理后验证订阅剩余流量显示不受影响',
        paragraphs: [
          '很多新手不敢删“剩余流量：98GB”这个假节点，是怕删完客户端顶部也看不到流量条。其实顶部进度条来自 HTTP Header `Subscription-Userinfo`，和列表里的假节点完全无关，放心过滤即可。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '运行正则过滤后，所有节点全都消失变成 0 个，导致订阅导出失败。',
      diagnosis: [
        '核对正则表达式中是不是误把全角符号、多出来的竖线 `|` 放在了正则开头或结尾（例如 `/a|b|/` 会匹配任何空字符串从而全员命中过滤！）。',
        '先在脚本点击“预览结果”确认保留下来的真实节点数正常后再应用到正式集合。',
      ],
    },
    riskAndRollback: {
      riskNote: '若某些机场把唯一能解锁特定小众冷门地区的节点全部标了 1.5x 或 2x 倍率，一刀切全删会让你丢失该地区节点。',
      rollbackSteps: [
        '在清洗订阅之外，另外保留一个未开启倍率过滤的“原厂备用入口”或调高正则拦截门槛至 `>= 3x`。',
        '直接在 Sub-Store 面板取消勾选对应 Script Operator 开关并点击保存即可即时恢复全部节点。',
      ],
    },
    faqs: [
      {
        q: '如果不用 Sub-Store，Clash Verge Rev 自身能直接过滤这些假节点吗？',
        a: '可以！在 Mihomo 的 proxy-providers 字段里写 `exclude-filter`，或者在 JS Override 全局脚本里对 `config.proxies` 做同类过滤即可。',
      },
      {
        q: '正则表达式中的 `(?:^|[^\\d.])` 是用来干什么的？',
        a: '它是为了防止把节点编号 `02`、`12` 和 `x` 拼接（或者诸如 `HK20`）误当成 `20x` 倍率删掉，从而保证精确只捕获真正的 `2x`/`3x`/`2.0×` 倍率标识。',
      },
    ],
    references: [
      { label: 'Sub-Store Operators 官方文档', url: 'https://sub-store.vercel.app/' },
      { label: '梯子库倍率折损与成本核算专题', url: 'https://2027tiziku.blog/pricing/' },
    ],
    relatedSlugs: [
      'sub-store-docker-self-hosted-subscription-manager',
      'node-multiplier-math-and-effective-gb-cost',
      'mihomo-override-script-js-and-yaml-merge',
    ],
    relatedBrands: ['shanyue'],
    diagramId: 'TK-SVG-10',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-067',
    slug: 'metacubexd-and-yacd-web-dashboard-local-usage',
    shelf: 'C2',
    title: '脱离 GUI 控制代理核心：MetacubeXD 与 Zashboard 网页控制台的 `external-controller` 安全绑定',
    seoTitle: 'MetacubeXD与Zashboard网页面板配置：external-controller安全指南',
    seoDescription: '讲解在Linux无桌面服务器或软路由场景下，如何配置Mihomo external-controller强密码与本地绑定配合MetacubeXD网页管理节点与连接。',
    primaryKeyword: 'MetacubeXD配置external-controller安全',
    searchIntent: '运维控制 / Web 面板',
    lead: '当 Mihomo 跑在没有显示器的软路由、PVE LXC 或服务器容器上时，你无法每次改个节点都 SSH 进去手改几十行 YAML 文件再重启服务。配置 `external-controller` 并接入轻量级 Web 面板是最顺手的交互管理方式。',
    principleSummary: 'Mihomo 与 sing-box 内核均提供兼容 Clash RESTful API（默认端口 9090）及 WebSocket 实时日志/连接流接口；网页前端（如 MetacubeXD 或 Zashboard）纯运行在浏览器本地，直接向该控制器 API 下发切换节点与测速指令。',
    sections: [
      {
        heading: '为什么 external-controller 绝不能无密码裸绑 0.0.0.0',
        paragraphs: [
          '控制器 API 拥有极高控制权限：无需重启核心就能查看本机访问过的所有实时域名列表、强行切断活动连接、甚至通过接口重载恶意配置或把所有流量指向黑客节点。',
          '因此规范铁律是：1. 本机管理只绑定 `127.0.0.1:9090`（借助 SSH `-L 9090:127.0.0.1:9090` 隧道映射回自己电脑操作）；2. 局域网软路由管理也必须设置高强度随机 `secret` 并禁止外网 WAN 口入站访问 9090。',
        ],
        bullets: [
          'MetacubeXD 与 Zashboard 均支持把静态界面文件直接托管在 Mihomo 自带的 `external-ui` 目录离线本地打开，无需访问外网面板站。',
          '切勿把带有密码的完整面板访问链接直接收藏在不安全的公共书签同步中。',
        ],
      },
      {
        heading: 'Mihomo 安全控制器与 CLI 接口测速检验指令',
        paragraphs: [
          '下面给出带强密码与本地离线面板目录的安全配置段，以及用 curl 携带 Bearer Token 查询当前代理组节点状态的验证命令。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo 安全绑定 external-controller 与本地离线 UI',
          code: `external-controller: 127.0.0.1:9090
secret: "Replace_With_32Char_Random_Secret_Token"
external-ui: /etc/mihomo/ui
# 终端验证指令：
# curl -s -H "Authorization: Bearer Replace_With_32Char_Random_Secret_Token" http://127.0.0.1:9090/proxies | head -c 300`,
        },
      },
      {
        heading: 'Zashboard 与 MetacubeXD 适用人群比较',
        paragraphs: [
          'MetacubeXD 界面极度干净、与 Mihomo 新版规则集和连接筛选特性契合紧密；Zashboard 则融合现代卡片流与丰富图表统计，两者均开源且支持移动端浏览器自适应操作。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '在浏览器访问 HTTPS 版的在线面板网址连接本地 `http://127.0.0.1:9090` 时被浏览器拦截报错 Mixed Content。',
      diagnosis: [
        '现代浏览器禁止从 HTTPS 加密网页里向非加密 HTTP 局域网 IP 发起请求（Chrome 对 `127.0.0.1` 有特例豁免，但对局域网 `192.168.x.x` 会拦截）。',
        '直接在浏览器输入 `http://192.168.1.1:9090/ui` 打开由软路由本地托管的 `external-ui` 静态页面，彻底消除跨域与混合内容限制。',
      ],
    },
    riskAndRollback: {
      riskNote: '若路由器防火墙不小心把 WAN 口的 9090 端口暴露到公网且没设复杂 secret，外网任何扫描脚本都能实时窥探你全家的上网访问记录。',
      rollbackSteps: [
        '立刻使用端口扫描或路由器防火墙检查确认 WAN 入站拒绝 9090 端口。',
        '若怀疑密钥泄露，修改 config.yaml 中的 `secret` 并执行 `systemctl reload/restart mihomo` 令旧 Token 瞬间作废。',
      ],
    },
    faqs: [
      {
        q: '通过网页控制台手动切换了节点，重启系统后配置会还原吗？',
        a: '如果不开启持久化缓存，重启核心会回到配置默认值；只要在 Mihomo 里配置 `profile: { store-selected: true }`，核心就会把你上次在网页面板里选中的节点持久化记录在 `cache.db` 中。',
      },
      {
        q: 'sing-box 核心也能接 MetacubeXD 或 Zashboard 管理吗？',
        a: '可以！sing-box 在 `experimental.clash_api` 模块完全兼容 Clash 控制器接口，配置好 `external_controller` 和 `secret` 即可无缝接入这两个网页面板。',
      },
    ],
    references: [
      { label: 'Mihomo RESTful Controller API 文档', url: 'https://wiki.metacubex.one/api/' },
      { label: 'MetacubeXD 官方开源仓库', url: 'https://github.com/MetaCubeX/metacubexd' },
    ],
    relatedSlugs: [
      'linux-desktop-and-headless-mihomo-systemd',
      'sing-box-clash-api-and-cache-file-persistence',
      'openwrt-nikki-mihomo-tproxy-new-generation',
    ],
    relatedBrands: [],
    diagramId: 'TK-SVG-10',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-068',
    slug: 'linux-network-namespace-and-cgroup-split-tunnel',
    shelf: 'C2',
    title: 'Linux 精细化进程级代理：基于 `cgroup v2` 与 `nftables` 实现仅让指定服务走代理',
    seoTitle: 'Linux cgroup v2进程分流代理：nftables定向透明转发配置教程',
    seoDescription: '摆脱脆弱的环境变量与进程名轮询，利用Linux systemd Slice与cgroup v2结合nftables对指定服务打标并导入代理网关。',
    primaryKeyword: 'Linux cgroup v2分流指定进程代理',
    searchIntent: 'Linux 高阶 / 隔离代理',
    lead: '在一台同时运行着国内 Web 业务、数据库备份与海外 AI 拉取爬虫的 Linux 服务器上，开全局 TUN 会拖垮正常业务，写死环境变量又常常被子进程忽略。用内核原生的 `cgroup v2` + `nftables` 可以像手术刀般精准控制指定服务的网络出口。',
    principleSummary: '现代 Linux systemd 为每一个服务或 Slice 分配独立的 cgroup v2 层级目录节点；`nftables` 具备 `socket cgroupv2 level` 原语直接在内核态拦截特定分组下所有子进程产出的 TCP/UDP 包并打上 fwmark 送往 TProxy 端口，无视软件是否支持代理参数。',
    sections: [
      {
        heading: '为什么 cgroup v2 比传统进程名匹配稳健十倍',
        paragraphs: [
          '传统的用户态进程名匹配不仅要逐包遍历 `/proc`，遇到子进程派生（比如 Python 拉起 curl 或 Node 启动 MCP）时极易脱靶。',
          '而在 cgroup v2 体系里，只要你把某项任务放进名为 `proxy-target.slice` 的 systemd Slice 里启动（如 `systemd-run --user --slice=proxy-target.slice ...`），它派生出的千百个孙子进程全部自动继承同一个 cgroup 归属，防火墙规则 100% 精准捕获。',
        ],
        bullets: [
          '要求内核版本 >= 5.10 且系统运行在 Unified cgroup v2 模式（Ubuntu 22.04+/Debian 11+ 默认已开启）。',
          '本方法既能实现“仅指定进程走代理”，也能反向做“全局代理但指定进程强制直连”。',
        ],
      },
      {
        heading: 'nftables socket cgroupv2 打标转发配置骨架',
        paragraphs: [
          '通过 `systemd-cgls` 确认服务对应的层级路径后，在 nftables output 链中打标 `meta mark set 1` 并配合策略路由送入本地透明代理监听口。',
        ],
        codeBlock: {
          lang: 'bash',
          title: 'nftables 按 cgroup v2 路径标记特定服务流量',
          code: `# 1. 确认系统处于 cgroup v2 统一模式
stat -fc %T /sys/fs/cgroup/   # 应输出 cgroup2fs

# 2. 示例 nftables 规则片段（针对特定 Slice 打标）
# nft add rule inet proxy_mangle output socket cgroupv2 level 2 "system.slice/ai-worker.service" meta mark set 0x1

# 3. 临时拉起一个受控服务进指定 Slice 测试
systemd-run --unit=proxy-curl-test --property=Slice=ai-proxy.slice curl -s https://ipinfo.io`,
        },
      },
      {
        heading: '反向排除法（防止代理核心自身发生回环死锁）',
        paragraphs: [
          '无论使用多巧妙的内核路由打标，必须确保运行代理核心自身的 `mihomo.service` / `sing-box.service`（或者专属 UID）被明确排除在重定向标记之外，否则代理发往海外节点的加密流量又会被自己抓进循环死锁。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '加载 nftables 规则时提示 Error: Could not process rule: No such file or directory。',
      diagnosis: [
        '报错原因是指定的 cgroup v2 路径字符串当前还不存在，或者层数 `level N` 与实际相对 `/sys/fs/cgroup` 深度对不上。',
        '先确保目标 systemd Slice 或 service 已创建，再通过 `cat /proc/<pid>/cgroup` 核对精确层级数与相对路径。',
      ],
    },
    riskAndRollback: {
      riskNote: '在无物理键盘的远端生产机上修改 `nftables` 全局出口勾子及 `ip rule` 时，一条错误标记可能直接阻断本机全部出站甚至锁死当前 SSH。',
      rollbackSteps: [
        '所有测试规则放在单独命名的新表（如 `table inet test_cgroup`）中，切勿直接覆盖系统原有生产表。',
        '调试前务必在终端预设 `systemd-run --on-active=60s nft delete table inet test_cgroup` 60 秒自动回滚保护。',
      ],
    },
    faqs: [
      {
        q: 'Docker 容器可以用这套 cgroup v2 机制来分流吗？',
        a: '可以，Docker 在 cgroup v2 下也会把容器放在 `/system.slice/docker-<id>.scope` 中，但一般对指定容器做分流直接配独立 Docker Bridge 网关或环境变量更直观好维护。',
      },
      {
        q: '这套方案除了代理，能顺便隔离指定服务的 DNS 请求吗？',
        a: '只要在打标链中同时放行该 cgroup 发往 UDP/TCP 53 端口的报文打入同一重定向表，就能把它的 DNS 请求一并交给代理核心处理。',
      },
    ],
    references: [
      { label: 'Linux Kernel cgroup v2 官方文档', url: 'https://www.kernel.org/doc/html/latest/admin-guide/cgroup-v2.html' },
      { label: 'nftables Socket Matching 手册', url: 'https://wiki.nftables.org/wiki-nftables/index.php/Matching_packet_metainformation' },
    ],
    relatedSlugs: [
      'linux-desktop-and-headless-mihomo-systemd',
      'linux-tproxy-vs-tun-throughput-and-cpu-overhead',
      'clash-process-name-vs-domain-routing-pitfalls',
    ],
    relatedBrands: [],
    diagramId: 'TK-SVG-09',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-069',
    slug: 'windows-proxifier-for-non-proxy-aware-legacy-apps',
    shelf: 'C2',
    title: '老式软件/游戏客户端死活不认系统代理也不进 TUN？Proxifier 强制 SOCKS5 注入避坑配置',
    seoTitle: 'Proxifier配合Clash/Mihomo教程：强制SOCKS5注入与防死循环配置',
    seoDescription: '解决部分无视Windows系统代理、且TUN模式下存在兼容性异常的特殊桌面应用或游戏登录器，提供Proxifier防回环死锁配置规则顺序。',
    primaryKeyword: 'Proxifier配合Clash SOCKS5代理配置',
    searchIntent: '特殊兼容 / Windows 工具',
    lead: '绝大多数程序靠“系统代理”或“TUN 模式”都能顺利解决，但总有个别老古董软件、专业仿真工具或特殊游戏启动器死活不认系统代理，开 TUN 时又遇到虚拟网卡跃点冲突。这时候就轮到用户态套接字钩子工具 Proxifier 上场了。',
    principleSummary: 'Proxifier 通过注入 Windows Winsock LSP / 驱动拦截指定 `.exe` 进程发起的底层 TCP `connect()` 调用，把原本直连目标 IP 的套接字动态改道送进本地 `127.0.0.1:7890` SOCKS5 端口，同时利用远程 DNS 解析防止本地 DNS 污染。',
    sections: [
      {
        heading: '配置 Proxifier 最容易犯的致命错误：代理死循环',
        paragraphs: [
          '如果你在 Proxifier 默认规则 (Default) 里直接设置成全部走 `127.0.0.1:7890` SOCKS5，却忘了把 Clash/Mihomo 自身的核心进程排除在外，结果就会发生灾难性的套娃死循环：Mihomo 向机场服务器发数据包，Proxifier 截获后又把它塞回 Mihomo 自己身上！几秒内连接数暴涨至上万直接把系统卡死。',
          '因此黄金规则顺序永远是：第 1 条放行 `mihomo.exe; clash-verge.exe; v2rayn.exe; sing-box.exe` -> Direct；第 2 条放行 Localhost 与内网网段 -> Direct；最后才匹配你要强制接管的目标程序 -> Proxy SOCKS5。',
        ],
        bullets: [
          '打开 Proxifier `Profile → Name Resolution`，务必勾选 `Resolve hostnames through proxy` 避免本地 DNS 泄漏。',
          '一般不要同时开启 Proxifier 接管全系统 + TUN 模式，二者选其一避免重复封装。',
        ],
      },
      {
        heading: 'Proxifier 规则优先级与排除列表校验清单',
        paragraphs: [
          '在图形界面「Proxification Rules」中按以下严格自上而下顺序建立规则表，其中第一条代理内核自排除绝对不能关闭。',
        ],
        codeBlock: {
          lang: 'text',
          title: 'Proxifier 防回环规则自上而下标准清单',
          code: `1. [Exclude_Core]   Applications: mihomo.exe; sing-box.exe; xray.exe  => Action: Direct
2. [Localhost_LAN]  Target hosts: localhost; 127.0.0.1; 192.168.*.*   => Action: Direct
3. [Target_App]     Applications: target-legacy-app.exe               => Action: Proxy SOCKS5 127.0.0.1:7890
4. [Default]        Any                                               => Action: Direct`,
        },
      },
      {
        heading: '结合“默认直连 + 仅目标软件走代理”极简原则',
        paragraphs: [
          '强烈建议把第 4 条 `[Default]` 设成 `Direct` 而非 `Proxy`，只把确实顽固不化、其他手段都搞不定的那 1–2 个可执行文件名写进第 3 条去走 SOCKS5，这样对电脑日常网络零干扰。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '在 Proxifier 里配置好规则并启动了目标程序，但软件直接报错连接超时，Proxifier 日志全红。',
      diagnosis: [
        '先在 Proxifier 的 `Proxy Servers → Check` 点击测试按钮，核对 `127.0.0.1:7890` 是否正常连通且本地代理客户端正在运行。',
        '若 Check 通过但目标软件仍不通，查看日志中该软件是否采用了大量 UDP 通信（标准 Proxifier 主要强项在 TCP，纯 UDP 顽固游戏依然建议用 TUN 接管）。',
      ],
    },
    riskAndRollback: {
      riskNote: 'Proxifier 底层钩子极少数情况下会与某些自带强反外挂保护或银行安全输入控件发生兼容冲突导致软件闪退。',
      rollbackSteps: [
        '一旦遇到目标进程冲突，先在 Proxification Rules 中勾选取消对应程序并改为 Direct。',
        '彻底不需要时关闭或退出 Proxifier（支持在安装目录运行系统代理重置清理），对原有系统环境无永久改变。',
      ],
    },
    faqs: [
      {
        q: '我已经开了 Clash Verge Rev 的 TUN 模式，还需要装 Proxifier 吗？',
        a: '99% 的用户不需要。TUN 已经能接管全部 TCP 和 UDP 流量；只有极个别仅在特定企业内网环境不允许装虚拟网卡驱动、或局部软件需要硬指定单独出口端口时才需要用到 Proxifier。',
      },
      {
        q: 'Proxifier 设置 Proxy Servers 时协议该选 SOCKS5 还是 HTTPS？',
        a: '对于 Clash/Mihomo 的 `mixed-port: 7890`，同时支持 HTTP 与 SOCKS5，但在 Proxifier 里选择 `SOCKS Version 5` 兼容性通常更全面。',
      },
    ],
    references: [
      { label: 'Proxifier 官方技术文档', url: 'https://www.proxifier.com/docs/win-v4/' },
      { label: 'RFC 1928 SOCKS5 协议标准', url: 'https://datatracker.ietf.org/doc/html/rfc1928' },
    ],
    relatedSlugs: [
      'win11-wininet-winhttp-wintun-three-layers',
      'clash-verge-rev-service-mode-and-tun-setup',
      'socks5-vs-http-proxy-protocol-for-local-tools',
    ],
    relatedBrands: [],
    diagramId: 'TK-SVG-07',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-070',
    slug: 'tun-mtu-1500-vs-1400-vs-9000-performance-tuning',
    shelf: 'C2',
    title: 'TUN 虚拟网卡 MTU 该设 1500、1400 还是 9000？分片重传对大文件上传下载的影响测试',
    seoTitle: 'Clash TUN模式MTU设置多少合适：1500/1400/9000与分片黑洞排查',
    seoDescription: '解析代理TUN虚拟网卡MTU对大文件上传卡顿、Path MTU Discovery黑洞的影响，并给出Windows/Linux精准探测路径真实MTU指令。',
    primaryKeyword: 'Clash TUN模式MTU设置多少合适',
    searchIntent: '性能调优 / 网络底层',
    lead: '看到配置教程里有的写 `mtu: 9000` 号称提升吞吐，有的写 `mtu: 1400`，还有的保留默认 `1500`。乱改 MTU 最直观的后果就是：平时小网页都能开，但一传大文件或跑 Git Push 就永远卡在 10% 不动。',
    principleSummary: 'TUN 网卡把本机发出的 IP 包抽进用户态内核（Mihomo/sing-box）拆解出载荷再重新通过底层物理网卡封包发出；在采用 gVisor 协议栈时 9000 大 MTU 能减少用户态包分割次数提升吞吐，而在部分有线/PPPoE 嵌套或特定内核环境下过大会诱发分片失败黑洞。',
    sections: [
      {
        heading: '9000 Jumbo MTU 与 1500/1400 的适用边界',
        paragraphs: [
          '1. 在 `stack: gvisor` 或 `mixed` 下（Mihomo 默认 TUN MTU 为 `9000`）：由于数据包实际走本地回环内存流向核心内的 TCP 协议栈，并没有真正把 9000 字节的巨型帧扔进物理网线，因此更大的 TUN MTU 可以把系统送入内核的单次缓冲放大，降低内存拷贝与函数调用频率，从而大幅提高本地千兆吞吐上限。',
          '2. 在部分对端严格校验原生 IP 转发、或老款手机端/移动宽带 PPPoE 嵌套场景下（物理宽带有效 MTU 常为 1492 甚至 1420）：若遇到网页卡半截、SSH 大输出直接断线或上传文件 0KB 卡死，往往触发了 Path MTU Discovery 黑洞，需适度下调 TUN MTU 至 `1400`–`1480` 或开启 TCP MSS 钳制。',
        ],
        bullets: [
          '未遇到明显“网页半加载/大上传卡死”现象时，保留默认即可，不要盲目追求极限数值。',
          '如果是 PPPoE 拨号宽带叠加多层代理，下调路由器或虚拟机内层 MTU 往往立竿见影。',
        ],
      },
      {
        heading: 'Windows 与 Linux 实测物理路径真实无分片 MTU 指令',
        paragraphs: [
          '遇到疑似 MTU 分片黑洞时，用 `ping` 加上禁止分片参数（DF Flag）逐步测试 1472、1464、1400 字节载荷，一测即知真实承载阈值。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '实测网络真实不分片 MTU 上限（+28 字节 IP/ICMP 头）',
          code: `# Linux / macOS: 若 1472 通代表标准 1500 MTU；若报 Frag needed 则逐步降到 1464(1492) 或 1400
ping -M do -s 1472 -c 4 223.5.5.5

# Windows CMD / PowerShell 测试命令：
# ping -f -l 1472 223.5.5.5`,
        },
      },
      {
        heading: '结合 stack 选择匹配最佳 MTU',
        paragraphs: [
          '通常情况下：桌面与服务器跑 `stack: system` 或 `mixed` 配合默认或 `1500`–`9000`（依内核推荐默认值）；弱网移动 4G/5G 隧道或复杂双层套隧道时出现断流再尝试微调至 `1400` 验证。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '小图网页能打开，Git Clone / Git Push 或上传超过 500KB 附件时速度归零永远卡死。',
      diagnosis: [
        '典型症状是小握手包 (<200B) 畅通，但携带满尺寸 MSS 的大数据包被中间路由因超过 MTU 且丢弃了 ICMP "Fragmentation Needed" 提示而静默吞掉。',
        '把客户端 TUN MTU 试探性调小为 `1400` 或在 OpenWrt 防火墙开启「MSS 钳制 (MTU Fix)」，再重试大文件上传。',
      ],
    },
    riskAndRollback: {
      riskNote: '把虚拟网卡 MTU 设得过小（例如 500 字节以下）会导致大量协议头部开销膨胀，反而使带宽利用率暴跌且触发某些 TLS 扩展校验报错。',
      rollbackSteps: [
        '测试范围仅在 1280（IPv6 最低要求）至 9000 之间合理调整，常规推荐 1400 / 1500 / 9000 三个档位对比。',
        '改完未见好转时立即删除手动 `mtu:` 行恢复客户端核心默认推荐值。',
      ],
    },
    faqs: [
      {
        q: '为什么 Clash Verge Rev 里 TUN 默认写的 mtu 经常是 9000，这难道不比以太网 1500 还大吗？',
        a: '因为那是“程序本机内部虚拟网口到用户态代理核心内存栈”之间的通道宽度，外部发往机场服务器的真实物理连接依然由操作系统的物理网卡按标准 1500/1492 拆分发送，所以并不违反以太网物理限制。',
      },
      {
        q: '改大 MTU 能降低我的游戏 Ping 延迟吗？',
        a: '不能。MTU 主要影响连续大数据包的吞吐效率与防止分片黑洞，对单个几十字节的游戏位置同步包延迟几乎没有降低作用。',
      },
    ],
    references: [
      { label: 'RFC 1191 Path MTU Discovery 标准', url: 'https://datatracker.ietf.org/doc/html/rfc1191' },
      { label: 'Mihomo TUN MTU 参数文档', url: 'https://wiki.metacubex.one/config/inbound/tun/' },
    ],
    relatedSlugs: [
      'tun-stack-system-vs-gvisor-vs-mixed-selection',
      'pppoe-mtu-1492-vs-1480-pppoe-rfc4638',
      'clash-verge-rev-service-mode-and-tun-setup',
    ],
    relatedBrands: [],
    diagramId: 'TK-SVG-11',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-071',
    slug: 'tun-stack-system-vs-gvisor-vs-mixed-selection',
    shelf: 'C2',
    title: 'TUN Stack 选 `system`、`gvisor` 还是 `mixed`？内存占用、TCP 吞吐与兼容性实战权衡',
    seoTitle: 'Clash/sing-box TUN Stack对比：system、gvisor与mixed区别与选型',
    seoDescription: '拆解Mihomo与sing-box三大TUN网络栈实现原理：system系统栈、gvisor纯用户态栈与mixed混合栈在千兆吞吐、内存与NAT兼容性下的选择。',
    primaryKeyword: 'Clash TUN stack system gvisor mixed区别',
    searchIntent: '参数调优 / 内核对比',
    lead: '打开 Clash Verge Rev 或 sing-box 的 TUN 配置项，里面总有一个写着 `stack` 的下拉框：`system`、`gvisor`、`mixed`。许多玩家随手乱选，甚至不知道为什么把 stack 切来切去之后，内网连接稳定性和 CPU 占用突然大变。',
    principleSummary: 'TUN 虚拟网卡收到的都是原始三层 IP 数据包，必须经过一套 TCP/IP 协议栈把字节流还原成应用层请求：`system` 借用操作系统原生内核协议栈做转换；`gvisor` 在代理进程自身内存内跑完整的用户态网络栈；`mixed` 则是 TCP 走高吞吐 `system`、UDP 走 `gvisor`。',
    sections: [
      {
        heading: '三种 Stack 底层工作原理与性能优劣对照',
        paragraphs: [
          '1. `system`：直接复用 Windows/Linux/macOS 原生内核 TCP/IP 协议栈处理效率极高，千兆内网打流 CPU 占用极低；但在部分 Windows 防火墙或特殊路由环境下可能出现系统内核拦截或半连接兼容障碍。',
          '2. `gvisor`：Google 开源的用户态网络栈，跨平台行为 100% 一致、完全不受宿主防火墙对回环重定向的奇怪限制（在 Windows 上容错率最高），但所有数据包都要经过 Go 用户态状态机，极端高并发下载时内存和 CPU 消耗会高于 system。3. `mixed`：集两家之长，用 `system` 跑高性能 TCP 大流，用 `gvisor` 稳定承载难搞的 UDP 会话，成为桌面客户端目前公认的默认黄金折中方案。',
        ],
        bullets: [
          'Windows / macOS 桌面默认首选 `mixed`（遇特定杀毒拦截 system 重定向时切换纯 `gvisor` 兜底）。',
          '高吞吐 Linux 软路由或容器环境可优先实测 `system` 栈（或直接上内核级 TProxy 透明代理）。',
        ],
      },
      {
        heading: '双核 (`Mihomo` vs `sing-box`) 切换 Stack 验证模板',
        paragraphs: [
          '两个核心的字段名均非常直观，可直接更改 `stack` 后观察下载大文件时的进程 CPU 占有率以及联机语音表现。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo 与 sing-box Stack 对比配置块',
          code: `# Mihomo YAML:
tun:
  enable: true
  stack: mixed   # 可选: system / gvisor / mixed
  auto-route: true

# sing-box JSON 等价字段:
# { "type": "tun", "stack": "mixed", "auto_route": true }`,
        },
      },
      {
        heading: '结合本地防火墙行为判断该用哪一种',
        paragraphs: [
          '如果在 Windows 上开启 `system` 或 `mixed` 时日志频繁报错 `bind: address` 或连接进入卡死，但一旦切换到 `gvisor` 瞬间全绿丝滑，说明本机安全软件或系统防火墙正在阻止内核级套接字重定向，此时坚守 `gvisor` 最省心。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '在 Windows 开启 TUN 且 stack 设为 system 时，能测速但网页一直打不开，电脑防火墙频繁弹警告。',
      diagnosis: [
        'system 模式需要代理核心在本地开启回环监听并接管内核重路由回来的 TCP 连接，容易触发激进安全软件的本地环回注入防护。',
        '把 `stack` 改为 `gvisor`（纯用户态接管）并重新开启 TUN，通常立刻恢复正常。',
      ],
    },
    riskAndRollback: {
      riskNote: '在 256MB 低内存老路由上强制跑重度高并发 `gvisor` 协议栈，可能导致连接池内存飙升引发 OOM 崩溃重启。',
      rollbackSteps: [
        '低内存路由器尽量走 `system` 栈或 `tproxy` 透明代理，少用纯 `gvisor`。',
        '改完 Stack 参数报错时随时在配置文件还原为 `mixed`（或临时关闭 TUN 切回系统代理）。',
      ],
    },
    faqs: [
      {
        q: '为什么 sing-box 官方在最新版本中也默认推荐 mixed 栈？',
        a: '因为现实网络环境复杂，mixed 把占流量 90% 以上的 TCP 交给系统原生高速栈处理，同时利用 gVisor 解决不同操作系统内核对全锥 UDP 转发的碎片化差异，兼顾性能与稳定。',
      },
      {
        q: '选 gvisor 会不会导致我的电脑本地 IP 泄露给远端网站？',
        a: '不会。gVisor 只是在本机进程内部充当 TCP/IP 字节流重组工具，外部服务器看到的依然是你连接的机场落地节点 IP。',
      },
    ],
    references: [
      { label: 'sing-box TUN Stack 官方解释', url: 'https://sing-box.sagernet.org/configuration/inbound/tun/#stack' },
      { label: 'Mihomo TUN Stack 文档', url: 'https://wiki.metacubex.one/config/inbound/tun/' },
    ],
    relatedSlugs: [
      'clash-verge-rev-service-mode-and-tun-setup',
      'tun-mtu-1500-vs-1400-vs-9000-performance-tuning',
      'linux-tproxy-vs-tun-throughput-and-cpu-overhead',
    ],
    relatedBrands: [],
    diagramId: 'TK-SVG-07',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-072',
    slug: 'android-v2rayng-2027-fragment-and-mux-settings',
    shelf: 'C2',
    title: 'v2rayNG 高级参数别乱勾：Fragment 分片、Mux 多路复用与路由规则模板正确用法',
    seoTitle: 'v2rayNG高级设置指南：Fragment分片、Mux多路复用与路由规则模板',
    seoDescription: '解释安卓v2rayNG设置界面中Mux多路复用与TLS Fragment分片参数的真实底层机理，纠正在专线机场订阅下误开Mux反而降速的误区。',
    primaryKeyword: 'v2rayNG Fragment和Mux要不要开',
    searchIntent: '实操教程 / Android',
    lead: '用安卓端 v2rayNG 的朋友常在设置里看到一堆诸如“启用 Mux 多路复用”、“启用分片 (Fragment)”的高级开关。有人觉得开关开得越多速度越快，结果全勾选后反而加载页面变慢甚至频繁握手失败。',
    principleSummary: 'Mux 将多条小请求塞进单条物理连接省去了重复握手，但遇到丢包时会把所有流一起卡死（队头阻塞）且会破坏 XTLS Vision 流控；而 Fragment 专用于在直连强阻断环境下拆分 ClientHello SNI 字节包，在走专线机场中转时毫无必要。',
    sections: [
      {
        heading: 'Mux 与 Fragment 两大开关的是非边界',
        paragraphs: [
          '1. **启用 Mux 多路复用（机场用户默认关闭）**：当使用 VLESS Vision (`xtls-rprx-vision`)、Trojan 或原生 QUIC (Hysteria 2 / TUIC) 时，协议内部已包含流控或原生多路复用，再强行开启 Mux 轻则吞吐量暴跌、重则直接被服务端拒绝连接！只有极少数延迟极高且专门配合兼容服务端开小包网页并发时才考虑实验。',
          '2. **分片 (Fragment)（专线中转用户保持关闭）**：Fragment 把一个标准 TLS ClientHello 包人为拆成几段加延迟发出去对抗 SNI 阻断，这会让每次 TLS 握手凭空慢上百毫秒，且只能用于特定直连节点抗干扰，在 IEPL/IPLC 专线入口下纯属画蛇添足。',
        ],
        bullets: [
          'v2rayNG 普通日常订阅，只需配置好「分应用代理」与「预定义路由规则（绕过局域网及大陆地址）」。',
          '及时更新 v2rayNG 内置的 geosite.dat 与 geoip.dat 规则库保证分流精准。',
        ],
      },
      {
        heading: 'v2rayNG 推荐基础路由与本地规则资产校验思路',
        paragraphs: [
          '与其折腾底层 Mux 和 Fragment，在 v2rayNG「路由设置」里配置一条简洁清晰的大陆白名单规则，效果远更稳定。',
        ],
        codeBlock: {
          lang: 'json',
          title: 'v2rayNG Xray 路由直连核心规则结构',
          code: `{
  "domainStrategy": "IPIfNonMatch",
  "rules": [
    { "type": "field", "ip": ["geoip:private", "geoip:cn"], "outboundTag": "direct" },
    { "type": "field", "domain": ["geosite:private", "geosite:cn"], "outboundTag": "direct" }
  ]
}`,
        },
      },
      {
        heading: '更新 v2rayNG 规则资源与核对官方渠道',
        paragraphs: [
          '定期点开菜单「Geo 资产文件更新」或下载可信发布版，防止几个季度前的旧 GeoSite 漏掉新注册的国内网盘或视频加速域名。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '在 v2rayNG 里把 Mux 和 Fragment 勾上测试后，原本好好的 VLESS 节点全部连不上或网页慢如蜗牛。',
      diagnosis: [
        'VLESS Vision 与部分服务端架构在设计上硬性排斥客户端擅自叠加传统 Mux 包装，会直接触发协议校验失败断开。',
        '立刻进入 v2rayNG「设置」，关闭「启用 Mux 多路复用」和「启用分片 (Fragment)」，重新测试连接即可秒恢复。',
      ],
    },
    riskAndRollback: {
      riskNote: '网上大量非官方渠道流通所谓“魔改满血提速版 v2rayNG APK”，极易夹带广告或暗中盗取节点订阅链接。',
      rollbackSteps: [
        '仅从官方 GitHub `2dust/v2rayNG` Releases 获取安装包并核对签名与 SHA-256。',
        '高级参数保持系统默认关闭态，遇到问题先回退「设置」中的默认勾选。',
      ],
    },
    faqs: [
      {
        q: '为什么有的教程教我开 Fragment 就能复活某些被墙的直连 IP？',
        a: '因为直连海外公网无中转VPS时，如果服务器IP本身没封但TLS握手SNI被识别，Fragment通过打碎首包能临时绕过部分检测；但对于商业机场提供的境内入口专线中转节点，完全不需要也不可用。',
      },
      {
        q: 'v2rayNG 里的“开启本地 DNS”和“Sniffing 流量探测”建议开吗？',
        a: '默认开启流量探测 (Sniffing) 和规范设置本地直连/防泄漏 DNS 可以帮助正确按域名分流，建议保留默认打开。',
      },
    ],
    references: [
      { label: 'v2rayNG 官方 GitHub 仓库', url: 'https://github.com/2dust/v2rayNG' },
      { label: 'Xray-core Mux 与 Fragment 文档', url: 'https://xtls.github.io/config/outbound.html' },
    ],
    relatedSlugs: [
      'vless-vision-flow-and-tls-in-tls-mitigation',
      'sing-box-multiplex-smux-yamux-h2mux-guide',
      'android-cmfa-clash-meta-setup-and-per-app-proxy',
    ],
    relatedBrands: [],
    diagramId: 'TK-SVG-10',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-073',
    slug: 'karing-unified-singbox-client-cross-platform',
    shelf: 'C2',
    title: '一套配置通吃全端：Karing 客户端如何用 sing-box 内核兼容导入 Clash 机场订阅？',
    seoTitle: 'Karing客户端教程：基于sing-box全平台兼容Clash机场订阅指南',
    seoDescription: '介绍Karing跨平台开源客户端如何用极简UI结合sing-box内核直接导入并转换Clash YAML机场订阅，包含新手与专家分流模式切换要点。',
    primaryKeyword: 'Karing导入Clash机场订阅教程',
    searchIntent: '客户端教程 / 新秀工具',
    lead: '如果你同时用着 iPhone、安卓手机、Windows 电脑和 Mac，想找一款完全免费、全端界面长得几乎一样、直接兼容各种机场 Clash 订阅链接、同时底层又跑最新 sing-box 核心防 iOS 杀后台的客户端，Karing 是非常值得关注的新秀。',
    principleSummary: 'Karing 在本地内置了轻量化的订阅解析转换层：用户输入任意机场下发的 Clash YAML、Base64 或 sing-box 订阅链接后，自动将其转换为遵循 1.11+ 规范的 `.srs` 路由策略交由内嵌 sing-box 引擎运行。',
    sections: [
      {
        heading: '新手模式 vs 专家模式：Karing 的双层分流逻辑',
        paragraphs: [
          'Karing 的精妙之处在于「规则自动接管」：许多机场自带的 Clash YAML 订阅里写满了几千行各自定制的繁杂规则，在 iOS 上极易超内存。Karing 默认允许用户选用软件内置统一维护的高效精简 `.srs` 规则集（新手模式），直接只从机场订阅中提取“节点列表”使用。',
          '这样一来，你在 5 个设备导入不同机场时，分流规则完全统一且极其省内存；如果确实想保留原机场特有的流媒体分组规则，再前往设置切至专家/兼容自定义规则模式即可。',
        ],
        bullets: [
          '支持 iOS (App Store 外区免费下载)、Android、Windows、macOS 与 Linux 全平台。',
          '备份与导出只需生成一个小体积配置快照即可在各端无缝还原。',
        ],
      },
      {
        heading: '排查 Karing 导入订阅时规则集与节点加载日志',
        paragraphs: [
          '初次导入机场链接后，可对照如下清单检查“配置文件 → 节点与分流规则”是否正常解析出了所有协议节点与区域分流组。',
        ],
        codeBlock: {
          lang: 'json',
          title: 'Karing 内部生成的核心 sing-box 规则参考结构',
          code: `{
  "route": {
    "final": "select_out",
    "rules": [
      { "ip_is_private": true, "outbound": "direct" },
      { "rule_set": ["geosite-cn", "geoip-cn"], "outbound": "direct" }
    ]
  }
}`,
        },
      },
      {
        heading: '结合中国区直连规则防止海外流量误消耗',
        paragraphs: [
          '在软件「分流设置」中确认“绕过大陆 / 中国直连”已开启且规则更新为最新日期；国内软件和网盘切勿误划进默认代理组。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '导入某家机场订阅后，Karing 首页提示“找不到可用分流规则集”或连接时报错下载 .srs 失败。',
      diagnosis: [
        '在无代理的纯裸网环境下首次启动 Karing，从 GitHub 拉取默认远程规则集可能会被网络超时阻断。',
        '先打开软件内“首次引导直连拉取镜像”或临时切换到全局直连先连上机场节点，再点一次「更新规则集」缓存到本地即可。',
      ],
    },
    riskAndRollback: {
      riskNote: '如果某家机场专门在自己原始 YAML 里写了非常特殊的公司业务直连或自定义分流，切到“仅用软件内置简化分流”后会丢失原订阅的定制策略组。',
      rollbackSteps: [
        '随时可在 Karing 设置里关闭“覆盖原订阅分流”并重导配置，或者切回原生 Clash Verge Rev。',
        'iOS 端在切换复杂规则时留意观察系统内存波动，保持规则集轻量化。',
      ],
    },
    faqs: [
      {
        q: 'Karing 的 iOS 版也需要外区 Apple ID 下载吗，收费吗？',
        a: '是的，与 Shadowrocket 一样需要个人外区 Apple ID 在 App Store 下载，但 Karing 本身基础全功能完全免费无广告，不像小火箭需要内购购买。',
      },
      {
        q: 'Karing 支持我们核心库里所有 20 家机场的 VLESS 和 Trojan 吗？',
        a: '完全支持，因为底层就是现代 sing-box 引擎，除了 VLESS 和 Trojan 外还原生支持 Hysteria 2、TUIC v5、SS-2022 与 AnyTLS。',
      },
    ],
    references: [
      { label: 'Karing 官方跨平台站点', url: 'https://karing.app/' },
      { label: 'sing-box 官方生态集成列表', url: 'https://sing-box.sagernet.org/' },
    ],
    relatedSlugs: [
      'ios-stash-karing-singbox-battery-and-memory-limit',
      'sing-box-1-11-srs-rulesets-and-dns-refactor',
      'flclash-cross-platform-mihomo-architecture',
    ],
    relatedBrands: [],
    diagramId: 'TK-SVG-09',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-074',
    slug: 'clash-verge-rev-auto-update-and-backup-sync',
    shelf: 'C2',
    title: '换电脑不重配：Clash Verge Rev 本地配置文件结构、WebDAV 加密同步与便携模式实战',
    seoTitle: 'Clash Verge Rev配置文件备份与迁移教程：WebDAV同步与便携模式',
    seoDescription: '定位Clash Verge Rev在Windows/macOS/Linux的配置目录结构，讲解安全使用WebDAV脱敏备份、便携模式(.config)免安装及重装一键恢复流程。',
    primaryKeyword: 'Clash Verge Rev WebDAV备份与迁移',
    searchIntent: '效率运维 / 配置备份',
    lead: '每次重装系统或更换新笔记本时，最让人头疼的就是重新找回机场订阅地址、重敲一遍精心调试的扩展规则和全局覆写脚本。掌握 Clash Verge Rev 的本地存储结构与 WebDAV 备份能让你两分钟满血迁移。',
    principleSummary: 'Clash Verge Rev 将所有订阅记录、扩展脚本、全局合并项及核心设置集中保存在用户配置目录（如 Windows `%APPDATA%\\io.github.clash-verge-rev.clash-verge-rev`）中，通过打包导出/WebDAV 同步即可无损转移全套状态。',
    sections: [
      {
        heading: '定位跨平台配置文件夹与核心文件含义',
        paragraphs: [
          '在 Windows 上配置目录位于 `%APPDATA%\\io.github.clash-verge-rev.clash-verge-rev`（或老版本路径）；macOS 位于 `~/Library/Application Support/io.github.clash-verge-rev.clash-verge-rev`；Linux 位于 `~/.local/share/io.github.clash-verge-rev.clash-verge-rev`。',
          '目录内 `profiles.yaml` 存放你的订阅索引树与选中策略，`verge.yaml` 存放主题、端口、代理开关设置，`profiles/` 子文件夹则存放各订阅拉取到的具体节点 YAML 与你的扩展脚本。',
        ],
        bullets: [
          '如需在 U 盘直接运行“绿色便携模式”，只需在官方 Portable 版解压根目录新建 `.config` 文件夹（或按官方说明创建便携标识）即可把所有配置锁在同级目录中。',
          '同步 WebDAV 时建议选择支持个人高强度密码的私有网盘或自建加密存储，切忌放进多人共享文件夹。',
        ],
      },
      {
        heading: '一键打包备份核心个人规则与校验目录指令',
        paragraphs: [
          '在重新安装系统前，可用命令行快速定位配置目录并打成加密归档包，避开缓存日志与庞大的二进制 Geo 数据库减小体积。',
        ],
        codeBlock: {
          lang: 'powershell',
          title: 'Windows 定位并备份 Clash Verge Rev 核心配置文件',
          code: `$cfgDir = Join-Path $env:APPDATA "io.github.clash-verge-rev.clash-verge-rev"
if (Test-Path $cfgDir) {
  Get-ChildItem $cfgDir | Select-Object Name, Length
  # 备份核心 YAML 与 profiles 目录（排除临时大日志）
  Compress-Archive -Path "$cfgDir\\verge.yaml", "$cfgDir\\profiles.yaml", "$cfgDir\\profiles" \`
    -DestinationPath "$env:USERPROFILE\\Desktop\\verge-backup.zip" -Force
}`,
        },
      },
      {
        heading: 'WebDAV 同步设置与冲突预防',
        paragraphs: [
          '在 Verge「设置 → 备份设置」填写个人 WebDAV 地址、账号密码后，先点击“上传备份”，在新电脑装好软件后填写同组凭证点“恢复备份”即可秒级还原；注意避免多台电脑同时自动上传相互覆盖，一般建议主力机上传、备用机拉取。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '恢复 WebDAV 备份到新电脑后，重启软件发现服务模式 TUN 依然打不开。',
      diagnosis: [
        '备份只还原了个人订阅、脚本和设置项，Windows 系统服务 (`Service Mode`) 属于系统级后台安装组件，无法跨电脑直接复制生效。',
        '在新电脑恢复配置后，前往「设置 → Clash 设置」重新点一次安装服务模式激活即可。',
      ],
    },
    riskAndRollback: {
      riskNote: '备份包里的 `profiles.yaml` 包含明文机场订阅链接 Token，如果把这个备份 ZIP 随手上传到公网网盘公开链接或公开 GitHub 仓库，会立刻泄露全部机场权限。',
      rollbackSteps: [
        '把离线备份包加上 7z/AES-256 压缩密码后保存在私人加密盘中，迁移完毕即刻清理桌面临时压缩包。',
        '若怀疑包含订阅的文件不慎外泄，立即登录机场后台重置全部订阅链接。',
      ],
    },
    faqs: [
      {
        q: 'Windows 和 macOS 之间可以直接共用同一份 WebDAV 备份恢复吗？',
        a: '订阅清单、扩展脚本与基本设置可以通用；但如果原电脑设置了针对特定盘符或 Windows 专用路径的覆写参数，恢复到 Mac 后需微调对应路径并重装 Helper。',
      },
      {
        q: '便携版 (Portable) 和安装版 (Installer) 选哪个好？',
        a: '常规个人电脑推荐安装版，开机自启与 Service Mode 集成最省心；需要在公司临时环境免安装 U 盘随插随用时才选便携版。',
      },
    ],
    references: [
      { label: 'Clash Verge Rev 官方配置与便携指南', url: 'https://www.clashverge.dev/' },
      { label: 'Clash Verge Rev GitHub 仓库', url: 'https://github.com/clash-verge-rev/clash-verge-rev' },
    ],
    relatedSlugs: [
      'clash-verge-rev-service-mode-and-tun-setup',
      'mihomo-override-script-js-and-yaml-merge',
      'subscription-token-leakage-emergency-playbook',
    ],
    relatedBrands: [],
    diagramId: 'TK-SVG-07',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-075',
    slug: 'browser-switchyomega-zeroomega-profile-split',
    shelf: 'C2',
    title: '只想让特定工作浏览器走代理？ZeroOmega (SwitchyOmega 继任者) 配合本地端口精准分流',
    seoTitle: 'ZeroOmega教程：替代SwitchyOmega实现浏览器局部代理分流',
    seoDescription: 'Chrome全面强制Manifest V3后原版SwitchyOmega失效，本文演示使用活跃开源继任者ZeroOmega配合本地端口让特定浏览器窗口独立走代理。',
    primaryKeyword: 'ZeroOmega配置浏览器局部代理',
    searchIntent: '轻量场景 / 浏览器代理',
    lead: '有些开发者平时电脑并不想开启全局系统代理或 TUN（怕影响内网编译、下载或者其他游戏），只希望单独开一个 Chrome/Edge 工作窗口走本地 7890 端口查阅海外资料。由于 Chrome 已停用老版 Manifest V2 扩展，SwitchyOmega 必须换成 ZeroOmega。',
    principleSummary: 'ZeroOmega 基于 Chrome Manifest V3 `chrome.proxy` API 接管当前浏览器自身网络栈，完全不改动 Windows/macOS 系统全局设置；通过情景模式切换，你可以让一个 Chrome 用户配置直连国内、另一个配置专用局部代理端口。',
    sections: [
      {
        heading: 'ZeroOmega 局部接管与“系统直连 + 局部代理”双开思路',
        paragraphs: [
          '前提步骤：先在后台运行 Clash Verge Rev / v2rayN 核心，但**关闭「系统代理」与「TUN 模式」**，仅保持核心在 `127.0.0.1:7890` 静默监听。此时电脑所有其他软件全走物理直连。',
          '接着在专门用来跨境办公或跑 AI 的 Chrome Profile 里面安装开源扩展 **Proxy SwitchyOmega 3 (ZeroOmega)**，新建一个情景模式指向 `HTTP 127.0.0.1:7890`（或 SOCKS5），并导入社区 Auto Switch 规则列表，即可做到浏览器内精准分流而零系统侵入。',
        ],
        bullets: [
          '记住绝对不要在多个互相冲突的浏览器扩展里同时争夺代理控制权。',
          'ZeroOmega 仅控制该浏览器自身，对于终端 CLI 依然需要环境变量或单独开代理。',
        ],
      },
      {
        heading: 'ZeroOmega Auto Switch 情景分流与 Chrome 启动参数双方案',
        paragraphs: [
          '如果连扩展都不想装，直接通过命令行带 `--proxy-server` 参数配合 `--user-data-dir` 拉起一个彻底隔离的独立工作 Chrome 实例同样非常干脆。',
        ],
        codeBlock: {
          lang: 'powershell',
          title: '免插件拉起独立走本地 7890 代理的隔离工作 Chrome',
          code: `# 仅针对这一个隔离用户目录的 Chrome 窗口生效，不影响主力日常浏览器
& "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe" \`
  --user-data-dir="$env:LOCALAPPDATA\\Chrome-Work-Proxy" \`
  --proxy-server="http=127.0.0.1:7890;https=127.0.0.1:7890" \`
  --proxy-bypass-list="localhost;127.0.0.1;192.168.*.*"`,
        },
      },
      {
        heading: '防 WebRTC 与 DNS 泄露的一点额外叮嘱',
        paragraphs: [
          '纯 HTTP 浏览器局部代理模式下，千万检查 Chrome 设置里的「安全 → 使用安全 DNS」是否误开启了内置 DoH（如果开了内置 DoH 且域名未直连，会绕开代理直接从物理网卡发 DNS）；同时排查浏览器 WebRTC 策略防真实内网 IP 暴露。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '安装 ZeroOmega 并开启代理情景模式后，访问网页报错 ERR_PROXY_CONNECTION_FAILED 或扩展图标显示黄色叹号。',
      diagnosis: [
        '核对浏览器报错是否因为桌面端代理客户端忘记启动，或本地端口填写与软件里的 `mixed-port` 不一致。',
        '若启用了 ZeroOmega 的「自动切换 (Auto Switch)」但提示找不到规则列表，先切到固定代理模式去拉取一次远程 AutoProxy 规则集再切回自动模式。',
      ],
    },
    riskAndRollback: {
      riskNote: '网上第三方应用商店存在不少名字高度相似、暗中收集浏览历史或注入返利广告的伪冒 SwitchyOmega 扩展，务必核对开发者源。',
      rollbackSteps: [
        '认准 GitHub 开源项目 `suziwen/ZeroOmega` 及其对应的官方 Chrome Web Store 链接安装。',
        '若网页彻底打不开，点开扩展图标一键切回「直接连接 (Direct)」即可立刻解除控制。',
      ],
    },
    faqs: [
      {
        q: '为什么 Chrome Web Store 里老版本的 SwitchyOmega 被提示即将下架停用？',
        a: '因为 Google 强制推行 Manifest V3 扩展架构，停更多年的原版 FelisCatus/SwitchyOmega 仍停留在 V2；社区开发者接力重构了支持 MV3 的 ZeroOmega 作为无缝继任者。',
      },
      {
        q: '用 ZeroOmega 连 127.0.0.1:7890 时，选 HTTP 协议好还是 SOCKS5 协议好？',
        a: '在浏览器内两者皆可且都会由浏览器将完整域名交由本地代理核心解析（Chrome 会把域名发往 SOCKS5 远程端）；配合 Clash mixed-port 选择 HTTP 或 SOCKS5 均可正常工作。',
      },
    ],
    references: [
      { label: 'ZeroOmega 官方 GitHub 开源仓库', url: 'https://github.com/suziwen/ZeroOmega' },
      { label: 'Chromium 网络代理启动参数规范', url: 'https://www.chromium.org/developers/design-documents/network-settings/' },
    ],
    relatedSlugs: [
      'windows-proxy-registry-cleanup-after-unclean-exit',
      'webrtc-stun-ip-leak-in-browsers-and-electron',
      'browser-ech-http3-bypassing-system-proxy-audit',
    ],
    relatedBrands: [],
    diagramId: 'TK-SVG-09',
    updatedAt: '2026-12-10',
  },
];
