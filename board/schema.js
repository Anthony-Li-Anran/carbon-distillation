/* Carbon Distillation Training Board — Strict Schema v3 Validator, Extractor & Parsers */
(function (global) {
  "use strict";

  const ID_RE = /^[A-Za-z0-9][A-Za-z0-9_-]{0,79}$/;
  const PHASE_RE = /^P[0-7]$/;
  const VALID_KINDS = ["export", "frozen"];
  const VALID_STATUSES = ["active", "paused", "ended", "passed"];

  const TOP_KEYS = [
    "format", "version", "id", "kind", "label", "parent", "run",
    "status", "phase", "step", "config", "cursor", "data", "evidence", "strategy"
  ];
  const CONFIG_KEYS = ["goal", "criteria", "tools", "budget", "changes"];
  const CURSOR_KEYS = ["main", "stack", "pending", "help", "needs"];
  const DATA_KEYS = ["plan", "actual", "reserve", "samples"];
  const EVIDENCE_KEYS = ["baseline", "log", "unknown"];
  const STRATEGY_KEYS = ["method", "reason", "expect", "next"];

  function isPlainObject(v) {
    return v !== null && typeof v === "object" && !Array.isArray(v);
  }

  function isNonEmptyString(v) {
    return typeof v === "string" && v.length >= 1;
  }

  function isNullableNonEmptyString(v) {
    return v === null || isNonEmptyString(v);
  }

  function checkExactKeys(obj, expected, path, errors) {
    const keys = Object.keys(obj);
    for (let i = 0; i < expected.length; i++) {
      const k = expected[i];
      if (!Object.prototype.hasOwnProperty.call(obj, k)) {
        errors.push(path + ": missing required key '" + k + "'");
      }
    }
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      if (expected.indexOf(k) === -1) {
        errors.push(path + ": unexpected extra key '" + k + "'");
      }
    }
  }

  function checkStringArray(val, path, errors) {
    if (!Array.isArray(val)) {
      errors.push(path + ": expected array of non-empty strings");
      return;
    }
    for (let i = 0; i < val.length; i++) {
      if (!isNonEmptyString(val[i])) {
        errors.push(path + "[" + i + "]: must be a non-empty string");
      }
    }
  }

  /**
   * Detect duplicate object keys in a raw JSON text slice before JSON.parse.
   * Returns first duplicate key path found, or null.
   */
  function findDuplicateKey(jsonText) {
    let i = 0;
    const len = jsonText.length;

    function skipWS() {
      while (i < len && (jsonText[i] === " " || jsonText[i] === "\t" || jsonText[i] === "\r" || jsonText[i] === "\n")) {
        i++;
      }
    }

    function readString() {
      if (jsonText[i] !== '"') return null;
      i++;
      let out = "";
      while (i < len) {
        const ch = jsonText[i];
        if (ch === "\\") {
          const next = jsonText[i + 1];
          if (next === undefined) return out;
          if (next === "u") {
            const hex = jsonText.slice(i + 2, i + 6);
            if (/^[0-9a-fA-F]{4}$/.test(hex)) {
              out += String.fromCharCode(parseInt(hex, 16));
              i += 6;
              continue;
            }
          }
          const escMap = { '"': '"', "\\": "\\", "/": "/", b: "\b", f: "\f", n: "\n", r: "\r", t: "\t" };
          out += Object.prototype.hasOwnProperty.call(escMap, next) ? escMap[next] : next;
          i += 2;
          continue;
        }
        if (ch === '"') {
          i++;
          return out;
        }
        out += ch;
        i++;
      }
      return out;
    }

    function scanValue(path) {
      skipWS();
      if (i >= len) return null;
      const ch = jsonText[i];
      if (ch === "{") {
        i++;
        const seen = new Set();
        skipWS();
        if (jsonText[i] === "}") {
          i++;
          return null;
        }
        while (i < len) {
          skipWS();
          const key = readString();
          if (key === null) return null;
          const childPath = path ? path + "." + key : key;
          if (seen.has(key)) return childPath;
          seen.add(key);
          skipWS();
          if (jsonText[i] !== ":") return null;
          i++;
          const dup = scanValue(childPath);
          if (dup) return dup;
          skipWS();
          if (jsonText[i] === ",") {
            i++;
            continue;
          }
          if (jsonText[i] === "}") {
            i++;
            return null;
          }
          return null;
        }
        return null;
      }
      if (ch === "[") {
        i++;
        let idx = 0;
        skipWS();
        if (jsonText[i] === "]") {
          i++;
          return null;
        }
        while (i < len) {
          const dup = scanValue(path + "[" + idx + "]");
          if (dup) return dup;
          idx++;
          skipWS();
          if (jsonText[i] === ",") {
            i++;
            continue;
          }
          if (jsonText[i] === "]") {
            i++;
            return null;
          }
          return null;
        }
        return null;
      }
      if (ch === '"') {
        readString();
        return null;
      }
      while (i < len && ",}] \t\r\n".indexOf(jsonText[i]) === -1) i++;
      return null;
    }

    return scanValue("$");
  }

  /**
   * Strict client-side mirror of references/checkpoint.schema.json + state.md advisories.
   */
  function validateCheckpoint(obj) {
    const errors = [];
    const warnings = [];

    if (!isPlainObject(obj)) {
      return { valid: false, errors: ["$: root value must be a JSON object"], warnings: [] };
    }

    checkExactKeys(obj, TOP_KEYS, "$", errors);

    if (obj.format !== "carbon-distillation") {
      errors.push("$.format: must equal 'carbon-distillation'");
    }
    if (obj.version !== 3) {
      errors.push("$.version: must equal integer 3");
    }
    if (typeof obj.id !== "string" || !ID_RE.test(obj.id)) {
      errors.push("$.id: must match ^[A-Za-z0-9][A-Za-z0-9_-]{0,79}$");
    }
    if (VALID_KINDS.indexOf(obj.kind) === -1) {
      errors.push("$.kind: must be 'export' or 'frozen'");
    }
    if (!isNullableNonEmptyString(obj.label)) {
      errors.push("$.label: must be null or a non-empty string");
    }
    if (obj.parent !== null) {
      if (typeof obj.parent !== "string" || !ID_RE.test(obj.parent)) {
        errors.push("$.parent: must be null or match ^[A-Za-z0-9][A-Za-z0-9_-]{0,79}$");
      } else if (obj.parent === obj.id) {
        errors.push("$.parent: cannot equal $.id (" + obj.id + ")");
      }
    }
    if (typeof obj.run !== "string" || !ID_RE.test(obj.run)) {
      errors.push("$.run: must match ^[A-Za-z0-9][A-Za-z0-9_-]{0,79}$");
    }
    if (VALID_STATUSES.indexOf(obj.status) === -1) {
      errors.push("$.status: must be one of " + VALID_STATUSES.join(", "));
    }
    if (typeof obj.phase !== "string" || !PHASE_RE.test(obj.phase)) {
      errors.push("$.phase: must match ^P[0-7]$");
    }
    if (typeof obj.step !== "number" || !Number.isInteger(obj.step) || obj.step < 0) {
      errors.push("$.step: must be an integer >= 0");
    }

    if (isPlainObject(obj.config)) {
      checkExactKeys(obj.config, CONFIG_KEYS, "$.config", errors);
      if (!isNonEmptyString(obj.config.goal)) errors.push("$.config.goal: must be a non-empty string");
      if (!isNullableNonEmptyString(obj.config.criteria)) errors.push("$.config.criteria: must be null or non-empty string");
      if (!isNullableNonEmptyString(obj.config.tools)) errors.push("$.config.tools: must be null or non-empty string");
      if (!isNullableNonEmptyString(obj.config.budget)) errors.push("$.config.budget: must be null or non-empty string");
      checkStringArray(obj.config.changes, "$.config.changes", errors);
    } else if (Object.prototype.hasOwnProperty.call(obj, "config")) {
      errors.push("$.config: must be an object");
    }

    if (isPlainObject(obj.cursor)) {
      checkExactKeys(obj.cursor, CURSOR_KEYS, "$.cursor", errors);
      if (!isNullableNonEmptyString(obj.cursor.main)) errors.push("$.cursor.main: must be null or non-empty string");
      checkStringArray(obj.cursor.stack, "$.cursor.stack", errors);
      if (!isNullableNonEmptyString(obj.cursor.pending)) errors.push("$.cursor.pending: must be null or non-empty string");
      if (!isNullableNonEmptyString(obj.cursor.help)) errors.push("$.cursor.help: must be null or non-empty string");
      checkStringArray(obj.cursor.needs, "$.cursor.needs", errors);
    } else if (Object.prototype.hasOwnProperty.call(obj, "cursor")) {
      errors.push("$.cursor: must be an object");
    }

    if (isPlainObject(obj.data)) {
      checkExactKeys(obj.data, DATA_KEYS, "$.data", errors);
      if (!isNullableNonEmptyString(obj.data.plan)) errors.push("$.data.plan: must be null or non-empty string");
      if (!isNullableNonEmptyString(obj.data.actual)) errors.push("$.data.actual: must be null or non-empty string");
      if (!isNullableNonEmptyString(obj.data.reserve)) errors.push("$.data.reserve: must be null or non-empty string");
      checkStringArray(obj.data.samples, "$.data.samples", errors);
    } else if (Object.prototype.hasOwnProperty.call(obj, "data")) {
      errors.push("$.data: must be an object");
    }

    if (isPlainObject(obj.evidence)) {
      checkExactKeys(obj.evidence, EVIDENCE_KEYS, "$.evidence", errors);
      if (!isNullableNonEmptyString(obj.evidence.baseline)) errors.push("$.evidence.baseline: must be null or non-empty string");
      checkStringArray(obj.evidence.log, "$.evidence.log", errors);
      checkStringArray(obj.evidence.unknown, "$.evidence.unknown", errors);
    } else if (Object.prototype.hasOwnProperty.call(obj, "evidence")) {
      errors.push("$.evidence: must be an object");
    }

    if (isPlainObject(obj.strategy)) {
      checkExactKeys(obj.strategy, STRATEGY_KEYS, "$.strategy", errors);
      if (!isNullableNonEmptyString(obj.strategy.method)) errors.push("$.strategy.method: must be null or non-empty string");
      if (!isNullableNonEmptyString(obj.strategy.reason)) errors.push("$.strategy.reason: must be null or non-empty string");
      if (!isNullableNonEmptyString(obj.strategy.expect)) errors.push("$.strategy.expect: must be null or non-empty string");
      if (!isNonEmptyString(obj.strategy.next)) errors.push("$.strategy.next: must be a non-empty string");
    } else if (Object.prototype.hasOwnProperty.call(obj, "strategy")) {
      errors.push("$.strategy: must be an object");
    }

    /* Semantic advisories (valid per schema, helpful for catching subtle drift) */
    if (errors.length === 0) {
      if (obj.evidence.log.length !== obj.step) {
        warnings.push("step=" + obj.step + " while evidence.log has " + obj.evidence.log.length + " entries (acceptable if merged by interval)");
      }
      if (obj.status === "passed" && obj.evidence.unknown.length > 0) {
        warnings.push("status is 'passed' while evidence.unknown still lists " + obj.evidence.unknown.length + " item(s)");
      }
      if (obj.data && Array.isArray(obj.data.samples)) {
        for (let i = 0; i < obj.data.samples.length; i++) {
          const parsed = parseSampleEntry(obj.data.samples[i]);
          if (parsed.leakAlert) {
            warnings.push("Exposure alert on " + (parsed.sampleId || parsed.raw) + ": V/B entry mentions seen/hint/demo");
          }
        }
      }
    }

    return {
      valid: errors.length === 0,
      errors: errors,
      warnings: warnings
    };
  }

  /**
   * String-aware top-level JSON block scanner. Extracts {...} or [...] blocks from raw chat logs.
   */
  function extractJsonCandidates(rawText) {
    const candidates = [];
    const text = String(rawText || "");
    const len = text.length;
    let i = 0;

    while (i < len) {
      const ch = text[i];
      if (ch === "{" || ch === "[") {
        const start = i;
        const stack = [ch];
        let inStr = false;
        let esc = false;
        i++;
        while (i < len && stack.length > 0) {
          const c = text[i];
          if (inStr) {
            if (esc) {
              esc = false;
            } else if (c === "\\") {
              esc = true;
            } else if (c === '"') {
              inStr = false;
            }
          } else {
            if (c === '"') {
              inStr = true;
            } else if (c === "{" || c === "[") {
              stack.push(c);
            } else if (c === "}" || c === "]") {
              const top = stack[stack.length - 1];
              if ((top === "{" && c === "}") || (top === "[" && c === "]")) {
                stack.pop();
              } else {
                break;
              }
            }
          }
          i++;
        }
        if (stack.length === 0) {
          const slice = text.slice(start, i);
          if (slice.indexOf("carbon-distillation") !== -1 || slice.indexOf('"version"') !== -1 || candidates.length === 0) {
            candidates.push(slice);
          }
        }
        continue;
      }
      i++;
    }
    return candidates;
  }

  function extractCheckpointsFromText(rawText) {
    const trimmed = String(rawText || "").trim();
    const checkpoints = [];
    const rejected = [];

    if (!trimmed) {
      return { checkpoints: [], rejected: [{ message: "empty" }] };
    }

    function handleParsed(value, rawSlice) {
      if (Array.isArray(value)) {
        for (let j = 0; j < value.length; j++) {
          const item = value[j];
          const res = validateCheckpoint(item);
          if (res.valid) {
            checkpoints.push({ data: item, validation: res });
          } else {
            rejected.push({
              id: (item && typeof item.id === "string") ? item.id : null,
              errors: res.errors
            });
          }
        }
      } else if (isPlainObject(value)) {
        const res = validateCheckpoint(value);
        if (res.valid) {
          checkpoints.push({ data: value, validation: res });
        } else {
          rejected.push({
            id: (typeof value.id === "string") ? value.id : null,
            errors: res.errors,
            rawPreview: String(rawSlice || "").slice(0, 140)
          });
        }
      }
    }

    /* Fast path: pure JSON document */
    if ((trimmed[0] === "{" && trimmed[trimmed.length - 1] === "}") || (trimmed[0] === "[" && trimmed[trimmed.length - 1] === "]")) {
      const dup = findDuplicateKey(trimmed);
      if (dup) {
        rejected.push({ duplicateKey: dup, errors: ["Duplicate JSON key: " + dup] });
        return { checkpoints: [], rejected: rejected };
      }
      try {
        handleParsed(JSON.parse(trimmed), trimmed);
        return { checkpoints: checkpoints, rejected: rejected };
      } catch (e) {
        /* fall through to scanner in case two objects are separated by prose/newlines */
      }
    }

    /* Scan fenced blocks and embedded braces */
    const candidates = extractJsonCandidates(trimmed);
    for (let k = 0; k < candidates.length; k++) {
      const slice = candidates[k];
      const dup = findDuplicateKey(slice);
      if (dup) {
        rejected.push({ duplicateKey: dup, errors: ["Duplicate JSON key: " + dup] });
        continue;
      }
      try {
        const parsed = JSON.parse(slice);
        if (Array.isArray(parsed)) {
          const hasAny = parsed.some(function (it) { return isPlainObject(it) && (it.format === "carbon-distillation" || Object.prototype.hasOwnProperty.call(it, "phase")); });
          if (hasAny || candidates.length === 1) handleParsed(parsed, slice);
        } else if (isPlainObject(parsed)) {
          if (parsed.format === "carbon-distillation" || Object.prototype.hasOwnProperty.call(parsed, "phase") || candidates.length === 1) {
            handleParsed(parsed, slice);
          }
        }
      } catch (e) {
        if (candidates.length === 1 || slice.indexOf("carbon-distillation") !== -1) {
          rejected.push({ parseError: e.message, errors: ["JSON syntax error: " + e.message] });
        }
      }
    }

    if (checkpoints.length === 0 && rejected.length === 0) {
      rejected.push({ parseError: "No JSON object found", errors: ["No JSON object found in input"] });
    }

    return { checkpoints: checkpoints, rejected: rejected };
  }

  /**
   * Deduplicate checkpoints by id, keeping latest occurrence.
   */
  function deduplicateCheckpoints(list) {
    const map = new Map();
    const order = [];
    for (let i = 0; i < list.length; i++) {
      const cp = list[i];
      if (!cp || !cp.id) continue;
      if (!map.has(cp.id)) {
        order.push(cp.id);
      }
      map.set(cp.id, cp);
    }
    return order.map(function (id) { return map.get(id); });
  }

  /**
   * Conservative parser for evidence.log lines.
   * Never invents scores; separates independent vs. assisted vs. unspecified strictly.
   */
  function parseEvidenceEntry(line, index) {
    const raw = String(line || "").trim();
    const stepMatch = raw.match(/^(?:Step\s*)?(\d+(?:\s*[-–~]\s*\d+)?)\s*[·|:\s]/i);
    const stepToken = stepMatch ? stepMatch[1].replace(/\s+/g, "") : String(index + 1);
    const sampleMatch = raw.match(/\b([TVB]\d+[A-Za-z0-9_-]*)\b/);
    const sampleId = sampleMatch ? sampleMatch[1] : null;
    const sampleGroup = sampleId ? sampleId[0] : "other";

    /* Strip negated hint/assistance phrases before scanning for assisted markers so "无提示完成" / "no hint" stay independent */
    const cleaned = raw.replace(/(无提示|没有提示|未提示|不看提示|无辅助|未给提示|no\s+hints?|without\s+hints?|without\s+scaffold(?:ing)?|unassisted|unaided)/gi, " ");
    const hasAssisted = /(提示后|示范后|引导后|辅助后|有提示|受助|给提示|示范|引导|框架|提示|after\s+hint|hinted|with\s+hint|assisted|guided|after\s+demo|scaffold|prompted)/i.test(cleaned);
    const hasIndependent = /(^|[\s·|,，:：])(独立|无提示|自主|盲测|independent|no\s+hints?|unassisted|unaided|blind)([\s·|,，:：]|$)/i.test(raw);

    let assistance = "unspecified";
    if (hasAssisted) {
      assistance = "assisted";
    } else if (hasIndependent) {
      assistance = "independent";
    }

    return {
      index: index,
      raw: raw,
      stepToken: stepToken,
      sampleId: sampleId,
      sampleGroup: sampleGroup,
      assistance: assistance
    };
  }

  function summarizeEvidence(cp) {
    const log = (cp && cp.evidence && Array.isArray(cp.evidence.log)) ? cp.evidence.log : [];
    const entries = log.map(function (line, idx) { return parseEvidenceEntry(line, idx); });
    let independent = 0;
    let assisted = 0;
    let unspecified = 0;
    for (let i = 0; i < entries.length; i++) {
      if (entries[i].assistance === "independent") independent++;
      else if (entries[i].assistance === "assisted") assisted++;
      else unspecified++;
    }
    return {
      total: entries.length,
      independent: independent,
      assisted: assisted,
      unspecified: unspecified,
      entries: entries
    };
  }

  /**
   * Conservative parser for data.samples lines.
   */
  function parseSampleEntry(line) {
    const raw = String(line || "").trim();
    const idMatch = raw.match(/^([TVB]\d+[A-Za-z0-9_-]*)\b/);
    const sampleId = idMatch ? idMatch[1] : null;
    const group = sampleId ? sampleId[0] : "other";

    let provenance = null;
    if (/用户提供|用户|user/i.test(raw)) provenance = "user";
    else if (/自拟|合成|synthetic|invented|self/i.test(raw)) provenance = "synthetic";

    let exposure = "other";
    if (/已发未答|pending|sent\s+unanswered/i.test(raw)) exposure = "pending";
    else if (/未启用|未见|保留|unseen|unused|reserve/i.test(raw)) exposure = "unseen";
    else if (/已见|已练|已测|已用|seen|used|exposed/i.test(raw)) exposure = "seen";

    const sampleCleaned = raw.replace(/(无提示|没有提示|未提示|不看提示|无辅助|未给提示|no\s+hints?|without\s+hints?|unassisted|unaided)/gi, " ");
    const hasHintCue = /(提示|示范|引导|辅助|hint|demo|guided|scaffold|转\s*T)/i.test(sampleCleaned);
    const leakAlert = (group === "V" || group === "B") && hasHintCue;

    return {
      raw: raw,
      sampleId: sampleId,
      group: group,
      provenance: provenance,
      exposure: exposure,
      leakAlert: leakAlert
    };
  }

  function summarizeSamples(cp) {
    const list = (cp && cp.data && Array.isArray(cp.data.samples)) ? cp.data.samples : [];
    const groups = { T: [], V: [], B: [], other: [] };
    let alerts = 0;
    for (let i = 0; i < list.length; i++) {
      const p = parseSampleEntry(list[i]);
      groups[p.group].push(p);
      if (p.leakAlert) alerts++;
    }
    return { total: list.length, groups: groups, alerts: alerts };
  }

  global.CD_SCHEMA = {
    TOP_KEYS: TOP_KEYS,
    validateCheckpoint: validateCheckpoint,
    findDuplicateKey: findDuplicateKey,
    extractCheckpointsFromText: extractCheckpointsFromText,
    deduplicateCheckpoints: deduplicateCheckpoints,
    parseEvidenceEntry: parseEvidenceEntry,
    summarizeEvidence: summarizeEvidence,
    parseSampleEntry: parseSampleEntry,
    summarizeSamples: summarizeSamples
  };
})(window);
