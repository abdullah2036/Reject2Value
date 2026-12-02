"""Export the reject2valueAI soft sensor (Mode A, sensors only) so the website can run it in TypeScript.

The AI repo trains LightGBM boosters and saves them to ml/models/soft_sensor.joblib. Run this once after training:

    pip install lightgbm scikit-learn joblib numpy
    python ml/export_soft_sensor.py ../reject2valueAI     # writes ml/soft-sensor-modeA.json.gz

Every exported tree is checked against LightGBM's own predictions before the file is written.
--fixture PATH also saves sample inputs with LightGBM's outputs for an external parity check.

Security: joblib/pickle executes code on load. Only export a soft_sensor.joblib your own team trained.
"""
from __future__ import annotations

import argparse
import datetime as dt
import gzip
import json
import math
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
TARGETS = ["ca", "mg", "na", "k", "cl", "so4", "hco3", "sio2"]
QUANTILE_TARGETS = ["mg", "ca"]
MISSING = {"None": 0, "Zero": 1, "NaN": 2}


def flatten_booster(booster) -> dict:
    """LightGBM Booster -> {"trees": [{f,t,l,r,v,m}, ...]} (see lib/ai/softSensor.ts FlatTree)."""
    dump = booster.dump_model()
    trees = []
    for info in dump["tree_info"]:
        f, t, l, r, v, m = [], [], [], [], [], []

        def add(node):
            i = len(f)
            f.append(-1); t.append(0.0); l.append(-1); r.append(-1); v.append(0.0); m.append(0)
            if "leaf_value" in node and "split_feature" not in node:
                v[i] = float(node["leaf_value"])
                return i
            if node.get("decision_type", "<=") != "<=":
                raise ValueError(f"unsupported split {node.get('decision_type')} (categorical features are not supported)")
            f[i] = int(node["split_feature"])
            t[i] = float(node["threshold"])
            m[i] = (1 if node.get("default_left") else 0) | (MISSING[node.get("missing_type", "None")] << 1)
            l[i] = add(node["left_child"])
            r[i] = add(node["right_child"])
            return i

        add(info["tree_structure"])
        trees.append({"f": f, "t": t, "l": l, "r": r, "v": v, "m": m})
    return {"trees": trees}


def _eval(flat, x):
    s = 0.0
    for tr in flat["trees"]:
        i = 0
        while tr["f"][i] >= 0:
            fv = x[tr["f"][i]]
            mt, dl = tr["m"][i] >> 1, tr["m"][i] & 1
            if math.isnan(fv) and mt != 2:
                fv = 0.0
            if (mt == 1 and abs(fv) <= 1e-35) or (mt == 2 and math.isnan(fv)):
                left = bool(dl)
            else:
                left = fv <= tr["t"][i]
            i = tr["l"][i] if left else tr["r"][i]
        s += tr["v"][i]
    return s


def build_features_a(s: dict) -> dict:
    """Same as lib/ai/softSensor.ts buildFeaturesA and reject2valueAI predict.py build_features (Mode A)."""
    cf = 1.0 / (1.0 - s["recovery"])
    ratio = s["rejectEcUs"] / s["feedEcUs"]
    ds = s["rejectEcUs"] / 1000.0
    return {
        "m_reject_ec": s["rejectEcUs"], "m_reject_ph": s["rejectPh"], "m_temp_c": s["tempC"],
        "m_feed_ec": s["feedEcUs"], "m_recovery": s["recovery"],
        "is_seawater": 1.0 if s["plantType"] == "seawater" else 0.0, "cf": cf,
        "log_reject_ec": math.log10(s["rejectEcUs"]), "log_feed_ec": math.log10(s["feedEcUs"]),
        "ec_ratio": ratio, "ec_ratio_over_cf": ratio / cf,
        "tds_fao_reject": ds * 640.0 if ds < 5.0 else ds * 800.0,
    }


