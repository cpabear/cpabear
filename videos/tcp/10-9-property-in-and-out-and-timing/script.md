---
number: 10.9
title: Property in and out // after formation, and timing
subtitle: Moving assets into and out of a C corporation, and picking the right year
bear: scale
voice: Tegan
spoken: shine
strip: Property in | Rent it instead | Property out | The right year
links: Tax Planning for C Corporations: the chapter, its practice questions, and a simulation
---

## Clara's list for November (hook)

```screen
# A corporation and its owner are __@ti1* two taxpayers__
[left 42]
image owner-and-company-bridge 4:3 w=560
[right]
big @op Property can move // __@op1 from one to the other__
list plain
- @op2 When it does, // __@op3=yellow somebody may owe tax__
- @op4 And __@op5 the right year__ matters, too
--- @cla
# Clara owns all of __@cl1 Kodiak Corp.__
[left 38]
image kayak-shop 1:1 w=460
[right]
big @cl2 It makes __@cl3 kayaks__
small @cl4 Her list for November 2026:
list plain
- @p1 She has __@p1b a machine__ to put in
- @p2 She has __@p2b a lot__ that it could use
- @p3 She wants __@p3b a cabin__ that it owns
- @p4 And there are __@p4b bonuses and gifts__ to pay
```

A corporation and its owner are [ti1] two separate taxpayers. [op] So when property moves [op1] from one to the other, [op2] [op3] somebody may owe tax. This is planning for a C corporation that's already up and running. [op4] It's also about picking [op5] the right year for a deduction. [cla] Clara owns all of [cl1] Kodiak Corp. [cl2] It makes [cl3] kayaks. [cl4] It's November 2026, and she has a list. [p1] She has [p1b] a machine that she wants to put into the company. [p2] She has [p2b] a lot next door that it could use. [p3] She'd like [p3b] a cabin that the company owns. [p4] And there are [p4b] bonuses and gifts to pay. [title] In this video, we'll find a cheaper way to do each one. We'll look at property that goes in [propin] at a loss, [lease] property that should stay outside, [propout] and property that comes out. Then we'll pick the right year for [bonuses] bonuses, [charity] for gifts to charity, [tools] and for a few other things.

## A machine that lost value (propin)

```screen
strip 1
# The machine is worth __@lo1 less than she paid__
[left 38]
image machine-setup 1:1 w=440
[right]
table Clara's machine | Amount
- @l1 Her basis | ((@l1b=black $150,000))
- @l2 What it is worth | (110,000)
- (total) @l3 Her loss | ((@l3b $40,000))
--- @in
# If she puts it in, there is __@in1=yellow* no loss to deduct__
[left 38]
image paid-in-shares 1:1 w=460
[right]
big @in2 Section 351: // property in, stock out
list plain
- @in3 She holds __@in4 80% or more__ afterward
- @in5 So there is __@in6 no gain__ on the way in
- @in7 And __@in8=yellow no loss__, either
--- @step
# The loss is there __@st0 once, not twice__
stack max=150000 The basis of her new stock
- @b1 gray 150000 __@b1b $150,000__ ;; The $40,000 loss is still in here
stack max=150000 Kodiak Corp.'s basis in the machine
- @b2 green 110000 __@b2b* $110,000__ ;; What it is worth
- @b3 (hatch) 40000 __@b3b=yellow $40,000__ ;; Cut off
small @b4 Or they can both elect to cut the stock's basis instead
--- @best
strip done 1 @x3 Sell it first
# The better way is to __@x0 sell it to a stranger__
buckets h=190
- @x1 ![pocket-to-pocket] Sell it to Kodiak Corp.
  - @x1b She owns __@x1c more than half__
  - @x2 __@x2b=yellow* No loss__ for her
- @x3 ![handshake] Sell it to a stranger
  - @x4 __@x4b* $40,000 of loss__, this year
  - @x5 She puts in __@x5b $110,000 of cash__
```

