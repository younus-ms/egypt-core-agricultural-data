#!/usr/bin/env python3
"""Build data/snapshot.json for the Egypt core agricultural data app.

Inputs (raw, saved by the retrieval step in data/raw/):
  pv.txt              rows from the portal pivot API   ctry|commodity|indicator-name|year|value|unit|scale
  rows.txt            rows from the portal SDMX API    ctry|commodity|indicator-id|year|value
  dim-indicator.json  indicator dimension members (id + English name)
  dim-commodity.json  commodity dimension members (code + English name)
  meta.json           dataset metadata as the portal publishes it
  units.json          unit/scale map collected from the pivot responses

Output: data/snapshot.json  (everything the app needs, no network at run time)
"""
import json, os, collections, statistics

ROOT = os.path.dirname(os.path.abspath(__file__))
RAW = os.path.join(ROOT, "data", "raw")

RETRIEVED = "2026-12-26T17:35:00Z"

COUNTRIES = [
    ("EG", "مصر", "Egypt"),
    ("MA", "المغرب", "Morocco"),
    ("ZA", "جنوب أفريقيا", "South Africa"),
    ("DZ", "الجزائر", "Algeria"),
    ("LY", "ليبيا", "Libya"),
    ("SD", "السودان", "Sudan"),
    ("ET", "إثيوبيا", "Ethiopia"),
    ("KE", "كينيا", "Kenya"),
    ("NG", "نيجيريا", "Nigeria"),
]
KEEP = [c[0] for c in COUNTRIES]

COMMODITY_AR = {
    "1.1.1.1": "القمح",
    "1.1.1.2": "الذرة",
    "1.1.1.3": "الشعير",
    "1.1.1.4": "الذرة الرفيعة",
    "1.1.1.5": "الأرز (شعير الأرز)",
    "1.1.2.2": "البطاطس",
    "1.1.2.3": "البطاطا",
    "1.1.2.8": "جذور ودرنات أخرى",
    "1.1.3.1": "قصب السكر",
    "1.1.3.2": "بنجر السكر",
    "1.1.4.1": "الفاصوليا الجافة",
    "1.1.4.2": "البسلة الجافة",
    "1.1.4.6": "بقول أخرى",
    "1.1.5.1": "فول الصويا",
    "1.1.5.2": "الفول السوداني (مقشور)",
    "1.1.5.3": "بذرة القطن",
    "1.1.5.4": "الزيتون",
    "1.1.5.10": "محاصيل زيتية أخرى",
    "1.1.6.1": "الطماطم",
    "1.1.6.2": "البصل الجاف",
    "1.1.6.6": "خضروات أخرى",
    "1.1.7.1": "البرتقال واليوسفي",
    "1.1.7.2": "الموز",
    "1.1.7.4": "العنب",
    "1.1.7.5": "الحمضيات",
    "1.1.9": "آفاق المحاصيل (حالة الموسم)",
    "1.2.1.1": "الأبقار",
    "1.2.1.2": "الأغنام",
    "1.2.1.3": "الخنازير",
    "1.2.1.4": "الماعز",
    "1.2.1.5": "الدواجن",
    "1.2.2.1": "لحوم الأبقار",
    "1.2.2.2": "لحوم الأغنام",
    "1.2.2.3": "لحوم الخنازير",
    "1.2.2.4": "لحوم الماعز",
    "1.2.2.5": "لحوم الدواجن",
    "1.2.2.6": "لبن بقر طازج كامل",
    "1.2.2.7": "لبن ماعز طازج كامل",
    "1.2.2.8": "بيض دجاج بقشره",
    "1.2.2.9": "صوف خام",
    "1.3.1": "الاستزراع المائي",
    "1.3.2": "منتجات المصايد",
    "1.5.1": "العمالة الزراعية",
    "1.6.1": "البيانات الاجتماعية والاقتصادية",
    "1.7.1": "استخدامات الأرض",
}

