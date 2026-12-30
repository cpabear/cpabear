---
number: 11.5
title: Simulation: // review a draft Schedule M-1
subtitle: Tamsin Ridge Manufacturing, one line at a time
bear: laptop
voice: Rob
spoken: shine
links: This simulation, more like it, and the chapter
---

## Test the answer before the lines (hook)

```screen
# How do you __@ti1 review a Schedule M-1__?
[left 38]
image magnifier 1:1 w=480
[right]
big @re Somebody else took net income // to __@re2 taxable income__
list plain
- @k1 Is the item on __@k1+0.5* the right side__?
- @k2 Is __@k2+0.3* the amount__ right?
- @k3 Is anything __@k3+0.3* missing__?
--- @ro
# First, __@ti2 a rough test__
[left 38]
image report 1:1 w=480
[right]
big @r1 The income statement has // __@r1b $140,805 of current tax__
eq @r1c $140,805 ÷ 21% = ((@r2 $670,500))
text @r2+0.8 About how much __@r2b income was taxed__
small @chk Our own quick check: // the simulation does not ask for it
--- @r3
# The draft __@ti3=yellow is too far away__
columns h=350 $ max=783035
- (legend) gray Income for 2026
- @r3 What the tax suggests | ((@r3=black 670500))
- @r3b The end of the draft | ((@r3c=black 783035))
text @sp A special deduction or a tax credit can come __@sp2 between the two__
text @r5 Over __@r4b $112,000 apart__, so expect the right answer to be __@r5b* lower__
```

Reviewing a Schedule M-1 means that [re] somebody else has already taken a company from its net income to [re2] its taxable income, and [ti1] you have to say if they got it right. For every line, you ask three things. [k1] Is this item on the right side? [k2] Is the amount right? [k3] And is anything missing? [ro] But before you check the lines, do [ti2] a rough test. [chk] The simulation doesn't ask for it. It's only a quick check. [r1] This company's income statement has [r1b] $140,805 of current federal tax. [r1c] Divide that by the 21% rate, and you get [r2] $670,500. So that's about how much [r2b] income was taxed. [r3] Compare that with the draft. [r3b] It ends with [r3c] $783,035. The two don't have to match, [sp] because a special deduction or a tax credit can come [sp2] between them. [r5] But they're more than [r4b] $112,000 apart, and that's [ti3] a long way. So something is probably wrong, and the right answer is probably [r5b] lower. [title] In this video, we'll work the whole simulation. We'll see [view] what's on the screen, and then go down the form: [tax] the tax and the stock loss, [rent] the rent, [dep] the depreciation, [meals other] and the expenses. We'll look at [seven] a dividend, and put it all together [total] on the last line.

## What is on the screen (view)

```screen
# A draft for __@ti1 Tamsin Ridge Manufacturing__
[left 38]
image factory 1:1 w=500
[right]
big @co Your firm prepares its tax return
list plain
- @stf A staff accountant drafted // its __@stf2 2026 Schedule M-1__
- @you __@you+0.2* You review it__
- @as Total assets are $7,800,000, // so it is __@as2 Schedule M-1, not M-3__
--- @shot
# __@ti2 Three exhibits__, and a column to fill in
[left 68]
shot exam-view.png
- @exh (until@open) box 38,400,1912,208 ;; 1
- @open (until@colb) box 2008,228,940,1404 ;; 1
- @colb (until@colc) box 1074,1090,280,586 ;; 2
- @colc box 1354,1090,360,586 ;; 3
[right]
list numbers
- @exh Exhibits ;; Each opens beside the task
- @colb Column B ;; What the draft says
- @colc Column C ;; Yours, and __@zero 0__ is an answer
[full]
small Practice exam view. Not affiliated with or endorsed by the AICPA, NASBA, or Prometric.
--- @ex
# What is __@ti3 in the exhibits__?
cards h=270
- @e1 ![report] Income statement ;; __@e1+0.4 What the books say__
- @e2 ![notes] Controller's notes ;; __@e2+0.4* What the return__ // sees differently
- @e3 ![marked-return] The draft ;; __@e3b What may be wrong__
--- @wk
# Take the same __@ti4 four steps__ on every line
list numbers
- @wk1 __@wk1+0.3 The clue__ ;; In the income statement, or the notes
- @wk2 __@wk2+0.3 The rule__ ;; Which side counted it?
- @wk3 __@wk3+0.3* The amount__ ;; And then compare it with the draft
- @wk4 __@wk4+0.3 The effect__ ;; Does line 10 go up or down?
```

