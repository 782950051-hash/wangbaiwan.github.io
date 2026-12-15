import fs from "node:fs";
import path from "node:path";
import {
  SITE,
  NAV_ITEMS,
  PROJECTS,
  LAB_ITEMS,
  STACK_GROUPS,
  TIMELINE,
  SERVICES
} from "./site.data.mjs";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname));

function writePage(relPath, html) {
  const fullPath = path.join(ROOT, relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, html, "utf8");
}

function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderLayout({
  title,
  description,
  canonicalPath,
  activeNav,
  bodyClass = "",
  pageHue = "",
  content
}) {
  const fullTitle = title === SITE.fullTitle ? title : `${title} — ${SITE.fullTitle}`;
  const canonical = `${SITE.url}${canonicalPath}`;
  const hueStyle = pageHue ? ` style="--page-hue: ${pageHue};"` : "";

  const navLinksHtml = NAV_ITEMS.map((item) => {
    const isCurrent = item.id === activeNav;
    return `<a href="${item.href}"${isCurrent ? ' class="is-current" aria-current="page"' : ""}>${item.label}</a>`;
  }).join("\n        ");

  const mobileLinksHtml = NAV_ITEMS.map((item, idx) => {
    const isCurrent = item.id === activeNav;
    return `<a href="${item.href}" class="mobile-nav-link${isCurrent ? " is-current" : ""}">
          <span class="mobile-nav-idx">0${idx + 1}</span>
          <span>${item.label}</span>
        </a>`;
  }).join("\n        ");

  return `<!DOCTYPE html>
<html lang="zh-CN" data-theme="aurora"${hueStyle}>
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(fullTitle)}</title>
  <meta name="description" content="${escapeHtml(description)}" />
  <meta name="theme-color" content="#090b0e" />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="${escapeHtml(canonical)}" />
  <meta property="og:title" content="${escapeHtml(fullTitle)}" />
  <meta property="og:description" content="${escapeHtml(description)}" />
  <link rel="canonical" href="${escapeHtml(canonical)}" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&amp;family=Noto+Sans+SC:wght@400;500;600;700&amp;family=Space+Grotesk:wght@500;600;700&amp;display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="/styles.css" />
</head>
<body${bodyClass ? ` class="${bodyClass}"` : ""}>
  <a class="skip-link" href="#main">跳至正文内容</a>

  <header class="site-header">
    <div class="wrap header-inner">
      <a class="brand" href="/" aria-label="${SITE.fullTitle}首页">
        <span class="brand-dot" aria-hidden="true"></span>
        <span>${SITE.domain}</span>
      </a>

      <nav class="nav-links" aria-label="主导航">
        ${navLinksHtml}
      </nav>

      <div class="header-right">
        <span id="live-clock" class="live-clock" aria-label="当前北京时间">CST --:--:--</span>
        <button class="cmd-trigger" type="button" data-open-palette aria-label="打开快捷指令面板">
          <span class="cmd-label">指令台</span>
          <kbd>⌘K</kbd>
        </button>
        <button id="menu-toggle" class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-menu" aria-label="打开导航菜单">
          菜单
        </button>
      </div>
    </div>
  </header>

  <div id="mobile-menu" class="mobile-menu" aria-hidden="true">
    <div class="wrap mobile-menu-inner">
      <div class="mobile-menu-top">
        <span class="mono" style="font-size:12px;color:var(--dim);">NAVIGATION // ${SITE.domain.toUpperCase()}</span>
        <button id="menu-close" class="menu-toggle" type="button" aria-label="关闭导航菜单">关闭 ✕</button>
      </div>
      <nav class="mobile-nav-list" aria-label="移动端导航">
        ${mobileLinksHtml}
      </nav>
      <div class="mobile-menu-foot">
        <button class="action-primary" type="button" data-copy-wechat>复制微信号 ${SITE.wechat}</button>
        <a class="action-link" href="${SITE.github}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
      </div>
    </div>
  </div>

  <main id="main">
${content}
  </main>

  <footer class="site-footer">
    <div class="wrap footer-inner">
      <div>© ${SITE.year} ${SITE.name}${SITE.studio} · ${SITE.domain}</div>
      <div class="footer-links">
        <a href="/work/">作品</a>
        <a href="/lab/">实验室</a>
        <a href="/about/">关于</a>
        <a href="/contact/">合作</a>
        <a href="${SITE.github}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
        <button type="button" data-open-palette>⌘K 指令台</button>
      </div>
    </div>
  </footer>

  <div id="palette-backdrop" class="palette-backdrop" aria-hidden="true">
    <div class="palette-dialog" role="dialog" aria-modal="true" aria-label="极客快捷指令台">
      <div class="palette-input-wrap">
        <span class="palette-prompt">&gt;</span>
        <input id="palette-input" class="palette-input" type="text" placeholder="搜索项目、跳转页面、复制微信号..." autocomplete="off" />
        <span class="palette-esc">ESC</span>
      </div>
      <div id="palette-list" class="palette-list"></div>
    </div>
  </div>

  <div id="toast" class="toast" role="status" aria-live="polite"></div>
  <script src="/app.js"></script>
</body>
</html>
`;
}

