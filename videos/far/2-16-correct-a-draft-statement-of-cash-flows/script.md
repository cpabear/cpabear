---
number: 2.16
title: Simulation: correct a draft // statement of cash flows
subtitle: Ollerton Hardware Supply Inc., $156,000 off
bear: laptop
voice: Rob
spoken: shine
links: This simulation, more like it, and the chapter
---

## Why cash changed (hook)

```screen
# What is __@ti1 a statement of cash flows__ for?
[left 38]
image cash 1:1 w=500
[right]
big @why It explains why cash changed // during the year
list plain
- @o __@o+0.1 Operating__
- @i __@i+0.1 Investing__
- @f __@f+0.1 Financing__
--- @add
# The parts have to __@add2* reach the cash at the end__
cards h=165 join=+
- @add+0.3 ![piggybank] Beginning // cash
- @add+0.7 ![register] Operating
- @add+1.1 ![factory-machine] Investing
- @add+1.5 ![bank] Financing
text @bad If they don't, something is wrong
text @evn If they do, it can __@evn+0.6=yellow still be wrong__
--- @sp
# __@ti2 Spirit Airlines__ got the total right
logo spirit-airlines
table Cash flows, __@sm 2019__ | First | Corrected
- Operating | ((@s1=black $409 million)) | ((@s2 $551 million))
- Investing | (315 million) | @s2 (457 million)
- Financing | (120 million) | @s2+0.2 (120 million)
- (total) @s3 Change in cash | __@s3+0.5=black ($26 million)__ | __@s3+0.9=black ($26 million)__
text @q3 Readers look at __@q3+1.2 operating__ to see what the business itself brings in
small Rounded, from Spirit Airlines' Form 10-K/A for 2019, Note 22
```

[ti1] A statement of cash flows explains [why] why a company's cash changed during the year. [o] Some of the change comes from operating, [i] some from investing, [f] and some from financing. [add] Add them to the cash at the beginning, and you have to [add2] reach the cash at the end. [bad] If you don't, something in the statement is wrong. [evn] But even when you do, it can still be wrong. [sp] That happened to [ti2] Spirit Airlines. In 2020, it said that its statement [sm] for 2019 had a mistake. [s1] It had subtracted $142 million in operating, [s2] and that belonged in investing. [s3] The change in cash was the same both times. [q3] But people look at operating to see what the business itself brings in. [title] In this video, we'll correct a whole draft. We'll see [view] what's on the screen, [gain signs liabs] correct the operating section line by line, [classify] and put five items where they belong. Then we'll [totals] fix the other two totals, [check] find every dollar that was missing, [under] and look at what goes under the statement.

## What is on the screen (view)

```screen
# __@ti1 Ollerton Hardware Supply Inc.__ has a draft
[left 38]
image hardware-shop 1:1 w=500
[right]
big @who It sells building hardware // to contractors and stores
list plain
- @stf A staff accountant drafted // the __@stf+0.8 statement of cash flows__
- @you __@you+0.2* You review it__
--- @shot
# There are __@ti2 three exhibits__ and three columns
[left 68]
shot exam-view.png
- @exh (until@open) box 39,400,1912,208 ;; 1
- @open (until@colb) box 2008,230,940,1400 ;; 1
- @colb (until@colc) box 992,1230,341,468 ;; 2
- @colc box 1333,1230,500,468 ;; 3
[right]
list numbers
- @exh Exhibits ;; Each opens beside the task
- @colb Column B ;; What the draft says
- @colc Column C ;; Yours, with a __@neg minus sign__ // for a negative amount
[full]
small Practice exam view. Not affiliated with or endorsed by the AICPA, NASBA, or Prometric.
--- @dr
# The draft and the balance sheets __@ti3=yellow disagree__
[left 52]
doc Draft statement of cash flows ;; Ollerton Hardware Supply Inc. // Year 2
- @dr+0.3 Operating | 561,500
- @dr+0.3 Investing | (358,000)
- @dr+0.3 Financing | (265,000)
- (total) @d4 Change in cash | ((@d4+0.6=black (61,500)))
[right]
cap On __@bs the balance sheets__
table Cash | Amount
- @b1 Year 1 | $317,500
- @b3 Year 2 | 412,000
- (total) @b2 Change | ((@b2+0.4 $94,500))
text @gap The gap: __@gap+0.3* $156,000__
--- @plan
# Don't look for __@ti4=yellow one number__
[left 38]
image search 1:1 w=480
[right]
big @p1 $156,000 may be many mistakes
list plain
- @p2 Correct __@p2+0.4* every line__
- @p3 Then see if the gap // __@p3+0.5 is explained__
```

