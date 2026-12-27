/* ============================================================================
   Analyses 74 to 76: the maize export collapse, and import and export
   concentration compared between 2000 and 2020.
   ========================================================================== */
ana({
  sec: "trade",
  t: ["الذرة: صادرات 3.3 مليون طن بقت 6 آلاف", "Maize: exports of 3.3 million tons became 6 thousand"],
  s: ["مسار صادرات الذرة سنة بسنة، وأكبر انقلاب في التجارة.", "The maize export path year by year, and the largest reversal in the trade data."],
  inds: [S("1.1.1.2", "33"), P("1.1.1.2"), IMPO("1.1.1.2")],
  run: function () {
    var x0 = val(S("1.1.1.2", "33"), "EG", 2000), x1 = val(S("1.1.1.2", "33"), "EG", 2020);
    var pts = years(S("1.1.1.2", "33"), "EG").map(function (y) { return [y, val(S("1.1.1.2", "33"), "EG", y) / 1e3]; });
    var lastBig = null;
    pts.forEach(function (p) { if (lastBig === null || p[1] > lastBig[1]) lastBig = p; });
    if (!x0 || x1 === null) return { html: note("لا توجد بيانات كافية.") };
    return {
      html: figs([
        [t("صادرات 2000", "Exports 2000"), compact(x0), t("طن", "tons"), ""],
        [t("صادرات 2020", "Exports 2020"), compact(x1), t("طن", "tons"), "×" + fmt(x1 / x0, 4)],
        [t("أكبر سنة تصدير", "Best export year"), compact(lastBig[1] * 1e3), t("طن", "tons"), String(lastBig[0])],
        [t("واردات 2020", "Imports 2020"), compact(val(IMPO("1.1.1.2"), "EG", 2020)), t("طن", "tons"), t("في نفس السنة", "same year")],
        [t("إنتاج 2020", "Output 2020"), compact(val(P("1.1.1.2"), "EG", 2020)), t("طن", "tons"), ""]
      ]) + svgLine([{ label: t("صادرات الذرة (ألف طن)", "Maize exports (thousand tons)"), color: COLORS[3], pts: pts }],
        { y0: 2000, y1: 2020, dec: 0, aria: t("صادرات الذرة", "Maize exports") }),
      f: "change = (" + fmt(x1, 0) + " − " + fmt(x0, 0) + ") ÷ " + fmt(x0, 0) + " × 100 = " + fmt((x1 / x0 - 1) * 100, 1) + "%\nratio 2020 ÷ 2000 = " + fmt(x1 / x0, 4),
      as: t("الصادرات والواردات من نفس السلعة في نفس السنة واردين، والفرق بينهم معناه إن مصر بتستورد وتصدّر ذرة في نفس الوقت، وده طبيعي في تجارة الحبوب.",
            "Exports and imports of the same commodity in the same year both occur, and the difference means Egypt imports and exports maize at once, which is normal in grain trade."),
      cn: t("صادرات الذرة نزلت " + pct(Math.abs((x1 / x0 - 1) * 100), 1) + "% بين 2000 و2020، من " + compact(x0) + " طن إلى " + compact(x1) +
        " طن، وفي نفس الوقت الواردات طلعت لـ" + compact(val(IMPO("1.1.1.2"), "EG", 2020)) + " طن. البلد انقلب من مصدّر لذرة إلى مستورد ليها، وده أكبر انقلاب في بيانات التجارة هنا.",
        "Maize exports fell " + pct(Math.abs((x1 / x0 - 1) * 100), 1) + "% between 2000 and 2020, from " + compact(x0) + " tons to " + compact(x1) +
        " tons, while imports rose to " + compact(val(IMPO("1.1.1.2"), "EG", 2020)) + " tons. The country turned from a maize exporter into a maize importer, the largest reversal in this trade data.")
    };
  },
  ex: {
    what: ["بيتابع صادرات الذرة سنة بسنة ويقارنها بواردات نفس السنة.", "It follows maize exports year by year and compares them with imports in the same year."],
    ana: ["زي بيت كان بيبيع من محصوله وبيشتري نفس المحصول بعد سنين: الدور اتغير، والحاجة هي هي.", "Like a household that sold part of its crop and years later buys the same crop: the role changed, the commodity did not."],
    where: ["صادرات وواردات وإنتاج الذرة من المصدر، مصر، 2000 إلى 2020.", "Maize exports, imports and output from the source, Egypt, 2000 to 2020."],
    why: ["لما نفس السلعة تتحول من صادر إلى وارد، الطلب المحلي كبر أكتر من الإنتاج، والاعتماد الخارجي بقى في محصول العلف الأول.", "When the same commodity flips from export to import, domestic demand outgrew output and the dependence landed on the main feed crop."]
  }
});

