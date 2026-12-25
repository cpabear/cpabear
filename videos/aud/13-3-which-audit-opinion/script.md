---
number: 13.3
title: Which opinion? // Material, pervasive, or neither
subtitle: Two questions, and a grid with four cases
bear: scale
question: MCQ-AUD-00896
---

## Wrong, or just unknown? (hook)

```screen
# Which one is worse?
[left 50]
image flood 4:3 ;; An auditor in rubber boots stands in a flooded furniture warehouse, holding up a dripping sheet of paper, with sofas in the water behind them
[right]
note @a We know that it is wrong ;; Inventory is $900,000 too high
note @b We cannot tell ;; Nobody can check $900,000 of it
text @same Do they get the same opinion?
```

We're auditing Kodiak Corp., which sells furniture. [a] Suppose we find that its inventory is $900,000 too high, and Kodiak won't fix it. [b] Now suppose something else happened. A flood ruined the count sheets for one warehouse, and nobody can tell us if the $900,000 of sofas in there is right. Which one is worse, a number that's wrong, or a number that nobody can check? [same] And do they get the same opinion? [title] In this video, we'll take one company, change one fact at a time, and put each case on a grid. By the end, you'll need just two questions to find the opinion.

## Two questions (grid)

```screen
# Ask two questions, in this order
svg h=560
<g data-at="q1"><text x="0" y="40" class="ax">1. What is the problem?</text></g><g data-at="q2"><text x="470" y="40" class="ax">2. How far does it reach?</text></g>
<text data-at="c1" x="470" y="110" font-weight="500">Material</text><text data-at="c2" x="1100" y="110" font-weight="500">Material and pervasive</text>
<path d="M0 140H1680" stroke="var(--text)" stroke-width="2" /><path class="gr" d="M0 340H1680M1050 140V540M430 140V540" />
<text data-at="r1" x="0" y="228" font-weight="500">The statements<tspan x="0" dy="46">are wrong</tspan></text>
<text data-at="r2" x="0" y="428" font-weight="500">We cannot get<tspan x="0" dy="46">the evidence</tspan></text>
<circle data-at="cells+0.0" data-fx="fade" cx="486" cy="238" r="14" fill="var(--ahead)" />
<circle data-at="cells+0.3" data-fx="fade" cx="1116" cy="238" r="14" fill="var(--ahead)" />
<circle data-at="cells+0.6" data-fx="fade" cx="486" cy="438" r="14" fill="var(--ahead)" />
<circle data-at="cells+0.9" data-fx="fade" cx="1116" cy="438" r="14" fill="var(--ahead)" />
note @clean Not material? ;; Then the opinion is clean
```

A clean opinion needs two things. The statements have to be fairly presented, and we need the evidence to say so. When one of those fails, and it matters, the opinion changes. [q1] So the first question is, what's the problem? [r1] Maybe the statements are wrong, because they don't follow GAAP. [r2] Or maybe we can't get enough evidence to know. [q2] The second question is, how far does it reach? [c1] It could be material, but stay in one place. [c2] Or it could be material and pervasive, and we'll see what that means. [cells] So there are four places to land. [clean] And if a problem isn't material at all, it isn't on this grid. The opinion stays clean.

## Wrong in one place (one)

