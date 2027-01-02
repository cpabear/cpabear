---
number: 5.4
title: Net present value: // only the cash that changes
subtitle: What would be different if we said yes?
bear: watering-can
voice: Reece
spoken: shine
---

## The machine that got a no (hook)

```screen
# Is it worth __@ti1 more than it costs__?
[left 42]
image npv-cash-ladder 1:1 w=500
[right]
table Before you buy | Measured
- @a What it will bring in | @a __@a1 At today's value__
- @b Less what it costs | @b __@b1 Paid today__
- (total) @c __@c1* Net present value__ | @c What is left
--- @ko
# Kodiak Inc. wants __@ti2 a new bottling machine__
[left 38]
image worker-and-machine 1:1 w=480
[right]
table What the analyst added up | Value today
- @in Cash that it brings in | __@in1 $212,609__
- @out What it takes to start | __@out1 (205,000)__
- @st A study, done last year | __@st1 (15,000)__
- (total) @no Worth it? | @no ((@no1=black ($7,391)))
text @wr The analyst said no. __@wr1=yellow* That was a mistake.__
```

Before a company buys something big, it asks one question. Is it worth [ti1] more than it costs? [a] So it takes the cash that the thing will bring in, [a1] at today's value, [b] and it takes away [b1] the cost. [c] What's left is called [c1] the net present value. [ko] Kodiak Inc. makes apple cider, and it's thinking about [ti2] a faster bottling machine. An analyst added it all up. [in] Everything that the machine will bring in is worth [in1] about $212,600 today. [out] It takes [out1] $205,000 to get started. [st] And Kodiak paid [st1] $15,000 last year for a study, to see if the machine was a good idea. [no] So it comes out [no1] about $7,400 short, [wr] and the analyst said no. [wr1] That was a mistake. One of these numbers doesn't belong here. [title] In this video, you'll learn [test] how to tell which cash counts. Then we'll do the whole machine: [old start] what it takes to buy it, [year ending] what it brings in, [today] and what that's worth today. [early] Last, we'll see why it matters when a tax saving arrives, [room] and how wrong the numbers can be before the answer changes.

## Would this change if we said yes? (test)

```screen
# Count only __@ti1 the cash that changes__
[left 42]
image decision-tree-path 1:1 w=480
[right]
list numbers
- @q1 What happens __@q1b if we say yes__?
- @q2 What happens __@q2b if we say no__?
- @q3 Count __@q3b* only the difference__
--- @ls
# Try it on __@ti2 Kodiak Inc.'s list__
table | Say yes | Say no | Count it?
- @a Study, paid last year: __@a5 a sunk cost__ | @a1 Paid | @a2 Paid | @a3 __@a4=yellow No__
- @b New machine | @b1 $200,000 | @b2 $0 | @b3 __@b4 Yes__
- @c More bottles and caps: __@c5 working capital__ | @c1 $20,000 | @c2 $0 | @c3 __@c4 Yes__
- @d Old machine | @d1 Sold | @d2 Kept | @d3 __@d4 Yes__
- @e Factory manager's salary | @e1 The same | @e2 The same | @e3 __@e4=yellow No__
--- @oc
# So does __@ti4 cash that you give up__
[left 42]
image empty-warehouse 1:1 w=520
[right]
text @o1 Say that the machine needed a room // that Kodiak Inc. __@o2 rents out today__
text @o3 The rent would stop, so __@o4 count what it loses__
text @o5 That is __@o6* an opportunity cost__
--- @nt
# __@ti3=yellow* Interest__ stays off the list, too
[left 42]
image banker 1:1 w=480
[right]
text @i1 If it borrows for the machine, it pays interest
text @i2 But __@i3 the discount rate__ already // pays the lenders
text @i4 Counting both would __@i5=yellow count it twice__
```

