(() => {
  const WECHAT_ID = "qishu_2";

  // ==================== LIVE BEIJING CLOCK ====================
  const clockEl = document.getElementById("live-clock");
  function updateClock() {
    if (!clockEl) return;
    try {
      const now = new Date();
      const fmt = new Intl.DateTimeFormat("zh-CN", {
        timeZone: "Asia/Shanghai",
        hour12: false,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
      }).format(now);
      clockEl.textContent = `CST ${fmt}`;
    } catch (_) {
      clockEl.textContent = "UTC+8";
    }
  }
  updateClock();
  setInterval(updateClock, 1000);

  // ==================== TOAST ====================
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 2200);
  }

  // ==================== COPY WECHAT ====================
  async function copyWechat() {
    let copied = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(WECHAT_ID);
        copied = true;
      }
    } catch (_) {
      copied = false;
    }
    if (!copied) {
      const ta = document.createElement("textarea");
      ta.value = WECHAT_ID;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        copied = document.execCommand("copy");
      } catch (_) {
        copied = false;
      }
      document.body.removeChild(ta);
    }
    showToast(copied ? `已复制微信号: ${WECHAT_ID}` : `微信号: ${WECHAT_ID}`);
  }

  document.querySelectorAll("[data-copy-wechat]").forEach((el) => {
    el.addEventListener("click", copyWechat);
  });

  // ==================== WORK LEDGER ACCORDION & FILTER ====================
  const workItems = Array.from(document.querySelectorAll(".work-item"));
  workItems.forEach((item) => {
    const trigger = item.querySelector(".work-trigger");
    if (!trigger) return;
    trigger.addEventListener("click", () => {
      const willOpen = !item.classList.contains("is-open");
      item.classList.toggle("is-open", willOpen);
      trigger.setAttribute("aria-expanded", willOpen ? "true" : "false");
      const toggleLabel = trigger.querySelector(".work-toggle");
      if (toggleLabel) toggleLabel.textContent = willOpen ? "收起 −" : "展开 +";
    });
  });

  const filterTabs = document.querySelectorAll("[data-filter]");
  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.filter;
      filterTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-pressed", active ? "true" : "false");
      });
      workItems.forEach((item) => {
        const cats = (item.dataset.category || "").split(" ");
        const show = target === "all" || cats.includes(target);
        item.classList.toggle("is-hidden", !show);
      });
    });
  });

  // ==================== BLUEPRINT PIPELINES ====================
  const PIPELINES = {
    health: {
      title: "Apple Health & Weather → Hermes → 微信晨报",
      meta: "OPEN SOURCE · REAL DEVICE VERIFIED",
      nodes: [
        { step: "01", name: "Apple Watch", desc: "自动采集昨日活动、心率与夜间睡眠数据" },
        { step: "02", name: "iOS Shortcuts", desc: "独立快捷指令定时打包健康与本地天气 JSON" },
        { step: "03", name: "iCloud Drive", desc: "个人设备间免公网暴露的授权同步通道" },
        { step: "04", name: "Mac Receiver", desc: "LaunchAgent 守护进程监听入库并交给 Hermes 分析" },
        { step: "05", name: "微信健康晨报", desc: "睡醒自动推送身体状态摘要与当日行动建议" }
      ],
      foot: [
        { k: "REPOSITORY", v: "github.com/782950051-hash/apple-health-ai-bridge" },
        { k: "RUNTIME", v: "macOS LaunchAgent + iOS Shortcuts" },
        { k: "CADENCE", v: "每日定时无人值守运行" }
      ]
    },
    agents: {
      title: "OpenClaw & Hermes 多智能体情报与内容闭环",
      meta: "24/7 AUTONOMOUS PIPELINE",
      nodes: [
        { step: "01", name: "全网情报抓取", desc: "7×24 监控国内外科技、电商与垂类公开信息源" },
        { step: "02", name: "记忆与会话隔离", desc: "攻克多 Agent 串线、状态漂移与长会话压缩恢复" },
        { step: "03", name: "飞书 / 微信网关", desc: "知识库自动写入 + 微信消息远程控制本机执行" },
        { step: "04", name: "结构化深度成稿", desc: "自动生成深度文章、小红书图文与审核校对" },
        { step: "05", name: "草稿箱 / 自动发布", desc: "推送公众号草稿箱或自动发布，人工仅做终审" }
      ],
      foot: [
        { k: "CORE STACK", v: "OpenClaw · Hermes · Codex · Custom Skills" },
        { k: "CHANNELS", v: "微信 · 飞书 · 小红书 · 微信公众号" },
        { k: "MODE", v: "准生产级多节点持续运行" }
      ]
    },
    commerce: {
      title: "闲鱼多店自动发货 & 企业 ERP 定制插件",
      meta: "COMMERCIAL · PRODUCTION",
      nodes: [
        { step: "01", name: "订单 / 单据触发", desc: "捕获闲鱼拍单消息或企业 ERP 内部单据变更" },
        { step: "02", name: "规则与成本校验", desc: "自动匹配发货资源、成本库核对与异常标红" },
        { step: "03", name: "自动发货 / 插件写入", desc: "秒级完成自动发货交付或写入企业业务汇总表" },
        { step: "04", name: "票据与日志归档", desc: "PDF 发票批处理核对、订单留痕与防重放校验" },
        { step: "05", name: "多店复制扩张", desc: "首店跑通后快速复制至第 2 家店铺并行运转" }
      ],
      foot: [
        { k: "DELIVERY", v: "xy-tools-hub + Enterprise ERP Plugin" },
        { k: "SCALE", v: "闲鱼 1 号店稳定运行 · 2 号店拓展中" },
        { k: "OUTCOME", v: "直接替代人工值守与重复财务报表操作" }
      ]
    }
  };

  const bpTabs = document.querySelectorAll("[data-pipeline]");
  const bpTitle = document.getElementById("bp-title");
  const bpMeta = document.getElementById("bp-meta");
  const bpTrack = document.getElementById("bp-track");
  const bpFoot = document.getElementById("bp-foot");

  function renderBlueprint(key) {
    const data = PIPELINES[key];
    if (!data || !bpTrack || !bpFoot) return;
    bpTitle.textContent = data.title;
    bpMeta.textContent = data.meta;
    bpTrack.innerHTML = data.nodes
      .map(
        (n) => `
        <div class="schematic-node">
          <div class="schematic-step">STEP ${n.step}</div>
          <div class="schematic-name">${n.name}</div>
          <div class="schematic-desc">${n.desc}</div>
        </div>`
      )
      .join("");
    bpFoot.innerHTML = data.foot
      .map(
        (f) => `
        <div>
          <span class="blueprint-foot-k">${f.k}</span>
          <span class="blueprint-foot-v">${f.v}</span>
        </div>`
      )
      .join("");
  }

  bpTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const key = tab.dataset.pipeline;
      bpTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", active ? "true" : "false");
      });
      renderBlueprint(key);
    });
  });

  renderBlueprint("health");

  // ==================== COMMAND PALETTE (CMD+K) ====================
  const backdrop = document.getElementById("palette-backdrop");
  const paletteInput = document.getElementById("palette-input");
  const paletteList = document.getElementById("palette-list");

  const PALETTE_ACTIONS = [
    {
      label: "复制微信号 qishu_2",
      hint: "WECHAT",
      keywords: "wechat 微信 联系 copy qishu",
      run: () => copyWechat()
    },
    {
      label: "打开 Apple Health AI Bridge (GitHub)",
      hint: "GITHUB ↗",
      keywords: "apple health weather hermes 开源 github 微信晨报",
      run: () => window.open("https://github.com/782950051-hash/apple-health-ai-bridge", "_blank", "noopener")
    },
    {
      label: "打开 xy-tools-hub 闲鱼工具仓库 (GitHub)",
      hint: "GITHUB ↗",
      keywords: "xianyu 闲鱼 自动发货 xy-tools-hub github",
      run: () => window.open("https://github.com/782950051-hash/xy-tools-hub", "_blank", "noopener")
    },
    {
      label: "访问 GitHub 主页 (782950051-hash)",
      hint: "GITHUB ↗",
      keywords: "github 源码 仓库",
      run: () => window.open("https://github.com/782950051-hash", "_blank", "noopener")
    },
    {
      label: "跳转到 01 作品矩阵",
      hint: "#projects",
      keywords: "projects 作品 erp 三角洲 小程序",
      run: () => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })
    },
    {
      label: "跳转到 02 系统架构蓝图",
      hint: "#architecture",
      keywords: "architecture 架构 管线 openclaw hermes",
      run: () => document.getElementById("architecture")?.scrollIntoView({ behavior: "smooth" })
    },
    {
      label: "跳转到 03 极客实验室",
      hint: "#lab",
      keywords: "lab 实验 esp32 hiveos gate homekit ffmpeg",
      run: () => document.getElementById("lab")?.scrollIntoView({ behavior: "smooth" })
    },
    {
      label: "跳转到 04 联系与小程序码",
      hint: "#contact",
      keywords: "contact 联系 二维码 小程序",
      run: () => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
    }
  ];

  let filteredActions = PALETTE_ACTIONS.slice();
  let selectedIndex = 0;

  function renderPalette() {
    if (!paletteList) return;
    if (!filteredActions.length) {
      paletteList.innerHTML = `<div class="palette-item"><span>无匹配指令</span><span class="palette-item-hint">ESC</span></div>`;
      return;
    }
    paletteList.innerHTML = filteredActions
      .map(
        (act, idx) => `
        <button type="button" class="palette-item ${idx === selectedIndex ? "is-selected" : ""}" data-palette-idx="${idx}">
          <span>${act.label}</span>
          <span class="palette-item-hint">${act.hint}</span>
        </button>`
      )
      .join("");

    paletteList.querySelectorAll("[data-palette-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.paletteIdx);
        executePaletteAction(idx);
      });
    });
  }

  function openPalette() {
    if (!backdrop || !paletteInput) return;
    backdrop.classList.add("is-open");
    backdrop.setAttribute("aria-hidden", "false");
    paletteInput.value = "";
    filteredActions = PALETTE_ACTIONS.slice();
    selectedIndex = 0;
    renderPalette();
    paletteInput.focus();
  }

  function closePalette() {
    if (!backdrop) return;
    backdrop.classList.remove("is-open");
    backdrop.setAttribute("aria-hidden", "true");
  }

  function executePaletteAction(idx) {
    const act = filteredActions[idx];
    closePalette();
    if (act) act.run();
  }

  document.querySelectorAll("[data-open-palette]").forEach((btn) => {
    btn.addEventListener("click", openPalette);
  });

  if (backdrop) {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closePalette();
    });
  }

  if (paletteInput) {
    paletteInput.addEventListener("input", () => {
      const q = paletteInput.value.trim().toLowerCase();
      filteredActions = PALETTE_ACTIONS.filter(
        (a) => a.label.toLowerCase().includes(q) || a.keywords.toLowerCase().includes(q)
      );
      selectedIndex = 0;
      renderPalette();
    });
  }

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (backdrop?.classList.contains("is-open")) closePalette();
      else openPalette();
      return;
    }

    if (!backdrop?.classList.contains("is-open")) return;

    if (e.key === "Escape") {
      e.preventDefault();
      closePalette();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (filteredActions.length) {
        selectedIndex = (selectedIndex + 1) % filteredActions.length;
        renderPalette();
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (filteredActions.length) {
        selectedIndex = (selectedIndex - 1 + filteredActions.length) % filteredActions.length;
        renderPalette();
      }
    } else if (e.key === "Enter") {
      e.preventDefault();
      executePaletteAction(selectedIndex);
    }
  });
})();
