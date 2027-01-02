---
number: 13.4
title: Write a qualified report: // the numbers, then the words
subtitle: One problem, from the first number to the finished report
bear: laptop
voice: Wren
spoken: shine
links: Audit Reports: the chapter, its practice questions, and a simulation
---

## The report that we want at the end (hook)

```screen
# A qualified report has __@ti1 an "except for"__
[left 38]
image one-crack 1:1 w=480
[right]
text @fair The statements are fair, // __@fair+1* except for one thing__
list plain
- @j1 __@j1+0.3 What__ is that one thing?
- @j2 And __@j2+0.3 how big__ is it?
--- @fin
# This is what we want __@ti2 at the end__
svg h=600
<g style="font-family:'Source Serif 4',serif">
<rect x="0" y="0" width="960" height="590" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<text x="50" y="76" font-weight="500" data-at="hq">Qualified Opinion</text>
<text x="50" y="152" data-at="hq">In our opinion, except for the effects of the</text>
<text x="50" y="216" data-at="hq">matter described..., the financial statements</text>
<text x="50" y="280" data-at="hq">present fairly, in all material respects...</text>
<text x="50" y="388" font-weight="500" data-at="hb">Basis for Qualified Opinion</text>
<text x="50" y="464" data-at="hb">...would have been decreased by $______,</text>
<text x="50" y="528" data-at="hb">$______, and $______, respectively...</text>
</g>
<pointer from="1080 200" to="980 200" class="green" data-at="exf" bend="0" />
<text x="1110" y="214" data-at="exf" hl="exf+0.1">The words</text>
<pointer from="1080 484" to="980 484" class="green" data-at="blk" bend="0" />
<text x="1110" y="498" data-at="blk" hl="blk+0.1">The numbers</text>
<text x="1110" y="556" class="ax" data-at="why">These come first</text>
```

A qualified report [ti1] says that the financial statements are fair, [fair] except for one thing. And the reader has two questions about it. [j1] What is that one thing, [j2] and how big is it? [fin] So here's what we want [ti2] at the end. [hq] There's an opinion [exf] that says "except for," [hb] and under it, a section that explains why, [blk] with the dollars. So we'll start with [why] the numbers, because we can't write the words without them. [title] In this video, we'll write a report like that for a company that rents out cabins. [case] We'll find the problem, [asset] and work out what it does to the balance sheet, [income] and to income. [which] Then we'll pick the opinion, [opinion] write it, [basis] and write the basis. [stays] We'll check what else can go in the report, [other] and look at other kinds of problems. [finish] And we'll end with the whole report.

## Cabins with no depreciation (case)

```screen
# Panda Lodge Inc. __@ti1 rents out cabins__
[left 38]
image cabin 1:1 w=480
[right]
list plain
- @nn It is __@nn+0.2 a nonissuer__, // so we follow the AICPA's rules
- @y3 We are auditing __@y3+0.4 Year 3__, // the only year in our report
--- @pay
# What did __@ti2 the cabins cost__?
table The cabins, without the land | On December 31, Year 3
- @c1 What they cost | __@c1b* $6,000,000__
- @c2 When Panda Lodge Inc. bought them | The start of Year 1
- @c3 How long they will last | __@c3b* 30 years__
- @c4 Depreciation in the books | __@c4b=yellow* None__
--- @say
# "Our cabins __@ti3=yellow go up in value__"
[left 38]
image land-with-old-price 1:1 w=460
[right]
list plain
- @rl U.S. GAAP: we still // have to __@rl2* depreciate a building__
- @mn That spreads out __@mn2* what it cost__, // over the years when we use it
- @vl It does not measure // __@vl2=yellow what it is worth__
--- @no
# So we ask them __@ti4 to fix it__
[left 38]
image one-change-refused 1:1 w=480
[right]
list plain
- @no2 The managers __@no2b=yellow won't record it__
- @fixd If they had, // there would be __@fixd2 nothing to qualify__
```

