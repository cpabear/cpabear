"""Sample illustration styles for the book, made with GPT Image 2.5 through OpenAI's Batch API.

Every style draws the same two subjects in the same two palettes, so the
styles can be compared side by side at /dev/illustration-styles
(plugins/illustration-styles.ts). The palettes keep to the book's colors and
avoid black, white, and gray, so each picture reads on the white page and on
the near-black page alike.

    python3 content/illustration-styles/generate.py submit    # writes requests.jsonl and starts a batch
    python3 content/illustration-styles/generate.py status    # prints the batch's progress
    python3 content/illustration-styles/generate.py collect   # downloads the results and writes the pictures and manifest.json

The pictures go to static/img/illustration-styles, trimmed and saved as
WebP at 768px, twice the largest size the page shows them. The batch's ID
is kept in .batch.json beside this script (git ignores it). Needs
OPENAI_API_KEY. Low quality and a transparent background, per the
Generated images rules in AGENTS.md.
"""

import base64
import io
import json
import os
import sys
import time
import urllib.request
import uuid

from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
# The pictures go where the site serves them; the plugin keeps them out of
# production builds.
IMAGES = os.path.join(HERE, "..", "..", "static", "img", "illustration-styles")
STATE = os.path.join(HERE, ".batch.json")
MODEL = "gpt-image-2.5-flare"
KEY = os.environ.get("OPENAI_API_KEY", "")
# Images are saved at twice the largest size the gallery shows them (384px).
SAVE_SIZE = 768

SUBJECTS = {
    "bear": "A friendly bear sitting at a small desk, studying an open book, with a short stack of books and a desk lamp beside it.",
    "scale": "A balance scale with its beam level: a small stack of coins on one pan and a closed book on the other.",
}

PALETTES = {
    "green": {
        "label": "One color",
        "colors": ["#00ab4f"],
        "prompt": "Palette: a single color, green #00ab4f, for every mark. Lighter tints of that same green are allowed where the medium needs a softer tone (a wash, a fill, a highlight), but nothing darker than #00ab4f and no other hue.",
    },
    "trio": {
        "label": "Three colors",
        "colors": ["#00ab4f", "#b4efbf", "#fef925"],
        "prompt": "Palette: only three colors: green #00ab4f for lines and main shapes, pale mint #b4efbf for fills and soft tones, and lemon yellow #fef925 for a few small accents. Nothing darker than the green, and no other hue.",
    },
}

COMMON = (
    " The picture will be shown on both a white page and a near-black page, so it contains no black,"
    " no white, no gray, and no dark outlines. The background is fully transparent: no paper, canvas,"
    " fabric, backdrop shape, frame, border, ground line, or cast shadow behind or under the subject."
    " No text, letters, numbers, or words anywhere, including on the book pages and the coins."
    " The subject is centered with even padding."
)

