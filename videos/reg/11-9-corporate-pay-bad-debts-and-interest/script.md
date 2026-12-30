---
number: 11.9
title: Pay, bad debts, // and the interest limit
subtitle: Three real expenses that the return can limit
bear: scale
voice: Rob
spoken: shine
strip: Pay | Bad debts | Interest
---

## Three limits, and one income (hook)

```screen
# __@ti1 Three real expenses__ that the return can limit
cards h=230
- @p ![boss] __@p+0.2 Pay__ ;; For the people // at the top
- @b ![invoice] __@b+0.2 Bad debts__ ;; Customers who // do not pay
- @i ![loan] __@i+0.2 Interest__ ;; On the money // it borrowed
--- @n0
# Netflix, and __@ti2 the limit on pay__
logo netflix
[left 38]
image movie-night 1:1 w=500
[right]
big @n1 A public company can deduct // __@n1b $1 million a year__ for each top person
list plain
- @n2 A bonus for performance __@n2b used to be free of the limit__
- @n3 So Netflix __@n3b built its bonus plan around that__
--- @d0
# Then the law __@ti3 changed, in December 2017__
logo netflix
table Pay for a top person | Until 2017 | From 2018 on
- @d1 Salary | @d1 Limited | @d1 Limited
- @d2 Bonus for performance | @d2 __@d2b Not limited__ | @d3 __@d3b=yellow* Limited__
text @d4 Netflix: all __@d4b cash pay for 2018__ would be __@d4c* salary__
text @d5 It could pay the same, but __@d5b=yellow not deduct more__
small Netflix, Form 8-K, December 2017
```

When a corporation figures its taxable income, [ti1] three of its expenses can be completely real, and still not count in full. [p] One is pay, for the people at the top. [b] One is bad debts, the customers who don't pay. [i] And one is interest, on the money that it borrowed. Each has a limit of its own. [n0] Take Netflix, the streaming company, and [ti2] the limit on pay. [n1] A public company can deduct [n1b] $1 million a year for each of its top people. [n2] A bonus tied to performance [n2b] used to be free of that limit, [n3] so Netflix [n3b] built its bonus plan around it. [d0] Then, in December 2017, [ti3] a new law came. [d1] Salary already had the limit. [d2] Those bonuses [d2b] didn't, [d3] and from 2018 on, [d3b] they would. [d4] The same month, Netflix said that [d4b] all cash pay for its top executives in 2018 would be [d4c] salary. [d5] It could still pay them as much as it liked. It just couldn't [d5b] deduct more by calling it a bonus. [title] In this video, we'll meet [lines] a company that has all three expenses. We'll look at [pay bonus] its pay, [bad stock] its bad debts, and [limit wait] its interest, and then [total] put them all on one return.

## Meet a company with all three (lines)

```screen
# Grizzly Inc. builds __@ti1 ski lifts__
[left 38]
image ski-lift 1:1 w=500
[right]
big @g1 A __@g1b public company__
table 2026, before tax | Income
- @g2 On its books | ((@g2b $660,000))
- @g3 On its tax return | ((@g3b $1,700,000))
--- @doc
# The gap is in __@ti2 three lines__
doc Grizzly Inc. ;; Income statement for 2026, in thousands
- @doc Sales | $48,000
- @doc Cost of goods sold | (36,000)
- (hl@pay) @doc The CEO's pay | (1,800)
- @doc Other operating expenses | (7,950)
- (hl@bad) @doc Bad debt expense | (90)
- @doc+0.3 Depreciation | (400)
- (hl@int) @doc+0.3 Interest expense | (1,100)
- (total) @doc+0.3 Income before tax | $660
```

This is Grizzly Inc. [ti1] It builds ski lifts, and [g1] it's [g1b] a public company. [g2] Its books say that it made [g2b] $660,000 before tax in 2026. [g3] Its tax return will say [g3b] $1.7 million. [doc] Here's its income statement. Most of it goes straight onto the return. Even the depreciation is the same on both. So [ti2] the whole gap is in three lines: [pay] what it paid its CEO, [bad] its bad debts, [int] and its interest.

## The first $1 million of pay (pay)