Our client is Panda Lodge. It has cabins by a lake, and [ti1] it rents them out. [nn] It isn't a public company, so we follow the AICPA's rules. [y3] We're auditing Year 3, and that's the only year in our report. [pay] So what did [ti2] the cabins cost? [c1] [c1b] $6 million, without the land. [c2] Panda bought them at the start of Year 1, [c3] and they should last [c3b] 30 years, with nothing left at the end. [c4] But in three years, Panda hasn't recorded [c4b] any depreciation. [say] Why not? Its managers say that [ti3] the cabins go up in value every year. That may be true. [rl] But under GAAP, you still [rl2] depreciate a building. [mn] Depreciation takes [mn2] what the cabins cost, and spreads it out over the years when we use them. [vl] It doesn't measure [vl2] what they're worth. [no] So we ask the managers [ti4] to fix it, [no2] and they [no2b] say no. [fixd] If they'd said yes, the numbers would be right, and there'd be [fixd2] nothing to qualify.

## What it does to the balance sheet (asset)

```screen
# How much depreciation __@ti1 is missing__?
eq $6,000,000 | @a1 / 30 years | @a2 = __@a3* $200,000__ a year
table Not in the books | Depreciation
- @y1 Year 1 | $200,000
- @y2 Year 2 | 200,000
- @yy Year 3 | 200,000
- (total) @tt The cabins are too high by | __@tt2* $600,000__
--- @tax
# The tax return __@ti2 did take it__
buckets h=190
- @tr1 ![tax-return] On the tax return
  - @tr1 Depreciation for three years
  - @tr2 __@tr2+0.2* $600,000__
- @bk ![ledger] In the books
  - @bk Depreciation for three years
  - @bk2 __@bk2+0.1=yellow* None__
text @dl So the books have a __@dl+0.8 deferred tax liability__: // tax to pay later, $600,000 x 25% = __@dl2* $150,000__
text @gone With the depreciation in the books, too, it __@gone2=yellow would not be there__
--- @eqt
# The rest of it __@ti3 is in equity__
stack max=600 The cabins are too high by $600,000
- @s1 gray 150 $150,000 ;; Deferred tax liability, // too high
- @s2 green 450 __@s2+1.5* $450,000__ ;; Stockholders' equity, // too high
eq $600,000 | @s1 - $150,000 | @s2 = $450,000
```

So how much [ti1] is missing? Take the $6 million, [a1] divide it by 30 years, [a2] and depreciation is [a3] $200,000 a year. [y1] It's missing in Year 1, [y2] in Year 2, [yy] and in Year 3. [tt] So at the end of Year 3, the cabins are too high by [tt2] $600,000. [tax] And that changes another number, because of the tax. [tr1] On its tax return, Panda [ti2] did take the depreciation, [tr2] all $600,000. [bk] In its books, [bk2] there isn't any. [dl] So the books have a deferred tax liability. That's tax that it expects to pay later, and at 25%, [dl2] it's $150,000. [gone] If the books had the depreciation, too, that liability [gone2] wouldn't be there. So it's $150,000 too high. [eqt] And [ti3] the rest is in equity. The cabins are too high by $600,000. [s1] The deferred tax liability takes $150,000 of that, [s2] so stockholders' equity is too high by the other $450,000.

## What it does to income (income)

```screen
# Income is for __@ti1 Year 3 only__
[left 38]
image books-close 1:1 w=460
[right]
list plain
- @m1 Missing from Year 3: __@m2* $200,000__
- @tp Not the __@tp2=yellow $600,000__
- @tp3 The other $400,000 belongs to // Year 1 and Year 2, and it is __@tp4* in equity__
--- @net
# Now take out __@ti2 the tax__
table Year 3 | Should have been
- @i1 Depreciation expense | __@i1b* $200,000__ higher
- @i2 Income before taxes | 200,000 lower
- @i3 Income tax expense, at 25% | __@i3b* 50,000__ lower
- (total) @i4 Net income | __@i4b* $150,000__ lower
--- @chk
# Do the two statements __@ti3 agree__?
bridge h=470 $
- @b1 (start) Year 1 net income | 150,000
- @b2 Year 2 net income | +150,000
- @b3 Year 3 net income | +150,000
- @b4 (total) Equity | ((@b5 450,000))
```