The company is [ti1] Tamsin Ridge Manufacturing. [co] Your firm prepares its tax return. [stf] A staff accountant has drafted its [stf2] 2026 Schedule M-1, [you] and you have to review it. [as] Its total assets are $7,800,000, which is under $10 million, so [as2] Schedule M-1 is the right form. [shot] This is the simulation, in our practice exam view. It's linked below the video. [ti2] [exh] There are three exhibits along the top, [open] and each one opens beside the task. [colb] Column B is what the draft says. [colc] Column C is for your answers, [zero] and if nothing belongs on a line, you enter a zero. [ex] So what's in [ti3] the exhibits? [e1] The income statement is what the books say. [e2] The controller's notes tell you what the tax return sees differently. [e3] And the draft is [e3b] what may be wrong. [wk] We'll take [ti4] four steps on every line. [wk1] Find the clue in the first two exhibits. [wk2] Remember the rule. [wk3] Work out the amount, and only then look at the draft. [wk4] And see what your answer does to line ten.

## The tax, and a loss on stock (tax)

```screen
# Line 2: there are __@ti1 two kinds of tax__
doc Income statement ;; Tamsin Ridge Manufacturing, Inc., 2026
- @in Income before federal income tax | $694,800
- @cu Federal income tax: current | __@cuf (140,805)__
- @de Federal income tax: deferred | __@def* (3,465)__
- (total) @in Net income | $550,530
text @bo Net income is after __@bob both of them__
--- @a1
# Line 2: add __@ti2 both parts__ back
table Line 2 | Draft | Correct | Line 10 moves
- @a1 Federal income tax | ((@a1b=black $140,805)) | __@a1c* $144,270__ | __@a1e +$3,465__
text @a1d The draft __@a1d+0.2=yellow missed the deferred tax__
--- @st
# Line 3: one stock __@ti3 lost money__
[left 38]
image share-drop 1:1 w=480
[right]
table Stock sold in 2026 | Amount
- @st1 Arlo Corp., loss | __@st1b -$18,000__
- @st2 Benning Corp., gain | __@st2b 7,000__
- (total) @st3 Left over | ((@st3b -$11,000))
--- @cl
# The loss is on the books, __@ti4=yellow but not on the return__
text @cl1 Capital losses are used only against __@cl1b* capital gains__
table Line 3 | Draft | Correct | Line 10 moves
- @a2 Capital losses over capital gains | 0 | __@a2b* $11,000__ | __@a2e +$11,000__
```

Start with line two, the federal income tax. [in] The income statement takes away [ti1] two kinds. [cu] There's the current tax, [cuf] $140,805. [de] And there's a deferred tax of [def] $3,465. [bo] Net income is what's left after [bob] both of them, and a corporation can't deduct either one on its return. [a1] So you add [ti2] both back. [a1b] The draft has only the current tax. [a1d] It missed the deferred part. The answer is [a1c] $144,270, and line ten goes up by [a1e] $3,465. [st] Line three is about stock. The company sold two, and [ti3] one lost money. [st1] The notes say that it lost [st1b] $18,000 on its shares in Arlo, [st2] and made [st2b] $7,000 on its shares in Benning. [st3] Put them together, and [st3b] $11,000 of loss is left over. [cl] The books have already taken that loss. [cl1] But on the return, a corporation can use a capital loss only against [cl1b] capital gains, so [ti4] this year, it can't take the rest. [a2] The draft says zero. The right answer is [a2b] $11,000, and line ten goes up [a2e] by the same amount.

