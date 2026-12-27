/* ============================================================================
   Analyses 70 to 73: trade. Import mix, export mix, the balance over time, and
   wheat imports against wheat output.
   ========================================================================== */
function TR_COMS() { return comList(); }
function trTotal(ind, cty, y) { return sumInd(TR_COMS(), ind, cty, y); }

ana({
  sec: "trade",
  t: ["الواردات: التركيبة اتغيرت ولا لأ؟", "Imports: did the mix change?"],
  s: ["حصة كل سلعة من إجمالي وزن الواردات في 2000 و2020، وأكبر الحركات.", "Each commodity's share of total import weight in 2000 and 2020, and the biggest moves."],
  inds: TR_COMS().map(function (c) { return S(c, "43"); }).filter(Boolean),
  run: function () {
    var tot0 = trTotal("43", "EG", 2000), tot1 = trTotal("43", "EG", 2020);
    if (!tot0 || !tot1) return { html: note("لا توجد بيانات كافية.") };
    var rows = [];
    TR_COMS().forEach(function (c) {
      var m0 = val(S(c, "43"), "EG", 2000), m1 = val(S(c, "43"), "EG", 2020);
      if (m0 === null || m1 === null) return;
      rows.push({ c: c, s0: share(m0, tot0), s1: share(m1, tot1), m0: m0, m1: m1 });
    });
    if (!rows.length) return { html: note("لا توجد بيانات كافية.") };
    rows.sort(function (a, b) { return Math.abs((b.s1 - b.s0)) - Math.abs((a.s1 - a.s0)); });
    var top = rows.slice(0, 6).map(function (r) {
      return [esc(cshort(S(r.c, "43"))), pct(r.s0, 1), pct(r.s1, 1), sgn(r.s1 - r.s0, 1), compact(r.m1)];
    });
    return {
      html: figs([
        [t("إجمالي الواردات 2000", "Total imports 2000"), compact(tot0), t("طن", "tons"), t("كل السلع", "all commodities")],
        [t("إجمالي الواردات 2020", "Total imports 2020"), compact(tot1), t("طن", "tons"), sgn((tot1 / tot0 - 1) * 100, 1) + "%"],
        [t("التركيز 2000", "Concentration 2000"), fmt(hhiOf(rows.map(function (r) { return r.m0; })), 3), "", "HHI"],
        [t("التركيز 2020", "Concentration 2020"), fmt(hhiOf(rows.map(function (r) { return r.m1; })), 3), "", "HHI"]
      ]) + tbl([t("السلعة", "Commodity"), t("الحصة 2000", "Share 2000"), t("الحصة 2020", "Share 2020"), t("التغير", "Change"), t("الواردات 2020", "Imports 2020")], top) +
        cap(t("الترتيب بأكبر تغير في الحصة، والوزن بالطن فقط لأن المصدر مابيحملش قيمة بالدولار.", "Ordered by the largest share change, weight in tons only, because the source carries no dollar value.")),
      f: "share = commodity imports ÷ total imports × 100\ntotal(2020) = " + fmt(tot1, 0) + " tons across " + rows.length + " commodities\nHHI(2020) = " + fmt(hhiOf(rows.map(function (r) { return r.m1; })), 3),
      as: t("الوزن بيساوي كل السلع، وطن قمح مش زي طن موز في القيمة، فالتغير في الحصة بيوصف حجم التجارة مش فاتورتها.",
            "Weight treats all commodities alike, and a ton of wheat is not a ton of bananas in value, so a share change describes trade volume, not the bill."),
      cn: t("إجمالي وزن الواردات كبر " + pct((tot1 / tot0 - 1) * 100, 1) + "%. أكبر حركة في التركيبة كانت " + esc(cshort(S(rows[0].c, "43"))) + "، حصتها اتغيرت " +
        sgn(rows[0].s1 - rows[0].s0, 1) + " نقطة. التركيز " + (hhiOf(rows.map(function (r) { return r.m1; })) > hhiOf(rows.map(function (r) { return r.m0; })) ? "زاد" : "قل") +
        "، يعني البلد مش بقى معتمد على سلعة واحدة أكتر، لكن حجم الواردات نفسه كبر.",
        "Total import weight grew " + pct((tot1 / tot0 - 1) * 100, 1) + "%. The largest mix move was " + esc(cshort(S(rows[0].c, "43"))) + ", its share changing " +
        sgn(rows[0].s1 - rows[0].s0, 1) + " points. Concentration " + (hhiOf(rows.map(function (r) { return r.m1; })) > hhiOf(rows.map(function (r) { return r.m0; })) ? "rose" : "fell") +
        ", so the country is not more reliant on one commodity, but the volume itself grew.")
    };
  },
  ex: {
    what: ["بيقسم واردات كل سلعة على إجمالي وزن الواردات، ويقارن الحصص بين سنتين.", "It divides each commodity's imports by total import weight and compares shares between two years."],
    ana: ["زي سلة مشتريات الشهر: ممكن الحجم يزيد والنسب تفضل زي ما هي، أو نوع واحد ياكل نص السلة.", "Like a month's shopping: the total can grow while proportions hold, or one item can take half the basket."],
    where: ["واردات كل السلع من المصدر، مصر، 2000 و2020.", "Imports of every commodity from the source, Egypt, 2000 and 2020."],
    why: ["التركيبة بتقول إيه اللي البلد محتاجه من بره، ولو سلعة واحدة كبرت حصتها فالخطر اتركز فيها.", "The mix says what the country needs from outside, and if one commodity's share grew, the risk concentrated there."]
  }
});

