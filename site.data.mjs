export const SITE = {
  domain: "wangbaiwan.xyz",
  url: "https://wangbaiwan.xyz",
  name: "王百万",
  studio: "瞎机霸搞工作室",
  fullTitle: "王百万 · 瞎机霸搞工作室",
  tagline: "把业务流程做成能持续运行的系统。",
  wechat: "qishu_2",
  github: "https://github.com/782950051-hash",
  githubHandle: "782950051-hash",
  year: "2026"
};

export const NAV_ITEMS = [
  { id: "home", label: "首页", href: "/" },
  { id: "work", label: "作品", href: "/work/" },
  { id: "lab", label: "实验室", href: "/lab/" },
  { id: "about", label: "关于", href: "/about/" },
  { id: "contact", label: "合作", href: "/contact/" }
];

export const PROJECTS = [
  {
    slug: "health-bridge",
    num: "01",
    title: "Apple Health AI Bridge",
    shortDesc: "把 Apple Watch 睡眠、心率与本地天气自动汇成每天早上的微信健康晨报。",
    status: "开源 · 每日真机运行",
    previewHint: "看 5 步本地采集链路与 GitHub 源码",
    category: ["agent", "hardware"],
    categoryLabel: "AI 与智能体 / 硬件生态",
    hue: "#2ee6c5",
    featured: true,
    role: "独立设计 & 开源作者",
    runtime: "iOS Shortcuts + macOS LaunchAgent",
    repo: "https://github.com/782950051-hash/apple-health-ai-bridge",
    repoLabel: "782950051-hash/apple-health-ai-bridge",
    stack: ["Apple Shortcuts", "iCloud Drive", "Node.js", "Hermes Agent", "WeChat"],
    problem:
      "Apple Watch 每天记录了大量心率、活动与睡眠数据，但这些数据躺在苹果健康 App 里几乎没人每天翻看，更不会结合当天的气温和天气变化主动提醒你注意什么。",
    solution:
      "写了一套零公网暴露的端到端桥接方案：iPhone 上用独立快捷指令定时打包昨日健康与当日天气 JSON 写入 iCloud Drive；家里 24 小时开机的 Mac mini 后台守护进程自动监听新文件并交给 Hermes Agent 综合分析，每天睡醒自动推送一条结构化的微信健康晨报。",
    metrics: [
      { label: "真机验证", value: "v3.3.1", note: "iPhone 快捷指令真机跑通" },
      { label: "数据隐私", value: "100% 本地", note: "仅经个人 iCloud 与本机 Mac" },
      { label: "运行频率", value: "每日晨报", note: "睡醒自动推送微信提醒" }
    ],
    pipeline: [
      { step: "01", name: "Apple Watch", desc: "全天采集活动消耗、静息心率与夜间睡眠阶段数据" },
      { step: "02", name: "iOS Shortcuts", desc: "健康与天气两条独立快捷指令自动导出标准 JSON" },
      { step: "03", name: "iCloud Drive", desc: "依托苹果生态免公网穿透，安全同步到本机目录" },
      { step: "04", name: "Mac Receiver", desc: "LaunchAgent 守护进程校验入库并触发 Hermes 分析" },
      { step: "05", name: "微信健康晨报", desc: "综合睡眠质量与天气变化，生成可执行建议直推微信" }
    ],
    highlights: [
      "拆分为健康主指令 + B1 核心子指令 + 独立天气指令，规避 iOS 快捷指令长任务超时问题。",
      "附带完整安装文档、合成测试样例与 AI 自动安装提示词，开箱可复现。",
      "已在 GitHub 完整开源，持续迭代排障与稳定性。"
    ]
  },
  {
    slug: "xianyu",
    num: "02",
    title: "闲鱼自动发货与多店矩阵",
    shortDesc: "解决夜间漏单与人工盯盘，实现拍单秒级自动发货与工具交付。",
    status: "1 号店跑通 · 2 号店扩张中",
    previewHint: "看自动发货闭环与多店复制架构",
    category: ["commerce"],
    categoryLabel: "商业自动化",
    hue: "#ffb224",
    featured: true,
    role: "系统架构 & 业务操盘",
    runtime: "7×24 自动化节点 · 多店矩阵",
    repo: "https://github.com/782950051-hash/xy-tools-hub",
    repoLabel: "782950051-hash/xy-tools-hub",
    stack: ["Auto-Delivery", "Multi-Store Ops", "Web Hub", "Workflow Automation"],
    problem:
      "闲鱼虚拟与工具类商品的成交高度依赖响应速度，半夜或忙的时候漏回复就会丢单；同时单店天花板明显，靠人工盯盘根本没法横向复制多店。",
    solution:
      "搭建了一套全自动订单触发、规则校验、自动发货与工具交付页中枢（xy-tools-hub）。买家拍下后秒级完成发货和指引交付，首家店铺稳定跑通现金流后，正在把整套自动化流水线复制到第二家店铺。",
    metrics: [
      { label: "当前规模", value: "2 家店铺", note: "1 号店稳定跑通 · 2 号店扩张中" },
      { label: "值守模式", value: "7×24 自动", note: "夜间与无人值守照常成交交付" },
      { label: "交付体系", value: "独立中枢", note: "配套 xy-tools-hub 工具展示与交付" }
    ],
    pipeline: [
      { step: "01", name: "订单捕获", desc: "实时监听闲鱼买家拍单与关键咨询触发事件" },
      { step: "02", name: "规则匹配", desc: "按商品 SKU 自动核对规格、库存与防重复规则" },
      { step: "03", name: "秒级发货", desc: "自动发送对应交付链接、卡密或使用引导" },
      { step: "04", name: "工具中枢", desc: "通过 xy-tools-hub 承载商品说明与自助获取体验" },
      { step: "05", name: "矩阵复制", desc: "抽象标准化配置模板，快速复制到第二家店铺运行" }
    ],
    highlights: [
      "真正跑通「写代码 → 自动化运营 → 持续产生真实收入」的商业闭环。",
      "把人工客服与发卡动作压缩到接近零，精力集中在选品与扩店上。",
      "配套工具页持续更新维护，支持快速上线新商品线。"
    ]
  },
  {
    slug: "agents",
    num: "03",
    title: "OpenClaw & Hermes 多智能体中枢",
    shortDesc: "解决多 Agent 串线与失忆，打通飞书、微信控主机与自动内容流水线。",
    status: "Mac mini 24/7 常驻运行",
    previewHint: "看记忆隔离架构与 4 平台联动流程",
    category: ["agent"],
    categoryLabel: "AI 与智能体",
    hue: "#5b8cff",
    featured: true,
    role: "架构设计与工程落地",
    runtime: "Mac mini 24/7 Local Node",
    repo: "",
    repoLabel: "私有生产集群",
    stack: ["OpenClaw", "Hermes", "Codex", "Lark Wiki", "WeChat Gateway"],
    problem:
      "市面上大多数多智能体只是跑一次就散架的玩具 Demo：一到真实长周期任务就会出现记忆污染、会话串线、状态漂移，或者上下文爆掉直接中断。",
    solution:
      "从 0 到 1 在本机 Mac mini 上搭建了准生产级 OpenClaw & Hermes 多智能体自治系统，专门解决了记忆隔离、会话路由、长会话压缩恢复与运维验收看板问题，并接入飞书知识库、微信远程控制本机、全网情报抓取和小红书/公众号自动成稿流水线。",
    metrics: [
      { label: "运行架构", value: "Multi-Agent", note: "角色隔离、状态可恢复、可验收" },
      { label: "打通渠道", value: "4 大平台", note: "微信 · 飞书 · 小红书 · 公众号" },
      { label: "人工介入", value: "仅终审", note: "情报抓取到成稿推送草稿箱全自动" }
    ],
    pipeline: [
      { step: "01", name: "全网情报抓取", desc: "7×24 监控国内外科技、电商与垂类公开动态" },
      { step: "02", name: "记忆与会话隔离", desc: "按任务域隔离上下文，杜绝多 Agent 串线与状态漂移" },
      { step: "03", name: "飞书 / 微信网关", desc: "自动沉淀飞书知识库，支持微信直接发指令控本机" },
      { step: "04", name: "自动化深度成稿", desc: "结合结构化模板自动撰写深度文章与小红书图文" },
      { step: "05", name: "草稿箱 / 发布", desc: "自动写入公众号草稿箱或小红书发布链路，人工一键确认" }
    ],
    highlights: [
      "攻克长会话高 Token 中断恢复、发布素材晚到恢复、模型白名单切换等真实运维坑。",
      "出门在外只需在微信里发一句指令，就能让家里的 Mac mini 自动查状态、跑任务并回传结果。",
      "一套中枢同时支撑健康晨报、内容流水线和算力监控多个业务。"
    ]
  },
  {
    slug: "erp",
    num: "04",
    title: "企业 ERP 定制插件与财务自动化",
    shortDesc: "补齐标准 ERP 业务断点，自动完成成本匹配标红与大批量 PDF 发票核对。",
    status: "已交付企业日常使用",
    previewHint: "看企业业务流拆解与插件交付细节",
    category: ["enterprise"],
    categoryLabel: "企业定制交付",
    hue: "#ff5fa2",
    featured: false,
    role: "独立开发与企业交付",
    runtime: "企业生产环境已上线",
    repo: "",
    repoLabel: "企业内部定制项目",
    stack: ["ERP Plugin", "Python", "WPS / Excel", "PDF Automation"],
    problem:
      "标准商业 ERP 软件很难贴合每家企业的真实细碎流程：财务和仓管每天要把大量成本库、多月库存表和 PDF 发票反复导入导出、人工核对标红，耗时极长且容易出错。",
    solution:
      "直接切入企业真实单据和表格流，独立定制开发 ERP 功能插件补齐系统断点；同时配套交付成本库自动匹配标红、多表库存归并汇总与 Windows PDF 发票批量清理合并工具，把原本几小时的人工核对压缩到几秒钟。",
    metrics: [
      { label: "交付状态", value: "已上线", note: "真实企业团队日常使用中" },
      { label: "覆盖环节", value: "3 大场景", note: "ERP 插件 · 成本库存表 · PDF 票据" },
      { label: "核心收益", value: "降本提效", note: "直接替代高重复人工表格核对" }
    ],
    pipeline: [
      { step: "01", name: "业务流拆解", desc: "梳理企业 ERP 断点与财务/仓管高频重复操作" },
      { step: "02", name: "ERP 插件开发", desc: "按真实单据结构扩展功能，无缝嵌入现有工作流" },
      { step: "03", name: "成本库自动匹配", desc: "跨表核对商品成本、自动识别差异并高亮标红" },
      { step: "04", name: "PDF 票据批处理", desc: "自动提取、核对、清理与合并大批量发票文件" },
      { step: "05", name: "归档与交付", desc: "输出标准汇总报表与一键可执行工具，团队零门槛上手" }
    ],
    highlights: [
      "不推翻企业原有 ERP 系统，用轻量化插件和自动化工具精准解决最痛的效率瓶颈。",
      "兼顾 WPS / Excel 兼容性与 Windows 办公环境，一线业务人员直接点一下就能跑。",
      "支持按企业实际账套和表格格式快速二次定制。"
    ]
  },
  {
    slug: "delta-force",
    num: "05",
    title: "三角洲护航俱乐部 · AI 落地指导",
    shortDesc: "针对高频接待与宣发痛点，帮垂类游戏俱乐部跑通一线可用的 AI 工作流。",
    status: "已完成团队实战带教",
    previewHint: "看业务诊断方法与团队落地步骤",
    category: ["agent", "enterprise"],
    categoryLabel: "AI 实战顾问",
    hue: "#b6f03c",
    featured: false,
    role: "AI 应用落地顾问",
    runtime: "团队实战交付",
    repo: "",
    repoLabel: "垂直行业顾问案例",
    stack: ["AI Consulting", "Workflow Design", "Prompt Engineering", "Team Enablement"],
    problem:
      "垂直游戏护航俱乐部节奏极快、客单与接待高频并发，团队知道 AI 很火，但市面上泛泛而谈的 AI 课程根本落不到实际接待、派单、宣发和日常运营里。",
    solution:
      "下沉到三角洲护航俱乐部的真实日常业务，把模糊的「想用 AI」拆解成具体的接待话术提效、内容宣发流水线和内部协作工具链，手把手指导团队跑通并固化成每天用得上的工作流。",
    metrics: [
      { label: "服务对象", value: "垂类俱乐部", note: "三角洲护航业务一线团队" },
      { label: "交付方式", value: "实战指导", note: "拒绝空泛理论，直接跑通业务流" },
      { label: "落地目标", value: "全员可用", note: "非技术运营人员也能日常复用" }
    ],
    pipeline: [
      { step: "01", name: "业务诊断", desc: "拆解俱乐部获客、接待、派单与内容宣发全链路" },
      { step: "02", name: "场景筛选", desc: "锁定投入产出比最高、能立刻见效的 AI 切入点" },
      { step: "03", name: "工具与提示词设计", desc: "按游戏黑话与业务规则定制专属工具与工作流" },
      { step: "04", name: "团队实操带教", desc: "现场演示与手把手陪跑，确保一线成员真正上手" },
      { step: "05", name: "持续复盘优化", desc: "根据实际转化与响应反馈微调自动化策略" }
    ],
    highlights: [
      "从一线业务结果出发，而不是为了用 AI 而强行堆砌复杂技术。",
      "把技术极客的工程能力翻译成垂直行业团队一听就懂、拿来就用的提效武器。",
      "同样的方法论可复用到电商团队、内容工作室与各类垂直服务业。"
    ]
  },
  {
    slug: "hardware-app",
    num: "06",
    title: "硬件对比助手微信小程序",
    shortDesc: "让装机玩家在微信里随手对比显卡、CPU 与内存条核心参数，快速避坑。",
    status: "微信生态已上架",
    previewHint: "看产品设计与微信扫码直达体验",
    category: ["hardware", "commerce"],
    categoryLabel: "硬件生态 / 独立产品",
    hue: "#ff7a45",
    featured: false,
    role: "独立产品 & 全栈开发",
    runtime: "微信小程序线上运行",
    repo: "",
    repoLabel: "微信扫码即用",
    hasQr: true,
    stack: ["WeChat MiniProgram", "PC Hardware DB", "UI Design", "Solo Shipped"],
    problem:
      "普通玩家装机时面对几十款显卡、CPU 和内存条的命名套路和核心参数，查评测太耗时、问奸商容易被坑，缺少一个随手掏出微信就能直观对比的工具。",
    solution:
      "独立完成产品设计、硬件参数整理与微信小程序开发上架。打开微信就能选择任意显卡、CPU 或内存条进行核心规格与性能横向对比，用最干净的数据帮装机玩家少踩坑。",
    metrics: [
      { label: "上线状态", value: "已上架", note: "微信生态直接扫码打开" },
      { label: "覆盖品类", value: "3 大核心件", note: "显卡 · CPU · 内存条" },
      { label: "开发模式", value: "1 人全包", note: "需求、设计、数据、开发、提审" }
    ],
    pipeline: [
      { step: "01", name: "硬件参数梳理", desc: "整理主流显卡、CPU、内存条核心架构与关键指标" },
      { step: "02", name: "对比模型设计", desc: "统一维度对齐，让不同代际产品一眼看出差距" },
      { step: "03", name: "小程序研发", desc: "轻量化原生交互，秒开即选、零冗余广告" },
      { step: "04", name: "审核上架", desc: "完成微信小程序合规提审与正式发布" },
      { step: "05", name: "持续更新", desc: "随新品发布持续补充硬件型号数据库" }
    ],
    highlights: [
      "不依赖下载 App，装机讨论或线下配机时掏出微信扫码即可对比。",
      "界面干净克制，直接服务于快速做硬件决策。",
      "页内可直接微信扫码体验真实线上版本。"
    ]
  }
];

