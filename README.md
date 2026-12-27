# بيانات زراعية مصر الأساسية — Egypt core agricultural data

**أسئلة يجيبها:** هل زادت المساحة المزروعة؟ وأين تراجع إنتاج الغذاء الأساسي؟
**Questions it answers:** Did cropped area grow, and where did staple output fall?

> **البيانات غير مضمّنة في هذا المستودع** — ترخيص المصدر لا يسمح بإعادة توزيع البيانات. الكود وسكربتات البناء والتحليلات موجودة كاملة، وطريقة تنزيل البيانات من المصدر مشروحة في قسم تحديث البيانات أدناه.
> **The data is not included in this repository** — the source licence does not permit redistribution. The code, build scripts and analyses are complete; how to fetch the data yourself is described in the data-refresh section below.


![لقطة من البرنامج / Screenshot](shots/overview-ar.png)


**ملف واحد يفتح بالدبل كليك، يعمل بالكامل بدون إنترنت، عربي وإنجليزي، من بيانات بنك التنمية الأفريقي على بوابة البنية التحتية للمعلومات الأفريقية.**
**A single offline file you double-click, in Arabic and English, built from the African Development Bank's data on the Africa Information Highway portal.**

## الملف / The file
`Egypt-Agri.html` — افتحه بالدبل كليك. مفيش إنترنت ولا تثبيت ولا طلب شبكة وقت التشغيل؛ كل رقم مخزّن جوّه الملف.
Double-click `Egypt-Agri.html`. No internet, no install, no network request at run time; every number is stored inside the file.

## المصدر / Source
- **الناشر / Publisher:** African Development Bank Group — Africa Information Highway portal.
- **المجموعة / Dataset:** Minimum Set of Core Agricultural Data — id `onszrad`.
- **الصفحة / Portal page:** https://dataportal.opendataforafrica.org/onszrad/minimum-set-of-core-agricultural-data?country=1000180-egypt&lang=en
- **الترخيص / Licence (as the portal states it):** Own Personal and Non-commercial use — https://www.afdb.org/en/terms-and-conditions/ . الاستخدام التجاري يحتاج إذن البنك، ونسب العمل للبنك مطلوب. Commercial use needs the Bank's permission and attribution is required.
- **تواريخ المصدر / Source dates:** published 2023-12-15, last updated 2023-12-21, next release 2024-12-31.
- **اللقطة / Snapshot:** 2026-12-26 — 269 series, 9 countries, 24,415 Egypt values (2000–2020).

## اللي جوّه / What is inside
سبع شاشات: نظرة عامة، سلاسل زمنية، مقارنة دول، محاكاة، سيناريوهات، 100 تحليل مرقّم في 9 أقسام، والمصادر والمنهج. كل شاشة ورسم وجدول وزر وكل سلسلة عليه «شرح مبسط» مطوي: بيقيس إيه، مثال من الحياة، من أين تأتي الأرقام، وليه يهم.
Seven screens: overview, time series, country comparison, simulation, scenarios, 100 numbered analyses in 9 sections, sources and method. Every screen, chart, table, control and series carries a collapsed plain explanation.

## قواعد اتّبعت / Rules followed
- كل رقم بيحمل اسم سلسته وسنته؛ الفراغات فراغات، مفيش ملء ولا تقدير. Every figure names its series and year; missing years stay gaps, nothing is filled or estimated.
- المحاكاة بمعادلة مطبوعة بالأرقام، والمقاس منفصل عن المتوقع. The simulation prints its formula with real numbers and keeps measured apart from projected.
- 7 قيم منشورة مستحيلة فيزيائياً (إنتاجية أقل من 1.5 أو أعلى من 30 طن/هكتار مقابل مساحة المحصول) اتعاملت كفراغات واتسمّت في صفحة المصادر. Seven published values that are physically impossible against their own harvested area are treated as gaps and named on the sources screen.
- الترخيص ومسار الواجهة البرمجية وتاريخ السحب مكتوبين جوّه البرنامج. Licence, API path and download date are stated inside the app.