# (slug, label, the style as the prompt describes it)
STYLES = [
    ("pen-and-ink", "Pen and ink", "Pen and ink drawing: confident fine-nib lines with cross-hatching for the shading, like an illustration in a literary magazine."),
    ("risograph", "Risograph", "Risograph print: flat spot-color layers with visible grain, a slight misregistration between the layers, and halftone dot shading."),
    ("watercolor", "Watercolor", "Loose watercolor painting: soft wet-in-wet washes, pigment pooling at the edges of each wash, and a few crisp brush accents."),
    ("linocut", "Linocut", "Linocut block print: bold carved shapes, chunky gouge marks, and solid areas broken by carved texture lines."),
    ("flat-vector", "Flat vector", "Flat vector illustration: simple geometric shapes with solid fills, no outlines, no gradients, and crisp edges."),
    ("monoline", "Monoline", "Monoline line art: one even stroke weight throughout, rounded line caps, open shapes, and no fills."),
    ("one-line", "One-line drawing", "Continuous one-line drawing: the whole picture drawn as a single unbroken, flowing line, minimal and elegant, with no fills."),
    ("screen-print", "Screen print", "Screen print poster style: solid ink shapes, with the tones made of large round halftone dots."),
    ("engraving", "Engraving", "Fine engraving, like an old banknote vignette or an etched book plate: tones built from closely spaced parallel lines and contour lines."),
    ("colored-pencil", "Colored pencil", "Loose colored pencil sketch: light construction lines left in, soft directional shading strokes, and visible hand-drawn energy."),
    ("crayon", "Crayon", "Wax crayon and oil pastel drawing: waxy, textured strokes, playful and a little childlike but tidy."),
    ("gouache", "Gouache", "Gouache painting: opaque, matte areas of flat color with a soft brush texture, simple shapes, editorial style."),
    ("paper-cut", "Paper cut-out", "Layered paper cut-out: shapes cut from colored paper and stacked in layers, with crisp cut edges and no shadows."),
    ("isometric", "Isometric", "Isometric illustration: clean vector forms drawn on a 30-degree isometric grid, with simple flat shading on each face."),
    ("technical", "Technical drawing", "Technical drawing: thin, precise lines with construction circles, center lines, and dimension lines with arrowheads but no numbers, like an engineer's draft."),
    ("stipple", "Stippling", "Stippling: the whole picture rendered in dots of varying density, with no lines."),
    ("mid-century", "Mid-century modern", "Mid-century modern editorial illustration, in the spirit of the 1950s: simplified angular shapes, dry-brush textured fills, and color blocks slightly offset from the line work."),
    ("bauhaus", "Bauhaus geometric", "Bauhaus geometric composition: the subject built only from circles, semicircles, rectangles, and triangles, bold and balanced."),
    ("ink-brush", "Ink brush", "East Asian ink brush painting: expressive brush strokes with dry-brush texture and generous empty space."),
    ("marker-doodle", "Marker doodle", "Hand-drawn marker doodle: friendly, slightly wobbly lines and simple shapes, like a sketchnote."),
    ("embroidery", "Embroidery", "Embroidery: the picture stitched in thread, with satin stitch for the fills and backstitch for the outlines, visible thread texture, and no fabric showing."),
    ("pixel-art", "Pixel art", "Pixel art: a crisp, low-resolution sprite with hard square pixels and no anti-aliasing."),
    ("low-poly", "Low-poly", "Low-poly 3D: the subject built from flat-shaded triangular facets."),
    ("stencil", "Stencil", "Spray-paint stencil: bold silhouette shapes with bridges between the cut areas and a soft overspray along the edges."),
    ("clear-line", "Clear line", "Clear-line comic illustration: uniform, clean outlines and flat colors, with no hatching and no shading."),
    ("origami", "Origami", "Origami: the subject folded from paper, with crisp creases and flat facets."),
    ("clay", "Soft 3D clay", "Soft 3D clay render: rounded, matte, toy-like forms, with gentle shading made from lighter tints rather than darker shades."),
    ("chalk", "Chalk", "Chalk drawing: dusty chalk strokes with soft, broken edges and smudged fills, with no board behind them."),
    ("silhouette", "Cut silhouette", "Cut silhouette: each object one solid shape, with its details cut out as negative space, like a sign or an icon."),
    ("gradient", "Soft gradient", "Modern vector illustration with soft gradients: smooth, rounded shapes, each shaded by a gentle gradient between the palette's colors and tints."),
]


def api(method, path, body=None, raw=False, headers=None):
    req = urllib.request.Request(
        "https://api.openai.com/v1" + path,
        data=body,
        method=method,
        headers={"Authorization": f"Bearer {KEY}", **(headers or {})},
    )
    with urllib.request.urlopen(req, timeout=600) as r:
        data = r.read()
    return data if raw else json.loads(data)


def prompt(style, subject, palette):
    return f"{style} Subject: {SUBJECTS[subject]} {PALETTES[palette]['prompt']}{COMMON}"


def requests():
    for slug, _label, style in STYLES:
        for subject in SUBJECTS:
            for palette in PALETTES:
                yield {
                    "custom_id": f"{slug}--{subject}--{palette}",
                    "method": "POST",
                    "url": "/v1/images/generations",
                    "body": {
                        "model": MODEL,
                        "prompt": prompt(style, subject, palette),
                        "size": "1024x1024",
                        "quality": "low",
                        "background": "transparent",
                        "output_format": "png",
                        "n": 1,
                    },
                }