## Rent that came early (rent)

```screen
# Line 4: the tenant __@ti1 paid for next year__
[left 38]
image sublease 1:1 w=500
[right]
big @sub Part of the plant is rented out, // for __@sub2 $4,000 a month__
list plain
- @pd On December 20, 2026, // the tenant paid __@pd2* $24,000__
- @pd3 For __@pd3+0.2 January to June__ of 2027
- @un The books call it __@unb unearned rent__
--- @wh
# When is __@ti2 the $24,000__ income?
table | 2026 | 2027
- @w1 On the books | 0 | __@w1+0.4 $24,000__
- @w2 On the return | ((@w2b $24,000)) | 0
text @w3 Rent is taxed __@w3+0.4* when it is received__
text @w4 Some advance payments can wait a year. __@w4b=yellow Rent cannot.__
--- @a3
# Line 4 is __@ti3 not zero__
[left 38]
image calendar 1:1 w=460
[right]
table Line 4, income not on the books yet | Amount
- @a3 The draft | 0
- @a3b Correct | ((@a3c $24,000))
- @a3e Line 10 moves | __@a3e+0.4 +$24,000__
```

Line four is income that's taxed now, but isn't on the books yet. The draft says zero, so look for money that came in early. [sub] The notes say that Tamsin Ridge rents out part of its plant, for [sub2] $4,000 a month. [pd] And on December 20, the tenant paid [pd2] $24,000, [pd3] for January to June of [ti1] next year. [un] The company recorded that as [unb] unearned rent, which is correct on the books. [wh] But when is [ti2] it taxed? [w1] The books will count it in 2027. [w2] The return counts it [w2b] in 2026, because [w3] rent is taxed when it's received. [w4] Some advance payments can wait a year, but [w4b] rent can't. [a3] So line four [ti3] isn't zero. [a3b] It's [a3c] $24,000, and line ten goes up [a3e] by $24,000, too.

## The wrong side counts twice (dep)

```screen
# Which side has __@ti1 more depreciation__?
[left 38]
image factory-machine 1:1 w=480
[right]
table Depreciation for 2026 | Amount
- @d1 On the return | __@d1b $210,000__
- @d2 On the books | 142,000
- (total) @d3 Extra, on the return | ((@d3b $68,000))
--- @si
# The amount is right, __@ti2=yellow and the line is wrong__
buckets h=200
- @s5 ![ledger] __@s5+0.2 Line 5a__ adds
  - @s5b When __@s5b+0.2 the books__ took more
  - @s5c __@s5c+0.3=yellow* The draft put it here__
- @s8 ![tax-return] __@s8+0.2 Line 8__ takes away
  - @s8b When __@s8b+0.2 the return__ took more
  - @s8c __@s8c+0.3* It belongs here__
--- @tw
# It moves line 10 __@ti3 by twice as much__
stack max=136000 Too much income in the draft: __@tw3 $136,000__
- @tw1 gray 68000 $68,000 ;; __@tw1+0.6 Added__ by mistake
- @tw2 green 68000 $68,000 ;; __@tw2+0.6 Never taken away__
table Two lines to fix | Draft | Correct | Line 10 moves
- @a4 Line 5a, depreciation | $68,000 | __@a4b* 0__ | -$68,000
- @a5 Line 8, deductions not on the books | 0 | __@a5b* $68,000__ | -$68,000
```

