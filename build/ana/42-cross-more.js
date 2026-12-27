/* ============================================================================
   Analyses 81 to 85: regional comparison. Wheat per person, maize yield,
   cereal self-sufficiency, irrigation share of cereals, and poverty against
   underweight across countries.
   ========================================================================== */
ana({
  sec: "cross",
  t: ["القمح للفرد: مصر مقابل الأقران", "Wheat per person: Egypt against peers"],
  s: ["إنتاج القمح مقسوماً على السكان في كل دولة، آخر سنة متاحة.", "Wheat output divided by population in each country, latest available year."],
  inds: [WHEAT, POP],
  run: function () {
    var rows = [], vals = [];
    CTC.forEach(function (c) {
      var L = latest(WHEAT, c), P = L ? latest(POP, c, L.y) : null;
      if (!L || !P) return;
      var kg = L.v / P.v * 1000;
      vals.push({ c: c, v: kg, y: L.y });
    });
    if (vals.length < 3) return { html: note("لا توجد بيانات كافية.") };
    vals.sort(function (a, b) { return b.v - a.v; });
    vals.forEach(function (r, i) { rows.push([esc(cname(r.c)), { html: fmt(r.v, 0), cls: "num" }, { html: String(r.y), cls: "num" }, { html: String(i + 1), cls: "num" }]); });
    var eg = null;
    vals.forEach(function (r, i) { if (r.c === "EG") eg = { v: r.v, rank: i + 1, y: r.y }; });
    var med = median(vals.map(function (r) { return r.v; }));
    return {
      html: svgBars(vals.map(function (r) { return { label: cname(r.c), v: r.v, year: r.y, color: r.c === "EG" ? COLORS[2] : COLORS[0] }; }), { dec: 0, aria: t("القمح للفرد", "Wheat per person") }) +
        tbl([t("الدولة", "Country"), t("كجم للفرد", "kg per person"), t("السنة", "Year"), t("الترتيب", "Rank")], rows) +
        figs([
          [t("مصر", "Egypt"), fmt(eg.v, 0), t("كجم", "kg"), t("المرتبة " + eg.rank + " من " + vals.length, "rank " + eg.rank + " of " + vals.length)],
          [t("الوسيط", "Median"), fmt(med, 0), t("كجم", "kg"), t("الدول المتاحة", "available countries")],
          [t("الفرق عن الوسيط", "Against the median"), sgn((eg.v / med - 1) * 100, 1), "%", ""]
        ]),
      f: "kg per person = wheat output ÷ population × 1000\nEgypt: " + fmt(latest(WHEAT, "EG").v, 0) + " ÷ " + fmt(latest(POP, "EG").v, 0) + " × 1000 = " + fmt(eg.v, 0) + " kg",
      as: t("السنوات مختلفة من دولة لدولة، فالترتيب بيقارن أحدث رقم عند كل دولة مش سنة واحدة مشتركة. الإنتاج مش الاستهلاك، والدول اللي بتستورد كتير ممكن يكون استهلاكها أعلى من إنتاجها.",
            "Years differ by country, so the ranking compares each country's latest figure rather than one common year. Output is not consumption, and heavy importers may consume more than they produce."),
      cn: t("مصر بتنتج " + fmt(eg.v, 0) + " كجم قمح للفرد في السنة، وده " + sgn((eg.v / med - 1) * 100, 1) + "% عن وسيط الدول المتاحة، ومرتبتها " + eg.rank +
        " من " + vals.length + ". الرقم ده إنتاج مش استهلاك: مصر بتستورد الجزء الأكبر من قمحها، فالمقارنة بتقيس القدرة الإنتاجية مش الاستهلاك.",
        "Egypt produces " + fmt(eg.v, 0) + " kg of wheat per person a year, " + sgn((eg.v / med - 1) * 100, 1) + "% against the median of the available countries, ranked " +
        eg.rank + " of " + vals.length + ". This is output, not consumption: Egypt imports most of its wheat, so the comparison measures production capacity, not use.")
    };
  },
  ex: {
    what: ["بيقسم إنتاج القمح في كل دولة على سكانها ويقارن، عشان يشيل أثر حجم البلد.", "It divides each country's wheat output by its population and compares, removing the effect of country size."],
    ana: ["زي ما تقارن كمية الأكل في بيت كبير وببيت صغير: المهم النصيب للفرد مش الحجم الكلي.", "Like comparing food in a big and a small household: the per-person share matters, not the total."],
    where: ["إنتاج القمح والسكان لكل دولة في اللقطة، آخر سنة متاحة لكل واحدة.", "Wheat output and population for each country in the snapshot, each at its latest year."],
    why: ["المقارنة للفرد بتقول مين بيكفي نفسه من أرضه، وده أهم من الترتيب على الرقم المطلق.", "Per-person comparison says who feeds themselves from their own land, which matters more than ranking on absolute output."]
  }
});

