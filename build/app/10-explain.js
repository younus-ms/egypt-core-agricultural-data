/* ============================================================================
   Part 2: plain explanations. Every screen, chart, table, control and series
   carries one, collapsed by default.
   ========================================================================== */
var EX = {
 "screen:overview": {
  what: ["الصفحة دي بتعرض آخر رقم نشره بنك التنمية الأفريقي لمحاصيل وقطاعات مختارة في مصر، كل رقم باسمه وسنته، وتحته جدول بيقول كل سلعة عندها كام سلسلة ومن أي سنة لأي سنة وكام سنة ناقصة.",
         "This screen shows the latest number the African Development Bank published for selected crops and sectors in Egypt, each with its name and year, followed by a table saying how many series each commodity has, which years they cover and how many years are missing."],
  ana: ["زي لوحة في جمعية زراعية: كل خانة فيها محصول ورقمه، وتحتها مكتوب مين حسب الرقم وامتى. مش رقم واحد مبهم في نص الصفحة.",
        "Like the board in a farmers' cooperative: every box holds a crop and its number, with who counted it and when written underneath. Not one mysterious number in the middle of the page."],
  where: ["كل الأرقام من بوابة البنية التحتية للمعلومات الأفريقية التابعة لبنك التنمية الأفريقي، ومكتوب تحت كل كارت كود السلسلة والسنة. تاريخ السحب مكتوب في صفحة المصادر والمنهج.",
          "Every number comes from the African Development Bank's Africa Information Highway portal, and each card names the series code and the year. The download date is on the sources screen."],
  why: ["عشان تاخد صورة سريعة عن الزراعة المصرية في نص دقيقة، وفي نفس الوقت تقدر تتأكد من أي رقم بنفسك في صفحة المصادر.",
        "So you get a quick picture of Egyptian agriculture in half a minute while still being able to check any number yourself on the sources screen."]
 },
 "screen:series": {
  what: ["الصفحة دي بتعرض السلسلة اللي تختارها سنة بسنة، لأي مجموعة من الدول التسعة تحددها. الرسم بيوضح الشكل، والجدول بيعرض كل سنة برقمها.",
         "This screen shows the series you pick year by year, for any set of the nine countries you choose. The chart shows the shape; the table shows every year with its number."],
  ana: ["زي كشف حساب: الرسم بيوريك الاتجاه، والجدول بيوريك كل حركة بتاريخها. الاتنين من نفس البيانات.",
        "Like a bank statement: the chart shows the trend, the table shows every entry with its date. Both come from the same data."],
  where: ["من اللقطة المخزّنة جوه الملف، ومفيش أي طلب شبكة وقت التشغيل. كل سلسلة اسمها كودها في صفحة المصادر.",
          "From the snapshot stored inside this file; there is no network request at run time. Every series carries its code on the sources screen."],
  why: ["عشان تفرق بين اتجاه حقيقي وتقلب سنة واحدة. الاتجاه بيبان في السنين المتتالية، والسنة الواحدة لوحدها مش دليل.",
        "So you can tell a real trend from a one-year swing. A trend shows across consecutive years; a single year is not evidence on its own."]
 },
 "screen:compare": {
  what: ["الصفحة دي بتعرض نفس السلسلة في الدول التسعة، كل دولة بآخر سنة عندها، وسنة كل رقم مكتوبة جنبه.",
         "This screen shows the same series across the nine countries, each at its own latest year, with every number's year written next to it."],
  ana: ["زي ما تحط مساطر جنب بعض: كل مسطرة ممكن تكون مقاسة في يوم مختلف، والمهم إنك عارف تاريخ كل قياس.",
        "Like lining up rulers side by side: each may have been measured on a different day, and what matters is that you know each measurement's date."],
  where: ["نفس اللقطة المخزّنة. آخر سنة متاحة بتختلف من دولة لدولة، والجدول بيقول آخر سنة لكل دولة وكام سنة متاحة.",
          "The same stored snapshot. The latest available year differs by country, and the table gives each country's latest year and how many years it has."],
  why: ["عشان تعرف موقع مصر بالنسبة لجيرانها وأقرانها في القارة، من غير ما تخلط سنين مختلفة كأنها سنة واحدة.",
        "So you can place Egypt against its neighbours and African peers without mixing different years as if they were one."]
 },
 "screen:simulate": {
  what: ["الصفحة دي بتاخد آخر رقم مقاس في سلسلة، وتضيف عليه معدل نمو تختاره أنت، وتعرض الناتج سنة بسنة لحد الأفق اللي تحدده.",
         "This screen takes the last measured value in a series, applies a growth rate you choose, and shows the result year by year up to the horizon you set."],
  ana: ["زي حاسبة فايدة: بتدخل المبلغ والمعدل والسنين، وهي بتحسب. الحاسبة مش بتقول إن الفايدة دي هتحصل فعلاً.",
        "Like an interest calculator: you enter the amount, the rate and the years, and it computes. The calculator does not claim that rate will actually happen."],
  where: ["نقطة البداية رقم منشور من المصدر؛ كل اللي بعدها حساب البرنامج. المعادلة مطبوعة تحت الرسم بالأرقام الحقيقية.",
          "The starting point is a published number; everything after it is the app's arithmetic. The formula is printed under the chart with the real numbers."],
  why: ["عشان تشوف حساسية النتيجة للمعدل: لو المعدل 2% بدل 5%، الفرق بعد عشر سنين بيبقى كبير. ده بيساعدك تفكر في السيناريوهات، مش في التنبؤ.",
        "So you can see how sensitive the result is to the rate: 2% instead of 5% makes a large difference after ten years. It helps you think in scenarios, not forecasts."]
 },
 "screen:analyses": {
  what: ["الصفحة دي فيها تحليلات مرقّمة، كل واحد بيحسب أرقامه من اللقطة المخزّنة، وبيعرض المعادلة بالأرقام، والافتراض، والخلاصة المكتوبة.",
         "This screen holds numbered analyses. Each one computes its figures from the stored snapshot and shows the formula with real numbers, the assumption and a written conclusion."],
  ana: ["زي مسألة رياضة في الكراسة: السؤال، والخطوات، والنتيجة. لو الخطوات صح، النتيجة تتبعها، ولو فيه افتراض، هو مكتوب.",
        "Like a worked maths problem in an exercise book: the question, the steps, the answer. If the steps are right the answer follows, and any assumption is written down."],
  where: ["كل رقم في أي تحليل محسوب وقت العرض من نفس اللقطة اللي في الملف. مفيش رقم مكتوب بالإيد في نص التحليل.",
          "Every figure in every analysis is computed at render time from the same snapshot inside the file. No number is typed in by hand."],
  why: ["عشان كل جملة تقدر تراجعها: لو المعادلة ظاهرة والأرقام ظاهرة، تقدر تعيد الحساب بنفسك أو تطلب تعديله.",
        "So every sentence can be checked: with the formula and the numbers visible, you can redo the arithmetic yourself or ask for it to be corrected."]
 },
 "screen:sources": {
  what: ["الصفحة دي بتقول مين نشر البيانات، بإي ترخيص، إزاي اتسحبت، وإيه اللي البيانات دي مش بتقوله.",
         "This screen says who published the data, under what licence, how it was downloaded, and what the data do not say."],
  ana: ["زي ورقة المصادر في آخر بحث: من غيرها، أي رقم في البحث بيبقى بلا أصل.",
        "Like the sources page at the end of a research paper: without it, every number in the paper has no origin."],
  where: ["الناشر والترخيص والتواريخ مأخوذين من بيانات التعريف اللي البوابة نفسها بتنشرها، ومسجّلين في ملف البيانات جوه البرنامج.",
          "Publisher, licence and dates come from the metadata the portal itself publishes, recorded in the data file inside the app."],
  why: ["عشان تعرف حدود الاستخدام قبل ما تبني على الأرقام: الترخيص غير تجاري، والبيانات مش تغطية كاملة، وفيه دول مش موجودة في المصدر.",
        "So you know the limits before building on the numbers: the licence is non-commercial, the data are not complete coverage, and some countries are not in the source at all."]
 },
 "chart:overview": {
  what: ["رسم خطي لمحاصيل مصر الرئيسية من 2000 لآخر سنة منشورة. كل خط محصول، والنقط هي السنوات اللي فيها رقم منشور فقط.",
         "A line chart of Egypt's main crops from 2000 to the last published year. Each line is one crop, and the dots are only the years with a published number."],
  ana: ["زي رسم بياني على ورقة كرتون في مخزن: بيبان فيه اتجاه الموسم، ومش بيقول السبب.",
        "Like a pencil chart on cardboard in a warehouse: it shows the season's direction, not the reason."],
  where: ["سلاسل الإنتاج على المساحة المحصودة من بوابة البنية التحتية للمعلومات الأفريقية، لمصر، 2000 إلى آخر سنة.",
          "Production-on-harvested-area series from the Africa Information Highway portal, Egypt, 2000 to the latest year."],
  why: ["عشان تشوف إذا كان النمو جه من مساحة أكبر ولا من إنتاجية أعلى، وده الفرق بين توسع أفقي وتوسع رأسي.",
        "So you can see whether growth came from more land or from higher productivity, which is the difference between expanding outward and intensifying."]
 },
 "chart:series": {
  what: ["رسم خطي لسلسلة واحدة في الدول المختارة. الخط بيقف عند السنة الناقصة ويكمل بعدها، ومش بيوصل بين سنتين بينهم فراغ.",
         "A line chart of one series across the chosen countries. The line stops at a missing year and resumes after it; it never draws across a gap."],
  ana: ["زي خيط على خريطة: لو فيه جزء مفقود، الخيط بيقف، مش بيعدّي عليه.",
        "Like a thread on a map: where a piece is missing the thread stops instead of running over it."],
  where: ["اللقطة المخزّنة، سنة بسنة. أي فراغ في الرسم هو سنة مالهاش رقم منشور.",
          "The stored snapshot, year by year. Any gap in the chart is a year with no published number."],
  why: ["عشان ماتقراش فراغ كأنه صفر، ولا خط مستقيم كأنه قياس. الفراغ معناه «مش معروف»، مش «صفر».",
        "So you do not read a gap as zero or a straight line as a measurement. A gap means unknown, not zero."]
 },
 "chart:compare": {
  what: ["أعمدة أفقية لنفس السلسلة في الدول التسعة، كل عمود بآخر سنة عند الدولة، والمحور بيبدأ من صفر.",
         "Horizontal bars for the same series across the nine countries, each bar at that country's latest year, with the axis starting at zero."],
  ana: ["زي ما تقارن أطوال أطفال في فصل: كل طفل اتقاس في عيد ميلاده، والطول نفسه هو المقارنة، والتاريخ مكتوب.",
        "Like comparing children's heights in a class: each was measured on their birthday, the height is the comparison, and the date is written down."],
  where: ["اللقطة المخزّنة. سنة كل عمود مطبوعة جنبه، والجدول بيقول آخر سنة لكل دولة.",
          "The stored snapshot. Each bar's year is printed next to it, and the table gives each country's latest year."],
  why: ["عشان المقارنة تبقى عادلة بصرياً: محور من صفر بيمنع المبالغة، وسنة مكتوبة بتمنع الخلط.",
        "So the comparison is visually fair: an axis from zero prevents exaggeration, and a written year prevents mixing."]
 },
 "chart:sim": {
  what: ["الخط المتصل بيانات منشورة، والخط المتقطع حساب من المعدل اللي في الخانة. النقطتين مش من نفس النوع.",
         "The solid line is published data and the dashed line is arithmetic from the rate in the box. The two are not the same kind of number."],
  ana: ["زي ما ترسم طريق مسافة على الخريطة بقلم رصاص: الطريق اللي اتمشى متصل، واللي متوقع متقطع.",
        "Like drawing a route on a map in pencil: the road already travelled is solid, the planned one is dashed."],
  where: ["البيانات المنشورة من المصدر؛ الإسقاط من معادلة البرنامج ومعدل اختيارك.",
          "Published data from the source; the projection from the app's formula and the rate you choose."],
  why: ["عشان ماتخلطش رقم اتقاس برقم اتحسب. الفرق بينهم هو الفرق بين «كان كده» و«لو فضل كده».",
        "So you do not mix a measured number with a computed one. The difference is the difference between what was and what would be if it continued."]
 },
 "table:coverage": {
  what: ["جدول بيقول لكل سلعة: كام سلسلة، وأول وآخر سنة، وكام قيمة، وكام سنة ناقصة بينهم.",
         "A table saying, for each commodity, how many series it has, its first and last year, how many values, and how many years are missing in between."],
  ana: ["زي فاتورة مخزن: بتقول إيه اللي موجود وإيه اللي ناقص، قبل ما تبدأ تشتغل.",
        "Like a warehouse inventory: it says what is present and what is missing before you start work."],
  where: ["محسوب من اللقطة المخزّنة، وكل الأرقام قابلة للتنزيل من نفس الصفحة.",
          "Computed from the stored snapshot, and every number can be downloaded from the same screen."],
  why: ["عشان تعرف على أي أساس تبني تحليلك: سلعة عندها 3 سلاسل مش زي سلعة عندها 11.",
        "So you know what your analysis rests on: a commodity with 3 series is not the same as one with 11."]
 },
 "table:series": {
  what: ["نفس أرقام الرسم في جدول، سنة في كل صف، وكل دولة في عمود، والفراغ مكتوب «—».",
         "The same numbers as the chart in a table, one year per row, one country per column, with a gap written as a dash."],
  ana: ["زي دفتر الحضور: كل يوم في سطر، وكل طالب في عمود، والغياب مسجل مش مسكوت عنه.",
        "Like an attendance register: each day is a row, each student a column, and an absence is recorded, not skipped."],
  where: ["اللقطة المخزّنة كما هي، من غير أي ملء أو تقدير.",
          "The stored snapshot exactly as it is, with no filling or estimation."],
  why: ["عشان تنسخ الرقم اللي محتاجه بدقة، وتعرف السنة اللي مالهاش رقم بدل ما تفترضها.",
        "So you can copy the exact number you need and see which year has no number instead of assuming one."]
 },
 "table:compare": {
  what: ["جدول بآخر قيمة لكل دولة وسنتها وعدد سنواتها المتاحة والفرق عن الأعلى والأقل.",
         "A table with each country's latest value and its year, how many years it has, and the gap to the highest and the lowest."],
  ana: ["زي ترتيب متسابقين في سباق جري كل واحد بدأ في وقت مختلف: الترتيب مفيد، بس لازم تعرف وقت كل واحد.",
        "Like ranking runners who started at different times: the order is useful, but you need to know each start time."],
  where: ["محسوب من القيم المعروضة في نفس الجدول، مش من سنة موحدة.",
          "Computed from the values shown in the same table, not from one common year."],
  why: ["عشان تشوف حجم الفرق مش الترتيب بس: الترتيب بيقول مين الأول، والفرق بيقول بكام.",
        "So you see the size of the gap, not only the order: the order says who leads, the gap says by how much."]
 },
 "ctl:series": {
  what: ["اختيار السلسلة بيحدد السلعة والمؤشر اللي بتشوفه. القائمة مجمّعة حسب أبواب المصدر: حبوب، جذور، سكر، بقول، زيوت، خضروات، فواكه، حيواني، مصايد، مدخلات، اجتماعي، أرض.",
         "The series choice sets the commodity and indicator you are looking at. The list is grouped by the source's own sections: cereals, roots, sugar, pulses, oils, vegetables, fruits, livestock, fisheries, inputs, socio-economic, land."],
  ana: ["زي فهرس كتاب: بتختار الباب الأول وبعدين الصفحة، مش بتدور في كل صفحة.",
        "Like a book's index: you pick the chapter and then the page instead of scanning every page."],
  where: ["أسماء السلع والمؤشرات منقولة من المصدر كما هي، والترجمة العربية من هذا البرنامج.",
          "Commodity and indicator names are copied from the source; the Arabic is this app's translation."],
  why: ["عشان توصل للسلسلة الصح بسرعة، وتشوف إن فيه سلع ليها 10 مؤشرات وسلع ليها مؤشر واحد بس.",
        "So you reach the right series quickly and see that some commodities carry ten indicators while others carry one."]
 },
 "ctl:countries": {
  what: ["أزرار الدول بتحدد مين يظهر في الرسم والجدول. مصر دايماً موجودة، والدول التانية بتتضاف أو تتشال.",
         "The country buttons decide who appears in the chart and table. Egypt is always present; the others can be added or removed."],
  ana: ["زي ما تختار مين يقعد على الطرابيزة: القرار بتاعك، والقاعدة إن مصر قعدت.",
        "Like choosing who sits at the table: your call, with Egypt always seated."],
  where: ["الدول المتاحة هي اللي المصدر بيغطيها فعلاً ولها بيانات كافية في اللقطة.",
          "The available countries are the ones the source actually covers with enough data in this snapshot."],
  why: ["عشان المقارنة تبقى مقصودة: كل دولة بتضيفها بتزوّد خط في الرسم، وأكتر من خمس خطوط بيصعّب القراءة.",
        "So the comparison is deliberate: every country you add is another line, and more than five lines gets hard to read."]
 },
 "ctl:export": {
  what: ["زرار التنزيل بيحفظ الأرقام اللي على الشاشة في ملف CSV يفتح في إكسل، بترميز UTF-8 عشان العربي يبان صح.",
         "The download button saves the numbers on screen as a CSV file that opens in Excel, encoded UTF-8 so Arabic displays correctly."],
  ana: ["زي ما تصوّر الصفحة بدل ما تنسخها بالإيد: نفس المحتوى، من غير أخطاء نقل.",
        "Like photographing a page instead of copying it by hand: same content, no transcription errors."],
  where: ["الملف بيتولد من نفس اللقطة اللي على الشاشة، ومفيش أي اتصال بالشبكة.",
          "The file is generated from the same snapshot shown on screen, with no network connection."],
  why: ["عشان تقدر تشتغل على الأرقام في برنامجك، وتعيد أي حساب بنفسك.",
        "So you can work with the numbers in your own program and redo any calculation yourself."]
 },
 "method:formula": {
  what: ["المعادلة المكتوبة هي نفسها اللي البرنامج بينفذها، مكتوبة بالأرقام الحقيقية بدل الرموز.",
         "The written formula is the one the app executes, written with the real numbers instead of symbols."],
  ana: ["زي وصفة مكتوبة بالمقادير: تقدر تنفذها في مطبخك وتشوف نفس النتيجة.",
        "Like a recipe written with the quantities: you can follow it in your own kitchen and get the same result."],
  where: ["المعادلة في كود البرنامج، وبتشتغل على الأرقام المخزّنة فقط.",
          "The formula lives in the app's code and operates only on the stored numbers."],
  why: ["عشان ماتكونش مضطر تثق في رقم من غير ما تعرف إزاي اتولد.",
        "So you never have to trust a number without knowing how it was produced."]
 },
 "method:source": {
  what: ["المصدر هو مجموعة «الحد الأدنى من البيانات الزراعية الأساسية» اللي بينشرها بنك التنمية الأفريقي على بوابة البنية التحتية للمعلومات الأفريقية.",
         "The source is the Minimum Set of Core Agricultural Data published by the African Development Bank on the Africa Information Highway portal."],
  ana: ["زي ما تاخد كتالوج من المصنع نفسه بدل ما تاخده من محل: الأصل أوضح من الفرع.",
        "Like taking a catalogue from the factory rather than a shop: the original is clearer than a copy."],
  where: ["البوابة نفسها، عبر واجهتها البرمجية العامة، بتاريخ مكتوب في نفس الصفحة.",
          "The portal itself, through its public API, on the date written on the same screen."],
  why: ["عشان الأصل يبقى معروف: مين نشره، وإمتى، وبإي ترخيص، وإيه اللي مش موجود فيه.",
        "So the origin is known: who published it, when, under what licence, and what it does not contain."]
 },
 "method:limits": {
  what: ["قائمة بالحدود اللي لازم تعرفها قبل ما تبني على الأرقام: تغطية ناقصة، ودول مش موجودة، وسنوات مقطوعة، ومؤشرات مش منشورة.",
         "A list of the limits you should know before building on the numbers: incomplete coverage, absent countries, cut-off years, and indicators that are not published."],
  ana: ["زي ما تقرا التحذيرات على علبة دوا قبل ما تاخده: مش بتلغيه، بتخليك تستخدمه صح.",
        "Like reading the warnings on a medicine box before taking it: they do not cancel it, they make it safe to use."],
  where: ["مقاسة من اللقطة نفسها: أي سنة أو سلسلة ناقصة ظاهرة في جدول التغطية.",
          "Measured from the snapshot itself: every missing year or series shows in the coverage table."],
  why: ["عشان ماتبنيش قرار على رقم فاكره كامل وهو مش كامل.",
        "So you do not base a decision on a number you assume is complete when it is not."]
 }
};

