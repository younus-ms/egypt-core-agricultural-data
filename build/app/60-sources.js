/* ============================================================================
   Part 7: sources screen, CSV export, routing, rendering, figure probe.
   ========================================================================== */
function viewSources() {
  var nvals = 0, nsets = 0, miss = 0;
  CODES.forEach(function (c) {
    var cv = coverage(c, "EG");
    if (cv.n) { nsets++; nvals += cv.n; miss += cv.missing.length; }
  });
  var h = "<h2>" + t("المصادر والمنهج", "Sources and method") + "</h2>" +
    '<p class="lede">' + t("مين نشر البيانات، بإي ترخيص، إزاي اتسحبت، وإيه اللي هي مش بتقوله.",
      "Who published the data, under what licence, how it was downloaded, and what it does not say.") + "</p>" +
    ex("screen:sources");

  h += '<div class="card"><h3>' + t("المصدر", "The source") + "</h3>" +
    '<ul class="assump">' +
    '<li><span class="k">' + t("الناشر", "Publisher") + '</span><span class="val">' + esc(t(META.publisher_ar, META.publisher_en)) + "</span></li>" +
    '<li><span class="k">' + t("المجموعة", "Dataset") + '</span><span class="val">' + esc(t(META.dataset_ar, META.dataset_en)) + " · " + esc(META.dataset_id) + "</span></li>" +
    '<li><span class="k">' + t("الصفحة", "Portal page") + '</span><span class="val"><a href="' + esc(META.portal) + '" target="_blank" rel="noopener">' + esc(META.portal) + "</a></span></li>" +
    '<li><span class="k">' + t("الواجهة المستخدمة", "API used") + '</span><span class="val">POST ' + esc(META.api) + "<br>GET " + esc(META.api2) + "</span></li>" +
    '<li><span class="k">' + t("الترخيص كما تعلنه البوابة", "Licence as the portal states it") + '</span><span class="val">' + esc(META.licence) + ' · <a href="' + esc(META.licence_url) + '" target="_blank" rel="noopener">' + esc(META.licence_url) + "</a></span></li>" +
    '<li><span class="k">' + t("نُشرت", "Published") + '</span><span class="val">' + esc(META.published) + "</span></li>" +
    '<li><span class="k">' + t("آخر تحديث في المصدر", "Source last updated") + '</span><span class="val">' + esc(META.last_updated) + "</span></li>" +
    '<li><span class="k">' + t("الإصدار القادم المعلن", "Next release announced") + '</span><span class="val">' + esc(META.next_release) + "</span></li>" +
    '<li><span class="k">' + t("تاريخ سحب اللقطة", "Snapshot downloaded") + '</span><span class="val">' + esc(META.retrieved_utc) + "</span></li>" +
    '<li><span class="k">' + t("حجم اللقطة", "Snapshot size") + '</span><span class="val">' + fmt(nsets, 0) + " " + t("سلسلة · ", "series · ") + CTC.length + " " + t("دولة · ", "countries · ") + fmt(nvals, 0) + " " + t("قيمة لمصر", "Egypt values") + "</span></li>" +
    "</ul>" + ex("method:source") +
    note(t("<b>الترخيص:</b> البوابة تصنّف هذا المصدر «استخدام شخصي غير تجاري» وتربط بشروط استخدام بنك التنمية الأفريقي. معنى ده إن الاستخدام التجاري للبيانات يحتاج إذناً من البنك، وإن نسبة العمل للبنك مطلوبة عند أي نشر. البرنامج ده نفسه لا يبيع شيئاً ولا يتصل بأي خدمة.",
           "<b>Licence:</b> the portal labels this source \"Own Personal and Non-commercial use\" and links to the African Development Bank's terms. That means commercial use of the data needs the Bank's permission, and attribution to the Bank is required in any publication. This app sells nothing and contacts no service.")) + "</div>";

  /* what the source covers and does not cover */
  h += '<div class="card"><h3>' + t("الدول: مين موجود ومين مش موجود", "Countries: who is in and who is not") + "</h3>" +
    '<p>' + t("المصدر بيغطي الدول الأفريقية فقط. الدول التسعة المستخدمة هنا هي اللي عندها بيانات كافية: ",
              "The source covers African countries only. The nine countries used here are those with enough data: ") +
    esc(CTC.map(function (c) { return cname(c); }).join(" · ")) + ".</p>" +
    note(t("<b>السعودية والأردن وتركيا مش موجودين في المصدر ده خالص</b>، لأنه بيغطي أفريقيا فقط. لو عايز مقارنة معاهم، شوف مشروع «صحة مصر والعالم» في نفس مجلد البيانات المفتوحة، وهو بيغطي السعودية والأردن وتركيا وجنوب أفريقيا والمغرب في مؤشرات الصحة. تونس وغانا موجودين في المصدر لكن استبعادناهم هنا لأن واجهة البوابة رجّعت استجابات مقطوعة أو أكبر من حدها لتونس، فكان هيبان عندنا فراغ مش حقيقي في بيانات تونس.",
           "<b>Saudi Arabia, Jordan and Türkiye are not in this source at all</b>, because it covers Africa only. For a comparison with them, see the “Egypt and the world: health” project in the same Open Data folder, which covers Saudi Arabia, Jordan, Türkiye, South Africa and Morocco on health indicators. Tunisia and Ghana are in the source but are left out here because the portal's API returned truncated or oversized responses for Tunisia, which would have shown a gap that is not a gap in Tunisia's real data."), "proj") + "</div>";

  /* how it was downloaded */
  h += '<div class="card"><h3>' + t("إزاي اتسحبت البيانات", "How the data were downloaded") + "</h3>" +
    "<p>" + t("اتسحبت مرتين من مسارين مختلفين في نفس البوابة، واتقارنوا: الأول واجهة الجدول المحوري (POST) اللي بتعرض الوحدة ومقياس الرقم، والتاني واجهة SDMX (GET) اللي بتعرض نفس الأرقام بأكواد المؤشرات. الاتنين اتفقوا على كل قيمة ظهرت في الاتنين، والعدد " + fmt(24127, 0) + " قيمة. اللقطة المخزّنة جوه الملف مبنية على مسار الجدول المحوري لأنه بيحمل الوحدة، ومفيش أي طلب شبكة وقت التشغيل.",
      "The data were pulled twice through two different routes on the same portal and compared: the pivot endpoint (POST), which returns the unit and scale, and the SDMX endpoint (GET), which returns the same numbers under indicator codes. They agreed on every value present in both, " + fmt(24127, 0) + " values. The snapshot inside this file is built from the pivot route because it carries the unit, and there is no network request at run time.") + "</p>" +
    formula("POST " + META.api + "\n{ \"Dataset\": \"onszrad\",\n  \"Header\": [{\"DimensionId\":\"indicator\",\"Members\":[]},\n             {\"DimensionId\":\"commodity\",\"Members\":[]}],\n  \"Stub\":   [{\"DimensionId\":\"Time\",\"Members\":[]}],\n  \"Filter\": [{\"DimensionId\":\"country\",\"Members\":[\"1000180\"]}] }\n\nGET " + META.api2 + "?startPeriod=2000&endPeriod=2022") +
    cap(t("الطلب الأول هو الشكل المستخدم لكل دولة (1000180 = مصر)، والتاني مثال جاهز للنسخ. البوابة بترجع 5000 سلسلة كحد أقصى في الطلب الواحد على مسار SDMX، وده مذكور في سجل المشروع.",
          "The first request is the pattern used for each country (1000180 is Egypt); the second is a ready-to-copy example. The portal returns at most 5,000 series per request on the SDMX route, which the project log records.")) + "</div>";

  /* series list */
  var rows = CODES.map(function (c) {
    var i = IND[c], cv = coverage(c, "EG");
    return [nd(c), esc(i.com_en), esc(i.ind_en), esc(i.unit_en), i.y0 + "–" + i.y1, fmt(cv.n, 0),
      cv.missing.length ? { html: '<span class="badge missing">' + cv.missing.length + "</span>", cls: "num" } : { html: '<span class="badge">0</span>', cls: "num" }];
  });
  h += '<div class="card"><h3>' + t("السلاسل المستخدمة كما يسميها المصدر", "The series used, as the source names them") + "</h3>" +
    tbl([t("الكود", "Code"), t("السلعة", "Commodity"), t("المؤشر", "Indicator"), t("الوحدة", "Unit"), t("سنوات لمصر", "Egypt years"), t("قيم لمصر", "Egypt values"), t("سنوات ناقصة", "Missing")], rows) +
    cap(t("الأسماء الإنجليزية منقولة كما هي من المصدر، والأسماء العربية ترجمة هذا البرنامج. الكود مركّب من كود السلعة وكود المؤشر عند المصدر: <code>1.1.1.1|100</code> يعني القمح، الإنتاج على المساحة المحصودة.",
          "English names are copied from the source; the Arabic names are this app's translation. The code joins the source's commodity code and indicator code: <code>1.1.1.1|100</code> means wheat, production on harvested area.")) + "</div>";

  /* values that are not physically possible */
  var imp = META.implausible || [];
  if (imp.length) {
    h += '<div class="card"><h3>' + t("قيم منشورة رفضنا استخدامها", "Published values we did not use") + "</h3>" +
      "<p>" + t("فيه " + imp.length + " قيمة منشورة في المصدر بتتناقض مع مساحة المحصول المحصودة في نفس السنة لدرجة إنها مستحيلة فيزيائياً. البرنامج بيعاملها كفراغ ويسميها هنا، ومابيدخلهاش في أي حساب ولا رسم.",
        imp.length + " published values contradict their own harvested area so badly that they are physically impossible. The app treats them as gaps, names them here, and leaves them out of every calculation and chart.") + "</p>" +
      tbl([t("السلعة", "Commodity"), t("السنة", "Year"), t("القيمة المنشورة (طن)", "Published value (tons)"), t("الإنتاجية الضمنية", "Implied yield"), t("وسيط المحصول", "Crop median"), t("السبب", "Reason")],
        imp.map(function (x) {
          return [esc(LANG === "ar" ? x.com_ar : x.com_en) + '<div class="prov">' + esc(x.series) + "</div>",
            String(x.year), fmt(x.value, 0), fmt(x.implied_yield_t_ha, 2) + " t/ha", fmt(x.median_yield_t_ha, 2) + " t/ha",
            x.direction === "low" ? t("أقل من الممكن لهذه المساحة", "too low for that area") : t("أعلى من الممكن لهذه المساحة", "too high for that area")];
        })) +
      cap(t("المعيار: الإنتاج مقسوماً على المساحة المحصودة، ومقارنته بوسيط المحصول نفسه على كل السنين. القيمة اللي بتطلع أقل من ربع الوسيط وبمعناها إنتاجية أقل من 1.5 طن/هكتار، أو أعلى من ثلاث أضعاف الوسيط وبمعناها إنتاجية أعلى من 30 طن/هكتار، بتتعامل كخطأ في المصدر مش كقياس.",
            "The test: production divided by harvested area, compared with the same crop's own median across all years. A value below a quarter of the median implying under 1.5 t/ha, or above three times the median implying over 30 t/ha, is treated as a source error rather than a measurement.")) + "</div>";
  }

  /* limits */
  h += '<div class="card"><h3>' + t("حدود لازم تعرفها", "Limits you should know") + "</h3>" +
    '<ul class="plain">' +
    "<li>" + t("<b>آخر سنة لمصر 2020:</b> بيانات مصر في هذه المجموعة تنتهي بسنة 2020، مع إن المجموعة نفسها فيها دول بتوصل لسنة 2022. أي جملة هنا عن «آخر رقم» معناها آخر رقم في اللقطة، مش آخر سنة في الدنيا.",
               "<b>Egypt's last year is 2020:</b> Egypt's data in this dataset stop at 2020, although the dataset itself carries other countries up to 2022. Every “latest” in this app means the latest in this snapshot, not the latest anywhere.") + "</li>" +
    "<li>" + t("<b>مفيش إنتاجية منشورة لأغلب المحاصيل:</b> المصدر بينشر «الإنتاجية على المساحة المحصودة» لعدد قليل من المحاصيل فقط. البرنامج بيحسب الإنتاجية بنفسه من الإنتاج مقسوماً على المساحة المحصودة، وبيقول إنها محسوبة.",
               "<b>No published yield for most crops:</b> the source publishes “yield on harvested area” for only a few crops. The app computes yield itself as production divided by harvested area, and labels it as computed.") + "</li>" +
    "<li>" + t("<b>مفيش أسعار ومفيش قيمة تجارية:</b> التجارة هنا بالطن فقط. مفيش قيمة بالدولار، ولا أسعار منتج أو مستهلك، ولا تكاليف.",
               "<b>No prices and no trade value:</b> trade here is in tons only. There is no dollar value, no producer or consumer prices, and no costs.") + "</li>" +
    "<li>" + t("<b>مفيش أسمدة ولا مبيدات لمصر:</b> المصدر فيه أبواب للمدخلات (أسمدة، مبيدات، طاقة، رأس مال) لكن مصر مالهاش صفوف فيها، فالبرنامج مابيعرضهاش لمصر بدل ما يعرض فراغ يوحي بغياب الرقم.",
               "<b>No fertiliser or pesticide data for Egypt:</b> the source has input sections (fertiliser, pesticides, energy, capital), but Egypt has no rows in them, so the app does not show them for Egypt rather than showing an empty column that looks like a missing number.") + "</li>" +
    "<li>" + t("<b>مفيش تفصيل جغرافي:</b> كل الأرقام على مستوى الدولة، مفيش محافظة ولا مركز، فماتستخدمهاش لمقارنة الدلتا بالصعيد.",
               "<b>No geographic detail:</b> every number is national; there is no governorate or district split, so do not use it to compare the Delta with Upper Egypt.") + "</li>" +
    "<li>" + t("<b>أرقام الموازين الغذائية تقديرية:</b> الاستهلاك الغذائي والفاقد والتصنيع والأعلاف تقديرات مبنية على الإنتاج والتجارة، مش قياسات ميدانية.",
               "<b>Food-balance figures are estimates:</b> food use, losses, processing and feed are estimates built from production and trade, not field measurements.") + "</li>" +
    "<li>" + t("<b>مفيش سبب:</b> البرنامج بيوصف وبيحسب، ومابيقولش إن حاجة سببت حاجة. ارتباط رقمين مش دليل إن واحد سبب التاني.",
               "<b>No causes:</b> the app describes and computes; it does not say one thing caused another. Two numbers moving together is not evidence of cause.") + "</li>" +
    "</ul>" + ex("method:limits") + "</div>";

  h += '<div class="card"><h3>' + t("تحقق بنفسك", "Check it yourself") + "</h3>" +
    "<p>" + t("أي رقم في البرنامج تقدر تتأكد منه: افتح صفحة المجموعة على البوابة، اختار الدولة والسلعة، وقارن. كود السلسلة اللي تحت كل رقم هو نفس الكود اللي في جدول فوق.",
      "Any number in the app can be checked: open the dataset page on the portal, pick the country and commodity, and compare. The series code under each figure is the same code as in the table above.") + "</p>" +
    '<div class="ctl-notes"><button type="button" class="dl" data-csv="sources">' + t("تنزيل كل البيانات CSV", "Download all data as CSV") + "</button></div></div>";
  return h;
}

