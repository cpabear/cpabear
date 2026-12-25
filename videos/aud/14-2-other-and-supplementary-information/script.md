---
number: 14.2
title: Everything else // in the annual report
subtitle: Two questions that sort every page we didn't audit
bear: textbook
question: MCQ-AUD-01078
links: Other and Supplementary Information: two chapters and their practice questions
---

## Page 3 and page 31 (hook)

```screen
# The same company, in the same book
[left 50]
image letter 4:3 ;; A glossy annual report open on a coffee table, with a smiling chief executive and a big rising arrow on the left page, and a plain gray table of numbers on the right page
[right]
note @a Page 3, the CEO's letter ;; "Sales grew by 15%"
note @b Page 31, the income statement ;; Sales grew by 8%
```

This is the annual report of Grizzly Industries. [a] On page 3, the CEO writes that sales grew by 15%. [b] On page 31, in the statements that we audited, sales grew by 8%. We were hired to audit page 31. Nobody hired us to audit page 3. So is that our problem? [title] In this video, we'll go through a whole annual report. Most of the pages aren't ours, but we have a duty for nearly all of them. It takes just two questions to know which one.

## How much is ours (pages)

```screen
# Our opinion covers 18 of the 60 pages
stack max=60 The annual report, page by page
- @p1 gray 30 30 pages ;; Letter, highlights, discussion
- @p2 green 18 18 pages ;; Statements and notes
- @p3 gray 12 12 pages ;; Sales and costs by division
text @who But a reader sees ==@who+0.8 one book==, with our name in it.
```

Grizzly is a private company, and its report has 60 pages. [p1] The first 30 are the CEO's letter, the highlights, and management's discussion. [p2] Then there are 18 pages of statements and notes. That's what our opinion covers. [p3] And at the end, 12 more pages split the sales and the costs by division. [who] Now think about the reader. They don't see three parts. They see one book, and our name is in it. If page 3 says one thing and page 31 says another, they'll stop believing both of them.

## Two questions (sort)

```screen
# Ask two questions about any page
flow
- @f1 Does a standard setter require it? | Yes > Required supplementary information
- @f2 Were we hired to report on it? | Yes > Supplementary information
- @f3 (end) Other information
```

So here's how to sort the pages that aren't in the statements. [f1] First, does a standard setter, like the GASB, say that it has to be there? Then it's called required supplementary information. [f2] If not, did somebody hire us to report on it? Then it's supplementary information, without the word "required." [f3] And if it's neither of those, and it's in the annual report, it's other information. The names sound alike, but the work is very different. Let's take them from the least work to the most, starting with page 3.

## Read it (other)

```screen
# Other information: read it, and compare
svg h=440
<g style="font-family:'Source Serif 4',serif;font-size:32px"><rect x="0" y="0" width="1680" height="424" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<path d="M840 0V424" stroke="var(--line)" stroke-width="3" />
<rect data-at="r1+0.4" data-fx="sweep" x="51.5" y="117.4" width="327.9" height="14.7" fill="var(--marker)" />
<rect data-at="r2+0.4" data-fx="sweep" x="51.5" y="227.4" width="333.8" height="14.7" fill="var(--marker)" />
<rect data-at="r1+1" data-fx="sweep" x="891.5" y="167.4" width="95.5" height="14.7" fill="var(--marker)" />
<rect data-at="r1+1.2" data-fx="sweep" x="1379.2" y="167.4" width="95.3" height="14.7" fill="var(--marker)" />
<rect data-at="r1+1.4" data-fx="sweep" x="1533.2" y="167.4" width="95.3" height="14.7" fill="var(--marker)" />
<text x="56" y="62" font-weight="500">To our shareholders</text><text x="784" y="62" text-anchor="end" class="ax">3</text>
<text x="896" y="62" font-weight="500">Income statement</text><text x="1624" y="62" text-anchor="end" class="ax">31</text>
<text x="56" y="130" style="font-size:36px">Sales grew by 15%.</text>
<text x="56" y="240" style="font-size:36px">We sell in 48 states.</text>
<text x="56" y="350" style="font-size:36px">Riders love our new helmet.</text>
<text data-at="r1+0.8" x="56" y="176" class="ax" style="font-family:Inter,sans-serif;font-size:32px">Compare it with the statements</text>
<text data-at="r2+0.8" x="56" y="286" class="ax" style="font-family:Inter,sans-serif;font-size:32px">Compare it with what we learned</text>
<text data-at="r3+0.4" x="56" y="390" class="ax" style="font-family:Inter,sans-serif;font-size:32px">Stay alert</text>
<text x="1470" y="118" text-anchor="end" class="ax">Year 2</text><text x="1624" y="118" text-anchor="end" class="ax">Year 1</text><path class="gr" d="M896 136H1624" />
<text x="896" y="180" style="font-size:36px">Sales</text><text x="1470" y="180" text-anchor="end" style="font-size:36px">$54.0</text><text x="1624" y="180" text-anchor="end" style="font-size:36px">$50.0</text>
<text x="896" y="238" style="font-size:36px">Cost of sales</text><text x="1470" y="238" text-anchor="end" style="font-size:36px">32.5</text><text x="1624" y="238" text-anchor="end" style="font-size:36px">30.0</text>
<text x="896" y="296" style="font-size:36px">Other expenses</text><text x="1470" y="296" text-anchor="end" style="font-size:36px">15.5</text><text x="1624" y="296" text-anchor="end" style="font-size:36px">14.6</text>
<text x="896" y="354" style="font-size:36px">Net income</text><text x="1470" y="354" text-anchor="end" style="font-size:36px">$6.0</text><text x="1624" y="354" text-anchor="end" style="font-size:36px">$5.4</text></g>
[left 50]
note @no No assurance ;; And no search for proof
[right]
note @sec A section in our report ;; "Other Information"
```