```screen
strip 1
# The return takes __@ti1 the first $1 million__
[left 38]
image pay-pile 1:1 w=480
[right]
table For 2026 | Paid | Deducted
- @c1 Salary | $1,000,000 | @c3 $1,000,000
- @c2 Bonus | 800,000 | @c4 0
- (total) @c4+0.3 Total | $1,800,000 | $1,000,000
text @c4+0.3 The other $800,000: __@c4b=yellow* never deducted__
--- @w0
# Whose pay __@ti2 has this limit__?
strip 1
svg h=290
<g data-at="w2"><icon name="user" x="120" y="14" size="104" /><text x="120" y="176" text-anchor="middle" hl="w2+0.2">CEO</text><text class="ax" x="120" y="226" text-anchor="middle">Chief executive</text><text class="ax" x="120" y="268" text-anchor="middle">officer</text></g>
<g data-at="w3"><icon name="user" x="480" y="14" size="104" /><text x="480" y="176" text-anchor="middle" hl="w3+0.2">CFO</text><text class="ax" x="480" y="226" text-anchor="middle">Chief financial</text><text class="ax" x="480" y="268" text-anchor="middle">officer</text></g>
<g data-at="w4"><icon name="user" x="850" y="14" size="104" /><icon name="user" x="980" y="14" size="104" /><icon name="user" x="1110" y="14" size="104" /><text x="980" y="176" text-anchor="middle" hl="w4+0.2">Three more officers</text><text class="ax" x="980" y="226" text-anchor="middle">The ones who are</text><text class="ax" x="980" y="268" text-anchor="middle">paid the most</text></g>
text @w1 Only at a __@w1b* publicly held corporation__, and $1 million for each of them
--- @fz
# Once on the list, __@ti3 always on the list__
strip 1
[left 38]
image retired 1:1 w=500 | @fz Fritz
[right]
big @f1 The CEO until 2022
list plain
- @f2 On the list in any year __@f2b after 2016__: // on it for good
- @f3 Pay from any company // in __@f3b the same group__ counts, from 2026
--- @nx
# After 2026, __@ti4 five more__ join them
strip 1
svg h=184
<g data-at="nx"><icon name="user" x="60" y="14" size="92" class="gray" /><icon name="user" x="175" y="14" size="92" class="gray" /><icon name="user" x="290" y="14" size="92" class="gray" /><icon name="user" x="405" y="14" size="92" class="gray" /><icon name="user" x="520" y="14" size="92" class="gray" /><text class="ax" x="290" y="164" text-anchor="middle">On the list now</text></g>
<g data-at="nx+0.8"><icon name="user" x="830" y="14" size="92" class="green" /><icon name="user" x="945" y="14" size="92" class="green" /><icon name="user" x="1060" y="14" size="92" class="green" /><icon name="user" x="1175" y="14" size="92" class="green" /><icon name="user" x="1290" y="14" size="92" class="green" /><text class="ax" x="1060" y="164" text-anchor="middle">The next five highest-paid employees</text></g>
list plain
- @x1 Those five are __@x1b picked again each year__
- @x2 Expected on the exam __@x2b from July 1, 2027__
```

Start with pay. [c1] Grizzly paid its CEO a salary of $1 million, [c2] and a bonus of $800,000. Both count. [c3] The return takes [ti1] the first million. [c4] The other $800,000 is [c4b] never deducted, this year or later. [w0] But this isn't for everybody. [ti2] So whose pay has this limit? [w1] This is only for [w1b] a publicly held corporation, and for a few of its people. [w2] The CEO, [w3] the chief financial officer, or CFO, [w4] and the three other officers who are paid the most. [fz] And this is Fritz. [f1] He was Grizzly's CEO until 2022, and he's retired. [f2] But whoever was on the list in any year [f2b] after 2016 [ti3] stays on it for good. So if Grizzly still pays Fritz, that has the same limit. [f3] And since 2026, pay from every company [f3b] in the same controlled group counts together. [nx] For tax years that begin after 2026, there's [ti4] a longer list. The next five highest-paid employees join it, [x1] but those five are [x1b] picked again each year. [x2] Expect that part on the exam only [x2b] from July 1, 2027.

## Rules for private companies, too (bonus)