export const LAB_ITEMS = [
  {
    slug: "desktop-ai-bridge",
    domain: "COMPUTER USE",
    cat: "ai",
    hue: "#2ee6c5",
    summary: "小智 AI 与电脑控制桥接：结合桌面截图、OCR 识别与本地代理，用自然语言直接驱动本地电脑操作。"
  },
  {
    slug: "esp32-s3-assistant",
    domain: "EMBEDDED / IOT",
    cat: "hardware",
    hue: "#ffb224",
    summary: "ESP32-S3 嵌入式 AI 语音助手功能重设计，探索低功耗端侧硬件与语音主动关怀交互。"
  },
  {
    slug: "hiveos-monitor",
    domain: "INFRA / OPS",
    cat: "infra",
    hue: "#5b8cff",
    summary: "macOS LaunchAgent 后台守护进程与微信指令联动，出门在外发一句「算力」即可查询 Hive OS 集群实时状态。"
  },
  {
    slug: "gate-paper-trader",
    domain: "QUANT / SCRIPT",
    cat: "infra",
    hue: "#ff5fa2",
    summary: "Gate 新币行情监听与自动化模拟交易守护程序，持续验证事件驱动量化策略。"
  },
  {
    slug: "media-codec-pipeline",
    domain: "FFMPEG / CODEC",
    cat: "infra",
    hue: "#b6f03c",
    summary: "FFmpeg 底层视频批处理管线，涵盖批量剪除黑屏、YUV 色彩通道与 H.264 编码参数精细控制。"
  },
  {
    slug: "homekit-ac-bridge",
    domain: "SMART HOME",
    cat: "hardware",
    hue: "#ff7a45",
    summary: "将传统美的空调桥接接入 Apple 家庭（HomeKit），打通 Siri 语音与自动化温控场景。"
  },
  {
    slug: "isolated-shop-browser",
    domain: "BROWSER / NET",
    cat: "infra",
    hue: "#2ee6c5",
    summary: "面向电商运营的专用网络隔离与环境检测浏览器工具，保障多店铺网络环境稳定安全。"
  },
  {
    slug: "wechat-codex-remote",
    domain: "REMOTE OPS",
    cat: "ai",
    hue: "#5b8cff",
    summary: "微信直连本机 Codex / Hermes 网关，手机发消息即可远程派发代码任务、查看进度并控制 Mac 主机。"
  }
];

