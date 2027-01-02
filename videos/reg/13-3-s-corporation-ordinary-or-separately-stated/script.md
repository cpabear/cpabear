---
number: 13.3
title: Ordinary or separately // stated on Form 1120-S
subtitle: One total, and a line of its own for the rest
bear: laptop
voice: Brendon
spoken: shine
links: S Corporation: the chapter, its practice questions, and a simulation
---

## One return, and two kinds of items (hook)

```screen
# Form 1120-S keeps __@ti1 some items apart__
[left 38]
image tax-return 1:1 w=460
[right]
list plain
- @obi The everyday business is // __@obi2* ordinary business income__: // one total
- @sep The rest is // __@sep2* separately stated__: // each item on a line of its own
- @ret Owners' returns can // __@ret2 treat those differently__
--- @hel
# Helen gets __@ti2 $224,000__ from Salmon Inc.
[left 38]
image helen 1:1 w=500 | @he Helen
[right]
list plain
- @run Runs the company, and // __@run2 owns 60% of it__
- @pay Her pay: __@pay2 $80,000__
- @shr Her share of the profit: __@shr2 $144,000__
--- @cmp
# What does she pay __@ti3 payroll taxes__ on?
stack @p1 max=224000 If Salmon Inc. were a general partnership
- @p1 dark 224000 __@p1b=yellow $224,000__ ;; All of it
stack @p2 max=224000 In an S corporation
- @p2 dark 80000 __@p2b* $80,000__ ;; Her pay
- @p3 green 144000 $144,000 ;; __@p3b Not her share of the profit__
```

An S corporation reports its year on {Form 1120-S|Form eleven-twenty S}, and that form keeps [ti1] some items apart. [obi] The everyday business becomes one total, called [obi2] ordinary business income. [sep] The rest is [sep2] separately stated, so each item gets a line of its own. [ret] Why? Because the owners pay the tax, and [ret2] their returns can treat those items differently. [hel] Take Helen, who gets [ti2] $224,000 from Salmon, an S corporation. [he] [run] She runs the company, and [run2] owns 60% of it. [pay] $80,000 is [pay2] her pay, [shr] and $144,000 is [shr2] her share of the profit. [cmp] So what does she pay [ti3] payroll taxes on? [p1] If Salmon were a general partnership, [p1b] all of it would count for self-employment tax, the payroll tax of people who work for themselves. [p2] In an S corporation, it's only on [p2b] the $80,000 of pay, [p3] and [p3b] not on her share. [title] In this video, we'll build [total] the one total first, and look at [boss] an owner's pay. Then we'll see [apart] what stands on its own, and [why] why. After that come [never] costs that nobody deducts, [split] each owner's share, [tax] the few taxes that the corporation pays itself, [draft] and a draft return with three mistakes in it.

## What goes into the one total? (total)

```screen
# Salmon Inc. __@ti1 makes snow globes__
[left 38]
image snow-globe 1:1 w=500
[right]
big @yr In 2027, it sells __@yr2 $750,000__ of them
list plain
- @two Helen owns 60%, // and __@two2 Ivan owns 40%__
- @dut Its return is due // __@dut2* March 15, 2028__
--- @bar
# Take away __@ti2 what the business costs__
stack max=750000 Sales of $750,000
- @m gray 240000 __@m2=black $240,000__ ;; Materials
- @w gray 190000 __@w2=black $190,000__ ;; Staff, rent, // __@dep depreciation__
- @h dark 80000 __@h2=yellow* $80,000__ ;; Helen
- @l green 240000 __@l2* $240,000__ ;; What is left
text @obi This is __@obi2* ordinary business income__
--- @tst
# One question __@ti3 for every item__
[left 38]
image signpost 1:1 w=460
[right]
big @who Does it matter __@who2 whose return it is on__?
list plain
- @no No: it goes __@no2* into the total__
- @yes Yes: it gets __@yes2* its own line__
```

