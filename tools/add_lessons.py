#!/usr/bin/env python3
"""Add or replace lessons in lessons.json.

Usage: python3 tools/add_lessons.py lesson1.json [lesson2.json ...]
Each file holds one lesson object with an "id" field, e.g.
"research-ideas-2026-12-23-1". A lesson with an existing id replaces it.
"""
import json, sys, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
DB = ROOT / "lessons.json"
REQUIRED = ["id", "deck", "date", "createdAt", "title", "topic", "summary", "sections", "quiz", "source"]
DECKS = {"ideas", "parenting", "ai"}

def check(l, name):
    missing = [k for k in REQUIRED if k not in l]
    if missing: sys.exit(f"{name}: missing fields {missing}")
    if l["deck"] not in DECKS: sys.exit(f"{name}: unknown deck {l['deck']}")
    if not isinstance(l["createdAt"], (int, float)): sys.exit(f"{name}: createdAt must be a number")
    if not str(l["source"].get("url", "")).startswith("https://"): sys.exit(f"{name}: source.url must be https")
    text = json.dumps(l, ensure_ascii=False)
    if "\u2014" in text: sys.exit(f"{name}: contains an em dash")

data = json.loads(DB.read_text())
by_id = {l["id"]: l for l in data["lessons"]}
for f in sys.argv[1:]:
    l = json.loads(pathlib.Path(f).read_text())
    check(l, f)
    print(("replaced " if l["id"] in by_id else "added ") + l["id"])
    by_id[l["id"]] = l
data["lessons"] = sorted(by_id.values(), key=lambda l: (l["date"], l["deck"], l["id"]))
DB.write_text(json.dumps(data, ensure_ascii=False, indent=1) + "\n")
print(f"{len(data['lessons'])} lessons in lessons.json")