Now for income. The income statement in our report is [ti1] for Year 3 only. [m1] So the expense that's missing is [m2] $200,000. [tp] Why isn't it [tp2] the whole $600,000? [tp3] Because the other $400,000 belongs to Year 1 and Year 2. Those years are closed, so that part is [tp4] in equity. [net] So for Year 3, [i1] depreciation expense should've been [i1b] $200,000 higher, [i2] and income before taxes should've been $200,000 lower. [i3] Less income means [ti2] less tax, and at 25%, it's [i3b] $50,000 lower. [i4] So net income should've been [i4b] $150,000 lower. [chk] Before we write anything, let's see if [ti3] the two statements agree. [b1] Net income was too high by $150,000 in Year 1, [b2] in Year 2, [b3] and in Year 3. [b4] Add them up, and it's [b5] $450,000, the same number that we have for equity.

## Which opinion is it? (which)

```screen
# Is it __@ti1 material__?
stack max=600 Materiality for this audit
- @mt gray 120 __@mt2 $120,000__
stack max=600 Net income is too high by
- @mt3 green 150 __@mt3+1.0 $150,000__
stack max=600 The cabins are too high by
- @mt4 green 600 __@mt4+0.8 $600,000__
--- @far
# Is it __@ti2 pervasive__?
svg h=620
<g style="font-family:'Source Serif 4',serif">
<rect x="0" y="0" width="900" height="610" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<text x="46" y="66" font-weight="500">Panda Lodge Inc.</text>
<path class="gr" d="M46 92H854" />
<text x="46" y="152" class="ax">Balance sheet</text><text x="470" y="152" class="ax">Income statement</text>
<text x="46" y="212" hl="r1+0.1*">Cash</text>
<text x="46" y="270" hl="r2+0.1*">Receivables</text>
<text x="46" y="328" hl="r2+0.6*">Land</text>
<text x="46" y="386" hl="w1+0.1=yellow*">Cabins</text>
<text x="46" y="444" hl="r2+1.1*">Debt</text>
<text x="46" y="502" hl="w3=yellow*">Deferred taxes</text>
<text x="46" y="560" hl="w5+0.2=yellow*">Equity</text>
<text x="470" y="212" hl="r3+0.3*">Cabin rentals</text>
<text x="470" y="270" hl="r4+0.2*">Wages</text>
<text x="470" y="328" hl="w2+0.1=yellow*">Depreciation</text>
<text x="470" y="386" hl="w3=yellow*">Income tax</text>
<text x="470" y="444" hl="w4=yellow*">Net income</text>
</g>
<text x="980" y="130" font-weight="500" data-at="w1">One asset is wrong,</text>
<text x="980" y="186" class="ax" data-at="w1+1.2">and what comes from it</text>
<text x="980" y="300" font-weight="500" data-at="r1">Everything else is right</text>
<text x="980" y="414" font-weight="500" data-at="pc">$600,000 of $9,500,000</text>
<text x="980" y="470" class="ax" data-at="pc2">About 6% of all its assets</text>
<text x="980" y="584" font-weight="500" data-at="qq" hl="qq+0.9*">Not pervasive: qualified</text>
--- @ca
# One problem can have __@ti3 more than one answer__
table California, year through June 2024 | The auditor's opinion
- @f1 The unemployment fund | __@f1a=yellow* No opinion__
- @f2 The larger group that the fund is part of | __@f2a* Qualified__
- @f3 Everything else | __@f3a* Clean__
text @wy How much of __@wy2 these statements__ does the problem reach?
small California State Auditor, report 2024-001.1, September 2025
```

Now we can pick the opinion. First, is it [ti1] material? [mt] For this audit, we set materiality at [mt2] $120,000. [mt3] Net income is off by $150,000, [mt4] and the cabins are off by $600,000. So yes, it is. [far] Then, is it [ti2] pervasive? Does it reach a large part of the statements? [w1] The cabins are wrong, and so are the numbers that come from them: [w2] depreciation, [w3] the taxes, [w4] net income, [w5] and equity. [r1] But cash is right. [r2] Receivables, land, and debt are right. [r3] And so are the rentals, [r4] and the wages. [pc] The mistake is $600,000, out of $9,500,000 of assets. [pc2] That's about 6%. [qq] So it isn't pervasive, and our opinion is qualified. [ca] You ask that question for each set of statements, and you can get [ti3] more than one answer. California couldn't support its records of the unemployment benefits that it had paid. [f1] For the unemployment fund, that was pervasive, so the auditor gave [f1a] no opinion. [f2] For the larger group that the fund is part of, the opinion was [f2a] qualified. [f3] And for everything else, it was [f3a] clean. [wy] It was the same problem, but [wy2] different statements.

