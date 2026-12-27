/* ============================================================================
   Analyses 62 to 64: wheat per person, cereal self-sufficiency, and the feed
   share of maize.
   ========================================================================== */
ana({
  sec: "gap",
  t: ["القمح للفرد: كام كيلو في السنة؟", "Wheat per person: how many kilos a year?"],
  s: ["الاستهلاك الغذائي للقمح مقسوماً على السكان، 2000 و2010 و2020.", "Wheat food use divided by population, 2000, 2010 and 2020."],
  inds: [WHEAT_FOOD, POP, WHEAT],
  run: function () {
    var rows = [], list = [2000, 2010, 2020], pc0 = null, pc1 = null;
    list.forEach(function (y) {
      var f = val(WHEAT_FOOD, "EG", y), pop = val(POP, "EG", y);
      if (f === null || pop === null) return;
      var kg = f / pop * 1000;
      if (y === 2000) pc0 = kg;
      if (y === 2020) pc1 = kg;
      rows.push([String(y), { html: compact(f), cls: "num" }, { html: compact(pop), cls: "num" }, { html: fmt(kg, 0), cls: "num" }]);
    });
    if (!rows.length) return { html: note("لا توجد بيانات كافية.") };
    return {
      html: tbl([t("السنة", "Year"), t("استهلاك غذائي (طن)", "Food use (tons)"), t("السكان", "Population"), t("كجم للفرد", "kg per person")], rows) +
        figs([
          [t("للفرد 2000", "Per person 2000"), fmt(pc0, 0), t("كجم/سنة", "kg a year"), ""],
          [t("للفرد 2020", "Per person 2020"), fmt(pc1, 0), t("كجم/سنة", "kg a year"), sgn((pc1 / pc0 - 1) * 100, 1) + "%"],
          [t("الفرق", "Difference"), fmt(pc1 - pc0, 0), t("كجم/سنة", "kg a year"), t("محسوب", "computed")],
          [t("نمو الاستهلاك الكلي", "Total food use growth"), pct((val(WHEAT_FOOD, "EG", 2020) / val(WHEAT_FOOD, "EG", 2000) - 1) * 100, 1), "%", "2000–2020"],
          [t("نمو السكان", "Population growth"), pct((val(POP, "EG", 2020) / val(POP, "EG", 2000) - 1) * 100, 1), "%", "2000–2020"]
        ]),
      f: "kg per person = food use ÷ population × 1000\n" + fmt(val(WHEAT_FOOD, "EG", 2020), 0) + " ÷ " + fmt(val(POP, "EG", 2020), 0) + " × 1000 = " + fmt(pc1, 0) + " kg",
      as: t("الرقم ده استهلاك مسجل في الموازين الغذائية، مش مسح إنفاق أسري، وبيدخل فيه الفاقد والاستخدام غير المباشر زي العلف والحبوب المصنعة.",
            "This is food-balance consumption, not a household expenditure survey, and it includes losses and indirect uses such as feed and processed grain."),
      cn: t("نصيب الفرد طلع من " + fmt(pc0, 0) + " إلى " + fmt(pc1, 0) + " كجم في السنة، أي " + sgn((pc1 / pc0 - 1) * 100, 1) +
        "%. نمو الاستهلاك الكلي " + pct((val(WHEAT_FOOD, "EG", 2020) / val(WHEAT_FOOD, "EG", 2000) - 1) * 100, 1) + "% أكبر من نمو السكان " +
        pct((val(POP, "EG", 2020) / val(POP, "EG", 2000) - 1) * 100, 1) + "%، يعني الزيادة مش من الناس بس، من نصيب الفرد كمان.",
        "Per person rose from " + fmt(pc0, 0) + " to " + fmt(pc1, 0) + " kg a year, " + sgn((pc1 / pc0 - 1) * 100, 1) +
        "%. Total food use grew " + pct((val(WHEAT_FOOD, "EG", 2020) / val(WHEAT_FOOD, "EG", 2000) - 1) * 100, 1) + "%, more than population at " +
        pct((val(POP, "EG", 2020) / val(POP, "EG", 2000) - 1) * 100, 1) + "%, so the increase comes from per-person use as well as from people.")
    };
  },
  ex: {
    what: ["بيقسم كمية القمح المستخدمة كغذاء على عدد السكان ويحوّلها لكيلوجرامات للفرد في السنة.", "It divides wheat used as food by the population and converts to kilos per person a year."],
    ana: ["زي ما تقسم رغيف البيت على أفراده: الرقم بيقول نصيب كل واحد لو التوزيع متساوي، مش إن كل واحد أكل كده.", "Like dividing the household loaf among its members: the figure says each person's share if it were equal, not what each actually ate."],
    where: ["استهلاك القمح الغذائي والسكان من المصدر، مصر، 2000 إلى 2020.", "Wheat food use and population from the source, Egypt, 2000 to 2020."],
    why: ["القمح أهم بند في سلة الغذاء المصرية، ونصيب الفرد بيقول إذا كان الطلب بيكبر بسبب السكان بس ولا بسبب نمط الاستهلاك كمان.", "Wheat is the biggest item in Egypt's food basket, and per-person use says whether demand grows from people alone or from consumption patterns too."]
  }
});