ana({
  sec: "trade",
  t: ["تركيز الواردات: 2000 مقابل 2020", "Import concentration: 2000 against 2020"],
  s: ["مؤشر تركيز على حصص وزن الواردات في سنتين، وأكبر بند.", "A concentration index on import weight shares in two years, and the largest item."],
  inds: TR_COMS().map(function (c) { return S(c, "43"); }).filter(Boolean),
  run: function () {
    var v0 = [], v1 = [], big0 = null, big1 = null;
    TR_COMS().forEach(function (c) {
      var a = val(S(c, "43"), "EG", 2000), b = val(S(c, "43"), "EG", 2020);
      if (a !== null) { v0.push(a); if (!big0 || a > big0.v) big0 = { c: c, v: a }; }
      if (b !== null) { v1.push(b); if (!big1 || b > big1.v) big1 = { c: c, v: b }; }
    });
    if (v0.length < 5 || v1.length < 5) return { html: note("لا توجد بيانات كافية.") };
    var h0 = hhiOf(v0), h1 = hhiOf(v1);
    var eff0 = 1 / h0, eff1 = 1 / h1;
    return {
      html: figs([
        [t("HHI 2000", "HHI 2000"), fmt(h0, 3), "", ""],
        [t("HHI 2020", "HHI 2020"), fmt(h1, 3), "", sgn((h1 - h0), 3)],
        [t("عدد البنود المكافئ 2000", "Equivalent items 2000"), fmt(eff0, 1), "", t("1 ÷ HHI", "1 ÷ HHI")],
        [t("عدد البنود المكافئ 2020", "Equivalent items 2020"), fmt(eff1, 1), "", t("1 ÷ HHI", "1 ÷ HHI")],
        [t("أكبر بند 2000", "Largest item 2000"), esc(cshort(S(big0.c, "43"))), "", pct(share(big0.v, sum(v0)), 1)],
        [t("أكبر بند 2020", "Largest item 2020"), esc(cshort(S(big1.c, "43"))), "", pct(share(big1.v, sum(v1)), 1)]
      ]),
      f: "HHI = Σ (imports_i ÷ total imports)²\n2000: " + fmt(h0, 3) + "   equivalent items = 1 ÷ " + fmt(h0, 3) + " = " + fmt(eff0, 1) +
        "\n2020: " + fmt(h1, 3) + "   equivalent items = 1 ÷ " + fmt(h1, 3) + " = " + fmt(eff1, 1),
      as: t("الحساب على حصص الوزن للسلع اللي عندها واردات في السنتين. السلع اللي مالهاش واردات في سنة بتخرج من حسابها، فالمقارنة بين مجموعتين مختلفتين قليلاً.",
            "The calculation uses weight shares of commodities with imports in both years. A commodity without imports in a year leaves that year's calculation, so the two sets differ slightly."),
      cn: t("عدد البنود المكافئ " + (eff1 > eff0 ? "زاد" : "قل") + " من " + fmt(eff0, 1) + " إلى " + fmt(eff1, 1) +
        "، يعني الواردات " + (eff1 > eff0 ? "اتنوعت" : "اتمركزت") + " شوية. أكبر بند سنة 2020 هو " + esc(cshort(S(big1.c, "43"))) + " بـ" +
        pct(share(big1.v, sum(v1)), 1) + "% من الوزن، والتركيز مش في بند واحد لكن في مجموعة صغيرة من الحبوب والزيوت.",
        "The equivalent number of items " + (eff1 > eff0 ? "rose" : "fell") + " from " + fmt(eff0, 1) + " to " + fmt(eff1, 1) +
        ", so imports " + (eff1 > eff0 ? "diversified" : "concentrated") + " slightly. The largest item in 2020 is " + esc(cshort(S(big1.c, "43"))) + " at " +
        pct(share(big1.v, sum(v1)), 1) + "% of weight, and the concentration sits in a small group of grains and oils rather than one line.")
    };
  },
  ex: {
    what: ["بيقيس تركيز الواردات بمؤشر واحد، ويحوله لعدد بنود مكافئ عشان يبقى مفهوم.", "It measures import concentration with one index and converts it to an equivalent number of items."],
    ana: ["زي ما تقول سلة فيها فعلياً 4 بنود بالمعنى إن الحجم موزع كأنه على أربعة.", "Like saying a basket effectively holds four items, meaning the volume is spread as if across four."],
    where: ["واردات كل السلع من المصدر، مصر، 2000 و2020.", "Imports of every commodity from the source, Egypt, 2000 and 2020."],
    why: ["التركيز هو اللي بيحدد حجم الصدمة لو بند واحد اتأثر، وده أهم من إجمالي الفاتورة.", "Concentration sets the size of the shock if one item is hit, and that matters more than the total bill."]
  }
});

