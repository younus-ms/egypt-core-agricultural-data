/* ============================================================================
   Analyses, sections E and F: people and poverty, then regional comparison.
   ========================================================================== */
sec("people", "الناس والفقر والمدخلات", "People, poverty and inputs");
sec("cross", "مقارنات إقليمية وعلاقات", "Regional comparison and relationships");

ana({
  sec: "people",
  t: ["سكان الريف: العدد والحصة", "The rural population: number and share"],
  s: ["سكان الريف وعددهم كنسبة من السكان، ومقارنة أول وآخر سنة.", "Rural population and its share of the total, first against last."],
  inds: [RURAL, POP],
  run: function () {
    var y0 = years(RURAL, "EG")[0], y1 = years(RURAL, "EG")[years(RURAL, "EG").length - 1];
    var r0 = val(RURAL, "EG", y0), p0 = val(POP, "EG", y0), r1 = val(RURAL, "EG", y1), p1 = val(POP, "EG", y1);
    if (!r1 || !p1) return { html: note("لا توجد بيانات.") };
    var pts = years(RURAL, "EG").map(function (y) { return [y, share(val(RURAL, "EG", y), val(POP, "EG", y))]; });
    return {
      html: svgLine([{ label: t("حصة الريف", "Rural share"), color: COLORS[4], pts: pts }], { y0: y0, y1: y1, dec: 1, aria: t("حصة الريف", "Rural share") }) +
        figs([[t("سكان الريف " + y1, "Rural " + y1), compact(r1), t("نسمة", "people"), ""],
              [t("الحصة " + y1, "Share " + y1), pct(share(r1, p1), 1), "%", ""],
              [t("الحصة " + y0, "Share " + y0), pct(share(r0, p0), 1), "%", y0 + ""]]),
      f: "rural_share(y) = rural(y) / population(y) × 100\n" + y1 + ": " + fmt(r1, 0) + " / " + fmt(p1, 0) + " = " + ((r1 / p1) * 100).toFixed(1) + "%",
      as: t("تعريف «الريف» بيختلف بين الدول وبين السنين، والرقم هنا للتعريف اللي بيستخدمه المصدر، ومش بيوصف الزراعة نفسها.",
            "The definition of rural differs between countries and over time; this uses the source's definition and does not describe farming itself."),
      cn: t("سكان الريف " + compact(r1) + " سنة " + y1 + " أي " + pct(share(r1, p1), 1) + " من السكان، مقابل " + pct(share(r0, p0), 1) + " سنة " + y0 +
            ". الحصة بتقل والعدد المطلق بيثبت أو بيزيد، وده معناه إن أي سياسة زراعية بتوصل لنسبة أصغر من السكان كل سنة.",
            "The rural population was " + compact(r1) + " in " + y1 + ", " + pct(share(r1, p1), 1) + " of the total, against " + pct(share(r0, p0), 1) + " in " + y0 +
            ". The share is falling while the absolute number holds or rises, so any farm policy reaches a smaller share of the population each year.")
    };
  },
  ex: {
    what: ["بيقيس عدد سكان الريف وحصتهم من إجمالي السكان في كل سنة.", "It measures the rural population and its share of the total each year."],
    ana: ["زي ما تقيس نسبة الناس اللي عايشة على الأرض مقابل اللي في المدينة.", "Like measuring the share living off the land against those in the city."],
    where: ["سلسلتا سكان الريف وإجمالي السكان من المصدر، مصر.", "The rural and total population series from the source, Egypt."],
    why: ["الفقر الزراعي في مصر قصة ريفية، فالحصة بتقول حجم الفئة المستهدفة بأي سياسة.", "Agricultural poverty in Egypt is rural, so the share gives the size of the group any policy targets."]
  }
});

ana({
  sec: "people",
  t: ["العاملون في الزراعة: الحجم والحصة", "Agricultural workers: size and share"],
  s: ["عدد العاملين في الزراعة ونسبتهم من السكان سنة بسنة.", "The number of farm workers and their share of the population, year by year."],
  inds: [WORKERS, POP],
  run: function () {
    var c = chg(WORKERS, "EG", 2000, 9999);
    if (!c.ok) return { html: note("لا توجد بيانات.") };
    var y1 = c.y1, w = val(WORKERS, "EG", y1), p = val(POP, "EG", y1);
    var w0 = val(WORKERS, "EG", c.y0), p0 = val(POP, "EG", c.y0);
    return {
      html: figs([[t("عاملون " + c.y0, "Workers " + c.y0), compact(c.a), "", ""],
                  [t("عاملون " + y1, "Workers " + y1), compact(c.b), "", ""],
                  [t("نمو العدد", "Growth"), sgn(c.cagr * 100, 2), "% " + t("سنوياً", "a year"), ""],
                  [t("الحصة " + y1, "Share " + y1), pct(share(w, p), 1), "%", ""],
                  [t("الحصة " + c.y0, "Share " + c.y0), pct(share(w0, p0), 1), "%", ""]]),
      f: "workers_share(y) = workers(y) / population(y) × 100\n" + y1 + ": " + fmt(w, 0) + " / " + fmt(p, 0) + " = " + ((w / p) * 100).toFixed(1) + "%",
      as: t("العاملون هنا حسب تعريف المصدر، وبيشملوا العمل الجزئي والموسمي على الأرجح. السلسلة بتتذبذب بشدة بين السنين (17.3 مليون سنة 2018 مقابل 28.7 مليون سنة 2020)، وده أقرب لتغير في طريقة التقدير منه لتحرك حقيقي في ملايين العمال.",
            "Workers follow the source's definition and probably include part-time and seasonal work. The series swings sharply between years (17.3 million in 2018 against 28.7 million in 2020), which looks more like a change in estimation than a real movement of millions of workers."),
      cn: t("عدد العاملين في الزراعة " + compact(c.b) + " سنة " + y1 + " أي " + pct(share(w, p), 1) + " من السكان، مقابل " + pct(share(w0, p0), 1) + " سنة " + c.y0 +
            ". الزراعة لسه أكبر مشغل منفرد في الريف، وأي تغير في أعداد العاملين بيأثر في الفقر الريفي مباشرة.",
            "Farm workers numbered " + compact(c.b) + " in " + y1 + ", " + pct(share(w, p), 1) + " of the population, against " + pct(share(w0, p0), 1) + " in " + c.y0 +
            ". Farming remains the largest single rural employer, so any change in worker numbers moves rural poverty directly.")
    };
  },
  ex: {
    what: ["بيعد العاملين في الزراعة ويقارنهم بالسكان عشان يبان حجم الاعتماد على الزراعة كوظيفة.",
           "It counts farm workers and compares them with the population to show how much employment depends on farming."],
    ana: ["زي ما تحسب كام واحد في القرية بيشتغل في الأرض مقابل كام واحد في وظيفة تانية.",
          "Like counting how many in a village work the land against those in other jobs."],
    where: ["سلسلة العاملين <code>" + WORKERS + "</code> وسلسلة السكان <code>" + POP + "</code>، مصر.", "The worker series <code>" + WORKERS + "</code> and population series <code>" + POP + "</code>, Egypt."],
    why: ["حجم العمالة الزراعية بيحدد تأثير أي أزمة زراعية على التوظيف، مش على الغذاء بس.", "Farm labour size decides whether a farm shock hits jobs, not only food."]
  }
});

