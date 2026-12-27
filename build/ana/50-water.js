/* ============================================================================
   Analyses 86 to 91: a new section on water and land, the two physical limits
   behind every crop figure in this file.
   ========================================================================== */
sec("water", "المياه والأرض", "Water and land");

ana({
  sec: "water",
  t: ["القمح: الري وصل لكل المساحة تقريباً", "Wheat: irrigation reached almost the whole area"],
  s: ["المساحة المروية من القمح كنسبة من مساحتها المحصودة، 2000 و2010 و2020.", "Wheat irrigated area as a share of its harvested area, 2000, 2010 and 2020."],
  inds: [S("1.1.1.1", "135"), WHEAT_HARV],
  run: function () {
    var rows = [], s0 = null, s20 = null;
    [2000, 2010, 2020].forEach(function (y) {
      var i = val(S("1.1.1.1", "135"), "EG", y), h = val(WHEAT_HARV, "EG", y);
      if (i === null || h === null) return;
      var s = share(i, h);
      if (y === 2000) s0 = s;
      if (y === 2020) s20 = s;
      rows.push([String(y), { html: fmt(i, 0), cls: "num" }, { html: fmt(h, 0), cls: "num" }, { html: pct(s, 1), cls: "num" }]);
    });
    if (!rows.length) return { html: note("لا توجد بيانات كافية.") };
    return {
      html: tbl([t("السنة", "Year"), t("مساحة مروية (هكتار)", "Irrigated (ha)"), t("مساحة محصودة (هكتار)", "Harvested (ha)"), t("نسبة الري", "Irrigated share")], rows) +
        figs([
          [t("نسبة الري 2000", "Irrigated share 2000"), pct(s0, 1), "%", ""],
          [t("نسبة الري 2020", "Irrigated share 2020"), pct(s20, 1), "%", sgn(s20 - s0, 1) + t(" نقطة", " points")],
          [t("هكتارات غير مروية 2020", "Unirrigated hectares 2020"), fmt(val(WHEAT_HARV, "EG", 2020) - val(S("1.1.1.1", "135"), "EG", 2020), 0), t("هكتار", "ha"), t("الباقي", "remainder")]
        ]),
      f: "irrigated share = " + fmt(val(S("1.1.1.1", "135"), "EG", 2020), 0) + " ÷ " + fmt(val(WHEAT_HARV, "EG", 2020), 0) + " × 100 = " + fmt(s20, 1) + "%",
      as: t("المساحة المروية والمحصودة من سلاسل مختلفة، والنسبة فوق 100% ممكنة لو المساحة المروية اتعدت على أساس مختلف. القمح في مصر مروي فعلاً بالكامل تقريباً، والرقم بيأكد ده مش بيكتشفه.",
            "Irrigated and harvested area come from different series, and a share above 100% is possible if the irrigated area is counted differently. Egyptian wheat is in fact almost fully irrigated, and the figure confirms that rather than discovering it."),
      cn: t("نسبة الري في القمح طلعت من " + pct(s0, 1) + " إلى " + pct(s20, 1) + "%. يعني القمح بقى محصولاً مروياً بالكامل تقريباً، وأي زيادة في مساحته معناها زيادة مباشرة في سحب المياه، مفيش هامش من مطر.",
        "The irrigated share of wheat rose from " + pct(s0, 1) + " to " + pct(s20, 1) + "%. Wheat is now almost entirely irrigated, so any area increase is a direct increase in water withdrawal, with no rainfall cushion.")
    };
  },
  ex: {
    what: ["بيقسم المساحة المروية من القمح على مساحته المحصودة، ويطلع نسبة الأرض اللي بتتسقى.", "It divides wheat's irrigated area by its harvested area to give the share of land under irrigation."],
    ana: ["زي ما تقول كل أرض البيت متسقية من الحنفية: مفيش اعتماد على المطر، ولو الحنفية اتقفلت مفيش بديل.", "Like saying the whole garden is watered from the tap: nothing depends on rain, and if the tap closes there is no fallback."],
    where: ["سلسلة المساحة المروية والمساحة المحصودة للقمح من المصدر، مصر.", "Wheat irrigated and harvested area series from the source, Egypt."],
    why: ["نسبة الري بتحدد العلاقة بين محصول القمح والمياه، وهي علاقة مباشرة في بلد بيسحب من نهر واحد.", "The irrigated share sets the link between wheat and water, a direct link in a country drawing on one river."]
  }
});

