/* ============================================================================
   Analyses 55 to 58: rice land against yield, the cottonseed collapse, olives
   and their processing, and the shift in the crop mix.
   ========================================================================== */
ana({
  sec: "crops",
  t: ["الأرز: مساحة بتقل وإنتاجية بتزيد", "Rice: less land, more yield per hectare"],
  s: ["المساحة نزلت والإنتاجية طلعت، والناتج إنتاج أكبر بـ16%.", "Area fell and yield rose, giving 16% more output."],
  inds: [P("1.1.1.5"), HA("1.1.1.5"), S("1.1.1.5", "135")],
  run: function () {
    var p0 = val(P("1.1.1.5"), "EG", 2000), p1 = val(P("1.1.1.5"), "EG", 2020);
    var h0 = val(HA("1.1.1.5"), "EG", 2000), h1 = val(HA("1.1.1.5"), "EG", 2020);
    if (!p0 || !p1 || !h0 || !h1) return { html: note("لا توجد بيانات كافية.") };
    var y0 = p0 / h0, y1 = p1 / h1;
    return {
      html: figs([
        [t("إنتاج 2000", "Output 2000"), compact(p0), t("طن", "tons"), ""],
        [t("إنتاج 2020", "Output 2020"), compact(p1), t("طن", "tons"), sgn((p1 / p0 - 1) * 100, 1) + "%"],
        [t("مساحة 2000", "Area 2000"), fmt(h0, 0), t("هكتار", "ha"), ""],
        [t("مساحة 2020", "Area 2020"), fmt(h1, 0), t("هكتار", "ha"), sgn((h1 / h0 - 1) * 100, 1) + "%"],
        [t("إنتاجية 2000", "Yield 2000"), fmt(y0, 2), t("طن/هكتار", "t/ha"), ""],
        [t("إنتاجية 2020", "Yield 2020"), fmt(y1, 2), t("طن/هكتار", "t/ha"), sgn((y1 / y0 - 1) * 100, 1) + "%"],
        [t("الأرض الموفَّرة", "Land released"), fmt(h0 - h1, 0), t("هكتار", "ha"), t("مساحة أقل", "less area")]
      ]),
      f: "yield(2000) = " + fmt(p0, 0) + " ÷ " + fmt(h0, 0) + " = " + fmt(y0, 2) + " t/ha\nyield(2020) = " + fmt(p1, 0) + " ÷ " + fmt(h1, 0) + " = " + fmt(y1, 2) + " t/ha" +
        "\narea released = " + fmt(h0, 0) + " − " + fmt(h1, 0) + " = " + fmt(h0 - h1, 0) + " ha",
      as: t("الأرز محصول غرق، فالمساحة بتقيس ضغط على المياه أكتر من أي محصول تاني، والمساحة المحصودة مش المساحة المزروعة.",
            "Rice is a flooded crop, so its area measures water pressure more than any other crop, and harvested area is not planted area."),
      cn: t("الأرز ضيّق مساحته " + pct(Math.abs(h1 / h0 - 1) * 100, 1) + "% وزوّد إنتاجيته " + pct((y1 / y0 - 1) * 100, 1) +
        "%، فالإنتاج زاد " + pct((p1 / p0 - 1) * 100, 1) + "% بأرض أقل بـ" + fmt(h0 - h1, 0) + " هكتار. ده عكس القمح: هنا القيد الأرض واتحل بالإنتاجية.",
        "Rice cut its area by " + pct(Math.abs(h1 / h0 - 1) * 100, 1) + "% and raised yield by " + pct((y1 / y0 - 1) * 100, 1) +
        "%, so output rose " + pct((p1 / p0 - 1) * 100, 1) + "% on " + fmt(h0 - h1, 0) + " fewer hectares. The opposite of wheat: here the land constraint was met with yield.")
    };
  },
  ex: {
    what: ["بيقيس إنتاج الأرز لكل هكتار، ويقارن المساحة قبل وبعد، ويطلّع الأرض اللي خرجت من المحصول.",
           "It measures rice output per hectare, compares area before and after, and states the land that left the crop."],
    ana: ["زي مزرعة قررت تزرع أقل وتحصد أكتر من كل فدان: الأرض اللي خرجت ممكن تروح لمحصول تاني أو تريح.", "Like a farm that planted less and harvested more per feddan: the land that left can go to another crop or rest."],
    where: ["سلاسل إنتاج ومساحة الأرز من المصدر، مصر، 2000 و2020.", "Rice output and area series from the source, Egypt, 2000 and 2020."],
    why: ["الأرز من أكتر المحاصيل استهلاكاً للمياه في مصر، فتقلّص مساحته بيحرر مياه، وده فرق مهم في بلد عند حد مياه.", "Rice is among Egypt's thirstiest crops, so its shrinking area frees water, a difference that matters in a country at its water limit."]
  }
});