```screen
# Case 1: wrong, but only in one place
[left 50]
svg h=536
<g style="font-family:'Source Serif 4',serif;font-size:32px">
<rect x="0" y="0" width="780" height="530" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect data-at="touch+0.4" data-fx="sweep" x="39.5" y="280.8" width="159.7" height="13.1" fill="var(--marker)" />
<rect data-at="touch+2.4" data-fx="sweep" x="39.5" y="472.8" width="109.0" height="13.1" fill="var(--marker)" />
<rect data-at="touch+0.9" data-fx="sweep" x="419.5" y="232.8" width="192.5" height="13.1" fill="var(--marker)" />
<rect data-at="touch+1.4" data-fx="sweep" x="419.5" y="328.8" width="177.2" height="13.1" fill="var(--marker)" />
<rect data-at="touch+1.9" data-fx="sweep" x="419.5" y="376.8" width="181.8" height="13.1" fill="var(--marker)" />
<text x="44" y="64" font-weight="500">Kodiak Corp.</text><path class="gr" d="M44 92H736" />
<text x="44" y="142" class="ax">Balance sheet</text>
<text x="44" y="196">Cash</text>
<text x="44" y="244">Receivables</text>
<text x="44" y="292">Inventory</text>
<text x="44" y="340">Buildings</text>
<text x="44" y="388">Payables</text>
<text x="44" y="436">Debt</text>
<text x="44" y="484">Equity</text>
<text x="424" y="142" class="ax">Income statement</text>
<text x="424" y="196">Sales</text>
<text x="424" y="244">Cost of sales</text>
<text x="424" y="292">Wages</text>
<text x="424" y="340">Income tax</text>
<text x="424" y="388">Net income</text>
</g>
[right]
table tight Two questions |
- @prob What is wrong? | It is misstated
- @far How far? | One area
note @op! Qualified opinion ;; Fairly presented, except for this
```

Here's the first case. Some of Kodiak's sofas will sell for less than they cost. So GAAP says to write them down, by $900,000, and Kodiak won't. [prob] What's the problem? The statements are wrong. We know it, and we know by how much. [far] And how far does it reach? [touch] It changes inventory, cost of sales, the tax, net income, and equity. But cash is fine. Receivables, debt, and sales are fine. A reader can still use those. [op] So the opinion is qualified. The statements are fairly presented, except for this one matter.

## Wrong nearly everywhere (many)

```screen
# Case 2: wrong nearly everywhere
[left 50]
svg h=536
<g style="font-family:'Source Serif 4',serif;font-size:32px">
<rect x="0" y="0" width="780" height="530" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect data-at="far+0.3" data-fx="sweep" x="39.5" y="184.8" width="83.1" height="13.1" fill="var(--marker)" />
<rect data-at="rev+0.8" data-fx="sweep" x="39.5" y="232.8" width="188.3" height="13.1" fill="var(--marker)" />
<rect data-at="far+0.5" data-fx="sweep" x="39.5" y="280.8" width="159.7" height="13.1" fill="var(--marker)" />
<rect data-at="far+0.7" data-fx="sweep" x="39.5" y="328.8" width="153.0" height="13.1" fill="var(--marker)" />
<rect data-at="far+0.9" data-fx="sweep" x="39.5" y="376.8" width="143.4" height="13.1" fill="var(--marker)" />
<rect data-at="liab+0.5" data-fx="sweep" x="39.5" y="424.8" width="81.2" height="13.1" fill="var(--marker)" />
<rect data-at="far+1.1" data-fx="sweep" x="39.5" y="472.8" width="109.0" height="13.1" fill="var(--marker)" />
<rect data-at="rev+0.5" data-fx="sweep" x="419.5" y="184.8" width="86.0" height="13.1" fill="var(--marker)" />
<rect data-at="far+1.3" data-fx="sweep" x="419.5" y="232.8" width="192.5" height="13.1" fill="var(--marker)" />
<rect data-at="far+1.5" data-fx="sweep" x="419.5" y="280.8" width="108.1" height="13.1" fill="var(--marker)" />
<rect data-at="far+1.7" data-fx="sweep" x="419.5" y="328.8" width="177.2" height="13.1" fill="var(--marker)" />
<rect data-at="far+1.9" data-fx="sweep" x="419.5" y="376.8" width="181.8" height="13.1" fill="var(--marker)" />
<text x="44" y="64" font-weight="500">Kodiak Corp.</text><path class="gr" d="M44 92H736" />
<text x="44" y="142" class="ax">Balance sheet</text>
<text x="44" y="196">Cash</text>
<text x="44" y="244">Receivables</text>
<text x="44" y="292">Inventory</text>
<text x="44" y="340">Buildings</text>
<text x="44" y="388">Payables</text>
<text x="44" y="436">Debt</text>
<text x="44" y="484">Equity</text>
<text x="424" y="142" class="ax">Income statement</text>
<text x="424" y="196">Sales</text>
<text x="424" y="244">Cost of sales</text>
<text x="424" y="292">Wages</text>
<text x="424" y="340">Income tax</text>
<text x="424" y="388">Net income</text>
</g>
[right]
table tight Two questions |
- @prob What is wrong? | It is misstated
- @far How far? | Nearly every line
note @op! Adverse opinion ;; Not fairly presented
```

