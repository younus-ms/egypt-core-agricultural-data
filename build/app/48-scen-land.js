/* ============================================================================
   Scenarios 8 to 10: sugar, land per person, and whether the wheat area path
   fits inside Egypt's agricultural land at all.
   ========================================================================== */
scen({
  id: "sugar",
  t: ["السكر: القصب والبنجر مع بعض، والتصنيع بمعدله", "Sugar: cane and beet together, processing at its own rate"],
  s: ["الوزن اللي بيدخل التصنيع من المحصولين بيتوقع بمعدله، والعكس بيسأل عن المعدل اللي يضاعف الرقم.",
      "The weight going into processing from both crops is projected at its rate, and the reverse asks for the rate that would double it."],
  build: function (hz) {
    var cane = S("1.1.3.1", "166"), beet = S("1.1.3.2", "166");
    var c0 = val(cane, "EG", 2000), c1 = val(cane, "EG", 2020), b0 = val(beet, "EG", 2000), b1 = val(beet, "EG", 2020);
    var t0 = c0 + b0, t1 = c1 + b1, n20 = 20;
    var g = Math.pow(t1 / t0, 1 / n20) - 1, n = hz - 2020, tHz = t1 * Math.pow(1 + g, n);
    return {
      html: figs([
        [t("تصنيع القصب 2000", "Cane processing 2000"), compact(c0), t("طن", "tons"), ""],
        [t("تصنيع البنجر 2000", "Beet processing 2000"), compact(b0), t("طن", "tons"), ""],
        [t("تصنيع القصب 2020", "Cane processing 2020"), compact(c1), t("طن", "tons"), ""],
        [t("تصنيع البنجر 2020", "Beet processing 2020"), compact(b1), t("طن", "tons"), ""],
        [t("حصة البنجر 2000", "Beet share 2000"), pct(share(b0, t0), 1), "%", t("من الاثنين", "of both")],
        [t("حصة البنجر 2020", "Beet share 2020"), pct(share(b1, t1), 1), "%", t("من الاثنين", "of both")],
        [t("معدل الإجمالي", "Total rate"), pct(g * 100, 2), t("سنوياً", "a year"), t("محسوب", "computed")],
        [t("الإجمالي " + hz, "Total " + hz), compact(tHz), t("طن متوقع", "projected tons"), t("محسوب", "computed")]
      ]) + svgLine([
        { label: t("القصب", "Cane"), color: COLORS[0], pts: yearsPts(cane, "EG", 2000, 2020) },
        { label: t("البنجر", "Beet"), color: COLORS[3], pts: yearsPts(beet, "EG", 2000, 2020) },
        { label: t("الإجمالي المتوقع", "Projected total"), color: COLORS[2], pts: projMul(t1, 2020, g, hz), dash: true }
      ], { y0: 2000, y1: hz, dec: 0, aria: t("السكر", "Sugar") }),
      f: "total(" + hz + ") = (" + fmt(c1, 0) + " + " + fmt(b1, 0) + ") × (1 + " + (g * 100).toFixed(2) + "%)^" + n + " = " + fmt(tHz, 0) +
        "\nbeet share 2020 = " + fmt(b1, 0) + " ÷ " + fmt(t1, 0) + " × 100 = " + fmt(share(b1, t1), 1) + "%",
      as: t("الأرقام دي أوزان محصول داخلة التصنيع، مش سكر. التحويل لسكر محتاج معامل استخلاص مش موجود في المصدر، فمفيش سكر صافي هنا.",
            "These are crop weights going into processing, not sugar. Converting to sugar needs an extraction factor the source does not carry, so there is no refined sugar figure here."),
      cn: t("الإجمالي كبر من " + compact(t0) + " إلى " + compact(t1) + " طن بين 2000 و2020، بمعدل " + pct(g * 100, 2) + " في السنة. الحجم اتحركش كتير، لكن التركيبة اتغيرت: حصة البنجر من " +
        pct(share(b0, t0), 1) + " إلى " + pct(share(b1, t1), 1) + "%. القصب شبه ثابت، والبنجر هو اللي كبر.",
        "The total grew from " + compact(t0) + " to " + compact(t1) + " tons between 2000 and 2020, " + pct(g * 100, 2) + " a year. The size moved little; the mix moved a lot: the beet share went from " +
        pct(share(b0, t0), 1) + " to " + pct(share(b1, t1), 1) + "%. Cane is almost flat and beet is what grew."),
      tgtLabel: t("الهدف: إجمالي التصنيع " + hz + " (طن)", "Target: total processing in " + hz + " (tons)"),
      tgtDefault: Math.round(t1),
      tgtDec: 0,
      rev: function (tgt) {
        var r = reqRate(t1, tgt, n), yrs = reqYears(t1, tgt * 2, g);
        return figs([
          [t("هدفك", "Your target"), fmt(tgt, 0), t("طن", "tons"), hz + ""],
          [t("معدل النمو المطلوب", "Required growth"), r === null ? "—" : pct(r * 100, 2), t("سنوياً", "a year"), t("محسوب", "computed")],
          [t("سنين مضاعفة الرقم", "Years to double the total"), yrs === null ? "—" : fmt(yrs, 1), t("سنة", "years"), t("بمعدل 2000–2020", "at the 2000–2020 rate")]
        ]);
      }
    };
  }
});