ana({
  sec: "crops",
  t: ["بذرة القطن: أكبر انكماش في المحاصيل", "Cottonseed: the largest contraction among the crops"],
  s: ["الإنتاج والمساحة والتصنيع في 2000 و2020، ومقارنتهم بباقي المحاصيل.", "Output, area and processing in 2000 and 2020, against the rest of the crops."],
  inds: [P("1.1.5.3"), AR("1.1.5.3"), PROC("1.1.5.3")],
  run: function () {
    var p0 = val(P("1.1.5.3"), "EG", 2000), p1 = val(P("1.1.5.3"), "EG", 2020);
    var a0 = val(AR("1.1.5.3"), "EG", 2000), a1 = val(AR("1.1.5.3"), "EG", 2020);
    var r0 = val(PROC("1.1.5.3"), "EG", 2000), r1 = val(PROC("1.1.5.3"), "EG", 2020);
    if (!p0 || !p1) return { html: note("لا توجد بيانات كافية.") };
    var others = CROPS.filter(function (c) { return c !== "1.1.5.3"; }).map(function (c) {
      var a = val(P(c), "EG", 2000), b = val(P(c), "EG", 2020);
      return (a && b) ? (b / a - 1) * 100 : null;
    }).filter(function (x) { return x !== null; });
    var worst = minOf(others);
    return {
      html: figs([
        [t("إنتاج 2000", "Output 2000"), compact(p0), t("طن", "tons"), ""],
        [t("إنتاج 2020", "Output 2020"), compact(p1), t("طن", "tons"), sgn((p1 / p0 - 1) * 100, 1) + "%"],
        [t("مساحة مزروعة 2000", "Planted area 2000"), fmt(a0, 0), t("هكتار", "ha"), ""],
        [t("مساحة مزروعة 2020", "Planted area 2020"), fmt(a1, 0), t("هكتار", "ha"), sgn((a1 / a0 - 1) * 100, 1) + "%"],
        [t("تصنيع 2000", "Processing 2000"), compact(r0), t("طن", "tons"), ""],
        [t("تصنيع 2020", "Processing 2020"), compact(r1), t("طن", "tons"), sgn((r1 / r0 - 1) * 100, 1) + "%"],
        [t("أسوأ محصول تاني", "Worst other crop"), pct(worst, 1), "%", t("للمقارنة", "for comparison")]
      ]),
      f: "change = (" + fmt(p1, 0) + " − " + fmt(p0, 0) + ") ÷ " + fmt(p0, 0) + " × 100 = " + fmt((p1 / p0 - 1) * 100, 1) + "%" +
        "\narea change = (" + fmt(a1, 0) + " − " + fmt(a0, 0) + ") ÷ " + fmt(a0, 0) + " × 100 = " + fmt((a1 / a0 - 1) * 100, 1) + "%",
      as: t("بذرة القطن محصول تابع للقطن، فالرقم بيقيس أثر تراجع القطن مش سوق البذرة لوحدها. المصدر مابينشرش القطن نفسه.",
            "Cottonseed follows cotton, so the figure measures the retreat of cotton rather than the seed market alone. The source does not publish cotton itself."),
      cn: t("بذرة القطن نزلت " + pct(Math.abs(p1 / p0 - 1) * 100, 1) + "% في عشرين سنة، وأسوأ محصول تاني نزل " + pct(Math.abs(worst), 1) +
        "%، فده مش اتجاه عام في المحاصيل ده انكماش في محصول واحد. المساحة نزلت " + pct(Math.abs(a1 / a0 - 1) * 100, 1) +
        "%، يعني اللي نزل هو الأرض اللي كانت بتزرع قطن.",
        "Cottonseed fell " + pct(Math.abs(p1 / p0 - 1) * 100, 1) + "% in twenty years while the worst other crop fell " + pct(Math.abs(worst), 1) +
        "%, so this is one crop contracting, not a general trend. Area fell " + pct(Math.abs(a1 / a0 - 1) * 100, 1) +
        "%, meaning what left was the land that used to grow cotton.")
    };
  },
  ex: {
    what: ["بيقيس إنتاج بذرة القطن ومساحتها وتصنيعها، ويقارن انكماشها بباقي المحاصيل عشان يبان إذا كان الاتجاه عام ولا خاص.",
           "It measures cottonseed output, area and processing, and compares its contraction with the other crops to see whether the trend is general or specific."],
    ana: ["زي منتج واحد في محل بضاعته نزلت لوحدها والباقي ثابت: المشكلة في المنتج مش في السوق.", "Like one product in a shop falling while the rest hold: the problem is the product, not the market."],
    where: ["سلاسل بذرة القطن من المصدر، مصر، 2000 و2020، ومقارنة مع 19 محصولاً آخر في نفس اللقطة.", "Cottonseed series from the source, Egypt, 2000 and 2020, against 19 other crops in the same snapshot."],
    why: ["القطن محصول تصدير وتشغيل، وانكماشه بيأثر في الزيت والعليقة وفي فلاحين محتاجين محصول نقدي.", "Cotton is an export and employment crop, and its contraction affects oil and feed and the farmers who need a cash crop."]
  }
});