Now change the facts. Kodiak owns another furniture company, and leaves it out of its statements. [liab] It leaves out some of its own debt, too. [rev] And all of its stores record sales too early. [prob] It's the same kind of problem. The statements are wrong. [far] But look at how far it goes. There's hardly a line that you could still use. And you can't say "except for" when there's nothing much left. [op] So the opinion is adverse. It says that the statements do not present fairly, and that's as bad as it gets.

## Pervasive (pervasive)

```screen
# There are three ways to be pervasive
list numbers
- @p1 Spread out ;; Many accounts, as in case 2
- @p2 One place, but a large one ;; A big share of the statements
- @p3 A disclosure ;; Readers cannot do without it
stack @bar max=20 Kodiak's total assets: $20 million
- @land green 13 $13 million ;; One piece of land, at the wrong amount
- @land+0.6 gray 7 $7 million ;; Everything else
```

That word, pervasive, is where people lose points. There are three ways for a problem to be pervasive. [p1] It's spread out, over a lot of accounts. That was case 2. [p2] Or it's in just one place, but that place is a large part of the statements. [bar] Say that Kodiak has $20 million of assets, [land] and $13 million of that is one piece of land, at the wrong amount. It's only one line. But it's most of the company, so it's still pervasive. [p3] And the third way is a disclosure that's so basic that readers can't understand the statements without it.

## We can't tell, in one place (flood)

```screen
# Case 3: we cannot tell, but only in one place
[left 50]
svg h=536
<g style="font-family:'Source Serif 4',serif;font-size:32px">
<rect x="0" y="0" width="780" height="530" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect data-at="touch+0.00" data-fx="sweep" x="39.5" y="280.8" width="159.7" height="13.1" fill="var(--marker)" />
<rect data-at="touch+0.60" data-fx="sweep" x="39.5" y="472.8" width="109.0" height="13.1" fill="var(--marker)" />
<rect data-at="touch+0.15" data-fx="sweep" x="419.5" y="232.8" width="192.5" height="13.1" fill="var(--marker)" />
<rect data-at="touch+0.30" data-fx="sweep" x="419.5" y="328.8" width="177.2" height="13.1" fill="var(--marker)" />
<rect data-at="touch+0.45" data-fx="sweep" x="419.5" y="376.8" width="181.8" height="13.1" fill="var(--marker)" />
<text x="44" y="64" font-weight="500">Kodiak Corp.</text><path class="gr" d="M44 92H736" />
<text x="44" y="142" class="ax">Balance sheet</text>
<text x="44" y="196">Cash</text>
<text x="44" y="244">Receivables</text>
<text x="44" y="292">Inventory</text>
<text x="44" y="340">Buildings</text>
<text x="44" y="388">Payables</text>
<text x="44" y="436">Debt</text>
<text x="44" y="484">Equity</text>
<text x="424" y="142" class="ax">Income statement</text>
<text x="424" y="196">Sales</text>
<text x="424" y="244">Cost of sales</text>
<text x="424" y="292">Wages</text>
<text x="424" y="340">Income tax</text>
<text x="424" y="388">Net income</text>
</g>
[right]
table tight Two questions |
- @prob What is wrong? | No evidence
- @far How far? | One area
note @op! Qualified opinion, again ;; Except for the ==@poss possible== effects
```

Go back to the start, and let the flood happen. The count sheets for one warehouse are gone, and we've tried every other way to check those sofas. [prob] So are the statements wrong? We don't know. They might be perfect. The problem this time is that we can't get the evidence. [far] And how far could it reach? [touch] The same few lines as in case 1. [op] So it's a qualified opinion again. That answers the question from the beginning. But read the wording closely, because one word is different. In case 1, the opinion said, except for the effects of the matter. [poss] Now it says, the possible effects. We can't call them effects, because we don't know if there are any.

