/* ============================================================================
   Analyses, section A: crops and production.
   ========================================================================== */
sec("crops", "المحاصيل والإنتاج", "Crops and production");

function P(com) { return S(com, "100"); }
function AR(com) { return S(com, "137"); }
function HA(com) { return S(com, "139"); }
function EXPO(com) { return S(com, "33"); }
function IMPO(com) { return S(com, "43"); }
function FOOD(com) { return S(com, "9"); }
function SEED(com) { return S(com, "114"); }
function LOSS(com) { return S(com, "67"); }
function FEED(com) { return S(com, "11"); }
function PROC(com) { return S(com, "166"); }
var CROPS = ["1.1.1.1", "1.1.1.2", "1.1.1.3", "1.1.1.4", "1.1.1.5", "1.1.2.2", "1.1.2.3", "1.1.3.1", "1.1.3.2",
             "1.1.4.1", "1.1.5.1", "1.1.5.2", "1.1.5.3", "1.1.5.4", "1.1.6.1", "1.1.6.2", "1.1.7.1", "1.1.7.2", "1.1.7.4", "1.1.7.5"];
var CEREALS = ["1.1.1.1", "1.1.1.2", "1.1.1.3", "1.1.1.4", "1.1.1.5"];
function cnameC(com) { var c = P(com); return c ? cshort(c) : com; }
function sumCom(list, mk, cty, y) {
  var s = 0, any = false;
  list.forEach(function (com) { var c = mk(com); var v = c ? val(c, cty, y) : null; if (v !== null) { s += v; any = true; } });
  return any ? s : null;
}

ana({
  sec: "crops",
  t: ["إنتاج القمح من 2000 إلى 2020: النمو وحجمه", "Wheat output 2000 to 2020: growth and its size"],
  s: ["أول وآخر قيمة منشورة، والتغير الكلي، ومعدل النمو السنوي المركب.", "First and last published value, the total change and the compound annual growth rate."],
  inds: [WHEAT],
  run: function () {
    var c = chg(WHEAT, "EG", 2000, 9999);
    if (!c.ok) return { html: note("لا توجد بيانات كافية.") };
    return {
      html: figs([
        [t("إنتاج " + c.y0, "Output " + c.y0), compact(c.a), t("طن", "tons"), ""],
        [t("إنتاج " + c.y1, "Output " + c.y1), compact(c.b), t("طن", "tons"), ""],
        [t("التغير", "Change"), sgn(c.d / 1e6, 2), t("مليون طن", "million tons"), ""],
        [t("معدل النمو السنوي المركب", "Compound annual growth"), sgn(c.cagr * 100, 2), "%", c.n + t(" سنة", " years")]
      ]),
      f: "CAGR = (V(" + c.y1 + ") / V(" + c.y0 + "))^(1 / " + c.n + ") − 1\n" +
         "     = (" + fmt(c.b, 0) + " / " + fmt(c.a, 0) + ")^(1/" + c.n + ") − 1 = " + (c.cagr * 100).toFixed(2) + "% per year",
      as: t("القيم المنشورة كما هي، بدون تصحيح للتضخم أو المساحة أو الطقس. النمو السنوي المركب بيفترض إن التغير تراكمي بمعدل ثابت، وده تقريب مش وصف لكل سنة.",
            "Published values as they are, with no correction for prices, area or weather. Compound growth assumes a constant cumulative rate, which is an approximation rather than a description of every year."),
      cn: t("إنتاج القمح في مصر زاد من " + compact(c.a) + " طن سنة " + c.y0 + " لـ" + compact(c.b) + " طن سنة " + c.y1 +
            "، بمعدل " + (c.cagr * 100).toFixed(2) + "% في السنة. المعدل ده هو نفس الرقم اللي بيستخدمه البرنامج كخيار افتراضي في صفحة المحاكاة.",
            "Egypt's wheat output rose from " + compact(c.a) + " tons in " + c.y0 + " to " + compact(c.b) + " tons in " + c.y1 +
            ", a rate of " + (c.cagr * 100).toFixed(2) + "% a year. That rate is the one the app offers as the default in the simulation screen.")
    };
  },
  ex: {
    what: ["بيقيس إجمالي وزن القمح اللي اتلم في مصر في كل سنة، ويحسب سرعة زيادته على عشرين سنة.",
           "It measures the total weight of wheat harvested in Egypt each year and computes how fast it grew over twenty years."],
    ana: ["زي ما تتابع محصول حديقة على 20 سنة وتشوف بيزيد كام في المية كل سنة، بدل ما تقارن أول سنة بآخر سنة بس.",
          "Like following a garden's harvest over twenty years and seeing the yearly percentage growth instead of only comparing the first year with the last."],
    where: ["سلسلة <code>" + WHEAT + "</code> من المصدر، مصر، 2000 إلى 2020، من غير أي ملء للفراغات.",
            "Series <code>" + WHEAT + "</code> from the source, Egypt, 2000 to 2020, with no gap filling."],
    why: ["النمو السنوي المركب هو الرقم اللي بيتقارن بيه نمو السكان: لو أقل من نمو السكان، نصيب الفرد بينخفض حتى لو الإنتاج زاد.",
          "Compound growth is the number compared with population growth: if it is lower, each person's share falls even when output rises."]
  }
});