export const STACK_GROUPS = [
  {
    title: "AI & Multi-Agent",
    hue: "#2ee6c5",
    items: ["OpenClaw", "Hermes Agent", "Codex CLI", "MCP Protocol", "Custom Skills", "OCR & Computer Use"]
  },
  {
    title: "全栈与自动化开发",
    hue: "#5b8cff",
    items: ["Python", "Node.js / JS", "Shell / Zsh", "微信小程序", "ERP 定制插件", "WPS / PDF 自动化"]
  },
  {
    title: "硬件与系统底层",
    hue: "#ffb224",
    items: ["macOS LaunchAgents", "Apple Shortcuts", "ESP32-S3", "Apple HomeKit", "Hive OS", "FFmpeg / H.264"]
  },
  {
    title: "商业与交付闭环",
    hue: "#ff5fa2",
    items: ["闲鱼自动发货矩阵", "飞书知识库集成", "微信机器人网关", "小红书 / 公众号流水线", "垂直行业 AI 顾问"]
  }
];

export const TIMELINE = [
  {
    date: "2026 Q4",
    hue: "#ffb224",
    title: "闲鱼自动发货跑通并扩张第 2 家店 · 开源 Apple Health AI Bridge",
    desc: "跑通 7×24 自动发货工具中枢 xy-tools-hub；将 Apple Watch + 天气到微信晨报的完整方案在 GitHub 开源。"
  },
  {
    date: "2026 Q3",
    hue: "#ff5fa2",
    title: "企业 ERP 插件交付 · 三角洲护航俱乐部 AI 落地 · 桌面 AI 桥接",
    desc: "深入企业交付 ERP 插件与成本/发票自动化工具；辅导游戏护航俱乐部落地 AI 工作流；折腾小智 AI 桌面控制与 ESP32-S3。"
  },
  {
    date: "2026 Q2",
    hue: "#5b8cff",
    title: "Hermes 网关、微信远程控主机与视频底层管线",
    desc: "打通微信直连 Codex / Hermes 远程操控主机；实现美的空调接入 HomeKit、抖店隔离浏览器与 FFmpeg 批处理。"
  },
  {
    date: "2026 Q1",
    hue: "#2ee6c5",
    title: "创立「王百万瞎机霸搞工作室」· 上架硬件对比小程序",
    desc: "从 0 到 1 搭建 OpenClaw 多智能体自治系统与内容流水线，独立上线硬件对比助手微信小程序与初代官网。"
  }
];

export const SERVICES = [
  {
    num: "01",
    hue: "#ff5fa2",
    title: "企业 ERP 插件与内部效率工具定制",
    desc: "不推翻现有系统，针对企业最耗人力的 ERP 断点、财务成本核对、库存汇总与 PDF 票据处理定制轻量插件与自动化脚本。"
  },
  {
    num: "02",
    hue: "#2ee6c5",
    title: "AI Agent 与个人/团队自动化流水线",
    desc: "搭建真正稳定跑在本地或服务器上的多智能体工作流，打通微信、飞书知识库、定时情报抓取与内容自动生产。"
  },
  {
    num: "03",
    hue: "#ffb224",
    title: "电商自动发货与多店运营工具",
    desc: "围绕闲鱼自动发货、数字商品交付中枢、选品与运营辅助工具提供实战落地方案，用代码替代人工盯盘。"
  },
  {
    num: "04",
    hue: "#b6f03c",
    title: "垂直行业团队 AI 应用实战顾问",
    desc: "像服务三角洲护航俱乐部一样，下沉拆解你的真实业务环节，帮团队建立拿来就能提效的 AI 工具与操作规范。"
  }
];