ana({
  sec: "crops",
  t: ["الزيتون: إنتاج بيتضاعف والتصنيع بيتضاعف 24 مرة", "Olives: output triples and processing grows 24 times"],
  s: ["الإنتاج والمساحة والتصنيع في 2000 و2020، ونسبة التصنيع من الإنتاج.", "Output, area and processing in 2000 and 2020, and processing as a share of output."],
  inds: [P("1.1.5.4"), HA("1.1.5.4"), PROC("1.1.5.4")],
  run: function () {
    var p0 = val(P("1.1.5.4"), "EG", 2000), p1 = val(P("1.1.5.4"), "EG", 2020);
    var h0 = val(HA("1.1.5.4"), "EG", 2000), h1 = val(HA("1.1.5.4"), "EG", 2020);
    var r0 = val(PROC("1.1.5.4"), "EG", 2000), r1 = val(PROC("1.1.5.4"), "EG", 2020);
    if (!p0 || !p1 || !r0 || !r1) return { html: note("لا توجد بيانات كافية.") };
    var y0 = p0 / h0, y1 = p1 / h1;
    return {
      html: figs([
        [t("إنتاج 2000", "Output 2000"), compact(p0), t("طن", "tons"), ""],
        [t("إنتاج 2020", "Output 2020"), compact(p1), t("طن", "tons"), "×" + fmt(p1 / p0, 2)],
        [t("مساحة 2000", "Area 2000"), fmt(h0, 0), t("هكتار", "ha"), ""],
        [t("مساحة 2020", "Area 2020"), fmt(h1, 0), t("هكتار", "ha"), "×" + fmt(h1 / h0, 2)],
        [t("إنتاجية 2000", "Yield 2000"), fmt(y0, 2), t("طن/هكتار", "t/ha"), ""],
        [t("إنتاجية 2020", "Yield 2020"), fmt(y1, 2), t("طن/هكتار", "t/ha"), sgn((y1 / y0 - 1) * 100, 1) + "%"],
        [t("تصنيع 2000", "Processing 2000"), compact(r0), t("طن", "tons"), pct(procShare("1.1.5.4", "EG", 2000), 1) + t(" من الإنتاج", " of output")],
        [t("تصنيع 2020", "Processing 2020"), compact(r1), t("طن", "tons"), pct(procShare("1.1.5.4", "EG", 2020), 1) + t(" من الإنتاج", " of output")]
      ]),
      f: "processing share(2000) = " + fmt(r0, 0) + " ÷ " + fmt(p0, 0) + " × 100 = " + fmt(procShare("1.1.5.4", "EG", 2000), 1) + "%" +
        "\nprocessing share(2020) = " + fmt(r1, 0) + " ÷ " + fmt(p1, 0) + " × 100 = " + fmt(procShare("1.1.5.4", "EG", 2020), 1) + "%" +
        "\nyield(2020) = " + fmt(p1, 0) + " ÷ " + fmt(h1, 0) + " = " + fmt(y1, 2) + " t/ha",
      as: t("التصنيع هنا وزن زيتون داخل المعصرة، مش لتر زيت. نسبة الزيت للزيتون مش في المصدر، فمفيش لترات هنا.",
            "Processing here is the weight of olives entering the press, not litres of oil. The oil-to-olive ratio is not in the source, so there are no litres here."),
      cn: t("الزيتون كبر " + fmt(p1 / p0, 1) + " مرة على مساحة " + fmt(h1 / h0, 1) + " مرة وإنتاجية أعلى " + pct((y1 / y0 - 1) * 100, 1) +
        "%. لكن التصنيع كبر " + fmt(r1 / r0, 0) + " مرة، ونسبته من الإنتاج طلعت من " + pct(procShare("1.1.5.4", "EG", 2000), 1) + " إلى " +
        pct(procShare("1.1.5.4", "EG", 2020), 1) + "%. التحول الحقيقي مش في الزراعة، في إن المحصول بقى يدخل معصرة.",
        "Olives grew " + fmt(p1 / p0, 1) + " times on " + fmt(h1 / h0, 1) + " times the area with yield up " + pct((y1 / y0 - 1) * 100, 1) +
        "%. Processing grew " + fmt(r1 / r0, 0) + " times, and its share of output rose from " + pct(procShare("1.1.5.4", "EG", 2000), 1) + " to " +
        pct(procShare("1.1.5.4", "EG", 2020), 1) + "%. The real change is not in the field but in the crop going to a press.")
    };
  },
  ex: {
    what: ["بيقيس الزيتون اللي بيدخل التصنيع كنسبة من المحصول، ويقارن نمو الزراعة بنمو التصنيع.", "It measures the olives entering processing as a share of the crop and compares farm growth with processing growth."],
    ana: ["زي مزرعة عنب قررت تعمل عصير بدل ما تبيع عنب: نفس الأرض، والقيمة بتتغير في المصنع مش في الحقل.", "Like a vineyard deciding to press juice instead of selling grapes: the same land, with value added at the plant rather than the field."],
    where: ["سلاسل الزيتون من المصدر، مصر، 2000 و2020.", "Olive series from the source, Egypt, 2000 and 2020."],
    why: ["لما التصنيع بيكبر أسرع من الحقل، قيمة المحصول بتتحرك جوه البلد، وده بيغيّر اللي بيستفيد من الزراعة.", "When processing grows faster than the field, value moves inside the country, changing who benefits from the crop."]
  }
});