Now the biggest mistake in the draft. [d1] The notes say that the return deducts [d1b] $210,000 of depreciation, [d2] and the income statement has $142,000. So [ti1] the return has [d3] [d3b] $68,000 more. [si] The draft has exactly that number, $68,000, but it's [ti2] on the wrong line. [s5] Line 5a adds an amount back, [s5b] and that's for when the books took more than the return. [s5c] That's where the draft put it. [s8] Line eight takes an amount away, [s8b] and that's for when the return took more, as it did here. [s8c] So it belongs on line eight. [tw] And this is worse than leaving it out. [tw1] The draft added $68,000 that it shouldn't have, [tw2] and it never took away the $68,000 that it should have. So the draft's income is [tw3] $136,000 too high. That's [ti3] twice the amount. [a4] On line 5a, the answer is [a4b] zero, [a5] and on line eight, it's [a5b] $68,000.

## Lunch and golf (meals)

```screen
# Line 5c: __@ti1 half of the meals__
stack max=18000 Meals with customers: __@me1 $18,000__
- @me2 gray 9000 $9,000 ;; The return __@me2+0.6 deducts this half__
- @me3 green 9000 $9,000 ;; __@me3+0.4* Added back__, and the draft has it
--- @go
# The draft __@ti2=yellow forgot the golf__
[left 38]
image golf-outing 1:1 w=500
[right]
table Line 5c | Amount
- @go+0.4 Half of the meals | $9,000
- @go1 A golf outing, all of it | __@go2* 6,500__
- (total) @bo Correct | ((@bo2 $15,500))
text @a6 Line 10 goes up __@a6e by $6,500__
```

Line 5c is for travel and entertainment. The company spent [me1] $18,000 on meals with customers. [me2] The return deducts half, so you add back [ti1] the other half, [me3] $9,000. The draft has that part, and nothing else. [go] But the income statement has one more line. [go1] It's $6,500 for a golf outing with customers. That's entertainment, and the return deducts none of it. [ti2] The draft forgot it, so [go2] add back the whole amount. [bo] Line 5c is [bo2] $15,500, [a6] and that moves line ten up [a6e] by $6,500.

## One to take out, two to put in (other)

```screen
# Line 5, other: __@ti1 what the draft has__
cards h=250
- @o1 ![letter] Fine to the state ;; $7,500. __@o1b It stays__
- @o2 ![insurance] Life insurance ;; $4,800. __@o2b It stays__
- @o3 ![statehouse] State income tax ;; __@o3c Both deduct it__, // so __@o3b=yellow* take it out__
--- @es
# Bad debts are __@ti2 an estimate__ on the books
[left 32]
image bills 1:1 w=420
[right]
stack max=31000 Expense on the books: __@b2 $31,000__
- @b3 gray 19000 __@b3+0.6 $19,000__ ;; Written off: deducted
- @b4 green 12000 __@b4b* $12,000__ ;; Not yet
--- @v1
# Warranties are an estimate, __@ti4 too__
[left 32]
image warranty-fix 1:1 w=420
[right]
stack max=26000 Expense on the books: __@v2 $26,000__
- @v3 gray 21500 __@v3b $21,500__ ;; Claims paid: deducted
- @v4 green 4500 __@v4b* $4,500__ ;; Not yet
--- @ln
# Build the line __@ti3 again__
table Line 5, other | Draft | Correct
- @ln+0.4 Fine | $7,500 | $7,500
- @ln+0.6 Officers' life insurance | 4,800 | 4,800
- @l1 State income tax | 38,000 | __@l1b=yellow 0__
- @l2 Bad debts | 0 | __@l2+0.3 12,000__
- @l3 Warranties | 0 | __@l3+0.3 4,500__
- (total) @l4 Line 5, other | $50,300 | ((@l4b $28,800))
text @a7 Line 10 goes down __@a7e by $21,500__
```