[ti1] Ollerton Hardware Supply [who] sells building hardware to contractors and stores. [stf] A staff accountant has drafted its statement of cash flows, by the indirect method, [you] and you have to review it. [shot] This is the simulation, in our practice exam view. It's linked below the video. [exh] There are [ti2] three exhibits along the top. [open] Click one, and it opens beside the task. [colb] Column B is what the draft says. [colc] Column C is for your answers. [neg] A negative amount needs a minus sign. [dr] Now look at the draft. [d4] It says that cash went down by $61,500. But on [bs] the balance sheets, [b1] cash went from $317,500 [b3] to $412,000. [b2] That's up by $94,500. [ti3] So the two disagree, [gap] and the gap is $156,000. [plan] Where do you start? Don't look for [ti4] one mistake of $156,000. [p1] It may be many, and some may hide others. [p2] So correct every line, [p3] and at the end, see if the whole gap is explained.

## The gain was counted twice (gain)

```screen
# The first line is __@ti1 a gain__
[left 46]
image old-shelving 4:3 w=620
[right]
table Shelving, sold in April | Amount
- @g1 Cost | $160,000
- @g2 Accumulated depreciation | (118,000)
- (total) @g3 Carrying amount | ((@g3+0.4=black $42,000))
eq @g4 $64,000 - $42,000
eq @g5 = ((@g5+0.5 $22,000)) gain
--- @two
# The gain is __@ti2 part of the $64,000__
stack max=64000 Cash from the sale: __@w1 $64,000__
- @two+0.4 gray 42000 $42,000 ;; Carrying amount
- @w2 green 22000 __@w2+0.4 $22,000__ ;; The gain
list plain
- @w3 All of it goes in __@w3+0.4 investing__
- @w4 The gain is also in __@w4+0.5=yellow net income__
- @w5 So operating __@w5+0.4* takes the gain out__
--- @both
# The draft got __@ti3=yellow both halves__ wrong
table The sale of the shelving | Draft | Correct
- @h1 Operating: the gain | __@h1+0.6=yellow 22,000__ | @h2 ((@h2+0.4 (22,000)))
- @h3 Investing: the cash | __@h3+0.6=yellow 42,000__ | @h4 ((@h4+0.4 64,000))
--- @nt
# A wrong sign __@ti4* counts twice__
[left 38]
image calculator-tape 1:1 w=480
[right]
big The draft added $22,000
list plain
- @nt3 Take it out: __@nt3+0.5 22,000__
- @nt4 Then subtract it: __@nt4+0.5 22,000__
- @nt2 Operating falls by __@nt2+0.5* $44,000__
```

The first line is [ti1] a gain on the sale of equipment. In April, the company sold some shelving. [g1] It had cost $160,000, [g2] with $118,000 of accumulated depreciation, [g3] so its carrying amount was $42,000. [g4] It sold for $64,000 in cash, [g5] so the gain is $22,000. [two] Where does that go? The company received [w1] $64,000, [w2] and [ti2] the gain is part of it. [w3] All of that cash goes in investing. [w4] But the gain is in net income, too, and that's where the operating section begins. [w5] So you take it out of operating, or it counts twice. [both] The draft got [ti3] both halves wrong. [h1] It added the gain, [h2] and the answer is negative $22,000. [h3] And in investing, it showed only the carrying amount, [h4] when the company received $64,000. [nt] Notice that a wrong sign [ti4] counts twice. [nt3] You take out the $22,000 that was added, [nt4] and then you subtract $22,000. [nt2] So operating falls by $44,000.

