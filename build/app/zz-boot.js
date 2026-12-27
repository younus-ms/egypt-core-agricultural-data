/* ============================================================================
   Part 9: boot and the built-in self-test (?selftest=1).
   ========================================================================== */
function boot() {
  var m = /[?&]lang=(ar|en)/.exec(location.search);
  if (m) { LANG = m[1]; lsSet("agri.lang", LANG); }
  var dl = document.querySelector("[data-deflang]");
  if (dl) dl.value = DEFLANG;
  document.querySelectorAll("[data-lang]").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.getAttribute("data-lang")); });
  });
  if (dl) dl.addEventListener("change", function () { setDefLang(dl.value); });
  readHash();
  render();
  if (/[?&]selftest=1/.test(location.search)) selfTest();
}
function selfTest() {
  var rep = { errors: [], steps: 0, langs: {}, analyses: ANA.length, sections: SECS.length, series: CODES.length, countries: CTC.length };
  var tabIds = TABS.map(function (x) { return x.id; });
  var savedInd = state.ind, savedSim = JSON.parse(JSON.stringify(state.sim));
  ["ar", "en"].forEach(function (lg) {
    LANG = lg; render();
    var r = { screens: {}, analyses: 0, details: 0, charts: 0, tables: 0, controls: 0 };
    tabIds.forEach(function (id) {
      state.screen = id; render();
      var v = el("view");
      var txt = v.textContent || "";
      r.screens[id] = { chars: txt.length, charts: v.querySelectorAll("svg.chart").length,
                        tables: v.querySelectorAll("table").length, expl: v.querySelectorAll("details.explain").length };
      r.charts += v.querySelectorAll("svg.chart").length;
      r.tables += v.querySelectorAll("table").length;
      rep.steps++;
    });
    /* every analysis must render text, a formula and a conclusion, and carry an explanation */
    state.screen = "analyses"; render();
    r.formulas = 0; r.conclusions = 0; r.thin = [];
    ANA.forEach(function (a) {
      var card = el("a" + a.n);
      if (card && (card.textContent || "").length > 120) r.analyses++;
      if (card) {
        r.details += card.querySelectorAll("details.explain").length;
        if (card.querySelector(".formula")) r.formulas++;
        if (card.querySelector(".concl")) r.conclusions++;
        if ((card.textContent || "").length <= 120) r.thin.push(a.n);
      }
    });
    /* open every explanation */
    document.querySelectorAll("details.explain").forEach(function (x) { x.open = true; rep.steps++; });
    /* analysis search */
    var q = el("anaQ");
    if (q) { q.value = "قمح"; q.dispatchEvent(new Event("input", { bubbles: true })); rep.steps++; q.value = ""; q.dispatchEvent(new Event("input", { bubbles: true })); }
    /* series screen: change series, from-year, toggle every country chip */
    state.screen = "series"; state.ind = savedInd; state.from = undefined; render();
    var s = el("indSel");
    if (s) {
      var vals = [].slice.call(s.options).map(function (o) { return o.value; });
      [vals[0], vals[Math.floor(vals.length / 2)], vals[vals.length - 1]].forEach(function (vv) {
        s.value = vv; s.dispatchEvent(new Event("change", { bubbles: true })); rep.steps++;
      });
      s.value = savedInd; s.dispatchEvent(new Event("change", { bubbles: true }));
    }
    var fs = el("fromSel");
    if (fs) { fs.value = fs.options[Math.min(1, fs.options.length - 1)].value; fs.dispatchEvent(new Event("change", { bubbles: true })); rep.steps++; }
    CTC.forEach(function (c) {
      var chip = document.querySelector('[data-cty="' + c + '"]');
      if (chip) { chip.click(); rep.steps++; chip.click(); rep.steps++; }
    });
    var dl1 = document.querySelector('[data-csv="series"]');
    if (dl1) { dl1.click(); rep.steps++; }
    /* compare screen */
    state.screen = "compare"; render();
    var sc = el("indSelC");
    if (sc) { sc.value = sc.options[sc.options.length - 1].value; sc.dispatchEvent(new Event("change", { bubbles: true })); rep.steps++; }
    /* simulate screen: cycle series, country, horizon, rate, history button, target */
    state.screen = "simulate"; state.sim = JSON.parse(JSON.stringify(savedSim)); render();
    var si = el("simInd");
    if (si) {
      var vs = [].slice.call(si.options).map(function (o) { return o.value; });
      [vs[0], vs[Math.floor(vs.length / 2)], vs[vs.length - 1]].forEach(function (vv) {
        si.value = vv; si.dispatchEvent(new Event("change", { bubbles: true })); rep.steps++;
      });
    }
    ["simCty", "simHz"].forEach(function (id) {
      var x = el(id);
      if (x) { x.value = x.options[x.options.length - 1].value; x.dispatchEvent(new Event("change", { bubbles: true })); rep.steps++; }
    });
    var rr = el("simRate");
    if (rr) { rr.value = "2.5"; rr.dispatchEvent(new Event("change", { bubbles: true })); rep.steps++; }
    var hb = el("simHist"); if (hb) { hb.click(); rep.steps++; }
    var tg = el("simTarget");
    if (tg) { tg.value = String(Number(tg.value) * 1.2); tg.dispatchEvent(new Event("change", { bubbles: true })); rep.steps++; }
    var dl2 = document.querySelector('[data-csv="sim"]'); if (dl2) { dl2.click(); rep.steps++; }
    /* scenarios screen: horizon, every target box, and the CSV */
    state.screen = "scenarios"; render();
    var hzs = el("scenHz");
    if (hzs) { hzs.value = hzs.options[hzs.options.length - 1].value; hzs.dispatchEvent(new Event("change", { bubbles: true })); rep.steps++; }
    SCEN.forEach(function (sc) {
      var inp = el("rev-" + sc.id);
      if (inp) { inp.value = String(Math.round(Number(inp.value) * 1.1)); inp.dispatchEvent(new Event("change", { bubbles: true })); rep.steps++; }
      var card = document.querySelector('[data-scen-card="' + sc.id + '"]');
      if (card) {
        r.scenCards = (r.scenCards || 0) + 1;
        if (card.querySelector(".formula")) r.scenFormulas = (r.scenFormulas || 0) + 1;
      }
    });
    var dsc = document.querySelector('[data-csv="scen"]'); if (dsc) { dsc.click(); rep.steps++; }
    state.scenHz = 2030; state.scenT = {};
    /* sources screen downloads */
    state.screen = "sources"; render();
    ["overview", "compare", "sources"].forEach(function (k) {
      var d = document.querySelector('[data-csv="' + k + '"]');
      if (d) { d.click(); rep.steps++; }
    });
    /* language toggle and default-language select */
    var bl = document.querySelector('[data-lang="' + (lg === "ar" ? "en" : "ar") + '"]');
    if (bl) { bl.click(); rep.steps++; }
    var dfs = document.querySelector("[data-deflang]");
    if (dfs) { dfs.value = lg; dfs.dispatchEvent(new Event("change", { bubbles: true })); rep.steps++; }
    /* leave the simulation on a series that has data, so the report describes a full screen */
    state.screen = "simulate"; state.sim = { ind: savedInd, cty: "EG", horizon: 2030, rate: null, target: null }; render();
    rep.langs[lg] = r;
  });
  LANG = "ar"; state.screen = "overview"; state.ind = savedInd; state.sim = savedSim; render();
  rep.errors = ERRORS.slice();
  rep.counts = { analyses: ANA.length, sections: SECS.length, series: CODES.length, countries: CTC.length };
  rep.probe = probeFigures();
  var pre = document.createElement("pre");
  pre.id = "selftest";
  pre.textContent = "SELFTEST " + JSON.stringify(rep);
  document.body.appendChild(pre);
  window.__SELFTEST__ = rep;
}
boot();
})();
