# Drawings in the explanations of questions

After a reader answers a multiple-choice question, they see its explanation. It should have a drawing wherever one helps a reader to learn (see Drawings in explanations in `AGENTS.md`). This is how to write them for a whole chapter and its practice set at once. Every chapter has been gone through once, so this is for new chapters, and for questions that are added or changed.

## The steps

All commands run from `apps/web`.

1. **Read the questions:** `python3 scripts/question_drawings.py show docs/far/assets/inventory.md practice/far/assets/inventory.mdx`. For each question it prints the stem, the right choice after `=`, and the explanation after `>`. "(HAS ONE)" means that it has a drawing.
2. **Write a batch,** a text file outside the repository, with a drawing for each question that one helps:

   ```
   @MCQ-FAR-01118
   # What the furniture will really bring in
   bridge h=360 $
   - (start) Selling // price | 90000
   - To finish | -15000
   - Freight | -2000
   - Commissions | -3600
   - (total) NRV | 69400
   small Cost is $72,000, so the write-down is $2,600.
   ```

   The title is the point of the drawing in plain English, at most 60 characters. `//` breaks a line, `__words__` highlights, and `__=yellow words__` marks a trap: one or two in a drawing at most. A `text:` line for screen readers is written from the blocks, so write one only for an `svg`, or where that one would mislead.
3. **Try it:** `python3 scripts/question_drawings.py try batch.txt` says what is wrong, and which figures a drawing has that its question does not give. Check those by hand. Then look at every picture, for a desktop and for a phone.
4. **Put it in:** `python3 scripts/question_drawings.py put batch.txt`, then `npm run write-figure-ids`, `npm run check-questions -- <files>`, and `npm run check-drawings -- <files>`. Putting a batch in again replaces its drawings. Questions keep their saved Ask AI answers.

## The blocks

| Block | For | Example |
|---|---|---|
| `bridge h=360 $` | a running total: what is added and taken off. It must add up. `min=70000` starts the columns higher when the changes are small beside the total, and then a line `small The columns start at $70,000.` | `- (start) A \| 500`, `- B \| +80`, `- C \| -30`, `- (total) D \| 550` |
| `stack max=2000 Label of the bar` | parts of a whole, or two or three bars that compare (give all the same max). Order: number, label, `;;` what it is. Colors: gray, dark, green (the one to notice). `(hatch) 600` for what is missing | `- green 600 $600 ;; Ordinary income` |
| `columns h=360 $` | amounts side by side for a few things or years | `- (legend) gray Cost`, `- (legend) green NRV`, `- Tents \| 40000 \| 42000` |
| `chart h=520 x=0..15 y=0..800000:200000 $ xt="0 0, 5 5, 9 9"` | lines and dots on two axes: breakeven, high-low, demand and supply, growth. `videos/README.md` has all of it | `- line gray 0,180000 15,630000 at=2.5,360000 ;; Total cost`, `- dot dark 9,450000 at=7.5,590000 ;; Breakeven` |
| `timeline 0..12` | dates and periods. Number = place on the line. `3 ^` puts the words over the line, `w=300` sets their width, `span green 0..2 words` is a period, `year gray 0..12 Year 1` a band for a year | `- 2 December 31 ;; Owes $153,000` |
| `fork` | a decision: questions in order. Write each so that going on is down the line. Last, `(end)` | `- Is it a capital asset? \| No > Ordinary`, `- (end) Long-term capital gain` |
| `stairs` | the same with two or three very short questions | `- Is it // definite? \| No > No offer`, `- (end) An offer` |
| `table Head \| Year 1 \| Year 2` | a comparison in two dimensions, or a small schedule where a bridge does not fit | `- Basis \| $40 \| $50`, `- (total) Gain \| $10 \| $0` |
| `tacct Name` | an account's beginning, changes, and end | `- left Start \| 400`, `- right (total) End \| 250` |
| `buckets` | two or three columns of short items | `- Heading`, then `  - item` |
| `cards h=210` | two to four pictures with words | `- ![courthouse] District court ;; Pay first` |
| `tree` | one thing that splits into kinds | `- Top`, `  - Branch ;; note` |
| `small words` | one short line of fine print: a unit or a last step | |

`[left 50]` and `[right]` on lines of their own put two parts side by side. `[phone]` opens another drawing of the same facts for a phone: needed for `columns` with more than two or three groups of long amounts, and for wide tables. A `bridge` gets a table for the phone by itself. `cards` and `buckets` can have the 3D pictures (`![name]`, with `buckets h=200`): the names are the keys of videos/pictures/pictures.json, which says what each shows. Use one only when it fits exactly; most drawings have none.

Read the drawings in the chapter's own text first. A question's should look like them and not copy them.

## What makes a good one

- **It shows what the words cannot show as well:** sizes against each other, an order of steps, dates on a line, which amount goes where, which test fails, a before and after. It is the picture a good teacher would draw while explaining this answer.
- **One idea**, in one block (or two or three bars that compare), with about 15 to 40 words and never more than 65.
- **It explains this question's answer** with this question's facts, names, and figures. If a common wrong choice comes from one mistake, a drawing that makes the mistake visible is the best kind.
- **Every figure is right.** Compute each again. The bars' numbers are the real amounts.
- **Pick the block by the idea,** and vary them over a chapter. Do not turn every computation into a bridge: a limit is two bars, a share of a year is a timeline, an ordering is a fork, a split is a stack, an effect on two years is a table.
- **Plain English,** amounts written out ("$150,000"), no abbreviations the question does not use.
- **Draw where it helps, and never where it is unnecessary or redundant.** More drawings are welcome, but each has to show a reader who has just read the explanation something that the words did not make plain. Draw when there is something to see: amounts that build up or compare, dates and periods on a line, a rule with several tests where candidates lose their way, two cases that are easy to mix up, who passes what to whom. **Unnecessary:** one sentence or one subtraction already says it, or the point is a definition, a name, or a list, or a fork has one real question in it, or a table only repeats the choices. **Redundant:** the explanation has a table or an entry with the same amounts, or a question near it in the chapter has a drawing of the same idea with other numbers: keep the better one, or the two where the contrast teaches something. There is no number to reach, high or low: a drawing that is good but not essential stays when nothing near it says the same, so a chapter with nearly all of its questions drawn has too many, and one with a handful has usually missed some.
- **Complete on its own.** Like the rest of a question, it never says "the chapter" or "choice A". The character rules of AGENTS.md hold, and a minus is a hyphen.