```screen
strip 1
# Pay has to be __@ti1 reasonable for the work__
[left 38]
image builder 1:1 w=500 | @la Lana
[right]
big @la+0.5 Bruin Inc. builds houses, // and Lana __@e0 owns all of it__
list plain
- @e4 What is __@e4b her work worth__?
--- @e5
# So part of it is __@ti4=yellow not pay at all__
strip 1
stack max=400000 What Bruin Inc. pays Lana: __@e5+0.7 $400,000__
- @e1 green 250000 __@e1b $250,000__ ;; Reasonable: // it is pay
- @e2 (hatch) 150000 __@e2c=black $150,000__ ;; Too much: // it is a dividend
text @e3 A corporation __@e3b* cannot deduct a dividend__
--- @b0
# A bonus has to be __@ti2 paid in time__
strip 1
timeline -50..140 pad=60
- @b0 year gray -50..0 2026
- @b0 year gray 0..140 2027
- @bd 0 December 31 ;; On the books
- @bm 74 __@bm+0.2* March 15__ ;; The last day
- @bs span green 0..74 Deducted for 2026
- @bl span gray 74..140 Deducted in 2027
text @bh The limit is __@bhb 2½ months__ after the year ends
--- @t0
# Three bonuses on Bruin Inc.'s books __@ti3 on December 31__
strip 1
table For 2026 | Paid in 2027 | Deducted in
- @t1 Sales manager | @t1b __@t1c March 1__ | @t1d! ((@t1d+0.2 2026))
- @t2 Site manager | @t2b __@t2c=yellow April 20__ | @t2d! ((@t2d+0.2=black 2027))
- @t3 Lana | @t3b __@t3c February 5__ | @t3d! ((@t3d+0.2=black 2027))
--- @t4
# Why does __@t5 Lana's bonus__ wait?
strip 1
[left 38]
image builder 1:1 w=500
[right]
list plain
- @t4a She owns __@t4b* more than half__ of the stock
- @t4d She uses __@t4c* the cash method__
big @t6 The deduction waits // until __@t6b she has the income__
```

The next rules are not only for public companies. [la] This is Lana. Her company, Bruin Inc., builds houses, and she [e0] owns all of it. Her pay has to be [ti1] reasonable for the work that she does. [e4] So what would somebody else get [e4b] for the same work? [e5] Say that Bruin pays her $400,000, [e1] and the IRS finds that [e1b] $250,000 is reasonable. [e2] The other [e2c] $150,000 is [ti4] treated as a dividend, [e3] and a corporation [e3b] can't deduct a dividend. [b0] The second rule is about time. [bd] Say that a corporation on the accrual method puts a bonus on its books on December 31. [bs] It can deduct that for 2026 [ti2] if it pays [bh] within [bhb] two and a half months. [bm] That's March 15. [bl] If it pays later, the deduction waits for 2027. [t0] Bruin uses the accrual method, too, and here are three bonuses that it owed [ti3] on December 31. [t1] The sales manager is paid [t1b] [t1c] on March 1, [t1d] so it's 2026. [t2] The site manager is paid [t2b] [t2c] on April 20. [t2d] That's too late, so it's 2027. [t3] And Lana is paid [t3b] [t3c] on February 5. That's in time, [t3d] and it's still 2027. [t4] So why does [t5] Lana's wait? [t4a] She owns [t4b] more than half of the stock, [t4d] and she uses [t4c] the cash method. [t6] So Bruin can't deduct her bonus until the year when [t6b] she has the income.

## Bad debts: no estimates (bad)

```screen
strip 2
strip done 1 @k0 $800,000 is gone
# The books __@ti1 estimate__, and the return does not
[left 60]
tacct Grizzly Inc.'s allowance
- @a0 right Start | 60,000
- (hl@a1+0.3) @a1 right Expense | 90,000
- (hl@w1) @a3 left Written off | 50,000
- @a3+0.5 right (total) End | 100,000
[right]
list plain
- @a2 The books guess who __@a2b will not pay__
- @w0 The return only takes // what __@w0b* went bad this year__
--- @h0
# Two customers __@ti2 could not pay__
strip 2
buckets h=220
- @h1 ![closed-hill] A ski hill went bankrupt
  - @h2 It owed __@h2b $40,000__
  - @h3 All of it is gone: __@h3b* deduct it all__
- @h4 ![phonecall] A hotel can pay only part
  - @h5 It owes __@h5b $25,000__
  - @h6 Charge off $10,000: __@h6b* deduct that part__
--- @s0
# So the return takes __@ti3 $50,000, not $90,000__
strip 2
stack max=90000 Bad debt expense on the books: __@s0+0.6 $90,000__
- @s1 green 50000 __@s1+0.3 $50,000__ ;; Deducted in 2026
- @s2 (hatch) 40000 __@s2+0.3 $40,000__ ;; Waits
text @s3 It is deducted __@s3b* when a customer really does not pay__
```

