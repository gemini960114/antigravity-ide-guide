(function () {
  "use strict";

  var DATA = window.AGY_GUIDE_DATA;
  if (!DATA) {
    return;
  }

  var GITHUB_REPO_URL = "https://github.com/gemini960114/antigravity-ide-guide";
  var TOP5_COMMAND_IDS = ["plan", "grill-me", "goal", "browser", "learn"];

  function getAllSlashItems() {
    var items = [];
    (DATA.slashCommandGroups || []).forEach(function (grp) {
      (grp.items || []).forEach(function (it) { items.push(it); });
    });
    return items;
  }

  function getTop5Commands() {
    var byId = {};
    getAllSlashItems().forEach(function (it) { byId[it.id] = it; });
    return TOP5_COMMAND_IDS.map(function (id) { return byId[id]; }).filter(Boolean);
  }

  function getRemainingCommands() {
    return getAllSlashItems().filter(function (it) {
      return TOP5_COMMAND_IDS.indexOf(it.id) === -1;
    });
  }

  function loadDepthMode() {
    try {
      var saved = localStorage.getItem("agy-ide-guide-depth");
      if (saved === "advanced" || saved === "beginner") {
        return saved;
      }
    } catch (e) {}
    return "beginner";
  }

  var state = {
    activeChapterId: "start",
    activeScenarioId: DATA.symbolScenarios[0].id,
    depthMode: loadDepthMode(),
    cheatsheetCategory: "全部",
    cheatsheetQuery: "",
    searchOpen: false,
    searchResults: [],
    searchSelectedIndex: 0,
    lastSearchTrigger: null
  };

  var docArticle = document.getElementById("doc-article");
  var sidebarLinks = document.getElementById("sidebar-links");
  var tocList = document.getElementById("toc-list");
  var pagerNav = document.getElementById("pager-nav");
  var sidebarEl = document.getElementById("sidebar-nav");
  var sidebarBackdrop = document.getElementById("sidebar-backdrop");
  var mobileMenuBtn = document.getElementById("mobile-menu-btn");
  var themeToggleBtn = document.getElementById("theme-toggle-btn");
  var openSearchBtn = document.getElementById("open-search-btn");
  var searchModal = document.getElementById("search-modal");
  var searchInput = document.getElementById("search-input");
  var searchResultsEl = document.getElementById("search-results");
  var closeSearchBtn = document.getElementById("close-search-btn");
  var copyToast = document.getElementById("copy-toast");
  var markdownGuideLink = document.getElementById("markdown-guide-link");

  var tocObserver = null;
  var toastTimer = null;

  function getMarkdownGuideHref() {
    if (window.location && /\.github\.io$/i.test(window.location.hostname || "")) {
      return "https://github.com/gemini960114/antigravity-ide-guide/blob/main/antigravity-ide-guide.md";
    }
    return "antigravity-ide-guide.md";
  }

  function getSamplesReadmeHref() {
    if (window.location && /\.github\.io$/i.test(window.location.hostname || "")) {
      return "https://github.com/gemini960114/antigravity-ide-guide/blob/main/samples/README.md";
    }
    return "samples/README.md";
  }

  function getSwarmReadmeHref() {
    if (window.location && /\.github\.io$/i.test(window.location.hostname || "")) {
      return "https://github.com/gemini960114/antigravity-ide-guide/blob/main/samples/swarm-sky-glider/README.md";
    }
    return (DATA.swarmDemoShowcase && DATA.swarmDemoShowcase.readmeUrl) || "samples/swarm-sky-glider/README.md";
  }

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(message) {
    copyToast.textContent = message;
    copyToast.hidden = false;
    if (toastTimer) {
      clearTimeout(toastTimer);
    }
    toastTimer = setTimeout(function () {
      copyToast.hidden = true;
    }, 1800);
  }

  function copyText(text, btn) {
    function markCopied() {
      if (btn) {
        var original = btn.getAttribute("data-label") || "複製 Prompt";
        btn.classList.add("is-copied");
        btn.textContent = "已複製";
        setTimeout(function () {
          btn.classList.remove("is-copied");
          btn.textContent = original;
        }, 1600);
      }
      showToast("已複製 Prompt 到剪貼簿");
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(markCopied).catch(function () {
        fallbackCopy(text, markCopied);
      });
    } else {
      fallbackCopy(text, markCopied);
    }
  }

  function fallbackCopy(text, onSuccess) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "-9999px";
    area.style.left = "-9999px";
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand("copy");
      onSuccess();
    } catch (e) {
      showToast("複製失敗，請手動選取文字複製");
    }
    document.body.removeChild(area);
  }

  function getChapterCounts(id) {
    if (id === "start" && DATA.setupGuide && DATA.setupGuide.envCheckPrompts) {
      return String(DATA.setupGuide.envCheckPrompts.length + (DATA.setupGuide.ghLoginItem ? 1 : 0));
    }
    if (id === "first-project") {
      var fpCount = 2 + (DATA.firstProjectGame && DATA.firstProjectGame.publishPagesItem ? 1 : 0);
      return String(fpCount + (DATA.quickstartSteps ? DATA.quickstartSteps.length : 0));
    }
    if (id === "daily-core") {
      return String(DATA.symbolPrimer.length + DATA.editorFeatures.length + TOP5_COMMAND_IDS.length);
    }
    if (id === "multi-agent") {
      return String(DATA.advancedNoUiItems.length);
    }
    if (id === "reference") {
      return String(getAllPromptItems().length);
    }
    return "";
  }

  function renderPrepBox(prep) {
    if (!prep) return "";
    var isFileProto = window.location && window.location.protocol === "file:";
    var filesHtml = (prep.files || []).map(function (f) {
      var dlAttr = isFileProto ? "" : " download";
      return (
        '<a class="sample-pill" href="' + escapeHtml(f.path) + '" target="_blank" rel="noopener noreferrer"' + dlAttr + '>' +
          '<span>' + (isFileProto ? "↗" : "↓") + '</span>' +
          '<span>' + escapeHtml(f.label) + '</span>' +
        '</a>'
      );
    }).join("");
    var snippetHtml = prep.snippet
      ? '<pre class="prep-snippet">' + escapeHtml(prep.snippet) + '</pre>'
      : "";
    return (
      '<div class="prep-box">' +
        '<div class="prep-title">步驟 1：先準備檔案與操作</div>' +
        '<p class="prep-action">' + escapeHtml(prep.action) + '</p>' +
        snippetHtml +
        (filesHtml ? '<div class="prep-files">' + filesHtml + '</div>' : '') +
      '</div>'
    );
  }

  function getAllPromptItems() {
    var list = [];
    if (DATA.setupGuide && DATA.setupGuide.envCheckPrompts) {
      DATA.setupGuide.envCheckPrompts.forEach(function (item) {
        list.push(Object.assign({}, item, { chapterId: "start" }));
      });
    }
    if (DATA.setupGuide && DATA.setupGuide.ghLoginItem) {
      list.push(Object.assign({}, DATA.setupGuide.ghLoginItem, { chapterId: "start" }));
    }
    if (DATA.firstProjectGame && DATA.firstProjectGame.item) {
      list.push(Object.assign({}, DATA.firstProjectGame.item, { chapterId: "first-project" }));
    }
    if (DATA.firstProjectGame && DATA.firstProjectGame.publishPagesItem) {
      list.push(Object.assign({}, DATA.firstProjectGame.publishPagesItem, { chapterId: "first-project" }));
    }
    if (DATA.fourStepMindset && DATA.fourStepMindset.promptItem) {
      list.push(Object.assign({ chapterId: "first-project" }, DATA.fourStepMindset.promptItem));
    }
    DATA.quickstartSteps.forEach(function (step) {
      list.push({
        id: step.id,
        chapterId: "first-project",
        category: "10 分鐘作品與心法",
        title: step.title,
        name: step.stepLabel + "：" + step.title,
        alias: "熱身步驟",
        badge: step.stepLabel,
        badgeClass: "badge-support",
        summary: step.summary,
        when: step.expected,
        note: step.whyBetter,
        prep: step.prep || null,
        prompt: step.prompt,
        advanced: step.advanced || null
      });
    });
    DATA.symbolPrimer.forEach(function (item) {
      list.push(Object.assign({
        chapterId: "daily-core",
        name: item.title,
        alias: item.symbol + " 符號"
      }, item));
    });
    DATA.symbolScenarios.forEach(function (sc) {
      list.push({
        id: "scenario-" + sc.id,
        chapterId: "daily-core",
        category: "三大符號",
        title: sc.title,
        name: sc.tabLabel,
        alias: "+ / @ / / 綜合實戰",
        badge: "綜合組合技",
        badgeClass: "badge-support",
        summary: sc.description,
        when: "同時串聯多種來源與模式時",
        note: (sc.breakdown || []).join("；"),
        prep: sc.prep || null,
        prompt: sc.rawPrompt,
        advanced: null
      });
    });
    DATA.editorFeatures.forEach(function (item) {
      list.push(Object.assign({ chapterId: "daily-core" }, item));
    });
    getTop5Commands().forEach(function (item) {
      list.push(Object.assign({}, item, {
        chapterId: "daily-core",
        category: "日常 5 指令"
      }));
    });
    getRemainingCommands().forEach(function (item) {
      list.push(Object.assign({}, item, {
        chapterId: "reference",
        category: "進階與其他指令"
      }));
    });
    DATA.skillGroups.forEach(function (grp) {
      grp.items.forEach(function (item) {
        list.push(Object.assign({ chapterId: "reference" }, item));
      });
    });
    DATA.advancedNoUiItems.forEach(function (item) {
      list.push(Object.assign({ chapterId: "multi-agent" }, item));
    });
    if (DATA.swarmDemoShowcase) {
      var sd = DATA.swarmDemoShowcase;
      list.push({
        id: "swarm-sky-glider-build",
        chapterId: "multi-agent",
        category: "多代理進階指令",
        title: "Sky Glider：從零打造版 /swarm Prompt",
        name: "Sky Glider（從零打造 /swarm）",
        alias: "4 角色平行協作示範",
        badge: "實戰 Demo",
        badgeClass: "badge-support",
        summary: "讓 @coordinator 拆派 @world、@physics、@gameplay、@verifier 從空白資料夾打造零依賴 Canvas 小遊戲並通過 node --test。",
        when: "想從零完整體驗多角色不互相踩檔、各負其責的 /swarm 工作流時。",
        note: "每個角色擁有明確檔案邊界，@verifier 禁止代改實作碼，確保審查獨立性。",
        prompt: sd.buildFromScratchPrompt,
        advanced: null
      });
      list.push({
        id: "swarm-sky-glider-extend",
        chapterId: "multi-agent",
        category: "多代理進階指令",
        title: "Sky Glider：擴充練習版 /swarm Prompt",
        name: "Sky Glider（擴充功能 /swarm）",
        alias: "接手現有 samples/swarm-sky-glider/",
        badge: "實戰 Demo",
        badgeClass: "badge-skill",
        summary: "基於現有 @samples/swarm-sky-glider/ 專案平行擴充極光天空、風切物理與計時排行榜，並補齊單元測試。",
        when: "已有基礎版本想練習多代理平行迭代、在不改壞既有模組下新增功能時。",
        note: "沿用原 4 角色檔案所有權，適合工作坊接手實作演練。",
        prompt: sd.extendStarterPrompt,
        advanced: null
      });
      list.push({
        id: "swarm-sky-glider-browser",
        chapterId: "multi-agent",
        category: "多代理進階指令",
        title: "Sky Glider：/browser 實地開瀏覽器驗收",
        name: "Sky Glider（/browser 驗收）",
        alias: "HTTP 伺服器 + 畫面與互動檢查",
        badge: "實戰 Demo",
        badgeClass: "badge-ide",
        summary: "啟動本地靜態伺服器後，派 /browser 檢查 Canvas 渲染、0/8 水晶 HUD、T 鍵切換天空與 375px 手機無破版。",
        when: "多角色寫完小遊戲或網頁後，交給瀏覽器子代理做端對端視覺與互動驗收時。",
        note: "ES Modules 需走 HTTP（python3 -m http.server 8080），不可直接用 file:// 開啟。",
        prompt: sd.browserVerifyPrompt,
        advanced: null
      });
    }
    if (DATA.comboPlaybook && DATA.comboPlaybook.stages) {
      DATA.comboPlaybook.stages.forEach(function (st) {
        list.push({
          id: st.id,
          chapterId: "multi-agent",
          category: "多代理進階指令",
          title: st.title,
          name: st.stepLabel + "：" + st.title.split("：")[0],
          alias: "三階段接力流程",
          badge: st.stepLabel,
          badgeClass: "badge-support",
          summary: st.summary,
          when: st.when,
          note: st.note,
          prompt: st.prompt,
          advanced: null
        });
      });
    }
    DATA.vitepressTemplates.forEach(function (tpl) {
      list.push(Object.assign({ chapterId: "reference" }, tpl));
    });
    return list;
  }

  function renderPromptBox(promptText, labelText) {
    var label = labelText || "入門自然語言 Prompt";
    return (
      '<div class="prompt-box">' +
        '<div class="prompt-box-bar">' +
          '<span>' + escapeHtml(label) + '</span>' +
          '<button type="button" class="copy-btn" data-label="複製 Prompt" data-copy="' + escapeHtml(promptText) + '">複製 Prompt</button>' +
        '</div>' +
        '<pre class="prompt-pre">' + escapeHtml(promptText) + '</pre>' +
      '</div>'
    );
  }

  function renderAdvancedDrawer(advanced) {
    if (!advanced) return "";
    var isOpenAttr = state.depthMode === "advanced" ? " open" : "";
    var advPrepHtml = renderPrepBox(advanced.prep);
    return (
      '<details class="advanced-drawer"' + isOpenAttr + '>' +
        '<summary class="advanced-drawer-summary">展開進階實戰、踩坑提醒與對比</summary>' +
        '<div class="advanced-drawer-body">' +
          advPrepHtml +
          renderPromptBox(advanced.prompt, advanced.prep ? "步驟 2：工程／研究實戰 Prompt" : "工程／研究實戰 Prompt") +
          '<p class="advanced-meta-block"><strong>常見踩坑與避雷：</strong>' + escapeHtml(advanced.pitfalls) + '</p>' +
          '<p class="advanced-meta-block"><strong>相近功能怎麼選：</strong>' + escapeHtml(advanced.compare) + '</p>' +
        '</div>' +
      '</details>'
    );
  }

  function renderFeatureCard(item, promptLabel) {
    var effectiveLabel = item.prep ? "步驟 2：實際貼進對話框的 Prompt" : (promptLabel || "入門自然語言 Prompt");
    return (
      '<article class="feature-entry" id="item-' + escapeHtml(item.id) + '">' +
        '<div class="feature-head">' +
          '<div class="feature-title-group">' +
            '<span class="feature-code">' + escapeHtml(item.name) + '</span>' +
            (item.alias ? '<span class="feature-alias">' + escapeHtml(item.alias) + '</span>' : '') +
          '</div>' +
          '<span class="badge ' + escapeHtml(item.badgeClass) + '">' + escapeHtml(item.badge) + '</span>' +
        '</div>' +
        '<p class="feature-summary">' + escapeHtml(item.summary) + '</p>' +
        (item.when ? '<p class="feature-when"><strong>什麼時候用：</strong>' + escapeHtml(item.when) + '</p>' : '') +
        renderPrepBox(item.prep) +
        renderPromptBox(item.prompt, effectiveLabel) +
        (item.note ? '<p class="feature-note"><strong>新手重點：</strong>' + escapeHtml(item.note) + '</p>' : '') +
        renderAdvancedDrawer(item.advanced) +
      '</article>'
    );
  }

  function renderDualTrackRoadmap() {
    var rm = DATA.dualTrackRoadmap;
    if (!rm || !rm.tracks || !rm.tracks.length) return "";
    var cardsHtml = rm.tracks.map(function (track) {
      var listHtml = (track.highlights || []).map(function (h) {
        return '<li>' + escapeHtml(h) + '</li>';
      }).join("");
      return (
        '<article class="roadmap-card" id="' + escapeHtml(track.id) + '">' +
          '<div class="roadmap-card-head">' +
            '<span class="badge ' + escapeHtml(track.badgeClass) + '">' + escapeHtml(track.badge) + '</span>' +
            '<span class="roadmap-subtitle">' + escapeHtml(track.subtitle) + '</span>' +
          '</div>' +
          '<h3 class="roadmap-title">' + escapeHtml(track.title) + '</h3>' +
          '<p class="roadmap-desc">' + escapeHtml(track.description) + '</p>' +
          (listHtml ? '<ul class="roadmap-highlights">' + listHtml + '</ul>' : '') +
          '<div class="roadmap-foot">' +
            '<button type="button" class="decision-row-btn roadmap-jump-btn" data-jump-chapter="' + escapeHtml(track.jumpChapter) + '" data-jump-item="' + escapeHtml(track.jumpItem) + '">' +
              escapeHtml(track.jumpLabel) + ' →' +
            '</button>' +
          '</div>' +
        '</article>'
      );
    }).join("");
    return (
      '<h2 class="section-heading" id="sec-dual-track">' + escapeHtml(rm.heading) + '</h2>' +
      '<p class="section-desc">' + escapeHtml(rm.description) + '</p>' +
      '<div class="roadmap-grid">' + cardsHtml + '</div>'
    );
  }

  function renderDepthStatusBarHtml() {
    return '<div class="depth-status-bar" id="depth-status-bar" role="status" aria-live="polite"></div>';
  }

  function renderSetupSectionsHtml() {
    var sg = DATA.setupGuide;
    if (!sg) return "";

    var officialLinksHtml = (sg.officialVisualNote.links || []).map(function (lnk) {
      return '<li><a href="' + escapeHtml(lnk.url) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(lnk.label) + ' ↗</a></li>';
    }).join("");

    function renderSetupStepCard(st) {
      var detailsHtml = (st.details || []).map(function (d) {
        return '<li>' + escapeHtml(d) + '</li>';
      }).join("");
      return (
        '<article class="setup-step-card" id="' + escapeHtml(st.id) + '">' +
          '<div class="setup-step-head">' +
            '<span class="step-pill">' + escapeHtml(st.stepLabel) + '</span>' +
            '<span class="badge ' + escapeHtml(st.badgeClass) + '">' + escapeHtml(st.badge) + '</span>' +
          '</div>' +
          '<h3 class="setup-step-title">' + escapeHtml(st.title) + '</h3>' +
          '<p class="setup-step-summary">' + escapeHtml(st.summary) + '</p>' +
          (detailsHtml ? '<ul class="setup-step-details">' + detailsHtml + '</ul>' : '') +
          (st.tip ? '<p class="setup-step-tip"><strong>小提醒：</strong>' + escapeHtml(st.tip) + '</p>' : '') +
        '</article>'
      );
    }

    var coreSteps = (sg.installSteps || []).filter(function (st) { return st.tier !== "advanced"; });
    var advSteps = (sg.installSteps || []).filter(function (st) { return st.tier === "advanced"; });
    var installStepsHtml = coreSteps.map(renderSetupStepCard).join("");
    var advStepsHtml = advSteps.map(renderSetupStepCard).join("");

    var lz = sg.layoutZones || {};
    var zonesHtml = (lz.zones || []).map(function (z) {
      var hlHtml = (z.highlights || []).map(function (h) {
        return '<li>' + escapeHtml(h) + '</li>';
      }).join("");
      var zoneClass = "ide-zone";
      if (z.id === "zone-agent") zoneClass += " ide-zone-agent";
      if (z.id === "zone-strip") zoneClass += " ide-zone-strip";
      return (
        '<div class="' + zoneClass + '" id="' + escapeHtml(z.id) + '">' +
          '<div class="ide-zone-top">' +
            '<span class="ide-zone-tag">' + escapeHtml(z.zoneTag) + '</span>' +
            '<span class="ide-zone-badge">' + escapeHtml(z.badge) + '</span>' +
          '</div>' +
          '<h3 class="ide-zone-title">' + escapeHtml(z.title) + '</h3>' +
          '<p class="ide-zone-desc">' + escapeHtml(z.description) + '</p>' +
          (hlHtml ? '<ul class="ide-zone-list">' + hlHtml + '</ul>' : '') +
        '</div>'
      );
    }).join("");

    var tip = lz.secondarySideBarTip || {};
    var pp = sg.permissionPresets || {};
    var presetsHtml = (pp.presets || []).map(function (p) {
      return (
        '<article class="preset-card' + (p.isDefault ? ' is-default' : '') + '" id="' + escapeHtml(p.id) + '">' +
          '<div class="preset-card-head">' +
            '<span class="preset-name">' + escapeHtml(p.name) + '</span>' +
            '<span class="badge ' + escapeHtml(p.badgeClass) + '">' + escapeHtml(p.badge) + '</span>' +
          '</div>' +
          '<div class="preset-subtitle">' + escapeHtml(p.subtitle) + '</div>' +
          '<p class="preset-summary">' + escapeHtml(p.summary) + '</p>' +
          '<p class="preset-best-for"><strong>適合情境：</strong>' + escapeHtml(p.bestFor) + '</p>' +
        '</article>'
      );
    }).join("");

    var ruleGroupsHtml = (pp.ruleGroups || []).map(function (rg) {
      return (
        '<div class="setup-rule-group">' +
          '<span class="rule-pill ' + escapeHtml(rg.pillClass) + '">' + escapeHtml(rg.action) + '</span>' +
          '<div class="setup-rule-meaning">' + escapeHtml(rg.meaning) + '</div>' +
          '<div class="setup-rule-example">' + escapeHtml(rg.example) + '</div>' +
        '</div>'
      );
    }).join("");

    var ruleTargetsHtml = (pp.ruleTargets || []).map(function (rt) {
      var pillClass = rt.defaultAction === "Allow" ? "rule-allow" : (rt.defaultAction === "Deny" ? "rule-deny" : "rule-ask");
      return (
        '<span class="setup-rule-target-chip">' +
          '<code>' + escapeHtml(rt.token) + '</code>' +
          '<span class="rule-pill ' + pillClass + '">' + escapeHtml(rt.defaultAction) + '</span>' +
          '<span>' + escapeHtml(rt.desc) + '</span>' +
        '</span>'
      );
    }).join("");

    var sharedHtml = (sg.sharedSettings || []).map(function (ss) {
      return (
        '<article class="setup-shared-card" id="' + escapeHtml(ss.id) + '">' +
          '<div class="setup-shared-head">' +
            '<h3 class="setup-shared-title">' + escapeHtml(ss.title) + '</h3>' +
            '<span class="badge ' + escapeHtml(ss.badgeClass) + '">' + escapeHtml(ss.badge) + '</span>' +
          '</div>' +
          '<p class="setup-shared-summary">' + escapeHtml(ss.summary) + '</p>' +
          '<p class="setup-shared-detail">' + escapeHtml(ss.detail) + '</p>' +
        '</article>'
      );
    }).join("");

    var firstRun = sg.firstRunCallout || {};
    var firstRunItemsHtml = (firstRun.items || []).map(function (it) {
      return '<li>' + escapeHtml(it) + '</li>';
    }).join("");

    var cmp = sg.appVsIdeSettings || {};
    var cmpRowsHtml = (cmp.rows || []).map(function (r) {
      return (
        '<tr>' +
          '<td><strong>' + escapeHtml(r.setting) + '</strong></td>' +
          '<td><span class="badge ' + escapeHtml(r.scopeClass) + '">' + escapeHtml(r.scope) + '</span></td>' +
          '<td>' + escapeHtml(r.ideStatus) + '</td>' +
          '<td>' + escapeHtml(r.note) + '</td>' +
        '</tr>'
      );
    }).join("");

    var envPromptsHtml = (sg.envCheckPrompts || []).map(function (item) {
      return renderFeatureCard(item, "可直接複製的環境檢查／設定 Prompt");
    }).join("");
    var ghLoginDrawerHtml = sg.ghLoginItem
      ? '<details class="advanced-drawer" id="drawer-setup-gh-login" style="margin-top:18px;margin-bottom:24px;">' +
          '<summary class="advanced-drawer-summary">選用：用 gh 一次登入 GitHub（免 PAT，瀏覽器裝置碼驗證＋git 身分設定）</summary>' +
          '<div class="advanced-drawer-body">' +
            renderFeatureCard(sg.ghLoginItem, "一次性 GitHub CLI 登入與身分設定 Prompt") +
          '</div>' +
        '</details>'
      : "";

    return (
      '<h2 class="section-heading" id="sec-setup-install">下載安裝、個人帳號與安全沙盒資料夾</h2>' +
      '<p class="section-desc">首次安裝最容易踩的坑是誤載 App / CLI 或直接打開整個桌面／家目錄。照這 3 個必要步驟設定好起點，後面每一步都會順很多：</p>' +
      '<div class="callout">' +
        '<strong>' + escapeHtml(sg.officialVisualNote.title) + '</strong>' +
        '<div>' + escapeHtml(sg.officialVisualNote.body) + '</div>' +
        '<ul class="setup-official-links">' + officialLinksHtml + '</ul>' +
      '</div>' +
      '<div class="setup-steps-grid">' + installStepsHtml + '</div>' +
      (advStepsHtml
        ? '<details class="advanced-drawer" id="drawer-setup-cross-review" style="margin:-10px 0 24px;">' +
            '<summary class="advanced-drawer-summary">展開選用進階：在 IDE 加裝 Claude Code / Codex 做雙模型交叉審查</summary>' +
            '<div class="advanced-drawer-body">' + advStepsHtml + '</div>' +
          '</details>'
        : '') +

      '<h2 class="section-heading" id="sec-setup-layout">' + escapeHtml(lz.heading) + '</h2>' +
      '<p class="section-desc">' + escapeHtml(lz.intro) + '</p>' +
      '<div class="ide-wireframe" role="region" aria-label="Antigravity IDE 四區塊版面示意圖">' +
        '<div class="ide-wireframe-titlebar">' +
          '<span class="ide-wireframe-dots" aria-hidden="true">' +
            '<span class="ide-dot"></span><span class="ide-dot"></span><span class="ide-dot"></span>' +
          '</span>' +
          '<span class="ide-wireframe-caption">Antigravity IDE 視窗空間比例圖（4-Zone）</span>' +
          '<span class="ide-wireframe-menu-badge">' + escapeHtml(tip.menuPath || "View → Appearance → Secondary Side Bar") + '</span>' +
        '</div>' +
        '<div class="ide-wireframe-map" aria-hidden="true">' +
          '<div class="ide-map-block">① 左：檔案總管</div>' +
          '<div class="ide-map-block">② 中：編輯器（Diff / Ctrl+I）</div>' +
          '<div class="ide-map-block is-agent">③ 右：AI Agent＋Thinking</div>' +
          '<div class="ide-map-block is-strip">④ 圖示</div>' +
        '</div>' +
        '<div class="ide-wireframe-grid">' + zonesHtml + '</div>' +
      '</div>' +
      '<div class="callout">' +
        '<strong>' + escapeHtml(tip.title) + '</strong>' +
        '<div><code>' + escapeHtml(tip.menuPath) + '</code>：' + escapeHtml(tip.summary) + '</div>' +
        (tip.detail ? '<div style="margin-top:6px;">' + escapeHtml(tip.detail) + '</div>' : '') +
      '</div>' +

      '<h2 class="section-heading" id="sec-setup-settings">' + escapeHtml(pp.heading) + '</h2>' +
      '<p class="section-desc">' + escapeHtml(pp.intro) + '</p>' +
      '<div class="preset-grid">' + presetsHtml + '</div>' +
      '<details class="advanced-drawer" id="drawer-setup-rules" style="margin-bottom:18px;">' +
        '<summary class="advanced-drawer-summary">展開細部權限規則（Allow / Ask / Deny 與 7 種工具目標，含 execute_url / download_url）</summary>' +
        '<div class="advanced-drawer-body">' +
          '<div class="setup-rules-box" style="margin:0;border:none;padding:0;background:transparent;">' +
            '<div class="setup-rules-summary-grid">' + ruleGroupsHtml + '</div>' +
            '<div class="setup-rule-targets">' + ruleTargetsHtml + '</div>' +
          '</div>' +
        '</div>' +
      '</details>' +

      '<div class="callout is-amber">' +
        '<strong>' + escapeHtml(firstRun.title) + '</strong>' +
        '<ul style="margin:6px 0 0;padding-left:18px;">' + firstRunItemsHtml + '</ul>' +
      '</div>' +

      '<details class="advanced-drawer" id="drawer-setup-advanced-settings" style="margin-bottom:24px;">' +
        '<summary class="advanced-drawer-summary">展開 IDE + App 核心進階設定與 App 專屬開關對照表（含 Interface Layout / Prevent Sleep）</summary>' +
        '<div class="advanced-drawer-body">' +
          '<h3 style="margin:4px 0 4px;font-size:16.5px;">IDE + App 常用核心設定</h3>' +
          '<div class="setup-shared-grid" style="margin:4px 0 8px;">' + sharedHtml + '</div>' +
          '<h3 style="margin:8px 0 4px;font-size:16.5px;">' + escapeHtml(cmp.heading) + '</h3>' +
          '<p class="section-desc" style="margin-bottom:8px;">' + escapeHtml(cmp.intro) + '</p>' +
          '<div class="table-wrap" style="margin:0;">' +
            '<table class="doc-table table-settings-cmp">' +
              '<thead><tr><th>設定項目</th><th>適用範圍</th><th>IDE 支援</th><th>說明與替代作法</th></tr></thead>' +
              '<tbody>' + cmpRowsHtml + '</tbody>' +
            '</table>' +
          '</div>' +
          '<p class="table-scroll-hint" style="margin:4px 0 0;">提示：手機版表格可左右滑動檢視完整欄位</p>' +
        '</div>' +
      '</details>' +

      '<h2 class="section-heading" id="sec-setup-tools">初次環境健檢、工具安裝與 GitHub 登入（可直接複製）</h2>' +
      '<p class="section-desc">安裝完畢並用 <code>File → Open Folder</code> 打開你的乾淨專案資料夾後，把下面環境檢查句依序貼進右側 AI 對話面板；如需把作品推上 GitHub 或 Pages，可再展開下方選用的 <code>gh</code> 免 PAT 登入教學：</p>' +
      envPromptsHtml +
      ghLoginDrawerHtml
    );
  }

  function renderStartPage() {
    var startChapter = getChapter("start");
    var advMapCount = 0;
    var decisionRowsHtml = DATA.decisionMap.map(function (row) {
      var isAdv = row.tier === "advanced";
      if (isAdv) advMapCount += 1;
      return (
        '<tr' + (isAdv ? ' class="decision-adv-row" data-depth-only="advanced"' : '') + '>' +
          '<td>' + escapeHtml(row.goal) + '</td>' +
          '<td>' +
            '<button type="button" class="decision-row-btn" data-jump-chapter="' + escapeHtml(row.chapterId) + '" data-jump-item="' + escapeHtml(row.itemId) + '">' +
              escapeHtml(row.recommendation) +
            '</button>' +
          '</td>' +
          '<td>' + escapeHtml(row.why) + '</td>' +
        '</tr>'
      );
    }).join("");

    var gt = DATA.glossaryAndTroubleshooting || {};
    var glossaryRowsHtml = (gt.glossary || []).map(function (g) {
      return '<tr><td><strong>' + escapeHtml(g.term) + '</strong></td><td>' + escapeHtml(g.meaning) + '</td></tr>';
    }).join("");
    var troubleRowsHtml = (gt.troubleshooting || []).map(function (t) {
      return '<tr><td><strong>' + escapeHtml(t.issue) + '</strong></td><td>' + escapeHtml(t.action) + '</td></tr>';
    }).join("");

    return (
      '<section class="hero-panel">' +
        (DATA.meta && DATA.meta.disclaimer ? '<p class="site-meta-note">' + escapeHtml(DATA.meta.disclaimer) + '</p>' : '') +
        '<h1>' + escapeHtml(startChapter.title) + '</h1>' +
        '<p>' + escapeHtml(startChapter.lead) + '</p>' +
        '<div class="hero-actions">' +
          '<a href="#first-project" class="btn-primary" data-nav="first-project">開始 10 分鐘第一個作品</a>' +
          '<a href="#daily-core" class="btn-secondary" data-nav="daily-core">日常核心（+ @ / 與 5 指令）</a>' +
          '<a href="#reference/sec-cheatsheet" class="btn-secondary" data-jump-chapter="reference" data-jump-item="sec-cheatsheet">打開 Prompt 速查表</a>' +
          '<a href="' + GITHUB_REPO_URL + '" target="_blank" rel="noopener noreferrer" class="btn-secondary">GitHub Repo ↗</a>' +
        '</div>' +
      '</section>' +
      renderDepthStatusBarHtml() +

      '<div class="compact-tracks-bar" id="sec-dual-track">' +
        '<span><strong>雙軌實戰路線：</strong>入門先做 <a href="#first-project" data-nav="first-project">單一 HTML 記憶翻牌＋CSV 報價四步心法</a>，進階再挑戰 <a href="#multi-agent" data-nav="multi-agent">/swarm 天際滑翔 4 角色開發 Demo</a>。</span>' +
      '</div>' +

      '<h2 class="section-heading" id="sec-decision-map">情境選指令地圖：我想做什麼 → 用哪個？</h2>' +
      '<p class="section-desc">不用先背指令名稱，先看左欄你想解決的情境，點擊藍色推薦按鈕就能直接跳到該功能卡片與範例 Prompt：</p>' +
      '<div class="table-wrap">' +
        '<table class="doc-table table-decision">' +
          '<thead><tr><th>你的目標情境</th><th>推薦使用的功能（點擊直達）</th><th>為什麼選它</th></tr></thead>' +
          '<tbody>' + decisionRowsHtml + '</tbody>' +
        '</table>' +
      '</div>' +
      (advMapCount > 0
        ? '<div class="depth-expand-hint" data-depth-only="beginner">' +
            '<span>新手精簡模式先顯示最常用的 ' + (DATA.decisionMap.length - advMapCount) + ' 個起點情境（已隱藏其餘 ' + advMapCount + ' 個進階情境）。</span>' +
            '<button type="button" class="copy-btn" data-depth="advanced">展開全部 ' + DATA.decisionMap.length + ' 筆情境（切換進階全開）</button>' +
          '</div>'
        : '') +
      '<p class="table-scroll-hint">提示：手機版表格可左右滑動檢視完整欄位</p>' +

      renderSetupSectionsHtml() +

      '<h2 class="section-heading" id="sec-glossary">' + escapeHtml(gt.heading || "名詞小辭典與常見排錯表") + '</h2>' +
      '<p class="section-desc">' + escapeHtml(gt.intro || "") + '</p>' +
      '<div class="table-wrap">' +
        '<table class="doc-table table-glossary">' +
          '<thead><tr><th>名詞</th><th>白話意思（本手冊用法）</th></tr></thead>' +
          '<tbody>' + glossaryRowsHtml + '</tbody>' +
        '</table>' +
      '</div>' +
      '<div class="table-wrap">' +
        '<table class="doc-table table-troubleshoot">' +
          '<thead><tr><th>常見卡關狀況</th><th>處理方式</th></tr></thead>' +
          '<tbody>' + troubleRowsHtml + '</tbody>' +
        '</table>' +
      '</div>'
    );
  }

  function renderFirstProjectPage() {
    var chapter = getChapter("first-project");
    var isFileProto = window.location && window.location.protocol === "file:";

    var dayZeroHtml = DATA.dayZeroGuide.map(function (item) {
      return (
        '<div class="dayzero-item">' +
          '<strong>' + escapeHtml(item.title) + '</strong>' +
          '<p>' + escapeHtml(item.detail) + '</p>' +
        '</div>'
      );
    }).join("");

    var fp = DATA.firstProjectGame || {};
    var fpHtml = fp.item ? renderFeatureCard(fp.item, "10 分鐘做出記憶翻牌（單一 HTML 檔）") : "";
    var verifyHtml = "";
    if (fp.verifyChecklist && fp.verifyChecklist.items && fp.verifyChecklist.items.length > 0) {
      var verifyItemsHtml = fp.verifyChecklist.items.map(function (txt) {
        return '<li>' + escapeHtml(txt) + '</li>';
      }).join("");
      verifyHtml = (
        '<div class="callout is-amber" id="sec-memory-verify" style="margin-top:16px;">' +
          '<strong>' + escapeHtml(fp.verifyChecklist.heading) + '</strong>' +
          '<div>' + escapeHtml(fp.verifyChecklist.intro) + '</div>' +
          '<ul class="playtest-list">' + verifyItemsHtml + '</ul>' +
        '</div>'
      );
    }
    var followUpChips = (fp.followUpIdeas || []).map(function (idea) {
      return '<span class="followup-chip">「' + escapeHtml(idea) + '」</span>';
    }).join("");
    var publishPagesDrawerHtml = fp.publishPagesItem
      ? '<details class="advanced-drawer" id="drawer-publish-pages" style="margin-top:16px;margin-bottom:24px;">' +
          '<summary class="advanced-drawer-summary">選做：把 memory-game.html 一句話發布到 GitHub Pages（免 Vite、直接產生分享網址）</summary>' +
          '<div class="advanced-drawer-body">' +
            '<p class="section-desc" style="margin-top:0;margin-bottom:12px;">還沒完成本機 GitHub 登入嗎？可先看第 1 頁「<a href="#start/setup-gh-login" data-jump-chapter="start" data-jump-item="setup-gh-login">用 gh 一次登入 GitHub（免 PAT）</a>」。</p>' +
            renderFeatureCard(fp.publishPagesItem, "步驟 2：單一 HTML 發布 GitHub Pages Prompt") +
          '</div>' +
        '</details>'
      : "";

    var fsm = DATA.fourStepMindset || {};
    var mindsetCardsHtml = (fsm.steps || []).map(function (st) {
      return (
        '<div class="mindset-step-card">' +
          '<span class="step-pill">' + escapeHtml(st.step) + '</span>' +
          '<h3>' + escapeHtml(st.title) + '</h3>' +
          '<p>' + escapeHtml(st.detail) + '</p>' +
        '</div>'
      );
    }).join("");
    var fsmPromptHtml = fsm.promptItem ? renderFeatureCard(fsm.promptItem, "步驟 2：直接套用的四步心法示範 Prompt") : "";

    var stepsHtml = DATA.quickstartSteps.map(function (step) {
      return (
        '<article class="quickstart-step" id="item-' + escapeHtml(step.id) + '">' +
          '<div class="quickstart-step-head">' +
            '<span class="step-pill">' + escapeHtml(step.stepLabel) + '</span>' +
            '<h3 style="margin:0;font-size:17.5px;">' + escapeHtml(step.title) + '</h3>' +
          '</div>' +
          '<p class="feature-summary">' + escapeHtml(step.summary) + '</p>' +
          renderPrepBox(step.prep) +
          renderPromptBox(step.prompt, step.prep ? "步驟 2：實際貼進對話框的 Prompt" : "直接複製練習的入門 Prompt") +
          '<div class="quickstart-expected"><strong>執行後會看到什麼：</strong>' + escapeHtml(step.expected) + '</div>' +
          '<p class="feature-note"><strong>為什麼比乾打字更準：</strong>' + escapeHtml(step.whyBetter) + '</p>' +
          renderAdvancedDrawer(step.advanced) +
        '</article>'
      );
    }).join("");

    var samplesHtml = DATA.sampleFiles.map(function (sf) {
      var dlAttr = isFileProto ? "" : " download";
      return (
        '<div class="sample-card">' +
          '<div>' +
            '<div class="sample-card-head">' +
              '<span class="sample-card-name">' + escapeHtml(sf.name) + '</span>' +
              '<span class="cheatsheet-cat">' + escapeHtml(sf.format) + '</span>' +
            '</div>' +
            '<p class="sample-card-desc">' + escapeHtml(sf.description) + '</p>' +
          '</div>' +
          '<div class="sample-card-foot">' +
            '<span>' + escapeHtml(sf.usedIn) + '</span>' +
            '<a class="sample-pill" href="' + escapeHtml(sf.path) + '" target="_blank" rel="noopener noreferrer"' + dlAttr + '>' + (isFileProto ? "↗ 開啟" : "↓ 下載") + '</a>' +
          '</div>' +
        '</div>'
      );
    }).join("");

    var answerKeysHtml = DATA.sampleAnswerKeys.map(function (ak) {
      var listHtml = ak.bullets.map(function (b) {
        return '<li>' + escapeHtml(b) + '</li>';
      }).join("");
      return (
        '<div style="margin-bottom:10px;">' +
          '<strong>' + escapeHtml(ak.title) + '</strong>' +
          '<ul style="margin:4px 0 0;padding-left:18px;font-size:13.5px;color:var(--ink-secondary);">' + listHtml + '</ul>' +
        '</div>'
      );
    }).join("");

    return (
      '<header class="doc-header">' +
        '<h1 class="doc-title">' + escapeHtml(chapter.title) + '</h1>' +
        '<p class="doc-lead">' + escapeHtml(chapter.lead) + '</p>' +
      '</header>' +
      renderDepthStatusBarHtml() +

      '<h2 class="section-heading" id="sec-dayzero">開始前的 4 個新手保底觀念</h2>' +
      '<div class="dayzero-list">' + dayZeroHtml + '</div>' +

      '<h2 class="section-heading" id="sec-memory-game">' + escapeHtml(fp.heading || "第一個作品：單一 HTML 檔「記憶翻牌」") + '</h2>' +
      '<p class="section-desc">' + escapeHtml(fp.intro || "") + '</p>' +
      fpHtml +
      verifyHtml +
      (followUpChips
        ? '<div class="callout">' +
            '<strong>玩完想接著改？直接再補一句白話就行（Vite 專案版留在延伸工作坊）</strong>' +
            '<div class="followup-chips">' + followUpChips + '</div>' +
            '<div style="margin-top:8px;">若想進一步練習 <code>Vite</code> 開發伺服器架構或比較外部 <code>frontend-design</code> Skill 美化效果，可看「<a href="#reference/sec-workshops" data-jump-chapter="reference" data-jump-item="sec-workshops">延伸實作工作坊（單元 01 / 02）</a>」。</div>' +
          '</div>'
        : '') +
      publishPagesDrawerHtml +

      '<h2 class="section-heading" id="sec-four-steps">' + escapeHtml(fsm.heading || "四步提問心法（CSV 報價單演練）") + '</h2>' +
      '<p class="section-desc">' + escapeHtml(fsm.intro || "") + '</p>' +
      '<div class="mindset-grid">' + mindsetCardsHtml + '</div>' +
      fsmPromptHtml +

      '<h2 class="section-heading" id="sec-samples-pack">下載實作練習檔案包（<code>samples/</code>）與參考解答</h2>' +
      '<p class="section-desc">不用自己造假資料！我們已準備好 6 個真實 CSV 與 Markdown 練習檔（完整說明也可見 <a href="' + escapeHtml(getSamplesReadmeHref()) + '" target="_blank" rel="noopener noreferrer">samples/README.md</a>）：</p>' +
      '<div class="sample-grid">' + samplesHtml + '</div>' +
      '<details class="advanced-drawer" id="item-sample-answers">' +
        '<summary class="advanced-drawer-summary">展開練習檔參考解答（核對 AI 有沒有漏抓陷阱）</summary>' +
        '<div class="advanced-drawer-body">' + answerKeysHtml + '</div>' +
      '</details>' +

      '<h2 class="section-heading" id="sec-warmup">三分鐘零壓力基礎熱身（單步練習）</h2>' +
      '<p class="section-desc">想先用小步驟熟悉 <code>+</code> 夾檔、<code>/plan</code> 唯讀規劃與 <code>Ctrl+I</code> 行內改寫，也可照順序快速演練一次：</p>' +
      stepsHtml
    );
  }

  function renderSymbolLab() {
    var active = DATA.symbolScenarios.find(function (s) {
      return s.id === state.activeScenarioId;
    }) || DATA.symbolScenarios[0];

    var tabsHtml = DATA.symbolScenarios.map(function (s, idx) {
      var isSelected = s.id === active.id;
      return (
        '<button type="button" class="symbol-tab" role="tab" id="tab-' + escapeHtml(s.id) + '" aria-controls="panel-symbol-lab" aria-selected="' + (isSelected ? "true" : "false") + '" tabindex="' + (isSelected ? "0" : "-1") + '" data-scenario="' + escapeHtml(s.id) + '" data-tab-index="' + idx + '">' +
          escapeHtml(s.tabLabel) +
        '</button>'
      );
    }).join("");

    var highlightedHtml = active.segments.map(function (seg) {
      if (seg.type === "plus") {
        return '<span class="token-chip token-plus">' + escapeHtml(seg.text) + '</span>';
      }
      if (seg.type === "at") {
        return '<span class="token-chip token-at">' + escapeHtml(seg.text) + '</span>';
      }
      if (seg.type === "slash") {
        return '<span class="token-chip token-slash">' + escapeHtml(seg.text) + '</span>';
      }
      return escapeHtml(seg.text);
    }).join("").replace(/\n/g, "<br>");

    var breakdownHtml = active.breakdown.map(function (line) {
      return '<li>' + escapeHtml(line) + '</li>';
    }).join("");

    return (
      '<div class="symbol-lab" id="sec-symbol-lab">' +
        '<div class="symbol-lab-header">' +
          '<span class="symbol-lab-title">三大符號組合實驗室（點擊切換情境，可用 ← / → 鍵）</span>' +
          '<div class="symbol-tabs" role="tablist" aria-label="實戰情境切換">' + tabsHtml + '</div>' +
        '</div>' +
        '<div class="symbol-lab-body" id="panel-symbol-lab" role="tabpanel" aria-labelledby="tab-' + escapeHtml(active.id) + '">' +
          '<h3 style="margin:0 0 6px;font-size:17px;">' + escapeHtml(active.title) + '</h3>' +
          '<p class="symbol-scenario-meta">' + escapeHtml(active.description) + '</p>' +
          '<div class="symbol-legend">' +
            '<span class="token-chip token-slash">/ 切換模式</span>' +
            '<span class="token-chip token-at">@ 句中點名工作區檔案或舊對話</span>' +
          '</div>' +
          renderPrepBox(active.prep) +
          '<div class="prompt-box">' +
            '<div class="prompt-box-bar">' +
              '<span>' + (active.prep ? "步驟 2：實際貼進對話框的 Prompt" : "可複製完整自然語言 Prompt") + '</span>' +
              '<button type="button" class="copy-btn" data-label="複製 Prompt" data-copy="' + escapeHtml(active.rawPrompt) + '">複製 Prompt</button>' +
            '</div>' +
            '<div class="prompt-pre">' + highlightedHtml + '</div>' +
          '</div>' +
          '<ul class="symbol-breakdown">' + breakdownHtml + '</ul>' +
        '</div>' +
      '</div>'
    );
  }

  function renderDailyCorePage() {
    var chapter = getChapter("daily-core");
    var symbolCardsHtml = DATA.symbolPrimer.map(function (item) {
      return renderFeatureCard({
        id: item.id,
        name: item.title,
        alias: "",
        badge: item.badge,
        badgeClass: item.badgeClass,
        summary: item.summary,
        when: item.when,
        prep: item.prep || null,
        prompt: item.prompt,
        note: item.note,
        advanced: item.advanced
      });
    }).join("");

    var plusMenuRows = DATA.plusMenuItems.map(function (row) {
      return (
        '<tr>' +
          '<td><strong><code>' + escapeHtml(row.option) + '</code></strong></td>' +
          '<td>' + escapeHtml(row.behavior) + '</td>' +
          '<td>' + escapeHtml(row.detail) + '</td>' +
        '</tr>'
      );
    }).join("");

    var plusVsAtRows = DATA.plusVsAtRows.map(function (row) {
      return (
        '<tr>' +
          '<td><strong>' + escapeHtml(row.aspect) + '</strong></td>' +
          '<td>' + escapeHtml(row.plusCol) + '</td>' +
          '<td>' + escapeHtml(row.atCol) + '</td>' +
        '</tr>'
      );
    }).join("");

    var editorCardsHtml = DATA.editorFeatures.map(function (item) {
      return renderFeatureCard(item, "實戰配合的入門註解 / Prompt");
    }).join("");

    var top5CardsHtml = getTop5Commands().map(function (item) {
      return renderFeatureCard(item);
    }).join("");

    return (
      '<header class="doc-header">' +
        '<h1 class="doc-title">' + escapeHtml(chapter.title) + '</h1>' +
        '<p class="doc-lead">' + escapeHtml(chapter.lead) + '</p>' +
      '</header>' +
      renderDepthStatusBarHtml() +

      '<h2 class="section-heading" id="sec-symbols">三大常用符號：<code>+</code>、<code>@</code>、<code>/</code></h2>' +
      '<p class="section-desc" id="sec-each-symbol">擺脫純打字的聊天方式：用 <code>+</code> 掛進檔案、用 <code>@</code> 在句中精準點名、用 <code>/</code> 切換模式。</p>' +
      symbolCardsHtml +

      '<h2 class="section-heading" id="sec-plus-vs-at">弄懂「+（Add Context）」選單與 @file 的實際差異</h2>' +
      '<p class="section-desc">很多新手好奇點「+」會不會把電腦檔案上傳到 GitHub 或寫進專案裡，以及它跟在句子裡打 <code>@file</code> 有什麼不同（以下 6 項選單項目整理自 2026-12-09 獨立版 Antigravity IDE 實測；官方文件未逐項條列）：</p>' +
      '<div class="table-wrap">' +
        '<table class="doc-table table-plus-menu">' +
          '<thead><tr><th>+ 選單項目</th><th>會不會上傳？</th><th>實際行為說明</th></tr></thead>' +
          '<tbody>' + plusMenuRows + '</tbody>' +
        '</table>' +
      '</div>' +
      '<p class="table-scroll-hint">提示：手機版表格可左右滑動檢視完整欄位</p>' +
      '<details class="advanced-drawer" id="drawer-plus-vs-at" style="margin-bottom:22px;">' +
        '<summary class="advanced-drawer-summary">展開 +（Add Context）與 @file 完整機制對照表（AI 實際收到什麼）</summary>' +
        '<div class="advanced-drawer-body">' +
          '<div class="table-wrap" style="margin:0;">' +
            '<table class="doc-table table-plus-vs-at">' +
              '<thead><tr><th>比較項目</th><th>+ → Files（Add Context）</th><th>@file（Mentions）</th></tr></thead>' +
              '<tbody>' + plusVsAtRows + '</tbody>' +
            '</table>' +
          '</div>' +
          '<p class="table-scroll-hint" style="margin:4px 0 0;">提示：手機版表格可左右滑動檢視完整欄位</p>' +
        '</div>' +
      '</details>' +

      '<h2 class="section-heading" id="sec-combo-lab-wrap">三大符號綜合實戰（一次打通 +、@、/）</h2>' +
      '<p class="section-desc">參考 YouTube 教學影片示範：與其來回解釋背景，不如先用 + 裝好真實檔案，再於同一句內用 / 與 @ 鎖定模式和規則。</p>' +
      renderSymbolLab() +

      '<h2 class="section-heading" id="sec-editor-ops">IDE 編輯器 3 大獨有操作（Tab / Ctrl+I / Code Lenses）</h2>' +
      '<p class="section-desc" id="sec-ide-ops">在程式碼或 Markdown 檔案編輯區直接使用的快捷操作，不必每件事都跑到右側聊天室：</p>' +
      editorCardsHtml +

      '<h2 class="section-heading" id="sec-top5-commands">日常 5 大常用斜線指令（<code>/plan</code>、<code>/grill-me</code>、<code>/goal</code>、<code>/browser</code>、<code>/learn</code>）</h2>' +
      '<p class="section-desc" id="cmd-plan">涵蓋規劃、訪談、長跑完成、實機開瀏覽器驗收與規則記憶；其餘 6 + 1 項官方 IDE 斜線指令（含 <code>/boost</code>、<code>/teamwork</code>、<code>/schedule</code>、<code>/btw</code>、<code>/agy-customizations</code>、<code>/plugin</code>、<code>/usage</code>）與實測 8 項內建 Skills 完整收錄於「<a href="#reference/sec-ref-commands" data-jump-chapter="reference" data-jump-item="sec-ref-commands">完整參考字典</a>」。</p>' +
      '<div class="callout">' +
        '<strong>找不到 <code>/swarm</code> 或其餘進階指令？</strong>' +
        '<div style="margin-bottom:8px;">官方斜線指令總覽表將 <code>/swarm</code> 與 <code>/run-workflow</code> 列於 Antigravity App 與 CLI（2026-12-09 實測獨立版 IDE 亦可直接執行）；本頁先精選日常最常輸入的 5 個核心指令，其餘全數保留在參考頁與多代理進階頁。</div>' +
        '<div class="hero-actions">' +
          '<button type="button" class="decision-row-btn" data-jump-chapter="multi-agent" data-jump-item="swarm">前往第 4 頁查看 /swarm 用法 →</button>' +
          '<button type="button" class="decision-row-btn" data-jump-chapter="reference" data-jump-item="sec-ref-commands">前往第 5 頁查看其餘 6 + 1 指令 →</button>' +
        '</div>' +
      '</div>' +
      top5CardsHtml
    );
  }

  function renderDotScale(scale) {
    var pips = "";
    for (var i = 1; i <= scale.max; i++) {
      pips += '<span class="dot-pip' + (i <= scale.value ? ' is-filled' : '') + '" aria-hidden="true"></span>';
    }
    return (
      '<div class="ma-scale-row">' +
        '<span class="ma-scale-label">' + escapeHtml(scale.label) + '</span>' +
        '<span class="dot-scale" role="img" aria-label="' + escapeHtml(scale.label + ' ' + scale.value + '/' + scale.max + '：' + scale.text) + '">' +
          pips +
        '</span>' +
        '<span class="ma-scale-text">' + escapeHtml(scale.text) + '</span>' +
      '</div>'
    );
  }

  function renderMultiAgentSelector() {
    var cardsHtml = (DATA.multiAgentCards || []).map(function (card) {
      var scalesHtml = (card.scales || []).map(renderDotScale).join("");
      return (
        '<article class="ma-card" id="' + escapeHtml(card.id) + '">' +
          '<div class="ma-card-top">' +
            '<div class="ma-trigger">' + escapeHtml(card.trigger) + '</div>' +
            '<div class="ma-title-row">' +
              '<span class="ma-name">' + escapeHtml(card.name) + '</span>' +
              '<span class="badge ' + escapeHtml(card.badgeClass) + '">' + escapeHtml(card.badge) + '</span>' +
            '</div>' +
          '</div>' +
          '<p class="ma-best-for">' + escapeHtml(card.bestFor) + '</p>' +
          '<div class="ma-scales">' + scalesHtml + '</div>' +
          '<div class="ma-card-foot">' +
            '<button type="button" class="decision-row-btn ma-jump-btn" data-jump-chapter="' + escapeHtml(card.jumpChapter) + '" data-jump-item="' + escapeHtml(card.jumpItem) + '">' +
              escapeHtml(card.jumpLabel) + ' →' +
            '</button>' +
          '</div>' +
        '</article>'
      );
    }).join("");

    var matrixRowsHtml = (DATA.multiAgentMatrix || []).map(function (row) {
      return (
        '<tr>' +
          '<td><code>' + escapeHtml(row.mode) + '</code></td>' +
          '<td>' + escapeHtml(row.bestFor) + '</td>' +
          '<td>' + escapeHtml(row.coordination) + '</td>' +
          '<td>' + escapeHtml(row.verification) + '</td>' +
          '<td>' + escapeHtml(row.horizon) + '</td>' +
          '<td>' + escapeHtml(row.planTier) + '</td>' +
          '<td>' + escapeHtml(row.surfaces) + '</td>' +
        '</tr>'
      );
    }).join("");

    var isOpenAttr = state.depthMode === "advanced" ? " open" : "";

    return (
      '<h2 class="section-heading" id="sec-multi-agent">多代理這幾個，怎麼選？（5 選 1 指南）</h2>' +
      '<p class="section-desc">先看你的需求形狀，一秒選出最省時間與額度的協作模式；相關實作與額度雙開示範可參考 YouTube 影片《<a href="https://www.youtube.com/watch?v=c2TS9O43mx4" target="_blank" rel="noopener noreferrer">Gemini App 跟 Antigravity 額度分開算？雙開協作＋全功能教學</a>》。</p>' +
      '<div class="multi-agent-grid">' + cardsHtml + '</div>' +
      '<details class="advanced-drawer" id="item-multi-agent-matrix"' + isOpenAttr + '>' +
        '<summary class="advanced-drawer-summary">展開五種多代理模式詳細規格對比（協作方式、驗證機制、時間尺度、適用方案）</summary>' +
        '<div class="advanced-drawer-body">' +
          '<div class="table-wrap" style="margin:0;">' +
            '<table class="doc-table matrix-table">' +
              '<thead><tr><th>模式</th><th>最適合情境</th><th>協作方式（Coordination）</th><th>驗證機制（Verification）</th><th>時間尺度（Horizon）</th><th>適用方案（Plan tier）</th><th>支援介面／IDE 備註</th></tr></thead>' +
              '<tbody>' + matrixRowsHtml + '</tbody>' +
            '</table>' +
          '</div>' +
          '<p class="table-scroll-hint matrix-scroll-hint">提示：若表格未顯示全寬，可左右滑動檢視全部 7 個欄位</p>' +
        '</div>' +
      '</details>'
    );
  }

  function renderSwarmDemoShowcase() {
    var demo = DATA.swarmDemoShowcase;
    if (!demo) return "";

    var rolesHtml = (demo.roles || []).map(function (role) {
      var ownsHtml = (role.owns || []).map(function (p) {
        return '<code class="swarm-file-pill">' + escapeHtml(p) + '</code>';
      }).join("");
      return (
        '<article class="swarm-role-card" id="swarm-role-' + escapeHtml(role.id) + '">' +
          '<div class="swarm-role-head">' +
            '<div class="swarm-role-title-wrap">' +
              '<span class="swarm-role-handle">' + escapeHtml(role.handle) + '</span>' +
              '<span class="swarm-role-name">' + escapeHtml(role.roleTitle) + '</span>' +
            '</div>' +
            '<span class="badge ' + escapeHtml(role.badgeClass) + '">' + escapeHtml(role.badge) + '</span>' +
          '</div>' +
          '<div class="swarm-role-meta">' +
            '<div class="swarm-role-row"><strong>擁有檔案（Owns）：</strong><div class="swarm-file-list">' + ownsHtml + '</div></div>' +
            '<div class="swarm-role-row"><strong>禁止觸碰（Avoids）：</strong><span>' + escapeHtml(role.avoids) + '</span></div>' +
            '<div class="swarm-role-row"><strong>完成標準（Done）：</strong><span>' + escapeHtml(role.doneCriteria) + '</span></div>' +
          '</div>' +
        '</article>'
      );
    }).join("");

    var isFileProto = window.location && window.location.protocol === "file:";
    var httpHint = isFileProto
      ? '提醒：目前為 <code>file://</code> 離線檢視，因瀏覽器安全限制無法直接載入 ES Modules；請在專案目錄執行 <code>python3 -m http.server 8080</code> 後開啟試玩，或於 GitHub Pages 線上版直接點擊試玩。'
      : '提示：本專案採用零建置原生 ES Modules（可直接在線上試玩；本機離線開啟時請執行 <code>python3 -m http.server 8080</code>）。';

    return (
      '<section class="swarm-demo-section" aria-labelledby="sec-swarm-demo">' +
        '<h2 class="section-heading" id="sec-swarm-demo">' + escapeHtml(demo.title) + '</h2>' +
        '<p class="section-desc">' + escapeHtml(demo.intro) + '</p>' +
        '<div class="swarm-actions">' +
          '<a href="' + escapeHtml(demo.livePlayUrl) + '" target="_blank" rel="noopener noreferrer" class="btn-primary">直接線上試玩 Sky Glider Demo ↗</a>' +
          '<a href="' + escapeHtml(getSwarmReadmeHref()) + '" target="_blank" rel="noopener noreferrer" class="btn-secondary">檢視原始碼結構 README ↗</a>' +
        '</div>' +
        '<p class="swarm-http-hint">' + httpHint + '</p>' +
        '<div class="swarm-arch-box">' +
          '<div class="swarm-coordinator-bar">' +
            '<div class="swarm-coord-badge-row">' +
              '<span class="swarm-coord-handle">@coordinator</span>' +
              '<span class="swarm-coord-label">Swarm 總協調者</span>' +
            '</div>' +
            '<p class="swarm-coord-note">' + escapeHtml(demo.coordinatorNote) + '</p>' +
          '</div>' +
          '<div class="swarm-board-divider"><span>共享訊息板公開任務卡（Public Briefs · 檔案所有權互不重疊）</span></div>' +
          '<div class="swarm-roles-grid">' + rolesHtml + '</div>' +
        '</div>' +
        '<div class="swarm-prompts-stack">' +
          '<div class="swarm-prompt-card" id="item-swarm-sky-glider-build">' +
            renderPromptBox(demo.buildFromScratchPrompt, "① 從零打造版 /swarm Prompt（派 4 角色由空白資料夾建立）") +
          '</div>' +
          '<div class="swarm-prompt-card" id="item-swarm-sky-glider-extend">' +
            renderPromptBox(demo.extendStarterPrompt, "② 擴充練習版 /swarm Prompt（基於 @samples/swarm-sky-glider/ 加新功能）") +
          '</div>' +
          '<div class="swarm-prompt-card" id="item-swarm-sky-glider-browser">' +
            renderPromptBox(demo.browserVerifyPrompt, "③ /browser 實地開瀏覽器驗收 Prompt（搭配 python3 -m http.server 8080）") +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  function renderComboPlaybook() {
    var cp = DATA.comboPlaybook;
    if (!cp) return "";
    var stagesHtml = (cp.stages || []).map(function (st) {
      return (
        '<article class="quickstart-step" id="item-' + escapeHtml(st.id) + '">' +
          '<div class="quickstart-step-head">' +
            '<span class="step-pill">' + escapeHtml(st.stepLabel) + '</span>' +
            '<h3 style="margin:0;font-size:17px;">' + escapeHtml(st.title) + '</h3>' +
          '</div>' +
          '<p class="feature-summary">' + escapeHtml(st.summary) + '</p>' +
          renderPromptBox(st.prompt, "直接複製執行的接力 Prompt") +
          '<p class="feature-when" style="margin:10px 0 4px;"><strong>什麼時候用：</strong>' + escapeHtml(st.when) + '</p>' +
          '<p class="feature-note" style="margin:0;"><strong>重點提醒：</strong>' + escapeHtml(st.note) + '</p>' +
        '</article>'
      );
    }).join("");

    return (
      '<h2 class="section-heading" id="sec-combo-playbook">' + escapeHtml(cp.title) + '</h2>' +
      '<p class="section-desc">' + escapeHtml(cp.intro) + '</p>' +
      '<div class="callout is-amber">' +
        '<strong>' + escapeHtml(cp.warningTitle) + '</strong>' +
        escapeHtml(cp.warningBody) +
      '</div>' +
      stagesHtml
    );
  }

  function renderMultiAgentPage() {
    var chapter = getChapter("multi-agent");
    var cardsHtml = DATA.advancedNoUiItems.map(function (item) {
      return renderFeatureCard(item);
    }).join("");

    return (
      '<header class="doc-header">' +
        '<h1 class="doc-title">' + escapeHtml(chapter.title) + '</h1>' +
        '<p class="doc-lead">' + escapeHtml(chapter.lead) + '</p>' +
      '</header>' +
      renderDepthStatusBarHtml() +
      '<div class="callout is-amber">' +
        '<strong>官方支援範圍 vs 獨立版 IDE 實測紀錄（2026-12-09）</strong>' +
        '依據 Antigravity 官方文件，<code>/swarm</code> 與 <code>/run-workflow</code> 正式列為 <strong>Antigravity App 與 Antigravity CLI</strong> 支援（App 具備側邊 Swarm 看板，CLI 具備 <code>/swarm board</code> 與 <code>Alt+S</code>）；但於 <strong>2026-12-09 實測獨立版 Antigravity IDE</strong> 已可直接執行 <code>/swarm</code> 與 <code>/run-workflow</code>。若你使用第三方 IDE 擴充套件（VS Code / JetBrains 等）而無法觸發，請在內建終端機執行 <code>agy</code>，或以支援 ACP 的編輯器連接 <code>agy acp</code>。' +
      '</div>' +
      renderMultiAgentSelector() +
      '<h2 class="section-heading" id="sec-advanced-list">/swarm 與 /run-workflow 實戰指令</h2>' +
      cardsHtml +
      renderSwarmDemoShowcase() +
      renderComboPlaybook()
    );
  }

  function renderCheatsheetItemsHtml() {
    var items = getAllPromptItems();
    var cat = state.cheatsheetCategory;
    var q = state.cheatsheetQuery.trim().toLowerCase();

    var filtered = items.filter(function (item) {
      if (cat !== "全部" && item.category !== cat) {
        return false;
      }
      if (!q) return true;
      var advText = item.advanced
        ? [item.advanced.prompt, item.advanced.pitfalls, item.advanced.compare].join(" ")
        : "";
      var haystack = [
        item.name,
        item.title || "",
        item.alias || "",
        item.category,
        item.summary,
        item.when || "",
        item.note || "",
        item.prompt,
        advText
      ].join(" ").toLowerCase();
      return haystack.indexOf(q) !== -1;
    });

    if (filtered.length === 0) {
      return '<div class="search-empty">找不到符合「' + escapeHtml(state.cheatsheetQuery) + '」的 Prompt 範例，請試試其他關鍵字或切換分類。</div>';
    }

    var isOpenAttr = state.depthMode === "advanced" ? " open" : "";

    return filtered.map(function (item) {
      var advDrawer = item.advanced
        ? (
          '<details class="advanced-drawer"' + isOpenAttr + '>' +
            '<summary class="advanced-drawer-summary">查看工程／研究實戰 Prompt、避雷與對比</summary>' +
            '<div class="advanced-drawer-body">' +
              renderPrepBox(item.advanced.prep) +
              renderPromptBox(item.advanced.prompt, "工程／研究實戰 Prompt") +
              '<p class="advanced-meta-block"><strong>踩坑提醒：</strong>' + escapeHtml(item.advanced.pitfalls) + '</p>' +
              '<p class="advanced-meta-block"><strong>相近功能怎麼選：</strong>' + escapeHtml(item.advanced.compare) + '</p>' +
            '</div>' +
          '</details>'
        )
        : "";

      return (
        '<div class="cheatsheet-item">' +
          '<div class="cheatsheet-item-head">' +
            '<div class="cheatsheet-item-title">' +
              '<code>' + escapeHtml(item.name) + '</code>' +
              '<span class="cheatsheet-cat">' + escapeHtml(item.category) + '</span>' +
            '</div>' +
            '<a href="#' + escapeHtml(item.chapterId) + '/' + escapeHtml(item.id) + '" class="topbar-link" data-jump-chapter="' + escapeHtml(item.chapterId) + '" data-jump-item="' + escapeHtml(item.id) + '">看詳細說明</a>' +
          '</div>' +
          (item.when ? '<p class="feature-when" style="margin-bottom:8px;"><strong>使用時機：</strong>' + escapeHtml(item.when) + '</p>' : '') +
          renderPrepBox(item.prep) +
          renderPromptBox(item.prompt, item.summary) +
          (item.note ? '<p class="feature-note" style="margin-top:8px;"><strong>重點：</strong>' + escapeHtml(item.note) + '</p>' : '') +
          advDrawer +
        '</div>'
      );
    }).join("");
  }

  function renderReferencePage() {
    var chapter = getChapter("reference");
    var remainingCmdsHtml = getRemainingCommands().map(function (item) {
      return renderFeatureCard(item);
    }).join("");

    var skillsHtml = DATA.skillGroups.map(function (grp) {
      var itemsHtml = grp.items.map(function (item) {
        return renderFeatureCard(item, "不必背指令的入門自然語言 Prompt");
      }).join("");
      return (
        '<h3 id="' + escapeHtml(grp.id) + '" style="margin:24px 0 6px;font-size:17.5px;">' + escapeHtml(grp.title) + '</h3>' +
        '<p class="section-desc">' + escapeHtml(grp.description) + '</p>' +
        itemsHtml
      );
    }).join("");

    var platformRowsHtml = DATA.platformComparison.map(function (row) {
      return (
        '<tr>' +
          '<td><strong>' + escapeHtml(row.surface) + '</strong></td>' +
          '<td>' + escapeHtml(row.role) + '</td>' +
          '<td>' + escapeHtml(row.highlights) + '</td>' +
        '</tr>'
      );
    }).join("");

    var categories = [
      "全部",
      "安裝與設定",
      "10 分鐘作品與心法",
      "三大符號",
      "日常 5 指令",
      "進階與其他指令",
      "內建 Skills",
      "多代理進階指令",
      "IDE 編輯器操作",
      "網頁導覽範本"
    ];
    var chipsHtml = categories.map(function (cat) {
      var pressed = state.cheatsheetCategory === cat ? "true" : "false";
      return '<button type="button" class="filter-chip" aria-pressed="' + pressed + '" data-filter-cat="' + escapeHtml(cat) + '">' + escapeHtml(cat) + '</button>';
    }).join("");

    var vpHtml = DATA.vitepressTemplates.map(function (tpl) {
      return renderFeatureCard(tpl, "萬用網頁導覽 Prompt 範本");
    }).join("");

    var ew = DATA.extensionWorkshops || {};
    var workshopCardsHtml = (ew.items || []).map(function (w) {
      return (
        '<article class="workshop-card" id="' + escapeHtml(w.id) + '">' +
          '<span class="badge badge-skill" style="width:fit-content;">' + escapeHtml(w.badge) + '</span>' +
          '<h3>' + escapeHtml(w.title) + '</h3>' +
          '<p>' + escapeHtml(w.summary) + '</p>' +
          '<a href="' + escapeHtml(w.url) + '" target="_blank" rel="noopener noreferrer" class="btn-secondary" style="width:100%;justify-content:center;">前往該工作坊單元 ↗</a>' +
        '</article>'
      );
    }).join("");

    var refsHtml = DATA.references.map(function (ref) {
      return '<li><a href="' + escapeHtml(ref.url) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(ref.title) + '</a></li>';
    }).join("");

    return (
      '<header class="doc-header">' +
        '<h1 class="doc-title">' + escapeHtml(chapter.title) + '</h1>' +
        '<p class="doc-lead">' + escapeHtml(chapter.lead) + '</p>' +
      '</header>' +
      renderDepthStatusBarHtml() +

      '<h2 class="section-heading" id="sec-ref-commands">其餘 6 + 1 項官方 IDE 斜線指令（完整參考）</h2>' +
      '<p class="section-desc" id="cmd-exec">包含付費方案進階模式（<code>/boost</code>、<code>/teamwork</code>）、對話內排程／插話／客製化（<code>/schedule</code>、<code>/btw</code>、<code>/agy-customizations</code>、<code>/plugin</code>）以及指定編輯器擴充的 <code>/usage</code>（與第 3 頁 5 項核心指令合計 11 + 1 官方清單）：</p>' +
      '<span id="cmd-tools"></span><span id="cmd-custom"></span><span id="cmd-quota"></span>' +
      remainingCmdsHtml +

      '<h2 class="section-heading" id="sec-ref-skills">IDE 實測可用內建 Skills（全部 8 項）</h2>' +
      '<div class="callout">' +
        '<strong>關於本節 8 項 Skills 清單（2026-12-09 獨立版 IDE 實測觀察）</strong>' +
        '官方文件目前未公開固定「IDE 內建 Skills 完整清單」（且表格將 <code>/antigravity-guide</code> 斜線指令列於 App／CLI），以下 8 項整理自 2026-12-09 獨立版 Antigravity IDE 實測觀察。每回合代理都會看到可用 Skills 的名稱與用途摘要，只要自然語言符合情境就會自動讀取 <code>SKILL.md</code> 執行；也可直接點名該 Skill 名稱強制採用。' +
      '</div>' +
      skillsHtml +

      '<h2 class="section-heading" id="sec-platform">三種介面定位比較（App / CLI / IDE）</h2>' +
      '<p class="section-desc">Antigravity 三個介面共用同一套本機設定根目錄（<code>~/.gemini/config/</code>），但各自的定位與專屬介面功能不同：</p>' +
      '<details class="advanced-drawer" id="drawer-overview-platform">' +
        '<summary class="advanced-drawer-summary">展開三種介面定位比較（IDE / App / CLI）</summary>' +
        '<div class="advanced-drawer-body">' +
          '<div class="table-wrap" style="margin:0;">' +
            '<table class="doc-table table-platform">' +
              '<thead><tr><th>平台介面</th><th>主要定位</th><th>代表性能力</th></tr></thead>' +
              '<tbody>' + platformRowsHtml + '</tbody>' +
            '</table>' +
          '</div>' +
          '<p class="table-scroll-hint" style="margin:4px 0 0;">提示：手機版表格可左右滑動檢視完整欄位</p>' +
        '</div>' +
      '</details>' +

      '<h2 class="section-heading" id="sec-cheatsheet">Prompt 速查表（全站可複製＋即時篩選）</h2>' +
      '<p class="section-desc" id="sec-cheatsheet-list">彙整全手冊入門與進階 Prompt，可按分類或關鍵字快速過濾並一鍵複製：</p>' +
      '<div class="filter-bar">' +
        '<div class="filter-chips" role="group" aria-label="分類篩選">' + chipsHtml + '</div>' +
        '<label for="cheatsheet-search" class="visually-hidden">輸入關鍵字過濾 Prompt</label>' +
        '<input id="cheatsheet-search" type="search" class="filter-input" placeholder="輸入指令名稱、功能或中文關鍵字過濾（例如：記憶翻牌、待確認、Excel、/plan）..." value="' + escapeHtml(state.cheatsheetQuery) + '" />' +
      '</div>' +
      '<div id="cheatsheet-list" class="cheatsheet-list">' + renderCheatsheetItemsHtml() + '</div>' +

      '<h2 class="section-heading" id="sec-vitepress-templates">附錄：把文件做成「VitePress 風格三欄式網頁導覽」範本</h2>' +
      '<p class="section-desc">本導覽網站採用的靜態三欄結構範本收錄於此附錄抽屜，與 IDE 操作主線區隔：</p>' +
      '<details class="advanced-drawer" id="drawer-vitepress-appendix">' +
        '<summary class="advanced-drawer-summary">展開 VitePress 風格三欄式導覽萬用 Prompt 範本（精簡版＋完整版）</summary>' +
        '<div class="advanced-drawer-body">' + vpHtml + '</div>' +
      '</details>' +

      '<h2 class="section-heading" id="sec-workshops">' + escapeHtml(ew.heading || "延伸實作工作坊") + '</h2>' +
      '<p class="section-desc">' + escapeHtml(ew.intro || "") + '</p>' +
      '<div class="workshop-grid">' + workshopCardsHtml + '</div>' +

      '<h2 class="section-heading" id="sec-refs">參考來源與授權條款</h2>' +
      '<ul>' + refsHtml + '</ul>' +
      '<p class="section-desc">授權條款：文件說明採 <strong>CC BY 4.0</strong>，網頁與範例程式採 <strong>MIT License</strong>（詳見 <a href="LICENSE" target="_blank" rel="noopener noreferrer">LICENSE</a>）。</p>'
    );
  }

  function getChapter(id) {
    return DATA.chapters.find(function (c) { return c.id === id; }) || DATA.chapters[0];
  }

  function renderSidebar() {
    var groups = [];
    var groupMap = {};
    DATA.chapters.forEach(function (ch) {
      if (!groupMap[ch.group]) {
        groupMap[ch.group] = [];
        groups.push({ name: ch.group, items: groupMap[ch.group] });
      }
      groupMap[ch.group].push(ch);
    });

    var groupsHtml = groups.map(function (grp) {
      var links = grp.items.map(function (ch) {
        var activeClass = ch.id === state.activeChapterId ? " is-active" : "";
        var count = getChapterCounts(ch.id);
        return (
          '<li>' +
            '<a href="#' + escapeHtml(ch.id) + '" class="sidebar-link' + activeClass + '" data-nav="' + escapeHtml(ch.id) + '">' +
              '<span>' + escapeHtml(ch.title) + '</span>' +
              (count ? '<span class="sidebar-count">' + escapeHtml(count) + '</span>' : '') +
            '</a>' +
          '</li>'
        );
      }).join("");
      return (
        '<div class="sidebar-group">' +
          '<div class="sidebar-group-title">' + escapeHtml(grp.name) + '</div>' +
          '<ul class="sidebar-list">' + links + '</ul>' +
        '</div>'
      );
    }).join("");

    var footerHtml = (
      '<div class="sidebar-footer">' +
        '<a href="' + escapeHtml(getMarkdownGuideHref()) + '" target="_blank" rel="noopener noreferrer" class="sidebar-link">' +
          '<span>閱讀完整 Markdown 手冊</span>' +
          '<span class="sidebar-count">↗</span>' +
        '</a>' +
        '<a href="' + GITHUB_REPO_URL + '" target="_blank" rel="noopener noreferrer" class="sidebar-link">' +
          '<span>GitHub Repository（原始碼）</span>' +
          '<span class="sidebar-count">↗</span>' +
        '</a>' +
      '</div>'
    );

    sidebarLinks.innerHTML = groupsHtml + footerHtml;
  }

  function renderPager() {
    var idx = DATA.chapters.findIndex(function (c) { return c.id === state.activeChapterId; });
    var prev = idx > 0 ? DATA.chapters[idx - 1] : null;
    var next = idx >= 0 && idx < DATA.chapters.length - 1 ? DATA.chapters[idx + 1] : null;
    var html = "";
    if (prev) {
      html += (
        '<a href="#' + escapeHtml(prev.id) + '" class="pager-link" data-nav="' + escapeHtml(prev.id) + '">' +
          '<span class="pager-dir">上一章</span>' +
          '<span class="pager-name">' + escapeHtml(prev.title) + '</span>' +
        '</a>'
      );
    }
    if (next) {
      html += (
        '<a href="#' + escapeHtml(next.id) + '" class="pager-link is-next" data-nav="' + escapeHtml(next.id) + '">' +
          '<span class="pager-dir">下一章</span>' +
          '<span class="pager-name">' + escapeHtml(next.title) + '</span>' +
        '</a>'
      );
    }
    pagerNav.innerHTML = html;
  }

  function buildToc() {
    if (tocObserver) {
      tocObserver.disconnect();
      tocObserver = null;
    }
    var headings = Array.prototype.slice.call(docArticle.querySelectorAll(".section-heading[id]"));
    if (headings.length === 0) {
      tocList.innerHTML = "";
      return;
    }
    tocList.innerHTML = headings.map(function (h, index) {
      return (
        '<li>' +
          '<a href="#' + escapeHtml(state.activeChapterId) + '/' + escapeHtml(h.id) + '" class="toc-link' + (index === 0 ? ' is-active' : '') + '" data-toc="' + escapeHtml(h.id) + '">' +
            escapeHtml(h.textContent) +
          '</a>' +
        '</li>'
      );
    }).join("");

    if ("IntersectionObserver" in window) {
      tocObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            setActiveToc(entry.target.id);
          }
        });
      }, { rootMargin: "-80px 0px -65% 0px", threshold: 0 });
      headings.forEach(function (h) { tocObserver.observe(h); });
    }
  }

  function setActiveToc(id) {
    var links = tocList.querySelectorAll(".toc-link");
    links.forEach(function (link) {
      if (link.getAttribute("data-toc") === id) {
        link.classList.add("is-active");
      } else {
        link.classList.remove("is-active");
      }
    });
  }

  function updateBottomTocFallback() {
    var headings = Array.prototype.slice.call(docArticle.querySelectorAll(".section-heading[id]"));
    if (headings.length === 0) return;
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24) {
      setActiveToc(headings[headings.length - 1].id);
    }
  }

  function updateTopbarLinks() {
    var topLinks = document.querySelectorAll(".topbar-link[data-nav]");
    topLinks.forEach(function (link) {
      if (link.getAttribute("data-nav") === state.activeChapterId) {
        link.classList.add("is-active");
      } else {
        link.classList.remove("is-active");
      }
    });
  }

  function getPageAdvancedItemCount() {
    var drawers = Array.prototype.slice.call(docArticle.querySelectorAll(".advanced-drawer")).filter(function (d) {
      return d.id !== "item-sample-answers";
    });
    var depthOnlyAdv = docArticle.querySelectorAll('[data-depth-only="advanced"]').length;
    return drawers.length + depthOnlyAdv;
  }

  function syncDepthSwitchUI() {
    document.documentElement.dataset.depthMode = state.depthMode;
    var btns = document.querySelectorAll(".depth-btn[data-depth]");
    btns.forEach(function (btn) {
      var pressed = btn.getAttribute("data-depth") === state.depthMode ? "true" : "false";
      btn.setAttribute("aria-pressed", pressed);
    });
    var drawers = docArticle.querySelectorAll(".advanced-drawer");
    drawers.forEach(function (drawer) {
      if (drawer.id === "item-sample-answers") return;
      drawer.open = state.depthMode === "advanced";
    });

    var statusBar = document.getElementById("depth-status-bar");
    if (statusBar) {
      var advCount = getPageAdvancedItemCount();
      if (state.depthMode === "advanced") {
        statusBar.className = "depth-status-bar is-advanced";
        statusBar.innerHTML =
          '<div class="depth-status-info">' +
            '<span class="depth-status-pill is-advanced">目前：進階全開</span>' +
            '<span class="depth-status-text">' +
              (advCount > 0
                ? '已為你展開本頁全部 <strong>' + advCount + '</strong> 處進階實戰、踩坑對比與完整規格'
                : '進階全開模式已啟用') +
            '</span>' +
          '</div>' +
          '<button type="button" class="depth-status-toggle" data-depth="beginner">切回新手精簡</button>';
      } else {
        statusBar.className = "depth-status-bar";
        statusBar.innerHTML =
          '<div class="depth-status-info">' +
            '<span class="depth-status-pill">目前：新手精簡</span>' +
            '<span class="depth-status-text">' +
              (advCount > 0
                ? '已自動摺疊／精簡本頁 <strong>' + advCount + '</strong> 處進階細節，先看懂核心操作即可'
                : '新手精簡模式已啟用') +
            '</span>' +
          '</div>' +
          '<button type="button" class="depth-status-toggle" data-depth="advanced">一鍵展開進階內容</button>';
      }
    }
  }

  function setDepthMode(mode) {
    state.depthMode = mode === "advanced" ? "advanced" : "beginner";
    try {
      localStorage.setItem("agy-ide-guide-depth", state.depthMode);
    } catch (e) {}
    syncDepthSwitchUI();
    var advCount = getPageAdvancedItemCount();
    if (state.depthMode === "advanced") {
      showToast(advCount > 0 ? "已切為「進階全開」（本頁已展開 " + advCount + " 處進階內容）" : "已切為「進階全開」");
    } else {
      showToast(advCount > 0 ? "已切為「新手精簡」（本頁已收合 " + advCount + " 處進階內容）" : "已切為「新手精簡」");
    }
  }

  function buildHashString(chapterId, itemId, openAdv) {
    var base = "#" + chapterId;
    if (itemId) {
      base += "/" + itemId;
    }
    if (openAdv) {
      base += "?adv=1";
    }
    return base;
  }

  function pushHashIfChanged(hashStr) {
    if (window.location.hash !== hashStr) {
      history.pushState(null, "", hashStr);
    }
  }

  function resolveHashRoute(rawHash) {
    var cleaned = (rawHash || "").replace(/^#/, "");
    if (!cleaned) {
      return { chapterId: "start", targetId: null, openAdvanced: false };
    }
    var parts = cleaned.split("?");
    var pathPart = parts[0];
    var queryPart = parts[1] || "";
    var openAdv = queryPart.indexOf("adv=1") !== -1;

    var ch = null;
    var itemSlug = null;
    if (pathPart.indexOf("/") !== -1) {
      var slashParts = pathPart.split("/");
      ch = slashParts[0];
      itemSlug = slashParts[1] || null;
      if (DATA.chapters.some(function (c) { return c.id === ch; })) {
        return { chapterId: ch, targetId: itemSlug, openAdvanced: openAdv };
      }
    } else if (DATA.chapters.some(function (c) { return c.id === pathPart; })) {
      return { chapterId: pathPart, targetId: null, openAdvanced: openAdv };
    } else {
      ch = pathPart;
    }

    // Legacy chapter + section redirects
    if (ch === "overview") {
      if (itemSlug === "sec-dual-track") {
        return { chapterId: "first-project", targetId: null, openAdvanced: openAdv };
      }
      if (itemSlug === "sec-platform" || itemSlug === "drawer-overview-platform") {
        return { chapterId: "reference", targetId: "sec-platform", openAdvanced: true };
      }
      if (itemSlug === "sec-refs") {
        return { chapterId: "reference", targetId: "sec-refs", openAdvanced: openAdv };
      }
      return { chapterId: "start", targetId: itemSlug, openAdvanced: openAdv };
    }
    if (ch === "setup") {
      return { chapterId: "start", targetId: itemSlug || "sec-setup-install", openAdvanced: openAdv };
    }
    if (ch === "quickstart") {
      if (itemSlug === "vp-one-liner" || itemSlug === "vp-standard" || itemSlug === "sec-vitepress-templates" || itemSlug === "drawer-vp-standard") {
        var vpTarget = itemSlug === "drawer-vp-standard" ? "vp-standard" : itemSlug;
        return { chapterId: "reference", targetId: vpTarget, openAdvanced: true };
      }
      return { chapterId: "first-project", targetId: itemSlug, openAdvanced: openAdv };
    }
    if (ch === "symbols") {
      return { chapterId: "daily-core", targetId: itemSlug || "sec-symbols", openAdvanced: openAdv };
    }
    if (ch === "editor-features") {
      return { chapterId: "daily-core", targetId: itemSlug || "sec-editor-ops", openAdvanced: openAdv };
    }
    if (ch === "slash-commands") {
      if (!itemSlug || itemSlug === "cmd-plan") {
        return { chapterId: "daily-core", targetId: itemSlug || "sec-top5-commands", openAdvanced: openAdv };
      }
      if (TOP5_COMMAND_IDS.indexOf(itemSlug.replace(/^item-/, "")) !== -1) {
        return { chapterId: "daily-core", targetId: itemSlug, openAdvanced: openAdv };
      }
      return { chapterId: "reference", targetId: itemSlug, openAdvanced: openAdv };
    }
    if (ch === "builtin-skills") {
      return { chapterId: "reference", targetId: itemSlug || "sec-ref-skills", openAdvanced: openAdv };
    }
    if (ch === "advanced-no-ui") {
      return { chapterId: "multi-agent", targetId: itemSlug, openAdvanced: openAdv };
    }
    if (ch === "cheatsheet") {
      return { chapterId: "reference", targetId: "sec-cheatsheet", openAdvanced: openAdv };
    }

    // Bare item / section anchors
    var stripped = pathPart.replace(/^item-/, "");
    var matchedItem = getAllPromptItems().find(function (it) { return it.id === stripped; });
    if (matchedItem) {
      return { chapterId: matchedItem.chapterId, targetId: matchedItem.id, openAdvanced: openAdv };
    }

    if (pathPart === "sec-setup-install" || pathPart === "sec-setup-layout" || pathPart === "sec-setup-settings" || pathPart === "sec-setup-tools" || pathPart === "sec-glossary" || pathPart === "sec-decision-map" || pathPart === "drawer-setup-advanced-settings" || pathPart === "drawer-setup-rules" || pathPart === "drawer-setup-cross-review" || pathPart === "drawer-setup-gh-login" || pathPart.indexOf("setup-step-") === 0 || pathPart.indexOf("preset-") === 0 || pathPart.indexOf("setting-") === 0) {
      return { chapterId: "start", targetId: pathPart, openAdvanced: openAdv };
    }
    if (pathPart === "sec-memory-game" || pathPart === "sec-memory-verify" || pathPart === "drawer-publish-pages" || pathPart === "sec-four-steps" || pathPart === "sec-samples-pack" || pathPart === "sec-warmup" || pathPart === "sec-dayzero" || pathPart === "sec-dual-track") {
      return { chapterId: "first-project", targetId: pathPart, openAdvanced: openAdv };
    }
    if (pathPart === "sec-combo-lab" || pathPart === "sec-plus-vs-at" || pathPart === "sec-each-symbol" || pathPart === "sec-symbols" || pathPart === "sec-editor-ops" || pathPart === "sec-ide-ops" || pathPart === "sec-top5-commands" || pathPart === "drawer-plus-vs-at" || pathPart === "cmd-plan") {
      return { chapterId: "daily-core", targetId: pathPart, openAdvanced: openAdv };
    }
    if (pathPart === "sec-multi-agent" || pathPart === "sec-swarm-demo" || pathPart === "sec-combo-playbook" || pathPart === "sec-advanced-list" || stripped === "multi-agent-matrix" || pathPart.indexOf("swarm-role-") === 0 || stripped.indexOf("combo-stage-") === 0 || (DATA.multiAgentCards || []).some(function (c) { return c.id === pathPart; })) {
      var advTarget = stripped === "multi-agent-matrix"
        ? "item-multi-agent-matrix"
        : (stripped.indexOf("combo-stage-") === 0 ? "item-" + stripped : pathPart);
      return { chapterId: "multi-agent", targetId: advTarget, openAdvanced: openAdv };
    }
    if (pathPart === "sec-ref-commands" || pathPart === "sec-ref-skills" || pathPart === "sec-platform" || pathPart === "drawer-overview-platform" || pathPart === "sec-cheatsheet" || pathPart === "sec-cheatsheet-list" || pathPart === "sec-vitepress-templates" || pathPart === "drawer-vitepress-appendix" || pathPart === "drawer-vp-standard" || pathPart === "sec-workshops" || pathPart === "sec-refs" || pathPart.indexOf("cmd-") === 0 || pathPart.indexOf("skill-") === 0) {
      return { chapterId: "reference", targetId: pathPart, openAdvanced: openAdv || pathPart === "sec-platform" || pathPart === "sec-vitepress-templates" };
    }

    return { chapterId: "start", targetId: null, openAdvanced: false };
  }

  function highlightElement(target) {
    if (!target) return;
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    target.classList.add("is-highlighted");
    setTimeout(function () {
      target.classList.remove("is-highlighted");
    }, 1800);
  }

  function renderChapter(chapterId, scrollTargetId, openAdvancedTarget) {
    var valid = DATA.chapters.some(function (c) { return c.id === chapterId; });
    state.activeChapterId = valid ? chapterId : "start";

    if (state.activeChapterId === "start") {
      docArticle.innerHTML = renderStartPage();
    } else if (state.activeChapterId === "first-project") {
      docArticle.innerHTML = renderFirstProjectPage();
    } else if (state.activeChapterId === "daily-core") {
      docArticle.innerHTML = renderDailyCorePage();
    } else if (state.activeChapterId === "multi-agent") {
      docArticle.innerHTML = renderMultiAgentPage();
    } else if (state.activeChapterId === "reference") {
      docArticle.innerHTML = renderReferencePage();
    }

    renderSidebar();
    renderPager();
    buildToc();
    updateTopbarLinks();
    syncDepthSwitchUI();
    closeMobileSidebar(false);

    if (scrollTargetId) {
      var target = document.getElementById("item-" + scrollTargetId) || document.getElementById(scrollTargetId);
      if (target) {
        if (target.getAttribute("data-depth-only") === "advanced") {
          target.classList.add("is-force-shown");
        }
        var ancestor = target.tagName === "DETAILS" ? target : target.parentElement;
        while (ancestor) {
          if (ancestor.tagName === "DETAILS") {
            ancestor.open = true;
          }
          ancestor = ancestor.parentElement;
        }
        if (openAdvancedTarget) {
          var drawer = target.classList && target.classList.contains("advanced-drawer")
            ? target
            : target.querySelector(".advanced-drawer");
          if (!drawer && (scrollTargetId === "sec-multi-agent" || scrollTargetId.indexOf("ma-") === 0)) {
            drawer = document.getElementById("item-multi-agent-matrix");
          }
          if (!drawer && scrollTargetId === "sec-platform") {
            drawer = document.getElementById("drawer-overview-platform");
          }
          if (!drawer && scrollTargetId === "sec-vitepress-templates") {
            drawer = document.getElementById("drawer-vitepress-appendix");
          }
          if (drawer) drawer.open = true;
        }
        highlightElement(target);
        return;
      }
    }
    window.scrollTo(0, 0);
  }

  function closeMobileSidebar(restoreFocus) {
    var wasOpen = sidebarEl.classList.contains("is-open");
    sidebarEl.classList.remove("is-open");
    sidebarBackdrop.hidden = true;
    mobileMenuBtn.setAttribute("aria-expanded", "false");
    if (restoreFocus && wasOpen) {
      mobileMenuBtn.focus();
    }
  }

  function openMobileSidebar() {
    sidebarEl.classList.add("is-open");
    sidebarBackdrop.hidden = false;
    mobileMenuBtn.setAttribute("aria-expanded", "true");
    var firstLink = sidebarEl.querySelector(".sidebar-link");
    if (firstLink) {
      firstLink.focus();
    }
  }

  function toggleTheme() {
    var isDark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("agy-ide-guide-theme", isDark ? "dark" : "light");
    } catch (e) {}
  }

  function openSearchModal(triggerEl) {
    state.lastSearchTrigger = triggerEl || document.activeElement;
    state.searchOpen = true;
    searchModal.hidden = false;
    searchInput.value = "";
    updateSearchResults("");
    setTimeout(function () {
      searchInput.focus();
    }, 10);
  }

  function closeSearchModal(restoreFocus) {
    state.searchOpen = false;
    searchModal.hidden = true;
    searchInput.removeAttribute("aria-activedescendant");
    if (restoreFocus !== false && state.lastSearchTrigger && typeof state.lastSearchTrigger.focus === "function") {
      state.lastSearchTrigger.focus();
    }
  }

  function getExtraSearchItems() {
    var extras = [];
    var matrixText = (DATA.multiAgentMatrix || []).map(function (r) {
      return [r.mode, r.bestFor, r.coordination, r.verification, r.horizon, r.planTier, r.surfaces].join(" ");
    }).join(" ");
    var ytRefs = (DATA.references || []).map(function (ref) {
      return ref.title + " " + ref.url;
    }).join(" ");

    extras.push({
      id: "sec-multi-agent",
      chapterId: "multi-agent",
      category: "多代理選擇指南",
      name: "多代理 5 選 1 指南（Subagents / boost / swarm / teamwork / run-workflow）",
      alias: "多代理這幾個，怎麼選？ 雙開協作 實戰教學",
      summary: "依任務範圍、時間尺度與平行結構，一秒選出 Subagents、/boost、/swarm、/teamwork 或 /run-workflow（附 YouTube 雙開教學）。",
      when: "一件小事丟到背景做 問題很難但範圍不大 工作量大但切得開 幾小時到幾天的大工程 同一件事對很多檔案各做一次 " + ytRefs,
      note: "",
      prompt: "",
      advanced: {
        prompt: "Coordination Verification Horizon Plan tier 協作方式 驗證機制 時間尺度 適用方案",
        pitfalls: matrixText,
        compare: ""
      }
    });

    (DATA.multiAgentCards || []).forEach(function (card, idx) {
      var mRow = (DATA.multiAgentMatrix || [])[idx] || null;
      var scalesText = (card.scales || []).map(function (s) {
        return s.label + " " + s.text;
      }).join(" ");
      extras.push({
        id: card.id,
        chapterId: "multi-agent",
        category: "多代理 5 選 1",
        name: card.name,
        alias: card.trigger,
        summary: card.trigger + " → " + card.bestFor,
        when: scalesText + " " + card.badge,
        note: "",
        prompt: "",
        advanced: mRow ? {
          prompt: mRow.coordination + " " + mRow.verification,
          pitfalls: "Horizon " + mRow.horizon + " Plan tier " + mRow.planTier + " " + mRow.surfaces,
          compare: mRow.bestFor
        } : null
      });
    });

    if (DATA.setupGuide) {
      extras.push({
        id: "sec-setup-install",
        chapterId: "start",
        category: "安裝與設定",
        name: "下載安裝 Antigravity IDE (Standalone)、個人 Gmail 與開資料夾",
        alias: "x64 ARM64 Apple Silicon Intel File Open Folder Download ZIP antigravity-ide-guide Claude Code Codex",
        summary: "下載 Antigravity IDE (Standalone) 而非 App / CLI、檢查 Windows/Mac 架構、用個人 Gmail 登入並以 File → Open Folder 開啟資料夾。",
        when: "第一次安裝 Antigravity IDE、取得 antigravity-ide-guide/ 或想加裝 Claude Code / Codex 交叉審查擴充套件時。",
        note: "",
        prompt: "",
        advanced: null
      });
      extras.push({
        id: "sec-setup-layout",
        chapterId: "start",
        category: "安裝與設定",
        name: "四區塊 IDE 介面圖與 Secondary Side Bar 右側配置",
        alias: "View Appearance Secondary Side Bar Files Explorer Editor Right Agent Panel Far-Right Agent Icons Thinking Level",
        summary: "認識 Files Explorer、Editor、Right Agent Panel 與 Far-Right Agent Icons，並透過 View → Appearance → Secondary Side Bar 把對話與終端機移至右側。",
        when: "想整理 IDE 版面動線、切換 Low / Medium / High / Extra Thinking Level 時。",
        note: "",
        prompt: "",
        advanced: null
      });
      extras.push({
        id: "sec-setup-settings",
        chapterId: "start",
        category: "安裝與設定",
        name: "權限預設（Request Review / Auto / Turbo）與 Accept / Run 操作",
        alias: "Request Review Auto Turbo Allow Ask Deny read_file write_file command read_url execute_url download_url mcp Accept Run sudo macOS",
        summary: "比較 Request Review（預設最安全）、Auto（不開放企業／商業帳號）、Turbo 與 Allow / Ask / Deny 7 類規則；認識 Accept / Run 核准與 macOS 隱藏密碼提示。",
        when: "剛裝好要選擇安全權限模式，或第一次看到 Run 按鈕與終端機密碼提示時。",
        note: "",
        prompt: "",
        advanced: null
      });
      extras.push({
        id: "drawer-setup-advanced-settings",
        chapterId: "start",
        category: "安裝與設定",
        name: "IDE + App 共用核心設定 vs App 專屬開關對照（Interface Layout / Prevent Sleep）",
        alias: "Interface Layout Knowledge Work Software Engineering Prevent Sleep Terminal Sandbox Orchestrator Executor Queued Messages Thinking Level Low Medium High Extra",
        summary: "釐清 Interface Layout（Knowledge Work / Software Engineering）與 Prevent Sleep 為 App-Only 設定，IDE 使用者改用 View → Appearance 與系統電源設定；說明 IDE Terminal Sandbox 預設關閉。",
        when: "在 Standalone IDE 找不到 Interface Layout、Prevent Sleep，或想設定 Terminal Sandbox / Orchestrator 分工時。",
        note: "",
        prompt: "",
        advanced: null
      });
    }

    if (DATA.glossaryAndTroubleshooting) {
      var gt = DATA.glossaryAndTroubleshooting;
      extras.push({
        id: "sec-glossary",
        chapterId: "start",
        category: "安裝與設定",
        name: gt.heading,
        alias: "名詞小辭典 常見排錯表 PowerShell sudo PATH Request Review @ 找不到",
        summary: "用白話解釋 Prompt、工作區、Accept/Run、Diff、終端機與常見新手排錯對策。",
        when: "剛入門看到專有名詞或遇上終端機權限、PATH、密碼輸入沒反應時。",
        note: "",
        prompt: "",
        advanced: null
      });
    }

    if (DATA.swarmDemoShowcase) {
      var demo = DATA.swarmDemoShowcase;
      extras.push({
        id: "sec-swarm-demo",
        chapterId: "multi-agent",
        category: "Swarm 實戰 Demo",
        name: "Sky Glider /swarm 多模組實戰 Demo（@coordinator）",
        alias: "天際滑翔小遊戲 samples/swarm-sky-glider/",
        summary: demo.intro,
        when: demo.coordinatorNote + " " + demo.livePlayUrl + " " + demo.readmeUrl,
        note: "",
        prompt: "",
        advanced: null
      });
      (demo.roles || []).forEach(function (role) {
        extras.push({
          id: "swarm-role-" + role.id,
          chapterId: "multi-agent",
          category: "Swarm 角色任務卡",
          name: role.handle + " — " + role.roleTitle + "（Sky Glider）",
          alias: (role.owns || []).join(" "),
          summary: "擁有 " + (role.owns || []).join("、") + "；" + role.doneCriteria,
          when: role.avoids,
          note: "",
          prompt: "",
          advanced: null
        });
      });
    }

    if (DATA.comboPlaybook) {
      var cp = DATA.comboPlaybook;
      extras.push({
        id: "sec-combo-playbook",
        chapterId: "multi-agent",
        category: "三階段接力流程",
        name: cp.title,
        alias: "接力 混用 /boost /swarm /plan /grill-me",
        summary: cp.intro,
        when: cp.warningTitle + "：" + cp.warningBody,
        note: "",
        prompt: "",
        advanced: null
      });
    }

    if (DATA.extensionWorkshops && DATA.extensionWorkshops.items) {
      extras.push({
        id: "sec-workshops",
        chapterId: "reference",
        category: "延伸實作工作坊",
        name: DATA.extensionWorkshops.heading,
        alias: "Vite 記憶翻牌 frontend-design Office 核銷憑證 voucher OCR",
        summary: DATA.extensionWorkshops.intro,
        when: DATA.extensionWorkshops.items.map(function (w) { return w.title + " " + w.summary; }).join(" "),
        note: "",
        prompt: "",
        advanced: null
      });
    }

    return extras;
  }

  function updateSearchResults(query) {
    var q = query.trim().toLowerCase();
    var all = getAllPromptItems();
    var searchable = q ? all.concat(getExtraSearchItems()) : all;
    var matched = [];
    if (!q) {
      matched = all.slice(0, 12).map(function (item) {
        return { item: item, matchedAdvanced: false };
      });
    } else {
      var scored = [];
      searchable.forEach(function (item, idx) {
        var nameLower = (item.name || "").toLowerCase();
        var titleLower = (item.title || "").toLowerCase();
        var aliasLower = (item.alias || "").toLowerCase();
        var firstToken = nameLower.split(/[\s（(]/)[0];

        var basicText = [
          nameLower,
          titleLower,
          aliasLower,
          item.category || "",
          item.summary || "",
          item.when || "",
          item.note || "",
          item.prompt || ""
        ].join(" ").toLowerCase();
        var advText = item.advanced
          ? [item.advanced.prompt || "", item.advanced.pitfalls || "", item.advanced.compare || ""].join(" ").toLowerCase()
          : "";
        var inBasic = basicText.indexOf(q) !== -1;
        var inAdv = advText.indexOf(q) !== -1;
        if (!inBasic && !inAdv) return;

        var score = inBasic ? 10 : 5;
        if (nameLower === q || firstToken === q) {
          score = 100;
        } else if (nameLower.indexOf(q) === 0) {
          score = 65;
        } else if (nameLower.indexOf(q) !== -1) {
          score = 40;
        } else if (aliasLower.indexOf(q) !== -1 || titleLower.indexOf(q) !== -1) {
          score = 25;
        }

        scored.push({
          entry: { item: item, matchedAdvanced: !inBasic && inAdv },
          score: score,
          idx: idx
        });
      });
      scored.sort(function (a, b) {
        if (b.score !== a.score) return b.score - a.score;
        return a.idx - b.idx;
      });
      matched = scored.slice(0, 18).map(function (s) { return s.entry; });
    }

    state.searchResults = matched;
    state.searchSelectedIndex = 0;
    renderSearchResultsList();
  }

  function renderSearchResultsList() {
    if (state.searchResults.length === 0) {
      searchResultsEl.innerHTML = '<div class="search-empty">沒有符合的指令、Skill 或 Prompt 範例。</div>';
      searchInput.removeAttribute("aria-activedescendant");
      return;
    }
    searchResultsEl.innerHTML = state.searchResults.map(function (entry, idx) {
      var item = entry.item;
      var isSelected = idx === state.searchSelectedIndex;
      var selectedClass = isSelected ? " is-selected" : "";
      var tag = entry.matchedAdvanced ? item.category + " · 進階實戰" : item.category;
      return (
        '<button type="button" id="search-opt-' + idx + '" role="option" aria-selected="' + (isSelected ? "true" : "false") + '" class="search-result-btn' + selectedClass + '" data-result-idx="' + idx + '">' +
          '<div class="search-result-top">' +
            '<span class="search-result-name">' + escapeHtml(item.name) + '</span>' +
            '<span class="search-result-section">' + escapeHtml(tag) + '</span>' +
          '</div>' +
          '<div class="search-result-desc">' + escapeHtml(item.summary) + '</div>' +
        '</button>'
      );
    }).join("");

    searchInput.setAttribute("aria-activedescendant", "search-opt-" + state.searchSelectedIndex);
    var activeOpt = document.getElementById("search-opt-" + state.searchSelectedIndex);
    if (activeOpt && typeof activeOpt.scrollIntoView === "function") {
      activeOpt.scrollIntoView({ block: "nearest" });
    }
  }

  function selectSearchResult(idx) {
    var entry = state.searchResults[idx];
    if (!entry) return;
    var item = entry.item;
    closeSearchModal(false);
    if (item.id && item.id.indexOf("scenario-") === 0) {
      state.activeScenarioId = item.id.replace("scenario-", "");
      pushHashIfChanged("#daily-core/sec-combo-lab");
      renderChapter("daily-core", "sec-combo-lab", false);
      return;
    }
    pushHashIfChanged(buildHashString(item.chapterId, item.id, entry.matchedAdvanced));
    renderChapter(item.chapterId, item.id, entry.matchedAdvanced);
  }

  function switchScenarioInPlace(scenarioId, focusTab) {
    state.activeScenarioId = scenarioId;
    var existing = document.getElementById("sec-symbol-lab");
    if (!existing) {
      renderChapter("daily-core", "sec-combo-lab", false);
      return;
    }
    existing.outerHTML = renderSymbolLab();
    if (focusTab) {
      var newTab = document.querySelector('#sec-symbol-lab [data-scenario="' + scenarioId + '"]');
      if (newTab) newTab.focus();
    }
  }

  function updateCheatsheetCategoryInPlace(cat) {
    state.cheatsheetCategory = cat;
    var chips = document.querySelectorAll(".filter-chip[data-filter-cat]");
    chips.forEach(function (chip) {
      chip.setAttribute("aria-pressed", chip.getAttribute("data-filter-cat") === cat ? "true" : "false");
    });
    var listEl = document.getElementById("cheatsheet-list");
    if (listEl) {
      listEl.innerHTML = renderCheatsheetItemsHtml();
      syncDepthSwitchUI();
    }
  }

  // Global Event Delegation
  document.addEventListener("click", function (ev) {
    var depthBtn = ev.target.closest("button[data-depth]");
    if (depthBtn) {
      setDepthMode(depthBtn.getAttribute("data-depth"));
      return;
    }

    var navLink = ev.target.closest("[data-nav]");
    if (navLink) {
      ev.preventDefault();
      var chId = navLink.getAttribute("data-nav");
      pushHashIfChanged("#" + chId);
      renderChapter(chId);
      return;
    }

    var jumpLink = ev.target.closest("[data-jump-chapter]");
    if (jumpLink) {
      ev.preventDefault();
      var targetCh = jumpLink.getAttribute("data-jump-chapter");
      var targetItem = jumpLink.getAttribute("data-jump-item");
      if (targetItem && targetItem.indexOf("scenario-") === 0) {
        state.activeScenarioId = targetItem.replace("scenario-", "");
        pushHashIfChanged("#daily-core/sec-combo-lab");
        renderChapter("daily-core", "sec-combo-lab", false);
      } else {
        pushHashIfChanged(buildHashString(targetCh, targetItem, false));
        renderChapter(targetCh, targetItem, false);
      }
      return;
    }

    var tocLink = ev.target.closest("[data-toc]");
    if (tocLink) {
      ev.preventDefault();
      var secId = tocLink.getAttribute("data-toc");
      var secEl = document.getElementById(secId);
      if (secEl) {
        pushHashIfChanged("#" + state.activeChapterId + "/" + secId);
        secEl.scrollIntoView({ behavior: "smooth", block: "start" });
        setActiveToc(secId);
      }
      return;
    }

    var copyBtn = ev.target.closest("[data-copy]");
    if (copyBtn) {
      copyText(copyBtn.getAttribute("data-copy"), copyBtn);
      return;
    }

    var scenarioTab = ev.target.closest("[data-scenario]");
    if (scenarioTab) {
      switchScenarioInPlace(scenarioTab.getAttribute("data-scenario"), false);
      return;
    }

    var filterChip = ev.target.closest("[data-filter-cat]");
    if (filterChip) {
      updateCheatsheetCategoryInPlace(filterChip.getAttribute("data-filter-cat"));
      return;
    }

    var resultBtn = ev.target.closest("[data-result-idx]");
    if (resultBtn) {
      var idx = parseInt(resultBtn.getAttribute("data-result-idx"), 10);
      selectSearchResult(idx);
      return;
    }

    if (ev.target === searchModal) {
      closeSearchModal(true);
    }
  });

  document.addEventListener("input", function (ev) {
    if (ev.target && ev.target.id === "cheatsheet-search") {
      state.cheatsheetQuery = ev.target.value;
      var listEl = document.getElementById("cheatsheet-list");
      if (listEl) {
        listEl.innerHTML = renderCheatsheetItemsHtml();
        syncDepthSwitchUI();
      }
    } else if (ev.target === searchInput) {
      updateSearchResults(searchInput.value);
    }
  });

  document.addEventListener("keydown", function (ev) {
    if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === "k") {
      ev.preventDefault();
      if (state.searchOpen) {
        closeSearchModal(true);
      } else {
        openSearchModal(document.activeElement);
      }
      return;
    }

    // Symbol Lab keyboard ArrowLeft / ArrowRight on tabs
    var activeTab = document.activeElement && document.activeElement.closest && document.activeElement.closest(".symbol-tab[data-tab-index]");
    if (activeTab && (ev.key === "ArrowLeft" || ev.key === "ArrowRight")) {
      ev.preventDefault();
      var currentIdx = parseInt(activeTab.getAttribute("data-tab-index"), 10);
      var total = DATA.symbolScenarios.length;
      var nextIdx = ev.key === "ArrowRight" ? (currentIdx + 1) % total : (currentIdx - 1 + total) % total;
      switchScenarioInPlace(DATA.symbolScenarios[nextIdx].id, true);
      return;
    }

    if (sidebarEl.classList.contains("is-open") && ev.key === "Escape") {
      ev.preventDefault();
      closeMobileSidebar(true);
      return;
    }

    if (!state.searchOpen) return;

    if (ev.key === "Tab") {
      var focusable = [searchInput, closeSearchBtn].concat(
        Array.prototype.slice.call(searchResultsEl.querySelectorAll(".search-result-btn"))
      );
      var idx = focusable.indexOf(document.activeElement);
      ev.preventDefault();
      if (ev.shiftKey) {
        var prevEl = idx <= 0 ? focusable[focusable.length - 1] : focusable[idx - 1];
        prevEl.focus();
      } else {
        var nextEl = idx === -1 || idx >= focusable.length - 1 ? focusable[0] : focusable[idx + 1];
        nextEl.focus();
      }
      return;
    }

    if (ev.key === "Escape") {
      ev.preventDefault();
      closeSearchModal(true);
    } else if (ev.key === "ArrowDown") {
      ev.preventDefault();
      if (state.searchResults.length > 0) {
        state.searchSelectedIndex = (state.searchSelectedIndex + 1) % state.searchResults.length;
        renderSearchResultsList();
      }
    } else if (ev.key === "ArrowUp") {
      ev.preventDefault();
      if (state.searchResults.length > 0) {
        state.searchSelectedIndex = (state.searchSelectedIndex - 1 + state.searchResults.length) % state.searchResults.length;
        renderSearchResultsList();
      }
    } else if (ev.key === "Enter") {
      ev.preventDefault();
      selectSearchResult(state.searchSelectedIndex);
    }
  });

  mobileMenuBtn.addEventListener("click", function () {
    if (sidebarEl.classList.contains("is-open")) {
      closeMobileSidebar(true);
    } else {
      openMobileSidebar();
    }
  });
  sidebarBackdrop.addEventListener("click", function () {
    closeMobileSidebar(true);
  });
  themeToggleBtn.addEventListener("click", toggleTheme);
  openSearchBtn.addEventListener("click", function () {
    openSearchModal(openSearchBtn);
  });
  closeSearchBtn.addEventListener("click", function () {
    closeSearchModal(true);
  });

  window.addEventListener("scroll", updateBottomTocFallback, { passive: true });

  window.addEventListener("hashchange", function () {
    var route = resolveHashRoute(window.location.hash);
    renderChapter(route.chapterId, route.targetId, route.openAdvanced);
  });

  if (markdownGuideLink) {
    markdownGuideLink.setAttribute("href", getMarkdownGuideHref());
  }

  if (/Mac|iPhone|iPad|iPod/i.test(navigator.platform || "")) {
    var kbd = document.getElementById("search-shortcut-hint");
    if (kbd) kbd.textContent = "⌘ K";
  }

  var initialRoute = resolveHashRoute(window.location.hash);
  renderChapter(initialRoute.chapterId, initialRoute.targetId, initialRoute.openAdvanced);
})();
