/* Carbon Distillation Training Board — Lineage DAG & Semantic Diff */
(function (global) {
  "use strict";

  function escapeXml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /**
   * Build deterministic DAG layout from checkpoints with parent -> id links.
   */
  function layoutLineage(checkpoints) {
    const byId = new Map();
    checkpoints.forEach(function (cp) { byId.set(cp.id, cp); });

    const children = new Map();
    const roots = [];
    checkpoints.forEach(function (cp) {
      if (cp.parent && byId.has(cp.parent) && cp.parent !== cp.id) {
        if (!children.has(cp.parent)) children.set(cp.parent, []);
        children.get(cp.parent).push(cp.id);
      } else {
        roots.push(cp.id);
      }
    });

    /* Sort children deterministically by step then id */
    children.forEach(function (arr) {
      arr.sort(function (a, b) {
        const ca = byId.get(a);
        const cb = byId.get(b);
        return (ca.step - cb.step) || a.localeCompare(b);
      });
    });
    roots.sort(function (a, b) {
      const ca = byId.get(a);
      const cb = byId.get(b);
      return (ca.step - cb.step) || a.localeCompare(b);
    });

    const nodeDepth = new Map();
    const nodeRow = new Map();
    const visited = new Set();
    let nextRow = 0;

    function assign(id, depth) {
      if (visited.has(id)) return nodeRow.get(id) || 0;
      visited.add(id);
      nodeDepth.set(id, depth);
      const kids = children.get(id) || [];
      if (kids.length === 0) {
        const r = nextRow++;
        nodeRow.set(id, r);
        return r;
      }
      const kidRows = [];
      for (let i = 0; i < kids.length; i++) {
        kidRows.push(assign(kids[i], depth + 1));
      }
      /* Keep primary branch straight on first child row when 1 child, centered when > 1 */
      const r = kidRows.length === 1 ? kidRows[0] : (kidRows[0] + kidRows[kidRows.length - 1]) / 2;
      nodeRow.set(id, r);
      return r;
    }

    for (let i = 0; i < roots.length; i++) {
      assign(roots[i], 0);
    }
    /* Cycle fallback */
    checkpoints.forEach(function (cp) {
      if (!visited.has(cp.id)) assign(cp.id, 0);
    });

    const maxDepth = Math.max(0, ...Array.from(nodeDepth.values()));
    const maxRow = Math.max(0, ...Array.from(nodeRow.values()));

    const padX = 96;
    const padY = 48;
    const colGap = 200;
    const rowGap = 92;

    const width = Math.max(520, padX * 2 + maxDepth * colGap);
    const height = Math.max(122, padY * 2 + maxRow * rowGap + 24);

    const nodes = checkpoints.map(function (cp) {
      const d = nodeDepth.get(cp.id) || 0;
      const r = nodeRow.get(cp.id) || 0;
      return {
        id: cp.id,
        cp: cp,
        x: padX + d * colGap,
        y: padY + r * rowGap,
        orphanParent: Boolean(cp.parent && !byId.has(cp.parent))
      };
    });

    const pos = new Map();
    nodes.forEach(function (n) { pos.set(n.id, n); });

    const edges = [];
    checkpoints.forEach(function (cp) {
      if (cp.parent && pos.has(cp.parent) && cp.parent !== cp.id) {
        edges.push({
          from: pos.get(cp.parent),
          to: pos.get(cp.id),
          isBranch: byId.get(cp.parent).run !== cp.run
        });
      }
    });

    return { width: width, height: height, nodes: nodes, edges: edges };
  }

  /**
   * Collect all visited phases along the selected checkpoint's lineage ancestors (and run siblings).
   */
  function getVisitedPhases(checkpoints, activeCp) {
    const visited = new Set();
    if (!activeCp) return visited;
    const byId = new Map();
    checkpoints.forEach(function (cp) { byId.set(cp.id, cp); });

    let cur = activeCp;
    const guard = new Set();
    while (cur && !guard.has(cur.id)) {
      guard.add(cur.id);
      visited.add(cur.phase);
      cur = cur.parent ? byId.get(cur.parent) : null;
    }
    return visited;
  }

  /**
   * Collect ancestry chain order count for Model Card snapshot index.
   */
  function getSnapshotPosition(checkpoints, activeCp) {
    const idx = checkpoints.findIndex(function (c) { return c.id === activeCp.id; });
    return { index: idx >= 0 ? idx + 1 : 1, total: Math.max(1, checkpoints.length) };
  }

  function statusColorVar(status) {
    if (status === "passed") return "var(--seal-passed)";
    if (status === "paused") return "var(--seal-paused)";
    if (status === "ended") return "var(--seal-ended)";
    return "var(--seal-active)";
  }

  function renderLineageSvg(checkpoints, activeId, diffBaseId, diffMode, t) {
    const layout = layoutLineage(checkpoints);
    const edgeSvg = layout.edges.map(function (e) {
      const midX = (e.from.x + e.to.x) / 2;
      const d = "M " + e.from.x + " " + e.from.y + " C " + midX + " " + e.from.y + ", " + midX + " " + e.to.y + ", " + e.to.x + " " + e.to.y;
      const dash = e.isBranch ? ' stroke-dasharray="5 4"' : "";
      const stroke = e.isBranch ? "var(--accent-indigo)" : "var(--rule-strong)";
      return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="2"' + dash + ' />';
    }).join("");

    const nodeSvg = layout.nodes.map(function (n) {
      const cp = n.cp;
      const isActive = cp.id === activeId;
      const isDiffBase = diffMode && cp.id === diffBaseId;
      const sCol = statusColorVar(cp.status);
      const isFrozen = cp.kind === "frozen";

      const ring = isActive
        ? '<circle class="node-ring" cx="0" cy="0" r="22" fill="var(--accent-indep-soft)" stroke="var(--accent-indep)" stroke-width="2" />'
        : isDiffBase
          ? '<circle class="node-ring" cx="0" cy="0" r="22" fill="var(--accent-assist-soft)" stroke="var(--accent-assist)" stroke-width="2" stroke-dasharray="4 3" />'
          : '<circle class="node-ring" cx="0" cy="0" r="22" fill="transparent" stroke="transparent" stroke-width="2" opacity="0" />';

      const shape = isFrozen
        ? '<rect x="-12" y="-12" width="24" height="24" rx="3" transform="rotate(45)" fill="var(--bg-elevated)" stroke="' + sCol + '" stroke-width="2.5" />' +
          '<rect x="-7" y="-7" width="14" height="14" rx="1.5" transform="rotate(45)" fill="' + sCol + '" opacity="0.20" />'
        : '<circle cx="0" cy="0" r="14" fill="var(--bg-elevated)" stroke="' + sCol + '" stroke-width="2.5" />' +
          '<circle cx="0" cy="0" r="5" fill="' + sCol + '" />';

      const shortLabel = cp.label ? (cp.label.length > 12 ? cp.label.slice(0, 11) + "…" : cp.label) : "";
      const orphanTag = n.orphanParent ? " *" : "";

      const ariaLabel = escapeXml(cp.id + " · " + cp.phase + " · Step " + cp.step + " · " + (t.statusMap[cp.status] || cp.status));
      return (
        '<g class="lineage-node" role="button" tabindex="0" data-node-id="' + escapeXml(cp.id) + '" transform="translate(' + n.x + ',' + n.y + ')" aria-label="' + ariaLabel + '">' +
          ring +
          shape +
          '<text x="0" y="-26" text-anchor="middle" font-family="var(--font-mono)" font-size="11" font-weight="700" fill="var(--ink)">' + escapeXml(cp.id + orphanTag) + '</text>' +
          '<text x="0" y="32" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" fill="var(--ink-secondary)">' + escapeXml(cp.phase + " · s" + cp.step) + '</text>' +
          (shortLabel ? '<text x="0" y="45" text-anchor="middle" font-family="var(--font-sans)" font-size="10.5" fill="var(--ink-muted)">' + escapeXml(shortLabel) + '</text>' : "") +
        '</g>'
      );
    }).join("");

    return (
      '<svg class="lineage-svg" viewBox="0 0 ' + layout.width + ' ' + layout.height + '" width="' + layout.width + '" height="' + layout.height + '" role="group">' +
        edgeSvg +
        nodeSvg +
      '</svg>'
    );
  }

  /**
   * Compute structured semantic diff from A (base) -> B (target).
   */
  function computeCheckpointDiff(a, b) {
    if (!a || !b) return null;

    const metaChanges = [];
    if (a.run !== b.run) metaChanges.push({ field: "run", from: a.run, to: b.run });
    if (a.kind !== b.kind) metaChanges.push({ field: "kind", from: a.kind, to: b.kind });
    if (a.status !== b.status) metaChanges.push({ field: "status", from: a.status, to: b.status });
    if (a.phase !== b.phase) metaChanges.push({ field: "phase", from: a.phase, to: b.phase });
    if (a.step !== b.step) metaChanges.push({ field: "step", from: String(a.step), to: String(b.step) });

    const setAEv = new Set(a.evidence.log);
    const setBEv = new Set(b.evidence.log);
    const addedEv = b.evidence.log.filter(function (x) { return !setAEv.has(x); });
    const removedEv = a.evidence.log.filter(function (x) { return !setBEv.has(x); });

    const setAUnk = new Set(a.evidence.unknown);
    const setBUnk = new Set(b.evidence.unknown);
    const resolvedUnk = a.evidence.unknown.filter(function (x) { return !setBUnk.has(x); });
    const addedUnk = b.evidence.unknown.filter(function (x) { return !setAUnk.has(x); });

    const setASamp = new Set(a.data.samples);
    const setBSamp = new Set(b.data.samples);
    const addedSamples = b.data.samples.filter(function (x) { return !setASamp.has(x); });
    const removedSamples = a.data.samples.filter(function (x) { return !setBSamp.has(x); });

    const strategyShifts = [];
    ["method", "reason", "expect", "next"].forEach(function (k) {
      if (a.strategy[k] !== b.strategy[k]) {
        strategyShifts.push({ field: k, from: a.strategy[k] || "null", to: b.strategy[k] || "null" });
      }
    });

    const configShifts = [];
    ["goal", "criteria", "tools", "budget"].forEach(function (k) {
      if (a.config[k] !== b.config[k]) {
        configShifts.push({ field: k, from: a.config[k] || "null", to: b.config[k] || "null" });
      }
    });
    const setAChg = new Set(a.config.changes);
    const addedConfigChanges = b.config.changes.filter(function (x) { return !setAChg.has(x); });

    const hasAny = Boolean(
      metaChanges.length || addedEv.length || removedEv.length ||
      resolvedUnk.length || addedUnk.length ||
      addedSamples.length || removedSamples.length ||
      strategyShifts.length || configShifts.length || addedConfigChanges.length
    );

    return {
      hasAny: hasAny,
      metaChanges: metaChanges,
      addedEv: addedEv,
      removedEv: removedEv,
      resolvedUnk: resolvedUnk,
      addedUnk: addedUnk,
      addedSamples: addedSamples,
      removedSamples: removedSamples,
      strategyShifts: strategyShifts,
      configShifts: configShifts,
      addedConfigChanges: addedConfigChanges
    };
  }

  global.CD_LINEAGE = {
    layoutLineage: layoutLineage,
    getVisitedPhases: getVisitedPhases,
    getSnapshotPosition: getSnapshotPosition,
    renderLineageSvg: renderLineageSvg,
    computeCheckpointDiff: computeCheckpointDiff
  };
})(window);
