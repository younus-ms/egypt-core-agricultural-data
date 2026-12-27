/* ============================================================================
   بيانات زراعية مصر الأساسية — Egypt core agricultural data
   Single-file offline app built from an Africa Information Highway snapshot.
   Part 1: data, language, formatting, series helpers.
   ========================================================================== */
(function () {
"use strict";

var D = JSON.parse(document.getElementById("agri-data").textContent);
var META = D.meta, SER = D.series;
var IND = {}, CODES = [], CTY = {}, CTC = [], SEC = {}, SECS_LIST = [];
META.indicators.forEach(function (i) { IND[i.code] = i; CODES.push(i.code); });
META.countries.forEach(function (c) { CTY[c.code] = c; CTC.push(c.code); });
META.sections.forEach(function (s) { SEC[s.id] = s; });
(function orderSections() {
  /* keep the source hierarchy: parents before children, numeric order inside */
  var ids = META.sections.map(function (s) { return s.id; });
  ids.sort(function (a, b) {
    var pa = a.split(".").map(Number), pb = b.split(".").map(Number);
    for (var i = 0; i < Math.max(pa.length, pb.length); i++) {
      var x = pa[i] === undefined ? -1 : pa[i], y = pb[i] === undefined ? -1 : pb[i];
      if (x !== y) return x - y;
    }
    return 0;
  });
  ids.forEach(function (id) {
    var has = CODES.some(function (c) { return IND[c].sec === id; });
    if (has) SECS_LIST.push(id);
  });
  /* series order: section order, then commodity code, then indicator id */
  function cnum(code) { return code.split(".").map(Number); }
  CODES.sort(function (a, b) {
    var A = IND[a], B = IND[b];
    var sa = SECS_LIST.indexOf(A.sec), sb = SECS_LIST.indexOf(B.sec);
    if (sa !== sb) return sa - sb;
    var ca = cnum(A.com), cb = cnum(B.com);
    for (var i = 0; i < Math.max(ca.length, cb.length); i++) {
      var x = ca[i] === undefined ? -1 : ca[i], y = cb[i] === undefined ? -1 : cb[i];
      if (x !== y) return x - y;
    }
    return Number(A.ind) - Number(B.ind);
  });
})();

/* ---------- language ---------- */
var LS = window.localStorage;
function lsGet(k, d) { try { var v = LS.getItem(k); return v === null ? d : v; } catch (e) { return d; } }
function lsSet(k, v) { try { LS.setItem(k, v); } catch (e) {} }
var DEFLANG = lsGet("agri.deflang", "ar") === "en" ? "en" : "ar";
var LANG = lsGet("agri.lang", DEFLANG) === "en" ? "en" : "ar";
function isAr() { return LANG === "ar"; }
function t(a, b) { return LANG === "ar" ? a : b; }
function cname(c) { return LANG === "ar" ? CTY[c].ar : CTY[c].en; }
function iname(code) { var i = IND[code]; return LANG === "ar" ? i.ar : i.en; }
function ishort(code) { var i = IND[code]; return LANG === "ar" ? i.ind_ar : i.ind_en; }
function cshort(code) { var i = IND[code]; return LANG === "ar" ? i.com_ar : i.com_en; }
function iunit(code) { var i = IND[code]; return LANG === "ar" ? i.unit_ar : i.unit_en; }
function sname(id) { var s = SEC[id]; return s ? (LANG === "ar" ? s.ar : s.en) : id; }

/* ---------- DOM ---------- */
function el(id) { return document.getElementById(id); }
function esc(s) {
  return String(s === null || s === undefined ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
function nd(s) { return '<bdi class="nd">' + s + "</bdi>"; }

/* ---------- numbers ---------- */
function fmt(v, dec) {
  if (v === null || v === undefined || (typeof v === "number" && !isFinite(v))) return "—";
  var d = dec === undefined ? 2 : dec;
  var x = Number(v);
  var a = Math.abs(x);
  if (a >= 1000) d = 0;
  return x.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
}
function sgn(v, dec) {
  if (v === null || v === undefined || !isFinite(v)) return "—";
  return (v > 0 ? "+" : v < 0 ? "−" : "") + fmt(Math.abs(v), dec);
}
function pct(v, dec) { return v === null || v === undefined || !isFinite(v) ? "—" : fmt(v, dec === undefined ? 1 : dec) + "%"; }
function compact(v) {
  if (v === null || v === undefined || !isFinite(v)) return "—";
  var a = Math.abs(v);
  if (a >= 1e9) return fmt(v / 1e9, 2) + t(" مليار", " bn");
  if (a >= 1e6) return fmt(v / 1e6, 2) + t(" مليون", " m");
  if (a >= 1e4) return fmt(v / 1e3, 1) + t(" ألف", " k");
  return fmt(v, a < 10 ? 1 : 0);
}

/* ---------- series access: a missing year is simply absent ---------- */
function obj(code, cty) { return (SER[code] && SER[code][cty]) || null; }
function years(code, cty) {
  var o = obj(code, cty); if (!o) return [];
  return Object.keys(o).map(Number).sort(function (a, b) { return a - b; });
}
function val(code, cty, y) {
  var o = obj(code, cty); if (!o) return null;
  var v = o[y]; return v === undefined ? null : v;
}
function latest(code, cty, yMax) {
  var ys = years(code, cty);
  if (yMax !== undefined) ys = ys.filter(function (y) { return y <= yMax; });
  if (!ys.length) return null;
  var y = ys[ys.length - 1];
  return { y: y, v: val(code, cty, y) };
}
function earliest(code, cty, yMin) {
  var ys = years(code, cty);
  if (yMin !== undefined) ys = ys.filter(function (y) { return y >= yMin; });
  if (!ys.length) return null;
  var y = ys[0];
  return { y: y, v: val(code, cty, y) };
}
function coverage(code, cty) {
  var ys = years(code, cty);
  if (!ys.length) return { n: 0, y0: null, y1: null, missing: [], span: 0 };
  var y0 = ys[0], y1 = ys[ys.length - 1], miss = [];
  for (var y = y0; y <= y1; y++) if (val(code, cty, y) === null) miss.push(y);
  return { n: ys.length, y0: y0, y1: y1, missing: miss, span: y1 - y0 + 1 };
}
function chg(code, cty, y0, y1) {
  var a = earliest(code, cty, y0), b = latest(code, cty, y1);
  if (!a || !b || a.y === b.y) return { ok: false };
  var n = b.y - a.y;
  return {
    ok: true, a: a.v, b: b.v, y0: a.y, y1: b.y, n: n, d: b.v - a.v,
    pct: a.v !== 0 ? ((b.v - a.v) / Math.abs(a.v)) * 100 : null,
    cagr: a.v > 0 && b.v > 0 ? Math.pow(b.v / a.v, 1 / n) - 1 : null
  };
}
function rankAt(code, yMax, dir) {
  var rows = [];
  CTC.forEach(function (c) {
    var L = latest(code, c, yMax);
    if (L && L.v !== null) rows.push({ cty: c, y: L.y, v: L.v });
  });
  rows.sort(function (a, b) { return dir === "asc" ? a.v - b.v : b.v - a.v; });
  rows.forEach(function (r, i) { r.rank = i + 1; });
  return rows;
}
function rankOf(code, cty, yMax, dir) {
  var rows = rankAt(code, yMax, dir);
  for (var i = 0; i < rows.length; i++) if (rows[i].cty === cty) return rows[i];
  return null;
}
function pearson(pairs) {
  var n = pairs.length; if (n < 3) return null;
  var sx = 0, sy = 0, sxx = 0, syy = 0, sxy = 0;
  pairs.forEach(function (p) { sx += p[0]; sy += p[1]; sxx += p[0] * p[0]; syy += p[1] * p[1]; sxy += p[0] * p[1]; });
  var num = n * sxy - sx * sy;
  var den = Math.sqrt((n * sxx - sx * sx) * (n * syy - sy * sy));
  return den === 0 ? null : num / den;
}
function median(arr) {
  var a = arr.slice().sort(function (x, y) { return x - y; });
  if (!a.length) return null;
  var m = Math.floor(a.length / 2);
  return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2;
}
function sum(a) { var s = 0; for (var i = 0; i < a.length; i++) if (a[i] !== null && isFinite(a[i])) s += a[i]; return s; }
function ratio(a, b) { return (a === null || b === null || !b) ? null : a / b; }
function hhi(shares) {
  /* Herfindahl index on shares that sum to 1; 1 = one item holds everything */
  var s = 0;
  shares.forEach(function (x) { if (x > 0) s += x * x; });
  return s;
}
function share(a, total) { return total ? (a / total) * 100 : null; }
function perCapita(v, pop) { return (v === null || !pop) ? null : (v / pop); }

/* ---------- fragments ---------- */
function prov(code, y, extra) {
  var i = IND[code];
  var s = nd(code) + " · " + (y ? nd(String(y)) : t("كل السنوات", "all years")) +
    " · " + esc(t("بنك التنمية الأفريقي", "AfDB"));
  if (extra) s += " · " + extra;
  return '<div class="prov">' + s + "</div>";
}
function figs(items) {
  var h = '<div class="figs">';
  items.forEach(function (f) {
    h += '<div class="fig"><div class="fl">' + f[0] + '</div><div class="fv">' + f[1] +
      (f[2] ? '<span class="fu">' + f[2] + "</span>" : "") + "</div>" +
      (f[3] ? '<div class="fn">' + f[3] + "</div>" : "") + "</div>";
  });
  return h + "</div>";
}
function formula(txt) { return '<div class="formula">' + esc(txt) + "</div>"; }
function note(txt, cls) { return '<div class="note' + (cls ? " " + cls : "") + '">' + txt + "</div>"; }
function concl(txt) { return '<div class="concl"><span class="cl">' + t("الخلاصة", "Conclusion") + "</span>" + txt + "</div>"; }
function cap(txt) { return '<div class="cap">' + txt + "</div>"; }
function tbl(headers, rows, cls) {
  var h = '<div class="scroll"><table' + (cls ? ' class="' + cls + '"' : "") + "><thead><tr>";
  headers.forEach(function (x) { h += "<th>" + x + "</th>"; });
  h += "</tr></thead><tbody>";
  rows.forEach(function (r) {
    h += "<tr>";
    r.forEach(function (cell, i) {
      if (cell && typeof cell === "object" && cell.html !== undefined) h += "<td" + (cell.cls ? ' class="' + cell.cls + '"' : "") + ">" + cell.html + "</td>";
      else h += "<td" + (i > 0 ? ' class="num"' : "") + ">" + cell + "</td>";
    });
    h += "</tr>";
  });
  return h + "</tbody></table></div>";
}
function toast(msg) {
  var box = el("toast"); if (!box) return;
  box.textContent = msg; box.classList.add("on");
  clearTimeout(toast._t);
  toast._t = setTimeout(function () { box.classList.remove("on"); }, 2600);
}
function csvDownload(name, rows) {
  var out = rows.map(function (r) {
    return r.map(function (c) {
      var s = c === null || c === undefined ? "" : String(c);
      return /[",\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
    }).join(",");
  }).join("\r\n");
  var blob = new Blob(["\ufeff" + out], { type: "text/csv;charset=utf-8" });
  var a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
  toast(t("تم تنزيل الملف: ", "File downloaded: ") + name);
}

/* ---------- grouping helpers ---------- */
function seriesOfCom(com) { return CODES.filter(function (c) { return IND[c].com === com; }); }
function seriesOfSec(sec) { return CODES.filter(function (c) { return IND[c].sec === sec; }); }
function comsOfSec(sec) {
  var out = [];
  CODES.forEach(function (c) { if (IND[c].sec === sec && out.indexOf(IND[c].com) < 0) out.push(IND[c].com); });
  return out;
}
function comList() {
  var out = [];
  CODES.forEach(function (c) { if (out.indexOf(IND[c].com) < 0) out.push(IND[c].com); });
  return out;
}
/* pick a series by commodity + indicator id, or null */
function S(com, ind) { var k = com + "|" + ind; return SER[k] ? k : null; }
function vv(code, cty, y) { return code ? val(code, cty, y) : null; }