So which cash goes in? Here's a test that works every time. [q1] Ask what happens [q1b] if we say yes. [q2] Then ask what happens [q2b] if we say no. [q3] And count [ti1] [q3b] only the difference. [ls] Let's try it on [ti2] Kodiak's list. [a] If it says yes, [a1] it paid for that study last year. If it says no, [a2] it paid for that study last year. Nothing can bring the money back. That's called [a5] a sunk cost, [a3] [a4] so leave it out. [b] The new machine costs $200,000 [b1] if it's a yes, [b2] and nothing if it's a no. [b3] [b4] That one counts. [c] A faster machine needs more bottles and caps on the shelf. [c1] That ties up $20,000 of [c5] working capital, [c2] [c3] so [c4] that counts, too. [d] Kodiak would sell the old machine [d1] only if it buys the new one, [d2] [d3] so [d4] that's in. [e] And the factory manager gets paid [e1] [e2] either way. [e3] [e4] Out. [oc] The same test catches cash that you give up. [o1] Say that the machine needed a room that Kodiak [o2] rents out today. [o3] If it says yes, the rent stops. [ti4] So [o4] the lost rent counts. [o5] That's called [o6] an opportunity cost. [nt] Now, one thing to leave out, and it surprises people. [i1] If Kodiak borrows for the machine, it will pay [ti3] interest. Don't put that in. [i2] You're going to bring this cash back to today with [i3] a discount rate, and that rate already covers what the lenders want. [i4] Put the interest in, too, and you'd [i5] count it twice.

## Selling the old machine (old)

```screen
# A sale brings in cash, and __@ti1=yellow then tax__
[left 32]
image machine-comes-back 1:1 w=400
[right]
table Selling the old machine | Kodiak Inc.
- @p Sale price | __@p1 $20,000__
- @b __@b2 Tax basis__ | @b __@b1 0__
- @g Taxable gain | @g __@g1 $20,000__
- @t Tax, at 25% | @t __@t1=yellow (5,000)__
- (total) @k Cash that it keeps | @k ((@k1 $15,000))
--- @ls
# What if it sells __@ti2 at a loss__?
table If the tax basis were $30,000 | Amount
- @p2 Sale price | __@p3 $20,000__
- @b3 Tax basis | __@b4 30,000__
- @g2 Loss | __@g3=yellow ($10,000)__
- @t2 Tax saved by the loss, at 25% | __@t3 2,500__
- (total) @k2 Cash that it keeps | @k2 ((@k3 $22,500))
--- @nc
# The basis is never cash
[left 42]
image tax-return 1:1 w=440
[right]
table | Cash? | Used for
- @n1 Sale price | __@n2 Yes__ | @n1 Cash and tax
- @n3 Tax basis | __@n4=yellow No__ | @n5 __@n5* Only the tax__
```

Selling the old machine takes one more step, and it's the one that the exam loves. [p] Somebody will pay [p1] $20,000 for it. [b] Kodiak has already deducted everything that the machine cost. So its [b2] tax basis, which is what's left to deduct, is [b1] zero. [g] That makes the whole price [g1] a gain. [t] At 25%, [ti1] the tax is [t1] $5,000. [k] So Kodiak keeps [k1] $15,000. [ls] But what if it sold [ti2] at a loss? [p2] Take [p3] the same price, [b3] and say that there's still [b4] $30,000 of basis. [g2] Now the sale is [g3] a loss of $10,000. [t2] A loss is a deduction, so it saves [t3] $2,500 of tax. [k2] And Kodiak ends up with more than the buyer paid, [k3] $22,500. [nc] Notice what we did there. [n1] The sale price [n2] is cash. [n3] But the basis [n4] isn't, so we never added it in. [n5] It's only there to work out the tax.

## What it takes to start (start)

```screen
# It takes __@ti1* $205,000__ to start
bridge h=480 $
- @a (start) New machine, // installed | 200000
- @b Bottles // and caps | +20000
- @c Old machine, // after tax | -15000
- @d (total) Today | 205000
text @n The study is __@n1=yellow not here__
```

