---
number: 12.1
title: One number's trip through a 10-K: // S-X, S-K, and XBRL
subtitle: Two sets of rules, and a tag
bear: biplane
---

## One number, three readers (hook)

```screen
# Three readers want the same $400,000,000
[left 42]
image exhibits 1:1 w=440
[right]
table Who is reading | What they want
- @a An auditor | Is it right?
- @b An investor | Why did it change?
- @c A computer | What is it?
```

Polar Inc. sold $400,000,000 of ski equipment this year, and that number's going into its annual report. Now think about who'll read it. [a] An auditor wants to know if it's right. [b] An investor wants to know why it isn't $320,000,000, like last year. [c] And a computer, which reads thousands of these reports, wants to know what the number even is. Is that revenue? Is it debt? In dollars, or in shares? A 10-K has to answer all three, and there's a different set of rules for each one. [title] In this video, we'll follow the $400,000,000 through the report, and at each stop, you'll learn whose rules it's under.

## The trip (map)

```screen
# The number makes three stops
svg h=420
<trail y="190" stops="s1 200, s2 840, s3 1480" />
<g data-at="s1"><icon name="table-2" x="200" y="74" size="76" /><text x="200" y="262" text-anchor="middle" font-weight="500">The statements</text><text x="200" y="314" text-anchor="middle" class="ax">Regulation S-X</text></g>
<g data-at="s2"><icon name="message-square-text" x="840" y="74" size="76" /><text x="840" y="262" text-anchor="middle" font-weight="500">The explanation</text><text x="840" y="314" text-anchor="middle" class="ax">Regulation S-K</text></g>
<g data-at="s3"><icon name="tag" x="1480" y="74" size="76" /><text x="1480" y="262" text-anchor="middle" font-weight="500">The tag</text><text x="1480" y="314" text-anchor="middle" class="ax">XBRL</text></g>
```

In FAR, you learned which forms a public company files, and when they're due. Now we're going inside one. [s1] First, the number shows up in the financial statements. What they look like is set by Regulation S-X. [s2] Then it shows up again, where management explains it. That part is under Regulation S-K. [s3] And back in the statements, there's a tag on it that you can't see on the page. That's XBRL. Here's an easy way to keep the two regulations apart. S-X is about the statements. S-K is about everything around them.

## Stop 1: the statements (sx)

```screen
# S-X says how many years to show
timeline 0..3 pad=150
- @i span green 0..3 row=1 Three years of income and cash flows
- @i 0 Year 1 starts
- @b1 1 Year 1 ends
- @b2 2 Year 2 ends ;; Balance sheet
- @b2 3 Year 3 ends ;; Balance sheet
list plain
- @n The notes and the schedules ;; S-X, too
- @sm Smaller reporting companies ;; Two years of everything
```

The first stop is the income statement, so we're under S-X. S-X sets the form and the content of the financial statements, and which years you have to show. [i] For income, comprehensive income, cash flows, and changes in equity, it's three years. So Polar's $400,000,000 sits beside last year's $320,000,000, and the year before that. [b1] [b2] For the balance sheet, it's only two year-ends. That's worth a minute, because the exam likes to switch them. [n] S-X covers the notes, too, and the extra schedules, like the one for the allowance for credit losses. [sm] And a smaller reporting company can show two years of everything.

## Your turn: the quarterly report (tenq)

```screen
# Polar files a 10-Q for June 30, Year 4
[left 64]
table Statement | Which periods?
- @q1 Balance sheet | ?
- @q2 Income statement | ?
- @q3 Cash flows | ?
small @q1 Polar's year ends on December 31.
[right]
countdown
image bank 1:1 w=290
--- @done
# The cash flows have no quarter of their own
[left 68]
table For June 30, Year 4 | Periods
- @a1 Balance sheet | June 30, and last December 31
- @a2 Income statement | 3 months and 6 months, for both years
- (hl@a3+1) @a3 Cash flows | 6 months, for both years
note @rev Reviewed, not audited ;; And they can be condensed
[right]
image working-capital-pipes 1:1 w=380
```

