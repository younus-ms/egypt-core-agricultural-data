/* ============================================================================
   Part 4: shell (tabs, header, language) and the overview, series and
   comparison screens.
   ========================================================================== */
var TABS = [
 { id: "overview", ar: "نظرة عامة", en: "Overview" },
 { id: "series", ar: "السلاسل الزمنية", en: "Time series" },
 { id: "compare", ar: "مقارنة الدول", en: "Country comparison" },
 { id: "simulate", ar: "محاكاة", en: "Simulation" },
 { id: "scenarios", ar: "سيناريوهات", en: "Scenarios" },
 { id: "analyses", ar: "التحليلات", en: "Analyses" },
 { id: "sources", ar: "المصادر والمنهج", en: "Sources & method" }
];
var WHEAT = S("1.1.1.1", "100"), MAIZE = S("1.1.1.2", "100"), RICE = S("1.1.1.5", "100");
var WHEAT_AREA = S("1.1.1.1", "137"), WHEAT_HARV = S("1.1.1.1", "139"), WHEAT_IMP = S("1.1.1.1", "43");
var WHEAT_FOOD = S("1.1.1.1", "9"), WHEAT_EXP = S("1.1.1.1", "33");
var POP = S("1.6.1", "85"), RURAL = S("1.6.1", "83"), URBAN = S("1.6.1", "87");
var WORKERS = S("1.5.1", "54"), POV = S("1.6.1", "44"), RPOV = S("1.6.1", "45");
var AQUA = S("1.3.1", "99"), FISH = S("1.3.2", "102");
var AGRAREA = S("1.7.1", "118"), LANDAREA = S("1.7.1", "127");
var UNDERW = S("1.6.1", "154");