## Two more wrong signs (signs)

```screen
# __@ti1 The discount__ used no cash
[left 38]
image bond 1:1 w=480
[right]
big @i1 Interest expense: $64,000
list plain
- @i2 Of that, __@i2+0.3 $4,000 is amortization__ // of the discount
- @i3 __@i3+0.3=yellow Nobody paid__ that part
- @i4 Add it back: __@i4+0.6* 4,000__
text @i5 A premium goes the other way: subtract it
--- @inv
# __@ti2 Inventory__ went down
stack max=745000 At the end of Year 1
- @v1 gray 745000 __@v1+0.6 $745,000__
stack max=745000 At the end of Year 2
- @v2 gray 702000 __@v2+0.5 $702,000__
- @v3 green 43000 __@v3+0.5 $43,000__ ;; Sold, not replaced
text @v5 In cost of goods sold, but __@v5+0.6=yellow not bought this year__
text @v4 Add it back: __@v4+0.6* 43,000__
--- @rule
# Check __@ti3 every sign__ the same way
buckets h=210
- @r1 ![warehouse] Assets go __@r1+0.5=yellow the other way__
  - @r2 Receivables up: // subtract 45,000
  - @r3 Inventory down: // add 43,000
- @r4 ![bills] Liabilities go __@r4+0.5* the same way__
  - @r5 Accounts payable up: // add 22,000
  - @r6 Accrued wages down: // subtract 6,000
```

The next two lines have the wrong sign. The first is [ti1] the bond discount. [i1] Interest expense is $64,000, [i2] and $4,000 of that is amortization of the discount. [i3] It made net income smaller, but nobody paid it. [i4] So you add it back, and the answer is $4,000. [i5] A bond premium goes the other way. You subtract it. [inv] The second is [ti2] inventory. [v1] It went from $745,000 [v2] to $702,000. [v3] So the company sold $43,000 more goods than it bought. [v5] That $43,000 is in cost of goods sold, but it wasn't bought this year. [v4] So you add it back. [rule] You can check [ti3] every sign the same way. [r1] An asset goes the other way from cash. [r2] Receivables went up, so subtract. [r3] Inventory went down, so add. [r4] A liability goes the same way as cash. [r5] Accounts payable went up, so add. [r6] Accrued wages went down, so subtract.

## Who does the company owe? (liabs)

```screen
# The draft left out __@ti1 customer deposits__
[left 42]
image door-order 1:1 w=520
[right]
big @c1 Contractors pay early // for __@c1b special orders__
table Customer deposits | Amount
- @c2 Year 1 | $15,000
- @c2+0.4 Year 2 | 27,000
- (total) @c3 Add in operating | ((@c3+0.5 $12,000))
--- @div
# Not every liability is __@ti2 operating__
buckets h=230
- @div+0.3 ![door-order] Customer deposits
  - @o1+0.2 Owed to __@o1+0.8 customers__
  - @o2 __@o2+0.3* Operating__: 12,000
- @div+0.5 ![shareholders] __@o0 Dividends payable__
  - @o0b Up 10,000, so the draft __@o0b+1.6=yellow added it__
  - @o3+0.2 Owed to __@o4 shareholders__
  - @o5 __@o5+0.3* Financing__
  - @o6 The operating answer: __@o6+0.4=yellow 0__
--- @op
# The operating section, __@ti3 corrected__
bridge h=430 $
- @t1 (start) Draft | ((@t1+0.5=black 561500))
- @t2 The gain | -44000
- @t3 Two wrong signs | +94000
- @t4 Two liabilities | +2000
- @t5 (total) Correct | ((@t5+0.5 613500))
```

