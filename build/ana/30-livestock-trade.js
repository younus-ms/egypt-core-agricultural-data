/* ============================================================================
   Analyses, sections C and D: livestock and fisheries, then trade.
   ========================================================================== */
sec("live", "الثروة الحيوانية والمصايد", "Livestock and fisheries");
sec("trade", "التجارة والاعتماد على الخارج", "Trade and dependence");

function HERD(com) { return S(com, "158"); }
function SLTR(com) { return S(com, "28"); }
function FEM(com) { return S(com, "34"); }
function PROD(com) { return S(com, "99"); }

ana({
  sec: "live",
  t: ["قطيع الأبقار: الحجم والاتجاه", "The cattle herd: size and direction"],
  s: ["عدد رؤوس الأبقار سنة بسنة، ومقارنة أول وآخر سنة.", "Cattle head count year by year, first against last."],
  inds: [HERD("1.2.1.1")].filter(Boolean),
  run: function () {
    var c = chg(HERD("1.2.1.1"), "EG", 2000, 9999);
    if (!c.ok) return { html: note("لا توجد بيانات.") };
    var pts = years(HERD("1.2.1.1"), "EG").map(function (y) { return [y, val(HERD("1.2.1.1"), "EG", y)]; });
    return {
      html: svgLine([{ label: t("الأبقار", "Cattle"), color: COLORS[0], pts: pts }], { y0: c.y0, y1: c.y1, dec: 0, aria: t("الأبقار", "Cattle") }) +
        figs([[t("سنة " + c.y0, c.y0 + ""), compact(c.a), t("رأس", "head"), ""],
              [t("سنة " + c.y1, c.y1 + ""), compact(c.b), t("رأس", "head"), ""],
              [t("التغير", "Change"), sgn(c.pct, 1), "%", ""]]),
      f: "change = (" + fmt(c.b, 0) + " − " + fmt(c.a, 0) + ") / " + fmt(c.a, 0) + " × 100 = " + (c.pct || 0).toFixed(1) + "%",
      as: t("أعداد الحيوانات في المصدر تقديرات مسحية وطنية، والفرق بين سنة وسنة ممكن يكون فرق في طريقة العد مش في القطيع نفسه.",
            "Animal numbers in the source are national survey estimates, and a year-to-year difference can reflect a counting change rather than a change in the herd."),
      cn: t("قطيع الأبقار اتغير من " + compact(c.a) + " رأس سنة " + c.y0 + " لـ" + compact(c.b) + " سنة " + c.y1 + "، أي " + sgn(c.pct, 1) +
            "%. القطيع هو رأس المال، فأي انخفاض فيه بيأثر في اللبن واللحم لسنين بعدها.",
            "The cattle herd moved from " + compact(c.a) + " head in " + c.y0 + " to " + compact(c.b) + " in " + c.y1 + ", " + sgn(c.pct, 1) +
            "%. The herd is the capital, so any fall affects milk and meat for years afterwards.")
    };
  },
  ex: {
    what: ["بيعد رؤوس الأبقار في مصر كل سنة ويقارن أول سنة بآخر سنة.", "It counts Egypt's cattle each year and compares the first year with the last."],
    ana: ["زي ما تعد سيارات شركة: العدد بيقول حجم الأسطول، مش كام رحلة اتعملت.", "Like counting a company's vehicles: the number says fleet size, not trips made."],
    where: ["سلسلة <code>" + HERD("1.2.1.1") + "</code> من المصدر، مصر.", "Series <code>" + HERD("1.2.1.1") + "</code> from the source, Egypt."],
    why: ["حجم القطيع بيحدد طاقة إنتاج اللبن واللحم في المستقبل، وأي انخفاض بيبان بعد سنتين أو تلاتة.", "Herd size sets future milk and meat capacity, and a decline shows up two or three years later."]
  }
});

ana({
  sec: "live",
  t: ["الذبح مقابل القطيع: هل القطيع بيتستنزف؟", "Slaughter against the herd: is the herd being drawn down?"],
  s: ["عدد المذبوحات كنسبة من عدد الحيوانات سنة 2020.", "Slaughter numbers as a share of herd size in 2020."],
  inds: [HERD("1.2.1.1"), SLTR("1.2.1.1"), HERD("1.2.1.2"), SLTR("1.2.1.2"), HERD("1.2.1.4"), SLTR("1.2.1.4")].filter(Boolean),
  run: function () {
    var y = 2020, rows = [], list = [["1.2.1.1", t("الأبقار", "Cattle")], ["1.2.1.2", t("الأغنام", "Sheep")], ["1.2.1.4", t("الماعز", "Goats")]];
    list.forEach(function (r) {
      var h = HERD(r[0]) ? val(HERD(r[0]), "EG", y) : null, s = SLTR(r[0]) ? val(SLTR(r[0]), "EG", y) : null;
      if (h === null || s === null) return;
      rows.push([esc(r[1]), fmt(h, 0), fmt(s, 0), pct(share(s, h) * 100, 1)]);
    });
    if (!rows.length) return { html: note("لا توجد بيانات.") };
    return {
      html: tbl([t("النوع", "Animal"), t("القطيع (رأس)", "Herd (head)"), t("المذبوح (رأس)", "Slaughtered (head)"), t("نسبة الذبح", "Slaughter rate")], rows),
      f: "slaughter_rate = slaughtered(" + y + ") / herd(" + y + ") × 100",
      as: t("نسبة الذبح السنوية في الأبقار عادة أقل من 15% لو القطيع مستقر. النسبة العالية سنين متتالية معناها سحب من القطيع، ومش دليل على نمو الإنتاج.",
            "Annual cattle slaughter is normally below 15% when the herd is stable. A high rate over several years means drawing the herd down, not growing output."),
      cn: t("نسبة الذبح سنة " + y + " " + rows.map(function (r) { return r[0] + " " + r[3]; }).join("، ") +
            ". لو النسبة عالية والنمو في القطيع ضعيف، الإنتاج الحالي جاي على حساب المستقبل.",
            "Slaughter rates in " + y + " were " + rows.map(function (r) { return r[0] + " " + r[3]; }).join(", ") +
            ". If the rate is high while herd growth is weak, today's output is coming at tomorrow's expense.")
    };
  },
  ex: {
    what: ["بيقسم عدد الحيوانات المذبوحة على حجم القطيع، ويطلع نسبة سنوية للذبح.",
           "It divides animals slaughtered by herd size to get an annual slaughter rate."],
    ana: ["زي ما تسحب من رصيد حساب: السحب ممكن يبان كدخل، لكن الرصيد بينقص.", "Like withdrawing from an account: the withdrawal looks like income while the balance falls."],
    where: ["سلاسل القطيع والذبح من المصدر، مصر، 2020.", "Herd and slaughter series from the source, Egypt, 2020."],
    why: ["الفرق بين نمو الإنتاج ونمو القطيع هو اللي بيقول إذا كان القطاع بيكبر ولا بياكل نفسه.", "The gap between output growth and herd growth says whether the sector is growing or eating itself."]
  }
});

