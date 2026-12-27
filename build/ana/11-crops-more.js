/* ============================================================================
   Analyses 51 to 54: crops. Growth split into land and yield, potatoes,
   onions, and the sugar shift from cane to beet.
   ========================================================================== */
ana({
  sec: "crops",
  t: ["القمح: النمو جه من الأرض ولا من الإنتاجية؟", "Wheat: did growth come from land or from yield?"],
  s: ["تفكيك التغير في الإنتاج إلى جزء من المساحة المحصودة وجزء من الإنتاجية، بالأطنان.",
      "The change in output split into a harvested-area part and a yield part, in tons."],
  inds: [WHEAT, WHEAT_HARV],
  run: function () {
    var p0 = val(WHEAT, "EG", 2000), p1 = val(WHEAT, "EG", 2020);
    var h0 = val(WHEAT_HARV, "EG", 2000), h1 = val(WHEAT_HARV, "EG", 2020);
    if (p0 === null || p1 === null || !h0 || !h1) return { html: note("لا توجد بيانات كافية.") };
    var y0 = p0 / h0, y1 = p1 / h1, d = p1 - p0;
    var fromArea = (h1 - h0) * y0, fromYield = (y1 - y0) * h1;
    return {
      html: figs([
        [t("إنتاج 2000", "Output 2000"), compact(p0), t("طن", "tons"), ""],
        [t("إنتاج 2020", "Output 2020"), compact(p1), t("طن", "tons"), ""],
        [t("التغير", "Change"), compact(d), t("طن", "tons"), sgn((d / p0) * 100, 1) + "%"],
        [t("إنتاجية 2000", "Yield 2000"), fmt(y0, 2), t("طن/هكتار", "t/ha"), t("محسوبة", "computed")],
        [t("إنتاجية 2020", "Yield 2020"), fmt(y1, 2), t("طن/هكتار", "t/ha"), t("محسوبة", "computed")],
        [t("من المساحة", "From area"), compact(fromArea), t("طن", "tons"), pct(share(fromArea, d), 0) + t(" من التغير", " of the change")],
        [t("من الإنتاجية", "From yield"), compact(fromYield), t("طن", "tons"), pct(share(fromYield, d), 0) + t(" من التغير", " of the change")]
      ]),
      f: "output = harvested area × yield\n" + fmt(h0, 0) + " × " + fmt(y0, 3) + " = " + fmt(p0, 0) + "   (2000)\n" + fmt(h1, 0) + " × " + fmt(y1, 3) + " = " + fmt(p1, 0) + "   (2020)" +
        "\narea effect = (" + fmt(h1, 0) + " − " + fmt(h0, 0) + ") × " + fmt(y0, 3) + " = " + fmt(fromArea, 0) +
        "\nyield effect = (" + fmt(y1, 3) + " − " + fmt(y0, 3) + ") × " + fmt(h1, 0) + " = " + fmt(fromYield, 0),
      as: t("التفكيك بيفترض إن المساحة والإنتاجية بيتحركوا لوحدهم، ومابيوضحش السبب: مش بيقول ليه الأرض زادت ولا ليه الإنتاجية ثبتت.",
            "The split assumes area and yield move independently and says nothing about cause: not why land grew, and not why yield did not."),
      cn: t("من " + compact(d) + " طن زيادة في عشرين سنة، " + pct(share(fromArea, d), 0) + "% جايين من أرض أكتر و" + pct(share(fromYield, d), 0) +
        "% من إنتاجية أعلى. الإنتاجية فضلت عند " + fmt(y0, 1) + " إلى " + fmt(y1, 1) + " طن/هكتار، فمصر كبرت محصول القمح بأرضها مش بإنتاجيتها، وده بيفسر ليه الأرض والمساحة بقوا القيد.",
        "Of the " + compact(d) + " ton increase over twenty years, " + pct(share(fromArea, d), 0) + "% came from more land and " + pct(share(fromYield, d), 0) +
        "% from higher yield. Yield stayed between " + fmt(y0, 1) + " and " + fmt(y1, 1) + " t/ha, so Egypt grew its wheat with land rather than yield, which is why land became the constraint.")
    };
  },
  ex: {
    what: ["بيقسم الزيادة في الإنتاج لنصين: نص جاي من زراعة أرض أكتر، ونص جاي من إنتاجية أعلى للهكتار.",
           "It splits the rise in output into two parts: more hectares planted, and more output per hectare."],
    ana: ["زي محل بيبيع أكتر: يا بيبيع أكتر لأن المحل كبر، يا لأنه بقى بيبيع أكتر للمتر. الاتنين بيزودوا الإيراد، بس واحد بس مستدام على المدى الطويل.",
          "Like a shop selling more: either the shop got bigger or each square metre sells more. Both raise revenue, but only one keeps working long term."],
    where: ["سلسلة الإنتاج والمساحة المحصودة للقمح من المصدر، مصر، 2000 و2020.", "Wheat output and harvested area from the source, Egypt, 2000 and 2020."],
    why: ["لو النمو كله من الأرض، فكل طن زيادة بيكلف أرض ومياه، والقيد بيبقى الأرض. لو من الإنتاجية، القيد بيبقى التقنية.", "If growth is all land, every extra ton costs land and water and land becomes the limit. If it is yield, technology is the limit."]
  }
});