/* ---------------- CSV builders ---------------- */
function csvRows(which) {
  var rows = [];
  if (which === "sources") {
    rows.push(["series_code", "commodity_en", "indicator_en", "unit_en", "country", "year", "value"]);
    CODES.forEach(function (c) {
      CTC.forEach(function (k) {
        years(c, k).forEach(function (y) { rows.push([c, IND[c].com_en, IND[c].ind_en, IND[c].unit_en, k, y, val(c, k, y)]); });
      });
    });
    return rows;
  }
  if (which === "overview") {
    rows.push(["commodity_code", "commodity_ar", "commodity_en", "series", "first_year", "last_year", "egypt_values", "missing_years"]);
    comList().forEach(function (com) {
      var list = seriesOfCom(com), y0 = 9999, y1 = 0, n = 0, miss = 0;
      list.forEach(function (c) {
        var cv = coverage(c, "EG");
        if (cv.y0 !== null) { y0 = Math.min(y0, cv.y0); y1 = Math.max(y1, cv.y1); }
        n += cv.n; miss += cv.missing.length;
      });
      var i = IND[list[0]];
      rows.push([com, i.com_ar, i.com_en, list.length, y0 === 9999 ? "" : y0, y1 || "", n, miss]);
    });
    return rows;
  }
  if (which === "series") {
    var from = state.from || IND[state.ind].y0;
    rows.push(["series_code", "series_en", "country", "year", "value"]);
    CTC.filter(function (c) { return state.sel[c]; }).forEach(function (k) {
      years(state.ind, k).forEach(function (y) { if (y >= from) rows.push([state.ind, IND[state.ind].en, k, y, val(state.ind, k, y)]); });
    });
    return rows;
  }
  if (which === "compare") {
    rows.push(["series_code", "series_en", "country", "latest_year", "latest_value", "years_available"]);
    rankAt(state.ind, 9999).forEach(function (r) { rows.push([state.ind, IND[state.ind].en, r.cty, r.y, r.v, coverage(state.ind, r.cty).n]); });
    return rows;
  }
  if (which === "scen") {
    rows.push(["scenario", "scenario_en", "horizon", "year", "value", "note"]);
    SCEN.forEach(function (sc) {
      var b = sc.build(state.scenHz);
      rows.push([sc.t[0], sc.t[1], state.scenHz, "", "", "formula: " + b.f.replace(/\n/g, " | ")]);
    });
    return rows;
  }
  if (which === "sim") {
    var code = state.sim.ind, cty = state.sim.cty, L = latest(code, cty);
    var hr = histRate(code, cty);
    var rate = state.sim.rate === null || state.sim.rate === undefined ? (hr ? hr.r : 0) : state.sim.rate;
    var pr = project(code, cty, state.sim.horizon, rate);
    rows.push(["series_code", "series_en", "country", "year", "measured", "projection", "rate_per_year"]);
    pr.pts.forEach(function (p) {
      rows.push([code, IND[code].en, cty, p[0], val(code, cty, p[0]) === null ? "" : val(code, cty, p[0]), p[0] === L.y ? "" : p[1], isRate(code) ? rate : rate * 100]);
    });
    return rows;
  }
  return rows;
}