scen({
  id: "land_pc",
  t: ["الأرض الزراعية للفرد: المسار حتى الأفق", "Farm land per person: the path to the horizon"],
  s: ["الأرض الزراعية والسكان كل واحد بمعدله، والناتج نصيب الفرد من الأرض. العكس بيسأل عن نمو الأرض اللي يثبت النصيب.",
      "Farm area and population each at their own rate give land per person. The reverse asks what area growth would hold that share."],
  build: function (hz) {
    var A = latest(AGRAREA, "EG"), L = latest(POP, "EG");
    var gA = chg(AGRAREA, "EG", 2000, 9999).cagr, gPop = chg(POP, "EG", 2000, 9999).cagr;
    var n = hz - A.y, aHz = A.v * Math.pow(1 + gA, n), popHz = L.v * Math.pow(1 + gPop, n);
    var pc0 = val(AGRAREA, "EG", 2000) / val(POP, "EG", 2000) * 10000, pc1 = A.v / L.v * 10000, pcHz = aHz / popHz * 10000;
    return {
      html: figs([
        [t("أرض زراعية 2000", "Farm area 2000"), compact(val(AGRAREA, "EG", 2000)), t("هكتار", "ha"), nd(AGRAREA)],
        [t("أرض زراعية " + A.y, "Farm area " + A.y), compact(A.v), t("هكتار", "ha"), nd(AGRAREA)],
        [t("معدل الأرض", "Area rate"), pct(gA * 100, 2), t("سنوياً", "a year"), t("محسوب", "computed")],
        [t("معدل السكان", "Population rate"), pct(gPop * 100, 2), t("سنوياً", "a year"), nd(POP)],
        [t("نصيب الفرد 2000", "Per person 2000"), fmt(pc0, 0), t("م²", "m²"), t("أرض ÷ سكان", "area / population")],
        [t("نصيب الفرد " + A.y, "Per person " + A.y), fmt(pc1, 0), t("م²", "m²"), t("أرض ÷ سكان", "area / population")],
        [t("نصيب الفرد " + hz, "Per person " + hz), fmt(pcHz, 0), t("م²", "m²"), t("متوقع", "projected")]
      ]) + svgLine([
        { label: t("الأرض الزراعية مقاسة", "Farm area measured"), color: COLORS[4], pts: hp(AGRAREA, "EG", 2000, A.y).map(function (p) { return [p[0], p[1] / 1e6]; }) },
        { label: t("الأرض الزراعية متوقعة", "Farm area projected"), color: COLORS[4], pts: projMul(A.v, A.y, gA, hz).map(function (p) { return [p[0], p[1] / 1e6]; }), dash: true },
        { label: t("السكان مقاس", "Population measured"), color: COLORS[1], pts: hp(POP, "EG", 2000, L.y).map(function (p) { return [p[0], p[1] / 1e6]; }) },
        { label: t("السكان متوقع", "Population projected"), color: COLORS[1], pts: projMul(L.v, L.y, gPop, hz).map(function (p) { return [p[0], p[1] / 1e6]; }), dash: true }
      ], { y0: 2000, y1: hz, dec: 1, aria: t("الأرض والسكان", "Land and population") }),
      f: "area(" + hz + ") = " + fmt(A.v, 0) + " × (1 + " + (gA * 100).toFixed(2) + "%)^" + n + " = " + fmt(aHz, 0) +
        "\npopulation(" + hz + ") = " + fmt(L.v, 0) + " × (1 + " + (gPop * 100).toFixed(2) + "%)^" + n + " = " + fmt(popHz, 0) +
        "\nper person(" + hz + ") = " + fmt(aHz, 0) + " ÷ " + fmt(popHz, 0) + " × 10000 = " + fmt(pcHz, 0) + " m²",
      as: t("الأرض الزراعية بيكمل نموه التاريخي، وده افتراض سخي: الأرض بتكبر بالاستصلاح، والاستصلاح بيحتاج مياه وتكلفة مش في المصدر.",
            "Farm area keeps its historical growth, a generous assumption: land grows through reclamation, which needs water and money the source does not carry."),
      cn: t("نصيب الفرد من الأرض الزراعية نزل من " + fmt(pc0, 0) + " إلى " + fmt(pc1, 0) + " م² بين 2000 و" + A.y + "، ولو المعدلين كمّلوا بيوصل " +
        fmt(pcHz, 0) + " م² سنة " + hz + ". الأرض بتزيد، والناس بتزيد أسرع، فنصيب الفرد بينزل حتى مع زيادة الأرض.",
        "Farm land per person fell from " + fmt(pc0, 0) + " to " + fmt(pc1, 0) + " m² between 2000 and " + A.y + ", and at both rates it reaches " +
        fmt(pcHz, 0) + " m² in " + hz + ". Land grows; people grow faster, so the share falls even while land rises."),
      tgtLabel: t("الهدف: نصيب الفرد " + hz + " (م²)", "Target: per person in " + hz + " (m²)"),
      tgtDefault: Math.round(pc1),
      tgtDec: 0,
      rev: function (tgt) {
        var needArea = tgt / 10000 * popHz, r = reqRate(A.v, needArea, n);
        return figs([
          [t("هدفك", "Your target"), fmt(tgt, 0), t("م²", "m²"), hz + ""],
          [t("الأرض المطلوبة", "Area needed"), compact(needArea), t("هكتار", "ha"), t("محسوبة", "computed")],
          [t("معدل نمو الأرض المطلوب", "Required area growth"), r === null ? "—" : pct(r * 100, 2), t("سنوياً", "a year"), t("محسوب", "computed")],
          [t("مقارنة بالمعدل المقاس", "Against the measured rate"), r === null ? "—" : sgn((r - gA) * 100, 2), t("نقطة مئوية", "points"), pct(gA * 100, 2) + t(" مقاس", " measured")]
        ]);
      }
    };
  }
});