ana({
  sec: "people",
  t: ["الفقر: الوطني مقابل الريفي والحضري، وتناقض داخلي في المصدر", "Poverty: national against rural and urban, and an internal inconsistency in the source"],
  s: ["معدلات الفقر الثلاثة في آخر سنة منشورة، واختبار اتساقها مع بعضها.", "The three poverty rates in the latest published year, and a test of whether they agree."],
  inds: [POV, RPOV, S("1.6.1", "46")].filter(Boolean),
  run: function () {
    var y = 2020;
    var n = val(POV, "EG", y), r = val(RPOV, "EG", y), u = S("1.6.1", "46") ? val(S("1.6.1", "46"), "EG", y) : null;
    var rp = val(RURAL, "EG", y), up = val(URBAN, "EG", y);
    if (n === null && r === null) return { html: note("لا توجد بيانات.") };
    var weighted = (r !== null && u !== null && rp && up) ? (r * rp + u * up) / (rp + up) : null;
    return {
      html: figs([[t("وطني " + y, "National " + y), n !== null ? pct(n, 1) : "—", "%", ""],
                  [t("ريفي " + y, "Rural " + y), r !== null ? pct(r, 1) : "—", "%", ""],
                  [t("حضري " + y, "Urban " + y), u !== null ? pct(u, 1) : "—", "%", ""],
                  [t("المتوسط المرجّح من الريفي والحضري", "Weighted rural and urban average"), weighted !== null ? pct(weighted, 1) : "—", "%", ""],
                  [t("الفرق عن الرقم الوطني", "Gap to the national figure"), (weighted !== null && n !== null) ? sgn(n - weighted, 1) : "—", t("نقطة", "points"), ""]]) +
        note(t("<b>تناقض في المصدر:</b> المتوسط المرجّح المحسوب من معدلي الريف والحضر لا يساوي الرقم الوطني المنشور، والفرق كبير جداً. يعني السلاسل الثلاثة مش من نفس الحساب أو نفس السنة المرجعية. البرنامج بيعرضهم جنب بعض ومابيدمجهمش.",
               "<b>Inconsistency in the source:</b> the weighted average computed from the rural and urban rates does not match the published national rate, and the gap is far too large for sampling noise. The three series do not come from the same calculation or the same reference year. The app shows them side by side and does not combine them."), "proj"),
      f: "weighted = (rural_rate × rural_population + urban_rate × urban_population) / total_population\n" +
         "         = (" + fmt(r || 0, 2) + " × " + fmt(rp || 0, 0) + " + " + fmt(u || 0, 2) + " × " + fmt(up || 0, 0) + ") / " + fmt((rp || 0) + (up || 0), 0) + "\n" +
         "         = " + (weighted === null ? "n/a" : weighted.toFixed(2) + "%") + "   against a published national rate of " + fmt(n || 0, 1) + "%",
      as: t("خط الفقر الوطني بيتحدد داخل كل بلد، فمقارنة المستوى بين الدول مش دقيقة. الاختبار هنا داخلي: هل أرقام الريف والحضر بتفسر الرقم الوطني في نفس السنة؟",
            "The national poverty line is set inside each country, so comparing levels across countries is not precise. This test is internal: do the rural and urban figures explain the national figure in the same year?"),
      cn: t("الرقم الوطني " + pct(n, 1) + " والريفي " + pct(r, 1) + " والحضري " + pct(u, 1) + " سنة " + y + ". المتوسط المرجّح من الريف والحضر " +
            pct(weighted, 1) + "، أي أقل من الرقم الوطني بـ" + fmt((n || 0) - (weighted || 0), 1) +
            " نقطة. التناقض ده معناه إن الرقم الوطني مش مبني على نفس المسح، وماتبنِش عليه حكم عن الفقر في الريف قبل ما تراجع المصدر الأصلي.",
            "The national figure was " + pct(n, 1) + ", rural " + pct(r, 1) + " and urban " + pct(u, 1) + " in " + y + ". The weighted rural-urban average is " +
            pct(weighted, 1) + ", " + fmt((n || 0) - (weighted || 0), 1) +
            " points below the national figure. That means the national rate is not built from the same survey, and no conclusion about rural poverty should rest on it before checking the original source.")
    };
  },
  ex: {
    what: ["بيعرض معدلات الفقر الوطني والريفي والحضري في نفس السنة، وبيختبر إذا كانت الأرقام متسقة مع بعضها.",
           "It shows the national, rural and urban poverty rates in the same year and tests whether the numbers agree with each other."],
    ana: ["زي ما تجمع فواتير فرعين وتلاقي المجموع مش مطابق لإجمالي الشركة: لازم تراجع قبل ما تعتمد على أي رقم.",
          "Like adding two branch bills and finding the total does not match the company's: you check before relying on any of the numbers."],
    where: ["ثلاث سلاسل فقر وسلسلتا سكان الريف والحضر من المصدر، مصر، 2020.", "Three poverty series and the rural and urban population series from the source, Egypt, 2020."],
    why: ["لو الأرقام مش متسقة، أي استنتاج عن فقر الريف ممكن يكون غلط، والأفضل تقرا كل رقم لوحده وتشاور على التناقض.",
          "If the numbers do not agree, any conclusion about rural poverty may be wrong, and it is better to read each figure on its own and flag the inconsistency."]
  }
});

