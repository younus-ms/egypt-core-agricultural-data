/* ============================================================================
   Analyses 59 to 61: the gap. Soybeans, vegetable oils, pulses.
   ========================================================================== */
ana({
  sec: "gap",
  t: ["فول الصويا: 99% من المتاح مستورد", "Soybeans: 99% of what is available is imported"],
  s: ["الواردات مقابل الإنتاج المحلي في 2000 و2020، وحصة الواردات من المتاح.", "Imports against domestic output in 2000 and 2020, and the import share of availability."],
  inds: [P("1.1.5.1"), IMPO("1.1.5.1"), FOOD("1.1.5.1"), PROC("1.1.5.1")],
  run: function () {
    var p0 = val(P("1.1.5.1"), "EG", 2001), p1 = val(P("1.1.5.1"), "EG", 2020);
    var m0 = val(IMPO("1.1.5.1"), "EG", 2000), m1 = val(IMPO("1.1.5.1"), "EG", 2020);
    if (p1 === null || m0 === null || m1 === null) return { html: note("لا توجد بيانات كافية.") };
    var sh0 = share(m0, m0 + (p0 || 0)), sh1 = share(m1, m1 + p1);
    return {
      html: figs([
        [t("إنتاج 2001", "Output 2001"), compact(p0), t("طن", "tons"), t("أول سنة منشورة", "first published year")],
        [t("إنتاج 2020", "Output 2020"), compact(p1), t("طن", "tons"), ""],
        [t("واردات 2000", "Imports 2000"), compact(m0), t("طن", "tons"), ""],
        [t("واردات 2020", "Imports 2020"), compact(m1), t("طن", "tons"), "×" + fmt(m1 / m0, 1)],
        [t("حصة الواردات 2000", "Import share 2000"), pct(sh0, 1), "%", ""],
        [t("حصة الواردات 2020", "Import share 2020"), pct(sh1, 1), "%", sgn(sh1 - sh0, 1) + t(" نقطة", " points")],
        [t("واردات لكل طن محلي", "Imports per domestic ton"), fmt(m1 / p1, 0), t("طن", "tons"), t("2020", "2020")],
        [t("استخدام غذائي 2020", "Food use 2020"), compact(val(FOOD("1.1.5.1"), "EG", 2020)), t("طن", "tons"), t("أكبر من الإنتاج", "larger than output")]
      ]),
      f: "import share = " + fmt(m1, 0) + " ÷ (" + fmt(m1, 0) + " + " + fmt(p1, 0) + ") × 100 = " + fmt(sh1, 1) + "%" +
        "\nimports per domestic ton = " + fmt(m1, 0) + " ÷ " + fmt(p1, 0) + " = " + fmt(m1 / p1, 0),
      as: t("المتاح = الإنتاج المحلي + الواردات، من غير مخزون، لأن المصدر مابينشرش مخزون. حصة الواردات دي حد أدنى للاعتماد، مش أقصى.",
            "Availability is domestic output plus imports, with no stock, because the source carries no stock. This import share is a floor on dependence, not a ceiling."),
      cn: t("الواردات كبرت " + fmt(m1 / m0, 1) + " مرة والإنتاج المحلي فضل " + compact(p1) + " طن، فحصة الواردات طلعت من " + pct(sh0, 1) + " إلى " +
        pct(sh1, 1) + "%. كل طن صويا محلي بيقابله " + fmt(m1 / p1, 0) + " طن مستورد. الاعتماد ده على محصول واحد بيدخل في الزيت والعليقة مع بعض.",
        "Imports grew " + fmt(m1 / m0, 1) + " times while domestic output stayed at " + compact(p1) + " tons, so the import share rose from " + pct(sh0, 1) + " to " +
        pct(sh1, 1) + "%. Every domestic ton sits against " + fmt(m1 / p1, 0) + " imported tons. That dependence on one crop enters both oil and feed.")
    };
  },
  ex: {
    what: ["بيقيس نسبة الصويا المستوردة من إجمالي المتاح في البلد، ويقارنها بالإنتاج المحلي.", "It measures the imported share of soybeans in total availability and compares it with domestic output."],
    ana: ["زي بيت بيشتري الدقيق وبس، ويحط شوية من عنده للشكل: الأكل كله من بره، والمساهمة المحلية صغيرة.", "Like a household buying all its flour and adding a handful of its own: the food comes from outside with a small local share."],
    where: ["سلاسل فول الصويا من المصدر، مصر، 2000 و2020.", "Soybean series from the source, Egypt, 2000 and 2020."],
    why: ["الصويا أساس زيت الطعام والعليقة، فأي انقطاع في سوقها بيوصل للسعر في السوق المصري بسرعة.", "Soybeans are the base of cooking oil and animal feed, so a disruption in that market reaches Egyptian prices quickly."]
  }
});