ana({
  sec: "crops",
  t: ["تركيبة إنتاج الحبوب سنة 2020", "The composition of cereal output in 2020"],
  s: ["حصة كل محصول من إجمالي إنتاج الحبوب الخمسة في آخر سنة منشورة.", "Each crop's share of total output of the five cereals in the latest published year."],
  inds: CEREALS.map(P).filter(Boolean),
  run: function () {
    var y = 2020, parts = [], tot = 0;
    CEREALS.forEach(function (com) {
      var c = P(com); var v = c ? val(c, "EG", y) : null;
      if (v !== null) { parts.push({ label: cshort(c), v: v, color: COLORS[parts.length % COLORS.length] }); tot += v; }
    });
    if (!parts.length) return { html: note("لا توجد بيانات.") };
    return {
      html: svgStack([{ label: t("إنتاج الحبوب", "Cereal output"), parts: parts }], { aria: t("تركيبة الحبوب", "Cereal mix") }) +
        tbl([t("المحصول", "Crop"), t("الإنتاج (طن)", "Output (tons)"), t("الحصة", "Share")],
          parts.map(function (p) { return [esc(p.label), fmt(p.v, 0), pct(share(p.v, tot), 1)]; })),
      f: "share(crop) = output(crop, " + y + ") / Σ output(cereals, " + y + ")\nΣ = " + fmt(tot, 0) + " tons",
      as: t("سنة 2020 هي آخر سنة منشورة لمصر في هذه المجموعة، والتركيبة بتتغير من سنة لسنة مع الأسعار والمياه.",
            "2020 is the last year published for Egypt in this dataset, and the mix changes from year to year with prices and water."),
      cn: t("أكبر محصول حبوب في مصر سنة " + y + " هو " + parts[0].label + " بـ" + pct(share(parts[0].v, tot), 1) + " من إجمالي " + compact(tot) + " طن، وبعده " + (parts[1] ? parts[1].label + " بـ" + pct(share(parts[1].v, tot), 1) : "لا يوجد") + ".",
            "The largest cereal in Egypt in " + y + " was " + parts[0].label + " at " + pct(share(parts[0].v, tot), 1) + " of a total " + compact(tot) + " tons, followed by " + (parts[1] ? parts[1].label + " at " + pct(share(parts[1].v, tot), 1) : "none") + ".")
    };
  },
  ex: {
    what: ["بيقسم إنتاج الحبوب كله على المحاصيل الخمسة ويقول حصة كل واحد.",
           "It splits total cereal output across the five crops and gives each one's share."],
    ana: ["زي ما تقسم كيكة على خمس أشخاص وتشوف كل واحد أخد كام من المية.",
          "Like cutting a cake among five people and seeing each one's percentage."],
    where: ["خمس سلاسل إنتاج من المصدر، مصر، سنة 2020.", "Five production series from the source, Egypt, 2020."],
    why: ["التركيبة بتقول أي محصول هو العمود الفقري للأمن الغذائي، وأي محصول هو الهامش اللي ممكن يتغير.",
          "The mix shows which crop is the backbone of food security and which is the margin that can shift."]
  }
});

ana({
  sec: "crops",
  t: ["القمح: هل النمو جاء من أرض أكتر ولا من إنتاجية أعلى؟", "Wheat: did growth come from more land or higher yield?"],
  s: ["مقارنة معدل نمو المساحة المحصودة بمعدل نمو الإنتاجية المحسوبة.", "Comparing the growth of harvested area with the growth of computed yield."],
  inds: [WHEAT, WHEAT_HARV],
  run: function () {
    var cp = chg(WHEAT, "EG", 2000, 9999), ca = chg(WHEAT_HARV, "EG", 2000, 9999);
    if (!cp.ok || !ca.ok) return { html: note("لا توجد بيانات كافية.") };
    var yp = cp.a / ca.a, yb = cp.b / ca.b;
    var cy = { cagr: Math.pow(yb / yp, 1 / cp.n) - 1 };
    return {
      html: figs([
        [t("نمو الإنتاج", "Output growth"), sgn(cp.cagr * 100, 2), "% " + t("سنوياً", "a year"), ""],
        [t("نمو المساحة المحصودة", "Harvested area growth"), sgn(ca.cagr * 100, 2), "% " + t("سنوياً", "a year"), ""],
        [t("نمو الإنتاجية (محسوبة)", "Yield growth (computed)"), sgn(cy.cagr * 100, 2), "% " + t("سنوياً", "a year"), ""],
        [t("إنتاجية " + cp.y1, "Yield " + cp.y1), fmt(yb, 0), t("كجم/هكتار", "kg/ha"), t("محسوبة", "computed")]
      ]),
      f: "yield(t) = production(t) / harvested_area(t)\n" +
         "yield(" + cp.y0 + ") = " + fmt(cp.a, 0) + " / " + fmt(ca.a, 0) + " = " + fmt(yp, 0) + " kg/ha\n" +
         "yield(" + cp.y1 + ") = " + fmt(cp.b, 0) + " / " + fmt(ca.b, 0) + " = " + fmt(yb, 0) + " kg/ha\n" +
         "yield CAGR = (" + fmt(yb, 0) + " / " + fmt(yp, 0) + ")^(1/" + cp.n + ") − 1 = " + (cy.cagr * 100).toFixed(2) + "%",
      as: t("الإنتاجية هنا محسوبة بقسمة الإنتاج على المساحة المحصودة، ومش منشورة من المصدر لهذا المحصول. القسمة بتفترض إن كل الإنتاج جه من المساحة المحصودة في نفس السنة.",
            "Yield here is computed by dividing output by harvested area; the source does not publish it for this crop. The division assumes all output came from that year's harvested area."),
      cn: t("النمو في إنتاج القمح جه أساساً من " + (ca.cagr > cy.cagr ? "توسع في المساحة المحصودة (" + (ca.cagr * 100).toFixed(2) + "% سنوياً)" : "تحسن في الإنتاجية (" + (cy.cagr * 100).toFixed(2) + "% سنوياً)") +
            "، لأن نمو الإنتاجية كان " + (cy.cagr * 100).toFixed(2) + "% سنوياً. الفرق بين المسارين هو الفرق بين التوسع الأفقي والرأسي.",
            "Growth in wheat output came mainly from " + (ca.cagr > cy.cagr ? "expansion of harvested area (" + (ca.cagr * 100).toFixed(2) + "% a year)" : "higher yield (" + (cy.cagr * 100).toFixed(2) + "% a year)") +
            ", with yield growth at " + (cy.cagr * 100).toFixed(2) + "% a year. The gap between the two paths is the difference between expanding outward and intensifying.")
    };
  },
  ex: {
    what: ["بيفصل نمو الإنتاج لنصين: زيادة الأرض المزروعة، وزيادة الإنتاج من نفس الأرض.",
           "It splits output growth into two parts: more land planted, and more output from the same land."],
    ana: ["زي محل بيكسب أكتر: يا إما فتح فرع جديد، يا إما باع أكتر للزبون نفسه.",
          "Like a shop earning more: either it opened a branch or it sold more to the same customers."],
    where: ["سلسلة الإنتاج <code>" + WHEAT + "</code> وسلسلة المساحة المحصودة <code>" + WHEAT_HARV + "</code>، مصر.",
            "The production series <code>" + WHEAT + "</code> and the harvested-area series <code>" + WHEAT_HARV + "</code>, Egypt."],
    why: ["مصر عندها سقف مياه وأرض، فالتوسع الأفقي محدود. لو النمو جاي من الأرض، ده نمو مش قابل للتكرار بنفس السهولة.",
          "Egypt has a water and land ceiling, so horizontal expansion is limited. If growth came from land, it is not easily repeatable."]
  }
});