Start with the machine. [l1] Clara's basis in it is [l1b] $150,000, [l2] and it's worth only $110,000. [lo1] So it's worth less than she paid, [l3] and there's [l3b] a $40,000 loss in it. Kodiak could use that machine. [in] But if she puts it in, she gets [in1] no loss to deduct. That's because of [in2] Section 351. [in3] It applies when the people who put property in hold [in4] at least 80% of the stock right after, and Clara holds all of it. [in5] So there's [in6] no tax on a gain, [in7] and there's [in8] no deduction for a loss, either. [step] The $40,000 is still there, but the law wants it deducted [st0] once, not twice. [b1] Clara's new stock takes her old basis, [b1b] $150,000, so the loss is waiting in her stock. [b2] Kodiak's basis in the machine is cut down to [b2b] $110,000, which is what it's worth. [b3] The other [b3b] $40,000 is gone for the company. [b4] They can also elect to do it the other way around, and cut her stock's basis instead. [best] But maybe she wants the loss now. [x0] Then somebody else has to buy the machine. [x1] It can't be Kodiak. [x1b] She owns [x1c] more than half of it, and a loss on a sale between the two [x2] is [x2b] disallowed. [x3] So she sells it to a stranger, for what it's worth. [x4] She takes [x4b] the $40,000 loss this year, [x5] and she puts in [x5b] the $110,000 of cash.

## A lot that will grow (lease)

```screen
strip 2
# This lot will __@ap1 go up in value__
[left 38]
image parking-lot 1:1 w=460
[right]
big @ap Her basis in the lot is // __@ap2 $100,000__
list plain
- @ap3 One day, it may sell for __@ap4 $400,000__
- @ap5 That's __@ap6* a $300,000 gain__
- @ap7 Who should own it __@ap8 by then__?
--- @two
# Inside the company, the gain is __@tw0=yellow* taxed twice__
table The same $300,000 gain | Kodiak Corp. owns it | Clara owns it
- @t1 The company's tax, 21% | ((@t1b=black $63,000)) | @t1c $0
- @t2 Clara's tax, 20% | ((@t2b=black 47,400)) | @t3 60,000
- (total) @t4 All the tax | ((@t5 $110,400)) | ((@t6 $60,000))
small @t7 Without the 3.8% tax on investment income. Her 47,400 is 20% of the $237,000 left for a dividend.
--- @rent
# So she keeps the lot, and __@re0* rents it out__
svg h=370
<picture name="brown-portrait" x="130" y="190" width="210" height="220" />
<text x="130" y="350" text-anchor="middle" font-weight="500">Clara</text>
<picture name="kayak-mold" x="1430" y="190" width="270" height="240" />
<text x="1430" y="350" text-anchor="middle" font-weight="500">Kodiak Corp.</text>
<arrow x="290" y="90" width="960" class="gray" data-at="r1" text="The company may use her lot" />
<g transform="translate(1540 0) scale(-1 1)"><arrow x="290" y="210" width="960" class="green" data-at="r2" /></g>
<text x="770" y="262" text-anchor="middle" data-at="r2" hl="r2b">Rent: $30,000 a year</text>
list plain
- @r3 The company deducts it, and saves __@r3b $6,300 a year__
--- @fair
strip done 2 @ex4 One tax at the end
# The rent has to be __@fa0=yellow* a fair price__
[left 38]
image scale 1:1 w=430
[right]
list plain
- @ex1 Fair rent is __@ex1b deducted__
- @ex2 A dividend is __@ex2b=yellow not__
- @ex3 Rent above a fair price // __@ex3b=yellow* counts as a dividend__
```