ana({
  sec: "crops",
  t: ["البطاطس: أرض أكتر بنفس الإنتاجية", "Potatoes: more land at the same yield"],
  s: ["الإنتاج كبر 3.8 مرة والمساحة 3.7 مرة، والحساب بيقول الأرض اللي اتوفّرت من تحسن الإنتاجية.",
      "Output grew 3.8 times and area 3.7 times, and the calculation shows how much land the yield gain saved."],
  inds: [P("1.1.2.2"), HA("1.1.2.2")],
  run: function () {
    var p0 = val(P("1.1.2.2"), "EG", 2000), p1 = val(P("1.1.2.2"), "EG", 2020);
    var h0 = val(HA("1.1.2.2"), "EG", 2000), h1 = val(HA("1.1.2.2"), "EG", 2020);
    if (!p0 || !p1 || !h0 || !h1) return { html: note("لا توجد بيانات كافية.") };
    var y0 = p0 / h0, y1 = p1 / h1;
    var areaAtOldYield = p1 / y0;
    return {
      html: figs([
        [t("إنتاج 2000", "Output 2000"), compact(p0), t("طن", "tons"), ""],
        [t("إنتاج 2020", "Output 2020"), compact(p1), t("طن", "tons"), "×" + fmt(p1 / p0, 2)],
        [t("مساحة 2000", "Area 2000"), fmt(h0, 0), t("هكتار", "ha"), ""],
        [t("مساحة 2020", "Area 2020"), fmt(h1, 0), t("هكتار", "ha"), "×" + fmt(h1 / h0, 2)],
        [t("إنتاجية 2000", "Yield 2000"), fmt(y0, 1), t("طن/هكتار", "t/ha"), ""],
        [t("إنتاجية 2020", "Yield 2020"), fmt(y1, 1), t("طن/هكتار", "t/ha"), sgn((y1 / y0 - 1) * 100, 1) + "%"],
        [t("أرض كانت مطلوبة", "Land it would have taken"), fmt(areaAtOldYield, 0), t("هكتار", "ha"), t("بإنتاجية 2000", "at the 2000 yield")],
        [t("أرض اتوفّرت", "Land saved"), fmt(areaAtOldYield - h1, 0), t("هكتار", "ha"), t("الفرق", "difference")]
      ]),
      f: "yield(2000) = " + fmt(p0, 0) + " ÷ " + fmt(h0, 0) + " = " + fmt(y0, 2) + " t/ha\nyield(2020) = " + fmt(p1, 0) + " ÷ " + fmt(h1, 0) + " = " + fmt(y1, 2) + " t/ha" +
        "\narea needed at the 2000 yield = " + fmt(p1, 0) + " ÷ " + fmt(y0, 2) + " = " + fmt(areaAtOldYield, 0) + " ha\nsaved = " + fmt(areaAtOldYield, 0) + " − " + fmt(h1, 0) + " = " + fmt(areaAtOldYield - h1, 0) + " ha",
      as: t("الإنتاجية محسوبة من الإنتاج مقسوماً على المساحة المحصودة في نفس السنة، مش منشورة، والمصدر مابينشرش أصناف ولا تقاوي.",
            "Yield is computed as output over harvested area in the same year, not published, and the source carries no varieties or seed detail."),
      cn: t("البطاطس كبرت " + fmt(p1 / p0, 2) + " مرة، لكن " + pct(share((h1 - h0) * y0, p1 - p0), 0) + "% من الزيادة جاي من أرض، والإنتاجية زادت " +
        fmt(y1 / y0, 2) + " مرة بس. تحسن الإنتاجية وفّر " + fmt(areaAtOldYield - h1, 0) + " هكتار، أي " + pct(share(areaAtOldYield - h1, h1), 1) +
        "% من الأرض المستخدمة. محصول بياخد أرض كتير مقابل مكسب إنتاجية صغير.",
        "Potatoes grew " + fmt(p1 / p0, 2) + " times, but " + pct(share((h1 - h0) * y0, p1 - p0), 0) + "% of the increase came from land while yield rose only " +
        fmt(y1 / y0, 2) + " times. The yield gain saved " + fmt(areaAtOldYield - h1, 0) + " ha, " + pct(share(areaAtOldYield - h1, h1), 1) +
        "% of the land used. A crop that takes a lot of land for a small productivity gain.")
    };
  },
  ex: {
    what: ["بيقارن الأرض اللي استُخدمت فعلاً بالأرض اللي كانت هتستخدم لو الإنتاجية فضلت زي 2000، والفرق هو اللي وفّره تحسن الإنتاجية.",
           "It compares the land actually used with the land that would have been needed at the 2000 yield; the difference is what better yield saved."],
    ana: ["زي عربية بتشيل أكتر: لو الحمولة زادت، عدد الرحلات بيقل. هنا الرحلات هي الهكتارات.", "Like a truck carrying more: if the load per trip rises, fewer trips are needed. Here the trips are hectares."],
    where: ["سلاسل إنتاج ومساحة البطاطس من المصدر، مصر، 2000 و2020.", "Potato output and area series from the source, Egypt, 2000 and 2020."],
    why: ["الأرض والمياه هما القيد الحقيقي في مصر، فمحصول بيكبر بالأرض بيكلّف أكتر من محصول بيكبر بالإنتاجية.", "Land and water are the real constraint in Egypt, so a crop growing through land costs more than one growing through yield."]
  }
});

