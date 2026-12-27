# دليل الكود — Egypt core agricultural data / Code guide

البرنامج ملف HTML واحد، لكن مصدره مقسوم لأجزاء صغيرة بتتجمع بأمر واحد. كل جزء ملف مستقل، ومفيش أي مكتبة خارجية: كل الرسوم SVG مكتوبة بالإيد.
The app is one HTML file, but its source is split into small parts joined by one command. No external library: every chart is hand-written SVG.

## التجميع / Assembly
`build/build.py` بيقرأ `build/app/*.js` بالترتيب (والملفات اللي بتبدأ بـ`zz` بتتأجل للآخر)، بعدين `build/ana/*.js`، بعدين ملفات `zz`. الناتج بيتحط في `build/shell.html` مكان `/*__DATA__*/` (اللقطة) و`/*__APPJS__*/` (الكود).
`build/build.py` reads `build/app/*.js` in order (files starting with `zz` are deferred to the end), then `build/ana/*.js`, then the `zz` files, and injects the result into `build/shell.html` at `/*__DATA__*/` and `/*__APPJS__*/`.

## الأجزاء / The parts
| الملف | بيعمل إيه | What it does |
|---|---|---|
| `build/shell.html` | الهيكل وCSS (نظام تصميم: ألوان، مسافات، كروت، جداول، شروح) | structure and CSS (design system) |
| `build/app/00-core.js` | تحميل اللقطة، اللغة، التنسيق، دوال السلاسل (`val`, `latest`, `chg`, `coverage`, `rankAt`, `pearson`, `hhi`) | loads the snapshot, language, number formatting, series helpers |
| `build/app/05-derived.js` | المشتقات: الإنتاجية، الفاقد، الاكتفاء، حصة الواردات، الري، الفهرس، القفزات، `seriesBreaks`، `breakNote`، مؤشرات التركيز، والمعادلات العكسية (`projMul`, `reqRate`, `reqYears`) | derived measures, unit-break detection and the reverse arithmetic |
| `build/app/10-explain.js` | `EX` (شرح الشاشات والرسوم والجداول والأزرار)، `INDEX` (شرح كل نوع مؤشر)، `COMEX` (شرح كل سلعة)، وبناء شرح السلسلة | the plain explanations |
| `build/app/20-charts.js` | رسوم SVG: خط، أعمدة أفقية، شرائح مكدسة، ومحور يبدأ من صفر | SVG charts |
| `build/app/30-screens.js` | التبويبات، الهيدر، النظرة العامة، السلاسل الزمنية، المقارنة | shell, overview, series, comparison |
| `build/app/40-sim.js` | المحاكاة: معدل، أفق، معادلة، حساب عكسي | simulation |
| `build/app/45-scenarios.js` | محرك السيناريوهات: `scen()`, `scenCard()`, `hp()` (نقط مقاسة فقط) | the scenarios engine |
| `build/app/46-48-scen-*.js` | عشرة سيناريوهات: قمح، حبوب، فاقد، بطاطس، صويا، أسماك، سكر، أرض، مياه | the ten scenarios |
| `build/app/49-scen-explain.js` | شرح شاشة السيناريوهات وأزرارها | explanations for the scenarios screen |
| `build/app/50-analyses.js` | محرّك التحليلات: `sec()`, `ana()`, البطاقة، البحث | the analyses engine |
| `build/app/60-sources.js` | صفحة المصادر، القيم المستبعدة، تصدير CSV، الراوتر، `probeFigures()` | sources screen, CSV, routing, figure probe |
| `build/app/zz-boot.js` | الإقلاع والسيلف-تيست | boot and self-test |
| `build/ana/10-crops.js` | 13 تحليلاً: المحاصيل والإنتاج | 13 analyses: crops |
| `build/ana/20-gap.js` | 9 تحليلات: الإنتاجية والفجوة الغذائية | 9 analyses: yield and food gap |
| `build/ana/30-livestock-trade.js` | 8 + 6 تحليلات: الثروة الحيوانية والمصايد، والتجارة | 8 + 6 analyses: livestock, fisheries, trade |
| `build/ana/40-people-cross.js` | 7 + 7 تحليلات: الناس والفقر، والمقارنات الإقليمية | 7 + 7 analyses: people, poverty, regional comparison |
| `build/ana/11-12-crops-more*.js` | 8 تحليلات جديدة: المحاصيل | 8 new analyses: crops |
| `build/ana/21-22-gap-more*.js` | 6 تحليلات جديدة: الفجوة الغذائية | 6 new analyses: the food gap |
| `build/ana/29-live-more.js` | 5 تحليلات جديدة: الحيوان والمصايد | 5 new analyses: livestock and fish |
| `build/ana/32-33-trade-more*.js` | 7 تحليلات جديدة: التجارة | 7 new analyses: trade |
| `build/ana/39-people-more.js` | 4 تحليلات جديدة: الناس | 4 new analyses: people |
| `build/ana/42-cross-more.js` | 5 تحليلات جديدة: المقارنات | 5 new analyses: comparisons |
| `build/ana/50-water.js` | قسم جديد «المياه والأرض»، 6 تحليلات | new section: water and land, 6 analyses |
| `build/ana/51-shocks.js` | قسم جديد «نقاط التحول»، 5 تحليلات | new section: turning points, 5 analyses |
| `build/ana/52-quality.js` | قسم جديد «جودة البيانات»، 4 تحليلات | new section: data quality, 4 analyses |