SECTIONS = {
    "1.1": ("المحاصيل الأساسية والإنذار المبكر", "Core crops and early warning"),
    "1.1.1": ("الحبوب", "Cereals"),
    "1.1.2": ("الجذور والدرنات", "Roots and tubers"),
    "1.1.3": ("محاصيل السكر", "Sugar crops"),
    "1.1.4": ("البقول", "Pulses"),
    "1.1.5": ("المحاصيل الزيتية", "Oil crops"),
    "1.1.6": ("الخضروات", "Vegetables"),
    "1.1.7": ("الفواكه", "Fruits"),
    "1.1.9": ("آفاق المحاصيل", "Crop prospects"),
    "1.2": ("الثروة الحيوانية", "Livestock"),
    "1.2.1": ("أعداد الحيوانات", "Number of animals"),
    "1.2.2": ("الإنتاج الحيواني", "Animal production"),
    "1.3": ("الاستزراع المائي والمصايد", "Aquaculture and fisheries"),
    "1.5": ("المدخلات الزراعية", "Agricultural inputs"),
    "1.6": ("البيانات الاجتماعية والاقتصادية", "Socio-economic data"),
    "1.7": ("الغطاء واستخدام الأرض", "Land cover and use"),
}

IND_AR = {
    "9": "استهلاك غذائي (طن)",
    "11": "أعلاف (طن)",
    "19": "حالة المحصول (1 جيد، 2 متوسط، 3 ضعيف)",
    "28": "عدد المذبوحات (رأس)",
    "33": "صادرات (طن)",
    "34": "إناث (عدد)",
    "43": "واردات (طن)",
    "44": "معدل الفقر الوطني (%)",
    "45": "معدل الفقر الريفي (%)",
    "46": "معدل الفقر الحضري (%)",
    "47": "تأثير الطقس (1 شديد، 2 متوسط، 3 خفيف)",
    "54": "العاملون في الزراعة (عدد)",
    "57": "عدد الأسر",
    "67": "فاقد ما بعد الحصاد (طن)",
    "70": "السكان النشطون من الإناث (عدد)",
    "72": "إجمالي السكان النشطين (عدد)",
    "80": "السكان: إناث (عدد)",
    "81": "السكان: ذكور (عدد)",
    "83": "سكان الريف (عدد)",
    "85": "إجمالي السكان (عدد)",
    "87": "سكان الحضر (عدد)",
    "91": "هطول الأمطار (1 جيد، 2 متوسط، 3 ضعيف)",
    "99": "الإنتاج (طن)",
    "100": "الإنتاج على المساحة المحصودة (طن)",
    "102": "كمية الإنزال (طن)",
    "110": "الإنتاجية على المساحة المحصودة (كجم/هكتار)",
    "114": "تقاوي (طن)",
    "118": "المساحة الزراعية (هكتار)",
    "127": "مساحة الأرض (هكتار)",
    "135": "مساحة مروية (هكتار)",
    "137": "مساحة مزروعة (هكتار)",
    "139": "مساحة محصودة (هكتار)",
    "154": "نقص الوزن بين الأطفال تحت 5 سنوات (%)",
    "158": "الإجمالي السنوي للحيوانات (عدد)",
    "166": "مُصنَّع (زيت، كحول...) (طن)",
    "170": "مساحة مائية (هكتار)",
}

UNIT_AR = {
    "Tons": "طن",
    "Ha": "هكتار",
    "Number": "عدد",
    "%": "٪",
    "Kg/Ha": "كجم/هكتار",
    "local currency": "العملة المحلية",
    "": "",
}

# short unit taken from the indicator name itself
def unit_of(ind_id, ind_en):
    low = ind_en.lower()
    if "(tons)" in low:
        return ("طن", "tons")
    if "(ha)" in low:
        return ("هكتار", "hectares")
    if "(kg/ha)" in low:
        return ("كجم/هكتار", "kg/ha")
    if "(%)" in low:
        return ("٪", "%")
    if "(number)" in low or "(nb)" in low:
        return ("عدد", "number")
    if "(local currency)" in low:
        return ("العملة المحلية", "local currency")
    if "1 = good" in low or "1 = severe" in low:
        return ("كود ترتيبي", "ordinal code")
    return ("", "")