ana({
  sec: "cross",
  t: ["إنتاجية الذرة: مصر مقابل الأقران", "Maize yield: Egypt against peers"],
  s: ["إنتاج الذرة مقسوماً على مساحتها المحصودة في كل دولة، آخر سنة متاحة.", "Maize output over harvested area in each country, latest available year."],
  inds: [P("1.1.1.2"), HA("1.1.1.2")],
  run: function () {
    var vals = [];
    CTC.forEach(function (c) {
      var L = latest(P("1.1.1.2"), c);
      if (!L) return;
      var h = val(HA("1.1.1.2"), c, L.y);
      if (h === null || !h) return;
      vals.push({ c: c, v: L.v / h, y: L.y });
    });
    if (vals.length < 3) return { html: note("لا توجد بيانات كافية.") };
    vals.sort(function (a, b) { return b.v - a.v; });
    var eg = null;
    vals.forEach(function (r, i) { if (r.c === "EG") eg = { v: r.v, rank: i + 1, y: r.y }; });
    var best = vals[0];
    return {
      html: svgBars(vals.map(function (r) { return { label: cname(r.c), v: r.v, year: r.y, color: r.c === "EG" ? COLORS[2] : COLORS[0] }; }), { dec: 2, aria: t("إنتاجية الذرة", "Maize yield") }) +
        figs([
          [t("إنتاجية مصر", "Egypt's yield"), fmt(eg.v, 2), t("طن/هكتار", "t/ha"), String(eg.y)],
          [t("أعلى إنتاجية", "Highest yield"), fmt(best.v, 2), t("طن/هكتار", "t/ha"), esc(cname(best.c)) + " " + best.y],
          [t("ترتيب مصر", "Egypt's rank"), String(eg.rank), t("من " + vals.length, "of " + vals.length), ""],
          [t("الفجوة عن الأعلى", "Gap to the top"), pct((1 - eg.v / best.v) * 100, 1), "%", t("محسوبة", "computed")]
        ]),
      f: "yield = maize output ÷ harvested area\nEgypt: " + fmt(latest(P("1.1.1.2"), "EG").v, 0) + " ÷ " + fmt(val(HA("1.1.1.2"), "EG", eg.y), 0) + " = " + fmt(eg.v, 2) + " t/ha",
      as: t("الإنتاجية محسوبة من المصدر ومش منشورة لأغلب الدول، والسنوات مختلفة. المساحة المحصودة مش المزروعة، والفرق بينهم بيغيّر الرقم.",
            "Yield is computed from the source and is not published for most countries, and the years differ. Harvested area is not planted area, and the difference changes the figure."),
      cn: t("إنتاجية الذرة في مصر " + fmt(eg.v, 2) + " طن/هكتار، والمرتبة " + eg.rank + " من " + vals.length + "، والفجوة عن أعلى دولة " +
        pct((1 - eg.v / best.v) * 100, 1) + "%. الفجوة دي مش مساحة أرض، هي فرق في الإنتاج لكل هكتار.",
        "Egypt's maize yield is " + fmt(eg.v, 2) + " t/ha, ranked " + eg.rank + " of " + vals.length + ", " + pct((1 - eg.v / best.v) * 100, 1) +
        "% below the highest. That gap is not land, it is output per hectare.")
    };
  },
  ex: {
    what: ["بيقسم إنتاج الذرة على مساحتها في كل دولة ويقارن الإنتاجية، مش الحجم.", "It divides each country's maize output by its area and compares yield, not volume."],
    ana: ["زي ما تقارن محصول فدان في مزرعتين: الأرض مختلفة، والمهم كام طن من كل فدان.", "Like comparing output per acre on two farms: the land differs, and what matters is tons per acre."],
    where: ["إنتاج ومساحة الذرة لكل دولة في اللقطة، آخر سنة متاحة.", "Maize output and area for each country in the snapshot, latest available year."],
    why: ["إنتاجية الذرة بتحدد تكلفة العلف، والعلف هو اللي بيربط سعر اللحوم بسعر الحبوب العالمي.", "Maize yield sets feed cost, and feed is what ties meat prices to world grain prices."]
  }
});