Two lines are left, and both are liabilities. The draft has no line for [ti1] customer deposits. [c1] Contractors pay early for [c1b] special orders. The company has the cash, but it hasn't earned the revenue yet. [c2] Those deposits went from $15,000 to $27,000, [c3] so you add $12,000. [div] The other one is [o0] dividends payable. [o0b] It went up by $10,000, and the draft added that in operating. But [ti2] not every liability is operating. Ask who the company owes. [o1] The deposits are owed to customers, [o2] and that's operating. [o3] The dividends are owed [o4] to shareholders, [o5] and paying them is financing. [o6] So the answer in operating is zero. [op] Now [ti3] correct the total. [t1] The draft had $561,500. [t2] The gain takes away $44,000. [t3] The two wrong signs add $8,000 and $86,000. [t4] The two liabilities add $12,000 and take away $10,000. [t5] The answer is $613,500.

## Which section, or none? (classify)

```screen
# __@ti1=yellow No cash__ moved for this machine
[left 40]
image factory-machine 1:1 w=500
[right]
big @m1 A packaging machine, for $90,000
list plain
- @m2 Paid with __@m2+0.4 a three-year note__ // to the seller
- @m3 The purchase is __@m3+0.6* not on the statement__
- @m4 __@m4+0.8 Disclosed__ as a noncash investing // and financing activity
--- @lnd
# __@ti4=yellow No cash__ for the land, either
[left 40]
image empty-lot 1:1 w=500
[right]
big @l1 Land, for 5,000 new shares
list plain
- @l2 Fair value that day: __@l2+0.6* $150,000__
- @l3 December appraisal: $165,000
- @l4 __@l4+0.3=yellow Changes nothing__ here
--- @pay
# Paying the seller is __@ti2 financing__ here
timeline pad=0 12..36
- @pay+0.2 year gray 12..24 Year 2
- @pay+0.2 year gray 24..36 Year 3
- @k1 20 __@k1+0.4 September 1__ ;; The machine, for __@k5 a note__
- @k2 23.5 ^ __@k2+0.6* $18,000 of principal__ ;; Financing: it repays debt
note @k3 Paid at the purchase, or soon after? ;; Then the payment is __@k4 investing__: it buys the machine.
--- @five
# The __@ti3 five items__ of Part 2
cards h=165
- @a1 ![old-shelving] Cash for // the shelving ;; __@a1+0.8 Investing__
- @a2 ![factory-machine] The machine ;; __@a2+0.8 Disclosed__
- @a3 ![loan] Principal // on the note ;; __@a3+0.8 Financing__
- @a4 ![empty-lot] The land ;; __@a4+0.8 Disclosed__
- @a5 ![coins] Interest paid ;; __@a5+0.8* Operating__
```

Part 2 asks where five items go. Take [m1] the packaging machine, for $90,000. [m2] The company gave the seller a three-year note. [ti1] No cash moved, [m3] so the purchase isn't on the statement at all. [m4] You disclose it, as a noncash investing and financing activity. [lnd] The company also got some land, [l1] for 5,000 new shares of its own. [ti4] No cash there, either. [l2] So you disclose it, at its fair value of $150,000. [l3] In December, an appraisal said $165,000, [l4] but that changes nothing here. [pay] But the payments on the machine's note are cash. [k1] The machine came in September, [k2] and by the end of the year, the company had paid $18,000 of principal. [ti2] That's financing, because it repays debt. [k3] When a company pays for equipment at the purchase, or soon after it, [k4] that payment is investing. This was [k5] a loan from the seller, over three years. [five] So here are [ti3] all five. [a1] The cash from the shelving is investing. [a2] The machine is only disclosed. [a3] The principal is financing. [a4] The land is only disclosed, too. [a5] And interest paid is operating, even though the debt is financing.

## The other two totals (totals)

