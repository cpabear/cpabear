---
number: 11.2
title: Differences that // take a second look
subtitle: Shares, goodwill, and stock options: does the gap ever close?
bear: idea
voice: Tegan
spoken: shine
strip: Fair value | Equity method | Goodwill | Stock options
---

## Four accounts that depend on something (hook)

```screen
# Four accounts need __@ti1 a second look__
cards h=220
- @a1 ![share-price] __@a1b Shares at fair value__ ;; Have they been sold?
- @a2 ![stake] __@a2b Equity method__ ;; Was a dividend paid?
- @a3 ![handover] __@a3b Goodwill__ ;; What did you buy?
- @a4 ![shares] __@a4b Stock options__ ;; What is a share worth?
--- @bh
# Berkshire's gain is __@ti2 on its books already__
logo berkshire-hathaway
stack max=297.8 Its stocks at the end of 2025: worth __@w1 $297.8 billion__
- @c1 gray 85.4 ((@c1b=black $85.4 billion)) ;; What they cost
- @g1 green 212.4 ((@g1b $212.4 billion)) ;; Growth, on the books and not yet taxed
small Rounded, from Berkshire Hathaway's annual report for 2025
--- @dt
# The return __@ti5 waits for a sale__
logo berkshire-hathaway
[left 38]
image hourglass 1:1 w=440
[right]
big @dt+0.6 Tax to come later: __@dt2* $48.4 billion__
list plain
- @dt+0.6 On its balance sheet, for all its investments
- @dt3 __@dt3+0.3=yellow* Not a bill__ that is due now
small Rounded, from Berkshire Hathaway's annual report for 2025
```

A fine is a permanent difference, and depreciation is a temporary one. That's easy. But [ti1] four accounts need a second look, because the answer depends on something else. [a1] With shares at [a1b] fair value, have they been sold? [a2] With [a2b] the equity method, was a dividend paid? [a3] With [a3b] goodwill, what did you buy? [a4] And with [a4b] stock options, what is a share worth? [bh] Here's how big this can get. [c1] Berkshire Hathaway's stocks cost it [c1b] $85.4 billion. At the end of 2025, they were worth [w1] $297.8 billion. [g1] So [g1b] $212.4 billion of growth [ti2] is on its books already. [dt] But the return [ti5] waits for a sale. So its balance sheet shows [dt2] $48.4 billion of tax to come later, for all of its investments. [dt3] It isn't a bill that's due now. [title] In this video, we'll follow each one until its gap closes, or we know that it won't: [fair] shares at fair value, [stake] a share of another company's profit, [assets] goodwill bought with assets, [stock] and with stock. Then, options: [nq] the ordinary kind, [price] what the share price does, and [iso] the kind with no deduction. Last, [form] we put them all on one Schedule M-1.

## Shares that go up, and down, and away (fair)

```screen
# Kodiak Inc. __@ti1 buys some shares__
strip 1
[left 40]
image balloon 1:1 w=480
[right]
big @co Kodiak Inc. makes __@co2 hot air balloons__
table A public company's shares | Worth
- @by Bought in 2026 | ((@by2=black $100,000))
- @e1 End of 2026 | ((@e1b $130,000))
- @e2 End of 2027 | ((@e2b $90,000))
- @e3 Sold in 2028 | ((@e3b $115,000))
--- @ch
# The gap __@ti2 closes at the sale__
strip 1
chart h=500 x=0..3 y=-20000..40000:20000 $ xt="0 Bought, 1 End of 2026, 2 End of 2027, 3 Sold in 2028" right=60
- @lb line green 0,0 1,30000 2,-10000 3,15000 at=1.95,31000 to=1.35 ;; Gain on the books so far
- @lr line dark 0,0 2.94,0 3,15000 at=0.62,-13500 to=0.45 ;; Gain on the return so far
- @g1 dot dark 1,30000 at=0.62,35500 ;; $30,000
- @g2 dot dark 2,-10000 at=2.08,-13500 ;; -$10,000
- @mt! ring 3,15000
--- @m0
# On Schedule M-1, __@ti3 the total is zero__
strip 1
table Kodiak Inc.'s shares | 2026 | 2027 | 2028
- @m0 Gain or loss on the books | @b1 ((@b1b $30,000)) | @b2 ((@b2b -$40,000)) | @b3 ((@b3b $25,000))
- @m0 Gain on the return | @m1 0 | @m2 0 | @r3 ((@r3b $15,000))
- (total) @m1 On Schedule M-1 | @m1 __@m1b -$30,000__ ;; line 7 | @m2 __@m2b +$40,000__ ;; line 5 | @m3 __@m3b -$10,000__ ;; line 7
strip done 1 @z1 Temporary
--- @ex
# Did it go __@ti4 through net income__?
strip done 1 @ex Temporary
[left 38]
image bond 1:1 w=440
[right]
big @ni Schedule M-1 starts from __@ni2 net income__
list plain
- @oc Some bonds are __@oc2 available for sale__
- @oc3 Their gains wait in __@oc4* other comprehensive income__
- @no Net income never had them: __@no2=yellow* nothing to take out__
```