ana({
  sec: "crops",
  t: ["البصل: إنتاج أكبر وإنتاجية أقل", "Onions: more output, lower yield"],
  s: ["المساحة تضاعفت ثلاث مرات والإنتاجية نزلت، والحساب بيقول الإنتاج كان هيكون كام لو الإنتاجية ثبتت.",
      "Area tripled while yield fell; the calculation shows what output would have been at the 2000 yield."],
  inds: [P("1.1.6.2"), HA("1.1.6.2")],
  run: function () {
    var p0 = val(P("1.1.6.2"), "EG", 2000), p1 = val(P("1.1.6.2"), "EG", 2020);
    var h0 = val(HA("1.1.6.2"), "EG", 2000), h1 = val(HA("1.1.6.2"), "EG", 2020);
    if (!p0 || !p1 || !h0 || !h1) return { html: note("لا توجد بيانات كافية.") };
    var y0 = p0 / h0, y1 = p1 / h1, would = h1 * y0;
    return {
      html: figs([
        [t("إنتاج 2000", "Output 2000"), compact(p0), t("طن", "tons"), ""],
        [t("إنتاج 2020", "Output 2020"), compact(p1), t("طن", "tons"), "×" + fmt(p1 / p0, 2)],
        [t("مساحة 2000", "Area 2000"), fmt(h0, 0), t("هكتار", "ha"), ""],
        [t("مساحة 2020", "Area 2020"), fmt(h1, 0), t("هكتار", "ha"), "×" + fmt(h1 / h0, 2)],
        [t("إنتاجية 2000", "Yield 2000"), fmt(y0, 1), t("طن/هكتار", "t/ha"), ""],
        [t("إنتاجية 2020", "Yield 2020"), fmt(y1, 1), t("طن/هكتار", "t/ha"), sgn((y1 / y0 - 1) * 100, 1) + "%"],
        [t("الإنتاج لو الإنتاجية ثبتت", "Output at the old yield"), compact(would), t("طن", "tons"), t("على مساحة 2020", "on the 2020 area")],
        [t("الفرق", "Difference"), compact(would - p1), t("طن", "tons"), pct(share(would - p1, p1), 1) + t(" من الإنتاج", " of output")]
      ]),
      f: "yield(2000) = " + fmt(p0, 0) + " ÷ " + fmt(h0, 0) + " = " + fmt(y0, 2) + " t/ha\nyield(2020) = " + fmt(p1, 0) + " ÷ " + fmt(h1, 0) + " = " + fmt(y1, 2) + " t/ha" +
        "\noutput at the old yield = " + fmt(h1, 0) + " × " + fmt(y0, 2) + " = " + fmt(would, 0) + " tons",
      as: t("المساحة المحصودة هي المقياس، والبصل محصول بيتزرع أكتر من دورة في السنة في مناطق مختلفة، فالمساحة السنوية مش مساحة أرض فريدة.",
            "Harvested area is the measure, and onions are planted in more than one cycle a year in different areas, so the annual area is not unique land."),
      cn: t("البصل كبر " + fmt(p1 / p0, 2) + " مرة بالأرض: المساحة " + fmt(h1 / h0, 2) + " مرة والإنتاجية " + sgn((y1 / y0 - 1) * 100, 1) +
        "%. لو الإنتاجية فضلت زي 2000، كان الإنتاج وصل " + compact(would) + " طن، أي " + compact(would - p1) + " طن أكتر. النمو بالأرض ساعات بيخفي تدهور في الإنتاجية.",
        "Onion output grew " + fmt(p1 / p0, 2) + " times through land: area " + fmt(h1 / h0, 2) + " times and yield " + sgn((y1 / y0 - 1) * 100, 1) +
        "%. At the 2000 yield, output would have reached " + compact(would) + " tons, " + compact(would - p1) + " tons more. Growth through land can hide a fall in productivity.")
    };
  },
  ex: {
    what: ["بيقيس إنتاج البصل لكل هكتار ويقارنه بأول سنة، ويحسب الفرق في الإنتاج لو الإنتاجية ما اتغيرتش.",
           "It measures onion output per hectare against the first year and computes the output difference had yield held."],
    ana: ["زي أرض زارعها أكتر بس الحصاد لكل فدان أقل: المحصول الكلي ممكن يزيد، والمكسب جاي من مساحة أكبر مش من شغل أحسن.",
          "Like planting more land while each feddan yields less: total output can rise, with the gain coming from area rather than better work."],
    where: ["سلاسل إنتاج ومساحة البصل من المصدر، مصر، 2000 و2020.", "Onion output and area series from the source, Egypt, 2000 and 2020."],
    why: ["الإنتاجية النازلة معناها إن كل هكتار بياخد نفس المياه والشغل وبيدي أقل، وده بياكل من الأرض والمياه على المدى الطويل.", "Falling yield means each hectare takes the same water and work and gives less, which eats into land and water over time."]
  }
});