## We can't tell about most of it (refuse)

```screen
# Case 4: we cannot tell about most of it
[left 50]
svg h=536
<g style="font-family:'Source Serif 4',serif;font-size:32px">
<rect x="0" y="0" width="780" height="530" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect data-at="far+0.3" data-fx="sweep" x="39.5" y="184.8" width="83.1" height="13.1" fill="var(--marker)" />
<rect data-at="n1+0.5" data-fx="sweep" x="39.5" y="232.8" width="188.3" height="13.1" fill="var(--marker)" />
<rect data-at="n2+0.5" data-fx="sweep" x="39.5" y="280.8" width="159.7" height="13.1" fill="var(--marker)" />
<rect data-at="far+0.5" data-fx="sweep" x="39.5" y="328.8" width="153.0" height="13.1" fill="var(--marker)" />
<rect data-at="far+0.7" data-fx="sweep" x="39.5" y="376.8" width="143.4" height="13.1" fill="var(--marker)" />
<rect data-at="far+0.9" data-fx="sweep" x="39.5" y="424.8" width="81.2" height="13.1" fill="var(--marker)" />
<rect data-at="far+1.1" data-fx="sweep" x="39.5" y="472.8" width="109.0" height="13.1" fill="var(--marker)" />
<rect data-at="far+1.3" data-fx="sweep" x="419.5" y="184.8" width="86.0" height="13.1" fill="var(--marker)" />
<rect data-at="far+1.5" data-fx="sweep" x="419.5" y="232.8" width="192.5" height="13.1" fill="var(--marker)" />
<rect data-at="far+1.7" data-fx="sweep" x="419.5" y="280.8" width="108.1" height="13.1" fill="var(--marker)" />
<rect data-at="far+1.9" data-fx="sweep" x="419.5" y="328.8" width="177.2" height="13.1" fill="var(--marker)" />
<rect data-at="far+2.1" data-fx="sweep" x="419.5" y="376.8" width="181.8" height="13.1" fill="var(--marker)" />
<text x="44" y="64" font-weight="500">Kodiak Corp.</text><path class="gr" d="M44 92H736" />
<text x="44" y="142" class="ax">Balance sheet</text>
<text x="44" y="196">Cash</text>
<text x="44" y="244">Receivables</text>
<text x="44" y="292">Inventory</text>
<text x="44" y="340">Buildings</text>
<text x="44" y="388">Payables</text>
<text x="44" y="436">Debt</text>
<text x="44" y="484">Equity</text>
<text x="424" y="142" class="ax">Income statement</text>
<text x="424" y="196">Sales</text>
<text x="424" y="244">Cost of sales</text>
<text x="424" y="292">Wages</text>
<text x="424" y="340">Income tax</text>
<text x="424" y="388">Net income</text>
</g>
[right]
table tight Two questions |
- @prob What is wrong? | No evidence
- @far How far? | Nearly every line
note @op! Disclaimer of opinion ;; We could not find out
--- @steps
# When management says no, there is an order
svg h=350
<trail y="150" stops="t1 190, t2 625, t3 1060, t4 1495" />
<g data-at="t1"><icon name="undo-2" x="190" y="66" size="52" /><text class="sm" x="190" y="214" text-anchor="middle">Ask them to<tspan x="190" dy="42">remove it</tspan></text></g>
<g data-at="t2"><icon name="users" x="625" y="66" size="52" /><text class="sm" x="625" y="214" text-anchor="middle">Tell those charged<tspan x="625" dy="42">with governance</tspan></text></g>
<g data-at="t3"><icon name="search" x="1060" y="66" size="52" /><text class="sm" x="1060" y="214" text-anchor="middle">Try other<tspan x="1060" dy="42">procedures</tspan></text></g>
<g data-at="t4"><icon name="file-text" x="1495" y="66" size="52" /><text class="sm" x="1495" y="214" text-anchor="middle">Disclaim, or<tspan x="1495" dy="42">withdraw</tspan></text></g>
```

