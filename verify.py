#!/usr/bin/env python3
"""Independent verification for the Egypt core agricultural data app.

Two separate checks, both run against the finished single-file app:

  1. FIGURES  the app writes ~36 canonical figures into a hidden <pre id="figures">.
              This script recomputes the same figures from the RAW files in
              data/raw/ with its own code (no function is imported from the app,
              and the app's arithmetic is never read), then compares.
  2. PRINTED  a real headless Chrome renders the series screen and the self-test,
              and the script checks that the numbers the app computed also appear
              as text in the rendered page, and that the self-test reports zero
              JavaScript errors in both languages.

Run:  python3 verify.py
Needs: google-chrome (or chromium) on PATH.
"""
import json, os, re, subprocess, sys, tempfile

from verify_new import extra_expect

ROOT = os.path.dirname(os.path.abspath(__file__))
APP = os.path.join(ROOT, "app", "Egypt-Agri.html")
RAW = os.path.join(ROOT, "data", "raw")
CHROME = None
for c in ("google-chrome", "chromium", "chromium-browser", "chrome"):
    p = subprocess.run(["which", c], capture_output=True, text=True)
    if p.returncode == 0:
        CHROME = p.stdout.strip().split("\n")[0]
        break

TOL = 0.005  # 0.5% relative tolerance


def raw_values():
    """country|commodity|indicator-name|year|value from the pivot dump, mapped to
    the source's indicator ids using the dimension file."""
    dim = json.load(open(os.path.join(RAW, "dim-indicator.json"), encoding="utf-8"))
    name2id = {it["name"]: it["fields"]["id"] for it in dim["items"]}
    vals = {}
    for line in open(os.path.join(RAW, "pv.txt"), encoding="utf-8"):
        p = line.rstrip("\n").split("|")
        if len(p) != 7:
            continue
        ctry, com, iname, year, v = p[0], p[1], p[2], p[3], p[4]
        iid = name2id.get(iname)
        if iid is None:
            continue
        try:
            vals[(ctry, com, iid, int(year))] = float(v)
        except ValueError:
            pass
    return vals


def dom(url):
    if CHROME is None:
        sys.exit("no Chrome/Chromium found on PATH; cannot run the browser check")
    out = subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--no-sandbox",
                          "--virtual-time-budget=9000", "--dump-dom", url],
                         capture_output=True, text=True, timeout=180)
    return out.stdout


