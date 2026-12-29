/* Carbon Distillation Training Board — Pure Canvas 2D HiDPI Model Card Studio */
(function (global) {
  "use strict";

  const PALETTES = {
    parchment: {
      bg: "#F3ECE0",
      card: "#FAF6EE",
      sunken: "#EAE0CF",
      ink: "#3A2E28",
      inkSec: "#63534A",
      inkMuted: "#847368",
      rule: "rgba(58, 46, 40, 0.20)",
      indigo: "#283B66",
      indigoSoft: "rgba(40, 59, 102, 0.12)",
      indep: "#2F6356",
      indepSoft: "rgba(47, 99, 86, 0.14)",
      assist: "#9E612F",
      assistSoft: "rgba(158, 97, 47, 0.15)",
      alert: "#9E3B33",
      alertSoft: "rgba(158, 59, 51, 0.12)",
      unspec: "#7A7068"
    },
    dark: {
      bg: "#0D1218",
      card: "#151C25",
      sunken: "#0A0E13",
      ink: "#E6EDF3",
      inkSec: "#A9B7C6",
      inkMuted: "#7C8B9B",
      rule: "rgba(169, 183, 198, 0.18)",
      indigo: "#6FA3F7",
      indigoSoft: "rgba(111, 163, 247, 0.16)",
      indep: "#38C6A3",
      indepSoft: "rgba(56, 198, 163, 0.16)",
      assist: "#E59A4B",
      assistSoft: "rgba(229, 154, 75, 0.16)",
      alert: "#E66767",
      alertSoft: "rgba(230, 103, 103, 0.16)",
      unspec: "#8D9AA8"
    }
  };

  const SERIF = '"Iowan Old Style", "Palatino Linotype", Georgia, "Songti SC", "STSong", "Noto Serif CJK SC", serif';
  const SANS = '-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif';
  const MONO = 'ui-monospace, "Cascadia Mono", Menlo, Consolas, monospace';

  function roundRect(ctx, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.lineTo(x + w - rad, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
    ctx.lineTo(x + w, y + h - rad);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
    ctx.lineTo(x + rad, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
    ctx.lineTo(x, y + rad);
    ctx.quadraticCurveTo(x, y, x + rad, y);
    ctx.closePath();
  }

  /**
   * CJK + Latin safe line wrapper that never clips past maxWidth or maxLines.
   */
  function wrapLines(ctx, text, maxWidth, maxLines) {
    const raw = String(text || "").replace(/\s+/g, " ").trim();
    if (!raw) return [];
    const lines = [];
    let current = "";
    for (let i = 0; i < raw.length; i++) {
      const ch = raw[i];
      const test = current + ch;
      if (ctx.measureText(test).width > maxWidth && current.length > 0) {
        /* Try breaking at last space for Latin text if close to end */
        const lastSpace = current.lastIndexOf(" ");
        if (lastSpace > current.length * 0.55 && /[A-Za-z0-9]/.test(ch)) {
          lines.push(current.slice(0, lastSpace).trimEnd());
          current = current.slice(lastSpace + 1) + ch;
        } else {
          lines.push(current.trimEnd());
          current = ch === " " ? "" : ch;
        }
        if (lines.length === maxLines) {
          let last = lines[maxLines - 1];
          while (last.length > 0 && ctx.measureText(last + "…").width > maxWidth) {
            last = last.slice(0, -1);
          }
          lines[maxLines - 1] = last + "…";
          return lines;
        }
      } else {
        current = test;
      }
    }
    if (current.trim()) lines.push(current.trim());
    return lines;
  }

  function drawWrapped(ctx, text, x, y, maxWidth, lineHeight, maxLines) {
    const lines = wrapLines(ctx, text, maxWidth, maxLines);
    for (let i = 0; i < lines.length; i++) {
      ctx.fillText(lines[i], x, y + i * lineHeight);
    }
    return y + lines.length * lineHeight;
  }

  function drawAlembicEmblem(ctx, cx, cy, size, pal) {
    ctx.save();
    ctx.translate(cx, cy);
    const s = size / 40;
    ctx.scale(s, s);
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, 18, 0, Math.PI * 2);
    ctx.globalAlpha = 0.25;
    ctx.stroke();

    ctx.globalAlpha = 1;
    ctx.beginPath();
    ctx.moveTo(-5, -10);
    ctx.lineTo(5, -10);
    ctx.moveTo(-3, -10);
    ctx.lineTo(-3, -2);
    ctx.lineTo(-10, 11);
    ctx.quadraticCurveTo(-11, 14, -7.5, 14);
    ctx.lineTo(7.5, 14);
    ctx.quadraticCurveTo(11, 14, 10, 11);
    ctx.lineTo(3, -2);
    ctx.lineTo(3, -10);
    ctx.strokeStyle = pal.ink;
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-6.5, 7);
    ctx.quadraticCurveTo(-2, 4.5, 0, 7);
    ctx.quadraticCurveTo(2.5, 9.5, 6.5, 7);
    ctx.strokeStyle = pal.indep;
    ctx.lineWidth = 2.2;
    ctx.stroke();

    ctx.fillStyle = pal.assist;
    ctx.beginPath();
    ctx.arc(0, -6, 1.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawWaxSeal(ctx, cx, cy, r, label, color, softBg) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-0.13);
    ctx.fillStyle = softBg;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = color;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.stroke();

    ctx.setLineDash([6, 4]);
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(0, 0, r - 7, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = color;
    let fontSize = Math.round(r * 0.31);
    const maxInner = (r - 13) * 2;
    ctx.font = "700 " + fontSize + "px " + SERIF;
    while (fontSize > 11 && ctx.measureText(label).width > maxInner) {
      fontSize -= 1;
      ctx.font = "700 " + fontSize + "px " + SERIF;
    }
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(label, 0, 1);
    ctx.restore();
  }

  function drawCornerTicks(ctx, x, y, w, h, len, color) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.beginPath();
    // top-left
    ctx.moveTo(x, y + len); ctx.lineTo(x, y); ctx.lineTo(x + len, y);
    // top-right
    ctx.moveTo(x + w - len, y); ctx.lineTo(x + w, y); ctx.lineTo(x + w, y + len);
    // bottom-left
    ctx.moveTo(x, y + h - len); ctx.lineTo(x, y + h); ctx.lineTo(x + len, y + h);
    // bottom-right
    ctx.moveTo(x + w - len, y + h); ctx.lineTo(x + w, y + h); ctx.lineTo(x + w, y + h - len);
    ctx.stroke();
    ctx.restore();
  }

  function drawPhaseTrack(ctx, x, y, w, h, currentPhase, visitedPhases, pal, phasesMeta) {
    const gap = 8;
    const count = 8;
    const itemW = (w - gap * (count - 1)) / count;
    for (let i = 0; i < count; i++) {
      const pid = "P" + i;
      const ix = x + i * (itemW + gap);
      const isCur = pid === currentPhase;
      const isVis = visitedPhases.has(pid);

      roundRect(ctx, ix, y, itemW, h, 8);
      if (isCur) {
        ctx.fillStyle = pal.indigo;
        ctx.fill();
      } else if (isVis) {
        ctx.fillStyle = pal.indigoSoft;
        ctx.fill();
        ctx.strokeStyle = pal.indigo;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      } else {
        ctx.fillStyle = pal.sunken;
        ctx.fill();
        ctx.strokeStyle = pal.rule;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = "700 16px " + MONO;
      ctx.fillStyle = isCur ? (pal === PALETTES.dark ? "#0A0E13" : "#FAF6EE") : (isVis ? pal.indigo : pal.inkMuted);
      ctx.fillText(pid, ix + itemW / 2, y + h * 0.37);

      const meta = phasesMeta[i];
      const pLabel = meta ? meta.short : pid;
      let pFont = 12.5;
      ctx.font = "600 " + pFont + "px " + SANS;
      while (pFont > 9.5 && ctx.measureText(pLabel).width > itemW - 10) {
        pFont -= 0.5;
        ctx.font = "600 " + pFont + "px " + SANS;
      }
      ctx.fillStyle = isCur ? (pal === PALETTES.dark ? "#0A0E13" : "#FAF6EE") : (isVis ? pal.ink : pal.inkMuted);
      ctx.fillText(pLabel, ix + itemW / 2, y + h * 0.72);
    }
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
  }

  function renderModelCardCanvas(canvas, cp, allCheckpoints, options) {
    const ratio = options.ratio || "3:4";
    const theme = options.theme || "parchment";
    const lang = options.lang || "zh";
    const alias = (options.alias || "").trim() || (lang === "zh" ? "Carbon-Student-01" : "Carbon-Student-01");
    const privacyMask = options.privacyMask !== false;
    const maskGoal = Boolean(options.maskGoal);

    const t = global.CD_I18N.dict[lang];
    const tc = t.cardCanvas;
    const pal = PALETTES[theme] || PALETTES.parchment;
    const ev = global.CD_SCHEMA.summarizeEvidence(cp);
    const ds = global.CD_SCHEMA.summarizeSamples(cp);
    const visited = global.CD_LINEAGE.getVisitedPhases(allCheckpoints, cp);
    const pos = global.CD_LINEAGE.getSnapshotPosition(allCheckpoints, cp);
    const sealLabel = t.statusSealMap[cp.status] || cp.status;
    const sealColor = cp.status === "passed" ? pal.indep : (cp.status === "paused" ? pal.assist : (cp.status === "ended" ? pal.unspec : pal.indigo));
    const sealBg = cp.status === "passed" ? pal.indepSoft : (cp.status === "paused" ? pal.assistSoft : pal.indigoSoft);

    const isPortrait = ratio === "3:4";
    const W = isPortrait ? 1080 : 1600;
    const H = isPortrait ? 1440 : 900;
    canvas.width = W;
    canvas.height = H;

    const ctx = canvas.getContext("2d");
    // Background
    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, W, H);

    // Subtle diagonal ledger lines on parchment or fine grid on dark
    ctx.save();
    ctx.strokeStyle = pal.rule;
    ctx.lineWidth = 1;
    ctx.globalAlpha = theme === "dark" ? 0.25 : 0.16;
    const stepGrid = 48;
    for (let gx = 0; gx < W; gx += stepGrid) {
      ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, H); ctx.stroke();
    }
    if (theme === "dark") {
      for (let gy = 0; gy < H; gy += stepGrid) {
        ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke();
      }
    }
    ctx.restore();

    // Outer framed sheet
    const outerPad = isPortrait ? 44 : 40;
    const frameW = W - outerPad * 2;
    const frameH = H - outerPad * 2;
    roundRect(ctx, outerPad, outerPad, frameW, frameH, 18);
    ctx.fillStyle = pal.card;
    ctx.fill();
    ctx.strokeStyle = pal.rule;
    ctx.lineWidth = 2;
    ctx.stroke();

    // Top accent bar
    roundRect(ctx, outerPad, outerPad, frameW, 10, 5);
    ctx.fillStyle = pal.indigo;
    ctx.fill();

    drawCornerTicks(ctx, outerPad + 18, outerPad + 22, frameW - 36, frameH - 40, 22, pal.indigo);

    const innerX = outerPad + 54;
    const innerW = frameW - 108;

    const goalText = (privacyMask && maskGoal) ? tc.goalRedacted : cp.config.goal;
    const totalEv = ev.total;
    const pIndep = totalEv ? ev.independent / totalEv : 0;
    const pAssist = totalEv ? ev.assisted / totalEv : 0;
    const pUnspec = totalEv ? ev.unspecified / totalEv : 0;

    if (isPortrait) {
      /* ── 3:4 PORTRAIT (1080 x 1440) ───────────────────────────────── */
      let y = outerPad + 72;

      // Header row
      drawAlembicEmblem(ctx, innerX + 26, y + 20, 52, pal);
      ctx.fillStyle = pal.indigo;
      ctx.font = "700 18px " + MONO;
      ctx.fillText(tc.headerKicker, innerX + 70, y + 14);
      ctx.fillStyle = pal.inkMuted;
      ctx.font = "500 18px " + MONO;
      ctx.fillText(global.CD_I18N.fmt(tc.lineageFmt, { k: pos.index, total: pos.total }) + " · v" + cp.version, innerX + 70, y + 40);

      if (privacyMask) {
        const bx = innerX + innerW - 168;
        roundRect(ctx, bx, y + 4, 168, 34, 17);
        ctx.fillStyle = pal.indepSoft;
        ctx.fill();
        ctx.strokeStyle = pal.indep;
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.fillStyle = pal.indep;
        ctx.font = "700 13px " + MONO;
        ctx.textAlign = "center";
        ctx.fillText(tc.privacyBadge, bx + 84, y + 26);
        ctx.textAlign = "left";
      }

      y += 90;
      ctx.strokeStyle = pal.rule;
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(innerX, y); ctx.lineTo(innerX + innerW, y); ctx.stroke();
      y += 42;

      // Base model + Wax seal
      drawWaxSeal(ctx, innerX + innerW - 76, y + 44, 68, sealLabel, sealColor, sealBg);
      ctx.fillStyle = pal.inkMuted;
      ctx.font = "700 17px " + MONO;
      ctx.fillText(tc.baseModel, innerX, y);
      ctx.fillStyle = pal.ink;
      ctx.font = "700 44px " + SERIF;
      ctx.fillText(alias, innerX, y + 52);

      ctx.fillStyle = pal.inkSec;
      ctx.font = "600 20px " + MONO;
      ctx.fillText(cp.run + "  /  " + cp.id + "  ·  " + cp.kind + (cp.label ? " · " + cp.label : ""), innerX, y + 92);

      y += 140;

      // Goal box
      roundRect(ctx, innerX, y, innerW, 136, 12);
      ctx.fillStyle = pal.sunken;
      ctx.fill();
      ctx.fillStyle = pal.indigo;
      ctx.fillRect(innerX, y + 18, 6, 100);
      ctx.fillStyle = pal.inkMuted;
      ctx.font = "700 16px " + SANS;
      ctx.fillText(tc.goal, innerX + 26, y + 36);
      ctx.fillStyle = pal.ink;
      ctx.font = "700 27px " + SERIF;
      drawWrapped(ctx, goalText, innerX + 26, y + 76, innerW - 52, 38, 2);

      y += 174;

      // P0-P7 Track
      ctx.fillStyle = pal.inkMuted;
      ctx.font = "700 16px " + SANS;
      ctx.fillText(tc.phase + " · " + cp.phase + "   |   " + tc.step + ": " + cp.step + " " + tc.stepsUnit, innerX, y);
      y += 18;
      drawPhaseTrack(ctx, innerX, y, innerW, 74, cp.phase, visited, pal, t.phases);
      y += 112;

      // Evidence split block
      roundRect(ctx, innerX, y, innerW, 200, 14);
      ctx.fillStyle = pal.bg;
      ctx.fill();
      ctx.strokeStyle = pal.rule;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = pal.ink;
      ctx.font = "700 21px " + SERIF;
      ctx.fillText(tc.evidenceTitle, innerX + 26, y + 40);

      // Counts row
      const cols = [
        { num: ev.independent, label: tc.indep, color: pal.indep },
        { num: ev.assisted, label: tc.assist, color: pal.assist },
        { num: ev.unspecified, label: tc.unspec, color: pal.unspec }
      ];
      for (let i = 0; i < 3; i++) {
        const cx = innerX + 26 + i * ((innerW - 52) / 3);
        ctx.fillStyle = cols[i].color;
        ctx.font = "700 54px " + SERIF;
        ctx.fillText(String(cols[i].num), cx, y + 106);
        ctx.fillStyle = pal.inkSec;
        ctx.font = "600 19px " + SANS;
        ctx.fillText(cols[i].label, cx, y + 136);
      }

      // Stacked honest bar
      const barX = innerX + 26;
      const barY = y + 158;
      const barW = innerW - 52;
      const barH = 18;
      roundRect(ctx, barX, barY, barW, barH, 9);
      ctx.fillStyle = pal.sunken;
      ctx.fill();
      if (totalEv > 0) {
        let curX = barX;
        if (ev.independent > 0) {
          const sw = Math.max(12, barW * pIndep);
          ctx.fillStyle = pal.indep;
          roundRect(ctx, curX, barY, Math.min(sw, barX + barW - curX), barH, 6);
          ctx.fill();
          curX += sw;
        }
        if (ev.assisted > 0 && curX < barX + barW) {
          const sw = Math.max(12, barW * pAssist);
          ctx.fillStyle = pal.assist;
          ctx.fillRect(curX + 2, barY, Math.max(0, Math.min(sw - 2, barX + barW - curX - 2)), barH);
          curX += sw;
        }
        if (ev.unspecified > 0 && curX < barX + barW) {
          ctx.fillStyle = pal.unspec;
          ctx.fillRect(curX + 2, barY, Math.max(0, barX + barW - curX - 2), barH);
        }
      }

      y += 236;

      // Two-column Exposure + Unknowns
      const halfW = (innerW - 24) / 2;
      roundRect(ctx, innerX, y, halfW, 132, 12);
      ctx.fillStyle = pal.sunken;
      ctx.fill();
      ctx.fillStyle = pal.inkMuted;
      ctx.font = "700 17px " + SANS;
      ctx.fillText(tc.samplesTitle, innerX + 22, y + 36);
      ctx.fillStyle = pal.ink;
      ctx.font = "700 30px " + MONO;
      ctx.fillText("T:" + ds.groups.T.length + "  V:" + ds.groups.V.length + "  B:" + ds.groups.B.length, innerX + 22, y + 84);
      if (ds.alerts > 0) {
        ctx.fillStyle = pal.alert;
        ctx.font = "600 14px " + SANS;
        ctx.fillText(global.CD_I18N.fmt(tc.exposureWarnFmt, { n: ds.alerts }), innerX + 22, y + 114);
      }

      const rx = innerX + halfW + 24;
      roundRect(ctx, rx, y, halfW, 132, 12);
      ctx.fillStyle = cp.evidence.unknown.length > 0 ? pal.alertSoft : pal.indepSoft;
      ctx.fill();
      ctx.fillStyle = cp.evidence.unknown.length > 0 ? pal.alert : pal.indep;
      ctx.font = "700 17px " + SANS;
      ctx.fillText(tc.unknownsTitle, rx + 22, y + 36);
      ctx.font = "700 26px " + SERIF;
      const unkText = cp.evidence.unknown.length === 0
        ? tc.unknownNone
        : (privacyMask
          ? global.CD_I18N.fmt(tc.unknownRedacted, { n: cp.evidence.unknown.length })
          : global.CD_I18N.fmt(tc.unknownCountFmt, { n: cp.evidence.unknown.length }));
      drawWrapped(ctx, unkText, rx + 22, y + 78, halfW - 44, 32, 2);

      y += 168;

      // Strategy / next action strip
      roundRect(ctx, innerX, y, innerW, 114, 12);
      ctx.fillStyle = pal.bg;
      ctx.fill();
      ctx.strokeStyle = pal.rule;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.fillStyle = pal.indep;
      ctx.font = "700 16px " + SANS;
      ctx.fillText(tc.strategyTitle, innerX + 24, y + 34);
      ctx.fillStyle = pal.inkSec;
      ctx.font = "500 21px " + SANS;
      const nextStr = privacyMask ? tc.strategyRedacted : (cp.strategy.next || "");
      drawWrapped(ctx, nextStr, innerX + 24, y + 68, innerW - 48, 30, 2);

      // Footer
      const fy = outerPad + frameH - 48;
      ctx.strokeStyle = pal.rule;
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(innerX, fy - 36); ctx.lineTo(innerX + innerW, fy - 36); ctx.stroke();

      ctx.fillStyle = pal.inkSec;
      ctx.font = "italic 20px " + SERIF;
      ctx.fillText(tc.footerLeft, innerX, fy);
      ctx.fillStyle = pal.inkMuted;
      ctx.font = "500 15px " + MONO;
      ctx.textAlign = "right";
      ctx.fillText(tc.footerRight, innerX + innerW, fy);
      ctx.textAlign = "left";
    } else {
      /* ── 16:9 LANDSCAPE (1600 x 900) ──────────────────────────────── */
      let y = outerPad + 64;
      drawAlembicEmblem(ctx, innerX + 24, y + 18, 48, pal);
      ctx.fillStyle = pal.indigo;
      ctx.font = "700 17px " + MONO;
      ctx.fillText(tc.headerKicker, innerX + 66, y + 12);
      ctx.fillStyle = pal.inkMuted;
      ctx.font = "500 16px " + MONO;
      ctx.fillText(cp.run + " / " + cp.id + " · " + cp.kind + " · v" + cp.version + " · " + global.CD_I18N.fmt(tc.lineageFmt, { k: pos.index, total: pos.total }), innerX + 66, y + 36);

      if (privacyMask) {
        const bx = innerX + innerW - 168;
        roundRect(ctx, bx, y + 2, 168, 34, 17);
        ctx.fillStyle = pal.indepSoft;
        ctx.fill();
        ctx.strokeStyle = pal.indep;
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.fillStyle = pal.indep;
        ctx.font = "700 13px " + MONO;
        ctx.textAlign = "center";
        ctx.fillText(tc.privacyBadge, bx + 84, y + 24);
        ctx.textAlign = "left";
      }

      y += 74;
      ctx.strokeStyle = pal.rule;
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(innerX, y); ctx.lineTo(innerX + innerW, y); ctx.stroke();

      // Main 2-column content
      const colLeftW = 790;
      const colGap = 44;
      const colRightX = innerX + colLeftW + colGap;
      const colRightW = innerW - colLeftW - colGap;

      let ly = y + 36;
      ctx.fillStyle = pal.inkMuted;
      ctx.font = "700 15px " + MONO;
      ctx.fillText(tc.baseModel + "   ·   " + tc.step + ": " + cp.step + " " + tc.stepsUnit, innerX, ly);
      ctx.fillStyle = pal.ink;
      ctx.font = "700 44px " + SERIF;
      ctx.fillText(alias, innerX, ly + 50);

      ly += 82;
      roundRect(ctx, innerX, ly, colLeftW, 128, 12);
      ctx.fillStyle = pal.sunken;
      ctx.fill();
      ctx.fillStyle = pal.indigo;
      ctx.fillRect(innerX, ly + 18, 6, 92);
      ctx.fillStyle = pal.inkMuted;
      ctx.font = "700 15px " + SANS;
      ctx.fillText(tc.goal, innerX + 24, ly + 32);
      ctx.fillStyle = pal.ink;
      ctx.font = "700 26px " + SERIF;
      drawWrapped(ctx, goalText, innerX + 24, ly + 70, colLeftW - 48, 36, 2);

      ly += 158;
      ctx.fillStyle = pal.inkMuted;
      ctx.font = "700 15px " + SANS;
      ctx.fillText(tc.phase + " · " + cp.phase, innerX, ly);
      drawPhaseTrack(ctx, innerX, ly + 16, colLeftW, 70, cp.phase, visited, pal, t.phases);

      ly += 128;
      ctx.fillStyle = pal.indep;
      ctx.font = "700 15px " + SANS;
      ctx.fillText(tc.strategyTitle, innerX, ly);
      ctx.fillStyle = pal.inkSec;
      ctx.font = "500 20px " + SANS;
      const nextStrL = privacyMask ? tc.strategyRedacted : (cp.strategy.next || "");
      drawWrapped(ctx, nextStrL, innerX, ly + 32, colLeftW, 28, 2);

      // Right column: Wax seal + Evidence Split + Exposure + Unknowns
      let ry = y + 36;
      drawWaxSeal(ctx, colRightX + colRightW - 76, ry + 54, 68, sealLabel, sealColor, sealBg);
      ctx.fillStyle = pal.inkMuted;
      ctx.font = "700 16px " + MONO;
      ctx.fillText(tc.samplesTitle, colRightX, ry + 14);
      ctx.fillStyle = pal.ink;
      ctx.font = "700 32px " + MONO;
      ctx.fillText("T:" + ds.groups.T.length + " V:" + ds.groups.V.length + " B:" + ds.groups.B.length, colRightX, ry + 56);
      ctx.fillStyle = cp.evidence.unknown.length > 0 ? pal.alert : pal.indep;
      ctx.font = "700 19px " + SANS;
      const unkShort = cp.evidence.unknown.length === 0
        ? tc.unknownNone
        : global.CD_I18N.fmt(tc.unknownCountFmt, { n: cp.evidence.unknown.length });
      ctx.fillText(tc.unknownsTitle + ": " + unkShort, colRightX, ry + 96);

      ry += 140;
      roundRect(ctx, colRightX, ry, colRightW, 244, 14);
      ctx.fillStyle = pal.bg;
      ctx.fill();
      ctx.strokeStyle = pal.rule;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = pal.ink;
      ctx.font = "700 20px " + SERIF;
      drawWrapped(ctx, tc.evidenceTitle, colRightX + 24, ry + 38, colRightW - 48, 26, 2);

      const rCols = [
        { num: ev.independent, label: tc.indep, color: pal.indep },
        { num: ev.assisted, label: tc.assist, color: pal.assist },
        { num: ev.unspecified, label: tc.unspec, color: pal.unspec }
      ];
      for (let i = 0; i < 3; i++) {
        const cx = colRightX + 24 + i * ((colRightW - 48) / 3);
        ctx.fillStyle = rCols[i].color;
        ctx.font = "700 58px " + SERIF;
        ctx.fillText(String(rCols[i].num), cx, ry + 132);
        ctx.fillStyle = pal.inkSec;
        ctx.font = "600 19px " + SANS;
        ctx.fillText(rCols[i].label, cx, ry + 164);
      }

      const bX = colRightX + 24;
      const bY = ry + 194;
      const bW = colRightW - 48;
      const bH = 20;
      roundRect(ctx, bX, bY, bW, bH, 10);
      ctx.fillStyle = pal.sunken;
      ctx.fill();
      if (totalEv > 0) {
        let cx = bX;
        if (ev.independent > 0) {
          const sw = Math.max(12, bW * pIndep);
          ctx.fillStyle = pal.indep;
          roundRect(ctx, cx, bY, Math.min(sw, bX + bW - cx), bH, 6);
          ctx.fill();
          cx += sw;
        }
        if (ev.assisted > 0 && cx < bX + bW) {
          const sw = Math.max(12, bW * pAssist);
          ctx.fillStyle = pal.assist;
          ctx.fillRect(cx + 2, bY, Math.max(0, Math.min(sw - 2, bX + bW - cx - 2)), bH);
          cx += sw;
        }
        if (ev.unspecified > 0 && cx < bX + bW) {
          ctx.fillStyle = pal.unspec;
          ctx.fillRect(cx + 2, bY, Math.max(0, bX + bW - cx - 2), bH);
        }
      }

      // Footer
      const fy = outerPad + frameH - 42;
      ctx.strokeStyle = pal.rule;
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(innerX, fy - 34); ctx.lineTo(innerX + innerW, fy - 34); ctx.stroke();

      ctx.fillStyle = pal.inkSec;
      ctx.font = "italic 20px " + SERIF;
      ctx.fillText(tc.footerLeft, innerX, fy);
      ctx.fillStyle = pal.inkMuted;
      ctx.font = "500 16px " + MONO;
      ctx.textAlign = "right";
      ctx.fillText(tc.footerRight, innerX + innerW, fy);
      ctx.textAlign = "left";
    }
  }

  global.CD_MODEL_CARD = {
    renderModelCardCanvas: renderModelCardCanvas
  };
})(window);