/* ---------- what each indicator type measures ---------- */
var INDEX = {};
function IX(id, o) { INDEX[id] = o; }

IX["100"] = {
 what: ["إجمالي وزن المحصول اللي اتلم من المساحة المحصودة في السنة، بالطن. ده الرقم اللي بيتقال عليه «الإنتاج» في المحاصيل.",
        "The total weight of the crop actually gathered from the harvested area that year, in tons. This is the number called \"production\" for crops."],
 ana: ["زي وزن الشوالات اللي خرجت من الغيط بعد الحصاد، مش وزن الزرع وهو واقف.",
       "Like weighing the sacks that left the field after harvest, not the standing crop."],
 where: ["من بيانات الحصاد السنوية اللي تجمعها الدول وترفعها للبوابة. القيمة مسجلة كما هي، من غير أي تعديل.",
         "From the annual harvest figures countries compile and submit to the portal. The value is stored exactly as published, with no adjustment."],
 why: ["هو أساس كل حساب تاني: نصيب الفرد، والاكتفاء الذاتي، والواردات المطلوبة.",
       "It is the base for every other calculation: per-person share, self-sufficiency and how much import is needed."]
};
IX["99"] = {
 what: ["إنتاج السلعة في السنة بالطن. في الثروة الحيوانية والمصايد هو اللحم أو اللبن أو البيض أو السمك المنتج، مش وزن الحيوان نفسه.",
        "The year's output of the item in tons. For livestock and fisheries it is the meat, milk, eggs or fish produced, not the weight of the animal itself."],
 ana: ["زي ما توزن اللبن اللي في التنك، مش البقرة اللي في الزريبة.",
       "Like weighing the milk in the churn, not the cow in the barn."],
 where: ["بيانات الإنتاج السنوية من المصدر، مسجلة كما هي.",
         "Annual production figures from the source, stored as published."],
 why: ["بيقيس الإنتاج الغذائي الفعلي، وهو اللي بيدخل السوق والبيت.",
       "It measures actual food output, the part that reaches markets and homes."]
};
IX["137"] = {
 what: ["المساحة اللي اتزرعت بالمحصول في السنة، بالهكتار، سواء حصّلها أو لا. المساحة المزروعة بتحسب الأرض اللي اتزرعت ولو اتلفت.",
        "The area sown with the crop that year in hectares, whether or not it was harvested. Sown area counts land that was planted even if the crop failed."],
 ana: ["زي ما تعد الحقول اللي اتحرثت واتزرعت، مش اللي اتلم منها بس.",
       "Like counting the fields that were ploughed and sown, not only those that were harvested."],
 where: ["بيانات المساحات السنوية من المصدر. نفس المحصول ممكن يتزرع أكتر من مرة في السنة على نفس الأرض، فالمجموع ممكن يعدّي مساحة الأرض الزراعية.",
         "Annual area figures from the source. The same crop can be grown more than once a year on the same land, so totals can exceed the agricultural land area."],
 why: ["بيقول إذا كان النمو جاي من توسع في الأرض ولا من تكثيف. الفرق مهم لأي سياسة مياه أو أرض.",
       "It says whether growth came from more land or from intensification. That difference matters for any water or land policy."]
};
IX["139"] = {
 what: ["المساحة اللي اتلم منها المحصول فعلاً في السنة، بالهكتار. أقل من المساحة المزروعة لو جزء من الزرع اتلف أو مات.",
        "The area actually harvested that year in hectares. It is lower than the sown area when part of the crop was lost or failed."],
 ana: ["زي الفرق بين عدد الكراسي المحجوزة وعدد اللي حضروا فعلاً.",
       "Like the difference between seats booked and people who actually turned up."],
 where: ["بيانات المساحات السنوية من المصدر.",
         "Annual area figures from the source."],
 why: ["الفرق بين المزروع والمحصود مؤشر على الخسارة في الغيط، ولو كبر سنين متتالية بيقول إن فيه مشكلة متكررة.",
       "The gap between sown and harvested is a field-loss signal; if it widens for several years it points to a recurring problem."]
};
IX["110"] = {
 what: ["الإنتاجية: كيلوجرام لكل هكتار محصود في السنة. بتحسب الإنتاج مقسوماً على المساحة المحصودة.",
        "Yield: kilograms per harvested hectare in the year, computed as production divided by harvested area."],
 ana: ["زي ما تحسب كام كيلو طلع من كل فدان، عشان تقارن أرض بأرض من غير ما يفرقك الحجم.",
       "Like computing kilos per feddan so you can compare one field with another regardless of size."],
 where: ["المصدر بينشر المؤشر ده لعدد قليل من المحاصيل فقط. لما مايكونش منشور، البرنامج بيحسبه بنفسه من الإنتاج والمساحة المحصودة، وبيقول إنه محسوب.",
         "The source publishes this indicator for only a few crops. Where it is not published, the app computes it from production and harvested area and says so."],
 why: ["أهم مؤشر للكفاءة: بيقول إذا كان زيادة الإنتاج جاية من أرض أكتر ولا من شغل أحسن على نفس الأرض.",
       "The key efficiency indicator: it says whether extra output came from extra land or from better work on the same land."]
};
IX["114"] = {
 what: ["كمية التقاوي المستخدمة في الزراعة بالطن في السنة.",
        "The quantity of seed used for planting, in tons, in the year."],
 ana: ["زي ما تحسب كام كيلو تقاوى اتحط في الأرض قبل ما تحسب المحصول.",
       "Like counting the kilos of seed put into the ground before counting the harvest."],
 where: ["بيانات المدخلات السنوية من المصدر.",
         "Annual input figures from the source."],
 why: ["التقاوي جزء من التكلفة ومن الأمن الغذائي: لو الاعتماد على تقاوى مستوردة كبير، ده خطر في أي أزمة.",
       "Seed is both a cost and a food-security question: heavy dependence on imported seed is a risk in any crisis."]
};
IX["135"] = {
 what: ["المساحة المروية بالمحصول في السنة، بالهكتار. في مصر معظم الزراعة مروية، فالرقم قريب من المساحة المزروعة.",
        "The irrigated area under the crop that year in hectares. Most Egyptian farming is irrigated, so the figure is close to the sown area."],
 ana: ["زي ما تفصل الحقول اللي وصلها ماسورة من اللي استنت على المطر.",
       "Like separating fields reached by a pipe from those waiting for rain."],
 where: ["بيانات المساحات السنوية من المصدر.",
         "Annual area figures from the source."],
 why: ["في بلد بيستهلك معظم مياهه في الزراعة، مساحة كل محصول بتقول حاجة عن استهلاك المياه.",
       "In a country using most of its water in farming, each crop's area says something about water demand."]
};
IX["43"] = {
 what: ["الكمية المستوردة من السلعة في السنة، بالطن. الواردات بتقيس الكمية اللي دخلت البلد، مش قيمتها بالفلوس.",
        "The quantity of the item imported in the year, in tons. Imports measure volume entering the country, not its money value."],
 ana: ["زي ما تحسب كام شيكارة دقيق دخلت المخبز من بره، مش كام دفعت فيها.",
       "Like counting the flour sacks brought into the bakery from outside, not what was paid for them."],
 where: ["بيانات التجارة السنوية من المصدر، بالكمية فقط. المصدر ما بينشرش قيمة الواردات بالدولار في هذه المجموعة.",
         "Annual trade figures from the source, volume only. This dataset does not publish import value in dollars."],
 why: ["الواردات هي الفجوة بين اللي بتنتجه واللي بتستهلكه. لو كبرت سنين متتالية، معناها إن الإنتاج مش ماشي مع الاستهلاك.",
       "Imports are the gap between what is produced and what is consumed. If they keep growing, production is not keeping up with consumption."]
};
IX["33"] = {
 what: ["الكمية المصدَّرة من السلعة في السنة، بالطن.",
        "The quantity of the item exported in the year, in tons."],
 ana: ["زي ما تحسب كام كرتونة خرجت من المخزن للبيع بره.",
       "Like counting the boxes that left the warehouse for sale outside."],
 where: ["بيانات التجارة السنوية من المصدر، بالكمية فقط.",
         "Annual trade figures from the source, volume only."],
 why: ["التصدير بيقول إن البلد عندها فائض في السلعة دي، أو إنها بتصدر خام وتستورد مصنّع.",
       "Exports say the country has a surplus of that item, or that it ships raw and imports processed."]
};
IX["9"] = {
 what: ["الكمية المستخدمة للأكل من السلعة في السنة، بالطن. ده استهلاك غذائي، مش إجمالي الاستخدام اللي بيشمل التقاوي والأعلاف والفاقد.",
        "The quantity used as food from the item in the year, in tons. This is food use, not total use, which also includes seed, feed and losses."],
 ana: ["زي ما تحسب اللي دخل المطبخ، مش اللي دخل المخزن كله.",
       "Like counting what went into the kitchen, not everything that entered the store."],
 where: ["من موازين الأغذية السنوية في المصدر، وهي تقديرات مبنية على الإنتاج والتجارة والمخزون.",
         "From the annual food balances in the source, which are estimates built from production, trade and stocks."],
 why: ["بيقول حجم الاحتياج الغذائي الفعلي، وده اللي بيتقارن بيه الإنتاج عشان تعرف الفجوة.",
       "It gives the actual food requirement, which is what production is compared with to find the gap."]
};
IX["11"] = {
 what: ["الكمية المستخدمة كعلف للحيوان في السنة، بالطن.",
        "The quantity used as animal feed in the year, in tons."],
 ana: ["زي ما تحسب كام شيكارة علف دخلت الزريبة.",
       "Like counting the feed sacks that entered the barn."],
 where: ["من موازين الأغذية السنوية في المصدر.",
         "From the annual food balances in the source."],
 why: ["بيقول إن جزءاً من المحصول بيروح للحيوان مش للإنسان، وده مهم في حساب الغذاء المتاح فعلاً.",
       "It shows that part of the crop goes to animals rather than people, which matters when computing food actually available."]
};
IX["67"] = {
 what: ["الكمية اللي بتضيع بين الحصاد والاستخدام، بالطن: نقل، تخزين، تلف.",
        "The quantity lost between harvest and use, in tons: transport, storage, spoilage."],
 ana: ["زي الفرق بين اللي اتحط في السلة واللي وصل المطبخ.",
       "Like the difference between what went into the basket and what reached the kitchen."],
 where: ["من موازين الأغذية السنوية في المصدر، وهي تقديرات وليست قياسات ميدانية لكل شونة.",
         "From the annual food balances in the source; these are estimates, not measurements at each storage site."],
 why: ["كل طن فاقد معناه أرض ومياه وشغل راحوا على الفاضي، فتقليله بيزوّد الغذاء المتاح من غير زراعة جديدة.",
       "Every lost ton means land, water and work spent for nothing, so reducing loss adds available food without new planting."]
};
IX["166"] = {
 what: ["الكمية اللي دخلت التصنيع من السلعة في السنة، بالطن: عصر زيوت، تصنيع كحول، ومنتجات مشابهة.",
        "The quantity of the item that went into processing in the year, in tons: oil pressing, alcohol and similar products."],
 ana: ["زي ما تحسب كام قنطار دخل المعصرة، مش كام زجاجة خرجت.",
       "Like counting the quintals that entered the press, not the bottles that came out."],
 where: ["من موازين الأغذية السنوية في المصدر.",
         "From the annual food balances in the source."],
 why: ["بيقول حجم القيمة المضافة المحلية: لو التصنيع صغير والتصدير خام، القيمة بتضيع بره.",
       "It shows how much local value is added: if processing is small and exports are raw, the value is captured elsewhere."]
};
IX["102"] = {
 what: ["كمية الأسماك اللي اتزلت من البحر أو البحيرة في السنة، بالطن، قبل أي تصنيع.",
        "The quantity of fish landed from sea or lake in the year, in tons, before any processing."],
 ana: ["زي ما توزن الصناديق على رصيف الميناء أول ما تنزل من المركب.",
       "Like weighing the boxes on the quay as they come off the boat."],
 where: ["بيانات المصايد السنوية من المصدر.",
         "Annual fisheries figures from the source."],
 why: ["بيميز المصيد الطبيعي من الاستزراع، والفرق بينهم مهم لأن المصيد محدود بطبيعة البحر.",
       "It separates wild catch from farming, a difference that matters because wild catch is limited by nature."]
};
IX["28"] = {
 what: ["عدد الحيوانات اللي اتذبحت في السنة، بالرأس. مش عدد الحيوانات الموجودة.",
        "The number of animals slaughtered in the year, in heads. Not the number of animals alive."],
 ana: ["زي ما تحسب كام خروف دخل المجزر، مش كام خروف في المرعى.",
       "Like counting the sheep that entered the abattoir, not those in the pasture."],
 where: ["بيانات الثروة الحيوانية السنوية من المصدر.",
         "Annual livestock figures from the source."],
 why: ["بيقيس حجم الإنتاج الحيواني الفعلي، ومقارنته بعدد الحيوانات بتقول إذا كان القطيع بيتستنزف ولا بيتنمو.",
       "It measures actual animal output; comparing it with herd size says whether the herd is being drawn down or is growing."]
};
IX["158"] = {
 what: ["إجمالي عدد الحيوانات من النوع ده في السنة، بالرأس. ده مخزون القطيع، مش الإنتاج.",
        "The total number of animals of that type in the year, in heads. This is the herd stock, not the output."],
 ana: ["زي ما تعد رؤوس الماشية في الزريبة، مش اللي خرج منها للسوق.",
       "Like counting the cattle in the barn, not those that left for market."],
 where: ["بيانات الثروة الحيوانية السنوية من المصدر، وغالباً تقديرات مسحية.",
         "Annual livestock figures from the source, usually survey-based estimates."],
 why: ["القطيع هو رأس المال في الثروة الحيوانية: لو قل، الإنتاج هيقل بعده بسنين حتى لو الذبح زاد دلوقتي.",
       "The herd is the capital of livestock farming: if it shrinks, output falls years later even if slaughter rises now."]
};
IX["34"] = {
 what: ["عدد إناث الحيوانات من النوع ده في السنة، بالرأس. في الأبقار والأغنام والماعز ده الجزء اللي بيدّي لبن ونسل.",
        "The number of female animals of that type in the year, in heads. For cattle, sheep and goats this is the part that gives milk and offspring."],
 ana: ["زي ما تفصل الأمهات من القطيع عشان تعرف طاقة التكاثر الحقيقية.",
       "Like separating the mothers from the herd to see real breeding capacity."],
 where: ["بيانات الثروة الحيوانية السنوية من المصدر.",
         "Annual livestock figures from the source."],
 why: ["نسبة الإناث في القطيع بتقول سرعة تجديده، وهي أهم من العدد الكلي.",
       "The share of females says how fast the herd renews itself, which matters more than the total."]
};
IX["54"] = {
 what: ["عدد العاملين في الزراعة في السنة، بالعدد. ويشمل العمل بأجر والعمل الأسري، حسب تعريف المصدر.",
        "The number of people working in agriculture in the year. It includes paid and family labour according to the source's definition."],
 ana: ["زي ما تعد إيدين الشغل في الغيط، مش عدد سكان القرية.",
       "Like counting the pairs of working hands in the field, not the village population."],
 where: ["بيانات العمل السنوية من المصدر، وهي تقديرات مسحية.",
         "Annual labour figures from the source, survey-based estimates."],
 why: ["بيقول حجم الاعتماد على الزراعة كوظيفة، وده بيربط الأمن الغذائي بالتوظيف والفقر الريفي.",
       "It measures how much employment depends on farming, which links food security to jobs and rural poverty."]
};
IX["72"] = {
 what: ["إجمالي السكان النشطين اقتصادياً في السنة، بالعدد: اللي بيشتغلوا أو بيدوروا على شغل.",
        "The total economically active population in the year: those working or looking for work."],
 ana: ["زي ما تعد اللي في سوق العمل، مش كل السكان.",
       "Like counting who is in the labour market, not the whole population."],
 where: ["بيانات العمل السنوية من المصدر، تقديرات مسحية.",
         "Annual labour figures from the source, survey estimates."],
 why: ["بيقول حجم قوة العمل اللي الزراعة بتنافس عليها القطاعات التانية.",
       "It shows the size of the labour force that farming competes for with other sectors."]
};
IX["70"] = {
 what: ["عدد الإناث النشطات اقتصادياً في السنة: اللي بيشتغلوا أو بيدوروا على شغل.",
        "The number of economically active women in the year: those working or looking for work."],
 ana: ["زي ما تفصل نص قوة العمل عن النص التاني عشان تشوف مين خارج السوق.",
       "Like splitting the labour force in two to see who is outside the market."],
 where: ["بيانات العمل السنوية من المصدر، تقديرات مسحية، وبتعتمد على تعريف «نشاط» اللي بيختلف بين الدول.",
         "Annual labour figures from the source, survey estimates, and they depend on a definition of activity that differs between countries."],
 why: ["مشاركة المرأة في العمل الزراعي كبيرة في مصر، والرقم بيقول حجمها الرسمي، واللي غالباً أقل من الواقع.",
       "Women's share of agricultural work in Egypt is large; the figure gives the official count, usually lower than reality."]
};
IX["85"] = {
 what: ["إجمالي عدد السكان في السنة، بالعدد، من التقديرات السكانية الرسمية.",
        "The total population in the year, from official population estimates."],
 ana: ["زي ما تعد سكان الحي مرة كل سنة عشان تعرف نصيب الفرد من أي حاجة.",
       "Like counting a neighbourhood once a year so you can compute each person's share of anything."],
 where: ["تقديرات سكانية من المصدر، وبتختلف قليلاً عن تقديرات الأمم المتحدة.",
         "Population estimates from the source, which differ slightly from UN estimates."],
 why: ["كل حساب نصيب الفرد بيعتمد عليه: لو الإنتاج زاد 2% والسكان زادوا 2%، مفيش تحسن حقيقي.",
       "Every per-person calculation rests on it: if output grew 2% and population grew 2%, nothing really improved."]
};
IX["83"] = {
 what: ["عدد سكان الريف في السنة، بالعدد.",
        "The rural population in the year."],
 ana: ["زي ما تفصل سكان القرية عن المدينة عشان تعرف مين بيتأثر بالزراعة مباشرة.",
       "Like separating village from city residents to see who is directly affected by farming."],
 where: ["تقديرات سكانية من المصدر، وبتعتمد على تعريف «ريف» اللي بيختلف بين الدول.",
         "Population estimates from the source, depending on a definition of rural that differs between countries."],
 why: ["الفقر والزراعة في مصر قصة ريفية، فنسبة سكان الريف بتقول حجم الفئة اللي أي سياسة زراعية بتوصلها.",
       "Poverty and farming in Egypt are largely rural, so the rural share says how many people an agricultural policy actually reaches."]
};
IX["87"] = {
 what: ["عدد سكان الحضر في السنة، بالعدد.",
        "The urban population in the year."],
 ana: ["زي ما تحسب سكان المدينة اللي بياكلوا من إنتاج القرية.",
       "Like counting city residents who eat what the countryside produces."],
 where: ["تقديرات سكانية من المصدر.",
         "Population estimates from the source."],
 why: ["الفجوة بين سكان الحضر والريف بتقول حجم السوق اللي لازم يتغذى من الأرض، وحجم الضغط على الاستيراد.",
       "The urban-rural split shows the size of the market that must be fed from the land and the pressure on imports."]
};
IX["80"] = {
 what: ["عدد السكان من الإناث في السنة.",
        "The number of female residents in the year."],
 ana: ["زي ما تفصل العدد لنصين عشان تشوف تركيب السكان.",
       "Like splitting a count in two to see the composition."],
 where: ["تقديرات سكانية من المصدر.",
         "Population estimates from the source."],
 why: ["مع الذكور بيدّي تركيب السكان، وده بيفرق في حساب الاستهلاك ونصيب الفرد.",
       "Together with males it gives the population structure, which affects consumption and per-person figures."]
};
IX["81"] = {
 what: ["عدد السكان من الذكور في السنة.",
        "The number of male residents in the year."],
 ana: ["زي ما تفصل العدد لنصين عشان تشوف تركيب السكان.",
       "Like splitting a count in two to see the composition."],
 where: ["تقديرات سكانية من المصدر.",
         "Population estimates from the source."],
 why: ["الفرق بين الذكور والإناث بيعكس الهجرة والعمر، وبيأثر في قوة العمل الزراعية.",
       "The male-female gap reflects migration and age structure and affects the farm labour force."]
};
IX["57"] = {
 what: ["عدد الأسر (البيوت) في السنة، بالعدد. الأسرة مش الفرد: بيت واحد ممكن فيه ستة أفراد.",
        "The number of households in the year. A household is not a person: one home may hold six people."],
 ana: ["زي ما تعد البيوت في القرية، مش الناس اللي جواها.",
       "Like counting the houses in a village, not the people inside them."],
 where: ["تقديرات من المصدر، وتختلف تعريفات الأسرة بين الدول.",
         "Estimates from the source, with household definitions that differ between countries."],
 why: ["الاستهلاك بيتوزع على الأسر مش على الأفراد: بيت واحد بيشتري شيكارة دقيق مهما كان عدد أفراده.",
       "Consumption is organised by household, not by person: one home buys one bag of flour regardless of its size."]
};
IX["44"] = {
 what: ["نسبة السكان تحت خط الفقر الوطني في السنة، حسب تعريف كل دولة لخط الفقر.",
        "The share of the population below the national poverty line in the year, using each country's own definition of that line."],
 ana: ["زي ما تحسب كام بيت مش قادر يغطي احتياجاته الأساسية، بمعيار البلد نفسه.",
       "Like counting how many households cannot cover basic needs, by the country's own standard."],
 where: ["من مسوح الأسر التي تنشرها الدول عبر المصدر. الأرقام مش سنوية بالضرورة، والبرنامج بيعرض السنوات المنشورة فقط.",
         "From national household surveys published through the source. The figures are not necessarily annual, and the app shows only published years."],
 why: ["الفقر هو اللي بيحدد مين بيتأثر بارتفاع أسعار الغذاء الأول، وأي سياسة دعم بتتوجه على أساسه.",
       "Poverty decides who is hit first by food prices, and subsidy policy is aimed using it."]
};
IX["45"] = {
 what: ["نسبة سكان الريف تحت خط الفقر الوطني في السنة.",
        "The share of the rural population below the national poverty line in the year."],
 ana: ["زي ما تفصل فقر القرية عن فقر المدينة، لأن الأسباب مختلفة.",
       "Like separating village poverty from city poverty, because the causes differ."],
 where: ["من مسوح الأسر التي تنشرها الدول عبر المصدر.",
         "From national household surveys published through the source."],
 why: ["فقر الريف بيرتبط مباشرة بالأرض والمياه وأسعار المحاصيل، أكتر من فقر الحضر.",
       "Rural poverty is tied directly to land, water and crop prices in a way urban poverty is not."]
};
IX["46"] = {
 what: ["نسبة سكان الحضر تحت خط الفقر الوطني في السنة.",
        "The share of the urban population below the national poverty line in the year."],
 ana: ["زي ما تفصل فقر المدينة عن فقر القرية، لأن الأسباب مختلفة.",
       "Like separating city poverty from village poverty, because the causes differ."],
 where: ["من مسوح الأسر التي تنشرها الدول عبر المصدر.",
         "From national household surveys published through the source."],
 why: ["المقارنة بين فقر الحضر والريف بتقول إذا كانت الزراعة هي مصدر الفقر ولا المدن.",
       "Comparing urban and rural poverty says whether farming or the cities are the source of poverty."]
};
IX["154"] = {
 what: ["نسبة الأطفال تحت 5 سنوات اللي وزنهم أقل من المتوقع لعمرهم بفارق كبير، وده بيعكس نقص تغذية حاد أو متكرر.",
        "The share of children under five whose weight is well below what is expected for their age, reflecting acute or repeated undernutrition."],
 ana: ["زي ما توزن طفل وتقارن وزنه بوزن أقرانه في نفس العمر.",
       "Like weighing a child and comparing with peers of the same age."],
 where: ["تقديرات نموذجية من مسوح ميدانية، منشورة عبر المصدر.",
         "Model-based estimates from field surveys, published through the source."],
 why: ["نقص الوزن بيرتبط بنقص الغذاء الحالي، فبيتحرك أسرع من التقزّم، وبيقول إذا كانت الأزمة حادة ولا مزمنة.",
       "Underweight tracks current food shortage, so it moves faster than stunting and says whether a crisis is acute or chronic."]
};
IX["19"] = {
 what: ["تصنيف لحالة المحصول في السنة: 1 جيد، 2 متوسط، 3 ضعيف. ده كود ترتيبي، مش كمية.",
        "A class for the crop's condition in the year: 1 good, 2 medium, 3 poor. This is an ordinal code, not a quantity."],
 ana: ["زي تقييم المدرّس لمستوى الفصل: ممتاز أو متوسط أو ضعيف، مش درجة رقمية.",
       "Like a teacher rating a class as good, fair or poor, not a numeric mark."],
 where: ["تقييم سنوي من المصدر، مبني على تقارير ميدانية.",
         "An annual assessment from the source, based on field reports."],
 why: ["بيقول إن الموسم كان كويس ولا لأ قبل ما الأرقام النهائية تنشر، ومتوسط الكود مش له معنى رقمي.",
       "It says whether a season was good before final figures appear, and the average of the code has no numeric meaning."]
};
IX["47"] = {
 what: ["تصنيف لتأثير الطقس في السنة: 1 شديد، 2 متوسط، 3 خفيف. كود ترتيبي، والرقم الأقل معناه أثر أشد.",
        "A class for weather impact in the year: 1 severe, 2 moderate, 3 mild. An ordinal code where the lower number is the harsher impact."],
 ana: ["زي تحذير جو: أحمر أو أصفر أو أخضر، مش درجة حرارة.",
       "Like a weather warning: red, amber or green, not a temperature."],
 where: ["تقييم سنوي من المصدر.",
         "An annual assessment from the source."],
 why: ["بيربط سنة إنتاج ضعيف بسبب طقس بسنة الكود، من غير ما يدّعي سببية. الترتيب هنا معكوس، فخد بالك.",
       "It links a weak production year to the weather code without claiming cause. Note the order runs the other way."]
};
IX["91"] = {
 what: ["تصنيف لهطول الأمطار في السنة: 1 جيد، 2 متوسط، 3 ضعيف. كود ترتيبي.",
        "A class for rainfall in the year: 1 good, 2 medium, 3 poor. An ordinal code."],
 ana: ["زي إشارة مطر: كويس أو متوسط أو ضعيف، مش مليمترات.",
       "Like a rain signal: good, fair or poor, not millimetres."],
 where: ["تقييم سنوي من المصدر.",
         "An annual assessment from the source."],
 why: ["الأمطار أقل أهمية في مصر لأن معظم الزراعة مروية، لكنها بتفرق في المناطق المطرية والمحاصيل الشتوية.",
       "Rain matters less in Egypt because most farming is irrigated, but it matters in rain-fed areas and winter crops."]
};
IX["118"] = {
 what: ["المساحة الزراعية في السنة، بالهكتار: الأرض المخصصة للزراعة، سواء اتزرعت في السنة دي أو كانت بور.",
        "Agricultural area in the year, in hectares: land designated for farming, whether cropped that year or left fallow."],
 ana: ["زي ما تحسب مساحة الأرض اللي مخصصة للزراعة في القرية، مش اللي اتزرع منها فعلاً.",
       "Like the area earmarked for farming in a village, not what was actually planted."],
 where: ["بيانات استخدام الأرض من المصدر.",
         "Land-use figures from the source."],
 why: ["سقف التوسع الأفقي: لو المساحة الزراعية ثابتة والسكان بيزيدوا، التحسن لازم يجي من الإنتاجية.",
       "The ceiling on horizontal expansion: if agricultural area is fixed while population grows, improvement must come from productivity."]
};
IX["127"] = {
 what: ["مساحة الأرض الكلية للبلد في السنة، بالهكتار، بما فيها الصحراء والمدن.",
        "The country's total land area in the year, in hectares, including desert and cities."],
 ana: ["زي ما تحسب مساحة الحي كله، مش الحوش اللي بتزرع فيه.",
       "Like the area of the whole district, not the yard you farm."],
 where: ["بيانات استخدام الأرض من المصدر.",
         "Land-use figures from the source."],
 why: ["بيقول نسبة الأرض الزراعية من الأرض كلها، وده بيفسر ليه التوسع في مصر صعب.",
       "It gives farming's share of total land, which explains why expansion is hard in Egypt."]
};
IX["170"] = {
 what: ["المساحة المائية في السنة، بالهكتار: البحيرات والمياه الداخلية.",
        "Water area in the year, in hectares: lakes and inland waters."],
 ana: ["زي ما تحسب مساحة البحيرة اللي بيصطادوا منها.",
       "Like measuring the lake people fish in."],
 where: ["بيانات استخدام الأرض من المصدر.",
         "Land-use figures from the source."],
 why: ["المساحة المائية هي أرض المصايد الطبيعية، وبتقول إذا كان المصيد ممكن يزيد ولا هو محدود.",
       "Water area is the ground of wild fisheries and says whether catch can grow or is capped."]
};
IX["80x"] = null; /* placeholder kept out of the map */
delete INDEX["80x"];