function renderHomePage() {
  const featured = PROJECTS.filter((p) => p.featured);

  const featuredHtml = featured
    .map(
      (p) => `
        <a class="feature-card" href="/work/${p.slug}/" style="--hue: ${p.hue}">
          <div class="feature-card-top">
            <span class="feature-num">${p.num}</span>
            <span class="feature-status">${escapeHtml(p.status)}</span>
          </div>
          <h3 class="feature-title">${escapeHtml(p.title)}</h3>
          <p class="feature-desc">${escapeHtml(p.shortDesc)}</p>
          <div class="feature-enter">
            <span>${escapeHtml(p.previewHint)}</span>
            <span class="feature-arrow" aria-hidden="true">→</span>
          </div>
          <div class="feature-stack">${p.stack.slice(0, 3).map((s) => `<span>${escapeHtml(s)}</span>`).join("")}</div>
        </a>`
    )
    .join("");

  const content = `
    <section class="hero">
      <div class="aurora" aria-hidden="true"><span></span><span></span><span></span></div>
      <div class="wrap">
        <div class="hero-meta-bar">
          <span>SOLO ENGINEER / BEIJING / EST. 2025</span>
          <span>ACTIVE SYSTEMS: <strong class="hero-meta-accent">10+</strong></span>
        </div>

        <h1 class="hero-display">
          <span class="hero-display-line">
            <span class="hero-name">${SITE.name}</span>
            <span class="hero-studio-tag">/ ${SITE.studio}</span>
          </span>
        </h1>

        <p class="hero-statement">
          把业务流程做成能<em>持续运行</em>的系统。
        </p>

        <div class="hero-lower">
          <div>
            <p class="hero-copy">
              不画 PPT，不做概念演示。从个人效率、商业自动化到企业内部流程，用代码和 AI 交付 7×24 真正跑在生产环境里的系统。
            </p>
            <div class="hero-actions">
              <a class="action-primary" href="/work/">探索全部作品 →</a>
              <a class="action-secondary" href="/contact/">联系与合作</a>
              <button class="action-link" type="button" data-open-palette>按 ⌘K 呼出指令台</button>
            </div>
          </div>

          <aside class="hero-stats" aria-label="核心运行指标与直达入口">
            <a class="hero-stat" href="/work/">
              <div class="hero-stat-val">06</div>
              <div class="hero-stat-meta">
                <span class="hero-stat-label">完整交付项目</span>
                <span class="hero-stat-go" aria-hidden="true">→</span>
              </div>
            </a>
            <a class="hero-stat" href="/work/xianyu/">
              <div class="hero-stat-val">2 Stores</div>
              <div class="hero-stat-meta">
                <span class="hero-stat-label">闲鱼自动发货矩阵</span>
                <span class="hero-stat-go" aria-hidden="true">→</span>
              </div>
            </a>
            <a class="hero-stat" href="/work/agents/">
              <div class="hero-stat-val">24/7</div>
              <div class="hero-stat-meta">
                <span class="hero-stat-label">本地多智能体常驻运行</span>
                <span class="hero-stat-go" aria-hidden="true">→</span>
              </div>
            </a>
          </aside>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <div class="section-header-inline">
          <div>
            <div class="section-index"><span>01</span>FEATURED WORK</div>
            <h2 class="section-title">精选代表作</h2>
          </div>
          <a class="section-more" href="/work/">查看全部 06 个项目 →</a>
        </div>

        <div class="featured-grid">
          ${featuredHtml}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <div class="section-header-inline">
          <div>
            <div class="section-index"><span>02</span>EXPLORE</div>
            <h2 class="section-title">站点目录</h2>
          </div>
        </div>

        <div class="portal-grid">
          <a class="portal-item" href="/work/" style="--hue:#2ee6c5">
            <span class="portal-idx">01</span>
            <h3>作品集</h3>
            <p>6 个真实生产项目，各自独立页面拆解架构与交付成果。</p>
            <span class="portal-go">进入 /work →</span>
          </a>
          <a class="portal-item" href="/lab/" style="--hue:#5b8cff">
            <span class="portal-idx">02</span>
            <h3>极客实验室</h3>
            <p>ESP32-S3、小智桌面代理、Hive OS、HomeKit 等 8 项硬核实验。</p>
            <span class="portal-go">进入 /lab →</span>
          </a>
          <a class="portal-item" href="/about/" style="--hue:#ff5fa2">
            <span class="portal-idx">03</span>
            <h3>关于王百万</h3>
            <p>工程信条、全栈工具链与 2025–2026 关键项目里程碑。</p>
            <span class="portal-go">进入 /about →</span>
          </a>
          <a class="portal-item" href="/contact/" style="--hue:#ffb224">
            <span class="portal-idx">04</span>
            <h3>合作与联系</h3>
            <p>ERP 插件定制、AI 自动化落地、顾问合作与微信小程序扫码。</p>
            <span class="portal-go">进入 /contact →</span>
          </a>
        </div>
      </div>
    </section>

    <section class="section cta-band">
      <div class="wrap cta-band-inner">
        <div>
          <div class="section-index"><span>03</span>NEXT STEP</div>
          <h2 class="cta-band-title">有想法、有业务断点，或者想聊聊自动化？</h2>
        </div>
        <div class="cta-band-actions">
          <a class="action-primary" href="/contact/">查看合作方式 →</a>
          <button class="action-secondary" type="button" data-copy-wechat>复制微信 ${SITE.wechat}</button>
        </div>
      </div>
    </section>
  `;

  return renderLayout({
    title: SITE.fullTitle,
    description:
      "王百万瞎机霸搞工作室 — 独立全栈极客与 AI 自动化架构师。交付 Apple Health AI Bridge、闲鱼多店自动发货、OpenClaw/Hermes 多智能体系统、企业 ERP 定制插件与硬件对比小程序。",
    canonicalPath: "/",
    activeNav: "home",
    content
  });
}