def main():
    vals = raw_values()

    def V(ctry, com, ind, year):
        return vals.get((ctry, com, ind, int(year)))

    def chg(ctry, com, ind, y0, y1):
        a, b = V(ctry, com, ind, y0), V(ctry, com, ind, y1)
        if a is None or b is None or a == 0 or b == 0:
            return None
        return (b / a) ** (1.0 / (y1 - y0)) - 1

    def ssum(items):
        s = 0.0
        for x in items:
            if x is not None:
                s += x
        return s

    CEREALS = ["1.1.1.1", "1.1.1.2", "1.1.1.3", "1.1.1.4", "1.1.1.5"]
    expect = {
        "wheat_prod_2020": V("EG", "1.1.1.1", "100", 2020),
        "wheat_prod_2000": V("EG", "1.1.1.1", "100", 2000),
        "wheat_area_2020": V("EG", "1.1.1.1", "137", 2020),
        "wheat_harv_2020": V("EG", "1.1.1.1", "139", 2020),
        "wheat_yield_2020": V("EG", "1.1.1.1", "100", 2020) / V("EG", "1.1.1.1", "139", 2020),
        "wheat_import_2020": V("EG", "1.1.1.1", "43", 2020),
        "wheat_food_2020": V("EG", "1.1.1.1", "9", 2020),
        "wheat_export_2020": V("EG", "1.1.1.1", "33", 2020),
        "wheat_import_share_2020": 100.0 * V("EG", "1.1.1.1", "43", 2020) / (V("EG", "1.1.1.1", "100", 2020) + V("EG", "1.1.1.1", "43", 2020)),
        "wheat_selfsuff_2020": 100.0 * V("EG", "1.1.1.1", "100", 2020) / V("EG", "1.1.1.1", "9", 2020),
        "maize_prod_2020": V("EG", "1.1.1.2", "100", 2020),
        "rice_prod_2020": V("EG", "1.1.1.5", "100", 2020),
        "cereal_prod_2020": ssum([V("EG", c, "100", 2020) for c in CEREALS]),
        "cereal_area_2020": ssum([V("EG", c, "137", 2020) for c in CEREALS]),
        "pop_2020": V("EG", "1.6.1", "85", 2020),
        "rural_2020": V("EG", "1.6.1", "83", 2020),
        "workers_2020": V("EG", "1.5.1", "54", 2020),
        "workers_share_2020": 100.0 * V("EG", "1.5.1", "54", 2020) / V("EG", "1.6.1", "85", 2020),
        "poverty_2020": V("EG", "1.6.1", "44", 2020),
        "rural_poverty_2020": V("EG", "1.6.1", "45", 2020),
        "underweight_2020": V("EG", "1.6.1", "154", 2020),
        "aqua_2020": V("EG", "1.3.1", "99", 2020),
        "fish_2020": V("EG", "1.3.2", "102", 2020),
        "aqua_share_2020": 100.0 * V("EG", "1.3.1", "99", 2020) / (V("EG", "1.3.1", "99", 2020) + V("EG", "1.3.2", "102", 2020)),
        "agri_area_2020": V("EG", "1.7.1", "118", 2020),
        "land_area_2020": V("EG", "1.7.1", "127", 2020),
        "agri_share_land_2020": 100.0 * V("EG", "1.7.1", "118", 2020) / V("EG", "1.7.1", "127", 2020),
        "wheat_prod_ma_2020": V("MA", "1.1.1.1", "100", 2020),
        "wheat_prod_za_2020": V("ZA", "1.1.1.1", "100", 2020),
        "wheat_cagr_2000_2020": chg("EG", "1.1.1.1", "100", 2000, 2020),
        "wheat_per_capita_2020": V("EG", "1.1.1.1", "100", 2020) / V("EG", "1.6.1", "85", 2020),
        "sugar_cane_prod_2020": V("EG", "1.1.3.1", "100", 2020),
        "sugar_beet_prod_2020": V("EG", "1.1.3.2", "100", 2020),
        "potatoes_prod_2020": V("EG", "1.1.2.2", "100", 2020),
        "tomatoes_prod_2020": V("EG", "1.1.6.1", "100", 2020),
        "oranges_prod_2020": V("EG", "1.1.7.1", "100", 2020),
        "cotton_seed_2020": V("EG", "1.1.5.3", "100", 2020),
    }

    expect.update(extra_expect(V))

    base = "file://" + os.path.abspath(APP)
    page = dom(base + "?selftest=1")
    m = re.search(r'<pre id="figures"[^>]*>FIGURES (\{.*?\})</pre>', page, re.S)
    if not m:
        print("FAIL: the app did not write the figures probe into the page")
        return 1
    got = json.loads(m.group(1))

    rows, bad = [], 0
    for k, exp in expect.items():
        act = got.get(k)
        if exp is None:
            continue
        if act is None:
            rows.append((k, exp, None, "MISSING")); bad += 1; continue
        ok = abs(act - exp) <= max(abs(exp) * TOL, 1e-9)
        rows.append((k, exp, act, "ok" if ok else "MISMATCH"))
        if not ok:
            bad += 1

    print("== independent recomputation from data/raw vs the app's own figures")
    for k, exp, act, st in rows:
        print("  %-26s expected %-18s app %-18s %s" % (k, ("%.6g" % exp), ("%.6g" % act if act is not None else "-"), st))
    print("  compared %d figures, mismatches %d" % (len(rows), bad))

    st = re.search(r'SELFTEST (\{.*?\})</pre>', page, re.S)
    selftest_ok = False
    if st:
        rep = json.loads(st.group(1))
        errs = rep.get("errors", [])
        langs = rep.get("langs", {})
        counts = rep.get("counts", {})
        print("\n== self-test inside a real browser")
        print("  JavaScript errors: %d" % len(errs))
        for lg in ("ar", "en"):
            r = langs.get(lg, {})
            scr = r.get("screens", {})
            print("  %s: screens %d, analyses rendered %d, explanations %d, charts %d, tables %d, steps %d"
                  % (lg, len(scr), r.get("analyses", 0), r.get("details", 0), r.get("charts", 0), r.get("tables", 0), rep.get("steps", 0)))
            for sid, s in scr.items():
                if s.get("chars", 0) < 200:
                    print("    WARNING screen %s rendered only %d characters in %s" % (sid, s.get("chars", 0), lg))
        print("  analyses: %d in %d sections, series %d, countries %d"
              % (counts.get("analyses", 0), counts.get("sections", 0), counts.get("series", 0), counts.get("countries", 0)))
        selftest_ok = len(errs) == 0 and counts.get("analyses", 0) >= 49

    # 3. the numbers must also be printed in the rendered page, not only computed
    series_page = dom(base + "#series/1.1.1.1|100")
    text = re.sub(r"<[^>]+>", " ", series_page)
    printed, missing = 0, []
    for y in (2000, 2005, 2010, 2015, 2020):
        v = V("EG", "1.1.1.1", "100", y)
        s = "{:,.0f}".format(v)
        if s in text:
            printed += 1
        else:
            missing.append((y, s))
    print("\n== printed in the rendered series screen (wheat production, Egypt)")
    print("  %d of 5 checked years found verbatim in the page text" % printed)
    for y, s in missing:
        print("  not found: %d -> %s" % (y, s))

    # 4. new analyses and the scenarios screen must print their numbers too
    def fmt0(x):
        return "{:,.0f}".format(x)
    def variants(x):
        out = set()
        for d in (0, 1, 2):
            out.add("{:,.%df}" % d)
        return [v.format(x) for v in out]
    ana_text = re.sub(r"<[^>]+>", " ", dom(base + "?lang=en#analyses"))
    sc_text = re.sub(r"<[^>]+>", " ", dom(base + "?lang=en#scenarios"))
    printed2, missing2 = 0, []
    for name, val, text in (("wheat yield 2020", got.get("new_wheat_yield_2020"), ana_text),
                            ("cereal self-sufficiency 2020", got.get("new_cereal_self_suff_2020"), ana_text),
                            ("wheat food use 2030 (scenario)", got.get("scen_wheat_food_2030"), sc_text),
                            ("wheat area needed 2030 (scenario)", got.get("scen_wheat_area_need_2030"), sc_text)):
        if val is None:
            missing2.append((name, "no value")); continue
        if any(v in text for v in variants(val)):
            printed2 += 1
        else:
            missing2.append((name, fmt0(val)))
    print("\n== printed in the rendered analyses and scenarios screens")
    print("  %d of 4 new figures found verbatim in the page text" % printed2)
    for n, s2 in missing2:
        print("  not found: %s -> %s" % (n, s2))

    ok = bad == 0 and selftest_ok and printed == 5 and printed2 == 4
    print("\nRESULT: %s" % ("PASS" if ok else "FAIL"))
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main())