[co] Kodiak makes [co2] hot air balloons, and [ti1] it buys shares of a public company. [by] They cost [by2] $100,000 in 2026. [e1] At the end of the year, they're worth [e1b] $130,000, [e2] and a year later, only [e2b] $90,000. [e3] In 2028, Kodiak sells them for [e3b] $115,000. [ch] [lb] The books take every change in value, so they go [g1] up by $30,000, then down to [g2] $10,000 below the cost, and then up again. [lr] The return stays at zero, because nothing has been sold. Then comes the sale, and [mt] they meet. [ti2] The gap closes. [m0] What goes on Schedule M-1? [b1] In 2026, only the books have the [b1b] $30,000 gain, so [m1] [m1b] take it away. [b2] In 2027, only the books have the [b2b] $40,000 loss, so [m2] [m2b] add it back. [b3] In 2028, the books start from last year's value, and their gain is [b3b] $25,000. [r3] The return starts from the cost, and its gain is [r3b] $15,000. [m3] Take away [m3b] the other $10,000. [z1] Together, the three come to [ti3] zero, and that's the test for a temporary difference. [ex] But ask if the gain [ti4] went through net income at all, [ni] because that's [ni2] where Schedule M-1 starts. [oc] For bonds that are [oc2] available for sale, [oc3] gains and losses wait in [oc4] other comprehensive income. [no] They were never in net income, so there's [no2] nothing to take out.

## 30% of a cloth mill (stake)

```screen
# Each side counts __@ti1 a different 30%__
strip 2
[left 38]
image cloth-mill 1:1 w=440
[right]
big @mi Kodiak Inc. pays __@mi2 $200,000__ // for __@mi3 30%__ of a mill
list plain
- @bk Books: 30% of what the mill __@bk2* earns__
- @rt Return: 30% of what the mill __@rt2* pays out__
--- @y0
# In 2027, it __@ti2 changes direction__
strip 2
table Kodiak Inc.'s 30% | 2026 | 2027
- @y0 On the books | @y1 ((@y1b $30,000)) ;; of $100,000 | @y2 ((@y2c $6,000)) ;; of $20,000
- @y0 On the return | @y1c ((@y1d $12,000)) ;; of $40,000 | @y2 ((@y2b $15,000)) ;; of $50,000
- (total) @m1 On Schedule M-1 | @m1 __@m1b -$18,000__ | @m2 __@m2b +$9,000__
--- @y3
# The sale __@ti6 makes up the rest__
strip 2
table Sold in January 2028 | Return | Books
- @s1 Sold for | ((@s1b=black $230,000)) | $230,000
- @s2 Its cost, or its value on the books | ((@s2b=black 200,000)) | @s4 ((@s4b=black 209,000))
- (total) @s2 Gain | @s3 ((@s3b $30,000)) | @s5 ((@s5b $21,000))
text @m3 Schedule M-1: add __@m3b $9,000__, and the three years come to __@z3* zero__
--- @dr
# One part __@ti4=yellow never turns around__
strip 2
[left 38]
image check 1:1 w=440
[right]
big @dr1 The dividends-received deduction
list plain
- @dr2 At 30%, deduct __@dr2b* 65%__ of the dividends
- @dr3 In 2026: 65% of $12,000, or __@dr3b* $7,800__
- @dr4 It comes __@dr4b=yellow* after Schedule M-1 ends__
strip done 2 @dr5 Some of both
```