ana({
  sec: "crops",
  t: ["السكر: التحول من القصب للبنجر", "Sugar: the shift from cane to beet"],
  s: ["حصة البنجر من مساحة وإنتاج محصولي السكر في 2000 و2020.", "The beet share of sugar-crop area and output in 2000 and 2020."],
  inds: [P("1.1.3.1"), P("1.1.3.2"), HA("1.1.3.1"), HA("1.1.3.2")],
  run: function () {
    var c0 = val(P("1.1.3.1"), "EG", 2000), c1 = val(P("1.1.3.1"), "EG", 2020);
    var b0 = val(P("1.1.3.2"), "EG", 2000), b1 = val(P("1.1.3.2"), "EG", 2020);
    var ca0 = val(HA("1.1.3.1"), "EG", 2000), ca1 = val(HA("1.1.3.1"), "EG", 2020);
    var ba0 = val(HA("1.1.3.2"), "EG", 2000), ba1 = val(HA("1.1.3.2"), "EG", 2020);
    if (!c0 || !c1 || !b0 || !b1) return { html: note("لا توجد بيانات كافية.") };
    return {
      html: figs([
        [t("القصب 2000", "Cane 2000"), compact(c0), t("طن", "tons"), ""],
        [t("القصب 2020", "Cane 2020"), compact(c1), t("طن", "tons"), sgn((c1 / c0 - 1) * 100, 1) + "%"],
        [t("البنجر 2000", "Beet 2000"), compact(b0), t("طن", "tons"), ""],
        [t("البنجر 2020", "Beet 2020"), compact(b1), t("طن", "tons"), sgn((b1 / b0 - 1) * 100, 1) + "%"],
        [t("حصة البنجر من الوزن 2000", "Beet share of weight 2000"), pct(share(b0, b0 + c0), 1), "%", ""],
        [t("حصة البنجر من الوزن 2020", "Beet share of weight 2020"), pct(share(b1, b1 + c1), 1), "%", sgn((share(b1, b1 + c1) - share(b0, b0 + c0)), 1) + t(" نقطة", " points")],
        [t("حصة البنجر من المساحة 2020", "Beet share of area 2020"), pct(share(ba1, ba1 + ca1), 1), "%", t("مساحة محصودة", "harvested area")]
      ]) + svgStack([
        { label: "2000", parts: [{ label: t("قصب", "cane"), v: c0, color: COLORS[0] }, { label: t("بنجر", "beet"), v: b0, color: COLORS[3] }] },
        { label: "2020", parts: [{ label: t("قصب", "cane"), v: c1, color: COLORS[0] }, { label: t("بنجر", "beet"), v: b1, color: COLORS[3] }] }
      ], { aria: t("تركيبة محصولي السكر", "Sugar crop mix") }),
      f: "beet share(2020) = " + fmt(b1, 0) + " ÷ (" + fmt(b1, 0) + " + " + fmt(c1, 0) + ") × 100 = " + fmt(share(b1, b1 + c1), 1) + "%\nbeet share(2000) = " + fmt(b0, 0) + " ÷ (" + fmt(b0, 0) + " + " + fmt(c0, 0) + ") × 100 = " + fmt(share(b0, b0 + c0), 1) + "%",
      as: t("المقارنة بالوزن الخام للمحصولين، والبنجر بيطلع سكر بنسبة أعلى من القصب لكل طن، فحصة السكر الحقيقية أعلى من حصة الوزن دي.",
            "The comparison is by raw crop weight, and beet yields more sugar per ton than cane, so the real sugar share is higher than this weight share."),
      cn: t("القصب شبه ثابت (" + sgn((c1 / c0 - 1) * 100, 1) + "%) والبنجر كبر " + fmt(b1 / b0, 1) + " مرة، فحصة البنجر من الوزن طلعت من " +
        pct(share(b0, b0 + c0), 1) + " إلى " + pct(share(b1, b1 + c1), 1) + "%. القصب محصول طويل الدورة وكثيف المياه، والتحول ده بيحرّك الطلب على المياه في اتجاه مختلف عن القصب.",
        "Cane is almost flat (" + sgn((c1 / c0 - 1) * 100, 1) + "%) while beet grew " + fmt(b1 / b0, 1) + " times, so the beet share of weight rose from " +
        pct(share(b0, b0 + c0), 1) + " to " + pct(share(b1, b1 + c1), 1) + "%. Cane is a long-cycle, water-heavy crop, and this shift moves water demand in a different direction than cane.")
    };
  },
  ex: {
    what: ["بيقارن محصولي السكر بالوزن وبالمساحة، ويقول مين كبر ومين ثبت، ومين بقى له الوزن الأكبر.",
           "It compares the two sugar crops by weight and area, saying which grew, which stayed flat and which now carries more weight."],
    ana: ["زي محل غير تشكيلة البضاعة: نفس الرف، بس النسبة بين المنتجين اتغيرت، وده بيغيّر التكلفة والمخاطر.", "Like a shop changing its product mix: the same shelf, but the ratio between two products changed, which changes cost and risk."],
    where: ["سلاسل إنتاج ومساحة القصب والبنجر من المصدر، مصر، 2000 و2020.", "Cane and beet output and area series from the source, Egypt, 2000 and 2020."],
    why: ["القصب والبنجر مختلفين في المياه ومدة الدورة ومكان الزراعة، فالتحول بينهم تحول في الموارد مش في الأرقام بس.", "Cane and beet differ in water, cycle length and where they grow, so a shift between them is a shift in resources, not only in numbers."]
  }
});