[k0] Next, bad debts. [a0] On its books, Grizzly keeps an allowance. [a2] That's a guess about which customers [a2b] won't pay. [a1] This year, it added $90,000 to [ti1] that guess, and that's the expense on the books. [a3] It also wrote off $50,000. [w0] The return doesn't take a guess. [w1] It looks at this one line, what [w0b] really went bad this year. [h0] So who really didn't pay? [ti2] Two customers. [h1] After a winter with no snow, a ski hill went bankrupt. [h2] It owed Grizzly [h2b] $40,000. [h3] That's worthless, so Grizzly [h3b] deducts all of it. [h4] And a hotel says that it can't pay everything. [h5] It owes [h5b] $25,000, and Grizzly still expects to collect $15,000. [h6] It charges off the other $10,000, and it can [h6b] deduct that part. [s0] So the books have $90,000, [s1] and the return takes [ti3] $50,000. [s2] The other $40,000 waits, [s3] and Grizzly deducts it [s3b] when somebody really doesn't pay.

## When it is stock that went bad (stock)

```screen
strip 2
# Worthless __@ti1=yellow stock is not a bad debt__
buckets h=220
- @u1 ![invoice] The ski hill's bill, $40,000
  - @u2 __@u2b* An ordinary deduction__
- @u3 ![shares] Its stock, $30,000
  - @u4 __@u4b* A capital loss__
--- @ua
# How does the loss on __@ti3 worthless stock__ work?
strip 2
[left 38]
image share-drop 1:1 w=480
[right]
list plain
- @u7 As if sold __@u7b for nothing__, // on __@u4c the last day of the year__
- @u5 It only counts __@u5b against capital gains__
- @u6 Worth even a little? // __@u6c=yellow* No deduction yet__
--- @v0
# There is one exception: __@ti2 a real subsidiary__
strip 2
stairs
- @v1 Does it own // at least 80%? | No > A capital loss
- @v2 Is over 90% from // real business? | No > A capital loss
- @v3 (end) An ordinary // loss
```

Now [ti1] be careful. A bad debt is a loan, or a bill that somebody owes. [u1] Suppose that Grizzly had that $40,000 bill from the ski hill, [u3] and also $30,000 of its stock, as an investment. [u2] The bill is still [u2b] an ordinary deduction. [u4] The stock is [u4b] a capital loss. [ua] And how does that work? [ti3] Worthless stock counts [u7] as if Grizzly had sold it [u7b] for nothing, on [u4c] the last day of the year. [u5] And a corporation can use that loss only [u5b] against capital gains. [u6] If the stock is still worth even a little, there's [u6c] nothing to deduct yet. [v0] There's one exception, and that's [ti2] a subsidiary that runs a real business. [v1] Does Grizzly own at least 80% of it? [v2] And do more than 90% of its gross receipts come from real business, not from things like interest and rent? [v3] Then the whole loss is ordinary, and Grizzly deducts it in full.

## Interest: 30% of a special income (limit)

```screen
strip 3
strip done 2 @l0 $40,000 waits
# How much interest fits __@ti1 in one year__?
[left 38]
image bank 1:1 w=480
[right]
big @f1 The __@f1b* interest that it earned__
big @f2 plus __@f2b* 30% of its ATI__
small @f3 ATI is __@f3b adjusted taxable income__
--- @o0
# What is __@ti2 left out of ATI__?
strip 3
cards h=200
- @o1 ![loan] __@o1b Interest__ ;; Paid and earned
- @o2 ![factory-machine] __@o2b=yellow* Depreciation__ ;; And amortization // and depletion
- @o3 ![filing-pile] __@o3b Old losses__ ;; Net operating losses // (NOLs)
--- @t0
# What is __@ti0 Grizzly Inc.'s ATI__?
strip 3
table tight 2026 | Amount
- @m1 Gross profit | $12,000,000
- @m2 The CEO's pay, as deducted | ((@m2c (1,000,000)))
- @m3 Other operating expenses | (7,950,000)
- @m4 Bad debts, as deducted | ((@m4c (50,000)))
- @m5 Depreciation and interest | __@m5b=yellow Left out__
- (total) @m6! Adjusted taxable income | __@ti3 $3,000,000__
--- @x0
# Do not __@ti4=yellow take off the depreciation__
strip 3
cap The most interest that Grizzly Inc. could deduct
columns h=300 $
- @x4 gray The 2022 to 2024 rule | ((@x4b=black 780000))
- @x3 green The rule from 2025 on | ((@x3b 900000))
text @x1 ATI is now figured __@x1b* before depreciation__
```

