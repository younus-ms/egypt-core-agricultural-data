/* ============================================================================
   Analyses 97 to 100: a new section on data quality. Values that cannot be
   true, series that jump scale, and a count of how many series fail a basic
   sanity test. Nothing here is used in the other analyses.
   ========================================================================== */
sec("quality", "جودة البيانات", "Data quality");

ana({
  sec: "quality",
  t: ["صادرات بطاطس 91 مليون طن سنة 2000", "Potato exports of 91 million tons in 2000"],
  s: ["رقم منشور مستحيل، ومقارنته بالإنتاج والمساحة.", "A published figure that cannot be true, against output and area."],
  inds: [S("1.1.2.2", "33"), P("1.1.2.2"), HA("1.1.2.2")],
  run: function () {
    var x = val(S("1.1.2.2", "33"), "EG", 2000), p = val(P("1.1.2.2"), "EG", 2000), h = val(HA("1.1.2.2"), "EG", 2000);
    var x1 = val(S("1.1.2.2", "33"), "EG", 2001);
    if (x === null || !p) return { html: note("لا توجد بيانات كافية.") };
    return {
      html: figs([
        [t("صادرات 2000", "Exports 2000"), compact(x), t("طن", "tons"), t("الرقم المنشور", "as published")],
        [t("إنتاج 2000", "Output 2000"), compact(p), t("طن", "tons"), ""],
        [t("الصادرات ÷ الإنتاج", "Exports ÷ output"), fmt(x / p, 1), "×", t("مستحيل", "impossible")],
        [t("صادرات 2001", "Exports 2001"), compact(x1), t("طن", "tons"), t("الرقم المعقول", "the plausible figure")],
        [t("الفرق عن 2001", "Against 2001"), fmt(x / x1, 0), "×", ""],
        [t("الأرض اللي كانت هتلزم", "Land it would need"), compact(x / (p / h)), t("هكتار", "ha"), t("لو الرقم صح", "if the figure were true")]
      ]) + note(t("<b>الفحص:</b> صادرات 91 مليون طن بطاطس تعني إن مصر صدّرت وزن أكبر من محصولها 51 مرة، وبمساحة تعادل كل الأرض الزراعية المصرية عشرات المرات. الرقم خطأ في المصدر، والنمط (أرقام السنة الأولى في عدة سلاسل تجارة) بيقول إن فيه مشكلة في الوحدة أو في الربط مع السنة الأولى. البرنامج مابيدخلهوش في أي حساب.",
             "<b>The check:</b> exports of 91 million tons of potatoes mean Egypt shipped 51 times its own crop, from land dozens of times Egypt's entire farm area. The figure is a source error, and the pattern (first-year values across several trade series) points to a unit or first-year join problem. The app keeps it out of every calculation."), "proj"),
      f: "exports ÷ output = " + fmt(x, 0) + " ÷ " + fmt(p, 0) + " = " + fmt(x / p, 1) + "\nland it would need = " + fmt(x, 0) + " ÷ " + fmt(p / h, 2) + " t/ha = " + fmt(x / (p / h), 0) + " ha",
      as: t("افترضنا إن الإنتاج والمساحة صح لأنهم متسقين مع بعض ومع باقي السنين. لو الرقم المنشور صح، فالإنتاج هو الغلط، وفي الحالتين مفيش تحليل ممكن يبني على الاتنين مع بعض.",
            "Output and area are taken as sound because they agree with each other and with other years. If the published figure were right, output would be wrong, and either way no analysis can use both together."),
      cn: t("رقم واحد في سلسلة الصادرات بيفسد عشرين سنة تحليل. الصادرات سنة 2001 " + compact(x1) + " طن، وده متسق مع الإنتاج، فالخطأ في سنة 2000 وحدها. النتيجة العملية: أي حساب لنسبة التصدير من الإنتاج لازم يبدأ من 2001.",
        "One figure in the export series ruins twenty years of analysis. Exports in 2001 are " + compact(x1) + " tons, consistent with output, so the error sits in 2000 alone. The practical result: any export-share calculation must start in 2001.")
    };
  },
  ex: {
    what: ["بيقارن الصادرات المنشورة بالإنتاج والمساحة، ويشوف إذا كان الرقم ممكن أصلاً.", "It compares published exports with output and area and checks whether the figure is possible at all."],
    ana: ["زي ما تلاقي فاتورة بتقول إنك اشتريت 50 كيلو لحمة في يوم واحد وإنت ساكن لوحدك: الرقم بيقول إن فيه خطأ في الفاتورة.", "Like a receipt saying you bought 50 kilos of meat in a day while living alone: the figure says the receipt is wrong."],
    where: ["سلسلة صادرات البطاطس وإنتاجها ومساحتها من المصدر، مصر، 2000 و2001.", "Potato exports, output and area from the source, Egypt, 2000 and 2001."],
    why: ["رقم مستحيل واحد بيخلي أي نسبة مبنية عليه غلط، والصح نسميه ونستبعد السنة بدل ما نستخدم الرقم.", "One impossible figure makes any ratio built on it wrong, and the right move is to name it and drop the year rather than use the number."]
  }
});

