/* ============================================================================
   Analyses, section B: yield, food gap and self-sufficiency.
   ========================================================================== */
sec("gap", "الإنتاجية والفجوة الغذائية", "Yield and the food gap");

ana({
  sec: "gap",
  t: ["الاكتفاء الذاتي من القمح: الإنتاج مقابل الاستهلاك الغذائي", "Wheat self-sufficiency: output against food use"],
  s: ["نسبة الإنتاج المحلي إلى الاستهلاك الغذائي المسجل، سنة بسنة.", "Domestic output as a share of recorded food use, year by year."],
  inds: [WHEAT, WHEAT_FOOD],
  run: function () {
    var rows = [], ratios = [];
    years(WHEAT, "EG").forEach(function (y) {
      var p = val(WHEAT, "EG", y), f = val(WHEAT_FOOD, "EG", y);
      if (p === null || f === null) return;
      var r = (p / f) * 100;
      ratios.push({ y: y, r: r, p: p, f: f });
    });
    if (!ratios.length) return { html: note("لا توجد بيانات.") };
    var first = ratios[0], last = ratios[ratios.length - 1];
    var pts = ratios.map(function (x) { return [x.y, x.r]; });
    return {
      html: svgLine([{ label: t("نسبة الاكتفاء", "Self-sufficiency"), color: COLORS[0], pts: pts }], { y0: first.y, y1: last.y, dec: 1, aria: t("الاكتفاء الذاتي", "Self-sufficiency") }) +
        figs([[t("سنة " + first.y, first.y + ""), pct(first.r, 1), "%", ""],
              [t("سنة " + last.y, last.y + ""), pct(last.r, 1), "%", ""],
              [t("التغير", "Change"), sgn(last.r - first.r, 1), t("نقطة مئوية", "points"), ""]]),
      f: "self_sufficiency(y) = production(y) / food_use(y) × 100\n" +
         first.y + ": " + fmt(first.p, 0) + " / " + fmt(first.f, 0) + " = " + first.r.toFixed(1) + "%\n" +
         last.y + ": " + fmt(last.p, 0) + " / " + fmt(last.f, 0) + " = " + last.r.toFixed(1) + "%",
      as: t("المقام هو الاستهلاك الغذائي المسجل فقط، ومش بيشمل التقاوي والأعلاف والفاقد والتصنيع. فالرقم ده أعلى من الاكتفاء الحقيقي، ومش بديل عن ميزان القمح الكامل.",
            "The denominator is recorded food use only, excluding seed, feed, losses and processing. The ratio therefore overstates true self-sufficiency and is not a substitute for a full wheat balance."),
      cn: t("نسبة الإنتاج إلى الاستهلاك الغذائي اتغيرت من " + pct(first.r, 1) + " سنة " + first.y + " لـ" + pct(last.r, 1) + " سنة " + last.y +
            "، أي " + sgn(last.r - first.r, 1) + " نقطة. الرقم أقل من 100% في كل السنين تقريباً، وده معناه إن الاستيراد جزء دائم من المعادلة مش استثناء.",
            "Output against food use moved from " + pct(first.r, 1) + " in " + first.y + " to " + pct(last.r, 1) + " in " + last.y +
            ", a change of " + sgn(last.r - first.r, 1) + " points. It stays below 100% in almost every year, which means imports are a permanent part of the equation, not an exception.")
    };
  },
  ex: {
    what: ["بيقسم إنتاج القمح المحلي على الاستهلاك الغذائي المسجل منه، ويقول الناتج كنسبة مئوية.",
           "It divides domestic wheat output by recorded wheat food use and gives the result as a percentage."],
    ana: ["زي أسرة بتزرع جزء من أكلها: لو محصولها 80% من احتياجها، لازم تشتري 20% من بره كل شهر.",
          "Like a household growing part of its food: if the harvest covers 80% of need, it must buy the other 20% every month."],
    where: ["سلسلة الإنتاج <code>" + WHEAT + "</code> وسلسلة الاستهلاك الغذائي <code>" + WHEAT_FOOD + "</code>، مصر.",
            "The production series <code>" + WHEAT + "</code> and the food-use series <code>" + WHEAT_FOOD + "</code>, Egypt."],
    why: ["النسبة دي هي الرقم اللي بيتقال عنه «الاكتفاء الذاتي»، وأي زيادة في الاستيراد بتتقال كنقص في الرقم ده، فمهم تعرف إيه اللي داخل في الحساب.",
          "This is the number called self-sufficiency, and any rise in imports is reported as a fall in it, so it matters to know what goes into the calculation."]
  }
});