```screen
# The draft put __@ti1=yellow the note__ in investing
stack max=400000 Equipment in the draft: __@e1 $400,000__
- @e2 green 310000 $310,000 ;; Paid, for forklifts and racking
- @e3 (hatch) 90000 __@e3+0.4=yellow $90,000__ ;; The note
list plain
- @e7 The note __@e7+0.4* comes out__
--- @inv
# __@ti4 Investing__, corrected
[left 38]
image forklift 1:1 w=480
[right]
table Investing | Amount
- @e4 From the shelving | $64,000
- @e5 Equipment, in cash | (310,000)
- (total) @e6 Total | ((@e6+0.5 ($246,000)))
--- @dv
# Dividends __@ti2 paid__, not declared
[left 38]
image shareholders 4:3 w=520
[right]
tacct Dividends payable
- @d1 right Beginning | 30,000
- @d2 right __@d6=yellow Declared__ | 120,000
- @d3 right (total) Ending | 40,000
- @d5 left Paid | ((@d5+0.5 110,000))
--- @fin
# __@ti3 Financing__ was missing a payment
table Financing | Draft | Correct
- @f1 Bank note | (100,000) | (100,000)
- @f2 Note for the machine | __@f2+0.4=yellow Not included__ | (18,000)
- @f3 Dividends | __@f3+0.4=yellow (120,000)__ | (110,000)
- @f4 Treasury stock | (45,000) | (45,000)
- (total) @f5 Total | ($265,000) | ((@f5+0.6 ($273,000)))
```

Part 3 asks for the other two totals. In investing, the draft had [e1] $400,000 of equipment. [e2] The company paid $310,000 in cash, for forklifts and racking. [e3] The other $90,000 is [ti1] the note, [e7] so it comes out. [inv] Now correct [ti4] the total. [e4] Investing is $64,000 in, [e5] and $310,000 out. [e6] That's negative $246,000. [dv] For financing, you need the dividends that were [ti2] paid. [d1] The company owed $30,000 at the beginning. [d2] It declared $120,000, [d3] and it owed $40,000 at the end. [d5] So it paid $110,000. The draft used [d6] the amount declared. [fin] Now add up [ti3] financing. [f1] The bank note is $100,000. [f2] The draft left out the $18,000 on the machine's note. [f3] The dividends are $110,000, [f4] and the company bought $45,000 of its own stock. [f5] That's negative $273,000.

## Where the $156,000 was (check)

```screen
# Does it reach __@ti1 the balance sheet__?
bridge h=430 $
- @x1 (start) Year 1 | 317500
- @x2 Operating | +613500
- @x3 Investing | -246000
- @x4 Financing | -273000
- @x5 (total) Year 2 | ((@x5+0.5 412000))
--- @wh
# Now explain __@ti2 the whole gap__
table Section | Draft | Correct | Difference
- @y1 Operating | 561,500 | 613,500 | __@y1+0.8 52,000__
- @y2 Investing | (358,000) | (246,000) | __@y2+0.8 112,000__
- @y3 Financing | (265,000) | (273,000) | __@y3+0.8 (8,000)__
- (total) @y4 Change in cash | (61,500) | 94,500 | ((@y4+0.5 156,000))
text @y5 Investing: $90,000 for __@y5+0.3 the note__, and $22,000 for __@y6 the gain__
--- @hid
# Two mistakes __@ti3* hid each other__
[left 52]
image tug 4:3 w=640
[right]
big The dividends
list plain
- @z1 Operating was __@z1+0.5 $10,000 too high__
- @z2 Financing was __@z2+0.5 $10,000 too low__
- @z3 The total __@z3+0.4 didn't move__
- @z5 Alone, they would still // __@z5+1.2=yellow match the balance sheet__
text @z4 Check __@z4+0.5* each line__, not only the total
```

[x1] Now prove it. Begin with $317,500. [x2] Add operating, [x3] take away investing, [x4] take away financing, [x5] and you get $412,000. That's the cash on [ti1] the balance sheet. [wh] Then explain [ti2] the whole gap. [y1] Operating was too low by $52,000. [y2] Investing was off by $112,000: [y5] $90,000 for the note, [y6] and $22,000 for the gain. [y3] Financing goes the other way, by $8,000. [y4] Together, that's $156,000. [hid] But look at the dividends. [z1] The draft added $10,000 in operating that didn't belong there. [z2] And in financing, it took away $10,000 too much. [z3] In the total, [ti3] the two mistakes hid each other. [z5] If those were the only ones, the draft would match the balance sheet, and still be wrong. [z4] So check each line, and not only the total.

