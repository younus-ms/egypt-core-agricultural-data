/* ============================================================================
   Analyses 65 to 69: livestock and fisheries. Milk, eggs, meat, fish, and the
   feed behind poultry.
   ========================================================================== */
ana({
  sec: "live",
  t: ["اللبن: الفجوة بين الإنتاج والاستهلاك", "Milk: the gap between output and use"],
  s: ["إنتاج اللبن البقري مقابل استهلاكه الغذائي في 2020، والفجوة كنسبة.", "Cow milk output against its food use in 2020, and the gap as a share."],
  inds: [PROD("1.2.2.6"), FOOD("1.2.2.6")],
  run: function () {
    var p = val(PROD("1.2.2.6"), "EG", 2020), f = val(FOOD("1.2.2.6"), "EG", 2020);
    if (p === null || f === null) return { html: note("لا توجد بيانات كافية.") };
    var gap = f - p;
    return {
      html: figs([
        [t("إنتاج 2000", "Output 2000"), compact(val(PROD("1.2.2.6"), "EG", 2000)), t("طن", "tons"), ""],
        [t("إنتاج 2020", "Output 2020"), compact(p), t("طن", "tons"), sgn((p / val(PROD("1.2.2.6"), "EG", 2000) - 1) * 100, 1) + "%"],
        [t("استهلاك 2020", "Use 2020"), compact(f), t("طن", "tons"), ""],
        [t("الفجوة", "Gap"), compact(gap), t("طن", "tons"), pct(share(gap, f), 1) + t(" من الاستهلاك", " of use")],
        [t("الاكتفاء", "Self-supply"), pct(share(p, f), 1), "%", t("إنتاج ÷ استهلاك", "output ÷ use")],
        [t("واردات 2020", "Imports 2020"), compact(val(IMPO("1.2.2.6"), "EG", 2020)), t("طن", "tons"), t("صغيرة جداً", "very small")]
      ]),
      f: "gap = " + fmt(f, 0) + " − " + fmt(p, 0) + " = " + fmt(gap, 0) + " tons\nas a share of use = " + fmt(gap, 0) + " ÷ " + fmt(f, 0) + " × 100 = " + fmt(share(gap, f), 1) + "%",
      as: t("الاستهلاك الغذائي في الموازين الغذائية تقديري، والفجوة دي مش بالضرورة مستوردة: ممكن تكون من مخزون أو ألبان مش داخلة السلسلة المسجلة.",
            "Food-balance use is an estimate, and this gap is not necessarily imported: it can come from stock or from milk outside the recorded series."),
      cn: t("الإنتاج كبر " + pct((p / val(PROD("1.2.2.6"), "EG", 2000) - 1) * 100, 1) + "% في عشرين سنة، والاستهلاك كبر أسرع، فالفجوة " + compact(gap) +
        " طن أي " + pct(share(gap, f), 1) + "% من الاستهلاك. الواردات المسجلة " + compact(val(IMPO("1.2.2.6"), "EG", 2020)) +
        " طن بس، يعني الفجوة مش بتتغطى من التجارة المسجلة، وده تناقض في الأرقام مش في السوق.",
        "Output grew " + pct((p / val(PROD("1.2.2.6"), "EG", 2000) - 1) * 100, 1) + "% in twenty years while use grew faster, leaving a gap of " + compact(gap) +
        " tons, " + pct(share(gap, f), 1) + "% of use. Recorded imports are only " + compact(val(IMPO("1.2.2.6"), "EG", 2020)) +
        " tons, so the gap is not covered by recorded trade: a contradiction in the figures, not in the market.")
    };
  },
  ex: {
    what: ["بيقارن اللبن المنتج محلياً بالكمية المسجلة كاستهلاك غذائي، ويطلع الفرق.", "It compares milk produced locally with the amount recorded as food use and states the difference."],
    ana: ["زي محل بيسجل المبيعات أكتر من اللي دخل المخزن: الفرق يا مخزون قديم يا خطأ في التسجيل.", "Like a shop recording more sales than stock received: the difference is old stock or a recording error."],
    where: ["إنتاج واستهلاك اللبن البقري من المصدر، مصر، 2000 و2020.", "Cow milk output and use from the source, Egypt, 2000 and 2020."],
    why: ["اللبن منتج يومي وحساس، والفجوة بين الإنتاج والاستهلاك بتقول إذا كان البلد بيعتمد على بودرة مستوردة ولا على إنتاج محلي.", "Milk is a daily, sensitive product, and the gap says whether the country leans on imported powder or on local output."]
  }
});

