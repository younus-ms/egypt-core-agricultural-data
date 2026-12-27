/* ============================================================================
   Scenarios 4 to 7: wheat losses, potatoes, soybeans, fish.
   ========================================================================== */
scen({
  id: "wheat_loss",
  t: ["الفاقد في القمح: كم طن بترجع لو الفاقد نزل لهدف؟", "Wheat losses: how many tons come back if losses fall to a target?"],
  s: ["الفاقد بعد الحصاد كنسبة من الإنتاج، والهدف نسبة تكتبها أنت، والفرق بيتقارن بالواردات.",
      "Post-harvest loss as a share of output, a target share you type, and the difference compared with imports."],
  build: function (hz) {
    var L = latest(WHEAT, "EG"), LR = lossRate("1.1.1.1", "EG", L.y);
    var loss0 = val(S("1.1.1.1", "67"), "EG", L.y);
    var imp = val(WHEAT_IMP, "EG", L.y);
    var tgt = 10;
    var saved = L.v * (LR - tgt) / 100;
    var rows = years(WHEAT, "EG").slice(-6).map(function (y) {
      var p = val(WHEAT, "EG", y), l = val(S("1.1.1.1", "67"), "EG", y), r = lossRate("1.1.1.1", "EG", y);
      return [String(y), { html: fmt(p, 0), cls: "num" }, { html: fmt(l, 0), cls: "num" }, { html: pct(r, 1), cls: "num" }];
    });
    return {
      html: figs([
        [t("إنتاج " + L.y, "Output " + L.y), compact(L.v), t("طن", "tons"), nd(WHEAT)],
        [t("الفاقد " + L.y, "Loss " + L.y), compact(loss0), t("طن", "tons"), nd(S("1.1.1.1", "67"))],
        [t("نسبة الفاقد", "Loss rate"), pct(LR, 1), "%", t("فاقد ÷ إنتاج", "loss / output")],
        [t("لو الفاقد نزل لـ" + tgt + "%", "If losses fell to " + tgt + "%"), compact(saved), t("طن مستردة", "tons recovered"), t("محسوب", "computed")],
        [t("كنسبة من الواردات", "As a share of imports"), pct(share(saved, imp), 1), "%", t("من واردات " + L.y, "of " + L.y + " imports")],
        [t("الأفق", "Horizon"), String(hz), "", t("للإشارة فقط", "reference only")]
      ]) + tbl([t("السنة", "Year"), t("الإنتاج (طن)", "Output (tons)"), t("الفاقد (طن)", "Loss (tons)"), t("نسبة الفاقد", "Loss rate")], rows) +
        cap(t("الفاقد في المصدر تقدير مبني على الإنتاج والتجارة، مش قياس ميداني، فالنسبة دي تقديرية بطبيعتها.",
              "Loss in the source is an estimate built from production and trade, not a field measurement, so this rate is an estimate by construction.")),
      f: "loss rate = " + fmt(loss0, 0) + " ÷ " + fmt(L.v, 0) + " × 100 = " + fmt(LR, 1) + "%\nrecovered = " + fmt(L.v, 0) + " × (" + fmt(LR, 1) + "% − " + tgt + "%) = " + fmt(saved, 0) + " tons\nas a share of imports = " + fmt(saved, 0) + " ÷ " + fmt(imp, 0) + " × 100 = " + fmt(share(saved, imp), 1) + "%",
      as: t("نسبة الفاقد بتتحسب على الإنتاج الكلي، ومفيش سبب نفترض إنه بينزل لوحده. الهدف " + tgt + "% افتراض لسهولة الحساب، مش توصية.",
            "The loss rate is applied to total output, and nothing here assumes it falls by itself. The " + tgt + "% target is an arithmetic convenience, not a recommendation."),
      cn: t("الفاقد في القمح وصل " + pct(LR, 1) + " من الإنتاج سنة " + L.y + "، يعني " + compact(loss0) + " طن. نزوله لـ" + tgt + "% بيرجّع " +
        compact(saved) + " طن، وده " + pct(share(saved, imp), 1) + " من واردات نفس السنة. الكمية دي مش هتحل الفجوة، لكنها أكبر من أي زيادة إنتاجية ممكنة في سنة واحدة.",
        "Wheat losses reached " + pct(LR, 1) + " of output in " + L.y + ", which is " + compact(loss0) + " tons. Falling to " + tgt + "% returns " +
        compact(saved) + " tons, " + pct(share(saved, imp), 1) + " of that year's imports. That is not enough to close the gap, but it is larger than any one-year yield gain available."),
      tgtLabel: t("الهدف: نسبة الفاقد (%)", "Target: loss rate (%)"),
      tgtDefault: tgt,
      tgtDec: 1,
      rev: function (v) {
        var sv2 = L.v * (LR - v) / 100;
        return figs([
          [t("هدف الفاقد", "Loss target"), pct(v, 1), "%", ""],
          [t("طن مستردة", "Tons recovered"), compact(sv2), t("طن", "tons"), t("محسوب", "computed")],
          [t("من الواردات", "Of imports"), pct(share(sv2, imp), 1), "%", t("محسوب", "computed")],
          [t("نسبة الفاقد المكافئة", "Equivalent loss rate"), pct(LR - share(imp * 0.5, L.v) * 100, 1), "%", t("لتغطية نصف الواردات", "to cover half of imports")]
        ]);
      }
    };
  }
});