## شكل البيانات / Data shape
```json
{ "meta": { "countries": [...], "indicators": [ {"code":"1.1.1.1|100","com":"1.1.1.1","ind":"100",
    "ar":"...","en":"...","unit_ar":"...","unit_en":"...","dec":0,"y0":2000,"y1":2020,"sec":"1.1.1"} ],
    "sections": [...], "implausible": [ {"series":"1.1.1.5|100","year":2011,"value":493000,...} ],
    "licence": "...", "api": "...", "retrieved_utc": "..." },
  "series": { "1.1.1.1|100": { "EG": {"2000": 6564000, "2001": 6255000} } } }
```
- مفتاح السلسلة = كود السلعة + `|` + كود المؤشر عند المصدر.
- السنة مفتاح نصي، والقيمة رقم. السنة الغائبة غير موجودة أصلاً، مش null.
- `meta.implausible` هي القيم اللي اتشالت من السلاسل لأنها مستحيلة فيزيائياً، وبتتعرض في صفحة المصادر.

## إضافة تحليل جديد / Adding an analysis
```js
ana({
  sec: "crops",                       // قسم موجود من sec(...)
  t: ["العنوان بالعربي", "Title in English"],
  s: ["سطر توضيحي", "One-line subtitle"],
  inds: [WHEAT],                      // السلاسل المستخدمة (للشرح والبحث)
  run: function () {
    var c = chg(WHEAT, "EG", 2000, 9999);
    return { html: figs([...]), f: "formula with real numbers", as: "assumption", cn: "conclusion" };
  },
  ex: { what: [ar,en], ana: [ar,en], where: [ar,en], why: [ar,en] }
});
```
`run()` بترجع `html` و`f` (المعادلة) و`as` (الافتراض) و`cn` (الخلاصة)، والمحرّك بيرتبهم. كل رقم جوه `run()` محسوب وقت العرض من اللقطة، فمفيش رقم مكتوب بالإيد.

## الفحص / Verification
- `probeFigures()` في `60-sources.js` بتحسب 76 رقماً معيارياً (37 قديمة + 39 جديدة) وبتكتبهم في `<pre id="figures">` مخفي.
- `verify.py` بيعيد حساب نفس الأرقام من `data/raw/` بكود مستقل (أرقام الإصدار الثاني في `verify_new.py`)، ويقارن، بعدين يفتح الصفحة في Chrome ويقرأ السيلف-تيست والأرقام المطبوعة في صفحات السلسلة والتحليلات والسيناريوهات.
- **تنبيه القفزات:** `anaBody()` بتحط `breakNote(a.inds)` تحت كل تحليل، فأي سلسلة بتقفز ×5 أو أكثر بين سنتين بيظهر تنبيه تحتها بيسمي السنة والقيمتين، وده بيمنع إن رقمين بمقياسين مختلفين يتجمعوا في نسبة واحدة.
- السيلف-تيست `?selftest=1` بيلف على الشاشات الست في اللغتين، بيفتح كل الشروح، بيجرّب كل زر واختيار، وبيبلّغ عن أي خطأ.
