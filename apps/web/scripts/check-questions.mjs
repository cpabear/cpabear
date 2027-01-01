// Lints the book's practice questions (<MultipleChoice>, see "Practice
// Questions" in AGENTS.md), in the chapters (docs/) and the practice sets
// (practice/). Run `npm run check-questions`, or pass files or folders:
// `node --no-warnings scripts/check-questions.mjs docs/far`.
//
// 1. Compiles each chapter as MDX with the book's remark plugins, including
//    plugins/remark-multiple-choice.ts, so syntax errors and broken question
//    rules (a choice without an explanation, no overall explanation, no
//    answer or two, cheering openers) show up here as they would in the build.
// 2. Checks every heading for a fixed ID, unique on its page, and every
//    question for a question ID, unique across the files checked.
// 3. Lints each question: four choices, amounts in ascending order, the
//    answer not the longest text choice, no calendar years outside REG and
//    TCP, no unescaped dollar signs, untagged journal lines, or references to
//    "choice A", or a stem or choice that cites a source by number. Also flags
//    the characters the AI Agent Policy bans, words that lean on the chapter
//    ("the chapter's example"), since a question has to stand on its own, and a
//    question that does not close its section or makes a run of three. The
//    chapter's review set (a closing "## Review Questions" section with the
//    ID review-questions) is the one place a longer run is allowed in a
//    chapter. A practice set is all questions, so it may run any number in
//    a row, but each group still follows a line of text under its heading.
// 4. Prints each chapter's question count, how many are in its review set,
//    and where the answers sit (A-D).
//
// It needs a Node.js that runs TypeScript directly (22.18 or later), because
// it imports the remark plugin's source.
import { existsSync, readFileSync, statSync, readdirSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import multipleChoice from "../plugins/remark-multiple-choice.ts";
import questionIds from "../plugins/remark-question-ids.ts";
import practiceAnswers from "../plugins/remark-practice-answers.ts";
import { QUESTION_ID } from "../plugins/question-ids.ts";

// The MDX compiler and remark plugins Docusaurus uses, resolved from its MDX
// loader so they match the build.
const loader = createRequire(import.meta.url).resolve("@docusaurus/mdx-loader");
const require = createRequire(loader);
const { compile } = require("@mdx-js/mdx");
const gfm = require("remark-gfm").default;
const directive = require("remark-directive").default;
const frontmatter = require("remark-frontmatter").default;
const comment = require("@slorber/remark-comment").default;
const math = createRequire(import.meta.url)("remark-math").default;

const ROOT = resolve(fileURLToPath(new URL("..", import.meta.url)));

const BANNED =
  /[—–→←⇒↑↓✓✅✗❌…−‘’“”•●★◆▲ ​  ]|[\u{1F300}-\u{1FAFF}]/u;

// Words that send the reader to the chapter, its examples, or its tables. A
// link's own words and address are left out before the check. "The two chapters"
// and "Chapter 7" are bankruptcy's.
const LEANS_ON_BOOK =
  /\b(?:(?:[Tt]he|[Tt]his|[Oo]ur) (?:chapter\b(?! \d)|textbook\b|worked example\b|summary table\b|sample (?:database|tables?|data)\b)|this book\b|CPA Bear\b|Exercise \d)/;

function files(args) {
  const out = [];
  for (const arg of args) {
    const path = resolve(arg);
    if (statSync(path).isDirectory()) {
      for (const entry of readdirSync(path, { recursive: true })) {
        if (/\.mdx?$/.test(entry) && !entry.split("/").some((p) => p.startsWith("_")))
          out.push(join(path, entry));
      }
    } else out.push(path);
  }
  return out.sort();
}

function amount(text) {
  // "\$1,200", "(\$1,200)", "12.5%", "1,200 shares": the first number, signed.
  const m = text.match(/^\s*(\()?\\?\$?\s*(-)?([0-9][0-9,]*(?:\.[0-9]+)?)/);
  if (!m) return null;
  const value = Number(m[3].replace(/,/g, ""));
  return m[1] || m[2] ? -value : value;
}

// A source cited by number in a stem or choice. The exam names a source by
// its title ("Under the Internal Revenue Code", "Under PCAOB standards") and
// gives a number only where it is the item's everyday name, so those names
// are allowed (see "Practice Questions" in AGENTS.md), as are the
// Sarbanes-Oxley sections.
const CITATION =
  /§|\bSections? \d|\bIRC\b|\bCode [Ss]ection|\bAS[CU] \d|Accounting Standards Codification|\bthe Codification\b|\b(?:AU-C|AR-C|AT-C) ?\d|\bAS \d{4}\b|\bGASB (?:Statement )?(?:No\. )?\d|Treas\. Reg|Rev\. (?:Rul|Proc)\b|\bPCAOB Rule \d|\bArticle \d/;
const CITATION_NAMES =
  /\bSections? (?:179|1231|1245|1250|1244|754|501\(c\)(?:\(\d+\))?|527|197|83\(b\)|1202|338(?:\(h\)\(10\))?)(?![\d(])|\bSection (?:30[0-9]|40[0-9]|10A)\b|\b(?:and|or) (?:1245|1250)\b/g;

const MCQ_OPEN = /^<MultipleChoice\b[^>]*>$/;
const seenIds = new Map();

const positions = { A: 0, B: 0, C: 0, D: 0, other: 0 };
let total = 0;
let problems = 0;

function report(file, line, message) {
  problems++;
  console.log(`${relative(ROOT, file)}:${line}: ${message}`);
}

const args = process.argv.slice(2);
const defaults = ["docs", "practice"].map((dir) => join(ROOT, dir)).filter((dir) => existsSync(dir));
for (const file of files(args.length ? args : defaults)) {
  const source = readFileSync(file, "utf8");
  const short = relative(ROOT, file);
  // The exam section is the folder under docs/ or practice/. A practice set
  // (practice/), kept apart from the book, may run any number of questions
  // in a row. Read from the path's last docs/ or practice/ folder, so a
  // copy outside the repository, such as a set being written, checks the
  // same way.
  const folders = short.split("/");
  const root = folders.findLastIndex((folder) => folder === "docs" || folder === "practice");
  const exam = folders[root + 1];
  const practiceSet = folders[root] === "practice";

  try {
    await compile(source, {
      remarkPlugins: [frontmatter, gfm, comment, directive, math, multipleChoice, questionIds, practiceAnswers],
      format: "mdx",
    });
  } catch (error) {
    report(file, error.line ?? "?", `MDX: ${error.reason ?? error.message}`);
    continue;
  }

  const lines = source.split("\n");

  // Every heading from ## down needs a fixed ID, unique on its page
  // ("Stable References" in AGENTS.md). Skips fenced code.
  const ids = new Map();
  let fence = false;
  lines.forEach((line, k) => {
    if (/^\s*(```|~~~)/.test(line)) fence = !fence;
    if (fence || !/^#{2,6} /.test(line)) return;
    const m = line.match(/\s*\{\/\*\s*#(\S+)\s*\*\/\}$/);
    if (!m) return report(file, k + 1, "heading without an ID: end it with {/* #heading-id */}");
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(m[1])) report(file, k + 1, `heading ID "${m[1]}" should be lowercase words joined by hyphens`);
    if (ids.has(m[1])) report(file, k + 1, `heading ID "${m[1]}" repeats line ${ids.get(m[1])}`);
    ids.set(m[1], k + 1);
  });
  if (BANNED.test(source))
    lines.forEach((line, k) => {
      if (BANNED.test(line) && !/^\s*(\||`)/.test(line))
        report(file, k + 1, `banned character: ${JSON.stringify(line.match(BANNED)[0])}`);
    });

  // The review set: a ## section with the ID review-questions that closes
  // the chapter. Only there may more than two questions run in a row.
  let review = -1;
  fence = false;
  lines.forEach((line, k) => {
    if (/^\s*(```|~~~)/.test(line)) fence = !fence;
    if (fence || !/^#{2,6} /.test(line)) return;
    if (/\{\/\*\s*#review-questions\s*\*\/\}\s*$/.test(line)) {
      if (!/^## /.test(line)) report(file, k + 1, "Review Questions must be a ## heading");
      review = k;
    } else if (review >= 0) report(file, k + 1, "heading after Review Questions: the review set closes the chapter");
  });

  let count = 0;
  let reviewCount = 0;
  let run = 0;
  for (let i = 0; i < lines.length; i++) {
    if (!MCQ_OPEN.test(lines[i].trim())) continue;
    const start = i;
    let end = i + 1;
    while (end < lines.length && lines[end].trim() !== "</MultipleChoice>") end++;
    const block = lines.slice(start, end + 1);
    count++;
    total++;
    const at = start + 1;

    const id = /\bid="([^"]*)"/.exec(lines[start]);
    if (!id) report(file, at, "question without an ID: run npm run write-question-ids");
    else if (!QUESTION_ID.test(id[1])) report(file, at, `"${id[1]}" is not a question ID`);
    else if (seenIds.has(id[1])) report(file, at, `question ID ${id[1]} is also used at ${seenIds.get(id[1])}`);
    else seenIds.set(id[1], `${short}:${at}`);

    if (lines[start + 1] !== "" || lines[end - 1] !== "")
      report(file, at, "leave a blank line after <MultipleChoice> and before </MultipleChoice>");

    // A drawing in the explanation has "-" lines and dollar signs of its own.
    let drawing = false;
    const drawn = block.map((line) => {
      const was = drawing;
      if (/^```/.test(line)) drawing = !drawing && line === "```drawing";
      return was || drawing;
    });

    const choices = [];
    block.forEach((line, k) => {
      if (drawn[k]) return;
      const m = line.match(/^- (\[o\] )?(.*)$/);
      if (m) choices.push({ correct: !!m[1], text: m[2], line: start + k + 1 });
    });
    if (choices.length !== 4) report(file, at, `has ${choices.length} choices, expected 4`);
    const key = choices.findIndex((c) => c.correct);
    if (key >= 0 && choices.length === 4) positions["ABCD"[key]]++;
    else positions.other++;

    const values = choices.map((c) => amount(c.text));
    if (values.every((v) => v !== null)) {
      for (let k = 1; k < values.length; k++)
        if (values[k] < values[k - 1]) {
          report(file, at, "amount choices are not in ascending order");
          break;
        }
    } else if (key >= 0) {
      const lengths = choices.map((c) => c.text.length);
      const longest = Math.max(...lengths);
      if (lengths[key] === longest && lengths.filter((l) => l === longest).length === 1)
        report(file, choices[key].line, "the answer is the longest choice");
    }

    // In a drawing, 2000 may be an amount, which its bars are drawn from, or a
    // place on a chart.
    const words = (line, k) => (drawn[k] ? line.replace(/^chart\b.*/, "").replace(/(\| ?|^- (?:\([a-z]+\) )?(?:[a-z]+ )?|=)[-+]?\d+\b/g, "$1") : line);
    block.forEach((line, k) => {
      const n = start + k + 1;
      if (BANNED.test(line)) report(file, n, `banned character: ${JSON.stringify(line.match(BANNED)[0])}`);
      if (!drawn[k] && /(^|[^\\])\$/.test(line) && !/\$\$|\$[^$\s][^$]*[^$\s\\]\$/.test(line))
        report(file, n, "unescaped $ (write \\$ for dollars)");
      if (!["reg", "tcp"].includes(exam) && /(?<![\d.,])\b(19|20)\d\d\b(?![.,]\d)/.test(words(line, k).replace(/\b(?:(?:Act|Code|Standard|Rule) of|COBIT|ISO\/IEC [0-9]+:) ?(19|20)\d\d\b/g, "")))
        report(file, n, "calendar year: use Year 1, Year 2 outside REG and TCP");
      if (!drawn[k] && /^\s*(Dr|Cr)\. /.test(line) && !/\[[^\][]+\]\s+[$0-9.,]+\s*$/.test(line))
        report(file, n, "journal line without a type code");
      if (/\bchoice [A-D]\b/.test(line)) report(file, n, 'refers to "choice A-D"; the card shows no letters');
      const leans = line.replace(/\[[^\]]*\]\([^)]*\)/g, "").match(LEANS_ON_BOOK);
      if (leans) report(file, n, `leans on the chapter ("${leans[0]}"): a question has to stand on its own`);
    });
    // Citations: the stem (before the first choice) and the choices, not the
    // explanations, which may cite by number.
    const firstChoice = choices.length ? choices[0].line : end + 1;
    for (let n = start + 2; n <= end; n++) {
      if (drawn[n - 1 - start]) continue;
      const line = lines[n - 1];
      const isStem = n < firstChoice;
      if (!isStem && !/^- /.test(line)) continue;
      const cite = line.replace(CITATION_NAMES, "").match(CITATION);
      // ISC cites the GDPR by article, as its blueprint does.
      if (cite && !(exam === "isc" && cite[0].startsWith("Article"))) report(file, n, `cites "${cite[0]}" by number: name the rule or the source by its title`);
    }
    // Placement: a question closes its section, so the next line is a
    // heading, a section break, or the end of the chapter. A long section may
    // end with two questions in a row, never three.
    let prev = start - 1;
    while (prev >= 0 && lines[prev].trim() === "") prev--;
    if (prev >= 0 && /^#{2,6} /.test(lines[prev]))
      report(file, at, "question directly under a heading: put it after the text it tests");
    const inRun = prev >= 0 && lines[prev].trim() === "</MultipleChoice>";
    run = inRun ? run + 1 : 1;
    const inReview = review >= 0 && start > review;
    if (inReview) reviewCount++;
    else if (run > 2 && !practiceSet) report(file, at, "three questions in a row: at most two may close a section");
    let next = end + 1;
    while (next < lines.length && lines[next].trim() === "") next++;
    if (next < lines.length && !/^#{2,6} /.test(lines[next]) && lines[next].trim() !== "---" && !MCQ_OPEN.test(lines[next].trim()))
      report(file, at, "question in the middle of a section: put it at the end, before the next heading");
    i = end;
  }
  console.log(`${short}: ${count} question${count === 1 ? "" : "s"}${reviewCount ? ` (${reviewCount} in the review set)` : ""}`);
}

console.log(
  `\n${total} questions. Answer positions: A ${positions.A}, B ${positions.B}, C ${positions.C}, D ${positions.D}` +
    (positions.other ? `, unusual ${positions.other}` : "") +
    `. ${problems} problem${problems === 1 ? "" : "s"}.`,
);
process.exitCode = problems ? 1 : 0;