ana({
  sec: "live",
  t: ["نسبة الإناث في قطيع الأبقار", "The share of females in the cattle herd"],
  s: ["عدد إناث الأبقار كنسبة من القطيع، ومقارنتها بأول سنة متاحة.", "Female cattle as a share of the herd, compared with the first available year."],
  inds: [FEM("1.2.1.1"), HERD("1.2.1.1")].filter(Boolean),
  run: function () {
    var y = 2020;
    var f = val(FEM("1.2.1.1"), "EG", y), h = val(HERD("1.2.1.1"), "EG", y);
    var y0 = years(FEM("1.2.1.1"), "EG")[0];
    var f0 = val(FEM("1.2.1.1"), "EG", y0), h0 = val(HERD("1.2.1.1"), "EG", y0);
    if (f === null || h === null || !h) return { html: note("لا توجد بيانات.") };
    return {
      html: figs([[t("إناث " + y, "Females " + y), compact(f), t("رأس", "head"), ""],
                  [t("القطيع " + y, "Herd " + y), compact(h), t("رأس", "head"), ""],
                  [t("النسبة " + y, "Share " + y), pct(share(f, h), 1), "%", ""],
                  [t("النسبة " + y0, "Share " + y0), pct(share(f0, h0), 1), "%", y0 + ""]]),
      f: "female_share(" + y + ") = " + fmt(f, 0) + " / " + fmt(h, 0) + " = " + ((f / h) * 100).toFixed(1) + "%",
      as: t("المصدر بيعرض عدد الإناث للأبقار فقط، فالمقارنة مقصورة على الأبقار. التصنيف حسب ما يبلغه البلد، ومش موحد بين السنين.",
            "The source gives female counts for cattle only, so the comparison is limited to cattle. The classification follows what the country reports and is not uniform across years."),
      cn: t("إناث الأبقار " + pct(share(f, h), 1) + " من القطيع سنة " + y + " مقابل " + pct(share(f0, h0), 1) + " سنة " + y0 +
            ". النسبة دي هي طاقة التجديد: كل ما تقل، التجديد بيبطأ حتى لو القطيع الكلي ثابت.",
            "Female cattle were " + pct(share(f, h), 1) + " of the herd in " + y + " against " + pct(share(f0, h0), 1) + " in " + y0 +
            ". That share is renewal capacity: the lower it is, the slower the herd replaces itself even when the total is flat.")
    };
  },
  ex: {
    what: ["بيقيس نسبة الإناث في قطيع الأبقار، وهي الجزء اللي بيدّي لبن ونسل.",
           "It measures the female share of the cattle herd, the part that gives milk and offspring."],
    ana: ["زي ما تفصل الأمهات في مزرعة: العدد الكلي مش مهم لو الأمهات قليلين.", "Like separating the mothers on a farm: the total does not matter if mothers are few."],
    where: ["سلسلة الإناث وسلسلة القطيع من المصدر، مصر.", "The female and herd series from the source, Egypt."],
    why: ["نسبة الإناث بتحدد سرعة تجديد القطيع، وبتفسر ليه إنتاج اللبن بيتحرك أبطأ من عدد الحيوانات.", "The female share sets how fast the herd renews and explains why milk output moves more slowly than animal numbers."]
  }
});