ana({
  sec: "trade",
  t: ["الصادرات: مين بقى بيشيل الوزن؟", "Exports: who carries the weight now?"],
  s: ["حصة كل سلعة من وزن الصادرات في 2000 و2020، وأكبر الرابحين والخاسرين.", "Each commodity's share of export weight in 2000 and 2020, with the biggest gainers and losers."],
  inds: TR_COMS().map(function (c) { return S(c, "33"); }).filter(Boolean),
  run: function () {
    var tot0 = trTotal("33", "EG", 2000), tot1 = trTotal("33", "EG", 2020);
    if (!tot0 || !tot1) return { html: note("لا توجد بيانات كافية.") };
    var rows = [];
    TR_COMS().forEach(function (c) {
      var x0 = val(S(c, "33"), "EG", 2000), x1 = val(S(c, "33"), "EG", 2020);
      if (x0 === null || x1 === null) return;
      rows.push({ c: c, s0: share(x0, tot0), s1: share(x1, tot1), x1: x1 });
    });
    rows.sort(function (a, b) { return b.s1 - a.s1; });
    var top = rows.slice(0, 6).map(function (r) {
      return [esc(cshort(S(r.c, "33"))), pct(r.s0, 1), pct(r.s1, 1), sgn(r.s1 - r.s0, 1), compact(r.x1)];
    });
    return {
      html: figs([
        [t("إجمالي الصادرات 2000", "Total exports 2000"), compact(tot0), t("طن", "tons"), ""],
        [t("إجمالي الصادرات 2020", "Total exports 2020"), compact(tot1), t("طن", "tons"), sgn((tot1 / tot0 - 1) * 100, 1) + "%"],
        [t("التركيز 2000", "Concentration 2000"), fmt(hhiOf(rows.map(function (r) { return r.s0 * tot0 / 100; })), 3), "", "HHI"],
        [t("التركيز 2020", "Concentration 2020"), fmt(hhiOf(rows.map(function (r) { return r.s1 * tot1 / 100; })), 3), "", "HHI"],
        [t("أكبر مصدّر 2020", "Largest export 2020"), esc(cshort(S(rows[0].c, "33"))), "", pct(rows[0].s1, 1) + t(" من الوزن", " of weight")]
      ]) + tbl([t("السلعة", "Commodity"), t("الحصة 2000", "Share 2000"), t("الحصة 2020", "Share 2020"), t("التغير", "Change"), t("الصادرات 2020", "Exports 2020")], top),
      f: "export share = commodity exports ÷ total exports × 100\ntotal(2020) = " + fmt(tot1, 0) + " tons\nlargest: " + esc(cshort(S(rows[0].c, "33"))) + " at " + fmt(rows[0].s1, 1) + "%",
      as: t("الصادرات المسجلة في المصدر محاصيل ومنتجات زراعية بس، مفيش منتجات مصنعة ولا قيمة مضافة، فالتركيز هنا على الوزن الخام.",
            "Recorded exports are crops and farm products only, with no manufactures or value added, so this concentration is on raw weight."),
      cn: t("وزن الصادرات " + (tot1 > tot0 ? "كبر" : "قل") + " " + sgn((tot1 / tot0 - 1) * 100, 1) + "% في عشرين سنة، والتركيز " +
        (hhiOf(rows.map(function (r) { return r.s1 * tot1 / 100; })) > hhiOf(rows.map(function (r) { return r.s0 * tot0 / 100; })) ? "زاد" : "قل") +
        ". أكبر مصدّر 2020 هو " + esc(cshort(S(rows[0].c, "33"))) + " بحصة " + pct(rows[0].s1, 1) + "%، وده اللي بيتأثر الأول بأي مشكلة في الشحن أو السعر.",
        "Export weight " + (tot1 > tot0 ? "grew" : "fell") + " " + sgn((tot1 / tot0 - 1) * 100, 1) + "% in twenty years and concentration " +
        (hhiOf(rows.map(function (r) { return r.s1 * tot1 / 100; })) > hhiOf(rows.map(function (r) { return r.s0 * tot0 / 100; })) ? "rose" : "fell") +
        ". The largest export in 2020 is " + esc(cshort(S(rows[0].c, "33"))) + " at " + pct(rows[0].s1, 1) + "%, the first to feel any shipping or price shock.")
    };
  },
  ex: {
    what: ["بيقيس حصة كل سلعة من وزن الصادرات، ويقارن بين 2000 و2020.", "It measures each commodity's share of export weight and compares 2000 with 2020."],
    ana: ["زي محل بيبيع أنواع كتير: لو نوع واحد بقى نص المبيعات، المحل بقى معتمد على حاجة واحدة.", "Like a shop selling many lines: if one becomes half the sales, the shop depends on one thing."],
    where: ["صادرات كل السلع من المصدر، مصر، 2000 و2020.", "Exports of every commodity from the source, Egypt, 2000 and 2020."],
    why: ["الصادرات الزراعية مصدر عملة، وتركيزها في محصول واحد بيخلي دخل البلد حساس لتقلب سوق واحد.", "Farm exports bring currency, and concentrating them in one crop makes the country's income sensitive to one market."]
  }
});

