/* ============================================================================
   Analyses 77 to 80: people. Farm workers per hectare, farm workers against
   the labour force, households, and poverty against underweight.
   ========================================================================== */
ana({
  sec: "people",
  t: ["الأرض لكل عامل زراعي", "Farm land per farm worker"],
  s: ["الأرض الزراعية مقسومة على عدد العاملين في الزراعة، 2000 و2020.", "Farm land divided by the number of farm workers, 2000 and 2020."],
  inds: [AGRAREA, WORKERS],
  run: function () {
    var a0 = val(AGRAREA, "EG", 2000), a1 = val(AGRAREA, "EG", 2020);
    var w0 = val(WORKERS, "EG", 2000), w1 = val(WORKERS, "EG", 2020);
    if (!a0 || !a1 || !w0 || !w1) return { html: note("لا توجد بيانات كافية.") };
    var ha0 = a0 / w0, ha1 = a1 / w1;
    return {
      html: figs([
        [t("أرض زراعية 2000", "Farm land 2000"), compact(a0), t("هكتار", "ha"), ""],
        [t("أرض زراعية 2020", "Farm land 2020"), compact(a1), t("هكتار", "ha"), sgn((a1 / a0 - 1) * 100, 1) + "%"],
        [t("عاملون 2000", "Workers 2000"), compact(w0), t("عامل", "workers"), ""],
        [t("عاملون 2020", "Workers 2020"), compact(w1), t("عامل", "workers"), sgn((w1 / w0 - 1) * 100, 1) + "%"],
        [t("هكتار لكل عامل 2000", "Hectares per worker 2000"), fmt(ha0, 3), t("هكتار", "ha"), ""],
        [t("هكتار لكل عامل 2020", "Hectares per worker 2020"), fmt(ha1, 3), t("هكتار", "ha"), sgn((ha1 / ha0 - 1) * 100, 1) + "%"]
      ]) + note(t("<b>على الرقم:</b> سلسلة العاملين الزراعيين بتقفز من 17.3 مليون سنة 2018 إلى 22.4 ثم 28.7 مليون سنة 2020، وقيمتها سنة 2000 كانت 43.8 مليون، أي 68% من سكان مصر. الرقم ده أقرب لتعداد السكان الزراعيين منه لعدد العاملين، فالمستخدم هنا كنسبة اتجاه مش كعدد عمال.",
             "<b>On the figure:</b> the farm-worker series jumps from 17.3 million in 2018 to 22.4 and then 28.7 million in 2020, and its 2000 value was 43.8 million, or 68% of Egypt's population. That is closer to an agricultural population count than a worker count, so it is used here as a ratio in direction, not as a head count."), "proj"),
      f: "hectares per worker = farm land ÷ farm workers\n2000: " + fmt(a0, 0) + " ÷ " + fmt(w0, 0) + " = " + fmt(ha0, 3) + " ha\n2020: " + fmt(a1, 0) + " ÷ " + fmt(w1, 0) + " = " + fmt(ha1, 3) + " ha",
      as: t("العامل الزراعي هنا رقم من سلسلة المصدر، ومش معروف هل بيعدّ العامل بدوام كامل ولا نص الوقت ولا أفراد الأسرة.",
            "A farm worker here is whatever the source's series counts, and it is not stated whether that is full-time, part-time or family members."),
      cn: t("الأرض لكل عامل نزلت من " + fmt(ha0, 2) + " إلى " + fmt(ha1, 2) + " هكتار. الحيازة الصغيرة معناها إن مكسب الإنتاجية بيتقسم على ناس أكتر، وده بيفسر ليه الفلاح حاسس إن الأرض مش بتكفي حتى لو الإنتاج كبر.",
        "Land per worker fell from " + fmt(ha0, 2) + " to " + fmt(ha1, 2) + " hectares. Small holdings mean any productivity gain is split among more people, which is why a farmer can feel the land is not enough even when output grows.")
    };
  },
  ex: {
    what: ["بيقسم الأرض الزراعية على عدد العاملين فيها، ويطلع نصيب العامل من الأرض.", "It divides farm land by the number of farm workers to give land per worker."],
    ana: ["زي ما تقسم أرض البيت على عدد اللي بيشتغلوا فيها: كل ما العدد يزيد، النصيب بيقل.", "Like dividing a family plot among those working it: as the number grows, each share shrinks."],
    where: ["الأرض الزراعية والعاملون من المصدر، مصر، 2000 و2020.", "Farm land and workers from the source, Egypt, 2000 and 2020."],
    why: ["نصيب العامل من الأرض بيحدد دخل الفلاح، لأنه بيعتمد على الأرض اللي بيشتغل فيها مش على الإنتاج القومي.", "Land per worker sets a farmer's income, because it depends on the land worked rather than national output."]
  }
});