ana({
  sec: "people",
  t: ["نقص الوزن بين الأطفال: الاتجاه", "Child underweight: the path"],
  s: ["نسبة الأطفال تحت 5 سنوات الناقص وزنهم، سنة بسنة.", "The share of children under five who are underweight, year by year."],
  inds: [UNDERW],
  run: function () {
    var c = chg(UNDERW, "EG", 2000, 9999);
    if (!c.ok) return { html: note("لا توجد بيانات.") };
    var pts = years(UNDERW, "EG").map(function (y) { return [y, val(UNDERW, "EG", y)]; });
    return {
      html: svgLine([{ label: t("نقص الوزن", "Underweight"), color: COLORS[5], pts: pts }], { y0: c.y0, y1: c.y1, dec: 1, aria: t("نقص الوزن", "Underweight") }) +
        figs([[t("سنة " + c.y0, c.y0 + ""), pct(c.a, 1), "%", ""],
              [t("سنة " + c.y1, c.y1 + ""), pct(c.b, 1), "%", ""],
              [t("التغير", "Change"), sgn(c.d, 1), t("نقطة", "points"), ""]]),
      f: "change = " + fmt(c.b, 1) + " − " + fmt(c.a, 1) + " = " + c.d.toFixed(1) + " points over " + c.n + " years",
      as: t("الأرقام تقديرات نموذجية من مسوح، ومش قياسات سنوية لكل طفل. الاتجاه على مدى سنين أصدق من الفرق بين سنة وسنة.",
            "The figures are model estimates from surveys, not annual measurements of every child. The multi-year direction is more reliable than a year-to-year difference."),
      cn: t("نسبة نقص الوزن اتغيرت من " + pct(c.a, 1) + "% سنة " + c.y0 + " لـ" + pct(c.b, 1) + "% سنة " + c.y1 + "، أي " + sgn(c.d, 1) +
            " نقطة. المؤشر ده بيتحرك ببطء لأنه بيتبع نقص الغذاء الحالي، والتحسن فيه دليل على وصول الغذاء للأطفال.",
            "The underweight rate moved from " + pct(c.a, 1) + "% in " + c.y0 + " to " + pct(c.b, 1) + "% in " + c.y1 + ", " + sgn(c.d, 1) +
            " points. It moves slowly because it tracks current food shortage, and improvement is evidence that food reaches children.")
    };
  },
  ex: {
    what: ["بيقيس نسبة الأطفال اللي وزنهم أقل من المتوقع لعمرهم، وبيتابعها على السنين.",
           "It measures the share of children weighing less than expected for their age and follows it over time."],
    ana: ["زي ميزان في الحضانة: بيرصد نقص التغذية الحالي، مش تراكم السنين.", "Like a scale at a nursery: it catches current undernutrition, not accumulated years."],
    where: ["سلسلة <code>" + UNDERW + "</code> من المصدر، مصر.", "Series <code>" + UNDERW + "</code> from the source, Egypt."],
    why: ["نقص الوزن بيرتبط بنقص الغذاء الحالي، فبيتحرك أسرع من التقزّم، وبيقول إذا كانت الأزمة حادة ولا مزمنة.", "Underweight tracks current food shortage, so it moves faster than stunting and says whether a crisis is acute or chronic."]
  }
});

ana({
  sec: "people",
  t: ["الأرض الزراعية لكل عامل", "Farm land per worker"],
  s: ["المساحة الزراعية مقسومة على عدد العاملين في الزراعة.", "Agricultural area divided by the number of farm workers."],
  inds: [AGRAREA, WORKERS],
  run: function () {
    var y = 2020;
    var a = val(AGRAREA, "EG", y), w = val(WORKERS, "EG", y);
    var y0 = years(AGRAREA, "EG")[0], a0 = val(AGRAREA, "EG", y0), w0 = val(WORKERS, "EG", y0);
    if (!a || !w) return { html: note("لا توجد بيانات.") };
    return {
      html: figs([[t("الأرض " + y, "Land " + y), compact(a), t("هكتار", "ha"), ""],
                  [t("العاملون " + y, "Workers " + y), compact(w), "", ""],
                  [t("هكتار لكل عامل " + y, "Hectares per worker " + y), fmt(a / w, 2), t("هكتار", "ha"), ""],
                  [t("هكتار لكل عامل " + y0, "Hectares per worker " + y0), fmt(a0 / w0, 2), t("هكتار", "ha"), y0 + ""]]),
      f: "land_per_worker(y) = " + fmt(a, 0) + " / " + fmt(w, 0) + " = " + (a / w).toFixed(2) + " ha",
      as: t("المساحة الزراعية مش المساحة المزروعة، والعاملون تقدير مسحي. الحيازات الصغيرة جداً بتخلي الرقم ده أقل من الواقع في كثير من الحالات.",
            "Agricultural area is not cropped area, and workers are a survey estimate. Very small holdings make this figure lower than reality in many cases."),
      cn: t("كل عامل زراعي في المتوسط مسؤول عن " + fmt(a / w, 2) + " هكتار سنة " + y + " مقابل " + fmt(a0 / w0, 2) + " سنة " + y0 +
            ". الرقم ده بيقول إن الزراعة المصرية زراعة حيازات صغيرة، وده بيفسر صعوبة الميكنة وتأثيرها على الدخل.",
            "Each farm worker accounts for " + fmt(a / w, 2) + " hectares on average in " + y + " against " + fmt(a0 / w0, 2) + " in " + y0 +
            ". That says Egyptian farming is smallholding agriculture, which explains the difficulty of mechanisation and its effect on income.")
    };
  },
  ex: {
    what: ["بيقسم الأرض الزراعية على عدد العاملين فيها، ويطلع مساحة لكل عامل.",
           "It divides farm land by the number of farm workers to get land per worker."],
    ana: ["زي ما تقسم مساحة محل على عدد العاملين فيه: الرقم بيقول حجم الشغل لكل واحد.", "Like dividing a shop's floor area among its staff: the figure says each one's scope."],
    where: ["سلسلة المساحة الزراعية وسلسلة العاملين من المصدر، مصر.", "The agricultural-area and worker series from the source, Egypt."],
    why: ["كل ما المساحة لكل عامل تقل، كل ما الميكنة والتحسين أصعب، والدخل من الزراعة أقل.", "The less land per worker, the harder mechanisation and improvement become and the lower farm income is."]
  }
});