[mi] Next, Kodiak pays [mi2] $200,000 for [mi3] 30% of a cloth mill. That gives it significant influence, so its books use the equity method. Now [ti1] each side counts a different 30%. [bk] The books take 30% of what the mill [bk2] earns. [rt] The return takes 30% of what the mill [rt2] pays out. [y0] [y1] In 2026, the mill earns $100,000, so the books count [y1b] $30,000. [y1c] It pays out $40,000, so the return counts [y1d] $12,000. [m1] That's [m1b] $18,000 to take away. [y2] In 2027, the mill earns less than it pays out. The return counts [y2b] $15,000, and the books [y2c] only $6,000. [m2] So it [ti2] changes direction, and we add [m2b] $9,000. [y3] In 2028, Kodiak [s1] sells its shares for [s1b] $230,000. [s2] They cost [s2b] $200,000, [s3] so the return's gain is [s3b] $30,000. [s4] The books have them at [s4b] $209,000 by now, [s5] so their gain is only [s5b] $21,000. [ti6] That leaves [m3] [m3b] $9,000 to add, and the three years come to [z3] zero. [dr] But [ti4] one part never turns around. [dr1] A corporation gets a deduction for dividends that it receives. [dr2] With 30% of the mill, that's [dr2b] 65%. [dr3] For 2026, it's [dr3b] $7,800. The books never have it, so it's permanent. [dr4] It comes [dr4b] after Schedule M-1 ends. [dr5] So this account holds some of both.

## Goodwill bought with the assets (assets)

```screen
# Books and return: two ways to deduct it
strip 3
[left 38]
image basket-maker 1:1 w=470
[right]
big @bu Kodiak Inc. buys __@bu2 a basket maker__
list plain
- @g1 October 1, 2026: __@g2* $180,000__ of goodwill
- @as It buys __@as2* the assets__, not the company's stock
- @bk Books: only when it __@bk2* loses value__
- @rt Return: over __@rt2* 15 years__, by the month
--- @ch
# The same $180,000, on __@ti2 two schedules__
strip 3
chart h=430 x=0..16 y=0..200000:100000 $ xt="0 2026, 4 2030, 8 2034, 12 2038, 15 2041" right=60
- @lr line dark 0,0 15,180000 16,180000 at=5.2,168000 to=8.6 ;; Deducted on the return so far
- @lb line green 0,0 2,0 2.01,50000 16,50000 at=9.2,20000 to=8.4 ;; Written off on the books so far
- @im! ring 2.01,50000
- @ls! span 14.2,164000 14.2,56000 dx=-16 ;; $130,000 is left
--- @y8
# In 2028, it takes __@ti3 two lines__
strip 3
table Goodwill, bought with the assets | 2026 | 2027 | 2028
- @y8 Amortized on the return | @a1 ((@a1b $3,000)) ;; 3 months | @a2 ((@a2b $12,000)) | @a2 $12,000
- @y8 Written off on the books | 0 | 0 | @a3 ((@a3b $50,000))
- (label) @l8 On Schedule M-1
- @l8 Line 8, take away | $3,000 | $12,000 | __@l8b* $12,000__
- @l5 Line 5, add back | 0 | 0 | __@l5b* $50,000__
```