ana({
  sec: "crops",
  t: ["الذرة: الإنتاج والعلف", "Maize: output and feed use"],
  s: ["حجم إنتاج الذرة، ونصيب العلف منه في آخر سنة منشورة.", "The size of maize output and the share going to feed in the latest published year."],
  inds: [MAIZE, FEED("1.1.1.2")].filter(Boolean),
  run: function () {
    var p = latest(MAIZE, "EG"), fd = FEED("1.1.1.2") ? latest(FEED("1.1.1.2"), "EG") : null;
    var im = IMPO("1.1.1.2") ? latest(IMPO("1.1.1.2"), "EG") : null;
    if (!p) return { html: note("لا توجد بيانات.") };
    return {
      html: figs([
        [t("إنتاج الذرة", "Maize output"), compact(p.v), t("طن", "tons"), p.y + ""],
        [t("العلف من الذرة", "Maize used as feed"), fd ? compact(fd.v) : "—", t("طن", "tons"), fd ? fd.y + "" : ""],
        [t("واردات الذرة", "Maize imports"), im ? compact(im.v) : "—", t("طن", "tons"), im ? im.y + "" : ""],
        [t("العلف من الإنتاج", "Feed as share of output"), fd ? pct(share(fd.v, p.v), 0) : "—", "%", ""]
      ]),
      f: "feed_share = feed(" + (fd ? fd.y : "n/a") + ") / production(" + p.y + ")\n" +
         "           = " + (fd ? fmt(fd.v, 0) : "n/a") + " / " + fmt(p.v, 0) + " = " + (fd ? ((fd.v / p.v) * 100).toFixed(1) : "n/a") + "%",
      as: t("سنتا الرقمين مش لازم تكون واحدة، والبرنامج بيقول سنة كل رقم. الاستخدام كعلف مش معناه إن كل الكمية دي من الإنتاج المحلي، لأن جزءاً منها مستورد.",
            "The two figures are not necessarily from the same year, and the app names each year. Feed use does not mean all of it is domestic output, since part of the supply is imported."),
      cn: t("إنتاج الذرة " + compact(p.v) + " طن سنة " + p.y + (fd ? "، والعلف منها " + pct(share(fd.v, p.v), 0) + " سنة " + fd.y : "") +
            (im ? "، مع واردات " + compact(im.v) + " طن سنة " + im.y : "") + ". الذرة هي حلقة الوصل بين المحاصيل والبروتين الحيواني.",
            "Maize output was " + compact(p.v) + " tons in " + p.y + (fd ? ", of which feed was " + pct(share(fd.v, p.v), 0) + " in " + fd.y : "") +
            (im ? ", with imports of " + compact(im.v) + " tons in " + im.y : "") + ". Maize is the link between crops and animal protein.")
    };
  },
  ex: {
    what: ["بيقيس إنتاج الذرة ويقارنه بالكمية اللي بتروح علف، عشان يبان إن جزءاً من المحصول مش للأكل البشري مباشرة.",
           "It measures maize output and compares it with the quantity used as feed, showing that part of the crop does not go straight to human food."],
    ana: ["زي محصول بتزرعه عشان تعلف بيه الحيوانات اللي هتاكلها بعدين: مش أكل مباشر، لكنه أساس البروتين.",
          "Like a crop grown to feed the animals you later eat: not direct food, but the base of protein."],
    where: ["سلاسل الذرة من المصدر: الإنتاج والعلف والواردات، مصر.", "Maize series from the source: production, feed and imports, Egypt."],
    why: ["الذرة بتربط سعر الأعلاف بسعر اللحمة واللبن، فأي تغير في محصولها بيوصل للمستهلك بعدة أشهر.",
          "Maize ties feed prices to meat and milk prices, so a change in its harvest reaches consumers months later."]
  }
});

ana({
  sec: "crops",
  t: ["الأرز: إنتاج ومساحة محصول كثيف المياه", "Rice: output and the area of a water-heavy crop"],
  s: ["إنتاج الأرز، مساحته المزروعة، وإنتاجيته المحسوبة في آخر سنة منشورة.", "Rice output, sown area and computed yield in the latest published year."],
  inds: [RICE, AR("1.1.1.5"), HA("1.1.1.5")].filter(Boolean),
  run: function () {
    var p = latest(RICE, "EG"), a = AR("1.1.1.5") ? latest(AR("1.1.1.5"), "EG") : null, hv = HA("1.1.1.5") ? latest(HA("1.1.1.5"), "EG") : null;
    if (!p) return { html: note("لا توجد بيانات.") };
    var yld = (hv && hv.v) ? p.v / hv.v : null;
    return {
      html: figs([
        [t("الإنتاج", "Output"), compact(p.v), t("طن", "tons"), p.y + ""],
        [t("المساحة المزروعة", "Sown area"), a ? compact(a.v) : "—", t("هكتار", "ha"), a ? a.y + "" : ""],
        [t("المساحة المحصودة", "Harvested area"), hv ? compact(hv.v) : "—", t("هكتار", "ha"), hv ? hv.y + "" : ""],
        [t("الإنتاجية (محسوبة)", "Yield (computed)"), yld ? fmt(yld, 0) : "—", t("كجم/هكتار", "kg/ha"), t("محسوبة", "computed")]
      ]),
      f: "yield = production / harvested_area = " + fmt(p.v, 0) + " / " + (hv ? fmt(hv.v, 0) : "n/a") + " = " + (yld ? fmt(yld, 0) : "n/a") + " kg/ha",
      as: t("الإنتاجية محسوبة بقسمة الإنتاج على المساحة المحصودة في نفس السنة، ومش منشورة للمحصول ده.",
            "Yield is computed as output divided by the same year's harvested area and is not published for this crop."),
      cn: t("الأرز أنتج " + compact(p.v) + " طن سنة " + p.y + (a ? " من مساحة مزروعة " + compact(a.v) + " هكتار" : "") +
            "، بإنتاجية محسوبة " + (yld ? fmt(yld, 0) : "—") + " كجم/هكتار. إنتاجيته عالية، لكنه أكتر المحاصيل استهلاكاً للمياه، فمساحته مرتبطة بقرار المياه أكتر من السوق.",
            "Rice produced " + compact(p.v) + " tons in " + p.y + (a ? " from " + compact(a.v) + " hectares sown" : "") +
            ", at a computed yield of " + (yld ? fmt(yld, 0) : "—") + " kg/ha. Its yield is high, but it is the most water-intensive crop, so its area follows water policy more than the market.")
    };
  },
  ex: {
    what: ["بيقيس إنتاج الأرز ومساحته وإنتاجيته، وكل دول مهمين مع بعض لأن الأرز بيستهلك مياه أكتر من أي محصول تاني في مصر.",
           "It measures rice output, area and yield together, because rice uses more water than any other Egyptian crop."],
    ana: ["زي عربية بتشرب بنزين أكتر من غيرها: ممكن تكون أسرع، لكن كل كيلومتر بيكلف أكتر.",
          "Like a car that burns more fuel: it may be faster, but every kilometre costs more."],
    where: ["سلاسل الأرز من المصدر: الإنتاج، المساحة المزروعة، المساحة المحصودة، مصر.",
            "Rice series from the source: output, sown area, harvested area, Egypt."],
    why: ["في بلد عند حد مياه، مساحة الأرز قرار سياسي مش قرار سوق فقط، فالرقم هنا قراءة لميزان المياه بقدر ما هو قراءة للزراعة.",
          "In a country with a water ceiling, rice area is a policy decision, not only a market one, so this figure reads the water balance as much as the farm economy."]
  }
});

