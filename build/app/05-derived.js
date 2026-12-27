/* ============================================================================
   Part 1b: derived measures. Every number the later analyses print comes from
   one of these functions, so a figure is computed in one place only: the
   analyses and the verification probe call the same code.
   ========================================================================== */

/* ---------- series lookups that never throw ---------- */
function sv(com, ind, cty, y) {
  var c = S(com, ind);
  return c ? val(c, cty, y) : null;
}
function sumInd(coms, ind, cty, y) {
  var s = 0, any = false;
  coms.forEach(function (com) {
    var v = sv(com, ind, cty, y);
    if (v !== null) { s += v; any = true; }
  });
  return any ? s : null;
}
function sumSeries(coms, ind, cty) {
  /* per-year total across a list of commodities; a year missing in every one is absent */
  var ys = {};
  coms.forEach(function (com) { var c = S(com, ind); if (!c) return; years(c, cty).forEach(function (y) { ys[y] = 1; }); });
  var out = {};
  Object.keys(ys).forEach(function (y) {
    var v = sumInd(coms, ind, cty, Number(y));
    if (v !== null) out[Number(y)] = v;
  });
  return out;
}

/* ---------- yield, loss, self-sufficiency, import share ---------- */
function yieldOf(com, cty, y) {
  var p = sv(com, "100", cty, y), h = sv(com, "139", cty, y);
  if (p === null || h === null || !h) return null;
  return p / h;
}
function lossRate(com, cty, y) {
  var l = sv(com, "67", cty, y), p = sv(com, "100", cty, y);
  if (l === null || p === null || !p) return null;
  return (l / p) * 100;
}
function selfSuff(com, cty, y) {
  var p = sv(com, "100", cty, y), f = sv(com, "9", cty, y);
  if (p === null || f === null || !f) return null;
  return (p / f) * 100;
}
function importShare(com, cty, y) {
  var p = sv(com, "100", cty, y), m = sv(com, "43", cty, y);
  if (p === null || m === null) return null;
  if (p + m === 0) return null;
  return (m / (p + m)) * 100;
}
function exportShare(com, cty, y) {
  var p = sv(com, "100", cty, y), x = sv(com, "33", cty, y);
  if (p === null || x === null || !p) return null;
  return (x / p) * 100;
}
function feedShare(com, cty, y) {
  var f = sv(com, "11", cty, y), p = sv(com, "100", cty, y), m = sv(com, "43", cty, y);
  if (f === null || p === null) return null;
  var avail = p + (m || 0);
  return avail ? (f / avail) * 100 : null;
}
function procShare(com, cty, y) {
  var pr = sv(com, "166", cty, y), p = sv(com, "100", cty, y);
  if (pr === null || p === null || !p) return null;
  return (pr / p) * 100;
}
function irrigShare(com, cty, y) {
  var i = sv(com, "135", cty, y), h = sv(com, "139", cty, y);
  if (i === null || h === null || !h) return null;
  return (i / h) * 100;
}
function perPerson(v, cty, y, per) {
  var pop = val(POP, cty, y);
  if (v === null || pop === null || !pop) return null;
  return v / pop * (per || 1);
}

/* ---------- growth, index numbers, jumps ---------- */
function factorOf(a, b) { return (a === null || b === null || !a) ? null : b / a; }
function indexAt(code, cty, y0, y) {
  var a = val(code, cty, y0), b = val(code, cty, y);
  if (a === null || b === null || !a) return null;
  return (b / a) * 100;
}
function yoyList(code, cty) {
  var ys = years(code, cty), out = [];
  for (var i = 1; i < ys.length; i++) {
    var a = val(code, cty, ys[i - 1]), b = val(code, cty, ys[i]);
    if (a === null || b === null) continue;
    out.push({ y: ys[i], prev: ys[i - 1], a: a, b: b, d: b - a, pct: a ? ((b - a) / Math.abs(a)) * 100 : null, factor: a ? b / a : null });
  }
  return out;
}
function biggestMove(code, cty) {
  var l = yoyList(code, cty).filter(function (r) { return r.pct !== null && isFinite(r.pct); });
  if (!l.length) return null;
  var best = l[0];
  l.forEach(function (r) { if (Math.abs(r.pct) > Math.abs(best.pct)) best = r; });
  return best;
}
/* a series that jumps by a factor of five or more between two years is not a
   measurement of the same thing on both sides: a unit change, a definition
   change, or a data error. The app names these instead of plotting through them. */