Let's build the total. Salmon [ti1] makes snow globes, [yr] and in 2027 it sells [yr2] $750,000 of them. [two] Helen owns 60%, and [two2] Ivan owns 40%. [dut] The return is due on [dut2] March 15, a month before the owners' own returns. [bar] Start with the sales, and take away [ti2] what the business costs. [m] Materials were [m2] $240,000. [w] The staff, the rent, [dep] and regular depreciation were [w2] $190,000. [h] And Helen's pay was [h2] $80,000. [l] That leaves [l2] $240,000. [obi] And that's [obi2] ordinary business income. Now, why did all of those go in? [tst] Because of [ti3] one question. [who] Does it matter [who2] whose return the item ends up on? [no] A box of glass is the same cost for Helen as it is for Ivan. So it doesn't matter, and it goes [no2] into the total. [yes] When it does matter, the item gets [yes2] its own line.

## The owner on the payroll (boss)

```screen
# A shareholder can be __@ti1* an employee__
table The owner's pay | General partnership | S corporation
- @a1 What it is called | @a1 Guaranteed payment | @a1b __@a1c* Wages__
- @a2 On the return | @a2 Deducted | @a2b Deducted
- @a3 The owner gets it on | @a3 Schedule K-1 | @a3b __@a3c* A Form W-2__
- @a4 The tax on it | @a4 Self-employment tax | @a4b __@a4c Payroll taxes__
--- @prf
# And the share of the profit __@ti2 differs, too__
buckets h=210
- @g1 ![partners] A general partner's share
  - @g1b __@g1c=yellow Self-employment income__
- @g2 ![shareholders] A shareholder's share
  - @g2b __@g2c* Not self-employment income__
--- @rea
# So the pay __@ti3 has to be reasonable__
[left 38]
image boss 1:1 w=460
[right]
big @nop What if Helen took // __@nop2=yellow no pay at all__?
list plain
- @irs The IRS can call // __@irs2* her distributions wages__
- @bac And then payroll taxes // __@bac2 are due on them__
```

Look at Helen's pay again. An S corporation can have [ti1] a shareholder as an employee. A partnership can't do that with a partner. [a1] A partner's pay is called a guaranteed payment. [a1b] A shareholder's pay is just [a1c] wages. [a2] The business deducts it [a2b] either way. [a3] But a partner finds it on a Schedule K-1, [a3b] and Helen gets [a3c] a W-2, like everybody else who works there. [a4] The partner pays self-employment tax. [a4b] Helen's wages have [a4c] payroll taxes taken out. [prf] And the share of the profit [ti2] differs, too. [g1] [g1b] A general partner's share of the business income is [g1c] self-employment income. [g2] [g2b] A shareholder's share [g2c] isn't. That's a big reason why some owners choose an S corporation. [rea] But it only works if the pay [ti3] is reasonable. [nop] If Helen worked all year for [nop2] no pay, and just took cash out, [irs] the IRS could treat [irs2] those distributions as wages, [bac] with [bac2] payroll taxes to pay.

## What stands on its own? (apart)