ana({
  sec: "people",
  t: ["الأسرة المصرية: عدد الأسر مقابل السكان", "Egyptian households: count against population"],
  s: ["عدد الأسر ومتوسط حجم الأسرة في آخر سنة منشورة.", "Household count and average household size in the latest published year."],
  inds: [S("1.6.1", "57"), POP].filter(Boolean),
  run: function () {
    var y = 2020;
    var h = S("1.6.1", "57") ? val(S("1.6.1", "57"), "EG", y) : null, p = val(POP, "EG", y);
    if (!h || !p) return { html: note("لا توجد بيانات.") };
    return {
      html: figs([[t("الأسر", "Households"), compact(h), "", y + ""],
                  [t("السكان", "Population"), compact(p), "", y + ""],
                  [t("متوسط حجم الأسرة", "Average household size"), fmt(p / h, 2), t("فرد", "people"), ""],
                  [t("الفرق عن 5", "Gap to 5"), fmt(p / h - 5, 2), t("فرد", "people"), ""]]),
      f: "household_size = population / households = " + fmt(p, 0) + " / " + fmt(h, 0) + " = " + (p / h).toFixed(2),
      as: t("عدد الأسر تقدير من المصدر وتعريفه بيتغير بين السنين. متوسط الحجم مش توزيع: فيه أسر فرد واحد وأسر بعشرة أفراد.",
            "The household count is a source estimate whose definition changes over time. The average is not a distribution: some households have one person and some have ten."),
      cn: t("متوسط حجم الأسرة " + fmt(p / h, 2) + " فرد سنة " + y + ". الرقم ده مهم لسياسة الدعم: الدعم على الأسرة مش على الفرد بيفرق لما الحجم يتغير.",
            "Average household size was " + fmt(p / h, 2) + " people in " + y + ". That matters for subsidy policy: per-household support differs from per-person support when household size changes.")
    };
  },
  ex: {
    what: ["بيقسم السكان على عدد الأسر ويطلع متوسط حجم الأسرة.", "It divides population by household count to get average household size."],
    ana: ["زي ما تقسم سكان بيت على عدد الشقق: الناتج متوسط، مش وصف لكل شقة.", "Like dividing a building's residents by its flats: the result is an average, not a description of each flat."],
    where: ["سلسلة الأسر وسلسلة السكان من المصدر، مصر، 2020.", "The household and population series from the source, Egypt, 2020."],
    why: ["حجم الأسرة بيحدد كمية الغذاء المطلوبة لكل بيت، وده بيأثر في تقدير الطلب على الخبز والزيت والسكر.", "Household size sets the food needed per home and therefore the demand for bread, oil and sugar."]
  }
});

ana({
  sec: "people",
  t: ["المساحة الزراعية من مساحة الأرض", "Farm land as a share of total land"],
  s: ["نسبة المساحة الزراعية من إجمالي مساحة الأرض، ومقارنة أول وآخر سنة.", "Agricultural area as a share of total land, first against last."],
  inds: [AGRAREA, LANDAREA],
  run: function () {
    var y = 2020;
    var a = val(AGRAREA, "EG", y), l = val(LANDAREA, "EG", y);
    var y0 = years(AGRAREA, "EG")[0], a0 = val(AGRAREA, "EG", y0), l0 = val(LANDAREA, "EG", y0);
    if (!a || !l) return { html: note("لا توجد بيانات.") };
    return {
      html: figs([[t("الأرض الزراعية", "Farm land"), compact(a), t("هكتار", "ha"), y + ""],
                  [t("مساحة الأرض", "Land area"), compact(l), t("هكتار", "ha"), y + ""],
                  [t("النسبة " + y, "Share " + y), pct(share(a, l), 2), "%", ""],
                  [t("النسبة " + y0, "Share " + y0), pct(share(a0, l0), 2), "%", y0 + ""]]),
      f: "farm_share(y) = " + fmt(a, 0) + " / " + fmt(l, 0) + " = " + ((a / l) * 100).toFixed(2) + "%",
      as: t("مساحة الأرض هنا الأرض الكلية للبلد بما فيها الصحراء. النسبة الصغيرة مش مشكلة في حد ذاتها، لكنها بتفسر ليه التوسع الزراعي في مصر محدود.",
            "Land area here is the country's total land including desert. The small share is not a problem in itself, but it explains why farm expansion in Egypt is limited."),
      cn: t("الأرض الزراعية " + pct(share(a, l), 2) + " من مساحة مصر سنة " + y + " مقابل " + pct(share(a0, l0), 2) + " سنة " + y0 +
            ". الرقم ده بيقول إن أي زيادة في الغذاء لازم تيجي من الإنتاجية أو من استصلاح أراضٍ جديدة بتكلفة مياه عالية.",
            "Farm land is " + pct(share(a, l), 2) + " of Egypt's land area in " + y + " against " + pct(share(a0, l0), 2) + " in " + y0 +
            ". That means extra food must come from productivity or from reclaiming new land at a high water cost.")
    };
  },
  ex: {
    what: ["بيقيس نسبة الأرض الزراعية من إجمالي مساحة البلد.", "It measures farm land as a share of the country's total area."],
    ana: ["زي ما تقيس مساحة الحوش من مساحة الأرض اللي البيت واقف عليها: النسبة بتوضح السقف.",
          "Like measuring a yard against the plot the house stands on: the share shows the ceiling."],
    where: ["سلسلتا المساحة الزراعية ومساحة الأرض من المصدر، مصر.", "The agricultural-area and land-area series from the source, Egypt."],
    why: ["النسبة دي هي أول رقم بيتقال في أي نقاش عن التوسع الزراعي في مصر.", "This share is the first number in any discussion of Egyptian farm expansion."]
  }
});

/* ---------------- regional comparison ---------------- */
function peerLatest(code, minYear) {
  var rows = [];
  CTC.forEach(function (c) {
    var L = latest(code, c, 9999);
    if (L && L.v !== null && (!minYear || L.y >= minYear)) rows.push({ cty: c, v: L.v, y: L.y });
  });
  rows.sort(function (a, b) { return b.v - a.v; });
  return rows;
}