var BREAK_FACTOR = 5;
function seriesBreaks(code, cty) {
  return yoyList(code, cty).filter(function (r) {
    if (r.factor === null || !isFinite(r.factor) || r.factor <= 0) return false;
    return r.factor >= BREAK_FACTOR || r.factor <= 1 / BREAK_FACTOR;
  });
}
function hasBreak(code, cty) { return seriesBreaks(code, cty).length > 0; }
function isConstant(code, cty) {
  var ys = years(code, cty);
  if (ys.length < 5) return false;
  var v0 = val(code, cty, ys[0]);
  for (var i = 1; i < ys.length; i++) if (val(code, cty, ys[i]) !== v0) return false;
  return true;
}
function breakNote(inds) {
  /* caveat printed on any analysis whose series jump scale mid-way */
  var seen = {}, parts = [];
  (inds || []).forEach(function (code) {
    if (!code || seen[code]) return;
    seen[code] = 1;
    var b = seriesBreaks(code, "EG");
    if (!b.length) return;
    var r = b[0];
    parts.push(nd(code) + " " + t("بتقفز من ", "jumps from ") + compact(r.a) + " " + t("سنة ", "in ") + r.prev +
      " " + t("إلى ", "to ") + compact(r.b) + " " + t("سنة ", "in ") + r.y + " (×" + fmt(r.factor, r.factor >= 10 ? 0 : 1) + ")");
  });
  if (!parts.length) return "";
  return note("<b>" + t("تنبيه على السلسلة", "Series caveat") + ":</b> " + parts.join(" · ") + ". " +
    t("القفزة دي أكبر من إن تكون تغيراً حقيقياً في سنة واحدة، فالأرقام قبلها وبعدها مش على نفس المقياس. التحليل بيستخدم الأرقام زي ما هي منشورة، ومابيدمجش الطرفين في نسبة واحدة.",
      "That jump is too large to be a real one-year change, so the numbers on either side are not on the same scale. The analysis uses the numbers as published and does not combine the two sides into a single ratio."), "proj");
}

/* ---------- concentration, spread ---------- */
function hhiOf(values) {
  var tot = 0;
  values.forEach(function (v) { if (v > 0) tot += v; });
  if (!tot) return null;
  var s = 0;
  values.forEach(function (v) { if (v > 0) { var x = v / tot; s += x * x; } });
  return s;
}
function meanOf(a) {
  var s = 0, n = 0;
  a.forEach(function (x) { if (x !== null && isFinite(x)) { s += x; n++; } });
  return n ? s / n : null;
}
function sdOf(a) {
  var m = meanOf(a);
  if (m === null) return null;
  var s = 0, n = 0;
  a.forEach(function (x) { if (x !== null && isFinite(x)) { s += (x - m) * (x - m); n++; } });
  return n > 1 ? Math.sqrt(s / (n - 1)) : null;
}
function minOf(a) { var m = null; a.forEach(function (x) { if (x !== null && isFinite(x) && (m === null || x < m)) m = x; }); return m; }
function maxOf(a) { var m = null; a.forEach(function (x) { if (x !== null && isFinite(x) && (m === null || x > m)) m = x; }); return m; }
function seriesVals(code, cty) { return years(code, cty).map(function (y) { return val(code, cty, y); }); }

/* ---------- arithmetic used by the scenario screen ---------- */
function projMul(base, y0, rate, horizon) {
  var out = [];
  for (var y = y0; y <= horizon; y++) out.push([y, base * Math.pow(1 + rate, y - y0)]);
  return out;
}
function projAdd(base, y0, rate, horizon) {
  var out = [];
  for (var y = y0; y <= horizon; y++) out.push([y, base + rate * (y - y0)]);
  return out;
}
function reqRate(base, target, n) {
  if (base === null || target === null || !base || base <= 0 || target <= 0 || n <= 0) return null;
  return Math.pow(target / base, 1 / n) - 1;
}
function reqYears(base, target, rate) {
  if (base === null || target === null || !base || base <= 0 || target <= 0 || rate === null) return null;
  if (rate <= 0) return null;
  return Math.log(target / base) / Math.log(1 + rate);
}
