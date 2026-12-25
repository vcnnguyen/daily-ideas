#!/usr/bin/env python3
"""Add or replace books in the Daily Book app.

Usage: python3 tools/add_book.py book1.json [book2.json book3.json]
Checks the fields and word limits (so each part fits its page), saves
books/data/<id>.json (id is <date>-1, -2 or -3) and rebuilds books/data/index.json.
"""
import json, re, sys, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
DATA = ROOT / "books/data"
MOTIFS = set(re.findall(r"^  (\w+): \(\) =>", (ROOT / "books/art.js").read_text(), re.M))
CLOTH = {"blue", "red", "yellow", "cream", "green", "pink"}
errs = []
def need(ok, msg):
    if not ok: errs.append(msg)
def words(x): return len((" ".join(x) if isinstance(x, list) else x).split())
def cap(x, n, name): need(0 < words(x) <= n, f"{name}: {words(x)} words, limit {n}")

def shelf(): return DATA.glob("????-??-??*.json")

def add(name):
    errs.clear()
    b = json.loads(pathlib.Path(name).read_text())
    keys = ["id", "date", "title", "author", "year", "topic", "cloth", "art", "inShort", "ideas", "recall", "caution", "sources"]
    missing = [k for k in keys if k not in b]
    if missing: sys.exit(f"{name}: missing fields {missing}")
    need(re.fullmatch(r"\d{4}-\d\d-\d\d", b["date"]) and re.fullmatch(re.escape(b["date"]) + r"(-[1-3])?", b["id"]), "date must be YYYY-MM-DD and id must be <date>-1, -2 or -3")
    need(b["cloth"] in CLOTH, f"cloth must be one of {sorted(CLOTH)}")
    need(5 <= len(b["ideas"]) <= 8, "need 5 to 8 ideas")
    arts = [b["art"]] + [i.get("art", "") for i in b["ideas"]]
    for a in arts: need(a in MOTIFS, f"no motif called {a!r}; choose from {sorted(MOTIFS)}")
    need(len(set(arts[1:])) == len(arts[1:]), "each idea needs its own motif")
    cap(b["inShort"], 105, "inShort"); cap(b["caution"], 80, "caution")
    need(len(b["recall"]) == 3, "need 3 recall questions"); cap(b["recall"], 75, "recall")
    for n, i in enumerate(b["ideas"], 1):
        t = f"idea {n}"
        gone = [k for k in ("title", "idea", "examples", "use", "tryToday") if k not in i]
        if gone: errs.append(f"{t}: missing {gone}"); continue
        cap(i["title"], 6, t + " title"); cap(i["idea"], 90, t + " idea"); cap(i["tryToday"], 24, t + " tryToday")
        need(len(i["examples"]) == 2, t + ": need 2 examples"); need(len(i["use"]) == 2, t + ": need 2 uses")
        for e in i["examples"]: cap(e["title"], 7, t + " example title"); cap(e["text"], 58, t + " example")
        for u in i["use"]: cap(u["where"], 5, t + " use label"); cap(u["text"], 42, t + " use")
    need(len(b["sources"]) >= 2, "need at least 2 sources")
    for s in b["sources"]: need(s["url"].startswith("https://"), "source urls must be https")
    need("\u2014" not in json.dumps(b, ensure_ascii=False), "contains an em dash")
    others = [json.loads(p.read_text()) for p in shelf() if p.stem != b["id"]]
    need(b["title"].lower() not in {o["title"].lower() for o in others}, "this title is already on the shelf")
    need(b["cloth"] not in {o["cloth"] for o in others if o["date"] == b["date"]}, "another book today already has this cover color")
    if errs: sys.exit(f"{name}, fix these:\n- " + "\n- ".join(errs))
    (DATA / f"{b['id']}.json").write_text(json.dumps(b, ensure_ascii=False, indent=1) + "\n")
    print("saved", b["id"], b["title"])

if len(sys.argv) < 2: sys.exit(__doc__)
for f in sys.argv[1:]: add(f)
idx = sorted((json.loads(p.read_text()) for p in shelf()), key=lambda o: (o["date"], o["id"]))
(DATA / "index.json").write_text(json.dumps({"books": [{k: o[k] for k in ("id", "date", "title", "author", "topic", "cloth", "art")} for o in idx]}, ensure_ascii=False, indent=1) + "\n")
print(f"{len(idx)} books on the shelf")