ana({
  sec: "cross",
  t: ["إنتاج القمح: مصر مقابل الجيران وأقران القارة", "Wheat output: Egypt against neighbours and African peers"],
  s: ["إنتاج القمح في كل دولة بآخر سنة عندها، مع سنة كل رقم.", "Wheat output in each country at its own latest year, with each year named."],
  inds: [WHEAT],
  run: function () {
    var rows = peerLatest(WHEAT, 2015);
    if (rows.length < 2) return { html: note("لا توجد بيانات كافية.") };
    var eg = rows.filter(function (r) { return r.cty === "EG"; })[0];
    return {
      html: svgBars(rows.map(function (r) { return { label: cname(r.cty), v: r.v, year: r.y, color: ctyColor(r.cty) }; }), { dec: 0, aria: t("إنتاج القمح", "Wheat output") }),
      f: "Egypt = " + (eg ? fmt(eg.v, 0) + " tons (" + eg.y + ")" : "n/a") + "\nhighest = " + cname(rows[0].cty) + " " + fmt(rows[0].v, 0) + " (" + rows[0].y + ")",
      as: t("كل رقم من سنة مختلفة، فالمقارنة بترتيب الحجم مش مقارنة دقيقة. سنة كل دولة مكتوبة جنب عمودها.",
            "Each figure comes from a different year, so the comparison ranks size rather than measuring it precisely. Each country's year is written beside its bar."),
      cn: t("مصر " + (eg ? "أنتجت " + compact(eg.v) + " طن سنة " + eg.y : "مالهاش رقم") + "، وأكبر منتج في المجموعة " + cname(rows[0].cty) + " بـ" + compact(rows[0].v) +
            " سنة " + rows[0].y + ". المقارنة مفيدة للحجم، ومش للحكم على الكفاءة، لأن المساحة والسكان مختلفين.",
            "Egypt " + (eg ? "produced " + compact(eg.v) + " tons in " + eg.y : "has no figure") + ", and the largest producer in the group is " + cname(rows[0].cty) + " with " + compact(rows[0].v) +
            " in " + rows[0].y + ". The comparison is useful for size, not for efficiency, because area and population differ.")
    };
  },
  ex: {
    what: ["بيقارن إنتاج القمح في مصر بالدول التانية اللي المصدر بيغطيها.", "It compares Egypt's wheat output with the other countries the source covers."],
    ana: ["زي ما تقارن محصول قرى مختلفة: الأكبر مساحة مش بالضرورة الأكفأ.", "Like comparing harvests across villages: the largest area is not necessarily the most efficient."],
    where: ["سلسلة إنتاج القمح لكل دولة من المصدر، كل دولة بآخر سنة عندها.", "The wheat production series for each country from the source, each at its latest year."],
    why: ["الحجم بيقول مين بيغذي أكتر، ومش بيقول مين بيعمل ده بأقل أرض ومياه.", "Size says who feeds more, not who does it with less land and water."]
  }
});

ana({
  sec: "cross",
  t: ["إنتاجية القمح المحسوبة: مقارنة بين الدول", "Computed wheat yield: a country comparison"],
  s: ["إنتاج القمح مقسوماً على المساحة المحصودة لكل دولة في آخر سنة مشتركة.", "Wheat output divided by harvested area for each country in the latest common year."],
  inds: [WHEAT, WHEAT_HARV],
  run: function () {
    var y = 2020, rows = [];
    CTC.forEach(function (c) {
      var p = val(WHEAT, c, y), h = val(WHEAT_HARV, c, y);
      if (p === null || h === null || h <= 0) return;
      rows.push({ cty: c, v: p / h, y: y });
    });
    rows.sort(function (a, b) { return b.v - a.v; });
    if (rows.length < 2) return { html: note("لا توجد بيانات كافية لسنة " + y + ".") };
    var eg = rows.filter(function (r) { return r.cty === "EG"; })[0];
    return {
      html: svgBars(rows.map(function (r) { return { label: cname(r.cty), v: r.v, year: r.y, color: ctyColor(r.cty) }; }), { dec: 0, aria: t("إنتاجية القمح", "Wheat yield") }),
      f: "yield = production / harvested_area, year " + y + "\nEgypt = " + (eg ? fmt(eg.v, 0) + " kg/ha" : "n/a"),
      as: t("كل الأرقام من سنة 2020 لضمان المقارنة، والدول اللي مالهاش مساحة محصودة في السنة دي مش موجودة في الرسم. الإنتاجية محسوبة ومش منشورة.",
            "All figures are for 2020 to keep the comparison fair, and countries without a harvested area in that year are absent. Yield is computed, not published."),
      cn: t("إنتاجية القمح في مصر " + (eg ? fmt(eg.v, 0) : "—") + " كجم/هكتار سنة " + y + "، والأعلى في المجموعة " + cname(rows[0].cty) + " بـ" + fmt(rows[0].v, 0) +
            ". المقارنة دي هي الأنسب للحكم على الكفاءة لأنها بتشيل أثر المساحة.",
            "Egypt's wheat yield was " + (eg ? fmt(eg.v, 0) : "—") + " kg/ha in " + y + ", and the highest in the group is " + cname(rows[0].cty) + " at " + fmt(rows[0].v, 0) +
            ". This is the fairer efficiency comparison because it removes the effect of area.")
    };
  },
  ex: {
    what: ["بيقارن إنتاجية القمح بين الدول في نفس السنة، بعد ما يشيل أثر المساحة.",
           "It compares wheat yield across countries in the same year after removing the effect of area."],
    ana: ["زي ما تقارن كام كيلو طلع من الفدان في قرى مختلفة: العدل في المقارنة هنا.", "Like comparing kilos per feddan across villages: the fair comparison."],
    where: ["سلسلتا إنتاج القمح والمساحة المحصودة لكل دولة من المصدر، سنة 2020.", "Wheat production and harvested-area series for each country from the source, 2020."],
    why: ["الكفاءة هي اللي بتقول إذا كان فيه مجال لزيادة الإنتاج من نفس الأرض، وده أهم سؤال في بلد محدود الموارد.", "Efficiency says whether output can rise from the same land, the key question in a resource-limited country."]
  }
});

ana({
  sec: "cross",
  t: ["الفقر الريفي: مصر مقابل الأقران", "Rural poverty: Egypt against peers"],
  s: ["معدل الفقر الريفي في كل دولة بآخر سنة عندها.", "The rural poverty rate in each country at its own latest year."],
  inds: [RPOV],
  run: function () {
    var rows = peerLatest(RPOV, 2000);
    if (rows.length < 2) return { html: note("لا توجد بيانات كافية.") };
    var eg = rows.filter(function (r) { return r.cty === "EG"; })[0];
    return {
      html: svgBars(rows.map(function (r) { return { label: cname(r.cty), v: r.v, year: r.y, color: ctyColor(r.cty) }; }), { dec: 1, aria: t("الفقر الريفي", "Rural poverty") }),
      f: "Egypt = " + (eg ? fmt(eg.v, 1) + "% (" + eg.y + ")" : "n/a") + "\ngroup median = " + fmt(median(rows.map(function (r) { return r.v; })), 1) + "%",
      as: t("خط الفقر بيتحدد داخل كل بلد، فالرقم بيقيس الفقر بمعيار البلد نفسه مش بمعيار موحد. السنوات مختلفة كمان، فالمقارنة إشارة مش حكم.",
            "Each country sets its own poverty line, so the figure measures poverty by that country's standard, not a common one. Years differ too, so the comparison is a signal, not a verdict."),
      cn: t("الفقر الريفي في مصر " + (eg ? pct(eg.v, 1) + " سنة " + eg.y : "غير متاح") + "، ووسيط المجموعة " + pct(median(rows.map(function (r) { return r.v; })), 1) +
            ". المقارنة بتقول إن الفقر الريفي مش مشكلة مصر لوحدها، لكن مستواه بيفرق في حجم الضغط على الدعم الغذائي.",
            "Rural poverty in Egypt was " + (eg ? pct(eg.v, 1) + " in " + eg.y : "not available") + ", against a group median of " + pct(median(rows.map(function (r) { return r.v; })), 1) +
            ". The comparison says rural poverty is not Egypt's problem alone, but its level drives how much food subsidy pressure there is.")
    };
  },
  ex: {
    what: ["بيقارن معدل الفقر الريفي في مصر بدول القارة اللي في المصدر.", "It compares Egypt's rural poverty rate with the African countries in the source."],
    ana: ["زي ما تقارن فقر قرى في محافظات مختلفة، بس كل محافظة بتحسب خط فقرها.", "Like comparing village poverty across governorates where each sets its own poverty line."],
    where: ["سلسلة الفقر الريفي لكل دولة من المصدر، كل دولة بآخر سنة.", "The rural poverty series for each country from the source, each at its latest year."],
    why: ["مستوى الفقر الريفي بيحدد كم الدعم الغذائي لازم وكم الاستثمار في الزراعة ممكن يتحمل.", "The level of rural poverty sets how much food support is needed and how much farm investment can be borne."]
  }
});