ana({
  sec: "gap",
  t: ["الزيوت: إنتاج المحاصيل الزيتية مقابل استيرادها", "Oils: oilseed output against oilseed imports"],
  s: ["مجموع المحاصيل الزيتية الأربعة في 2000 و2020، وإنتاجها مقابل وارداتها.", "The four oil crops combined in 2000 and 2020, output against imports."],
  inds: ["1.1.5.1", "1.1.5.2", "1.1.5.3", "1.1.5.4", "1.1.5.10"].map(function (c) { return P(c); }).filter(Boolean),
  run: function () {
    var OIL = ["1.1.5.1", "1.1.5.2", "1.1.5.3", "1.1.5.4", "1.1.5.10"];
    var p0 = sumInd(OIL, "100", "EG", 2000), p1 = sumInd(OIL, "100", "EG", 2020);
    var m0 = sumInd(OIL, "43", "EG", 2000), m1 = sumInd(OIL, "43", "EG", 2020);
    if (!p0 || !p1 || m1 === null) return { html: note("لا توجد بيانات كافية.") };
    var ss0 = share(p0, p0 + m0), ss1 = share(p1, p1 + m1);
    return {
      html: figs([
        [t("إنتاج زيتي 2000", "Oilseed output 2000"), compact(p0), t("طن", "tons"), t("خمسة محاصيل", "five crops")],
        [t("إنتاج زيتي 2020", "Oilseed output 2020"), compact(p1), t("طن", "tons"), sgn((p1 / p0 - 1) * 100, 1) + "%"],
        [t("واردات 2000", "Imports 2000"), compact(m0), t("طن", "tons"), ""],
        [t("واردات 2020", "Imports 2020"), compact(m1), t("طن", "tons"), "×" + fmt(m1 / m0, 1)],
        [t("الاكتفاء 2000", "Self-supply 2000"), pct(ss0, 1), "%", t("إنتاج ÷ متاح", "output ÷ available")],
        [t("الاكتفاء 2020", "Self-supply 2020"), pct(ss1, 1), "%", sgn(ss1 - ss0, 1) + t(" نقطة", " points")],
        [t("الواردات لكل طن محلي 2020", "Imports per domestic ton 2020"), fmt(m1 / p1, 1), t("طن", "tons"), ""]
      ]),
      f: "self-supply = " + fmt(p1, 0) + " ÷ (" + fmt(p1, 0) + " + " + fmt(m1, 0) + ") × 100 = " + fmt(ss1, 1) + "%\nimports ÷ domestic output = " + fmt(m1, 0) + " ÷ " + fmt(p1, 0) + " = " + fmt(m1 / p1, 1),
      as: t("المجموع بالوزن الخام: بذرة قطن وزيتون مش زي صويا في نسبة الزيت، فالمجموع بيوصف الحجم مش كمية الزيت. المصدر مابينشرش زيوت مستخلصة لمصر.",
            "The sum is raw weight: cottonseed and olives differ from soybeans in oil content, so the total describes volume, not litres of oil. The source publishes no extracted oil for Egypt."),
      cn: t("الإنتاج الزيتي كبر " + pct((p1 / p0 - 1) * 100, 1) + "% والواردات كبرت " + fmt(m1 / m0, 1) + " مرة، فالاكتفاء نزل من " + pct(ss0, 1) + " إلى " +
        pct(ss1, 1) + "%. الفجوة بتكبر بسرعة الواردات مش بسرعة الإنتاج، وده الفرق بين محصول استراتيجي ومحصول هامشي.",
        "Oilseed output grew " + pct((p1 / p0 - 1) * 100, 1) + "% while imports grew " + fmt(m1 / m0, 1) + " times, so self-supply fell from " + pct(ss0, 1) + " to " +
        pct(ss1, 1) + "%. The gap widens at the speed of imports, not output, which is the difference between a strategic crop and a marginal one.")
    };
  },
  ex: {
    what: ["بيجمع إنتاج المحاصيل الزيتية ووارداتها، ويطلع نسبة اللي البلد بتغطيه من نفسها.", "It totals oilseed output and imports and computes the share the country covers itself."],
    ana: ["زي عربية بتسافر مسافة والبنزين اللي معاها بيكفي جزء صغير، والباقي من المحطات على الطريق.", "Like a car whose own fuel covers a small part of the trip, with the rest from stations along the road."],
    where: ["خمسة محاصيل زيتية من اللقطة، إنتاج وواردات، مصر، 2000 و2020.", "Five oil crops from the snapshot, output and imports, Egypt, 2000 and 2020."],
    why: ["الزيوت جزء أساسي من سلة الغذاء وسعرها بيتحرك مع السوق العالمي، فنسبة الاكتفاء بتقول حجم التعرض.", "Oils are a core part of the food basket and move with world prices, so the self-supply share states the exposure."]
  }
});