Next, the lot. [ap] Clara's basis in it is [ap2] $100,000, and it's going to [ap1] go up in value. [ap3] Say that one day it sells for [ap4] $400,000. [ap5] That's [ap6] a $300,000 gain. [ap7] So who should own it [ap8] by then? [two] If Kodiak owns it, [tw0] that gain is taxed twice. [t1] First, the company pays 21%, and that's [t1b] $63,000. [t2] The rest, $237,000, goes to Clara as a dividend. Say she pays 20% on that, or [t2b] $47,400. [t4] All together, it's [t5] $110,400. [t1c] If Clara owns the lot herself, the company pays nothing. [t3] She pays 20% of the gain, once, [t6] and that's $60,000. [t7] To keep it simple, we've left out the extra tax on investment income. [rent] So she shouldn't put the lot in. She keeps it, and she [re0] rents it out. [r1] Kodiak gets to use the lot, [r2] and it pays her rent, say [r2b] $30,000 a year. She reports that as income. [r3] And Kodiak deducts it, which saves [r3b] $6,300 of tax a year. [fair] But the rent has to be [fa0] a fair price. Why? [ex1] The company can deduct [ex1b] fair rent, [ex2] and it [ex2b] can't deduct a dividend. [ex3] So if it pays her too much, the extra [ex3b] counts as a dividend. [ex4] And when she sells the lot one day, there's just one tax.

## Taking property out (propout)

```screen
strip 3
# What if the company __@ca0 gives Clara the cabin__?
[left 42]
image cabin 1:1 w=500
[right]
table Kodiak Corp.'s cabin | Amount
- @c1 What it is worth | ((@c1b=black $250,000))
- @c2 Its basis | (90,000)
- (total) @c3 Gain inside it | ((@c3b $160,000))
--- @dbl
# The company is taxed __@db2 as if it sold the cabin__
bridge h=290 max=95000 $
- @d1 (start) The company: 21% of $160,000 | ((@d1b 33600))
- @d2 Clara: 20% of $250,000 | ((@d2b +50000))
- @d3 (total) All the tax | ((@d3b 83600))
small @ep The dividend: what it's worth, up to the company's __@ep1 earnings and profits__
text @db0 __@db0=yellow* Taxed twice__, and __@d4b* nobody got any cash__ to pay it
--- @dep
# What about a machine worth __@de0 less than its basis__?
text An old machine: its basis is __@k1 $80,000__, and it's worth __@k2 $30,000__
table The company can | Give it to Clara | Sell it first
- @e1 Its loss | ((@e1b=black $0)) | @e4 ((@e4b $50,000))
- @e2 Tax saved, at 21% | $0 | @e5 ((@e5b $10,500))
- @e3 What Clara gets | The machine | @e6 $30,000 of cash
text @e7 Given to her, the loss is __@e8=yellow* gone for good__
--- @mir
strip done 3 @m3 Sell losses first
# Gains count on the way out, and __@mi0=yellow losses don't__
buckets h=190
- @m1 ![trend] A gain
  - @m1b Going out, it __@m1c is taxed__
  - @m1d So __@m1e* leave it in__
- @m2 ![share-drop] A loss
  - @m2b Going out, it __@m2c=yellow isn't deducted__
  - @m2d So __@m2e* sell it__
```

Now the other direction. Kodiak owns a cabin by a lake, and Clara wants it. [ca0] Can the company just give it to her? [c1] The cabin is worth [c1b] $250,000, [c2] and the company's basis is $90,000. [c3] So there's [c3b] $160,000 of gain inside. [dbl] When a corporation hands property to its owner, it's taxed [db2] as if it had sold it. [d1] So Kodiak owes 21% of that gain, or [d1b] $33,600. [d2] And Clara has a dividend. [ep] It's everything that the cabin is worth, as long as the company has that much in [ep1] earnings and profits. At 20%, that's [d2b] $50,000. [db0] It's taxed twice. [d3] Together, they pay [d3b] $83,600, and [d4b] nobody got any cash to pay it with. [dep] What if the property is worth [de0] less than its basis? Say that Kodiak has an old machine. Its basis is [k1] $80,000, and it's worth [k2] $30,000. [e1] If the company gives it to Clara, its loss is [e1b] zero. The law doesn't allow one, [e2] so there's no tax saved. [e3] Clara gets the machine, and her basis is only what it's worth. [e7] So the loss is [e8] gone for good. [e4] If the company sells it to a stranger first, it deducts [e4b] $50,000. [e5] That saves [e5b] $10,500. [e6] And Clara can still have the $30,000, in cash. [mir] So gains count on the way out, and [mi0] losses don't. [m1] If property has a gain inside, [m1b] the gain [m1c] is taxed on the way out. [m1d] So [m1e] leave it in, if you can. [m2] If property has a loss inside, [m2b] the loss [m2c] isn't deducted on the way out. [m2d] [m3] So [m2e] sell it, and pay out the cash.

