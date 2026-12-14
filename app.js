(() => {
  const WECHAT_ID = "qishu_2";

  // ==================== TOAST ====================
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 2400);
  }

  // ==================== COPY WECHAT ====================
  async function copyWechat(triggerBtn) {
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

    if (copied) {
      showToast(`已复制微信号: ${WECHAT_ID}`);
      if (triggerBtn) {
        const orig = triggerBtn.dataset.origLabel || triggerBtn.textContent;
        triggerBtn.dataset.origLabel = orig;
        triggerBtn.textContent = "已复制 qishu_2";
        setTimeout(() => {
          triggerBtn.textContent = orig;
        }, 1800);
      }
    } else {
      showToast(`请手动复制微信号: ${WECHAT_ID}`);
    }
  }

  document.querySelectorAll("[data-copy-wechat]").forEach((btn) => {
    btn.addEventListener("click", () => copyWechat(btn));
  });

  // ==================== OPTIONAL BGM TOGGLE ====================
  const bgmBtn = document.getElementById("bgm-toggle");
  const bgmAudio = document.getElementById("bgm-audio");
  if (bgmBtn && bgmAudio) {
    bgmBtn.addEventListener("click", async () => {
      if (bgmAudio.paused) {
        try {
          await bgmAudio.play();
          bgmBtn.classList.add("is-active");
          bgmBtn.setAttribute("aria-pressed", "true");
          bgmBtn.querySelector(".bgm-state").textContent = "ON";
          showToast("BGM 已开启");
        } catch (_) {
          showToast("音频加载受限，请稍后再试");
        }
      } else {
        bgmAudio.pause();
        bgmBtn.classList.remove("is-active");
        bgmBtn.setAttribute("aria-pressed", "false");
        bgmBtn.querySelector(".bgm-state").textContent = "OFF";
        showToast("BGM 已静音");
      }
    });
  }

  // ==================== PROJECT CATEGORY FILTER ====================
  const filterBtns = document.querySelectorAll("[data-filter]");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.filter;
      filterBtns.forEach((b) => {
        b.classList.toggle("is-active", b === btn);
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
      projectCards.forEach((card) => {
        const cats = (card.dataset.category || "").split(" ");
        const show = target === "all" || cats.includes(target);
        card.classList.toggle("is-hidden", !show);
      });
    });
  });

  // ==================== INTERACTIVE ARCHITECTURE PIPELINES ====================
  const PIPELINES = {
    health: {
      title: "Apple Health & Weather -> Hermes -> 微信晨报",
      meta: "OPEN SOURCE · REAL DEVICE VERIFIED",
      nodes: [
        { step: "01 / INPUT", name: "Apple Watch", detail: "自动采集昨日活动、心率与夜间睡眠数据" },
        { step: "02 / TRIGGER", name: "iOS Shortcuts", detail: "独立快捷指令定时打包健康与本地天气 JSON" },
        { step: "03 / SYNC", name: "iCloud Drive", detail: "个人设备间免公网暴露的安全文件同步" },
        { step: "04 / PROCESS", name: "Mac Receiver", detail: "LaunchAgent 守护进程监听入库并交给 Hermes 分析" },
        { step: "05 / DELIVER", name: "微信健康晨报", detail: "睡醒自动推送身体状态摘要与当日注意事项" }
      ],
      specs: [
        { k: "REPO", v: "782950051-hash/apple-health-ai-bridge" },
        { k: "RUNTIME", v: "macOS LaunchAgent + iOS Shortcuts" },
        { k: "STATUS", v: "LIVE · 每日定时自动投递" }
      ]
    },
    agents: {
      title: "OpenClaw & Hermes 多智能体自治与内容闭环",
      meta: "24/7 AUTONOMOUS PIPELINE",
      nodes: [
        { step: "01 / INGEST", name: "全网情报抓取", detail: "7×24 监控国内外科技、电商与垂类公开信息源" },
        { step: "02 / ALIGN", name: "多 Agent 记忆隔离", detail: "解决会话串线、状态漂移与长上下文压缩恢复" },
        { step: "03 / ROUTE", name: "网关调度中枢", detail: "飞书知识库写入 + 微信指令远程控制本机执行" },
        { step: "04 / CREATE", name: "自动化深度成稿", detail: "按结构化模板生成文章、小红书图文与审核校对" },
        { step: "05 / PUBLISH", name: "草稿箱 / 自动发布", detail: "推送公众号草稿箱或自动发布，人工仅做终审" }
      ],
      specs: [
        { k: "CORE", v: "OpenClaw + Hermes + Custom Skills" },
        { k: "CHANNELS", v: "微信 · 飞书 · 小红书 · 微信公众号" },
        { k: "STATUS", v: "PRODUCTION · 持续迭代运行" }
      ]
    },
    commerce: {
      title: "闲鱼自动发货矩阵 & 企业 ERP 自动化插件",
      meta: "COMMERCIAL · REAL REVENUE",
      nodes: [
        { step: "01 / EVENT", name: "订单 / 业务触发", detail: "捕获闲鱼拍单消息或企业 ERP 内部单据变更" },
        { step: "02 / RULE", name: "规则与成本校验", detail: "自动匹配商品卡密、成本库核对与异常标红" },
        { step: "03 / EXEC", name: "自动发货 / 插件写入", detail: "秒级完成虚拟/工具发货或写入企业汇总表" },
        { step: "04 / AUDIT", name: "票据与日志归档", detail: "PDF 发票批量清理、订单留痕与防重放校验" },
        { step: "05 / SCALE", name: "多店复制扩张", detail: "首店跑通后快速复制到第 2 家店铺并行运转" }
      ],
      specs: [
        { k: "DEPLOY", v: "xy-tools-hub + Enterprise ERP Plugin" },
        { k: "SCALE", v: "闲鱼 1 号店稳定运行 · 2 号店搭建中" },
        { k: "VALUE", v: "直接替代人工值守与重复财务表格操作" }
      ]
    }
  };

  const archTabs = document.querySelectorAll("[data-pipeline]");
  const archTitle = document.getElementById("arch-title");
  const archMeta = document.getElementById("arch-meta");
  const archNodes = document.getElementById("arch-nodes");
  const archSpecs = document.getElementById("arch-specs");

  function renderPipeline(key) {
    const data = PIPELINES[key];
    if (!data || !archNodes || !archSpecs) return;
    archTitle.textContent = data.title;
    archMeta.textContent = data.meta;
    archNodes.innerHTML = data.nodes
      .map(
        (n) => `
        <div class="pipe-node">
          <span class="pipe-step">${n.step}</span>
          <div class="pipe-name">${n.name}</div>
          <div class="pipe-detail">${n.detail}</div>
        </div>`
      )
      .join("");
    archSpecs.innerHTML = data.specs
      .map(
        (s) => `
        <div>
          <span class="spec-k">${s.k}</span>
          <span class="spec-v">${s.v}</span>
        </div>`
      )
      .join("");
  }

  archTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const key = tab.dataset.pipeline;
      archTabs.forEach((t) => {
        t.classList.toggle("is-active", t === tab);
        t.setAttribute("aria-selected", t === tab ? "true" : "false");
      });
      renderPipeline(key);
    });
  });

  renderPipeline("health");

  // ==================== INTERACTIVE GEEK TERMINAL ====================
  const termBody = document.getElementById("terminal-body");
  const termForm = document.getElementById("terminal-form");
  const termInput = document.getElementById("terminal-input");

  const COMMANDS = {
    help: () => [
      `<span class="term-key">可用命令:</span>`,
      `  <span class="term-ok">whoami</span>       查看王百万极客档案`,
      `  <span class="term-ok">ls projects</span>  列出已上线与商业交付项目`,
      `  <span class="term-ok">cat stack</span>    查看全栈工具链与运行环境`,
      `  <span class="term-ok">status</span>       查看自动化节点在线状态`,
      `  <span class="term-ok">wechat</span>       显示并一键复制微信号 (${WECHAT_ID})`,
      `  <span class="term-ok">clear</span>        清空终端输出`
    ],
    whoami: () => [
      `<span class="term-key">USER</span>      王百万 (王百万瞎机霸搞工作室)`,
      `<span class="term-key">ROLE</span>      独立全栈极客 / AI 自动化架构师`,
      `<span class="term-key">HOST</span>      Mac mini · 24/7 Local Agent Node`,
      `<span class="term-key">FOCUS</span>     Multi-Agent · ERP 插件 · 闲鱼自动发货 · 硬件工具`,
      `<span class="term-key">GITHUB</span>    github.com/782950051-hash`,
      `<span class="term-key">MOTTO</span>     "不画 PPT，只交付跑在生产环境里的代码。"`
    ],
    "ls projects": () => [
      `<span class="term-ok">[OPEN]</span>  apple-health-ai-bridge   Apple Watch + 天气 -> Hermes 微信晨报`,
      `<span class="term-warn">[LIVE]</span>  xy-tools-hub             闲鱼自动发货系统 (第 2 家店扩张中)`,
      `<span class="term-ok">[PROD]</span>  openclaw-hermes-bus      多智能体自治 / 飞书知识库 / 内容流水线`,
      `<span class="term-ok">[B2B]</span>   enterprise-erp-plugin    企业 ERP 定制插件 & 成本/发票自动化`,
      `<span class="term-ok">[ADV]</span>   delta-force-ai-ops       三角洲护航俱乐部 AI 应用落地指导`,
      `<span class="term-ok">[APP]</span>   hardware-compare-wxapp   显卡/CPU/内存一键对比微信小程序`
    ],
    "cat stack": () => [
      `<span class="term-key">AGENTS</span>    OpenClaw, Hermes, Codex, MCP, Custom Skills`,
      `<span class="term-key">CODE</span>      Python, Node.js, TypeScript, Shell, Apple Shortcuts`,
      `<span class="term-key">SYSTEMS</span>   macOS LaunchAgents, ERP Plugins, WeChat MiniProgram`,
      `<span class="term-key">HARDWARE</span>  ESP32-S3, Apple HomeKit, Hive OS, FFmpeg YUV/H.264`
    ],
    status: () => [
      `<span class="term-ok">●</span> apple-health-upload.daemon     <span class="term-ok">ACTIVE</span>`,
      `<span class="term-ok">●</span> xianyu-auto-delivery-node      <span class="term-warn">SCALING (2 STORES)</span>`,
      `<span class="term-ok">●</span> hermes-wechat-gateway          <span class="term-ok">ACTIVE</span>`,
      `<span class="term-ok">●</span> hive-os-monitor.agent          <span class="term-ok">ACTIVE</span>`,
      `<span class="term-ok">●</span> wangbaiwan.xyz (GitHub Pages)  <span class="term-ok">200 OK</span>`
    ],
    wechat: () => {
      copyWechat();
      return [
        `<span class="term-ok">WeChat ID:</span> <span class="term-cmd">${WECHAT_ID}</span> <span class="term-dim">(已尝试复制到剪贴板)</span>`,
        `<span class="term-dim">合作方向：企业 ERP 插件 / AI 自动化落地 / 顾问咨询</span>`
      ];
    }
  };

  function appendLines(lines) {
    if (!termBody) return;
    lines.forEach((html) => {
      const div = document.createElement("div");
      div.className = "term-line";
      div.innerHTML = html;
      termBody.appendChild(div);
    });
    termBody.scrollTop = termBody.scrollHeight;
  }

  function runCommand(rawCmd) {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === "clear") {
      if (termBody) termBody.innerHTML = "";
      return;
    }

    appendLines([
      `<span class="term-prompt">wangbaiwan@lab ~ %</span> <span class="term-cmd">${escapeHtml(rawCmd.trim())}</span>`
    ]);

    const aliasMap = {
      ls: "ls projects",
      projects: "ls projects",
      stack: "cat stack",
      contact: "wechat",
      uptime: "status"
    };
    const resolved = COMMANDS[cmd] ? cmd : aliasMap[cmd];
    if (resolved && COMMANDS[resolved]) {
      appendLines(COMMANDS[resolved]());
    } else {
      appendLines([
        `<span class="term-warn">zsh: command not found: ${escapeHtml(rawCmd.trim())}</span> <span class="term-dim">— 输入 help 查看可用命令</span>`
      ]);
    }
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Initial boot output
  if (termBody) {
    appendLines([
      `<span class="term-prompt">wangbaiwan@lab ~ %</span> <span class="term-cmd">whoami</span>`,
      ...COMMANDS.whoami(),
      `<span class="term-dim">--- 输入 help 或点击上方快捷命令交互 ---</span>`
    ]);
  }

  if (termForm && termInput) {
    termForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = termInput.value;
      termInput.value = "";
      runCommand(val);
    });
  }

  document.querySelectorAll("[data-cmd]").forEach((chip) => {
    chip.addEventListener("click", () => {
      runCommand(chip.dataset.cmd);
      if (termInput) termInput.focus();
    });
  });
})();
