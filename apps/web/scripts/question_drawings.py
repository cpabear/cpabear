"""Draws the explanations of multiple-choice questions, a batch at a time.

    python scripts/question_drawings.py show docs/far/assets/inventory.md MCQ-FAR-01118
    python scripts/question_drawings.py try batch.txt
    python scripts/question_drawings.py put batch.txt
    python scripts/question_drawings.py drawn docs/far/assets/inventory.md
    python scripts/question_drawings.py drop MCQ-FAR-01118 MCQ-FAR-01119

Run from apps/web. `show` prints questions in few words, to write drawings from.
`try` draws a batch without touching the book: it lists what is wrong, and the
figures in a drawing that its question does not give, and takes pictures. `put`
puts the batch into the questions, at the end of each overall explanation. A
question that has a drawing gets the new one in its place, with the same ID, so
a batch can be put in again after a change. Then `npm run write-figure-ids`.
`drawn` prints the questions that have a drawing, each with its drawing, to find
the ones that add nothing, and `drop` takes those out.

A batch is a text file of drawings, each after the ID of its question, written
as in a `drawing` fence but for the ID:

    @MCQ-FAR-01118
    # What the furniture will really bring in
    bridge h=360 $
    - (start) Selling // price | 90000
    - To finish | -15000
    - (total) NRV | 75000

"@MCQ-FAR-01118 after 1" puts it after the explanation's first paragraph. With no
"text:" line, one is written from the blocks, and a `bridge` of four columns or
more gets a table for the phone. content/research/question-drawings.md says what
makes a good one.
"""

import collections
import glob
import os
import re
import subprocess
import sys

SITE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TITLE = 60
WORDS = 65
BANNED = re.compile("[\u2014\u2013\u2192\u2190\u2026\u2212\u2018\u2019\u201c\u201d\u2022]")
QUESTION = re.compile(r'<MultipleChoice id="([^"]+)">(.*?)</MultipleChoice>', re.S)
FENCE = re.compile(r"^```drawing\n.*?^```\n?", re.S | re.M)


def book():
    """The chapters' files, then the practice sets'."""
    return [f for d in ("docs", "practice") for f in sorted(glob.glob(f"{SITE}/{d}/**/*.md*", recursive=True))]


# Showing questions


def show(question, body, drawings=False):
    drawn = "```drawing" in body
    if drawings and not drawn:
        return
    lines = FENCE.sub("", body).strip().split("\n")
    first = next(k for k, line in enumerate(lines) if line.startswith("- "))
    end, answer = first, ""
    while end < len(lines) and (lines[end].startswith(("- ", "  ")) or not lines[end].strip()):
        if lines[end].startswith("- [o]"):
            answer = lines[end][5:].strip()
        end += 1

    def short(text):
        text = re.sub(r"\n\|[-:| ]+\|(?=\n)", "", text.replace("\\$", "$"))
        return re.sub(r"\n{2,}", "\n", text).strip()

    print(f"@{question}{' (HAS ONE)' if drawn else ''}")
    print(short("\n".join(lines[:first])))
    print("=", short(answer))
    print(">", short("\n".join(lines[end:])))
    if drawings:
        fence = FENCE.search(body)[0].split("\n[phone]")[0]
        print(re.sub(r"^(?:```.*|id: .*|text: .*)\n?", "", fence, flags=re.M).rstrip())
    print()


# The words for a screen reader, from a drawing's blocks


ALWAYS = set("Bear Polar Grizzly Kodiak Panda Year Section Schedule Form".split())
# The words that keep their capital inside a sentence: the names of the question at
# hand (names_in).
NAMES = set()


COLOR = r"^(?:green|gray|dark) "


def clean(text):
    """A label without its pictures, marks, and line breaks."""
    text = re.sub(r"!\[[^\]]*\]\s*|:[a-z0-9-]+:\s*", "", text)
    text = re.sub(r"__(?:=\w+ )?(.+?)__", r"\1", text)
    text = re.sub(r"\(\((?:=\w+ )?(.+?)\)\)", r"\1", text)
    return re.sub(r"\s+", " ", text.replace("//", " ").replace("`", "")).strip()