def submit():
    lines = "".join(json.dumps(r) + "\n" for r in requests())
    open(os.path.join(HERE, "requests.jsonl"), "w").write(lines)
    boundary = uuid.uuid4().hex
    body = (
        f"--{boundary}\r\nContent-Disposition: form-data; name=\"purpose\"\r\n\r\nbatch\r\n"
        f"--{boundary}\r\nContent-Disposition: form-data; name=\"file\"; filename=\"requests.jsonl\"\r\n"
        f"Content-Type: application/jsonl\r\n\r\n{lines}\r\n--{boundary}--\r\n"
    ).encode()
    file = api("POST", "/files", body, headers={"Content-Type": f"multipart/form-data; boundary={boundary}"})
    batch = api(
        "POST",
        "/batches",
        json.dumps({"input_file_id": file["id"], "endpoint": "/v1/images/generations", "completion_window": "24h"}).encode(),
        headers={"Content-Type": "application/json"},
    )
    json.dump({"batch": batch["id"], "input_file": file["id"], "requests": lines.count("\n")}, open(STATE, "w"), indent=2)
    print(batch["id"], batch["status"], lines.count("\n"), "requests")


def status():
    state = json.load(open(STATE))
    b = api("GET", f"/batches/{state['batch']}")
    print(b["status"], json.dumps(b.get("request_counts")), b.get("output_file_id"), b.get("error_file_id"))
    return b


def trim(png):
    """Trim the transparent margin and scale the longest side to SAVE_SIZE."""
    im = Image.open(io.BytesIO(png)).convert("RGBA")
    box = im.getchannel("A").point(lambda a: 255 if a > 8 else 0).getbbox()
    if box:
        im = im.crop(box)
    scale = SAVE_SIZE / max(im.size)
    if scale < 1:
        im = im.resize((round(im.width * scale), round(im.height * scale)), Image.LANCZOS)
    out = io.BytesIO()
    im.save(out, format="WEBP", quality=82, method=6)
    return out.getvalue(), im.size


def collect():
    b = status()
    if not b.get("output_file_id"):
        sys.exit("No output yet")
    raw = api("GET", f"/files/{b['output_file_id']}/content", raw=True)
    os.makedirs(IMAGES, exist_ok=True)
    made, failed = {}, {}
    for line in raw.decode().splitlines():
        r = json.loads(line)
        cid = r["custom_id"]
        resp = r.get("response") or {}
        if resp.get("status_code") != 200:
            failed[cid] = (r.get("error") or resp.get("body", {}).get("error") or {}).get("message", "failed")
            continue
        webp, size = trim(base64.b64decode(resp["body"]["data"][0]["b64_json"]))
        open(os.path.join(IMAGES, cid + ".webp"), "wb").write(webp)
        made[cid] = {"width": size[0], "height": size[1]}
    if b.get("error_file_id"):
        for line in api("GET", f"/files/{b['error_file_id']}/content", raw=True).decode().splitlines():
            r = json.loads(line)
            failed[r["custom_id"]] = json.dumps(r.get("error") or r.get("response"))[:200]
    manifest = {
        "model": MODEL,
        "batch": b["id"],
        "made": time.strftime("%Y-%m-%d", time.gmtime(b.get("completed_at") or time.time())),
        "settings": {"size": "1024x1024", "quality": "low", "background": "transparent"},
        "common": COMMON.strip(),
        "subjects": SUBJECTS,
        "palettes": {k: {"label": v["label"], "colors": v["colors"], "prompt": v["prompt"]} for k, v in PALETTES.items()},
        "styles": [
            {
                "slug": slug,
                "label": label,
                "prompt": style,
                "images": [
                    {"subject": s, "palette": p, "file": f"{slug}--{s}--{p}.webp", **made[f"{slug}--{s}--{p}"]}
                    for s in SUBJECTS
                    for p in PALETTES
                    if f"{slug}--{s}--{p}" in made
                ],
            }
            for slug, label, style in STYLES
        ],
    }
    json.dump(manifest, open(os.path.join(HERE, "manifest.json"), "w"), indent=2)
    open(os.path.join(HERE, "manifest.json"), "a").write("\n")
    print(f"made {len(made)}, failed {len(failed)}")
    for cid, msg in failed.items():
        print("FAILED", cid, msg)


if __name__ == "__main__":
    {"submit": submit, "status": status, "collect": collect}[sys.argv[1]]()