ana({
  sec: "crops",
  t: ["السكر: القصب والبنجر في نفس السنة", "Sugar: cane and beet in the same year"],
  s: ["إنتاج ومقارنة المحصولين الصناعيين الذين ينتجان السكر في مصر.", "Output and comparison of the two industrial crops that produce Egypt's sugar."],
  inds: [P("1.1.3.1"), P("1.1.3.2"), AR("1.1.3.1"), AR("1.1.3.2")].filter(Boolean),
  run: function () {
    var y = 2020;
    var cane = val(P("1.1.3.1"), "EG", y), beet = val(P("1.1.3.2"), "EG", y);
    var caneA = AR("1.1.3.1") ? val(AR("1.1.3.1"), "EG", y) : null, beetA = AR("1.1.3.2") ? val(AR("1.1.3.2"), "EG", y) : null;
    if (cane === null && beet === null) return { html: note("لا توجد بيانات.") };
    var tot = (cane || 0) + (beet || 0);
    return {
      html: figs([
        [t("قصب السكر", "Sugar cane"), cane !== null ? compact(cane) : "—", t("طن", "tons"), y + ""],
        [t("بنجر السكر", "Sugar beet"), beet !== null ? compact(beet) : "—", t("طن", "tons"), y + ""],
        [t("حصة البنجر", "Beet share"), pct(share(beet || 0, tot), 1), "%", ""],
        [t("مساحة القصب / البنجر", "Cane / beet area"), (caneA !== null && beetA !== null ? compact(caneA) + " / " + compact(beetA) : "—"), t("هكتار", "ha"), y + ""]
      ]),
      f: "beet_share = beet(" + y + ") / (cane(" + y + ") + beet(" + y + "))\n" +
         "           = " + fmt(beet || 0, 0) + " / " + fmt(tot, 0) + " = " + (share(beet || 0, tot) || 0).toFixed(1) + "%",
      as: t("المقارنة بالوزن الخام للمحصول، مش بالسكر المستخلص، لأن المصدر ما بينشرش كمية السكر المنتجة في هذه المجموعة. طن قصب مش زي طن بنجر في محتوى السكر.",
            "The comparison is on raw crop weight, not extracted sugar, because this dataset does not publish sugar output. A ton of cane is not equal to a ton of beet in sugar content."),
      cn: t("سنة " + y + " أنتجت مصر " + compact(cane || 0) + " طن قصب و" + compact(beet || 0) + " طن بنجر، فحصة البنجر " + pct(share(beet || 0, tot), 1) +
            " من الوزن الخام. المقارنة بالوزن بتقلل من قيمة البنجر لأنه أعلى تركيزاً في السكر، فالمقارنة الحقيقية محتاجة رقم سكر مستخلص مش موجود في المصدر.",
            "In " + y + " Egypt produced " + compact(cane || 0) + " tons of cane and " + compact(beet || 0) + " tons of beet, so beet was " + pct(share(beet || 0, tot), 1) +
            " of raw weight. Weight understates beet, which is more sugar-dense, so a true comparison needs extracted-sugar figures this source does not carry.")
    };
  },
  ex: {
    what: ["بيقارن محصولي السكر في مصر بالوزن الخام، ويوضح إن المقارنة دي مش مقارنة سكر.",
           "It compares Egypt's two sugar crops by raw weight and states that this is not a comparison of sugar."],
    ana: ["زي ما تقارن وزن قصب كامل بوزن بنجر كامل: الاتنين مش هيدوك نفس كمية السكر.",
          "Like comparing the weight of whole cane with whole beet: they do not give the same amount of sugar."],
    where: ["سلاسل إنتاج ومساحة القصب والبنجر من المصدر، مصر، سنة 2020.",
            "Cane and beet production and area series from the source, Egypt, 2020."],
    why: ["السكر بند استيراد كبير، والمقارنة بين المحصولين مرتبطة بالمياه: القصب بيشرب أكتر بكتير من البنجر.",
          "Sugar is a large import item, and the choice between the two crops is a water question: cane drinks far more than beet."]
  }
});