ana({
  sec: "people",
  t: ["العاملون في الزراعة مقابل القوى العاملة", "Farm workers against the labour force"],
  s: ["نسبة العاملين الزراعيين من إجمالي القوى العاملة، وما بتقوله عن تعريف الأرقام.", "Farm workers as a share of the total labour force, and what it says about the definitions."],
  inds: [WORKERS, S("1.5.1", "72"), S("1.5.1", "70")],
  run: function () {
    var rows = [];
    [2000, 2005, 2010, 2015, 2020].forEach(function (y) {
      var w = val(WORKERS, "EG", y), a = val(S("1.5.1", "72"), "EG", y);
      if (w === null || a === null) return;
      rows.push([String(y), { html: compact(w), cls: "num" }, { html: compact(a), cls: "num" }, { html: pct(share(w, a), 1), cls: "num" }]);
    });
    if (!rows.length) return { html: note("لا توجد بيانات كافية.") };
    var w20 = val(WORKERS, "EG", 2020), a20 = val(S("1.5.1", "72"), "EG", 2020);
    var w00 = val(WORKERS, "EG", 2000), a00 = val(S("1.5.1", "72"), "EG", 2000);
    return {
      html: tbl([t("السنة", "Year"), t("عاملون زراعيون", "Farm workers"), t("قوى عاملة", "Labour force"), t("النسبة", "Share")], rows) +
        figs([
          [t("النسبة 2000", "Share 2000"), pct(share(w00, a00), 1), "%", t("أكبر من 100", "above 100")],
          [t("النسبة 2020", "Share 2020"), pct(share(w20, a20), 1), "%", sgn(share(w20, a20) - share(w00, a00), 1) + t(" نقطة", " points")],
          [t("الفرق 2020", "Difference 2020"), compact(w20 - a20), t("شخص", "people"), t("عاملون − قوى عاملة", "workers − labour force")]
        ]) + note(t("<b>التناقض:</b> عدد العاملين الزراعيين أكبر من إجمالي القوى العاملة في مصر سنة 2020، وأكبر منها بأكثر من الضعف سنة 2000. ده مستحيل إحصائياً: العاملون الزراعيون جزء من القوى العاملة. يعني السلسلتين بتقيسوا حاجتين مختلفين أو واحدة منهم بتقدير مختلف.",
             "<b>The contradiction:</b> farm workers exceed Egypt's entire labour force in 2020, and were more than double it in 2000. That is statistically impossible: farm workers are part of the labour force. The two series therefore measure different things, or one of them uses a different estimation."), "proj"),
      f: "share = farm workers ÷ labour force × 100\n2020: " + fmt(w20, 0) + " ÷ " + fmt(a20, 0) + " × 100 = " + fmt(share(w20, a20), 1) + "%",
      as: t("افترضنا إن سلسلة القوى العاملة هي الأقرب للمعنى المعتاد، لأنها أقرب لحجم السكان في سن العمل، وبالتالي فسلسلة العاملين الزراعيين هي المشكوك فيها.",
            "The labour-force series is taken as the closer to the usual meaning because it is closer to the working-age population, which makes the farm-worker series the doubtful one."),
      cn: t("النسبة " + pct(share(w20, a20), 1) + "% سنة 2020 و" + pct(share(w00, a00), 1) + "% سنة 2000. الرقم فوق 100% مش ممكن، فالصح إننا نستخدم السلسلة دي كنسبة اتجاه بس، ونقول إن أي تحليل بيبني عليها رقم مطلق بيبقى خطأ. ده مش خطأ البرنامج، ده تناقض في المصدر نفسه.",
        "The share is " + pct(share(w20, a20), 1) + "% in 2020 and " + pct(share(w00, a00), 1) + "% in 2000. A share above 100% is impossible, so the right use is direction only, and any analysis that builds an absolute figure on it is wrong. This is a contradiction inside the source, not a bug in this app.")
    };
  },
  ex: {
    what: ["بيقسم عدد العاملين في الزراعة على إجمالي القوى العاملة في البلد ويطلع النسبة.", "It divides farm workers by the country's total labour force and gives the share."],
    ana: ["زي ما تقول إن في الفصل 40 طالب والقسم كله 20 طالب: الأرقام بتتناقض، والغلط مش في القسمة.", "Like saying a class has 40 students while the whole year has 20: the numbers contradict, and the arithmetic is not at fault."],
    where: ["سلاسل العمالة من المصدر، مصر، 2000 إلى 2020.", "Labour series from the source, Egypt, 2000 to 2020."],
    why: ["لما سلسلتين في نفس المصدر بيتناقضوا، أي حساب بيجمعهم بيطلع غلط، والصح نسمي التناقض ونستخدم واحدة بس.", "When two series in the same source contradict each other, any calculation combining them is wrong; the right move is to name the contradiction and use one."]
  }
});