```screen
# One dividend becomes __@ti1 two lines__
[left 38]
image ivan 1:1 w=500 | @iv Ivan
[right]
table Shares in a Canadian company | Amount
- @d1 The dividend | ((@d1b $5,000))
- @d2 Tax that Canada kept | ((@d2b=black (750)))
- (total) @d3 Cash that came in | $4,250
text @d4 Two lines: __@d4b* $5,000 of dividends__, // and __@d4c* $750 of foreign tax__
--- @lot
# The empty lot __@ti2 next door__
[left 38]
image empty-lot 1:1 w=500
[right]
table Sold in June 2027 | Amount
- @l1 The price | ((@l1b=black $70,000))
- @l2 What it cost in 2019 | ((@l2b=black (40,000)))
- (total) @l3 The gain | ((@l3b $30,000))
text @l4 Business land, held over a year: // __@l4b* a Section 1231 gain__
--- @inv
# Three more things __@ti4 that Ivan did__
cards h=230
- @i1 ![share-drop] Sold some shares // at a loss ;; __@i1b* A short-term // capital loss__
- @i2 ![loan] Borrowed money // to buy shares ;; __@i2b* Investment // interest expense__
- @i3 ![statehouse] Bought a city's // bonds ;; __@i3b* Tax-exempt // interest__
--- @glb
# One big globe, and __@ti3 six small ones__
svg h=520
<g data-at="big" data-fx="fade"><circle cx="200" cy="190" r="170" fill="none" stroke="var(--green)" stroke-width="6" /><path d="M95 336H305L332 408H68Z" fill="var(--text)" /><icon name="store" x="200" y="125" size="130" /></g>
<g data-at="big"><text x="200" y="462" text-anchor="middle" font-weight="500" ring="big2">$240,000</text><text x="200" y="512" text-anchor="middle" class="ax">Ordinary business income</text></g>
<g data-at="g1" data-fx="fade"><circle cx="540" cy="70" r="58" fill="none" stroke="var(--green)" stroke-width="4" /><path d="M504 120H576L585 144H495Z" fill="var(--text)" /><icon name="map-pin" x="540" y="44" size="52" /></g><g data-at="g1"><text x="632" y="72" font-weight="500">$30,000</text><text x="632" y="118" class="ax" hl="g1b">Section 1231 gain</text></g>
<g data-at="g2" data-fx="fade"><circle cx="540" cy="242" r="58" fill="none" stroke="var(--green)" stroke-width="4" /><path d="M504 292H576L585 316H495Z" fill="var(--text)" /><icon name="coins" x="540" y="216" size="52" /></g><g data-at="g2"><text x="632" y="244" font-weight="500">$5,000</text><text x="632" y="290" class="ax" hl="g2b">Dividends</text></g>
<g data-at="g3" data-fx="fade"><circle cx="540" cy="414" r="58" fill="none" stroke="var(--green)" stroke-width="4" /><path d="M504 464H576L585 488H495Z" fill="var(--text)" /><icon name="globe" x="540" y="388" size="52" /></g><g data-at="g3"><text x="632" y="416" font-weight="500">$750</text><text x="632" y="462" class="ax" hl="g3b">Foreign tax paid</text></g>
<g data-at="g4" data-fx="fade"><circle cx="1030" cy="70" r="58" fill="none" stroke="var(--green)" stroke-width="4" /><path d="M994 120H1066L1075 144H985Z" fill="var(--text)" /><icon name="trending-down" x="1030" y="44" size="52" /></g><g data-at="g4"><text x="1122" y="72" font-weight="500">($8,000)</text><text x="1122" y="118" class="ax" hl="g4b">Short-term capital loss</text></g>
<g data-at="g5" data-fx="fade"><circle cx="1030" cy="242" r="58" fill="none" stroke="var(--green)" stroke-width="4" /><path d="M994 292H1066L1075 316H985Z" fill="var(--text)" /><icon name="percent" x="1030" y="216" size="52" /></g><g data-at="g5"><text x="1122" y="244" font-weight="500">$1,000</text><text x="1122" y="290" class="ax" hl="g5b">Investment interest expense</text></g>
<g data-at="g6" data-fx="fade"><circle cx="1030" cy="414" r="58" fill="none" stroke="var(--green)" stroke-width="4" /><path d="M994 464H1066L1075 488H985Z" fill="var(--text)" /><icon name="landmark" x="1030" y="388" size="52" /></g><g data-at="g6"><text x="1122" y="416" font-weight="500">$2,000</text><text x="1122" y="462" class="ax" hl="g6b">Tax-exempt interest</text></g>
--- @mor
# Three more that __@mor2 get their own line__
cards h=230
- @q1 ![donation-jar] Gifts to charity ;; __@q1b Limited by each // person's income__
- @q2 ![factory-machine] Section 179 ;; __@q2b Limits for // each owner__
- @q3 ![rental] Net rent from // real estate ;; __@q3b Passive loss rules__
```

Now for the items that stand on their own. Salmon has some extra cash, and [iv] Ivan looks after it. He bought shares in a Canadian company. [d1] It paid a dividend of [d1b] $5,000, [d2] but Canada kept [d2b] $750 as tax, [d3] so $4,250 came in. [d4] On the return, that's [ti1] two lines: [d4b] $5,000 of dividends, and [d4c] $750 of foreign tax. [lot] Next, the company sold [ti2] an empty lot next door, where it parked its vans. [l1] It got [l1b] $70,000 for land that [l2] cost [l2b] $40,000, [l3] so it has a gain of [l3b] $30,000. [l4] Business property held for more than a year gives you [l4b] a Section 1231 gain, and that's a line of its own. [inv] And there are three more things [ti4] that Ivan did. [i1] He sold some shares at a loss, after only a few months, and that's [i1b] a short-term capital loss. [i2] He borrowed money for the company to buy shares, so it pays [i2b] investment interest. [i3] And he bought a city's bonds, which pay [i3b] tax-exempt interest. [glb] So here's the year so far. [big] There's one big globe, with [big2] $240,000 of ordinary income, and [ti3] six small ones. [g1] [g1b] The gain on the lot. [g2] [g2b] The dividend, [g3] and [g3b] the foreign tax. [g4] [g4b] The loss on the shares. [g5] [g5b] The interest that it paid. [g6] And [g6b] the interest from the city's bonds. [mor] Salmon doesn't have these, but [mor2] three more get a line of their own. [q1] Gifts to charity, because [q1b] each person's income sets a limit. [q2] Section 179, [q2b] because each owner has limits on it, too. [q3] And rent from real estate, because of [q3b] the passive loss rules.