## Write the opinion (opinion)

```screen
# The heading gets __@ti1 one more word__
[left 38]
image pen-change 1:1 w=460
[right]
note @hd A clean report ;; Opinion
note @hx Our report ;; __@hx2* Qualified__ Opinion
--- @op
# One phrase __@ti2 goes into the sentence__
[left 60]
doc Qualified Opinion
- @o1 In our opinion, __@o2* except for the effects__
- @o3 of the matter described in __@o3b=line the Basis__
- @o3 __@o3b+0.4=line for Qualified Opinion__ section of our
- @o3 report, the accompanying financial
- @o4 statements present fairly, in all
- @o4 material respects...
[right]
note @o3 Where to look ;; The basis explains it
note @o5 The rest of it ;; __@o5b* The same__ as // in a clean report
--- @fx
# Three ways to __@ti3 start that sentence__
table "In our opinion, ..." | What it means
- @fx1 "...except for __@fx2=line the effects__ of..." | __@fx3* We know them.__ Qualified
- @fy1 "...except for the __@fy2=line possible effects__ of..." | __@fy3 Evidence is missing.__ Qualified
- @sg "...because of __@sg2=line the significance__ of..." | It is pervasive. __@sg3=yellow Adverse__
```

Now for the words. In a clean report, [hd] the heading just says "Opinion." [hx] Ours gets [ti1] one more word: [hx2] "Qualified Opinion." [op] And then [ti2] one phrase goes into the sentence. [o1] In our opinion, [o2] except for the effects [o3] of the matter that's [o3b] in the basis section, [o4] the statements present fairly, in all material respects. [o5] So the rest of the sentence is [o5b] the same as in a clean report. [fx] On the exam, look closely at [ti3] how that sentence starts. [fx1] It's [fx2] "except for the effects" when [fx3] we know what they are. And we do, because we just worked them out. [fy1] It's "except for the [fy2] possible effects" when [fy3] evidence is missing, so we can't know. [sg] And "because of [sg2] the significance" starts [sg3] an adverse opinion.

## Write the basis (basis)

```screen
# First, say __@ti1 what is wrong__
[left 60]
doc Basis for Qualified Opinion
- @g1 The Company __@g1b=line has not recorded__
- @g1 __@g1b+0.4=line depreciation__ on its cabins...
- @g2 Accounting principles generally
- @g2 accepted in the United States of
- @g2 America require that buildings
- @g2 __@g2b=line be depreciated__ over their useful lives.
[right]
note @g1 What the company did
note @g2 What the rule is
--- @usd
# Then, give __@ti2 the dollars__
svg h=690
<g style="font-family:'Source Serif 4',serif">
<rect x="0" y="0" width="1010" height="684" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<text x="50" y="72" font-weight="500">Basis for Qualified Opinion</text>
<text x="50" y="148" data-at="d0">If depreciation had been recorded...</text>
<text x="50" y="220" data-at="d1">buildings, decreased by</text><text x="940" y="220" text-anchor="end" data-at="d1" hl="d1+0.5*">$600,000</text>
<text x="50" y="284" data-at="d2">deferred tax liability, decreased by</text><text x="940" y="284" text-anchor="end" data-at="d2" hl="d2+1.5*">$150,000</text>
<text x="50" y="348" data-at="d3">stockholders' equity, decreased by</text><text x="940" y="348" text-anchor="end" data-at="d3" hl="d3+0.5*">$450,000</text>
<path class="gr" d="M50 390H940" />
<text x="50" y="452" data-at="d4">depreciation expense, increased by</text><text x="940" y="452" text-anchor="end" data-at="d4" hl="d4+2.2*">$200,000</text>
<text x="50" y="516" data-at="d5">income tax expense, decreased by</text><text x="940" y="516" text-anchor="end" data-at="d5" hl="d5+1.4*">$50,000</text>
<text x="50" y="580" data-at="d6">net income, decreased by</text><text x="940" y="580" text-anchor="end" data-at="d6" hl="d6+0.6*">$150,000</text>
</g>
<text x="50" y="646" class="ax" style="font-size:30px">The real one is in sentences</text>
<text x="1080" y="220" class="ax" data-at="d1+1.4">Three years</text>
<text x="1080" y="284" class="ax" data-at="d2+1.8">25% of that</text>
<text x="1080" y="348" class="ax" data-at="d3+0.8">The rest</text>
<text x="1080" y="452" class="ax" data-at="d4+2.6">One year</text>
<text x="1080" y="516" class="ax" data-at="d5+1.8">25% of that</text>
<text x="1080" y="580" class="ax" data-at="d6+0.9">The rest</text>
--- @unk
# What if __@ti3 nobody knows the numbers__?
buckets h=190
- @u1 ![shrug] The managers never // worked them out
  - @u1b We __@u1b+0.1* work them out__ ourselves
- @u2 ![lost-records] There is no // reasonable way to do it
  - @u2b That is called __@u2b+0.3 impracticable__
  - @u3 The report __@u3+0.3* has to say so__
--- @lst
# The last line gets __@ti4 one more word, too__
[left 60]
doc Basis for Qualified Opinion
- @e1 ...We believe that the audit evidence
- @e1 we have obtained is sufficient and
- @e1 appropriate to provide a basis for our
- @e2 __@e2* qualified__ audit opinion.
[right]
note @e4 Our evidence ;; It __@e4+0.4* is enough__
note @e3 The accounting ;; That is __@e3+0.4=yellow what is wrong__
```

