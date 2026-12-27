/* ============================================================================
   Part 5b: the scenarios screen. Ten named arithmetic scenarios, each one
   printing its formula with the real numbers in it, keeping measured values
   apart from projected ones, and running backwards from a target you type.
   Not a forecast, not an AfDB projection: arithmetic on the stored snapshot.
   ========================================================================== */
var SCEN = [];
function scen(o) { o.id = o.id; SCEN.push(o); return o; }

function hp(code, cty, y0, yEnd) {
  /* measured points only: the published years of a series, no projection */
  return years(code, cty).filter(function (y) { return y >= y0 && y <= yEnd; })
    .map(function (y) { return [y, val(code, cty, y)]; });
}
function scenTarget(sc) {
  var v = state.scenT[sc.id];
  return v === undefined || v === null ? null : v;
}
function scenCard(sc, hz) {
  var b = sc.build(hz);
  var tgt = scenTarget(sc);
  if (tgt === null) tgt = b.tgtDefault;
  var h = '<section class="ana" id="s-' + sc.id + '" data-scen-card="' + sc.id + '">' +
    '<div class="ana-h"><span class="ana-n" aria-hidden="true">§</span>' +
    '<div class="ana-ht"><h4 class="ana-t">' + esc(t(sc.t[0], sc.t[1])) + "</h4>" +
    '<div class="ana-s">' + esc(t(sc.s[0], sc.s[1])) + "</div></div></div>" +
    '<div class="ana-b">' + b.html + formula(b.f) +
    cap("<b>" + t("الافتراض", "Assumption") + ":</b> " + b.as) + concl(b.cn) +
    '<div class="controls"><div class="ctl-h"><span class="ctl-i">↔</span>' + t("بالعكس: من هدف لرقم", "In reverse: from a target") + "</div>" +
    '<div class="ctl-row"><div class="fld"><label for="rev-' + sc.id + '">' + esc(b.tgtLabel) + '</label>' +
    '<input id="rev-' + sc.id + '" data-scen="' + sc.id + '" type="number" step="0.1" value="' + fmt(tgt, b.tgtDec === undefined ? 0 : b.tgtDec) + '" style="width:170px"></div>' +
    "</div></div>" + b.rev(tgt) + "</div>" + (b.ex ? "" : "") + "</section>";
  return h;
}
function viewScenarios() {
  var hz = state.scenHz;
  var h = "<h2>" + t("سيناريوهات", "Scenarios") + "</h2>" +
    '<p class="lede">' + t("عشرة سيناريوهات، كل واحد بيطبع معادلته بالأرقام الحقيقية، وبيفصل المقاس عن المتوقع، وبيحسب بالعكس من هدف تكتبه أنت. دي حسابات على اللقطة المخزّنة، مش تنبؤات، ومش إسقاطات من بنك التنمية الأفريقي.",
      "Ten scenarios, each printing its formula with the real numbers, keeping measured values apart from projected ones, and running backwards from a target you type. These are calculations on the stored snapshot: not forecasts, and not African Development Bank projections.") + ex("screen:scenarios") + "</p>";
  h += '<div class="card"><div class="controls"><div class="ctl-row">' +
    '<div class="fld"><label for="scenHz">' + t("الأفق", "Horizon") + '</label><select id="scenHz">' +
    [2030, 2035, 2040].map(function (y) { return '<option value="' + y + '"' + (y === hz ? " selected" : "") + ">" + y + "</option>"; }).join("") +
    "</select></div>" +
    '<div class="fld"><label>&nbsp;</label><button type="button" class="dl" data-csv="scen">' + t("تنزيل كل السيناريوهات CSV", "Download all scenarios CSV") + "</button></div>" +
    '</div><div class="ctl-notes">' + ex("ctl:scen") + "</div></div>" +
    note(t("<b>قاعدة:</b> العمود المقاس فيه أرقام منشورة فقط. العمود المتوقع حساب من المعدل التاريخي للسلسلة نفسها، ومكتوب في المعادلة. أي رقم متوقع بيتغير لو المعدل اتغير.",
           "<b>Rule:</b> the measured column holds published numbers only. The projected column is arithmetic from the series' own historical rate, printed in the formula. Any projected number changes if the rate changes."), "proj") + "</div>";
  h += SCEN.map(function (sc) { return scenCard(sc, hz); }).join("");
  return h;
}