/* ---------- what each commodity is, in one line ---------- */
var COMEX = {
 "1.1.1.1": ["القمح أهم محصول غذائي في مصر وأكبر بند استيراد في نفس الوقت.",
             "Wheat is Egypt's most important food crop and its largest single import at the same time."],
 "1.1.1.2": ["الذرة محصول العلف الرئيسي، وبتتزرع في الصيف في الدلتا والصعيد.",
             "Maize is the main feed grain, grown in summer in the Delta and Upper Egypt."],
 "1.1.1.3": ["الشعير محصول شتوي صغير، بيستخدم في العلف وفي بعض المشروبات.",
             "Barley is a small winter crop used for feed and some beverages."],
 "1.1.1.4": ["الذرة الرفيعة محصول صيفي في الصعيد، بتتحمل الحرارة وقلة المياه.",
             "Sorghum is a summer crop in Upper Egypt, tolerant of heat and low water."],
 "1.1.1.5": ["الأرز محصول صيفي كثيف استخدام المياه، وبيتزرع في مساحات محددة بسبب المياه.",
             "Rice is a summer crop that uses a lot of water, so its area is limited by water availability."],
 "1.1.2.2": ["البطاطس محصول استراتيجي للتصدير وللاستهلاك المحلي، وبتتزرع في ثلاث عروات.",
             "Potatoes are a strategic export and domestic crop, grown in three seasons."],
 "1.1.2.3": ["البطاطا محصول صيفي بسيط التكاليف، بيدخل في غذاء الأسر الريفية.",
             "Sweet potato is a low-cost summer crop that feeds rural households."],
 "1.1.2.8": ["مجموعة الجذور والدرنات الأخرى، بيجمعها المصدر في سلسلة واحدة.",
             "The other roots and tubers group, which the source keeps in one series."],
 "1.1.3.1": ["قصب السكر محصول صناعي كثيف المياه، بيرتبط بمصانع السكر في الصعيد.",
             "Sugar cane is a water-intensive industrial crop tied to sugar mills in Upper Egypt."],
 "1.1.3.2": ["بنجر السكر محصول شتوي بديل للقصب، بيستخدم مياه أقل.",
             "Sugar beet is a winter alternative to cane that uses less water."],
 "1.1.4.1": ["الفاصوليا الجافة محصول غذائي مهم، ومصر بتستورد منه كميات كبيرة.",
             "Dry beans are an important food crop, and Egypt imports large quantities."],
 "1.1.4.2": ["البسلة الجافة محصول شتوي صغير المساحة.",
             "Dry peas are a small winter crop."],
 "1.1.4.6": ["بقول أخرى بيجمعها المصدر في سلسلة واحدة.",
             "Other pulses, kept in one series by the source."],
 "1.1.5.1": ["فول الصويا محصول زيتي، وبيعتمد على الاستيراد في الزيوت والأعلاف.",
             "Soybeans are an oil crop, with oils and feed largely imported."],
 "1.1.5.2": ["الفول السوداني محصول زيتي صيفي في الصعيد والوجه البحري.",
             "Groundnuts are a summer oil crop in Upper and Lower Egypt."],
 "1.1.5.3": ["بذرة القطن منتج ثانوي من القطن، بتعصر زيت وبتروح علف.",
             "Cottonseed is a by-product of cotton, pressed for oil and used as feed."],
 "1.1.5.4": ["الزيتون محصول زيتي مهم في الساحل الشمالي وسيناء.",
             "Olives are an important oil crop on the north coast and in Sinai."],
 "1.1.5.10": ["محاصيل زيتية أخرى بيجمعها المصدر في سلسلة واحدة.",
              "Other oil crops, kept in one series by the source."],
 "1.1.6.1": ["الطماطم أكبر محصول خضروات في مصر، بتتزرع في عروات متعددة.",
             "Tomatoes are Egypt's largest vegetable crop, grown in several seasons."],
 "1.1.6.2": ["البصل الجاف محصول تصديري مهم، وبيدخل الاستهلاك اليومي.",
             "Dry onions are an important export crop and a daily staple."],
 "1.1.6.6": ["خضروات أخرى بيجمعها المصدر في سلسلة واحدة.",
             "Other vegetables, kept in one series by the source."],
 "1.1.7.1": ["البرتقال واليوسفي أكبر محصول تصديري في الفاكهة المصرية.",
             "Oranges and mandarins are Egypt's largest fruit export."],
 "1.1.7.2": ["الموز محصول فاكهة بيستهلك محلياً في الأساس.",
             "Bananas are a fruit crop consumed mostly at home."],
 "1.1.7.4": ["العنب محصول تصديري، وبيتحول جزء منه لزبيب.",
             "Grapes are an export crop, part of it dried into raisins."],
 "1.1.7.5": ["الحمضيات مجموعة بتشمل البرتقال والليمون واليوسفي، والمصدر بيعرضها مع البرتقال في سلسلتين مختلفتين.",
             "Citrus is a group covering oranges, lemons and mandarins, and the source lists it separately from the orange series."],
 "1.1.9": ["باب آفاق المحاصيل: تقييمات نوعية للموسم (حالة المحصول، الطقس، الأمطار) بأكواد ترتيبية.",
           "The crop-prospects section: qualitative season assessments (crop condition, weather, rainfall) as ordinal codes."],
 "1.2.1.1": ["الأبقار أهم مصدر للبن واللحم الأحمر في مصر.",
             "Cattle are Egypt's main source of milk and red meat."],
 "1.2.1.2": ["الأغنام مصدر لحم أحمر وصوف، وبتتربى في الصحراء والوادي.",
             "Sheep provide red meat and wool and are raised in the desert and the valley."],
 "1.2.1.3": ["الخنازير قطاع صغير، وبيتركز في أحياء محددة.",
             "Pigs are a small sector concentrated in specific areas."],
 "1.2.1.4": ["الماعز مصدر لبن ولحم للأسر الريفية الفقيرة.",
             "Goats provide milk and meat for poorer rural households."],
 "1.2.1.5": ["الدواجن أسرع قطاع حيواني نمواً وأرخص بروتين حيواني.",
             "Poultry is the fastest-growing livestock sector and the cheapest animal protein."],
 "1.2.2.1": ["لحوم الأبقار أهم بند لحم أحمر، ومصر بتستورد منه كميات كبيرة.",
             "Beef is the main red meat, and Egypt imports a large share of it."],
 "1.2.2.2": ["لحوم الأغنام بند أصغر، وبتتركز في المناسبات.",
             "Mutton is a smaller item, concentrated around festivals."],
 "1.2.2.3": ["لحوم الخنازير قطاع محدود في مصر.",
             "Pork is a limited sector in Egypt."],
 "1.2.2.4": ["لحوم الماعز بند صغير مرتبط بالريف.",
             "Goat meat is a small item tied to rural areas."],
 "1.2.2.5": ["لحوم الدواجن أرخص بروتين حيواني وأكتره استهلاكاً بين الطبقات الوسطى.",
             "Chicken is the cheapest animal protein and the most consumed by middle-income households."],
 "1.2.2.6": ["لبن البقر أهم مصدر ألبان في مصر.",
             "Cow milk is Egypt's main dairy source."],
 "1.2.2.7": ["لبن الماعز بند صغير في الريف.",
             "Goat milk is a small rural item."],
 "1.2.2.8": ["بيض الدجاج بروتين رخيص وواسع الاستهلاك.",
             "Hen eggs are a cheap, widely consumed protein."],
 "1.2.2.9": ["الصوف منتج ثانوي من الأغنام.",
             "Wool is a by-product of sheep."],
 "1.3.1": ["الاستزراع المائي أكبر مصدر للسمك في مصر دلوقتي، أكتر من المصيد الطبيعي.",
             "Aquaculture is now Egypt's largest fish source, bigger than wild catch."],
 "1.3.2": ["منتجات المصايد الطبيعية من البحر والبحيرات.",
             "Wild fishery products from the sea and lakes."],
 "1.5.1": ["باب العمالة الزراعية: عدد العاملين والسكان النشطين.",
           "The agricultural labour section: workers and the active population."],
 "1.6.1": ["باب البيانات الاجتماعية والاقتصادية: السكان، الأسر، الفقر، ونقص الوزن بين الأطفال.",
           "The socio-economic section: population, households, poverty and child underweight."],
 "1.7.1": ["باب استخدام الأرض: المساحة الزراعية ومساحة الأرض والمياه.",
           "The land-use section: agricultural area, land area and water area."]
};

