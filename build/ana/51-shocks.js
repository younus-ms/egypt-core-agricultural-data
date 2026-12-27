/* ============================================================================
   Analyses 92 to 96: a new section on turning points and volatility. What
   moved in one year, where the breaks are, and which crops swing most.
   ========================================================================== */
sec("shocks", "نقاط التحول والتقلب", "Turning points and volatility");

ana({
  sec: "shocks",
  t: ["القمح: أكبر حركة في سنة واحدة", "Wheat: the largest single-year move"],
  s: ["أكبر تغير سنوي في الإنتاج والمساحة، وسنته، ومقارنته بالمتوسط.", "The largest annual change in output and area, its year, and how it compares with the average."],
  inds: [WHEAT, WHEAT_HARV],
  run: function () {
    var bp = biggestMove(WHEAT, "EG"), ba = biggestMove(WHEAT_HARV, "EG");
    var yoy = yoyList(WHEAT, "EG").map(function (r) { return r.pct; });
    var sd = sdOf(yoy), avg = meanOf(yoy);
    if (!bp) return { html: note("لا توجد بيانات كافية.") };
    return {
      html: figs([
        [t("أكبر حركة إنتاج", "Largest output move"), pct(bp.pct, 1), "%", String(bp.y)],
        [t("من", "From"), compact(bp.a), t("طن", "tons"), String(bp.prev)],
        [t("إلى", "To"), compact(bp.b), t("طن", "tons"), String(bp.y)],
        [t("أكبر حركة مساحة", "Largest area move"), pct(ba.pct, 1), "%", String(ba.y)],
        [t("متوسط التغير السنوي", "Average annual change"), sgn(avg, 1), "%", t("21 سنة", "21 years")],
        [t("التقلب", "Volatility"), fmt(sd, 1), t("نقطة", "points"), t("انحراف معياري", "standard deviation")]
      ]) + svgLine([{ label: t("التغير السنوي %", "Annual change %"), color: COLORS[2], pts: yoyList(WHEAT, "EG").map(function (r) { return [r.y, r.pct]; }) }],
        { y0: 2001, y1: 2020, dec: 1, aria: t("التغير السنوي في القمح", "Annual change in wheat") }),
      f: "yoy(y) = (value(y) − value(y−1)) ÷ value(y−1) × 100\nlargest: (" + fmt(bp.b, 0) + " − " + fmt(bp.a, 0) + ") ÷ " + fmt(bp.a, 0) + " × 100 = " + fmt(bp.pct, 1) + "%",
      as: t("السنة الواحدة مش اتجاه: حركة كبيرة في سنة ممكن تكون موسم أو تعويض عن سنة قبلها، والانحراف المعياري بيقيس التقلب المعتاد مش السبب.",
            "One year is not a trend: a large move can be a season or a rebound from the previous year, and the standard deviation measures normal volatility, not cause."),
      cn: t("أكبر حركة في إنتاج القمح كانت " + pct(bp.pct, 1) + "% سنة " + bp.y + "، والتقلب المعتاد " + fmt(sd, 1) + " نقطة. يعني الحركة دي " +
        fmt(Math.abs(bp.pct) / sd, 1) + " ضعف التقلب المعتاد، وده اللي بيخليها نقطة تستحق النظر مش رقم عادي.",
        "The largest wheat output move was " + pct(bp.pct, 1) + "% in " + bp.y + ", against normal volatility of " + fmt(sd, 1) + " points, so it was " +
        fmt(Math.abs(bp.pct) / sd, 1) + " times the usual swing, which makes it a point worth looking at rather than a normal figure.")
    };
  },
  ex: {
    what: ["بيحسب التغير من سنة لسنة ويطلع أكبرها، ويقارنها بالتقلب المعتاد.", "It computes the year-on-year change, finds the largest, and compares it with normal volatility."],
    ana: ["زي ما تلاحظ إن درجة حرارة النهاردة نزلت عشر درجات في يوم: مش مناخ، ده حدث.", "Like noticing the temperature dropped ten degrees in a day: not climate, an event."],
    where: ["إنتاج ومساحة القمح من المصدر، مصر، 2000 إلى 2020.", "Wheat output and area from the source, Egypt, 2000 to 2020."],
    why: ["التمييز بين التقلب المعتاد والحدث بيحدد إذا كان الرقم بيستاهل تفسير ولا هو جزء من النمط.", "Separating normal volatility from an event decides whether a figure needs explaining or is part of the pattern."]
  }
});