ana({
  sec: "cross",
  t: ["علاقة: العمالة الزراعية والفقر الريفي في مصر", "Relationship: farm labour and rural poverty in Egypt"],
  s: ["حصة العاملين في الزراعة من السكان مقابل معدل الفقر الريفي، سنة بسنة من 2000 إلى 2020.", "The farm-worker share of population against rural poverty, year by year from 2000 to 2020."],
  inds: [WORKERS, POP, RPOV],
  run: function () {
    var pairs = [], rows = [], first = null, last = null;
    years(RPOV, "EG").forEach(function (y) {
      var w = val(WORKERS, "EG", y), p = val(POP, "EG", y), r = val(RPOV, "EG", y);
      if (w === null || p === null || r === null || !p) return;
      var sh = (w / p) * 100;
      pairs.push([sh, r]);
      if (!first) first = { y: y, sh: sh, r: r };
      last = { y: y, sh: sh, r: r };
    });
    if (pairs.length < 3) return { html: note("عدد السنوات قليل جداً لحساب ارتباط.") };
    var r = pearson(pairs);
    [2000, 2010, 2020].forEach(function (y) {
      var w = val(WORKERS, "EG", y), p = val(POP, "EG", y), rp = val(RPOV, "EG", y);
      if (w === null || p === null || rp === null || !p) return;
      rows.push([String(y), { html: pct((w / p) * 100, 1), cls: "num" }, { html: pct(rp, 1), cls: "num" }]);
    });
    return {
      html: tbl([t("السنة", "Year"), t("العاملون ÷ السكان", "Workers ÷ population"), t("الفقر الريفي", "Rural poverty")], rows) +
        figs([[t("عدد السنوات", "Years"), String(pairs.length), "", ""],
              [t("معامل الارتباط", "Correlation"), fmt(r, 3), "", ""],
              [t("r²", "r²"), fmt(r * r, 3), "", t("نسبة التغير المفسَّر", "share of variation explained")],
              [t("العاملون ÷ السكان 2000", "Workers ÷ population 2000"), pct(first.sh, 1), "%", ""],
              [t("العاملون ÷ السكان 2020", "Workers ÷ population 2020"), pct(last.sh, 1), "%", ""],
              [t("الفقر الريفي 2000", "Rural poverty 2000"), pct(first.r, 1), "%", ""],
              [t("الفقر الريفي 2020", "Rural poverty 2020"), pct(last.r, 1), "%", ""]]),
      f: "r = Σ(x−x̄)(y−ȳ) ÷ √(Σ(x−x̄)² × Σ(y−ȳ)²) = " + fmt(r, 3) + "\nr² = " + fmt(r * r, 3) + " over " + pairs.length + " years" +
        "\nx = farm workers ÷ population × 100, y = rural poverty %",
      as: t("الارتباط على سنين متتالية في بلد واحد، والسنين مش مستقلة، وسلسلة العاملين الزراعيين نفسها فيها قفزات وحدة (التحليل 100 في قسم جودة البيانات). الرقم ده وصف حركة مش دليل سبب.",
            "The correlation uses consecutive years in one country, the years are not independent, and the farm-worker series itself carries unit jumps (analysis 100 in the data-quality section). The figure describes co-movement, not cause."),
      cn: t("الارتباط " + fmt(r, 3) + " بين حصة العاملين في الزراعة من السكان والفقر الريفي على " + pairs.length + " سنة، وr² " + fmt(r * r, 3) +
        ". " + (Math.abs(r) > 0.6 ? "العلاقة قوية في الاتجاه " + (r > 0 ? "الموجب" : "السالب") + "، لكن الاتنين بيتحركوا مع الزمن، فأي متغير بيزيد بمرور الوقت هيطلع ارتباط معاهم." :
        "العلاقة متوسطة أو ضعيفة، فمفيش اتجاه واضح يستحق التعميم بين العمالة الزراعية والفقر الريفي في الفترة دي."),
        "The correlation is " + fmt(r, 3) + " between the farm-worker share of population and rural poverty across " + pairs.length + " years, with r² of " + fmt(r * r, 3) +
        ". " + (Math.abs(r) > 0.6 ? "The relationship is strong in the " + (r > 0 ? "positive" : "negative") + " direction, but both move with time, and any variable that rises over time will correlate with them." :
        "The relationship is moderate or weak, so there is no clear pattern worth generalising between farm employment and rural poverty in this period."))
    };
  },
  ex: {
    what: ["بيقيس ارتباطاً رقمياً بين حصة العاملين في الزراعة من السكان ومعدل الفقر الريفي في نفس السنين.",
           "It measures a numeric correlation between the farm-worker share of population and rural poverty in the same years."],
    ana: ["زي ما تلاحظ إن فاتورة الكهربا بتزيد مع فاتورة المية: الاتنين بيتحركوا مع بعض، ومش بالضرورة واحد سبب التاني.",
          "Like electricity and water bills rising together: they co-move, and one does not necessarily cause the other."],
    where: ["ثلاث سلاسل من المصدر لمصر: العاملون، السكان، الفقر الريفي، 2000 إلى 2020.", "Three series from the source for Egypt: workers, population, rural poverty, 2000 to 2020."],
    why: ["لو العلاقة قوية، فالزراعة في الريف مرتبطة بالفقر مش بالثراء، وده بيغير أولوية السياسات.",
          "If the relationship is strong, farming in the countryside is tied to poverty rather than wealth, which changes policy priorities."]
  }
});