The CEO's letter is other information. We read it, and we compare. [r1] If it repeats a number from the statements, or explains one, we check some of those against the statements. We pick the ones that readers care about. [r2] If it isn't in the statements, like how many states they sell in, we ask if it fits with what we learned in the audit. [r3] And for the rest, we just stay alert. [no] We don't look for outside proof, and we don't give any assurance, not even a little. [sec] Our report on a nonissuer gets a section called Other Information. It says what we read, and that our opinion doesn't cover it. For a public company, the duty is the same, but the report doesn't need that section.

## Which page is wrong? (wrong)

```screen
# First, find out which page is wrong
table  | Year 1 | Year 2 | Growth
- @g1 Sales, in dollars | $50 million | $54 million | 8%
- @g2 Bikes sold | 20,000 | 23,000 | @g3 15%
svg h=300
<trail y="120" stops="t1 190, t2 625, t3 1060, t4 1495" />
<g data-at="t1"><icon name="pencil" x="190" y="40" size="52" /><text class="sm" x="190" y="182" text-anchor="middle">Ask them to<tspan x="190" dy="42">correct it</tspan></text></g>
<g data-at="t2"><icon name="users" x="625" y="40" size="52" /><text class="sm" x="625" y="182" text-anchor="middle">Tell those charged<tspan x="625" dy="42">with governance</tspan></text></g>
<g data-at="t3"><icon name="file-text" x="1060" y="40" size="52" /><text class="sm" x="1060" y="182" text-anchor="middle">Describe it<tspan x="1060" dy="42">in our report</tspan></text></g>
<g data-at="t4"><icon name="undo-2" x="1495" y="40" size="52" /><text class="sm" x="1495" y="182" text-anchor="middle">Or hold the report,<tspan x="1495" dy="42">or withdraw</tspan></text></g>
```

So, back to that 15%. Don't start by asking the CEO to fix the letter. First, find out which page is wrong. [g1] We go back to the audit, and sales went from $50 million to $54 million. That's 8%, so the statements are right. [g2] Then we find out where the letter's number came from. Grizzly sold 23,000 bikes, up from 20,000. [g3] That's 15%, but it's bikes, not sales. If the statements had been wrong, this would be a misstatement like any other, and our opinion could change. But it's the letter. [t1] So we ask Grizzly to correct it. [t2] If they won't, we tell those charged with governance. [t3] If it's still wrong, we describe it in that section of our report. [t4] And if it's serious, we hold back the report, or we withdraw. The opinion on the statements doesn't change, because the statements are right.

## Tie it to the statements (supp)

```screen
# Supplementary information: tie it to the statements
[left 50]
table tight Grizzly's sales | In millions
- @d1 Bikes | $31
- @d2 Rentals | 14
- @d3 Parts | 9
- (total) @d4 Total | $54
[right]
note @rel What we say about it ;; Fairly stated ==@rel+1.2 in relation to== the statements as a whole
note @cant! When we can't ;; If the opinion on the statements is adverse or a disclaimer
```

Now turn to the last 12 pages. They split the sales into [d1] bikes, [d2] rentals, [d3] and parts. Nobody requires them. But Grizzly's bank wants them, and the bank wants us to report on them. So they're supplementary information. We do more here. We agree each number to the same records that we used in the audit, and we see how they put it together. [d4] Then we check that it adds up to the $54 million in the statements. [rel] And we do give an opinion. We say that it's fairly stated, in relation to the statements as a whole. That's a smaller promise than it sounds. We used the materiality for the whole company, not a smaller one for each division. [cant] And it leans on the statements. So if our opinion on those is adverse, or a disclaimer, we can't say this at all.

## When the rules require it (rsi)