ana({
  sec: "live",
  t: ["اللحوم الحمراء: الإنتاج مقابل الواردات", "Red meat: output against imports"],
  s: ["إنتاج لحوم الأبقار والأغنام مقابل وارداتها سنة 2020.", "Beef and mutton output against their imports in 2020."],
  inds: [PROD("1.2.2.1"), IMPO("1.2.2.1"), PROD("1.2.2.2"), IMPO("1.2.2.2")].filter(Boolean),
  run: function () {
    var y = 2020;
    var b = val(PROD("1.2.2.1"), "EG", y), bi = val(IMPO("1.2.2.1"), "EG", y);
    var m = val(PROD("1.2.2.2"), "EG", y), mi = IMPO("1.2.2.2") ? val(IMPO("1.2.2.2"), "EG", y) : null;
    var tot = (b || 0) + (m || 0), imp = (bi || 0) + (mi || 0);
    return {
      html: figs([[t("إنتاج اللحوم الحمراء", "Red meat output"), compact(tot), t("طن", "tons"), y + ""],
                  [t("الواردات", "Imports"), compact(imp), t("طن", "tons"), y + ""],
                  [t("حصة الواردات", "Import share"), tot ? pct(share(imp, tot + imp), 1) : "—", "%", ""],
                  [t("لحوم الأبقار", "Beef"), compact(b || 0), t("طن", "tons"), ""]]),
      f: "import_share = (" + fmt(bi || 0, 0) + " + " + fmt(mi || 0, 0) + ") / (" + fmt(tot, 0) + " + " + fmt(imp, 0) + ") = " +
         (tot + imp ? ((imp / (tot + imp)) * 100).toFixed(1) : "n/a") + "%",
      as: t("المقارنة بالوزن، واللحم المستورد قد يكون مجمداً أو مبرداً أو حياً، والفرق بيأثر في القيمة مش في الوزن. المصدر ما بينشرش القيمة.",
            "The comparison is by weight, and imported meat may be frozen, chilled or live, which affects value rather than weight. The source carries no value."),
      cn: t("سنة " + y + " كانت الواردات " + pct(share(imp, tot + imp), 1) + " من اللحوم الحمراء المتاحة، بإنتاج محلي " + compact(tot) +
            " طن. الاعتماد ده بيخلي سعر اللحمة مرتبط بسعر الدولار أكتر من سعر العلف المحلي.",
            "In " + y + " imports were " + pct(share(imp, tot + imp), 1) + " of available red meat against domestic output of " + compact(tot) +
            " tons. That dependence ties meat prices to the dollar more than to local feed costs.")
    };
  },
  ex: {
    what: ["بيقارن إنتاج اللحوم الحمراء المحلي بوارداتها، ويحسب حصة الاستيراد من المتاح.",
           "It compares domestic red meat output with imports and computes the import share of what is available."],
    ana: ["زي بيت بيشتري جزء من لحمة الشهر جاهز: الإنتاج المحلي موجود، لكن مش كافي.", "Like a household buying part of the month's meat ready-made: local output exists but is not enough."],
    where: ["سلاسل لحوم الأبقار والأغنام من المصدر: الإنتاج والواردات، مصر، 2020.", "Beef and mutton series from the source: production and imports, Egypt, 2020."],
    why: ["اللحوم أغلى بروتين، فالاعتماد على استيرادها بيأثر في التضخم الغذائي أكتر من أي سلعة تانية.", "Meat is the most expensive protein, so import dependence feeds food inflation more than any other item."]
  }
});

ana({
  sec: "live",
  t: ["الدواجن: الإنتاج والأسرع نمواً", "Poultry: output and the fastest growth"],
  s: ["نمو إنتاج لحوم الدواجن والبيض، ومقارنته باللحوم الحمراء.", "Growth of chicken meat and egg output against red meat."],
  inds: [PROD("1.2.2.5"), PROD("1.2.2.8"), PROD("1.2.2.1")].filter(Boolean),
  run: function () {
    var c1 = chg(PROD("1.2.2.5"), "EG", 2000, 9999);
    var c2 = chg(PROD("1.2.2.8"), "EG", 2000, 9999);
    var c3 = chg(PROD("1.2.2.1"), "EG", 2000, 9999);
    if (!c1.ok) return { html: note("لا توجد بيانات.") };
    return {
      html: figs([[t("دواجن " + c1.y0, "Chicken " + c1.y0), compact(c1.a), t("طن", "tons"), ""],
                  [t("دواجن " + c1.y1, "Chicken " + c1.y1), compact(c1.b), t("طن", "tons"), ""],
                  [t("نمو الدواجن", "Poultry growth"), sgn(c1.cagr * 100, 2), "% " + t("سنوياً", "a year"), ""],
                  [t("نمو اللحوم الحمراء", "Red meat growth"), c3.ok ? sgn(c3.cagr * 100, 2) : "—", "% " + t("سنوياً", "a year"), ""],
                  [t("نمو البيض", "Egg growth"), c2.ok ? sgn(c2.cagr * 100, 2) : "—", "% " + t("سنوياً", "a year"), ""]]),
      f: "poultry CAGR = (" + fmt(c1.b, 0) + "/" + fmt(c1.a, 0) + ")^(1/" + c1.n + ") − 1 = " + (c1.cagr * 100).toFixed(2) + "%\n" +
         "red meat CAGR = " + (c3.ok ? (c3.cagr * 100).toFixed(2) : "n/a") + "%   egg CAGR = " + (c2.ok ? (c2.cagr * 100).toFixed(2) : "n/a") + "%",
      as: t("نمو الدواجن أسرع لأن دورة الإنتاج قصيرة (أسابيع) مقابل سنوات للماشية، والفرق في السرعة جزء من طبيعة القطاع مش دليل كفاءة.",
            "Poultry grows faster because its cycle is weeks against years for cattle; that speed difference is the nature of the sector, not a proof of efficiency."),
      cn: t("لحوم الدواجن زادت " + (c1.cagr * 100).toFixed(2) + "% سنوياً مقابل " + (c3.ok ? (c3.cagr * 100).toFixed(2) : "—") +
            "% للحوم الحمراء. الفرق ده بيفسر تحول استهلاك البروتين عند الطبقة الوسطى للدواجن.",
            "Chicken meat grew " + (c1.cagr * 100).toFixed(2) + "% a year against " + (c3.ok ? (c3.cagr * 100).toFixed(2) : "—") +
            "% for red meat. That gap explains the shift of middle-income protein consumption towards poultry.")
    };
  },
  ex: {
    what: ["بيقارن سرعة نمو إنتاج الدواجن والبيض واللحوم الحمراء على مدى عشرين سنة.",
           "It compares how fast poultry, egg and red meat output grew over twenty years."],
    ana: ["زي ما تقارن نمو محل صغير بيفتح فروع بسرعة بشركة كبيرة بتكبر ببطء: السرعة مش مقياس الحجم.",
          "Like comparing a small shop opening branches fast with a large firm growing slowly: speed is not size."],
    where: ["ثلاث سلاسل إنتاج من المصدر، مصر.", "Three production series from the source, Egypt."],
    why: ["الدواجن أرخص بروتين وأسرع استجابة، فهي صمام الأمان لغذاء البروتين لما اللحوم الحمراء تغلى.",
          "Poultry is the cheapest protein and the fastest to respond, making it the safety valve when red meat gets expensive."]
  }
});