## Why keep them apart? (why)

```screen
# The same line, on __@ti1 two returns__
table The item | Helen | Ivan
- @y1 Dividends | @y1 Taxed at __@y1b 15%__ | @y1c Taxed at __@y1d 20%__
- @y2 Foreign tax | @y2 Takes __@y2b a credit__ | @y2c Takes __@y2d a deduction__
- @y3 Gain on the lot | @y3 Nets it with // __@y3b a loss of her own__ | @y3c Pays tax at // __@y3d the long-term rate__
--- @exm
# Tax-exempt interest __@ti2 is listed, too__
[left 38]
image piggybank 1:1 w=440
[right]
big @ex1 $2,000 from a city's bonds
list plain
- @ex2 Nobody is __@ex2b taxed on it__
- @ex3 But it __@ex3b* raises the basis__ // of each owner's stock
```

What would go wrong if you put them all in the total? Follow the same line onto [ti1] two returns. [y1] A qualified dividend has a rate of its own, and it depends on the person. Say that Helen pays [y1b] 15%, [y1c] and Ivan pays [y1d] 20%. [y2] Helen takes [y2b] a credit for the foreign tax, [y2c] while Ivan takes [y2d] a deduction. [y3] And the gain on the lot? Helen sold some business property at a loss, so she nets it with [y3b] that loss. [y3c] Ivan has nothing to net it with, so he pays tax at [y3d] the long-term rate. If any of that were mixed into the total, neither one could do it. [exm] And why list [ti2] tax-exempt interest? [ex1] [ex2] Nobody's [ex2b] taxed on it. [ex3] But it still [ex3b] raises the basis of each owner's stock.

## Costs that nobody deducts (never)

```screen
# This penalty __@ti1=yellow is not deducted__
[left 38]
image too-late 1:1 w=460
[right]
big @n1 A $1,000 penalty, for // __@n1b paying payroll taxes late__
list plain
- @n2 It is not __@n2b=yellow in the total__
- @n3 It is listed as // __@n3b* a nondeductible expense__
- @n4 And it __@n4b* lowers basis__
--- @n5
# Half of a meal __@ti3=yellow is not deducted__, either
[left 38]
image cafe 1:1 w=460
[right]
big @m1 $600 for lunch __@m1b with customers__
list plain
- @m2 __@m2b $300__ goes into the total
- @m3 And $300 is // __@m3b=yellow a nondeductible expense__
--- @cas
# And cash to the owners __@ti2=yellow* is not a cost__
[left 38]
image check 1:1 w=460
[right]
table Paid out in 2027 | To Helen | To Ivan
- @c1 Distributions | ((@c1b $60,000)) | ((@c1c $40,000))
text @c2 They come __@c2b out of the profit__, // so they cannot __@c2c=yellow make it smaller__
```

There are also costs that nobody can deduct. [n1] Salmon [n1b] paid its payroll taxes late, and got a $1,000 penalty. [n2] A penalty like that [ti1] isn't deducted, so it's not [n2b] in the total. [n3] It's listed as [n3b] a nondeductible expense, [n4] because the money's gone, and that [n4b] lowers each owner's basis. [n5] And half of a business meal [ti3] isn't deducted, either. [m1] Say that a lunch [m1b] with customers was $600. [m2] Then [m2b] $300 is in the total, with the other costs, [m3] and $300 is [m3b] a nondeductible expense. [cas] And then there's the cash that the owners took out: [c1] [c1b] $60,000 for Helen, and [c1c] $40,000 for Ivan. That [ti2] isn't a cost of the business. [c2] It comes [c2b] out of the profit, so it can't [c2c] make the profit smaller.

## Each owner's share (split)