ana({
  sec: "trade",
  t: ["الميزان التجاري بالوزن: امتى اتسع الفرق؟", "The trade balance by weight: when did the gap widen?"],
  s: ["الواردات ناقص الصادرات بالطن سنة بسنة، وأكبر سنة اتسع فيها الفرق.", "Imports minus exports in tons year by year, and the year the gap widened most."],
  inds: TR_COMS().map(function (c) { return S(c, "43"); }).filter(Boolean),
  run: function () {
    var pts = [], defs = [], worst = null;
    for (var y = 2000; y <= 2020; y++) {
      var m = trTotal("43", "EG", y), x = trTotal("33", "EG", y);
      if (m === null || x === null) continue;
      var d = m - x;
      pts.push([y, d / 1e6]);
      defs.push({ y: y, d: d });
      if (worst === null || d > worst.d) worst = { y: y, d: d };
    }
    if (pts.length < 5) return { html: note("لا توجد بيانات كافية.") };
    var first = defs[0], last = defs[defs.length - 1];
    return {
      html: figs([
        [t("العجز 2000", "Deficit 2000"), compact(first.d), t("طن", "tons"), ""],
        [t("العجز " + last.y, "Deficit " + last.y), compact(last.d), t("طن", "tons"), sgn((last.d / first.d - 1) * 100, 1) + "%"],
        [t("أكبر عجز", "Largest deficit"), compact(worst.d), t("طن", "tons"), String(worst.y)],
        [t("متوسط العجز", "Average deficit"), compact(meanOf(defs.map(function (r) { return r.d; }))), t("طن", "tons"), t("21 سنة", "21 years")]
      ]) + svgLine([{ label: t("الواردات − الصادرات (مليون طن)", "Imports − exports (million tons)"), color: COLORS[5], pts: pts }],
        { y0: 2000, y1: 2020, dec: 1, aria: t("الميزان التجاري", "Trade balance") }),
      f: "balance(y) = imports(y) − exports(y)\n" + last.y + ": " + fmt(trTotal("43", "EG", last.y), 0) + " − " + fmt(trTotal("33", "EG", last.y), 0) + " = " + fmt(last.d, 0) + " tons",
      as: t("الوزن مش القيمة: واردات القمح والحبوب تقيلة بالطن، والصادرات الفاكهة والخضروات أخف بالطن وأغلى بالقيمة، فالعجز بالوزن بيكبر بشكل مبالغ فيه مقارنة بالقيمة.",
            "Weight, not value: wheat and grain imports are heavy per dollar while fruit and vegetable exports are light and worth more per ton, so the weight deficit exaggerates the value gap."),
      cn: t("العجز بالوزن اتسع من " + compact(first.d) + " إلى " + compact(last.d) + " طن، وأكبر سنة كانت " + worst.y + " بـ" + compact(worst.d) +
        " طن. الاتساع مش خط مستقيم: فيه سنين بترجع، لكن الاتجاه العام واضح.",
        "The weight deficit widened from " + compact(first.d) + " to " + compact(last.d) + " tons, the largest year being " + worst.y + " at " + compact(worst.d) +
        " tons. The widening is not a straight line: some years fall back, but the direction is clear.")
    };
  },
  ex: {
    what: ["بيجمع كل الواردات وكل الصادرات بالطن ويطرحهم سنة بسنة، ويشوف امتى الفرق كبر.", "It totals all imports and exports by weight, subtracts year by year, and shows when the gap widened."],
    ana: ["زي ما توزن اللي داخل البيت واللي خارج منه: الوزن لوحده مش فلوس، بس بيقول مين بيعتمد على مين.", "Like weighing what comes into a house against what leaves: weight is not money, but it says who depends on whom."],
    where: ["واردات وصادرات كل السلع من المصدر، مصر، 2000 إلى 2020.", "Imports and exports of all commodities from the source, Egypt, 2000 to 2020."],
    why: ["الاتساع معناه إن البلد بيستورد وزن أكتر كل سنة، وده بيحرك الشحن والمخازن والاعتماد على الموانئ.", "A widening gap means the country imports more weight every year, which drives shipping, storage and port dependence."]
  }
});