[l0] The last one is interest. Grizzly borrowed to build its factory, and [ti1] each year, only so much interest fits. [f1] The most that a corporation can deduct is [f1b] the interest that it earned, [f2] plus [f2b] 30% of its {ATI|A T I}. [f3] That's [f3b] adjusted taxable income: its taxable income, before a few things. [o0] So here's what gets [ti2] left out. [o1] [o1b] Interest is out, because that's what we're testing. [o2] [o2b] Depreciation is out, with amortization and depletion. [o3] And so are [o3b] net operating losses from other years. [t0] So let's build [ti0] Grizzly's. [m1] Its gross profit is $12 million. [m2] Take off the CEO's pay, but only [m2c] the million that the return allows. [m3] Take off the other operating expenses, [m4] and the bad debts, again only [m4c] what the return allows. [m5] [m5b] Leave out the depreciation and the interest. [m6] That's [ti3] $3 million. [x0] The common mistake is to [ti4] take off the depreciation, too. [x4] That gives a limit of only [x4b] $780,000. It was the rule for 2022 through 2024. [x1] From 2025 on, it's figured [x1b] before depreciation, [x3] so Grizzly's limit is [x3b] $900,000.

## The interest that waits (wait)

```screen
strip 3
# What does not fit is __@ti1 not lost__
[left 38]
image waiting-bill 1:1 w=460
[right]
table Grizzly Inc., 2026 | Interest
- @r1 Paid | ((@r1b=black $1,100,000))
- @r2 Deducted | (900,000)
- (total) @r3 Waits for 2027 | $200,000
text @r4 With __@r4b* no time limit__
--- @am
# AMC, the theater chain, has __@ti2 a lot waiting__
strip 3
[left 38]
image cinema 1:1 w=500
[right]
table Interest it could not deduct | Its tax value
- @am1 At the end of 2024 | ((@am1b=black $663 million))
- @am2 At the end of 2025 | ((@am2b $785 million))
text @am3 That is __@am3b the tax it might save__, // not the interest itself
small AMC Entertainment, Form 10-K for 2025, rounded
--- @y0
# In 2027, __@ti3 the old interest counts, too__
strip 3
stack max=1150000 Grizzly Inc.'s interest for 2027: __@y3 $1,150,000__
- @y1 gray 950000 $950,000 ;; Paid in 2027
- @y2 green 200000 __@y2b $200,000__ ;; Waiting // from 2026
text @y9 It is treated as __@y9b* interest of the new year__
--- @yl
# What is __@ti9 the limit for 2027__?
strip 3
table Grizzly Inc., 2027 | Amount
- @y4 Interest it earned | $30,000
- @y5 30% of its ATI, $3,300,000 | 990,000
- (total) @y6 The limit | ((@ti5 $1,020,000))
- @y7 __@y7b* Waits for 2028__ | @y7 $130,000
text @y8 Forget the old $200,000, and __@y8b=yellow everything seems to fit__
--- @sm
# A small company has __@ti4 no interest limit__
strip 3
[left 38]
image opening 1:1 w=480
[right]
big @sm1 Gross receipts of // __@sm1b* $32 million__ (2026) // or __@sm1c* $33 million__ (2027)
list plain
- @sm2 The average of __@sm2b the three years before__
- @sm3 Grizzly Inc. sells __@sm3b=yellow far more than that__
```

