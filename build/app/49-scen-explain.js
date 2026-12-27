/* ============================================================================
   Plain explanations for the scenarios screen and its control.
   ========================================================================== */
EX["screen:scenarios"] = {
  what: ["الصفحة دي بتاخد عشرة أسئلة معروفة عن الزراعة المصرية، وبتجاوب عليها بحساب ظاهر: الاستهلاك المتوقع، والإنتاج المطلوب، والأرض أو الإنتاجية اللي تلزم، وكل واحد بمعادلته بالأرقام.",
          "This screen takes ten known questions about Egyptian agriculture and answers each with visible arithmetic: projected use, required output, the land or yield it takes, each with its formula in real numbers."],
  ana: ["زي حاسبة قرض: بتدخل المبلغ والسنين وتطلع القسط، والقيمة الحقيقية إنك شايف المعادلة مش بس الناتج.",
        "Like a loan calculator: you enter the amount and the years and get the instalment, and the value is seeing the formula, not just the answer."],
  where: ["كل رقم مقاس جاي من اللقطة المخزّنة في الملف، وكل رقم متوقع حساب البرنامج بمعدل تاريخي للسلسلة نفسها. مفيش رقم متوقع منشور من بنك التنمية الأفريقي.",
          "Every measured figure comes from the snapshot stored in this file, and every projected figure is the app's arithmetic from the series' own historical rate. No projected figure is published by the African Development Bank."],
  why: ["عشان تشوف حجم المسافة بين اللي بيحصل واللي محتاج يحصل، بالأرقام، من غير ما حد يقولك رأيه.",
        "So you can see the distance between what is happening and what would have to happen, in numbers, without anyone telling you an opinion."]
};
EX["ctl:scen"] = {
  what: ["اختيار الأفق بيغيّر السنة اللي كل السيناريوهات بتحسب لها، وخانة الهدف في كل سيناريو بتخلي الحساب يمشي بالعكس من رقم تختاره أنت.",
          "The horizon sets the year every scenario computes to, and each scenario's target box runs the calculation backwards from a number you choose."],
  ana: ["زي ما تحرك مؤشر على مسطرة: نفس المسطرة، والسنة اللي بتقيس عندها بتتغير.",
        "Like moving the cursor along a ruler: the same ruler, with the year you measure at changing."],
  where: ["الأفق 2030 أو 2035 أو 2040، والهدف رقم تكتبه أنت. مفيش قيمة افتراضية مخفية: كل القيم الافتراضية مكتوبة في الخانة وقابلة للتغيير.",
          "The horizon is 2030, 2035 or 2040, and the target is a number you type. There is no hidden default: every default is written in the box and can be changed."],
  why: ["الحساب العكسي هو اللي بيحوّل السؤال من «إيه هيحصل» لـ«إيه اللي محتاج يحصل»، وده السؤال اللي بيتخذ عليه قرار.",
        "The reverse calculation turns the question from “what will happen” into “what would have to happen”, which is the question decisions are made on."]
};