ana({
  sec: "crops",
  t: ["البطاطس: النمو والتصدير", "Potatoes: growth and exports"],
  s: ["تطور إنتاج البطاطس وحجم التصدير منها.", "The path of potato output and the size of potato exports."],
  inds: [P("1.1.2.2"), EXPO("1.1.2.2")].filter(Boolean),
  run: function () {
    var c = chg(P("1.1.2.2"), "EG", 2000, 9999), ex = EXPO("1.1.2.2") ? latest(EXPO("1.1.2.2"), "EG") : null;
    if (!c.ok) return { html: note("لا توجد بيانات.") };
    return {
      html: figs([
        [t("إنتاج " + c.y0, "Output " + c.y0), compact(c.a), t("طن", "tons"), ""],
        [t("إنتاج " + c.y1, "Output " + c.y1), compact(c.b), t("طن", "tons"), ""],
        [t("النمو السنوي المركب", "Compound growth"), sgn(c.cagr * 100, 2), "%", ""],
        [t("التصدير", "Exports"), ex ? compact(ex.v) : "—", t("طن", "tons"), ex ? ex.y + "" : ""]
      ]),
      f: "CAGR = (" + fmt(c.b, 0) + " / " + fmt(c.a, 0) + ")^(1/" + c.n + ") − 1 = " + (c.cagr * 100).toFixed(2) + "%\n" +
         "export_share = " + (ex ? fmt(ex.v, 0) : "n/a") + " / " + fmt(c.b, 0) + " = " + (ex ? ((ex.v / c.b) * 100).toFixed(1) : "n/a") + "%",
      as: t("سنة التصدير مش لازم تكون سنة الإنتاج، والبرنامج بيقول سنة كل رقم. نسبة التصدير محسوبة على إنتاج آخر سنة، فلو السنتين مختلفتين النسبة تقريبية.",
            "The export year is not necessarily the production year and the app names each. The export share uses the latest output year, so if the years differ the ratio is approximate."),
      cn: t("إنتاج البطاطس وصل " + compact(c.b) + " طن سنة " + c.y1 + " بنمو " + (c.cagr * 100).toFixed(2) + "% سنوياً" +
            (ex ? "، والتصدير " + compact(ex.v) + " طن سنة " + ex.y + " أي " + pct(share(ex.v, c.b), 1) + " من الإنتاج" : "") + ".",
            "Potato output reached " + compact(c.b) + " tons in " + c.y1 + " growing " + (c.cagr * 100).toFixed(2) + "% a year" +
            (ex ? ", with exports of " + compact(ex.v) + " tons in " + ex.y + ", or " + pct(share(ex.v, c.b), 1) + " of output" : "") + ".")
    };
  },
  ex: {
    what: ["بيقيس إنتاج البطاطس ونموه، ويقارنه بحجم التصدير عشان يبان قد إيه من المحصول بيروح للسوق الخارجي.",
           "It measures potato output and its growth and compares it with export volume to show how much of the crop goes abroad."],
    ana: ["زي مزرعة فاكهة بتصدر جزء وتبيع جزء في السوق المحلي: النسبة بينهم هي اللي بتحدد تأثير أي أزمة تصدير.",
          "Like an orchard that exports part and sells part locally: the ratio decides how much an export shock matters at home."],
    where: ["سلسلة إنتاج البطاطس وسلسلة الصادرات من المصدر، مصر.", "Potato production and export series from the source, Egypt."],
    why: ["البطاطس محصول تصديري مهم، فالنمو فيه بيعتمد على أسواق بره، وده بيأثر في السعر المحلي في السنين الضعيفة.",
          "Potatoes are an important export crop, so growth depends on foreign markets, which feeds back into local prices in weak years."]
  }
});

ana({
  sec: "crops",
  t: ["الطماطم والبصل: أكبر خضروات مصر", "Tomatoes and onions: Egypt's biggest vegetables"],
  s: ["إنتاج ومقارنة الخضروين الرئيسيين وتصديرهما.", "Output and comparison of the two main vegetables and their exports."],
  inds: [P("1.1.6.1"), P("1.1.6.2"), EXPO("1.1.6.1"), EXPO("1.1.6.2")].filter(Boolean),
  run: function () {
    var y = 2020;
    var tom = val(P("1.1.6.1"), "EG", y), oni = val(P("1.1.6.2"), "EG", y);
    var te = EXPO("1.1.6.1") ? val(EXPO("1.1.6.1"), "EG", y) : null, oe = EXPO("1.1.6.2") ? val(EXPO("1.1.6.2"), "EG", y) : null;
    if (tom === null && oni === null) return { html: note("لا توجد بيانات.") };
    return {
      html: figs([
        [t("الطماطم", "Tomatoes"), compact(tom || 0), t("طن", "tons"), y + ""],
        [t("البصل", "Onions"), compact(oni || 0), t("طن", "tons"), y + ""],
        [t("تصدير الطماطم", "Tomato exports"), te !== null ? compact(te) : "—", t("طن", "tons"), y + ""],
        [t("تصدير البصل", "Onion exports"), oe !== null ? compact(oe) : "—", t("طن", "tons"), y + ""]
      ]),
      f: "onion_export_share = " + fmt(oe || 0, 0) + " / " + fmt(oni || 0, 0) + " = " + (share(oe || 0, oni || 0) || 0).toFixed(1) + "%\n" +
         "tomato_export_share = " + fmt(te || 0, 0) + " / " + fmt(tom || 0, 0) + " = " + (share(te || 0, tom || 0) || 0).toFixed(1) + "%",
      as: t("كل الأرقام من سنة 2020، آخر سنة منشورة لمصر. الطماطم سريعة التلف، فالمقارنة مع البصل لازم تاخد ده في الحسبان.",
            "All figures are for 2020, the last year published for Egypt. Tomatoes spoil quickly, which the comparison with onions has to account for."),
      cn: t("سنة " + y + " أنتجت مصر " + compact(tom || 0) + " طن طماطم و" + compact(oni || 0) + " طن بصل. البصل بيصدر بنسبة " + pct(share(oe || 0, oni || 0), 1) +
            " من إنتاجه مقابل " + pct(share(te || 0, tom || 0), 1) + " للطماطم، والفرق بيرجع لقابلية التخزين والنقل أكتر من حجم الإنتاج.",
            "In " + y + " Egypt produced " + compact(tom || 0) + " tons of tomatoes and " + compact(oni || 0) + " tons of onions. Onions exported " + pct(share(oe || 0, oni || 0), 1) +
            " of output against " + pct(share(te || 0, tom || 0), 1) + " for tomatoes, a gap that follows storability and transport more than output size.")
    };
  },
  ex: {
    what: ["بيقارن إنتاج الخضروين الرئيسيين ونسبة التصدير من كل واحد.",
           "It compares output of the two main vegetables and each one's export share."],
    ana: ["زي ما تقارن بضاعة بتتباع طازة بسرعة ببضاعة بتتخزن شهور: الاتنين محصول، لكن قواعدهم مختلفة.",
          "Like comparing goods that spoil fast with goods that store for months: both are crops, but the rules differ."],
    where: ["سلاسل الطماطم والبصل من المصدر: الإنتاج والصادرات، مصر، 2020.",
            "Tomato and onion series from the source: production and exports, Egypt, 2020."],
    why: ["الخضروات أعلى قيمة للهكتار من الحبوب، فبتفرق في دخل الفلاح وفي العائد من المياه.",
          "Vegetables earn more per hectare than grains, so they matter for farm income and for the return on water."]
  }
});

