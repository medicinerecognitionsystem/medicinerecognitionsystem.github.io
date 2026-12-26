"""Writes js/data.js, the answers for each photo that index.html shows.

    python build_data.py

Reads the per-photo files of the Performance repository, which must be next to this one.
"""

import csv
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent
NAMES = ("MedicineRecognitionSystem-Performance", "MedicineRecognitionSystem Performance")
RESULTS = next((HERE.parent / n for n in NAMES if (HERE.parent / n).is_dir()), None)
FILES = {
    "v0": "v0/per-photo/held-out-{}-photos.csv",
    "v1": "v1/per-photo/held-out-{}-photos.csv",
    "v2": "v2/per-photo/held-out-{}-photos-rapidocr.csv",
    "v3": "v3/per-photo/held-out-{}-photos-web-page.csv",
}


def main() -> None:
    if RESULTS is None:
        raise SystemExit(f"Clone MedicineRecognitionSystem-Performance into {HERE.parent} first.")
    photos: dict[str, dict] = {}
    for version, files in FILES.items():
        for kind in ("web", "phone"):
            with open(RESULTS / files.format(kind), encoding="utf-8-sig", newline="") as file:
                for row in csv.DictReader(file):
                    photo = photos.setdefault(row["photo"], {
                        "photo": row["photo"].removesuffix(".jpg"),
                        "kind": kind,
                        "packet": row["label_ingredients"].replace("+", ", "),
                    })
                    named = row[f"{version}_matched_names"].replace(" + ", ", ").replace("+", ", ")
                    photo[version] = [row["verdict"], named]
    assert len(photos) == 143 and all(len(p) == 7 for p in photos.values())
    lines = ",\n".join(json.dumps(p, ensure_ascii=False) for p in photos.values())
    (HERE / "js" / "data.js").write_text(
        f"// Written by build_data.py. Do not edit by hand.\nconst PHOTOS = [\n{lines}\n];\n",
        encoding="utf-8", newline="\n")
    print(f"{len(photos)} photos written to js/data.js")


if __name__ == "__main__":
    main()