ana({
  sec: "gap",
  t: ["الاعتماد على الاستيراد في القمح: الحصة من المتاح", "Wheat import dependence: the share of what is available"],
  s: ["الواردات كنسبة من (الإنتاج + الواردات) سنة بسنة.", "Imports as a share of production plus imports, year by year."],
  inds: [WHEAT, WHEAT_IMP],
  run: function () {
    var rows = [];
    years(WHEAT_IMP, "EG").forEach(function (y) {
      var p = val(WHEAT, "EG", y), m = val(WHEAT_IMP, "EG", y);
      if (p === null || m === null) return;
      rows.push({ y: y, s: (m / (p + m)) * 100, p: p, m: m });
    });
    if (!rows.length) return { html: note("لا توجد بيانات.") };
    var pts = rows.map(function (r) { return [r.y, r.s]; });
    var first = rows[0], last = rows[rows.length - 1];
    var mx = rows.reduce(function (a, b) { return b.s > a.s ? b : a; });
    return {
      html: svgLine([{ label: t("حصة الواردات", "Import share"), color: COLORS[1], pts: pts }], { y0: first.y, y1: last.y, dec: 1, aria: t("حصة الواردات", "Import share") }) +
        figs([[t("أول سنة", "First year"), pct(first.s, 1), "%", first.y + ""],
              [t("آخر سنة", "Last year"), pct(last.s, 1), "%", last.y + ""],
              [t("أعلى سنة", "Highest year"), pct(mx.s, 1), "%", mx.y + ""]]),
      f: "import_share(y) = imports(y) / (production(y) + imports(y)) × 100\n" +
         last.y + ": " + fmt(last.m, 0) + " / (" + fmt(last.p, 0) + " + " + fmt(last.m, 0) + ") = " + last.s.toFixed(1) + "%",
      as: t("المتاح هنا = الإنتاج + الواردات فقط، من غير المخزون في أول السنة. لو المخزون كبير، الحصة الحقيقية أقل، ولو المخزون اتسحب، الحصة الحقيقية أعلى.",
            "Available here is production plus imports only, with no opening stocks. Large stocks would lower the true share, and drawing stocks down would raise it."),
      cn: t("حصة الواردات من القمح المتاح بين " + pct(Math.min.apply(null, rows.map(function (r) { return r.s; })), 1) + " و" + pct(mx.s, 1) +
            " على مدى " + rows.length + " سنة، ووصلت " + pct(last.s, 1) + " سنة " + last.y + ". ده يعني إن أي اضطراب في الاستيراد بيوصل لنصيب الفرد من الخبز بشكل مباشر.",
            "The import share of available wheat ranged from " + pct(Math.min.apply(null, rows.map(function (r) { return r.s; })), 1) + " to " + pct(mx.s, 1) +
            " across " + rows.length + " years and stood at " + pct(last.s, 1) + " in " + last.y + ". Any import disruption therefore reaches each person's bread directly.")
    };
  },
  ex: {
    what: ["بيقيس نسبة القمح المستورد من إجمالي القمح المتاح في السنة، مش من الاستهلاك.",
           "It measures imported wheat as a share of all wheat available in the year, not of consumption."],
    ana: ["زي بيت بيشتري 40% من أكل الشهر من بره: النسبة بتقول قد إيه البيت مربوط بالسوق الخارجي.",
          "Like a household buying 40% of the month's food outside: the share says how tightly it is tied to the outside market."],
    where: ["سلسلة الإنتاج وسلسلة الواردات من المصدر، مصر.", "Production and import series from the source, Egypt."],
    why: ["القمح هو أكبر بند استيراد غذائي في مصر، فالنسبة دي بتقيس تعرض البلد لسعر الدولار والسوق العالمي.",
          "Wheat is Egypt's largest food import, so this share measures exposure to the dollar and world markets."]
  }
});

