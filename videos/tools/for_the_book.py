#!/usr/bin/env python3
"""Writes a video's slide as a figure for its chapter.

    python videos/tools/for_the_book.py reg/6.4/window/3     # one slide, by its ID
    python videos/tools/for_the_book.py reg/6.4/window       # every slide of a scene
    python videos/tools/for_the_book.py reg/6.4              # every slide of a video
    python videos/tools/for_the_book.py --used               # the figures in the chapters that came from slides, and whether the slides are still there

A slide and a figure are written in the same way (see Drawings in AGENTS.md), but a slide waits for the voice. So this takes
out the cues, and the marks that go as the voice moves on, and keeps those with a star, which stay. What it prints is a start:
write the "text:" line and a title that stands alone, drop what the chapter says beside it, and look at it at both widths."""
import re, sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
CUE = r"@[a-z]\w*(?:[+-][\d.]+)?"
MARK = re.compile(rf"(__|\(\()(?:({CUE})(?:=([a-z]+))?!?(\*)?\s+)?((?:(?!\1|\)\)).)+?)(__|\)\))(?!\))")


def plain(line):
    """A line with no cues, and with only the marks that stay."""
    def mark(m):
        opened, _, style, star, words, closed = m.groups()
        return f"{opened}{f'={style} ' if style and style != 'line' else ''}{words}{closed}" if star else words
    line = MARK.sub(mark, line)
    line = re.sub(r"\((hl|mark)@\w+(?:[+-][\d.]+)?(?:=\w+)?\)\s*", lambda m: "(mark) " if m[1] == "mark" else "", line)
    line = re.sub(r"\(hl\)\s*", "", line)
    line = re.sub(r' (?:ring|hl|line)="[^"]*"| data-(?:at|fx|d|hide|out|outd|run|t)="[^"]*"', "", line)
    line = re.sub(rf"(?<![\w.@]){CUE}(?:=[a-z]+)?!?\*?(?: |$)", "", line)
    return line.replace("  -", "\0").replace("  ", " ").replace("\0", "  -").rstrip()


def slides(section, number):
    folder = next((REPO / "videos" / section).glob(f"{number.replace('.', '-')}-*"), None)
    if not folder: sys.exit(f"there is no video {section}/{number}")
    for scene, screen in re.findall(r"^## [^\n]*\((\w+)\)\n+```screen\n(.*?)^```", (folder / "script.md").read_text(), re.M | re.S):
        for n, board in enumerate(re.split(r"^---.*\n", screen, flags=re.M), 1):
            yield scene, n, board.strip("\n").split("\n")


def fence(id, lines):
    title, rest = "", []
    for line in lines:
        if line.startswith("# "): title = re.sub(r"__(?:=[a-z]+ )?|\(\(|\)\)", "", plain(line[2:])).replace(" // ", " ")
        elif not re.match(r"(strip|logo|shot)\b", line) and line.strip(): rest.append(plain(line))
    body = "\n".join(rest)
    return f"```drawing\n# {title}\ntext: \nslide: {id}\n{body}\n```"


def used():
    lost = 0
    for path in sorted((REPO / "apps/web/docs").rglob("*.md*")):
        for id in re.findall(r"^slide: *(\S+)$", path.read_text(), re.M):
            section, number, scene, *n = id.split("/")
            there = any((s, k) == (scene, int(n[0]) if n else 1) for s, k, _ in slides(section, number))
            lost += not there
            print(f"{path.relative_to(REPO / 'apps/web/docs')}  {id}{'' if there else '  NO SUCH SLIDE NOW'}")
    sys.exit(1 if lost else 0)


if __name__ == "__main__":
    if sys.argv[1:] == ["--used"]: used()
    if len(sys.argv) < 2: sys.exit(__doc__)
    for id in sys.argv[1:]:
        section, number, *rest = id.split("/")
        found = [(s, n, lines) for s, n, lines in slides(section, number) if not rest or (s == rest[0] and (len(rest) == 1 or n == int(rest[1])))]
        if not found: sys.exit(f"there is no slide {id}")
        for s, n, lines in found: print(fence(f"{section}/{number}/{s}" + (f"/{n}" if n > 1 else ""), lines) + "\n")