S-X has rules for quarterly reports, too. Say that Polar files a 10-Q for the quarter that ends on June 30, Year 4. Which periods go in each statement? [q1] Try the balance sheet, [q2] the income statement, [q3] and the cash flows. [stop] Stop the video here, and work it out. [pause 8] [done] [a1] The balance sheet is at June 30, beside last December 31. It isn't last June 30, and that's the usual mistake. [a2] The income statement has the quarter, and the year so far, and the same two periods from last year. That's 3 months, and 6 months. [a3] The cash flows have only the year so far, so 6 months, for both years. There's no column for the quarter. [rev] And nobody audits these. An accountant reviews them, and they can be condensed.

## Stop 2: the reasons (mda)

```screen
# The statements say how much, and MD&A says why
[left 68]
bridge h=400 $
- @s (start) Year 2 | 320000000
- @p Prices | +50000000
- @n New stores | +30000000
- @e (total) Year 3 | 400000000
text @know Then, what management **knows is coming**
[right]
image city-safety-hub 1:1 w=380
```

The second stop is where Polar explains itself. [s] The income statement shows $320,000,000, [e] and then $400,000,000. It doesn't say why. That's the job of management's discussion and analysis, or MD&A, and it's under S-K. [p] $50,000,000 came from higher prices. [n] $30,000,000 came from new stores. That's what an investor wants, because prices and stores don't mean the same thing for next year. [know] And MD&A looks ahead. If Polar knows about a trend, or an event, that's reasonably likely to change its results, it has to say so. A lease that's running out on its biggest store would be one.

## What goes in MD&A (parts)

```screen
# MD&A has three jobs
cards h=180
- @l ![cash] :wallet: Cash ;; Where it comes from, and what it has to pay for
- @r ![pension-nest-egg] :trending-up: Results ;; What changed, and why
- @c ![retired] :scale: Estimates ;; The uncertain ones, and how much they could move
text @old Five years of selected data? **Not anymore**
```

So MD&A has three jobs. [l] It covers cash: liquidity, where the money comes from, and what it's already promised to. If Polar has guaranteed somebody else's loan, off its balance sheet, it usually talks about that here. [r] It covers results, like the change that we just explained. [c] And it covers critical accounting estimates. Those are the ones with a lot of uncertainty in them, and a lot of money riding on them. [old] One thing that isn't required anymore is the table with five years of selected data. If you see it as an answer choice, it's out of date.

## The rest of S-K (sk)

```screen
# S-K covers the rest of the story
[left 64]
list plain
- @b The business ;; What Polar sells, who it competes with, its people
- @r The risks ;; Lawsuits, risk factors, and cybersecurity
- @p The people in charge ;; Their pay, the board, and deals with insiders
note @trap Do not go by whether it has numbers ;; Pay tables are full of them
[right]
image coins 1:1 w=400
```

MD&A is just one part of S-K. [b] There's also the description of the business: what Polar sells, who it competes with, and the people who work there. [r] There are the risks, the lawsuits, and how it manages cybersecurity. [p] And there are the people in charge: what they're paid, who's on the board, and any deals that they have with the company. [trap] Here's the trap. It's tempting to say that S-X is the numbers, and S-K is the words. That gets you most of the way. But a pay table is nothing but numbers, and it's S-K. So ask a better question. Is it part of the financial statements, with their notes and schedules? If not, it's S-K.

## Stop 3: the tag (tag)

```screen
# Behind the number, there is a tag
svg h=520
<text data-at="n" x="0" y="280" font-weight="500" style="font-size:84px;letter-spacing:-2px">$400,000,000</text>
<g data-at="tg"><icon name="tag" x="700" y="216" size="72" /></g>
<g data-at="t1"><text x="860" y="80" class="ax">Element</text><text x="1080" y="80" font-weight="500">Revenues</text></g>
<path class="gr" d="M860 122H1680" />
<g data-at="t2"><text x="860" y="196" class="ax">Who</text><text x="1080" y="196" font-weight="500">Polar Inc.</text></g>
<path class="gr" d="M860 238H1680" />
<g data-at="t3"><text x="860" y="312" class="ax">When</text><text x="1080" y="312" font-weight="500">January 1 to December 31</text></g>
<path class="gr" d="M860 354H1680" />
<g data-at="t4"><text x="860" y="428" class="ax">Unit</text><text x="1080" y="428" font-weight="500">U.S. dollars</text></g>
```