```screen
# Helen gets __@ti1 two forms__
[left 34]
doc Form W-2 ;; As an employee
- (hl@w1) @w1 Wages | $80,000
[right]
doc Schedule K-1 ;; As the owner of 60%
- (hl@k1) @k1 Ordinary business income | $144,000
- (hl@k2) @k2 Section 1231 gain | 18,000
- (hl@k3) @k3 Dividends | 3,000
- (hl@k4) @k4 Foreign tax | 450
--- @sel
# What if Ivan __@ti2 sells in October__?
[left 38]
image josie 1:1 w=500 | @jo Josie
[right]
big @buy Josie __@buy2 buys all of his shares__
list plain
- @day Ivan has them for __@day2 292 days__
- @dy2 And Josie, for the last __@dy3 73 days__
--- @cal
# Then it goes __@ti3* day by day__
timeline pad=0 0..365
- @cal year gray 0..365 2027
- @s1 span green 0..292 __@s1b Ivan__: 292 days
- @s2 span gray 292..365 __@s2b Josie__: 73
table 40% of $240,000 is $96,000 | Days | Share
- @t1 Ivan | 292 ÷ 365 | ((@t1b $76,800))
- @t2 Josie | 73 ÷ 365 | ((@t2b $19,200))
--- @dec
# It does not matter __@ti4 when the money came in__
[left 38]
image calendar 1:1 w=460
[right]
big @bus December is __@bus2 the busiest month__
list plain
- @evn But each day gets // __@evn2* the same amount__
- @oth Every other line // __@oth2 splits the same way__
```

Next, each owner's share. It goes by the stock, so Helen gets 60% of every line. [ti1] She gets two forms. [w1] As an employee, a W-2 for her pay. [k1] And as an owner, a K-1. It has 60% of the ordinary income, [k2] 60% of the gain on the lot, [k3] and 60% of the dividend [k4] and the foreign tax, each on its own line. The other lines work the same way. [sel] But what if [ti2] Ivan sells in October? [buy] Say that [jo] Josie [buy2] buys all of his shares. [day] He's had them for [day2] 292 days, [dy2] and she has them for the last [dy3] 73. [cal] Then his 40% is split [ti3] day by day. [s1] [s1b] Ivan has four fifths of the year, [s2] and [s2b] Josie has one fifth. 40% of the ordinary income is $96,000. [t1] So Ivan's K-1 has [t1b] $76,800, [t2] and Josie's has [t2b] $19,200. [dec] And going by the day, it doesn't matter [ti4] when the money came in. [bus] Salmon sells the most snow globes [bus2] in December, after Josie bought in. [evn] But each day of the year gets [evn2] the same amount. [oth] And every other line on the return [oth2] is split the same way.

## When the corporation pays (tax)

```screen
# An S corporation __@ti1 usually pays no income tax__
[left 38]
image print-shop 1:1 w=500
[right]
big @ho Den Corp., a printer, // __@ho1=yellow* was a C corporation__
list plain
- @ho2 It became an S corporation // on __@ho3 January 1, 2025__
- @ho4 That day, its land was worth // __@ho5 more than it cost__
--- @big
# The old gain __@ti2 is still taxed__
stack max=130000 Land sold in 2028 for $130,000
- @b1 gray 60000 $60,000 ;; What it cost
- @b2 dark 40000 __@b2b=yellow* $40,000__ ;; Before 2025
- @b3 green 30000 __@b3b $30,000__ ;; Since then
list plain
- @b4 __@b4b=yellow* Built-in gains tax__: // 21% of the $40,000, or __@b4c $8,400__
- @b5 It stops after __@b5b* five years__
--- @pas
# And one more, for __@ti3 passive income__
[left 38]
image rental 1:1 w=460
[right]
big @pa Tax on __@pa2=yellow excess // net passive income__
list plain
- @pb Only while it still has // __@pb2 earnings and profits__ // from its C corporation years
- @pc And only when __@pc2=yellow more than 25%__ // of gross receipts are passive
- @sal Salmon Inc. never was one, // so it __@sal2* pays neither tax__
```