ana({
  sec: "cross",
  t: ["الاكتفاء الذاتي من الحبوب: مصر مقابل الأقران", "Cereal self-sufficiency: Egypt against peers"],
  s: ["إنتاج الحبوب الخمسة مقسوماً على استهلاكها الغذائي في كل دولة، آخر سنة مشتركة.", "The five cereals' output over their food use in each country, latest common year."],
  inds: CEREALS.map(function (c) { return P(c); }).filter(Boolean),
  run: function () {
    var vals = [];
    CTC.forEach(function (c) {
      var y = 2020, p = sumInd(CEREALS, "100", c, y), f = sumInd(CEREALS, "9", c, y);
      if (p === null || f === null || !f) {
        var L = latest(P("1.1.1.1"), c);
        if (!L) return;
        p = sumInd(CEREALS, "100", c, L.y); f = sumInd(CEREALS, "9", c, L.y); y = L.y;
      }
      if (p === null || f === null || !f) return;
      vals.push({ c: c, v: share(p, f), y: y });
    });
    if (vals.length < 3) return { html: note("لا توجد بيانات كافية.") };
    vals.sort(function (a, b) { return b.v - a.v; });
    var eg = null;
    vals.forEach(function (r, i) { if (r.c === "EG") eg = { v: r.v, rank: i + 1, y: r.y }; });
    var rows = vals.map(function (r) {
      return [esc(cname(r.c)), { html: pct(r.v, 1), cls: "num" }, { html: String(r.y), cls: "num" }];
    });
    return {
      html: tbl([t("الدولة", "Country"), t("الاكتفاء", "Self-sufficiency"), t("السنة", "Year")], rows) +
        figs([
          [t("مصر", "Egypt"), pct(eg.v, 1), "%", String(eg.y)],
          [t("ترتيب مصر", "Egypt's rank"), String(eg.rank), t("من " + vals.length, "of " + vals.length), ""],
          [t("الوسيط", "Median"), pct(median(vals.map(function (r) { return r.v; })), 1), "%", ""]
        ]),
      f: "self-sufficiency = cereal output ÷ cereal food use × 100\nEgypt: " + pct(eg.v, 1) + "% in " + eg.y,
      as: t("الاستهلاك الغذائي مش كل الاستهلاك، فالعلف والتصنيع والفاقد بره الحساب، والدول اللي بتستخدم حبوبها علف بتبان أعلى اكتفاءً مما هي.",
            "Food use is not total use, so feed, processing and losses sit outside the calculation, and countries feeding grain to animals look more self-sufficient than they are."),
      cn: t("اكتفاء مصر من الحبوب " + pct(eg.v, 1) + "%، والمرتبة " + eg.rank + " من " + vals.length + "، والوسيط " +
        pct(median(vals.map(function (r) { return r.v; })), 1) + "%. الترتيب بيقول إن مصر في النص، لكن الرقم نفسه معناه إن جزء كبير من حبوبها مستورد.",
        "Egypt's cereal self-sufficiency is " + pct(eg.v, 1) + "%, ranked " + eg.rank + " of " + vals.length + " against a median of " +
        pct(median(vals.map(function (r) { return r.v; })), 1) + "%. The rank puts Egypt mid-table, while the figure itself says a large part of its grain is imported.")
    };
  },
  ex: {
    what: ["بيقارن إنتاج الحبوب بالاستهلاك الغذائي في كل دولة، ويطلع نسبة التغطية الذاتية.", "It compares cereal output with food use in each country and gives the self-coverage share."],
    ana: ["زي ما تقارن دخل بيت بمصروفه في بلاد مختلفة: النسبة هي اللي بتفرق، مش الأرقام المطلقة.", "Like comparing household income with spending across countries: the ratio is what differs, not the absolute numbers."],
    where: ["الحبوب الخمسة لكل دولة في اللقطة، آخر سنة متاحة.", "The five cereals for each country in the snapshot, latest available year."],
    why: ["نسبة الاكتفاء بتقول قد إيه البلد بيتعرض لسوق الحبوب العالمي، وده أهم مؤشر للأمن الغذائي في منطقة مستوردة.", "The self-sufficiency share says how exposed a country is to the world grain market, the key food-security measure in an importing region."]
  }
});

