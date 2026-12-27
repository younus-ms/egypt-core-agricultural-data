/* ============================================================================
   Scenarios 1 to 3: wheat self-sufficiency, the wheat import bill, and cereal
   output per person. Measured values come from the snapshot; every projected
   value is arithmetic from the series' own 2000 to 2020 rate.
   ========================================================================== */
scen({
  id: "wheat_self",
  t: ["القمح: إيه اللي يوصّل الاكتفاء الذاتي بحلول الأفق؟", "Wheat: what would reach self-sufficiency by the horizon?"],
  s: ["الاستهلاك الغذائي بيتوقع بمعدله التاريخي، والإنتاج لازم يوصل له. الحساب بالعكس على مسارين: أرض أكتر، أو إنتاجية أعلى.",
      "Food use is projected at its historical rate and output has to match it. The reverse calculation runs two paths: more land, or higher yield."],
  build: function (hz) {
    var y0 = 2000, L = latest(WHEAT, "EG"), F = latest(WHEAT_FOOD, "EG");
    var gF = chg(WHEAT_FOOD, "EG", y0, 9999).cagr, gP = chg(WHEAT, "EG", y0, 9999).cagr;
    var n = hz - L.y;
    var foodHz = F.v * Math.pow(1 + gF, n);
    var prodHz = L.v * Math.pow(1 + gP, n);
    var areaNow = val(WHEAT_HARV, "EG", L.y), yieldNow = yieldOf("1.1.1.1", "EG", L.y);
    var areaNeed = foodHz / yieldNow, yieldNeed = foodHz / areaNow;
    var ptsP = projMul(L.v, L.y, gP, hz), ptsF = projMul(F.v, F.y, gF, hz);
    var rows = [];
    [L.y, L.y + 5, hz].forEach(function (y) {
      if (y > hz) return;
      var pf = F.v * Math.pow(1 + gF, y - F.y), pp = L.v * Math.pow(1 + gP, y - L.y);
      rows.push([String(y), { html: y === L.y ? fmt(val(WHEAT, "EG", y), 0) : "—", cls: "num" },
        { html: y === L.y ? fmt(val(WHEAT_FOOD, "EG", y), 0) : "—", cls: "num" },
        { html: fmt(pp, 0), cls: "num" }, { html: fmt(pf, 0), cls: "num" },
        { html: pct(share(pp, pf), 1), cls: "num" }]);
    });
    var html = figs([
      [t("إنتاج " + L.y, "Output " + L.y), compact(L.v), t("طن", "tons"), nd(WHEAT)],
      [t("الاستهلاك الغذائي " + F.y, "Food use " + F.y), compact(F.v), t("طن", "tons"), nd(WHEAT_FOOD)],
      [t("الاكتفاء الذاتي " + F.y, "Self-sufficiency " + F.y), pct(share(L.v, F.v), 1), "", t("إنتاج ÷ استهلاك", "output / food use")],
      [t("الاستهلاك الغذائي " + hz, "Food use " + hz), compact(foodHz), t("طن متوقع", "projected tons"), t("بمعدل ", "at ") + pct(gF * 100, 2) + t(" سنوياً", " a year")],
      [t("الإنتاج " + hz, "Output " + hz), compact(prodHz), t("طن متوقع", "projected tons"), t("بمعدل ", "at ") + pct(gP * 100, 2) + t(" سنوياً", " a year")],
      [t("الفجوة " + hz, "Gap " + hz), compact(foodHz - prodHz), t("طن", "tons"), t("متوقع", "projected")]
    ]) + legend([{ label: t("الإنتاج مقاس", "Output measured"), color: COLORS[0] },
                 { label: t("الإنتاج متوقع", "Output projected"), color: COLORS[0], dash: true },
                 { label: t("الاستهلاك الغذائي مقاس", "Food use measured"), color: COLORS[2] },
                 { label: t("الاستهلاك الغذائي متوقع", "Food use projected"), color: COLORS[2], dash: true }]) +
      svgLine([{ label: t("الإنتاج مقاس", "Output measured"), color: COLORS[0], pts: hp(WHEAT, "EG", y0, L.y) },
               { label: t("الإنتاج متوقع", "Output projected"), color: COLORS[0], pts: ptsP, dash: true },
               { label: t("الاستهلاك الغذائي مقاس", "Food use measured"), color: COLORS[2], pts: hp(WHEAT_FOOD, "EG", y0, F.y) },
               { label: t("الاستهلاك الغذائي متوقع", "Food use projected"), color: COLORS[2], pts: ptsF, dash: true }],
        { y0: y0, y1: hz, dec: 0, aria: t("القمح: الإنتاج والاستهلاك", "Wheat: output and food use") }) +
      cap(t("الخط المتصل بيانات منشورة، والمتقطع حساب. الانخفاض الحاد في 2009 هو قيمة منشورة للاستهلاك الغذائي 1.454 مليون طن، عُشر قيمتي 2008 و2010، فهي خطأ في المصدر وبيبان في الرسم زي ما هو. المعدل هنا محسوب من 2000 و2020 فمش متأثر بيها.",
            "The solid line is published data and the dashed line is arithmetic. The sharp dip in 2009 is a published food-use value of 1.454 million tons, a tenth of 2008 and 2010, a source error shown as published. The rate here is computed from 2000 and 2020 and is not affected by it.")) +
      tbl([t("السنة", "Year"), t("إنتاج مقاس", "Measured output"), t("استهلاك مقاس", "Measured food use"),
           t("إنتاج متوقع", "Projected output"), t("استهلاك متوقع", "Projected food use"), t("الاكتفاء المتوقع", "Projected self-sufficiency")], rows);
    return {
      html: html,
      f: "food(" + hz + ") = " + fmt(F.v, 0) + " × (1 + " + (gF * 100).toFixed(2) + "%)^" + n + " = " + fmt(foodHz, 0) +
        "\noutput(" + hz + ") = " + fmt(L.v, 0) + " × (1 + " + (gP * 100).toFixed(2) + "%)^" + n + " = " + fmt(prodHz, 0) +
        "\narea needed = " + fmt(foodHz, 0) + " ÷ " + fmt(yieldNow, 3) + " = " + fmt(areaNeed, 0) + " ha   (actual " + fmt(areaNow, 0) + " ha)" +
        "\nyield needed = " + fmt(foodHz, 0) + " ÷ " + fmt(areaNow, 0) + " = " + fmt(yieldNeed, 2) + " t/ha   (actual " + fmt(yieldNow, 2) + " t/ha)",
      as: t("الاستهلاك الغذائي بيكمل بنفس معدله (نمو سكاني وطلب)، والإنتاجية بتفضل عند رقم " + L.y + " لما نحسب الأرض المطلوبة. السعر والمخزون والسياسة مش في الحساب.",
            "Food use keeps its own rate (population and demand), and yield stays at its " + L.y + " level when the required area is computed. Prices, stocks and policy are not in the calculation."),
      cn: t("الاكتفاء الذاتي سنة " + F.y + " كان " + pct(share(L.v, F.v), 1) + ". بمعدلات 2000 إلى 2020، الفجوة سنة " + hz + " بتوصل " +
        compact(foodHz - prodHz) + " طن. تغطيتها بالإنتاج المحلي لوحده تحتاج " + fmt(areaNeed, 0) + " هكتار قمح (×" + fmt(areaNeed / areaNow, 1) +
        " المساحة الحالية)، أو إنتاجية " + fmt(yieldNeed, 1) + " طن/هكتار (×" + fmt(yieldNeed / yieldNow, 1) + " الإنتاجية الحالية). المسارين مش واقعيين بالسرعة دي، والرقم بيقول حجم المشكلة مش حلّها.",
        "Self-sufficiency in " + F.y + " was " + pct(share(L.v, F.v), 1) + ". At the 2000 to 2020 rates, the gap in " + hz + " reaches " +
        compact(foodHz - prodHz) + " tons. Closing it from domestic output alone needs " + fmt(areaNeed, 0) + " ha of wheat (×" + fmt(areaNeed / areaNow, 1) +
        " today's area), or a yield of " + fmt(yieldNeed, 1) + " t/ha (×" + fmt(yieldNeed / yieldNow, 1) + " today's yield). Neither path is realistic at that speed; the number states the size of the problem, not a solution."),
      tgtLabel: t("الهدف: إنتاج سنة " + hz + " (طن)", "Target: output in " + hz + " (tons)"),
      tgtDefault: Math.round(foodHz),
      tgtDec: 0,
      rev: function (tgt) {
        var needArea = tgt / yieldNow, needYield = tgt / areaNow;
        var r = reqRate(L.v, tgt, n), yrs = reqYears(L.v, foodHz, gP);
        return figs([
          [t("هدفك", "Your target"), fmt(tgt, 0), t("طن", "tons"), hz + ""],
          [t("المعدل المطلوب للإنتاج", "Required output growth"), r === null ? "—" : pct(r * 100, 2), t("سنوياً", "a year"), t("محسوب", "computed")],
          [t("الأرض المطلوبة بنفس الإنتاجية", "Area needed at today's yield"), fmt(needArea, 0), t("هكتار", "ha"), t("محسوب", "computed")],
          [t("الإنتاجية المطلوبة بنفس الأرض", "Yield needed on today's area"), fmt(needYield, 2), t("طن/هكتار", "t/ha"), t("محسوب", "computed")],
          [t("سنين للوصول للاستهلاك المتوقع", "Years to reach projected food use"), yrs === null ? "—" : fmt(yrs, 1), t("سنة", "years"), t("بمعدل الإنتاج", "at the output rate")]
        ]);
      }
    };
  }
});