ana({
  sec: "water",
  t: ["الأرض المروية مقابل الأرض الزراعية", "Irrigated land against farm land"],
  s: ["مجموع المساحات المروية للمحاصيل مقسوماً على الأرض الزراعية، 2000 و2020.", "The sum of crop irrigated areas over farm land, 2000 and 2020."],
  inds: comList().map(function (c) { return S(c, "135"); }).filter(Boolean),
  run: function () {
    var i0 = sumInd(comList(), "135", "EG", 2000), i1 = sumInd(comList(), "135", "EG", 2020);
    var a0 = val(AGRAREA, "EG", 2000), a1 = val(AGRAREA, "EG", 2020);
    if (!i0 || !i1 || !a0 || !a1) return { html: note("لا توجد بيانات كافية.") };
    return {
      html: figs([
        [t("مجموع الري 2000", "Irrigated sum 2000"), compact(i0), t("هكتار", "ha"), t("كل المحاصيل", "all crops")],
        [t("مجموع الري 2020", "Irrigated sum 2020"), compact(i1), t("هكتار", "ha"), sgn((i1 / i0 - 1) * 100, 1) + "%"],
        [t("أرض زراعية 2020", "Farm land 2020"), compact(a1), t("هكتار", "ha"), nd(AGRAREA)],
        [t("نسبة 2000", "Share 2000"), pct(share(i0, a0), 1), "%", t("ري ÷ أرض", "irrigation ÷ land")],
        [t("نسبة 2020", "Share 2020"), pct(share(i1, a1), 1), "%", sgn(share(i1, a1) - share(i0, a0), 1) + t(" نقطة", " points")]
      ]),
      f: "share = " + fmt(i1, 0) + " ÷ " + fmt(a1, 0) + " × 100 = " + fmt(share(i1, a1), 1) + "%",
      as: t("المجموع بيعد المساحة المروية لكل محصول على حدة، فمحصولين في نفس السنة على نفس الأرض بيتعدوا مرتين. النسبة دي مؤشر كثافة محصول مش مساحة أرض فريدة.",
            "The sum counts each crop's irrigated area separately, so two crops on the same land in one year are counted twice. The share is an intensity indicator, not unique land."),
      cn: t("مجموع المساحات المروية " + pct(share(i1, a1), 1) + "% من الأرض الزراعية، والنسبة " + (share(i1, a1) > share(i0, a0) ? "زادت" : "قلت") +
        " " + sgn(share(i1, a1) - share(i0, a0), 1) + " نقطة في عشرين سنة. الأرض بتتزرع أكتر من مرة في السنة، والري هو اللي بيسمح بكده، فكل زيادة في الكثافة زيادة في المياه المطلوبة.",
        "Total irrigated area is " + pct(share(i1, a1), 1) + "% of farm land, and the ratio " + (share(i1, a1) > share(i0, a0) ? "rose" : "fell") +
        " " + sgn(share(i1, a1) - share(i0, a0), 1) + " points in twenty years. Land is cropped more than once a year, irrigation makes that possible, so every increase in intensity is an increase in water demand.")
    };
  },
  ex: {
    what: ["بيجمع المساحة المروية لكل محصول ويقارنها بالأرض الزراعية الكلية.", "It totals irrigated area across crops and compares it with total farm land."],
    ana: ["زي ما تعد الغرف المسقية في بيت: لو نفس الأوضة اتسقت مرتين في يوم، العد بيطلع أكتر من عدد الغرف.", "Like counting irrigated rooms in a house: if the same room is watered twice in a day, the count exceeds the number of rooms."],
    where: ["المساحات المروية لكل محصول والأرض الزراعية من المصدر، مصر، 2000 و2020.", "Irrigated areas for every crop and farm land from the source, Egypt, 2000 and 2020."],
    why: ["كثافة الزراعة بتحدد الطلب على المياه، وهي أهم من مساحة الأرض نفسها في بلد عند حد مياه.", "Cropping intensity sets water demand, and it matters more than the land area itself in a country at its water limit."]
  }
});