function view() {
  switch (state.screen) {
    case "series": return viewSeries();
    case "compare": return viewCompare();
    case "simulate": return viewSimulate();
    case "scenarios": return viewScenarios();
    case "analyses": return viewAnalyses();
    case "sources": return viewSources();
    default: return viewOverview();
  }
}
var ERRORS = [];
window.addEventListener("error", function (e) { ERRORS.push(String(e.message || e.error || "error")); });

/* figures the verification script recomputes independently */
function probeFigures() {
  var o = {};
  var w = latest(WHEAT, "EG"), wi = latest(WHEAT_IMP, "EG"), wf = latest(WHEAT_FOOD, "EG");
  var wa = latest(WHEAT_AREA, "EG"), wh = latest(WHEAT_HARV, "EG");
  o.wheat_prod_2020 = val(WHEAT, "EG", 2020);
  o.wheat_prod_2000 = val(WHEAT, "EG", 2000);
  o.wheat_area_2020 = val(WHEAT_AREA, "EG", 2020);
  o.wheat_harv_2020 = val(WHEAT_HARV, "EG", 2020);
  o.wheat_yield_2020 = ratio(val(WHEAT, "EG", 2020), val(WHEAT_HARV, "EG", 2020));
  o.wheat_import_2020 = val(WHEAT_IMP, "EG", 2020);
  o.wheat_food_2020 = val(WHEAT_FOOD, "EG", 2020);
  o.wheat_export_2020 = val(WHEAT_EXP, "EG", 2020);
  o.wheat_import_share_2020 = share(val(WHEAT_IMP, "EG", 2020), (val(WHEAT, "EG", 2020) || 0) + (val(WHEAT_IMP, "EG", 2020) || 0));
  o.wheat_selfsuff_2020 = share(val(WHEAT, "EG", 2020), val(WHEAT_FOOD, "EG", 2020));
  o.maize_prod_2020 = val(MAIZE, "EG", 2020);
  o.rice_prod_2020 = val(RICE, "EG", 2020);
  o.cereal_prod_2020 = sum(["1.1.1.1", "1.1.1.2", "1.1.1.3", "1.1.1.4", "1.1.1.5"].map(function (cm) { return val(cm + "|100", "EG", 2020); }));
  o.cereal_area_2020 = sum(["1.1.1.1", "1.1.1.2", "1.1.1.3", "1.1.1.4", "1.1.1.5"].map(function (cm) { return val(cm + "|137", "EG", 2020); }));
  o.pop_2020 = val(POP, "EG", 2020);
  o.rural_2020 = val(RURAL, "EG", 2020);
  o.workers_2020 = val(WORKERS, "EG", 2020);
  o.workers_share_2020 = share(val(WORKERS, "EG", 2020), val(POP, "EG", 2020));
  o.poverty_2020 = val(POV, "EG", 2020);
  o.rural_poverty_2020 = val(RPOV, "EG", 2020);
  o.underweight_2020 = val(UNDERW, "EG", 2020);
  o.aqua_2020 = val(AQUA, "EG", 2020);
  o.fish_2020 = val(FISH, "EG", 2020);
  o.aqua_share_2020 = share(val(AQUA, "EG", 2020), (val(AQUA, "EG", 2020) || 0) + (val(FISH, "EG", 2020) || 0));
  o.agri_area_2020 = val(AGRAREA, "EG", 2020);
  o.land_area_2020 = val(LANDAREA, "EG", 2020);
  o.agri_share_land_2020 = share(val(AGRAREA, "EG", 2020), val(LANDAREA, "EG", 2020));
  o.wheat_prod_ma_2020 = val(WHEAT, "MA", 2020);
  o.wheat_prod_za_2020 = val(WHEAT, "ZA", 2020);
  o.wheat_cagr_2000_2020 = chg(WHEAT, "EG", 2000, 2020).cagr;
  o.wheat_per_capita_2020 = ratio(val(WHEAT, "EG", 2020), val(POP, "EG", 2020));
  o.sugar_cane_prod_2020 = val("1.1.3.1|100", "EG", 2020);
  o.sugar_beet_prod_2020 = val("1.1.3.2|100", "EG", 2020);
  o.potatoes_prod_2020 = val("1.1.2.2|100", "EG", 2020);
  o.tomatoes_prod_2020 = val("1.1.6.1|100", "EG", 2020);
  o.oranges_prod_2020 = val("1.1.7.1|100", "EG", 2020);
  o.cotton_seed_2020 = val("1.1.5.3|100", "EG", 2020);

  /* ---- figures added in the second release: new analyses and scenarios ---- */
  var Y0 = 2000, Y1 = 2020;
  var wp0 = val(WHEAT, "EG", Y0), wp1 = val(WHEAT, "EG", Y1);
  var wh0 = val(WHEAT_HARV, "EG", Y0), wh1 = val(WHEAT_HARV, "EG", Y1);
  var wy0 = wp0 / wh0, wy1 = wp1 / wh1;
  o.new_wheat_yield_2000 = wy0;
  o.new_wheat_yield_2020 = wy1;
  o.new_wheat_area_effect = (wh1 - wh0) * wy0;
  o.new_wheat_yield_effect = (wy1 - wy0) * wh1;
  o.new_potato_yield_2020 = yieldOf("1.1.2.2", "EG", Y1);
  o.new_potato_land_saved = val("1.1.2.2|100", "EG", Y1) / yieldOf("1.1.2.2", "EG", Y0) - val("1.1.2.2|139", "EG", Y1);
  o.new_onion_yield_2000 = yieldOf("1.1.6.2", "EG", Y0);
  o.new_onion_yield_2020 = yieldOf("1.1.6.2", "EG", Y1);
  o.new_onion_output_at_old_yield = val("1.1.6.2|139", "EG", Y1) * yieldOf("1.1.6.2", "EG", Y0);
  o.new_beet_share_2020 = share(val("1.1.3.2|100", "EG", Y1), val("1.1.3.2|100", "EG", Y1) + val("1.1.3.1|100", "EG", Y1));
  o.new_rice_yield_2020 = yieldOf("1.1.1.5", "EG", Y1);
  o.new_cottonseed_change = (val("1.1.5.3|100", "EG", Y1) / val("1.1.5.3|100", "EG", Y0) - 1) * 100;
  o.new_olive_proc_share_2020 = procShare("1.1.5.4", "EG", Y1);
  o.new_crop_hhi_2020 = hhiOf(CROPS.map(function (c) { return val(P(c), "EG", Y1); }).filter(function (v) { return v !== null; }));
  o.new_soy_import_share_2020 = importShare("1.1.5.1", "EG", Y1);
  o.new_soy_imports_2020 = val("1.1.5.1|43", "EG", Y1);
  o.new_oil_self_supply_2020 = (function () {
    var OIL = ["1.1.5.1", "1.1.5.2", "1.1.5.3", "1.1.5.4", "1.1.5.10"];
    var p = sumInd(OIL, "100", "EG", Y1), m = sumInd(OIL, "43", "EG", Y1);
    return share(p, p + m);
  })();
  o.new_pulse_import_share_2020 = (function () {
    var PU = ["1.1.4.1", "1.1.4.6"];
    var p = sumInd(PU, "100", "EG", Y1), m = sumInd(PU, "43", "EG", Y1);
    return share(m, m + p);
  })();
  o.new_wheat_pc_food_kg_2020 = val(WHEAT_FOOD, "EG", Y1) / val(POP, "EG", Y1) * 1000;
  o.new_cereal_output_2020 = sumInd(CEREALS, "100", "EG", Y1);
  o.new_cereal_food_2020 = sumInd(CEREALS, "9", "EG", Y1);
  o.new_cereal_self_suff_2020 = share(o.new_cereal_output_2020, o.new_cereal_food_2020);
  o.new_maize_feed_share_2020 = feedShare("1.1.1.2", "EG", Y1);
  o.new_wheat_irrig_share_2020 = irrigShare("1.1.1.1", "EG", Y1);
  o.new_irrig_sum_2020 = sumInd(comList(), "135", "EG", Y1);
  o.new_agri_share_land_2020 = share(val(AGRAREA, "EG", Y1), val(LANDAREA, "EG", Y1));
  o.new_land_pc_m2_2020 = val(AGRAREA, "EG", Y1) / val(POP, "EG", Y1) * 10000;
  o.new_potato_export_ratio_2000 = val("1.1.2.2|33", "EG", Y0) / val("1.1.2.2|100", "EG", Y0);
  o.new_other_pulses_use_ratio_2020 = val("1.1.4.6|9", "EG", Y1) / val("1.1.4.6|100", "EG", Y1);
  o.new_cattle_break_factor = val("1.2.1.1|158", "EG", 2015) / val("1.2.1.1|158", "EG", 2014);
  o.new_workers_share_active_2020 = share(val(WORKERS, "EG", Y1), val("1.5.1|72", "EG", Y1));
  /* scenarios, always at a fixed 2030 horizon so the probe does not depend on the screen */
  var SZ = 2030;
  var gF = chg(WHEAT_FOOD, "EG", Y0, 9999).cagr, gP = chg(WHEAT, "EG", Y0, 9999).cagr;
  var gPop = chg(POP, "EG", Y0, 9999).cagr;
  o.scen_wheat_food_2030 = val(WHEAT_FOOD, "EG", Y1) * Math.pow(1 + gF, SZ - Y1);
  o.scen_wheat_area_need_2030 = o.scen_wheat_food_2030 / wy1;
  o.scen_wheat_land_share_2030 = share(o.scen_wheat_area_need_2030, val(AGRAREA, "EG", Y1));
  o.scen_cereal_pc_2030 = o.new_cereal_output_2020 * Math.pow(1 + Math.pow(o.new_cereal_output_2020 / sumInd(CEREALS, "100", "EG", Y0), 1 / 20) - 1, SZ - Y1) /
    (val(POP, "EG", Y1) * Math.pow(1 + gPop, SZ - Y1)) * 1000;
  o.scen_potato_area_2030 = val("1.1.2.2|100", "EG", Y1) * Math.pow(1 + chg("1.1.2.2|100", "EG", Y0, 9999).cagr, SZ - Y1) / yieldOf("1.1.2.2", "EG", Y1);
  o.scen_soy_imports_2030 = val("1.1.5.1|43", "EG", Y1) * Math.pow(1 + chg("1.1.5.1|43", "EG", Y0, 9999).cagr, SZ - Y1);
  o.scen_land_pc_2030 = (val(AGRAREA, "EG", Y1) * Math.pow(1 + chg(AGRAREA, "EG", Y0, 9999).cagr, SZ - Y1)) /
    (val(POP, "EG", Y1) * Math.pow(1 + gPop, SZ - Y1)) * 10000;
  o.scen_wheat_import_2030 = val(WHEAT_IMP, "EG", Y1) * Math.pow(1 + chg(WHEAT_IMP, "EG", Y0, 9999).cagr, SZ - Y1);
  return o;
}
function renderProbe() {
  var box = el("figures");
  if (!box) {
    box = document.createElement("pre");
    box.id = "figures";
    document.body.appendChild(box);
  }
  var f = probeFigures();
  box.textContent = "FIGURES " + JSON.stringify(f);
  window.__FIG__ = f;
}