scen({
  id: "potato",
  t: ["البطاطس: إنتاج بمعدله، والأرض اللي محتاجها", "Potatoes: output at its own rate, and the land it needs"],
  s: ["الإنتاج بيتوقع بمعدل 2000 إلى 2020، والأرض المطلوبة بتتحسب على إنتاجية " + "2020" + "، والعكس بيسأل عن الإنتاجية اللي تثبت الأرض.",
      "Output is projected at its 2000 to 2020 rate, the area needed is computed at the 2020 yield, and the reverse asks for the yield that would hold area constant."],
  build: function (hz) {
    var L = latest(WHEAT, "EG"), PT = latest(S("1.1.2.2", "100"), "EG");
    var gP = chg(S("1.1.2.2", "100"), "EG", 2000, 9999).cagr;
    var n = hz - PT.y, prodHz = PT.v * Math.pow(1 + gP, n);
    var yNow = yieldOf("1.1.2.2", "EG", PT.y), areaNow = val(S("1.1.2.2", "139"), "EG", PT.y);
    var areaNeed = prodHz / yNow;
    return {
      html: figs([
        [t("إنتاج 2000", "Output 2000"), compact(val(S("1.1.2.2", "100"), "EG", 2000)), t("طن", "tons"), ""],
        [t("إنتاج " + PT.y, "Output " + PT.y), compact(PT.v), t("طن", "tons"), ""],
        [t("معدل الإنتاج", "Output rate"), pct(gP * 100, 2), t("سنوياً", "a year"), t("محسوب", "computed")],
        [t("إنتاج " + hz, "Output " + hz), compact(prodHz), t("طن متوقع", "projected tons"), t("محسوب", "computed")],
        [t("إنتاجية " + PT.y, "Yield " + PT.y), fmt(yNow, 1), t("طن/هكتار", "t/ha"), t("محسوبة", "computed")],
        [t("الأرض المطلوبة " + hz, "Area needed " + hz), fmt(areaNeed, 0), t("هكتار", "ha"), t("على إنتاجية " + PT.y, "at the " + PT.y + " yield")],
        [t("الأرض " + PT.y, "Area " + PT.y), fmt(areaNow, 0), t("هكتار", "ha"), nd(S("1.1.2.2", "139"))]
      ]) + svgLine([{ label: t("الإنتاج مقاس", "Output measured"), color: COLORS[2], pts: hp(S("1.1.2.2", "100"), "EG", 2000, PT.y) },
                    { label: t("الإنتاج متوقع", "Output projected"), color: COLORS[2], pts: projMul(PT.v, PT.y, gP, hz), dash: true }],
        { y0: 2000, y1: hz, dec: 0, aria: t("البطاطس", "Potatoes") }),
      f: "output(" + hz + ") = " + fmt(PT.v, 0) + " × (1 + " + (gP * 100).toFixed(2) + "%)^" + n + " = " + fmt(prodHz, 0) +
        "\narea(" + hz + ") = " + fmt(prodHz, 0) + " ÷ " + fmt(yNow, 2) + " = " + fmt(areaNeed, 0) + " ha\nagainst " + fmt(areaNow, 0) + " ha in " + PT.y,
      as: t("الإنتاجية بتفضل عند رقم " + PT.y + ". ده افتراض مهم: البطاطس كبرت في العشرين سنة بالأرض مش بالإنتاجية، فلو الإنتاجية اتحسنت الحساب بيقل.",
            "Yield stays at its " + PT.y + " level. That matters: potatoes grew over twenty years through land, not yield, so any yield gain lowers this requirement."),
      cn: t("البطاطس كبرت " + fmt(PT.v / val(S("1.1.2.2", "100"), "EG", 2000), 2) + " مرة بين 2000 و" + PT.y + "، والأرض كبرت " +
        fmt(areaNow / val(S("1.1.2.2", "139"), "EG", 2000), 2) + " مرة، فالنمو كله تقريباً أرض. لو المعدل كمّل، " + hz + " محتاج " +
        fmt(areaNeed, 0) + " هكتار، أي " + sgn((areaNeed / areaNow - 1) * 100, 0) + "% فوق أرض " + PT.y + ".",
        "Potatoes grew " + fmt(PT.v / val(S("1.1.2.2", "100"), "EG", 2000), 2) + " times between 2000 and " + PT.y + " while land grew " +
        fmt(areaNow / val(S("1.1.2.2", "139"), "EG", 2000), 2) + " times, so the growth is almost all land. At the same rate, " + hz + " needs " +
        fmt(areaNeed, 0) + " ha, " + sgn((areaNeed / areaNow - 1) * 100, 0) + "% above the " + PT.y + " area."),
      tgtLabel: t("الهدف: إنتاج " + hz + " (طن)", "Target: output in " + hz + " (tons)"),
      tgtDefault: Math.round(PT.v),
      tgtDec: 0,
      rev: function (tgt) {
        var needYield = tgt / areaNow, needArea = tgt / yNow, r = reqRate(PT.v, tgt, n);
        return figs([
          [t("هدفك", "Your target"), fmt(tgt, 0), t("طن", "tons"), hz + ""],
          [t("الإنتاجية المطلوبة بنفس الأرض", "Yield needed on today's area"), fmt(needYield, 2), t("طن/هكتار", "t/ha"), t("محسوبة", "computed")],
          [t("الأرض المطلوبة بنفس الإنتاجية", "Area needed at today's yield"), fmt(needArea, 0), t("هكتار", "ha"), t("محسوبة", "computed")],
          [t("معدل النمو المطلوب", "Required growth"), r === null ? "—" : pct(r * 100, 2), t("سنوياً", "a year"), t("محسوب", "computed")]
        ]);
      }
    };
  }
});