```screen
# Required supplementary information: ask, and compare
[left 50]
list numbers
- @n1 Ask how it was prepared
- @n2 Compare it with the statements
- @n3 Get their answers in writing
[right]
list
- @g1 Management's discussion
- @g2 The budget, next to the results
- @g3 Pension schedules
[full]
note @bad! If it is missing, or wrong ;; Say so in its own section, and leave the opinion alone
```

That leaves the first question. You'll see required supplementary information mostly with governments. Say that we audit a county. The GASB says that some things have to come with its statements. [g1] Management's discussion and analysis. [g2] A schedule that puts the budget next to the actual results. [g3] And schedules about its pensions. We don't audit any of those. We do limited procedures. [n1] We ask management how it was prepared, [n2] we compare it with their answers, with the statements, and with what we know, [n3] and we get it in writing. Then it gets a section in our report, with no opinion and no assurance. [bad] And what if the county leaves out the pension schedules? We say that in the section. The opinion doesn't change, because those schedules were never part of the statements.

## The trap (trap)

```screen
# The same words, but not the same duty
table The MD&A | It is | We
- @c1 In a company's report | Other information | Read it
- @c2 In a county's report | Required | Ask and compare
text @old Older books put these in an ~~other-matter paragraph~~. Not anymore.
```

Did you catch the trap? Management's discussion and analysis, the {MD&A|M D and A}, came up twice. [c1] In Grizzly's report, it's other information. [c2] In the county's report, the GASB requires it, so it's required supplementary information. The title is the same, but the duty isn't. So look at who's reporting before you look at the title. [old] And if your book says that these go in an other-matter paragraph, it's an old book. Each one has its own section now.

## Sort these (try)

```screen
# What do we do with each one?
[left 66]
table tight  | In or near an annual report
- @s1 1 | A company's chart of sales for five years
- @s2 2 | A school district's pension schedules
- @s3 3 | Costs by store, which a bank wants us to report on
- @s4 4 | A press release that was mailed by itself
[right]
countdown
--- @back
# Two questions sort all four
table  | It is | We
- @a1 Five-year chart | @b1 Other information | @b1 Read and consider
- @a2 Pension schedules | @b2 Required | @b2 Do limited procedures
- @a3 Costs by store | @b3 Supplementary | @b3 Give an opinion "in relation to"
- @a4 Press release | @b4 None of them | @b4 Have no duty here
```

Your turn. Here are four things. [s1] A company's chart of its sales for five years. [s2] A school district's pension schedules. [s3] A schedule of costs by store, which a bank wants us to report on. [s4] And a press release that was mailed by itself. What do we do with each one? [stop] Stop the video here, and work it out. [pause 8] [back] [a1] The chart isn't required, and nobody hired us to report on it. [b1] So it's other information, and we read it. [a2] The GASB requires the pension schedules, [b2] so we do limited procedures. [a3] For the costs by store, we were hired to report. [b3] So we give an opinion, in relation to the statements. [a4] And the press release [b4] isn't in the annual report at all. These rules don't cover it.

## Three duties (recap)

```screen
# Three kinds of pages, three duties
table  | Work | Assurance
- @k1 Other information | Read and consider | None
- @k2 Required supplementary | Ask and compare | None
- @k3 Supplementary | Agree it to the records | "In relation to"
[full]
note @k4! None of them changes our opinion on the statements ;; Unless it shows that the statements are wrong
```

So there are three duties. [k1] Other information, we read. [k2] Required supplementary information, we ask about and compare. Neither one gets any assurance. [k3] Supplementary information that we were hired to report on, we agree to the records, and it gets an opinion, but only in relation to the statements. [k4] And a problem in any of them doesn't change our opinion, unless it shows that the statements themselves are wrong.

## Your turn (question)

Now one from the chapter. It's the annual report of Bear City, and that's a government. So for each choice, ask the two questions, in order. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Nobody requires it, and nobody hired us for it
answers
- @ok The statistical section's... ;; Neither one, so we read and consider it
- @x1 Management's... ;; Required, because Bear City is a government
- @x2 The combining... ;; The auditor usually reports on these
- @x3 The budgetary... ;; It says RSI, so it is required
```

[x1] Management's discussion is the trap. For a company, it'd be other information. But this is a city, and the GASB requires it. [x3] The budget schedule even tells you. {RSI|R S I} means required supplementary information. [x2] The combining statements are harder. They split one column of the statements into its smaller funds, just as Grizzly split its sales into divisions. The auditor usually reports on those in relation to the statements as a whole. [ok] That leaves the ten years of trends at the back. Nobody requires them, and nobody hired us to report on them. So they're other information, and we read and consider them.

## Where to go next (outro)

So ask if it's required, and then ask if we were hired. [links] There are two free chapters on this on cpabear.com, with practice questions on all of it. [next] In the next video, we don't audit anything. We'll look at just three months of a company's numbers, and see how much we can say from questions and comparisons. [date] See you there.