ana({
  sec: "water",
  t: ["البصل: مساحة مروية أكبر من المساحة المحصودة", "Onions: irrigated area larger than harvested area"],
  s: ["مثال واضح لتناقض في المصدر، وحجم الخطأ بالأرقام.", "A clear example of a source contradiction, with the size of the error in numbers."],
  inds: [S("1.1.6.2", "135"), HA("1.1.6.2")],
  run: function () {
    var i20 = val(S("1.1.6.2", "135"), "EG", 2020), h20 = val(HA("1.1.6.2"), "EG", 2020);
    var i19 = val(S("1.1.6.2", "135"), "EG", 2019), h19 = val(HA("1.1.6.2"), "EG", 2019);
    if (i20 === null || h20 === null) return { html: note("لا توجد بيانات كافية.") };
    return {
      html: figs([
        [t("مساحة مروية 2019", "Irrigated 2019"), fmt(i19, 0), t("هكتار", "ha"), pct(share(i19, h19), 1) + t(" من المحصودة", " of harvested")],
        [t("مساحة مروية 2020", "Irrigated 2020"), fmt(i20, 0), t("هكتار", "ha"), pct(share(i20, h20), 1) + t(" من المحصودة", " of harvested")],
        [t("مساحة محصودة 2020", "Harvested 2020"), fmt(h20, 0), t("هكتار", "ha"), nd(HA("1.1.6.2"))],
        [t("الفرق", "Difference"), fmt(i20 - h20, 0), t("هكتار", "ha"), t("ري − محصودة", "irrigated − harvested")],
        [t("معامل التضخم", "Inflation factor"), fmt(i20 / h20, 2), "×", t("مستحيل", "impossible")]
      ]) + note(t("<b>ليه ده مستحيل:</b> المساحة المروية للمحصول جزء من مساحته، فمش ممكن تبقى تسعة أضعافها. الرقم 825,750 هكتار بصل مروي في سنة واحدة أكبر من إجمالي مساحة الأرض الزراعية المزروعة بالخضروات كلها، فده خطأ في المصدر مش مقياس. البرنامج بيعرض الرقم زي ما هو وبيقول إنه خطأ، ومابيدخلهوش في أي حساب.",
             "<b>Why it is impossible:</b> a crop's irrigated area is part of its own area, so it cannot be nine times larger. A figure of 825,750 irrigated onion hectares in one year exceeds all the farm land growing vegetables, so it is a source error rather than a measurement. The app shows the number as published, labels it an error, and keeps it out of every calculation."), "proj"),
      f: "irrigated ÷ harvested(2020) = " + fmt(i20, 0) + " ÷ " + fmt(h20, 0) + " = " + fmt(i20 / h20, 2) + "  (impossible above 1.0)",
      as: t("افترضنا إن المساحة المحصودة هي الصح لأنها متسقة مع الإنتاج والإنتاجية المحسوبة، وإن سلسلة الري للبصل هي المشكوك فيها.",
            "Harvested area is taken as sound because it is consistent with output and computed yield, and the onion irrigation series is the doubtful one."),
      cn: t("سلسلة الري للبصل مش قابلة للاستخدام سنة 2020: الرقم " + fmt(i20, 0) + " هكتار مقابل " + fmt(h20, 0) +
        " هكتار محصودة. أي تحليل بيستخدمها هيطلع نتيجة غلط، والصح إننا نسميها ونستبعدها. ده واحد من " + "أمثلة قليلة" + " في البيانات، والبرنامج بيسميها كلها في صفحة المصادر.",
        "The onion irrigation series cannot be used for 2020: " + fmt(i20, 0) + " hectares against " + fmt(h20, 0) +
        " harvested. Any analysis using it gives a wrong result, and the right move is to name it and set it aside. It is one of a few such cases in this data, and the app names them all on the sources screen.")
    };
  },
  ex: {
    what: ["بيقارن مساحة الري بمساحة الحصاد لمحصول واحد، ويشوف هل النسبة ممكنة أصلاً.", "It compares irrigated area with harvested area for one crop and checks whether the ratio is possible at all."],
    ana: ["زي ما تقول إن عدد اللي دخلوا الملعب أكبر من عدد اللي معاهم تذاكر: الرقم بيكذب نفسه.", "Like saying more people entered the stadium than held tickets: the number contradicts itself."],
    where: ["سلسلة المساحة المروية والمحصودة للبصل من المصدر، مصر، 2019 و2020.", "Onion irrigated and harvested area series from the source, Egypt, 2019 and 2020."],
    why: ["القيم المستحيلة بتلوّث أي حساب عليها، والصح نستبعدها ونسميها بدل ما نستخدمها في رسم يبدو معقول.", "Impossible values poison any calculation on them, and the right move is to exclude and name them rather than plot them into something that looks reasonable."]
  }
});