ana({
  sec: "gap",
  t: ["الأرض مقابل السكان: هل المساحة الزراعية بتكبر مع الناس؟", "Land against people: is farm area growing with the population?"],
  s: ["نمو المساحة الزراعية مقارنة بنمو السكان، ونصيب الفرد من الأرض.", "Growth of agricultural area against population growth, and land per person."],
  inds: [AGRAREA, POP],
  run: function () {
    var ca = chg(AGRAREA, "EG", 2000, 9999), cp = chg(POP, "EG", 2000, 9999);
    if (!ca.ok || !cp.ok) return { html: note("لا توجد بيانات كافية.") };
    var y = Math.min(ca.y1, cp.y1);
    var a = val(AGRAREA, "EG", y), p = val(POP, "EG", y);
    var a0 = val(AGRAREA, "EG", ca.y0), p0 = val(POP, "EG", ca.y0);
    return {
      html: figs([
        [t("نمو المساحة الزراعية", "Farm area growth"), sgn(ca.cagr * 100, 2), "% " + t("سنوياً", "a year"), ca.y0 + "–" + ca.y1],
        [t("نمو السكان", "Population growth"), sgn(cp.cagr * 100, 2), "% " + t("سنوياً", "a year"), cp.y0 + "–" + cp.y1],
        [t("أرض للفرد " + ca.y0, "Land per person " + ca.y0), fmt(a0 / p0, 3), t("هكتار", "ha"), ""],
        [t("أرض للفرد " + y, "Land per person " + y), fmt(a / p, 3), t("هكتار", "ha"), ""]
      ]),
      f: "land_per_person(y) = agricultural_area(y) / population(y)\n" +
         ca.y0 + ": " + fmt(a0, 0) + " / " + fmt(p0, 0) + " = " + (a0 / p0).toFixed(3) + " ha\n" +
         y + ": " + fmt(a, 0) + " / " + fmt(p, 0) + " = " + (a / p).toFixed(3) + " ha",
      as: t("المساحة الزراعية هنا هي الأرض المخصصة للزراعة كما يعرّفها المصدر، ومش المساحة المزروعة فعلاً في السنة. الأرقام تقديرات وطنية، مش مسحاً لكل حقل.",
            "Agricultural area here is land designated for farming as the source defines it, not the area actually cropped that year. The figures are national estimates, not a survey of every field."),
      cn: t("المساحة الزراعية بتزيد بمعدل " + (ca.cagr * 100).toFixed(2) + "% سنوياً والسكان بـ" + (cp.cagr * 100).toFixed(2) +
            "%، فنصيب الفرد من الأرض نزل من " + fmt(a0 / p0, 3) + " لهكتار " + fmt(a / p, 3) + " هكتار. النتيجة إن أي زيادة في الغذاء لازم تيجي من الإنتاجية مش من الأرض.",
            "Farm area grows " + (ca.cagr * 100).toFixed(2) + "% a year while population grows " + (cp.cagr * 100).toFixed(2) +
            "%, so land per person fell from " + fmt(a0 / p0, 3) + " to " + fmt(a / p, 3) + " hectares. Any extra food must therefore come from productivity, not from land.")
    };
  },
  ex: {
    what: ["بيقارن سرعة زيادة الأرض الزراعية بسرعة زيادة السكان، ويحسب نصيب الفرد من الأرض في سنتين.",
           "It compares how fast farm area grows with how fast the population grows and computes land per person in two years."],
    ana: ["زي ما تقسم أرض البيت على عدد ساكنينه: كل ما يزيدوا، كل واحد ياخد أقل.",
          "Like dividing a house's land among its residents: the more people, the less each one gets."],
    where: ["سلسلة المساحة الزراعية <code>" + AGRAREA + "</code> وسلسلة السكان <code>" + POP + "</code>، مصر.",
            "The agricultural-area series <code>" + AGRAREA + "</code> and the population series <code>" + POP + "</code>, Egypt."],
    why: ["نصيب الفرد من الأرض هو السقف الطبيعي لأي خطة غذائية، ولو بينخفض، الإنتاجية هي الباب الوحيد.",
          "Land per person is the natural ceiling on any food plan, and if it falls, productivity is the only door left."]
  }
});