ana({
  sec: "live",
  t: ["البيض: الاستهلاك المسجل مش متسق مع الإنتاج", "Eggs: recorded use does not match output"],
  s: ["نسبة الاستهلاك المسجل من الإنتاج سنة بسنة، والانقطاع في السلسلة.", "Recorded use as a share of output year by year, and the break in the series."],
  inds: [PROD("1.2.2.8"), FOOD("1.2.2.8")],
  run: function () {
    var rows = [], sh09 = null, sh10 = null, sh20 = null;
    [2000, 2005, 2009, 2010, 2015, 2020].forEach(function (y) {
      var p = val(PROD("1.2.2.8"), "EG", y), f = val(FOOD("1.2.2.8"), "EG", y);
      if (p === null || f === null) return;
      var s = share(f, p);
      if (y === 2009) sh09 = s;
      if (y === 2010) sh10 = s;
      if (y === 2020) sh20 = s;
      rows.push([String(y), { html: fmt(p, 0), cls: "num" }, { html: fmt(f, 0), cls: "num" }, { html: pct(s, 1), cls: "num" }]);
    });
    if (!rows.length) return { html: note("لا توجد بيانات كافية.") };
    return {
      html: tbl([t("السنة", "Year"), t("إنتاج (طن)", "Output (tons)"), t("استهلاك مسجل (طن)", "Recorded use (tons)"), t("الاستهلاك ÷ الإنتاج", "Use ÷ output")], rows) +
        figs([
          [t("الاستهلاك ÷ الإنتاج 2009", "Use ÷ output 2009"), pct(sh09, 1), "%", ""],
          [t("الاستهلاك ÷ الإنتاج 2010", "Use ÷ output 2010"), pct(sh10, 1), "%", t("انقطاع", "break")],
          [t("الاستهلاك ÷ الإنتاج 2020", "Use ÷ output 2020"), pct(sh20, 1), "%", ""],
          [t("تغير النسبة", "Ratio change"), sgn(sh10 - sh09, 1) + t(" نقطة", " points"), "", t("2009 ← 2010", "2009 to 2010")]
        ]) + note(t("<b>المشكلة:</b> سنة 2009 كان الاستهلاك المسجل قريب من الإنتاج، وسنة 2010 بقى عُشر الإنتاج. القفزة دي مش ممكن تكون تغير في أكل البيض في سنة، دي وحدة قياس أو طريقة تقدير اتغيرت. الأرقام قبل 2010 وبعدها مش على نفس المقياس.",
             "<b>The problem:</b> in 2009 recorded use was close to output; in 2010 it became a tenth of output. That cannot be a one-year change in egg consumption: a unit or an estimation method changed. The figures before and after 2010 are not on the same scale."), "proj"),
      f: "use ÷ output(2010) = " + fmt(val(FOOD("1.2.2.8"), "EG", 2010), 0) + " ÷ " + fmt(val(PROD("1.2.2.8"), "EG", 2010), 0) + " × 100 = " + fmt(sh10, 1) + "%" +
        "\nuse ÷ output(2009) = " + fmt(val(FOOD("1.2.2.8"), "EG", 2009), 0) + " ÷ " + fmt(val(PROD("1.2.2.8"), "EG", 2009), 0) + " × 100 = " + fmt(sh09, 1) + "%",
      as: t("افترضنا إن الإنتاج هو المقياس الصحيح لأن سلسلته مالهاش قفزة. لو الاستهلاك هو الصح، فالإنتاج هو الغلط، والنتيجة إن السلسلتين مش من نفس المصدر الإحصائي.",
            "Output is assumed to be the sound measure because its series has no jump. If use were right, output would be wrong, and either way the two series do not come from the same statistical source."),
      cn: t("سلسلة استهلاك البيض مش قابلة للاستخدام قبل 2010: النسبة نزلت من " + pct(sh09, 1) + " إلى " + pct(sh10, 1) + "% في سنة واحدة. التحليل بيقول المشكلة صريحة بدل ما يرسم خط يبدو كأنه انهيار في أكل البيض.",
        "The egg-use series cannot be used before 2010: the ratio fell from " + pct(sh09, 1) + " to " + pct(sh10, 1) + "% in one year. The analysis states the problem plainly rather than drawing a line that looks like a collapse in egg eating.")
    };
  },
  ex: {
    what: ["بيقسم الكمية المسجلة كاستهلاك بيض على الإنتاج في نفس السنة، ويشوف هل النسبة ثابتة ولا بتقفز.", "It divides recorded egg use by output in the same year and checks whether the ratio is stable or jumps."],
    ana: ["زي ما تقيس مية في كوباية بمقياس مرة باللتر ومرة بالكوباية: الرقم بيتغير والقيمة هي هي.", "Like measuring water once in litres and once in cups: the number changes while the quantity does not."],
    where: ["إنتاج واستهلاك البيض من المصدر، مصر، 2000 إلى 2020.", "Egg output and use from the source, Egypt, 2000 to 2020."],
    why: ["لما سلسلة بتقفز كده، أي حساب عليها بيطلع نتيجة غلط، والصح نسميها ونستبعدها مش نستخدمها.", "When a series jumps like that, any calculation on it gives a wrong result; the right move is to name it and set it aside."]
  }
});