Now we can add up what goes out today. [a] The machine is $200,000, installed and ready to run. [b] Add $20,000 for the bottles and caps. [c] Take away the $15,000 that Kodiak keeps from the old machine. [d] So it takes [ti1] $205,000 to start. [n] And the study is [n1] not here.

## One year of the machine (year)

```screen
# First, __@ti1 the cash, after tax__
[left 32]
image harvest 1:1 w=420
[right]
table One year of the machine | Amount
- @r More sales | @r __@r1 $100,000__
- @c More apples and power | @c __@c1 (36,000)__
- (sum) @m Cash before tax | @m __@m1 $64,000__
- @t Tax, at 25% | @t __@t1=yellow (16,000)__
- (total) @a Cash after tax | @a __@a1 $48,000__
--- @sh
# Then, __@ti2* the tax shield__
table What depreciation saves | Amount
- @s1 Depreciation: $200,000 ÷ 4 years | @s1 __@s2 $50,000__
- @s3 Tax that it saves: $50,000 × 25% | @s3 __@s4 $12,500__
- @s5 Cash after tax, from before | @s5 48,000
- (total) @y Cash for the year | @y ((@y1 $60,500))
--- @ni
# Or start from __@ti3 net income__
table The same year, another way | Amount
- @w1 Cash before tax | $64,000
- @w2 Depreciation | (50,000)
- @w3 Tax, at 25% of __@w3b $14,000__ | (3,500)
- (sum) @w4 Net income | __@w5 $10,500__
- @w6 __@w7 Add depreciation back__ | 50,000
- (total) @w8 Cash for the year | @w8 ((@w9 $60,500))
--- @mx
# Pick one way, and __@mx1=yellow* never mix them__
table Start from | Add | Cash for the year
- @v1 Cash after tax, $48,000 | @v2 __@v2b Only the tax shield__, $12,500 | @v3 $60,500
- @v4 Net income, $10,500 | @v5 __@v5b All of the depreciation__, $50,000 | @v6 $60,500
```

Next, a normal year. [r] With the new machine, Kodiak sells [r1] $100,000 more cider, [c] and it spends [c1] $36,000 more on apples and power. [m] That leaves [m1] $64,000. [t] The tax on that is [t1] $16,000, [a] so Kodiak keeps [ti1] [a1] $48,000. Are we done? Not quite. [sh] The machine costs $200,000 and lasts four years, [s1] so that's [s2] $50,000 of depreciation a year. Nobody writes a check for depreciation, but it's a deduction. [s3] So it saves 25% of that, or [s4] $12,500 of tax. That's called [ti2] the tax shield. [s5] Add it to the $48,000, [y] and the year brings in [y1] $60,500. [ni] If you'd rather start from [ti3] net income, that works, too. [w1] Take the $64,000. [w2] Take off the depreciation, [w3] and then 25% tax on [w3b] the $14,000 that's left. [w4] So net income is [w5] $10,500. [w6] Then [w7] add the depreciation back, because it never left the bank. [w8] You get [w9] the same $60,500. [mx] So pick one way, and stay with it. [v1] If you start from cash after tax, add [v2] [v2b] only the tax shield, $12,500. [v3] [v4] If you start from net income, add back [v5] [v5b] all of the depreciation, $50,000. [v6] Both of them get you there. [mx1] But mix the two, and you'll count some of it twice.

## The last year has more (ending)