And here's the last one. There's no flood. This time, Kodiak's managers just say no. [n1] We can't write to its customers. [n2] We can't watch the inventory being counted. And we can't see the records of its largest subsidiary. [prob] So we don't have the evidence, [far] and that could touch nearly everything. [op] So we disclaim. We don't express an opinion. That doesn't mean that the statements are wrong. It means that we couldn't find out. [steps] We don't go straight there, though. When it's management that's holding us back, [t1] we ask them to remove the limit first. [t2] If they won't, we tell those charged with governance, [t3] and we try to get the evidence some other way. [t4] If too much is still missing, we disclaim, or we withdraw, if that's practicable.

## The words (words)

```screen
# Each opinion has its own words
table Opinion | In the opinion section
- @w1 Qualified, misstated | "except for the effects of the matter..."
- @w2 Qualified, no evidence | "except for the **possible** effects..."
- @w3 Adverse | "do not present fairly"
- @w4 Disclaimer | "we do not express an opinion"
note @why Where the reason goes ;; Nonissuer: the basis section. Issuer: a paragraph right after the opinion.
--- @dis
# A disclaimer changes more than the opinion
[left 44]
svg h=560
<g style="font-family:'Source Serif 4',serif;font-size:32px">
<rect x="0" y="0" width="686" height="500" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect data-at="d1+0.3" data-fx="sweep" x="35.5" y="216.8" width="422.0" height="13.1" fill="var(--marker)" />
<text x="343" y="50" text-anchor="middle" class="ax">Honeycomb &amp; Hollow LLP</text><path class="gr" d="M40 68H646" />
<text x="343" y="116" text-anchor="middle" font-weight="500">Independent Auditor's Report</text>
<text x="40" y="184" font-weight="500">Disclaimer of Opinion</text>
<text x="40" y="228">We were engaged to audit...</text>
<text x="40" y="296" font-weight="500">Basis for Disclaimer of Opinion</text>
<rect x="40" y="324" width="606" height="7" rx="3.5" fill="var(--line)" /><rect x="40" y="342" width="520" height="7" rx="3.5" fill="var(--line)" />

<text x="40" y="404" class="ax">We believe that the audit evidence</text>
<text x="40" y="446" class="ax">we have obtained is sufficient...</text>
<path data-at="d2+0.3" data-fx="sweep" d="M36 394H560M36 436H519" stroke="var(--quiet)" stroke-width="4" /></g>
[right]
list
- @d1 "We were engaged to audit" ;; Not "we have audited"
- @d2 The line about sufficient evidence ;; Gone, since we do not have it
- @d3 Key audit matters ;; Not reported
```

On the exam, you may have to pick the words. Kodiak is a nonissuer, so these are from the AICPA's standards. [w1] When it's qualified for a misstatement, it's "except for the effects." [w2] When it's qualified for missing evidence, it's "the possible effects." [w3] Adverse is "do not present fairly." [w4] And a disclaimer says that we don't express an opinion. [why] The section gets a new name each time, and the next one, the basis, gets a new name, too, and tells the reader why. A public company's report gives the reason in a paragraph right after the opinion instead. [dis] But a disclaimer changes more than that. [d1] It says that we were engaged to audit the statements, not that we audited them. [d2] It drops the line that says our evidence is sufficient and appropriate. [d3] And it doesn't report key audit matters. That could make it look as if we'd learned more than we did.

## Three more (sort)

```screen
# Which opinion does each one get?
[left 66]
table tight  | At Kodiak, and all of them material
- @s1 1 | <It charges its leases to rent, with nothing on the balance sheet
- @s2 2 | <An affiliate abroad will not show us its records
- @s3 3 | <A lawsuit could cost millions, and the notes explain it fully
[right]
countdown
--- @back
# Ask the same two questions
table | The problem | The opinion
- @a1 Leases | @b1 Misstated, in a few accounts | @c1 Qualified
- @a2 Affiliate | @b2 No evidence, one investment | @c2 Qualified
- @a3 Lawsuit | @b3 None, it follows GAAP | @c3 Clean
```