scen({
  id: "wheat_import",
  t: ["القمح: واردات بمعدلها التاريخي، وإيه اللي يوقفها", "Wheat: imports at their historical rate, and what would stop them"],
  s: ["الواردات بتتوقع بمعدل 2000 إلى 2020، والهدف هو تثبيتها عند رقم " + "2020" + "، فالحساب العكسي بيطلب معدل إنتاج لازم.",
      "Imports are projected at their 2000 to 2020 rate; the target is to hold them at the 2020 level, so the reverse calculation asks for the output growth that would do it."],
  build: function (hz) {
    var I = latest(WHEAT_IMP, "EG"), L = latest(WHEAT, "EG");
    var gI = chg(WHEAT_IMP, "EG", 2000, 9999).cagr, gP = chg(WHEAT, "EG", 2000, 9999).cagr;
    var n = hz - I.y, impHz = I.v * Math.pow(1 + gI, n);
    var ptsI = projMul(I.v, I.y, gI, hz), ptsP = projMul(L.v, L.y, gP, hz);
    var rows = [I.y, I.y + 5, hz].filter(function (y) { return y <= hz; }).map(function (y) {
      var pi = I.v * Math.pow(1 + gI, y - I.y), pp = L.v * Math.pow(1 + gP, y - L.y);
      return [String(y), { html: y === I.y ? fmt(val(WHEAT_IMP, "EG", y), 0) : "—", cls: "num" },
        { html: y === I.y ? fmt(val(WHEAT, "EG", y), 0) : "—", cls: "num" },
        { html: fmt(pi, 0), cls: "num" }, { html: fmt(pp, 0), cls: "num" },
        { html: pct(share(pi, pi + pp), 1), cls: "num" }];
    });
    return {
      html: figs([
        [t("واردات " + I.y, "Imports " + I.y), compact(I.v), t("طن", "tons"), nd(WHEAT_IMP)],
        [t("معدل الواردات", "Import rate"), pct(gI * 100, 2), t("سنوياً", "a year"), t("2000–" + I.y, "2000–" + I.y)],
        [t("واردات " + hz, "Imports " + hz), compact(impHz), t("طن متوقع", "projected tons"), t("بمعدل الواردات", "at the import rate")],
        [t("واردات " + hz + " لو ثبتت", "Imports " + hz + " if held"), compact(I.v), t("طن", "tons"), t("هدفك", "your target")],
        [t("الفرق", "Difference"), compact(impHz - I.v), t("طن", "tons"), t("متوقع − مثبت", "projected − held")]
      ]) + legend([{ label: t("الواردات مقاسة", "Imports measured"), color: COLORS[5] },
                   { label: t("الواردات متوقعة", "Imports projected"), color: COLORS[5], dash: true },
                   { label: t("الإنتاج مقاس", "Output measured"), color: COLORS[0] },
                   { label: t("الإنتاج متوقع", "Output projected"), color: COLORS[0], dash: true }]) +
        svgLine([{ label: t("الواردات مقاسة", "Imports measured"), color: COLORS[5], pts: hp(WHEAT_IMP, "EG", 2000, I.y) },
                 { label: t("الواردات متوقعة", "Imports projected"), color: COLORS[5], pts: ptsI, dash: true },
                 { label: t("الإنتاج مقاس", "Output measured"), color: COLORS[0], pts: hp(WHEAT, "EG", 2000, L.y) },
                 { label: t("الإنتاج متوقع", "Output projected"), color: COLORS[0], pts: ptsP, dash: true }],
          { y0: 2000, y1: hz, dec: 0, aria: t("القمح: الواردات والإنتاج", "Wheat: imports and output") }) +
        cap(t("الواردات بتتقاس بالطن هنا، مفيش قيمة بالدولار في المصدر، فمش ممكن نقول كام الفاتورة. اللي بنقوله هو الوزن.",
              "Imports are measured in tons here; the source carries no dollar value, so the bill cannot be stated. What is stated is weight.")) +
        tbl([t("السنة", "Year"), t("واردات مقاسة", "Measured imports"), t("إنتاج مقاس", "Measured output"),
             t("واردات متوقعة", "Projected imports"), t("إنتاج متوقع", "Projected output"), t("حصة الواردات", "Import share")], rows),
      f: "imports(" + hz + ") = " + fmt(I.v, 0) + " × (1 + " + (gI * 100).toFixed(2) + "%)^" + n + " = " + fmt(impHz, 0) +
        "\noutput growth needed to hold imports at " + fmt(I.v, 0) + " = " + (function () {
          var need = reqRate(L.v, L.v + (impHz - I.v), n); return need === null ? "—" : (need * 100).toFixed(2) + "% per year";
        })() + "\nagainst the measured output rate of " + (gP * 100).toFixed(2) + "% per year",
      as: t("الاستهلاك بيكمل بنفس اتجاه الواردات، والإنتاج بيكمل بمعدله. مفيش تغير في الإنتاجية ولا في الأسعار ولا في المخزون.",
            "Consumption keeps the import trend and output keeps its own rate. Yield, prices and stocks do not change."),
      cn: t("الواردات كبرت من " + compact(val(WHEAT_IMP, "EG", 2000)) + " طن سنة 2000 لـ" + compact(I.v) + " سنة " + I.y + "، بمعدل " + pct(gI * 100, 2) +
        " في السنة. لو كمّلت كده، " + hz + " تشوف " + compact(impHz) + " طن. تثبيتها عند رقم " + I.y + " مش مسألة سنة واحدة: يعني إنتاج يكبر أسرع من الاستهلاك بحوالي " +
        (function () { var need = reqRate(L.v, L.v + (impHz - I.v), n); return need === null ? "—" : pct((need - gP) * 100, 2); })() + " نقطة فوق معدله الحالي.",
        "Imports grew from " + compact(val(WHEAT_IMP, "EG", 2000)) + " tons in 2000 to " + compact(I.v) + " in " + I.y + ", at " + pct(gI * 100, 2) +
        " a year. At that rate " + hz + " sees " + compact(impHz) + " tons. Holding them at the " + I.y + " level is not a one-year matter: it means output growing faster than consumption by about " +
        (function () { var need = reqRate(L.v, L.v + (impHz - I.v), n); return need === null ? "—" : pct((need - gP) * 100, 2); })() + " points above its current rate."),
      tgtLabel: t("الهدف: واردات سنة " + hz + " (طن)", "Target: imports in " + hz + " (tons)"),
      tgtDefault: Math.round(I.v),
      tgtDec: 0,
      rev: function (tgt) {
        var needOut = L.v + (impHz - tgt);
        var r = reqRate(L.v, needOut, n);
        return figs([
          [t("هدف الواردات", "Import target"), fmt(tgt, 0), t("طن", "tons"), hz + ""],
          [t("الإنتاج المطلوب", "Output needed"), fmt(needOut, 0), t("طن", "tons"), t("محسوب", "computed")],
          [t("معدل نمو الإنتاج المطلوب", "Required output growth"), r === null ? "—" : pct(r * 100, 2), t("سنوياً", "a year"), t("محسوب", "computed")],
          [t("مقارنة بالمعدل المقاس", "Against the measured rate"), r === null ? "—" : sgn((r - gP) * 100, 2), t("نقطة مئوية", "points"), pct(gP * 100, 2) + t(" مقاس", " measured")]
        ]);
      }
    };
  }
});