Grizzly earned no interest in 2026, so $900,000 is the limit. [r1] It paid [r1b] $1.1 million. [r2] It deducts the $900,000, [r3] and $200,000 doesn't fit. But it's [ti1] not lost. [r4] It carries forward, with [r4b] no time limit. [am] {AMC|A M C}, the movie theater chain, borrows heavily, and it has [ti2] a lot of interest waiting. [am1] On its books, the tax value of that interest was [am1b] $663 million at the end of 2024, [am2] and [am2b] $785 million a year later. [am3] That's [am3b] the tax it might save one day, and it may never use it all. [y0] Now watch how Grizzly uses its [ti3] old interest. [y1] In 2027, it pays $950,000. [y2] Add the [y2b] $200,000 from last year, [y9] because it's treated as [y9b] interest of the new year. That's [y3] $1,150,000 to deduct. [yl] Now [ti9] the limit. [y4] This time, Grizzly also earned $30,000 of interest. [y5] 30% of its {ATI|A T I} is $990,000, [y6] so the limit is [ti5] $1,020,000. [y7] And $130,000 [y7b] waits for 2028. [y8] If you forget the old $200,000, [y8b] you'd think that everything fits. [sm] And one group of companies has [ti4] no limit at all: the small ones. [sm1] That means average gross receipts of [sm1b] $32 million or less for 2026, or [sm1c] $33 million or less for 2027, [sm2] measured over [sm2b] the three years before. [sm3] Grizzly [sm3b] sells far more than that.

## All three on one return (total)

```screen
strip done 3 @z0 $200,000 waits
# __@ti1 From $660,000__ to $1,700,000
bridge h=430 min=0 max=1700000 $
- @z1 (start) On the books | ((@z1+0.4=black 660000))
- @z2 The CEO's pay | ((@z2+0.5 +800000))
- @z3 Bad debts | ((@z3+0.5 +40000))
- @z4 Interest | ((@z4+0.5 +200000))
- @z5 (total) Taxable income | ((@z5+0.5 1700000))
--- @q0
# A 21% tax took __@ti2 more than half__
stack max=660000 What the books show, before tax: $660,000
- @q1 green 357000 __@q1b $357,000__ ;; The tax: 21% of $1,700,000
- @q2 gray 303000 $303,000 ;; What is left
text @q3 The rate is 21%, __@q3b of taxable income__
--- @j0
# Which of them __@ti3 will come back__?
table Added to income in 2026 | Later | The difference is
- @j1 Pay, $800,000 | @j1! __@j1b=yellow Never deducted__ | @j1c! __@j1c+0.2* Permanent__
- @j2 Bad debts, $40,000 | @j2! __@j2b When they go bad__ | @j2c! __@j2c+0.2* Temporary__
- @j3 Interest, $200,000 | @j3! __@j3b When it fits__ | @j3c! __@j3c+0.2* Temporary__
```

[z0] So put all three together. [z1] Start with the books. [z2] Add back $800,000 of pay, [z3] $40,000 of bad debts, [z4] and $200,000 of interest. [z5] That's $1.7 million of taxable income, [ti1] up from $660,000. [q0] [q1] At 21%, the tax is [q1b] $357,000. [q2] That's [ti2] more than half of what the books show, [q3] because the rate is 21% [q3b] of taxable income, not of book income. [j0] And one last question. Which of them [ti3] will come back? [j1] The pay [j1b] never will, [j1c] so it's a permanent difference. [j2] The bad debts are deducted [j2b] when they really go bad, [j2c] so that's temporary. [j3] And the interest waits until [j3b] it fits, [j3c] so that's temporary, too.

## The three limits on one screen (recap)

```screen
strip off
# What does the return __@ti1 take, and when__?
recap
- @r1 :crown: Top pay at a public company | __@r1b* The first $1 million__ for each person
- @r2 :calendar-check: A bonus owed at year end | If it is paid by __@r2b* March 15__
- @r3 :receipt-text: Bad debts | What __@r3b* really went bad__, not the estimate
- @r4 :trending-down: Worthless stock | Usually __@r4b=yellow* a capital loss__
- @r5 :landmark: Interest | What it earned, plus __@r5b* 30% of ATI__
- @r6 :hourglass: Interest that does not fit | Waits, with __@r6b* no time limit__
```

Here's what the return [ti1] takes. [r1] For a top person at a public company, it's [r1b] the first million of pay. [r2] For a bonus owed at the end of the year, it has to be paid by [r2b] March 15, for a calendar year. [r3] For bad debts, it's what [r3b] really went bad. [r4] Worthless stock is usually [r4b] a capital loss. [r5] For interest, it's what the company earned, plus [r5b] 30% of {ATI|A T I}, before depreciation. [r6] And the interest that doesn't fit waits, with [r6b] no time limit.

## Where to go next (outro)

So an expense can be completely real, and the return can still say "never," or "not yet." [links] The full chapter is free on cpabear.com, along with practice questions on all three limits. [next] In the next video, we'll take taxable income to the tax: 21%, less the credits, and less the payments during the year. [date] See you there.