scen({
  id: "soy",
  t: ["فول الصويا: واردات بمعدلها، وإنتاج بيلزمها إيه", "Soybeans: imports at their rate, and what output would take"],
  s: ["الواردات بقت 16.8 ضعف في عشرين سنة. الحساب بيكمل المعدل، والعكس بيسأل عن إنتاج محلي يثبت الواردات.",
      "Imports rose 16.8 times in twenty years. The scenario continues that rate, and the reverse asks what domestic output would hold imports flat."],
  build: function (hz) {
    var I = latest(S("1.1.5.1", "43"), "EG"), P = latest(S("1.1.5.1", "100"), "EG");
    var gI = chg(S("1.1.5.1", "43"), "EG", 2000, 9999).cagr;
    var gP = chg(S("1.1.5.1", "100"), "EG", 2001, 9999).cagr;
    var n = hz - I.y, impHz = I.v * Math.pow(1 + gI, n);
    var sh = importShare("1.1.5.1", "EG", I.y);
    return {
      html: figs([
        [t("واردات 2000", "Imports 2000"), compact(val(S("1.1.5.1", "43"), "EG", 2000)), t("طن", "tons"), ""],
        [t("واردات " + I.y, "Imports " + I.y), compact(I.v), t("طن", "tons"), ""],
        [t("معدل الواردات", "Import rate"), pct(gI * 100, 2), t("سنوياً", "a year"), t("محسوب", "computed")],
        [t("إنتاج " + I.y, "Output " + I.y), compact(P.v), t("طن", "tons"), t("محلي", "domestic")],
        [t("حصة الواردات", "Import share"), pct(sh, 1), "%", t("من المتاح", "of availability")],
        [t("واردات " + hz, "Imports " + hz), compact(impHz), t("طن متوقع", "projected tons"), t("محسوب", "computed")]
      ]) + svgLine([{ label: t("واردات الصويا مقاسة", "Soybean imports measured"), color: COLORS[5], pts: hp(S("1.1.5.1", "43"), "EG", 2000, I.y) },
                    { label: t("واردات الصويا متوقعة", "Soybean imports projected"), color: COLORS[5], pts: projMul(I.v, I.y, gI, hz), dash: true },
                    { label: t("الإنتاج المحلي مقاس", "Domestic output measured"), color: COLORS[0], pts: hp(S("1.1.5.1", "100"), "EG", 2000, P.y) },
                    { label: t("الإنتاج المحلي متوقع", "Domestic output projected"), color: COLORS[0], pts: projMul(P.v, P.y, gP, hz), dash: true }],
        { y0: 2000, y1: hz, dec: 0, aria: t("الصويا", "Soybeans") }) +
        cap(t("الفرق في الحجم بين الخطين هو المشكلة: الإنتاج المحلي بالآلاف، والواردات بالملايين. الرسم بيقيس الاتجاه مش الحجم النسبي.",
              "The gap in size between the two lines is the point: domestic output is in thousands, imports in millions. The chart measures direction, not relative size.")),
      f: "imports(" + hz + ") = " + fmt(I.v, 0) + " × (1 + " + (gI * 100).toFixed(2) + "%)^" + n + " = " + fmt(impHz, 0) +
        "\nimport share = " + fmt(I.v, 0) + " ÷ (" + fmt(P.v, 0) + " + " + fmt(I.v, 0) + ") × 100 = " + fmt(sh, 1) + "%",
      as: t("الطلب على الصويا بيكمل بنفس معدل الواردات، والإنتاج المحلي بيكمل بمعدله الصغير. مفيش تغير في الإنتاجية ولا في الاستهلاك للفرد.",
            "Soybean demand keeps the import rate and domestic output keeps its small rate. Yield and per-person consumption do not change."),
      cn: t("الواردات بقت " + fmt(I.v / val(S("1.1.5.1", "43"), "EG", 2000), 1) + " ضعف، والإنتاج المحلي فضل " + compact(P.v) + " طن، أي " + pct(sh, 1) +
        " من المتاح مستورد. النسبة دي هي أعلى اعتماد خارجي في كل السلع اللي المصدر بيغطيها لمصر.",
        "Imports became " + fmt(I.v / val(S("1.1.5.1", "43"), "EG", 2000), 1) + " times larger while domestic output stayed at " + compact(P.v) + " tons, so " + pct(sh, 1) +
        " of availability is imported. That is the highest foreign dependence among all commodities the source covers for Egypt."),
      tgtLabel: t("الهدف: واردات " + hz + " (طن)", "Target: imports in " + hz + " (tons)"),
      tgtDefault: Math.round(I.v),
      tgtDec: 0,
      rev: function (tgt) {
        var needOut = P.v + (impHz - tgt), r = reqRate(P.v, needOut, n);
        return figs([
          [t("هدف الواردات", "Import target"), fmt(tgt, 0), t("طن", "tons"), hz + ""],
          [t("الإنتاج المطلوب", "Output needed"), compact(needOut), t("طن", "tons"), t("محسوب", "computed")],
          [t("معدل نمو الإنتاج المطلوب", "Required output growth"), r === null ? "—" : pct(r * 100, 1), t("سنوياً", "a year"), t("محسوب", "computed")],
          [t("الضرب المطلوب للإنتاج", "Output multiple needed"), fmt(needOut / P.v, 1), "×", t("مقارنة بـ" + I.y, "against " + I.y)]
        ]);
      }
    };
  }
});