var state = {
  screen: "overview",
  ind: WHEAT || CODES[0],
  from: undefined,
  sel: { EG: true, MA: true, ZA: true, SD: true, DZ: false, LY: false, ET: false, KE: false, NG: false },
  sim: { ind: WHEAT || CODES[0], cty: "EG", horizon: 2030, rate: null, target: null },
  anaQ: "",
  scenHz: 2030,
  scenT: {}
};
function setHash() {
  var h = "#" + state.screen;
  if (state.screen === "series" || state.screen === "compare") h += "/" + state.ind;
  try { history.replaceState(null, "", h); } catch (e) {}
}
function readHash() {
  var h = (location.hash || "").replace(/^#/, "");
  if (!h) return;
  var parts = h.split("/");
  var s = parts[0];
  if (s === "a" && parts[1]) { state.screen = "analyses"; state.jump = Number(parts[1]); return; }
  for (var i = 0; i < TABS.length; i++) if (TABS[i].id === s) state.screen = s;
  if (parts[1] && IND[parts[1]]) state.ind = parts[1];
}
function renderTabs() {
  var box = el("tabs"); if (!box) return;
  box.innerHTML = TABS.map(function (x) {
    return '<button type="button" role="tab" id="tab-' + x.id + '" data-tab="' + x.id + '" aria-selected="' +
      (state.screen === x.id ? "true" : "false") + '">' + esc(t(x.ar, x.en)) + "</button>";
  }).join("");
}
function renderHead() {
  document.documentElement.lang = LANG;
  document.documentElement.dir = isAr() ? "rtl" : "ltr";
  document.title = t("بيانات زراعية مصر الأساسية", "Egypt core agricultural data") + " · " + t("بنك التنمية الأفريقي", "AfDB");
  var ti = el("appTitle");
  if (ti) ti.textContent = t("بيانات زراعية مصر الأساسية", "Egypt core agricultural data");
  var sub = el("appSub");
  if (sub) sub.textContent = t("بنك التنمية الأفريقي · بوابة البنية التحتية للمعلومات الأفريقية · لقطة " + META.retrieved_utc.slice(0, 10),
                               "African Development Bank · Africa Information Highway · snapshot " + META.retrieved_utc.slice(0, 10));
  var lbl = el("lblDefault"); if (lbl) lbl.textContent = t("اللغة الافتراضية", "Default language");
  document.querySelectorAll("[data-lang]").forEach(function (b) {
    b.setAttribute("aria-pressed", b.getAttribute("data-lang") === LANG ? "true" : "false");
  });
  var dl = document.querySelector("[data-deflang]");
  if (dl) dl.value = DEFLANG;
}
function setLang(l) { LANG = l === "en" ? "en" : "ar"; lsSet("agri.lang", LANG); render(); }
function setDefLang(l) { DEFLANG = l === "en" ? "en" : "ar"; lsSet("agri.deflang", DEFLANG); setLang(DEFLANG); }
function renderFoot() {
  var f = el("foot"); if (!f) return;
  f.innerHTML = '<div class="foot-in">' + t(
    "المصدر: بنك التنمية الأفريقي، مجموعة «الحد الأدنى من البيانات الزراعية الأساسية»، ترخيص استخدام شخصي غير تجاري. اللقطة: " + META.retrieved_utc.slice(0, 10) +
    ". البرنامج يعمل بالكامل بدون إنترنت من بيانات مخزّنة داخله، وكل رقم فيه يحمل اسم سلسته وسنته.",
    "Source: African Development Bank, Minimum Set of Core Agricultural Data, personal non-commercial use. Snapshot: " + META.retrieved_utc.slice(0, 10) +
    ". The app runs fully offline from data stored inside it, and every figure names its series and year.") + "</div>";
}

/* ---------- grouped series picker ---------- */
function seriesSelect(id, current, filterFn) {
  var h = '<select id="' + id + '">';
  SECS_LIST.forEach(function (sec) {
    var list = seriesOfSec(sec).filter(function (c) { return !filterFn || filterFn(c); });
    if (!list.length) return;
    h += '<optgroup label="' + esc(sname(sec)) + '">';
    list.forEach(function (c) {
      h += '<option value="' + c + '"' + (c === current ? " selected" : "") + ">" + esc(iname(c)) + "</option>";
    });
    h += "</optgroup>";
  });
  return h + "</select>";
}

/* ---------- overview ---------- */
var KPI = [WHEAT, WHEAT_AREA, MAIZE, RICE, POP, WORKERS, POV, AQUA].filter(Boolean);
function kpiCard(code) {
  var L = latest(code, "EG");
  var i = IND[code];
  if (!L) return '<div class="card kpi"><div class="n">' + esc(iname(code)) + '</div><div class="v">—</div></div>';
  return '<div class="card kpi">' +
    '<div class="n">' + esc(iname(code)) + "</div>" +
    '<div class="v">' + (Math.abs(L.v) >= 10000 ? compact(L.v) : fmt(L.v, i.dec)) + '<span class="u">' + esc(iunit(code)) + "</span></div>" +
    prov(code, L.y, t("مصر", "Egypt")) +
    '<div class="explain">' + indEx(code) + "</div></div>";
}
function overviewFacts() {
  var items = [];
  var w = latest(WHEAT, "EG"), wi = latest(WHEAT_IMP, "EG"), wf = latest(WHEAT_FOOD, "EG");
  var g = chg(WHEAT, "EG", 2000, 9999);
  if (w && g.ok) {
    items.push(t(
      "إنتاج القمح في مصر " + compact(w.v) + " طن سنة " + w.y + "، مقارنة بـ" + compact(g.a) + " طن سنة " + g.y0 +
        "، أي تغير " + sgn(g.pct, 1) + "% في " + g.n + " سنة.",
      "Egypt produced " + compact(w.v) + " tons of wheat in " + w.y + ", against " + compact(g.a) + " tons in " + g.y0 +
        ", a change of " + sgn(g.pct, 1) + "% over " + g.n + " years."));
  }
  if (w && wi) {
    var imp = share(wi.v, w.v + wi.v);
    items.push(t(
      "في نفس السنة، الواردات " + compact(wi.v) + " طن، يعني " + pct(imp, 0) + " من القمح المتاح (إنتاج + واردات) كان مستورداً.",
      "In the same year imports were " + compact(wi.v) + " tons, so " + pct(imp, 0) + " of the wheat available (production plus imports) was imported."));
  }
  if (wf && w) {
    items.push(t(
      "الاستهلاك الغذائي المسجل من القمح " + compact(wf.v) + " طن سنة " + wf.y + "، وهو " + pct(share(wf.v, w.v), 0) + " من الإنتاج المحلي في سنة " + w.y + ".",
      "Recorded food use of wheat was " + compact(wf.v) + " tons in " + wf.y + ", which is " + pct(share(wf.v, w.v), 0) + " of domestic production in " + w.y + "."));
  }
  var pop = latest(POP, "EG"), work = latest(WORKERS, "EG");
  if (pop && work) {
    items.push(t(
      "عدد السكان " + compact(pop.v) + " سنة " + pop.y + "، والعاملون في الزراعة " + compact(work.v) + "، يعني " + pct(share(work.v, pop.v), 1) + " من السكان.",
      "Population was " + compact(pop.v) + " in " + pop.y + " and agricultural workers " + compact(work.v) + ", which is " + pct(share(work.v, pop.v), 1) + " of the population."));
  }
  var pv = latest(POV, "EG"), rp = latest(RPOV, "EG");
  if (pv && rp) {
    items.push(t(
      "معدل الفقر الوطني " + pct(pv.v, 1) + " سنة " + pv.y + "، والفقر الريفي " + pct(rp.v, 1) + " سنة " + rp.y + "، أي أعلى بـ" + fmt(rp.v - pv.v, 1) + " نقطة مئوية.",
      "The national poverty rate was " + pct(pv.v, 1) + " in " + pv.y + " and rural poverty " + pct(rp.v, 1) + " in " + rp.y + ", " + fmt(rp.v - pv.v, 1) + " points higher."));
  }
  var aq = latest(AQUA, "EG"), fi = latest(FISH, "EG");
  if (aq && fi) {
    items.push(t(
      "الاستزراع المائي أنتج " + compact(aq.v) + " طن سنة " + aq.y + "، مقابل " + compact(fi.v) + " طن إنزال من المصايد الطبيعية سنة " + fi.y + "، يعني " + pct(share(aq.v, aq.v + fi.v), 0) + " من إجمالي الأسماك.",
      "Aquaculture produced " + compact(aq.v) + " tons in " + aq.y + " against " + compact(fi.v) + " tons landed from wild fisheries in " + fi.y + ", which is " + pct(share(aq.v, aq.v + fi.v), 0) + " of total fish."));
  }
  return items;
}
function viewOverview() {
  var h = "<h2>" + t("الزراعة المصرية في أرقام", "Egyptian agriculture in numbers") + "</h2>" +
    '<p class="lede">' + t(
      "آخر رقم نشره بنك التنمية الأفريقي لمحاصيل وقطاعات مختارة في مصر، مع اسم السلسلة وسنتها تحت كل رقم. اضغط «شرح مبسط» تحت أي رقم لو عايز تعرف هو بيقيس إيه.",
      "The latest number the African Development Bank published for selected Egyptian crops and sectors, with the series name and year under every figure. Open “Plain explanation” under any figure to see what it measures.") + "</p>" +
    ex("screen:overview");
  h += '<div class="grid g4">' + KPI.map(kpiCard).join("") + "</div>";

  var items = overviewFacts();
  if (items.length) {
    h += '<div class="card"><h3>' + t("جمل محسوبة من الأرقام فوق", "Sentences computed from the numbers above") + '</h3><ul class="plain">' +
      items.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>" +
      cap(t("كل جملة محسوبة من اللقطة المخزّنة؛ مفيش استنتاج عن الأسباب، ومفيش مقارنة بين سلعتين مختلفتين كأنهم واحدة.",
            "Each sentence is computed from the stored snapshot; none infers a cause, and none compares two different commodities as if they were one.")) + "</div>";
  }

  var y0 = 2000, y1 = IND[WHEAT].y1;
  var lines = [
    { label: cshort(WHEAT) + " · " + t("إنتاج", "production"), color: COLORS[0], pts: yearsPts(WHEAT, "EG", y0, y1) },
    { label: cshort(MAIZE) + " · " + t("إنتاج", "production"), color: COLORS[1], pts: yearsPts(MAIZE, "EG", y0, y1) },
    { label: cshort(RICE) + " · " + t("إنتاج", "production"), color: COLORS[2], pts: yearsPts(RICE, "EG", y0, y1) }
  ];
  h += '<div class="card"><h3>' + t("إنتاج أهم ثلاث محاصيل حبوب في مصر", "Production of Egypt's three main cereals") + "</h3>" +
    legend(lines) + svgLine(lines, { y0: y0, y1: y1, dec: 0, aria: t("إنتاج الحبوب", "Cereal production") }) +
    cap(t("السلاسل <code>" + WHEAT + "</code>، <code>" + MAIZE + "</code>، <code>" + RICE + "</code>، مصر، " + y0 + "–" + y1 + ". النقط هي السنوات المنشورة فقط.",
          "Series <code>" + WHEAT + "</code>, <code>" + MAIZE + "</code>, <code>" + RICE + "</code>, Egypt, " + y0 + "–" + y1 + ". Dots are published years only.")) +
    ex("chart:overview") + "</div>";

  /* coverage by commodity */
  var rows = comList().map(function (com) {
    var list = seriesOfCom(com), y0c = 9999, y1c = 0, nvals = 0, miss = 0, first = null;
    list.forEach(function (c) {
      var cv = coverage(c, "EG");
      if (cv.y0 !== null) { y0c = Math.min(y0c, cv.y0); y1c = Math.max(y1c, cv.y1); }
      nvals += cv.n; miss += cv.missing.length;
      if (!first) first = c;
    });
    var i = IND[first];
    return [esc(cshort(first)) + '<div class="prov">' + esc(com) + "</div>", String(list.length),
      y0c === 9999 ? "—" : String(y0c), y1c === 0 ? "—" : String(y1c), fmt(nvals, 0),
      miss ? '<span class="badge missing">' + miss + "</span>" : '<span class="badge">0</span>'];
  });
  h += '<div class="card"><h3>' + t("تغطية البيانات لمصر حسب السلعة", "Data coverage for Egypt, by commodity") + "</h3>" +
    tbl([t("السلعة", "Commodity"), t("عدد السلاسل", "Series"), t("أول سنة", "First year"), t("آخر سنة", "Last year"),
         t("قيم لمصر", "Egypt values"), t("سنوات ناقصة", "Missing years")], rows) +
    cap(t("محسوب من اللقطة المخزّنة. «سنوات ناقصة» هي السنوات بين أول وآخر سنة منشورة لسلسلة وليس فيها رقم؛ مجموعها على كل سلاسل السلعة.",
          "Computed from the stored snapshot. “Missing years” are years between a series' first and last published year that carry no number, summed over the commodity's series.")) +
    ex("table:coverage") +
    '<div class="ctl-notes">' + ex("ctl:export") + '<button type="button" class="dl" data-csv="overview">' +
    t("تنزيل جدول التغطية CSV", "Download coverage CSV") + "</button></div></div>";
  return h;
}
function yearsPts(code, cty, y0, y1) {
  var pts = [];
  if (!code) return pts;
  for (var y = y0; y <= y1; y++) pts.push([y, val(code, cty, y)]);
  return pts;
}

/* ---------- series ---------- */
function viewSeries() {
  var code = state.ind, i = IND[code];
  var from = state.from !== undefined && state.from >= i.y0 ? state.from : i.y0;
  var sel = CTC.filter(function (c) { return state.sel[c]; });
  var lines = sel.map(function (c) {
    return { label: cname(c), color: ctyColor(c), pts: yearsPts(code, c, from, i.y1) };
  });
  var startOpts = [i.y0].concat([2005, 2010, 2015, 2018].filter(function (y) { return y > i.y0 && y < i.y1; }));
  var h = "<h2>" + t("السلاسل الزمنية", "Time series") + "</h2>" +
    '<p class="lede">' + t("اختر سلعة ومؤشراً ودولاً، وشوف كل سنة برقمها. الفراغات بتفضل فراغات.",
      "Pick a commodity, an indicator and countries, and see every year with its number. Gaps stay gaps.") + "</p>" + ex("screen:series");
  h += '<div class="card"><div class="controls">' +
    '<div class="ctl-h"><span class="ctl-i">▦</span>' + t("اختيارات هذا الرسم", "This chart's settings") + "</div>" +
    '<div class="ctl-row"><div class="fld"><label for="indSel">' + t("السلسلة (سلعة ومؤشر)", "Series (commodity and indicator)") + "</label>" +
    seriesSelect("indSel", code) + "</div>" +
    '<div class="fld"><label for="fromSel">' + t("من سنة", "From year") + "</label><select id=\"fromSel\">" +
    startOpts.map(function (y) { return '<option value="' + y + '"' + (y === from ? " selected" : "") + ">" + y + "</option>"; }).join("") + "</select></div>" +
    '<div class="fld"><label>' + t("الدول", "Countries") + '</label><div class="chips" id="ctyChips">' +
    CTC.map(function (c) { return '<button type="button" class="chip" data-cty="' + c + '" aria-pressed="' + (state.sel[c] ? "true" : "false") + '">' + esc(cname(c)) + "</button>"; }).join("") +
    "</div></div></div>" +
    '<div class="ctl-notes">' + ex("ctl:series") + ex("ctl:countries") + ex("ctl:export") + "</div></div>" +
    '<div class="metric-pick"><span class="prov">' + nd(code) + " · " + esc(i.en) + " · " + esc(iunit(code)) + "</span></div>" +
    legend(lines) + svgLine(lines, { y0: from, y1: i.y1, dec: i.dec, aria: iname(code) }) +
    cap(t("السلسلة <code>" + code + "</code>، " + from + "–" + i.y1 + "، بنك التنمية الأفريقي. النقط هي السنوات المنشورة فقط؛ الخط بيقف عند السنة الناقصة ويكمل بعدها.",
          "Series <code>" + code + "</code>, " + from + "–" + i.y1 + ", African Development Bank. Dots are published years only; the line stops at a missing year and resumes after it.")) +
    ex("chart:series") + "</div>";

  var head = [t("السنة", "Year")].concat(sel.map(function (c) { return esc(cname(c)); }));
  var rows = [];
  for (var y = from; y <= i.y1; y++) {
    var r = [String(y)];
    sel.forEach(function (c) {
      var v = val(code, c, y);
      r.push(v === null ? { html: "—", cls: "miss" } : { html: fmt(v, i.dec), cls: "num" });
    });
    rows.push(r);
  }
  h += '<div class="card"><h3>' + t("نفس الأرقام في جدول", "The same numbers in a table") + "</h3>" + tbl(head, rows) + ex("table:series");
  var missNotes = sel.map(function (c) {
    var cv = coverage(code, c);
    if (!cv.missing.length) return null;
    return "<li><b>" + esc(cname(c)) + "</b>: " + cv.missing.length + " " +
      t("سنة ناقصة بين " + cv.y0 + " و" + cv.y1 + " — ", "missing years between " + cv.y0 + " and " + cv.y1 + " — ") + cv.missing.join(", ") + "</li>";
  }).filter(Boolean);
  if (missNotes.length) h += note(t("سنوات بلا رقم منشور (لم تُملأ ولم تُقدَّر هنا):", "Years with no published number (not filled, not estimated here):") + '<ul class="plain">' + missNotes.join("") + "</ul>");
  var impf = (META.implausible || []).filter(function (x) { return x.series === code && x.country === "EG"; });
  if (impf.length) {
    h += note(t("<b>قيمة منشورة في المصدر مستبعدة:</b> " + impf.map(function (x) { return x.year + " (" + fmt(x.value, 0) + " طن، يعني إنتاجية " + fmt(x.implied_yield_t_ha, 2) + " طن/هكتار مقابل وسيط " + fmt(x.median_yield_t_ha, 2) + ")"; }).join(" · ") +
      ". القيمة دي مستحيلة فيزيائياً مع مساحة المحصول المحصودة، فبتتعامل كفراغ ومش داخلة في الرسم ولا في الحسابات، ومسجلة في صفحة المصادر.",
      "<b>One published value left out:</b> " + impf.map(function (x) { return x.year + " (" + fmt(x.value, 0) + " tons, implying " + fmt(x.implied_yield_t_ha, 2) + " t/ha against a median of " + fmt(x.median_yield_t_ha, 2) + ")"; }).join(" · ") +
      ". That value is physically impossible for the crop's harvested area, so it is treated as a gap and is not plotted or used in any calculation; it is listed on the sources screen."), "proj");
  }
  h += '<div class="ctl-notes"><button type="button" class="dl" data-csv="series">' + t("تنزيل هذه السلسلة CSV", "Download this series CSV") + "</button></div></div>";
  return h;
}

/* ---------- compare ---------- */
function viewCompare() {
  var code = state.ind, i = IND[code];
  var rows = rankAt(code, 9999);
  if (!rows.length) return "<h2>" + t("مقارنة الدول", "Country comparison") + "</h2>" + note(t("لا توجد بيانات.", "No data."));
  var top = rows[0], bot = rows[rows.length - 1];
  var h = "<h2>" + t("مقارنة الدول", "Country comparison") + "</h2>" +
    '<p class="lede">' + t("نفس السلسلة في الدول المتاحة، كل دولة بآخر سنة عندها. سنة كل رقم مكتوبة جنبه.",
      "The same series across the available countries, each at its own latest year. Every number carries its year.") + "</p>" + ex("screen:compare");
  h += '<div class="card"><div class="controls"><div class="ctl-h"><span class="ctl-i">▦</span>' +
    t("اختيار السلسلة", "Series choice") + '</div><div class="ctl-row"><div class="fld"><label for="indSelC">' +
    t("السلسلة", "Series") + "</label>" + seriesSelect("indSelC", code) +
    "</div></div><div class=\"ctl-notes\">" + ex("ctl:series") + ex("ctl:export") + "</div></div>" +
    '<div class="metric-pick"><span class="prov">' + nd(code) + " · " + esc(i.en) + " · " + esc(iunit(code)) + "</span></div>" +
    svgBars(rows.map(function (r) { return { label: cname(r.cty), v: r.v, year: r.y, color: ctyColor(r.cty) }; }), { dec: i.dec, aria: iname(code) }) +
    cap(t("آخر سنة متاحة لكل دولة على حدة، السلسلة <code>" + code + "</code>. الأعمدة مش كلها من نفس السنة، والمحور بيبدأ من صفر.",
          "Each country's own latest available year, series <code>" + code + "</code>. The bars are not all from the same year, and the axis starts at zero.")) +
    ex("chart:compare") + "</div>";

  var trows = rows.map(function (r) {
    return ["<b>" + esc(cname(r.cty)) + "</b>", fmt(r.v, i.dec) + ' <span class="prov">' + esc(iunit(code)) + "</span>", String(r.y),
      String(coverage(code, r.cty).n), fmt(r.v - bot.v, i.dec), fmt(top.v - r.v, i.dec)];
  });
  h += '<div class="card"><h3>' + t("الأرقام والفرق", "The numbers and the gaps") + "</h3>" +
    tbl([t("الدولة", "Country"), t("القيمة", "Value"), t("السنة", "Year"), t("سنوات متاحة", "Years available"),
         t("الفرق عن الأقل", "Gap to lowest"), t("الفرق عن الأعلى", "Gap to highest")], trows) +
    cap(t("الفرق محسوب من القيم المعروضة في نفس الجدول، مش من سنة موحدة. لكل دولة آخر سنة عندها، ومكتوبة في العمود.",
          "Gaps are computed from the values shown in this table, not from one common year. Each country is at its own latest year, written in the column.")) +
    ex("table:compare") + '<div class="ctl-notes"><button type="button" class="dl" data-csv="compare">' +
    t("تنزيل المقارنة CSV", "Download comparison CSV") + "</button></div></div>";
  return h;
}