ana({
  sec: "live",
  t: ["اللحوم: الإنتاج الكلي للفرد", "Meat: total output per person"],
  s: ["مجموع إنتاج اللحوم الأربعة مقسوماً على السكان، 2000 و2020، وحصة الاستيراد.", "Output of the four meats combined per person, 2000 and 2020, with the import share."],
  inds: ["1.2.2.1", "1.2.2.2", "1.2.2.4", "1.2.2.5"].map(function (c) { return PROD(c); }).filter(Boolean),
  run: function () {
    var MEAT = ["1.2.2.1", "1.2.2.2", "1.2.2.4", "1.2.2.5"];
    var p0 = sumInd(MEAT, "99", "EG", 2000), p1 = sumInd(MEAT, "99", "EG", 2020);
    var i0 = sumInd(MEAT, "43", "EG", 2000), i1 = sumInd(MEAT, "43", "EG", 2020);
    var pop0 = val(POP, "EG", 2000), pop1 = val(POP, "EG", 2020);
    if (!p0 || !p1) return { html: note("لا توجد بيانات كافية.") };
    var kg0 = p0 / pop0 * 1000, kg1 = p1 / pop1 * 1000;
    return {
      html: figs([
        [t("إنتاج 2000", "Output 2000"), compact(p0), t("طن", "tons"), t("أربع لحوم", "four meats")],
        [t("إنتاج 2020", "Output 2020"), compact(p1), t("طن", "tons"), sgn((p1 / p0 - 1) * 100, 1) + "%"],
        [t("للفرد 2000", "Per person 2000"), fmt(kg0, 1), t("كجم/سنة", "kg a year"), ""],
        [t("للفرد 2020", "Per person 2020"), fmt(kg1, 1), t("كجم/سنة", "kg a year"), sgn((kg1 / kg0 - 1) * 100, 1) + "%"],
        [t("واردات 2020", "Imports 2020"), compact(i1), t("طن", "tons"), pct(share(i1, i1 + p1), 1) + t(" من المتاح", " of availability")],
        [t("واردات 2000", "Imports 2000"), compact(i0), t("طن", "tons"), pct(share(i0, i0 + p0), 1) + t(" من المتاح", " of availability")]
      ]),
      f: "per person = " + fmt(p1, 0) + " ÷ " + fmt(pop1, 0) + " × 1000 = " + fmt(kg1, 1) + " kg" +
        "\nimport share = " + fmt(i1, 0) + " ÷ (" + fmt(i1, 0) + " + " + fmt(p1, 0) + ") × 100 = " + fmt(share(i1, i1 + p1), 1) + "%",
      as: t("اللحوم الأربعة: بقري وضاني وماعز وفراخ، من غير لحوم الأرانب والأسماك. اللحم البقري والضاني في المصدر فيهما أرقام استهلاك غير متسقة، فالمقارنة هنا على الإنتاج.",
            "The four meats are beef, mutton, goat and chicken, excluding rabbit and fish. Beef and mutton carry inconsistent use figures in the source, so the comparison here is on output."),
      cn: t("الإنتاج كبر " + pct((p1 / p0 - 1) * 100, 1) + "%، لكن السكان كبروا " + pct((pop1 / pop0 - 1) * 100, 1) + "%، فنصيب الفرد اتغير " +
        sgn((kg1 / kg0 - 1) * 100, 1) + "% من " + fmt(kg0, 1) + " إلى " + fmt(kg1, 1) + " كجم. حصة الاستيراد من المتاح " + pct(share(i1, i1 + p1), 1) +
        "%، فهي جزء من الحساب مش حالة استثنائية.",
        "Output grew " + pct((p1 / p0 - 1) * 100, 1) + "% while population grew " + pct((pop1 / pop0 - 1) * 100, 1) + "%, so output per person changed " +
        sgn((kg1 / kg0 - 1) * 100, 1) + "% from " + fmt(kg0, 1) + " to " + fmt(kg1, 1) + " kg. The import share of availability is " + pct(share(i1, i1 + p1), 1) +
        "%, part of the normal account rather than an exception.")
    };
  },
  ex: {
    what: ["بيجمع إنتاج اللحوم الأربعة ويقسمه على السكان، ويقارن حصة الاستيراد في السنتين.", "It totals the four meats, divides by population, and compares the import share in the two years."],
    ana: ["زي ما تحسب نصيب كل فرد من لحمة العزومة: العدد بيزيد، فالكمية للفرد بتقل حتى لو اللحمة نفسها.", "Like sharing a family roast: the number of people grows, so each portion shrinks even when the roast is the same size."],
    where: ["إنتاج اللحوم الأربعة والسكان من المصدر، مصر، 2000 و2020.", "Output of the four meats and population from the source, Egypt, 2000 and 2020."],
    why: ["البروتين الحيواني أغلى بند في السلة، ونصيب الفرد منه مؤشر مباشر على مستوى التغذية ومعه فاتورة العلف والاستيراد.", "Animal protein is the most expensive item in the basket, and the per-person share is a direct measure of nutrition, carrying the feed and import bill with it."]
  }
});