[bu] In October 2026, Kodiak buys [bu2] a basket maker, and [g1] [g2] $180,000 of the price is goodwill. [as] It buys the assets: the tools, the willow, [as2] and the customer list. [bk] The books write it down only when it [bk2] loses value. [rt] The return amortizes it over [rt2] 15 years, by the month. [ch] So [lr] the return deducts a little all the time, until 2041. [lb] The books wait. Then, [im] in 2028, they write off $50,000. [ls] The other $130,000 waits for later. [ti2] In the end, both sides deduct the same $180,000, so it's temporary. [y8] On the return, that's $1,000 a month: [a1] [a1b] $3,000 for the three months of 2026, [a2] and [a2b] $12,000 in a full year. [a3] The books have nothing until [a3b] the $50,000. So 2028 [ti3] takes two lines. [l8] Take away the amortization, [l8b] on line 8, [l5] and add back the write-off, [l5b] on line 5.

## Goodwill bought with the stock (stock)

```screen
# Change one fact: it __@ti1 buys the stock__
strip 3
[left 38]
image shares 1:1 w=440
[right]
big @st Kodiak Inc. buys __@st1 all of the shares__
list plain
- @bo Its books look through them __@bo2* to the business__
- @lw The tax law sees __@lw2* only shares__
- @lw3 Nobody can __@lw4=yellow* amortize shares__
--- @cm
# The same $180,000 of goodwill, __@ti5 two answers__
strip 3
buckets h=200
- @cm ![handover] __@cm2 With the assets__
  - @c1 The return deducts __@c2b all of it__
  - @c3 __@c3b* Temporary__
- @d0 ![shares] __@d0b With the stock__
  - @d2 The return deducts __@d2b none of it__
  - @wo A write-off is __@wo2 never reversed__
  - @pe __@pe2=yellow* Permanent__
strip done 3 @pe2 It depends
--- @ms
# Microsoft __@ti2 bought the shares__ of LinkedIn
strip done 3 @ms It depends
logo microsoft
stack max=27 Paid in December 2016: $27.0 billion
- @m1 green 16.8 ((@m1b $16.8 billion)) ;; Goodwill
- @m1 gray 10.2 ;; Everything else
big @q1 "None of the goodwill is __@q2=line expected to be deductible__ // for income tax purposes."
small Rounded, from Microsoft's annual report for fiscal 2017
--- @el
# On the exam, read __@ti3 what was bought__
strip done 3 @el It depends
[left 38]
image magnifier 1:1 w=440
[right]
list plain
- @e1 __@e1+0.3* "Bought the net assets"__: amortize it
- @e2 __@e2+0.3=yellow* "Bought all of the stock"__: no deduction
- @e3 With __@e3b* a special tax election__, stock // is treated __@e4* like an asset purchase__
```

Now change one fact. [st] Kodiak goes to the basket maker's owners, and [ti1] buys [st1] all of the shares. [bo] Its books look through the shares [bo2] to the business, so they show the same goodwill. [lw] But the tax law sees [lw2] only shares, [lw3] and nobody can [lw4] amortize shares. [cm] So [ti5] you get two answers. [cm2] With the assets, [c1] the return deducts [c2b] all of the goodwill, over 15 years. That's [c3] [c3b] temporary. [d0] With [d0b] the stock, [d2] it deducts [d2b] none of it. [wo] A write-off on the books is added back, and [wo2] nothing ever reverses it. [pe] That's [pe2] permanent. [ms] In 2016, Microsoft [ti2] bought all the shares of LinkedIn, for $27 billion. [m1] [m1b] $16.8 billion of that was goodwill. [q1] And its annual report says, "None of the goodwill is [q2] expected to be deductible for income tax purposes." [el] So before you answer, read [ti3] what was bought: [e1] the net assets, [e2] or all of the stock. [e3] There's an exception: with [e3b] a special tax election, the tax law treats a qualifying stock purchase [e4] like an asset purchase.

## An option, from grant to exercise (nq)