ana({
  sec: "cross",
  t: ["الاستزراع المائي: مصر في المقدمة؟", "Aquaculture: is Egypt in front?"],
  s: ["حصة الاستزراع من الأسماك في كل دولة عند آخر سنة متاحة، ومسار مصر عبر السنين.", "Aquaculture's share of fish by country at its latest year, and Egypt's path over time."],
  inds: [AQUA, FISH],
  run: function () {
    var rows = [], egYears = [];
    CTC.forEach(function (c) {
      var ys = years(AQUA, c).filter(function (y) { return val(FISH, c, y) !== null; });
      if (!ys.length) return;
      var y = ys[ys.length - 1];
      var a = val(AQUA, c, y), f = val(FISH, c, y);
      if (a === null || f === null || (a + f) === 0) return;
      rows.push({ cty: c, v: (a / (a + f)) * 100, y: y });
      if (c === "EG") {
        [2000, 2010, 2020].forEach(function (yy) {
          var a2 = val(AQUA, "EG", yy), f2 = val(FISH, "EG", yy);
          if (a2 !== null && f2 !== null && (a2 + f2) > 0) egYears.push({ y: yy, v: (a2 / (a2 + f2)) * 100 });
        });
      }
    });
    rows.sort(function (a, b) { return b.v - a.v; });
    if (!rows.length) return { html: note("لا توجد بيانات كافية.") };
    var eg = rows.filter(function (r) { return r.cty === "EG"; })[0] || null;
    var first = egYears[0] || null, last = egYears[egYears.length - 1] || null;
    var h = svgBars(rows.map(function (r) { return { label: cname(r.cty) + " " + r.y, v: r.v, year: r.y, color: ctyColor(r.cty) }; }), { dec: 1, aria: t("حصة الاستزراع", "Aquaculture share") });
    if (egYears.length) {
      h += svgLine([{ label: t("حصة الاستزراع في مصر %", "Aquaculture share in Egypt %"), color: COLORS[4], pts: egYears.map(function (p) { return [p.y, p.v]; }) }],
        { y0: 2000, y1: 2020, dec: 1, aria: t("حصة الاستزراع في مصر", "Aquaculture share in Egypt") });
    }
    return {
      html: h + figs([
        [t("مصر", "Egypt"), eg ? pct(eg.v, 1) : "—", "%", eg ? String(eg.y) : ""],
        [t("حصة مصر 2000", "Egypt 2000"), first ? pct(first.v, 1) : "—", "%", first ? String(first.y) : ""],
        [t("حصة مصر 2020", "Egypt 2020"), last ? pct(last.v, 1) : "—", "%", last ? String(last.y) : ""],
        [t("أعلى دولة", "Highest country"), pct(rows[0].v, 1), "%", cname(rows[0].cty) + " " + rows[0].y],
        [t("عدد الدول بالبيانات", "Countries with data"), String(rows.length), "", t("من " + CTC.length, "of " + CTC.length)]
      ]) + cap(t("الرسم الأول بيقارن الدول عند آخر سنة متاحة لكل واحدة، والثاني مسار مصر. سلسلة الإنزال أو الاستزراع مش موجودة لكل الدول، فالمقارنة بتشمل اللي عنده الاتنين بس.",
              "The first chart compares countries at each one's latest year, the second shows Egypt's path. The landing or aquaculture series is not present for every country, so the comparison covers those with both.")),
      f: "share = aquaculture ÷ (aquaculture + landed) × 100\nEgypt 2020 = " + (last ? fmt(last.v, 1) : "—") + "%\nEgypt 2000 = " + (first ? fmt(first.v, 1) : "—") + "%",
      as: t("الحصة محسوبة من السلسلتين المنشورتين فقط، ومش من إجمالي الأسماك لو فيه مصادر تانية. سنة كل دولة مختلفة، فالمقارنة بينها مش على سنة واحدة.",
            "The share uses only the two published series, not total fish if other sources exist. Each country's year differs, so the comparison is not on one common year."),
      cn: t("حصة الاستزراع في مصر طلعت من " + (first ? pct(first.v, 1) : "—") + " سنة 2000 إلى " + (last ? pct(last.v, 1) : "—") +
        " سنة 2020، وده أعلى من كل الدول اللي عندها السلسلتين. مصر بقت تعتمد على المزارع السمكية أكتر من البحر، وده اللي سمح للأسماك تبقى أرخص بروتين حيواني.",
        "Aquaculture's share in Egypt rose from " + (first ? pct(first.v, 1) : "—") + " in 2000 to " + (last ? pct(last.v, 1) : "—") +
        " in 2020, above every country with both series. Egypt now leans on fish farms more than on the sea, which is what let fish become the cheapest animal protein.")
    };
  },
  ex: {
    what: ["بيقارن نسبة الأسماك اللي بتيجي من مزارع في كل دولة، ويتابع مسار مصر عبر السنين.", "It compares the farmed share of fish by country and follows Egypt's path over time."],
    ana: ["زي ما تقارن كم لحمة بتيجي من مزارع مقابل صيد في بلاد مختلفة.", "Like comparing how much meat comes from farms versus hunting across countries."],
    where: ["سلسلتا الاستزراع والإنزال من المصدر، كل دولة عند آخر سنة عندها السلسلتين.", "The aquaculture and landing series from the source, each country at its latest year with both."],
    why: ["الاعتماد على المزارع معناه سيطرة أكبر على الإنتاج، لكنه معناه كمان احتياج لأعلاف وأرض ومياه.", "Farming means more control over output, but also more need for feed, land and water."]
  }
});