function renderWorkIndexPage() {
  const cardsHtml = PROJECTS.map(
    (p) => `
        <a class="work-card" href="/work/${p.slug}/" data-category="${p.category.join(" ")}" style="--hue: ${p.hue}">
          <div class="work-card-head">
            <span class="work-card-num">${p.num}</span>
            <span class="work-card-status">${escapeHtml(p.status)}</span>
          </div>
          <h2 class="work-card-title">${escapeHtml(p.title)}</h2>
          <p class="work-card-desc">${escapeHtml(p.shortDesc)}</p>
          <div class="work-card-flow">${p.pipeline
            .slice(0, 4)
            .map((n) => escapeHtml(n.name))
            .join(" <span>→</span> ")}</div>
          <div class="work-card-foot">
            <span class="work-card-go">${escapeHtml(p.previewHint)} →</span>
            <span class="work-card-cat">${escapeHtml(p.categoryLabel)}</span>
          </div>
        </a>`
  ).join("");

  const content = `
    <section class="page-hero">
      <div class="aurora aurora-sub" aria-hidden="true"><span></span><span></span><span></span><span></span></div>
      <div class="wrap">
        <div class="breadcrumb"><a href="/">首页</a> <span>/</span> <span>作品集</span></div>
        <h1 class="page-title">真实跑在生产环境里的作品集</h1>
        <p class="page-lead">每个项目都有独立详情页，完整拆解问题背景、工程方案、5 步系统架构与交付结果。</p>

        <div class="filter-tabs" role="group" aria-label="按类别筛选作品">
          <button class="filter-tab is-active" type="button" data-filter="all" aria-pressed="true">全部 06</button>
          <button class="filter-tab" type="button" data-filter="agent" aria-pressed="false">AI 与智能体</button>
          <button class="filter-tab" type="button" data-filter="commerce" aria-pressed="false">商业自动化</button>
          <button class="filter-tab" type="button" data-filter="enterprise" aria-pressed="false">企业与顾问</button>
          <button class="filter-tab" type="button" data-filter="hardware" aria-pressed="false">硬件生态</button>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <div class="work-cards-grid">
          ${cardsHtml}
        </div>
      </div>
    </section>
  `;

  return renderLayout({
    title: "作品集",
    description: "王百万瞎机霸搞工作室 6 大核心交付作品：Apple Health AI Bridge、闲鱼自动发货双店矩阵、OpenClaw/Hermes 多智能体、企业 ERP 插件、三角洲护航俱乐部 AI 指导与硬件对比小程序。",
    canonicalPath: "/work/",
    activeNav: "work",
    content
  });
}