```screen
# Ada gets __@ti1 10,000 options__
strip 4
[left 38]
image ada 1:1 w=470 | @ad Ada
[right]
big @ad2 A __@ad3 nonqualified__ option, January 2026
list plain
- @op Buys one share for __@op2* $20__, after three years
- @fv Worth __@fv2* $6__ on the day of the grant
- @fv3 In all, __@fv4* $60,000__ of expense on the books
--- @ex
# In 2029, Ada __@ti2 uses all of them__
strip 4
svg h=400
<column x="60" y="40" width="250" height="300" class="gray" data-at="ex1" />
<column x="60" y="40" width="250" height="112" class="green" data-at="ga" />
<text x="345" y="260" data-at="pa">She pays $20</text>
<text x="345" y="110" data-at="ga" ring="ga2">$12</text>
<text x="420" y="110" data-at="ga">is her gain</text>
<text x="60" y="385" class="ax" data-at="ex1">A share is worth $32</text>
<text x="860" y="90" class="ax" data-at="gt">10,000 options</text>
<text x="860" y="150" font-weight="500" data-at="gt" hl="gt2">A gain of $120,000</text>
<text x="860" y="230" data-at="wa">Wages for Ada</text>
<text x="860" y="290" data-at="wb" hl="wb2">A deduction for Kodiak Inc.</text>
</svg>
--- @m0
# These __@ti3=yellow do not add up to zero__
strip 4
table Ada's options | 2026 | 2027 | 2028 | 2029 | In all
- @m0 On the books | $20,000 | $20,000 | $20,000 | 0 | $60,000
- @m0 On the return | 0 | 0 | 0 | $120,000 | $120,000
- (total) @m1 On Schedule M-1 | @m1 __@m1b +$20,000__ | @m1+0.5 +$20,000 | @m1+0.9 +$20,000 | @m2 __@m2b -$120,000__ | @m3 __@m3b=yellow* -$60,000__
text @m4 Half of the deduction __@m4b* was never on the books__
```

Now, stock options. [ad] In January 2026, Ada, who designs the balloons, [ti1] gets 10,000 of them. [ad2] They're [ad3] nonqualified, the ordinary kind. [op] Each one lets her buy a share for [op2] $20, after three years. [fv] On the day of the grant, each is worth [fv2] $6. [fv3] So the books have [fv4] $60,000 of expense, spread over the three years. [ex] In January 2029, [ti2] Ada uses all of them. [ex1] By then, a share is worth $32. [pa] She pays $20, [ga] so she gains [ga2] $12 on each one. [gt] For 10,000 options, that's [gt2] $120,000. [wa] It's wages to her, [wb] and Kodiak gets [wb2] a deduction for the same amount. [m0] On Schedule M-1, [m1] add back [m1b] $20,000 a year, while only the books have an expense. [m2] Then take away [m2b] $120,000 in 2029, when only the return has a deduction. Is the total zero? [ti3] No. [m3] It's [m3b] $60,000 below. [m4] The first half of the deduction reversed the add-backs, and the other half [m4b] was never on the books.

## The share price decides (price)

```screen
# The books __@ti1 never change their number__
strip 4
columns h=330 $
- @fx gray Expense on the books | ((@fx2=black 60000))
- @p1 green Deduction at $32 a share | ((@p1b 120000))
- @p2 green Deduction at $23 a share | ((@p2b 30000))
--- @p3
# What if a share is __@ti4 worth $20 or less__?
strip 4
[left 38]
image share-drop 1:1 w=440
[right]
list plain
- @p3 Ada can buy a share for $20
- @p4 So she __@p4b=yellow* lets the options go__
- @p5 The return has __@p5b=yellow* no deduction at all__
- @p6 All $60,000 __@p6b* stays as a difference__
--- @te
# The gain was __@ti2 more than 300 times__ as big
strip 4
logo tesla
[left 38]
image shares 1:1 w=440
[right]
table Its chief executive's options | Amount
- @t1 Value on the grant date, 2012 | ((@t1b=black $78.1 million))
- @t2 Gain on those used in 2021 | ((@t2b $23.5 billion))
text @t3 The filings __@t3b=yellow do not say what was deducted__
small Rounded, from Tesla's 2013 proxy statement and Form 10-K/A for 2021
--- @li
# For top executives, __@ti3 there is a limit__
strip 4
[left 38]
image boss 1:1 w=440
[right]
big @l1 A public company deducts at most // __@l2 $1 million a year__ of a top executive's pay
list plain
- @l3 A gain on options __@l3b* counts too__
- @l4 What is over the limit is __@l4b=yellow* lost for good__
```