ana({
  sec: "trade",
  t: ["تركيز الصادرات: 2000 مقابل 2020", "Export concentration: 2000 against 2020"],
  s: ["نفس مؤشر التركيز على حصص وزن الصادرات في سنتين.", "The same concentration index on export weight shares in two years."],
  inds: TR_COMS().map(function (c) { return S(c, "33"); }).filter(Boolean),
  run: function () {
    var v0 = [], v1 = [], big0 = null, big1 = null;
    TR_COMS().forEach(function (c) {
      var a = val(S(c, "33"), "EG", 2000), b = val(S(c, "33"), "EG", 2020);
      if (a !== null) { v0.push(a); if (!big0 || a > big0.v) big0 = { c: c, v: a }; }
      if (b !== null) { v1.push(b); if (!big1 || b > big1.v) big1 = { c: c, v: b }; }
    });
    if (v0.length < 5 || v1.length < 5) return { html: note("لا توجد بيانات كافية.") };
    var h0 = hhiOf(v0), h1 = hhiOf(v1);
    return {
      html: figs([
        [t("HHI 2000", "HHI 2000"), fmt(h0, 3), "", ""],
        [t("HHI 2020", "HHI 2020"), fmt(h1, 3), "", sgn(h1 - h0, 3)],
        [t("عدد البنود المكافئ 2000", "Equivalent items 2000"), fmt(1 / h0, 1), "", ""],
        [t("عدد البنود المكافئ 2020", "Equivalent items 2020"), fmt(1 / h1, 1), "", ""],
        [t("أكبر مصدّر 2000", "Largest export 2000"), esc(cshort(S(big0.c, "33"))), "", pct(share(big0.v, sum(v0)), 1)],
        [t("أكبر مصدّر 2020", "Largest export 2020"), esc(cshort(S(big1.c, "33"))), "", pct(share(big1.v, sum(v1)), 1)]
      ]),
      f: "HHI = Σ (exports_i ÷ total exports)²\n2000: " + fmt(h0, 3) + "   2020: " + fmt(h1, 3) + "\nchange = " + sgn(h1 - h0, 3),
      as: t("الحساب على الوزن، والفواكه والخضروات بتتصدر بأسعار مختلفة جداً للطن، فتركيز الوزن مش تركيز القيمة.",
            "The calculation is on weight, and fruit and vegetables export at very different prices per ton, so weight concentration is not value concentration."),
      cn: t("عدد البنود المكافئ للصادرات " + (1 / h1 > 1 / h0 ? "زاد" : "قل") + " من " + fmt(1 / h0, 1) + " إلى " + fmt(1 / h1, 1) +
        "، وأكبر مصدّر 2020 هو " + esc(cshort(S(big1.c, "33"))) + " بحصة " + pct(share(big1.v, sum(v1)), 1) + "%. الصادرات " +
        (1 / h1 > 1 / h0 ? "اتنوعت، وده بيقلل حساسية دخل المزارع لمحصول واحد" : "اتمركزت، وده بيزود حساسية دخل المزارع لمحصول واحد") + ".",
        "The equivalent number of export items " + (1 / h1 > 1 / h0 ? "rose" : "fell") + " from " + fmt(1 / h0, 1) + " to " + fmt(1 / h1, 1) +
        ", and the largest export in 2020 is " + esc(cshort(S(big1.c, "33"))) + " at " + pct(share(big1.v, sum(v1)), 1) + "%. Exports " +
        (1 / h1 > 1 / h0 ? "diversified, which makes farm income less sensitive to one crop" : "concentrated, which makes farm income more sensitive to one crop") + ".")
    };
  },
  ex: {
    what: ["بيقيس هل الصادرات موزعة على سلع كتير ولا محصورة في شوية سلع.", "It measures whether exports spread across many commodities or sit in a few."],
    ana: ["زي محفظة أسهم: لو كلها في سهم واحد، أي هزة في السهم بتهز المحفظة كلها.", "Like a share portfolio: all in one stock means one shock shakes the whole portfolio."],
    where: ["صادرات كل السلع من المصدر، مصر، 2000 و2020.", "Exports of every commodity from the source, Egypt, 2000 and 2020."],
    why: ["تنويع الصادرات بيقلل مخاطر السوق والموسم، والتركيز بيخلي الدخل رهينة محصول واحد.", "Diversifying exports lowers market and season risk, while concentration ties income to one crop."]
  }
});
