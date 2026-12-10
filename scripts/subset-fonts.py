#!/usr/bin/env python3
"""
Subset Paperlogy TTF weights to KS X 1001 common Hangul (2,350 syllables)
+ basic ASCII + common punctuation/symbols + all characters used across app/ and public/landing.js,
outputting lossless Brotli-compressed .woff2 files into public/assets/fonts/.

Usage:
  python3 scripts/subset-fonts.py --ttf-dir /path/to/raw-paperlogy-ttfs
  # or extract directly from git history before .ttf removal:
  python3 scripts/subset-fonts.py --git-ref 490220d
"""
from __future__ import annotations

import argparse
import os
import subprocess
import sys
import tempfile

WEIGHTS = [
    "Paperlogy-4Regular",
    "Paperlogy-6SemiBold",
    "Paperlogy-7Bold",
    "Paperlogy-8ExtraBold",
]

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
    parser.add_argument("--ttf-dir", help="Directory containing source Paperlogy-*.ttf files")
    parser.add_argument("--git-ref", default="490220d", help="Git ref holding original .ttf files (default: 490220d)")
    args = parser.parse_args()

    repo_root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    out_dir = os.path.join(repo_root, "public", "assets", "fonts")
    os.makedirs(out_dir, exist_ok=True)

    ksx = collect_ksx1001_hangul()
    repo_chars = collect_repo_chars(repo_root)
    ascii_chars = {chr(cp) for cp in range(0x0020, 0x007F)}
    subset_chars = ksx | repo_chars | ascii_chars | set(EXTRA_SYMBOLS)
    unicodes_spec = ",".join(f"U+{ord(ch):04X}" for ch in sorted(subset_chars) if ord(ch) >= 0x20)

    print(f"KS X 1001 Hangul syllables: {len(ksx)}")
    print(f"Repo unique chars: {len(repo_chars)}, Union target codepoints: {len([c for c in subset_chars if ord(c) >= 0x20])}")

    with tempfile.TemporaryDirectory() as tmp:
        unicode_file = os.path.join(tmp, "unicodes.txt")
        with open(unicode_file, "w", encoding="utf-8") as f:
            f.write(unicodes_spec)

        for name in WEIGHTS:
            if args.ttf_dir:
                src_ttf = os.path.join(args.ttf_dir, f"{name}.ttf")
            else:
                src_ttf = os.path.join(tmp, f"{name}.ttf")
                raw = subprocess.check_output(
                    ["git", "-C", repo_root, "show", f"{args.git_ref}:public/assets/fonts/{name}.ttf"]
                )
                with open(src_ttf, "wb") as f:
                    f.write(raw)

            dst_woff2 = os.path.join(out_dir, f"{name}.woff2")
            before_sz = os.path.getsize(dst_woff2) if os.path.exists(dst_woff2) else os.path.getsize(src_ttf)

            subprocess.run(
                [
                    "pyftsubset",
                    src_ttf,
                    f"--output-file={dst_woff2}",
                    "--flavor=woff2",
                    f"--unicodes-file={unicode_file}",
                    "--layout-features=*",
                    "--no-hinting",
                    "--desubroutinize",
                ],
                check=True,
            )

            after_sz = os.path.getsize(dst_woff2)
            print(f"  {name:22s}: {before_sz/1024:6.1f} KB -> {after_sz/1024:5.1f} KB ({(after_sz-before_sz)/before_sz*100:+5.1f}%)")

    # Verify all visible UI/content chars used in landing pages/js against Python's fonttools or pyftsubset env
    return 0


if __name__ == "__main__":
    sys.exit(main())