ana({
  sec: "live",
  t: ["الأسماك للفرد: الاستزراع بيغطي الفجوة", "Fish per person: farming fills the gap"],
  s: ["إجمالي الأسماك المتاحة مقسوماً على السكان، 2000 و2020، وحصة الاستزراع.", "Total fish available per person, 2000 and 2020, with the aquaculture share."],
  inds: [AQUA, FISH, POP, S("1.3.2", "43")],
  run: function () {
    var a0 = val(AQUA, "EG", 2000), a1 = val(AQUA, "EG", 2020);
    var c0 = val(FISH, "EG", 2000), c1 = val(FISH, "EG", 2020);
    var i1 = val(S("1.3.2", "43"), "EG", 2020);
    var t0 = a0 + c0, t1 = a1 + c1;
    var kg0 = t0 / val(POP, "EG", 2000) * 1000, kg1 = t1 / val(POP, "EG", 2020) * 1000;
    return {
      html: figs([
        [t("إجمالي 2000", "Total 2000"), compact(t0), t("طن", "tons"), t("استزراع + مصيد", "farm + catch")],
        [t("إجمالي 2020", "Total 2020"), compact(t1), t("طن", "tons"), sgn((t1 / t0 - 1) * 100, 1) + "%"],
        [t("حصة الاستزراع 2000", "Aquaculture share 2000"), pct(share(a0, t0), 1), "%", ""],
        [t("حصة الاستزراع 2020", "Aquaculture share 2020"), pct(share(a1, t1), 1), "%", sgn(share(a1, t1) - share(a0, t0), 1) + t(" نقطة", " points")],
        [t("للفرد 2000", "Per person 2000"), fmt(kg0, 1), t("كجم/سنة", "kg a year"), ""],
        [t("للفرد 2020", "Per person 2020"), fmt(kg1, 1), t("كجم/سنة", "kg a year"), sgn((kg1 / kg0 - 1) * 100, 1) + "%"],
        [t("واردات 2020", "Imports 2020"), compact(i1), t("طن", "tons"), pct(share(i1, t1), 1) + t(" من الإنتاج المحلي", " of domestic output")]
      ]),
      f: "per person = " + fmt(t1, 0) + " ÷ " + fmt(val(POP, "EG", 2020), 0) + " × 1000 = " + fmt(kg1, 1) + " kg" +
        "\naquaculture share = " + fmt(a1, 0) + " ÷ " + fmt(t1, 0) + " × 100 = " + fmt(share(a1, t1), 1) + "%",
      as: t("المصيد الطبيعي والاستزراع بيتجمعوا كوزن، والاستزراع بيدي سمك بأحجام وأسعار مختلفة، فالمجموع بيوصف الحجم مش القيمة.",
            "Wild catch and aquaculture are added by weight, and farmed fish differ in size and price, so the total describes volume rather than value."),
      cn: t("نصيب الفرد من الأسماك كبر " + pct((kg1 / kg0 - 1) * 100, 1) + "%، من " + fmt(kg0, 1) + " إلى " + fmt(kg1, 1) +
        " كجم، والفضل للاستزراع اللي طلع من " + pct(share(a0, t0), 1) + " إلى " + pct(share(a1, t1), 1) + "% من الإجمالي، بينما المصيد الطبيعي نزل. ده أوضح مثال في البيانات على إن الإنتاجية ممكنة لما القيد مش الأرض.",
        "Fish per person rose " + pct((kg1 / kg0 - 1) * 100, 1) + "%, from " + fmt(kg0, 1) + " to " + fmt(kg1, 1) +
        " kg, driven by aquaculture rising from " + pct(share(a0, t0), 1) + " to " + pct(share(a1, t1), 1) + "% of the total while wild catch fell. It is the clearest case in this data of output growing when land is not the constraint.")
    };
  },
  ex: {
    what: ["بيقيس إجمالي الأسماك المتاحة من الاستزراع والمصيد لكل فرد، وحصة الاستزراع منها.", "It measures total fish available from farms and catch per person, and the farmed share."],
    ana: ["زي مزرعة سمك صغيرة بقت تنتج أكتر من البحر اللي جنبها: نفس الناس، ومصدر تاني للبروتين.", "Like a small fish farm outproducing the nearby sea: the same people, with a second protein source."],
    where: ["الاستزراع والمصيد والسكان من المصدر، مصر، 2000 و2020.", "Aquaculture, catch and population from the source, Egypt, 2000 and 2020."],
    why: ["الأسماك أرخص بروتين حيواني في مصر، والاستزراع بيكبر من غير ما ياخد أرض زراعية، وده فرق مهم في بلد محدود الأرض.", "Fish are Egypt's cheapest animal protein, and aquaculture grows without taking farm land, a difference that matters in a land-constrained country."]
  }
});