function renderProjectDetailPage(project, index) {
  const prev = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(index + 1) % PROJECTS.length];

  const metricsHtml = project.metrics
    .map(
      (m) => `
          <div class="detail-metric">
            <div class="detail-metric-k">${escapeHtml(m.label)}</div>
            <div class="detail-metric-v">${escapeHtml(m.value)}</div>
            <div class="detail-metric-note">${escapeHtml(m.note)}</div>
          </div>`
    )
    .join("");

  const pipelineHtml = project.pipeline
    .map(
      (n) => `
          <div class="schematic-node">
            <div class="schematic-step">STEP ${n.step}</div>
            <div class="schematic-name">${escapeHtml(n.name)}</div>
            <div class="schematic-desc">${escapeHtml(n.desc)}</div>
          </div>`
    )
    .join("");

  const highlightsHtml = project.highlights
    .map(
      (h, i) => `
          <li class="highlight-item">
            <span class="highlight-idx">0${i + 1}</span>
            <span>${escapeHtml(h)}</span>
          </li>`
    )
    .join("");

  const qrBlock = project.hasQr
    ? `
    <section class="section">
      <div class="wrap detail-qr-box">
        <img class="qr-img" src="/miniprogram-qr.png" alt="硬件对比助手微信小程序码" width="128" height="128" />
        <div>
          <div class="section-index"><span>SCAN</span>LIVE MINIPROGRAM</div>
          <h2 class="detail-qr-title">微信扫码，直接体验线上版本</h2>
          <p class="detail-qr-desc">无需下载安装，打开微信扫一扫即可对比显卡、CPU 与内存条核心参数。</p>
        </div>
      </div>
    </section>`
    : "";

  const content = `
    <section class="page-hero detail-hero" style="--hue: ${project.hue}">
      <div class="aurora aurora-detail" aria-hidden="true"><span></span><span></span></div>
      <div class="wrap">
        <div class="breadcrumb">
          <a href="/">首页</a> <span>/</span> <a href="/work/">作品集</a> <span>/</span> <span>${project.num}</span>
        </div>

        <div class="detail-eyebrow">
          <span>PROJECT ${project.num}</span>
          <span>·</span>
          <span>${escapeHtml(project.status)}</span>
          <span>·</span>
          <span>${escapeHtml(project.categoryLabel)}</span>
        </div>

        <h1 class="page-title">${escapeHtml(project.title)}</h1>
        <p class="page-lead">${escapeHtml(project.shortDesc)}</p>

        <div class="detail-actions">
          ${
            project.repo
              ? `<a class="action-primary" href="${project.repo}" target="_blank" rel="noopener noreferrer">访问 GitHub 仓库 ↗</a>`
              : `<a class="action-primary" href="/contact/">咨询同类方案定制 →</a>`
          }
          <a class="action-secondary" href="/work/">← 返回作品集</a>
        </div>

        <div class="detail-meta-strip">
          <div><span class="meta-k">ROLE</span><span class="meta-v">${escapeHtml(project.role)}</span></div>
          <div><span class="meta-k">RUNTIME</span><span class="meta-v">${escapeHtml(project.runtime)}</span></div>
          <div><span class="meta-k">STACK</span><span class="meta-v">${project.stack.map(escapeHtml).join(" · ")}</span></div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <div class="detail-metrics-grid">
          ${metricsHtml}
        </div>

        <div class="detail-story-grid">
          <div>
            <div class="section-index"><span>01</span>PROBLEM</div>
            <h2 class="detail-subhead">要解决什么问题</h2>
            <p class="detail-paragraph">${escapeHtml(project.problem)}</p>
          </div>
          <div>
            <div class="section-index"><span>02</span>SOLUTION</div>
            <h2 class="detail-subhead">我的工程方案</h2>
            <p class="detail-paragraph">${escapeHtml(project.solution)}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <div class="section-header-inline">
          <div>
            <div class="section-index"><span>03</span>SYSTEM ARCHITECTURE</div>
            <h2 class="section-title">系统运转链路</h2>
          </div>
        </div>

        <div class="schematic-track">
          ${pipelineHtml}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <div class="section-header-inline">
          <div>
            <div class="section-index"><span>04</span>ENGINEERING NOTES</div>
            <h2 class="section-title">关键工程细节</h2>
          </div>
        </div>

        <ul class="highlight-list">
          ${highlightsHtml}
        </ul>
      </div>
    </section>
    ${qrBlock}
    <section class="section pager-section">
      <div class="wrap pager-grid">
        <a class="pager-link" href="/work/${prev.slug}/" style="--hue: ${prev.hue}">
          <span class="pager-dir">← 上一个项目</span>
          <span class="pager-name">${prev.num} · ${escapeHtml(prev.title)}</span>
        </a>
        <a class="pager-link pager-next" href="/work/${next.slug}/" style="--hue: ${next.hue}">
          <span class="pager-dir">下一个项目 →</span>
          <span class="pager-name">${next.num} · ${escapeHtml(next.title)}</span>
        </a>
      </div>
    </section>
  `;

  return renderLayout({
    title: project.title,
    description: `${project.title} — ${project.shortDesc}`,
    canonicalPath: `/work/${project.slug}/`,
    activeNav: "work",
    pageHue: project.hue,
    content
  });
}