def lower(text):
    """A label inside a sentence: no capital, unless it starts with a name."""
    word = text.split()[0].rstrip("',.").replace("'s", "") if text else ""
    return text[0].lower() + text[1:] if re.match(r"[A-Z][a-z]|A ", text) and word not in NAMES else text


def amount_of(text, unit):
    """A bar's number as the drawing writes it, such as "$1,500" or "3.5%"."""
    unit = "%" if "%" in text else unit
    digits = re.sub(r"[^\d.]", "", text)
    if not digits:
        return text
    value = float(digits)
    written = f"{value:,.2f}".rstrip("0").rstrip(".") if value % 1 else f"{int(value):,}"
    return ("$" if unit == "$" else "") + written + ("%" if unit == "%" else "")


def names_in(question):
    """The words with a capital in the middle of a sentence, and never without one."""
    capitals = set(re.findall(r"(?<=[a-z,] )[A-Z][a-z]+", question))
    return {w for w in capitals if w.lower() not in set(re.findall(r"[a-z]+", question))} | ALWAYS


def sentence(text):
    return text if text[-1:] in ".?!" else text + "."


def note(text):
    """A label and its note, as "label (note)"."""
    label, _, more = text.partition(";;")
    label, more = clean(label), clean(more)
    return f"{label} ({lower(more)})" if label and more else label or more