ana({
  sec: "quality",
  t: ["استهلاك «بقول أخرى» 17 ضعف إنتاجها", "Food use of “other pulses” at 17 times output"],
  s: ["سلسلة استهلاك غذائي أكبر من المحصول نفسه، وسنة الاتصال.", "A food-use series larger than the crop itself, and the year it starts."],
  inds: [S("1.1.4.6", "9"), P("1.1.4.6"), IMPO("1.1.4.6")],
  run: function () {
    var rows = [];
    [2000, 2005, 2010, 2015, 2020].forEach(function (y) {
      var f = val(S("1.1.4.6", "9"), "EG", y), p = val(P("1.1.4.6"), "EG", y), m = val(IMPO("1.1.4.6"), "EG", y);
      if (f === null || p === null) return;
      rows.push([String(y), { html: compact(f), cls: "num" }, { html: compact(p), cls: "num" }, { html: fmt(f / p, 2), cls: "num" }]);
    });
    if (!rows.length) return { html: note("لا توجد بيانات كافية.") };
    var f20 = val(S("1.1.4.6", "9"), "EG", 2020), p20 = val(P("1.1.4.6"), "EG", 2020), m20 = val(IMPO("1.1.4.6"), "EG", 2020);
    return {
      html: tbl([t("السنة", "Year"), t("استهلاك غذائي", "Food use"), t("إنتاج", "Output"), t("النسبة", "Ratio")], rows) +
        figs([
          [t("2020: استهلاك", "2020: food use"), compact(f20), t("طن", "tons"), ""],
          [t("2020: إنتاج", "2020: output"), compact(p20), t("طن", "tons"), ""],
          [t("2020: النسبة", "2020: ratio"), fmt(f20 / p20, 1), "×", t("مستحيل", "impossible")],
          [t("2020: واردات", "2020: imports"), compact(m20), t("طن", "tons"), t("مش كفاية لتغطية الفرق", "not enough to close the gap")]
        ]) + note(t("<b>الفحص:</b> استهلاك 2.27 مليون طن من بقول إنتاجها 134 ألف طن مش ممكن، حتى مع الواردات. الرقم بيقفز بين 2019 و2020، فالمشكلة في سنة واحدة مش في السلسلة كلها. البرنامج بيستخدم السلسلة كإشارة على مشكلة في المصدر ومابيبنيش عليها نسبة اكتفاء.",
             "<b>The check:</b> food use of 2.27 million tons from a crop of 134 thousand is impossible even with imports. The figure jumps between 2019 and 2020, so the problem sits in one year rather than the whole series. The app treats the series as a sign of a source problem and builds no self-sufficiency ratio on it."), "proj"),
      f: "food use ÷ output(2020) = " + fmt(f20, 0) + " ÷ " + fmt(p20, 0) + " = " + fmt(f20 / p20, 1) + "  (impossible above 1.0 without matching imports)",
      as: t("«بقول أخرى» بند مفتوح ممكن يكون تعريفه اتغير في 2020، فمقارنة السنن مش على نفس المعنى.", "“Other pulses” is an open line whose definition may have changed in 2020, so the years are not on the same meaning."),
      cn: t("السنة 2020 في سلسلة استهلاك البقول الأخرى مش قابلة للاستخدام. أثرها إن أي حساب اكتفاء للبقول سنة 2020 بيطلع أقل من الحقيقة، وأي متوسط للعشرين سنة بيتأثر برقم واحد شاذ.",
        "The 2020 value in the other-pulses food-use series cannot be used. Its effect is that any pulse self-sufficiency for 2020 comes out too low, and any twenty-year average is pulled by one outlier.")
    };
  },
  ex: {
    what: ["بيقارن الكمية المسجلة كاستهلاك بالمحصول نفسه، ويشوف إذا كان الفرق ممكن يغطيه الاستيراد.", "It compares recorded use with the crop and checks whether imports could cover the difference."],
    ana: ["زي ما تقول إن البيت أكل 17 كيلو أرز وإنت شاريت كيلو واحد: الرقم مش متسق مع المشتريات.", "Like saying the household ate 17 kilos of rice after buying one: the figure does not match the shopping."],
    where: ["استهلاك وإنتاج وواردات «بقول أخرى» من المصدر، مصر، 2000 إلى 2020.", "Food use, output and imports of “other pulses” from the source, Egypt, 2000 to 2020."],
    why: ["بند مفتوح زي ده بيدخل في حسابات الأمن الغذائي، ورقم غلط فيه بيغيّر النتيجة كلها.", "An open line like this enters food-security calculations, and one wrong figure changes the whole result."]
  }
});