function render() {
  renderHead();
  renderTabs();
  var v = el("view");
  v.innerHTML = view();
  renderFoot();
  renderProbe();
  if (state.screen === "analyses") {
    applyAnaFilter();
    var q = el("anaQ");
    if (q) q.addEventListener("input", function () { state.anaQ = q.value; applyAnaFilter(); });
    if (state.jump) {
      var card = el("a" + state.jump);
      if (card) setTimeout(function () { card.scrollIntoView({ block: "start" }); }, 30);
      state.jump = null;
    }
  }
  setHash();
}

/* ---------------- events ---------------- */
document.addEventListener("click", function (ev) {
  var b = ev.target.closest ? ev.target.closest("[data-tab],[data-lang],[data-cty],[data-csv],[data-goto],[data-copy]") : null;
  if (!b) return;
  if (b.hasAttribute("data-tab")) { state.screen = b.getAttribute("data-tab"); render(); window.scrollTo(0, 0); return; }
  if (b.hasAttribute("data-lang")) { setLang(b.getAttribute("data-lang")); return; }
  if (b.hasAttribute("data-cty")) {
    var c = b.getAttribute("data-cty");
    if (c === "EG") { state.sel.EG = true; }
    else state.sel[c] = !state.sel[c];
    var any = CTC.some(function (k) { return k !== "EG" && state.sel[k]; });
    if (!any) state.sel.EG = true;
    render(); return;
  }
  if (b.hasAttribute("data-csv")) {
    var w = b.getAttribute("data-csv");
    var nm = "egypt-agri-" + w + "-" + new Date().toISOString().slice(0, 10) + ".csv";
    csvDownload(nm, csvRows(w));
    return;
  }
  if (b.hasAttribute("data-goto")) {
    var n = b.getAttribute("data-goto");
    var card2 = el("a" + n);
    if (card2) card2.scrollIntoView({ block: "start" });
    return;
  }
  if (b.hasAttribute("data-copy")) {
    var nn = b.getAttribute("data-copy");
    var url = location.href.split("#")[0] + "#a" + nn;
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(function () { toast(t("تم نسخ الرابط", "Link copied")); }, function () { toast(url); });
    else toast(url);
    return;
  }
});
document.addEventListener("change", function (ev) {
  var x = ev.target;
  if (x.id === "indSel") { state.ind = x.value; state.from = undefined; render(); return; }
  if (x.id === "indSelC") { state.ind = x.value; render(); return; }
  if (x.id === "fromSel") { state.from = Number(x.value); render(); return; }
  if (x.id === "simInd") { state.sim.ind = x.value; state.sim.rate = null; state.sim.target = null; render(); return; }
  if (x.id === "simCty") { state.sim.cty = x.value; state.sim.rate = null; render(); return; }
  if (x.id === "simHz") { state.sim.horizon = Number(x.value); state.sim.target = null; render(); return; }
  if (x.id === "simRate") { state.sim.rate = isRate(state.sim.ind) ? Number(x.value) : Number(x.value) / 100; render(); return; }
  if (x.id === "simTarget") { state.sim.target = Number(x.value); render(); return; }
  if (x.id === "scenHz") { state.scenHz = Number(x.value); render(); return; }
  if (x.hasAttribute && x.hasAttribute("data-scen")) { state.scenT[x.getAttribute("data-scen")] = Number(x.value); render(); return; }
  if (x.hasAttribute("data-deflang")) { setDefLang(x.value); return; }
});
window.addEventListener("hashchange", function () { readHash(); render(); });