ana({
  sec: "live",
  t: ["الأسماك: الاستزراع مقابل المصيد الطبيعي", "Fish: farming against wild catch"],
  s: ["حصة الاستزراع المائي من إجمالي الأسماك سنة بسنة.", "Aquaculture's share of total fish, year by year."],
  inds: [AQUA, FISH],
  run: function () {
    var rows = [];
    years(AQUA, "EG").forEach(function (y) {
      var a = val(AQUA, "EG", y), f = val(FISH, "EG", y);
      if (a === null || f === null) return;
      rows.push({ y: y, s: (a / (a + f)) * 100, a: a, f: f });
    });
    if (!rows.length) return { html: note("لا توجد بيانات.") };
    var first = rows[0], last = rows[rows.length - 1];
    return {
      html: svgLine([{ label: t("حصة الاستزراع", "Aquaculture share"), color: COLORS[0], pts: rows.map(function (r) { return [r.y, r.s]; }) }],
        { y0: first.y, y1: last.y, dec: 1, aria: t("حصة الاستزراع", "Aquaculture share") }) +
        figs([[t("حصة " + first.y, "Share " + first.y), pct(first.s, 1), "%", ""],
              [t("حصة " + last.y, "Share " + last.y), pct(last.s, 1), "%", ""],
              [t("إجمالي الأسماك " + last.y, "Total fish " + last.y), compact(last.a + last.f), t("طن", "tons"), ""]]),
      f: "share(y) = aquaculture(y) / (aquaculture(y) + landed(y)) × 100\n" +
         last.y + ": " + fmt(last.a, 0) + " / (" + fmt(last.a, 0) + " + " + fmt(last.f, 0) + ") = " + last.s.toFixed(1) + "%",
      as: t("المقام هو مجموع الرقمين المنشورين فقط، ومش إجمالي إنتاج الأسماك في مصر لو فيه مصادر تانية غير مسجلة في السلسلتين.",
            "The denominator is the sum of the two published figures only, not Egypt's total fish output if other sources exist outside these two series."),
      cn: t("حصة الاستزراع من الأسماك اتغيرت من " + pct(first.s, 1) + " سنة " + first.y + " لـ" + pct(last.s, 1) + " سنة " + last.y +
            ". التحول ده معناه إن الأمن الغذائي السمكي بقى بيعتمد على مزارع مش على البحر، وده بيتطلب أعلاف وأرض ومياه.",
            "Aquaculture's share of fish moved from " + pct(first.s, 1) + " in " + first.y + " to " + pct(last.s, 1) + " in " + last.y +
            ". That shift means fish security now rests on farms rather than the sea, which requires feed, land and water.")
    };
  },
  ex: {
    what: ["بيقسم إنتاج الأسماك بين مزارع الاستزراع والمصيد الطبيعي، ويحسب حصة كل واحد.",
           "It splits fish output between farms and wild catch and computes each share."],
    ana: ["زي ما تفرق بين دجاج المزرعة وصيد البرية: الاتنين بروتين، لكن واحد بيتحكم فيه الإنسان والتاني لا.",
          "Like separating farmed chicken from hunted game: both are protein, but one is controlled and the other is not."],
    where: ["سلسلة الاستزراع <code>" + AQUA + "</code> وسلسلة الإنزال <code>" + FISH + "</code>، مصر.", "The aquaculture series <code>" + AQUA + "</code> and the landing series <code>" + FISH + "</code>, Egypt."],
    why: ["المصيد الطبيعي محدود بطبيعة البحر، فالاستزراع هو الباب الوحيد لزيادة الأسماك، وهو بدوره محتاج أعلاف.", "Wild catch is capped by nature, so farming is the only route to more fish, and farming needs feed."]
  }
});

ana({
  sec: "live",
  t: ["الأسماك: الواردات مقابل الإنزال المحلي", "Fish: imports against domestic landings"],
  s: ["حجم الواردات السمكية مقابل الإنزال من المصايد سنة 2020.", "Fish import volume against wild landings in 2020."],
  inds: [IMPO("1.3.2"), FISH, EXPO("1.3.2")].filter(Boolean),
  run: function () {
    var y = 2020;
    var i = val(IMPO("1.3.2"), "EG", y), f = val(FISH, "EG", y), e = EXPO("1.3.2") ? val(EXPO("1.3.2"), "EG", y) : null;
    return {
      html: figs([[t("الإنزال المحلي", "Domestic landings"), compact(f || 0), t("طن", "tons"), y + ""],
                  [t("الواردات", "Imports"), compact(i || 0), t("طن", "tons"), y + ""],
                  [t("الصادرات", "Exports"), e !== null ? compact(e) : "—", t("طن", "tons"), y + ""],
                  [t("الواردات إلى الإنزال", "Imports to landings"), f ? pct(share(i || 0, f), 1) : "—", "%", ""]]),
      f: "imports_to_landings = " + fmt(i || 0, 0) + " / " + fmt(f || 0, 0) + " = " + (f ? ((i || 0) / f * 100).toFixed(1) : "n/a") + "%",
      as: t("المقارنة بالوزن فقط. الأسماك المستوردة قد تكون أنواعاً مختلفة أو مجمدة، والفرق في النوع بيأثر في السعر والقيمة مش في الوزن.",
            "The comparison is by weight only. Imported fish may be different species or frozen, and species differences affect price and value, not weight."),
      cn: t("سنة " + y + " كانت واردات الأسماك " + pct(share(i || 0, f || 0), 1) + " من الإنزال المحلي. الرقم صغير نسبياً، فمصر أقرب للاكتفاء السمكي من غيرها في البروتين الحيواني.",
            "In " + y + " fish imports were " + pct(share(i || 0, f || 0), 1) + " of domestic landings. That is relatively small, so Egypt is closer to fish self-sufficiency than in other animal proteins.")
    };
  },
  ex: {
    what: ["بيقارن واردات الأسماك بحجم الإنزال المحلي من المصايد.",
           "It compares fish imports with the volume landed from domestic fisheries."],
    ana: ["زي ما تقارن سمك بيتباع في السوق بسمك بيتمسك من البحر: الاتنين بيملوا نفس الرف.",
          "Like comparing fish sold in the market with fish caught at sea: both fill the same shelf."],
    where: ["سلاسل المصايد من المصدر: الإنزال والواردات والصادرات، مصر، 2020.", "Fishery series from the source: landings, imports and exports, Egypt, 2020."],
    why: ["الأسماك أرخص بروتين حيواني بعد الدواجن، فالاعتماد على استيرادها أقل خطراً من اللحوم.", "Fish is the cheapest animal protein after poultry, so import dependence there is less risky than in meat."]
  }
});