ana({
  sec: "quality",
  t: ["الثروة الحيوانية: القطيع بيتضاعف عشر مرات في سنة", "Livestock: the herd multiplies tenfold in a year"],
  s: ["قفزات في سلاسل القطيع والذبح، وحجمها، وسنة كل واحدة.", "Jumps in the herd and slaughter series, their size, and the year of each."],
  inds: [HERD("1.2.1.1"), SLTR("1.2.1.1"), HERD("1.2.1.2")],
  run: function () {
    var rows = [], list = [
      [HERD("1.2.1.1"), t("قطيع الأبقار", "Cattle herd")],
      [SLTR("1.2.1.1"), t("ذبح الأبقار", "Cattle slaughter")],
      [HERD("1.2.1.2"), t("قطيع الأغنام", "Sheep herd")],
      [SLTR("1.2.1.2"), t("ذبح الأغنام", "Sheep slaughter")]
    ];
    list.forEach(function (r) {
      if (!r[0]) return;
      var b = seriesBreaks(r[0], "EG");
      if (!b.length) return;
      var br = b[0];
      rows.push([esc(r[1]), { html: String(br.prev) + " → " + br.y, cls: "num" }, { html: compact(br.a) + " → " + compact(br.b), cls: "num" }, { html: "×" + fmt(br.factor, 0), cls: "num" }]);
    });
    if (!rows.length) return { html: note("لا توجد قفزات في هذه السلاسل.") };
    var h18 = val(HERD("1.2.1.1"), "EG", 2018), h20 = val(HERD("1.2.1.1"), "EG", 2020);
    var s18 = val(SLTR("1.2.1.1"), "EG", 2018), s20 = val(SLTR("1.2.1.1"), "EG", 2020);
    return {
      html: tbl([t("السلسلة", "Series"), t("سنة القفزة", "Jump year"), t("من → إلى", "From → to"), t("المعامل", "Factor")], rows) +
        figs([
          [t("قطيع 2018", "Herd 2018"), compact(h18), t("رأس", "head"), ""],
          [t("قطيع 2020", "Herd 2020"), compact(h20), t("رأس", "head"), "×" + fmt(h20 / h18, 1)],
          [t("ذبح 2018", "Slaughter 2018"), compact(s18), t("رأس", "head"), ""],
          [t("ذبح 2020", "Slaughter 2020"), compact(s20), t("رأس", "head"), "×" + fmt(s20 / s18, 0)]
        ]) + note(t("<b>الفحص:</b> الذبح بينتقل من 1,472 رأس سنة 2018 إلى 1,801,000 سنة 2020، والقطيع من 8,908 إلى 48,832 سنة 2015. القفزات دي أضعاف في سنة واحدة، وده مش ممكن في قطيع حيواني، ده تغير في الوحدة (ألف رأس مقابل رأس) أو في مصدر العد. البرنامج بيستخدم سلاسل القطيع كنسبة اتجاه بس، ومابيبنيش عليها عدد رؤوس.",
             "<b>The check:</b> slaughter moves from 1,472 head in 2018 to 1,801,000 in 2020, and the herd from 8,908 to 48,832 in 2015. These are multiples in one year, impossible for a live herd: a change of unit (thousand head against head) or of counting source. The app uses herd series for direction only and builds no head count on them."), "proj"),
      f: "factor = value(year) ÷ value(year−1)\nslaughter 2020 ÷ 2019 = " + fmt(s20, 0) + " ÷ " + fmt(val(SLTR("1.2.1.1"), "EG", 2019), 0) + " = " + fmt(s20 / val(SLTR("1.2.1.1"), "EG", 2019), 0),
      as: t("افترضنا إن القيم الصغيرة هي بالآلاف والكبيرة بالوحدات، وده استنتاج من حجم القطيع المعروف في مصر، مش مكتوب في المصدر.",
            "The small values are taken as thousands and the large ones as units, an inference from Egypt's known herd size rather than something the source states."),
      cn: t("أربع سلاسل حيوانية فيها قفزات وحدة، وأي حساب نسبة ذبح أو نمو قطيع عليها بيطلع أرقام مستحيلة. الأثر عملي: تحليل «الذبح مقابل القطيع» في القسم ده لازم يتقرأ على سنين من نفس المقياس، والبرنامج بيحط تنبيهاً على كل تحليل بيستخدم السلسلة دي.",
        "Four livestock series carry unit jumps, and any slaughter-rate or herd-growth calculation on them gives impossible numbers. The practical effect: the slaughter-against-herd analysis in this section must be read on years of the same scale, and the app puts a caveat on every analysis using those series.")
    };
  },
  ex: {
    what: ["بيدور على أي قفزة في سلاسل القطيع والذبح أكبر من خمسة أضعاف، ويسميها.", "It looks for any jump of five times or more in the herd and slaughter series and names it."],
    ana: ["زي ما تلاقي رصيد حسابك اتضاعف عشر مرات في يوم: يا فوائد غريبة يا خطأ في الكشف.", "Like finding your account balance multiplied tenfold in a day: either strange interest or a statement error."],
    where: ["سلاسل القطيع والذبح من المصدر، مصر، 2000 إلى 2020.", "Herd and slaughter series from the source, Egypt, 2000 to 2020."],
    why: ["القفزة في سلسلة بتغيّر أي نسبة مبنية عليها، ولازم تتسمى قبل أي تحليل يستخدمها.", "A jump in a series changes any ratio built on it and must be named before any analysis uses it."]
  }
});

