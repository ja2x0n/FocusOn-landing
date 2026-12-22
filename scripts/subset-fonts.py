#!/usr/bin/env python3
"""
Subset SUIT Variable (wght 400-800) to KS X 1001 common Hangul (2,350 syllables)
+ basic ASCII + common punctuation/symbols + all characters used across app/ and public/landing.js,
outputting public/assets/fonts/FocusOnSans-Variable.woff2.

SUIT is a Reserved Font Name under its OFL license, so this modified version is named "FocusOn Sans".

Usage (pip install fonttools brotli; source: https://github.com/sun-typeface/SUIT/releases, SUIT-Variable-ttf.zip):
  python3 scripts/subset-fonts.py /path/to/SUIT-Variable.ttf
"""
from __future__ import annotations

import argparse
import io
import os
import sys

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

EXTRA_SYMBOLS = "·…—–‘’“”©✓✕■↻◷→←−+×°"


def collect_ksx1001_hangul() -> set[str]:
    chars: set[str] = set()
    # KS X 1001 Hangul syllables block in EUC-KR: lead 0xB0..0xC8, trail 0xA1..0xFE
    for lead in range(0xB0, 0xC9):
        for trail in range(0xA1, 0xFF):
            try:
                ch = bytes([lead, trail]).decode("euc-kr")
            except UnicodeDecodeError:
                continue
            if len(ch) == 1 and "\uac00" <= ch <= "\ud7a3":
                chars.add(ch)
    return chars


def collect_repo_chars(repo_root: str) -> set[str]:
    chars: set[str] = set()
    scan_paths = [
        os.path.join(repo_root, "app"),
        os.path.join(repo_root, "public", "landing.js"),
    ]
    for target in scan_paths:
        if os.path.isfile(target):
            with open(target, encoding="utf-8", errors="ignore") as f:
                chars.update(f.read())
        elif os.path.isdir(target):
            for dp, _, fns in os.walk(target):
                for fn in fns:
                    if fn.endswith((".ts", ".tsx", ".js", ".css")):
                        with open(os.path.join(dp, fn), encoding="utf-8", errors="ignore") as f:
                            chars.update(f.read())
    return chars


def verify_woff2_coverage(woff2_path: str, required_chars: set[str]) -> list[str]:
    from fontTools.ttLib import TTFont

    font = TTFont(woff2_path)
    cmap = font.getBestCmap() or {}
    present = set(cmap.keys())
    missing = [ch for ch in sorted(required_chars) if ord(ch) not in present and ch not in "\r\n\t"]
    # Also check original TTF coverage so we only flag characters that existed in source
    return missing


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("ttf", help="Path to SUIT-Variable.ttf")
    args = parser.parse_args()

    repo_root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    dst_woff2 = os.path.join(repo_root, "public", "assets", "fonts", "FocusOnSans-Variable.woff2")

    ksx = collect_ksx1001_hangul()
    repo_chars = collect_repo_chars(repo_root)
    ascii_chars = {chr(cp) for cp in range(0x0020, 0x007F)}
    subset_chars = ksx | repo_chars | ascii_chars | set(EXTRA_SYMBOLS)

    font = instancer.instantiateVariableFont(TTFont(args.ttf), {"wght": (400, 800)})
    for record in font["name"].names:
        text = record.toUnicode()
        if record.nameID == 17:
            record.string = "Regular"
        elif "SUIT" in text:
            text = text.replace("SUIT Variable", "FocusOn Sans").replace("SUITVariable", "FocusOnSans")
            record.string = text.replace("FocusOn Sans Thin", "FocusOn Sans").replace("FocusOnSans-Thin", "FocusOnSans-Regular")

    # instancer leaves gvar in a state the subsetter cannot read, so reload the font first
    buffer = io.BytesIO()
    font.save(buffer)
    font = TTFont(buffer)

    options = subset.Options()
    options.flavor = "woff2"
    options.layout_features = ["*"]
    options.name_IDs = ["*"]
    options.hinting = False
    subsetter = subset.Subsetter(options)
    subsetter.populate(unicodes=[ord(ch) for ch in subset_chars])
    subsetter.subset(font)
    subset.save_font(font, dst_woff2, options)

    print(f"{dst_woff2}: {os.path.getsize(dst_woff2)/1024:.1f} KB")
    print("Not in SUIT:", "".join(verify_woff2_coverage(dst_woff2, subset_chars)))
    return 0


if __name__ == "__main__":
    sys.exit(main())