ana({
  sec: "gap",
  t: ["الإنتاجية المحسوبة: أي محصول بيدي أكتر لكل هكتار؟", "Computed yield: which crop gives more per hectare?"],
  s: ["إنتاج كل محصول مقسوماً على مساحته المحصودة سنة 2020.", "Each crop's output divided by its harvested area in 2020."],
  inds: CROPS.slice(0, 12).map(HA).filter(Boolean),
  run: function () {
    var y = 2020, arr = [];
    CROPS.forEach(function (com) {
      var pc = P(com), hc = HA(com);
      if (!pc || !hc) return;
      var p = val(pc, "EG", y), h = val(hc, "EG", y);
      if (p === null || h === null || h <= 0) return;
      arr.push({ label: cshort(pc), v: p / h, y: y, color: COLORS[arr.length % COLORS.length] });
    });
    arr.sort(function (a, b) { return b.v - a.v; });
    if (!arr.length) return { html: note("لا توجد بيانات.") };
    return {
      html: svgBars(arr, { dec: 0, aria: t("الإنتاجية", "Yield") }) +
        cap(t("الأرقام بالكيلوجرام لكل هكتار محصود، سنة " + y + ". المحاصيل اللي وزنها فيه مية عالية زي الطماطم والخضروات بتطلع أعلى بكتير من الحبوب، فالرقم بيقيس الوزن مش القيمة الغذائية ولا الربح.")),
      f: "yield(crop) = production(crop, " + y + ") / harvested_area(crop, " + y + ")\nhighest: " + arr[0].label + " = " + fmt(arr[0].v, 0) + " kg/ha\nlowest: " + arr[arr.length - 1].label + " = " + fmt(arr[arr.length - 1].v, 0) + " kg/ha",
      as: t("الإنتاجية محسوبة من المصدر ومش منشورة لكل المحاصيل، والقسمة بتفترض إن كل الإنتاج جه من المساحة المحصودة في نفس السنة. الوزن الخام مش قابل للمقارنة الغذائية بين محصول فيه مية 90% ومحصول حبوب.",
            "Yield is computed from the source and is not published for every crop; the division assumes all output came from that year's harvested area. Raw weight is not nutritionally comparable between a crop that is 90% water and a grain."),
      cn: t("أعلى إنتاجية محسوبة سنة " + y + " كانت " + arr[0].label + " بـ" + fmt(arr[0].v, 0) + " كجم/هكتار، وأقلها " + arr[arr.length - 1].label +
            " بـ" + fmt(arr[arr.length - 1].v, 0) + ". الفرق بينهم بيعكس طبيعة المحصول أكتر من كفاءة الفلاح، فماتستخدمش الرقم ده لترتيب المحاصيل اقتصادياً.",
            "The highest computed yield in " + y + " was " + arr[0].label + " at " + fmt(arr[0].v, 0) + " kg/ha and the lowest " + arr[arr.length - 1].label +
            " at " + fmt(arr[arr.length - 1].v, 0) + ". The gap reflects the nature of the crop more than the farmer's skill, so do not use it to rank crops economically.")
    };
  },
  ex: {
    what: ["بيقسم إنتاج كل محصول على مساحته المحصودة ويقارن الناتج بين المحاصيل.",
           "It divides each crop's output by its harvested area and compares the results across crops."],
    ana: ["زي ما تحسب كام كيلو طلع من كل هكتار لكل محصول، عشان تعرف أي محصول بيستغل الأرض أكتر بالوزن.",
          "Like computing kilos per hectare for each crop to see which one uses land most heavily by weight."],
    where: ["سلاسل الإنتاج والمساحة المحصودة من المصدر، مصر، 2020.", "Production and harvested-area series from the source, Egypt, 2020."],
    why: ["في بلد محدود الأرض، الإنتاجية بالوزن بتقول أي محصول بيستحق الأرض، لكن القرار الحقيقي محتاج سعر وتكلفة مش موجودين في المصدر.",
          "In a land-limited country, yield by weight says which crop deserves the land, but the real decision needs prices and costs the source does not carry."]
  }
});