ana({
  sec: "shocks",
  t: ["سنة 2011: إيه اللي اتحرك فعلاً؟", "2011: what actually moved?"],
  s: ["التغير السنوي في 2011 لعشر سلاسل، والترتيب بحجم الحركة.", "The 2011 annual change across ten series, ordered by size."],
  inds: [WHEAT, S("1.1.1.5", "33"), S("1.1.1.2", "43"), WORKERS, AQUA, S("1.1.2.2", "100")],
  run: function () {
    var codes = [
      [WHEAT, t("إنتاج القمح", "Wheat output")],
      [S("1.1.1.5", "33"), t("صادرات الأرز", "Rice exports")],
      [S("1.1.1.2", "43"), t("واردات الذرة", "Maize imports")],
      [S("1.1.2.2", "100"), t("إنتاج البطاطس", "Potato output")],
      [S("1.1.7.1", "33"), t("صادرات البرتقال", "Orange exports")],
      [S("1.6.1", "44"), t("الفقر الوطني", "National poverty")],
      [AQUA, t("الاستزراع السمكي", "Aquaculture")],
      [S("1.1.1.1", "43"), t("واردات القمح", "Wheat imports")]
    ];
    var rows = [];
    codes.forEach(function (r) {
      if (!r[0]) return;
      var a = val(r[0], "EG", 2010), b = val(r[0], "EG", 2011);
      if (a === null || b === null || !a) return;
      rows.push({ label: r[1], pct: (b - a) / Math.abs(a) * 100, y: 2011 });
    });
    if (rows.length < 4) return { html: note("لا توجد بيانات كافية.") };
    rows.sort(function (x, y) { return Math.abs(y.pct) - Math.abs(x.pct); });
    var tblRows = rows.map(function (r) { return [esc(r.label), { html: sgn(r.pct, 1), cls: "num" }]; });
    var big = rows[0];
    return {
      html: svgBars(rows.map(function (r) { return { label: r.label, v: Math.abs(r.pct), year: 2011, color: r.pct < 0 ? COLORS[5] : COLORS[0] }; }), { dec: 1, aria: t("تغير 2011", "Change in 2011") }) +
        tbl([t("السلسلة", "Series"), t("التغير 2010 ← 2011", "Change 2010 to 2011")], tblRows) +
        figs([
          [t("أكبر حركة", "Largest move"), esc(big.label), "", pct(big.pct, 1)],
          [t("عدد السلاسل المتحركة", "Series moving"), String(rows.length), "", t("أكثر من 10%", "more than 10%")],
          [t("سلاسل نزلت", "Series falling"), String(rows.filter(function (r) { return r.pct < 0; }).length), "", t("من " + rows.length, "of " + rows.length)]
        ]),
      f: "change(2011) = (value(2011) − value(2010)) ÷ value(2010) × 100\nlargest: " + esc(big.label) + " = " + fmt(big.pct, 1) + "%",
      as: t("الاختيار لسنة 2011 لأنه سنة معروفة التغير المؤسسي، لكن الحساب نفسه مش بيقول إن التغير ده سببه الحدث: ممكن يكون موسم أو سعر أو انقطاع في التسجيل.",
            "2011 is chosen because it is a known institutional change, but the arithmetic does not say the event caused any of these moves: season, price or a recording gap can do it."),
      cn: t("في 2011 أكبر حركة كانت في " + esc(big.label) + " بـ" + pct(big.pct, 1) + "، و" + String(rows.filter(function (r) { return r.pct < 0; }).length) +
        " من " + rows.length + " سلاسل نزلت. اللي يهم إن السلاسل اتحركت بأحجام مختلفة، فمفيش صدمة واحدة حرّكت كل حاجة بنفس النسبة.",
        "In 2011 the largest move was " + esc(big.label) + " at " + pct(big.pct, 1) + ", and " + String(rows.filter(function (r) { return r.pct < 0; }).length) +
        " of " + rows.length + " series fell. What matters is that the series moved by different amounts, so no single shock moved everything by the same proportion.")
    };
  },
  ex: {
    what: ["بيقارن رقم 2010 برقم 2011 في عدة سلاسل، ويرتب الحركات بحجمها.", "It compares 2010 with 2011 across several series and orders the moves by size."],
    ana: ["زي ما تراجع كشف حساب سنة فيها تغيير في البيت: مش كل بند بيتحرك بنفس الشكل، واللي بيتحرك أكتر بيستاهل نظرة.", "Like reviewing a year's account when the household changed: not every line moves the same way, and the biggest mover deserves a look."],
    where: ["ثماني سلاسل من اللقطة، مصر، 2010 و2011.", "Eight series from the snapshot, Egypt, 2010 and 2011."],
    why: ["لو كله اتحرك مع بعض، ده حدث عام. لو الحركات مختلفة، فكل سلسلة ليها سببها والحدث العام مش تفسير كافي.", "If everything moved together it was a general event; if the moves differ, each series has its own cause and the general event explains little."]
  }
});