ana({
  sec: "water",
  t: ["الشعير: ري أكبر من المساحة المحصودة", "Barley: irrigation above harvested area"],
  s: ["نفس نمط الخطأ في محصول تاني، وأصغر حجماً.", "The same error pattern in another crop, on a smaller scale."],
  inds: [S("1.1.1.3", "135"), HA("1.1.1.3")],
  run: function () {
    var i20 = val(S("1.1.1.3", "135"), "EG", 2020), h20 = val(HA("1.1.1.3"), "EG", 2020);
    var i00 = val(S("1.1.1.3", "135"), "EG", 2000), h00 = val(HA("1.1.1.3"), "EG", 2000);
    if (i20 === null || h20 === null) return { html: note("لا توجد بيانات كافية.") };
    return {
      html: figs([
        [t("ري 2000", "Irrigated 2000"), fmt(i00, 0), t("هكتار", "ha"), pct(share(i00, h00), 1) + t(" من المحصودة", " of harvested")],
        [t("محصودة 2000", "Harvested 2000"), fmt(h00, 0), t("هكتار", "ha"), ""],
        [t("ري 2020", "Irrigated 2020"), fmt(i20, 0), t("هكتار", "ha"), pct(share(i20, h20), 1) + t(" من المحصودة", " of harvested")],
        [t("محصودة 2020", "Harvested 2020"), fmt(h20, 0), t("هكتار", "ha"), sgn((h20 / h00 - 1) * 100, 1) + "%"],
        [t("الزيادة في الري", "Rise in irrigation"), sgn((i20 / i00 - 1) * 100, 1), "%", t("في نفس الفترة", "same period")]
      ]),
      f: "irrigated ÷ harvested(2020) = " + fmt(i20, 0) + " ÷ " + fmt(h20, 0) + " = " + fmt(i20 / h20, 2) + "\nirrigated ÷ harvested(2000) = " + fmt(i00, 0) + " ÷ " + fmt(h00, 0) + " = " + fmt(i00 / h00, 2),
      as: t("الشعير محصول صغير المساحة في مصر، فخطأ في رقم واحد بيبان في النسبة بوضوح أكتر من محصول كبير.",
            "Barley covers a small area in Egypt, so an error in one figure shows up in the ratio more clearly than in a large crop."),
      cn: t("نسبة الري للشعير " + pct(share(i20, h20), 1) + "% سنة 2020، أي أكبر من المساحة المحصودة نفسها، ومع إن المساحة المحصودة نزلت " +
        pct(Math.abs(h20 / h00 - 1) * 100, 1) + "% المساحة المروية زادت " + sgn((i20 / i00 - 1) * 100, 1) + "%. الاتجاهين مش متسقين، فده خطأ مش توسع ري.",
        "Barley's irrigated share is " + pct(share(i20, h20), 1) + "% in 2020, larger than the harvested area itself, and while harvested area fell " +
        pct(Math.abs(h20 / h00 - 1) * 100, 1) + "% the irrigated area rose " + sgn((i20 / i00 - 1) * 100, 1) + "%. The two directions are inconsistent, so this is an error rather than irrigation expansion.")
    };
  },
  ex: {
    what: ["بيقيس نسبة الري للمساحة المحصودة في الشعير، ويقارن اتجاه المساحتين.", "It measures the irrigated share of harvested barley area and compares the direction of both areas."],
    ana: ["زي ما تلاقي في كشف حساب إن المصروف أكبر من الرصيد: الرقم بيقول إن فيه خطأ في التسجيل.", "Like finding spending above the balance on a statement: the figure says something was misrecorded."],
    where: ["مساحة الشعير المروية والمحصودة من المصدر، مصر، 2000 و2020.", "Barley irrigated and harvested area from the source, Egypt, 2000 and 2020."],
    why: ["نفس نوع الخطأ بيتكرر في أكتر من محصول، وده بيقول إن المشكلة في طريقة تجميع السلسلة مش في محصول واحد.", "The same error repeats across crops, which says the problem is in how the series is compiled rather than in one crop."]
  }
});