ana({
  sec: "crops",
  t: ["الفواكه: البرتقال والعنب كأكبر مصدرين", "Fruit: oranges and grapes as the biggest exports"],
  s: ["إنتاج وتصدير البرتقال والعنب والموز في آخر سنة منشورة.", "Output and exports of oranges, grapes and bananas in the latest published year."],
  inds: [P("1.1.7.1"), P("1.1.7.4"), P("1.1.7.2"), EXPO("1.1.7.1"), EXPO("1.1.7.4")].filter(Boolean),
  run: function () {
    var y = 2020;
    var rows = [["1.1.7.1", t("البرتقال واليوسفي", "Oranges and mandarins")], ["1.1.7.4", t("العنب", "Grapes")], ["1.1.7.2", t("الموز", "Bananas")]];
    var out = [], totExp = 0;
    rows.forEach(function (r) {
      var p = val(P(r[0]), "EG", y), e = EXPO(r[0]) ? val(EXPO(r[0]), "EG", y) : null;
      if (e) totExp += e;
      out.push([esc(r[1]), p !== null ? fmt(p, 0) : "—", e !== null ? fmt(e, 0) : "—", e !== null && p ? pct(share(e, p), 1) : "—"]);
    });
    return {
      html: tbl([t("المحصول", "Crop"), t("الإنتاج (طن)", "Output (tons)"), t("التصدير (طن)", "Exports (tons)"), t("نسبة التصدير", "Export share")], out) +
        cap(t("كل الأرقام سنة " + y + "، آخر سنة منشورة لمصر. «—» معناها إن المصدر مالهوش رقم في السنة دي، مش صفر.", "All figures are for " + y + ", the last year published for Egypt. A dash means the source has no number for that year, not zero.")),
      f: "export_share(crop) = exports(crop, " + y + ") / production(crop, " + y + ")\nΣ fruit exports shown = " + fmt(totExp, 0) + " tons",
      as: t("نسبة التصدير محسوبة على سنة واحدة، وسنة واحدة مش كافية للحكم على اتجاه. الصادرات بتتأثر بفتح أسواق وإغلاقها.",
            "The export share uses a single year, and one year is not enough to judge a trend. Exports move with markets opening and closing."),
      cn: t("سنة " + y + " كان البرتقال أكبر مصدّر بين الفواكه المعروضة بحصة " + out[0][3] + " من إنتاجه، والعنب " + out[1][3] + "، والموز " + out[2][3] + ". الفرق بيوضح إن الموز محصول سوق محلي في الأساس.",
            "In " + y + " oranges were the biggest exporter among the fruits shown at " + out[0][3] + " of output, grapes at " + out[1][3] + " and bananas at " + out[2][3] + ". The gap shows bananas are mainly a domestic-market crop.")
    };
  },
  ex: {
    what: ["بيقارن إنتاج وتصدير أهم ثلاث فواكه، ويحسب نسبة اللي بيتصدر من كل واحدة.",
           "It compares output and exports of the three main fruits and computes each one's export share."],
    ana: ["زي بستان فيه ثلاثة أنواع: واحد بيتباع بره بسهولة، وواحد للسوق المحلي، والفرق مش في الجودة بس في التخزين والمواصفات.",
          "Like an orchard with three fruits: one travels well, one stays local, and the difference is storage and standards as much as quality."],
    where: ["سلاسل البرتقال والعنب والموز من المصدر، الإنتاج والصادرات، مصر، 2020.",
            "Orange, grape and banana series from the source, production and exports, Egypt, 2020."],
    why: ["الفواكه بتجيب عملة صعبة وبتحتاج عمالة كثيفة، فبتفرق في الاقتصاد الريفي أكتر من الحبوب.",
          "Fruit earns foreign currency and needs intensive labour, so it matters more to the rural economy than grains."]
  }
});

ana({
  sec: "crops",
  t: ["الزيوت: الفجوة بين الإنتاج والاستيراد", "Oils: the gap between output and imports"],
  s: ["إنتاج المحاصيل الزيتية الرئيسية مقابل وارداتها.", "Output of the main oil crops against their imports."],
  inds: [P("1.1.5.1"), IMPO("1.1.5.1"), P("1.1.5.2"), IMPO("1.1.5.2"), P("1.1.5.4")].filter(Boolean),
  run: function () {
    var y = 2020;
    var soy = val(P("1.1.5.1"), "EG", y), soyI = IMPO("1.1.5.1") ? val(IMPO("1.1.5.1"), "EG", y) : null;
    var gnut = val(P("1.1.5.2"), "EG", y), gnutI = IMPO("1.1.5.2") ? val(IMPO("1.1.5.2"), "EG", y) : null;
    var olv = val(P("1.1.5.4"), "EG", y);
    var totP = (soy || 0) + (gnut || 0) + (olv || 0), totI = (soyI || 0) + (gnutI || 0);
    return {
      html: figs([
        [t("إنتاج الزيتية الثلاثة", "Output of the three oil crops"), compact(totP), t("طن", "tons"), y + ""],
        [t("واردات الصويا والفول السوداني", "Soy and groundnut imports"), compact(totI), t("طن", "tons"), y + ""],
        [t("الاستيراد إلى الإنتاج", "Imports to output"), totP ? fmt(totI / totP, 2) : "—", t("مرة", "times"), ""],
        [t("إنتاج الزيتون", "Olive output"), olv !== null ? compact(olv) : "—", t("طن", "tons"), y + ""]
      ]),
      f: "import_to_output = (" + fmt(soyI || 0, 0) + " + " + fmt(gnutI || 0, 0) + ") / (" + fmt(soy || 0, 0) + " + " + fmt(gnut || 0, 0) + " + " + fmt(olv || 0, 0) + ")\n" +
         "               = " + fmt(totI, 0) + " / " + fmt(totP, 0) + " = " + (totP ? (totI / totP).toFixed(2) : "n/a"),
      as: t("المقارنة بالوزن الخام للبذور والزيتون، مش بزيت مستخلص، لأن المصدر ما بينشرش إنتاج الزيت نفسه. الوزن الخام بيقلل من أهمية الاستيراد لأن البذور أعلى تركيزاً في الزيت من الزيتون.",
            "The comparison uses raw seed and olive weight, not extracted oil, because the dataset does not publish oil output. Raw weight understates the import side, since seeds are more oil-dense than olives."),
      cn: t("سنة " + y + " كانت واردات الصويا والفول السوداني " + (totP ? fmt(totI / totP, 2) + " مرة" : "—") + " إنتاج المحاصيل الزيتية الثلاثة مع بعض. ده أكبر فجوة في مجموعة المحاصيل كلها، وبيفسر ليه الزيوت من أكبر بنود الاستيراد.",
            "In " + y + " soy and groundnut imports were " + (totP ? fmt(totI / totP, 2) + " times" : "—") + " the combined output of the three oil crops. That is the widest gap in the whole crop set and explains why oils are among the largest import items.")
    };
  },
  ex: {
    what: ["بيقيس الفجوة بين إنتاج المحاصيل الزيتية في مصر ووارداتها، وهي أكبر فجوة في المحاصيل.",
           "It measures the gap between Egypt's oil-crop output and its imports, the widest gap in the crop set."],
    ana: ["زي مطبخ بيستخدم زيت أكتر بكتير من اللي بيزرعه في حوشه: لازم يشتري الباقي.",
          "Like a kitchen that uses far more oil than it grows in its yard: it has to buy the rest."],
    where: ["سلاسل الصويا والفول السوداني والزيتون من المصدر: الإنتاج والواردات، مصر، 2020.",
            "Soy, groundnut and olive series from the source: production and imports, Egypt, 2020."],
    why: ["الزيوت مرتبطة بسعر الدولار وبالسوق العالمي أكتر من أي محصول تاني، فأي صدمة في الاستيراد بتوصل للمطبخ بسرعة.",
          "Oils are tied to the dollar and world markets more than any other crop, so an import shock reaches the kitchen quickly."]
  }
});