ana({
  sec: "gap",
  t: ["الحبوب الخمسة: الاكتفاء الذاتي كمجموعة", "The five cereals: self-sufficiency as a group"],
  s: ["إنتاج الحبوب الخمسة مقابل استهلاكها الغذائي، 2000 و2020.", "Output of the five cereals against their food use, 2000 and 2020."],
  inds: CEREALS.map(function (c) { return P(c); }).filter(Boolean),
  run: function () {
    var p0 = sumInd(CEREALS, "100", "EG", 2000), p1 = sumInd(CEREALS, "100", "EG", 2020);
    var f0 = sumInd(CEREALS, "9", "EG", 2000), f1 = sumInd(CEREALS, "9", "EG", 2020);
    var m1 = sumInd(CEREALS, "43", "EG", 2020), m0 = sumInd(CEREALS, "43", "EG", 2000);
    if (!p0 || !p1 || !f0 || !f1) return { html: note("لا توجد بيانات كافية.") };
    return {
      html: figs([
        [t("إنتاج 2000", "Output 2000"), compact(p0), t("طن", "tons"), ""],
        [t("استهلاك غذائي 2000", "Food use 2000"), compact(f0), t("طن", "tons"), ""],
        [t("الاكتفاء 2000", "Self-sufficiency 2000"), pct(share(p0, f0), 1), "%", ""],
        [t("إنتاج 2020", "Output 2020"), compact(p1), t("طن", "tons"), sgn((p1 / p0 - 1) * 100, 1) + "%"],
        [t("استهلاك غذائي 2020", "Food use 2020"), compact(f1), t("طن", "tons"), sgn((f1 / f0 - 1) * 100, 1) + "%"],
        [t("الاكتفاء 2020", "Self-sufficiency 2020"), pct(share(p1, f1), 1), "%", sgn(share(p1, f1) - share(p0, f0), 1) + t(" نقطة", " points")],
        [t("واردات الحبوب 2020", "Cereal imports 2020"), compact(m1), t("طن", "tons"), "×" + fmt(m1 / m0, 1) + t(" عن 2000", " vs 2000")]
      ]),
      f: "self-sufficiency = output ÷ food use × 100\n2000: " + fmt(p0, 0) + " ÷ " + fmt(f0, 0) + " × 100 = " + fmt(share(p0, f0), 1) + "%\n2020: " + fmt(p1, 0) + " ÷ " + fmt(f1, 0) + " × 100 = " + fmt(share(p1, f1), 1) + "%",
      as: t("الاستهلاك الغذائي مش كل الاستهلاك: العلف والتصنيع والفاقد بره الحساب، فالمجموع ده مش ميزان الحبوب الكامل.",
            "Food use is not total use: feed, processing and losses are outside this calculation, so the total is not the full cereal balance."),
      cn: t("الاكتفاء الذاتي للحبوب نزل من " + pct(share(p0, f0), 1) + " إلى " + pct(share(p1, f1), 1) + "% رغم إن الإنتاج كبر " +
        pct((p1 / p0 - 1) * 100, 1) + "%، لأن الاستهلاك الغذائي كبر " + pct((f1 / f0 - 1) * 100, 1) + "%. الواردات كبرت " + fmt(m1 / m0, 1) +
        " مرة في نفس الفترة، يعني الفرق اتغطى من بره بالكامل تقريباً.",
        "Cereal self-sufficiency fell from " + pct(share(p0, f0), 1) + " to " + pct(share(p1, f1), 1) + "% even though output grew " +
        pct((p1 / p0 - 1) * 100, 1) + "%, because food use grew " + pct((f1 / f0 - 1) * 100, 1) + "%. Imports grew " + fmt(m1 / m0, 1) +
        " times over the same period, so the difference was met almost entirely from abroad.")
    };
  },
  ex: {
    what: ["بيقارن مجموع إنتاج الحبوب بمجموع استهلاكها الغذائي، ويطلع نسبة يغطيها البلد من نفسه.", "It compares total cereal output with total food use and gives the share the country covers itself."],
    ana: ["زي دخل البيت مقابل مصروفه: لو المصروف بيكبر أسرع من الدخل، الفرق بيتغطى بقرض أو مساعدة، هنا الفرق بيتغطى باستيراد.", "Like household income against spending: if spending grows faster, the gap is covered by a loan or help; here it is covered by imports."],
    where: ["الحبوب الخمسة من المصدر، إنتاج واستهلاك غذائي، مصر، 2000 و2020.", "The five cereals from the source, output and food use, Egypt, 2000 and 2020."],
    why: ["الحبوب هي أساس الأمن الغذائي، ومجموعها بيقول إذا كان البلد بيكبر إنتاجه بسرعة طلبه ولا لأ.", "Cereals are the base of food security, and the total says whether output grows as fast as demand."]
  }
});