The rest of line five has [ti1] three things in the draft. [o1] A fine that the company paid to the state. The return can't deduct it, so [o1b] it stays. [o2] Premiums on life insurance for its officers. The notes say that the company is the one who collects, so [o2b] those stay, too. [o3] And $38,000 of state income tax. That's an expense on the books, but [o3c] the return deducts it as well, so there's no difference. [o3b] Take it out. [es] Now, what's missing? Look for estimates. [ti2] The books estimate bad debts, and took [b2] $31,000 of expense. But the return waits until a debt is really written off, and the notes say that [b3] only $19,000 was. [b4] So add back the other [b4b] $12,000. [v1] Warranties are [ti4] an estimate, too. The books expensed [v2] $26,000, [v3] and the company paid [v3b] $21,500 of claims. [v4] That leaves [v4b] $4,500 to add back. [ln] Let's build the line [ti3] again. [l1] The state tax [l1b] goes, [l2] the bad debts come in, [l3] and so do the warranties. [l4] That's [l4b] $28,800, not $50,300. [a7] So this time, line ten goes down, [a7e] by $21,500.

## A dividend that waits (seven)

```screen
# Line 7: __@ti1 one of these__ does not belong
doc Draft line 7 ;; Income on the books, not on the return
- @i1 Tax-exempt interest | __@i1b $9,600__
- @i2 Dividends-received deduction | __@i2b=yellow $26,000__
- (total) @i3 Line 7 in the draft | $35,600
text @i4 A deduction is not __@i4b=yellow income that is left out__
--- @dv
# The deduction is real, but __@ti2 it comes later__
[left 36]
image shares 1:1 w=450
[right]
big @dv0 The company owns // __@dv0b 25% of the payer__
eq @dv1 65% × $40,000 = ((@dv2 $26,000))
list plain
- @dv3 Schedule M-1 ends __@dv3b at line 28__ // of Form 1120
- @dv4 Special deductions come __@dv4b* after that__
- @dv5 What is left is used __@dv5b to figure the tax__
--- @an
# Take __@ti3 the $26,000 off__ line 7
table Line 7 | Draft | Correct | Line 10 moves
- @a8 Income on the books only | $35,600 | __@a8b* $9,600__ | __@a8e +$26,000__
text @q The last question asks __@q+0.5 where the $26,000 goes__
text @q2! After line 28 of Form 1120, __@q2b* as a special deduction__
```

Line seven is income that's on the books, but not on the return. [i1] The draft has the tax-exempt interest, [i1b] $9,600, and that's right. [i2] Then it has [i2b] $26,000 for a dividends-received deduction. [ti1] That one doesn't belong. [i4] The $40,000 of dividends is income on the return, too. [i4b] Nothing was left out. [i3] So the line shouldn't be $35,600. [dv] The deduction itself is fine. [dv0] Tamsin Ridge owns [dv0b] 25% of the company that paid the dividend, [dv1] so it can deduct 65% of it, and that's [dv2] $26,000. But [ti2] it comes later. [dv3] Schedule M-1 ends [dv3b] at line 28 of Form 1120. [dv4] The special deductions come [dv4b] after that, [dv5] and what's left is the income that you use [dv5b] to figure the tax. We'll need that number at the end. [an] So take [ti3] the $26,000 off line seven. [a8] That leaves [a8b] $9,600, and line ten goes up by [a8e] $26,000. [q] The last question in the simulation asks where this deduction goes. [q2] The answer is after line 28, [q2b] as a special deduction.

## The last line, and a check (total)