ana({
  sec: "gap",
  t: ["فجوة البقول: الفاصوليا بين الإنتاج والاستيراد", "The pulses gap: beans between output and imports"],
  s: ["إنتاج الفاصوليا الجافة مقابل وارداتها سنة بسنة.", "Dry bean output against imports, year by year."],
  inds: [P("1.1.4.1"), IMPO("1.1.4.1")].filter(Boolean),
  run: function () {
    var rows = [];
    years(P("1.1.4.1"), "EG").forEach(function (y) {
      var p = val(P("1.1.4.1"), "EG", y), m = IMPO("1.1.4.1") ? val(IMPO("1.1.4.1"), "EG", y) : null;
      if (p === null || m === null) return;
      rows.push({ y: y, p: p, m: m, s: (m / (p + m)) * 100 });
    });
    if (!rows.length) return { html: note("لا توجد بيانات.") };
    var last = rows[rows.length - 1], first = rows[0];
    var lines = [
      { label: t("الإنتاج", "Output"), color: COLORS[0], pts: rows.map(function (r) { return [r.y, r.p]; }) },
      { label: t("الواردات", "Imports"), color: COLORS[2], pts: rows.map(function (r) { return [r.y, r.m]; }) }
    ];
    return {
      html: legend(lines) + svgLine(lines, { y0: first.y, y1: last.y, dec: 0, aria: t("الفاصوليا", "Beans") }) +
        figs([[t("إنتاج " + last.y, "Output " + last.y), compact(last.p), t("طن", "tons"), ""],
              [t("واردات " + last.y, "Imports " + last.y), compact(last.m), t("طن", "tons"), ""],
              [t("حصة الواردات", "Import share"), pct(last.s, 1), "%", last.y + ""]]),
      f: "import_share(" + last.y + ") = " + fmt(last.m, 0) + " / (" + fmt(last.p, 0) + " + " + fmt(last.m, 0) + ") = " + last.s.toFixed(1) + "%",
      as: t("الفاصوليا الجافة بند غذائي مهم، لكن المصدر ما بيفصلش بين أنواع البقول المستوردة، فالرقم للفاصوليا كما يصنفها المصدر فقط.",
            "Dry beans are an important food item, but the source does not separate imported pulse types, so the figure covers beans as the source classifies them."),
      cn: t("في " + last.y + " كانت واردات الفاصوليا " + pct(last.s, 1) + " من المتاح، مقابل إنتاج محلي " + compact(last.p) + " طن. الفجوة دي بتتكرر في كل سنة تقريباً، فالفاصوليا بند استيراد ثابت مش موسمي.",
            "In " + last.y + " bean imports were " + pct(last.s, 1) + " of what was available against domestic output of " + compact(last.p) +
            " tons. The gap recurs in almost every year, making beans a standing import item rather than a seasonal one.")
    };
  },
  ex: {
    what: ["بيقارن إنتاج الفاصوليا الجافة في مصر بوارداتها، ويحسب نسبة الاستيراد من المتاح.",
           "It compares Egypt's dry bean output with imports and computes the import share of what is available."],
    ana: ["زي حد بيزرع فاصوليا في الحوش ويشتري ضعفها من السوق: الإنتاج موجود لكن مش كافي.",
          "Like someone growing beans in the yard and buying twice as much at the market: there is output, but not enough."],
    where: ["سلاسل الفاصوليا من المصدر: الإنتاج والواردات، مصر.", "Bean series from the source: production and imports, Egypt."],
    why: ["البقول أرخص بروتين نباتي، فالاعتماد على استيرادها بيأثر في غذاء الأسر الفقيرة أول ما يتأثر.",
          "Pulses are the cheapest plant protein, so import dependence hits poorer households first."]
  }
});

ana({
  sec: "gap",
  t: ["الاستهلاك الغذائي للقمح للفرد", "Wheat food use per person"],
  s: ["الاستهلاك الغذائي المسجل من القمح مقسوماً على عدد السكان، سنة بسنة.", "Recorded wheat food use divided by population, year by year."],
  inds: [WHEAT_FOOD, POP],
  run: function () {
    var rows = [];
    years(WHEAT_FOOD, "EG").forEach(function (y) {
      var f = val(WHEAT_FOOD, "EG", y), p = val(POP, "EG", y);
      if (f === null || p === null) return;
      rows.push([y, (f / p) * 1000]);
    });
    if (!rows.length) return { html: note("لا توجد بيانات.") };
    var f0 = rows[0], fl = rows[rows.length - 1];
    return {
      html: svgLine([{ label: t("كجم للفرد", "kg per person"), color: COLORS[0], pts: rows }], { y0: f0[0], y1: fl[0], dec: 0, aria: t("استهلاك الفرد", "Per person") }) +
        figs([[t("سنة " + f0[0], f0[0] + ""), fmt(f0[1], 0), t("كجم/فرد", "kg/person"), ""],
              [t("سنة " + fl[0], fl[0] + ""), fmt(fl[1], 0), t("كجم/فرد", "kg/person"), ""],
              [t("التغير", "Change"), sgn(fl[1] - f0[1], 0), t("كجم", "kg"), ""]]),
      f: "kg_per_person(y) = food_use(y) / population(y) × 1000\n" +
         fl[0] + ": " + fmt(val(WHEAT_FOOD, "EG", fl[0]), 0) + " / " + fmt(val(POP, "EG", fl[0]), 0) + " × 1000 = " + fmt(fl[1], 0) + " kg",
      as: t("الاستهلاك الغذائي هنا تقدير من موازين الأغذية، ومش بيشمل الفاقد في البيت ولا الأكل بره البيت، ولا بيقيس الاستهلاك الحقيقي لكل شخص.",
            "Food use here is a food-balance estimate. It excludes household waste and food eaten outside the home, and it is not a measurement of what any one person eats."),
      cn: t("نصيب الفرد من القمح الغذائي " + fmt(fl[1], 0) + " كجم سنة " + fl[0] + "، مقابل " + fmt(f0[1], 0) + " كجم سنة " + f0[0] +
            ". الرقم عالي عالمياً لأن الخبز المدعم أساسي في مصر، وده بيفسر الضغط السياسي على أي تغير في سعر القمح.",
            "Wheat food use per person was " + fmt(fl[1], 0) + " kg in " + fl[0] + " against " + fmt(f0[1], 0) + " kg in " + f0[0] +
            ". That is high internationally because subsidised bread is central in Egypt, which explains the political weight of any change in wheat prices.")
    };
  },
  ex: {
    what: ["بيقسم كمية القمح المستخدمة كغذاء على عدد السكان، ويحولها لكيلوجرامات للفرد في السنة.",
           "It divides wheat used as food by population and converts it to kilograms per person per year."],
    ana: ["زي ما تقسم كمية الدقيق اللي دخلت البيت على عدد أفراده عشان تعرف نصيب كل واحد.",
          "Like dividing the flour that entered a home by its residents to get each person's share."],
    where: ["سلسلة الاستهلاك الغذائي <code>" + WHEAT_FOOD + "</code> وسلسلة السكان <code>" + POP + "</code>، مصر.",
            "The food-use series <code>" + WHEAT_FOOD + "</code> and the population series <code>" + POP + "</code>, Egypt."],
    why: ["الاستهلاك للفرد هو اللي بيحدد كمية الواردات المطلوبة لما السكان يزيدوا، حتى لو نصيب الفرد ثابت.",
          "Per-person use sets how much import is needed as the population grows, even when the share per person is flat."]
  }
});