```screen
# Two things come back __@ti1 at the end__
table At the end of Year 4 | Amount
- @e1 Sells the machine, fully depreciated | @e1 __@e2 $14,000__
- @e3 Tax on that, at 25% | @e3 __@e4=yellow (3,500)__
- @e5 __@e7 Bottles and caps__, all used up | @e5 __@e6 20,000__
- (total) @e8 Extra cash in Year 4 | @e8 ((@e9 $30,500))
text @ot Working capital goes out at the start, and __@bk* comes back at the end__
--- @tl
# Now __@ti2* every dollar has a date__
svg h=600 w=1440
<path d="M0 262H1420" stroke="var(--text)" stroke-width="3" />
<g data-at="zero" data-fx="fade"><rect x="60" y="264" width="200" height="256" fill="var(--track)" /><rect x="60" y="516" width="200" height="5" fill="var(--quiet)" /><text x="160" y="222" text-anchor="middle" class="ax">Today</text></g>
<text data-at="zero" x="160" y="572" text-anchor="middle" hl="z1">$205,000 out</text>
<g data-at="y1"><column x="340" y="184" width="200" height="76" class="gray" /></g>
<g data-at="y2"><column x="620" y="184" width="200" height="76" class="gray" /></g>
<g data-at="y3"><column x="900" y="184" width="200" height="76" class="gray" /></g>
<g data-at="y4"><column x="1180" y="146" width="200" height="114" class="green" /></g>
<text data-at="y1" x="440" y="166" text-anchor="middle" hl="v1">$60,500</text><text data-at="y1" x="440" y="316" text-anchor="middle" class="ax">Year 1</text>
<text data-at="y2" x="720" y="166" text-anchor="middle">$60,500</text><text data-at="y2" x="720" y="316" text-anchor="middle" class="ax">Year 2</text>
<text data-at="y3" x="1000" y="166" text-anchor="middle">$60,500</text><text data-at="y3" x="1000" y="316" text-anchor="middle" class="ax">Year 3</text>
<text data-at="y4" x="1280" y="128" text-anchor="middle" hl="v4">$91,000</text><text data-at="y4" x="1280" y="316" text-anchor="middle" class="ax">Year 4</text>
<text data-at="p1" x="1280" y="420" text-anchor="middle">$60,500</text><text data-at="p2" x="1280" y="472" text-anchor="middle">+ $30,500</text>
```

The last year has a little more. [e1] When Kodiak is done with the machine, it sells it for [e2] $14,000. The basis is zero by then, so it's all a gain. [e3] The tax is [e4] $3,500. [e5] And Kodiak uses up the last of [e7] the extra bottles and caps, so it gets [e6] its $20,000 back. There's no tax on that, because it was Kodiak's own money. [e8] That's [e9] $30,500 more [ti1] at the end. People forget that second one all the time. [ot] If working capital goes out at the start, [bk] bring it back at the end. [tl] So now [ti2] every dollar has a date. [zero] Today, [z1] $205,000 goes out. [y1] Year 1 brings in [v1] $60,500. [y2] Year 2 is the same, [y3] and so is Year 3. [y4] Year 4 brings in [v4] $91,000. [p1] That's a normal year, [p2] plus the $30,500.

## Bring it back to today (today)