ana({
  sec: "gap",
  t: ["البقول: إنتاج ثابت وواردات بتزيد", "Pulses: flat output, rising imports"],
  s: ["الفاصوليا والبقول الأخرى مع بعض، 2000 و2020، وواردات مقابل إنتاج.", "Dry beans and other pulses together, 2000 and 2020, imports against output."],
  inds: ["1.1.4.1", "1.1.4.6"].map(function (c) { return P(c); }).filter(Boolean),
  run: function () {
    var PU = ["1.1.4.1", "1.1.4.6"];
    var p0 = sumInd(PU, "100", "EG", 2000), p1 = sumInd(PU, "100", "EG", 2020);
    var m0 = sumInd(PU, "43", "EG", 2000), m1 = sumInd(PU, "43", "EG", 2020);
    var f0 = sumInd(PU, "9", "EG", 2000), f1 = sumInd(PU, "9", "EG", 2020);
    if (!p0 || !p1) return { html: note("لا توجد بيانات كافية.") };
    return {
      html: figs([
        [t("إنتاج 2000", "Output 2000"), compact(p0), t("طن", "tons"), ""],
        [t("إنتاج 2020", "Output 2020"), compact(p1), t("طن", "tons"), sgn((p1 / p0 - 1) * 100, 1) + "%"],
        [t("واردات 2000", "Imports 2000"), compact(m0), t("طن", "tons"), ""],
        [t("واردات 2020", "Imports 2020"), compact(m1), t("طن", "tons"), sgn((m1 / m0 - 1) * 100, 1) + "%"],
        [t("حصة الواردات 2000", "Import share 2000"), pct(share(m0, m0 + p0), 1), "%", ""],
        [t("حصة الواردات 2020", "Import share 2020"), pct(share(m1, m1 + p1), 1), "%", ""],
        [t("الاستهلاك الغذائي 2020", "Food use 2020"), compact(f1), t("طن", "tons"), t("بيتجاوز الإنتاج", "exceeds output")]
      ]) + note(t("<b>تحذير على الرقم:</b> الاستهلاك الغذائي المسجل لـ«البقول الأخرى» سنة 2020 أكبر من إنتاجها بأكثر من عشرة أضعاف، وسنة 2000 كان أقل من نصف الإنتاج. الرقم ده مش قابل للاستخدام كمقياس، والتحليل بيستخدمه كإشارة على مشكلة في المصدر مش كقياس.",
             "<b>Caveat on one figure:</b> recorded food use for “other pulses” in 2020 is more than ten times its output, and in 2000 it was under half of output. That series cannot be used as a measurement; the analysis treats it as a sign of a source problem, not a measure."), "proj"),
      f: "output change = (" + fmt(p1, 0) + " − " + fmt(p0, 0) + ") ÷ " + fmt(p0, 0) + " × 100 = " + fmt((p1 / p0 - 1) * 100, 1) + "%" +
        "\nimport share(2020) = " + fmt(m1, 0) + " ÷ (" + fmt(m1, 0) + " + " + fmt(p1, 0) + ") × 100 = " + fmt(share(m1, m1 + p1), 1) + "%",
      as: t("المجموع بيجمع الفاصوليا الجافة والبقول الأخرى، والبقول الأخرى بند مفتوح فيه عدس وحمص وغيرهم بكميات مش معروفة.",
            "The total adds dry beans and other pulses, and “other pulses” is an open line holding lentils, chickpeas and others in unknown amounts."),
      cn: t("إنتاج البقول شبه ثابت (" + sgn((p1 / p0 - 1) * 100, 1) + "%) والواردات زادت " + pct((m1 / m0 - 1) * 100, 1) +
        "%. البقول أرخص بروتين في السلة المصرية، والثبات ده معناه إن الزيادة في الطلب اتغطت من بره.",
        "Pulse output is almost flat (" + sgn((p1 / p0 - 1) * 100, 1) + "%) while imports rose " + pct((m1 / m0 - 1) * 100, 1) +
        "%. Pulses are the cheapest protein in the Egyptian basket, so flat output means added demand was met from abroad.")
    };
  },
  ex: {
    what: ["بيجمع محصولين بقوليين ويقارن إنتاجهم بوارداتهم في سنتين.", "It combines two pulse crops and compares their output with their imports in two years."],
    ana: ["زي بيت بيطبخ نفس الكمية كل سنة وبيشتري الباقي جاهز: الطبخ ما اتغيرش، المشتريات كبرت.", "Like a household cooking the same amount each year and buying the rest ready-made: the cooking did not change, the shopping did."],
    where: ["الفاصوليا الجافة والبقول الأخرى من المصدر، مصر، 2000 و2020.", "Dry beans and other pulses from the source, Egypt, 2000 and 2020."],
    why: ["البقول بديل بروتين رخيص، وثبات إنتاجها مع زيادة الواردات بيقول إن السياسة بتعتمد على السوق الخارجي في جزء من الأمن الغذائي.", "Pulses are a cheap protein substitute, and flat output with rising imports says part of food security is outsourced."]
  }
});