ana({
  sec: "live",
  t: ["اللبن: الإنتاج المحلي وأنواعه", "Milk: domestic output and its types"],
  s: ["إنتاج لبن البقر ولبن الماعز سنة 2020.", "Cow and goat milk output in 2020."],
  inds: [PROD("1.2.2.6"), PROD("1.2.2.7")].filter(Boolean),
  run: function () {
    var y = 2020;
    var cow = val(PROD("1.2.2.6"), "EG", y), goat = val(PROD("1.2.2.7"), "EG", y);
    var tot = (cow || 0) + (goat || 0);
    return {
      html: figs([[t("لبن البقر", "Cow milk"), compact(cow || 0), t("طن", "tons"), y + ""],
                  [t("لبن الماعز", "Goat milk"), compact(goat || 0), t("طن", "tons"), y + ""],
                  [t("حصة البقر", "Cow share"), tot ? pct(share(cow || 0, tot), 1) : "—", "%", ""],
                  [t("الإجمالي", "Total"), compact(tot), t("طن", "tons"), ""]]),
      f: "cow_share = " + fmt(cow || 0, 0) + " / (" + fmt(cow || 0, 0) + " + " + fmt(goat || 0, 0) + ") = " + (tot ? ((cow || 0) / tot * 100).toFixed(1) : "n/a") + "%",
      as: t("المصدر بيغطي نوعين فقط من الألبان، فالإجمالي هنا مش كل الألبان في مصر. ألبان الجاموس مش موجودة في هذه المجموعة.",
            "The source covers only two milk types, so this total is not all Egyptian milk. Buffalo milk is not in this dataset."),
      cn: t("لبن البقر " + pct(share(cow || 0, tot), 1) + " من اللبن المسجل سنة " + y + "، والباقي لبن ماعز. غياب ألبان الجاموس من المصدر معناه إن الصورة ناقصة، والجاموس مصدر مهم في مصر.",
            "Cow milk was " + pct(share(cow || 0, tot), 1) + " of recorded milk in " + y + " with goat milk the rest. The absence of buffalo milk means the picture is incomplete, and buffalo is an important source in Egypt.")
    };
  },
  ex: {
    what: ["بيقيس إنتاج نوعين من الألبان ويحسب حصة كل واحد.", "It measures output of two milk types and each one's share."],
    ana: ["زي ما تقسم كوباية لبن بين مصدرين وتعرف نصيب كل واحد.", "Like splitting a glass of milk between two sources and knowing each share."],
    where: ["سلسلتا لبن البقر ولبن الماعز من المصدر، مصر، 2020.", "Cow and goat milk series from the source, Egypt, 2020."],
    why: ["الألبان غذاء أساسي للأطفال، ونقص تغطية المصدر معناه إن أي حساب للاكتفاء لازم يتعمل بحذر.", "Milk is a basic food for children, and incomplete coverage means any self-sufficiency calculation needs care."]
  }
});

/* ---------------- trade ---------------- */
ana({
  sec: "trade",
  t: ["واردات القمح: الاتجاه على عشرين سنة", "Wheat imports: the twenty-year path"],
  s: ["حجم الواردات سنة بسنة، والتغير الكلي ومعدل النمو.", "Import volume year by year, with total change and growth rate."],
  inds: [WHEAT_IMP],
  run: function () {
    var c = chg(WHEAT_IMP, "EG", 2000, 9999);
    if (!c.ok) return { html: note("لا توجد بيانات.") };
    var pts = years(WHEAT_IMP, "EG").map(function (y) { return [y, val(WHEAT_IMP, "EG", y)]; });
    return {
      html: svgLine([{ label: t("الواردات", "Imports"), color: COLORS[1], pts: pts }], { y0: c.y0, y1: c.y1, dec: 0, aria: t("واردات القمح", "Wheat imports") }) +
        figs([[t("سنة " + c.y0, c.y0 + ""), compact(c.a), t("طن", "tons"), ""],
              [t("سنة " + c.y1, c.y1 + ""), compact(c.b), t("طن", "tons"), ""],
              [t("النمو السنوي المركب", "Compound growth"), sgn(c.cagr * 100, 2), "%", ""]]),
      f: "CAGR = (" + fmt(c.b, 0) + "/" + fmt(c.a, 0) + ")^(1/" + c.n + ") − 1 = " + (c.cagr * 100).toFixed(2) + "%",
      as: t("الواردات بالطن، ومفيش قيمة بالدولار في المصدر. النمو السنوي المركب بيتأثر بسنتين طرفيتين، فسنة استثنائية في الأول أو الآخر بتحرك الرقم كله.",
            "Imports are in tons; the source carries no dollar value. Compound growth depends on the two end years, so an exceptional year at either end moves the whole figure."),
      cn: t("واردات القمح زادت من " + compact(c.a) + " طن سنة " + c.y0 + " لـ" + compact(c.b) + " سنة " + c.y1 + " بمعدل " + (c.cagr * 100).toFixed(2) +
            "% سنوياً. الزيادة دي هي اللي بتحدد حجم فاتورة الاستيراد وحساسية الموازنة لسعر القمح العالمي.",
            "Wheat imports rose from " + compact(c.a) + " tons in " + c.y0 + " to " + compact(c.b) + " in " + c.y1 + " at " + (c.cagr * 100).toFixed(2) +
            "% a year. That increase sets the size of the import bill and the budget's sensitivity to world wheat prices.")
    };
  },
  ex: {
    what: ["بيقيس كمية القمح المستوردة كل سنة واتجاهها على عشرين سنة.", "It measures the wheat imported each year and its path over twenty years."],
    ana: ["زي ما تتابع كمية الدقيق اللي بتشتريها من بره كل سنة: الرقم بيقول اعتمادك الخارجي بيكبر ولا بيثبت.",
          "Like tracking the flour you buy from outside each year: the number says whether external dependence is growing or steady."],
    where: ["سلسلة الواردات <code>" + WHEAT_IMP + "</code> من المصدر، مصر.", "The import series <code>" + WHEAT_IMP + "</code> from the source, Egypt."],
    why: ["القمح أكبر بند استيراد غذائي، وأي زيادة سنوية في الكمية بتتحول لضغط على العملة الصعبة.", "Wheat is the largest food import, and any annual increase in volume becomes pressure on hard currency."]
  }
});