ana({
  sec: "cross",
  t: ["نسبة الري في محاصيل الحبوب: الدول مقابل محصول بمحصول في مصر", "Irrigation share of cereals: countries, and crop by crop in Egypt"],
  s: ["نسبة المساحة المروية من المساحة المحصودة للحبوب، لكل دولة عند آخر سنة متاحة، وللحبوب الخمسة في مصر.", "Irrigated over harvested cereal area, by country at its latest year and crop by crop in Egypt."],
  inds: CEREALS.map(function (c) { return S(c, "135"); }).filter(Boolean),
  run: function () {
    var rows = [];
    CTC.forEach(function (c) {
      var best = null;
      years(S("1.1.1.1", "135") || "1.1.1.1|135", c).forEach(function (y) {
        var i = sumInd(CEREALS, "135", c, y), h = sumInd(CEREALS, "139", c, y);
        if (i === null || h === null || !h) return;
        best = { c: c, v: share(i, h), y: y };
      });
      if (best) rows.push(best);
    });
    if (rows.length < 2) {
      /* no comparable country data: compare the five cereals inside Egypt instead */
      var crops = CEREALS.map(function (com) {
        var i = sv(com, "135", "EG", 2020), h = sv(com, "139", "EG", 2020);
        return (i === null || h === null || !h) ? null : { com: com, v: share(i, h) };
      }).filter(function (x) { return x !== null; });
      if (!crops.length) return { html: note("لا توجد بيانات كافية.") };
      crops.sort(function (a, b) { return b.v - a.v; });
      var hi = crops[0], lo = crops[crops.length - 1];
      return {
        html: svgBars(crops.map(function (r) { return { label: cshort(P(r.com)), v: Math.min(r.v, 150), year: 2020, color: r.com === "1.1.1.1" ? COLORS[2] : COLORS[0] }; }), { dec: 0, aria: t("نسبة الري في الحبوب", "Irrigation share in cereals") }) +
          figs([[t("أعلى محصول", "Highest crop"), esc(cshort(P(hi.com))), "", pct(hi.v, 1)],
                [t("أقل محصول", "Lowest crop"), esc(cshort(P(lo.com))), "", pct(lo.v, 1)],
                [t("عدد المحاصيل", "Crops"), String(crops.length), "", t("مصر 2020", "Egypt 2020")]]),
        f: "irrigated share = irrigated area ÷ harvested area × 100\n" + crops.map(function (r) { return cshort(P(r.com)) + ": " + fmt(r.v, 1) + "%"; }).join("\n"),
        as: t("المقارنة بين الدول مش ممكنة هنا لأن سلسلة المساحة المروية للحبوب مش موجودة لكل الدول، فالمقارنة بقت بين محاصيل الحبوب داخل مصر.",
              "A cross-country comparison is not possible here because the cereal irrigated-area series is missing for most countries, so the comparison runs across cereals inside Egypt."),
        cn: t("أعلى نسبة ري " + esc(cshort(P(hi.com))) + " بـ" + pct(hi.v, 1) + " وأقلها " + esc(cshort(P(lo.com))) + " بـ" + pct(lo.v, 1) +
          "%. الفرق بيقول إن الحبوب في مصر بتتساقى كلها تقريباً، والتفاوت بيبقى في المحصول اللي بيتحمل الري الأقل.",
          "The highest irrigated share is " + esc(cshort(P(hi.com))) + " at " + pct(hi.v, 1) + " and the lowest " + esc(cshort(P(lo.com))) + " at " + pct(lo.v, 1) +
          "%. The difference says Egyptian cereals are almost all irrigated, and variation shows up in the crop that tolerates less.")
      };
    }
    rows.sort(function (a, b) { return b.v - a.v; });
    var eg = rows.filter(function (r) { return r.c === "EG"; })[0] || null;
    return {
      html: svgBars(rows.map(function (r) { return { label: cname(r.c) + " " + r.y, v: Math.min(r.v, 150), year: r.y, color: r.c === "EG" ? COLORS[2] : COLORS[0] }; }), { dec: 0, aria: t("نسبة الري", "Irrigated share") }) +
        figs([[t("مصر", "Egypt"), eg ? pct(eg.v, 1) : "—", "%", eg ? String(eg.y) : ""],
              [t("أعلى دولة", "Highest"), pct(rows[0].v, 1), "%", cname(rows[0].c) + " " + rows[0].y],
              [t("عدد الدول", "Countries"), String(rows.length), "", t("من " + CTC.length, "of " + CTC.length)]]) +
        cap(t("المحور مقطوع عند 150% عشان يفضل الرسم مقروء، والقيم فوق كده مكتوبة في الأرقام. القيمة فوق 100% معناها إن المساحة المروية أكبر من المحصودة، وده تناقض في المصدر مش ري زيادة.",
              "The axis is capped at 150% so the chart stays readable, and values above it appear in the figures. A value above 100% means irrigated area exceeds harvested area, a source contradiction rather than extra irrigation.")),
      f: "irrigated share = irrigated area ÷ harvested area × 100\nEgypt = " + (eg ? fmt(eg.v, 1) : "—") + "% in " + (eg ? eg.y : "—"),
      as: t("المساحة المروية والمحصودة من سلاسل مختلفة في المصدر، والفرق بينهم ممكن يكون تعريف أو خطأ تسجيل، فالنسبة مؤشر مش قياس دقيق.",
            "Irrigated and harvested area come from different series in the source, and the difference can be a definition or a recording error, so the share is an indicator rather than a precise measure."),
      cn: t("مصر بتتساقط " + (eg ? pct(eg.v, 1) : "—") + "% من مساحة حبوبها مروية. ده معناه إن محصول الحبوب المصري معتمد على الري بالكامل تقريباً، وأي قيد على المياه بيوصل للإنتاج مباشرة.",
        "Egypt irrigates " + (eg ? pct(eg.v, 1) : "—") + "% of its cereal area, meaning Egyptian grain output rests almost entirely on irrigation, and any water constraint reaches output directly.")
    };
  },
  ex: {
    what: ["بيقيس نسبة مساحة الحبوب المروية من إجمالي مساحتها المحصودة.", "It measures the irrigated share of cereal area out of total harvested area."],
    ana: ["زي ما تقارن مزرعة بتعتمد على المطر بمزرعة بتسقي كل حاجة: التانية أكتر إنتاجاً وأكتر عرضة لقطع المية.", "Like comparing a rain-fed farm with one irrigating everything: the second yields more and is more exposed to a water cut."],
    where: ["مساحات الحبوب المروية والمحصودة من المصدر، مصر والمغرب وجنوب أفريقيا عند آخر سنة متاحة.", "Irrigated and harvested cereal areas from the source, Egypt, Morocco and South Africa at their latest year."],
    why: ["الري بيحدد الإنتاجية بس بيزود التعرض لقيد المياه، ومصر في آخر ما عندها من مياه النيل.", "Irrigation raises yield and raises exposure to the water limit, and Egypt sits at the edge of its Nile share."]
  }
});