## حدود / Limits
- بيانات مصر تنتهي 2020. Egypt's data stop at 2020.
- السعودية والأردن وتركيا **مش في المصدر خالص** (أفريقيا فقط)؛ للمقارنة معاهم شوف مشروع «صحة مصر والعالم» في نفس المجلد. Saudi Arabia, Jordan and Türkiye are **not in this source at all**; see the “Egypt and the world: health” project in the same folder.
- تونس وغانا مستبعدان: تونس لأن واجهة البوابة بترجع استجابات مقطوعة/أكبر من حدها (فراغ مش حقيقي)، وغانا لأنها بعيدة ومش جارة. Tunisia and Ghana are left out; Tunisia because the portal API returns truncated or oversized responses, which would show a gap that is not real.
- مفيش أسعار ولا قيمة بالدولار ولا أسمدة/مبيدات لمصر ولا تفصيل محافظات. No prices, no dollar trade value, no fertiliser or pesticide data for Egypt, no sub-national breakdown.
- تناقض داخلي في المصدر بين الفقر الوطني والريفي والحضري (التحليل 39). The source's national poverty rate disagrees with its own rural and urban rates (analysis 39).
- **أخطاء ومشاكل في المصدر اتكشفت في الإصدار الثاني واتسمّت في قسم «جودة البيانات» (97–100):** صادرات بطاطس 91 مليون طن سنة 2000 مقابل إنتاج 1.8 مليون (التحليل 97)؛ استهلاك «بقول أخرى» 2.27 مليون طن مقابل إنتاج 134 ألف (98)؛ قفزات وحدة في سلاسل القطيع والذبح (99)؛ استهلاك البيض بينزل لعُشر الإنتاج سنة 2010 (66)؛ مساحة البصل المروية 825 ألف هكتار مقابل 88 ألف محصودة (88)؛ الشعير مروي أكثر من محصوده (89)؛ سلسلة «مياه» ثابتة على 600 هكتار 21 سنة (90)؛ استهلاك القمح الغذائي سنة 2009 = 1.454 مليون طن، عُشر قيمتي 2008 و2010.
- **أخطاء ومشاكل في المصدر اتكشفت في الإصدار الثاني واتسمّت في قسم «جودة البيانات» (97–100):** potato exports of 91 million tons in 2000 against output of 1.8 million (analysis 97); food use of "other pulses" at 2.27 million tons against output of 134 thousand (98); unit jumps in the herd and slaughter series (99); egg use falling to a tenth of output in 2010 (66); onion irrigated area of 825 thousand hectares against 88 thousand harvested (88); barley irrigated above harvested (89); a "water" series fixed at 600 hectares for 21 years (90); wheat food use in 2009 at 1.454 million tons, a tenth of 2008 and 2010.

## التحقق / Verification
`verify.py` بيعيد حساب 76 رقماً من الملفات الخام بكود مستقل، يقارنها بأرقام البرنامج، ثم يفتح الصفحة في Chrome ويتأكد إن الأرقام مطبوعة فعلاً وإن السيلف-تيست بصفر أخطاء JavaScript في اللغتين على الشاشات السبع و100 تحليل. النتيجة: 76/76 مطابقة، 0 أخطاء.
`verify.py` recomputes 76 figures from the raw files with independent code, compares them with the app's figures, then renders the page in headless Chrome to confirm the numbers are printed and the self-test reports zero JavaScript errors in both languages across seven screens and 100 analyses. Result: 76/76 match, 0 errors.

## الملفات / Files
```
Egypt-Agri.html     البرنامج / the app
README.md           هذا الملف / this file
LOG.md              سجل البناء والقرارات / build log and decisions
CODE-GUIDE.md       شرح الكود / the code, part by part
verify.py           التحقق المستقل / independent verification
verify_new.py       أرقام الإصدار الثاني المستقلة / independent figures, second release
build_snapshot.py   بناء اللقطة من الخام / builds the snapshot
build/              المصدر / source (shell, app parts, analyses, build.py)
data/snapshot.json  اللقطة / snapshot
data/raw/           الملفات الخام / raw downloads
shots/              14 صورة حقيقية / 14 real screenshots
```

## إعادة البناء / Rebuild
```
python3 build_snapshot.py    # data/raw -> data/snapshot.json
python3 build/build.py       # -> app/Egypt-Agri.html
python3 verify.py            # independent check (needs Chrome)
```

## لينكس / Linux

```bash
bash run.sh
```

البيانات غير مضمّنة هنا، فالسكربت يتأكد من بايثون ويترجم سكربتات البناء ويطبع أمر البناء `python3 build/build.py` بعد تنزيل البيانات من المصدر.

```bash
bash run.sh
```

The data is not included, so the script checks python3, compiles the build scripts and prints the build command `python3 build/build.py` to run after fetching the data from the source.