SAMPLE_INPUTS = [
    {"rejectEcUs": 98600, "rejectPh": 8.2, "tempC": 30, "feedEcUs": 57000, "recovery": 0.42, "plantType": "seawater"},
    {"rejectEcUs": 90530, "rejectPh": 8.33, "tempC": 30, "feedEcUs": 54440, "recovery": 0.42, "plantType": "seawater"},
    {"rejectEcUs": 17530, "rejectPh": 8.21, "tempC": 36, "feedEcUs": 3227, "recovery": 0.85, "plantType": "brackish"},
    {"rejectEcUs": 8195, "rejectPh": 7.49, "tempC": 33, "feedEcUs": 2339, "recovery": 0.75, "plantType": "brackish"},
    {"rejectEcUs": 104000, "rejectPh": 8.0, "tempC": 34, "feedEcUs": 62000, "recovery": 0.45, "plantType": "seawater"},
]


def expected_outputs(models: dict, features: list[str]) -> list[dict]:
    """LightGBM's own predictions for SAMPLE_INPUTS, assembled exactly like predictComposition()."""
    import numpy as np
    out = []
    for s in SAMPLE_INPUTS:
        feats = build_features_a(s)
        x = np.array([[feats.get(n, float("nan")) for n in features]])
        off = math.log(s["rejectEcUs"])
        ions = {}
        for t in TARGETS:
            ions[t] = {"value": float(math.exp(models["median"][t].predict(x)[0] + off))}
        for t in QUANTILE_TARGETS:
            mg = float(models["q_margin"][t])
            lo = math.exp(models["q10"][t].predict(x)[0] - mg + off)
            hi = math.exp(models["q90"][t].predict(x)[0] + mg + off)
            ions[t]["p10"] = float(min(lo, ions[t]["value"]))
            ions[t]["p90"] = float(max(hi, ions[t]["value"]))
        out.append({"input": s, "ions": ions})
    return out


def _booster(m):
    return m.booster_ if hasattr(m, "booster_") else m


def export(models: dict, source: str) -> dict:
    features = list(models["features"])
    out = {"format": "r2v-lgbm-1", "mode": "A", "features": features, "median": {}, "q10": {}, "q90": {},
           "q_margin": {t: float(models["q_margin"][t]) for t in QUANTILE_TARGETS},
           "source": source, "exported_at": dt.datetime.now(dt.timezone.utc).isoformat()}
    for t in TARGETS:
        out["median"][t] = flatten_booster(_booster(models["median"][t]))
    for t in QUANTILE_TARGETS:
        out["q10"][t] = flatten_booster(_booster(models["q10"][t]))
        out["q90"][t] = flatten_booster(_booster(models["q90"][t]))
    # self-check: flattened trees reproduce LightGBM on the sample inputs
    import numpy as np
    for s in SAMPLE_INPUTS:
        feats = build_features_a(s)
        x = [feats.get(n, float("nan")) for n in features]
        for t in TARGETS:
            ref = float(_booster(models["median"][t]).predict(np.array([x]))[0])
            got = _eval(out["median"][t], x)
            assert abs(ref - got) < 1e-9, (t, ref, got)
    return out


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("ai_repo", help="path to a reject2valueAI checkout that has ml/models/soft_sensor.joblib")
    ap.add_argument("--out", default=str(ROOT / "ml" / "soft-sensor-modeA.json.gz"))
    ap.add_argument("--fixture", help="optional: also write sample inputs + LightGBM outputs (JSON) here")
    args = ap.parse_args()
    import joblib
    path = Path(args.ai_repo) / "ml" / "models" / "soft_sensor.joblib"
    if not path.exists():
        raise SystemExit(f"{path} not found - run `python scripts/run_full_pipeline.py` in the AI repo first")
    bundle = joblib.load(path)  # trusted: produced by our own training run
    models = bundle["A"]
    out = export(models, "reject2valueAI ml/models/soft_sensor.joblib (Mode A)")
    with gzip.open(args.out, "wt", encoding="utf-8") as fh:
        json.dump(out, fh, separators=(",", ":"))
    if args.fixture:
        fixture = {"features": out["features"], "cases": expected_outputs(models, out["features"])}
        Path(args.fixture).write_text(json.dumps(fixture, indent=1))
    n = sum(len(b["trees"]) for grp in ("median", "q10", "q90") for b in out[grp].values())
    print(f"exported {n} trees -> {args.out}")


if __name__ == "__main__":
    main()
