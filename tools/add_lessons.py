#!/usr/bin/env python3
"""Add or replace lessons in lessons.json.

Usage: python3 tools/add_lessons.py lesson1.json [lesson2.json ...]
Each file holds one lesson object with an "id" field, e.g.
"research-ideas-2026-12-23-1". A lesson with an existing id replaces it.

Each lesson shows a picture of what it is about. Set "art" to one of the
objects in s/ (python3 tools/add_lessons.py --art lists them). Without a valid
"art", the closest object is picked from the words in the lesson.
"""
import json, re, sys, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
DB = ROOT / "lessons.json"
REQUIRED = ["id", "deck", "date", "createdAt", "title", "topic", "summary", "sections", "quiz", "source"]
DECKS = {"ideas", "parenting", "ai"}

ART = {re.sub(r"-\d$", "", p.stem) for p in (ROOT / "s").glob("*.webp")}
# object: word starts that suggest it. Titles count most, then topic, then summary.
WORDS = {
 "tvset": "tv screen show cartoon", "sofa": "watch together cuddle", "broccoli": "vegetable veggie picky greens", "carrot": "taste crunch yummy healthy",
 "spoon": "spoon self-feeding feed", "dinner": "meal dinner eat fork", "plate": "portion plate serving", "fruitbasket": "fruit hungry snack grocery", "jug": "pour drink milk water juice",
 "icecream": "dessert treat sweet sugar", "mixing": "cook bake recipe kitchen", "faces": "feeling emotion angry anger mad sad", "umbrella": "tantrum meltdown storm risk fallback safety",
 "lotus": "calm breath patience", "dandelion": "blow breathe", "moon": "bedtime sleep night light", "foxsleep": "nap tired rest", "openbook": "read story book learn knowledge",
 "blocks": "toy block simple subtract", "ballplay": "ball catch serve return", "lion": "rough brave courage", "crown": "pretend imagination dress", "gramophone": "music dance song sing",
 "slide": "outside outdoor playground park", "bearsplay": "hug comfort cuddle", "stars": "praise reward good", "gift": "gift giving share kindness generous", "broom": "chore helper clean tidy",
 "boots": "dress shoes clothes", "footprints": "trace step walk log", "steppingstones": "routine steps gradual habit", "kintsugi": "repair apolog mistake broken", "easel": "draw art paint effort example",
 "stonebridge": "bridge resume connect transition", "clock": "urgen deadline schedule hurry", "hourglass": "wait time async slow timer", "calendar": "date week month day fresh pattern", "dominoes": "consequence chain cascade if-then",
 "piggy": "saving save allowance retirement", "coins": "money cash invest compound wealth", "chart": "stock trading market return portfolio", "bars": "winner few concentration skew", "seesaw": "volatil balance rebalanc",
 "bigwave": "crash chaos sequence recession", "inflate": "inflation bubble real nominal", "pie": "dividend share split divers", "drawers": "store memory organize location", "receipt": "cost bill fee expense invoice tax",
 "card": "credit debt card pay subscription", "register": "checkout price sale", "tags": "pricing discount price offer anchor", "cart": "cart shopper buy choice ecommerce", "truck": "shipping delivery supplier logistics", "box": "return package refund", "boxes": "inventory stock supply demand",
 "rating": "review star reputation", "stampcard": "loyalty progress punch", "trophy": "win auction contest competition", "gears": "effort labor process operation", "scales": "fair compare grade judge loss weigh", "target": "accura consisten precis focus noise",
 "dice": "luck chance probab random skill", "telescope": "forecast predict future outside", "signpost": "decision choose option plan path", "compass": "goal direction value strategy", "flagpeak": "peak summit improve climb achieve", "puzzle": "hidden missing schema fit structured",
 "magnifier": "search find diagnos inspect debug", "speech": "talk ask conversation listen argue opinion negotiat", "mic": "narrate voice commentary", "bulb": "idea insight thinking creativ", "phone": "app phone mobile notification",
 "robots": "agent team subagent multi-agent", "flow": "orchestrat workflow graph parallel pipeline", "code": "code script program sdk", "browser": "browser web page website", "toolbox": "tool skill toolkit", "plug": "mcp connect integration plugin server",
 "badge": "identity auth credential login", "keys": "permission access approve secret key", "gate": "policy guardrail gate allow", "barrier": "limit cap block rate stop", "shield": "secur protect safe attack injection", "dial": "effort level setting tune budget", "spools": "thread session stream",
 "suitcase": "compact context pack move migrat switch", "folder": "file document upload", "envelope": "message email inbox", "checklist": "check verify done test eval", "scissors": "trim concise cut short prune", "paperplane": "fast speed launch send latency",
 "hummingbird": "small haiku quick light", "owl": "advisor expert wise mentor", "beehive": "fan-out batch worker swarm", "lighthouse": "signal monitor status alert observ", "camera": "image photo vision picture",
}
DEFAULT = {"ideas": "bulb", "parenting": "blocks", "ai": "robots"}

def pick_art(l):
    def score(words):
        n = 0
        for w in words.split():
            for text, weight in ((l["title"], 4), (l["topic"], 2), (l["summary"], 1)):
                n += weight * bool(re.search(r"\b" + re.escape(w), text, re.I))
        return n
    best = max((a for a in WORDS if a in ART), key=lambda a: score(WORDS[a]), default=None)
    return best if best and score(WORDS[best]) else DEFAULT[l["deck"]]

def check(l, name):
    missing = [k for k in REQUIRED if k not in l]
    if missing: sys.exit(f"{name}: missing fields {missing}")
    if l["deck"] not in DECKS: sys.exit(f"{name}: unknown deck {l['deck']}")
    if not isinstance(l["createdAt"], (int, float)): sys.exit(f"{name}: createdAt must be a number")
    if not str(l["source"].get("url", "")).startswith("https://"): sys.exit(f"{name}: source.url must be https")
    text = json.dumps(l, ensure_ascii=False)
    if "\u2014" in text: sys.exit(f"{name}: contains an em dash")

if sys.argv[1:] == ["--art"]:
    sys.exit(print(*sorted(ART)))

data = json.loads(DB.read_text())
by_id = {l["id"]: l for l in data["lessons"]}
for f in sys.argv[1:]:
    l = json.loads(pathlib.Path(f).read_text())
    check(l, f)
    if l.get("art") not in ART:
        l["art"] = pick_art(l)
        print(f'{l["id"]}: picture set to "{l["art"]}". If another object fits "{l["title"]}" better, set "art" and run again (--art lists them)')
    print(("replaced " if l["id"] in by_id else "added ") + l["id"])
    by_id[l["id"]] = l
data["lessons"] = sorted(by_id.values(), key=lambda l: (l["date"], l["deck"], l["id"]))
DB.write_text(json.dumps(data, ensure_ascii=False, indent=1) + "\n")
print(f"{len(data['lessons'])} lessons in lessons.json")
