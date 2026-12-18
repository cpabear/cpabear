"""Generate the circular logo candidates with GPT Image 2.6 (PNG output, transparent background, low quality)."""
import base64, json, os, sys, time, urllib.request, urllib.error
from concurrent.futures import ThreadPoolExecutor

OUT = sys.argv[1]
KEY = os.environ["OPENAI_API_KEY"]

COMMON = (
    " The circle is the outer shape of the whole mark: everything sits inside or on one circle, and the area outside the circle is fully transparent."
    " The subject is a bear only: no books, no props, no scenery, and no other objects."
    " Logo mark only: no text, no letters, no numbers, no words, no initials, no watermark."
    " Flat bold shapes, at most two colors, no gradients, no fine detail, no thin lines, no texture."
    " It must stay recognizable as a bear at 16 to 32 pixels, like a favicon or app icon."
    " The circle fills the canvas with a small even margin."
)

LOGOS = {
    1: ("knockout-disc", "Circular logo: a solid charcoal disc with the silhouette of a bear walking in side profile cut out of it as negative space, so the bear shows through as transparent."),
    2: ("ring-walking-bear", "Circular logo: a thick charcoal ring with a solid charcoal silhouette of a bear walking in side profile inside it, the bear's feet resting on the inner edge of the ring."),
    3: ("monoline-ring", "Circular monoline logo: one even, heavy stroke weight throughout, charcoal on transparent, a simple bear walking in profile drawn with rounded line caps inside a circle drawn with the same stroke."),
    4: ("head-in-circle", "Circular logo: a front-facing bear head whose round face fills the circle, the two round ears breaking just past the top of the circle, solid dark brown with small cream eyes and a cream muzzle."),
    5: ("rising-bear", "Circular logo: a solid navy disc with the head and shoulders of a bear in profile rising from the bottom edge, the bear in cream, as if the bear is coming over a hill."),
    6: ("curled-sleeper", "Circular logo: a bear curled up asleep so its body forms the circle itself, nose tucked against its back paw, solid warm brown silhouette with a few bold cream negative-space lines for the ear and eye."),
    7: ("navy-cream-profile", "Circular badge logo: a navy disc with a cream bear head in side profile facing right, simple bold shapes, the ear, eye, and snout defined by clean silhouette edges."),
    8: ("geometric-circles", "Circular geometric logo: a front-facing bear head built only from circles, a large circle for the face, two smaller circles for the ears, and a circle for the snout, solid black with one accent color, perfectly symmetric."),
    9: ("ring-path", "Circular logo: a thick forest green ring with a small solid forest green bear walking along the inside of the bottom of the ring, as if the ring were a path, lots of open space above it."),
    10: ("two-color-badge", "Circular two-color badge logo: a honey amber disc with a dark brown bear standing on all fours in side profile, centered, with a thin gap of transparency between a dark brown outer ring and the disc."),
    11: ("minimal-face", "Circular minimal logo: a solid dark brown disc showing only a bear's face: two round ears on top of the disc, two small round eyes, and an oval nose, in cream, nothing else."),
    12: ("seal-standing", "Circular seal logo: a solid black disc with a white bear standing upright on its hind legs in side profile, bold and heraldic but simple, no ornaments and no lettering band."),
    13: ("diagonal-split", "Circular duotone logo: a disc split diagonally into navy and teal halves, with a bear head in profile whose silhouette crosses the split, the bear's color inverting across the line."),
    14: ("breakout-ring", "Circular logo: an open charcoal ring with a gap at the top right, where the head of a bear in profile pushes out past the ring, the rest of the bear's body inside the ring."),
    15: ("concentric-head", "Circular logo: concentric circular bands of charcoal and transparency forming a front-facing bear head, the outermost band also forming two round ears, bold and simple like a target."),
    16: ("sticker-face", "Circular sticker logo: a friendly round bear face with a thick dark outline, light honey fill, small dark eyes, and a dark nose, the face itself being the circle with ears on top."),
    17: ("standing-front", "Circular logo: a solid forest green disc with a cream bear standing upright facing the viewer, arms relaxed, a simple symmetric silhouette."),
    18: ("swiss-silhouette-disc", "Circular Swiss minimalist logo: a solid black silhouette of a bear standing on all fours in side profile, smooth simplified curves, placed inside a bold black ring with even space around it."),
    19: ("amber-profile", "Circular logo: a solid honey amber disc with the dark brown silhouette of a bear's head in profile whose neck forms a bold curve along the lower edge, minimal and warm."),
    20: ("monoline-head", "Circular monoline logo: a heavy, even stroke in charcoal drawing a front-facing bear head inside a circle of the same stroke weight, the ears sharing the circle's line, rounded caps, no fills."),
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
    name = f"circle-{i:02d}-{slug}"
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
            with open(os.path.join(OUT, name + ".png"), "wb") as f:
                f.write(png)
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