ana({
  sec: "crops",
  t: ["التركيز في المحاصيل: هل مصر بتعتمد على محصول واحد؟", "Crop concentration: does Egypt depend on one crop?"],
  s: ["مؤشر هيرفندال على حصص إنتاج 20 محصولاً سنة 2020.", "A Herfindahl index on the production shares of 20 crops in 2020."],
  inds: CROPS.map(P).filter(Boolean),
  run: function () {
    var y = 2020, arr = [];
    CROPS.forEach(function (com) {
      var c = P(com); var v = c ? val(c, "EG", y) : null;
      if (v !== null && v > 0) arr.push({ com: com, v: v, label: cshort(c) });
    });
    var tot = sum(arr.map(function (a) { return a.v; }));
    if (!arr.length) return { html: note("لا توجد بيانات.") };
    var shares = arr.map(function (a) { return a.v / tot; });
    var h = hhi(shares);
    arr.sort(function (a, b) { return b.v - a.v; });
    var top3 = arr.slice(0, 3);
    return {
      html: figs([
        [t("عدد المحاصيل", "Crops"), String(arr.length), "", ""],
        [t("إجمالي الإنتاج", "Total output"), compact(tot), t("طن", "tons"), y + ""],
        [t("مؤشر التركيز HHI", "Concentration HHI"), fmt(h, 3), t("من 1", "of 1"), ""],
        [t("أكبر ثلاثة", "Top three"), top3.map(function (a) { return a.label; }).join(" · "), "", pct(share(top3.reduce(function (s, a) { return s + a.v; }, 0), tot), 1)]
      ]),
      f: "HHI = Σ share(i)^2  over " + arr.length + " crops\n" +
         "top three shares: " + top3.map(function (a) { return a.label + " " + ((a.v / tot) * 100).toFixed(1) + "%"; }).join(", ") + "\n" +
         "HHI = " + h.toFixed(4),
      as: t("المؤشر محسوب على 20 محصولاً فقط، وهي المحاصيل اللي المصدر بيعرضها. مش كل محصول في مصر. الوزن بالطن الخام، فمحصول مائي زي الطماطم بيتحسب زي القمح.",
            "The index covers only the 20 crops this dataset carries, not every Egyptian crop. Weights are raw tons, so a watery crop such as tomatoes counts the same as wheat."),
      cn: t("مؤشر التركيز " + fmt(h, 3) + " على 20 محصولاً، وأكبر ثلاثة محاصيل بتمثل " + pct(share(top3.reduce(function (s, a) { return s + a.v; }, 0), tot), 1) +
            " من الوزن الخام. القيمة دي بعيدة عن 1، يعني التنويع موجود في الوزن، لكن القمح لوحده ليه وزن سياسي أكبر من وزنه بالطن لأنه بند استيراد رئيسي.",
            "The concentration index is " + fmt(h, 3) + " over 20 crops, and the top three hold " + pct(share(top3.reduce(function (s, a) { return s + a.v; }, 0), tot), 1) +
            " of raw weight. That is far from 1, so weight is diversified, but wheat carries more political weight than its tonnage because it is the main import item.")
    };
  },
  ex: {
    what: ["مؤشر رقمي بيقول هل إنتاج المحاصيل متوزع على محاصيل كتير ولا متركز في واحد أو اتنين.",
           "A numeric index saying whether crop output is spread across many crops or concentrated in one or two."],
    ana: ["زي ما تشوف سلة فاكهة: لو كلها نوع واحد، هي مركزة. لو فيها عشرة أنواع، هي متنوعة، والمؤشر بيحول ده لرقم.",
          "Like looking at a fruit basket: all one kind is concentrated, ten kinds is diversified, and the index turns that into a number."],
    where: ["حصص إنتاج 20 محصولاً من المصدر، مصر، 2020.", "Production shares of 20 crops from the source, Egypt, 2020."],
    why: ["التنويع بيمثل تأمين ضد فشل محصول واحد، لكنه مش معناه أمان غذائي: بلد ممكن يكون متنوع في الوزن ومعتمد في القمح.",
          "Diversification insures against one crop failing, but it is not food security: a country can be diverse in tonnage and still dependent for wheat."]
  }
});

