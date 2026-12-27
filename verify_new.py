"""Extra independent figures for the second release, recomputed from data/raw.

Called from verify.py as extra_expect(V), where V(ctry, commodity, indicator, year)
returns the raw published value or None. Nothing here imports from the app.
"""
CEREALS = ["1.1.1.1", "1.1.1.2", "1.1.1.3", "1.1.1.4", "1.1.1.5"]
CROPS = ["1.1.1.1", "1.1.1.2", "1.1.1.3", "1.1.1.4", "1.1.1.5", "1.1.2.2", "1.1.2.3", "1.1.3.1",
         "1.1.3.2", "1.1.4.1", "1.1.5.1", "1.1.5.2", "1.1.5.3", "1.1.5.4", "1.1.6.1", "1.1.6.2",
         "1.1.7.1", "1.1.7.2", "1.1.7.4", "1.1.7.5"]
OIL = ["1.1.5.1", "1.1.5.2", "1.1.5.3", "1.1.5.4", "1.1.5.10"]
PULSES = ["1.1.4.1", "1.1.4.6"]
COM_LIST = CROPS + ["1.1.2.8", "1.1.4.2", "1.1.4.6", "1.1.5.10", "1.1.6.6", "1.1.9", "1.2.1.1", "1.2.1.2",
                    "1.2.1.3", "1.2.1.4", "1.2.1.5", "1.2.2.1", "1.2.2.2", "1.2.2.3", "1.2.2.4",
                    "1.2.2.5", "1.2.2.6", "1.2.2.7", "1.2.2.8", "1.2.2.9", "1.3.1", "1.3.2", "1.5.1",
                    "1.6.1", "1.7.1"]