ana({
  sec: "gap",
  t: ["القمح: هل الإنتاج بيتحرك مع المساحة؟", "Wheat: does output move with area?"],
  s: ["معامل ارتباط بين المساحة المزروعة والإنتاج على مدى كل السنين.", "A correlation between sown area and output across all years."],
  inds: [WHEAT, WHEAT_AREA],
  run: function () {
    var pairs = [];
    years(WHEAT, "EG").forEach(function (y) {
      var p = val(WHEAT, "EG", y), a = val(WHEAT_AREA, "EG", y);
      if (p !== null && a !== null) pairs.push([a, p]);
    });
    var r = pearson(pairs);
    if (r === null) return { html: note("لا توجد بيانات كافية.") };
    var mean = function (i) { return sum(pairs.map(function (p) { return p[i]; })) / pairs.length; };
    return {
      html: figs([[t("عدد السنوات", "Years"), String(pairs.length), "", ""],
                  [t("معامل الارتباط", "Correlation"), fmt(r, 3), "", ""],
                  [t("متوسط المساحة", "Mean area"), compact(mean(0)), t("هكتار", "ha"), ""],
                  [t("متوسط الإنتاج", "Mean output"), compact(mean(1)), t("طن", "tons"), ""]]),
      f: "r = Σ(x−x̄)(y−ȳ) / √(Σ(x−x̄)² · Σ(y−ȳ)²)\n" +
         "n = " + pairs.length + "   r = " + r.toFixed(3) + "   r² = " + (r * r).toFixed(3),
      as: t("الارتباط بيقيس التزامن مش السبب. r² معناه إن " + ((r * r) * 100).toFixed(0) + "% من تغير الإنتاج بيشرحه تغير المساحة خطياً، والباقي إنتاجية وطقس وعوامل تانية.",
            "Correlation measures co-movement, not cause. An r² of " + ((r * r) * 100).toFixed(0) + "% means that share of output variation is explained linearly by area, and the rest is yield, weather and other factors."),
      cn: t("الارتباط بين المساحة والإنتاج " + fmt(r, 3) + " على " + pairs.length + " سنة. " +
            (r > 0.7 ? "الارتباط قوي، يعني الإنتاج بيتحرك أساساً مع المساحة، وتوسع المساحة هو الرافعة الرئيسية." :
             r > 0.3 ? "الارتباط متوسط، يعني المساحة بتشرح جزءاً من التغير ومش كله." :
             "الارتباط ضعيف، يعني الإنتاج بيتحرك مع حاجة تانية غير المساحة، زي الإنتاجية أو الطقس."),
            "The correlation between area and output is " + fmt(r, 3) + " over " + pairs.length + " years. " +
            (r > 0.7 ? "It is strong, so output moves mainly with area and expanding area is the main lever." :
             r > 0.3 ? "It is moderate, so area explains part of the variation, not all of it." :
             "It is weak, so output moves with something other than area, such as yield or weather."))
    };
  },
  ex: {
    what: ["بيحسب معامل ارتباط رقمي بين المساحة المزروعة بالقمح وإنتاجه، عشان يشوف هل بيتحركوا مع بعض.",
           "It computes a numeric correlation between wheat sown area and output to see whether they move together."],
    ana: ["زي ما تلاحظ إن كل ما تزرع مساحة أكبر تلم أكتر: الارتباط بيحول الملاحظة دي لرقم من -1 لـ+1.",
          "Like noticing that a bigger planted area brings a bigger harvest: correlation turns that observation into a number from −1 to +1."],
    where: ["سلسلة الإنتاج وسلسلة المساحة المزروعة من المصدر، مصر، كل السنوات المتاحة.",
            "The production and sown-area series from the source, Egypt, all available years."],
    why: ["لو الإنتاج بيتبع المساحة، فسياسة الأرض والمياه هي سياسة القمح. لو بيتبع الإنتاجية، فالبحث والإرشاد هما الأهم.",
          "If output follows area, land and water policy is wheat policy. If it follows yield, research and extension matter more."]
  }
});