function renderLabPage() {
  const labHtml = LAB_ITEMS.map(
    (item) => `
          <article class="lab-card" data-category="${item.cat}" style="--hue: ${item.hue}">
            <div class="lab-card-top">
              <span class="lab-name">${escapeHtml(item.slug)}</span>
              <span class="lab-domain">${escapeHtml(item.domain)}</span>
            </div>
            <p class="lab-summary">${escapeHtml(item.summary)}</p>
          </article>`
  ).join("");

  const content = `
    <section class="page-hero">
      <div class="aurora aurora-sub" aria-hidden="true"><span></span><span></span><span></span><span></span></div>
      <div class="wrap">
        <div class="breadcrumb"><a href="/">首页</a> <span>/</span> <span>极客实验室</span></div>
        <h1 class="page-title">极客实验室与底层折腾记录</h1>
        <p class="page-lead">主线产品之外，在嵌入式硬件、桌面代理、算力监控、音视频编码与量化脚本上的持续开坑。</p>

        <div class="filter-tabs" role="group" aria-label="按实验领域筛选">
          <button class="filter-tab is-active" type="button" data-filter="all" aria-pressed="true">全部 08</button>
          <button class="filter-tab" type="button" data-filter="ai" aria-pressed="false">AI 与代理</button>
          <button class="filter-tab" type="button" data-filter="hardware" aria-pressed="false">硬件与物联网</button>
          <button class="filter-tab" type="button" data-filter="infra" aria-pressed="false">底层与运维</button>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <div class="lab-cards-grid">
          ${labHtml}
        </div>
      </div>
    </section>
  `;

  return renderLayout({
    title: "极客实验室",
    description: "王百万极客实验室：小智 AI 桌面控制、ESP32-S3 嵌入式助手、Hive OS 监控、Gate 新币模拟交易、FFmpeg 编码管线与 HomeKit 空调桥接。",
    canonicalPath: "/lab/",
    activeNav: "lab",
    content
  });
}