ana({
  sec: "gap",
  t: ["الذرة: العلف بياخد حصة أكبر من الاستخدام", "Maize: feed takes a bigger share of use"],
  s: ["العلف والاستهلاك الغذائي والتصنيع للذرة في 2000 و2020، وحصة العلف.", "Feed, food use and processing for maize in 2000 and 2020, and the feed share."],
  inds: [P("1.1.1.2"), FEED("1.1.1.2"), FOOD("1.1.1.2"), IMPO("1.1.1.2")],
  run: function () {
    var f0 = val(FEED("1.1.1.2"), "EG", 2000), f1 = val(FEED("1.1.1.2"), "EG", 2020);
    var u0 = val(FOOD("1.1.1.2"), "EG", 2000), u1 = val(FOOD("1.1.1.2"), "EG", 2020);
    var p1 = val(P("1.1.1.2"), "EG", 2020), m1 = val(IMPO("1.1.1.2"), "EG", 2020);
    var pr1 = val(PROC("1.1.1.2"), "EG", 2020);
    if (!f0 || !f1 || !u0 || !u1) return { html: note("لا توجد بيانات كافية.") };
    return {
      html: figs([
        [t("علف 2000", "Feed 2000"), compact(f0), t("طن", "tons"), pct(feedShare("1.1.1.2", "EG", 2000), 1) + t(" من المتاح", " of availability")],
        [t("علف 2020", "Feed 2020"), compact(f1), t("طن", "tons"), pct(feedShare("1.1.1.2", "EG", 2020), 1) + t(" من المتاح", " of availability")],
        [t("استهلاك غذائي 2000", "Food use 2000"), compact(u0), t("طن", "tons"), ""],
        [t("استهلاك غذائي 2020", "Food use 2020"), compact(u1), t("طن", "tons"), sgn((u1 / u0 - 1) * 100, 1) + "%"],
        [t("تصنيع 2020", "Processing 2020"), compact(pr1), t("طن", "tons"), pct(procShare("1.1.1.2", "EG", 2020), 1) + t(" من الإنتاج", " of output")],
        [t("واردات 2020", "Imports 2020"), compact(m1), t("طن", "tons"), t("أكبر من الإنتاج", "above output")]
      ]),
      f: "feed share(2020) = " + fmt(f1, 0) + " ÷ (" + fmt(p1, 0) + " + " + fmt(m1, 0) + ") × 100 = " + fmt(feedShare("1.1.1.2", "EG", 2020), 1) + "%" +
        "\nfeed share(2000) = " + fmt(f0, 0) + " ÷ (" + fmt(val(P("1.1.1.2"), "EG", 2000), 0) + " + " + fmt(val(IMPO("1.1.1.2"), "EG", 2000), 0) + ") × 100 = " + fmt(feedShare("1.1.1.2", "EG", 2000), 1) + "%",
      as: t("المتاح = الإنتاج + الواردات، من غير مخزون. أرقام العلف والاستهلاك الغذائي في الموازين الغذائية تقديرية، مش قياسات ميدانية.",
            "Availability is output plus imports, without stock. Feed and food figures in the food balance are estimates, not field measurements."),
      cn: t("حصة العلف من الذرة المتاحة نزلت من " + pct(feedShare("1.1.1.2", "EG", 2000), 1) + " إلى " + pct(feedShare("1.1.1.2", "EG", 2020), 1) +
        "%، لكن الكمية نفسها كبرت من " + compact(f0) + " إلى " + compact(f1) + " طن. الذرة هي حلقة الوصل بين اللحوم والاستيراد: نصيب العلف بيكبر مع الطلب على الحيوان.",
        "The feed share of available maize fell from " + pct(feedShare("1.1.1.2", "EG", 2000), 1) + " to " + pct(feedShare("1.1.1.2", "EG", 2020), 1) +
        "%, but the quantity itself grew from " + compact(f0) + " to " + compact(f1) + " tons. Maize links meat to imports: the feed side grows with demand for animals.")
    };
  },
  ex: {
    what: ["بيقيس الكمية اللي بتروح علف كنسبة من الذرة المتاحة، ويقارنها بالاستهلاك الغذائي.", "It measures the tonnage going to feed as a share of available maize and compares it with food use."],
    ana: ["زي أسرة بتشتري دقيق: جزء للعيش وجزء لعلف الطيور في السطح، والنسبة بينهم بتتغير مع نمط الأكل.", "Like a family buying flour: part for bread and part for the rooftop chickens, with the ratio shifting as eating habits change."],
    where: ["سلاسل الذرة من المصدر، مصر، 2000 و2020.", "Maize series from the source, Egypt, 2000 and 2020."],
    why: ["لما الطلب على اللحوم يزيد، العلف بياخد من نفس محصول الحبوب اللي بيتستورد، فالضغط بيوصل لحساب الاستيراد.", "When demand for meat rises, feed draws on the same imported grain, so the pressure reaches the import account."]
  }
});