ana({
  sec: "crops",
  t: ["تركيبة المحاصيل: إيه اللي اتغيّر في 20 سنة؟", "The crop mix: what changed in twenty years?"],
  s: ["حصة كل محصول من إجمالي وزن المحاصيل العشرين في 2000 و2020، ومؤشر التركيز.", "Each crop's share of the twenty crops' total weight in 2000 and 2020, plus a concentration index."],
  inds: CROPS.map(function (c) { return P(c); }).filter(Boolean),
  run: function () {
    var a = [], b = [], rows = [];
    CROPS.forEach(function (c) {
      var p0 = val(P(c), "EG", 2000), p1 = val(P(c), "EG", 2020);
      if (p0 !== null && p1 !== null) { a.push(p0); b.push(p1); }
    });
    if (a.length < 5) return { html: note("لا توجد بيانات كافية.") };
    var tot0 = sum(a), tot1 = sum(b);
    var h0 = hhiOf(a), h1 = hhiOf(b);
    var moves = [];
    CROPS.forEach(function (c) {
      var p0 = val(P(c), "EG", 2000), p1 = val(P(c), "EG", 2020);
      if (p0 === null || p1 === null) return;
      moves.push({ c: c, d: share(p1, tot1) - share(p0, tot0) });
    });
    moves.sort(function (x, y) { return Math.abs(y.d) - Math.abs(x.d); });
    moves.slice(0, 5).forEach(function (m) {
      rows.push([esc(cshort(P(m.c))), pct(share(val(P(m.c), "EG", 2000), tot0), 1), pct(share(val(P(m.c), "EG", 2020), tot1), 1), sgn(m.d, 1)]);
    });
    return {
      html: figs([
        [t("إجمالي الوزن 2000", "Total weight 2000"), compact(tot0), t("طن", "tons"), t("20 محصولاً", "20 crops")],
        [t("إجمالي الوزن 2020", "Total weight 2020"), compact(tot1), t("طن", "tons"), sgn((tot1 / tot0 - 1) * 100, 1) + "%"],
        [t("التركيز 2000", "Concentration 2000"), fmt(h0, 3), "", t("HHI", "HHI")],
        [t("التركيز 2020", "Concentration 2020"), fmt(h1, 3), "", t("HHI", "HHI")],
        [t("التغير في التركيز", "Change in concentration"), sgn((h1 - h0), 3), "", h1 > h0 ? t("أكثر تركيزاً", "more concentrated") : t("أكثر تنوعاً", "less concentrated")]
      ]) + tbl([t("المحصول", "Crop"), t("الحصة 2000", "Share 2000"), t("الحصة 2020", "Share 2020"), t("التغير", "Change")], rows) +
        cap(t("أكبر خمس حركات في الحصص. التركيز محسوب على حصص الوزن، ومش بيقيس القيمة ولا الغذاء، الوزن بس.",
              "The five largest share movements. Concentration is computed on weight shares; it measures neither value nor nutrition, only weight.")),
      f: "HHI = Σ share² = " + fmt(h1, 3) + "  (2020)\nΣ share² = " + fmt(h0, 3) + "  (2000)\nwhere share = crop weight ÷ total weight",
      as: t("الوزن الخام بيخلط محاصيل مختلفة في القيمة والمياه: طن قصب مش زي طن فول. المؤشر بيوصف تركيبة الوزن مش أهمية اقتصادية.",
            "Raw weight mixes crops that differ in value and water: a ton of cane is not a ton of beans. The index describes the weight mix, not economic importance."),
      cn: t("إجمالي وزن المحاصيل كبر " + pct((tot1 / tot0 - 1) * 100, 1) + "%، والتركيز " + (h1 > h0 ? "زاد" : "قل") + " من " + fmt(h0, 3) + " إلى " +
        fmt(h1, 3) + ". أكبر حركة كانت في " + (rows.length ? cshort(P(moves[0].c)) : "—") + " بحصة اتغيرت " + sgn(moves[0].d, 1) +
        " نقطة. التركيبة بتتحرك بهدوء، مش بانقلاب.",
        "Total crop weight grew " + pct((tot1 / tot0 - 1) * 100, 1) + "% and concentration " + (h1 > h0 ? "rose" : "fell") + " from " + fmt(h0, 3) + " to " +
        fmt(h1, 3) + ". The largest single move was " + (rows.length ? cshort(P(moves[0].c)) : "—") + ", a share change of " + sgn(moves[0].d, 1) +
        " points. The mix is moving quietly, not turning over.")
    };
  },
  ex: {
    what: ["بيوزع إجمالي وزن المحاصيل على كل محصول، ويقيس هل التركيبة متركزة في محصول واحد ولا موزعة.",
           "It splits total crop weight across crops and measures whether the mix is concentrated in one crop or spread out."],
    ana: ["زي سلة مشتريات: المهم مش حجم السلة، المهم إيه اللي جواها ولو نوع واحد بقى نص السلة.", "Like a shopping basket: what matters is not the size but what is in it, and whether one item became half the basket."],
    where: ["عشرون محصولاً من اللقطة، إنتاج مصر، 2000 و2020.", "Twenty crops from the snapshot, Egypt's output, 2000 and 2020."],
    why: ["تركيبة الوزن بتقول على إيه البلد معتمدة في الغذاء والمدخلات، وبتفرق لما محصول واحد ياخد أرض ومياه أكتر.", "The weight mix says what the country depends on for food and inputs, and it matters when one crop takes more land and water."]
  }
});