Under the opinion comes the basis. It has to say [ti1] what's wrong. [g1] First, what did the company do? It [g1b] hasn't recorded depreciation on its cabins. [g2] And what's the rule? Under GAAP, buildings have to [g2b] be depreciated over their useful lives. [usd] Then come [ti2] the dollars, and now we have all six numbers. [d0] If Panda had recorded the depreciation, [d1] buildings would be $600,000 lower. That's for three years. [d2] The deferred tax liability would be $150,000 lower, [d3] and equity, $450,000. [d4] In Year 3, depreciation expense would be $200,000 higher. That's for one year. [d5] Income tax would be $50,000 lower, [d6] and net income, $150,000. [unk] What if [ti3] nobody knows the numbers? [u1] If the managers just never worked them out, [u1b] we do it ourselves, like we did here. [u2] We can leave the numbers out only if there's no reasonable way to get them. [u2b] That's called impracticable, [u3] and then the report has to say so. [lst] And the last line of the basis gets [ti4] one more word, too. [e1] We have enough evidence for our [e2] qualified audit opinion. [e4] That's right, because nothing is missing from our evidence. [e3] It's the accounting that's wrong.

## What else can go in the report (stays)

```screen
# Can a note __@ti1=yellow make it right__?
[left 38]
image notes-check 1:1 w=460
[right]
list plain
- @nt The notes say that Panda Lodge Inc. // __@nt2 does not depreciate__ its cabins
- @nw But the number __@q3=yellow is still wrong__
- @em An emphasis of matter points to // something that was __@emr+0.2* reported the right way__
- @em2 So we __@em2+0.3=yellow can't use one__ for the cabins
--- @st
# A different matter __@ti2 can have one__
[left 38]
image house-storm 1:1 w=460
[right]
list plain
- @s1 In January, __@s1+0.4 a storm__ // closed half of the cabins
- @s2 The notes report it __@s3* the right way__
- @s4 So we can add __@s5* an emphasis of matter__
- @s6 The opinion is qualified // __@s6+0.8 for the depreciation only__
```

So what else can go in this report? [nt] Say that Panda's notes tell the reader that it [nt2] doesn't depreciate its cabins. Does that [ti1] make it right? [nw] No, because the number [q3] is still wrong. [em] There's a paragraph called an emphasis of matter. It points the reader to something important that the company [emr] reported the right way. [em2] So we can't use one for the cabins. [st] But we can use it for [ti2] a different matter. [s1] Say that a storm in January closed half of the cabins, [s2] and that the notes report it [s3] the right way. [s4] Then we can add [s5] a paragraph that points to that note. [s6] The opinion is still qualified, but only for the depreciation.

## If the problem is a different one (other)

```screen
# A different problem needs __@ti1 a different basis__
table What went wrong | What the basis gives
- @o1 An amount is wrong | __@o1a* The effects__, in dollars
- @o2 A disclosure is left out | __@o2a* The disclosure itself__, if practicable
- @o3 Evidence is missing | __@o3a* The reasons__ why we could not get it
text @ot And if there is a second problem? We __@ot2 describe that one, too__
--- @tl
# Tell the board __@ti2 before we issue it__
[left 42]
image board 1:1 w=500
[right]
note @gv Those charged with governance ;; Often the board
list numbers
- @t1 __@t1a What is wrong__, and why
- @t2 __@t2a The words__ that we plan to use
text @nv They __@nv2=yellow can't veto__ our report, // but they can __@fix2* get it fixed__
```

