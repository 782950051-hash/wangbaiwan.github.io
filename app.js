(() => {
  const WECHAT_ID = "qishu_2";

  // ==================== LIVE BEIJING CLOCK ====================
  const clockEl = document.getElementById("live-clock");
  function updateClock() {
    if (!clockEl) return;
    try {
      const fmt = new Intl.DateTimeFormat("zh-CN", {
        timeZone: "Asia/Shanghai",
        hour12: false,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
      }).format(new Date());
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

  // ==================== MOBILE MENU ====================
  const menuToggle = document.getElementById("menu-toggle");
  const menuClose = document.getElementById("menu-close");
  const mobileMenu = document.getElementById("mobile-menu");

  function setMenuOpen(open) {
    if (!mobileMenu) return;
    mobileMenu.classList.toggle("is-open", open);
    mobileMenu.setAttribute("aria-hidden", open ? "false" : "true");
    if (menuToggle) menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.style.overflow = open ? "hidden" : "";
  }

  if (menuToggle) menuToggle.addEventListener("click", () => setMenuOpen(true));
  if (menuClose) menuClose.addEventListener("click", () => setMenuOpen(false));
  if (mobileMenu) {
    mobileMenu.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => setMenuOpen(false));
    });
  }

  // ==================== GENERIC CATEGORY FILTER (/work & /lab) ====================
  const filterTabs = document.querySelectorAll("[data-filter]");
  const filterTargets = document.querySelectorAll("[data-category]");

  if (filterTabs.length && filterTargets.length) {
    filterTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const target = tab.dataset.filter;
        filterTabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-pressed", active ? "true" : "false");
        });
        filterTargets.forEach((item) => {
          const cats = (item.dataset.category || "").split(" ");
          const show = target === "all" || cats.includes(target);
          item.classList.toggle("is-hidden", !show);
        });
      });
    });
  }

  // ==================== GLOBAL COMMAND PALETTE (CMD+K) ====================
  const backdrop = document.getElementById("palette-backdrop");
  const paletteInput = document.getElementById("palette-input");
  const paletteList = document.getElementById("palette-list");

  const go = (href) => {
    window.location.href = href;
  };

  const PALETTE_ACTIONS = [
    { label: "首页 · 王百万瞎机霸搞工作室", hint: "/", keywords: "home 首页 index", run: () => go("/") },
    { label: "作品集 · 全部 6 个生产级项目", hint: "/work/", keywords: "work projects 作品", run: () => go("/work/") },
    { label: "01 · Apple Health AI Bridge", hint: "/work/health-bridge/", keywords: "apple health weather hermes 晨报 开源", run: () => go("/work/health-bridge/") },
    { label: "02 · 闲鱼自动发货与多店矩阵", hint: "/work/xianyu/", keywords: "xianyu 闲鱼 自动发货 店铺 xy-tools-hub", run: () => go("/work/xianyu/") },
    { label: "03 · OpenClaw & Hermes 多智能体中枢", hint: "/work/agents/", keywords: "openclaw hermes agent 多智能体 飞书 公众号 小红书", run: () => go("/work/agents/") },
    { label: "04 · 企业 ERP 定制插件与财务自动化", hint: "/work/erp/", keywords: "erp 企业 插件 成本 发票 pdf", run: () => go("/work/erp/") },
    { label: "05 · 三角洲护航俱乐部 AI 应用指导", hint: "/work/delta-force/", keywords: "delta 三角洲 护航 俱乐部 顾问 ai", run: () => go("/work/delta-force/") },
    { label: "06 · 硬件对比助手微信小程序", hint: "/work/hardware-app/", keywords: "hardware 硬件 显卡 cpu 内存 小程序", run: () => go("/work/hardware-app/") },
    { label: "极客实验室 · 8 项底层折腾记录", hint: "/lab/", keywords: "lab 实验 esp32 hiveos gate homekit ffmpeg", run: () => go("/lab/") },
    { label: "关于王百万 · 信条、工具链与里程碑", hint: "/about/", keywords: "about 关于 个人 经历 工具栈", run: () => go("/about/") },
    { label: "合作与联系 · 微信 & 小程序码", hint: "/contact/", keywords: "contact 合作 联系 微信 二维码", run: () => go("/contact/") },
    { label: "复制微信号 qishu_2", hint: "WECHAT", keywords: "copy wechat 微信 qishu", run: () => copyWechat() },
    { label: "访问 GitHub 主页 (782950051-hash)", hint: "GITHUB ↗", keywords: "github 源码 仓库", run: () => window.open("https://github.com/782950051-hash", "_blank", "noopener") }
  ];

  let filteredActions = PALETTE_ACTIONS.slice();
  let selectedIndex = 0;

  function renderPalette() {
    if (!paletteList) return;
    if (!filteredActions.length) {
      paletteList.innerHTML = `<div class="palette-item"><span>无匹配结果</span><span class="palette-item-hint">ESC</span></div>`;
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
      btn.addEventListener("click", () => executePaletteAction(Number(btn.dataset.paletteIdx)));
    });
  }

  function openPalette() {
    if (!backdrop || !paletteInput) return;
    setMenuOpen(false);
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

    if (e.key === "Escape") {
      if (backdrop?.classList.contains("is-open")) {
        e.preventDefault();
        closePalette();
        return;
      }
      if (mobileMenu?.classList.contains("is-open")) {
        e.preventDefault();
        setMenuOpen(false);
        return;
      }
    }

    if (!backdrop?.classList.contains("is-open")) return;

    if (e.key === "ArrowDown") {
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