```screen
# A dollar later is __@ti4 worth less today__
[left 42]
image shrinking-future-savings 1:1 w=520
[right]
text @l1 Kodiak Inc. could be __@l2 earning a return__ on it until then
text @l3 The rate is what its money costs: __@l4* 10%__
text @l5 That is its __@l6 average cost of capital__
--- @yr
# The further away it is, __@ti1 the less it is worth__
svg h=520 w=1440
<g data-at="st"><column x="40" y="172" width="240" height="242" class="gray" /></g>
<g data-at="st"><column x="400" y="172" width="240" height="242" class="gray" /></g>
<g data-at="st"><column x="760" y="172" width="240" height="242" class="gray" /></g>
<g data-at="st"><column x="1120" y="50" width="240" height="364" class="gray" /></g>
<g data-at="p1"><column x="40" y="194" width="240" height="220" class="green" /></g>
<g data-at="p2"><column x="400" y="214" width="240" height="200" class="green" /></g>
<g data-at="p3"><column x="760" y="232" width="240" height="182" class="green" /></g>
<g data-at="p4"><column x="1120" y="165" width="240" height="249" class="green" /></g>
<path d="M0 416H1400" stroke="var(--text)" stroke-width="3" />
<text data-at="st" x="160" y="152" text-anchor="middle" class="ax">$60,500</text><text data-at="st" x="520" y="152" text-anchor="middle" class="ax">$60,500</text><text data-at="st" x="880" y="152" text-anchor="middle" class="ax">$60,500</text><text data-at="st" x="1240" y="30" text-anchor="middle" class="ax">$91,000</text>
<text data-at="p1" x="160" y="330" text-anchor="middle" hl="q1">$55,000</text><text data-at="st" x="160" y="470" text-anchor="middle" class="ax">Year 1</text>
<text data-at="p2" x="520" y="330" text-anchor="middle" hl="q2">$50,000</text><text data-at="st" x="520" y="470" text-anchor="middle" class="ax">Year 2</text>
<text data-at="p3" x="880" y="330" text-anchor="middle" hl="q3">$45,455</text><text data-at="st" x="880" y="470" text-anchor="middle" class="ax">Year 3</text>
<text data-at="p4" x="1240" y="330" text-anchor="middle" hl="q4">$62,154</text><text data-at="st" x="1240" y="470" text-anchor="middle" class="ax">Year 4</text>
--- @fc
# On the exam, __@ti2 two factors__ do it all
table At 10%, for 4 years | Factor | Worth today
- @f1 $60,500, every year | @f2 __@f2 3.169865__ | @f4 __@f4 $191,777__
- @f6 $30,500, once, at the end | @f7 __@f7 0.683013__ | @f9 __@f9 $20,832__
- (total) @f11 All of the cash | | @f11 ((@f12 $212,609))
--- @nv
# It is __@ti3* worth $7,609 more__ than it costs
table Kodiak Inc.'s machine | Today
- @n1 What it brings in | $212,609
- @n2 What it takes to start | (205,000)
- (total) @n3 Net present value | @n3 ((@n4 $7,609))
--- @ru
# What the answer __@ti5 tells you__
[left 38]
image scale 1:1 w=440
[right]
list
- (v@d1) Above zero: __@d1b say yes__ ;; It earns the 10%, and more
- (x@d2) Below zero: __@d2b=yellow say no__ ;; It earns less than 10%
- @d3 Exactly zero ;; It earns __@d3b just the 10%__, and nothing more
```

You can't just add those up. [ti4] Money that comes later is worth less today, [l1] because Kodiak could be [l2] earning a return on it until then. [l3] The people who gave Kodiak its money want [l4] 10%, so that's the rate. [l5] It's the company's [l6] average cost of capital. [yr] [st] So here's the cash for each year. [p1] The first $60,500 is worth [q1] $55,000 today. [p2] Wait another year, and it's worth [q2] $50,000. [p3] In Year 3, it's [q3] about $45,500. [ti1] The further away it is, the less it's worth. [p4] And the $91,000 in Year 4 is worth [q4] about $62,000. [fc] On the exam, you don't need to do four of those. [ti2] Two factors do it all. [f1] The same $60,500 comes every year, so use [f2] the annuity factor, which adds up all four years. That's [f4] $191,777. [f6] The $30,500 comes only once, so use [f7] the factor for a single amount. That's [f9] $20,832. [f11] Together, it's [f12] $212,609. [nv] So let's answer the question. [n1] It brings in $212,609, [n2] and it takes $205,000 to start. [n3] The net present value is [n4] [ti3] $7,609. [ru] So what does that [ti5] tell you? [d1] It's above zero, so [d1b] say yes. Everybody gets their 10%, and there's some left over. [d2] If it were below zero, [d2b] you'd say no. [d3] And at exactly zero, the machine would earn [d3b] just the 10%, and nothing more.

## When the tax saving arrives (early)