scen({
  id: "fish",
  t: ["الأسماك: الاستزراع بمعدله، وهل المعدل ده ممكن يكمّل", "Fish: aquaculture at its rate, and whether that rate can continue"],
  s: ["الاستزراع كبر 52 ضعف في عشرين سنة. الحساب بيكمل المعدل ويقارنه بالمصيد الطبيعي، والعكس بيسأل عن سنين الوصول لهدف.",
      "Aquaculture grew 52 times in twenty years. The scenario continues that rate, compares it with wild landings, and the reverse asks how many years a target needs."],
  build: function (hz) {
    var A = latest(AQUA, "EG"), F = latest(FISH, "EG");
    var gA = chg(AQUA, "EG", 2000, 9999).cagr;
    var n = hz - A.y, aHz = A.v * Math.pow(1 + gA, n);
    var total2020 = A.v + F.v;
    return {
      html: figs([
        [t("استزراع 2000", "Aquaculture 2000"), compact(val(AQUA, "EG", 2000)), t("طن", "tons"), nd(AQUA)],
        [t("استزراع " + A.y, "Aquaculture " + A.y), compact(A.v), t("طن", "tons"), nd(AQUA)],
        [t("معدل الاستزراع", "Aquaculture rate"), pct(gA * 100, 1), t("سنوياً", "a year"), t("محسوب", "computed")],
        [t("مضاعفة كل", "Doubles every"), fmt(Math.log(2) / Math.log(1 + gA), 1), t("سنة", "years"), t("محسوب", "computed")],
        [t("استزراع " + hz, "Aquaculture " + hz), compact(aHz), t("طن متوقع", "projected tons"), t("محسوب", "computed")],
        [t("المصيد الطبيعي " + F.y, "Wild landings " + F.y), compact(F.v), t("طن", "tons"), nd(FISH)],
        [t("إجمالي الأسماك " + A.y, "Total fish " + A.y), compact(total2020), t("طن", "tons"), t("استزراع + مصيد", "farm + catch")]
      ]) + svgLine([{ label: t("الاستزراع مقاس", "Aquaculture measured"), color: COLORS[4], pts: hp(AQUA, "EG", 2000, A.y) },
                    { label: t("الاستزراع متوقع", "Aquaculture projected"), color: COLORS[4], pts: projMul(A.v, A.y, gA, hz), dash: true },
                    { label: t("المصيد الطبيعي مقاس", "Wild landings measured"), color: COLORS[1], pts: hp(FISH, "EG", 2000, F.y) }],
        { y0: 2000, y1: hz, dec: 0, aria: t("الأسماك", "Fish") }) +
        cap(t("المصيد الطبيعي مرسوم لآخر سنة منشورة فقط، مش متوقع، لأنه مش بيتحرك بمعدل ثابت.",
              "Wild landings are drawn to their last published year only, not projected, because they do not move at a constant rate.")),
      f: "aquaculture(" + hz + ") = " + fmt(A.v, 0) + " × (1 + " + (gA * 100).toFixed(2) + "%)^" + n + " = " + fmt(aHz, 0) +
        "\ndoubling time = ln(2) ÷ ln(1 + " + (gA).toFixed(4) + ") = " + fmt(Math.log(2) / Math.log(1 + gA), 2) + " years",
      as: t("الاستزراع بيكمل بنفس المعدل التاريخي. ده افتراض ضعيف بالتصميم: المعدلات العالية مش بتكمل، والحساب هنا بيوضح النقطة اللي المعدل بيفقد عندها المعنى.",
            "Aquaculture keeps its historical rate. That is a weak assumption by design: high rates do not persist, and the calculation shows where the rate stops meaning anything."),
      cn: t("الاستزراع كبر " + fmt(A.v / val(AQUA, "EG", 2000), 0) + " ضعف بين 2000 و" + A.y + "، بمعدل " + pct(gA * 100, 1) +
        " في السنة، أي مضاعفة كل " + fmt(Math.log(2) / Math.log(1 + gA), 1) + " سنة. لو كمّل، " + hz + " يشوف " + compact(aHz) +
        " طن، وده أكبر من أي رقم سمك في المنطقة، فالمعدل ده مش قابل للاستمرار، وهو نفسه الرسالة: النمو كان من قاعدة صغيرة جداً.",
        "Aquaculture grew " + fmt(A.v / val(AQUA, "EG", 2000), 0) + " times between 2000 and " + A.y + ", " + pct(gA * 100, 1) +
        " a year, doubling every " + fmt(Math.log(2) / Math.log(1 + gA), 1) + " years. Continued, it reaches " + compact(aHz) +
        " tons in " + hz + ", more than any fish figure in the region, so the rate cannot hold. That is the point: the growth came from a very small base."),
      tgtLabel: t("الهدف: إنتاج استزراع (طن)", "Target: aquaculture output (tons)"),
      tgtDefault: Math.round(total2020),
      tgtDec: 0,
      rev: function (tgt) {
        var yrs = reqYears(A.v, tgt, gA);
        return figs([
          [t("هدفك", "Your target"), fmt(tgt, 0), t("طن", "tons"), ""],
          [t("سنين الوصول بمعدل الاستزراع", "Years to reach it at that rate"), yrs === null ? "—" : fmt(yrs, 1), t("سنة", "years"), t("من " + A.y, "from " + A.y)],
          [t("السنة", "Year reached"), yrs === null ? "—" : String(Math.round(A.y + yrs)), "", t("محسوبة", "computed")],
          [t("الضرب عن " + A.y, "Multiple of " + A.y), fmt(tgt / A.v, 1), "×", ""]
        ]);
      }
    };
  }
});