ana({
  sec: "trade",
  t: ["الميزان التجاري الزراعي بالوزن", "The agricultural trade balance by weight"],
  s: ["إجمالي الصادرات مقابل إجمالي الواردات لكل المحاصيل المعروضة سنة 2020.", "Total exports against total imports across the crops shown in 2020."],
  inds: ["1.1.1.1", "1.1.6.1", "1.1.7.1"].map(IMPO).filter(Boolean),
  run: function () {
    var y = 2020, ti = 0, te = 0, rows = [];
    CROPS.forEach(function (com) {
      var ic = IMPO(com), ec = EXPO(com);
      var i = ic ? val(ic, "EG", y) : null, e = ec ? val(ec, "EG", y) : null;
      if (i !== null) ti += i;
      if (e !== null) te += e;
      if (i !== null || e !== null) rows.push({ com: com, i: i || 0, e: e || 0 });
    });
    rows.sort(function (a, b) { return b.i - a.i; });
    return {
      html: figs([[t("إجمالي الواردات", "Total imports"), compact(ti), t("طن", "tons"), y + ""],
                  [t("إجمالي الصادرات", "Total exports"), compact(te), t("طن", "tons"), y + ""],
                  [t("الصافي", "Net"), sgn((te - ti) / 1e6, 2), t("مليون طن", "million tons"), ""],
                  [t("نسبة التغطية", "Coverage ratio"), ti ? pct(share(te, ti), 1) : "—", "%", ""]]) +
        tbl([t("المحصول", "Crop"), t("واردات (طن)", "Imports (tons)"), t("صادرات (طن)", "Exports (tons)")],
          rows.slice(0, 8).map(function (r) { return [esc(cnameC(r.com)), fmt(r.i, 0), fmt(r.e, 0)]; })),
      f: "net = Σ exports − Σ imports = " + fmt(te, 0) + " − " + fmt(ti, 0) + " = " + fmt(te - ti, 0) + " tons\n" +
         "coverage = " + fmt(te, 0) + " / " + fmt(ti, 0) + " = " + (ti ? (te / ti * 100).toFixed(1) : "n/a") + "%",
      as: t("الوزن الخام بيخدع: طن قمح وطن فراولة مش نفس القيمة. الميزان بالوزن بيقول حجم التدفق، مش قيمته الاقتصادية.",
            "Raw weight misleads: a ton of wheat and a ton of strawberries are not the same value. A weight balance measures flow, not economic value."),
      cn: t("سنة " + y + " الواردات الزراعية بالوزن " + compact(ti) + " طن والصادرات " + compact(te) + " طن، يعني الصادرات بتغطي " + pct(share(te, ti), 1) +
            " من الواردات بالوزن. الرقم ده مش مقياس للقيمة، لأن الصادرات المصرية في الأساس خضروات وفواكه أغلى للطن.",
            "In " + y + " agricultural imports were " + compact(ti) + " tons and exports " + compact(te) + " tons, so exports covered " + pct(share(te, ti), 1) +
            " of imports by weight. That is not a value measure, because Egyptian exports are mainly vegetables and fruit worth more per ton.")
    };
  },
  ex: {
    what: ["بيجمع كل الواردات وكل الصادرات بالوزن للمحاصيل المعروضة ويطلع الصافي.",
           "It adds up all imports and exports by weight for the crops shown and gives the net."],
    ana: ["زي ما توزن اللي دخل المخزن واللي خرج منه، من غير ما تحسب سعر أي حاجة.", "Like weighing what entered and left a warehouse without pricing any of it."],
    where: ["سلاسل الواردات والصادرات من المصدر، مصر، 2020.", "Import and export series from the source, Egypt, 2020."],
    why: ["الميزان بالوزن بيقول هل البلد بيستورد غذاء أساسي ويصدر فاكهة، وده فرق في القيمة والقدرة على الصمود.",
          "A weight balance shows whether the country imports staple food and exports fruit, a difference in value and resilience."]
  }
});