The corporation itself [ti1] usually pays no federal income tax. But two taxes can still reach a company that used to be a C corporation. [ho] Take Den, a printing company that [ho1] was a C corporation for years. [ho2] It turned into an S corporation on [ho3] January 1, 2025, [ho4] and that day, its land was already worth [ho5] more than it cost. [big] In 2028, it sells the land for $130,000. [b1] The land cost $60,000. [b2] It was worth [b2b] $40,000 more than that when Den changed, and [ti2] that old gain is still taxed. [b4] Den pays [b4b] the built-in gains tax on it, at 21%, and that's [b4c] $8,400. [b3] The last [b3b] $30,000 came later, so this tax leaves it alone. [b5] And after [b5b] five years as an S corporation, this tax is gone. [pas] The other one is for [ti3] passive income. [pa] It's a tax on [pa2] excess net passive income, [pb] and it's only for a company that still has [pb2] earnings and profits from its years as a C corporation, [pc] in a year when [pc2] more than 25% of its gross receipts are passive. [sal] Salmon never was one, so it [sal2] pays neither tax.

## Three mistakes in a draft (draft)

```screen
# Three lines __@ti1=yellow do not belong__
[left 64]
doc Draft of page 1 ;; Salmon Inc., 2027
- @e1 Sales | $750,000
- @e1+0.3 Costs, __@e2c with Helen's pay__ | (510,000)
- @e1+0.6 __@e3b=yellow Loss on shares__ | (8,000)
- @e1+0.9 __@e4b=yellow Penalty__ | (1,000)
- @e1+1.2 __@e5b=yellow Salary: cash paid to Helen__ | ((@e5c (60,000)))
- (total) @e6 Ordinary business income | ((@e6b=black $171,000))
[right]
image marked-return 1:1 w=360
text @sh It should be // __@sh2* $240,000__
--- @fx
# Each one has __@ti3 a place to go__
cards h=250
- @f3 ![share-drop] The loss ;; __@f3b* A line of its own__
- @f4 ![bills] The penalty ;; __@f4b=yellow* Not deducted__
- @f5 ![wallet] The "salary" ;; __@f5b* A distribution__
--- @fin
# Put them back, and __@ti2 it is $240,000__
columns h=380 $
- @x1 gray The draft | ((@x1b=black 171000))
- @x2 green Corrected | ((@x2b 240000))
text @x3 8,000 + 1,000 + 60,000 = __@x3b $69,000__ too low
```

Last, let's review somebody's draft. [e1] The ordinary income in it is [e6] [e6b] $171,000, and we know that [sh] it should be [sh2] $240,000. That's because three of its lines [ti1] don't belong there. The first is [e3b] the loss on the shares. The second is [e4b] the penalty. And the third is easy to miss. It looks like [e5b] a second salary for Helen, but [e2c] her real pay is already in the costs. This is [e5c] the $60,000 of cash that she took out. [fx] So where does [ti3] each one go? [f3] A capital loss has a limit on each owner's return, so it gets [f3b] a line of its own. [f4] The penalty is [f4b] not deducted. [f5] And that salary was really [f5b] a distribution. [fin] Put all three back, [x1] and [x1b] $171,000 [x2] becomes [x2b] [ti2] $240,000. [x3] So the draft was [x3b] $69,000 too low. Look for those three mistakes in any draft.

## The whole thing on one screen (recap)

```screen
# Where does it __@ti1 go__?
recap
- @r1 :briefcase: The everyday business | __@r1b* One total__
- @r2 :list: It matters whose return it is on | __@r2b* A line of its own__
- @r3 :user: An owner's pay | __@r3b* Wages__, on a W-2
- @r4 :ban: Penalties, half of meals | Listed, but __@r4b=yellow* not deducted__
- @r5 :wallet: Distributions | __@r5b=yellow* Not a cost__
- @r6 :users: Each owner's share | By __@r6b* stock and days__
```

So [ti1] where does it all go? [r1] The everyday business goes into [r1b] one total. [r2] If it matters whose return an item is on, it gets [r2b] a line of its own. [r3] An owner's pay is [r3b] wages, and their share of the profit isn't self-employment income. [r4] Penalties and half of meals are listed, but [r4b] not deducted. [r5] Distributions are [r5b] not a cost at all. [r6] And each owner's share goes by [r6b] the stock that they hold, and the days that they hold it.

## Where to go next (outro)

[links] So for every number, ask if it matters whose return it lands on. [next] In the next video, we'll sort twenty items for an S corporation and for a partnership, and see which few don't match.