## Bonuses: which year? (bonuses)

```screen
strip 4
# When does the company __@ti0 deduct a bonus__?
[left 38]
image pay-stubs 1:1 w=440
[right]
big @bo Kodiak Corp. uses // __@bo1 the accrual method__
list plain
- @bo2 It deducts __@bo3 what it owes__
- @bo4 So the amount has to be // __@bo5 fixed by December 31__
--- @tes
# Then a bonus has to __@te0 pass two tests__
fork
- @f2 Does the worker own half of it or less? | No > In the year it's paid
- @f3 Is it paid by March 15, 2027? | No > In 2027
- @f4 (end) Deducted in 2026
--- @btab
# Three bonuses, all __@tj0 owed on December 31__
table Who gets it | Amount | Paid | Deducted in
- @r1 The people in the shop | @r1a $90,000 | @r1b March 5, 2027 | __@r1c* 2026__
- @r2 The people in the office | @r2a 35,000 | @r2b March 25, 2027 | __@r2c=yellow* 2027__
- @r3 Clara | @r3a 60,000 | @r3b February 1, 2027 | __@r3c=yellow* 2027__
text @r4 In 2026: __@r4b $90,000__. In 2027: __@r4c $95,000__.
text @r5 To count in 2026, Clara's has to be __@r5b* paid by December 31__
```

Now for the end of the year. Which year does Kodiak [ti0] deduct a bonus in? [bo] It uses [bo1] the accrual method, [bo2] so it usually deducts [bo3] what it owes, even before it pays. [bo4] So first, the amount of the bonus has to be [bo5] fixed by December 31. [tes] Then it has to [te0] pass two tests. [f2] Does the worker own half of the company or less? [f3] And is it paid within two and a half months, which means by March 15? If it passes both, [f4] Kodiak deducts it in 2026. [btab] Let's try three of them, [tj0] all owed on December 31. [r1] The people in the shop get [r1a] $90,000, [r1b] and it's paid on March 5. That's in time, [r1c] so it's a 2026 deduction. [r2] The people in the office get [r2a] $35,000, [r2b] paid on March 25. That's too late, [r2c] so it waits until 2027. [r3] And Clara gets [r3a] $60,000, [r3b] paid on February 1. That's in time, but she owns more than half. So Kodiak deducts it when she reports it, [r3c] and that's 2027. [r4] So it deducts [r4b] $90,000 in 2026, [r4c] and the other $95,000 in 2027. [r5] And if Clara's bonus should count in 2026, she has to get [r5b] the money by December 31.

## Gifts to charity: every other year (charity)