function explainHtml(e) {
  if (!e) return "";
  return '<details class="explain"><summary>' + t("شرح مبسط", "Plain explanation") + '</summary><div class="ex-body">' +
    '<p><span class="ex-l">' + t("ما الذي يقيسه", "What it measures") + "</span>" + t(e.what[0], e.what[1]) + "</p>" +
    '<p><span class="ex-l">' + t("مثال من الحياة", "An everyday analogy") + "</span>" + t(e.ana[0], e.ana[1]) + "</p>" +
    '<p><span class="ex-l">' + t("من أين تأتي الأرقام", "Where the numbers come from") + "</span>" + t(e.where[0], e.where[1]) + "</p>" +
    '<p><span class="ex-l">' + t("لماذا يهم", "Why it matters") + "</span>" + t(e.why[0], e.why[1]) + "</p>" +
    "</div></details>";
}
function ex(key) { return explainHtml(EX[key]); }

/* one explanation per series, built from the indicator explanation and the commodity note */
function indEx(code) {
  var i = IND[code], base = INDEX[i.ind], ce = COMEX[i.com];
  if (!base) return "";
  var e = {
    what: [i.com_ar + ": " + base.what[0], i.com_en + ": " + base.what[1]],
    ana: base.ana,
    where: [base.where[0] + " السلسلة دي اسمها " + code + "، وبتغطي " + i.y0 + " إلى " + i.y1 + " لمصر.",
            base.where[1] + " This series is " + code + " and covers " + i.y0 + " to " + i.y1 + " for Egypt."],
    why: [ce ? ce[0] + " " + base.why[0] : base.why[0], ce ? ce[1] + " " + base.why[1] : base.why[1]]
  };
  return explainHtml(e);
}