ana({
  sec: "trade",
  t: ["تركيز الصادرات: على كام محصول مصر معتمدة؟", "Export concentration: how many crops does Egypt rely on?"],
  s: ["مؤشر هيرفندال على حصص الصادرات سنة 2020.", "A Herfindahl index on export shares in 2020."],
  inds: CROPS.map(EXPO).filter(Boolean),
  run: function () {
    var y = 2020, arr = [];
    CROPS.forEach(function (com) {
      var c = EXPO(com); var v = c ? val(c, "EG", y) : null;
      if (v !== null && v > 0) arr.push({ label: cnameC(com), v: v });
    });
    if (arr.length < 3) return { html: note("لا توجد بيانات كافية.") };
    var tot = sum(arr.map(function (a) { return a.v; }));
    var h = hhi(arr.map(function (a) { return a.v / tot; }));
    arr.sort(function (a, b) { return b.v - a.v; });
    return {
      html: figs([[t("عدد المحاصيل المصدَّرة", "Exported crops"), String(arr.length), "", ""],
                  [t("إجمالي الصادرات", "Total exports"), compact(tot), t("طن", "tons"), y + ""],
                  [t("HHI", "HHI"), fmt(h, 3), t("من 1", "of 1"), ""],
                  [t("أكبر مصدّر", "Top exporter"), arr[0].label, "", pct(share(arr[0].v, tot), 1)]]) +
        tbl([t("المحصول", "Crop"), t("الصادرات (طن)", "Exports (tons)"), t("الحصة", "Share")],
          arr.slice(0, 6).map(function (a) { return [esc(a.label), fmt(a.v, 0), pct(share(a.v, tot), 1)]; })),
      f: "HHI = Σ share(i)^2 over " + arr.length + " crops = " + h.toFixed(4) + "\ntop share = " + ((arr[0].v / tot) * 100).toFixed(1) + "%",
      as: t("المؤشر محسوب على المحاصيل اللي المصدر بيعرض صادراتها فقط، ومش على كل الصادرات المصرية. سنة واحدة مش كافية للحكم على استقرار التركيز.",
            "The index covers only crops whose exports the source carries, not all Egyptian exports. One year is not enough to judge how stable the concentration is."),
      cn: t("تركيز الصادرات " + fmt(h, 3) + " وأكبر مصدّر " + arr[0].label + " بـ" + pct(share(arr[0].v, tot), 1) +
            " من الوزن. كل ما الرقم يقرب من 1، كل ما البلد معتمدة على محصول واحد وأكتر عرضة لصدمة سوق واحد.",
            "Export concentration is " + fmt(h, 3) + " with " + arr[0].label + " the largest at " + pct(share(arr[0].v, tot), 1) +
            " of weight. The closer the index is to 1, the more the country depends on one crop and one market shock.")
    };
  },
  ex: {
    what: ["بيقيس هل الصادرات الزراعية موزعة على محاصيل كتير ولا محصورة في واحد أو اتنين.",
           "It measures whether farm exports are spread across many crops or held in one or two."],
    ana: ["زي تاجر عنده بضاعة واحدة: لو السوق وقع، يقع معاه كله.", "Like a trader with one product: if the market falls, everything falls with it."],
    where: ["سلاسل الصادرات من المصدر، مصر، 2020.", "Export series from the source, Egypt, 2020."],
    why: ["التركيز بيعرض البلد لتقلب سوق واحد، والتنويع بيدي استقرار لكنه محتاج مواصفات ولوجستيات مختلفة.", "Concentration exposes the country to one market's swings; diversification brings stability but needs different standards and logistics."]
  }
});

ana({
  sec: "trade",
  t: ["تركيز الواردات: إيه اللي بيوقف البلد لو اتقطع؟", "Import concentration: what would hurt if it stopped?"],
  s: ["مؤشر هيرفندال على حصص الواردات سنة 2020.", "A Herfindahl index on import shares in 2020."],
  inds: CROPS.map(IMPO).filter(Boolean),
  run: function () {
    var y = 2020, arr = [];
    CROPS.forEach(function (com) {
      var c = IMPO(com); var v = c ? val(c, "EG", y) : null;
      if (v !== null && v > 0) arr.push({ label: cnameC(com), v: v });
    });
    if (arr.length < 3) return { html: note("لا توجد بيانات كافية.") };
    var tot = sum(arr.map(function (a) { return a.v; }));
    var h = hhi(arr.map(function (a) { return a.v / tot; }));
    arr.sort(function (a, b) { return b.v - a.v; });
    return {
      html: figs([[t("عدد المحاصيل المستوردة", "Imported crops"), String(arr.length), "", ""],
                  [t("إجمالي الواردات", "Total imports"), compact(tot), t("طن", "tons"), y + ""],
                  [t("HHI", "HHI"), fmt(h, 3), t("من 1", "of 1"), ""],
                  [t("أكبر مستورد", "Top import"), arr[0].label, "", pct(share(arr[0].v, tot), 1)]]) +
        tbl([t("المحصول", "Crop"), t("الواردات (طن)", "Imports (tons)"), t("الحصة", "Share")],
          arr.slice(0, 6).map(function (a) { return [esc(a.label), fmt(a.v, 0), pct(share(a.v, tot), 1)]; })),
      f: "HHI = Σ share(i)^2 over " + arr.length + " crops = " + h.toFixed(4) + "\ntop share = " + ((arr[0].v / tot) * 100).toFixed(1) + "%",
      as: t("المؤشر على المحاصيل اللي المصدر بيعرض وارداتها فقط. الزيوت الخام في سلاسل البذور، مش زيوت مكررة، فالحجم الحقيقي للاستيراد أكبر.",
            "The index covers only crops whose imports the source carries. Oils appear as raw seed series, not refined oil, so the real import volume is larger."),
      cn: t("تركيز الواردات " + fmt(h, 3) + "، وأكبر بند " + arr[0].label + " بـ" + pct(share(arr[0].v, tot), 1) +
            ". التركيز العالي معناه إن أي مشكلة في بند واحد بتوصل للمطبخ بسرعة، والتنويع في المصادر مش في السلع هو الحل العملي.",
            "Import concentration is " + fmt(h, 3) + " with " + arr[0].label + " the largest at " + pct(share(arr[0].v, tot), 1) +
            ". High concentration means a problem in one item reaches the kitchen fast, and diversifying suppliers rather than goods is the practical answer.")
    };
  },
  ex: {
    what: ["بيقيس هل الواردات موزعة على سلع كتير ولا بند واحد بيمثل نص الاستيراد.",
           "It measures whether imports are spread across many goods or one item dominates."],
    ana: ["زي بيت بيعتمد على مصدر واحد للخبز: لو اتأخر، مفيش بديل جاهز.", "Like a household relying on one bread supplier: if it fails, there is no ready substitute."],
    where: ["سلاسل الواردات من المصدر، مصر، 2020.", "Import series from the source, Egypt, 2020."],
    why: ["تركيز الواردات هو مقياس الهشاشة الحقيقية، وأهم من إجمالي الفاتورة.", "Import concentration is the real fragility measure, more important than the total bill."]
  }
});