```screen
# From 2026, gifts to charity have __@ch0* a floor and a cap__
text @c0 Kodiak Corp. has __@c0b $3 million__ of taxable income a year
svg h=400
<rect x="0" y="60" width="1560" height="86" fill="var(--track)" />
<rect x="0" y="60" width="156" height="86" fill="var(--ahead)" data-at="c1" />
<rect x="156" y="60" width="1000" height="86" fill="var(--tint)" data-at="c3" />
<line x1="156" y1="40" x2="156" y2="166" stroke="var(--text)" stroke-width="4" data-at="c1" />
<line x1="1156" y1="40" x2="1156" y2="166" stroke="var(--text)" stroke-width="4" data-at="c2" />
<text x="0" y="222" data-at="c1" hl="c1b">Floor: 1%</text>
<text x="0" y="268" class="ax" data-at="c1">$30,000</text>
<text x="1156" y="222" text-anchor="middle" data-at="c2" hl="c2b">Cap: 10%</text>
<text x="1156" y="268" text-anchor="middle" class="ax" data-at="c2">$300,000</text>
<text x="656" y="118" text-anchor="middle" data-at="c3" hl="c3b">Deducted</text>
<text x="1358" y="118" text-anchor="middle" data-at="c5" hl="c5b">Carried forward</text>
<text x="0" y="372" data-at="c4" hl="c4b">Under the floor: usually lost for good</text>
--- @bun
# One big gift pays for __@bu0* the floor only once__
table $100,000 over two years | $50,000 a year | $100,000 in one year
- @s1 Under the floor | @s1a ((@s1b=black $60,000)) | @s3 ((@s3b=black $30,000))
- @s2 Deducted | @s2a ((@s2b=black 40,000)) | @s4 ((@s4b 70,000))
eq @s5 $30,000 | @s5b × 21% | @s6 = ((@s6b $6,300 saved))
--- @apr
# A gift has __@ap0 a month longer__ than a bonus
[left 38]
image weigh-dates 4:3 w=500
[right]
list plain
- @a1 The board approves it // by __@a1b December 31, 2026__
- @a2 The company pays // by __@a2b* April 15, 2027__
- @a3 It can be __@a3b deducted in 2026__
small @a4 For a company on the accrual method
```

Kodiak also gives to charity. Starting in 2026, a corporation's gifts have [ch0] a floor and a cap. [c0] Say that it has [c0b] $3 million of taxable income a year. [c1] The floor is [c1b] 1% of that, or $30,000. [c2] The cap is [c2b] 10%, or $300,000. [c3] It [c3b] deducts what's in between. [c4] What's under the floor is [c4b] usually lost for good. [c5] And what's over the cap is [c5b] carried forward, for up to five years. Now, that floor comes off every single year. [bun] So say that Kodiak wants to give $100,000 over two years. [s1] [s1a] If it gives $50,000 each year, it loses $30,000 twice. That's [s1b] $60,000, [s2] [s2a] and it deducts only [s2b] $40,000. [s3] What if it gives all of it in one year? [bu0] Then it pays for the floor only once, [s3b] $30,000, [s4] and it deducts [s4b] $70,000. [s5] That's $30,000 more, [s5b] and at 21%, [s6] it saves [s6b] $6,300. [apr] The date to know here is [ap0] a month later than the one for bonuses. [a1] If the board approves a gift [a1b] by December 31, [a2] and the company pays it [a2b] by April 15, [a3] it can choose to [a3b] deduct it in 2026. [a4] That's for companies on the accrual method, like Kodiak.

## Other ways to pick the year (tools)

```screen
# Will tax rates __@ra0 go up next year__?
[left 40]
image deferred-tax-rate-staircase 4:3 w=500
[right]
big @ra1 Then take income __@ra2* now__
list plain
- @ra3 And save deductions __@ra4* for later__
- @ra5 If rates will go down, __@ra6 turn it around__
--- @lev
# Three choices __@le0 move the year__
table The company can take | All now | Or over time
- @v1 The cost of a machine | @v1a __@v1b Bonus depreciation__ | @v1c __@v1d Elect out__ of it
- @v2 Research in the U.S. | @v2a __@v2b Deduct it__ | @v2c __@v2d 60 months__ or more
- @v3 Gain on a sale that is // paid in installments | @v3c __@v3d Elect out__ // of the method | @v3a __@v3b As the cash comes__
--- @pre
# Paying early: __@pr0* the 12-month rule__
text @i0 On November 1, 2026, Kodiak Corp. pays __@i0b $18,000__ for __@i0c a year of insurance__
svg h=400
<line x1="260" y1="40" x2="260" y2="330" stroke="var(--line)" stroke-width="3" />
<line x1="1300" y1="40" x2="1300" y2="330" stroke="var(--text)" stroke-width="3" />
<text x="0" y="28" class="ax">2026</text>
<text x="280" y="28" class="ax">2027</text>
<text x="1320" y="28" class="ax">2028</text>
<text x="87" y="92" data-at="i1" hl="i1b">Starts November 1: deducted in 2026</text>
<bar x="87" y="112" width="1040" class="green" data-at="i1" />
<text x="433" y="242" data-at="i2" hl="i2b">Starts March 1: spread out</text>
<bar x="433" y="262" width="1040" class="gray" data-at="i2" />
<text x="1300" y="376" text-anchor="middle" data-at="i3" hl="i3b">The end of next year</text>
--- @spr
strip done 4 @sp4 Know the dates
# The second policy is __@sp0 spread over two years__
blocks 12 ;; March 2027 | February 2028
- @sp1 green 10
- @sp2 gray 2
table $18,000, or __@mo $1,500 a month__ | Months | Deducted
- @sp1 In 2027 | 10 | ((@sp1b $15,000))
- @sp2 In 2028 | 2 | ((@sp2b=black $3,000))
```