ana({
  sec: "gap",
  t: ["السكر: الإنتاج المحلي مقابل الواردات", "Sugar: domestic output against imports"],
  s: ["واردات السكر مقارنة بإنتاج القصب والبنجر سنة 2020.", "Sugar imports against cane and beet output in 2020."],
  inds: [IMPO("1.1.3.1"), IMPO("1.1.3.2"), P("1.1.3.1"), P("1.1.3.2")].filter(Boolean),
  run: function () {
    var y = 2020;
    var cane = val(P("1.1.3.1"), "EG", y), beet = val(P("1.1.3.2"), "EG", y);
    var ic = IMPO("1.1.3.1") ? val(IMPO("1.1.3.1"), "EG", y) : null;
    var ib = IMPO("1.1.3.2") ? val(IMPO("1.1.3.2"), "EG", y) : null;
    var tot = (cane || 0) + (beet || 0), imp = (ic || 0) + (ib || 0);
    return {
      html: figs([[t("إنتاج القصب والبنجر", "Cane and beet output"), compact(tot), t("طن", "tons"), y + ""],
                  [t("واردات القصب", "Cane imports"), ic !== null ? compact(ic) : "—", t("طن", "tons"), y + ""],
                  [t("واردات البنجر", "Beet imports"), ib !== null ? compact(ib) : "—", t("طن", "tons"), y + ""],
                  [t("الواردات إلى الإنتاج", "Imports to output"), tot ? pct(share(imp, tot), 1) : "—", "%", ""]]),
      f: "imports_to_output = (" + fmt(ic || 0, 0) + " + " + fmt(ib || 0, 0) + ") / (" + fmt(cane || 0, 0) + " + " + fmt(beet || 0, 0) + ") = " +
         (tot ? ((imp / tot) * 100).toFixed(1) : "n/a") + "%",
      as: t("واردات القصب والبنجر مش هي واردات السكر: السكر المستورد بيدخل كسكر مكرر وغالباً مش مسجل في هذه السلاسل. فالرقم بيقيس واردات المادة الخام فقط.",
            "Cane and beet imports are not sugar imports: imported sugar arrives refined and is mostly not recorded in these series. The figure measures raw-crop imports only."),
      cn: t("سنة " + y + " واردات القصب والبنجر كانت " + pct(share(imp, tot), 1) + " من إنتاج المحصولين. الرقم ده مايقيسش واردات السكر نفسها، فماتستخدمهوش كدليل على اكتفاء سكري.",
            "In " + y + " cane and beet imports were " + pct(share(imp, tot), 1) + " of the two crops' output. That does not measure sugar imports themselves, so do not read it as sugar self-sufficiency.")
    };
  },
  ex: {
    what: ["بيقارن واردات محصولي السكر الخام بإنتاجهما، ويوضح إن ده مش مقياس لواردات السكر المكرر.",
           "It compares raw sugar-crop imports with their output and states that this is not a measure of refined sugar imports."],
    ana: ["زي ما تقارن واردات قصب بواردات سكر في كيس: الاتنين مش نفس البند.",
          "Like comparing imports of cane with imports of bagged sugar: they are not the same item."],
    where: ["سلاسل القصب والبنجر من المصدر: الإنتاج والواردات، مصر، 2020.", "Cane and beet series from the source: production and imports, Egypt, 2020."],
    why: ["التمييز ده مهم لأن السكر بند استيراد كبير، والخلط بينه وبين المادة الخام بيوصل لاستنتاج غلط.",
          "The distinction matters because sugar is a large import item, and mixing it with the raw crop leads to a wrong conclusion."]
  }
});