def extra_expect(V):
    def yd(com, y):
        p, h = V("EG", com, "100", y), V("EG", com, "139", y)
        return None if (p is None or not h) else p / h

    def ss(coms, ind, y):
        got = [V("EG", c, ind, y) for c in coms]
        got = [v for v in got if v is not None]
        return sum(got) if got else None

    def sh(a, b):
        return None if (a is None or b is None or not b) else a / b * 100

    def cg(com, ind, y0, y1):
        a, b = V("EG", com, ind, y0), V("EG", com, ind, y1)
        return None if (not a or not b or a <= 0 or b <= 0) else (b / a) ** (1.0 / (y1 - y0)) - 1

    wy0, wy1 = yd("1.1.1.1", 2000), yd("1.1.1.1", 2020)
    wh0, wh1 = V("EG", "1.1.1.1", "139", 2000), V("EG", "1.1.1.1", "139", 2020)
    pot0, pot20 = yd("1.1.2.2", 2000), yd("1.1.2.2", 2020)
    on0, on20 = yd("1.1.6.2", 2000), yd("1.1.6.2", 2020)
    cp0, cp20 = ss(CEREALS, "100", 2000), ss(CEREALS, "100", 2020)
    gF = (V("EG", "1.1.1.1", "9", 2020) / V("EG", "1.1.1.1", "9", 2000)) ** (1.0 / 20) - 1
    gPc = (cp20 / cp0) ** (1.0 / 20) - 1
    gPop = (V("EG", "1.6.1", "85", 2020) / V("EG", "1.6.1", "85", 2000)) ** (1.0 / 20) - 1
    SZ = 2030
    food30 = V("EG", "1.1.1.1", "9", 2020) * (1 + gF) ** (SZ - 2020)
    area30 = food30 / wy1
    hhi_vals = [V("EG", c, "100", 2020) for c in CROPS]
    hhi_vals = [v for v in hhi_vals if v]
    tot = sum(hhi_vals)
    irr = [V("EG", c, "135", 2020) for c in COM_LIST]
    irr = [v for v in irr if v is not None]
    return {
        "new_wheat_yield_2000": wy0,
        "new_wheat_yield_2020": wy1,
        "new_wheat_area_effect": (wh1 - wh0) * wy0,
        "new_wheat_yield_effect": (wy1 - wy0) * wh1,
        "new_potato_yield_2020": pot20,
        "new_potato_land_saved": V("EG", "1.1.2.2", "100", 2020) / pot0 - V("EG", "1.1.2.2", "139", 2020),
        "new_onion_yield_2000": on0,
        "new_onion_yield_2020": on20,
        "new_onion_output_at_old_yield": V("EG", "1.1.6.2", "139", 2020) * on0,
        "new_beet_share_2020": sh(V("EG", "1.1.3.2", "100", 2020), V("EG", "1.1.3.2", "100", 2020) + V("EG", "1.1.3.1", "100", 2020)),
        "new_rice_yield_2020": yd("1.1.1.5", 2020),
        "new_cottonseed_change": (V("EG", "1.1.5.3", "100", 2020) / V("EG", "1.1.5.3", "100", 2000) - 1) * 100,
        "new_olive_proc_share_2020": sh(V("EG", "1.1.5.4", "166", 2020), V("EG", "1.1.5.4", "100", 2020)),
        "new_crop_hhi_2020": sum((v / tot) ** 2 for v in hhi_vals),
        "new_soy_import_share_2020": sh(V("EG", "1.1.5.1", "43", 2020), V("EG", "1.1.5.1", "43", 2020) + V("EG", "1.1.5.1", "100", 2020)),
        "new_soy_imports_2020": V("EG", "1.1.5.1", "43", 2020),
        "new_oil_self_supply_2020": sh(ss(OIL, "100", 2020), ss(OIL, "100", 2020) + ss(OIL, "43", 2020)),
        "new_pulse_import_share_2020": sh(ss(PULSES, "43", 2020), ss(PULSES, "43", 2020) + ss(PULSES, "100", 2020)),
        "new_wheat_pc_food_kg_2020": V("EG", "1.1.1.1", "9", 2020) / V("EG", "1.6.1", "85", 2020) * 1000,
        "new_cereal_output_2020": cp20,
        "new_cereal_food_2020": ss(CEREALS, "9", 2020),
        "new_cereal_self_suff_2020": sh(cp20, ss(CEREALS, "9", 2020)),
        "new_maize_feed_share_2020": sh(V("EG", "1.1.1.2", "11", 2020), V("EG", "1.1.1.2", "100", 2020) + V("EG", "1.1.1.2", "43", 2020)),
        "new_wheat_irrig_share_2020": sh(V("EG", "1.1.1.1", "135", 2020), V("EG", "1.1.1.1", "139", 2020)),
        "new_irrig_sum_2020": sum(irr),
        "new_agri_share_land_2020": sh(V("EG", "1.7.1", "118", 2020), V("EG", "1.7.1", "127", 2020)),
        "new_land_pc_m2_2020": V("EG", "1.7.1", "118", 2020) / V("EG", "1.6.1", "85", 2020) * 10000,
        "new_potato_export_ratio_2000": V("EG", "1.1.2.2", "33", 2000) / V("EG", "1.1.2.2", "100", 2000),
        "new_other_pulses_use_ratio_2020": V("EG", "1.1.4.6", "9", 2020) / V("EG", "1.1.4.6", "100", 2020),
        "new_cattle_break_factor": V("EG", "1.2.1.1", "158", 2015) / V("EG", "1.2.1.1", "158", 2014),
        "new_workers_share_active_2020": sh(V("EG", "1.5.1", "54", 2020), V("EG", "1.5.1", "72", 2020)),
        "scen_wheat_food_2030": food30,
        "scen_wheat_area_need_2030": area30,
        "scen_wheat_land_share_2030": sh(area30, V("EG", "1.7.1", "118", 2020)),
        "scen_cereal_pc_2030": cp20 * (1 + gPc) ** (SZ - 2020) / (V("EG", "1.6.1", "85", 2020) * (1 + gPop) ** (SZ - 2020)) * 1000,
        "scen_potato_area_2030": V("EG", "1.1.2.2", "100", 2020) * (1 + cg("1.1.2.2", "100", 2000, 2020)) ** (SZ - 2020) / pot20,
        "scen_soy_imports_2030": V("EG", "1.1.5.1", "43", 2020) * (1 + cg("1.1.5.1", "43", 2000, 2020)) ** (SZ - 2020),
        "scen_land_pc_2030": (V("EG", "1.7.1", "118", 2020) * (1 + cg("1.7.1", "118", 2000, 2020)) ** (SZ - 2020)) /
                             (V("EG", "1.6.1", "85", 2020) * (1 + gPop) ** (SZ - 2020)) * 10000,
        "scen_wheat_import_2030": V("EG", "1.1.1.1", "43", 2020) * (1 + cg("1.1.1.1", "43", 2000, 2020)) ** (SZ - 2020),
    }