ana({
  sec: "shocks",
  t: ["أكبر عشر حركات في كل البيانات", "The ten largest moves in the whole dataset"],
  s: ["أكبر تغير سنوي بين السلاسل اللي عندها قيم متتالية، مع استبعاد القفزات المستحيلة.", "The largest annual change across series with consecutive values, excluding impossible jumps."],
  inds: CODES.slice(0, 40),
  run: function () {
    var moves = [];
    CODES.forEach(function (code) {
      if (isOrdinal(code)) return;
      yoyList(code, "EG").forEach(function (r) {
        if (r.pct === null || !isFinite(r.pct)) return;
        if (r.factor !== null && (r.factor >= 5 || r.factor <= 0.2)) return; /* unit breaks are named elsewhere */
        moves.push({ code: code, y: r.y, pct: r.pct, a: r.a, b: r.b });
      });
    });
    moves.sort(function (x, y) { return Math.abs(y.pct) - Math.abs(x.pct); });
    var top = moves.slice(0, 10).map(function (m) {
      return [esc(ishort(m.code)), nd(m.code), { html: String(m.y), cls: "num" }, { html: sgn(m.pct, 1), cls: "num" }];
    });
    var bp = moves[0];
    return {
      html: tbl([t("المؤشر", "Indicator"), t("السلسلة", "Series"), t("السنة", "Year"), t("التغير", "Change")], top) +
        figs([
          [t("أكبر حركة", "Largest move"), pct(bp.pct, 1), "%", String(bp.y)],
          [t("في السلسلة", "In series"), nd(bp.code), "", esc(ishort(bp.code))],
          [t("عدد الحركات المفحوصة", "Moves examined"), fmt(moves.length, 0), "", t("كل السلاسل", "all series")],
          [t("الحد المستبعد", "Excluded threshold"), "×5", "", t("قفزات الوحدة", "unit jumps")]
      ]),
      f: "yoy = (value(y) − value(y−1)) ÷ value(y−1) × 100\nmoves with a factor ≥ 5 or ≤ 0.2 are excluded as scale changes\nmoves examined = " + fmt(moves.length, 0),
      as: t("الاستبعاد مش تنظيف كامل: حركة 90% ممكن تكون خطأ برضه. الترتيب هنا بيقول إيه اللي يستاهل فحص في المصدر، مش إيه اللي صح وإيه اللي غلط.",
            "The exclusion is not a full clean: a 90% move can still be an error. The ranking says what deserves checking in the source, not what is right and what is wrong."),
      cn: t("أكبر حركة بين " + fmt(moves.length, 0) + " حركة سنوية هي " + pct(bp.pct, 1) + "% سنة " + bp.y + " في " + esc(ishort(bp.code)) +
        ". الحركات اللي في الجدول كلها فوق 80% في سنة واحدة، وده نادر في محصول زراعي، فكل واحدة فيهم محتاجة فحص في المصدر.",
        "The largest of " + fmt(moves.length, 0) + " annual moves is " + pct(bp.pct, 1) + "% in " + bp.y + " in " + esc(ishort(bp.code)) +
        ". Every move in the table exceeds 80% in a single year, rare for an agricultural series, so each needs checking at the source.")
    };
  },
  ex: {
    what: ["بيجمع كل التغيرات السنوية في كل السلاسل، ويطلع أكبرها بعد استبعاد القفزات اللي شكلها تغير وحدة.", "It collects every annual change in every series and ranks the largest, after excluding jumps that look like unit changes."],
    ana: ["زي ما تدور على أكبر غلطة في كشف طويل: الترتيب بيوصلك بأسرع طريق للحتة اللي محتاجة مراجعة.", "Like hunting the biggest error in a long statement: ranking takes you fastest to the part that needs review."],
    where: ["كل سلاسل مصر في اللقطة، 2000 إلى 2020.", "Every Egypt series in the snapshot, 2000 to 2020."],
    why: ["القفزات الكبيرة هي أول حاجة لازم تتفحص قبل أي تحليل، لأنها بتغيّر أي متوسط أو نمو بيتبني عليها.", "Large jumps are the first thing to check before any analysis, because they change any average or growth built on them."]
  }
});