Three quick ones, and all of them are material. [s1] Kodiak charges its lease payments to rent, and puts nothing on the balance sheet. [s2] It owns part of a company abroad, and that company won't show us its records. [s3] And it's being sued. It could cost millions. Kodiak has accrued what GAAP requires, and the notes explain all of it. Which opinion does each one get? [stop] Stop the video here, and work it out. [pause 8] [back] [a1] The leases [b1] are a misstatement, and you can name the accounts that it touches. [c1] So it's qualified. [a2] With the affiliate, [b2] we can't get the evidence, but it's one investment. [c2] That's qualified, too, for the possible effects. [a3] And the lawsuit is the trap. [b3] There's no problem here. Being unsure about the future isn't a misstatement, if the accounting and the notes are right. [c3] So it's a clean opinion. We might add a paragraph that points to the note, and that's another video.

## The grid (recap)

```screen
# The whole grid
svg h=560
<g data-at="q1"><text x="0" y="40" class="ax">1. What is the problem?</text></g><g data-at="q2"><text x="470" y="40" class="ax">2. How far does it reach?</text></g>
<text x="470" y="110" font-weight="500">Material</text><text x="1100" y="110" font-weight="500">Material and pervasive</text>
<path d="M0 140H1680" stroke="var(--text)" stroke-width="2" /><path class="gr" d="M0 340H1680M1050 140V540M430 140V540" />
<text x="0" y="228" font-weight="500">The statements<tspan x="0" dy="46">are wrong</tspan></text>
<text x="0" y="428" font-weight="500">We cannot get<tspan x="0" dy="46">the evidence</tspan></text>
<g data-at="k1"><text x="470" y="228" font-weight="500">Qualified</text><text x="470" y="274" class="ax">Case 1: no write-down</text></g>
<g data-at="k2"><text x="1100" y="228" font-weight="500">Adverse</text><text x="1100" y="274" class="ax">Case 2: wrong nearly everywhere</text></g>
<g data-at="k3"><text x="470" y="428" font-weight="500">Qualified</text><text x="470" y="474" class="ax">Case 3: count sheets ruined</text></g>
<g data-at="k4"><text x="1100" y="428" font-weight="500">Disclaimer</text><text x="1100" y="474" class="ax">Case 4: management said no</text></g>
```

So here's the grid, filled in. [q1] First, what's the problem? [q2] Then, how far does it reach? [k1] Wrong, in one place, is qualified. [k2] Wrong nearly everywhere is adverse. [k3] No evidence in one place is qualified, for the possible effects. [k4] And no evidence for most of it is a disclaimer. Notice that qualified is in both rows, so you need the first question to get the wording right.

## Your turn (question)

Now one from the chapter. It's Panda Industries, and something happened at a subsidiary. Find the problem first. Then look for the number that tells you how far it reaches. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# No evidence, and most of the company
[left 46]
note @p No evidence ;; The records burned
stack @f max=100 Panda's assets and revenue
- @sub green 60 60% ;; The subsidiary
- @sub+0.5 gray 40 40% ;; The rest
[right]
answers
- @ok A disclaimer of opinion
- @x1 A qualified opinion ;; One subsidiary, but most of Panda
- @x2 An adverse opinion ;; Nothing was found to be wrong
- @x3 An unmodified opinion... ;; It cannot replace evidence
```

[p] The records burned, and there's no other way to check. So it's evidence, and that rules out an adverse opinion. [x2] Adverse says that the statements are wrong, and nobody found that. [f] How far could it reach? It's only one subsidiary. But that subsidiary [sub] is 60% of the assets and the revenue. So it's in one place, but it's a large one. That's pervasive. [ok] The answer is a disclaimer. [x1] If you said qualified, you probably thought that one subsidiary was one place. [x3] And a clean opinion with an extra paragraph can't work. You can't make up for missing evidence by pointing at it. By the way, it doesn't matter that nobody was at fault. A fire counts just like a refusal does.

## Where to go next (outro)

So ask what the problem is, and then how far it goes. [links] The full chapter is free on cpabear.com, along with a sample of each of these reports and practice questions on all of it. [next] In the next video, we'll open a full simulation, and write a qualified report from beginning to end. [date] See you there.