def words_of(kind, args, items, raw):
    """What one block says."""
    unit = next((u for u in "$%" if u in args.split()), "")
    if kind == "stack":
        label = clean(re.sub(r"(?:^|\s)(?:\w+=\S+|\$|stacked|%)(?=\s|$)", " ", args))
        parts = [re.sub(r"^(?:\((?:hatch|mark)\)\s*)?(?:(?:gray|green|dark|red|yellow|line)\s+)?[\d.]+\s*", "", i) for i in items]
        parts = [p for p in map(note, parts) if p]
        joined = parts[0] if len(parts) == 1 else ", ".join(parts[:-1]) + " and " + parts[-1]
        return sentence(f"{label}: {joined}" if label else joined)
    if kind == "bridge":
        told = []
        for item in items:
            mark, label, amount = re.match(r"(\((?:start|total)\)\s*)?(.*?)\s*\|\s*(.*)", item).groups()
            label, amount = clean(re.sub(COLOR, "", label)), clean(amount)
            value = amount_of(amount, unit)
            sign = "minus" if amount[0] in "-(" else "plus"
            label = lower(label) if told else label
            told.append(f"{label}, {value}" if mark else f"{label}, {sign} {value}")
        return "A running total: " + "; ".join(told) + "."
    if kind in ("fork", "stairs", "flow"):
        told = []
        for item in items:
            item = re.sub(r"^\(no\)\s*", "", item)
            if item.startswith("(end)"):
                told.append(sentence("At the end: " + clean(item[5:]).replace(" ;; ", ", ")))
                continue
            question, _, rest = item.partition("|")
            answer, leads = re.match(r"\s*(.+?)\s*>\s*([^|]*)", rest).groups()
            question, _, more = question.partition(";;")
            question = clean(question) + (f" ({clean(more)})" if more else "")
            told.append(f"{sentence(question)} If {answer.lower()}: {sentence(clean(leads).replace(' ;; ', ', '))}")
        return "Questions in order. " + " ".join(told)
    if kind == "timeline":
        told = []
        for item in items:
            period = re.match(r"(span|year)\s+(?:(?:gray|green|dark|red|row=\d+)\s+)*[-\d.]+\.\.[-\d.]+\s*(.*)", item)
            if period:
                if period[1] == "span":
                    told.append(sentence("A period: " + clean(period[2]).replace(" ;; ", ", ")))
                continue
            label, _, more = re.match(r"[-\d.]+\s+(?:\^\s+)?(?:w=\d+\s+)?(.*)", item)[1].partition(";;")
            told.append(sentence(clean(label) + (": " + clean(more) if more else "")))
        return "A timeline. " + " ".join(told)
    if kind in ("table", "statement"):
        heads = [clean(cell) for cell in args.split("|")]
        told = []
        for item in items:
            cells = [clean(cell) for cell in re.sub(r"^\((?:total|double|hl)\)\s*", "", item).split("|")]
            named = len(heads) > 2
            values = [
                f"{heads[k]}: {cell}" if named and k < len(heads) and heads[k] else cell
                for k, cell in enumerate(cells)
                if k and cell
            ]
            told.append(sentence(cells[0] + (", " if named else ": ") + "; ".join(values)))
        return "A table. " + " ".join(told)
    if kind == "tacct":
        sides = [re.match(r"(left|right)\s+(?:\(total\)\s*)?(.*?)\s*\|\s*(.*)", i).groups() for i in items]
        told = [f"{'debit' if s == 'left' else 'credit'} side, {clean(l)}, ${clean(a)}" for s, l, a in sides]
        return f"A T account of {clean(args)}: " + "; ".join(told) + "."
    if kind == "columns":
        legend = [clean(re.sub(r"^\(legend\)\s*\w+\s*", "", i)) for i in items if i.startswith("(legend)")]
        told = []
        for item in items:
            if item.startswith("(legend)"):
                continue
            label, *cells = [clean(re.sub(COLOR, "", cell.strip())) for cell in re.sub(r"^\(\w+\)\s*", "", item).split("|")]
            values = [amount_of(cell, unit) for cell in cells]
            told.append(f"{label}: " + ", ".join(f"{v} ({legend[k]})" if legend else v for k, v in enumerate(values)) + ".")
        return "Columns. " + " ".join(told)
    if kind in ("cards", "buckets", "tree", "list"):
        said = ""
        for k, item in enumerate(items):
            label, *more = clean(re.sub(r"^\((?:v|x|!)\)\s*", "", item)).split(" ;; ")
            deep = raw[k].startswith("  ")
            on = k + 1 < len(raw) and raw[k + 1].startswith("  ")
            said += label + (": " + ", ".join(more) if more else "") + ("; " if deep and on else ": " if on else ". ")
        return said.strip()
    if kind in ("small", "text", "big", "cap", "eq", "note"):
        # Where the columns start is nothing to a reader who cannot see them.
        said = re.sub(r"The columns start at [^.]*\.\s*", "", clean(args) + " ").strip().replace(" ;; ", ", ")
        return sentence(said) if said else ""
    raise SystemExit(f"No words for a {kind}: write a text: line.")


def describe(lines):
    blocks = []
    for line in lines:
        if line.strip() == "[phone]":
            break
        if not line.strip() or re.match(r"\[(left|right)", line):
            continue
        if re.match(r"\s*- |<", line):
            blocks[-1][1].append(line)
        else:
            blocks.append((line.split(" | phone:")[0].strip(), []))
    told, bars = [], sum(head.startswith("stack") for head, _ in blocks)
    for head, raw in blocks:
        kind, _, args = head.partition(" ")
        said = words_of(kind, args, [re.sub(r"^\s*- ", "", line) for line in raw], raw)
        if kind == "stack" and not any(t.startswith(("A bar.", "Bars to")) for t in told):
            said = ("A bar. " if bars == 1 else "Bars to compare. ") + said
        told.append(said)
    return " ".join(t for t in told if t)


# A batch