ana({
  sec: "cross",
  t: ["الفقر ونقص الوزن بين الدول: علاقة على مستوى الدولة", "Poverty and underweight across countries: a country-level relationship"],
  s: ["معدل الفقر الوطني ومعدل نقص الوزن في كل دولة، ومعامل الارتباط بينهم.", "National poverty and underweight in each country, with the correlation between them."],
  inds: [POV, UNDERW],
  run: function () {
    var pairs = [], rows = [];
    CTC.forEach(function (c) {
      var p = latest(POV, c), u = p ? latest(UNDERW, c, p.y) : null;
      if (!p || !u) return;
      pairs.push([p.v, u.v]);
      rows.push([esc(cname(c)), { html: pct(p.v, 1), cls: "num" }, { html: pct(u.v, 1), cls: "num" }, { html: String(p.y), cls: "num" }]);
    });
    if (pairs.length < 4) return { html: note("لا توجد بيانات كافية.") };
    var r = pearson(pairs);
    return {
      html: tbl([t("الدولة", "Country"), t("الفقر %", "Poverty %"), t("نقص الوزن %", "Underweight %"), t("السنة", "Year")], rows) +
        figs([
          [t("عدد الدول", "Countries"), String(pairs.length), "", ""],
          [t("معامل الارتباط", "Correlation"), fmt(r, 2), "", t("على مستوى الدولة", "country level")],
          [t("مصر: الفقر", "Egypt: poverty"), pct(latest(POV, "EG").v, 1), "%", String(latest(POV, "EG").y)],
          [t("مصر: نقص الوزن", "Egypt: underweight"), pct(latest(UNDERW, "EG").v, 1), "%", String(latest(UNDERW, "EG").y)]
        ]),
      f: "r = Σ(x−x̄)(y−ȳ) ÷ √(Σ(x−x̄)² × Σ(y−ȳ)²) = " + fmt(r, 2) + "\nover " + pairs.length + " countries, latest available year each",
      as: t("عدد الدول صغير (أقل من عشرة)، والسنوات مختلفة، والفقر ونقص الوزن بيتقاسوا بطرق مختلفة في كل بلد. الارتباط هنا إشارة مش نتيجة.",
            "The number of countries is small (under ten), the years differ, and poverty and underweight are measured differently in each country. The correlation is a signal, not a result."),
      cn: t("الارتباط بين الفقر ونقص الوزن على مستوى الدول " + fmt(r, 2) + "، وده " + (Math.abs(r) > 0.6 ? "ارتباط واضح" : "ارتباط ضعيف") +
        " على " + pairs.length + " دولة. مصر عندها فقر " + pct(latest(POV, "EG").v, 1) + "% ونقص وزن " + pct(latest(UNDERW, "EG").v, 1) +
        "%، وده موقعها في العلاقة دي.",
        "The country-level correlation between poverty and underweight is " + fmt(r, 2) + ", a " + (Math.abs(r) > 0.6 ? "clear" : "weak") +
        " relationship across " + pairs.length + " countries. Egypt sits at " + pct(latest(POV, "EG").v, 1) + "% poverty and " + pct(latest(UNDERW, "EG").v, 1) +
        "% underweight within it.")
    };
  },
  ex: {
    what: ["بيجمع معدل الفقر ومعدل نقص الوزن لكل دولة في نقطة واحدة، ويقيس هل بيتحركوا مع بعض بين الدول.", "It puts each country's poverty and underweight in one point and measures whether they move together across countries."],
    ana: ["زي ما تقارن مدن: المدن اللي فيها دخل أقل هل فيها مشاكل تغذية أكتر؟ مقارنة بين مدن مش متابعة لمدينة واحدة عبر الزمن.", "Like comparing cities: do lower-income cities show more nutrition problems? A comparison across cities, not one city over time."],
    where: ["الفقر ونقص الوزن لكل دولة في اللقطة، آخر سنة متاحة.", "Poverty and underweight for each country in the snapshot, latest available year."],
    why: ["العلاقة بين الفقر والتغذية بتوجه الأولويات: لو قوية، فمعالجة الدخل بتحل جزء من التغذية، ولو ضعيفة فالمشكلة في مكان تاني.", "The poverty-nutrition link steers priorities: if strong, income policy helps nutrition; if weak, the problem lies elsewhere."]
  }
});