## What goes under the statement (under)

```screen
# What else does a company __@ti3 show__?
cards h=230
- @u5 ![coins] Interest paid
- @u6 ![tax-return] Income taxes paid
- @u7 ![contract] Noncash investing // and financing
text @u8 The indirect method hides the first two __@u8+1.4=yellow in net income__
text @u9 Work them out __@u9+0.6 from the exhibits__
--- @it
# How much __@ti1 interest__ was paid?
table Interest | Amount
- @u1 Interest expense | $64,000
- @u2 Discount, never paid | (4,000)
- @u3 Interest payable went down | 2,000
- (total) @u4 Interest paid | ((@u4+0.4 $62,000))
--- @tx
# And how much __@ti2 income tax__?
table Income taxes | Amount
- @w6 Income tax expense | $122,500
- @w7 Deferred | (12,000)
- @w8 Taxes payable went up | (8,000)
- (total) @w9 Income taxes paid | ((@w9+0.4 $102,500))
--- @nc
# The draft disclosed only __@ti4=yellow one__ of these
cards h=230
- @n1 ![empty-lot] The land, for shares ;; __@n1+0.8 $150,000__: in the draft
- @n2 ![factory-machine] The machine, for a note ;; __@n2+0.8 $90,000__: __@n3=yellow left out__
text @n4 Undrawn Year 3 credit line (Note 9): __@n4+0.6 no Year 2 cash flow__
```

The simulation ends there, but the statement doesn't. A company also has to [ti3] show [u5] the interest that it paid, [u6] the income taxes that it paid, [u7] and the noncash items. [u8] The indirect method hides the first two in net income, [u9] so work them out from the same exhibits. [it] First, [ti1] the interest. [u1] The expense was $64,000. [u2] Take out the $4,000 of discount, since nobody paid it. [u3] Interest payable went down by $2,000, so the company paid that much more. [u4] It paid $62,000. [tx] Next, [ti2] the taxes. [w6] The expense was $122,500. [w7] $12,000 of it is deferred, [w8] and taxes payable went up by $8,000. [w9] So the company paid $102,500. [nc] And the noncash items? [n1] The land is in the draft, at $150,000. [n2] But the $90,000 machine [n3] was left out, so it disclosed only [ti4] one of the two. [n4] And Exhibit 2's last note mentions a $500,000 credit line approved in January of Year 3 that is still undrawn, so it has zero effect on Year 2's statement of cash flows.

## Six checks for your next draft (recap)

```screen
# __@ti1 Six checks__ for a statement of cash flows
recap
- @r1 :trending-up: Take a gain out | @r1b The __@r1b+0.3* whole price__ is investing
- @r2 :arrow-up-down: Check every sign | @r2b A wrong one __@r2b+0.3* counts twice__
- @r3 :users: Ask who is owed | @r3b Shareholders: __@r3b+0.3* financing__
- @r4 :ban: No cash, no line | @r4b __@r4b+0.2* Disclose it__ under the statement
- @r5 :coins: Use dividends paid | @r5b __@r5b+0.3* Not declared__
- @r6 :search-check: Prove the cash | @r6b Then __@r6b+0.3* check each section__, too
```

Here are [ti1] six checks to take with you. [r1] Take a gain out of operating, [r1b] because the whole price is in investing. [r2] Check every sign, [r2b] since a wrong one counts twice. [r3] For a liability, ask who the company owes. [r3b] If it's the shareholders, it's financing. [r4] When no cash moved, there's no line on the statement. [r4b] Disclose it under the statement. [r5] Use the dividends that were paid, [r5b] and not the ones declared. [r6] And prove the cash, [r6b] but then check that each amount is in the right section.

## Where to go next (outro)

The total can't show you which line is wrong, so check them all. [links] This simulation is free on cpabear.com, along with more like it, and the full chapter on the statement of cash flows. [next] In the next video, we'll review a note to the financial statements, one sentence at a time. [date] See you there.