```screen
# Use the depreciation __@ti2 on the tax return__
[left 38]
image tax-return 1:1 w=420
[right]
table Two sets of depreciation | Saves tax?
- @x1 In the financial statements | __@x2=yellow No__
- @x3 On the tax return | __@x4 Yes__
text @x5 MACRS, the tax law's system, __@x6* deducts faster__
--- @co
# The same tax saving is worth more __@ti1 early__
columns h=420 $
- (legend) gray Straight-line
- (legend) green Faster, on the tax return
- @y1 Year 1 | 12500 | 20000
- @y2 Year 2 | 12500 | 15000
- @y3 Year 3 | 12500 | 10000
- @y4 Year 4 | 12500 | 5000
text @s Both save __@s1 $50,000__. The faster one is worth __@s2* $1,883 more today__.
```

There's one more thing about that tax shield. [x1] A company has the depreciation in its financial statements, [x2] and that saves no tax. [x3] And it has the depreciation [ti2] on its tax return, [x4] and that one does. [x5] The tax law has a system for that. It's called {MACRS|makers}, the modified accelerated cost recovery system, and it usually [x6] deducts faster. [co] So say that Kodiak's deductions come early. [y1] Then it saves more tax in Year 1, [y2] and in Year 2, [y3] and less in Year 3 [y4] and Year 4. [s] Over four years, it's [s1] $50,000 either way. But [ti1] the early money is worth more, so the machine is worth [s2] about $1,900 more today. The total didn't change at all. The dates did.

## How sure are we? (room)

```screen
# How far off __@ti1 could the sales be__?
[left 32]
image safety-margin-cliff 1:1 w=420
[right]
table Until the value is zero | Amount
- @g1 Net present value | @g1 __@g2 $7,609__
- @g3 ÷ Annuity factor | @g3 3.169865
- (sum) @g4 Cash after tax, each year | @g4 __@g5 $2,400__
- @g6 ÷ What is left after tax | @g6 75%
- (total) @g7 Sales, each year | @g7 ((@g8 $3,200))
--- @cl
# It is a yes, but __@ti2=yellow a narrow one__
[left 42]
columns h=420 $
- gray Expected // sales | 100000
- @g9 (hl@g9) Value // is zero | 96800
[right]
text @g11 About __@g12 3% less__ in sales, // and the extra value is gone
text @g13 So __@g14* check that number twice__
```

All of this rests on guesses. So how far off [ti1] could they be before the answer changes? [g1] Start with [g2] the $7,609. [g3] Divide it by the annuity factor, [g4] and that's [g5] $2,400 a year, after tax. [g6] Kodiak keeps 75 cents of each dollar after tax, so divide by 75%. [g7] That's [g8] $3,200 a year of sales. [cl] So if the machine sells $100,000 of cider a year, it's a yes. [g9] But if it sells $96,800, the net present value is down to zero. [g11] That's only [g12] about 3% less. [ti2] So it's a narrow yes, [g13] and somebody should check [g14] that sales number twice.

## Four questions for any project (recap)

```screen
# __@ti1 Four questions__ for any project
recap
- @k1 :split: Does this cash change? | @k1b If not, __@k1c* leave it out__
- @k2 :log-out: What goes out today? | @k2b Less the old machine, __@k2c* after tax__
- @k3 :repeat: What comes in each year? | @k3b Cash after tax, plus __@k3c* the tax shield__
- @k4 :flag: What comes back at the end? | @k4b Sale, after tax, plus __@k4c* working capital__
- @k5 :calendar: Bring it all to today | @k5b __@k5c* Above zero__ means yes
```

So that's [ti1] four questions, and then the math. [k1] Does this cash change if we say yes? [k1b] If it doesn't, [k1c] leave it out. [k2] What goes out today? [k2b] Take off the sale of the old machine, [k2c] after tax. [k3] What comes in each year? [k3b] Take the cash after tax, and add [k3c] the tax shield. [k4] What comes back at the end? [k4b] The sale, after tax, and [k4c] the working capital. [k5] Then bring it all to today, [k5b] and if it's [k5c] above zero, say yes.

## Where to go next (outro)

[links] Before you put a number in, ask if it would be there anyway. [next] In the next video, Panda Industries has two projects, and money for only one of them. One of them earns a higher rate, and the other one is worth more. We'll see which one to believe. [date] We'll see you there.