function renderAboutPage() {
  const stackHtml = STACK_GROUPS.map(
    (g) => `
          <div class="stack-group" style="--hue: ${g.hue}">
            <h3 class="stack-group-title">${escapeHtml(g.title)}</h3>
            <ul class="stack-list">
              ${g.items.map((it) => `<li>${escapeHtml(it)}</li>`).join("")}
            </ul>
          </div>`
  ).join("");

  const timelineHtml = TIMELINE.map(
    (t) => `
          <div class="timeline-row" style="--hue: ${t.hue}">
            <div class="timeline-date">${escapeHtml(t.date)}</div>
            <div class="timeline-body">
              <h3>${escapeHtml(t.title)}</h3>
              <p>${escapeHtml(t.desc)}</p>
            </div>
          </div>`
  ).join("");

  const content = `
    <section class="page-hero">
      <div class="aurora aurora-sub" aria-hidden="true"><span></span><span></span><span></span><span></span></div>
      <div class="wrap">
        <div class="breadcrumb"><a href="/">首页</a> <span>/</span> <span>关于</span></div>
        <h1 class="page-title">野生技术流，一个人就是一整个技术团队</h1>
        <p class="page-lead">我是王百万。不混圈子、不画 PPT，只相信把代码、AI 和硬件拧成真实可用的自动化系统。</p>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <div class="section-header-inline">
          <div>
            <div class="section-index"><span>01</span>OPERATING PROTOCOL</div>
            <h2 class="section-title">我是怎么干活的</h2>
          </div>
        </div>

        <div class="principles-grid">
          <div class="principle-block" style="--hue:#2ee6c5">
            <span class="principle-num">01</span>
            <h3>交付优先，不做 Demo 摆设</h3>
            <p>先搭稳工程骨架，再补齐异常处理与数据闭环，只关心系统能不能 7×24 稳定运行并产生真实回报。</p>
          </div>
          <div class="principle-block" style="--hue:#5b8cff">
            <span class="principle-num">02</span>
            <h3>自动化杠杆，消灭重复劳动</h3>
            <p>凡是重复超过两次的流程，都值得写成脚本、ERP 插件或 Agent 流水线，绝不让人肉反复点鼠标。</p>
          </div>
          <div class="principle-block" style="--hue:#ff5fa2">
            <span class="principle-num">03</span>
            <h3>一个人覆盖完整执行链路</h3>
            <p>把需求拆解、全栈研发、运维部署与商业变现收拢在同一套执行半径里，决策快、落地狠。</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <div class="section-header-inline">
          <div>
            <div class="section-index"><span>02</span>TOOLING &amp; STACK</div>
            <h2 class="section-title">日常主力工具链</h2>
          </div>
        </div>

        <div class="stack-grid">
          ${stackHtml}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <div class="section-header-inline">
          <div>
            <div class="section-index"><span>03</span>MILESTONES</div>
            <h2 class="section-title">2026 关键推进记录</h2>
          </div>
        </div>

        <div class="timeline-list">
          ${timelineHtml}
        </div>
      </div>
    </section>
  `;

  return renderLayout({
    title: "关于王百万",
    description: "认识王百万与瞎机霸搞工作室：工程信条、全栈与 AI 自动化工具链以及 2026 关键项目里程碑。",
    canonicalPath: "/about/",
    activeNav: "about",
    content
  });
}