ana({
  sec: "people",
  t: ["الأسر: انقطاع في السلسلة سنة 2007", "Households: a break in the series in 2007"],
  s: ["عدد الأسر وحجم الأسرة المتوسط، والانقطاع اللي بيخلط المقياس.", "Household count and average household size, and the break that mixes the scale."],
  inds: [S("1.6.1", "57"), POP],
  run: function () {
    var rows = [];
    [2000, 2006, 2007, 2008, 2011, 2020].forEach(function (y) {
      var h = val(S("1.6.1", "57"), "EG", y), p = val(POP, "EG", y);
      if (h === null || p === null) return;
      rows.push([String(y), { html: compact(h), cls: "num" }, { html: fmt(p / h, 2), cls: "num" }]);
    });
    if (!rows.length) return { html: note("لا توجد بيانات كافية.") };
    var h6 = val(S("1.6.1", "57"), "EG", 2006), h7 = val(S("1.6.1", "57"), "EG", 2007);
    var p7 = val(POP, "EG", 2007), h20 = val(S("1.6.1", "57"), "EG", 2020), p20 = val(POP, "EG", 2020);
    return {
      html: tbl([t("السنة", "Year"), t("عدد الأسر", "Households"), t("أفراد للأسرة", "People per household")], rows) +
        figs([
          [t("أسر 2006", "Households 2006"), compact(h6), t("أسرة", "households"), ""],
          [t("أسر 2007", "Households 2007"), compact(h7), t("أسرة", "households"), "×" + fmt(h7 / h6, 1)],
          [t("حجم الأسرة 2007", "Household size 2007"), fmt(p7 / h7, 2), t("فرد", "people"), t("غير معقول", "implausible")],
          [t("حجم الأسرة 2020", "Household size 2020"), fmt(p20 / h20, 2), t("فرد", "people"), t("معقول", "plausible")]
        ]) + note(t("<b>المشكلة:</b> عدد الأسر بيتضاعف عشر مرات بين 2006 و2007، فحجم الأسرة المتوسط بيطلع " + fmt(p7 / h7, 2) + " فرد سنة 2007 بعد ما كان " + fmt(val(POP, "EG", 2006) / h6, 2) + " سنة 2006. القفزة دي تغير في الوحدة أو في مصدر العد، مش تغير في عدد الأسر.",
             "<b>The problem:</b> the household count multiplies ten times between 2006 and 2007, so average household size shows " + fmt(p7 / h7, 2) + " people in 2007 against " + fmt(val(POP, "EG", 2006) / h6, 2) + " in 2006. That is a change of unit or of counting source, not a change in households."), "proj"),
      f: "people per household = population ÷ households\n2007: " + fmt(p7, 0) + " ÷ " + fmt(h7, 0) + " = " + fmt(p7 / h7, 2) +
        "\n2020: " + fmt(p20, 0) + " ÷ " + fmt(h20, 0) + " = " + fmt(p20 / h20, 2),
      as: t("الحساب بيفترض إن الأسرة كلها في السكن نفسه، وإن مفيش أسر مشتركة ولا سكن جماعي، وهو افتراض بيقلل الدقة في أي سنة.",
            "The calculation assumes every household lives in one dwelling, with no shared or collective housing, an assumption that lowers precision in any year."),
      cn: t("حجم الأسرة المتوسط سنة 2020 هو " + fmt(p20 / h20, 2) + " فرد، وده رقم معقول. الأرقام قبل 2007 مش على نفس المقياس، فماتستخدمهاش لمقارنة عشرين سنة. اللي بيتحسب على السلسلة دي لازم يبدأ من 2007.",
        "Average household size in 2020 is " + fmt(p20 / h20, 2) + " people, which is plausible. Figures before 2007 are not on the same scale, so do not use them for a twenty-year comparison; anything built on this series must start in 2007.")
    };
  },
  ex: {
    what: ["بيقسم السكان على عدد الأسر ويطلع متوسط حجم الأسرة، ويشوف هل الرقم مستقر ولا بيقفز.", "It divides population by households to get average household size and checks whether it is stable or jumps."],
    ana: ["زي ما تعد شقق العمارة مرة بالعمارة كلها ومرة بالشقة: الرقم بيتغير عشرة أضعاف والقيمة هي هي.", "Like counting a building's flats once by building and once by flat: the number changes tenfold while the reality does not."],
    where: ["عدد الأسر والسكان من المصدر، مصر، 2000 إلى 2020.", "Household count and population from the source, Egypt, 2000 to 2020."],
    why: ["حجم الأسرة بيحدد الطلب على الغذاء لكل بيت، ولو الرقم غلط كل حساب نصيب الفرد بيتأثر.", "Household size drives food demand per home, and a wrong figure distorts every per-person calculation."]
  }
});