What else can move from one year to another? Say that tax rates are going to [ra0] go up next year. [ra1] Then a company wants its income [ra2] now, while the rate is low. [ra3] And it saves its deductions [ra4] for later, when they're worth more. [ra5] If rates are going down, [ra6] turn it around. [lev] So look for [le0] choices that move the year. [v1] When Kodiak buys a machine, [v1a] it can deduct all of it now, with [v1b] bonus depreciation. [v1c] Or it can [v1d] elect out, and spread the cost over several years. [v2] For research that's done in the U.S., [v2a] it can [v2b] deduct the cost right away, [v2c] or over [v2d] 60 months or more. [v3] And if it sells land and gets paid in installments, [v3a] the gain normally comes in [v3b] as the cash comes. [v3c] But it can [v3d] elect out, and take all of the gain this year. [pre] [i0] On November 1, 2026, Kodiak pays [i0b] $18,000 for [i0c] a year of insurance. Can it deduct all of it in 2026? That depends on [pr0] the 12-month rule. The coverage can't run for more than 12 months, [i3] and it can't go past [i3b] the end of next year. [i1] If it starts on November 1, it's over by the end of October, 2027, so [i1b] all of it is deducted now. [i2] If it starts on March 1, it runs into 2028. Then the cost has to be [i2b] spread out. [spr] It's [sp0] spread over the two years that it covers, at [mo] $1,500 a month. [sp1] Ten months are in 2027, so that's [sp1b] $15,000. [sp2] And [sp4] two are in 2028, for the other [sp2b] $3,000.

## Clara's list, done (recap)

```screen
# Before property moves, __@ti look for the better way__
recap
- @r1 :trending-down: Property in, __@r1a* at a loss__ | @r1b Sell it to a stranger first
- @r2 :key-round: Property that will __@r2a* grow__ | @r2b Keep it, and rent it out
- @r3 :package-open: Property out, __@r3a* with a gain__ | @r3b Taxed twice
- @r4 :wallet: __@r4* Bonuses__ | @r4b Paid by March 15, if they own half or less
- @r5 :heart-handshake: __@r5* Gifts__ to charity | @r5b One big year, paid by April 15
- @r6 :calendar-days: If rates __@r6a* go up__ | @r6b Income now, deductions later
```

So before any property moves, [ti] look for the better way. [r1] If it would go in [r1a] at a loss, [r1b] sell it to a stranger first, and put in the cash. [r2] If it's going to [r2a] grow, [r2b] keep it outside, and rent it to the company. [r3] If it would come out [r3a] with a gain, [r3b] it's taxed twice. [r4] For bonuses, [r4b] the date is March 15, and an owner with more than half is different. [r5] For gifts to charity, [r5b] try one big year, and the date is April 15. [r6] And if rates are going to [r6a] go up, [r6b] take the income now, and the deductions later.

## Where to go next (outro)

[links] So Clara sells the machine, keeps the lot, and forgets about the cabin. [next] In the next video, a company stops being an S corporation in the middle of a year. Its owners have only so long to take their old profits out tax free. [date] Thanks for your time.