function renderContactPage() {
  const servicesHtml = SERVICES.map(
    (s) => `
          <div class="service-card" style="--hue: ${s.hue}">
            <span class="service-num">${s.num}</span>
            <h3>${escapeHtml(s.title)}</h3>
            <p>${escapeHtml(s.desc)}</p>
          </div>`
  ).join("");

  const content = `
    <section class="page-hero">
      <div class="aurora aurora-sub" aria-hidden="true"><span></span><span></span><span></span><span></span></div>
      <div class="wrap">
        <div class="breadcrumb"><a href="/">首页</a> <span>/</span> <span>合作与联系</span></div>
        <h1 class="page-title">如果你需要真正能跑起来的系统，直接来聊</h1>
        <p class="page-lead">不卖焦虑，不卖概念课。只接能用代码、插件或 AI 自动化直接解决业务问题的实战合作。</p>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <div class="section-header-inline">
          <div>
            <div class="section-index"><span>01</span>SERVICES</div>
            <h2 class="section-title">可承接的合作方向</h2>
          </div>
        </div>

        <div class="services-grid">
          ${servicesHtml}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap contact-split">
        <div class="contact-main">
          <div class="section-index"><span>02</span>DIRECT CHANNEL</div>
          <div class="wechat-label">WECHAT / 点击直接复制</div>
          <button class="wechat-trigger" type="button" data-copy-wechat aria-label="点击复制微信号 ${SITE.wechat}">
            <span>${SITE.wechat}</span>
            <span class="wechat-copy-hint">[复制]</span>
          </button>
          <p class="wechat-sub">添加微信时请备注来意（例如：ERP 插件定制 / AI 自动化工作流 / 团队顾问交流）。</p>
          <div class="contact-links">
            <a class="action-secondary" href="${SITE.github}" target="_blank" rel="noopener noreferrer">访问 GitHub (${SITE.githubHandle}) ↗</a>
            <a class="action-link" href="/work/">先看已交付案例 →</a>
          </div>
        </div>

        <div class="contact-qr">
          <img class="qr-img" src="/miniprogram-qr.png" alt="硬件对比助手微信小程序码" width="136" height="136" />
          <div>
            <div class="wechat-label">MINIPROGRAM</div>
            <h3 class="qr-title">硬件对比助手 · 微信小程序</h3>
            <p class="qr-desc">微信扫码直接打开，支持显卡 / CPU / 内存条参数一键对比避坑。</p>
          </div>
        </div>
      </div>
    </section>
  `;

  return renderLayout({
    title: "合作与联系",
    description: "联系王百万（微信 qishu_2）：企业 ERP 插件定制、AI Agent 自动化落地、电商自动发货系统与团队 AI 实战顾问。",
    canonicalPath: "/contact/",
    activeNav: "contact",
    content
  });
}

function render404Page() {
  const content = `
    <section class="page-hero not-found">
      <div class="aurora aurora-sub" aria-hidden="true"><span></span><span></span><span></span><span></span></div>
      <div class="wrap">
        <div class="not-found-code mono">ERR 404 // ROUTE_NOT_FOUND</div>
        <h1 class="page-title">zsh: no such route on ${SITE.domain}</h1>
        <p class="page-lead">你访问的页面不存在或已经迁移。可以用下方按钮返回，或按 ⌘K 呼出指令台直接跳转。</p>
        <div class="hero-actions">
          <a class="action-primary" href="/">返回首页 →</a>
          <a class="action-secondary" href="/work/">浏览作品集</a>
          <button class="action-link" type="button" data-open-palette>按 ⌘K 搜索页面</button>
        </div>
      </div>
    </section>
  `;

  return renderLayout({
    title: "404 · 页面未找到",
    description: "页面未找到 — 王百万瞎机霸搞工作室",
    canonicalPath: "/404.html",
    activeNav: "",
    content
  });
}

// Generate all pages
writePage("index.html", renderHomePage());
writePage("work/index.html", renderWorkIndexPage());
PROJECTS.forEach((proj, idx) => {
  writePage(`work/${proj.slug}/index.html`, renderProjectDetailPage(proj, idx));
});
writePage("lab/index.html", renderLabPage());
writePage("about/index.html", renderAboutPage());
writePage("contact/index.html", renderContactPage());
writePage("404.html", render404Page());

console.log(`Generated ${6 + PROJECTS.length} pages successfully.`);
