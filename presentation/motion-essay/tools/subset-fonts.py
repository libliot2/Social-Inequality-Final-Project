#!/usr/bin/env python3
"""Subset the bundled OFL fonts to the characters this film actually uses.

Run after changing any on-screen text (names in team.js included):
    python3 -m pip install fonttools brotli      # once
    python3 tools/subset-fonts.py

Source fonts live in assets/fonts/src/ (not committed: 100+ MB). Download them
once from the URLs in assets/fonts/README.md. The subset WOFF2 files written to
assets/fonts/ are what the film loads; they are committed.
"""
import pathlib
import re
import sys

from fontTools import subset
from fontTools.ttLib import TTFont

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / "assets" / "fonts" / "src"
OUT = ROOT / "assets" / "fonts"

# every character that can reach the screen: scene code, data, team, player UI
files = list((ROOT / "src").rglob("*.js")) + list((ROOT / "player").glob("*.*"))
text = "".join(p.read_text(encoding="utf-8") for p in files)
ascii_set = "".join(chr(c) for c in range(0x20, 0x7F))
extra = "£¥€×÷−–—…·•“”‘’「」『』《》〈〉【】（）！？：；，。、％‰°±≈≠≤≥→←↑↓↗↘✓✗★☆●○◆◇■□▲△▶◀①②③④⑤⑥"
cjk = "".join(sorted(set(ch for ch in text if ord(ch) > 0x7F)))
latin_only = ascii_set + extra

JOBS = [
    # (source file, output name, characters, keep variations)
    ("NotoSerifSC.ttf", "essay-serif.woff2", ascii_set + extra + cjk, True),
    ("NotoSansSC.ttf", "essay-sans.woff2", ascii_set + extra + cjk, True),
    ("LXGWWenKai-Regular.ttf", "essay-hand.woff2", ascii_set + extra + cjk, False),
    ("Inter.ttf", "essay-num.woff2", latin_only, True),
    ("SourceSerif4.ttf", "essay-latin-serif.woff2", latin_only, True),  # English film: Latin serif with proper quotes
    ("IBMPlexMono-Regular.ttf", "essay-mono.woff2", latin_only, False),
    ("IBMPlexMono-Medium.ttf", "essay-mono-500.woff2", latin_only, False),
]

missing = [j[0] for j in JOBS if not (SRC / j[0]).exists()]
if missing:
    sys.exit(f"Missing source fonts in {SRC}: {', '.join(missing)} (see assets/fonts/README.md)")

for src, out, chars, _ in JOBS:
    font = TTFont(SRC / src)
    opts = subset.Options()
    opts.flavor = "woff2"
    opts.layout_features = ["*"]
    opts.hinting = False
    opts.desubroutinize = True
    opts.name_IDs = ["*"]
    opts.notdef_outline = True
    sub = subset.Subsetter(opts)
    sub.populate(text=chars)
    sub.subset(font)
    font.flavor = "woff2"
    font.save(OUT / out)
    print(f"{out:24s} {len(set(chars)):5d} chars  {(OUT / out).stat().st_size / 1024:8.1f} KB")
print(f"CJK characters in use: {len(cjk)}")