So how much turns around? The share price decides. [fx] The books set their number, [fx2] $60,000, on the day of the grant, and [ti1] they never change it. [p1] At $32 a share, the return deducts [p1b] twice as much. [p2] At $23, Ada gains $3 on each option, and the return deducts [p2b] $30,000. That's half of what we added back. [p3] And at [ti4] $20 or less? [p4] Ada [p4b] lets the options go. [p5] So there's [p5b] no deduction at all, [p6] and the whole $60,000 [p6b] stays. [te] Tesla shows how far this can go. [t1] In 2012, it gave its chief executive options that were worth [t1b] $78.1 million on the grant date. [t2] In 2021, most of them were used, for a gain of [t2b] $23.5 billion. [ti2] That's more than 300 times as much. [t3] Tesla's filings [t3b] don't say what it deducted. [li] For top executives, [ti3] there's a limit. [l1] A public company can deduct at most [l2] $1 million a year of a top executive's pay. [l3] A gain on options [l3b] counts too, [l4] and what's over the limit is [l4b] lost for good.

## The option that gives no deduction (iso)

```screen
# Otto's options are __@ti1 the incentive kind__
strip 4
[left 38]
image otto 1:1 w=470 | @ot Otto
[right]
big @ot2 4,000 __@ot3 incentive__ stock options
list plain
- @bk Books: $24,000, or __@bk2* $8,000 a year__
- @rt Return: __@rt2=yellow* no deduction__, even in 2029
- @pe So the expense is __@pe2* permanent__
--- @ho
# As long as he __@ti2 keeps his shares__
strip 4
timeline 2026..2031 pad=0
- @ho year gray 2026..2027 2026
- @ho year gray 2027..2028 2027
- @ho year gray 2028..2029 2028
- @ho year gray 2029..2030 2029
- @ho year gray 2030..2031 2030
- @h1 span gray row=1 2026..2028 __@h1b 2 years after the grant__
- @h2 span green row=2 2029..2030 __@h2b 1 year after exercise__
text @h3 Both must pass, so he keeps them until __@h3b* January 2030__
--- @ea
# If he __@ti3=yellow sells too early__
strip 4
[left 38]
image nell-sells 1:1 w=440
[right]
big @e1 This is a __@e1b=yellow* disqualifying disposition__
list plain
- @e2 Otto has __@e2b* ordinary income__ to report
- @e3 Kodiak Inc. __@e3b* deducts the same amount__
- @e4 In __@e4b* the year of the sale__
--- @sl
# Say that he __@ti4 sells a month later__
strip 4
table Otto's 4,000 shares | Per share | In all
- @s1 Worth, when he bought them | ((@s1b=black $32)) | @s1c $128,000
- @s2 What he paid | ((@s2b=black 20)) | @s2c 80,000
- (total) @s3 Ordinary income for Otto | __@s3b $12__ | __@s3c $48,000__
text @s4 Kodiak Inc. deducts __@s4b* $48,000__, as it would for a nonqualified option
strip done 4 @s4b It depends
```

[ot] Otto tests the balloons, and he gets [ti1] the other kind: [ot2] 4,000 [ot3] incentive stock options. [bk] On the books, nothing is different: at $6 each, it's $24,000, or [bk2] $8,000 a year. [rt] But Kodiak's return gets [rt2] no deduction, not even when Otto uses them in 2029. [pe] So the expense is [pe2] permanent. [ho] That's true as long as Otto [ti2] keeps his shares until two dates have passed. [h1] One is [h1b] two years after the grant, which was in January 2026. [h2] The other is [h2b] one year after he uses the options, in January 2029. [h3] Both have to pass, so Otto has to keep the shares until [h3b] January 2030. [ea] What if he [ti3] sells before that? [e1] It's called [e1b] a disqualifying disposition. [e2] Otto then has [e2b] ordinary income to report, [e3] and Kodiak [e3b] deducts the same amount, [e4] in [e4b] the year of the sale. [sl] Say that he buys his shares and [ti4] sells them a month later, at the same price. [s1] They were worth [s1b] $32 each when he bought them, [s1c] or $128,000, [s2] and he paid [s2b] $20 each, [s2c] or $80,000. [s3] That's [s3b] $12 a share, [s3c] or $48,000 of ordinary income. [s4] So Kodiak deducts [s4b] $48,000, just as it would for the ordinary kind of option.