ana({
  sec: "gap",
  t: ["إنتاج الحبوب مقابل نمو السكان", "Cereal output against population growth"],
  s: ["معدل نمو إنتاج الحبوب الخمسة مقابل معدل نمو السكان، ونصيب الفرد.", "Growth of the five cereals against population growth, and output per person."],
  inds: CEREALS.map(P).filter(Boolean).concat([POP]),
  run: function () {
    var y0 = 2000, y1 = 2020;
    var c0 = sumCom(CEREALS, P, "EG", y0), c1 = sumCom(CEREALS, P, "EG", y1);
    var p0 = val(POP, "EG", y0), p1 = val(POP, "EG", y1);
    if (c0 === null || c1 === null || !p0 || !p1) return { html: note("لا توجد بيانات.") };
    var n = y1 - y0;
    var cg = Math.pow(c1 / c0, 1 / n) - 1, pg = Math.pow(p1 / p0, 1 / n) - 1;
    return {
      html: figs([[t("إنتاج الحبوب " + y0, "Cereal output " + y0), compact(c0), t("طن", "tons"), ""],
                  [t("إنتاج الحبوب " + y1, "Cereal output " + y1), compact(c1), t("طن", "tons"), ""],
                  [t("نمو الإنتاج", "Output growth"), sgn(cg * 100, 2), "% " + t("سنوياً", "a year"), ""],
                  [t("نمو السكان", "Population growth"), sgn(pg * 100, 2), "% " + t("سنوياً", "a year"), ""],
                  [t("نصيب الفرد " + y0, "Per person " + y0), fmt(c0 / p0 * 1000, 0), t("كجم", "kg"), ""],
                  [t("نصيب الفرد " + y1, "Per person " + y1), fmt(c1 / p1 * 1000, 0), t("كجم", "kg"), ""]]),
      f: "cereal_growth = (" + fmt(c1, 0) + "/" + fmt(c0, 0) + ")^(1/" + n + ") − 1 = " + (cg * 100).toFixed(2) + "%\n" +
         "population_growth = (" + fmt(p1, 0) + "/" + fmt(p0, 0) + ")^(1/" + n + ") − 1 = " + (pg * 100).toFixed(2) + "%\n" +
         "per_person(" + y1 + ") = " + fmt(c1, 0) + " / " + fmt(p1, 0) + " × 1000 = " + fmt(c1 / p1 * 1000, 0) + " kg",
      as: t("إنتاج الحبوب هنا مجموع خمس سلاسل إنتاج من المصدر، وكلها لمصر في نفس السنتين. مفيش تصحيح للمخزون أو للتجارة، فالمقارنة مع نصيب الفرد تقريبية.",
            "Cereal output here is the sum of five source series for Egypt in the same two years. There is no stock or trade adjustment, so the per-person comparison is approximate."),
      cn: t("إنتاج الحبوب زاد " + (cg * 100).toFixed(2) + "% سنوياً والسكان " + (pg * 100).toFixed(2) + "%. نصيب الفرد نزل من " + fmt(c0 / p0 * 1000, 0) +
            " لـ" + fmt(c1 / p1 * 1000, 0) + " كجم، يعني الفجوة الغذائية بتكبر بالسرعة دي كل سنة.",
            "Cereal output grew " + (cg * 100).toFixed(2) + "% a year and population " + (pg * 100).toFixed(2) + "%. Output per person fell from " + fmt(c0 / p0 * 1000, 0) +
            " to " + fmt(c1 / p1 * 1000, 0) + " kg, so the food gap widens at that pace every year.")
    };
  },
  ex: {
    what: ["بيقارن سرعة نمو إنتاج الحبوب بسرعة نمو السكان، ويحسب نصيب الفرد في أول وآخر سنة.",
           "It compares how fast cereal output grows with how fast the population grows and computes output per person in the first and last years."],
    ana: ["زي عربية بتزيد حمولتها 2% سنوياً وعدد ركابها بيزيد 2.5%: الحمولة بتزيد، ونصيب الراكب بيقل.",
          "Like a car whose load grows 2% a year while passengers grow 2.5%: the load rises and each passenger's share falls."],
    where: ["خمس سلاسل إنتاج حبوب وسلسلة السكان من المصدر، مصر، 2000 و2020.",
            "Five cereal production series and the population series from the source, Egypt, 2000 and 2020."],
    why: ["نصيب الفرد من الحبوب هو أبسط مقياس للأمن الغذائي: لو بينزل، الاستيراد بيملا الفرق، والاستيراد بيتكلف عملة صعبة.",
          "Cereal output per person is the simplest food-security gauge: when it falls, imports fill the gap, and imports cost hard currency."]
  }
});