scen({
  id: "wheat_land",
  t: ["هل مسار القمح بيدخل في الأرض الزراعية المصرية؟", "Does the wheat path fit inside Egypt's farm land?"],
  s: ["الأرض المطلوبة للقمح من سيناريو الاكتفاء بتتقارن بإجمالي الأرض الزراعية، والحساب العكسي بيقول أكبر مساحة قمح ممكنة.",
      "The wheat area required by the self-sufficiency scenario is compared with total farm land, and the reverse asks for the largest wheat area that could fit."],
  build: function (hz) {
    var L = latest(WHEAT, "EG"), F = latest(WHEAT_FOOD, "EG");
    var gF = chg(WHEAT_FOOD, "EG", 2000, 9999).cagr;
    var n = hz - L.y, foodHz = F.v * Math.pow(1 + gF, n);
    var yNow = yieldOf("1.1.1.1", "EG", L.y), areaNeed = foodHz / yNow;
    var areaNow = val(WHEAT_HARV, "EG", L.y), farm = latest(AGRAREA, "EG");
    var shareNow = share(areaNow, farm.v), shareNeed = share(areaNeed, farm.v);
    var maxProd = farm.v * yNow;
    return {
      html: figs([
        [t("أرض القمح " + L.y, "Wheat area " + L.y), fmt(areaNow, 0), t("هكتار", "ha"), nd(WHEAT_HARV)],
        [t("الأرض الزراعية " + farm.y, "Farm land " + farm.y), compact(farm.v), t("هكتار", "ha"), nd(AGRAREA)],
        [t("حصة القمح الآن", "Wheat share now"), pct(shareNow, 1), "%", t("من الأرض الزراعية", "of farm land")],
        [t("أرض القمح المطلوبة " + hz, "Wheat area needed " + hz), compact(areaNeed), t("هكتار", "ha"), t("محسوبة", "computed")],
        [t("حصتها المطلوبة", "Required share"), pct(shareNeed, 1), "%", t("من نفس الأرض", "of the same land")],
        [t("أقصى إنتاج لو الأرض كلها قمح", "Max output if all land were wheat"), compact(maxProd), t("طن", "tons"), t("على إنتاجية " + L.y, "at the " + L.y + " yield")],
        [t("الاستهلاك المتوقع " + hz, "Projected food use " + hz), compact(foodHz), t("طن", "tons"), t("محسوب", "computed")]
      ]) + note(t("<b>النتيجة الحسابية:</b> أرض القمح المطلوبة " + pct(shareNeed, 1) + " من كل الأرض الزراعية المصرية. ده مش سيناريو زراعي، ده حد أعلى رياضي بيقول إن مسار الاكتفاء الذاتي بالإنتاج المحلي لوحده مش ممكن من غير إنتاجية أعلى بكتير.",
             "<b>The arithmetic result:</b> the wheat area required is " + pct(shareNeed, 1) + " of all Egypt's farm land. That is not a farming scenario, it is a mathematical ceiling showing that self-sufficiency from domestic output alone is impossible without a much higher yield."), "proj"),
      f: "wheat area needed = " + fmt(foodHz, 0) + " ÷ " + fmt(yNow, 2) + " = " + fmt(areaNeed, 0) + " ha\nas a share of farm land = " + fmt(areaNeed, 0) + " ÷ " + fmt(farm.v, 0) + " × 100 = " + fmt(shareNeed, 1) + "%",
      as: t("الأرض الزراعية بتفضل زي آخر سنة منشورة، والإنتاجية زي " + L.y + ". مفيش استصلاح جديد ولا تحسن إنتاجية في الحساب.",
            "Farm land stays at its last published value and yield at its " + L.y + " level. No new reclamation and no yield gain enter the calculation."),
      cn: t("الأرض المطلوبة للقمح " + compact(areaNeed) + " هكتار، أي " + pct(shareNeed, 1) + " من الأرض الزراعية كلها، مقابل " + pct(shareNow, 1) +
        "% النهارده. لو الأرض كلها اتزرعت قمح بالإنتاجية الحالية، الإنتاج هيكون " + compact(maxProd) + " طن، وهو " +
        pct(share(maxProd, foodHz), 1) + "% من الاستهلاك المتوقع. يعني الطريق الوحيد رياضياً هو الإنتاجية، مش الأرض.",
        "The required wheat area is " + compact(areaNeed) + " ha, " + pct(shareNeed, 1) + " of all farm land, against " + pct(shareNow, 1) +
        "% today. If every hectare grew wheat at today's yield, output would be " + compact(maxProd) + " tons, " + pct(share(maxProd, foodHz), 1) +
        "% of projected food use. Arithmetically, the only route is yield, not land."),
      tgtLabel: t("الهدف: أقصى حصة للأرض الزراعية (%)", "Target: maximum share of farm land (%)"),
      tgtDefault: 35,
      tgtDec: 1,
      rev: function (v) {
        var areaAllowed = farm.v * v / 100, prodAllowed = areaAllowed * yNow;
        return figs([
          [t("حصة مسموحة", "Share allowed"), pct(v, 1), "%", ""],
          [t("أرض القمح المسموحة", "Wheat area allowed"), compact(areaAllowed), t("هكتار", "ha"), t("محسوبة", "computed")],
          [t("إنتاجها بالإنتاجية الحالية", "Output at today's yield"), compact(prodAllowed), t("طن", "tons"), t("محسوب", "computed")],
          [t("من الاستهلاك المتوقع", "Of projected food use"), pct(share(prodAllowed, foodHz), 1), "%", hz + ""],
          [t("الإنتاجية المطلوبة للاكتفاء", "Yield needed for sufficiency"), fmt(foodHz / areaAllowed, 1), t("طن/هكتار", "t/ha"), t("على نفس الأرض", "on that land")]
        ]);
      }
    };
  }
});