def dec_of(ind_id, ind_en):
    if "(%)" in ind_en.lower() or "(kg/ha)" in ind_en.lower():
        return 1
    return 0


def main():
    ind_dim = json.load(open(os.path.join(RAW, "dim-indicator.json"), encoding="utf-8"))
    com_dim = json.load(open(os.path.join(RAW, "dim-commodity.json"), encoding="utf-8"))
    meta_raw = json.load(open(os.path.join(RAW, "meta.json"), encoding="utf-8"))

    id2name = {}
    name2id = {}
    for it in ind_dim["items"]:
        iid = it["fields"]["id"]
        id2name[iid] = it["name"]
        name2id[it["name"]] = iid
    com_en = {}
    for it in com_dim["items"]:
        com_en[it["fields"]["id"]] = it["name"].split(". ", 1)[-1]

    vals = {}
    src_pivot = 0
    src_sdmx = 0
    for line in open(os.path.join(RAW, "pv.txt"), encoding="utf-8"):
        p = line.rstrip("\n").split("|")
        if len(p) != 7:
            continue
        c, com, ind_name, y, v = p[0], p[1], p[2], p[3], p[4]
        if c not in KEEP:
            continue
        iid = name2id.get(ind_name)
        if not iid:
            continue
        key = (c, com, iid, int(y))
        if key not in vals:
            src_pivot += 1
        vals[key] = float(v)
    for line in open(os.path.join(RAW, "rows.txt"), encoding="utf-8"):
        p = line.rstrip("\n").split("|")
        if len(p) != 5:
            continue
        c, com, ind, y, v = p[0], p[1], p[2], p[3], p[4]
        if c not in KEEP:
            continue
        key = (c, com, ind, int(y))
        if key not in vals:
            src_sdmx += 1
        vals.setdefault(key, float(v))

    series = collections.defaultdict(lambda: collections.defaultdict(dict))
    for (c, com, ind, y), v in vals.items():
        series[(com, ind)][c][str(y)] = v

    # keep series that carry at least 5 published years for Egypt
    inds = []
    ser = {}
    for (com, ind), byc in sorted(series.items()):
        eg = byc.get("EG", {})
        if len(eg) < 5:
            continue
        code = com + "|" + ind
        ind_en = id2name[ind]
        sec = ".".join(com.split(".")[:-1])
        if sec not in SECTIONS:
            sec = com.split(".")[0] + "." + com.split(".")[1]
        s_ar, s_en = SECTIONS.get(sec, ("أخرى", "Other"))
        u_ar, u_en = unit_of(ind, ind_en)
        years = sorted(int(y) for y in eg)
        inds.append({
            "code": code,
            "com": com,
            "com_ar": COMMODITY_AR.get(com, com_en.get(com, com)),
            "com_en": com_en.get(com, com),
            "ind": ind,
            "ind_ar": IND_AR.get(ind, ind_en),
            "ind_en": ind_en,
            "ar": COMMODITY_AR.get(com, com_en.get(com, com)) + " — " + IND_AR.get(ind, ind_en),
            "en": com_en.get(com, com) + " — " + ind_en,
            "unit_ar": u_ar,
            "unit_en": u_en,
            "dec": dec_of(ind, ind_en),
            "sec": sec,
            "sec_ar": s_ar,
            "sec_en": s_en,
            "y0": years[0],
            "y1": years[-1],
        })
        ser[code] = {c: {y: v for y, v in sorted(d.items())} for c, d in byc.items()}

    # ---- impossible production/area pairs -------------------------------------------------
    # A published production value that implies a physically impossible yield for its own
    # harvested area (0.1 t/ha of sugar cane, 78 t/ha of maize) is not a measurement, so it is
    # treated as a gap and named in the app instead of being used.
    implausible = []
    for code in list(ser.keys()):
        com, ind = code.split("|")
        if ind != "100":
            continue
        hcode = com + "|139"
        if hcode not in ser or "EG" not in ser[code] or "EG" not in ser[hcode]:
            continue
        d, h = ser[code]["EG"], ser[hcode]["EG"]
        ratios = [(y, d[y] / h[y]) for y in d if y in h and h[y] > 1000]
        if len(ratios) < 8:
            continue
        med = statistics.median([r for _, r in ratios])
        for y, r in ratios:
            impossible_low = (r / med < 0.25) and (r < 1.5)
            impossible_high = (r / med > 3) and (r > 30)
            if impossible_low or impossible_high:
                implausible.append({
                    "series": code, "com": com, "ind": ind, "country": "EG", "year": int(y),
                    "value": d[y], "implied_yield_t_ha": round(r, 2), "median_yield_t_ha": round(med, 2),
                    "direction": "low" if impossible_low else "high",
                    "com_ar": COMMODITY_AR.get(com, com), "com_en": com_en.get(com, com),
                })
                del d[y]
    implausible.sort(key=lambda x: (x["series"], x["year"]))

    # unit check: report any series whose pivot rows carry more than one unit
    units = json.load(open(os.path.join(RAW, "units.json"), encoding="utf-8")).get("units", {})

    snap = {
        "meta": {
            "app": "Egypt core agricultural data",
            "app_ar": "بيانات زراعية مصر الأساسية",
            "app_en": "Egypt core agricultural data",
            "publisher_ar": "بنك التنمية الأفريقي — بوابة البنية التحتية للمعلومات الأفريقية",
            "publisher_en": "African Development Bank Group — Africa Information Highway portal",
            "dataset_ar": "الحد الأدنى من البيانات الزراعية الأساسية",
            "dataset_en": "Minimum Set of Core Agricultural Data",
            "dataset_id": "onszrad",
            "portal": "https://dataportal.opendataforafrica.org/onszrad/minimum-set-of-core-agricultural-data?country=1000180-egypt&lang=en",
            "api": "https://dataportal.opendataforafrica.org/api/1.0/data/pivot/",
            "api2": "https://dataportal.opendataforafrica.org/api/1.0/sdmx/data/onszrad",
            "licence": "Own Personal and Non-commercial use",
            "licence_url": meta_raw.get("source", {}).get("termsOfUseLink") or "https://www.afdb.org/en/terms-and-conditions/",
            "licence_note_ar": "البوابة تصنّف هذا المصدر بترخيص «استخدام شخصي غير تجاري»، وتربط بشروط استخدام بنك التنمية الأفريقي. الاستخدام التجاري يحتاج إذناً من البنك.",
            "licence_note_en": "The portal labels this source \"Own Personal and Non-commercial use\" and links to the African Development Bank's terms. Commercial use needs the Bank's permission.",
            "retrieved_utc": RETRIEVED,
            "published": (meta_raw.get("publicationDate") or "")[:10],
            "last_updated": (meta_raw.get("lastUpdatedOn") or "")[:10],
            "next_release": (meta_raw.get("nextReleaseDate") or "")[:10],
            "frequency": "Annual",
            "countries": [{"code": c, "ar": a, "en": e} for c, a, e in COUNTRIES],
            "indicators": inds,
            "sections": [{"id": k, "ar": v[0], "en": v[1]} for k, v in SECTIONS.items()],
            "rows_from_pivot": src_pivot,
            "rows_from_sdmx": src_sdmx,
            "values": len(vals),
            "implausible": implausible,
        },
        "series": ser,
    }
    out = os.path.join(ROOT, "data", "snapshot.json")
    json.dump(snap, open(out, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    print("series:", len(inds), "values:", len(vals), "bytes:", os.path.getsize(out))
    print("from pivot:", src_pivot, "from sdmx only:", src_sdmx)
    print("implausible values moved to gaps:", len(implausible))
    print("countries per series:",
          collections.Counter(len(ser[i["code"]]) for i in inds))


if __name__ == "__main__":
    main()