ana({
  sec: "crops",
  t: ["الفاقد بعد الحصاد: كم طن بيضيع قبل الاستخدام؟", "Post-harvest losses: how many tons are lost before use?"],
  s: ["نسبة الفاقد إلى الإنتاج لخمسة محاصيل رئيسية سنة 2020.", "Losses as a share of output for five main crops in 2020."],
  inds: ["1.1.1.1", "1.1.1.2", "1.1.1.5", "1.1.6.1", "1.1.7.1"].map(LOSS).filter(Boolean),
  run: function () {
    var y = 2020, list = ["1.1.1.1", "1.1.1.2", "1.1.1.5", "1.1.6.1", "1.1.7.1"], rows = [], totL = 0, totP = 0;
    list.forEach(function (com) {
      var lc = LOSS(com), pc = P(com);
      var l = lc ? val(lc, "EG", y) : null, p = pc ? val(pc, "EG", y) : null;
      if (l === null || p === null) return;
      totL += l; totP += p;
      rows.push([esc(cshort(pc)), fmt(p, 0), fmt(l, 0), pct(share(l, p), 2)]);
    });
    if (!rows.length) return { html: note("لا توجد بيانات.") };
    return {
      html: tbl([t("المحصول", "Crop"), t("الإنتاج (طن)", "Output (tons)"), t("الفاقد (طن)", "Losses (tons)"), t("نسبة الفاقد", "Loss share")], rows) +
        figs([[t("إجمالي الفاقد", "Total losses"), compact(totL), t("طن", "tons"), y + ""],
              [t("إجمالي الإنتاج", "Total output"), compact(totP), t("طن", "tons"), y + ""],
              [t("نسبة الفاقد الكلية", "Overall loss share"), pct(share(totL, totP), 2), "%", ""]]),
      f: "loss_share(crop) = losses(crop, " + y + ") / production(crop, " + y + ")\n" +
         "overall = " + fmt(totL, 0) + " / " + fmt(totP, 0) + " = " + ((totL / totP) * 100).toFixed(2) + "%",
      as: t("أرقام الفاقد تقديرات من موازين الأغذية في المصدر، مش قياسات ميدانية لكل شونة أو سوق. وبتشمل النقل والتخزين والتلف مع بعض.",
            "Loss figures are estimates from the source's food balances, not field measurements at each store or market, and they lump transport, storage and spoilage together."),
      cn: t("الفاقد في المحاصيل الخمسة سنة " + y + " " + compact(totL) + " طن، أي " + pct(share(totL, totP), 2) + " من إنتاجها. لو اتنصّف الفاقد، كان هيضيف " + compact(totL / 2) + " طن للسوق من غير فدان جديد.",
            "Losses across the five crops in " + y + " were " + compact(totL) + " tons, " + pct(share(totL, totP), 2) + " of their output. Halving that loss would add " + compact(totL / 2) + " tons to the market without a new field.")
    };
  },
  ex: {
    what: ["بيقيس الكمية اللي بتضيع بين الحصاد والاستخدام كنسبة من المحصول، لكل محصول على حدة ومجموعهم.",
           "It measures the quantity lost between harvest and use as a share of the crop, per crop and in total."],
    ana: ["زي مية بتتسرب من ماسورة قبل الحنفية: المحصول موجود، لكن اللي بيوصل أقل.",
          "Like water leaking from a pipe before the tap: the crop exists, but less of it arrives."],
    where: ["سلاسل الفاقد والإنتاج من المصدر، مصر، 2020.", "Loss and production series from the source, Egypt, 2020."],
    why: ["تقليل الفاقد أرخص من زيادة الإنتاج، لأنه مش محتاج أرض ولا مياه ولا تقاوى، فبيدي غذاء إضافي بتكلفة أقل.",
          "Cutting losses is cheaper than raising output because it needs no land, water or seed, so it adds food at lower cost."]
  }
});

ana({
  sec: "crops",
  t: ["التقاوي: كم طن تقاوى لكل طن محصول؟", "Seed: how many tons of seed per ton of crop?"],
  s: ["نسبة التقاوي إلى الإنتاج لأربعة محاصيل، كمؤشر على كثافة المدخلات.", "Seed as a share of output for four crops, as an input-intensity measure."],
  inds: ["1.1.1.1", "1.1.1.2", "1.1.1.5", "1.1.4.1"].map(SEED).filter(Boolean),
  run: function () {
    var y = 2020, list = ["1.1.1.1", "1.1.1.2", "1.1.1.5", "1.1.4.1"], rows = [];
    list.forEach(function (com) {
      var sc = SEED(com), pc = P(com);
      var s = sc ? val(sc, "EG", y) : null, p = pc ? val(pc, "EG", y) : null;
      if (s === null || p === null) return;
      rows.push([esc(cshort(pc)), fmt(s, 0), fmt(p, 0), pct(share(s, p), 2)]);
    });
    if (!rows.length) return { html: note("لا توجد بيانات.") };
    return {
      html: tbl([t("المحصول", "Crop"), t("تقاوي (طن)", "Seed (tons)"), t("إنتاج (طن)", "Output (tons)"), t("نسبة التقاوي", "Seed share")], rows) +
        cap(t("نسبة التقاوي بتختلف بطبيعة المحصول: الحبوب بتستخدم تقاوى قليلة نسبياً، والمحاصيل اللي بتتزرع بالعقل أو الدرنات بتستخدم أكتر.")),
      f: "seed_share(crop) = seed(crop, " + y + ") / production(crop, " + y + ")",
      as: t("المصدر ما بيفرّقش بين تقاوى محلية ومستوردة، فالرقم بيقول الكمية الكلية بس. سنة واحدة مش كافية للحكم على اتجاه.",
            "The source does not separate local from imported seed, so the figure is total quantity only. One year is not enough to judge a trend."),
      cn: t("نسب التقاوي في المحاصيل المعروضة صغيرة مقارنة بالإنتاج، وأكبرها " + rows[rows.length - 1][0] + " بـ" + rows[rows.length - 1][3] +
            ". الرقم مفيد لمقارنة كثافة المدخلات بين المحاصيل، مش لتقدير التكلفة، لأن السعر مش موجود في المصدر.",
            "Seed shares are small against output in the crops shown, the largest being " + rows[rows.length - 1][0] + " at " + rows[rows.length - 1][3] +
            ". The figure is useful for comparing input intensity between crops, not for costing, because the source carries no prices.")
    };
  },
  ex: {
    what: ["بيقيس كمية التقاوي المستخدمة كنسبة من المحصول الناتج، وهو مؤشر بسيط على كثافة المدخلات.",
           "It measures the seed used as a share of the crop produced, a simple input-intensity indicator."],
    ana: ["زي ما تحسب كام كيلو تقاوى اتحط عشان تطلع طن محصول: النسبة بتقول إيه حجم البداية مقابل النهاية.",
          "Like computing kilos of seed per ton of harvest: the ratio says how big the start is against the end."],
    where: ["سلاسل التقاوي والإنتاج من المصدر، مصر، 2020.", "Seed and production series from the source, Egypt, 2020."],
    why: ["التقاوي هي أول مدخل وأول ما يتأثر بأي نقص في الاستيراد أو تغير في الأصناف، فالرقم بيتابع الاعتماد على مصدر التقاوي.",
          "Seed is the first input and the first to suffer from import shortages or variety changes, so the figure tracks dependence on seed supply."]
  }
});