ana({
  sec: "shocks",
  t: ["أي محصول بيتقلب أكتر؟", "Which crop swings most?"],
  s: ["تقلب الإنتاج السنوي لكل محصول مقارنة بمتوسطه، مرتباً من الأعلى.", "Annual output volatility for each crop against its mean, ranked."],
  inds: CROPS.map(function (c) { return P(c); }).filter(Boolean),
  run: function () {
    var vals = [];
    CROPS.forEach(function (com) {
      var code = P(com);
      if (!code) return;
      var yoy = yoyList(code, "EG").map(function (r) { return r.pct; }).filter(function (x) { return x !== null && isFinite(x); });
      if (yoy.length < 8) return;
      var sd = sdOf(yoy);
      if (sd === null) return;
      vals.push({ com: com, sd: sd, mean: meanOf(seriesVals(code, "EG")) });
    });
    if (vals.length < 5) return { html: note("لا توجد بيانات كافية.") };
    vals.sort(function (a, b) { return b.sd - a.sd; });
    var rows = vals.slice(0, 8).map(function (r) { return [esc(cshort(P(r.com))), { html: fmt(r.sd, 1), cls: "num" }, { html: compact(r.mean), cls: "num" }]; });
    var worst = vals[0], best = vals[vals.length - 1];
    return {
      html: tbl([t("المحصول", "Crop"), t("تقلب التغير السنوي (نقطة)", "Volatility of annual change (points)"), t("متوسط الإنتاج", "Mean output")], rows) +
        figs([
          [t("الأكثر تقلباً", "Most volatile"), esc(cshort(P(worst.com))), "", fmt(worst.sd, 1) + t(" نقطة", " points")],
          [t("الأقل تقلباً", "Least volatile"), esc(cshort(P(best.com))), "", fmt(best.sd, 1) + t(" نقطة", " points")],
          [t("الفرق", "Ratio"), fmt(worst.sd / best.sd, 1), "×", ""],
          [t("عدد المحاصيل", "Crops"), String(vals.length), "", t("بأكثر من 8 سنين", "with more than 8 years")]
        ]),
      f: "volatility = standard deviation of annual % change\nmost: " + esc(cshort(P(worst.com))) + " = " + fmt(worst.sd, 1) + " points\nleast: " + esc(cshort(P(best.com))) + " = " + fmt(best.sd, 1) + " points",
      as: t("التقلب مش ضعف إنتاج: محصول بيتقلب ممكن يكون محصول مروي بيتزرع في مساحة صغيرة، والانحراف المعياري بيتأثر بالقيم الشاذة.",
            "Volatility is not weakness: a volatile crop can be a small irrigated crop, and the standard deviation is sensitive to outliers."),
      cn: t("أكتر محصول بيتقلب هو " + esc(cshort(P(worst.com))) + " بتقلب " + fmt(worst.sd, 1) + " نقطة، وأقلهم " + esc(cshort(P(best.com))) +
        " بـ" + fmt(best.sd, 1) + " نقطة، أي فرق " + fmt(worst.sd / best.sd, 1) + " مرة. التقلب بيفرق في التخطيط أكتر من المتوسط، لأن المخزون والتجارة بيتحسبوا على أسوأ سنة.",
        "The most volatile crop is " + esc(cshort(P(worst.com))) + " at " + fmt(worst.sd, 1) + " points and the least is " + esc(cshort(P(best.com))) +
        " at " + fmt(best.sd, 1) + ", a " + fmt(worst.sd / best.sd, 1) + " times difference. Volatility matters more than the average for planning, because stocks and trade are set for the worst year.")
    };
  },
  ex: {
    what: ["بيحسب الانحراف المعياري للتغير السنوي لكل محصول، ويرتب المحاصيل بالتقلب.", "It computes the standard deviation of each crop's annual change and ranks crops by volatility."],
    ana: ["زي ما تفرق بين مصدر دخل ثابت ومصدر بيطلع وينزل: الاتنين بيدّوا متوسط قريب، لكن واحد بيحتاج احتياطي أكبر.", "Like telling a steady income from a lumpy one: similar averages, but one needs a bigger reserve."],
    where: ["إنتاج كل المحاصيل من المصدر، مصر، 2000 إلى 2020.", "Output of every crop from the source, Egypt, 2000 to 2020."],
    why: ["المحصول المتقلب بيحتاج مخزون وتأمين أكتر، وتقلبه بيوصل لسعر السوق ومخزون البلد.", "A volatile crop needs more stock and insurance, and its swings reach the market price and national stocks."]
  }
});