The third stop is inside the number itself. [n] On your screen, it just says $400,000,000. [tg] But there's a tag behind it, and that's what a computer reads. XBRL is the language that those tags are written in. [t1] The tag says what this is, by picking an element from a dictionary. This one's called Revenues. [t2] It says whose it is. [t3] It says when. [t4] And it says what it's counted in. So a program can take the revenue of every ski company in the country, and line them up, and nobody has to type a thing. In a 10-K, the tags are right in the same document that you read. That's called Inline XBRL.

## An instant, or a stretch of time (period)

```screen
# Some numbers have one date, and some have two
timeline 0..12 pad=120
- @d span green 0..12 Revenue: a duration
- @d 0 January 1
- @i 12 December 31 ;; Cash: an instant
table | Instant or duration?
- @c1 Cash on the balance sheet | Instant
- @c2 Cash from operations | Duration
- (hl@c3b) @c3 Cash at the bottom of the cash flows | @c3b! Instant
```

Look at when again, because the exam does. [d] Revenue builds up over the whole year, so its tag has two dates, a start and an end. That's called a duration. [i] Cash on December 31 is just there on that day, so its tag has one date. That's an instant. [c1] So cash on the balance sheet is an instant. [c2] Cash from operations is a duration. [c3] Now, what about the cash balance on the last line of the statement of cash flows? The rest of that statement covers a year. [c3b] But this is still a balance, on one day. So it's an instant. It depends on what the number measures, not on which statement it's in.

## Whose dictionary is it? (rules)

```screen
# Use the standard element if there is one
flow
- @f1 Is there an element that fits? | Yes > Use it | No
- @f2 (end) Make an extension element
list plain
- @g1 The dictionary ;; The FASB keeps it, and the SEC requires it
- @g2 The audit opinion ;; It does not cover the tags
```

Three more facts about tags. [f1] If the dictionary has an element that fits, you use that one. [f2] You make up your own, an extension element, only when nothing fits. If everybody made up their own, you couldn't compare one company with another. [g1] The dictionary is called the U.S. GAAP taxonomy. The SEC makes companies use it, but the FASB maintains it. [g2] And the auditor's opinion doesn't cover the tags. It covers the statements.

## The whole trip (recap)

```screen
# Whose rules is it under?
recap
- @k1 Statements, notes, schedules | @k1b S-X
- @k2 Balance sheets | @k2b Two year-ends
- @k3 The other statements | @k3b Three years
- @k4 Everything around them | @k4b S-K
- @k5 The tags | @k5b XBRL, with the FASB's dictionary
```

So here's the whole trip. [k1] The statements, the notes, and the schedules [k1b] are under S-X. [k2] You show balance sheets [k2b] at two year-ends, [k3] and the other statements [k3b] for three years. [k4] Everything around the statements, like MD&A, pay, and risk, [k4b] is under S-K. [k5] And the tags [k5b] are XBRL, from a dictionary that the FASB keeps.

## One from the book (question)

Here's one from the book. Bear is putting its 10-K together. Three of these parts belong to the financial statements, and one of them doesn't. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Which one is outside the statements?
[left 42]
table Part of the filing | Rules
- @t1 Balance sheets | S-X
- @t2 Notes | S-X
- @t3 Schedules | S-X
- (hl@t4+0.8) @t4 Market risk | S-K
[right]
answers
- @x1 The balance sheets at the two ... ;; A financial statement
- @ok The quantitative disclosures about ...
- @x2 The notes to the consolidated ... ;; Part of the statements
- @x3 The schedule of valuation ... ;; S-X has the schedules, too
```

[t1] [x1] The balance sheets are financial statements, so that's S-X. [t2] [x2] The notes go with them. [t3] [x3] And so do the schedules. That's the one that people miss, because it sounds like an extra. [t4] That leaves the disclosures about market risk. They're quantitative, so it's tempting to call them S-X. But they describe what could happen to Bear if interest rates or prices change, and they aren't part of the statements. [ok] So they're under S-K.

## Where to go next (outro)

So the next time you open a 10-K, find the revenue. Then find it again in MD&A, and see if they tell you why it changed. [links] The full chapter is free on cpabear.com, along with practice questions on all of this. [next] In the next video, we'll break a company's revenue into pieces, and we'll decide which pieces the public gets to see. [date] See you there.