ana({
  sec: "quality",
  t: ["جرد: كام سلسلة بتفشل في فحص بسيط؟", "An audit: how many series fail a simple test?"],
  s: ["عدد السلاسل اللي فيها قفزة وحدة أو قيمة ثابتة أو استهلاك أكبر من الإنتاج.", "Series with a unit jump, a constant value, or food use above output."],
  inds: CODES.slice(0, 30),
  run: function () {
    var breaks = [], constants = [], impossible = [];
    CODES.forEach(function (code) {
      if (isOrdinal(code)) return;
      if (seriesBreaks(code, "EG").length) breaks.push(code);
      if (isConstant(code, "EG")) constants.push(code);
    });
    comList().forEach(function (com) {
      [2000, 2010, 2020].forEach(function (y) {
        var f = sv(com, "9", "EG", y), p = sv(com, "100", "EG", y), m = sv(com, "43", "EG", y) || 0;
        if (f === null || p === null || !p) return;
        if (f > p + m) impossible.push({ com: com, y: y, f: f, p: p });
      });
    });
    var total = CODES.filter(function (c) { return !isOrdinal(c) && years(c, "EG").length > 2; }).length;
    return {
      html: figs([
        [t("سلاسل مفحوصة", "Series tested"), fmt(total, 0), "", t("لمصر", "for Egypt")],
        [t("فيها قفزة وحدة", "With a unit jump"), fmt(breaks.length, 0), "", pct(share(breaks.length, total), 1) + t(" من المفحوص", " of tested")],
        [t("ثابتة تماماً", "Exactly constant"), fmt(constants.length, 0), "", t("مش مقاييس", "not measurements")],
        [t("استهلاك أكبر من المتاح", "Food use above availability"), fmt(impossible.length, 0), "", t("حالة", "cases")]
      ]) + tbl([t("النوع", "Type"), t("أمثلة", "Examples")], [
        [t("قفزة وحدة", "Unit jump"), esc(breaks.slice(0, 5).map(function (c) { return ishort(c); }).join(" · "))],
        [t("سلسلة ثابتة", "Constant series"), esc(constants.slice(0, 5).map(function (c) { return ishort(c); }).join(" · "))],
        [t("استهلاك مستحيل", "Impossible use"), esc(impossible.slice(0, 5).map(function (r) { return cshort(S(r.com, "9")) + " " + r.y; }).join(" · "))]
      ]) + cap(t("الفحص بسيط ومقصود: قفزة أكبر من خمسة أضعاف، سلسلة مالهاش أي تغير في 21 سنة، واستهلاك غذائي أكبر من الإنتاج زائد الواردات. ده مش تدقيق إحصائي كامل، ده حد أدنى بيمسك الأخطاء اللي بتغيّر أي تحليل.",
              "The test is deliberately simple: a jump of more than five times, a series with no change at all in 21 years, and food use above output plus imports. This is not a full statistical audit, it is a floor that catches the errors which change an analysis.")),
      f: "tested = series with Egypt values and a non-ordinal unit = " + fmt(total, 0) +
        "\nunit jump: value(y) ÷ value(y−1) ≥ 5 or ≤ 0.2 = " + fmt(breaks.length, 0) +
        "\nconstant: every year equal to the first = " + fmt(constants.length, 0) +
        "\nimpossible use: food use > output + imports = " + fmt(impossible.length, 0),
      as: t("الحدود اللي اختارها البرنامج (خمسة أضعاف، الثبات التام) اختيار عملي مش معيار إحصائي، وفي حالات حدودية ممكن تفوت أو تتنبه غلط.",
            "The thresholds the app chose (five times, exact constancy) are a practical choice rather than a statistical standard, and borderline cases can be missed or flagged wrongly."),
      cn: t("من " + fmt(total, 0) + " سلسلة لمصر، " + fmt(breaks.length, 0) + " فيها قفزة وحدة و" + fmt(constants.length, 0) + " ثابتة تماماً و" +
        fmt(impossible.length, 0) + " حالة استهلاك مستحيل. دي مش أخطاء البرنامج، دي حدود في المصدر، والبرنامج بيسميها بدل ما يستخدمها كأنها سليمة.",
        "Of " + fmt(total, 0) + " Egypt series, " + fmt(breaks.length, 0) + " carry a unit jump, " + fmt(constants.length, 0) + " are exactly constant and " +
        fmt(impossible.length, 0) + " cases of impossible use. These are not bugs in this app but limits in the source, and the app names them rather than using them as if they were sound.")
    };
  },
  ex: {
    what: ["بيلف على كل السلاسل ويختبر ثلاث حاجات بسيطة: قفزة وحدة، سلسلة ثابتة، واستهلاك أكبر من المتاح.", "It runs over every series testing three simple things: a unit jump, a constant series, and use above availability."],
    ana: ["زي ما تفحص كشافات البيت كلها مرة واحدة بدل ما تستنى الكهربا تقطع: فحص بسيط بيمسك أكبر المشاكل.", "Like testing every bulb in the house at once instead of waiting for a power cut: a simple check catches the biggest problems."],
    where: ["كل سلاسل مصر في اللقطة، 2000 إلى 2020.", "Every Egypt series in the snapshot, 2000 to 2020."],
    why: ["جرد الأخطاء بيقول أي الأرقام ينفع يتبني عليها وأي لأ، وده أهم من أي رقم واحد في البرنامج.", "An error audit says which figures can carry analysis and which cannot, which matters more than any single number in the app."]
  }
});