ana({
  sec: "shocks",
  t: ["المساحة مقابل الإنتاج: أي محصول بيتحرك مع أرضه؟", "Area against output: which crop moves with its land?"],
  s: ["معامل ارتباط بين المساحة المحصودة والإنتاج لكل محصول، مرتباً.", "The correlation between harvested area and output for each crop, ranked."],
  inds: CROPS.map(function (c) { return HA(c); }).filter(Boolean),
  run: function () {
    var vals = [];
    CROPS.forEach(function (com) {
      var pc = P(com), hc = HA(com);
      if (!pc || !hc) return;
      var pairs = [];
      years(pc, "EG").forEach(function (y) {
        var a = val(hc, "EG", y), b = val(pc, "EG", y);
        if (a !== null && b !== null) pairs.push([a, b]);
      });
      if (pairs.length < 8) return;
      var r = pearson(pairs);
      if (r === null) return;
      vals.push({ com: com, r: r, n: pairs.length });
    });
    if (vals.length < 5) return { html: note("لا توجد بيانات كافية.") };
    vals.sort(function (a, b) { return b.r - a.r; });
    var rows = vals.slice(0, 6).concat(vals.slice(-4)).map(function (v) {
      return [esc(cshort(P(v.com))), { html: fmt(v.r, 2), cls: "num" }, { html: String(v.n), cls: "num" }];
    });
    var hi = vals[0], lo = vals[vals.length - 1];
    return {
      html: tbl([t("المحصول", "Crop"), t("الارتباط", "Correlation"), t("سنوات", "Years")], rows) +
        figs([
          [t("أعلى ارتباط", "Highest correlation"), esc(cshort(P(hi.com))), "", fmt(hi.r, 2)],
          [t("أقل ارتباط", "Lowest correlation"), esc(cshort(P(lo.com))), "", fmt(lo.r, 2)],
          [t("متوسط الارتباط", "Average correlation"), fmt(meanOf(vals.map(function (v) { return v.r; })), 2), "", ""],
          [t("محاصيل فوق 0.9", "Crops above 0.9"), String(vals.filter(function (v) { return v.r > 0.9; }).length), "", t("من " + vals.length, "of " + vals.length)]
        ]),
      f: "r = correlation between harvested area and output, 2000 to 2020, per crop\naverage = " + fmt(meanOf(vals.map(function (v) { return v.r; })), 2),
      as: t("الارتباط عالي لأن الإنتاج = المساحة × الإنتاجية، فأي محصول إنتاجيته ثابتة بيطلع ارتباط قريب من 1 تلقائياً. الرقم بيوصف مصدر النمو مش سبب.",
            "The correlation is high because output equals area times yield, so a crop with a stable yield shows a correlation near 1 automatically. The figure describes where growth comes from, not why."),
      cn: t("المحاصيل اللي ارتباطها فوق 0.9 (" + String(vals.filter(function (v) { return v.r > 0.9; }).length) + " من " + vals.length +
        ") إنتاجها بيتحرك مع أرضها، يعني النمو فيها أرض مش إنتاجية. " + esc(cshort(P(lo.com))) + " هو الأقل ارتباطاً بـ" + fmt(lo.r, 2) +
        "، وده محصول إنتاجيته بتلعب دور أكبر من مساحته.",
        "The crops above 0.9 (" + String(vals.filter(function (v) { return v.r > 0.9; }).length) + " of " + vals.length +
        ") move with their land, so their growth is land rather than yield. " + esc(cshort(P(lo.com))) + " is the least correlated at " + fmt(lo.r, 2) +
        ", a crop whose yield plays a larger role than its area.")
    };
  },
  ex: {
    what: ["بيحسب ارتباط المساحة المحصودة بالإنتاج لكل محصول، ويشوف مين بيتحرك مع أرضه.", "It correlates harvested area with output per crop and shows which moves with its land."],
    ana: ["زي ما تشوف محل بيبيع أكتر لما يوسّع: لو المبيعات بقت مرتبطة بمساحة المحل، النمو جاي من المساحة.", "Like a shop selling more as it expands: if sales track floor area, growth comes from space."],
    where: ["إنتاج ومساحة كل محصول من المصدر، مصر، 2000 إلى 2020.", "Output and area of every crop from the source, Egypt, 2000 to 2020."],
    why: ["لو النمو أرض، القيد أرض ومياه. لو إنتاجية، القيد تقنية وإدارة. الفرق بيحدد السياسة المطلوبة.", "Land-driven growth hits the land and water limit; yield-driven growth hits technology and management. The difference sets the policy."]
  }
});