```screen
# What the draft __@ti4 left out__
table Amounts to add | Line | Line 10 moves
- @g1 Deferred tax | 2 | +$3,465
- @g2 Stock loss | 3 | +11,000
- @g3 Rent | 4 | +24,000
- @g4 Golf outing | 5c | +6,500
- @g5 Bad debts and warranties | 5 | +16,500
- (total) @g6 Together | | ((@g6b +$61,465))
--- @br
# From the draft __@ti1 to the right answer__
bridge h=440 $ max=880000
- @t1 (start) The draft's line 10 | ((@t1b=black 783035))
- @t2 Amounts // left out | +61465
- @t3 Dividend // deduction | +26000
- @t4 State // income tax | -38000
- @t5 Depreciation, // twice | ((@t5b -136000))
- @t6! (total) The correct // line 10 | ((@t6b 696500))
--- @sh
# Line 10, __@ti2 the way the form does it__
table Schedule M-1 | Draft | Correct
- @h1 Line 6: everything added | $818,635 | $774,100
- @h2 Line 9: everything taken away | 35,600 | 77,600
- (total) @h3 Line 10: line 6 less line 9 | $783,035 | ((@h3b $696,500))
--- @pf
# Does it __@ti3 pass the test__ now?
table The rough test, again | Amount
- @p1 Line 10 | $696,500
- @p2 Dividends-received deduction | -26,000
- (total) @p3 Income to be taxed | __@p3b $670,500__
eq @p4 $670,500 × 21% = ((@p5 $140,805))
--- @p6
# The two agree, but it is __@ti5=yellow only a check__
[left 38]
image magnifier 1:1 w=480
[right]
table Federal income tax for 2026 | Amount
- @p6 21% of $670,500 | $140,805
- @p6+0.8 Current tax on the books | ((@p7 $140,805))
text @p8 It is __@p8+0.2* a very good sign__
```

Now let's see what all of that did. First, there's [ti4] what the draft left out: [g1] the deferred tax, [g2] the stock loss, [g3] the rent, [g4] the golf, [g5] and the bad debts and warranties. [g6] That's [g6b] $61,465 to add. [br] [t1] So start where the draft ended, at [t1b] $783,035, [t2] and add that. [t3] The dividend deduction adds $26,000, because it came off too early. [t4] The state tax takes away $38,000. [t5] And the depreciation takes away [t5b] $136,000, because it was on the wrong side. [t6] That brings us to [t6b] $696,500, [ti1] the right answer. [sh] Check it [ti2] the way the form does it. [h1] Line six adds up to $774,100. [h2] Line nine is $77,600, the interest and the depreciation. [h3] Take one from the other, and [h3b] it's the same number. [pf] And does it [ti3] pass our rough test? [p1] Start with $696,500, [p2] take off the $26,000, [p3] and you get [p3b] $670,500. [p4] At 21%, that's [p5] $140,805. [p6] And that's exactly [p7] the current tax on the income statement. It's [ti5] only a check. But when the two agree, it's [p8] a very good sign.

## Your next review (recap)

```screen
# __@ti1 A checklist__ for the next draft
recap
- @r1 :calculator: Before you start | __@r1b* Current tax ÷ 21%__
- @r2 :landmark: Federal income tax | __@r2b* Current and deferred__
- @r3 :arrow-left-right: The wrong side | __@r3b=yellow* Counts twice__
- @r4 :hourglass: Money or losses at the wrong time | __@r4b* Rent, and stock losses__
- @r5 :scan-search: Estimates on the books | __@r5b* What really happened__?
- @r6 :flag: Dividends-received deduction | __@r6b* After line 28__
```

Here's [ti1] a checklist for the next draft. [r1] Before you start, [r1b] divide the current tax by 21%, and see if the draft is close. [r2] Add back federal income tax, [r2b] both current and deferred. [r3] Check the side of every item, because the wrong side [r3b] counts twice. [r4] Look for things that the return counts at another time, [r4b] like rent that was paid early, and a stock loss that has to wait. [r5] For every estimate, [r5b] ask what really happened: what was written off, and what was paid. [r6] And the dividends-received deduction comes [r6b] after line 28.

## Where to go next (outro)

That's a whole review, from the first test to the last line. [links] This simulation is free on cpabear.com, and there are more like it, along with the full chapter. Try this one yourself, now that you know what to look for. [next] In the next video, we'll look at what happens when a corporation gives money away. There's a limit at the top, and now there's one at the bottom, too. [date] See you there.