ana({
  sec: "people",
  t: ["الفقر ونقص وزن الأطفال: بيتحركوا مع بعض؟", "Poverty and child underweight: do they move together?"],
  s: ["معدل الفقر الوطني ومعدل نقص الوزن سنة بسنة، ومعامل الارتباط.", "The national poverty rate and the underweight rate year by year, with the correlation."],
  inds: [POV, UNDERW],
  run: function () {
    var pairs = [], pts = [], pts2 = [];
    years(POV, "EG").forEach(function (y) {
      var a = val(POV, "EG", y), b = val(UNDERW, "EG", y);
      if (a === null || b === null) return;
      pairs.push([a, b]);
      pts.push([y, a]);
      pts2.push([y, b]);
    });
    if (pairs.length < 5) return { html: note("لا توجد بيانات كافية.") };
    var r = pearson(pairs);
    return {
      html: figs([
        [t("الفقر 2000", "Poverty 2000"), pct(val(POV, "EG", 2000), 1), "%", ""],
        [t("الفقر 2020", "Poverty 2020"), pct(val(POV, "EG", 2020), 1), "%", sgn(val(POV, "EG", 2020) - val(POV, "EG", 2000), 1) + t(" نقطة", " points")],
        [t("نقص الوزن 2000", "Underweight 2000"), pct(val(UNDERW, "EG", 2000), 1), "%", ""],
        [t("نقص الوزن 2020", "Underweight 2020"), pct(val(UNDERW, "EG", 2020), 1), "%", sgn(val(UNDERW, "EG", 2020) - val(UNDERW, "EG", 2000), 1) + t(" نقطة", " points")],
        [t("معامل الارتباط", "Correlation"), fmt(r, 2), "", t("من " + pairs.length + " سنة", "from " + pairs.length + " years")]
      ]) + svgLine([
        { label: t("الفقر الوطني %", "National poverty %"), color: COLORS[5], pts: pts },
        { label: t("نقص الوزن %", "Underweight %"), color: COLORS[4], pts: pts2 }
      ], { y0: 2000, y1: 2020, dec: 1, aria: t("الفقر ونقص الوزن", "Poverty and underweight") }),
      f: "r = Σ(x−x̄)(y−ȳ) ÷ √(Σ(x−x̄)² × Σ(y−ȳ)²) = " + fmt(r, 2) + "\nover " + pairs.length + " years, 2000 to 2020",
      as: t("الارتباط بيتحسب على سنين متتالية في بلد واحد، والسنين مش مستقلة عن بعضها، فالمعامل ده وصف للحركة المتزامنة مش دليل سبب. الفقر الوطني نفسه متعارض مع الريفي والحضري في نفس المصدر.",
            "The correlation uses consecutive years in one country, and those years are not independent, so the coefficient describes co-movement rather than cause. National poverty also conflicts with the rural and urban rates in the same source."),
      cn: t("الفقر كبر " + sgn(val(POV, "EG", 2020) - val(POV, "EG", 2000), 1) + " نقطة ونقص الوزن كبر " + sgn(val(UNDERW, "EG", 2020) - val(UNDERW, "EG", 2000), 1) +
        " نقطة، والارتباط بينهم " + fmt(r, 2) + ". الارتباط " + (Math.abs(r) > 0.7 ? "قوي" : Math.abs(r) > 0.4 ? "متوسط" : "ضعيف") +
        "، وده بيقول إن الاتنين بيتحركوا في نفس الاتجاه، ومش بيقول إن الفقر سبب نقص الوزن ولا العكس.",
        "Poverty rose " + sgn(val(POV, "EG", 2020) - val(POV, "EG", 2000), 1) + " points and underweight rose " + sgn(val(UNDERW, "EG", 2020) - val(UNDERW, "EG", 2000), 1) +
        " points, with a correlation of " + fmt(r, 2) + ". That is " + (Math.abs(r) > 0.7 ? "strong" : Math.abs(r) > 0.4 ? "moderate" : "weak") +
        ", saying the two move in the same direction, not that poverty causes underweight or the reverse.")
    };
  },
  ex: {
    what: ["بيتابع معدل الفقر ومعدل نقص وزن الأطفال في نفس السنين، ويقيس هل بيتحركوا مع بعض.", "It follows poverty and child underweight in the same years and measures whether they move together."],
    ana: ["زي ما تلاحظ إن فاتورة الكهرباء بتزيد مع فاتورة المية: الاتنين بيتحركوا مع بعض، ومش بالضرورة واحد سبب التاني.", "Like electricity and water bills rising together: they co-move, and one does not necessarily cause the other."],
    where: ["معدل الفقر الوطني ونقص الوزن من المصدر، مصر، 2000 إلى 2020.", "National poverty and underweight from the source, Egypt, 2000 to 2020."],
    why: ["لو الرقمين بيتحركوا مع بعض، فالتغير في واحد بيبقى مؤشر مبكر على التاني، وده مفيد للتخطيط من غير ما ندّعي سبب.", "If the two move together, a change in one is an early signal for the other, which helps planning without claiming cause."]
  }
});
