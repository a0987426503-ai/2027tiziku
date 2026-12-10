import type { FullArticleRecord } from '@/types/core';

export const BATCH_07_ARTICLES: FullArticleRecord[] = [
  {
    id: 'TK-151',
    slug: 'home-lab-reverse-proxy-and-bypass-local-domains',
    shelf: 'C4',
    title: '内网域名 `*.home.arpa` 与自建服务走代理绕一圈？本地 DNS 重写与内网域名绝对直连规范',
    seoTitle: '内网域名走代理绕路hosts与DNS直连：RFC 8375 home.arpa防劫持规范',
    seoDescription: '解决在HomeLab中给自建NAS/PVE配好内网反向代理域名后却意外飞往机场节点导致绕路超时的故障，讲解RFC 8375规范域名home.arpa及Mihomo/sing-box内网直连DNS重写配置。',
    primaryKeyword: '内网域名走代理绕路hosts与DNS直连',
    searchIntent: 'HomeLab / 内网域名',
    lead: '给家里的群晖 NAS、Immich 相册或者 Proxmox 配好一套清爽的 Nginx/Caddy HTTPS 内网域名访问之后，刚连上代理软件一刷新浏览器，瞬间跳出超时的错误提示——查看代理内核的连接日志差点气笑：这个原本就躺在脚边机柜里的内网域名 `nas.home.arpa`，竟然正尝试翻越海峡跑去香港机场出口外面找它自己！',
    principleSummary: '国内大多数代理规则集默认只靠 `GEOIP` 判断标准公网私网 IP 段 (`192.168.0.0/16` 等)，而当你用自定义内网域名访问它们时，**如果你没在代理内核前置的 `fake-ip-filter` 与 `nameserver-policy` 中放行你的私域后缀**，请求就会直接被代理当作普通未知英文域名吞进 Fake-IP 虚拟段（`198.18.0.x`）或者交给 `8.8.8.8` 公共海外 DNS 查询——外网哪里查得到你家路由器的私网 IP？按照 **RFC 8375** 标准，专为非公开家庭内网保留的顶级域是 **`.home.arpa`**（千万避开极易和苹果 mDNS 冲突的 `.local`）。',
    sections: [
      {
        heading: '停止使用 `.local` 当内网反向代理后缀：为什么 RFC 8375 推崇 `.home.arpa`',
        paragraphs: [
          '不少教程喜欢随手给内网机器起名叫 `nas.local` 或 `pve.lan`。实际上 **`.local` 被 IETF RFC 6762 严格预留给了苹果 Bonjour 与局域网零配置组播发现 (mDNS)**，Windows/macOS 收到 `.local` 域名时会绕过正常路由器单播 DNS 去发全网广播，导致在挂着代理与跨网段情况下解析极不稳定甚至卡几秒超时！',
          '因此 IANA 与 IETF 在 RFC 8375 中正式确立 **`.home.arpa`** 为家庭及小型局域网内部专用的无冲突唯一保留域（比如 `nas.home.arpa`、`git.home.arpa`）。如果你刚好还使用你自己购买的真实公网合法域名做内网泛解析 HTTPS 证书（Split-Horizon DNS 水平分割解析），也必须在本地路由器与代理核心显式声明内网直达路线。',
        ],
      },
      {
        heading: 'Mihomo 中防止内网域名误入 Fake-IP 及指派本地路由 DNS 解析示范',
        paragraphs: [
          '正确治本包含三层同步设防：**第一，把 `*.home.arpa`（及你自定义的公网内网泛域）加入 `fake-ip-filter` 跳过虚拟映射**；**第二，通过 `nameserver-policy` 让它问向家里运行了本地解析的路由器主 DNS（比如 `10.27.42.1`）**；**第三，规则列表置顶放行 `DIRECT`**（也可以同步在 `hosts:` 模块下直接写死免查 DNS）。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo 内网自建域防绕路规则 + nameserver-policy 配置片段',
          code: `dns:
  enable: true
  enhanced-mode: fake-ip
  fake-ip-filter:
    - '*.home.arpa'
    - '*.internal.example.com'
  nameserver-policy:
    '*.home.arpa': '10.27.42.1'   # 指向家里本地 dnsmasq/AdGuard Home

rules:
  - DOMAIN-SUFFIX,home.arpa,DIRECT
  - DOMAIN-SUFFIX,internal.example.com,DIRECT`,
        },
      },
      {
        heading: '使用真公网域名的 Split-DNS（公私双面解析）在开启代理时防泄露注意',
        paragraphs: [
          '如今许多极客喜欢买一个自己的正规域名（如 `*.lab.yourdomain.com`）并用 ACME DNS-01 申请好合法通配符 TLS 证书放在家里反代实现满屏绿锁，外出通过公网或穿透访问、在家里直接内网 IP 访问。当人在家里开启机场代理时，一旦代理软件绕过本地路由器直接拿你的域去问公共海外 DoH（比如 `1.1.1.1`），公共 DoH 只会给你回一个外网端口映射 IP 造成内网绕一大圈甚至回流失败！因此务必通过上面演示的 `nameserver-policy` 把这个特定子域精确留在本地内网 DNS 处理。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我在 Mihomo 写完 `*.home.arpa` 放行规则并保存之后，电脑终端用 dig 还是查到了 `198.18.0.x` 或超时查不到内网 IP。',
      diagnosis: [
        '查一下电脑操作系统与浏览器的「加密 DNS (DoH)」开关是不是偷偷开着，导致 Chrome 绕开了本地路由器下发的内网 DNS 和代理核，独自跑到外面找 `8.8.8.8` 问你家 `nas.home.arpa` 地址去了。',
        '用终端执行 `dig nas.home.arpa @10.27.42.1` 直接单点询问你家里路由器 DNS 本身确认是否已正确配好了本地静态 `A` 记录解析，确认路由器侧无误后清系统 DNS 缓存重测。',
      ],
    },
    riskAndRollback: {
      riskNote: '不要因为偷懒省事，直接把一个没有做好隔离校验的全通配 `*` 号塞进 `nameserver-policy` 指回本地极简路由器 `192.168.1.1`，这会导致全站海外域名瞬间退回到向运营商光猫发出明文污染查询。',
      rollbackSteps: [
        '如果配置内网泛域名规则后造成自身原本的公网域名（主站博客、外部邮箱）也被误判留在局域网内，将精准子域名写细到具体三级前缀（如 `*.home.yourdomain.com` 而不是 `*.yourdomain.com`）。',
        '针对临时急需访问但又一时改不顺手的内网面板，直接在浏览器地址栏用其真实静态内网 IP (`http://10.27.42.10:8080`) 应急直连不受域名解析扰乱。',
      ],
    },
    faqs: [
      {
        q: '能不能直接在代理软件内置的 `hosts:` 段落里写死我家 NAS 的静态域名和 IP，不通过路由器 DNS？',
        a: '完全可以！而且这在电脑多环境移动时格外好用：例如你在外面连着酒店网络偶尔不想连回家，但如果在软件 `hosts:` 设置了仅本机已知内网地址并配合 `use-system-hosts: true` 或 `use-hosts: true`，在客户端直接原地截断解析并匹配 `IP-CIDR,10.27.42.0/24,DIRECT` 绕开，干净利落绝无泄露。',
      },
      {
        q: '为什么不能用 `.lan` 或者 `.home` 一定要用长得这么啰嗦的 `.home.arpa`？',
        a: '因为随着 ICANN 开放顶级域，很多看似虚构的小短后缀（比如 `.dev` 早已是 Google 正式顶级域、`.box` / `.zip` / `.app` 都成了真域名）或者 `.home`（曾长期存在公网查询抢注隐患与浏览器安全警告）都存在未来碰撞及 HSTS 隐患；只有 `.home.arpa` 是通过最高标准 RFC 8375 永久从全局公共互联网根域里锁死预留给家庭内网使用的绝对安全自留地。',
      },
    ],
    references: [
      { label: 'IETF RFC 8375: Special-Use Domain home.arpa.', url: 'https://datatracker.ietf.org/doc/html/rfc8375' },
      { label: 'Mihomo DNS nameserver-policy Configuration Docs', url: 'https://wiki.metacubex.one/config/dns/#nameserver-policy' },
    ],
    relatedSlugs: [
      'fake-ip-filter-essential-exclusions-list',
      'dns-leak-testing-and-fallbacks-leakage-fix',
      'ipv4-lan-subnet-conflict-with-company-vpn',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-22',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-152',
    slug: 'wireguard-home-vpn-plus-openwrt-outbound-proxy',
    shelf: 'C4',
    title: '出差在外用手机 WireGuard 连回家里 NAS 顺便复用家庭软路由专线出海：合规双跳拓扑',
    seoTitle: '手机连回家WireGuard复用软路由代理：MTU 1280调优与防火墙转发',
    seoDescription: '讲解如何合法配置家庭OpenWrt软路由充当WireGuard入站服务端，同时将出差在外的手机/笔记本流量安全接管至家里已有高速专线节点出站，包含MTU 1280调优、AllowedIPs配置与防火墙区域放行要点。',
    primaryKeyword: '手机连回家WireGuard复用软路由代理',
    searchIntent: '远程访问 / 移动互联',
    lead: '家里花心血搭了一台规则分流极度精准、绑着固定家宽的 OpenWrt 软路由，可一到出差、去酒店连公共 Wi-Fi，外面电脑既想顺畅访问家里 NAS 相册和开发机，又觉得给十几个出门带的设备各配一通繁琐订阅实在太累。其实只要有公网 IPv4（或 IPv6 DDNS），在家里路由开一个轻量 **WireGuard 服务端**，全手机电脑在外一跳连回家门，立刻原汁原味吃上家门口整套科学规则！',
    principleSummary: '这个架构被称为 **“内网穿透回流 + 网关复用代理出站 (Hairpin Proxy Gateway)”**。外部设备通过标准 WireGuard (`wg0`) 安全拨通家里软路由后，系统将这批发往 `0.0.0.0/0` 的穿透数据包送到软路由防火墙区域（必须把 `wg0` 划入受信任的 **`lan` Zone 或单独创建允许转发至 `wan` 且同时接受代理插件 `TProxy/TUN` 接管的转发区域**）；由于多了一重 WireGuard 加密头叠加内层隧道开销，必须严卡客户端 `MTU = 1280–1420` 防止外层公网出现大包丢包死锁，同时务必确保家宽上传带宽充足（受限点在家宽上行速率！）。',
    sections: [
      {
        heading: '理解吞吐瓶颈与“为什么手机看高清居然被家里的上行宽度卡住？”',
        paragraphs: [
          '在兴致勃勃把全套出差流量拉回家里软路由转一手之前，先算明白一笔绝对真实的物理带宽账：**当你在外地的酒店手机上看一个 4K 海外视频且通过 WireGuard 连回你家里软路由转接时，数据流必须经历 “海外机场 → 你家宽带下行 → 经过软路由再加密转成 WireGuard 走你家宽带上传发给酒店你的手机”**！',
          '这意味着，**决定你出差手机最终看视频到底能跑多快的上限，死死锁在你家里宽带的「物理上行带宽 (Upload Speed)」上！** 如果你家里是普通的百兆宽带仅有可怜 `30 Mbps` 上传、同时还有家人看微信或者 NAS 正在传文件，出差在外面再用这种回流模式看高码率资源绝对会卡；而若家里本来拉着 100Mbps+ 对等高上行甚至千兆高上传，平时出差查代码、用统一规则访问家里内网兼出海就舒适至极。',
        ],
      },
      {
        heading: 'OpenWrt WireGuard 区域打通及防止代理插件把 WG 流量直接放过漏掉',
        paragraphs: [
          '新手照抄搭完 WireGuard 经常踩进两个坑：第一，手机确实能 ping 通家里 `192.168.x.1` 和打开 NAS，可一访海外或百度就断网——全因为没把 `wg0` 的网段（如 `10.99.0.0/24`）放行转发并且没有告知代理插件（Nikki/OpenClash/HomeProxy）连同来自 `wg0` 接口或者该特定子网段一并抓进透明分流；第二，在酒店/高铁弱网连回家遇到小包正常大包卡住（打不开图片只刷文字），正是经典的 **MTU 黑洞**，将客户端 WireGuard 配置里的 `MTU` 降设为稳妥的 **`1280`** 或 **`1380`** 立马药到病除！',
        ],
        codeBlock: {
          lang: 'ini',
          title: '出差手机端 WireGuard 客户端防分片断流配置与服务端 OpenWrt 核心检验',
          code: `# === 1. 出差移动设备端 WireGuard Client 配置要点 ===
[Interface]
PrivateKey = <client-private-key>
Address = 10.99.0.2/24
DNS = 10.27.42.1        # 填家里内网路由/DNS接管IP (必须与家里LAN网段一致!)
MTU = 1280              # 保守压低MTU，防止叠加套娃代理引发运营商分片卡死

[Peer]
PublicKey = <home-openwrt-public-key>
Endpoint = ddns.yourdomain.com:51820
AllowedIPs = 0.0.0.0/0  # 全流量连回家庭软路由接管（若仅连回家内网不复用代理可写仅家里子网）
PersistentKeepalive = 25

# === 2. OpenWrt 终端核实 wg0 接口已被纳入代理与转发 Zone ===
# uci show firewall | grep -E "wg0|lan|masq"
# wg show`,
        },
      },
      {
        heading: '千万别错用“在家里国内跑 WireGuard 跨国去外网”：只用于国内安全同城/国内出差回家！',
        paragraphs: [
          '注意安全地理边界的彻底区别：这里讨论的是**你出差在国内各地（上海/北京/深圳出差酒店），通过国内干净公网连回同样在中国大陆境内的你家宽带路由器，再由你家里那台跑着合规 IEPL/IPLC 专线机场的软路由出去**——这段从外地酒店到家里的 WireGuard 运行在纯粹的国内公网内网互联场景，延迟低且几乎很少遇到跨海针对 WireGuard 魔数头部的强力审查封杀。切忌拿着国内手机想用同样裸奔 WireGuard 直接穿国境去连国外原生服务器，跨海极易瞬间惨遭限流丢包断连（如已在海外则顺畅无阻）。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '手机连回家 WireGuard 后能访问家庭路由器页面与内网 NAS，但打开一切外网网页全部超时，甚至连百度都不通。',
      diagnosis: [
        '查 OpenWrt「网络 → 防火墙」区域转发设定：如果把新建的 `wg` 接口放在独立区域却忘了配置 `允许从 wg 转发到 wan`，数据包到家门就被内网防火墙一刀截杀；最顺畅省心姿势是把 `wg0` 接口直接划进 **`lan` 区域**（或者专设高信任区域同时勾好允许去往 `wan` 与 `lan` 且保证开启该出口区域 `Masquerading` 伪装）。',
        '打开代理插件（如 Nikki / HomeProxy / OpenClash）的访问控制与监听范围：核实代理内核是不是仅仅勾选接管了 `br-lan`（经典 `10.27.42.0/24`）网段而直接无视漏过了 WireGuard 分配出的独立 `10.99.0.0/24` 网段！将 `10.99.0.0/24` 加入允许转发接管或者在拦截防火墙表中放行它即可。',
      ],
    },
    riskAndRollback: {
      riskNote: '家里开启向公网暴露的 DDNS + WireGuard 监听入口虽极其安全（无正确客户端公钥连敲门回包都没一滴、隐身不漏），但切记不要因为懒得管安全把家里宽带同一端口下连带着 `SSH 22` 或路由器管理后台网页 `80/443` 一并映射暴露去公网！公网入口门锁只允许保留唯一现代加密强认证协议端口。',
      rollbackSteps: [
        '如果在酒店发现连上 `AllowedIPs = 0.0.0.0/0` 回家之后酒店本身网页认证失效或者被限速卡死，先将手机 WireGuard 里的 `AllowedIPs` 缩窄为仅保留 `10.27.42.0/24`（仅回家用 NAS 不包揽手机外网上网）一秒隔离恢复手机本身客户端。',
        '在家里路由器修改端口转发或重启代理插件不畅时，用电脑单独先测试手机开着本地移动流量直连自己独立端客户端验证故障切面。',
      ],
    },
    faqs: [
      {
        q: '我家宽带是光猫公网 IPv4 都没有（在大内网 CGNAT 下面），能实现在外面连回家复用家里软路由吗？',
        a: '如果连公网 IPv4 也没有，首先查一下现在极高概率已经下发给每家宽带的 **原生动态公网 IPv6**！只要手机外出有 4G/5G（几乎全支持 IPv6）且家庭路由器配有 IPv6 DDNS，照样可以在 WireGuard Endpoint 直接填 IPv6 域名秒速直连回家丝滑零中转费用！实在双栈全死无公网，就得靠 Tailscale 等工具建立 DERP 中转或采用自己在外独立手机装好客户端直接连机场订阅更轻松高效。',
      },
      {
        q: '为什么说连回家里的 DNS 一定要写家里的路由器 IP（如 `10.27.42.1`），写公共 `223.5.5.5` 不行吗？',
        a: '不行！一旦写成了外面公网 `223.5.5.5`，你手机连回家发出的海外域名 DNS 查询全都在走家里直连跑去阿里问地址，不仅拿不到家里软路由的 Fake-IP 地址与国内智能内网域名解析（如 `.home.arpa`），还会导致原本靠 Fake-IP 与内嵌规则接管的代理彻底迷路失效或发生严重的 DNS 污染泄露！',
      },
    ],
    references: [
      { label: 'OpenWrt Official WireGuard Server Setup Guide', url: 'https://openwrt.org/docs/guide-user/services/vpn/wireguard/server' },
      { label: 'WireGuard Cryptokey Routing & MTU Specifications', url: 'https://www.wireguard.com/quickstart/' },
    ],
    relatedSlugs: [
      'ios-and-macos-tailscale-with-proxy-coexistence',
      'ipv4-lan-subnet-conflict-with-company-vpn',
      'pppoe-mtu-1492-vs-1480-pppoe-rfc4638',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-23',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-153',
    slug: 'cross-isp-peering-bottleneck-china-mobile-to-telecom',
    shelf: 'C4',
    title: '移动宽带连电信单线入口机场为什么比直连还慢？跨网结算带宽拥塞与多线 BGP 入口识别',
    seoTitle: '移动宽带连电信入口机场慢怎么解决：跨网拥塞瓶颈与BGP多线入口识别',
    seoDescription: '深入解释中国大陆三大基础运营商间跨网对等互联结算拥塞现状，阐明为什么家里拉着千兆移动宽带去连纯单线电信入口中转机时晚高峰掉包惨重，教你用多点测试辨别正牌三线BGP与分省专入节点。',
    primaryKeyword: '移动宽带连电信入口机场慢怎么解决',
    searchIntent: '网络科普 / 运营商互联',
    lead: '看到朋友推荐了一家口碑炸裂、他家里电信宽带跑得像飞一样稳的机场，自己兴致勃勃买了同一套套餐导入软件——结果回到家一连自家的“千兆中国移动免费赠送宽带”，好家伙！不仅晚上看个 1080p 卡成加载菊花，连带测个速都飘出一堆红色超时，甚至连直连海外服务器有时候都跑不过来。这不是人家骗你买假货，你大概率正硬生生撞在国内运营商之间那道无形的**跨网互联拥塞墙**上。',
    principleSummary: '国内几大基础骨干网（中国电信 `AS4134`、中国联通 `AS4837`、中国移动 `AS9808`）之间并不是免费无上限随便直通传输的！跨运营商交换数据需要依照**商业网间互联对等结算费用**（特别是历史长期存在“电信、联通跨去移动或移动跨回电信”的窄口径跨网互联点拥塞瓶颈）。如果你的手机或家宽是**移动宽带**，而那家廉价或偏科机场国内收流入口只买了一台便宜的**单线电信云主机或单一省份单线机器**——你在国内短短两百公里跨网撞关口的丢包率和延迟飙升，甚至比跨太平洋本身还可怕！',
    sections: [
      {
        heading: '理解“国内第一公里跨网堵塞”如何彻底毁掉昂贵的海外 IEPL 专线',
        paragraphs: [
          '一条完整机场链路的实际可用质量，适用物理学最残酷的短板水桶原理：**全链路总品质 = min(本机到机场国内入口这一段, 机场海外专线转发段)**。哪怕这家机场花了重金铺设延迟恒定 `3ms` 零丢包的奢华广港 IEPL 专线，只要你在进入那扇大门之前的“你家移动宽带 → 东莞电信单线入口”国内段跨网跳点因为网间结算限流出现 `15%` 的晚高峰丢包和 `120ms` 拥堵抖动，后面那条奢华物理专线也只能干瞪眼跟着一起窒息！',
          '更让移动宽带用户抓狂的是国内部分省移动宽带自身的“双层大内网穿透与 QoS”特性（外加俗称的墙中墙严控拦截未知跨境及部分高频非标跨省 UDP 回流），常常把不走正规 BGP 融合接入点的廉价单线单端口中转弄得生不如死。',
        ],
      },
      {
        heading: '三步鉴别到底是不是陷入“跨网单线拥塞陷阱”的测试方案',
        paragraphs: [
          '遇到某家机场同地区不同入口或者换用不同朋友宽带差距极大时，千万别盲目跟着客服参数瞎改配置！直接同时对比你手里现有入口节点与三网路由延迟/丢包曲线，马上就能揪出元凶：',
        ],
        codeBlock: {
          lang: 'bash',
          title: '本地运营商快速核查去往机场入口 IP 归属 ISP 及晚高峰跨网质量命令',
          code: `# 1. 提取你机场某几个主要节点的 server 真实入口域名解析出的当前 IP 地址
dig +short hk-entry.example.com

# 2. 查该国内入口 IP 到底是“单线电信/联通”还是“多线 BGP 融合数据中心”：
# （通过 whois / bgp.he.net 查询其归属 ASN：如果是纯 Chinanet AS4134 单独播报极可能是纯单线电信）
whois -h whois.radb.net <入口IP> | grep -i -E "origin|descr|netname"

# 3. 晚高峰 21:00 在移动家宽下执行 TCP 探测观察延迟与丢包：
# sudo mtr -rwzc 30 -T -P 443 <入口IP>`,
        },
      },
      {
        heading: '移动 / 广电 / 校园网用户的选线救命三大对策',
        paragraphs: [
          '如果你家里用的是**移动宽带、广电或长城等二级宽带**：第一条原则是**死磕找带有明确「三网 BGP 融合多线入口」或单独贴心划分出「移动直入专口（例如 `[广移入口-HK]` / `[苏移直连]`）」的主力大厂机场**（类似榜单中环球梯、闪跃等注重多入口三网均衡兼容性的梯队成员）；第二条原则是在面板中手动挨个试连它发下来的全部不同省份入口节点标签——许多大厂虽然同一批香港落地，前面常常同时挂着深圳电信入口、东莞移动入口、北京联通入口供分流选连，换一个同运营商本网入口往往延迟直接从 `150ms` 瞬间回落到安稳极致的 `18ms`！第三条原则是千万警惕不要被便宜低质小机场的“单一高防电信中转鸡”宣传迷惑掉进跨网坑。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '白天使用好好的机场，一到晚上八点整到十一点半准时全部延迟变红甚至卡断网页，切换手机联通 5G 热点瞬间又秒开。',
      diagnosis: [
        '这是典型的**当地宽带跨运营商网间出口晚高峰拥塞（或该单线入口机场机器晚高峰被单网带宽挤爆 / 移动 QoS 截断）**的明证！',
        '先在机场订阅列表中找寻有无其他地理位置或明确标注着与当前家庭宽带同运营商优化标签（例如 `移动/CMCC`、`三线BGP`、`Anycast`）的备用入口节点试连测试；若该机场全系只提供死磕单一电信入口且不具备容灾多入口，长痛不如短痛果断换用多线入口稳健机场（或保留备机保底）。',
      ],
    },
    riskAndRollback: {
      riskNote: '不要看到跨网慢就一拍脑袋乱去修改路由器的 `DNS` 或盲目跟风去拉高 Hysteria 2 的 `up/down` 发包率试图冲过跨网瓶颈！国内基础网间网关的 QoS 堵塞是物理排队的窄通道，往里面暴力超额猛砸 UDP 包只会直接触发自身宽带被更加狠辣的丢弃限流保护！',
      rollbackSteps: [
        '在发现移动家宽直连电信入口彻底拥塞时，第一时间切换面板同机场不同地域的替代中转入口（哪怕名义距离稍远一两百公里如从杭州转接同网入口，也远胜过堵死的本省跨网节点）。',
        '临时遇到极其紧急会议/代码部署却苦无本网合适入口时，立刻打开手头联通或电信手机 5G 热点救急过度，确保主线生产力工作绝不被家庭宽带跨网阻断。',
      ],
    },
    faqs: [
      {
        q: '为什么明明同一家机场同一个价格，电信入口能用得很便宜而正经三线 BGP 机房的机场就要贵很多？',
        a: '成本完全不是一个数量级！在国内商业 IDC 数据中心里，单拉一条普通的电信或联通大带宽机器租用费相当低廉；而要想在深圳、上海机柜拉入**高质量三线 BGP（电信+联通+移动同时高冗余不限速对等直连）**，运营商收取的跨网汇聚带宽与高防清洁接入费直接翻倍甚至贵数倍。一分钱一分带宽品质的商业规律在机房层绝对硬核生效。',
      },
      {
        q: '“广移（广东移动）+ 香港” 听说连海外直连速度也很猛？用移动直连需要吗？',
        a: '早年间部分地区移动出口到香港直连机房确实性价比惊人，但随着海量用户涌入以及运营商骨干网动态限流策略收紧，如今纯靠普通民用 CMNET 直连在晚高峰面对很多非 CMIN2 机房照样频繁绕行欧洲或者丢包卡死。对普通希望全天候“开箱即稳、拒绝折腾”的用户来说，**正宗三网 BGP 入口直进 IEPL 专线机场**依然是省心不掉链子的绝佳解法。',
      },
    ],
    references: [
      { label: 'PeeringDB Global Carrier Interconnection & Peering Exchange Directory', url: 'https://www.peeringdb.com/' },
      { label: 'Hurricane Electric BGP Toolkit (China ASN Routing Visualization)', url: 'https://bgp.he.net/' },
    ],
    relatedSlugs: [
      'cn2-gia-as9929-cmin2-three-carriers-guide',
      'bgp-anycast-edge-ingress-and-latency-trap',
      'iepl-iplc-vs-bgp-transit-physical-routing',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'shandianshu'],
    diagramId: 'TK-SVG-19',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-154',
    slug: 'openwrt-flash-wear-and-tmpfs-log-protection',
    shelf: 'C4',
    title: '防止代理日志写死路由器闪存！将 Mihomo/sing-box 缓存与日志全面挂载到 `/tmp` (`tmpfs`)',
    seoTitle: 'OpenWrt代理日志写满闪存挂载tmpfs：保护SPI/eMMC寿命与防overlay爆仓',
    seoDescription: '解析硬路由SPI NOR或低端eMMC闪存因长期在/etc下写代理实时日志与频繁刷新cache.db而快速写爆overlay或耗尽寿命变砖的风险，提供挂载/tmp内存盘与调整log-level实操规范。',
    primaryKeyword: 'OpenWrt代理日志写满闪存挂载tmpfs',
    searchIntent: '硬件延寿 / 软路由运维',
    lead: '买了一台精致刷好了 OpenWrt 的硬路由或小盒机稳稳放柜子里当旁路由，平时顺手打开软件的 Debug 级访问日志记录，或者任凭内核每分钟几十次狂刷新 `cache.db` 到物理盘。不出三个月到半年，某天路由器突然卡死、连管理后台配置更改都死活保存不了——SSH 上去敲一行测试才知道：这颗珍贵的路由闪存要不就是被庞大日志塞满变成 **只读保护态 (`Read-only file system`)**，要不就是擦写次数提前寿终正寝直接写出了物理坏块！',
    principleSummary: '消费级家用路由器搭载的 SPI NOR/NAND Flash 乃至入门 eMMC 存储颗粒不像企业级固态硬盘拥有庞大的磨损均衡余量，它们的**擦写寿命极其有限且空间极为珍贵（往往仅仅几十到两百 MB）**。代理软件在高频网络穿透下每秒产生成百上千条访问记录、DNS 解析缓存与连接选中持久化写入；工程第一护盘铁律就是将**全部易失高频读写文件（日志 `.log`、运行时临时 `.db` 缓存、统计文件）全部强行指派进基于系统 RAM 虚拟的内存盘 `/tmp` (`tmpfs`)**——内存条不怕反复读写且断电自然清空干净无痕，把宝贵的闪存只留给静态规则程序与最终配置定稿。',
    sections: [
      {
        heading: '一眼辨别哪些目录正在狂吃路由器的实体 Flash 寿命',
        paragraphs: [
          '在 OpenWrt 系统中，`/tmp` 默认被安全地挂载在内存 **`tmpfs`** 之上，速度飞快且绝对不磨损一丁点芯片颗粒；而 `/etc`、`/usr`、`/var` 的部分子路径往往实际落户于实体可写闪存区域 **`/overlay`**。',
          '很多习惯写桌面软件移植过来的配置习惯直接写 `"path": "/etc/sing-box/cache.db"` 或 `"log-file": "/var/log/mihomo.log"`。每当客户端发起一个网页请求触发几千条 DNS/Fake-IP 表更新或者你调试时打开了 verbose 级别打印，这个文件就在闪存芯片同一个区块不停高频擦写覆盖，轻则撑爆剩几兆的 `/overlay` 让路由器瞬间瘫痪失去保存配置能力，重则让闪存芯片出现不可逆硬件坏道彻底变砖！',
        ],
      },
      {
        heading: 'Mihomo 与 sing-box 零损伤挂载 `/tmp` 内存盘及精简日志级别配置实战',
        paragraphs: [
          '其实绝大多数时候（除非你重启路由器非常频繁到介意那次手工选节点的偏好丢失——而就算需要记忆最后选定节点，你也能配合开开机脚本定周期或只保存核心 `store_selected` 而切记**绝不把疯狂乱跳变的 `store_fakeip` 写死往闪存上塞！**），全面把日志降级到 `warning` 或 `error`，并将运行期临时缓存全部导向 `/tmp/`（或内存尚可时关掉冗余落地日志文件），闪存就能安全稳妥运行五年十年安然无恙。',
        ],
        codeBlock: {
          lang: 'bash',
          title: 'OpenWrt 终端核查分区物理挂载类型与迁移缓存文件至 /tmp 内存盘命令',
          code: `# 1. 检查路由器物理闪存 (/overlay) 与纯内存盘 (/tmp tmpfs) 空间使用与挂载点
df -hT /overlay /tmp

# 2. 若某老旧配置强行写死了将日志文件写入物理盘区域，安全替换为软链接指向 /tmp：
# (例：提前停止服务后，将原本日志路径清掉重建软链接至 /tmp/mihomo.log)
# rm -f /etc/mihomo/runtime.log && ln -s /tmp/mihomo-runtime.log /etc/mihomo/runtime.log

# 3. 配置文件内强烈规范日志级别为 warning，切忌长期挂着 debug/info 级别裸奔：
# log-level: warning`,
        },
      },
      {
        heading: '如果你有一台带大硬盘 x86 软路由（NVMe SSD）还需要这么纠结吗？',
        paragraphs: [
          '必须分清设备档次区别对待：如果你手头用着百元二手硬路由（16MB/128MB SPI Flash）或者微型树莓派插普通烂 SD 卡跑系统（SD 卡极度怕细碎高频日志随机擦写，半年写死两张卡毫不稀奇！），严格执行 **`/tmp` 全内存缓存 + 关闭持久化 Debug 日志** 是救命死命令！而如果使用的是配备正规百 GB 级企业级或主流 TLC NVMe/SATA 固态硬盘的 N100 软路由主机，SSD 主控具备极大损耗均衡容量与 TBW 写入耐久，允许安全地将重要 `cache.db` 或审计历史保留在 `/var/lib/` 硬盘目录以实现断电完美状态恢复（依然切忌常年打开全局海量 `debug` 全连接落盘！）。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我在 OpenWrt 界面点击修改保存任意网络选项，报错 failed to save: No space left on device 或 Read-only file system。',
      diagnosis: [
        '执行 `df -h /overlay` 查看 `/overlay` 是否早已变成 `100%` 满仓状态！然后运行 `du -ah /overlay | sort -rh | head -n 20` 揪出占用几十上百 MB 空间的那个元凶（极大概率是某个未轮转清除的 `openclash.log`、庞大的冗余 `GeoSite.dat` 重复备份或者下载失败留下的升级固件包）。',
        '一旦因为 `100%` 满导致文件系统降级成了只读或操作卡死，删除那个垃圾大日志并立刻重启路由器 (`reboot`) 让 JFFS2/F2FS 分区重新自检恢复可写态，接着把日志输出路径全面修正指向 `/tmp` 或直接禁用持久化落盘。',
      ],
    },
    riskAndRollback: {
      riskNote: '因为 `/tmp` 属于纯内存虚拟盘（通常最大分配物理内存的 50% 上限），千万注意别让程序在 **256MB 极小物理内存** 设备上同时开着极大不限大小的日志往 `/tmp` 无节制狂吐！否则虽然保护住了闪存不坏，却会在几天后直接吃光物理 RAM 导致整个路由器陷入 `OOM` 内核崩溃黑死！往 `/tmp` 写日志同样必须限制极低的 `log-level: warning` 与单文件轮转体积限制。',
      rollbackSteps: [
        '如果遇到 `/tmp` 空间也被莫名其妙的未知输出塞爆，在终端列出 `ls -lhS /tmp/` 查找最大文件先删除释放内存，检查对应服务配置将 `log-level` 从 `debug` 降回 `warning` 或 `error`。',
        '针对因误删某些必需静态内核模块导致无法启动，从先前备妥的 `sysupgrade -b` 配置档案回滚还原即可。',
      ],
    },
    faqs: [
      {
        q: '如果我把 `cache.db` 放在 `/tmp` 内存盘里面，岂不是每次路由器停电重启以后昨天手动挑过的节点全部丢失回原点了？',
        a: '确实会这样！这就是权衡：在无独立持久 SSD 的极小闪存硬路由里，如果非要保留选节点记忆，推荐做法是禁用会每秒高频改写的 `store_fakeip` 与海量历史日志写入（它们才是闪存杀手），只保留非常轻量、仅在你自己偶尔手动点击才发生一次写入的原生插件配置文件 UCI 提交（例如 HomeProxy/Nikki 修改节点记录保存在标准 UCI 配置中只会在你点击“保存应用”那一瞬间写几十字节！），从而把易失缓存全丢进 `/tmp` 实现零损耗兼顾断电记忆。',
      },
      {
        q: '“日志等级”设成 `warning` 以后，出问题我去软件里还能排查得出是谁连不上吗？',
        a: '可以！真正导致连接失败、规则解析语法错误或握手拒绝的致命故障在标准核心设计里均属于 **`error` 甚至 `warning` 级别**，一样都会乖乖记录显示给你；唯一被悄悄屏蔽不写入硬盘的，仅仅是每毫秒刷屏几百行“某台设备正在正常访问某正常域名某某正常直连”的海量废话常规记录 (`info/debug`)，省空间又安静！需要深查某一条疑难杂症时临时开两分钟调试模式抓完就关即可。',
      },
    ],
    references: [
      { label: 'OpenWrt Official Flash Layout & tmpfs Architecture', url: 'https://openwrt.org/docs/techref/filesystems' },
      { label: 'sing-box Experimental Cache File & Storage Guidance', url: 'https://sing-box.sagernet.org/configuration/experimental/cache-file/' },
    ],
    relatedSlugs: [
      'openwrt-openclash-fakeip-vs-redirhost-tuning',
      'sing-box-clash-api-and-cache-file-persistence',
      'openwrt-backup-and-rollback-before-proxy-upgrade',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'langwang'],
    diagramId: 'TK-SVG-21',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-155',
    slug: 'mac-mini-as-always-on-family-proxy-gateway',
    shelf: 'C4',
    title: '用闲置 Mac mini / Linux 小主机做零折腾透明网关：开启 IP 转发与 Clash 局域网共享模式',
    seoTitle: 'Mac mini开启allow-lan做局域网网关：免刷OpenWrt做家庭透明代理中心',
    seoDescription: '不必买新软路由或折腾易变砖的虚拟机固件，教你把家里闲置的Mac mini、旧MacBook或轻量Linux小主机利用allow-lan与系统内核转发直接变成性能溢出的家庭代理网关。',
    primaryKeyword: 'Mac mini开启allow-lan做局域网网关',
    searchIntent: '极客方案 / 旁路由替代',
    lead: '家里桌上正好常年插着电跑下载、挂相册或当小服务器的闲置 **Mac mini**（或者随手装了 Ubuntu 的 Nuc 小主机），真有必要再去花好几百买个多网口工控机专门学刷什么 OpenWrt、ESXi 和一堆插件吗？其实只要三步调通，你面前这台功耗只有几瓦、单核性能和硬件加密引擎彻底吊打一切百元路由器的 Mac mini，本身就是一台强到离谱的零折腾原生家庭透明网关！',
    principleSummary: '任何带有线千兆网口、能运行现代桌面级 **`Clash Verge Rev` / `Surge Mac` / `Stash Mac` / `sing-box`** 的桌面主机或 Mac 电脑，天然具备充当局域网网关的全部硬件能力。分流应用大致有两级清晰落地方案：**轻量级共享代理口（最稳免改系统内核）**——仅在客户端开启 **`allow-lan: true`** 暴露局域网混合端口 `7890`，让有需要的设备（Apple TV/手机/同事电脑）在 Wi-Fi 设置里面直接填写这台小主机的局域网 HTTP 代理；**全透明三层接管网关模式（免终端手动配端口）**——打开宿主机系统内核 `net.inet.ip.forwarding=1` 与代理客户端自带增强模式 / TUN 增强网关模式，让局域网其他设备像用正统旁路由一样只需填写 Mac mini 的 IP 作「网关 + DNS」直接全自动科学转发。',
    sections: [
      {
        heading: '极简安全之选 vs 完整透明网关模式取舍对比',
        paragraphs: [
          '如果你只需要解决客厅电脑、Apple TV 电视盒浏览商店下载以及其它零散移动设备的常规上网需求：**强烈建议直接使用「局域网 HTTP 代理端口共享模式 (`allow-lan: true`)」**。不需要去改写宿主机底层深邃复杂的 `pfctl` 防火墙转发规则，也不会在 macOS 每次大系统升级后遭遇自定义网络内核启动脚本失效的风险！所有国内直连流量在需要设备端几乎完全零接管、故障时把对方代理开关点回“关闭”半秒退干净。',
          '如果你明确需要像硬核旁路由一样给完全不提供“系统 HTTP Proxy 填框”的封闭物联网机器、或者要接管全屋 UDP 流量（如游戏机联机测试），才去启用 macOS 原生系统内置的 **网关模式（例如在 `Surge Mac` 一键勾选「增强模式 + 网关模式」，或者原生 `Mihomo/sing-box` TUN 配合开启 macOS `sysctl -w net.inet.ip.forwarding=1` 及对应 `pfctl` NAT 回流转发规则）**。',
        ],
      },
      {
        heading: 'macOS / Linux 小主机启用网关转发与安全校验防暴露命令行实战',
        paragraphs: [
          '无论选用哪种模式，核心安全第一守则：**先把这台 Mac mini 在路由器里通过 DHCP 静态地址分配绑定一个永久不变的内网 IP（如 `10.27.42.9`）**，并且关闭 macOS 系统设置里“接通电源时休眠显示器以外的系统自动睡眠（防止半夜电脑睡着全屋网关失联！）”。其次若开着 `allow-lan: true`，确认好防内网无关人蹭流（设置仅允许信任内网地址段访问并关紧公网端口映射！）。',
        ],
        codeBlock: {
          lang: 'bash',
          title: 'macOS / Linux 小主机查验 Allow-LAN 端口绑定、开启三层包转发与防休眠配置',
          code: `# === 1. 检查 Mihomo/Clash 客户端局域网端口是否已在物理网口真正对外监听 ===
# macOS / Linux 下确认输出 *:7890 或 0.0.0.0:7890 而非仅仅 127.0.0.1:7890
lsof -i :7890 | grep LISTEN

# === 2. 若需充当三层路由网关（而不仅是一个 HTTP 代理端），macOS 需打开系统 IPv4 包转发： ===
# sudo sysctl -w net.inet.ip.forwarding=1
# （Linux 则运行：sudo sysctl -w net.ipv4.ip_forward=1）

# === 3. 核查 macOS 全局防止系统在无显示器时睡死断网的电源配置状态： ===
pmset -g | grep -E "sleep|womp"`,
        },
      },
      {
        heading: '利用 macOS 内置强悍硬件效能：别忘了 M 系列芯片苹果本极低待机功耗优势',
        paragraphs: [
          '一台闲置的 M1/M2/M4 Mac mini 在插入有线千兆网线关闭无线射频充当服务器静静跑着 Mihomo 透明网关与内网 Docker 工具时，全机整机日常空闲功耗仅仅区区 **3W 到 6W**（一年电费都不到二十块钱），比大多数喧闹耗电的老款 x86 工控主机还要安静省电几十倍，并且苹果原生态稳定度几乎常年不开重启稳如盘石！唯有需要注意的点是千万避开 macOS 上容易引起虚拟网关驱动冲突的其他老牌商业 VPN 混开以及关闭自带“通用控制/隔空投送依赖冲突”前核对完好私网免代理放行列表。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '已经在 Mac 客户端勾选了 `allow-lan: true`，可局域网旁边的 iPad 或 Switch 填写 Mac IP:7890 后还是完全连不上网。',
      diagnosis: [
        '查两个系统级大坑：第一，打开 macOS「系统设置 → 网络 → 防火墙」，看看是否默认启用了严格防火墙并阻止了外部入站流量敲打 `mihomo`/`Clash Verge` 端口（需在防火墙选项中将该软件允许传入连接，或确认网络防火墙放行局域网私有段访问 7890）；',
        '第二，检查你的 Mac mini 在主路由下有没有连上双网卡（同时插了网线又开着 Wi-Fi），确认客户端侧设备填写进去的局域网 IP 确实是 Mac 当前主要使用且没有频繁随机变更的那张物理网口静态 IP。',
      ],
    },
    riskAndRollback: {
      riskNote: '一旦在 macOS 终端手工临时改写或载入了过于激进复杂的第三方 `pfctl` 防火墙 NAT 规则试图硬接管非对称路由包，一旦规则语法存在差错或者忘记在网络断开时卸载 `pf` 锚点，可能会直接卡死 Mac 自身的局域网共享服务（如时间机器备份与文件共享 SMB）。',
      rollbackSteps: [
        '如果是通过简单的端口共享 (`allow-lan: true`) 运行且感觉外联不稳定，直接在客户端关闭允许局域网即可立刻切断全部外部依赖，并将前端终端代理还原为关闭状态。',
        '若是修改 macOS 内核 `ip.forwarding` 或加载自建 `pfctl` 转发脚本引发异常，直接重设 `sudo sysctl -w net.inet.ip.forwarding=0` 兼重启 Mac 系统即可自动将所有未持久化临时内核及 pf 状态彻彻底底清零还原出厂纯净状况。',
      ],
    },
    faqs: [
      {
        q: 'Mac mini 使用内置网口跑 `Surge Mac` 网关模式和自己手工开启 `Mihomo TUN` + 转发脚本比，体验差距很大吗？',
        a: '对于不想折腾任何命令行防火墙配置的用户来说，像 `Surge Mac` 这类内置商业化打磨好“增强网关 (Gateway Mode)”的客户端只需在 GUI 上点两下就能全自动接管 DHCP 与内网流量包转发（连同处理非对称和本地 DNS 代理全包），确实极省心；但如果你本身追求开源免费或不想额外花高额买断订阅，使用开源 `Clash Verge Rev / Mihomo` 开启 `allow-lan` 配合核心需要设备的局域网代理填框或者在 Linux 旁机安装规范 `sing-box` 服务同样稳健且一分钱授权费也不用交。',
      },
      {
        q: 'Mac mini 用久了不小心系统自动推送重启升级 macOS，重新开机停留在输密码登录界面，后台代理客户端还能自启动工作吗？',
        a: '这是非常核心的实际运维细节！绝大多数桌面 GUI 代理应用默认只在“用户输密码登录进桌面之后”才伴随用户进程启动（当然开启类似系统级 Service Mode / `LaunchDaemon` 后台守护进程运行的内核架构除外！）。若要在无人值守断电来电重开机后**不输入桌面登录密码也能自动恢复全部网关转发**，强烈建议把原生核心 (`mihomo` 或 `sing-box` CLI 二进制) 注册进系统级守护服务 **`/Library/LaunchDaemons/`** 并由无图形依赖服务在开机时自动拉起，或者干脆在完全不需跑 macOS 桌面环境时直接在小主机部署无图形 Linux 服务端最可靠。',
      },
    ],
    references: [
      { label: 'Apple Developer Docs: macOS Packet Filter (pfctl) & Routing', url: 'https://developer.apple.com/library/archive/documentation/System/Conceptual/ManPages_iPhoneOS/man8/pfctl.8.html' },
      { label: 'Mihomo Inbound allow-lan & bind-address Specs', url: 'https://wiki.metacubex.one/config/inbound/#allow-lan' },
    ],
    relatedSlugs: [
      'single-arm-side-router-dhcp-and-asymmetric-routing',
      'apple-tv-tvos-stash-surge-vs-router-gateway',
      'clash-mixed-port-vs-separate-http-socks-ports',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-22',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-156',
    slug: 'iptv-multicast-and-upnp-coexistence-with-proxy',
    shelf: 'C4',
    title: '部署透明代理后家里 IPTV 机顶盒看不了直播、智能家居掉线？组播 IGMP 与物联网网段隔离规则',
    seoTitle: '软路由代理导致IPTV直播卡顿IoT掉线：组播224.0.0.0/4放行与IoT隔离',
    seoDescription: '彻底解决全屋开启透明代理后家里电信/联通IPTV直播电视卡死黑屏、米家及苹果HomeKit隔空播放找不着设备的问题，详解IPTV组播段224.0.0.0/4及mDNS组播UDP绝不进代理网关配置。',
    primaryKeyword: '软路由代理导致IPTV直播卡顿IoT掉线',
    searchIntent: '家居排障 / IoT 兼容',
    lead: '兴高采烈给家里路由器部署了一套全屋透明代理，刚觉得电脑手机畅通无阻，客厅突然传来父母大喊“电视怎么卡住只剩声音没画面、遥控换台全黑屏了？”，低头一看手机里米家空调和 Apple HomeKit 居然也显示一大片“无响应”！全屋智能化体验瞬间毁灭。其实只要明白一件事就能马上搞定：你把不该走单播代理管子的**组播流与局域网广播控制包**一锅全烩进代理引擎肚子里闷死了。',
    principleSummary: '传统的电视 IPTV 直播流、智能家居局域网设备探索（Apple AirPlay/HomeKit 的 Bonjour mDNS、投屏 DLNA SSDP、米家局域网控制广播）全都没有指向任何具体单一的外网 IP，它们广泛依赖特殊的 **组播地址段 `224.0.0.0/4`**（其中 `224.0.0.251` 为 mDNS，`239.255.255.250` 为 UPnP/SSDP）与局域网二层全播地址 `255.255.255.255`。绝大多数代理内核根本天生不支持（也不需要处理）IGMP 组播路由转包！透明代理插件如果在 `nftables/iptables` 抢接规则漏掉了组播保留网段白名单，一刀把组播 UDP 包抢送给代理端口，结果就是电视广播数据包直接就地阵亡！',
    sections: [
      {
        heading: 'IPTV 机顶盒、电视盒与全屋智能家居绝对不可碰代理的物理清单',
        paragraphs: [
          '所有需要接入透明代理网关的家庭路由器配置，切记在代理插件与底层 `nftables` 防火墙上立下死规矩：**绝对不可让组播、广播及本地物联网核心中枢过一毫秒的透明代理内核**。',
        ],
        bullets: [
          '绝对放行网段 1：**`224.0.0.0/4`**（涵盖全部多播 IGMP / IPTV 组播直播频道流 / mDNS 服务发现）。',
          '绝对放行网段 2：**`255.255.255.255/32`** 与所有直连内网广播地址（确保投屏搜寻、DHCP 与打印扫描正常）。',
          '设备粒度隔离（最彻底防折腾绝招）：直接把 IPTV 机顶盒（如果它不得不接在内网单线复用下）、门锁网关、全套米家/涂鸦智能家居硬件、智能空调/扫地机器人 **通过静态 DHCP 锁定分配在同一小段 IP 范围，直接在路由插件「不走代理的局域网设备黑名单」里将其彻底屏蔽隔离**！',
        ],
      },
      {
        heading: '配置路由规则及校验底层 `nftables` 组播放行集合状态',
        paragraphs: [
          '现代优质的 OpenWrt 透明代理插件（例如 Nikki、HomeProxy、OpenClash）出厂自带的默认防火墙绕行白名单（Reserved IP Bypass List）正常都应把 `224.0.0.0/4` 和 `100.64.0.0/10` 等列入绝对跳出范围；但在部分手写精简 Linux TProxy 规则或手动调整 TUN 的 `route-exclude-address` 时极易不小心遗漏！务必按以下标准核查补全：',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo TUN 强制排除组播与局域网发现网段 + 路由器检查 IGMP 组播状态',
          code: `# 1. Mihomo TUN 模式防误劫持组播与内网广播标准配置：
tun:
  enable: true
  route-exclude-address:
    - 192.168.0.0/16
    - 10.0.0.0/8
    - 172.16.0.0/12
    - 224.0.0.0/4         # 关键：放行全部多播流 (IPTV/mDNS/SSDP)
    - 255.255.255.255/32  # 关键：放行广播包

# 2. OpenWrt 终端核实 nftables 中对应插件确实绕过了 224.0.0.0/4：
# nft list ruleset | grep "224.0.0.0/4"`,
        },
      },
      {
        heading: 'IPTV 专网（光猫双线或单线 VLAN 复用）与 igmpproxy 特殊提醒',
        paragraphs: [
          '许多家庭采用光猫的“IPTV 专属口直接进机顶盒”本来就物理隔绝互不相干；而若是玩“光猫单线复用 + 软路由跑 `udpxy` 转发组播进内网看电视”的极客家庭，千万千万记得不仅要在透明代理防火墙放行 `224.0.0.0/4`，还得去确认开启透明代理插件（或 `firewall4` 调整时）**没有错误把运行在路由器本地直往光猫发送 IGMP 入组报告的 `igmpproxy` / `udpxy` 流量抓进外网转发**，并且切忌开错跨网桥隔离拦截！',
        ],
      },
    ],
    troubleshooting: {
      symptom: '路由器打开代理后，手机明明连在同一屋子里相同的 Wi-Fi，打开视频软件点击“投屏到客厅电视”却永远搜不到任何设备。',
      diagnosis: [
        '查一下手机当前有没有开着自带独立的全流量客户端（包括把「跳过局域网 / `bypass-system`」误关、或者手机 TUN 里没有放开 `224.0.0.0/4` 与 `239.255.255.250` 这两个负责投屏自动喊话的 SSDP/mDNS 地址）！',
        '若是家里主软路由开启透明代理导致的投屏搜不到、HomeKit 失联，立即验证主路由与无线 AP 之间是不是错误开启了「AP 无线客户端隔离 (AP Isolation)」或透明代理拦截了来自 `br-lan` 内部互访的 UDP `5353` (mDNS) 和 `1900` (SSDP) 端口包，把这两个端口也纳入代理跳过白名单一秒复活投屏。',
      ],
    },
    riskAndRollback: {
      riskNote: '若家中的某些低端安防智能摄像头或者劣质电视盒子不仅吃不到任何有益分流，反而还天天向海外云服务器或者陌生端口疯狂吐出异常上报心跳，将它们硬拉进付费商用机场隧道不但毫无正面价值，还会持续偷耗流量甚至造成敏感视频帧路径绕经不可知节点。',
      rollbackSteps: [
        '发现电视直播瞬间卡断花屏时，先在代理客户端后台把电视机与机顶盒的静态 IP 直接列入「绝对绕过代理（直连白名单设备）」保存生效，3 秒排查是不是透明代理拦截引发。',
        '如果连本地纯内网投屏与智能家居设备失联依然持续，在主路由中逐项把物联网划入独立与办公完全断开的纯净“IoT/Guest 默认直出子网 VLAN”，一劳永逸斩断全部关联折腾。',
      ],
    },
    faqs: [
      {
        q: '为什么我放行了 `224.0.0.0/4` 之后，家里电视打开部分国内网络直播（非传统 IPTV 专线，而是广电互联网 App）还是偶发卡顿或提示地域错误？',
        a: '因为传统机顶盒专网 IPTV 用的是组播（`224.x`），而手机/电视装的普通直播 App 走的是标准单播互联网视频流 CDN！出现卡顿或地域不对证明这个国内直播 App 内部用来播放或校验地区的域名没有匹配进 `DIRECT`（错走去了你的香港或新加坡代理节点变成了海外版权受限 IP！）。打开路由代理的连接日志抓取电视发出的域名，将其强行加进前置 `DIRECT` 规则或者干脆把这台电视整机划归仅特定国内直出（若不需要看外网视频的话）立马彻底治好。',
      },
      {
        q: '“UDP `5353` (mDNS)”与“UDP `1900` (SSDP/UPnP)”如果不排除在代理网关外会怎么样？',
        a: '几乎全盘破坏本机发现体验：苹果设备间的 AirDrop、AirPlay 投屏、家庭共享打印机搜寻全部依靠 `5353`；而游戏机/下载机与电视互投全依靠 `1900`。任何靠谱的透明网关规范都会从源头拒绝拦截发向这两个本地发现端口以及 `224.0.0.0/4` 组播段的通信。',
      },
    ],
    references: [
      { label: 'IETF RFC 5771: IANA IPv4 Multicast Address Assignments (224.0.0.0/4)', url: 'https://datatracker.ietf.org/doc/html/rfc5771' },
      { label: 'OpenWrt IPTV & Multicast UDPXY Configuration Docs', url: 'https://openwrt.org/docs/guide-user/network/wan/udp_multicast' },
    ],
    relatedSlugs: [
      'edge-and-enterprise-vlan-proxy-isolation',
      'mdns-and-netbios-local-discovery-through-tun',
      'apple-tv-tvos-stash-surge-vs-router-gateway',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'guangsuyun'],
    diagramId: 'TK-SVG-22',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-157',
    slug: 'qos-sqm-cake-bufferbloat-under-proxy-load',
    shelf: 'C4',
    title: '家里有人跑满代理下载其他人打游戏延迟飙到 400ms？OpenWrt SQM (`cake`) 解决缓冲膨胀实战',
    seoTitle: 'OpenWrt SQM cake缓解代理下载延迟飙升：Bufferbloat队列治理实战',
    seoDescription: '解决家庭千兆宽带中只要有一台电脑开满代理或网盘满载上下传，全家打游戏、视频会议延迟瞬间飙到几百毫秒甚至丢包的缓冲膨胀(Bufferbloat)灾难，详解OpenWrt部署SQM CAKE队列算法调优命令。',
    primaryKeyword: 'OpenWrt SQM cake缓解代理下载延迟飙升',
    searchIntent: 'QoS 调优 / 家庭带宽',
    lead: '家里拉了五百兆甚至千兆光纤，按理说一个人就算看 4K 视频也不至于拖垮全家吧？偏偏事实无比扎心：只要有一台电脑全速用代理从外网拉几个百 GB 模型文件或者网盘备份往上传图片，正在客厅打游戏的手机、或者隔壁开线上英文面试的电脑延迟瞬间飙出 **`300ms–500ms`** 红字惨叫连连！这并不是宽带被彻底吃干抹净，而是你家光猫和路由器缓存里正堆积起一座巨大的数据包拥堵大山——**Bufferbloat（缓冲膨胀）**。',
    principleSummary: '为了追求漂亮纸面最大测速跑分，大多数商业光猫与便宜路由器都在网卡发送和接收缓冲区配置了极度肥厚庞大、甚至能容纳半秒数据量的 FIFO（先进先出）排队缓存队列。当一台设备开着 Hysteria 2 或多线程下载疯狂把极窄的家庭物理上行（往往只有 30–50Mbps！）或下行出口彻底填爆时，老实巴交的极小游戏操作包与 SSH 敲击指令只能凄惨地排在成百上千个巨大 1500B 视频包屁股后面苦苦傻等出关。OpenWrt 上的 **SQM (`luci-app-sqm` 搭配当代最强算法 `CAKE`)** 在路由器侧主动给自己“自断极小一截（仅限速在真实极限宽带的 **85%–90%**）”，把原本掌控在笨重光猫手里的大黑盒排队权夺回自己手中，按“小交互包插队优先、公平按主机与连接流切分轮发”的原则把满载延迟死死压在 **10ms 增量之内**！',
    sections: [
      {
        heading: '理解为什么“主动自限速到 90%”，反而让全家网络体验飙升十倍',
        paragraphs: [
          '许多人一听 SQM QoS 要把 50Mbps 的上行故意设限到 `42Mbps`，甚至把 1000Mbps 下行设到 `900Mbps` 就心疼得直摇头：“这不是白白浪费我花钱买的带宽吗？”',
          '真相恰恰相反：只有当你主动在自家路由器出口设置一个比运营商光猫真实物理瓶颈稍微低一点点的流量阀门，队列拥堵才不会真正溢出堆积到外面不受你控制、毫无智能优先级的光猫大水池子里去！一旦流量掌握在自己的 **`CAKE (Common Applications Kept Enhanced)`** 队列调度器手中：正在满速走代理拉大文件的下载线程自动让出每次极毫秒的空隙，让同一时刻的王者/LOL UDP 游戏小包、Zoom 语音帧以及你终端打出的 SSH 字符不经过半秒等待**秒级插队直通发出**——花掉 10% 纸面极速跑分，换来就算全速跑下载全家打游戏依然稳稳 20ms 的绝佳平滑度！',
        ],
      },
      {
        heading: '在 OpenWrt 上安装启用 `SQM + CAKE` 并用 `tc -s qdisc` 观察队列压制实效',
        paragraphs: [
          'OpenWrt 下安装部署极其轻量便捷（`opkg install luci-app-sqm` 兼 `kmod-sched-cake`）。注意在配置页面中 `Queue Discipline` 坚决选择 **`cake`**，底层链路适配（针对普通光纤接入网 PPPoE）设置开销补偿 `Link Layer Adaptation`（例如 Ethernet with overhead = 44 字节），并记得把最关键的“单主机公平隔离参数（`nat dual-dsthost` / `nat dual-srchost`）”填入进阶队列配置，彻底防止某一台电脑开 64 线程下载占光所有流分额！',
        ],
        codeBlock: {
          lang: 'bash',
          title: 'OpenWrt 终端安装 SQM 模块与监测 CAKE 队列实时调度状态指令',
          code: `# 1. 安装 SQM 与 CAKE 调度支持包 (OpenWrt)
opkg update && opkg install luci-app-sqm kmod-sched-cake

# 2. 查看配置启用后真实运行在出站 WAN 口 (如 pppoe-wan 或 eth1) 上的 CAKE 状态与丢包插队统计
tc -s qdisc show dev pppoe-wan

# 3. 关注输出中的 "max_delay" 与 "sparse" (自动识别出轻量游戏/语音稀疏流的插队优先计数)
# 记得在开启 SQM 前必须关闭冲突的 Hardware Flow Offloading，否则流量会绕过 CAKE 排队池失效！`,
        },
      },
      {
        heading: 'CPU 性能警告与“只对极其狭窄的上行开 SQM”省算力折中绝招',
        paragraphs: [
          '需要特别提醒一下低端路由器玩家：`CAKE` 的精细智能队列拆分运算非常依赖路由器主 CPU 亲自过手每一个数据包（与前面 TK-146 所讲相同，必须关掉硬件转发卸载才能起效！）。如果你有一颗 Intel N100 四核软路由，哪怕跑满千兆上下行全开双向 `CAKE` 都毫发无损轻松应对；但如果你用的是一台百元弱核小路由跑着千兆宽带却开双向 SQM，CPU 直接飙满掉回三四百兆！这种场景的顶级省算力妙招是：**把下行限制设成 `0`（完全不限下行，或者靠强效连接本身分控），只针对家里极其脆弱狭小、最容易一传文件就炸穿的「上行通道 (Egress，比如填 `42000 kbit/s`)」开启单向 SQM CAKE**——上行算力消耗微乎其微，就能瞬间消除 80% 以上的并发阻塞延迟飙升问题！',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我在 OpenWrt 安装开启并填对了 SQM 速率，但跑测速时速度依然直冲物理极限 100%，缓冲膨胀依然飙红高达 +200ms！',
      diagnosis: [
        '99% 是这两条死冲突：**第一，检查你在 SQM「基本设置 → 接口名」到底有没有选对真正出外网的那张网卡**！很多 PPPoE 拨号路由用户傻傻错选了底层的物理口 `eth0`，而其实真正包揽出外网发包的是虚拟隧道 **`pppoe-wan`**！选错接口 SQM 相当于全程在旁边看戏完全没管事！',
        '**第二，检查防火墙里的 `Software/Hardware Flow Offloading` 是否已经彻底关闭**，只要开了硬加速或软快转，流量在内核底层跳过 `tc` 调度钩子直接吐出去了，SQM 根本碰不到那些加速大流量包。',
      ],
    },
    riskAndRollback: {
      riskNote: '若在仅有单核极弱 CPU 且接有 1000Mbps 光纤的小硬件路由器上错误配置过高且双向全开的 `CAKE` 整形加上繁重透明代理规则，极易由于软中断 CPU 负载爆表导致整个宽带总吞吐直接暴跌至不足百兆！',
      rollbackSteps: [
        '如果在测速时发现带宽严重掉速且路由器管理面板都一卡一顿，立刻打开终端查看 `top` 软中断 `%si` 占用；把 SQM 的下行限速调清 `0` 仅留上行限制对比恢复度，或者直接临时在界面取消勾选 Enable SQM 重测。',
        '保留一份未开 SQM 前与开启后去专业缓冲膨胀测试站测得的 A/A+ 空载/满载延迟波动对照记录，靠科学量化数据微调出属于你家宽带的最佳 85%–92% 限流甜点值。',
      ],
    },
    faqs: [
      {
        q: '如果家里宽带本身只有 100M，开了代理软件 Hysteria 2 的时候还适合开 SQM 吗？',
        a: '极其适合而且**正是救命神器**！我们在 TK-099 提过如果 Hysteria 2 的 Brutal 发包不慎撞爆家里上行缓存就会引发致命卡死拖累全屋；如果你在家庭主网关端稳稳部署好设定在物理极限 85% 的单/双向 `SQM CAKE` 之后，即便家中有某台电脑或 Hysteria 2 偶然发包超标，多余的废包会被路由内部队列优雅、极其迅速地按公平规则在家庭门内控流丢弃反馈给发射端降频调节，绝对保护住其它正常网页、微信与游戏流平稳顺滑不炸网！',
      },
      {
        q: 'SQM 里面常见另外两个队列算法 `fq_codel` 和 `cake` 怎么挑选？',
        a: '无脑首选更现代全面进化的 **`cake`** + **`piece_of_cake.qos`** 或 **`layer_cake.qos`** 脚本！`cake` 不仅把早期 `fq_codel` 需要手动配置好几层 `htb` 分级的繁琐逻辑融合集成在同一个精炼内核模块中，还直接自带对抗各设备流独占的内置 Per-Host NAT 公平隔离与 PPPoE 头部精准 Byte 补偿计算，只有极古老缺乏 `kmod-sched-cake` 支持的废旧嵌入式老固件才需要退回使用 `fq_codel`。',
      },
    ],
    references: [
      { label: 'OpenWrt Official SQM (Smart Queue Management) Setup Guide', url: 'https://openwrt.org/docs/guide-user/network/traffic-shaping/sqm' },
      { label: 'Bufferbloat.net CAKE (Common Applications Kept Enhanced) Technical Docs', url: 'https://man7.org/linux/man-pages/man8/tc-cake.8.html' },
    ],
    relatedSlugs: [
      'hysteria2-bandwidth-overshoot-and-isp-udp-qos',
      'router-hardware-offloading-and-tproxy-conflict',
      'openwrt-nikki-mihomo-tproxy-new-generation',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-20',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-158',
    slug: 'multi-hop-relay-chain-latency-budget-model',
    shelf: 'C4',
    title: '三段式跨境转发链路延迟预算拆解：本地 Wi-Fi + 国内入口 + IEPL 跨海 + 落地到目标 API',
    seoTitle: '机场中转链路各段延迟分布计算：光速物理下限与四段耗时排查模型',
    seoDescription: '通过物理光速传播公式与每跳分拆测绘模型，系统拆解使用机场专线访问海外目标站时“本地局域网+境内公网入站+IEPL跨海+海外目标落地”四段式延迟预算组成及瓶颈揪出方法。',
    primaryKeyword: '机场中转链路各段延迟分布计算',
    searchIntent: '性能建模 / 延迟分析',
    lead: '“为什么这家机场香港节点标着 `25ms` 延迟，我通过它发一条 API 请求给美国服务器总计竟然要等 **400ms** 才吐出结果？是不是机场吹牛骗人延迟造假？”——其实在光缆铺满地球的现实世界里，电磁波哪怕在真空里每秒也只能跑三十万公里，在光纤玻璃芯里还得再打对折（约每毫秒跑两百公里）。把整条跨国转接道路切成透明的四小段一笔笔算清账，你立刻就能一眼分辨究竟是机场在糊弄人，还是物理规律铁面无私。',
    principleSummary: '经由中转/专线机场发出的每一笔跨境真实请求，总往返耗时（`RTT_total`）严格由四个物理串行分段累计相加构成：**`T1`（设备本地 Wi-Fi 跳进自家路由器） + `T2`（家宽从省干走国内公网到达机场入口机房） + `T3`（机场入口通过物理海缆/IEPL 到达机场海外落地节点） + `T4`（机场落地机房跨向最终目标如 Google/OpenAI 服务器再原路退回）**，此外还需计入内层安全 HTTPS 建连握手回合倍乘系数。任何一段出现绕路或丢包，都会顺着长链把总体体感拖拽成慢动作。',
    sections: [
      {
        heading: '分段延迟预算表：揭秘光速与地球圆周决定的物理铁律',
        paragraphs: [
          '以一个居住在杭州、使用高品质广港 IEPL 专线去访问部署在“美国东海岸（如 OpenAI 位于美国中部/美东）API”的开发者真实案例拆解：',
          '**`T1` 本地局域网微跳（1–6 ms）**：正常 5GHz Wi-Fi 只有 `2–4ms`，若隔着两堵墙使用极弱 2.4GHz 信号或者旁边刚好有人满速无线传输立刻暴跌成 `30–80ms` 剧烈抖动。',
          '**`T2` 境内接入机场入口段（15–35 ms）**：杭州家宽经国内骨干抵达深圳/广州三线 BGP 机房单来回（距离约 1200km 光纤往返 ~2400km，光纤折射率决定每 `200km/ms` 纯光传播极限就已经耗去 12ms，加上三四个省节点路由器转发处理正好约 `22ms`）。',
          '**`T3` 跨境专线端（3–10 ms）**：从深圳物理口岸机房经深港 IEPL 点对点穿透到香港机柜，距离不到百公里，极低抖动仅约 `4–6ms`！（注意：**你在 Clash 面板上看到的所谓“香港节点延迟 35ms”，其实测算的往往仅仅是 `T1 + T2 + T3` 这前大半程再加上一点本地处理时间，它根本还没算上香港之后再出发去东京、新加坡或者美国大洋彼岸那漫长的跨洋海缆！**）',
          '**`T4` 落地到最终目标站（15–180 ms 视地理而定）**：如果你看港台站点就地在香港取件，`T4` 仅需 `2–5ms`；但如果你想通过香港节点再去请求部署在美国加州甚至美东弗吉尼亚的接口，数据包还要跨越一万多公里海底太平洋光缆来回奔波——纯物理光速限制死死就在 **`140–180 ms`** 之间，天王老子来了也压不到 50ms！',
        ],
      },
      {
        heading: '分段测试与验证单向真实延迟公式脚本工具',
        paragraphs: [
          '千万别靠感觉喷线路！用终端测三组基础数据结合数学拆解，一分钟内当场把总耗时里的虚胖水份或瓶颈路段精确框出来：',
        ],
        codeBlock: {
          lang: 'bash',
          title: '分段测试定位延迟究竟浪费在局域网、国内入口还是海外跨洋段的命令行流程',
          code: `# 第 1 步 (测 T1): 持续 ping 家里路由器网关 (若跳动超 15ms 立刻插网线!)
ping -c 10 10.27.42.1

# 第 2 步 (测 T1+T2): 探测到达机场国内入口节点域名自身的纯国内 TCP 握手延迟：
# curl -o /dev/null -s -w "Domestic_Entry_TCP: %{time_connect}s\n" https://ingress.airport.example 2>/dev/null || tcping -c 5 ingress.airport.example 443

# 第 3 步 (测全链路 TTFB 与 建连阶段拆解，如通过本地 7890 代理访问海外 API)：
curl -x http://127.0.0.1:7890 -s -o /dev/null -w \
  "ProxyTunnelReady: %{time_connect}s | InnerTLS_Done: %{time_appconnect}s | Total_TTFB: %{time_starttransfer}s\n" \
  https://www.gstatic.com/generate_204`,
        },
      },
      {
        heading: '反常识选线干货：访问美东 API 时为什么“直接挑美西节点”经常比先绕日本/香港更快？',
        paragraphs: [
          '很多人养成固定死习惯：不管上什么全球网站，永远只死磕面板里延时数值绿色最小的“香港节点”。可实际上针对部署在美国本土服务器为主的 OpenAI / Anthropic / GitHub / 美区服务：**若你经过机场的香港节点再飞美国，香港到美西走太平洋线路经常不如先从国内直接通过美西专享海缆（如上海直达洛杉矶 CN2/IEPL 通道，总计直接 ~135ms 落地美国本土机柜再内网 20ms 到美东）来得干净短平快**——有时香港节点反倒还要先在亚太绕一圈新加坡或台湾再出海去美国，结果多兜出去上百毫秒！记住原则：**就近目标服务地匹配机场落地区域，永远胜过盲目迷信面板数字最小的香港节点！**',
        ],
      },
    ],
    troubleshooting: {
      symptom: '测试本地局域网不到 2ms，机场延迟也显示 30ms，可打开一个美国开发网站冷启动发白却要等 1 秒以上。',
      diagnosis: [
        '查对一下「全链路建连手数」与目标地区跨度：通过香港（离美国单程 RTT 160ms）访问未开启任何复用或需要多次重定向 API（如 3 次请求往返）时，仅纯物理跨海跑路次数就已经 `160ms × 4 ≈ 640ms`，叠加服务器渲染即超 1 秒！此时换选机场内部署在美国本地机房的美西节点直出往往提速感明显。',
        '打开终端运行上述第三步 `curl -w` 命令观察 `Total_TTFB` 与 `InnerTLS_Done` 差值，检查是否是节点本身到该海外目标站的出口路由发生绕道欧洲（比如廉价香港机房到美国反而绕经德国法兰克福！）。',
      ],
    },
    riskAndRollback: {
      riskNote: '不要轻信任何商家为了商业卖点吹嘘“物理突破光速极限做到上海到美国纽约延迟 50 毫秒”的伪科学鬼话——单程地球半周光在光纤里的最小传输耗时就已经注定绝对不可能低于 `110–130 ms`；任何违背物理下限的极低面板数字十有八九只是拿你到本地国内中转入口的 ICMP 延迟来偷换概念造假欺骗！',
      rollbackSteps: [
        '在策略组设计上，为「亚太近区常规影音/文档服务（YouTube 缓存节点遍布港新日台）」固定指向香港/新加坡/日本低延迟节点；同时独立划出一个专门针对美区原生开发后端、AI 接口优化的分组优先指派美西直出落地节点。',
        '如发现某条无线链路本身 `T1` 就频频跳上 40ms 以上严重抖动，先排查排查本地 Mesh 信道干扰或直接接入一根实体六类有线网线固定办公主机消除第一跳噪声。',
      ],
    },
    faqs: [
      {
        q: '为什么客户端点测速给香港节点显示的是 45ms，我自己拿这个节点在网页在线测速或者连目标网站 Ping 工具显示却高达 180ms？',
        a: '因为客户端上那个 45ms 测速默认用的是**测试到 `https://www.gstatic.com/generate_204`（恰好谷歌拥有就在香港本港机房边缘的任意播节点，几乎零跨海距离！）**，反映的是你连到香港机柜的总耗时；而如果你打开在线测速把目标设到远在美国弗吉尼亚甚至伦敦的机房，自然要诚诚实实地加上从香港飞越半个地球去往目的地的海缆物理耗费！',
      },
      {
        q: '每次新点开网页要经历多少个 RTT，怎么尽量压缩这种四段累加起来的延迟感？',
        a: '按经典 TCP+TLS1.3 嵌套连接计算，新域冷开至少要 2–3 趟来回跑路；最有效的提速方式有三：一是确保本地浏览器/工具开启 HTTP/2 & HTTP/3 复用长连接少重新冷握手；二是利用现代客户端的 **Fake-IP 模式**把本机端向海外发送 DNS 解析的那额外整 1 趟往返干脆砍成 `0ms`；三是选近不选远，让落地直接贴着目标服务器大区落地！',
      },
    ],
    references: [
      { label: 'curl Write-Out Timing Metrics Official Guide', url: 'https://curl.se/docs/manpage.html#-w' },
      { label: 'PeeringDB Global Fiber Latency & IXP Topology Reference', url: 'https://www.peeringdb.com/' },
    ],
    relatedSlugs: [
      'icmp-ping-vs-tcp-handshake-vs-http-url-test',
      'iepl-iplc-vs-bgp-transit-physical-routing',
      'quic-0rtt-handshake-vs-tcp-tls-1-3-latency',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-19',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-159',
    slug: 'pt-and-p2p-traffic-ban-prevention-in-rules',
    shelf: 'C4',
    title: '防机场账号因 BT/PT 流量被封禁：如何在路由层面硬拦截 P2P 协议与 BitTorrent 端口进代理？',
    seoTitle: 'Clash禁止BT下载流量走机场防封号：PROCESS-NAME与category-pt强制直连规范',
    seoDescription: '阐明为什么几乎全行业付费机场均严令严禁BT/PT流量跑代理，提供客户端与软路由多维度规则铁壁防护：Process进程直连放行、GeoSite Tracker屏蔽及阻止未知P2P高并发端口穿入机场。',
    primaryKeyword: 'Clash禁止BT下载流量走机场防封号',
    searchIntent: '合规风控 / 防止封号',
    lead: '新买的一年期高质量主力机场，才舒舒服服用了半个月突然收到一封账号强制停用冻结通知，登录一看账单上写着莫名其妙的“触发高并发 DMCA 版权投诉 / 严重违约跑 PT P2P 下载”。自己一拍脑袋才猛然想起——前几天顺手在电脑后台挂着 qBittorrent 下载一部几十 GB 电影时，忘了关代理而且开启了全局/TUN 模式！这不仅一口把套餐流量烧得底朝天，更可能因为海外服务器机房收到版权律师 DMCA 警告信直接导致机场账号遭到**零退款封禁处分**。',
    principleSummary: '商业机场的海外落地服务器几乎全部租自欧美及亚太正规数据中心（如 AWS、GCore、Hetzner、DigitalOcean 等），这些海外数据中心对 **BitTorrent / P2P 版权内容侵权极其敏感（DMCA 投诉一到机房立刻拔掉机场母鸡网线乃至清退全区机器！）**，外加成千上万并发 UDP DHT 探测会把脆弱的中转连接表直接撕裂。因此无论使用客户端还是软路由，必须构筑 **“进程级白名单直连 (`PROCESS-NAME`) + 协议域名特征封杀 (`GEOSITE,category-pt` / `REJECT`) + 大流量端口隔离”** 三重硬保险，死死阻截一切 P2P 字节流入机场节点。',
    sections: [
      {
        heading: '为什么开着一般“绕过大陆规则”，BT 还是会钻进代理导致封号？',
        paragraphs: [
          '很多人误以为：“我下了个国内资源网站或者国内 PT 站种子，而且我开着 `GEOIP,CN,DIRECT` 绕过大陆规则，应该自动只连国内节点吧？”——**大错特错！**',
          '第一，绝大多数 BT 下载工具（如 qBittorrent / 迅雷 / Transmission / Aria2 BT）默认开启 **DHT、PEX 与全球 Tracker 广播**，你的软件会同时尝试疯狂联系几百个分布在全球各地（美国、俄罗斯、德国、日本，全是海外非 `CN` IP！）的冷门做种节点和海外 Tracker 服务器！在普通绕过大陆规则眼里，只要目标 IP 不在国内 `CN` 列表里面，通通算成外网请求一股脑全送进了你机场昂贵的海外专线出口！哪怕只有一个海外节点传给你几百兆冷门影视版权片段，对方监测机器人立刻顺藤摸瓜精准发一封 DMCA 侵权投诉信砸向你用的那台香港/美国落地服务器！',
        ],
      },
      {
        heading: '筑起三道硬铜墙铁壁：桌面客户端与软路由阻截 BT/PT 完整防呆写法',
        paragraphs: [
          '想彻底高枕无忧通宵挂机做种绝不误触高压红线，千万别光靠记性提醒自己“下完记得手动关梯子”，必须在配置最顶部用前置覆盖写法（Prepend Rules）死死写进机器自动化守则里：第一，桌面端直接按**进程名字 (`PROCESS-NAME`)** 一刀全放行直连或拦截；第二，所有已知 **PT 站点、Public BT Tracker (`GEOSITE,category-pt`) 与迅雷等协议特征全部锁死进 `DIRECT`**（注：如果是路由器旁路由无法感知客户端电脑进程名字，则在软件配置或路由器端给专属下载机/NAS 配置绝对绕过不进代理、同时在透明规则内强拦未知 P2P 高发端口或通过 `RULE-SET` 放行常见下载协议特征域并仅对 `80/443` 等常见浏览开发端口代理是最硬核保险）。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo 桌面端与软路由绝对防止 BT/PT 跑入机场的三重规则护盾',
          code: `# 放在规则链条的最顶部（高优先级最先匹配拦截）！
rules:
  # 1. 【桌面防呆最强】按具体下载程序进程名直接强令全部直连（支持 Windows/macOS/Linux）
  - PROCESS-NAME,qbittorrent.exe,DIRECT
  - PROCESS-NAME,qbittorrent-nox,DIRECT
  - PROCESS-NAME,qbittorrent,DIRECT
  - PROCESS-NAME,transmission-daemon,DIRECT
  - PROCESS-NAME,uTorrent.exe,DIRECT
  - PROCESS-NAME,Thunder.exe,DIRECT

  # 2. 【协议与站点域护盾】常见 PT 与开源 Tracker 域名库强制走直连（甚至彻底 REJECT 防止误外连）
  - GEOSITE,category-pt,DIRECT
  - DOMAIN-KEYWORD,tracker,DIRECT
  - DOMAIN-KEYWORD,announce,DIRECT

  # 3. 【特殊防御】若遇到使用随机 IP 的极端匿名 DHT/UDP 节点，在下载主机上把网络界面死死绑定物理物理真实网口（绝不绑定 Clash TUN 接口！）`,
        },
      },
      {
        heading: '最安全绝招：在 qBittorrent / Transmission 里把监听网卡死死锁死物理网卡接口！',
        paragraphs: [
          '其实除了在代理侧拼命加规则，还有一招从下载器娘胎里斩草除根的物理级安全秘籍：**打开 qBittorrent → 设置 → 高级 → 「网络接口 (Network Interface)」**！默认它是选在“所有网卡 (`Any`)”，一旦你在电脑上开起 Clash TUN 虚拟网卡，qBittorrent 顺着系统新写入的高优先级默认路由就直接往 `Meta/sing-tun` 虚拟网卡猛灌流量。只要你提前去高级选项里把它从“任意”手动写死锁定为你电脑插网线的物理实体网卡名称（例如 **`以太网` / `WLAN` / `en0` / `eth0`**），那么就算你整天开着全局或者 TUN 模式满载跑外网、哪怕忘记加任何进程屏蔽规则，这只下载器这辈子发出去的每一个比特都将老老实实死走物理真网卡，**绝对连代理内核的边儿都碰不到半分**！',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我在规则加了 qBittorrent 进程直连，为什么在代理后台的连接列表里还是偶尔看到疑似大文件上传流量或个别 Tracker 连接跑进代理？',
      diagnosis: [
        '优先排查 **Docker 版或后端守护程序版名称差异**（例如 Linux 下不叫 `qbittorrent.exe` 而叫 `qbittorrent-nox`，且若运行在软路由后面的独立电脑或 NAS 上，路由器上的 Mihomo 是完全无法通过 `PROCESS-NAME` 跨网线看到另一台独立主机上的进程名字的！）。',
        '针对独立主机与路由器：使用上一节“在下载软件高级设置手动锁死绑定物理非 TUN 网卡”+“把运行下载器的 NAS 或特定机器设为旁路由/网关绝对绕行免代理设备（绝不让网关指向软路由）”才是最完美物理零泄露隔离方案！',
      ],
    },
    riskAndRollback: {
      riskNote: '若采用过于粗暴的规则写了一句 `DOMAIN-KEYWORD,torrent,REJECT` 放在全局最顶端，极可能把你平时从正规海外网站浏览器访问下载的某个普通开源 Linux ISO 镜像种子发布网页或者合法 Github 项目里的 `.torrent` 文档链接顺手拦截无法下载网页本体。',
      rollbackSteps: [
        '若是某普通海外资源站浏览因为关键词误匹配被直接拒绝连接 (`REJECT`)，将对应 `DOMAIN-KEYWORD` 删改或改为指向 `DIRECT` 与精确 `GEOSITE,category-pt,DIRECT` 规避误伤。',
        '若机场账户因曾经误开过 BT 导致账户暂时触发风控预警，第一时间彻底清理修复本地下载软件绑定物理接口后截图标明已解除原因联系商家工单诚恳解封（如属初犯轻微往往可获恢复机会，切忌屡次反复触碰）。',
      ],
    },
    faqs: [
      {
        q: '如果我下载的正是某部冷门电影，国内直连完全没速度，偶尔开一小会儿某家便宜允许不限审计大流量节点的代理去连海外 BT 加速可以吗？',
        a: '极其危险且强烈反对！哪怕在机场条款上写得看似很宽松的廉价机场，也几乎绝对不会容忍用户直接拿它们的出口共享公网 IP 跑公网 BT P2P（尤其是美区、欧区、日区服务器机房极度容易在一两小时内就收到自动版权 DMCA 警告函，直接连累整台共享服务器被上游机房封停清退，损害所有同服其它正常用户甚至导致机场老板怒删违约账户永不录用）。海外冷门下载请老老实实使用正规商业离线云盘工具或购买极少数专门标注允许 DMCA 抗投诉机房的个人独立 Seedbox 盒子处理。',
      },
      {
        q: '在软路由运行 `OpenClash` 时有个「仅代理常用端口 (`21 22 80 443...`)」开关，勾上它能顺便防住大部分 BT 下载流量吗？',
        a: '非常有用！传统 BT 与 P2P Peer 之间互连交换数据包绝大部分走的是随机高位动态 TCP 与 UDP 端口（如 `6881` 到 `65535` 之间乱跳），一旦你在路由器透明代理上仅放行常见规范应用端口（如网页 `80/443`、SSH `22`、邮件等）去代理，绝大多数随机高端口 P2P 流量全会被挡在代理入口门外老老实实留在国内直连！唯一注意是如开启了这个选项可能会把某些走非常规怪异高端口的非标游戏或自定义小众开发端口服务也顺手放直连，按自己需要决定是否勾选或手动加白所需高端口即可。',
      },
    ],
    references: [
      { label: 'Mihomo Process Matching & Rules Docs', url: 'https://wiki.metacubex.one/config/rules/#process-name' },
      { label: 'MetaCubeX Ruleset Repository (category-pt)', url: 'https://github.com/MetaCubeX/meta-rules-dat' },
    ],
    relatedSlugs: [
      'nas-synology-and-fnos-docker-proxy-separation',
      'mihomo-override-script-js-and-yaml-merge',
      'clash-process-name-vs-domain-routing-pitfalls',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-21',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-160',
    slug: 'docker-bridge-network-gateway-to-side-router',
    shelf: 'C4',
    title: 'Linux 服务器上跑了 20 个容器，怎么只让其中 3 个爬虫/AI 容器走旁路由而不改宿主机网关？',
    seoTitle: '指定Docker容器走旁路由代理网关：Macvlan独立子网与Compose局部环境变量分离',
    seoDescription: '提供在不改变Linux宿主机默认路由(免全局影响20个正常直连容器)的前提下，精准仅让特定3个需要出海(AI/数据拉取)容器接入同网段旁路由网关或proxy端口的两套零污染实战架构方案。',
    primaryKeyword: '指定Docker容器走旁路由代理网关',
    searchIntent: '容器网络 / 定向网关',
    lead: '同一台家里跑服务的 Linux 主机上面同时塞了 20 个 Docker 容器：里面有 17 个是国内自媒体、本地相册、博客服务、直连数据库，它们安安静静跑在宿主默认直通路由下绝对不能动；偏偏新部署的 3 个 AI 工具 / 海外数据订阅同步容器需要跨越防火墙连向外界API。最忌讳直接去把整个 Linux 宿主机的默认网关改指向旁路由连坐全军！想在容器之间划出如手术刀般精确的楚河汉界，其实只需要两套简炼干净的架构方案。',
    principleSummary: '精准只让特定小部分容器出境的核心哲学只有两种：**方案 1（应用感知 HTTP Proxy 环境变量直指）**——只要这几个容器内运行的都是尊重标准 `HTTP_PROXY`/`HTTPS_PROXY` 环境变量的现代服务（Node/Python/Go/curl 等），只需要在 `docker-compose.yml` 里向那 3 个特定容器单独透传家庭旁路由或本机代理开出的端口（如 `http://10.27.42.2:7890`），无需动任何一层路由与网卡驱动；**方案 2（无视应用支持、强制全三层接管：独立 `MACVLAN` 透明跨接旁路由子网或专用 Sidecar 代理边车容器 `network_mode: "service:proxy"`）**——哪怕某个容器内运行着完全不认 HTTP 环境变量的奇葩程序，把它套进一块共享相同旁路由网关的独立 `macvlan` 虚拟网段，或者直接挂载给一颗专属的 `mihomo/sing-box` 旁路边车容器全量托管网络栈！',
    sections: [
      {
        heading: '方案对比：应用变量注入 vs Docker Sidecar 边车容器接管网络栈',
        paragraphs: [
          '先判断清楚你那 3 个需要代理容器内部跑的程序特性：如果是像 `n8n`、AI Agent 脚本、爬虫框架、`RSSHub` 这类通用现代应用，首先**强烈优先直接在容器自己的 `environment:` 区块填入局域网可用 HTTP 代理变量**，既不用破坏原本好好的 Docker bridge 网络互联互通性（它们照样能用容器别名直接轻松连上旁边那 17 个直连数据库容器），也不涉及复杂的 MACVLAN 宿主机互访屏障。',
          '万一碰到极顽固压根不读取系统环境变量的底层二进制服务（比如自己跑在容器里的无代理设置终端工具或私有连接协议程序），最优雅且完全不用找局域网外部实体旁路由的现代容器玩法叫 **`Sidecar 边车网络合并模式 (network_mode: "service:mihomo")`**！我们在同一份 `docker-compose.yml` 里只起一个极小的 `mihomo` / `sing-box` 透明隧道容器（开启自身内网 TUN），然后让需要科学访问的那 3 个容器声明完全寄生共享它的网络命名空间，剩下 17 个容器毫发无伤继续保留原桥接网络！',
        ],
      },
      {
        heading: '基于 `docker network` (Macvlan) 接入外部实体旁路由 & Sidecar 模式实操范例',
        paragraphs: [
          '如果你家里本来就有一台极其强大的独立旁路由网关（如 `10.27.42.2`）专门负责全家分流面板管控，而且想让那 3 个特殊 Docker 容器在主路由后台和旁路由列表里看起来就像 3 台独立的小电脑直接归它管辖，用标准 `macvlan` 独立指定旁路由为默认网关的建网命令也非常直观；而在只依赖单个 Compose 无外部软路由主机上，Sidecar 方案则是零污染首选。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '创建指定旁路由作网关的 Macvlan 子网 与 容器出口 IP 检验命令',
          code: `# 方案 A：给特定容器发一张同局域网真 IP 并强行指去旁路由 10.27.42.2 作为它独自的默认网关
docker network create -d macvlan \
  --subnet=10.27.42.0/24 \
  --gateway=10.27.42.2 \
  --ip-range=10.27.42.240/28 \
  -o parent=eth0 \
  proxy_side_net

# 在特定某一个需要走旁路由的容器中指定加入该隔离网：
# docker run -d --name ai-worker --network proxy_side_net --ip 10.27.42.241 your-image

# 验证仅该指定容器已成功借道旁路由出口走出（其他未入网容器仍保持直连公网）：
docker exec ai-worker curl -s https://api.ipify.org`,
        },
      },
      {
        heading: '部署 `Macvlan` 接旁路由千万留神的两个致命坑（IP 冲突与宿主机通信失联）',
        paragraphs: [
          '一旦选择给 Docker 开了 `macvlan` 独立分配局域网真 IP 段接入旁路由：第一，**绝对必须把上面命令里的 `--ip-range=10.27.42.240/28`（这段范围如 `.241–.254`）彻底从主路由的普通 DHCP 自动分配池里扣除划分出来！** 不然主路由哪天发一个 `.241` 给客人连进来的手机，局域网瞬间全网 IP 抢夺断网大乱；第二，如前面在 Unraid 章节讲过的，走 `macvlan` 的容器与同一台宿主机本身的物理网卡默认隔离互相 Ping 不通，若你的那 3 个 AI 容器偏偏需要调取宿主机本地另外 17 个容器跑着的数据库服务，那么采用 **Sidecar 边车模式** 或者 **Bridge 网络 + HTTP_PROXY 变量方案** 显然比 Macvlan 好用一万倍！',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我按最简方案给 3 个容器填好了 HTTP_PROXY=http://10.27.42.2:7890，为什么在宿主机运行完全好使的容器内部却总是报错 Connection refused？',
      diagnosis: [
        '查两个经典隔离点：第一，千万别傻傻把你在宿主机上随便抄的 `127.0.0.1:7890` 直接往 Docker 容器内部环境变量里填！**在隔离容器内部视角里，`127.0.0.1` 指代的是那个容器自己肚子里面，根本不是外部宿主机或者旁路由！** 要填必须填入明确真实的宿主机内网地址或局域网旁路由 IP（如 `10.27.42.2:7890`），并确认旁路由代理开启了 `allow-lan: true`。',
        '第二，如果提供代理的是跑在**同一台宿主机上面**的代理内核（默认只监听在本地或仅对某网口开放），别忘了允许来自 `docker0` / `br-*` 容器虚拟网桥网段（如 `172.17.0.0/16`）入站访问该宿主机的 `7890` 端口被宿主机防火墙 (`ufw`/`nftables`) 放行通过！',
      ],
    },
    riskAndRollback: {
      riskNote: '若采用 Docker Sidecar (`network_mode: "service:proxy-box"`) 或者将多台核心业务放入自创复杂 bridge 时忘记处理好容器本地内部解析以及 `NO_PROXY` 范围，容易导致那几个走了代理的容器请求旁边同一个数据库容器别名（如 `postgres:5432`）或局域网网关服务也被误投到外网机场去转圈而报错失联。',
      rollbackSteps: [
        '在环境变量法下，确保在容器配置内稳稳加上涵盖容器内网桥段与所有直连域名的 `NO_PROXY=localhost,127.0.0.1,postgres,redis,172.16.0.0/12,10.0.0.0/8,192.168.0.0/16`。',
        '若是使用 `proxy_side_net` Macvlan 出现主网局域网 IP 意外碰撞，立即停止该容器并 `docker network rm proxy_side_net` 一秒撤掉网段定义回到默认原生 Bridge 测试排查。',
      ],
    },
    faqs: [
      {
        q: '如果我的容器运行在只暴露内网 Bridge 下，不想把旁路由整个打开全局 `allow-lan` 暴露给整个家庭客厅，有没有办法？',
        a: '可以在那台 Linux 宿主机本身自己跑一个极其轻巧、仅监听在宿主机自身 Docker 网桥接口地址（如绑定 `-p 172.17.0.1:7890:7890` 或使用 Mihomo `bind-address: 172.17.0.1`）的小代理或转发端，这样仅仅允许这台电脑内部的那几个 Docker 容器借用通路，客厅里的其他终端设备连碰都碰不到你的代理通道！',
      },
      {
        q: '用了 Sidecar 模式（让业务容器 `network_mode: "service:mihomo"`）以后，我想在浏览器打开那个 AI 容器原本暴露出来的网页 UI 端口（比如 3000 端口）怎么映射？',
        a: '极其重要的 Docker 语法铁律：当 A 容器共享使用了 B 容器（`mihomo`）的网络空间时，**A 容器自己名下的 `ports:` 端口映射必须全部彻底删除掉，统一全部转移挪动写到 B (`mihomo`) 容器的 `ports:` 下面去映射出来**（如在 `mihomo` 服务下写 `ports: ["3000:3000"]`），因为它们此时共享着同一张虚拟网卡和同一个 `localhost` 接口！',
      },
    ],
    references: [
      { label: 'Docker Official Macvlan Network Driver Guide', url: 'https://docs.docker.com/engine/network/drivers/macvlan/' },
      { label: 'Docker Container Networking & Proxy Configuration', url: 'https://docs.docker.com/engine/network/' },
    ],
    relatedSlugs: [
      'nas-synology-and-fnos-docker-proxy-separation',
      'docker-daemon-pull-vs-buildkit-container-proxy',
      'esxi-and-unraid-virtual-gateway-bridge-tuning',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-24',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-161',
    slug: 'wifi6-and-wifi7-roaming-dropouts-with-tun',
    shelf: 'C4',
    title: 'Mesh 路由器全屋漫游切换节点时手机代理卡住 10 秒？关闭 802.11r 快速漫游兼容故障与 TUN 重探',
    seoTitle: 'Mesh WiFi漫游切换后代理卡顿解决：802.11r快速漫游与TUN重连排障',
    seoDescription: '解析全屋Mesh Wi-Fi 6/7多节点来回走动漫游切换AP时导致手机或电脑代理软件突然卡顿5-10秒的现象，详解802.11k/v/r漫游机制兼容盲区、ARP缓存刷新及手机端连接清理修复对策。',
    primaryKeyword: 'Mesh WiFi漫游切换后代理卡顿解决',
    searchIntent: '无线网络 / 移动漫游',
    lead: '新装了一套昂贵的 Wi-Fi 6/7 全屋有线回程 Mesh 路由器，信号满格走到哪都不掉线，微信语音和刷短视频无缝切换极其丝滑；偏偏只要一开着代理软件从客厅走到主卧完成了一次 Mesh 漫游切节点，手里的外网页面和 ChatGPT 瞬间假死定格五秒到十秒，仿佛网线被人暗中掐掉又接上一般——究竟是 Mesh 没组好，还是代理内核拖住了脚步？',
    principleSummary: '全屋走动发生 AP 漫游 switching 时有两个极微妙的底层网络接力动作同时发生：**1. 路由器层面的 `802.11r` (Fast BSS Transition) 兼容鸿沟与局部 ARP 表泛洪迟滞**——极少数终端无线网卡或老旧客户端驱动与部分厂商强行开启的非标准 `802.11r` 快速漫游握手存在冲突，触发短暂微秒级到秒级的丢包/重认证重连；**2. 客户端长连接池无法瞬时感知漫游丢包切换**——虽然在同子网 Mesh 下你的内网 IP 没变，但漫游切线瞬间的连续数个微掉包撞上代理内核较长无感知的 TCP 空闲保活探测（以及内核没有触发物理连接重刷），使得几条正挂着传输的旧套接字僵硬卡在指数退避等待上。',
    sections: [
      {
        heading: '先分清锅在路由器 Mesh 射频参数，还是手机代理客户端本身',
        paragraphs: [
          '拿着手机在客厅与主卧来回走动同时用代理遇到卡死先别盲目砸路由器。第一轮极简验证：**把手机代理软件完全关掉，继续以同样的步速从客厅走到卧室同时盯着后台持续 `ping` 家里主路由器网关 IP 观察几十秒**！',
          '如果在“纯关代理”状态下走动那两步就已经看见 `ping` 输出连续丢了 4–5 个包或者猛增一串 300ms 超时红字，那就实锤是 **路由器 Mesh 设置（如多节点信号覆盖重叠太死一直黏连、或者特定手机/Mac 网卡和开启的 `802.11r` 快速漫游不兼容重连报错）** 拖的泥；而如果 `ping` 网关仅仅闪了一下 10ms 零丢包丝滑过去，一开代理却卡死十秒——真凶立刻锁定在你代理软件里那些超保守不及时清盘的底层 TCP 保活与并发配置！',
        ],
      },
      {
        heading: '调整无线漫游 `802.11k/v/r` 与代理软件端快速重探策略',
        paragraphs: [
          '在现代全屋无线调优中，一个经受百般考验的稳妥习惯是：**保留 `802.11k` 与 `802.11v` 协助设备聪明扫描邻居信道信号，而仅当全屋全是支持规范较新的旗舰机且确认无老旧设备死锁时才试探开启 `802.11r`（一旦排查到与 Mac/部分安卓/智能家居存在掉线兼容毛病，毫不犹豫单独关闭 `802.11r` 往往瞬间消除神秘断流！）**。同时在代理客户端这侧，适度调短检测保活间隔或采用基于 QUIC 支持平滑迁移的节点应对偶发切换掉包。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: '桌面/移动代理侧应对 Mesh 漫游与轻微射频微丢包的稳健设置对照',
          code: `# 1. 适当缩短半死连接发现周期（桌面/笔记本常用）：
keep-alive-idle: 60
keep-alive-interval: 10
tcp-concurrent: true

# 2. 如果走 OpenWrt 无线 AP 且怀疑 802.11r 造成 Apple/部分芯片漫游瞬断：
# 检查 /etc/config/wireless 中的 ieee80211r 参数，可临时尝试置 '0' 测试对比（保留 802.11k/v）：
# uci show wireless | grep -E "ieee80211|ft_"`,
        },
      },
      {
        heading: '警惕“弱信号死死粘连远端主路由”引发的全屋慢如龟速',
        paragraphs: [
          '还有一半“漫游后觉得卡顿”根本与代理一毛钱关系都没有——你以为自己走到了卧室已经切到了卧室门口的那个副 Mesh 节点，其实手机为了省事还死死咬住十米外客厅那台只剩 -78dBm 微弱信号的 5GHz 主节点不松口！此时所有包都在超低物理协商速率下拼命重传。在支持漫游阈值调节的 Mesh 系统适当将踢除弱信号阈值调高（如 `-70dBm` 踢下线强制改连就近满格信号节点），往往能瞬间治好一切所谓“走到卧室梯子就废了”的幻觉。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '笔记本合着带着穿过走廊换到书房节点上，打开代理连接状态显示全绿却整整十五秒没有任何网站回复。',
      diagnosis: [
        '优先排查是否电脑端开着支持老版驱动的 Wi-Fi 网卡在跨 AP 切换时短暂触发了操作系统网络重置通知（从而卡死未销毁旧活跃插座），试着在代理 GUI 上顺手点一下「关闭活跃连接（Close Connections）」确认是否立即秒好！',
        '针对启用了 MLO（Wi-Fi 7 多链路聚合）的新设备，若遇到代理软件下偶发双频并发抢占丢包，测试先切回单 5GHz 稳定信道排除早期部分网卡固件的 Wi-Fi 7 MLO 兼容小毛病。',
      ],
    },
    riskAndRollback: {
      riskNote: '盲目在路由器把弱信号强制踢除阈值设置得过于激进（例如只要信号低于 `-60dBm` 就一脚踹掉强迫重连），会导致你坐在客厅与书房中间临界区域时手机每隔十秒钟被无情踢下线反复重连一次，直接引发会议通话与代理隧道全部撕裂崩坏！',
      rollbackSteps: [
        '如果调整 Mesh 射频参数或关掉 `802.11r` 后出现漫游切换更加卡顿，改回出厂默认安全设置（保持 `k/v` 开、合理调整节点之间发射功率错开覆盖区，避免高功率满格重叠粘连）。',
        '若是在笔记本在家里固定书桌工位长期跑大下载或高频开发，直接插一根实体六类千兆网线彻底告别无线漫游一切变数！',
      ],
    },
    faqs: [
      {
        q: '为什么同样是切了一遍无线路由节点，我关着代理的时候看抖音/刷小红书好像根本没觉得卡，偏偏开着外网梯子逛网页就会停住几秒？',
        a: '非常好的洞察！第一，国产大型短视频 App 拥有极其激进的双线/预加载与容错机制（提前缓存好了后面十来秒视频流，哪怕断网三四秒重新握手你根本看不出来！）；第二，像高交互性的流式 AI 对话或跨海单线程代理长管道一旦因为漫游微断错过了那一次 TCP ACK，需要重新承受几十到百余毫秒跨境往返重传周期或手动重刷连接，体感自然放大了好多倍。',
      },
      {
        q: '家里用着“无线回程 (Wireless Backhaul)” Mesh，对挂着机场看高码率视频延迟影响大吗？',
        a: '比“有线网线回程”影响要明显得多！无线回程必须通过空气信道一跳再接一跳往主路由接力中转（尤其是便宜双频无线回程直接带宽减半、空中无线电半双工冲突丢包率大幅攀升），很容易把我们在前面讲过的物理本地段延迟 `T1` 和抖动抬高好几倍；只要装修留有暗管网线，强烈务必全部改为 **有线网线回程**！',
      },
    ],
    references: [
      { label: 'OpenWrt Official 802.11r / 802.11k / 802.11v Roaming Guide', url: 'https://openwrt.org/docs/guide-user/network/wifi/roaming' },
      { label: 'Mihomo General Keep-Alive Options Reference', url: 'https://wiki.metacubex.one/config/general/' },
    ],
    relatedSlugs: [
      'windows-tun-interface-metric-and-wifi-switch',
      'dial-timeout-and-tcp-keepalive-idle-tuning',
      'multi-hop-relay-chain-latency-budget-model',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'shandianshu'],
    diagramId: 'TK-SVG-23',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-162',
    slug: 'pppoe-mtu-1492-vs-1480-pppoe-rfc4638',
    shelf: 'C4',
    title: 'PPPoE 拨号宽带 MTU=1492 遇到套层代理产生碎片？启用 RFC 4638 Mini-Jumbo Frames 实测',
    seoTitle: 'PPPoE宽带MTU 1492代理分片优化：RFC 4638 1500全MTU实测ping验证',
    seoDescription: '解析家庭宽带PPPoE拨号自带8字节头将最大传输单元压缩到1492后叠加多层加密代理可能造成的MTU边界分片卡顿，讲解RFC 4638(MTU 1508父接口+1500 PPPoE)消除分片技术与ping -M do实测命令。',
    primaryKeyword: 'PPPoE宽带MTU 1492代理分片优化',
    searchIntent: '底层网络 / MTU 调优',
    lead: '一般正常以太网的默认最大传输单元（MTU）严丝合缝卡在 **1500 字节**；偏偏绝大多数家用光纤宽带用着上世纪留下的 **PPPoE 拨号**，硬生生从那 1500 字节里扣走 8 字节协议头只剩 **`1492`**！平时光跑普通直连还没感觉，一旦上面再叠加上 Proxy 隧道封装、或者遇到某些屏蔽了路径 ICMP `Fragmentation Needed` 通知包的死板网关，立刻暴发令人抓狂的 **“网页标题和字秒出，唯独大图与大接口请求永远卡死不动”** 的路径 MTU 黑洞！',
    principleSummary: '传统的以太网标准限制每帧载荷不得大于 1500B，PPPoE 被迫从内部划掉 `6 字节 PPPoE 头 + 2 字节 PPP 协议头 = 8 字节` 变成 1492；而只要两端（你家里拨号路由器、光猫交换芯片及运营商局端 BRAS 接入网关）同时支持 **RFC 4638（Baby Jumbo Frames 迷你巨型帧）**，把物理以太网口预先略微拔宽一点到 **`MTU = 1508`**，那么减去 8 字节 PPPoE 头以后里面正正好还能保留完整无缺标准 **`MTU = 1500`**，彻底抹平家宽与全球公网标准以太网之间的那 8 字节天然台阶鸿沟。',
    sections: [
      {
        heading: '理解什么时候真的该折腾 RFC 4638，什么时候靠 MSS 钳位就够了',
        paragraphs: [
          '客观讲清楚 engineering 取舍：在正常的 TCP 流量场景下，只要你的拨号主路由防火墙乖乖开着 **MSS Clamping（最大分段大小钳制，如 OpenWrt 防火墙区域常规开启 `mtu_fix="1"` 将 TCP SYN 中的 MSS 自动压到 `1452`）**，所有基于普通 TCP 的代理通信本来就已经非常稳健流畅，不会卡死。',
          '然而遇到跑在无独立 MSS 自动协同机制的 **原生 UDP 大包流量（例如不自带严格限宽的 WireGuard/QUIC/Hysteria 2 大帧探测）** 或者多跳套娃叠加外层隧道头时，原本留好的 1500 标准估算余量撞上外面 `1492` 的物理窄口就有概率触发反复拆片重传或直接掉黑洞。此时如果你的地区光猫与运营商机房支持 **RFC 4638** 把整个家里宽带恢复纯正 `MTU 1500`，全屋一切隧道（不管 TCP 还是 UDP）立刻摆脱这个先天短 8 字节的历史包袱。',
        ],
      },
      {
        heading: '用一条 `ping -M do` 测试你家当前线路与运营商支持度的真相',
        paragraphs: [
          '不要自己想当然直接硬把路由器的 MTU 调成 1500 就完事大吉！如果家里那只运营商光猫死板拦截超过 1500 字节的以太网物理帧，你单方面在路由改大反倒制造全网大包 100% 全部丢包死亡！验证前与改完后，务必执行 **`ping -M do -s 1472`**（`1472` 字节 ICMP 净载荷 + `20B` IP头 + `8B` ICMP头 = 严丝合缝整 **`1500` 字节**，外加 `-M do` 禁止中途切片）对着公网可靠地址实际压测发包验证！',
        ],
        codeBlock: {
          lang: 'bash',
          title: '实测宽带物理 MTU 真实边界 (1492 vs 1500) 及 OpenWrt RFC 4638 配置样例',
          code: `# 1. 测试标准 1500 MTU 是否能不分片穿过当前宽带到达外部公共目标 (1472 + 28 = 1500)
# Linux:
ping -c 4 -M do -s 1472 223.5.5.5
# Windows cmd/PowerShell: ping -f -l 1472 223.5.5.5
# (若返回 Packet needs to be fragmented 或 100% 超时，改测 -s 1464 即对应 1492 MTU)

# 2. OpenWrt 支持物理网口调为 1508 + pppoe-wan 设 1500 的 UCI 示例（先确认光猫支不支持！）
# uci set network.eth0.mtu='1508'
# uci set network.wan.mtu='1500'
# uci commit network && /etc/init.d/network reload`,
        },
      },
      {
        heading: '如果所在城市的光猫/局端不支持 RFC 4638 怎么办？稳妥退守之道',
        paragraphs: [
          '国内不同省份不同时期光猫与局端网关对 RFC 4638 开放程度差异极大：部分省份顺滑支持 `1472` 秒通，也有相当多老区老型号光猫甚至局端交换机死卡在常规 1500 物理包长死活过不去 1508。**遇到发 `1472` 失败千万别硬撑！** 老老实实保持常规默认 `1492` PPPoE MTU、确保主路由防火墙开启 **`mtu_fix="1"`**（MSS 钳制），并且将本地代理客户端如 Mihomo TUN 中的 `mtu` 值稳健设在 **`1400` 或 `1280`**、WireGuard 设为 **`1280`–`1420`** 即可百分之百彻底绝杀一切大包黑洞断流隐患！',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我在 OpenWrt 按教程调了 eth0=1508、wan=1500，重启后虽然也能拨号连上微信聊天发文字，可一打开大图片网站或者发起 HTTPS 复杂上传直接彻底卡死不动！',
      diagnosis: [
        '100% 证实你家的光猫硬件口或上级宽带局端 BRAS 设备**根本不支持 RFC 4638 迷你巨型帧（1508）**！PPP 协商阶段虽然两边表面允许你宣称设成了 `1500`，可真实大于 `1492` 的满尺寸物理包一送到光猫网口就被当场无声绞杀丢弃了！',
        '立即执行 `ping -M do -s 1472 223.5.5.5`，十有八九显示 `100% packet loss`。立刻删掉那两行设置还原默认 `eth0=1500` 与 `wan=1492` 一秒全网复活恢复流畅！',
      ],
    },
    riskAndRollback: {
      riskNote: '盲目在不支持 1508 巨帧的接入链路强开假 `MTU=1500`，引发的恰好正是网络里最隐蔽恶心的一种故障：“小字节测试（Ping / DNS / 文字聊天）全部通畅绿灯，只要任何大文件传输或者 TLS 传大证书就必死卡死”！测试必须用完整无分片大包 Ping 亲眼确认通畅方可保留。',
      rollbackSteps: [
        '执行如下三条指令立即清除还原标准默认 PPPoE 接口配置：`uci delete network.eth0.mtu; uci delete network.wan.mtu; uci commit network && /etc/init.d/network reload`。',
        '检查 OpenWrt 防火墙 `wan` 区域是否启用了 `option mtu_fix "1"`（MSS Clamping），这是确保一切普通 PPPoE 1492 环境不掉大包的最强护甲。',
      ],
    },
    faqs: [
      {
        q: '“`MTU = 1500` 的环境下，为什么我执行 `ping` 时测试长度填的却是 `1472` 而不是 `1500`？',
        a: '因为 `ping` 命令里的 `-s`（或者 Windows `-l`）参数指定的仅仅是“ICMP 包内部携带的有效数据负荷长度”。这帧包真正发上网线时，操作系统必须在它头上稳稳戴上 **`20 字节的 IPv4 包头` + `8 字节的 ICMP 控制头` = 28 字节**。所以 `1472 + 28 = 1500` 正好压在标准物理以太网一丁点也不多不少的天花板上；对应测试标准 `1492` MTU 则是 `1492 - 28 = 1464` 字节。',
      },
      {
        q: '如果我的光猫本身没有改桥接（就是光猫自己拨号接路由器普通 DHCP），还有机会搞 RFC 4638 吗？',
        a: '没有意义也搞不了！当采用光猫路由模式拨号时，PPPoE 是在光猫内部发出去的，你后面接的路由器仅仅只是隔了一层普通内网（`192.168.1.x`）并完全控制不了光猫自身的 PPPoE 网卡参数；此时你路由内部默认跑的虽然是 1500，但一出光猫门依然受到光猫内部 `1492` 限制（因此这种双重路由结构下务必把代理 TUN 客户端的 `mtu` 控制保守在 `1400` 左右防止越界分片）。',
      },
    ],
    references: [
      { label: 'IETF RFC 4638: Accommodating Maximum Transit Unit > 1492 in PPPoE', url: 'https://datatracker.ietf.org/doc/html/rfc4638' },
      { label: 'OpenWrt Official PPPoE & RFC 4638 Tuning Reference', url: 'https://openwrt.org/docs/guide-user/network/wan/wan_interface_protocols' },
    ],
    relatedSlugs: [
      'tun-mtu-1500-vs-1400-vs-9000-performance-tuning',
      'wireguard-home-vpn-plus-openwrt-outbound-proxy',
      'main-router-pppoe-vs-bypass-gateway-comparison',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-20',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-163',
    slug: 'openwrt-backup-and-rollback-before-proxy-upgrade',
    shelf: 'C4',
    title: '软路由升级代理插件前必做 3 件事：配置归档、保留原版启动项与 60 秒自动回滚保险',
    seoTitle: 'OpenWrt升级代理插件防失联备份：sysupgrade归档与60秒自动回滚机制',
    seoDescription: '建立软路由与Linux透明代理核心升级或改写防火墙规则前的零失误灾备工作流，提供sysupgrade -b完整配置归档、保留紧急单线还原方案及远程调试60秒未确认自动回滚脚本防彻底失联。',
    primaryKeyword: 'OpenWrt升级代理插件防失联备份',
    searchIntent: '运维习惯 / 灾备',
    lead: '每个折腾软路由的技术宅大概都体会过那种半夜冷汗直流的绝望瞬间：当时为了给某代理升级大版本核心或者手改两行 `nftables` 防火墙，在网页里刚按下那个看似人畜无害的「保存并应用 (Save & Apply)」——屏幕上的小圆圈转了两圈再也没停下，刷新直接报找不到网页，连 SSH 也再敲不开大门，家里全部电器当场集体哑火，而且软路由还在没有屏幕显示的弱电箱里！',
    principleSummary: '生产网络运维第一铁律从来不是“保证一次手写不错”，而是 **“假定本次改动绝对会错，提前为自己铺好不用拆机拔电也能退回来的防线”**。OpenWrt 体系下升级核心代理组件或改防火墙之前的三件保险分别是：**1. `sysupgrade -b` 导出一份包含完整配置和所有自定义规则包的离线压缩归档到自己本地电脑；2. 确保保留基础直通原生恢复方式或留妥未受感染的原版启动状态；3. 针对远程操作测试高度危险的新防火墙规则时，提前预设一个 60 秒后自动撤销回滚并重启防火墙的“死人开关 (`Dead Man Switch` / `at` 回滚计划)”——你确定通了才去掐掉计时器！**',
    sections: [
      {
        heading: '第一与第二保险：本地完整备份配置 + 核心二进制老版本留存',
        paragraphs: [
          '千万别以为点了代理插件内部网页界面的“导出 YAML”就等于备份好了整个路由器！插件升级经常会伴随着依赖库（`sing-box` / `mihomo` / `kmod-nft-*`）变迁或者破坏掉全局 `/etc/config/dhcp` 与 `/etc/config/firewall`。花五秒钟通过 OpenWrt 界面「系统 → 备份/升级 → 生成备份」下载一份全系统核心打包压缩包到本地桌面，哪怕等会儿全崩了恢复出厂后传上去一键还原又是三条好汉！',
          '同时在升级新的代理核心二进制（比如替换新版本的 `mihomo` 二进制文件或 `opkg upgrade` 更新插件）前，顺手执行 `cp /usr/bin/mihomo /tmp/mihomo.bak` 留好刚才跑得顺滑的上一版可执行文件副本——一经发现新版本报错不兼容你的订阅格式，两秒钟覆盖回去重启服务立即救场。',
        ],
      },
      {
        heading: '第三保险（远程改规则必用神技）：死人开关延迟自动回滚脚本示范',
        paragraphs: [
          '如果你正好人不在家里（或者软路由装在几米高极难接显示屏的机柜里），准备远程 SSH 修改关键网络 `network` / `firewall` 或重刷高危代理拦截链——在直接敲下执行应用命令**之前**，先用后台倒计时进程挂好一个 60–90 秒后必然触发复原的操作。只要你改完配置发现新连接顺畅无误能敲进命令行，立即 `kill` 掉这个倒计时；万一改乱瞬间全盘断网失联连自己都被锁在外面，等够 60 秒后台计时器一到自动给你覆写回原先安稳的原配网络重启救命！',
        ],
        codeBlock: {
          lang: 'bash',
          title: 'OpenWrt 动刀代理与防火墙之前的规范配置备份与 60 秒自动回滚防呆脚本',
          code: `# 1. 导出整个 OpenWrt 的全部关键用户配置归档至本地（确保无任何遗漏）
sysupgrade -b /tmp/openwrt-pre-upgrade-backup.tar.gz
# 通过 scp 拉回你自己日常使用的笔记本硬盘永久妥善留档：
# scp root@10.27.42.1:/tmp/openwrt-pre-upgrade-backup.tar.gz ./

# 2. 修改关键网络/防火墙前的“死人开关”延迟自动恢复演示（改完断网60秒自动撤销！）
cp /etc/config/firewall /tmp/firewall.safe.bak
( sleep 60 && cp /tmp/firewall.safe.bak /etc/config/firewall && /etc/init.d/firewall reload ) &
ROLLBACK_PID=$!

# 执行高危调整测试... 如果测试成功还连得上 SSH，立刻撤销刚才的倒计时保险：
# kill $ROLLBACK_PID`,
        },
      },
      {
        heading: '理解 OpenWrt 官方自带的「90 秒安全回滚确认」为什么有时管用有时失灵',
        paragraphs: [
          '新版本 OpenWrt LuCI 网页界面在修改某些核心网络配置点击「保存并应用」时确实内置了一个 `90秒内若前端网页没发送确认信号就自动回滚 (Apply Unchecked vs Revert)` 的安全框！**然而千万别完全依赖它——它只管你在 LuCI 页面修改 UCI 核心网络配置，却几乎完全不管你手动 SSH 改的外部文件、以及多数第三方代理插件自己独立写出的脚本与运行态 `nftables` 防火墙规则！** 当第三方插件改坏核心导致直接断流，那个内置网页计时器有时根本帮不上任何忙，因此养成自带核心备份与独立验证的习惯绝对必要。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '如果不小心已经手误没备份就改瘫痪了路由、彻底断网且后台登录不进去怎么办？',
      diagnosis: [
        '第一反应绝对别急着长按机身 Reset 键把整个机器清空！先测试给你的笔记本网口手动设置与路由器同网段静态 IP（比如路由原来是 `10.27.42.1`，把笔记本网口手动固定写 `10.27.42.99` 子网掩码 `255.255.255.0` 不填网关），直插网线看能不能绕过坏掉的 DHCP / DNS 抢进路由器 SSH 管理门停掉故障代理服务！',
        '如果连这招也不管用，针对官方 OpenWrt 固件，拔电重新通电开机刚亮灯闪动时连敲机箱电源/重置键进入 **Fail-safe 安全故障模式**（OpenWrt 默认退回 `192.168.1.1` 纯净最小化紧急维护状态），进到内部调用 `mount_root` 再亲手把刚才写坏的那一两条配置文件删改回来即可无损大满血复活。',
      ],
    },
    riskAndRollback: {
      riskNote: '千万不要直接在家人正在远程工作开高清重要会议、甚至不在本地且毫无物理接手人手时去远程给主路由器升级大跨度版本号的核心防火墙插件（如从老版 `fw3` 升级到 `fw4` 或者直接换装全新未试用过的新插件）；任何影响底层通道的大升级都应在周末宽裕空闲时段且先配好应急直通备选节点后再动手！',
      rollbackSteps: [
        '始终随手利用 `sysupgrade -b` 将最近一次极度稳健无报错的配置压缩包存于自己个人主力工作电脑或可随时读取到的安全目录内。',
        '针对频繁试验折腾新代理内核、新分流脚本的高手，更推荐把这类实验负载全部从物理主路由拆出来放到旁路由、PVE LXC 快照或者一台 Docker/虚拟机快照里面，点一下恢复 3 秒即复原毫无风险！',
      ],
    },
    faqs: [
      {
        q: '执行 `sysupgrade -b` 备份出的 `.tar.gz` 文件里，到底包不包含我下载安装在路由器里的第三方代理插件代码（如整个 `mihomo` 核心或 `HomeProxy`）本身？',
        a: '非常核心的认知盲区！**标准 `sysupgrade -b` 只备份位于 `/etc/` 及少量声明保留列表里的纯文本“配置与设定档案”（即密码、订阅链接、防火墙设置）**，它**绝不会**把你通过 `opkg install` 额外装进去的几兆十几兆 `.ipk` 二进制软件本身打包进备份文件！如果遇到极端情况全机重置回官方裸固件再把那份备份传进去，你需要先重新联网装齐对应插件与核心，才会完美恢复工作。要做到连插件加软件一秒完整无脑克隆还原，唯有通过 PVE/ESXi 虚拟机快照或者直接给磁盘整盘镜像备存！',
      },
      {
        q: '每次代理插件提示有小版本更新（比如只是加个小修复），我都必须全删全重来还是直接原地覆盖安装即可？',
        a: '对于同构大分支内常规平级更新（例如 HomeProxy 小版本升级或仅单独更新核心版本号），确认看一眼官方 Release 升级日志没有标注“Breaking Change（破坏性配置重构）”，保存一份配置备份后直接安全升级覆盖通常即可无缝衔接；唯有跨底层大架构重构（如跨越 OpenWrt 大版本、彻底更换不同核插件）才需要提前做干净重置。',
      },
    ],
    references: [
      { label: 'OpenWrt Official Backup, Restore and Failsafe Mode Guide', url: 'https://openwrt.org/docs/guide-user/troubleshooting/backup_restore' },
      { label: 'OpenWrt Sysupgrade CLI Reference', url: 'https://openwrt.org/docs/techref/sysupgrade' },
    ],
    relatedSlugs: [
      'openwrt-24-firewall4-nftables-architecture',
      'main-router-pppoe-vs-bypass-gateway-comparison',
      'pve-lxc-openwrt-vs-kvm-vm-network-passthrough',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-21',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-164',
    slug: 'airport-entry-ddos-resilience-and-multi-cname',
    shelf: 'C4',
    title: '遭遇网络波动时为什么大机场换个入口域名就能秒恢复？揭秘 CNAME 调度与入口灾备机制',
    seoTitle: '机场节点入口CNAME多线路调度原理：高防DDoS切换与DNS TTL配合逻辑',
    seoDescription: '深入解释成熟商用机场为何在订阅里采用动态CNAME别名域名作为入口节点地址而非直接写死单一IP，剖析面临同行恶意DDoS流量攻击或路由故障时CNAME调度+低DNS TTL是如何实现分钟级全局无感救灾切换。',
    primaryKeyword: '机场节点入口CNAME多线路调度原理',
    searchIntent: '架构理解 / 高可用',
    lead: '用小作坊机场最怕遇上“打架连坐”——某天节点突然大面积同时全灭，老板在群里哭着发通知说“旧中转机被打死进黑洞了，大家赶快去官网重新手动删掉老订阅、拉一份新下发硬编码 IP 的配置重新导一遍！”——结果那些不常看群的普通用户白白断网好几天。而大厂高口碑机场明明遭遇了同样猛烈的恶意流量冲击，怎么常常你连重新导订阅都不用，顶多卡顿一两分钟突然自己就重新绿灯丝滑恢复了呢？全靠幕后默默流转的一张活调度图：**`CNAME` 动态别名 + 极短 `TTL` 入口调度架构**。',
    principleSummary: '如果在下发给千千万万用户客户端配置文件里的服务器字段 `server:` 直接写死了硬邦邦的裸数字 IP（比如 `113.108.x.x`），一旦这唯一入口 IP 被攻击进运营商清洗黑洞或者机房断电故障，全世界用户的客户端都得死死去敲那个失联的门牌号，直到用户自己动手手动更新订阅才能换到新 IP。成熟的架构在每个用户配置里写的永远是**可控逻辑域名（如 `sz-entry.example.net`）**，并在 DNS 权威面板通过 **`CNAME` 指向背后真正受控的一排多线备用服务器或清洗高防中心**，辅以极短的 **`TTL = 60 秒` 刷新寿命**——一旦遭遇主入口异常，运维只需在云端改写一行 CNAME 解析指向健康备胎机房，客户端不用重新下载订阅配置，TTL 过期重问一次地址就自动跑通了。',
    sections: [
      {
        heading: '为什么死写固定 IP 在面对大规模商业波动时极其脆弱',
        paragraphs: [
          '国内高品质商业中转入口服务器在特定敏感时期经常面对严苛的双重风险挑战：一方面有恶劣竞对同行雇佣肉鸡发起几十 G 到上百 G 的异常 TCP/UDP 攻击直接迫使单台服务器被运营商触发“物理拔线黑洞隔离（一进黑洞起码关半小时甚至一天以上）”——如果你机场下的订阅是裸 IP，所有不关注频道通知甚至手机在后台完全不会刷新面板的用户瞬间断网彻底变成盲人！',
          '另一方面，哪怕是同一家运营商同一个城市机房，也会时不时在凌晨调整光缆割接或变更端口策略。借助 **多级 CNAME 链条架构**（用户端订阅记着固定不变的一级逻辑域名 → 机场调度层根据实时监控拨测状态动态把二级域名切指向当前未受波及的深圳备用机、东莞高防清洗集群甚至上海 B 口），就算半夜节点挨打，整个网络往往在你睡觉喝水的几分钟里已经在云端完成无缝手术迁徙！',
        ],
      },
      {
        heading: '用 `dig +trace` 观察一个入口域名的完整 CNAME 调度路径与 TTL 寿命',
        paragraphs: [
          '好奇自己手里正在用的机场背后入口到底是傻傻死写的一成不变单点，还是具备精细调度韧性的 CNAME 架构？用标准的终端 `dig` 工具一看域名背后真实解析路径，连带看它设置的缓存过期 TTL 是 `60` 秒敏捷快切还是傻傻的 `86400` 秒死板长缓存，门道瞬间一目了然。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '观察节点入口域名背后是否采用 CNAME 动态调度及检查真实 TTL 生效秒数',
          code: `# 1. 直接查入口域名的全部回答记录（关注中间有几层 CNAME 以及最左侧的 TTL 剩余秒数）
dig ingress-hk.airport.example @223.5.5.5

# 2. 解读关键响应输出：
#    - 若返回包含多条 CNAME 链且前面 TTL 较小（如 60 或 120），说明支持几分钟内快速切换灾备机房！
#    - 若直接吐出单一硬编码 A 记录且 TTL 高达 3600+，遭遇故障时本地 DNS 与内核缓存可能会死等一小时不换新 IP！`,
        },
      },
      {
        heading: '客户端侧的“假性不生效”顽疾：本地 DNS 长缓存与连接复用黏滞',
        paragraphs: [
          '不过千万别以为只要机场后端切好了 CNAME，客户端就 100% 在第 61 秒准时跳走：很多家庭劣质光猫或者某些强硬本地路由器自带一个恶心的功能叫 **“强制篡改拉长最小 DNS 缓存 TTL”**（不管人家网站设的 60 秒多短，某些小路由器自己非要硬留十分钟半小时才去重问），外加一些手机内核在旧 IP 不完全彻底崩溃的时候死咬着滞留缓存连接不撒手！这就是为什么大厂出了故障并很快通告“后台已自动恢复”之后，你依然最好在手机点一下切换或者手动断重连一下客户端（甚至执行一下刷掉设备本地 DNS 缓存），新解析下来的顺畅备用入口立即重现！',
        ],
      },
    ],
    troubleshooting: {
      symptom: '机场官网已经发公告说新入口早就切换恢复完毕了，可我的电脑和路由上同一个节点怎么测还是全红连不上旧 IP？',
      diagnosis: [
        '优先排查家里路由器（或电脑本地操作系统 `ipconfig /flushdns`）是不是死死缓存着刚才那个挨打进黑洞的废旧 IP 没有刷新到期；使用本地电脑终端直接运行 `nslookup 节点入口域名 223.5.5.5` 看此时拿到的新地址与代理软件当前连接日志里显示的去往远端真实目的 IP 是不是已经脱离同步！',
        '若查出机场在彻底换线的时候干脆修改了节点的一级域名或者更换了端口，必须在客户端里手动点击一下「更新订阅（Update Subscription）」，拉取最新版订阅参数方可对齐（建议平日在安全可控范围内开启客户端自带的合理 `auto-update` 如每 24 小时自动刷新一次订阅）。',
      ],
    },
    riskAndRollback: {
      riskNote: '若自己建站或者自己做中转给少数朋友共享而设置了过分极端的 **`TTL = 1 秒`** 兼并滥用极其复杂的多重嵌套跨地域 CNAME（套四五层域名跳来跳去），不仅导致每一次新建连接的冷解析被迫反复穿透多层权威查询拖慢速度，某些对极短 TTL 不友好的本地电信递归 DNS 服务器还可能直接忽略强制保留最低几分钟缓存造成混乱！日常稳定容灾 **`60–120 秒`** 属于最佳实践甜点区间。',
      rollbackSteps: [
        '遇到长期看公告显示已经自动切线、自己本地却死活卡死在老地址不动的情况，最快一秒排障手段是暂时手动关闭并重新开启本地代理客户端核心（彻底冲刷掉内存中的连接和核心 DNS 缓存）。',
        '保留在自己常用主力机场之外随时有第二家异架构备用机场在待命列表里面（真正高可用不靠单家自身 CNAME 神话，多提供商并行才是终极不翻车保险！）。',
      ],
    },
    faqs: [
      {
        q: '“订阅里全部节点写同一个大入口域名”和“几十个节点各自写着一堆完全不同的独立域名/IP”，哪一种做法更好？',
        a: '各有利弊、体现机场背后不同的运维策略！**全写同一个智能入口域名（加端口号区分不同落地）**的好处是用户连接极其统一、借助 BGP+CNAME 调度极其简洁易管，缺陷是一旦这单一逻辑域名遭到恶意域名阻断或误污染需要紧急全面改换主入口域名或刷新订阅（高防成熟机场常把多条备用域名一并下发在列表不同条目做互备）；**几十个地区分散写不同实体多入口域名（例如广移入口、沪港入口、京日入口各自独立拆分）**则是把卵分散在不同篮子里，哪怕某省单口遭殃完全不波及另两个入口节点，让用户能人工立刻无缝自救切换！',
      },
      {
        q: '为什么客户端软件里“自动定期更新订阅”不能开得太密集，比如设成每 5 分钟自动拉一次？',
        a: '因为绝大多数机场的订阅 API 后端为了防止恶意爬扫与过载，对单用户的订阅链接拉取频率都设有严格的 **Rate Limit 限流风控**！如果你挂着十台设备且每台都设成几分钟猛刷一次订阅地址，机场后端轻则直接返回 `429 Too Many Requests` 拉黑这串链接半天拉不到节点，重则直接自动触发异常账号冻结保护！设定每 `24 小时`（或者每周手动/每 12 小时）更新一次完全够用。',
      },
    ],
    references: [
      { label: 'IETF RFC 1034 / 1035: DNS CNAME & TTL Caching Principles', url: 'https://datatracker.ietf.org/doc/html/rfc1035' },
      { label: 'Cloudflare DNS CNAME Flattening & Failover Routing Docs', url: 'https://developers.cloudflare.com/dns/cname-flattening/' },
    ],
    relatedSlugs: [
      'bgp-anycast-edge-ingress-and-latency-trap',
      'iepl-iplc-vs-bgp-transit-physical-routing',
      'dual-airport-ha-pairing-primary-plus-backup',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'dalaoyun'],
    diagramId: 'TK-SVG-19',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-165',
    slug: 'edge-and-enterprise-vlan-proxy-isolation',
    shelf: 'C4',
    title: '小型工作室用 VLAN 划分办公网络：研发测试 VLAN 走网关代理、访客与监控 VLAN 彻底直连',
    seoTitle: 'VLAN划分研发走代理访客直连配置：802.1Q网口与SSID多网隔离实战',
    seoDescription: '面向小型研发工作室或极客大宅提供基于IEEE 802.1Q VLAN标签的物理隔离方案，实现同一个路由器/交换机下同时拆分出“研发科学网”、“来宾访客网”及“纯本地监控/IoT直联网”互不干涉不蹭流。',
    primaryKeyword: 'VLAN划分研发走代理访客直连配置',
    searchIntent: '工作室组网 / VLAN',
    lead: '几十人的小型技术团队或家里人来人往的工作室场景中，网络运维常陷入极度焦灼的混战：研发同事急着要无障碍拉代码和看外文技术文档、跑着 AI 接口；但同时办公室前台接待着大量带各种不知装了什么软件的手机访客连进同一个 Wi-Fi，还有角落里连着好几台 24 小时狂传高清云监控的摄像头与打印设备。把全部终端塞进同一个大扁平网络里，不是访客顺便看外网刷空了团队昂贵的专线流量配额，就是哪天来宾电脑带进个恶意局域网扫描蠕虫直接把研发内网服务器摸个底朝天。',
    principleSummary: '正规企业网与现代智能软路由通过 **IEEE 802.1Q VLAN（虚拟局域网标签）** 用软件逻辑把同一根物理交换机线缆和同一个无线 AP 硬生生劈成几条彻底隔离的“平行数字世界”：**VLAN 10 (`Dev-Proxy`，绑定工作台网口与专属研发加密 Wi-Fi SSID)** 所有流量无缝流过软路由上的科学分流网关直奔高价低抖动专线；**VLAN 20 (`Guest-Direct`，绑定大厅与访客 Wi-Fi)** 不仅与研发内网服务器完全切断互访防火墙隔离，在透明代理防火墙规则钩子上更处于完全直连跳脱范围之外，绝对连代理核心的一根毛都碰不到；**VLAN 30 (`IoT-Isolated`)** 专门安放摄像头与杂物设备只跑本地直出甚至受限只允许向内网 NVR 汇报。',
    sections: [
      {
        heading: '理解 VLAN 隔离比单纯“在代理软件勾选设备黑名单”高明在哪里',
        paragraphs: [
          '不少人会反问：“在 OpenWrt 透明代理插件的黑白名单里挨个把不走代理的手机填进去绕行不行吗？”——**如果是个人小家庭，行！如果是工作室、合租房或设备动辄上百的复杂环境，纯按单机 MAC 填表简直是维护地狱！**',
          '因为现在手机为了保护隐私早就开启了「随机 Wi-Fi MAC 地址」功能，来客人连一次换个新 MAC 与新 DHCP IP 瞬间躲掉你的黑名单去偷跑机场流量；而基于 **VLAN + 独立子网网段（`10.20.10.0/24` 研发 vs `10.20.20.0/24` 访客）+ 对应独立无线 Wi-Fi 名称 (SSID)** 治理则是物理降维打击：**只要你输入了访客密码连进了 `Office-Guest`，不管你手机 MAC 一小时随机变十次、装了什么奇葩工具，这个接口下面的所有整段子网全在防火墙 `firewall4` 和路由层被划死直飞 `wan` 出口，且严禁穿越跨进 `10.20.10.x` 访问一台内部机器**，既保安全又护住流量配额！',
        ],
      },
      {
        heading: 'OpenWrt 24.10 DSA 新架构下单桥接多 VLAN 网段拆分与透明代理仅挂接指定 Zone 要点',
        paragraphs: [
          '现代 OpenWrt（21.02+ 至 24.10）采用标准 Linux **DSA (Distributed Switch Architecture)** 驱动管理多交换口与无线多 SSID 绑定。实现精准分隔只需要在核心层做到两点：第一，配置多个独立桥接/网口与对应独立网段（`br-lan.10` / `br-lan.20`），并且确保只有属于研发与工作台的接口 Zone (`lan_dev`) 才被允许接入代理软件透明接管列表，而 `guest` Zone 在防火墙设置仅允许直接转发给 `wan`（绝对不勾连 `lan_dev` 互通！）。',
        ],
        codeBlock: {
          lang: 'bash',
          title: 'OpenWrt DSA 检查 VLAN 子接口网段划分与仅对特定区域挂接透明代理验证',
          code: `# 1. 核对系统目前已设立划分出的独立网络接口与对应各自独立子网地址段：
ip -4 addr show | grep -E "inet |br-"

# 2. 验证 firewall4 Zone 区域防串网隔离配置：确认 guest 区域仅有权前往 wan 而禁止跨区连向 dev-lan：
uci show firewall | grep -E "zone|forwarding|src|dest"

# 3. 检查代理软件规则配置仅限拦截指定研发网段 (如 10.20.10.0/24)，完全不抓取 10.20.20.0/24 访客网段：
nft list ruleset | grep -E "10\.20\.10\.0|10\.20\.20\.0"`,
        },
      },
      {
        heading: '关于交换机与无线 AP 面板如何配合透传 Trunk VLAN 标签',
        paragraphs: [
          '如果工作室有多台分布在不同房间隔断里的无线 Mesh AP 甚至多口交换机，记得核心物理连线要求中继交换机与 AP 都要支持标准的 **`802.1Q VLAN`**（也就是常说的支持 VLAN 的轻量网管交换机，百元级别即可买到，以及支持多 SSID 绑定各自独立 VLAN Tag 的现代商用/OpenWrt AP）！如果中间图省钱串联了一只十几块钱完全不认识 Tag 的纯傻瓜铁壳桌面小交换机，有些极其廉价的老芯片会直接把带着 4 字节 802.1Q VLAN 标签头的以太网包丢弃或扒皮搞乱导致副网断联——选对底层支持交换设备就能实现“一根网线传三套彻底不相交网络”的极其舒爽整洁工程！',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我在 OpenWrt 建好了 VLAN 20 与专属访客 Wi-Fi `Guest-WiFi`，可手机连上去之后转圈永远卡在“正在获取 IP 地址”死活拿不到网！',
      diagnosis: [
        '高发低级配置缺环：**新建好了新的接口（如 `guest` 接口设为静态 IP `10.20.20.1`），但忘记在 `guest` 接口的「DHCP 服务器」页签里勾选打开配置它自己单独那一份 DHCP 地址池派发开关**（或者忘了在中间经过那台网管交换机对应端口同时设置 `Tagged` 放行 `VLAN 20` 到目标 AP 端口）！',
        '另外检查 `firewall4` 新建好的 `guest` Zone 的 `input` 策略：如果因为防访客偷登路由器而设成了 `REJECT/DROP`，却忘了专门额外放行两条针对本路由器自身的 **`UDP 67-68` (DHCP 拿地址)** 与 **`TCP/UDP 53` (DNS 解析)** 规则，手机同样一辈子拿不到 IP！',
      ],
    },
    riskAndRollback: {
      riskNote: '在远程 SSH 顺着主线网口动手直接改写这唯一物理网卡上的 DSA VLAN 配置（`bridge-vlan` 开启后一旦忘了同步调整自己的管理网关去关联一个有效 VLAN 接口或漏掉把管理 `lan` 划入合法 Untagged 端口），点应用保存的一刹那会立刻全网彻底切断管理连线锁死在外面！**做 VLAN 网桥改造必须先接通备口（或者确保有近在手边的显示器/网线应急）兼打好前文介绍的自动回滚保险！**',
      rollbackSteps: [
        '如配置完发现访客 Wi-Fi 与研发网居然还能互相 ping 通泄露或者代理误抓了访客网，立刻检查 `nft list ruleset` 确认是不是某条代理脚本图省事硬抓了所有入站源 IP 而无视了 Zone 划分——显式在透明代理插件“源地址/接口白名单”里指明只收研发专属的 `10.20.10.0/24`。',
        '若调试期间把工作室全部电脑都弄断了网络，插进预留没动过的不带 VLAN Tag 纯正应急默认维护网口（非常建议永远在四网口工控机留一个口单独留着纯直出管理口不绑复杂 VLAN！）进去还原 `/etc/config/network`。',
      ],
    },
    faqs: [
      {
        q: '“研发段走带代理网关的 OpenWrt，访客段彻底直连主宽带”，访客网的 DNS 也会完全脱离代理的 Fake-IP 机制吗？',
        a: '会的，而且**务必让它彻底脱离！** 当访客段通过自己的网关和独立 DHCP 分发拿到的 DNS 设置为纯净的常规国内公共 DNS（如 `223.5.5.5` / `119.29.29.29`）而不是转发给你代理内核的 `Fake-IP` 解析器端口时，访客设备不但拿到最直接纯净的当地国内服务器 IP（彻底消除任何跟代理混在一起返回的 `198.18.0.x` 虚拟 IP 导致全访客无法上网的惨案！），也能做到极致流畅零延迟的本地直出访问。',
      },
      {
        q: '普通家庭几十平米两三口人住，有必要这么大动干戈弄多组 802.1Q VLAN 网段吗？',
        a: '普通小家大可不必为了折腾而上复杂 VLAN！如果只有七八台设备，使用前面推荐的“稳定硬主路由正常服务全家 + 个人工作机装原生软件或少数核心设备手动填旁路由网关”，其实已经等于做到了逻辑隔离零维护成本；只有在**几十台终端并发、工作室团队分工明确、或者拥有大量完全不信任杂牌 IoT 摄像头设备强迫症隔离需求**的环境中，上 802.1Q VLAN 才算得上真材实料且爽感拉满的工程正途。',
      },
    ],
    references: [
      { label: 'OpenWrt Official DSA Mini-Tutorial & Switch VLAN Configuration', url: 'https://openwrt.org/docs/guide-user/network/dsa/dsa-mini-tutorial' },
      { label: 'OpenWrt Guest Wi-Fi Isolation Architecture Guide', url: 'https://openwrt.org/docs/guide-user/network/wifi/guestwifi/guestwifi_dumbap' },
    ],
    relatedSlugs: [
      'iptv-multicast-and-upnp-coexistence-with-proxy',
      'openwrt-backup-and-rollback-before-proxy-upgrade',
      'ipv4-lan-subnet-conflict-with-company-vpn',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-23',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-166',
    slug: 'cloud-vps-relay-compliance-and-latency-check',
    shelf: 'C4',
    title: '企业出海团队自购云专线前置转发的常见误区：为什么自建单线中转往往不如成熟多入口机场稳？',
    seoTitle: '自建中转服务器和买专线机场稳定性对比：TCO成本与多入口容灾分析',
    seoDescription: '冷静核算中小团队或个人自租国内云厂商轻量化转发中转配海外落地机 vs 直接采购高可靠多入口商用IEPL专线机场的总拥有成本(TCO)、维护耗时与防单点故障可用率差异。',
    primaryKeyword: '自建中转服务器和买专线机场稳定性对比',
    searchIntent: '商业架构 / 自建 vs 采购',
    lead: '刚组建个四五人的出海技术或者跨境电商小团队，老板一听“用机场不安全吧，咱们公司技术强，自己去国内云租两台带大带宽的服务器做中转转发连自己海外的 VPS，安全可控省钱！”——结果往往不出两个月，小团队专职程序员天天不用干正事，光半夜被叫醒解决中转机流量暴涨超标停机、云账号异常实名审计预警、以及单一端口遭到干扰丢包就能把人折腾到怀疑人生。',
    principleSummary: '很多人把“自建中转网络”想成了跟装个常规静态网站一样一劳永逸；其实从可用性工程算总账（TCO = 金钱账单 + 隐形故障停工成本 + 运维精力成本），自租常规民用云主机做中转面临三重天然硬件约束：**第一，常规国内商业云（按 Mbps 计费的 BGP 优质大带宽极贵，廉价突发流量包则经不起高清开发或多人传输，且普遍走普通的国际民用公网出境光缆而非真物理私有 IEPL 专线，晚高峰照样撞堵）；第二，单台自建是脆弱的单点故障（Single Point of Failure），被干扰一次 IP 或机房波动就全团队停工好半天；第三，云厂商对异常持续加密出境长流量极敏感，实名账户被风控限速的风险远比匿名多线专业专线体系不可预测。**',
    sections: [
      {
        heading: '真账算一算：自建常规中转服务器 vs 双主流商用专线机场的月度 TCO 对比',
        paragraphs: [
          '拿一个典型的 5 人研发加运营团队每月真实需要约 `500 GB` 稳定跨境生产力流量（AI Coding、拉镜、视频调研与 SaaS 协作）对比一笔清清楚楚的经济与人力帐：',
          '若走自建路线：为了在晚高峰不丢包，你要买 1 台像样的**国内三线高带宽 BGP 转发机**（正经百兆起步独享或者较高流量包按真实市场商业云定价动辄数百至上千元人民币/月）+ 1 台**海外优质 CN2 GIA / BGP 落地机**（稳定百元起/月），这还只是最脆的“孤零零单一通路，没有任何第二省份与第二条跨境海缆备份”！一旦某天国内中转节点出故障或被限速，5 个全薪研发当场干坐着停摆几小时的误工损失就已经远超一年网络预算。',
          '反过来若采用工程合理的采购模式：**给核心成员配两家不同线路生态体系的高口碑正规专线机场**（比如主力用榜单头部的环球梯 / 闪跃 / 极连云等稳健节点，再配一家完全不同入口骨干的按量备用备选），人均月度开销才二十来元，而且开箱即直接坐享全国十多个分散不同城市与不同运营商的入口集群、动辄数十条分布在日本/香港/新加坡/美国的多线实时备用切换！即使其中某一线打架或者出故障，成员在面板一秒切另一入口瞬间恢复生产力。',
        ],
      },
      {
        heading: '合规且聪明的“自建 + 机场优势融合”工业混合方案（Hybrid Pattern）',
        paragraphs: [
          '当然，并不是叫技术团队完全拒绝自己维护属于公司自己的资产！其实如果是**“严密禁止共享出口 IP 导致商业风控连坐、需要公司白名单固定出口 IP 登陆海外公司银行与后台集群”**的正规企业要求，最聪明且省心 100 倍的姿势不是傻傻去自己买国内民用机器硬扛中转，而是使用前面 **TK-085** 详细拆解过的**混合链式架构（Hybrid Chaining）**：**利用成熟可靠的专线机场作为高质量跨境底盘，仅在海外再自己极其低价（月付 3–5 美元！）租一台极其干净纯净的固定 IP 海外落地机（AWS Lightsail / 独享静态家宽 VPS）**！',
        ],
        codeBlock: {
          lang: 'javascript',
          title: '自建中转单线 vs 多入口成熟专线机场 vs 混合链式方案工程对比模型',
          code: `const architectures = [
  { name: "纯自建国内云中转+海外VPS", singlePointFailure: true,  cleanLandingIP: true,  latePeakResilience: "依赖高价单线云", opsCostHrsPerMonth: 8 },
  { name: "单用普通廉价机场",         singlePointFailure: false, cleanLandingIP: false, latePeakResilience: "取决于线路等级", opsCostHrsPerMonth: 0.2 },
  { name: "双高口碑专线机场互备",     singlePointFailure: false, cleanLandingIP: false, latePeakResilience: "极佳(多省BGP+IEPL)", opsCostHrsPerMonth: 0.2 },
  { name: "专线机场前置+自建纯净落地",singlePointFailure: false, cleanLandingIP: true,  latePeakResilience: "极佳兼享独享纯净IP", opsCostHrsPerMonth: 1 },
];
console.table(architectures);`,
        },
      },
      {
        heading: '企业严格涉密与合规出海业务提示（不要拿消费级普通机场乱穿核心敏感数据）',
        paragraphs: [
          '最后给出一条严谨的专业合规边界忠告：如果你们是正规中大型公司、或业务明确涉及强合规跨境传输（例如需走海关备案批准的合法企业固定商企国际接入 SD-WAN/跨境政务专网），必须依规向三大电信基础运营商及工信部认可资质商正式报批申请持牌企业级国际专线（IEPL/SD-WAN）。任何消费级民用节点仅适用于常规研发检索查询、普通个人工作流效率协助场景，且所有敏感账号访问务必维持客户端与目的官网间的 **端到端强认证 HTTPS/SSH 加密校验（不关证书校验！）**。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '公司技术人员之前买了一台国内轻量化云做转发，一开始很快，过两周后突然被限制端口速率或者出现间歇性 TCP 阻断重连。',
      diagnosis: [
        '查明是不是云商家检测到非标准 Web 端口发往海外单点 IP 长期满跑高占比高熵流量，触发了云主机常规防火墙限速规则或跨境协议自检预警；同时核实是否因为这唯一一台转接机跟自己选定海外机之间其实走的是普通 163 民用公网在晚高峰拥堵不堪。',
        '不要在一台不具备跨境物理专线资质的单机国内公有云上无休止折腾换端口：公有云国内出口本来走的就是标准共享民用互联网通道而非专用企业光缆，遇大拥塞时人力调参几乎束手无策。',
      ],
    },
    riskAndRollback: {
      riskNote: '个人或团队如果使用实名个人身份或者公司主体直接在境内公有云主机里私自搭建开放型多并发翻墙代理分发节点甚至转卖分给不明人员使用，可能面临违反云厂商服务合规条例导致整组云资源账户连带清退甚至法律红线风险！务必要严守严格合规模范边界。',
      rollbackSteps: [
        '对已经卡死不堪重负的单线自建中转方案，平滑过渡拆分业务：将大流量普通查阅、开发包拉取、流媒体调研切向正规高口碑的成品专线多入口体系；仅在有明确端到端固定独享白名单 IP 需求时保留海外低成本独立末端落地（通过合规隧道/链式对接且全程保证端到端强加密 HTTPS/SSH 透传）。',
        '给核心研发成员配置双机场兜底配置模板（主线+备用按量），告别单点断线全团队停工等修网络的尴尬停滞时间。',
      ],
    },
    faqs: [
      {
        q: '如果自己花大价钱只买一台**境外 CN2 GIA / AS9929 / CMIN2 直连高端小鸡**直接连，不比用国内云中转稳而且不用实名国内机器吗？',
        a: '确实比自己去买境内民用普通云再乱配转发更清爽稳妥很多！而且没有国内主机出口风险。不过依然有一个客观缺陷：**单一境外直连机只对特定单一优化运营商友好好用**（比如买了电信 GIA 结果团队里正好用着移动和联通的同事晚高峰连上去依然慢成乌龟），而且依然受制于单个海外 IP 物理端口直接暴露在公网跨境边界上的单一故障点风险——如果买到高质量“三网回程全优化的昂贵顶级专线直连机”价格往往比两三家正经商业专线机场还贵好几倍！因此综合看，小微开发者“双商业机场互备”或“专线机场前置+自建便宜纯净海外落地”在性价比与韧性上几乎统治级领先。',
      },
      {
        q: '“机场前置 + 自建便宜落地 VPS”，是不是这台落地机我随便买个每月两三美金、线路极其垃圾的美国便宜 VPS 就行，反正不过海缆？',
        a: '非常精辟且 **80% 正确，只注意留一个小细节**！没错，这台落地机的线路根本不用买昂贵直连 CN2，因为第一跳国内跨海去香港/东京已经由大牌专线机场帮你扛过去啦！**唯一要注意挑选的，是“你的前置机场落地所在机房（例如香港/东京/美西）到你这台便宜 VPS 机房”之间的纯海外互联延迟与那台 VPS 自身 IP 到底干净不干净（是不是原生非机房高风控 IP）**。比如你前置用香港节点、落地的便宜小鸡选在新加坡或者美西常规主流好互联机房，互访通常极其快稳，几乎丝毫不受国内网路影响。',
      },
    ],
    references: [
      { label: 'PeeringDB Interconnection & Enterprise Transit Reference', url: 'https://www.peeringdb.com/' },
      { label: 'Mihomo dialer-proxy & Hybrid Chaining Specs', url: 'https://wiki.metacubex.one/config/proxies/#dialer-proxy' },
    ],
    relatedSlugs: [
      'custom-dialer-proxy-chaining-landing-ip',
      'iepl-iplc-vs-bgp-transit-physical-routing',
      'dual-airport-ha-pairing-primary-plus-backup',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-19',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-167',
    slug: 'icmp-ping-vs-tcp-handshake-vs-http-url-test',
    shelf: 'C4',
    title: '为什么软件里测延迟 40ms 绿灯，网页却打不开？拆解 ICMP Ping、TCPing 与 URL-Test 测速本质区别',
    seoTitle: 'Clash测速绿色延迟低但打不开网页：ICMP Ping vs TCPing vs URL-Test解析',
    seoDescription: '深入揭示代理客户端里看着显示30ms绿灯测速却完全打不开任何外网的四大测试盲区，对比纯ICMP、纯入口端口TCPing握手以及真穿透出站URL-Test HTTP 204测速的本质区别。',
    primaryKeyword: 'Clash测速绿色延迟低但打不开网页',
    searchIntent: '排障认知 / 测速真相',
    lead: '用代理最让人困惑崩溃的玄学瞬间没有之一：打开软件节点列表全选点一下测试延迟，满眼漂亮得如同翡翠般的 **`38ms`、`45ms` 绿色数字**；满心欢喜随便点一个切换上去打开谷歌或 ChatGPT——好家伙，浏览器白屏转圈足足半分钟甩出一句冷冰冰的 `ERR_TIMED_OUT` 彻底打不开！明明刚才测速好好的绿灯，怎么节点就像瞎了一样？其实是你根本看错了测速工具测的究竟是“大门口”还是“终点站”。',
    principleSummary: '各种测速指示灯测量的网络物理深度完全不是同一件事：**1. `ICMP Ping`（最肤浅废柴的指标）** 只敲国内机场入口机柜最外层防火墙外壳问“你在吗”，不仅完全不管里面代理软件死没死、出不出得去海外，许多防攻击机器干脆屏蔽它让全部节点假装超时；**2. `TCPing`（骗人重灾区）** 仅仅完成到“机场国内入口端口的 TCP 三次握手”，哪怕后端出海海缆早就全断了、或者落地密码校验已经作废报错，它照样欢快地给你亮起 `25ms` 灿烂绿灯！**3. 真正唯一靠谱的金标准 `URL-Test`（真 HTTP 204 全程穿隧实测）**——必须真实用节点加密隧道打包穿透到远方海外落地机，再由落地机真正请求发往境外 `gstatic.com/generate_204` 并完整拿到 `HTTP 204 No Content` 确认回信才记录耗时，这才是能打通网页的真活口验证。',
    sections: [
      {
        heading: '三层测速深浅盲区大对比：为什么说“低延迟绿灯”经常撒谎',
        paragraphs: [
          '设想你点了一份跨城外卖：**`ICMP Ping` 就像是给楼下小区门卫打了个电话**，门卫说“我在呢（20ms）”，可你那份餐做没做出来、骑手有没有出发，他一无所知；**`TCPing` 相当于你跑去店门口拍了下玻璃门确认店门开着（35ms）**，但哪怕里面厨师罢工停电、或者你的账户欠费不给做饭，店门口玻璃照样一拍即响亮绿灯！',
          '部分老版客户端（甚至某些早年简陋版移动端插件里的“假测速”）默认的测试按钮仅仅向 `server:port` 发一发空 TCP SYN 包就算出延迟，**这就制造了一个极具欺骗性的假象：你家里到机场深圳/上海入口只有 30ms，于是整个列表全绿 30ms，而其实机场后面过海的落地机房早就维护停机或者账号密码验证过期了！** 只有像 Clash / Mihomo / sing-box 的标准 **`URL-Test`** 真真切切带着加密身份信息穿过节点直击海外靶标站点吐出 `HTTP 204`，才代表全链路真正能用。',
        ],
      },
      {
        heading: '即便 `URL-Test` 测出了真绿灯，为何有时还是个别网站死活打不开？',
        paragraphs: [
          '还有一类高阶疑难：你在 Mihomo 点 `测延迟`（正儿八经跑的 `gstatic.com/generate_204` 真实穿透）明明回馈极漂亮的 `85ms` 绿色，谷歌能开，怎么单单 OpenAI、Netflix 或你开发用的 Docker 接口打不开？那是因为 `generate_204` 验证的是**“这个节点到 Google 香港边缘端通不通”**——它绝对证明不了**“这个出口 IP 有没有被 OpenAI 风控拉黑”、“目标网站自身的 DNS 在你本地/远端是否被污染”、“或者你分流规则是不是错把你要开的目标站放进了 DIRECT 根本没走这个测出来绿油油的节点”**！学会在终端直接拿目标真实 URL 通过代理端口实测一次，瞬间抓准病灶。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '对比纯入口 TCP 握手与真正经由代理端口实测穿透海外 204/目标站点的终端验证法',
          code: `# ❌ 1. 假测速演示：仅测机场国内入口端口开没开，哪怕后端彻底瘫痪也能返回毫秒成功：
nc -zv ingress.airport.example 443

# ✅ 2. 真测速检验：实打实走本地代理端口穿透全隧道，拿到远端真实 204 状态码与毫秒延迟：
curl -x http://127.0.0.1:7890 -I -s -w "HTTP_Code: %{http_code} | TotalTime: %{time_total}s\n" \
  -o /dev/null https://www.gstatic.com/generate_204

# ✅ 3. 怀疑具体某个站点被风控/分流错路时，直接对准那个特定 URL 试探 HTTP 状态码：
curl -x http://127.0.0.1:7890 -I -s --max-time 8 https://api.openai.com/ | head -n 5`,
        },
      },
      {
        heading: '别让过高频的自动 `URL-Test` 变成偷吃机场流量和连接数的暗箭',
        paragraphs: [
          '知道了 `URL-Test` 真好用，千万注意别反过来把策略组里面的测速周期 `interval` 设成疯狂的 `15 秒` 同时全组 80 个节点一起并发狂打探测网址！虽然一次 `204` 请求只耗微不足道的 1KB 流量，但频繁高并发全节点同时向外打请求不仅极易在机场后端触发异常并发连接数警告，而且在移动设备端一直狂唤醒网络。一般桌面端保持 `300 秒`（5 分钟）到 `600 秒` 检测周期、仅对挑选好的十几个主力备选节点开启探测最为舒心均衡；想立即刷新现状手动在界面按一下测速按钮即可。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我在客户端点延迟测试，全组一百个节点齐刷刷同一毫秒变成 `Timeout / Error`（哪怕切换手机网络也是全部超时）。',
      diagnosis: [
        '先冷静看一眼你自己客户端设置的**「测速验证网址 (`test-url`)」**是不是填了一个已经被墙阻断或者早早就失效废弃、或者因为地区网络原因直连时被错误配置截胡的地址！（注：标准的 `https://www.gstatic.com/generate_204` 极其轻量稳固，若某些特殊网络偶尔对该域名异常，可对调测试 `http://cp.cloudflare.com/generate_204` 等主流轻量标准 204 端点对比验证）。',
        '其次检查手机/电脑本地的系统时间有没有严重偏差（参考 TK-089：偏差超 90 秒会导致 VMess/SS-2022 全局鉴权全挂！）以及你的机场账号本身是否刚好处在月度套餐到期/流量用尽已被系统停机的状态！',
      ],
    },
    riskAndRollback: {
      riskNote: '不要轻信一些劣质测评网站或者小软件拿着毫无实质穿透验证意义的 `ICMP Ping` 一百次平均值 15ms 榜单图，去评判甚至盲从购买某家机场或小鸡——哪怕一台彻头彻尾完全没装代理软件的国内空壳服务器对国内用户的 Ping 也是漂亮的 15ms！',
      rollbackSteps: [
        '如果你所在客户端（如某些 iOS 老版本客户端）允许在设置面板里自选「延迟测试方法 (Ping Type)」，请务必坚定把它从 `TCP` 或 `ICMP` 改回 **`HTTP / URL`** 测试法，彻底剔除死节点的绿灯骗局。',
        '如怀疑自动测速分组 `url-test` 选出的最低延迟节点恰好是个“连 Google 很快但彻底封死某生产力站”的偏科机器，果断新建或切换使用手工 `select` 分组手动锁定自己亲手验证通透全部业务的好节点。',
      ],
    },
    faqs: [
      {
        q: '“`http://www.gstatic.com/generate_204`” 测速链接到底写 `http://` 还是 `https://` 好？区别大吗？',
        a: '各有极其明显的工程意义：**用纯 `http://`（不带 s）** 只测通代理隧道建连到远端拿到一个空回执的最纯粹延迟，数值往往好看很多（少算一次内层端到端 TLS 1.3 握手往返），适合单纯比较各节点相对物理延时快慢；但若想同时连带检验这台节点外层出口有没有发生奇怪的远端 HTTPS 拦截或端口丢大帧卡壳，用完整 **`https://`** 发去请求才是最贴近日常真实浏览开网页体感的终极检验。',
      },
      {
        q: '为什么我手头某家机场同一套 40 个节点同时测完延迟之后，再按刷新重测，延迟数字一下子全部变慢了一倍或掉了好几个？',
        a: '因为当你一口气同时并发点击测试 40 个节点的瞬间，你的家庭路由器、光猫甚至本地系统一下子同时发出几十个完整的加密握手及域名解析请求，自己把本地无线路由和入口网关小突发队列给挤满碰撞堵车了！遇到这种现象稍等几秒再单独点测试单个节点，往往马上就能看到它本来极低平稳的真实毫秒数。',
      },
    ],
    references: [
      { label: 'Mihomo Proxy-Groups url-test Specification', url: 'https://wiki.metacubex.one/config/proxy-groups/url-test/' },
      { label: 'curl HTTP Status Code & Timing Verification Docs', url: 'https://curl.se/docs/manpage.html' },
    ],
    relatedSlugs: [
      'multi-hop-relay-chain-latency-budget-model',
      'mtr-packet-loss-interpretation-false-vs-real',
      'mihomo-url-test-fallback-and-load-balance-groups',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-20',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-168',
    slug: 'mobile-hotspot-sharing-proxy-to-other-devices',
    shelf: 'C4',
    title: '出差在酒店无软路由？手机开热点让笔记本或 Switch 共享梯子的合法端口转发配置方案',
    seoTitle: '手机开热点共享代理给电脑和Switch：allow-lan与热点网关IP配置教程',
    seoDescription: '解决出差外住酒店时手机开热点默认不走手机自身VPN加密隧道的系统底层限制，教你通过开启手机代理客户端Allow LAN并在笔记本或游戏机手动填上热点网关IP共享稳定代理出海。',
    primaryKeyword: '手机开热点共享代理给电脑和Switch',
    searchIntent: '移动场景 / 热点共享',
    lead: '出差住进酒店、坐上外地火车或者带 Switch 出去和朋友小聚时，手机上的代理 App 连得飞起，心想：“我开个个人热点给旁边的 Switch / 笔记本连上，岂不是大家全跟着一起科学出海了？”——结果小伙伴一连上去就大喊打不开网站、查一下 IP 居然还是手机原生国内直连！这并不是手机偷懒坏掉了，而是 iOS 和未 Root Android 系统底层为了安全合规故意加的一道热隔绝锁。',
    principleSummary: '出于系统网络沙盒架构限制，**绝大多数原厂未越狱/未 Root 的 Android 与 iOS 手机系统规定：所有通过外部 Wi-Fi 个人热点 (`Hotspot Tethering`) 接入进来的下游设备数据包，直接在底层网桥直接桥接出蜂窝基站 WAN 口，绝对绕过手机本地 App 建立的那条 VPN 虚拟网卡 (`tun0/utun`)！** 想要破局且完全无需 Root 拆机折腾任何脚本，最合法稳定的优雅通道是：**在手机端代理客户端里开启 `允许局域网/外部设备接入 (Allow LAN)`** 暴露一个混用代理口（如 `7890`），再让连进热点的 Switch 或笔记本在 Wi-Fi 设置里面把「代理服务器」手动指向**手机热点的固定局域网网关 IP 地址**。',
    sections: [
      {
        heading: '摸清苹果 iPhone 与主流安卓开热点后的精确网关门牌号',
        paragraphs: [
          '千万别拿着自己在公司内网或者家里记熟的 `192.168.1.1` 往热点的代理栏里傻傻硬填！手机打开个人热点后自己就临时摇身一变成了一台微缩局域网小网关，各大手机品牌在热点网段上设的门牌号各有套路（甚至苹果 iOS 每次重启热点虽大概率同段但偶尔略有小偏）：',
          '• **Apple iPhone / iPad 个人热点**：经典网关 IP 地址固定绝大多数为 **`172.20.10.1`**（子网掩码 `255.255.255.240`）。',
          '• **原生 Android / 小米 / 华为 / 三星等大多数安卓热点**：常见为 **`192.168.43.1`**，部分较新版本的 Android 13/14/15 动态随机网段则会分出类似 **`192.168.x.1`**（如 `192.168.180.x`、`192.168.210.1`）的随机内网！因此最稳铁律永远不是背数字，而是用笔记本连上手机热点之后看一眼自己网卡获得的 **「默认网关 (Router / Default Gateway)」** 那个唯一准确 IP 地址。',
        ],
      },
      {
        heading: '全流程配置实操与热点网关连接快速检验命令',
        paragraphs: [
          '具体三步走操作清晰零难度：第一步，在手机代理 App（如 iOS Shadowrocket/Stash 或 Android CMFA/sing-box/FlClash）设置里开启 **允许局域网共享 (`Allow LAN / 代理共享`)**，顺手记住上面写出的端口号（例如小火箭默认往往是 HTTP `1082` 或 SOCKS `1081`，Clash 系通常是混用端口 `7890`）；第二步，切到作为热点接入端的那台笔记本电脑或 Switch 的网络设置，查看刚刚分配到的“路由器/网关 IP”，接着在 HTTP 代理填框写下：`服务器 = 刚才查到的网关IP`，`端口 = 客户端实际打开共享端口号`。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '笔记本连上手机热点后秒级定位真实手机热点网关 IP 并测试端口连通性',
          code: `# 1. macOS / Linux 终端连上手机热点后立即查得手机热点的真实网关地址：
ip route | grep default || route -n get default | grep gateway
# Windows PowerShell 则运行：ipconfig | findstr /i "Default Gateway"

# 2. 假设查得 iPhone 热点网关为 172.20.10.1 且手机端共享 HTTP 端口为 1082 (或 7890)
#    从笔记本用 curl 验证手机确实放通了该端口且已顺利经由手机隧道访问外网：
curl -I -x http://172.20.10.1:1082 https://www.google.com`,
        },
      },
      {
        heading: '使用手机做共享热点必须警惕的两大致命限制（iOS 后台休眠 & 机场多设备封号界线）',
        paragraphs: [
          '第一注意 **iOS 省电锁屏断连限制**：由于苹果操作系统限制严苛，当用手机开热点并依赖 Shadowrocket 代理端口给旁边电脑传大文件时，如果你锁屏息屏放口袋里过十分钟，极少数情况下后台服务受内存挤压或者未开启稳定保活（按需连接 / 持续微音频占位保活在特定工具选项里可见）可能断开连接；同时切记打开之前最好充着电避免双发热量大狂降频甚至掉热点。',
          '第二注意 **机场侧设备在线 IP 数风控**：虽然外面看起来电脑、Switch 连进来的全是通过手机这一张 5G SIM 卡同一个单手机 IP 跑出去（机场服务端一般只算这 1 个源入口 IP），**绝对安全**；但务必注意切勿在外把手机热点分享给一大屋子十几个陌生朋友一起同时狂拉 4K 下载或跑非正常多线程连接，防止手机发烫烧耗流量包及异常高并发触及机场单日流量审计保护。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我已经在手机小火箭/Clash 里勾选了允许局域网，Switch 也准确填入了 `172.20.10.1` 和对应端口号，可测试连接总是报代理服务器无响应超时！',
      diagnosis: [
        '优先排查 **端口写没写对**！iOS 小火箭 Shadowrocket 设置里的「代理共享」界面通常有**两个分别标明 HTTP 端口与 SOCKS 端口的数字**（往往常见是 `1082` 等，并非桌面端习惯的 `7890`）；Switch 和绝大多数系统浏览器 HTTP 代理接口必须填对标明了 HTTP/混合的那一个端口号！',
        '其次对于部分 Android 手机：检查手机系统自带的“安全中心 / 手机管家防火墙”或者极少数定制系统默认拦截了来自热点子网内部直访手机自身本地服务端口的入站请求（某些 MIUI/ColorOS 环境需确保在代理 App 本身权限打开完全自启动及局域网直通，且保证此时**手机上的代理主开关已经真的绿灯开启连上节点了**，若手机代理本身没开那那个共享端口根本不会监听启用！）。',
      ],
    },
    riskAndRollback: {
      riskNote: '如果在笔记本电脑的 Wi-Fi 代理框框里手动填写了针对某个特定热点网段（例如 `172.20.10.1:1082`）的静态系统代理地址，**等你退掉热点回到家连进家里正常 Wi-Fi 时，部分系统不会按 Wi-Fi 名称独立保存而是沿用全局代理设置——导致你回家一打开浏览器瞬间全部报代理拒绝连接上不了网**！每次切完网络环境切记顺手关掉手填的 HTTP 代理栏。',
      rollbackSteps: [
        '离开酒店或者断开手机热点后，第一时间回到笔记本/Switch 联网页面，把刚填过的「手动代理服务器」点回 **「关闭 / 不使用代理」**，一秒恢复正常家宽或办公网络访问。',
        '用完热点分享功能后顺手进手机代理 App 把 **`允许局域网共享 (Allow LAN)` 重新拨回关闭**，避免下次连进陌生公共免费咖啡馆 Wi-Fi 时不小心把端口敞开暴露给同一个公共热点下的其它陌生人扫描利用！',
      ],
    },
    faqs: [
      {
        q: '“Android 手机已 Root 配合 VPN Hotspot 工具让整个热点的底层流量直通手机 `tun0`”和“不开 Root 共享端口”哪个更好用？',
        a: '如果不嫌弃折腾 Root 环境并且常常需要将全套设备（连游戏机联机 UDP 都要涵盖在内）无缝随身接入且一丁点都不想去目标机设置填 IP 端口，Root + `VPN Hotspot` 确实能把一台旧安卓直接变成行走无感真随身便携旁路由！但对于 99% 用着主力日常不 Root 手机并兼顾支付安全的用户来说，**免 Root 开启客户端内置 `Allow LAN` 共享端口 + 需要设备上手动填一下网关 IP** 是唯一安全合规零系统破坏的通用稳健解法（而且 iOS 同样适用无痛！）。',
      },
      {
        q: '笔记本电脑本身自带代理软件，直接连手机普通热点让电脑自己开软件直出不好吗，为什么还要手机代理共享？',
        a: '极好问题！如果你外带出差用的是一台**完全能自己装软件的正常笔记本或平板**，根本没必要由手机中转过端口——直接手机纯开普通极简热点放行，笔记本上自己用 Clash Verge Rev 连你的机场效率高得多、完全不受手机前台发热断连干扰；上面这套“手机开热点兼共享代理”的最核心刚需对象，正是给**完全无法自己安装任何代理软件的 Switch、PlayStation、Kindle 或者受严厉限制不准自行安装第三方客户端的企业办公备用设备**应急使用！',
      },
    ],
    references: [
      { label: 'Mihomo Inbound allow-lan Configuration Reference', url: 'https://wiki.metacubex.one/config/inbound/#allow-lan' },
      { label: 'Android Developer Network Tethering Architecture Overview', url: 'https://developer.android.com/guide/topics/connectivity' },
    ],
    relatedSlugs: [
      'gaming-console-ps5-switch-xbox-router-proxy',
      'clash-mixed-port-vs-separate-http-socks-ports',
      'dial-timeout-and-tcp-keepalive-idle-tuning',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-23',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-169',
    slug: 'fake-ip-vs-redir-host-deep-mechanism',
    shelf: 'C5',
    title: 'Fake-IP (`198.18.0.0/16`) 与 Redir-Host 终极辨析：秒开响应背后的虚 IP 映射代价是什么？',
    seoTitle: 'Clash Fake-IP和Redir-Host区别原理：198.18.0.0/16机制与避坑详拆',
    seoDescription: '彻底讲透网络代理核心中最令人迷惑的两大DNS运行模式——Fake-IP与Redir-Host的时序原理差异，分析Fake-IP如何砍掉本地等待DNS延迟兼防泄露，以及它给传统网络工具和内网带来哪些副作用代价。',
    primaryKeyword: 'Clash Fake-IP和Redir-Host区别原理',
    searchIntent: '核心原理 / DNS 架构',
    lead: '翻看所有基于 Clash/Mihomo 乃至 sing-box 的客户端与路由器教程，绕不开一场延续多年且永远充满争议的宗派之争：用 **`Fake-IP`** 还是退守传统 **`Redir-Host`**？一派吹 Fake-IP 网页秒开且绝对零 DNS 泄露；另一派则痛斥 Fake-IP 搞坏微信、让命令行工具 `ping` 输出全假地址甚至偶尔把家庭网关弄乱。今天不跟风站队，把这两种工作模式下每一个数据包的来龙去脉全部扒透。',
    principleSummary: '两者的本质差异在于**“当设备想要访问一个海外域名时，本地代理客户端在本地这第一公里先给你发什么 IP，以及要不要提前去查真实目的 IP”**。**`Redir-Host`（真实重定向解析模式）** 走老实本分路线：浏览器问 `google.com` 是谁，代理软件必须老老实实通过加密 DoH/远程通道先拿到真实海外 IP（这步耗费一个完整 DNS 查寻 RTT 时间），再回传真实 IP 让系统发包、接着抓包再把目标域名贴进节点代理；**`Fake-IP` (RFC 2544 测试保留段 `198.18.0.0/16`)** 则果断打断了这个死等待：**当电脑一问 `google.com`，代理客户端 0 毫秒瞬间假冒回一个内网虚拟记号地址（如 `198.18.0.12`）并在内存登记本写下 `198.18.0.12 = google.com`！** 浏览器立刻就发连接包进来，代理顺手从本子上查回真域名直接丢进加密隧道让远端香港/美国节点去顺带做当地真实解析——**一趟本地海外 DNS 查询耗时彻底省光，且绝不泄露任何一点点污染机会，代价则是本机看到的全是虚幻 IP！**',
    sections: [
      {
        heading: '时序对决：Fake-IP 凭什么快那 1 整个往返？又在哪里弄糊涂了系统？',
        paragraphs: [
          '想象你在餐厅点菜：**`Redir-Host` 相当于你开口问服务员“这道鱼今日现价多少（发加密 DNS 查询跨海问真实 IP）”，坐在那干等服务员跑去后厨问完跑回来告诉你价格之后，你才正式开口下订单炒菜（建连发数据）；而 `Fake-IP` 相当于服务员直接随手先递给你一张写着编号 `#012` 的取餐号牌（秒回 `198.18.0.12`），让你当场就把要求传进厨房让远方后厨一边查真实价格一边直接就地做完端上来（把域名原文随代理第一包捎过去远端直接解析发包）！**',
          '因此对于纯网页浏览器、现代化移动 App 而言，Fake-IP 不仅速度快出明显一截、极其强悍地堵死了绝大多数普通 DNS 污染泄露通道，还能极度干净地保留原本目标站点最真实的原始域名上下文送去机场节点（连远方落地机场节点选 CDN 都是就着那个落地节点本地就近最佳 CDN！）。然而代价随之而来：**如果你在本机命令行直接拿 `ping` 测域名、或者依赖查出具体真实公网 IP 做某种特殊直连鉴权的软件（微信部分风控组件、国内老版游戏反作弊、Docker/开发端需要真 IP 探测脚本），统统拿到个假冒的 `198.18.x.x` 就会当场懵圈甚至卡死！**',
        ],
      },
      {
        heading: '一眼分辨自己当前到底运行在 Fake-IP 还是 Redir-Host 下的实战命令行',
        paragraphs: [
          '不要翻半天混乱的插件面板才确定自己开着什么模式。不管用的桌面端 TUN 还是旁路由透明网关，终端一条 `nslookup` 或 `dig` 测试海外域名，只要看吐出来的地址段，三秒钟实锤现形！',
        ],
        codeBlock: {
          lang: 'bash',
          title: '快速核实当前工作模式究竟是 Fake-IP (198.18.x.x) 还是 Redir-Host 真实地址',
          code: `# 向系统当前生效的 DNS 查询常用海外域名解析结果：
nslookup www.google.com

# 结果判读：
# - 若返回地址属于 198.18.x.x (或者自定义设置的 fake-ip-range 段)，证实处于 Fake-IP 模式！
# - 若返回的是真实公网地址 (如 142.250.x.x / 172.217.x.x)，则证实为 Redir-Host（或该域命中了 fake-ip-filter 直连真实解析）！`,
        },
      },
      {
        heading: '现代引擎的新趋势：Fake-IP + 严格精心维护的 `fake-ip-filter` 才是王者绝配，何时回归 Redir-Host？',
        paragraphs: [
          '客观评判在今天 2027 年的主流工程选型：**普通家庭上网、开发终端日常使用及各种纯手机端，只要配齐了一张经过实战检验的严密 `fake-ip-filter` 排除列表（放过微信、本地服务、NTP 时钟、银行控件及网游平台），`Fake-IP` 模式凭借“极速首开、防漏绝佳、省资源无痛兼容”的压倒性优势依然是不二首选主力！** 只有碰到如下两种极端特殊场景才强烈推荐切回 **`Redir-Host`（强烈配合开启内核的 `Sniffer` TLS/HTTP 域名嗅探来弥补无域名的纯 IP 识别精准度！）**：① 你是一个网络测试工程师/全栈架构师每天要在宿主机用真实 IP 配合 `traceroute`/`nmap` 调外网真实路径与证书验证；② 公司内网或奇葩桌面应用实在太多且不定时随机新增大量内部域名让你加排除白名单加到怀疑人生。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我在客户端开启了 Fake-IP 模式，某天关掉了代理软件退出程序之后，电脑桌面某几个刚用过的软件居然还是报错说连不上 `198.18.0.x`！',
      diagnosis: [
        '这是使用 `Fake-IP` 最臭名昭著的典型后遗症：**操作系统的本地 DNS 缓存池（或者浏览器自己的内置热 DNS 缓存、甚至某些 Java/Node 应用进程里的长寿命内建缓存）还死死记着刚才那个寿命没到期的假 IP `198.18.0.55`！** 你把代理内核一关，虚拟网卡收回去了，那个只属于刚才代理世界的小门牌号码立刻作废失联！',
        '解决方式极简单：**彻底清理本地系统 DNS 缓存**（Windows 执行 `ipconfig /flushdns`、macOS 执行 `sudo killall -HUP mDNSResponder`）以及**重启报错的那个特定浏览器或软件**；另外在配置 Mihomo/sing-box 时，记得控制或依赖短 `TTL`（一般默认极短如 1–5 秒就是专门为了防你关完软件后系统还傻傻久记废号！）。',
      ],
    },
    riskAndRollback: {
      riskNote: '如果在没有打开 **`store_fakeip`**（持久化存储映射记录）或者频繁粗暴断电强杀重启代理的软路由环境中使用 Fake-IP 模式，可能导致路由器重启那一秒分配池归零重编：昨晚分配给 Google 的 `198.18.0.8` 重启后今天突然被分配给了 GitHub，而手机缓存还没过期照旧发过去导致跨网站证书报错撞南墙！（重启设备或刷新一下浏览器即可迅速自愈。）',
      rollbackSteps: [
        '遇到任何疑似难以解释的怪异内部应用兼容性故障（尤其开发机环境、本地虚拟化、多 VPN 叠用），暂时在客户端设置界面将 DNS 增强模式一键切回 **`Redir-Host`（且勾选启用 Sniffer 嗅探）** 对比验证是不是 Fake-IP 虚拟段诱发的冲突。',
        '保留一份包含了标准必备白名单的 `fake-ip-filter` 配置段以便随时在切换回 Fake-IP 模式享受极速响应时免受常见国产客户端报错困扰。',
      ],
    },
    faqs: [
      {
        q: '为什么网上一查说 `198.18.0.0/16` 本来是一个保留测试地址段，不会跟互联网上的真网站 IP 撞车吗？',
        a: '绝对安全不会撞车！IANA 在 RFC 2544 / RFC 6890 专门将 **`198.18.0.0/15`** 整段彻底划作“仅限网络基准设备测试专用的特殊保留地址池（Benchmarking）”，全地球合法的公共互联网路由表上根本不允许宣告或者路由这个地址段出去，永远不会和全网任何一家真实网站或者常规 `192.168/10/172.16` 私网冲突。',
      },
      {
        q: '“开了 Fake-IP，是不是表示连我日常访问百度、淘宝这种纯国内网页，也统统变成虚 IP `198.18.0.x` 然后全通过代理通道跑一圈去了啊？那国内视频岂不是废了？”',
        a: '绝对不会（只要你配置没写歪）！这正是下一篇我们要重点拆解的 **`fake-ip-filter`** 的核心精髓所在：像 `*.cn`、`geosite:cn`（在新版支持规则列表过滤的核心中甚至直接整套一键排除国内域名！）以及高频国内域名列表，只要命中在排除清单内，内核绝不塞给你虚假 `198.18`，而是直接用你本机国内 DNS 解析回货真价实的中国电信/联通国内真实 CDN IP 走 `DIRECT` 全速直飞！只有非排除的海外域名及未确定名单才会进 Fake-IP 享受免查免漏加速。',
      },
    ],
    references: [
      { label: 'Mihomo Official Fake-IP & Redir-Host Comparison Docs', url: 'https://wiki.metacubex.one/config/dns/' },
      { label: 'IETF RFC 2544 / RFC 6890: Benchmarking IP Space (198.18.0.0/15)', url: 'https://datatracker.ietf.org/doc/html/rfc6890' },
    ],
    relatedSlugs: [
      'fake-ip-filter-essential-exclusions-list',
      'wechat-and-domestic-finance-apps-bypass-list',
      'dns-leak-testing-and-fallbacks-leakage-fix',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-25',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-170',
    slug: 'fake-ip-filter-essential-exclusions-list',
    shelf: 'C5',
    title: 'Fake-IP 模式下 QQ 音乐灰色、内网 NAS 失联、NTP 时间报错？必加 `fake-ip-filter` 排除清单解析',
    seoTitle: 'Clash fake-ip-filter必加域名清单：解决音乐灰歌、NTP及局域网直连排障',
    seoDescription: '提供一份经过长期生产实战检验的Mihomo/Clash Fake-IP Filter必加核心排除名单，解释为何NTP对时服务器、LAN本地域、STUN打洞、微软联网探测与国内外音乐流版权验证必须直连返回真实IP。',
    primaryKeyword: 'Clash fake-ip-filter必加域名清单',
    searchIntent: '配置实战 / Fake-IP 排障',
    lead: '看懂了上一篇原理决定长期开着极速爽快的 `Fake-IP` 模式，结果不到两天总有些小倒霉蛋在群里崩溃大叫：“为什么开了 Fake-IP 以后我的 QQ 音乐/网易云歌单变灰听不了、电脑右下角一直显示地球‘无 Internet 访问’连不了系统更新、连电脑主板同步时间也报错失败？”——不用气馁退回去用慢吞吞的 Redir-Host！你差的仅仅是一份精良且讲得清原委的 **`fake-ip-filter` 放行豁免清单**。',
    principleSummary: '`fake-ip-filter` 的工作机制相当于一张**“特权通行证名单”**：在 Fake-IP 引擎把任何查到的域名草草打发给虚假 `198.18.0.x` 之前，先对照这一张列表核查。一旦域名匹配列表（例如时间协议 `*.ntp.org`、操作系统自带的网络连通性探测域名 `captive.apple.com` / `msftconnecttest.com`、各类音频/视频 P2P 语音打洞 `stun.*`、内网后缀 `*.lan` 以及音乐 App 地区归属核验域名），引擎立刻撤回假地址，改由真正的 `default-nameserver` / 本地真实 DNS 拿回真实的物理 IP 地址递交操作系统，保障所有底层的硬校验服务丝毫无损！',
    sections: [
      {
        heading: '五类“绝对不准给它假 IP”的系统底层与高频业务域名详解',
        paragraphs: [
          '千万别闭着眼睛复制一份长达五百行的来历不明超长列表往配置里胡乱猛贴——每一条放行规则都该明白它究竟在救什么命：',
        ],
        bullets: [
          '**1. 系统联网探测（救活“无 Internet”假断网黄叹号与 Captive 认证）**：`dns.msftncsi.com`、`www.msftconnecttest.com` (Windows)、`captive.apple.com` (Apple)、`connectivitycheck.gstatic.com` (Android)。操作系统一拿到 `198.18` 的假解析结果连去验证发现证书/IP 不对劲，立刻就在任务栏挂个小地球标示“断网”导致某些办公应用罢工！',
          '**2. 系统 NTP 时间同步域（救活依赖时间校验的 SS-2022/VMess 防重放）**：`time.*.com`、`*.pool.ntp.org`、`time.windows.com`、`time.apple.com`。路由器或电脑在未真正连稳代理隧道之前如果拿到了虚假 IP 校对时间失败，直接引发时间漂移整组节点全挂！',
          '**3. 局域网零配置及私网穿透服务**：`*.lan`、`*.local`、`*.home.arpa`、`localhost.ptlogin2.qq.com`（救活电脑快捷扫码一键登录 QQ / 微信桌面端必需的本地 127 回环验证域名！）。',
          '**4. 音视频 P2P 与游戏/语音 STUN 打洞协议**：`stun.*.*`、`stun.*.*.*` 以及国内几大主流游戏联机和直播大厅域名。STUN 必须让远端真实探测自己公网映射真实端口并拿回真外网地址才能成功打通语音直连。',
          '**5. 国内音乐版权地区判定与网游大厂框架（救活歌单全灰与防卡）**：`+.*music.163.com`、`*.music.tc.qq.com`、`+.bilivideo.com` 等国内高频大流量及严格校验境内直连真实 IP 的音乐视频接口。',
        ],
      },
      {
        heading: '精炼高效、可直接抄进自己配置的黄金版 Mihomo `fake-ip-filter` 片段',
        paragraphs: [
          '在现代最新版 `Mihomo (Clash.Meta)` 内核上甚至还支持一个杀手级高阶语法：**直接在 `fake-ip-filter` 列表里面写上 `geosite:cn` 和 `geosite:private`**（搭配 `fake-ip-filter-mode: blacklist` 黑名单排查模式）！这相当于一句话就直接告诉内核：全部确认属于中国大陆及私有内网的一万多个常用域名通通返回真真实实本地直连 IP，再叠加上底下面几个必保系统核心和 STUN 协议项，简洁得像艺术品！',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo 2027 精炼完整版 fake-ip-filter 核心黄金模板',
          code: `dns:
  enable: true
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  fake-ip-filter-mode: blacklist
  fake-ip-filter:
    # 1. 现代 Mihomo 直接利用内置 GEOSITE 豁免全部已确认国内站点（前提配置好 geodata）
    - 'geosite:cn'
    - 'geosite:private'
    # 2. 局域网与桌面端扫码快捷登录回环域
    - '*.lan'
    - '*.local'
    - '*.home.arpa'
    - 'localhost.ptlogin2.qq.com'
    # 3. 各大操作系统联网门户探测与 NTP 授时中心
    - '+.msftconnecttest.com'
    - '+.msftncsi.com'
    - 'captive.apple.com'
    - 'time.*.com'
    - '*.ntp.org'
    - '*.pool.ntp.org'
    # 4. 实时通讯与语音 STUN 穿透服务
    - 'stun.*.*'
    - 'stun.*.*.*'
    - '+.weixin.qq.com'
    - '+.qq.com'`,
        },
      },
      {
        heading: '理解新版内核的 `fake-ip-filter-mode: whitelist` 反白名单高阶思维',
        paragraphs: [
          '除了上面这种最通行的默认黑名单除外思路（即除了黑名单里面点名这批放真 IP，剩下没点到的海外网站全都用 Fake-IP），有些注重极限内网兼容、怕遗漏冷门国内站点的玩家会在 Mihomo 里反过来打开 **`fake-ip-filter-mode: whitelist`**（配合 **`geosite:geolocation-!cn`**）——即“**全世界全默认走真实解析 Redir-Host 稳得一匹，唯独遇到确认在 `geosite:geolocation-!cn` 名录里已知境外域名才给它启用 Fake-IP 加速防漏**”！两者互有千秋，一般配合 `geosite:cn` 排除已经足以 cover 绝大多数日常平滑运行。',
        ],
      },
    ],
    troubleshooting: {
      symptom: '加上了 `geosite:cn` 和常见名单之后，每次点软件启动居然开始报错解析不了某行配置，或者重启很久没响声。',
      diagnosis: [
        '优先排查你所使用的内核或者客户端版本！较老旧老古董分叉版本（或某些简陋精简版小前端）根本**不认识 `fake-ip-filter` 里面填写 `geosite:cn` 这种带规则集前缀的语法**，只认识传统带星号的 `*.baidu.com` 纯通配符！如果在报错日志看到 `fake-ip-filter invalid rule geosite:cn`，先升级最新的正统 Mihomo 核心或退回使用标准通配符写法（直接将重点国内频域写明即可）。',
        '另外检查修改规则后有没有忘记重启或者清空本地浏览器/操作系统既有的旧 DNS 缓存 (`ipconfig /flushdns`)，确保刚才缓存住的残留 `198.18` 废记录已经刷除更新。',
      ],
    },
    riskAndRollback: {
      riskNote: '注意仔细区分通配符作用域细节：`*.qq.com` 只匹配像 `im.qq.com` 这样的二级子域却**漏掉根域名自己 (`qq.com`)**；而 Mihomo 专属语法 **`+.qq.com`**（加号开头）才同时匹配根域名本身兼下属无限多级子域名！如果使用老式不规范通配且在白/黑模式切换中搞错极易遗漏根域或者引发异常本地暴露。',
      rollbackSteps: [
        '一旦在排查极少见的某个冷门软件故障中怀疑某一条 `fake-ip-filter` 引起不正常（比如误把需要走海外代理的域加进了直连真解析导致 DNS 被污染返回死 IP），直接在连接面板搜那个域名并按条目逐个试删排查。',
        '如果本地缺失 `GeoSite.dat` 无法拉取导致包含 `geosite:cn` 的配置文件直接无法开机加载，先在配置注释掉 `geosite:cn` 行保留纯正通配符条目保障立即可用上线，再补全数据库升级。',
      ],
    },
    faqs: [
      {
        q: '在 `sing-box` 里面想要实现完全一样的 `fake-ip-filter` 功能，也是抄这一段 YAML 吗？',
        a: '不是的，sing-box 的配置架构完全脱离了老式混杂排除列表的写法！在 modern **`sing-box` (1.11+)** 里面，DNS 本身跟规则一样具备严密的 **`dns.rules` 顺序流匹配引擎**——你只需把匹配 `rule_set: ["geosite-cn"]`、`domain_suffix: [".ntp.org", ".home.arpa"]` 的规则放在最顶端指向 `"server": "local-direct-dns"`，把只有需要代理解决的规则放到下方指向 `"server": "fakeip-dns"` 即可，比传统过滤列表逻辑更加直观严密无歧义！',
      },
      {
        q: '“QQ 音乐、网易云音乐、B 站”在我的清单里面明明通过 `geosite:cn` 绕过了 Fake-IP，为什么点开还是时不时有一两首提示国外版权仅限中国大陆播放？',
        a: '因为**虽然 DNS 解析拿回来了真 IP (`DIRECT`)，但如果软件后面走的那几条实际 TCP/HTTP 连接因为某段冷门接口 IP 恰好不在本地数据库里而漏掉走到了海外节点出口**，服务器依然看到你从香港/美国来访问！排查方法：打开软件连接面板，搜索音乐软件连接记录，把那条混进 `PROXY` 的冷门域名加进前面讲过的个人前置直连白名单 (`DOMAIN-SUFFIX`) 就彻底绝迹！',
      },
    ],
    references: [
      { label: 'Mihomo Official Fake-IP Filter & Blacklist/Whitelist Modes', url: 'https://wiki.metacubex.one/config/dns/#fake-ip-filter' },
      { label: 'sing-box Official DNS Rules & FakeIP Routing Guide', url: 'https://sing-box.sagernet.org/configuration/dns/rule/' },
    ],
    relatedSlugs: [
      'fake-ip-vs-redir-host-deep-mechanism',
      'wechat-and-domestic-finance-apps-bypass-list',
      'dns-leak-testing-and-fallbacks-leakage-fix',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'dalaoyun'],
    diagramId: 'TK-SVG-25',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-171',
    slug: 'proxy-server-nameserver-and-dns-deadlock-fix',
    shelf: 'C5',
    title: '为什么刚启动代理就卡死断网？揭秘 `proxy-server-nameserver` 与代理节点域名解析“鸡生蛋死锁”',
    seoTitle: 'proxy-server-nameserver解决DNS死锁：Mihomo三分域解析架构详解',
    seoDescription: '深入解释代理刚开启即陷入永久断网卡死的常见原因——代理节点自身域名与加密DoH域名的“先有鸡还是先有蛋解析死锁”，详细阐明Mihomo DNS三分域架构(default-nameserver / proxy-server-nameserver / nameserver)的严密分工。',
    primaryKeyword: 'proxy-server-nameserver解决DNS死锁',
    searchIntent: '高发排障 / DNS 死锁',
    lead: '为了追求极致的抗污染与加密保护，很多人动手精改了一份极其高端的配置文件：把所有 DNS 全写成需要走代理或者强暗号加密的 DoH（如 `https://dns.google/dns-query`），甚至连引导解析都没写任何纯正 IP 地址！保存点开关的一瞬间，悲剧上演了：整个软件瞬间僵死、页面彻底失联，日志刷屏全是 `dial tcp: lookup hk.airport.example: no such host / context deadline exceeded`！这就是代理界极其经典的 **“鸡生蛋、蛋生鸡 DNS 死锁”**。',
    principleSummary: '代理软件在刚点击启动、还没连上远方海外机场服务器的那第 0 秒，必须要解决两个死死互相咬住的先决条件：**1. 你要想把流量经由加密代理转发出去，内核得先知道“机场节点服务器域名 `hk.airport.example` 究竟对应哪个真实物理 IP 地址”；2. 如果此时配置要求通过“已经建成畅通的代理”或者“同样需要通过域名解析的 `dns.google` DoH 服务器”去询问 `hk.airport.example` 的地址……**——节点域名等着用代理才能查出来，代理又等着查出节点域名 IP 才能连得上！两个环节互相卡在对方喉咙上死锁到宇宙尽头！打破死锁的唯一正统铁律，就是搭建职责分明的 **DNS 三分域架构**（`default-nameserver` 纯 IP 引导、`proxy-server-nameserver` 直连国内解析节点域名、`nameserver/fallback` 负责具体网页）。',
    sections: [
      {
        heading: '彻底看懂 Mihomo DNS 架构三大主力分职（别再全塞同一个格子里！）',
        paragraphs: [
          '在现代代理核心（以 Mihomo 为典型示范）配置规范中，之所以设计了看似啰嗦的几个同胞兄弟字段，就是为了从物理层面斩断一切环路自锁和错误调度：',
          '**第一把钥匙：`default-nameserver`（启动破冰纯 IP 引导员）**——它里面**绝对严禁写英文域名（必须清一色纯 IPv4/IPv6 数字，如 `223.5.5.5`、`119.29.29.29`）**！因为就连后面要用到的加密 DNS `https://dns.alidns.com/dns-query` 自己也需要先有人把它域名翻译成 IP 才能连上去，全靠 `default-nameserver` 这几个纯数字 IP 先帮系统打破第一层破冰局！',
          '**第二把钥匙：`proxy-server-nameserver`（专职机场节点域名直连向导）**——顾名思义，专门只管翻译你订阅配置里 `proxies:` 下面几十条机场入口服务器的地址（如 `sz-bgp.airport.com`）！它**强制直连且永远使用快速可靠的纯正国内加密或直出 DNS（如 `https://dns.alidns.com/dns-query` 或 `223.5.5.5`）**，既绝不触发死锁（因为直连发出去，根本不依赖还没建立的代理隧道！），又能准确向机场智能 GeoDNS 证明你正处于国内真实宽带位置拿到就近入口（呼应 TK-131）。',
          '**第三把钥匙：`nameserver` 与 `fallback` / `nameserver-policy`（日常上网具体业务主分流解析器）**——上面两关安全连稳了代理隧道之后，你在浏览器里访问百度、YouTube、ChatGPT 等所有日常业务域名才真正交到这里按国内外安全策略分途解析。',
        ],
      },
      {
        heading: '可直接用于生产环境、彻底免疫死锁与国内调度漂移的 DNS 三分域模版',
        paragraphs: [
          '请注意对照配置中每个层级的严格地址类型要求（不要在 `default-nameserver` 里写 `dns.alidns.com` 这种需要二次解名的英文字符串！），同时对海外主流 `DoH`（如果需要在无代理未启前走海外安全解析，建议选用带明确 `#PROXY` 走代理指示标志让内核明知必须经由已打通的节点转出，而绝不拖垮直连启动）。',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo 彻底根治 DNS 死锁与绕路的标准三分域配置架构',
          code: `dns:
  enable: true
  ipv6: false
  enhanced-mode: fake-ip
  # 1. 启动破冰：只能填纯数字 IP！专门用来解析下面 DoH 服务器的域名 (严禁写域名!)
  default-nameserver:
    - 223.5.5.5
    - 119.29.29.29
  # 2. 机场连接前哨：强制直连国内快速 DNS，绝不死锁且保障拿回就近 BGP 入口
  proxy-server-nameserver:
    - https://223.5.5.5/dns-query
    - https://120.53.53.53/dns-query
  # 3. 业务主力域名解析 (配合 nameserver-policy 精准国内外分流，防外网泄露兼防国内绕远)
  nameserver:
    - https://doh.pub/dns-query
    - https://dns.alidns.com/dns-query
  nameserver-policy:
    'geosite:geolocation-!cn':
      - 'https://1.1.1.1/dns-query#PROXY'
      - 'https://dns.google/dns-query#PROXY'`,
        },
      },
      {
        heading: 'sing-box 用户如何避免相同的“DNS Server 引导死锁”？',
        paragraphs: [
          '在现代 **`sing-box`** 生态里，同样的死锁如果写错了 JSON 一样会发生：常见报错是用户在 `dns.servers` 定义了一台指向海外 `https://1.1.1.1/dns-query` 且挂上 `"detour": "proxy-outbound"` 的远程解析器，却忘了在 **`dns.rules`** 里面给节点自身的域名或者 `"outbound": ["any"]` 设置一个直连本地通道（`direct-dns`）。切记确保在 `sing-box` 里面为 `outbound: any` 或者引导所用域名指定纯本地无代理 IP 直连服务器（如 `223.5.5.5` 配置 `"detour": "direct"`），让机场入口域名在 0 秒就能轻松找准位置拔锚起航！',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我抄了一段网上极客推荐的“全部使用纯国外加密 DoH 防泄露神级配置”，一启动就报 `lookup dns.google: i/o timeout` 全网全灭！',
      diagnosis: [
        '正是极其典型的死锁报错：`https://dns.google/dns-query` 自己本身包含域名 `dns.google`（而且它在国内经常直连被强行阻断丢包！）——如果你没写对纯 IP 的 `default-nameserver` 来解析它、或者你的 `proxy-server-nameserver` 没有写纯直连国内 DNS 而是傻傻丢给了这台 `dns.google`，整个核心一开机卡死在“找谁问路去机场”的死环上寸步难行！',
        '解决办法：立即按照上面黄金配置模板把 `default-nameserver` 与 `proxy-server-nameserver` 补齐成明确纯直连国内 IP（如 `223.5.5.5` / `https://223.5.5.5/dns-query`），而所有国外的 `https://dns.google/dns-query` 等安全加密 DNS 全部放到 `nameserver-policy` 并显式标上 `#PROXY` 让它们老实排队等隧道建立后安稳钻过去查询！',
      ],
    },
    riskAndRollback: {
      riskNote: '如果在 `proxy-server-nameserver` 里面一不小心填入了一台已经彻底失效宕机或者被当地运营商强屏蔽的陌生冷门 DoH 服务器，且只有这一条没有多写备选 IP 兜底，会导致整个代理软件全系统节点因为查不到 IP 地址全部挂起变红无法重连！',
      rollbackSteps: [
        '确保 `default-nameserver` 与 `proxy-server-nameserver` 同时备齐至少两家不同大型基础设施商的高可用底座（例如阿里云 `223.5.5.5` + 腾讯云 `119.29.29.29`）。',
        '若调试自定义复杂 `nameserver-policy` 时陷入无网络瘫痪，将客户端切换至出厂预设或暂时删去 `#PROXY` 强制标注及自定义 DoH 块、临时留两条最简单 `223.5.5.5` 验证隧道通道自身健康度，然后再逐项加回海外加密校验。',
      ],
    },
    faqs: [
      {
        q: '“把 `proxy-server-nameserver` 写成了国内阿里腾讯的 DNS `223.5.5.5`，岂不是让国内 DNS 厂商知道了我的机场节点入口域名是谁吗？”这算隐私安全泄露吗？',
        a: '非常敏锐且深入的安全工程问题！但这里有个物理必然约束：**不管你用不用国内 DNS 查你的机场入口 IP，接下来这一秒你本地电脑发往那台机场物理入口服务器建立连接的第一条真实物理 TCP/UDP 数据包本身就必须明明白白穿过你本地宽带和国内防火墙送进这台机场服务器门前！** 目标入口服务器 IP 无论如何都必然暴露在你所在物理网络第一跳上；反倒如果为了无谓纠结这一跳域名而把机场节点域名硬丢给远在地球另一面的 `8.8.8.8` 查，不但直接造成前面死锁隐患，更会导致智商下线的跨省远绕路甚至被 GeoDNS 分到废节点！因此 `proxy-server-nameserver` 放直连国内高可用 DNS 是绝对合理且唯一正确的工程基石。',
      },
      {
        q: '为什么在 `https://223.5.5.5/dns-query` 里明明直接写的是纯 IP 还要有 `default-nameserver` 吗？',
        a: '因为很多通用配置里用户习惯写的是带有好记英文域名的格式如 `https://dns.alidns.com/dns-query` 或 `tls://dns.pub`——为了这几个带英文域名的 DoH/DoT 能顺滑连上，才必须要有纯裸 IP 的 `default-nameserver` 托底引导；哪怕全用纯 IP 式 DoH (`https://223.5.5.5/dns-query`)，保留一组健壮的 `default-nameserver` 依然可以给整个系统其余直连启动环节兜底，有益无害！',
      },
    ],
    references: [
      { label: 'Mihomo Official DNS Architecture & Deadlock Prevention Docs', url: 'https://wiki.metacubex.one/config/dns/' },
      { label: 'sing-box Official DNS Routing & Detour Specification', url: 'https://sing-box.sagernet.org/configuration/dns/' },
    ],
    relatedSlugs: [
      'bgp-anycast-edge-ingress-and-latency-trap',
      'doh-bootstrap-and-dot-ip-only-vs-domain-uri',
      'dns-leak-testing-and-fallbacks-leakage-fix',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-26',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-172',
    slug: 'doh-doq-dot-encrypted-dns-protocol-compare',
    shelf: 'C5',
    title: '加密 DNS 三强对比：DoT (853)、DoH (HTTPS) 与 DoQ (QUIC) 在国内网络下的延迟与抗劫持表现',
    seoTitle: 'DoH DoT DoQ加密DNS延迟和抗污染对比：端口特征与kdig实测比较',
    seoDescription: '深入对比三大现代加密DNS协议DoT(853端口)、DoH(HTTPS 443伪装)以及新一代DoQ(UDP QUIC 853)的握手延迟差异、协议流量指纹抗阻断能力及适用端口生态，附kdig实测对比指令。',
    primaryKeyword: 'DoH DoT DoQ加密DNS延迟和抗污染对比',
    searchIntent: '协议比较 / 加密 DNS',
    lead: '传统的 UDP 53 端口明文 DNS 在现代网络面前就像一张敞开写满秘密的透明明信片，经过随便一台小区宽带网关都能随意偷看并瞬间篡改劫持发假 IP。为了夺回域名解析的话语权，行业接连推出了 **`DoT`**、**`DoH`** 与最新的 **`DoQ`** 三位加密护法——但在实际配置时它们到底谁在公司 Wi-Fi 最稳、谁响应更快、又为什么很多时候大家都老老实实选了看似略“沉重”的 DoH？',
    principleSummary: '三者都能通过 TLS 1.3 加密保护你的查询域名防篡改、防明文窃听，核心差异全在**底层传输载体与端口隐藏性**：**`DoT` (DNS over TLS, RFC 7858)** 运行在专用明牌端口 **`TCP 853`** 上，因为整个端口全世界专职只干加密 DNS 一件事，一旦某条严苛的企业防火墙或地区网络想要封掉非授权外部 DNS 非常简单粗暴一刀封死 `853` 端口全完蛋；**`DoH` (DNS over HTTPS, RFC 8484)** 直接穿进 **`TCP 443` 标准网页 HTTPS** 马甲伪装，极其难被跟常规看网页流量区分封堵（也是穿透力最高主力）；**`DoQ` (DNS over QUIC, RFC 9250)** 则基于 QUIC 运行，在丢包网络具备无队头阻塞和 0-RTT 极速查名优势，却同样受制于部分企业拦截非标 UDP 端口的边界限制。',
    sections: [
      {
        heading: '三协议工程指标深度剖析：伪装度、握手开销与队头阻塞',
        paragraphs: [
          '第一维度 **抗阻断穿透能力**：**DoH 完胜**。无论在严格限制的咖啡店公共网、学校网络还是企业出口内网，只要你还能连上普通 HTTPS 443 网页，封装在规范 HTTP/2 / HTTP/3 中的 DoH 就几乎不可能被独立识别掐断（除非直接针对某几个海外公共 DoH 解析器 IP 整站拉黑，这也只需将其走代理出站 `#PROXY` 即可化解）；反观 **DoT** 用的专用 `853` 端口实在太显眼，经常莫名在某些公司或者特定高墙内遇到阻断丢包。',
          '第二维度 **延迟响应速度与连接复用**：最初冷启动下基于 **DoQ (RFC 9250)** 凭借 QUIC 仅需 `1-RTT`（热连 `0-RTT`）建连且彻底免去“一次 TLS 会话查几十条并行记录遇到 1 条丢包导致整管道等待重传”的 TCP 队头阻塞，理论上是三大方案里延迟最低、最抗弱网丢包的；而在连接已预热常驻的长运行场景下（如本地长期挂在软路由 `AdGuard Home` 或 `Mihomo` 内核内复用长连接池），DoH (HTTP/2) 与 DoQ 之间的真实延迟差往往缩小到几乎感觉不出区别的几毫秒内。',
        ],
      },
      {
        heading: '在命令行用专业 DNS 工具 `kdig` 亲自测算三者真实毫秒耗时对照',
        paragraphs: [
          '如果你自己装了支持现代 DNS 全协议栈的工具 `kdig`（Knot DNS Utilities，广泛可用于 Linux/macOS Homebrew），不需要靠听说，在自家当前宽带网络直接对着支持全三剑客的现代权威公共端（如阿里公共加密解析或海外可信安全网关）各打一次请求，毫秒差距立刻明明白白打印在屏幕上。',
        ],
        codeBlock: {
          lang: 'bash',
          title: '利用 kdig 横向实测当前网络下 DoT vs DoH vs DoQ 的响应时延与通断状况',
          code: `# 注意：macOS 可通过 brew install knot / Debian Ubuntu 通过 apt install knot-dnsutils 安装 kdig
# 1. 实测 DoT (TCP 853 专用加密端口)
kdig -d @dns.alidns.com +tls-ca +tls-host=dns.alidns.com example.com | grep -i -E "time|status"

# 2. 实测 DoH (标准 443 HTTPS 伪装，兼容性穿透率最高)
kdig -d @dns.alidns.com +https example.com | grep -i -E "time|status"

# 3. 实测 DoQ (QUIC 853 无队头阻塞极速协议)
kdig -d @dns.alidns.com +quic example.com | grep -i -E "time|status"`,
        },
      },
      {
        heading: '关于在代理配置中使用 `DoH` vs `DoQ` 的现实稳妥选型原则',
        paragraphs: [
          '落到咱们每天都在用的桌面软件与家用软路由实际决策上来：**第一，日常连接国内主流加密解析（阿里 `https://223.5.5.5/dns-query`、腾讯 `https://doh.pub/dns-query`）以及作为国内首选主干解析，DoH 兼顾极其顺滑的穿透稳定性、免死锁 IP 直接写支持与多端通吃兼容性，毫无悬念是绝佳大赢家；如果家庭环境确认不封杀 UDP 853 并爱追求极限速度（特别是 AdGuard Home 自用搭配上游），可体验 `DoQ` 作辅助并发优选（例如配置进上游并发池同时赛马谁快用谁）！** 第二，对于**海外 DNS 请求（查境外网站）**，尽量不要傻傻直接用国内明文或直连去撞早已封堵的 `1.1.1.1`/`8.8.8.8` DoH/DoT（在大陆直连早就超时屏蔽，强行连它只会不断卡死），必须让海外 DNS 查询直接顺着打通的 **`#PROXY` 代理隧道** 出去或者干脆完全依靠核心自身的 Fake-IP 机制送给远方代理落地侧做当地最快最洁净的解析！',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我在配置文件里面写入了一条听起来很酷炫的 `quic://dns.adguard-dns.com` (DoQ) 或者 `tls://1.1.1.1:853` (DoT)，软件启动日志却狂报错 DNS resolution timeout！',
      diagnosis: [
        '优先排查两宗典型错误：**① 你当前所用的客户端内核/老旧插件版本压根还没编译接入 DoQ 解析器**（如早期不少前端不支持 `quic://` 前缀直接导致配置报语法错，升级最新 Mihomo/sing-box/AdGuard Home 方可支持）；**② 你把海外的公共加密服务器地址直接当成国内直连使用了**！在国内公网环境下直接敲海外的 `1.1.1.1`、`8.8.8.8` 或 `dns.adguard-dns.com` 的 TCP/UDP 853 及 443 往往遭遇极重阻断干扰丢包！',
        '解决办法：用于本地直连验证国内网站以及引导解析节点域名的加密 DNS，必须选用国内本土合规大厂且支持稳健直连的加密端点（如阿里 `https://223.5.5.5/dns-query`、腾讯 `https://1.12.12.12/dns-query`）；而一切国外加密解析节点必须配置经由代理出站 (`#PROXY` / `"detour": "proxy"`) 保护出去！',
      ],
    },
    riskAndRollback: {
      riskNote: '不要轻信网上搜索出来的“不知名野鸡免费超快海外无记录 DoH 网址列表”并把全部解析交给一个未知小个人服务器：虽然它们走的是加密 DoH 避开了你家小区的宽带监视，**却转手将你每天访问过的所有网站全景记录毫无保留地喂给了那个陌生野鸡服务器运维者**，甚至如果对方恶意返回假 IP 可以把你的未严校验流量劫持到钓鱼站！加密 DNS 务必只信赖头部极高公信力大厂（阿里、腾讯、Cloudflare、Google、Quad9）。',
      rollbackSteps: [
        '若怀疑新加的 `DoQ` 上游在自己所在地区运营商或酒店网络下面遭到 UDP 853 限流拦截导致网页解析异常慢，第一时间将其替换回标准走 HTTPS TCP 443 端口的 **`DoH`** 形式或者国内低延迟稳定 UDP 直连 IP（`223.5.5.5`）恢复极速体验。',
        '在高度严苛只许通内网代理端口的单位局域网里使用客户端时，切记避开 `853` 端口类型直连配置，统一切往纯正走隧道或 `443` 端口规范标准接口。',
      ],
    },
    faqs: [
      {
        q: '同样是阿里腾讯的国内解析，我直接用传统的 `223.5.5.5`（53 端口明文）与用 `https://223.5.5.5/dns-query`（DoH）查国内的淘宝和 B 站，会有区别吗？',
        a: '对于常规查纯国内热门网站淘宝、B站这种，速度上两者差不多甚至裸 UDP 53 略快那么 3–5 毫秒免去偶尔一次重握手；**但用 `DoH` 的核心绝杀意义在于两点：** ① 在国内部分地区运营商存在恶心流氓的“强行劫持本地 53 端口塞广告页面或篡改返还慢速垃圾缓存节点”黑产操作，换成走加密 TLS 的 **DoH 彻底免受任何半路劫持篡改！** ② 把对部分跨国大域（甚至你配置在主清单里的机场入口域名本身！）防止遭到本地宽带路由器明文监听分析或顺手丢掉解析结果，保障解析干净纯洁性！',
      },
      {
        q: '“DoH3（HTTP/3 版 DoH）”和 “DoQ（DNS over QUIC）”是一样的东西吗？',
        a: '不是一回事，但长相近亲！**DoQ** 是直接把原生纯 DNS 二进制包直白塞在 QUIC 数据帧里飞（完全没有额外多余的 HTTP 请求头开销，极精简快速，默认走 UDP 853）；而 **DoH3** 则是运行在 HTTP/3 (基于 QUIC) 之上的 DoH（既带有标准 HTTP 路径 `/dns-query` 完美伪装成普通 HTTP/3 现代网页流量走常见 `UDP 443` 端口，又能享受 QUIC 零队头阻塞），在部分新一代极客软件（如 `h3://` 或 AdGuard 扩展）已经开始大放异彩。',
      },
    ],
    references: [
      { label: 'IETF RFC 8484: DNS Queries over HTTPS (DoH)', url: 'https://datatracker.ietf.org/doc/html/rfc8484' },
      { label: 'IETF RFC 9250: DNS over Dedicated QUIC Connections (DoQ)', url: 'https://datatracker.ietf.org/doc/html/rfc9250' },
    ],
    relatedSlugs: [
      'proxy-server-nameserver-and-dns-deadlock-fix',
      'doh-bootstrap-and-dot-ip-only-vs-domain-uri',
      'dns-leak-testing-and-fallbacks-leakage-fix',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-26',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-173',
    slug: 'dns-leak-testing-and-fallbacks-leakage-fix',
    shelf: 'C5',
    title: '连上梯子后国内 DNS 依然在解析境外域名？彻底排查并消除浏览器与系统层 DNS 泄露',
    seoTitle: '如何彻底解决梯子DNS泄露问题：Chrome DoH抢跑与Windows多网卡SMHNR',
    seoDescription: '彻底抓出挂着全局/规则代理后在DNS泄露测试网站依然惊现中国运营商DNS节点的原因，深度剖析Chrome浏览器内置Secure DNS逃逸与Windows多宿主智能解析(SMHNR)两大致命泄露暗门及封堵策略。',
    primaryKeyword: '如何彻底解决梯子DNS泄露问题',
    searchIntent: '隐私审计 / DNS 防泄漏',
    lead: '买了一款靠谱的专线机场、配了一整套看着无懈可击的分流配置，信心满满打开浏览器的专业 DNS Leak Test 隐私排查网页点一下扩展检测——结果页面赫然甩出七八条**“Chinanet / China Unicom / Alibaba DNS”**的境内解析归属 IP！这意味着你刚才自以为隐秘极佳的访问意图域名，早就在本机悄悄明文发给国内网关跑了一趟，不仅彻底曝光访问记录，更是导致许多严格海外风控网站判定地域撕裂直接拉黑报错的头号真凶。',
    principleSummary: '即便在代理配置文件里面看似已经老老实实写了远程 DoH 或 Fake-IP，现代桌面操作系统与智能浏览器仍有两条常常偷偷在底层绕开你代理软件自己做主发问的隐藏秘密通道：**暗门 1：浏览器内置的「使用安全 DNS (DoH)」自动抢跑**——一旦浏览器认为自己独立配置好了一组绕开系统的内置/运营商自动升级加密 DNS，它的查询直接越过传统的 53 端口劫持和系统网卡、自顾自往你电脑刚分配下来的宽带国内 DNS 甚至直连出口打去加密查表（结果既没经过你的代理规则分拣，还直接被归类回本地泄露！）；**暗门 2：Windows 10/11 极度自作聪明的 SMHNR（智能多宿主名称解析）机制**——在仅挂上多网卡 TUN 隧道的电脑上，Windows 觉得自己很聪明，会**同时并发把你的 DNS 查询拷贝几份一起发向你家里真实那块物理网卡连着的国内光猫与 TUN 虚拟网卡赛跑！** 哪怕 TUN 答得更快，光猫与国内运营商那一边已经实打实收到了你的每一次境外查询明细！',
    sections: [
      {
        heading: '第一把手术刀：收服 Chrome / Edge 浏览器的内置安全 DNS (DoH) 越权抢跑',
        paragraphs: [
          '在现代 Chrome、Microsoft Edge 与 Firefox 的「隐私与安全 → 安全 → 使用安全 DNS」设置里，目前默认往往出于保护裸奔用户安全开启为“使用当前服务提供商”或勾选自定义某公共服务。**在只开传统“系统 HTTP/SOCKS 代理”且未开启全面底层 TUN 劫持的情况下，浏览器自带 DoH 的危险性极高！** 甚至就算你打开了基于拦截 53 端口的 TUN 网卡，因为浏览器内建 DoH 走的是自己内部隐秘建立的 443 连接直发，若你的客户端规则一不小心放行直连了或者本地配置被识别，依然很容易出现意外泄漏或导致 Fake-IP 被直接架空失效！',
          '因此最清晰严密的治理法则就是：**当电脑端明确已经由专业的 Mihomo / sing-box 客户端（开启内建加密分流 DNS 与 Fake-IP）接管全盘解析时，务必进入浏览器设置里面彻底关闭浏览器自己单独内置的「使用安全 DNS」开关**（统一交还给本地代理底层唯一总控系统去加密按国内外智能决策转发，绝不允许存在“浏览器自己搞一套，代理核心搞另一套”的双重分裂解析权！）。',
        ],
      },
      {
        heading: '第二把手术刀：关闭 Windows 臭名昭著的并发泄露漏洞 `SMHNR` 并核验 TUN `dns-hijack`',
        paragraphs: [
          '如果你使用的是 **Windows 10/11** 系统，当你把代理客户端的 TUN 模式打开时，系统同时存在物理网卡（拿着电信光猫派发的 `202.96.x.x` DNS）与虚拟 TUN 网卡（拿着 `198.18.0.2` 内部接管 DNS）。微软 Windows 为防老企业 VPN 连不上导致断网，内置了 **`Smart Multi-Homed Name Resolution (SMHNR)`**——哪怕 TUN 网卡优先级更高，系统依然会把你每一次输入的海外敏感域名顺道抄送广播给物理网卡上连接的电信运营商网关！',
          '必须通过组策略或标准 Windows 注册表/PowerShell 一键正式禁用 SMHNR 的盲目多发行为（同时配合代理内置的 `tun.dns-hijack: [any:53]` 确保截断任何逃逸往普通物理外卡的 UDP/TCP 53 请求）。',
        ],
        codeBlock: {
          lang: 'powershell',
          title: 'Windows 彻底封堵 SMHNR 多网卡 DNS 并发泄露 + 客户端安全核对检查',
          code: `# 1. 管理员权限打开 Windows PowerShell 检查/禁用 SMHNR 盲目向物理网卡并发泄露 DNS 查询：
New-Item -Path "HKLM:\SOFTWARE\Policies\Microsoft\Windows NT\DNSClient" -Force | Out-Null
Set-ItemProperty -Path "HKLM:\SOFTWARE\Policies\Microsoft\Windows NT\DNSClient" -Name "DisableSmartNameResolution" -Value 1 -Type DWord

# 2. 随后刷新本地系统策略与清理旧有解析残留缓存：
ipconfig /flushdns

# 3. 检查代理软件核心确保必须全端口接管 53（以 Mihomo TUN 示例）：
# tun:
#   enable: true
#   dns-hijack:
#     - any:53`,
        },
      },
      {
        heading: '别漏查第三处暗门：错误配置了同时并发 `nameserver` 没写对 `nameserver-policy`！',
        paragraphs: [
          '很多人其实没有中上面两条操作系统暗门，纯属自己亲手在 YAML 文件里埋了雷！早年旧教程喜欢往 `nameserver:` 一栏一股脑塞入 `[223.5.5.5, 119.29.29.29, https://1.1.1.1/dns-query]` 并开启所谓“并发赛马（谁回得快信谁）”——想都不用想，在大陆本地 `223.5.5.5` 延迟 15ms 永远跑赢远在境外几十上百毫秒的 `1.1.1.1`！而且每次你打开一个境外被屏蔽的网站域名，`223.5.5.5` 在 15 毫秒内就不仅收到了你的全程查询记录、还飞快吐回来一个被彻底污染错的假 IP！正确规则只有靠前篇讲透的：**严密配置基于 `nameserver-policy` 国内外规则切分 + `respect-rules: true`（或强开完全不发本地域名查询的 `Fake-IP`）**，海外域名一丝一毫都不许送去国内公共 DNS 门口过问！',
        ],
      },
    ],
    troubleshooting: {
      symptom: '做完上面所有操作，我在 DNS 泄露网站测试已经 100% 只有海外节点当地 DNS 了，可为什么开启 TUN 模式后国内的微博淘宝突然打不开了？',
      diagnosis: [
        '查一下是不是因为**忘记配置国内域名的专门直连 DNS 解析（或误删了 `default-nameserver` / `nameserver-policy` 里负责 `geosite:cn` 的那条）**，并且没有把你本地物理网卡上的网关默认 DNS 设置为一个畅通无阻的真实可达国内 IP（比如由于屏蔽了所有物理口并发或路由劫持冲突，国内站点域名也跑去走了国外的代理节点 DNS 返回了香港机房甚至打不开的美国边缘镜像）。',
        '打开代理连接/DNS 查询日志页面，输入你刚才打不开的那个国内网站域名，看日志里它究竟是交给了哪台上游 DNS 服务器解析以及返回出来的是 `DIRECT` 还是 `PROXY` 即可一眼修正对应规则。',
      ],
    },
    riskAndRollback: {
      riskNote: '如果在配置好 Windows 禁用 `DisableSmartNameResolution=1` 之后，日常工作中因为特殊原因接上了公司内部另一条完全不负责公网解析且优先级设置歪了的临时企业 VPN 虚拟网桥，极个别时刻可能会让电脑因为“不再同时问物理网卡”而暂时打不开普通公共外网（直到退出企业 VPN 或修正该 VPN 下发的路由跃点 Metric）。',
      rollbackSteps: [
        '若在特定公司复杂 VPN 并行下遭遇外网域名解析莫名其妙死活卡死，通过 PowerShell 将上述键值改回 `0` (`Set-ItemProperty ... -Name "DisableSmartNameResolution" -Value 0`) 瞬间恢复 Windows 原始默认机制排查对比。',
        '针对浏览器端：如果不打算永久开着本地 TUN 全局工具（仅偶尔手工开系统 HTTP Proxy 临时查点资料），也可保留浏览器内置加密 DoH 或搭配合规扩展控制策略，但在使用标准桌面客户端长期科学接管时务必保证单一总控原则！',
      ],
    },
    faqs: [
      {
        q: '为什么我仅仅用机场推荐的那款默认系统 HTTP/SOCKS 代理（不开 TUN），在测试网测出来的却是海外纯洁无泄露的 DNS，而一换成很多人推崇的 TUN 模式反而抓出泄露了一堆本地国内电信 DNS？',
        a: '极其精彩的实操原理发现！当你只使用系统 HTTP 代理（且浏览器乖乖遵循它，未私自抢跑 DoH）时，浏览器把完整域名字符串原文写进 HTTP 请求发给本机 `7890` 端口——操作系统压根就没触碰发起任何本地 DNS 查询动作（全推到远端去了！），所以自然几乎不发生本地泄露！而一旦切换进 **TUN 虚拟网卡层（尤其是没配齐 Fake-IP 或遇到 Windows SMHNR 机制下）**，浏览器认为自己在直接普通直连上网，必须先老老实实向操作系统申请把域名查出 IP 才能构造成 IP 包扔给 TUN——正是在操作系统这个“申请查 IP”的半路上被 SMHNR 偷偷泄露抄送给了物理网卡！因此开 TUN 就必须双管齐下：**`Fake-IP` + `dns-hijack: any:53` + 关闭 SMHNR/浏览器内置 DoH**，才能拿到和系统代理同等严密甚至更彻底的全端防泄露壁垒！',
      },
      {
        q: 'macOS 系统会有像 Windows 那种多网卡乱并发泄漏的 SMHNR 问题吗？',
        a: '相对干净规范许多！macOS (`mDNSResponder`) 严格依据系统接口服务顺序优先级与明确的精确前缀作用域解析表调度解析。只要你的 `Clash Verge Rev` / `Surge` / `Stash` 正常以 `utun` 接管了全局路由且关闭浏览器私开加密 DoH、并在配置里把 `dns` 规范做好分流，macOS 极少发生这种莫名其妙同步向物理路由器广播泄露查询的蠢事。',
      },
    ],
    references: [
      { label: 'Microsoft Learn: Windows DNS Client & DisableSmartNameResolution Policy', url: 'https://learn.microsoft.com/en-us/windows-server/networking/dns/dns-client-settings' },
      { label: 'Mihomo Official TUN dns-hijack Configuration', url: 'https://wiki.metacubex.one/config/inbound/tun/#dns-hijack' },
    ],
    relatedSlugs: [
      'windows-smart-multi-homed-name-resolution-leak',
      'browser-ech-http3-bypassing-system-proxy-audit',
      'fake-ip-vs-redir-host-deep-mechanism',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-26',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-174',
    slug: 'respect-rules-in-mihomo-dns-and-edns-client-subnet',
    shelf: 'C5',
    title: '国内网站被解析到海外 CDN 导致龟速？开启 `respect-rules` 与 `nameserver-policy` 让国内域名必走国内解析',
    seoTitle: 'Clash国内CDN解析到国外慢nameserver-policy：respect-rules分流提速详解',
    seoDescription: '解决因为配置错误导致B站、阿里云盘、淘宝被海外DNS解析回美国/日本边缘CDN节点引发国内打开龟速甚至打不开的问题，深入讲解Mihomo respect-rules与nameserver-policy精细配合用法。',
    primaryKeyword: 'Clash国内CDN解析到国外慢nameserver-policy',
    searchIntent: '分流提速 / DNS 策略',
    lead: '平时刷油管 4K 拉满两条宽带毫无波澜，一转头想在 B 站看个视频、下个阿里云盘大文件、甚至刷下京东淘宝商品图片——进度条怎么跟老掉牙 3G 时代一样几百 KB 龟速爬行，一查连接目的 IP，原本就在同城机房的 CDN 竟然离奇变成了一串位于新加坡或者洛杉矶的海外边缘地址！不用怀疑，这正是无数懒人配置只想着“防泄露一刀全走海外 DNS”留下的灾难后遗症。',
    principleSummary: '大型 CDN 服务商（阿里、腾讯、网宿、Cloudflare）在全球布置了几百座机房，它们指派给用户哪台服务器靠的是 **“看是谁来问 DNS 地址（或请求附带的来源路由归属）就近分配”**。如果你在配置里粗暴写了一句让全部域名都去问远在美国或香港的 `1.1.1.1`/`8.8.8.8`，哪怕后续规则识别出它是直连网站走了本地宽带，因为**拿回来的 IP 地址早已被海外 DNS 指成了洛杉矶或新加坡边缘节点**——你只好傻傻地拿本地宽带跨过太平洋连一个原本隔两条街就能秒下的淘宝图片！在 Mihomo 体系下完美终结这个扭曲现象依靠两条核心配合：**精准的 `nameserver-policy` 域名后缀按国内外分治 + 开启 `respect-rules: true`（让代理核心在进行主动加密 DNS 请求连接上级服务器时，严格遵守前面写定的出站路由表决定那一条 DNS 请求是直连发出去还是钻进机场节点发出去）**！',
    sections: [
      {
        heading: '透彻解剖 `respect-rules: true` 到底帮我们干了一件什么大事',
        paragraphs: [
          '在早期老旧代理软件中，软件内部发出 DNS 查询请求去连接某个 DoH 上游服务器（比如向 `https://dns.google/dns-query` 发查询包），这根通讯线自己几乎是个“盲人特权户”——它完全无视你在配置底部辛辛苦苦写的 `rules:` 分流表！要么死板全部直连出去（导致连海外 DNS 直接撞墙卡死），要么要手动靠极笨拙的 `fallback-filter` 靠撞墙后的错误结果去事后补救。',
          '一旦在 Mihomo 开启 **`respect-rules: true`** 并且严格规定好 **`nameserver-policy`**（和 `proxy-server-nameserver` 防死锁基石），魔法就生效了：**当你查一个 `geosite:cn` 国内域名，内核按照 `nameserver-policy` 立即将请求发给国内阿里/腾讯 DoH，而这条国内 DoH 域名本身遵循 `rules:` 乖乖走了 `DIRECT` 物理本地宽带直接拿到同城省内极速 CDN IP；而当你访问境外 `geosite:geolocation-!cn` 域名时，查询交由 `nameserver-policy` 配好的海外加密服务器（例如 `1.1.1.1`），并且遵循 `rules:` 这条查询自己自动穿入代理节点节点隧道直接安全送出海！** 国内外彻底分家各取其最佳 CDN，互不踩踏、零死锁且零泄露！',
        ],
      },
      {
        heading: '高分实战模板：打造国内极速精准本地化 CDN + 海外绝对无污染双轨体系',
        paragraphs: [
          '特别提醒写这组规则时候的两个硬性前提（缺一个都要卡住！）：第一，**开启 `respect-rules: true` 时，配置文件的 `dns:` 区块内部绝不允许缺少稳妥的 `proxy-server-nameserver`！**（否则你刚开软件时要去连机场入口域名 `hk.airport.com`，如果让节点域名跟着 `respect-rules` 去查就彻底死锁！）；第二，确保在 `rules:` 里面对应 `dns.google` 或 `1.1.1.1` 这几个海外 DoH 上游自身地址确实命中走 `PROXY` 而不被错误划去直连撞墙！',
        ],
        codeBlock: {
          lang: 'yaml',
          title: 'Mihomo respect-rules + nameserver-policy 工业级国内外精确分离 DNS 配置',
          code: `dns:
  enable: true
  respect-rules: true     # 核心开关：使内核连接各上游 DoH 服务器时严格遵循下方 rules 分流方向！
  enhanced-mode: fake-ip
  # 启动与节点寻址必须用纯直连国内 DNS 避开鸡生蛋死锁
  default-nameserver:
    - 223.5.5.5
    - 119.29.29.29
  proxy-server-nameserver:
    - https://223.5.5.5/dns-query
    - https://120.53.53.53/dns-query
  # 兜底主查询器设为国内高可用加密解析，并辅以 policy 按需精准拦截境外外包
  nameserver:
    - https://dns.alidns.com/dns-query
    - https://doh.pub/dns-query
  nameserver-policy:
    'geosite:cn,private':
      - https://dns.alidns.com/dns-query
      - https://doh.pub/dns-query
    'geosite:geolocation-!cn':
      - https://1.1.1.1/dns-query
      - https://dns.google/dns-query

rules:
  # 确保用于海外查询的 DoH 服务自身地址明确经由代理走出（与 respect-rules 联动！）
  - IP-CIDR,1.1.1.1/32,PROXY,no-resolve
  - IP-CIDR,8.8.8.8/32,PROXY,no-resolve
  - DOMAIN,dns.google,PROXY
  - GEOSITE,cn,DIRECT
  - GEOSITE,geolocation-!cn,PROXY
  - MATCH,PROXY`,
        },
      },
      {
        heading: '如果在用 `Fake-IP` 兼顾 `fake-ip-filter`（含 geosite:cn），这组策略还能起什么大作用？',
        paragraphs: [
          '其实即便在纯用 Fake-IP 模式下，`nameserver-policy` 也依然是拯救国内网速的关键神技！因为所有被 `fake-ip-filter` 放过还原为真实解析的大陆域名、国内冷门网盘、各省运营商网厅和银行客户端，在问到真实 IP 地址的那一秒全都靠着这套 **`nameserver-policy`** 稳稳送交给了离你最近最安全的阿里或腾讯加密节点解析——再也不存在误去远方海外绕一圈拿个远端 CDN 假地址回来的拖垮悲剧，而且同时也完美躲开了早期老旧 `fallback` 机制可能带来的几百毫秒二次测算耗时！',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我把 `respect-rules: true` 打开了并且写了海外的 DoH 地址到政策里，结果打开任何海外新网站瞬间一直加载失败，看内核日志不断提示连接 `1.1.1.1:443` 超时！',
      diagnosis: [
        '第一时间核查你配置的 `rules:` 下方到底有没有针对那台海外 DoH 域名和 IP（比如 `1.1.1.1` / `dns.google`）显式写好让它走 `PROXY`（或者直接确保 `MATCH,PROXY` 兜底没有被前面的什么 `GEOIP,CN` 错误逻辑卡死）！很多人开了 `respect-rules: true`，结果在规则里错把 `1.1.1.1` 配成了 `DIRECT` 或者前面漏配海外 DNS 分流导致内核直连去敲本来就已被阻断掉包的远端地址！',
        '第二务必核对有没有同时落下 **`proxy-server-nameserver`** 字段，缺少了它一旦启用 `respect-rules: true` 几乎直接卡在启动自循环上动弹不得！',
      ],
    },
    riskAndRollback: {
      riskNote: '如果在 `nameserver-policy` 里面对未知未收录进 `geosite` 的冷门混合域（即走了默认的兜底 `nameserver` 字段，假如你反向把兜底 `nameserver` 配成了国内 `223.5.5.5` 且同时关闭了 Fake-IP 用着 Redir-Host）时，偶尔遇到没被收录进 `geolocation-!cn` 的超冷门极新国外小网站，可能会短暂泄漏一次国内直连查询导致被返回错误假 IP 而打不开！',
      rollbackSteps: [
        '应对上面那种极罕见超冷门未知海外新站兜底策略：最完美互补方式就是同时**启用 `Fake-IP` + 默认保留 `nameserver-policy` 对确认的 `geosite:cn` 强制走国内解析、未命中的未知杂项域均通过安全加密通道处理或依靠远程代理落地自行处理解析**（只需确保已知高频中国网站全部在本地列表直出即极速兼严防漏）。',
        '万一设置完新 DNS 方案觉得彻底一团乱无法上网，直接注释掉 `respect-rules: true` 并在各海外 DoH 尾部加上简易的 `#PROXY`（注意新版核与老版本兼容写法差异）先恢复最基础直白可用网络慢慢调试规则树。',
      ],
    },
    faqs: [
      {
        q: '“在 `nameserver-policy` 里分别配好国内外服务器” 跟早期很多教程写的 “配置 `nameserver` 加 `fallback` 组再加 `fallback-filter`”，到底该用哪个？',
        a: '毫无悬念强烈推荐更现代精准清晰的 **`nameserver-policy`**！老式 `fallback` 是一根筋“傻瓜先问国内、拿到结果再去比对 GeoIP 在不在国内、不在才扔掉重去问海外 DoH”的亡羊补牢式机制，**不仅每一个海外域名都必然先白白向国内运营商公网暴露查询了一遍（天生自带 100% 域名查询轨迹泄露！）**，还浪费两次往返等待；而 `nameserver-policy` 通过前置域名规则在请求**发出去之前**就一分为二各自精确派送，速度最快且彻底消除海外已知域的国内暴露！',
      },
      {
        q: '如果家里本来就有一台运行稳定的 `AdGuard Home` 或 `MosDNS` 软路由帮我做全部上游 DNS，我还需要管 Mihomo 里的这套配置吗？',
        a: '架构分工决定你绝不能套娃叠床架屋！如果你已经由专业的 `MosDNS v5`（或仔细配好国内外分流规则的 `AdGuard Home`）在前线担任总管并把海外解析通过隧道转交出站、或者单纯负责清洗过滤广告后交棒，千万检查清各自究竟是谁在管 **`Fake-IP`**、谁在最终管分流（详见 TK-184、TK-185 专项协同拆解），否则两套都开着极其复杂分流跟缓存机制极大概率会互相覆盖打架造成难以捉摸的绕路循环。',
      },
    ],
    references: [
      { label: 'Mihomo Official DNS respect-rules & nameserver-policy Reference', url: 'https://wiki.metacubex.one/config/dns/#respect-rules' },
      { label: 'MetaCubeX Rules Data Classification (cn / geolocation-!cn)', url: 'https://github.com/MetaCubeX/meta-rules-dat' },
    ],
    relatedSlugs: [
      'proxy-server-nameserver-and-dns-deadlock-fix',
      'dns-leak-testing-and-fallbacks-leakage-fix',
      'adguard-home-upstream-behind-mihomo-dns-loop',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'jilian'],
    diagramId: 'TK-SVG-26',
    updatedAt: '2026-12-10',
  },
  {
    id: 'TK-175',
    slug: 'edns-client-subnet-ecs-privacy-vs-cdn-speed',
    shelf: 'C5',
    title: 'EDNS Client Subnet (ECS) 是加速神器还是隐私漏洞？解析 CDN 精准调度与暴露真实 IP 网段的权衡',
    seoTitle: 'EDNS Client Subnet ECS隐私泄露风险：CDN加速调度与真IP网段暴露权衡',
    seoDescription: '深入分析RFC 7871 EDNS0 Client Subnet (ECS)在DNS解析链条中扮演的双刃剑角色——国内直连加速拿本地CDN vs 向外部加密DNS服务器附带/24真实客户端子网暴露物理所在城市区域的隐私博弈，附dig实测观察指令。',
    primaryKeyword: 'EDNS Client Subnet ECS隐私泄露风险',
    searchIntent: '隐私深度 / DNS 标准',
    lead: '明明自己为了绝对隐私连上了加密的 DoH、甚至还套上了远程代理，结果不知在哪一步却依然被远程 CDN 或加密 DNS 供应商准准猜到了你当前住在“中国某省某市甚至精确到哪家运营商小区”；反过来，有时候为了保护隐私干脆彻底关死任何地址传递功能，偏偏连国内百度云盘、高清爱奇艺甚至苹果系统下载更新都变慢跳去了跨省千公里之外！决定这一切拉锯战的幕后推手，就是那串隐藏在加密 DNS 查询包扩展字段里的小小参数：**`ECS (EDNS Client Subnet)`**。',
    principleSummary: '传统的公共 DNS 解析有个天然短板：权威 CDN 服务器通常只看“直接来敲门问路的那个公共 DNS 递归服务器自己在哪里”，而不知道背后真要下载电影的终端用户在哪个城市——于是上海用户去问香港某公共 DNS，结果返回给你一台香港或者偏远机房服务器让下载卡死！**ECS (RFC 7871)** 允许上游递归 DNS 解析器在替你向外层权威站点问路时，**主动截取带上你真实家庭公网 IP 前 24 位网段前缀（如 `113.108.55.0/24`）塞进扩展里告诉 CDN 权威**：既没暴露具体个人最后 8 位精准门牌号，又足以让 CDN 根据你所在精确省市运营商指派离你几公里近的极速下载服务器！代价很明显：你的大概真实城市位置与归属运营商就这样被顺手夹带送出去了。',
    sections: [
      {
        heading: '何时把 ECS 当加速宝贝，何时务必将其彻彻底底抹除保护隐私？',
        paragraphs: [
          '面对 ECS 不需要“全开”或者“全禁”的非黑即白教条，分清楚**国内直连加速场景**和**海外代理隐匿场景**即可瞬间把握完美尺规：',
          '**1. 针对国内极速直连与自用公共 DNS（强烈保留或自动受益于 ECS）**：像访问阿里、腾讯、各大国内视频和苹果国内 CDN（`alidns`、`dnspod` 等本来就处于你境内宽带下，且本身服务也要求拿到精确省市节点），打开正常真实子网支持或者配合使用标准本地境内合规解析服务器能够拿回**本省同城本网最高速节点**（不带 ECS 走远路公共节点往往错分到外省跨网绕路惨不忍睹！）。',
          '**2. 针对高度隐私保护、跨海代理与抗追踪业务（务必关闭/严格禁发本地 ECS）**：当你请求经过代理发给海外 `1.1.1.1`（Cloudflare 官方本身出名坚决彻底**默认剥离不传发真实 ECS** 保护用户隐私！）或者某些自定义加密 DoH 时，绝对禁止在请求报文里人工手动塞入你自己家庭真实宽带的中国公网 `/24` IP 段！否则你一边费尽心思套着美国静态住宅代理假装在洛杉矶，一边从 DNS 层却诚实地向人家网站权威服务器顺带附送了一行“此用户真实物理来源处于中国广州电信 `/24`”——直接彻底穿帮自曝地理位置！',
        ],
      },
      {
        heading: '用 `dig +subnet` 现场实测目标权威域名与解析服务器对 ECS 的响应变化',
        paragraphs: [
          '在日常运维调优中，如果怀疑某一个海外/国内公共 DNS 到底会不会老实帮你按照正确地域调度，或者想亲自测试对比加上模拟指定不同省份 `/24` 子网标签时 CDN 会吐出完全不同的服务器 IP，利用 `dig +subnet` 即可现场检验真相！',
        ],
        codeBlock: {
          lang: 'bash',
          title: '利用 dig +subnet 测试公共 DNS 与目标站点对 ECS 客户端子网的真实响应机制',
          code: `# 1. 强行禁用传递客户端子网 (+subnet=0.0.0.0/0)，对比常见大厂权威返回值：
dig +short +subnet=0.0.0.0/0 www.apple.com @8.8.8.8

# 2. 尝试模拟携带一个明确地理位置特征网段 (示例：美国加州网段 vs 国内网段对比)：
#    观察返回出来的 CDN 边缘节点 A 记录是否随 +subnet 变动而切换大洲
dig +short +subnet=8.8.8.0/24 www.apple.com @8.8.8.8

# 3. 验证 Cloudflare (1.1.1.1) 遵循绝对隐私立场：即便你硬传了 +subnet，其默认绝不向下游泄漏你真实客户端前缀`,
        },
      },
      {
        heading: '为什么现代纯海外代理最省心做法压根不需要折腾自己传 ECS（让节点落地自己解！）',
        paragraphs: [
          '千万别陷入自讨苦吃的误区！不少刚入门玩家看着配置文档里有配置手动填自己家宽 IP 到 `edns-client-subnet` 的选项，就热心地顺手把自己家的外网 IP 给写死到所有规则里——这简直在自毁长城！你想，当你通过香港节点甚至美国节点访问 YouTube 4K、Netflix 时，真正去把海量视频流拉下来传进你代理的，是**远在香港或美国的那台机场落地机器**！如果这时候你的本地 DNS 查询反而偏偏带着自己家里中国电信地址前缀传给 YouTube 权威解析，它极可能给你回一个跟香港机场机房绕大圈的奇怪低速路径；相反如果你开启了 **Fake-IP（把原始域名直接递给远方落地服务器本地原汁原味去现场解析！）**，落地机自己用当地同机房服务器在当地就近拿到最贴合它自己机房物理位置的高速视频 CDN IP，既 **100% 彻底零暴露你家真实宽带丝毫信息**，又能享受到极速完美的当地满带宽并发加载！',
        ],
      },
    ],
    troubleshooting: {
      symptom: '我在自建分流工具 (如 MosDNS) 配置了 ECS 想要提速国内网站，结果发现某些国内小众视频和下载站速度反而暴跌甚至不解析！',
      diagnosis: [
        '查一下是不是把**错误的或者被运营商限流的非本机外网 IP 段**死板硬编码写进了自建 DNS 的 ECS 插件参数里面（例如家里宽带重启光猫早换了新段动态公网 IP、甚至搬家换了联通宽带却还留着去年写的电信固定 `/24` ECS 标签），导致 CDN 天天把所有流量错投给异地跨网网关！',
        '另外检查是不是部分极其精简的小网站自托管域名权威服务器本身存在陈旧 Bug，根本无法正确兼容处理包含 `EDNS0 Client Subnet` 扩展选项的请求报文直接回复 `FORMERR` 格式报错丢包——对于纯本地自管或报错域应关闭附带 ECS 请求。',
      ],
    },
    riskAndRollback: {
      riskNote: '如果在配置加密海外访问或者利用多国代理切换测试区域流媒体解锁的环境下，不小心错误启用了把“本机当前家庭真实 IP 网段”自动写入并转发进海外 DNS 解析器的实验开关，不仅当场突破匿名防线泄露真宽带所属市级归属及 ISP 情报，还会造成区域版权内容直接判定中国大陆区报错失效！',
      rollbackSteps: [
        '在任何代理核心配置文件（Mihomo / sing-box / AdGuard Home）里面检查是否有人工硬填入过 `edns-client-subnet` 或静态 `client_subnet` IP：如无极其明确特定自建分流调试需求，将海外服务器规则下全部 `client_subnet` 彻底清零或注释撤除。',
        '针对国内高速访问需求：直接依赖国内本地直连 DNS 解析器（如阿里/腾讯加密 DoH，本身直接收到了你家里真实物理连线过来的源地址而自然享有最优局部 CDN 匹配！），根本不需要手动胡乱硬造虚假固定 ECS 前缀。',
      ],
    },
    faqs: [
      {
        q: 'Google Public DNS (`8.8.8.8`) 跟 Cloudflare (`1.1.1.1`) 在 ECS 问题上到底站在哪一边？',
        a: '它们俩代表了业内完全对立的两种经典理念：**Google `8.8.8.8` 支持部分 ECS 转发**（会将截断匿名化处理过的大致 `/24` 前缀转发给白名单 CDN 追求极致的下载速度）；而 **Cloudflare `1.1.1.1` 出于极其坚决的“零客户端网段隐私外泄”原则，默认完全剥离彻底禁用传输用户的 ECS 子网数据**（哪怕你主动传给它也会被抹干净，全权依托自身遍布全球数百家极近机房的 Anycast 就近直连去问取边缘结果）。当你的海外查询是经过代理隧道出站送给 `1.1.1.1` 时，它既贴着你选的机场机房，又绝不外泄一丝一毫网段，相当理想！',
      },
      {
        q: '我在路由器装的 `AdGuard Home` 有个“启用 EDNS Client Subnet”开关按钮，我该勾还是不勾？',
        a: '要看你的 AdGuard Home 是放在哪一级干啥用的！如果你把 AdGuard Home 跑在家中当唯一前置门面去直面连接国内本地阿里腾讯上游解析国内站点（且没套在机场节点里面），不勾或勾选让它把家里公网前端自动带入均可（通常不用手动写死一个易过期的静态公网 IP，除非你在代理内网后层且必须向国内分流 DNS 指明你家的真实运营商网段解决跨区漂移）；反之如果 AdGuard Home 上游直接连着海外代理隧道节点，**千万绝对不要勾选带上你真实中国国内网段送出海**！',
      },
    ],
    references: [
      { label: 'IETF RFC 7871: Client Subnet in DNS Queries (ECS)', url: 'https://datatracker.ietf.org/doc/html/rfc7871' },
      { label: 'Cloudflare 1.1.1.1 Privacy & ECS Policy Documentation', url: 'https://developers.cloudflare.com/1.1.1.1/privacy/public-dns-resolver/' },
    ],
    relatedSlugs: [
      'respect-rules-in-mihomo-dns-and-edns-client-subnet',
      'bgp-anycast-edge-ingress-and-latency-trap',
      'adguard-home-upstream-behind-mihomo-dns-loop',
    ],
    relatedBrands: ['huanqiuti', 'shanyue', 'shandianshu'],
    diagramId: 'TK-SVG-26',
    updatedAt: '2026-12-10',
  },
];