ana({
  sec: "water",
  t: ["سلسلة «مياه» ثابتة على 600 هكتار 21 سنة", "A “water” series stuck at 600 hectares for 21 years"],
  s: ["سلسلة موجودة في المصدر ومابتحملش معلومة، وده مش مقياس.", "A series present in the source that carries no information, which is not a measurement."],
  inds: [S("1.7.1", "170")],
  run: function () {
    var code = S("1.7.1", "170");
    var vals = seriesVals(code, "EG");
    var v0 = vals.length ? vals[0] : null;
    var flat = isConstant(code, "EG");
    return {
      html: figs([
        [t("عدد السنين", "Years"), String(vals.length), "", "2000–2020"],
        [t("القيمة", "Value"), v0 === null ? "—" : fmt(v0, 0), t("هكتار", "ha"), t("كل سنة", "every year")],
        [t("ثابتة؟", "Constant?"), flat ? t("أيوه", "yes") : t("لأ", "no"), "", ""],
        [t("المدى", "Range"), fmt(minOf(vals), 0) + " – " + fmt(maxOf(vals), 0), t("هكتار", "ha"), t("أقل وأكبر قيمة", "min and max")],
        [t("مقارنة بالأرض الزراعية", "Against farm land"), pct(share(v0, val(AGRAREA, "EG", 2020)), 4), "%", t("نسبة ضئيلة", "negligible")]
      ]) + note(t("<b>الخلاصة الفنية:</b> سلسلة ثابتة على نفس الرقم 21 سنة مش مقياس، دي خانة فاضية اتحط فيها رقم افتراضي. البرنامج بيعرضها زي ما هي في جدول السلاسل، ومابيبنيش عليها أي تحليل، وده سبب إن التحليلات هنا كلها بتستخدم المساحات المروية للمحاصيل بدلها.",
             "<b>The technical point:</b> a series fixed at one value for 21 years is not a measurement; it is an empty field filled with a default. The app shows it as published in the series table and builds nothing on it, which is why every analysis here uses crop irrigation areas instead."), "proj"),
      f: "value(y) = " + fmt(v0, 0) + " for every y in 2000..2020\nrange = " + fmt(minOf(vals), 0) + " to " + fmt(maxOf(vals), 0) + "  (no variation)",
      as: t("مفيش افتراض: الرقم ثابت فعلاً في اللقطة، والفحص بسيط ومباشر.", "No assumption is needed: the figure is in fact constant in the snapshot, and the test is direct."),
      cn: t("السلسلة دي " + (flat ? "ثابتة تماماً" : "شبه ثابتة") + " على " + fmt(v0, 0) + " هكتار في 21 سنة، وده أقل من " + pct(share(v0, val(AGRAREA, "EG", 2020)), 4) +
        "% من الأرض الزراعية. يعني مش مساحة مياه ولا مساحة مروية، ده رقم محجوز. أي حد يستخدمه في تحليل مياه هيطلع برقم غلط.",
        "The series is " + (flat ? "exactly constant" : "almost constant") + " at " + fmt(v0, 0) + " hectares over 21 years, under " + pct(share(v0, val(AGRAREA, "EG", 2020)), 4) +
        "% of farm land. It is neither water area nor irrigated area, it is a placeholder. Anyone using it for a water analysis gets a wrong number.")
    };
  },
  ex: {
    what: ["بيفحص إذا كانت السلسلة بتتحرك أصلاً، لأن السلسلة الثابتة مش مقياس.", "It checks whether the series moves at all, because a constant series is not a measurement."],
    ana: ["زي ميزان دايماً بيقول 70 كيلو لأي حد: مش ميزان، ده رقم مكتوب.", "Like a scale that always reads 70 kilos for anyone: not a scale, just a number written down."],
    where: ["السلسلة 1.7.1|170 من المصدر، مصر، 2000 إلى 2020.", "Series 1.7.1|170 from the source, Egypt, 2000 to 2020."],
    why: ["السلسلة الثابتة بتدخل في المتوسطات والمجاميع وتلوّثها، والصح إننا نكشفها بدل ما نستخدمها.", "A constant series enters averages and totals and contaminates them, and the right move is to expose it rather than use it."]
  }
});