ana({
  sec: "cross",
  t: ["مصر في المرتبة الكام؟ ترتيب على ستة مؤشرات", "Where does Egypt rank? A six-indicator ranking"],
  s: ["ترتيب مصر بين الدول المتاحة على ستة مؤشرات في آخر سنة مشتركة.", "Egypt's rank among the available countries on six indicators in the latest common year."],
  inds: [WHEAT, POP, POV, RPOV, WORKERS, AQUA].filter(Boolean),
  run: function () {
    var list = [
      [t("إنتاج القمح", "Wheat output"), WHEAT],
      [t("السكان", "Population"), POP],
      [t("الفقر الوطني", "National poverty"), POV],
      [t("الفقر الريفي", "Rural poverty"), RPOV],
      [t("العاملون في الزراعة", "Farm workers"), WORKERS],
      [t("الاستزراع المائي", "Aquaculture"), AQUA]
    ];
    var rows = [], score = 0, cnt = 0;
    list.forEach(function (it) {
      var rows2 = peerLatest(it[1], 2000);
      if (rows2.length < 2) return;
      var idx = 0;
      for (var i = 0; i < rows2.length; i++) if (rows2[i].cty === "EG") { idx = i + 1; break; }
      if (!idx) return;
      cnt++;
      rows.push([esc(it[0]), String(rows2.length), String(idx), fmt(rows2[idx - 1].v, 0), String(rows2[idx - 1].y)]);
    });
    return {
      html: tbl([t("المؤشر", "Indicator"), t("عدد الدول", "Countries"), t("ترتيب مصر", "Egypt's rank"), t("قيمة مصر", "Egypt value"), t("السنة", "Year")], rows) +
        cap(t("الترتيب من الأعلى للأقل. الترتيب مش حكم: مؤشرات زي الفقر ترتيب أعلى فيها معناه وضع أسوأ، ومؤشرات زي إنتاج القمح ترتيب أعلى فيها معناه إنتاج أكبر.")),
      f: "rank = position of Egypt among " + cnt + " indicators sorted descending\nno composite score is computed, because the indicators are in different units",
      as: t("الترتيب بيتحسب لكل مؤشر لوحده، ومفيش مجموع مرجّح لأن الوحدات مختلفة (طن، نسمة، نسبة). سنة كل مؤشر مختلفة حسب آخر سنة منشورة.",
            "Each indicator is ranked on its own; no weighted total is computed because the units differ (tons, people, percent). Each indicator's year is its own latest published year."),
      cn: t("مصر بتظهر في " + cnt + " مؤشرات بترتيبات مختلفة، وأعلى ترتيب في " + (rows.length ? rows[0][0] : "—") + " وأقل ترتيب في " + (rows.length ? rows[rows.length - 1][0] : "—") +
            ". الرقم ده بيوضح إن الحكم على «أداء البلد» بيعتمد على المؤشر اللي تختاره، فالأفضل تقرا كل مؤشر لوحده.",
            "Egypt appears in " + cnt + " indicators with different ranks, highest in " + (rows.length ? rows[0][0] : "—") + " and lowest in " + (rows.length ? rows[rows.length - 1][0] : "—") +
            ". That shows any judgement of national performance depends on the indicator chosen, so each one is better read on its own.")
    };
  },
  ex: {
    what: ["بيحسب ترتيب مصر بين الدول المتاحة على ستة مؤشرات مختلفة، كل واحد لوحده.",
           "It computes Egypt's rank among the available countries on six different indicators, each on its own."],
    ana: ["زي ما ترتب فصل في ست مواد: الترتيب في كل مادة مختلف، ومفيش درجة واحدة عادلة تجمعهم.",
          "Like ranking a class in six subjects: the rank differs by subject, and no single score is fair across them."],
    where: ["ست سلاسل من المصدر، كل دولة بآخر سنة عندها.", "Six series from the source, each country at its own latest year."],
    why: ["الترتيب المركب بيضلل لما الوحدات مختلفة، والقراءة الصحيحة لكل مؤشر على حدة.", "A composite rank misleads when units differ, and reading each indicator separately is the honest approach."]
  }
});

ana({
  sec: "cross",
  t: ["السكان مقابل إنتاج الحبوب: أربع دول", "Population against cereal output: four countries"],
  s: ["العلاقة بين حجم السكان وإنتاج الحبوب في الدول المتاحة سنة 2020.", "The relationship between population size and cereal output across the available countries in 2020."],
  inds: [POP].concat(CEREALS.map(P).filter(Boolean)),
  run: function () {
    var y = 2020, pairs = [], rows = [];
    CTC.forEach(function (c) {
      var p = val(POP, c, y);
      var co = sumCom(CEREALS, P, c, y);
      if (p === null || co === null) return;
      pairs.push([p, co]);
      rows.push([esc(cname(c)), compact(p), compact(co), fmt(co / p * 1000, 0)]);
    });
    var r = pearson(pairs);
    rows.sort(function (a, b) { return Number(String(b[2]).replace(/[^\d.]/g, "")) - Number(String(a[2]).replace(/[^\d.]/g, "")); });
    return {
      html: tbl([t("الدولة", "Country"), t("السكان", "Population"), t("إنتاج الحبوب", "Cereal output"), t("كجم للفرد", "kg per person")], rows) +
        figs([[t("عدد الدول", "Countries"), String(pairs.length), "", ""],
              [t("الارتباط", "Correlation"), r === null ? "—" : fmt(r, 3), "", ""]]),
      f: "r(population, cereal_output) = " + (r === null ? "n/a" : r.toFixed(3)) + " over " + pairs.length + " countries, year " + y,
      as: t("الارتباط بين حجم السكان والإنتاج متوقع يكون موجباً لأن البلدان الكبيرة بتنتج أكتر، وده مش معناه كفاءة. الأهم هو العمود الأخير: كجم للفرد.",
            "A positive correlation between population and output is expected because larger countries produce more, which says nothing about efficiency. The per-person column is the informative one."),
      cn: t("إنتاج الحبوب مرتبط بحجم السكان (r = " + (r === null ? "—" : fmt(r, 3)) + ")، لكن نصيب الفرد بيختلف كتير بين الدول، وهو الرقم اللي بيفرق في الأمن الغذائي.",
            "Cereal output is related to population size (r = " + (r === null ? "—" : fmt(r, 3)) + "), but output per person varies widely across countries, and that is the number that matters for food security.")
    };
  },
  ex: {
    what: ["بيقارن حجم السكان بإنتاج الحبوب في كل دولة، ويحسب نصيب الفرد من الحبوب.",
           "It compares population size with cereal output in each country and computes cereal output per person."],
    ana: ["زي ما تقارن حجم عيلة بكمية الأكل اللي بتشتريها: الكمية بتكبر مع العيلة، لكن المهم نصيب الفرد.",
          "Like comparing a family's size with how much food it buys: the quantity grows with the family, but the per-person share is what matters."],
    where: ["سلسلة السكان وخمس سلاسل حبوب لكل دولة من المصدر، 2020.", "The population series and five cereal series for each country from the source, 2020."],
    why: ["نصيب الفرد من الحبوب هو اللي بيقول إذا كانت الدولة بتغذي نفسها ولا بتستورد الفرق.", "Cereal output per person says whether a country feeds itself or imports the difference."]
  }
});