def for_phone(lines):
    """A bridge of four columns or more, or with long names, is a table on a phone."""
    heads = [k for k, line in enumerate(lines) if re.match(r"bridge\b", line)]
    if any(line.strip() == "[phone]" for line in lines) or len(heads) != 1:
        return lines
    rest = lines[heads[0] + 1 :]
    items = [line for line in rest if line.startswith("- ")]
    long = any(len(word) > 8 for i in items for word in re.sub(r"\(\w+\)|\|.*", "", i).split())
    if len(items) < 4 and not long:
        return lines
    unit = next((u for u in "$%" if u in lines[heads[0]].split()), "")
    out = ["[phone]", "table | Amount"]
    for k, item in enumerate(items):
        mark, label, amount = re.match(r"- (\((?:start|total)\)\s*)?(.*?)\s*\|\s*(.*)", item).groups()
        total = "total" in (mark or "")
        value = amount_of(clean(amount), unit if unit == "%" or k == 0 or total else "")
        value = f"({value})" if clean(amount)[0] == "-" else value
        label = re.sub(r"\s*//\s*", " ", re.sub(COLOR, "", label))
        out.append(f"- {'(total) ' if total else ''}{label} | {value}")
    smalls = [re.sub(r"The columns start at [^.]*\.\s*", "", line[6:]) for line in rest if line.startswith("small ")]
    return lines + out + [f"small {small}" for small in smalls if small]


def numbers(text):
    return {float(n.replace(",", "")) for n in re.findall(r"\d[\d,]*(?:\.\d+)?", text)}


def strange(body, question):
    """The figures in a drawing that its question does not give, to check by hand."""
    lines = [line for line in body.split("\n") if not line.startswith("text:")]
    if "timeline" in body:
        lines = [re.sub(r"^- (?:(?:span|year) (?:[a-z]+ |row=\d+ )*)?[-\d.]+(?= )", "- ", line) for line in lines]
    text = "\n".join(lines)
    text = re.sub(r"\b(?:w|h|row|min|max|pad|branch|step|size|across|gone|closed|count)=\S+", "", text)
    text = re.sub(r"timeline [-\d.]+|!\[[^\]]*\]|columns start at \S+|\[left \d+\]", "", text)
    return sorted(numbers(text) - numbers(question) - set(map(float, range(13))))


def adds_up(lines):
    """Whether each bridge's columns come to its total."""
    total = None
    for line in lines:
        column = re.match(r"- (\((?:start|total)\)\s*)?[^|]*\|\s*(.*)", line)
        if re.match(r"bridge\b", line):
            total = 0.0
        elif total is None or not column:
            total = None
        else:
            amount = re.sub(r"[^\d.-]", "", clean(column[2]))
            amount = float(amount) if re.fullmatch(r"-?\d+(?:\.\d+)?", amount) else 0.0
            if "total" in (column[1] or "") and abs(total - amount) > 0.01:
                return False
            total = amount if column[1] else total + amount
    return True


def read(paths):
    """The drawings of the batches, each with its question's file, and whether all can go in."""
    texts = {f: open(f, encoding="utf-8").read() for f in book()}
    found = {m[1]: (f, FENCE.sub("", m[2])) for f, text in texts.items() for m in QUESTION.finditer(text)}
    drawings, fine = [], True
    for path in paths:
        for part in re.split(r"^@", open(path, encoding="utf-8").read(), flags=re.M)[1:]:
            head, _, body = part.partition("\n")
            question, *where = head.split()
            lines = [line.rstrip() for line in body.strip().split("\n")]
            wide = body.split("[phone]")[0].split("\n")
            said = " ".join(re.sub(r"^\s*- (\(\w+\)\s*)?|<[^>]+>", " ", x) for x in wide if not x.startswith("text:"))
            count = len(clean(said).split())
            wrong = []
            if question not in found:
                wrong.append("there is no such question")
            if not lines[0].startswith("# "):
                wrong.append("no title")
            elif len(lines[0]) - 2 > TITLE:
                wrong.append(f"the title has {len(lines[0]) - 2} characters, over {TITLE}")
            if not adds_up(lines):
                wrong.append("the columns of its bridge do not add up")
            if re.search(r"^columns\b[^\n]*(?:\n- [^\n]*)*\n- [^\n]*\|\s*(?:green|gray|dark) ", body, re.M):
                wrong.append("a color in its columns goes before the label, not before the amount")
            if BANNED.search(body):
                wrong.append(f"banned character {BANNED.search(body)[0]!r}")
            for problem in wrong:
                print(f"{question}: {problem}")
            if wrong:
                fine = False
                continue
            if count > WORDS + 5:
                print(f"{question}: {count} words, which is a lot")
            odd = strange(body, found[question][1])
            if odd:
                print(f"{question}: check {', '.join(f'{n:,.12g}' for n in odd)}, which the question does not give")
            lines = for_phone(lines)
            if not any(line.startswith("text:") for line in lines):
                NAMES.clear()
                NAMES.update(names_in(found[question][1]))
                lines.insert(1, "text: " + describe(lines[1:]))
            after = int(where[1]) if where[:1] == ["after"] else None
            drawings.append((found[question][0], question, after, "\n".join(lines)))
    return drawings, fine


