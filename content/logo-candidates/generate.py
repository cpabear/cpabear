"""Regenerate the logo candidates with GPT Image 2.6 (PNG output, transparent background, low quality)."""
import base64, json, os, re, sys, time, urllib.request, urllib.error
from concurrent.futures import ThreadPoolExecutor

OUT = sys.argv[1]
KEY = os.environ["OPENAI_API_KEY"]

COMMON = (
    " The subject is a bear only: no books, no props, and no other objects."
    " Logo mark only: no text, no letters, no numbers, no words, no initials, no watermark."
    " Transparent background: no background color and no backdrop square, circle, or frame behind the mark."
    " Centered with even padding, clean shapes that read well at small sizes."
)

LOGOS = {
    2: ("monoline", "Minimal monoline logo: one continuous line of even weight drawing a bear walking in profile, rounded line caps, charcoal gray stroke only, no fills."),
    5: ("swiss-silhouette", "Swiss minimalist logo: solid black silhouette of a bear standing on all fours in side profile, smooth simplified curves, perfectly balanced proportions."),
}

def call(i, slug, prompt):
    model = "gpt-image-2.6-flare" if i % 2 == 1 else "gpt-image-2.6-sunburst"
    body = {
        "model": model,
        "prompt": prompt + COMMON,
        "output_format": "png",
        "quality": "low",
        "size": "1024x1024",
        "background": "transparent",
        "n": 1,
    }
    name = f"logo-{i:02d}-{slug}"
    for attempt in range(5):
        try:
            req = urllib.request.Request(
                "https://api.openai.com/v1/images/generations",
                data=json.dumps(body).encode(),
                headers={"Authorization": f"Bearer {KEY}", "Content-Type": "application/json"},
            )
            with urllib.request.urlopen(req, timeout=420) as r:
                d = json.load(r)
            png = base64.b64decode(d["data"][0]["b64_json"])
            open(os.path.join(OUT, name + ".png"), "wb").write(png)
            meta = {k: v for k, v in d.items() if k != "data"}
            print(f"OK {name} {model} {len(png)}B", flush=True)
            return {"file": name + ".png", "model": model, "prompt": prompt + COMMON, "response": meta}
        except urllib.error.HTTPError as e:
            msg = e.read().decode()[:300]
            print(f"HTTP {e.code} {name} attempt {attempt+1}: {msg}", flush=True)
            if e.code < 500 and e.code != 429:
                return {"file": None, "name": name, "error": msg}
        except Exception as e:
            print(f"ERR {name} attempt {attempt+1}: {e}", flush=True)
        time.sleep(5 * (attempt + 1))
    return {"file": None, "name": name, "error": "retries exhausted"}

only = set(int(x) for x in sys.argv[2].split(",")) if len(sys.argv) > 2 else None
jobs = [(i, s, p) for i, (s, p) in LOGOS.items() if not only or i in only]
with ThreadPoolExecutor(max_workers=6) as ex:
    results = list(ex.map(lambda a: call(*a), jobs))
mf = os.path.join(OUT, "manifest.json")
old = json.load(open(mf)) if os.path.exists(mf) else []
byname = {r.get("file") or r.get("name"): r for r in old}
for r in results:
    byname[r.get("file") or r.get("name")] = r
json.dump(sorted(byname.values(), key=lambda r: r.get("file") or r.get("name")), open(mf, "w"), indent=2)
print("DONE", sum(1 for r in results if r.get("file")), "of", len(results))