scen({
  id: "cereal_pc",
  t: ["الحبوب للفرد: الإنتاج مقابل السكان حتى الأفق", "Cereals per person: output against population to the horizon"],
  s: ["إنتاج الحبوب الخمسة والسكان كل واحد بمعدله، والناتج نصيب الفرد. الحساب العكسي بيقول نمو الإنتاج المطلوب لتثبيت النصيب.",
      "Output of the five cereals and the population each at their own rate, giving output per person. The reverse calculation asks what output growth would hold the share."],
  build: function (hz) {
    var C5 = ["1.1.1.1", "1.1.1.2", "1.1.1.3", "1.1.1.4", "1.1.1.5"];
    var p0 = sumInd(C5, "100", "EG", 2000), p1 = sumInd(C5, "100", "EG", 2020);
    var L = latest(POP, "EG");
    var gP = Math.pow(p1 / p0, 1 / 20) - 1, gPop = chg(POP, "EG", 2000, 9999).cagr;
    var n = hz - L.y;
    var prodHz = p1 * Math.pow(1 + gP, n), popHz = L.v * Math.pow(1 + gPop, n);
    var pcNow = p1 / val(POP, "EG", 2020) * 1000, pcHz = prodHz / popHz * 1000;
    return {
      html: figs([
        [t("إنتاج الحبوب 2000", "Cereal output 2000"), compact(p0), t("طن", "tons"), t("خمسة محاصيل", "five crops")],
        [t("إنتاج الحبوب 2020", "Cereal output 2020"), compact(p1), t("طن", "tons"), t("خمسة محاصيل", "five crops")],
        [t("معدل الإنتاج", "Output rate"), pct(gP * 100, 2), t("سنوياً", "a year"), t("محسوب", "computed")],
        [t("معدل السكان", "Population rate"), pct(gPop * 100, 2), t("سنوياً", "a year"), nd(POP)],
        [t("نصيب الفرد 2020", "Per person 2020"), fmt(pcNow, 0), t("كجم/سنة", "kg a year"), t("إنتاج ÷ سكان", "output / population")],
        [t("نصيب الفرد " + hz, "Per person " + hz), fmt(pcHz, 0), t("كجم/سنة", "kg a year"), t("متوقع", "projected")]
      ]) + svgLine([
        { label: t("إنتاج الحبوب مقاس", "Cereal output measured"), color: COLORS[0], pts: [2000, 2001, 2002, 2003, 2004, 2005, 2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020].map(function (y) { var v = sumInd(C5, "100", "EG", y); return [y, v === null ? null : v / 1e6]; }) },
        { label: t("إنتاج الحبوب متوقع", "Cereal output projected"), color: COLORS[0], pts: projMul(p1, 2020, gP, hz).map(function (p) { return [p[0], p[1] / 1e6]; }), dash: true },
        { label: t("السكان مقاس", "Population measured"), color: COLORS[1], pts: hp(POP, "EG", 2000, L.y).map(function (p) { return [p[0], p[1] / 1e6]; }) },
        { label: t("السكان متوقع", "Population projected"), color: COLORS[1], pts: projMul(L.v, L.y, gPop, hz).map(function (p) { return [p[0], p[1] / 1e6]; }), dash: true }
      ], { y0: 2000, y1: hz, dec: 1, aria: t("الحبوب والسكان", "Cereals and population") }) +
        cap(t("الرسم بالمليون طن وبمليون نسمة على نفس المحور عشان يبان الفرق بين المعدلين. ده مش مقارنة كمية، ده مقارنة سرعة.",
              "The chart puts million tons and million people on one axis so the difference between the two rates is visible. It is a comparison of speed, not of quantity.")),
      f: "output(" + hz + ") = " + fmt(p1, 0) + " × (1 + " + (gP * 100).toFixed(2) + "%)^" + n + " = " + fmt(prodHz, 0) +
        "\npopulation(" + hz + ") = " + fmt(L.v, 0) + " × (1 + " + (gPop * 100).toFixed(2) + "%)^" + n + " = " + fmt(popHz, 0) +
        "\nper person(" + hz + ") = " + fmt(prodHz, 0) + " ÷ " + fmt(popHz, 0) + " × 1000 = " + fmt(pcHz, 0) + " kg",
      as: t("إنتاج الحبوب الخمسة بيتحرك كمعدل واحد، والسكان بمعدلهم. مفيش تغير في المساحة المزروعة ولا في الاستيراد ولا في الفاقد.",
            "Output of the five cereals moves as one rate and population at its own. Planted area, imports and losses do not change."),
      cn: t("الإنتاج بيكبر أبطأ من السكان، فنصيب الفرد بينزل من " + fmt(pcNow, 0) + " إلى " + fmt(pcHz, 0) + " كجم في السنة بين 2020 و" + hz +
        "، أي " + sgn((pcHz / pcNow - 1) * 100, 1) + "%. النزول مش في الكمية المطلقة، الإنتاج بيكبر، لكنه بيكبر أبطأ من الناس.",
        "Output grows slower than population, so output per person falls from " + fmt(pcNow, 0) + " to " + fmt(pcHz, 0) + " kg a year between 2020 and " + hz +
        ", " + sgn((pcHz / pcNow - 1) * 100, 1) + "%. The fall is not in absolute output, which grows, but in output per person."),
      tgtLabel: t("الهدف: نصيب الفرد " + hz + " (كجم/سنة)", "Target: per person in " + hz + " (kg a year)"),
      tgtDefault: Math.round(pcNow),
      tgtDec: 0,
      rev: function (tgt) {
        var needProd = tgt / 1000 * popHz;
        var r = reqRate(p1, needProd, n);
        return figs([
          [t("هدفك", "Your target"), fmt(tgt, 0), t("كجم/سنة", "kg a year"), hz + ""],
          [t("الإنتاج المطلوب", "Output needed"), compact(needProd), t("طن", "tons"), t("محسوب", "computed")],
          [t("معدل نمو الإنتاج المطلوب", "Required output growth"), r === null ? "—" : pct(r * 100, 2), t("سنوياً", "a year"), t("محسوب", "computed")],
          [t("فوق معدل السكان بـ", "Above the population rate by"), r === null ? "—" : sgn((r - gPop) * 100, 2), t("نقطة مئوية", "points"), pct(gPop * 100, 2) + t(" معدل السكان", " population rate")]
        ]);
      }
    };
  }
});