def attempt(path):
    drawings, fine = read([path])
    base = os.path.splitext(os.path.abspath(path))[0]
    with open(f"{base}.try.md", "w", encoding="utf-8") as out:
        for _, question, _, drawing in drawings:
            out.write(f'<MultipleChoice id="{question}">\n\n```drawing\nid: {question}\n{drawing}\n```\n\n</MultipleChoice>\n\n')
    check = ["npx", "jiti", "scripts/check-drawings.ts", f"{base}.try.md", "--out", f"{base}-pictures"]
    sys.stdout.flush()
    return subprocess.run(check, cwd=SITE).returncode == 0 and fine


def put(paths):
    drawings, fine = read(paths)
    if not fine:
        return False
    files = collections.defaultdict(list)
    for file, *drawing in drawings:
        files[file].append(drawing)
    for file, its in files.items():
        text = open(file, encoding="utf-8").read()
        for question, after, drawing in its:
            start = text.index(f'<MultipleChoice id="{question}">')
            end = text.index("</MultipleChoice>", start)
            body = text[start:end]
            old = re.search(r"^```drawing\n(id: \S+\n)", body, re.M)
            fence = f"```drawing\n{old[1] if old else ''}{drawing}\n```"
            parts = re.sub(r"\n```drawing\n.*?\n```\n(?=\n)", "", body, flags=re.S).rstrip("\n").split("\n\n")
            if after is None:
                parts.append(fence)
            else:
                # The explanation's first paragraph is the first after the choices.
                last = max(k for k, p in enumerate(parts) if re.match(r"- |  ", p))
                parts.insert(last + 1 + after, fence)
            text = text[:start] + "\n\n".join(parts) + "\n\n" + text[end:]
        with open(f"{file}.new", "w", encoding="utf-8") as out:
            out.write(text)
        os.replace(f"{file}.new", file)
    print(f"{len(drawings)} drawings in {len(files)} files")
    return True


def drop(questions):
    left = set(questions)
    for file in book():
        text = open(file, encoding="utf-8").read()
        new = QUESTION.sub(lambda m: re.sub(r"\n```drawing\n.*?\n```\n(?=\n)", "", m[0], flags=re.S) if m[1] in left else m[0], text)
        left -= {m[1] for m in QUESTION.finditer(text)}
        if new != text:
            with open(f"{file}.new", "w", encoding="utf-8") as out:
                out.write(new)
            os.replace(f"{file}.new", file)
    if left:
        print("no such question:", *sorted(left))
    return not left


def main():
    command, *args = sys.argv[1:] or [""]
    if command in ("show", "drawn") and args:
        asked = set(args)
        for file in [os.path.join(SITE, a) for a in args if "/" in a] + (book() if any("/" not in a for a in args) else []):
            whole = os.path.relpath(file, SITE) in asked
            for m in QUESTION.finditer(open(file, encoding="utf-8").read()):
                if whole or m[1] in asked:
                    show(m[1], m[2], command == "drawn")
    elif command == "try" and len(args) == 1:
        sys.exit(not attempt(args[0]))
    elif command == "put" and args:
        sys.exit(not put(args))
    elif command == "drop" and args:
        sys.exit(not drop(args))
    else:
        sys.exit(__doc__)


if __name__ == "__main__":
    main()