What if the problem is a different one? Then the basis gives the reader [ti1] something else. [o1] For a wrong amount, it gives [o1a] the effects, in dollars, like ours. [o2] When a disclosure is left out, it says what's missing, and if that's practicable, it gives [o2a] the disclosure itself. [o3] For missing evidence, it gives [o3a] the reasons why we couldn't get it. [ot] And if there's a second problem that would change the opinion, we [ot2] describe that one, too. [tl] There's one more thing to do [ti2] before we issue the report. We talk to [gv] those charged with governance, and that's often the board. [t1] We tell them [t1a] what's wrong, [t2] and we show them [t2a] the words that we plan to use. [nv] They [nv2] can't veto our report. But they can tell the managers [fix2] to fix the statements, and then our opinion is clean.

## The finished report (finish)

```screen
# Here is __@ti1 the finished report__
svg h=730
<g style="font-family:'Source Serif 4',serif">
<rect x="0" y="0" width="900" height="724" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<text x="450" y="60" text-anchor="middle" font-weight="500">Independent Auditor's Report</text>
<text x="46" y="142" font-weight="500" data-at="z1" hl="z1+0.3*">Qualified Opinion</text>
<text x="46" y="200" data-at="z1b">"...except for the effects of the matter..."</text>
<text x="46" y="286" font-weight="500" data-at="z2" hl="z2+0.2*">Basis for Qualified Opinion</text>
<text x="46" y="344" data-at="z2b">"...$600,000... $150,000... $450,000..."</text>
<text x="46" y="430" font-weight="500" data-at="z3" hl="z3+0.8*">Emphasis of Matter</text>
<text x="46" y="516" font-weight="500" data-at="z4">Responsibilities of Management...</text>
<text x="46" y="588" font-weight="500" data-at="z4+1.6">Auditor's Responsibilities...</text>
<text x="46" y="674" data-at="z4+3.0">Signature, city and state, and date</text>
</g>
<text x="980" y="142" class="ax" data-at="z1">"Except for" one thing</text>
<text x="980" y="286" class="ax" data-at="z2b">All six numbers</text>
<text x="980" y="430" class="ax" data-at="z3">The storm, not the cabins</text>
<text x="980" y="588" class="ax" data-at="z5" hl="z5+0.2*">The same as in a clean report</text>
```

So here's [ti1] the finished report. [z1] The first section is the qualified opinion, [z1b] with "except for the effects." [z2] The next one is the basis, [z2b] with all six numbers. [z3] There's an emphasis of matter, but it's about the storm, and not about the cabins. [z4] And after that come the two sections on responsibilities, the signature, and the date, [z5] the same as in a clean report.

## The steps, in order (recap)

```screen
# From __@ti1 the numbers to the words__
recap
- @r1 :search: The problem | What they did, and __@x1* what the rule is__
- @r2 :scale: The balance sheet | __@x2* Every year__ missing, then the tax
- @r3 :calendar: Income | __@x3* This year only__, less the tax
- @r4 :pen-line: The opinion | Except for __@x4* the effects__
- @r5 :list: The basis | What is wrong, and __@x5* the dollars__
- @r6 :file-text: A note in the statements | __@x6=yellow* Does not fix__ a wrong number
```

So that's how you go from [ti1] the numbers to the words. [r1] Start with the problem: what the company did, and [x1] what the rule is. [r2] For the balance sheet, count [x2] every year that's missing, and then take out the tax. The rest is equity. [r3] For income, count [x3] this year only. People often mix up those two. [r4] The opinion says "except for [x4] the effects," because we know them. [r5] The basis says what's wrong, and it gives [x5] the dollars. [r6] And a note [x6] never fixes a wrong number.

## Where to go next (outro)

[links] Now the heading, the opinion, and the basis all tell the reader the same thing. [next] We've already used one emphasis paragraph, for the storm. In the next video, we'll see when a report needs one, and how it's different from an other-matter paragraph. [date] Until next time.
