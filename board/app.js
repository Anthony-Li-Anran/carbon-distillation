/* Carbon Distillation Training Board — Application Controller */
(function (global) {
  "use strict";

  const STORAGE_KEY_DATA = "cd-board-workspace-v1";
  const STORAGE_KEY_THEME = "cd-board-theme";
  const STORAGE_KEY_LANG = "cd-board-lang";
  const STORAGE_KEY_ALIAS = "cd-board-alias";

  const state = {
    lang: global.CD_I18N.detectLang(),
    theme: "parchment",
    sourceMode: "demo", // demo | embedded | local | hash
    demoKey: "coffee",
    checkpoints: [],
    activeId: null,
    selectedPhase: null,
    evidenceFilter: "all",
    diffMode: false,
    diffBaseId: null,
    diffTargetId: null,
    cardRatio: "3:4",
    cardTheme: "parchment",
    cardAlias: "",
    cardPrivacy: true,
    cardMaskGoal: false
  };

  function $(id) { return document.getElementById(id); }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function t() {
    return global.CD_I18N.dict[state.lang];
  }

  function activeCheckpoint() {
    if (!state.checkpoints.length) return null;
    const found = state.checkpoints.find(function (c) { return c.id === state.activeId; });
    return found || state.checkpoints[state.checkpoints.length - 1];
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = $("toast");
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.hidden = true; }, 2800);
  }

  function saveWorkspace() {
    try {
      if (state.sourceMode === "local") {
        global.localStorage.setItem(STORAGE_KEY_DATA, JSON.stringify(state.checkpoints));
      }
    } catch (_) {
      /* ignore quota errors */
    }
  }

  function loadInitialData() {
    try {
      const savedTheme = global.localStorage.getItem(STORAGE_KEY_THEME);
      if (savedTheme === "dark" || savedTheme === "parchment") {
        state.theme = savedTheme;
      }
      const savedAlias = global.localStorage.getItem(STORAGE_KEY_ALIAS);
      if (savedAlias) state.cardAlias = savedAlias;
    } catch (_) { /* ignore */ }
    state.cardTheme = state.theme;

    /* 1. Embedded data injected by tools/board.py (WorkBuddy / DeepSeek Harness / offline file) */
    const embedEl = $("cd-embedded-data");
    if (embedEl && embedEl.textContent && embedEl.textContent.trim() !== "null") {
      try {
        const parsed = JSON.parse(embedEl.textContent);
        const list = Array.isArray(parsed) ? parsed : [parsed];
        const valid = list.filter(function (item) {
          return global.CD_SCHEMA.validateCheckpoint(item).valid;
        });
        if (valid.length > 0) {
          state.sourceMode = "embedded";
          state.checkpoints = global.CD_SCHEMA.deduplicateCheckpoints(valid);
          state.activeId = state.checkpoints[state.checkpoints.length - 1].id;
          return;
        }
      } catch (e) {
        console.warn("Embedded checkpoint JSON could not be parsed:", e);
      }
    }

    /* 2. URL hash #c= base64url JSON (pure client-side) */
    if (global.location.hash && global.location.hash.startsWith("#c=")) {
      try {
        const b64 = global.location.hash.slice(3).replace(/-/g, "+").replace(/_/g, "/");
        const bin = atob(b64);
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        const decoded = new TextDecoder().decode(bytes);
        const res = global.CD_SCHEMA.extractCheckpointsFromText(decoded);
        if (res.checkpoints.length > 0) {
          state.sourceMode = "hash";
          state.checkpoints = global.CD_SCHEMA.deduplicateCheckpoints(res.checkpoints.map(function (r) { return r.data; }));
          state.activeId = state.checkpoints[state.checkpoints.length - 1].id;
          return;
        }
      } catch (_) { /* ignore invalid hash */ }
    }

    /* 3. Browser localStorage */
    try {
      const saved = global.localStorage.getItem(STORAGE_KEY_DATA);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const valid = parsed.filter(function (c) { return global.CD_SCHEMA.validateCheckpoint(c).valid; });
          if (valid.length > 0) {
            state.sourceMode = "local";
            state.checkpoints = global.CD_SCHEMA.deduplicateCheckpoints(valid);
            state.activeId = state.checkpoints[state.checkpoints.length - 1].id;
            return;
          }
        }
      }
    } catch (_) { /* ignore */ }

    /* 4. Built-in demo */
    loadDemo("coffee");
  }

  function loadDemo(key, preserveSelection) {
    const langSet = global.CD_DEMO[state.lang] || global.CD_DEMO.zh;
    const demo = langSet[key] || langSet.coffee;
    const prevActive = preserveSelection ? state.activeId : null;
    const prevBase = preserveSelection ? state.diffBaseId : null;
    const prevTarget = preserveSelection ? state.diffTargetId : null;
    state.sourceMode = "demo";
    state.demoKey = demo.id;
    state.checkpoints = demo.checkpoints.map(function (c) { return JSON.parse(JSON.stringify(c)); });
    const hasPrevActive = prevActive && state.checkpoints.some(function (c) { return c.id === prevActive; });
    state.activeId = hasPrevActive ? prevActive : state.checkpoints[state.checkpoints.length - 1].id;
    if (!preserveSelection) {
      state.selectedPhase = null;
      state.evidenceFilter = "all";
    }
    state.diffBaseId = (prevBase && state.checkpoints.some(function (c) { return c.id === prevBase; }))
      ? prevBase
      : (state.checkpoints.length > 1 ? state.checkpoints[0].id : null);
    state.diffTargetId = (prevTarget && state.checkpoints.some(function (c) { return c.id === prevTarget; }))
      ? prevTarget
      : state.activeId;
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const dict = t();
    $("btn-theme").textContent = state.theme === "parchment" ? dict.btnThemeDark : dict.btnThemeParchment;
  }

  function renderStaticStrings() {
    const d = t();
    document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
    document.title = d.brandTitle + " · " + d.brandSubtitle;

    $("brand-title").textContent = d.brandTitle;
    $("brand-tagline").textContent = d.brandTagline;
    $("btn-import").textContent = d.btnImport;
    $("btn-model-card").textContent = d.btnModelCard;
    $("btn-lang").textContent = d.btnLangToggle;
    applyTheme();

    $("drop-overlay-text").textContent = d.dropOverlay;
    $("demo-switcher-label").textContent = d.demoSwitcherLabel;
    const demoSel = $("demo-select");
    demoSel.innerHTML =
      '<option value="coffee">' + escapeHtml(d.demoCoffee) + "</option>" +
      '<option value="notices">' + escapeHtml(d.demoNotices) + "</option>" +
      '<option value="example">' + escapeHtml(d.demoExample) + "</option>";
    demoSel.value = state.demoKey;
    $("btn-reset-demo").textContent = d.btnClearWorkspace;

    $("hero-step-label").textContent = d.stepLabel;
    $("btn-copy-resume").textContent = d.btnResume;
    $("btn-download-json").textContent = d.btnDownloadJson;

    $("sec-lineage").textContent = d.secLineage;
    $("sec-lineage-sub").textContent = d.secLineageSub;
    $("leg-export").textContent = d.lineageLegendExport;
    $("leg-frozen").textContent = d.lineageLegendFrozen;
    $("leg-active").textContent = d.lineageLegendActive;
    $("leg-diff").textContent = d.lineageLegendDiff;
    $("diff-title").textContent = d.diffTitle;
    $("diff-pick-hint").textContent = d.diffPickHint;
    $("diff-base-label").textContent = d.diffBase;
    $("diff-target-label").textContent = d.diffTarget;

    $("sec-lifecycle").textContent = d.secLifecycle;
    $("sec-lifecycle-sub").textContent = d.secLifecycleSub;

    $("sec-evidence").textContent = d.secEvidence;
    $("sec-evidence-sub").textContent = d.secEvidenceSub;
    $("ev-filter-all").textContent = d.evFilterAll;
    $("ev-filter-indep").textContent = d.evFilterIndep;
    $("ev-filter-assist").textContent = d.evFilterAssist;
    $("ev-filter-unspec").textContent = d.evFilterUnspec;

    $("sec-cockpit").textContent = d.secCockpit;
    $("sec-cockpit-sub").textContent = d.secCockpitSub;
    $("lbl-cur-main").textContent = d.curMain;
    $("lbl-cur-pending").textContent = d.curPending;
    $("lbl-cur-help").textContent = d.curHelp;
    $("lbl-cur-needs").textContent = d.curNeeds;
    $("lbl-cur-stack").textContent = d.curStack;
    $("lbl-strat-method").textContent = d.stratMethod;
    $("lbl-strat-reason").textContent = d.stratReason;
    $("lbl-strat-expect").textContent = d.stratExpect;
    $("lbl-strat-next").textContent = d.stratNext;
    $("lbl-unk-title").textContent = d.unkTitle;

    $("sec-dataset").textContent = d.secDataset;
    $("sec-dataset-sub").textContent = d.secDatasetSub;

    $("footer-text").textContent = d.footerText;
    $("footer-repo").textContent = d.footerRepo;
    $("footer-schema").textContent = d.footerSchema;
    $("footer-cmd").textContent = d.footerHostTip;

    // Import modal
    $("import-title").textContent = d.importTitle;
    $("import-desc").textContent = d.importDesc;
    $("import-textarea").placeholder = d.importPlaceholder;
    $("import-file-label").textContent = d.importFileLabel;
    $("import-cancel").textContent = d.btnClose;
    $("import-btn-append").textContent = d.importBtnAppend;
    $("import-btn-replace").textContent = d.importBtnReplace;

    // Doctor modal
    $("doctor-title").textContent = d.doctorTitle;
    $("doctor-close").textContent = d.btnClose;

    // Model card modal
    $("card-title").textContent = d.cardTitle;
    $("card-desc").textContent = d.cardDesc;
    $("lbl-card-alias").textContent = d.cardAliasLabel;
    $("card-alias").placeholder = d.cardAliasPlaceholder;
    $("lbl-card-ratio").textContent = d.cardRatioLabel;
    $("btn-ratio-34").textContent = d.cardRatio34;
    $("btn-ratio-169").textContent = d.cardRatio169;
    $("lbl-card-theme").textContent = d.cardThemeLabel;
    $("btn-ctheme-parchment").textContent = d.cardThemeParchment;
    $("btn-ctheme-dark").textContent = d.cardThemeDark;
    $("lbl-card-privacy").textContent = d.cardPrivacyLabel;
    $("hint-card-privacy").textContent = d.cardPrivacyHint;
    $("lbl-card-mask-goal").textContent = d.cardMaskGoalLabel;
    $("card-disclaimer").textContent = d.cardDisclaimer;
    $("card-btn-download").textContent = d.cardBtnDownload;
    $("card-btn-copy").textContent = d.cardBtnCopy;
  }

  function renderModeStrip() {
    const d = t();
    const badge = $("mode-badge");
    const hint = $("mode-hint");
    badge.className = "mode-badge";

    if (state.sourceMode === "embedded") {
      badge.textContent = d.modeEmbedded;
      badge.classList.add("is-embedded");
      hint.textContent = d.modeEmbeddedHint;
      $("demo-switcher-wrap").hidden = true;
      $("btn-reset-demo").hidden = false;
    } else if (state.sourceMode === "local") {
      badge.textContent = d.modeLocal;
      badge.classList.add("is-local");
      hint.textContent = d.modeLocalHint;
      $("demo-switcher-wrap").hidden = true;
      $("btn-reset-demo").hidden = false;
    } else if (state.sourceMode === "hash") {
      badge.textContent = d.modeHash;
      badge.classList.add("is-local");
      hint.textContent = d.modeHashHint;
      $("demo-switcher-wrap").hidden = true;
      $("btn-reset-demo").hidden = false;
    } else {
      badge.textContent = d.modeDemo;
      hint.textContent = d.modeDemoHint;
      $("demo-switcher-wrap").hidden = false;
      $("btn-reset-demo").hidden = true;
    }
  }

  function renderHero(cp, validation, evSummary) {
    const d = t();
    $("hero-run").textContent = d.runLabel + " " + cp.run;
    $("hero-id").textContent = cp.id;

    const kindEl = $("hero-kind");
    kindEl.textContent = cp.kind === "frozen" ? d.kindFrozen : d.kindExport;
    kindEl.className = "chip " + (cp.kind === "frozen" ? "chip-frozen" : "chip-export");

    const labelEl = $("hero-label");
    if (cp.label) {
      labelEl.hidden = false;
      labelEl.textContent = cp.label;
    } else {
      labelEl.hidden = true;
    }

    $("hero-parent").textContent = cp.parent
      ? (d.parentLabel + ": " + cp.parent)
      : d.rootLabel;

    $("hero-goal").textContent = cp.config.goal;
    $("hero-step").textContent = String(cp.step);

    const seal = $("hero-seal");
    seal.className = "wax-seal is-" + cp.status;
    $("hero-seal-text").textContent = d.statusSealMap[cp.status] || cp.status;

    const docBtn = $("btn-doctor");
    docBtn.className = "doctor-pill";
    if (!validation.valid) {
      docBtn.classList.add("has-err");
      docBtn.textContent = "✕ " + d.doctorFail + " (" + validation.errors.length + ")";
    } else if (validation.warnings.length > 0) {
      docBtn.classList.add("has-warn");
      docBtn.textContent = "⚠ " + d.doctorWarn + " (" + validation.warnings.length + ")";
    } else {
      docBtn.textContent = "✓ " + d.doctorPass;
    }

    $("hero-ev-summary").textContent =
      d.evTagIndep + " " + evSummary.independent + " · " +
      d.evTagAssist + " " + evSummary.assisted + " · " +
      d.evTagUnspec + " " + evSummary.unspecified;
  }

  function renderLineage(cp) {
    const d = t();
    const wrap = $("lineage-graph-wrap");
    const diffBtn = $("btn-toggle-diff");
    const diffPanel = $("diff-panel");
    const legDiff = $("leg-diff-wrap");

    if (state.checkpoints.length <= 1) {
      state.diffMode = false;
      diffBtn.hidden = true;
      diffPanel.hidden = true;
      legDiff.hidden = true;
      wrap.innerHTML = '<div class="lineage-single-note">' + escapeHtml(d.lineageSingle) + "</div>";
      return;
    }

    diffBtn.hidden = false;
    diffBtn.textContent = state.diffMode ? d.btnCompareExit : d.btnCompare;
    legDiff.hidden = !state.diffMode;

    if (!state.diffBaseId || !state.checkpoints.some(function (c) { return c.id === state.diffBaseId; })) {
      state.diffBaseId = cp.parent && state.checkpoints.some(function (c) { return c.id === cp.parent; })
        ? cp.parent
        : state.checkpoints[0].id;
    }
    if (!state.diffTargetId || !state.checkpoints.some(function (c) { return c.id === state.diffTargetId; })) {
      state.diffTargetId = cp.id;
    }

    wrap.innerHTML = global.CD_LINEAGE.renderLineageSvg(state.checkpoints, cp.id, state.diffBaseId, state.diffMode, d);

    wrap.querySelectorAll(".lineage-node").forEach(function (node) {
      function activate() {
        const nid = node.getAttribute("data-node-id");
        if (state.diffMode) {
          if (nid !== state.activeId) {
            state.diffBaseId = nid;
            state.diffTargetId = state.activeId;
            renderAll();
          }
        } else {
          state.activeId = nid;
          state.selectedPhase = null;
          renderAll();
        }
      }
      node.addEventListener("click", activate);
      node.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          activate();
        }
      });
    });

    diffPanel.hidden = !state.diffMode;
    if (state.diffMode) {
      const selA = $("diff-select-a");
      const selB = $("diff-select-b");
      const optsHtml = state.checkpoints.map(function (c) {
        return '<option value="' + escapeHtml(c.id) + '">' + escapeHtml(c.id + " (" + c.phase + "·s" + c.step + ")") + "</option>";
      }).join("");
      selA.innerHTML = optsHtml;
      selB.innerHTML = optsHtml;
      selA.value = state.diffBaseId;
      selB.value = state.diffTargetId;
      renderDiffBody();
    }
  }

  function renderDiffBody() {
    const d = t();
    const a = state.checkpoints.find(function (c) { return c.id === state.diffBaseId; });
    const b = state.checkpoints.find(function (c) { return c.id === state.diffTargetId; });
    const body = $("diff-body");
    const diff = global.CD_LINEAGE.computeCheckpointDiff(a, b);
    if (!diff || !diff.hasAny) {
      body.innerHTML = '<div class="empty-note" style="grid-column:1/-1">' + escapeHtml(d.diffSame) + "</div>";
      return;
    }

    const cards = [];
    if (diff.metaChanges.length) {
      cards.push(
        '<div class="diff-card"><h5>' + escapeHtml(d.diffMeta) + "</h5>" +
        diff.metaChanges.map(function (m) {
          return '<div class="diff-line diff-mod">' + escapeHtml(m.field + ": " + m.from + " → " + m.to) + "</div>";
        }).join("") +
        "</div>"
      );
    }
    if (diff.addedEv.length || diff.removedEv.length) {
      cards.push(
        '<div class="diff-card"><h5>' + escapeHtml(d.diffAddedEv) + "</h5>" +
        diff.addedEv.map(function (x) { return '<div class="diff-line diff-add">+ ' + escapeHtml(x) + "</div>"; }).join("") +
        diff.removedEv.map(function (x) { return '<div class="diff-line diff-del">- ' + escapeHtml(x) + "</div>"; }).join("") +
        "</div>"
      );
    }
    if (diff.resolvedUnk.length || diff.addedUnk.length) {
      cards.push(
        '<div class="diff-card"><h5>' + escapeHtml(d.diffResolvedUnk + " / " + d.diffAddedUnk) + "</h5>" +
        diff.resolvedUnk.map(function (x) { return '<div class="diff-line diff-add">✓ ' + escapeHtml(x) + "</div>"; }).join("") +
        diff.addedUnk.map(function (x) { return '<div class="diff-line diff-del">+ ' + escapeHtml(x) + "</div>"; }).join("") +
        "</div>"
      );
    }
    if (diff.addedSamples.length || diff.removedSamples.length) {
      cards.push(
        '<div class="diff-card"><h5>' + escapeHtml(d.diffChangedSamples) + "</h5>" +
        diff.addedSamples.map(function (x) { return '<div class="diff-line diff-add">+ ' + escapeHtml(x) + "</div>"; }).join("") +
        diff.removedSamples.map(function (x) { return '<div class="diff-line diff-del">- ' + escapeHtml(x) + "</div>"; }).join("") +
        "</div>"
      );
    }
    if (diff.strategyShifts.length) {
      cards.push(
        '<div class="diff-card"><h5>' + escapeHtml(d.diffStrategyShift) + "</h5>" +
        diff.strategyShifts.map(function (s) {
          return '<div class="diff-line diff-mod">' + escapeHtml(s.field + ": " + s.from + " → " + s.to) + "</div>";
        }).join("") +
        "</div>"
      );
    }
    if (diff.configShifts.length || diff.addedConfigChanges.length) {
      cards.push(
        '<div class="diff-card"><h5>' + escapeHtml(d.diffConfigShift) + "</h5>" +
        diff.configShifts.map(function (s) {
          return '<div class="diff-line diff-mod">' + escapeHtml(s.field + ": " + s.from + " → " + s.to) + "</div>";
        }).join("") +
        diff.addedConfigChanges.map(function (x) { return '<div class="diff-line diff-add">+ ' + escapeHtml(x) + "</div>"; }).join("") +
        "</div>"
      );
    }
    body.innerHTML = cards.join("");
  }

  function renderLifecycleAndConfig(cp) {
    const d = t();
    const visited = global.CD_LINEAGE.getVisitedPhases(state.checkpoints, cp);
    const activeInspect = state.selectedPhase || cp.phase;

    const track = $("lifecycle-track");
    track.innerHTML = d.phases.map(function (p) {
      const isCur = p.id === cp.phase;
      const isVis = visited.has(p.id) && !isCur;
      const cls = "phase-node" + (isCur ? " is-current" : "") + (isVis ? " is-visited" : "");
      return (
        '<button type="button" class="' + cls + '" data-phase="' + p.id + '" role="listitem">' +
          '<span class="phase-dot" aria-hidden="true"></span>' +
          '<span class="phase-code">' + p.id + "</span>" +
          '<span class="phase-name">' + escapeHtml(p.short) + "</span>" +
        "</button>"
      );
    }).join("");

    track.querySelectorAll(".phase-node").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.selectedPhase = btn.getAttribute("data-phase");
        renderLifecycleAndConfig(cp);
      });
    });

    const pInfo = d.phases.find(function (p) { return p.id === activeInspect; }) || d.phases[0];
    const pState = activeInspect === cp.phase
      ? d.phaseCurrent
      : (visited.has(activeInspect) ? d.phaseVisited : d.phaseUnvisited);
    $("phase-detail").innerHTML =
      "<strong>" + escapeHtml(pInfo.full) + " (" + escapeHtml(pState) + ")</strong>" +
      escapeHtml(pInfo.desc);

    const cfg = cp.config;
    const changesVal = cfg.changes.length
      ? cfg.changes.map(function (c) { return escapeHtml(c); }).join("<br>")
      : escapeHtml(d.noChanges);
    $("config-grid").innerHTML =
      '<div class="config-item"><dt>' + escapeHtml(d.cfgCriteria) + "</dt><dd" + (cfg.criteria ? "" : ' class="is-empty"') + ">" + escapeHtml(cfg.criteria || d.notSet) + "</dd></div>" +
      '<div class="config-item"><dt>' + escapeHtml(d.cfgTools) + "</dt><dd" + (cfg.tools ? "" : ' class="is-empty"') + ">" + escapeHtml(cfg.tools || d.notSet) + "</dd></div>" +
      '<div class="config-item"><dt>' + escapeHtml(d.cfgBudget) + "</dt><dd" + (cfg.budget ? "" : ' class="is-empty"') + ">" + escapeHtml(cfg.budget || d.notSet) + "</dd></div>" +
      '<div class="config-item"><dt>' + escapeHtml(d.cfgChanges) + "</dt><dd" + (cfg.changes.length ? "" : ' class="is-empty"') + ">" + changesVal + "</dd></div>";
  }

  function renderEvidence(cp, evSummary) {
    const d = t();
    const total = evSummary.total;
    const pI = total ? (evSummary.independent / total * 100) : 0;
    const pA = total ? (evSummary.assisted / total * 100) : 0;
    const pU = total ? (evSummary.unspecified / total * 100) : 0;

    $("evidence-meter").innerHTML =
      '<div class="meter-counts">' +
        '<div class="meter-stat is-indep"><span class="meter-num">' + evSummary.independent + '</span><span class="meter-label">' + escapeHtml(d.evIndependent) + "</span></div>" +
        '<div class="meter-stat is-assist"><span class="meter-num">' + evSummary.assisted + '</span><span class="meter-label">' + escapeHtml(d.evAssisted) + "</span></div>" +
        '<div class="meter-stat is-unspec"><span class="meter-num">' + evSummary.unspecified + '</span><span class="meter-label">' + escapeHtml(d.evUnspecified) + "</span></div>" +
      "</div>" +
      '<div class="meter-bar" role="img" aria-label="' + escapeHtml(d.evTagIndep + " " + evSummary.independent + ", " + d.evTagAssist + " " + evSummary.assisted + ", " + d.evTagUnspec + " " + evSummary.unspecified) + '">' +
        (pI > 0 ? '<div class="meter-seg seg-indep" style="width:' + pI.toFixed(2) + '%"></div>' : "") +
        (pA > 0 ? '<div class="meter-seg seg-assist" style="width:' + pA.toFixed(2) + '%"></div>' : "") +
        (pU > 0 ? '<div class="meter-seg seg-unspec" style="width:' + pU.toFixed(2) + '%"></div>' : "") +
      "</div>";

    $("baseline-bar").innerHTML =
      "<strong>" + escapeHtml(d.evBaseline) + ":</strong> " +
      escapeHtml(cp.evidence.baseline || d.evNoBaseline);

    const adv = $("evidence-advisory");
    if (cp.step !== evSummary.total) {
      adv.hidden = false;
      adv.textContent = global.CD_I18N.fmt(d.evWarningMismatch, { step: cp.step, len: evSummary.total });
    } else {
      adv.hidden = true;
    }

    document.querySelectorAll("#evidence-filters .tab-btn").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-filter") === state.evidenceFilter);
    });

    const filtered = state.evidenceFilter === "all"
      ? evSummary.entries
      : evSummary.entries.filter(function (e) { return e.assistance === state.evidenceFilter; });

    const listEl = $("evidence-list");
    if (evSummary.total === 0) {
      listEl.innerHTML = '<li class="empty-note">' + escapeHtml(d.evEmpty) + "</li>";
      return;
    }
    if (filtered.length === 0) {
      listEl.innerHTML = '<li class="empty-note">' + escapeHtml(d.evEmptyFilter) + "</li>";
      return;
    }

    listEl.innerHTML = filtered.map(function (entry) {
      const badgeCls = entry.assistance === "independent" ? "is-indep" : (entry.assistance === "assisted" ? "is-assist" : "is-unspec");
      const badgeTxt = entry.assistance === "independent" ? d.evTagIndep : (entry.assistance === "assisted" ? d.evTagAssist : d.evTagUnspec);
      return (
        '<li class="evidence-row as-' + entry.assistance + '">' +
          '<div class="ev-step-col">#' + escapeHtml(entry.stepToken) + "</div>" +
          '<div>' +
            '<div class="ev-tags">' +
              '<span class="ev-badge ' + badgeCls + '">' + escapeHtml(badgeTxt) + "</span>" +
              (entry.sampleId ? '<span class="ev-sample">' + escapeHtml(entry.sampleId) + "</span>" : "") +
            "</div>" +
            '<p class="ev-text">' + escapeHtml(entry.raw) + "</p>" +
          "</div>" +
        "</li>"
      );
    }).join("");
  }

  function renderCockpit(cp) {
    const d = t();
    $("val-cur-main").textContent = cp.cursor.main || d.notSet;
    $("val-cur-pending").textContent = cp.cursor.pending || d.curNoPending;
    $("val-cur-help").textContent = cp.cursor.help || d.curNoHelp;

    const needsEl = $("val-cur-needs");
    needsEl.textContent = cp.cursor.needs.length ? cp.cursor.needs.join(" · ") : d.curNoNeeds;

    const stackEl = $("val-cur-stack");
    if (!cp.cursor.stack.length) {
      stackEl.innerHTML = '<div class="empty-note">' + escapeHtml(d.curStackEmpty) + "</div>";
    } else {
      stackEl.innerHTML = cp.cursor.stack.map(function (item, i) {
        const isTop = i === cp.cursor.stack.length - 1;
        return (
          '<div class="stack-frame' + (isTop ? " is-top" : "") + '">' +
            (isTop ? '<span class="stack-frame-badge">' + escapeHtml(d.curStackTop) + "</span><br>" : "") +
            escapeHtml(item) +
          "</div>"
        );
      }).join("");
    }

    $("val-strat-method").textContent = cp.strategy.method || d.notSet;
    $("val-strat-reason").textContent = cp.strategy.reason || d.notSet;
    $("val-strat-expect").textContent = cp.strategy.expect || d.notSet;
    $("val-strat-next").textContent = cp.strategy.next;

    const unkEl = $("val-unknowns");
    if (!cp.evidence.unknown.length) {
      unkEl.className = "unknown-list";
      unkEl.innerHTML = '<div class="unknown-empty">' + escapeHtml(d.unkEmpty) + "</div>";
    } else {
      unkEl.className = "unknown-list";
      unkEl.innerHTML = cp.evidence.unknown.map(function (u) {
        return "<li>" + escapeHtml(u) + "</li>";
      }).join("");
    }
  }

  function renderDataset(cp) {
    const d = t();
    const summary = global.CD_SCHEMA.summarizeSamples(cp);

    $("data-summary-row").innerHTML =
      '<div class="data-meta-card"><span class="kv-key">' + escapeHtml(d.dataPlan) + '</span><p class="kv-val">' + escapeHtml(cp.data.plan || d.notSet) + "</p></div>" +
      '<div class="data-meta-card"><span class="kv-key">' + escapeHtml(d.dataActual) + '</span><p class="kv-val">' + escapeHtml(cp.data.actual || d.notSet) + "</p></div>" +
      '<div class="data-meta-card"><span class="kv-key">' + escapeHtml(d.dataReserve) + '</span><p class="kv-val">' + escapeHtml(cp.data.reserve || d.notSet) + "</p></div>";

    const cols = [
      { key: "T", title: d.dsTTitle, desc: d.dsTDesc, items: summary.groups.T },
      { key: "V", title: d.dsVTitle, desc: d.dsVDesc, items: summary.groups.V },
      { key: "B", title: d.dsBTitle, desc: d.dsBDesc, items: summary.groups.B }
    ];
    if (summary.groups.other.length > 0) {
      cols.push({ key: "other", title: d.dsOtherTitle, desc: d.dsOtherDesc, items: summary.groups.other });
    }

    function expLabel(exp) {
      if (exp === "seen") return d.dsExposureSeen;
      if (exp === "pending") return d.dsExposurePending;
      if (exp === "unseen") return d.dsExposureUnseen;
      return d.dsExposureOther;
    }

    $("tvb-grid").innerHTML = cols.map(function (col) {
      const itemsHtml = col.items.length === 0
        ? '<div class="empty-note">' + escapeHtml(d.dsEmpty) + "</div>"
        : col.items.map(function (s) {
          const prov = s.provenance === "user" ? d.dsProvUser : (s.provenance === "synthetic" ? d.dsProvSynth : null);
          return (
            '<div class="sample-card' + (s.leakAlert ? " has-alert" : "") + '">' +
              '<div class="sample-top">' +
                (s.sampleId ? '<span class="sample-id">' + escapeHtml(s.sampleId) + "</span>" : "") +
                '<span class="sample-pill exp-' + s.exposure + '">' + escapeHtml(expLabel(s.exposure)) + "</span>" +
                (prov ? '<span class="sample-pill">' + escapeHtml(prov) + "</span>" : "") +
              "</div>" +
              "<div>" + escapeHtml(s.raw) + "</div>" +
              (s.leakAlert ? '<p class="sample-alert-text">⚠ ' + escapeHtml(d.dsAlertLeak) + "</p>" : "") +
            "</div>"
          );
        }).join("");
      return (
        '<div class="tvb-col' + (col.key === "other" ? " col-other" : "") + '">' +
          '<div class="tvb-col-head"><h4>' + escapeHtml(col.title) + '</h4><span class="tvb-count">' + col.items.length + "</span></div>" +
          '<p class="tvb-desc">' + escapeHtml(col.desc) + "</p>" +
          itemsHtml +
        "</div>"
      );
    }).join("");
  }

  function renderDoctorModal(validation) {
    const d = t();
    const parts = [];
    if (validation.valid && validation.warnings.length === 0) {
      parts.push('<div class="doctor-ok">✓ ' + escapeHtml(d.doctorKeysOk) + " — " + escapeHtml(d.doctorNoIssues) + "</div>");
    } else if (validation.valid) {
      parts.push('<div class="doctor-ok">✓ ' + escapeHtml(d.doctorKeysOk) + "</div>");
    }
    if (validation.errors.length) {
      parts.push(
        '<div class="doctor-section"><h4 style="color:var(--accent-alert)">' + escapeHtml(d.doctorErrors) + "</h4><ul>" +
        validation.errors.map(function (e) { return "<li>" + escapeHtml(e) + "</li>"; }).join("") +
        "</ul></div>"
      );
    }
    if (validation.warnings.length) {
      parts.push(
        '<div class="doctor-section"><h4 style="color:var(--accent-assist)">' + escapeHtml(d.doctorWarnings) + "</h4><ul>" +
        validation.warnings.map(function (w) { return "<li>" + escapeHtml(w) + "</li>"; }).join("") +
        "</ul></div>"
      );
    }
    $("doctor-body").innerHTML = parts.join("");
  }

  function renderModelCardPreview() {
    const cp = activeCheckpoint();
    if (!cp) return;
    document.querySelectorAll("[data-ratio]").forEach(function (b) {
      b.classList.toggle("is-active", b.getAttribute("data-ratio") === state.cardRatio);
    });
    document.querySelectorAll("[data-ctheme]").forEach(function (b) {
      b.classList.toggle("is-active", b.getAttribute("data-ctheme") === state.cardTheme);
    });
    global.CD_MODEL_CARD.renderModelCardCanvas($("model-card-canvas"), cp, state.checkpoints, {
      ratio: state.cardRatio,
      theme: state.cardTheme,
      lang: state.lang,
      alias: state.cardAlias,
      privacyMask: state.cardPrivacy,
      maskGoal: state.cardMaskGoal
    });
  }

  function renderAll() {
    renderStaticStrings();
    renderModeStrip();
    const cp = activeCheckpoint();
    if (!cp) return;
    const validation = global.CD_SCHEMA.validateCheckpoint(cp);
    const evSummary = global.CD_SCHEMA.summarizeEvidence(cp);
    renderHero(cp, validation, evSummary);
    renderLineage(cp);
    renderLifecycleAndConfig(cp);
    renderEvidence(cp, evSummary);
    renderCockpit(cp);
    renderDataset(cp);
    renderDoctorModal(validation);
    if (!$("modal-card").hidden) renderModelCardPreview();
  }

  function openModal(id) {
    $(id).hidden = false;
    if (id === "modal-card") {
      $("card-alias").value = state.cardAlias;
      $("card-privacy").checked = state.cardPrivacy;
      $("card-mask-goal").checked = state.cardMaskGoal;
      renderModelCardPreview();
    }
  }

  function closeModal(id) {
    $(id).hidden = true;
  }

  function applyImportedText(rawText, append) {
    const d = t();
    const fb = $("import-feedback");
    if (!String(rawText || "").trim()) {
      fb.hidden = false;
      fb.className = "import-feedback is-error";
      fb.textContent = d.importErrEmpty;
      return;
    }

    const res = global.CD_SCHEMA.extractCheckpointsFromText(rawText);
    if (res.checkpoints.length === 0) {
      const errs = [];
      res.rejected.forEach(function (r) {
        if (r.duplicateKey) errs.push(global.CD_I18N.fmt(d.importErrDupKey, { key: r.duplicateKey }));
        else if (r.parseError) errs.push(global.CD_I18N.fmt(d.importErrJson, { msg: r.parseError }));
        else if (r.errors && r.errors.length) errs.push(r.errors.slice(0, 4).join(" | "));
      });
      fb.hidden = false;
      fb.className = "import-feedback is-error";
      fb.innerHTML =
        "<strong>" + escapeHtml(d.importEmpty) + "</strong>" +
        (errs.length ? "<ul>" + errs.map(function (e) { return "<li>" + escapeHtml(e) + "</li>"; }).join("") + "</ul>" : "");
      return;
    }

    const incoming = res.checkpoints.map(function (r) { return r.data; });
    state.sourceMode = "local";
    if (append && state.checkpoints.length) {
      state.checkpoints = global.CD_SCHEMA.deduplicateCheckpoints(state.checkpoints.concat(incoming));
    } else {
      state.checkpoints = global.CD_SCHEMA.deduplicateCheckpoints(incoming);
    }
    state.activeId = incoming[incoming.length - 1].id;
    state.selectedPhase = null;
    state.evidenceFilter = "all";
    saveWorkspace();

    fb.hidden = true;
    closeModal("modal-import");
    renderAll();
    showToast(global.CD_I18N.fmt(d.importedCount, { n: incoming.length }));
  }

  function handleFiles(fileList, append) {
    if (!fileList || !fileList.length) return;
    const files = Array.from(fileList);
    Promise.all(files.map(function (f) { return f.text(); })).then(function (texts) {
      const combined = texts.join("\n\n");
      $("import-textarea").value = combined;
      applyImportedText(combined, append);
    }).catch(function (err) {
      showToast(String(err));
    });
  }

  function copyText(text, successMsg) {
    if (global.navigator.clipboard && global.navigator.clipboard.writeText) {
      global.navigator.clipboard.writeText(text).then(function () {
        showToast(successMsg);
      }).catch(function () {
        fallbackCopyText(text, successMsg);
      });
    } else {
      fallbackCopyText(text, successMsg);
    }
  }

  function fallbackCopyText(text, successMsg) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); showToast(successMsg); } catch (_) { /* ignore */ }
    document.body.removeChild(ta);
  }

  function bindEvents() {
    $("btn-theme").addEventListener("click", function () {
      state.theme = state.theme === "parchment" ? "dark" : "parchment";
      state.cardTheme = state.theme;
      try { global.localStorage.setItem(STORAGE_KEY_THEME, state.theme); } catch (_) { /* ignore */ }
      applyTheme();
      if (!$("modal-card").hidden) renderModelCardPreview();
    });

    $("btn-lang").addEventListener("click", function () {
      state.lang = state.lang === "zh" ? "en" : "zh";
      try { global.localStorage.setItem(STORAGE_KEY_LANG, state.lang); } catch (_) { /* ignore */ }
      if (state.sourceMode === "demo") {
        loadDemo(state.demoKey, true);
      }
      renderAll();
    });

    $("demo-select").addEventListener("change", function (e) {
      loadDemo(e.target.value);
      renderAll();
    });

    $("btn-reset-demo").addEventListener("click", function () {
      try { global.localStorage.removeItem(STORAGE_KEY_DATA); } catch (_) { /* ignore */ }
      if (global.location.hash && global.location.hash.startsWith("#c=")) {
        try { global.history.replaceState(null, "", global.location.pathname + global.location.search); } catch (_) { /* ignore */ }
      }
      loadDemo("coffee");
      renderAll();
      showToast(t().workspaceReset);
    });

    $("btn-import").addEventListener("click", function () {
      $("import-feedback").hidden = true;
      openModal("modal-import");
    });

    $("btn-doctor").addEventListener("click", function () { openModal("modal-doctor"); });
    $("btn-model-card").addEventListener("click", function () { openModal("modal-card"); });

    $("btn-toggle-diff").addEventListener("click", function () {
      state.diffMode = !state.diffMode;
      renderLineage(activeCheckpoint());
    });

    $("diff-select-a").addEventListener("change", function (e) {
      state.diffBaseId = e.target.value;
      renderLineage(activeCheckpoint());
    });
    $("diff-select-b").addEventListener("change", function (e) {
      state.diffTargetId = e.target.value;
      renderLineage(activeCheckpoint());
    });

    $("btn-copy-resume").addEventListener("click", function () {
      const cp = activeCheckpoint();
      if (!cp) return;
      const prefix = state.lang === "zh"
        ? "/resume 请加载以下 carbon-distillation v3 存档并从未完处继续：\n\n"
        : "/resume Please load this carbon-distillation v3 checkpoint and continue where I left off:\n\n";
      copyText(prefix + JSON.stringify(cp, null, 2), t().copiedResume);
    });

    $("btn-download-json").addEventListener("click", function () {
      const cp = activeCheckpoint();
      if (!cp) return;
      const blob = new Blob([JSON.stringify(cp, null, 2) + "\n"], { type: "application/json;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = cp.id + ".json";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      showToast(t().downloadedJson);
    });

    document.querySelectorAll("#evidence-filters .tab-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.evidenceFilter = btn.getAttribute("data-filter");
        const cp = activeCheckpoint();
        renderEvidence(cp, global.CD_SCHEMA.summarizeEvidence(cp));
      });
    });

    // Modal close buttons / backdrops
    document.querySelectorAll("[data-close]").forEach(function (el) {
      el.addEventListener("click", function () {
        closeModal(el.getAttribute("data-close"));
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        ["modal-import", "modal-doctor", "modal-card"].forEach(closeModal);
      }
    });

    // Import controls
    $("import-btn-replace").addEventListener("click", function () {
      applyImportedText($("import-textarea").value, false);
    });
    $("import-btn-append").addEventListener("click", function () {
      applyImportedText($("import-textarea").value, true);
    });
    $("import-file-input").addEventListener("change", function (e) {
      handleFiles(e.target.files, false);
      e.target.value = "";
    });

    // Global drag & drop
    let dragDepth = 0;
    document.addEventListener("dragenter", function (e) {
      if (!e.dataTransfer || !e.dataTransfer.types || Array.from(e.dataTransfer.types).indexOf("Files") === -1) return;
      dragDepth++;
      $("drop-overlay").hidden = false;
    });
    document.addEventListener("dragleave", function () {
      dragDepth = Math.max(0, dragDepth - 1);
      if (dragDepth === 0) $("drop-overlay").hidden = true;
    });
    document.addEventListener("dragover", function (e) {
      if (dragDepth > 0) e.preventDefault();
    });
    document.addEventListener("drop", function (e) {
      if (dragDepth === 0 && !$("drop-overlay").hidden) {
        $("drop-overlay").hidden = true;
      }
      if (!e.dataTransfer || !e.dataTransfer.files || !e.dataTransfer.files.length) return;
      e.preventDefault();
      dragDepth = 0;
      $("drop-overlay").hidden = true;
      handleFiles(e.dataTransfer.files, false);
    });

    // Model Card studio controls
    $("card-alias").addEventListener("input", function (e) {
      state.cardAlias = e.target.value;
      try { global.localStorage.setItem(STORAGE_KEY_ALIAS, state.cardAlias); } catch (_) { /* ignore */ }
      renderModelCardPreview();
    });
    document.querySelectorAll("[data-ratio]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.cardRatio = btn.getAttribute("data-ratio");
        renderModelCardPreview();
      });
    });
    document.querySelectorAll("[data-ctheme]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.cardTheme = btn.getAttribute("data-ctheme");
        renderModelCardPreview();
      });
    });
    $("card-privacy").addEventListener("change", function (e) {
      state.cardPrivacy = e.target.checked;
      renderModelCardPreview();
    });
    $("card-mask-goal").addEventListener("change", function (e) {
      state.cardMaskGoal = e.target.checked;
      renderModelCardPreview();
    });

    $("card-btn-download").addEventListener("click", function () {
      const cp = activeCheckpoint();
      if (!cp) return;
      const canvas = $("model-card-canvas");
      const ratioSlug = state.cardRatio.replace(":", "x");
      canvas.toBlob(function (blob) {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "carbon-model-card-" + cp.id + "-" + ratioSlug + ".png";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
        showToast(t().downloadedPng);
      }, "image/png");
    });

    $("card-btn-copy").addEventListener("click", function () {
      const canvas = $("model-card-canvas");
      const d = t();
      if (!global.navigator.clipboard || typeof global.ClipboardItem === "undefined") {
        showToast(d.copyImageFallback);
        return;
      }
      canvas.toBlob(function (blob) {
        if (!blob) { showToast(d.copyImageFallback); return; }
        global.navigator.clipboard.write([new global.ClipboardItem({ "image/png": blob })]).then(function () {
          showToast(d.copiedImage);
        }).catch(function () {
          showToast(d.copyImageFallback);
        });
      }, "image/png");
    });
  }

  function init() {
    loadInitialData();
    bindEvents();
    renderAll();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})(window);