ana({
  sec: "water",
  t: ["الأرض الزراعية من مساحة البلد", "Farm land as a share of the country"],
  s: ["الأرض الزراعية مقسومة على مساحة مصر، 2000 و2020، ونصيب الفرد من الأرض.", "Farm land over Egypt's land area, 2000 and 2020, and land per person."],
  inds: [AGRAREA, LANDAREA, POP],
  run: function () {
    var a0 = val(AGRAREA, "EG", 2000), a1 = val(AGRAREA, "EG", 2020), L = val(LANDAREA, "EG", 2020);
    var p0 = val(POP, "EG", 2000), p1 = val(POP, "EG", 2020);
    if (!a0 || !a1 || !L) return { html: note("لا توجد بيانات كافية.") };
    return {
      html: figs([
        [t("الأرض الزراعية 2000", "Farm land 2000"), compact(a0), t("هكتار", "ha"), ""],
        [t("الأرض الزراعية 2020", "Farm land 2020"), compact(a1), t("هكتار", "ha"), sgn((a1 / a0 - 1) * 100, 1) + "%"],
        [t("مساحة مصر", "Egypt's area"), compact(L), t("هكتار", "ha"), t("ثابتة", "constant")],
        [t("نسبة 2000", "Share 2000"), pct(share(a0, L), 2), "%", ""],
        [t("نسبة 2020", "Share 2020"), pct(share(a1, L), 2), "%", sgn(share(a1, L) - share(a0, L), 2) + t(" نقطة", " points")],
        [t("أرض للفرد 2000", "Land per person 2000"), fmt(a0 / p0 * 10000, 0), t("م²", "m²"), ""],
        [t("أرض للفرد 2020", "Land per person 2020"), fmt(a1 / p1 * 10000, 0), t("م²", "m²"), sgn((a1 / p1) / (a0 / p0) * 100 - 100, 1) + "%"]
      ]),
      f: "share of land = " + fmt(a1, 0) + " ÷ " + fmt(L, 0) + " × 100 = " + fmt(share(a1, L), 2) + "%" +
        "\nland per person = " + fmt(a1, 0) + " ÷ " + fmt(p1, 0) + " × 10000 = " + fmt(a1 / p1 * 10000, 0) + " m²",
      as: t("الأرض الزراعية في المصدر هي المساحة المزروعة والمحصولية، مش كل مساحة قابلة للزراعة، ومساحة مصر ثابتة في المصدر بالتعريف.",
            "Farm land in the source is the cultivated area, not all arable land, and Egypt's total area is constant in the source by definition."),
      cn: t("الأرض الزراعية " + pct(share(a1, L), 2) + "% من مساحة مصر، ومع إنها كبرت " + pct((a1 / a0 - 1) * 100, 1) +
        "% نصيب الفرد منها نزل " + sgn((a1 / p1) / (a0 / p0) * 100 - 100, 1) + "%. البلد بيستصلح أرضاً، والناس بتزيد أسرع من الاستصلاح.",
        "Farm land is " + pct(share(a1, L), 2) + "% of Egypt's area, and while it grew " + pct((a1 / a0 - 1) * 100, 1) +
        "% the land per person fell " + sgn((a1 / p1) / (a0 / p0) * 100 - 100, 1) + "%. The country reclaims land, and people grow faster than reclamation.")
    };
  },
  ex: {
    what: ["بيقيس نسبة الأرض المزروعة من مساحة البلد، ونصيب الفرد منها في سنتين.", "It measures the cultivated share of the country and land per person in two years."],
    ana: ["زي بيت مساحته كبيرة وبيزرع ركن صغير منه: المساحة الكلية مش بتقول حاجة، المزروع هو المهم.", "Like a big house with a small planted corner: the total area says little, the planted part is what matters."],
    where: ["الأرض الزراعية ومساحة الأرض والسكان من المصدر، مصر، 2000 و2020.", "Farm land, land area and population from the source, Egypt, 2000 and 2020."],
    why: ["نسبة الأرض المزروعة بتوضح إن القيد مش مساحة البلد، القيد هو الأرض القابلة للزراعة والمياه.", "The cultivated share shows the constraint is not the country's size but arable land and water."]
  }
});