ana({
  sec: "trade",
  t: ["القمح: الواردات كبرت 3.4 مرة والإنتاج 1.4", "Wheat: imports grew 3.4 times and output 1.4"],
  s: ["نمو الواردات مقابل نمو الإنتاج من 2000 إلى 2020، والفرق بين المعدلين.", "Import growth against output growth from 2000 to 2020, and the gap between the two rates."],
  inds: [WHEAT_IMP, WHEAT],
  run: function () {
    var c = chg(WHEAT_IMP, "EG", 2000, 9999), g = chg(WHEAT, "EG", 2000, 9999);
    if (!c.ok || !g.ok) return { html: note("لا توجد بيانات كافية.") };
    return {
      html: figs([
        [t("واردات 2000", "Imports 2000"), compact(c.a), t("طن", "tons"), ""],
        [t("واردات 2020", "Imports 2020"), compact(c.b), t("طن", "tons"), "×" + fmt(c.b / c.a, 2)],
        [t("إنتاج 2000", "Output 2000"), compact(g.a), t("طن", "tons"), ""],
        [t("إنتاج 2020", "Output 2020"), compact(g.b), t("طن", "tons"), "×" + fmt(g.b / g.a, 2)],
        [t("معدل الواردات", "Import rate"), pct(c.cagr * 100, 2), t("سنوياً", "a year"), ""],
        [t("معدل الإنتاج", "Output rate"), pct(g.cagr * 100, 2), t("سنوياً", "a year"), ""],
        [t("الفرق بين المعدلين", "Gap between rates"), sgn((c.cagr - g.cagr) * 100, 2), t("نقطة مئوية", "points"), t("سنوياً", "a year")]
      ]) + svgLine([
        { label: t("الواردات (مفهرسة 2000 = 100)", "Imports (indexed, 2000 = 100)"), color: COLORS[5], pts: years(WHEAT_IMP, "EG").map(function (y) { return [y, indexAt(WHEAT_IMP, "EG", 2000, y)]; }) },
        { label: t("الإنتاج (مفهرسة 2000 = 100)", "Output (indexed, 2000 = 100)"), color: COLORS[0], pts: years(WHEAT, "EG").map(function (y) { return [y, indexAt(WHEAT, "EG", 2000, y)]; }) }
      ], { y0: 2000, y1: 2020, dec: 0, aria: t("القمح مفهرس", "Wheat indexed") }) +
        cap(t("الرسم مفهرس على 100 سنة 2000 عشان يبان مين أسرع، لأن الرقمين مختلفين في الحجم من الأصل.", "The chart is indexed to 100 in 2000 so the faster series is visible, since the two differ in size to begin with.")),
      f: "index(y) = value(y) ÷ value(2000) × 100\nimports: " + fmt(c.b, 0) + " ÷ " + fmt(c.a, 0) + " × 100 = " + fmt(c.b / c.a * 100, 0) +
        "\noutput: " + fmt(g.b, 0) + " ÷ " + fmt(g.a, 0) + " × 100 = " + fmt(g.b / g.a * 100, 0) +
        "\nrate gap = " + (c.cagr * 100).toFixed(2) + "% − " + (g.cagr * 100).toFixed(2) + "% = " + ((c.cagr - g.cagr) * 100).toFixed(2) + " points",
      as: t("المقارنة بالفهرس بتفصل السرعة عن الحجم، ومابتوضحش السبب: مش بتقول ليه الواردات أسرع، وممكن تكون الأسعار أو المخزون أو الدعم.",
            "Indexing separates speed from size and says nothing about cause: not why imports moved faster, which could be prices, stocks or subsidy."),
      cn: t("الواردات بقت " + fmt(c.b / c.a, 2) + " ضعف والإنتاج " + fmt(g.b / g.a, 2) + " ضعف، والفرق في المعدل " + sgn((c.cagr - g.cagr) * 100, 2) +
        " نقطة في السنة. الفرق ده لو كمّل، الفجوة بتكبر كل سنة حتى لو الإنتاج بيكبر.",
        "Imports became " + fmt(c.b / c.a, 2) + " times larger and output " + fmt(g.b / g.a, 2) + " times, a rate gap of " + sgn((c.cagr - g.cagr) * 100, 2) +
        " points a year. Continued, that gap widens every year even while output grows.")
    };
  },
  ex: {
    what: ["بيحول الواردات والإنتاج لأرقام مفهرسة على 100 سنة 2000، ويقارن سرعتهم بدل حجمهم.", "It indexes imports and output to 100 in 2000 and compares their speed rather than their size."],
    ana: ["زي ما تقارن سرعة عربيتين بوحدة واحدة بدل ما تقارن حجمهم: الأسرع هو اللي بيوصل الأول.", "Like comparing two cars by speed in one unit rather than by size: the faster one arrives first."],
    where: ["واردات وإنتاج القمح من المصدر، مصر، 2000 إلى 2020.", "Wheat imports and output from the source, Egypt, 2000 to 2020."],
    why: ["الفهرس بيوضح إذا كان البلد بيلحق طلبه ولا لأ، وده أهم من الرقم المطلق في سنة واحدة.", "The index shows whether the country keeps up with its own demand, which matters more than one year's absolute figure."]
  }
});