ana({
  sec: "live",
  t: ["الدواجن: كام طن علف ورا كل طن لحم؟", "Poultry: how many tons of feed behind each ton of meat?"],
  s: ["علف الذرة مقسوماً على إنتاج لحم الدجاج، 2000 و2020.", "Maize feed divided by chicken meat output, 2000 and 2020."],
  inds: [PROD("1.2.2.5"), FEED("1.1.1.2")],
  run: function () {
    var m0 = val(PROD("1.2.2.5"), "EG", 2000), m1 = val(PROD("1.2.2.5"), "EG", 2020);
    var f0 = val(FEED("1.1.1.2"), "EG", 2000), f1 = val(FEED("1.1.1.2"), "EG", 2020);
    if (!m0 || !m1 || !f0 || !f1) return { html: note("لا توجد بيانات كافية.") };
    var r0 = f0 / m0, r1 = f1 / m1;
    return {
      html: figs([
        [t("لحم دجاج 2000", "Chicken meat 2000"), compact(m0), t("طن", "tons"), ""],
        [t("لحم دجاج 2020", "Chicken meat 2020"), compact(m1), t("طن", "tons"), "×" + fmt(m1 / m0, 2)],
        [t("علف ذرة 2000", "Maize feed 2000"), compact(f0), t("طن", "tons"), ""],
        [t("علف ذرة 2020", "Maize feed 2020"), compact(f1), t("طن", "tons"), "×" + fmt(f1 / f0, 2)],
        [t("علف لكل طن لحم 2000", "Feed per ton of meat 2000"), fmt(r0, 2), t("طن", "tons"), ""],
        [t("علف لكل طن لحم 2020", "Feed per ton of meat 2020"), fmt(r1, 2), t("طن", "tons"), sgn((r1 / r0 - 1) * 100, 1) + "%"]
      ]),
      f: "feed per ton of meat(2000) = " + fmt(f0, 0) + " ÷ " + fmt(m0, 0) + " = " + fmt(r0, 2) +
        "\nfeed per ton of meat(2020) = " + fmt(f1, 0) + " ÷ " + fmt(m1, 0) + " = " + fmt(r1, 2),
      as: t("علف الذرة مش كل علف الدواجن: فيه كسب صويا وحبوب تانية مش في السلسلة دي، فالنسبة دي مؤشر على الاتجاه مش معامل تحويل كامل.",
            "Maize feed is not all poultry feed: soybean meal and other grains are outside this series, so the ratio is an indicator of direction, not a full conversion factor."),
      cn: t("العلف لكل طن لحم اتغير " + sgn((r1 / r0 - 1) * 100, 1) + "%، من " + fmt(r0, 2) + " إلى " + fmt(r1, 2) +
        " طن. اللحم كبر " + fmt(m1 / m0, 2) + " مرة والعلف " + fmt(f1 / f0, 2) + " مرة، فكل طن لحم بيحتاج " + (r1 < r0 ? "علف أقل" : "علف أكتر") +
        "، وده بيحدد جزء من فاتورة الحبوب المستوردة.",
        "Feed per ton of meat changed " + sgn((r1 / r0 - 1) * 100, 1) + "%, from " + fmt(r0, 2) + " to " + fmt(r1, 2) +
        " tons. Meat grew " + fmt(m1 / m0, 2) + " times and feed " + fmt(f1 / f0, 2) + " times, so each ton of meat needs " + (r1 < r0 ? "less feed" : "more feed") +
        ", which sets part of the imported grain bill.")
    };
  },
  ex: {
    what: ["بيقسم كمية الذرة اللي بتروح علف على كمية لحم الدجاج المنتجة، ويطلع كام طن علف لكل طن لحم.", "It divides maize going to feed by chicken meat produced, giving tons of feed per ton of meat."],
    ana: ["زي ما تقيس بنزين لكل كيلومتر: كل ما الرقم يقل، العربية بقت أوفر، وهنا كل ما يقل، اللحم بقى أوفر في الحبوب.", "Like litres per kilometre: the lower the number, the more efficient the car; here the lower the number, the less grain each ton of meat needs."],
    where: ["إنتاج لحم الدجاج وعلف الذرة من المصدر، مصر، 2000 و2020.", "Chicken meat output and maize feed from the source, Egypt, 2000 and 2020."],
    why: ["العليقة هي اللي بتربط سعر الفراخ بسعر الحبوب العالمية، والرقم ده بيقول قد إيه.", "Feed is what ties chicken prices to world grain prices, and this ratio says how tightly."]
  }
});