ana({
  sec: "trade",
  t: ["القمح للفرد: كام كيلو مستورد لكل شخص؟", "Wheat per person: how many imported kilos for each of us?"],
  s: ["الواردات مقسومة على عدد السكان سنة 2020.", "Imports divided by population in 2020."],
  inds: [WHEAT_IMP, POP],
  run: function () {
    var y = 2020;
    var m = val(WHEAT_IMP, "EG", y), p = val(POP, "EG", y);
    if (!m || !p) return { html: note("لا توجد بيانات.") };
    return {
      html: figs([[t("الواردات", "Imports"), compact(m), t("طن", "tons"), y + ""],
                  [t("السكان", "Population"), compact(p), t("نسمة", "people"), y + ""],
                  [t("للفرد", "Per person"), fmt(m / p * 1000, 1), t("كجم", "kg"), y + ""],
                  [t("لكل أسرة من 5", "Per household of 5"), fmt(m / p * 1000 * 5, 1), t("كجم", "kg"), ""]]),
      f: "imported_kg_per_person = " + fmt(m, 0) + " / " + fmt(p, 0) + " × 1000 = " + (m / p * 1000).toFixed(1) + " kg",
      as: t("القسمة بتفترض إن كل السكان بيستهلكوا بنفس المعدل، وده مش صحيح: الاستهلاك بيتوزع حسب الدخل والعمر. الرقم للتوضيح مش للتخطيط.",
            "The division assumes everyone consumes at the same rate, which is not true: consumption varies with income and age. The figure illustrates scale, it is not a planning number."),
      cn: t("كل شخص في مصر بيمثل " + fmt(m / p * 1000, 1) + " كجم قمح مستورد في السنة، وأسرة من خمسة " + fmt(m / p * 1000 * 5, 1) +
            " كجم. الرقم ده بيسهل تخيل حجم الاعتماد الخارجي، لكنه مش توزيع حقيقي.",
            "Each person in Egypt accounts for " + fmt(m / p * 1000, 1) + " kg of imported wheat a year, and a household of five " + fmt(m / p * 1000 * 5, 1) +
            " kg. That makes the scale of external dependence easy to picture, but it is not a real distribution.")
    };
  },
  ex: {
    what: ["بيقسم القمح المستورد على عدد السكان ويطلع كيلوجرامات للفرد في السنة.",
           "It divides imported wheat by population to give kilograms per person per year."],
    ana: ["زي ما تقسم فاتورة السوق على عدد أفراد البيت عشان تحس بالحجم.", "Like dividing a grocery bill among household members to feel the size."],
    where: ["سلسلة الواردات <code>" + WHEAT_IMP + "</code> وسلسلة السكان <code>" + POP + "</code>، مصر، 2020.", "The import series <code>" + WHEAT_IMP + "</code> and the population series <code>" + POP + "</code>, Egypt, 2020."],
    why: ["بيحول رقم كبير مجرد لرقم ليه معنى في البيت، وده بيساعد في شرح سياسة القمح لأي حد.", "It turns an abstract large number into one that means something at home, which helps explain wheat policy to anyone."]
  }
});

ana({
  sec: "trade",
  t: ["البرتقال: حصة التصدير من الإنتاج", "Oranges: the export share of output"],
  s: ["الصادرات كنسبة من الإنتاج، سنة بسنة.", "Exports as a share of output, year by year."],
  inds: [EXPO("1.1.7.1"), P("1.1.7.1")].filter(Boolean),
  run: function () {
    var rows = [];
    years(P("1.1.7.1"), "EG").forEach(function (y) {
      var p = val(P("1.1.7.1"), "EG", y), e = val(EXPO("1.1.7.1"), "EG", y);
      if (p === null || e === null || p <= 0) return;
      rows.push([y, (e / p) * 100]);
    });
    if (!rows.length) return { html: note("لا توجد بيانات.") };
    var f = rows[0], l = rows[rows.length - 1];
    return {
      html: svgLine([{ label: t("حصة التصدير", "Export share"), color: COLORS[2], pts: rows }], { y0: f[0], y1: l[0], dec: 1, aria: t("حصة التصدير", "Export share") }) +
        figs([[t("سنة " + f[0], f[0] + ""), pct(f[1], 1), "%", ""],
              [t("سنة " + l[0], l[0] + ""), pct(l[1], 1), "%", ""],
              [t("التغير", "Change"), sgn(l[1] - f[1], 1), t("نقطة", "points"), ""]]),
      f: "export_share(y) = exports(y) / production(y) × 100\n" + l[0] + ": = " + l[1].toFixed(1) + "%",
      as: t("الحصة محسوبة على الإنتاج الطازج، ومش بتفرق بين برتقال طازج ومصنّع. سنة الإنتاج وسنة التصدير ممكن تختلفا قليلاً حسب موسم الحصاد.",
            "The share uses fresh output and does not separate fresh from processed oranges. Production and export years can differ slightly with the harvest season."),
      cn: t("حصة تصدير البرتقال " + pct(l[1], 1) + " سنة " + l[0] + " مقابل " + pct(f[1], 1) + " سنة " + f[0] +
            ". الرقم ده بيقول إن البرتقال بقى محصول تصديري بدرجة كبيرة، وده بيخلي سعره المحلي مرتبط بالسوق الأوروبي.",
            "The orange export share was " + pct(l[1], 1) + " in " + l[0] + " against " + pct(f[1], 1) + " in " + f[0] +
            ". That shows oranges have become a largely export crop, tying the local price to the European market.")
    };
  },
  ex: {
    what: ["بيقيس نسبة البرتقال المصدَّر من إجمالي إنتاجه كل سنة.", "It measures the share of oranges exported out of total output each year."],
    ana: ["زي بستان بيبيع نص محصوله للسوق الخارجي: سعره المحلي بقى مربوط بسعر بره.", "Like an orchard selling half its crop abroad: its local price is now tied to the foreign one."],
    where: ["سلسلتا الإنتاج والصادرات من المصدر، مصر.", "The production and export series from the source, Egypt."],
    why: ["كل ما الحصة تزيد، كل ما أي تغير في السوق الخارجي بيوصل أسرع لسعر البرتقال في مصر.", "The higher the share, the faster a change abroad reaches orange prices in Egypt."]
  }
});