## All of them on one Schedule M-1 (form)

```screen
# Kodiak Inc.'s 2027, __@ti1 on four lines__
strip off
doc Schedule M-1 ;; Kodiak Inc., 2027
- @l4 4. Dividends from the mill | @l4 __@l4b +$15,000__
- @l5 5. Ada's options | @l5 __@l5b +$20,000__
- @l5o 5. Otto's options | @l5o __@l5p +$8,000__
- @l5c 5. Loss on the shares | @l5c __@l5d +$40,000__
- @l7 7. The mill's earnings | @l7 __@l7b -$6,000__
- @l8 8. Goodwill, bought with the assets | @l8 __@l8b -$12,000__
- (total) @ne Added to book income | @ne ((@ne2 $65,000))
--- @nw
# The form does not say __@nw2=yellow which gaps will close__
buckets h=230
- @c1 ![new-bridge] __@c1+0.3 These do__
  - @c1b The shares, __@c1c+0.1 and the mill__
  - @c1d The goodwill, bought with the assets
- @c2 ![broken-bridge] __@c2+0.3 These may not__
  - @c2b Otto's options, __@c2c=yellow* permanent__
  - @c2d Ada's options, __@c2e=yellow* only in part__
```

Let's put all of this on one Schedule M-1, for 2027, with the goodwill bought with the assets. [ti1] It fills four lines. [l4] Line 4 is for income that only the return counts: [l4b] $15,000 of dividends from the mill. [l5] Line 5 is for expenses that only the books have: [l5b] $20,000 for Ada's options, [l5o] [l5p] $8,000 for Otto's, [l5c] and [l5d] $40,000 for the loss on the shares. [l7] Line 7 takes out [l7b] the mill's $6,000 of earnings, [l8] and line 8 takes [l8b] $12,000 for the goodwill. [ne] In all, they add [ne2] $65,000 to book income. [nw] But the form doesn't say [nw2] which gaps will close. That's for you to know. [c1] These do: [c1b] the shares, [c1c] the mill, [c1d] and the goodwill that came with the assets. [c2] These may not: [c2b] Otto's options, which are [c2c] permanent unless he sells early, [c2d] and Ada's, which close [c2e] only in part.

## On one screen (recap)

```screen
# Follow each one __@ti1 to the end__
strip off
recap
- @k1 :trending-up: Shares at fair value | __@k1b* Zero__, once they are sold
- @k2 :factory: Equity method | Zero, but __@k2b=yellow* the deduction for dividends__ stays
- @k3 :shopping-basket: Goodwill, with the assets | __@k3b* Temporary__: 15 years on the return
- @k4 :file-badge: Goodwill, with the stock | __@k4b=yellow* Permanent__: no deduction
- @k5 :ticket: Nonqualified options | The deduction is __@k5b* the gain at exercise__
- @k6 :lock: Incentive options | __@k6b=yellow* Permanent__, unless sold early
```

So [ti1] follow each one to the end. [k1] Shares at fair value come to [k1b] zero, once they're sold. [k2] So does the equity method, but [k2b] the deduction for dividends stays. [k3] Goodwill bought with the assets is [k3b] temporary. [k4] Bought with the stock, it's [k4b] permanent. [k5] For a nonqualified option, the deduction is [k5b] what the employee gains, whatever the books said. [k6] And an incentive option is [k6b] permanent, unless the shares are sold early.

## Where to go next (outro)

[links] When an account makes you stop, ask what closes the gap, and whether that will ever happen. [next] In the next video, we take one company from its book income to its taxable income, on Schedule M-1, a line at a time. [date] Thanks for your time.
