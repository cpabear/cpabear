---
number: 4.4
title: Lower of cost and NRV, // and lower of cost or market
subtitle: Two tests for one question: is it still worth what it cost?
bear: scale
voice: Brendon
spoken: shine
links: Inventory: the chapter, practice questions, and simulations
---

## When goods lose value (hook)

```screen
# Inventory starts __@ti1 at what it cost__
[left 38]
image scale 1:1 w=470
[right]
big @what At year-end, will it still // __@bk bring that money back__?
list plain
- @no If not, __@wd* write it down__
- @ls The loss goes on __@ls2 this year's // income statement__
- @ns Even if __@ns+0.2=yellow nothing was sold__
--- @nv
# NVIDIA made a chip __@ti2 mainly for China__
logo nvidia
[left 38]
image graphics-card 1:1 w=480
[right]
big @nv The __@h20 H20 chip__
list plain
- @apr __@apr2 April 2025__: it now needs // __@lic* an export license__
- @dem __@dem+0.3 Demand for it fell__
small @dem NVIDIA's Form 10-Q for the first quarter // of fiscal 2026
--- @chg
# A __@c45 $4.5 billion__ charge, in __@ti3 two parts__
logo nvidia
stack @chg max=4.5 The H20 chips, quarter ended April 2025
- @held green 1.9 __@c19 $1.9 billion__ ;; It __@hh already had them__
- @ord gray 2.6 __@c26 $2.6 billion__ ;; It had __@oo only ordered them__
small NVIDIA's Form 10-Q for the first quarter of fiscal 2026
```

Inventory goes on the books [ti1] at what it cost. [what] But every year-end, a company has to ask one question. Will these goods still [bk] bring that money back? [no] If they won't, it [wd] writes them down, [ls] and the loss goes on [ls2] this year's income statement, [ns] even though nothing was sold. [nv] NVIDIA made a chip called [h20] the H20, [ti2] mainly for customers in China. [apr] In [apr2] April 2025, the U.S. government said that NVIDIA would need [lic] a license to sell it there, [dem] and demand for it fell. [chg] So that quarter, NVIDIA took [c45] a $4.5 billion charge, [ti3] in two parts. [held] [c19] $1.9 billion was for chips that it [hh] already had. [ord] And [c26] $2.6 billion was for chips that it had only [oo] ordered from its suppliers. [title] In this video, we'll see [which] which test to use, and then how each one works: [nrv basis each] the newer one, with net realizable value, [market line] and the older one, with a ceiling and a floor. Then we'll look at [commit] goods that you've only promised to buy.

## The cost method picks the test (which)

```screen
# __@ti1 The cost method__ picks the test
table How cost is measured | The test it uses
- @t1 __@m1 FIFO, average cost__, // and __@m1b nearly everything else__ | __@a1* Lower of cost and // net realizable value (NRV)__
- @t2 __@m2 LIFO__, and the // __@m2b retail inventory method__ | __@a2* Lower of cost or market__
--- @kro
# One company __@ti2 can need both__
logo kroger
stack max=100 Kroger's inventory, fiscal 2025
- @big gray 91 __@n91 91%, at LIFO__ ;; Lower of __@mk2 cost or market__
- @fif green 9 The rest, at FIFO ;; Lower of __@fn cost and NRV__
text @fu __@fu2 Nearly all of its fuel__ is at FIFO
small Kroger's Form 10-K for fiscal 2025, Note 1
--- @exam
# On the exam, __@ti3 look for the method first__
[left 38]
image answer-sheet 1:1 w=480
[right]
big @w1 "...__@w1+0.2=line uses FIFO__..."
big @w2 "...__@w2+0.2=line uses LIFO__..."
list plain
- @tel It tells you __@tel2 which numbers matter__
- @dis The others are there to __@dis2=yellow distract you__
```

There are two tests, and [ti1] the company's cost method tells you which one to use. [t1] For [m1] FIFO, for average cost, and for [m1b] nearly everything else, it's [a1] the lower of cost and net realizable value, or NRV. [t2] For [m2] LIFO, and for [m2b] the retail inventory method, which starts from price tags, it's an older test, [a2] the lower of cost or market. [kro] One company [ti2] can need both. [big] Kroger, the supermarket chain, keeps about [n91] 91% of its inventory at LIFO, so that part gets [mk2] the older test. [fif] The rest is at FIFO. [fu] That includes [fu2] nearly all of its fuel, [fn] and it gets the newer one. [exam] So on the exam, [ti3] look for the method before you look at a single price. [w1] "Uses FIFO" [w2] or "uses LIFO" [tel] tells you [tel2] which numbers matter, [dis] and which ones are only there [dis2] to distract you.

## What will it really bring in? (nrv)

```screen
# Start with the newer test, and __@ti1 net realizable value__
[left 40]
image speaker-shop 1:1 w=500
[right]
big @cub Cub Co., an electronics shop
list plain
- @ff It uses __@ff+0.3* FIFO__ for most goods
- @sp __@q1 1,000 speakers__, // which cost __@c40 $40 each__
- @new Then a better speaker comes out
- @new2 Cub Co.'s now sell for only __@p36 $36__
--- @calc
# Cub Co. __@ti2 will not keep all $36__
stack max=40 What a speaker cost
- @calc gray 40 $40
stack max=40 What it will bring in
- @n3 green 30 __@n30 $30__ ;; Net realizable value
- @n1 (hatch) 6 __@b2 $2 box__, __@b4 $4 to ship__
text @def The selling price, __@df2* less the costs to finish and sell__
--- @entry
# The lower one is $30, so __@ti3 take off $10__
eq @entry ($40 - $30) | @thou × 1,000 speakers | @ten = ((@ten2 $10,000))
journal December 31, Year 1
- @dr Dr __@l1* Loss on inventory write-down__ | 10,000
- @cr Cr __@l2 Inventory__ | 10,000
--- @stm
# The loss belongs to __@ti4 the year that the value fell__
statement Cub Co. ;; December 31, Year 1 | Before | After
- @bs (label) Balance sheet | |
- @bs > __@iv=arrow Inventory__ | $40,000 | ((@i30 $30,000))
- @is (label) Income statement | |
- @is > __@il=arrow Loss on inventory write-down__ | | (10,000)
text @nso __@nso2=yellow Not the year__ when the speakers are sold
--- @trap
# Watch for __@ti5 two extra numbers__
buckets h=230
- @rc ![price-list] __@rc2 Replacement cost__
- @np ![coins] __@np2 Normal profit__
text @nei With FIFO, __@nei2=yellow* you need neither one__
```

Let's start with the newer test, and [ti1] net realizable value. [cub] Cub Co. is a small electronics shop that uses [ff] FIFO for most of its goods. [sp] At the end of Year 1, it has [q1] 1,000 speakers, which cost [c40] $40 each. [new] Then a competitor brings out a better one, [new2] and now Cub can get only [p36] $36 for its own. [calc] And Cub [ti2] won't keep all of that. [n1] It needs a new box for each one, for [b2] $2, and it pays [b4] $4 to ship it. [n3] That leaves [n30] $30. [def] So net realizable value is the selling price, [df2] less what it costs to finish the goods and sell them. [entry] The speakers cost $40, and they'll bring in $30. Use the lower one, and [ti3] take $10 off each speaker. [thou] For 1,000 of them, [ten] that's [ten2] $10,000. [dr] Debit [l1] a loss, because that money isn't coming back, [cr] and credit [l2] inventory. [stm] Now look at where it lands. [bs] On the balance sheet, [iv] inventory comes down to [i30] $30,000. [is] And on the income statement, there's [il] a $10,000 loss. It belongs to Year 1, [ti4] the year that the value fell, [nso] [nso2] not the year when the speakers are sold. [trap] Questions about this test like to give you [ti5] two extra numbers: [rc] [rc2] the replacement cost, [np] and [np2] the normal profit. [nei] With FIFO, [nei2] you don't need either one.

## Can it go back up? (basis)

```screen
# After a write-down, $30 is __@ti1 the new cost__
chart h=520 x=0..2 y=20..50:10 $ xt="0 Bought, 1 End of Year 1, 2 End of Year 2"
- @k1 line dark 0,48 1,30 2,37 at=0.62,45 dur=1.6 ;; Net realizable value (NRV)
- @k0 line green 0,40 1,40 1,30 2,30 at=1.5,25 dur=1.6 ;; Inventory
- @w30! ring 1,30
- @k2 (ring@n37) dot dark 2,37 at=1.92,40.6 ;; $37
- @low (ring@low+0.6) dot green 2,30 at=1.92,26.6 ;; $30
- @nope! note 1.5,42 ;; No write-up
--- @sell
# The $7 shows up __@ti2 when the speaker is sold__
table One speaker | Year 1 | Year 2 | Year 3
- @y1 What happens | It is __@y1b written down__ | __@y2 Nothing__ | __@y3 Sold__ for $37
- @l10 What Cub Co. reports | ((@l10+0.4 $10 loss)) | $0 | @g7 ((@g7+0.4 $7 profit))
text @t3 It paid $40 and got $37, so it __@t3b* lost $3 in all__
--- @quo
# NVIDIA's note __@ti3 says the same thing__
logo nvidia
text @qt Once inventory is written down,
big @qt+1.8 "it creates __@q1=line a new cost basis__ for the inventory // that is __@q2=line not subsequently written-up__."
small NVIDIA's Form 10-K for fiscal 2026
--- @lat
# Some of the H20 chips __@ti4 were sold later__
logo nvidia
[left 38]
image cargo-plane 1:1 w=500
[right]
big @lat The quarter after the charge
list plain
- @out About __@s650 $650 million__ of them // went __@out2 outside China__
- @rel __@r180 $180 million__ came // back into profit
- @bec They __@bec2* were sold__, not written up
small NVIDIA's results for the second quarter // of fiscal 2026
--- @int
# One exception: __@ti5 the same fiscal year__
timeline pad=0 0..15
- @int year green 0..12 Year 1
- @clo year gray 12..15 Year 2
- @w1 3 w=360 __@w1b March 31__ ;; Written down
- @w2 9 w=360 __@w2b September 30__ ;; The price is back: // take the loss back
- @clo 12 ^ w=400 __@clo2=yellow December 31__ ;; After this, it is too late
```

Now keep those speakers for another year. [k0] They came onto the books at $40, and went down to [w30] $30. That $30 is [ti1] their new cost. [k1] In Year 2, a store chain wants them, and the price goes back up. [k2] By the end of the year, NRV is [n37] $37. Can Cub add back the $7? [nope] No. It compares $37 with the new cost, $30, [low] and the lower one is still $30. [sell] The $7 shows up [ti2] when the speaker is sold. [y1] Say it's [y1b] written down in Year 1, [y2] nothing happens in Year 2, and in Year 3, [y3] it's sold, and brings in $37. [t3] Cub paid $40 for it, so it [t3b] lost $3 in all. [l10] Year 1 took a $10 loss, [g7] and Year 3 gets a $7 profit. [quo] NVIDIA's own note [ti3] says the same thing. [qt] Once inventory is written down, quote, "it creates [q1] a new cost basis for the inventory that is [q2] not subsequently written-up." [lat] In the quarter after that charge, some of those H20 chips [ti4] were sold after all. [out] About [s650] $650 million of them went to a customer [out2] outside China, [rel] and that brought [r180] $180 million back into profit, [bec] because the chips [bec2] were sold. [int] There's one small exception, for [ti5] the same fiscal year. [w1] If goods are written down in [w1b] a quarterly report, [w2] and the price comes back [w2b] later that year, the loss can be taken back, too. [clo] After [clo2] year-end, it can't.

## One product at a time (each)

```screen
# Cub Co. tests __@ti1 each product separately__
table | Cost | NRV | The lower one
- @p1 :speaker: __@pn1 Speakers__ | $40,000 | ((@v1=black $30,000)) | @q1 ((@z1 $30,000))
- @p2 :camera: __@pn2 Cameras__ | 25,000 | ((@v2=black 45,000)) | @q2 ((@z2 25,000))
- @q3 (total) Inventory | | | ((@z3 $55,000))
--- @tot
# The totals __@ti2=yellow hide the loss__
stack max=75000 Total cost
- @s1 gray 65000 __@s1b $65,000__
stack max=75000 Total NRV
- @s2 gray 65000 __@s2b $75,000__
- @s3 green 10000
text @why The cameras' __@hap future profit__ __@cov=yellow* cannot cover__ the speakers' loss
--- @lev
# A company __@lv1 can choose the level__
table Test lower of cost and NRV | Cub Co.'s inventory
- @la __@la+0.2 Product by product__ | ((@lb $55,000))
- @lc __@lc+0.2 On the total__ | ((@ld=black $65,000))
text @le It uses __@le2* the same level__ every year
```

Go back to the end of Year 1. Cub also sells cameras, and it tests [ti1] each product separately. [p1] [pn1] The speakers cost $40,000, and their NRV is [v1] $30,000, [q1] so use [z1] $30,000. [p2] [pn2] The cameras cost $25,000, and their NRV is [v2] $45,000. [q2] Those stay at cost, [z2] $25,000. [q3] So inventory is [z3] $55,000. [tot] Now watch what happens if you compare [ti2] only the totals. [s1] The cost is [s1b] $65,000. [s2] NRV is [s2b] $75,000, [s3] which is more, so everything looks fine. [why] But the cameras' profit [hap] hasn't happened yet. When you test each product, it [cov] can't cover the loss on the speakers. [pause 0.8] [lev] A company [lv1] can choose the level. [la] Testing product by product always gives the lowest inventory. For Cub, that's [lb] $55,000. [lc] The rules also let a company test each category of goods, or the total, and the total here is [ld] $65,000. [le] Whatever it picks, it has to use [le2] the same level every year.

## A ceiling and a floor (market)

```screen
# The older test starts with __@ti1 replacement cost__
[left 40]
image van 1:1 w=500
[right]
big @mkt Lower of cost or __@mk market__
list plain
- @old __@old+0.3 For LIFO, and the retail method__
- @rep What you would pay __@rep2* to buy // the same goods today__
- @sup If your supplier charges less now, // your goods may be __@sup2 worth less, too__
- @lim But __@lim2=yellow there are limits__
--- @bal
# Replacement cost can move only __@ti2 so far__
[left 42]
image balloon-room 1:1 w=540
[right]
list plain
- @cei The __@cei2* ceiling__ // NRV
- @flo The __@flo2* floor__ // NRV, __@flo3 less a normal profit__
--- @hp
# Cub Co. uses LIFO for __@ti3 its headphones__
[left 40]
image headphones 1:1 w=500
[right]
table It cost __@c100 $100__ | One pair
- @p130 Selling price | ((@s130 $130))
- @m1 Cost to sell | __@m10 (10)__
- @m1c (total) NRV: the ceiling | ((@m120 120))
- @m2 Normal profit | __@m30 (30)__
- @m3 (double) The floor | ((@m90 $90))
--- @whyc
# __@ti4 Why two limits__?
buckets h=200
- @c1 ![report] Above the ceiling
  - @c1 The balance sheet shows more // than the goods __@c2=yellow can bring in__
- @f1 ![register] Below the floor
  - @f1 Too big a loss __@f2=yellow this year__
  - @f3 And too big a profit __@f4=yellow next year__
```

Now the older test, [old] for LIFO and the retail method. [mkt] It compares cost with something called [mk] market. Market starts out as [ti1] replacement cost, [rep] which is what you'd pay [rep2] to buy the same goods today. [sup] If your supplier charges less now, your goods may be [sup2] worth less, too. [lim] But [lim2] there are limits. [bal] Think of a balloon in a room. It can move, but only [ti2] so far. [cei] The [cei2] ceiling is NRV. [flo] And [flo2] the floor is NRV, [flo3] less a normal profit. [hp] Cub uses LIFO for [ti3] its headphones. A pair cost [c100] $100, [p130] and sells for [s130] $130. [m1] Take off [m10] $10 to sell them, [m1c] and net realizable value is [m120] $120. That's the ceiling. [m2] Take off [m30] a normal profit of $30, too, [m3] and you get [m90] $90. That's the floor. [whyc] [ti4] Why two limits? [c1] If market were above the ceiling, you'd show the goods at more than [c2] they can bring in. [f1] And if it went below the floor, you'd take too big a loss [f2] this year, [f3] and then show too big a profit [f4] next year.

## Where does market stop? (line)

```screen
# At $125 or $105, __@ti1 cost is lower__
svg h=500
<text class="ax" x="0" y="36">Replacement</text><text class="ax" x="0" y="80">cost</text>
<g data-at="zone"><text class="ax" x="560" y="36" text-anchor="middle">Floor</text><text x="560" y="84" text-anchor="middle" hl="z90">$90</text><text class="ax" x="980" y="36" text-anchor="middle">Ceiling</text><text x="980" y="84" text-anchor="middle" hl="z120">$120</text></g>
<text class="ax" x="1310" y="36" text-anchor="end">Market</text><text class="ax" x="1580" y="36" text-anchor="end">Cub Co.</text><text class="ax" x="1580" y="80" text-anchor="end">reports</text>
<path d="M560 116V480M980 116V480" fill="none" style="stroke:var(--quiet)" stroke-width="2" />
<g data-at="cst"><text class="ax" x="700" y="36" text-anchor="middle">Cost</text><text x="700" y="84" text-anchor="middle">$100</text></g><g data-at="cst" data-fx="fade"><path d="M700 116V480" fill="none" style="stroke:var(--text)" stroke-width="5" /></g>
<g data-at="c1"><text x="0" y="235" ring="r1">$125</text></g><g data-at="c1" data-fx="fade"><path d="M420 220H1120" fill="none" style="stroke:var(--line)" stroke-width="4" /><circle cx="1050" cy="220" r="15" style="fill:var(--text)" /></g>
<g data-at="c1m!"><path d="M1032 220H980" fill="none" style="stroke:var(--green)" stroke-width="8" /><circle cx="980" cy="220" r="17" style="fill:var(--green)" /></g><g data-at="c1m!"><text x="1310" y="235" text-anchor="end" ring="k1">$120</text></g><g data-at="c1r!"><text x="1580" y="235" text-anchor="end" ring="x1">$100</text></g>
<g data-at="c2"><text x="0" y="395" ring="r2">$105</text></g><g data-at="c2" data-fx="fade"><path d="M420 380H1120" fill="none" style="stroke:var(--line)" stroke-width="4" /><circle cx="770" cy="380" r="15" style="fill:var(--text)" /></g>
<g data-at="c2m!"><circle cx="770" cy="380" r="17" style="fill:var(--green)" /></g><g data-at="c2m!"><text x="1310" y="395" text-anchor="end" ring="k2">$105</text></g><g data-at="c2r!"><text x="1580" y="395" text-anchor="end" ring="x2">$100</text></g>
--- @c3
# At $95 or $85, __@ti2 market is lower__
svg h=500
<text class="ax" x="0" y="36">Replacement</text><text class="ax" x="0" y="80">cost</text>
<text class="ax" x="560" y="36" text-anchor="middle">Floor</text><text x="560" y="84" text-anchor="middle">$90</text><text class="ax" x="980" y="36" text-anchor="middle">Ceiling</text><text x="980" y="84" text-anchor="middle">$120</text>
<text class="ax" x="1310" y="36" text-anchor="end">Market</text><text class="ax" x="1580" y="36" text-anchor="end">Cub Co.</text><text class="ax" x="1580" y="80" text-anchor="end">reports</text>
<path d="M560 116V480M980 116V480" fill="none" style="stroke:var(--quiet)" stroke-width="2" />
<g><text class="ax" x="700" y="36" text-anchor="middle">Cost</text><text x="700" y="84" text-anchor="middle">$100</text></g><g><path d="M700 116V480" fill="none" style="stroke:var(--text)" stroke-width="5" /></g>
<g data-at="c3"><text x="0" y="235" ring="r3">$95</text></g><g data-at="c3" data-fx="fade"><path d="M420 220H1120" fill="none" style="stroke:var(--line)" stroke-width="4" /><circle cx="630" cy="220" r="15" style="fill:var(--text)" /></g>
<g data-at="c3m!"><circle cx="630" cy="220" r="17" style="fill:var(--green)" /></g><g data-at="c3m!"><text x="1310" y="235" text-anchor="end" ring="k3">$95</text></g><g data-at="c3r!"><text x="1580" y="235" text-anchor="end" ring="x3">$95</text></g>
<g data-at="c4"><text x="0" y="395" ring="r4">$85</text></g><g data-at="c4" data-fx="fade"><path d="M420 380H1120" fill="none" style="stroke:var(--line)" stroke-width="4" /><circle cx="490" cy="380" r="15" style="fill:var(--text)" /></g>
<g data-at="c4m!"><path d="M508 380H560" fill="none" style="stroke:var(--green)" stroke-width="8" /><circle cx="560" cy="380" r="17" style="fill:var(--green)" /></g><g data-at="c4m!"><text x="1310" y="395" text-anchor="end" ring="k4">$90</text></g><g data-at="c4r!"><text x="1580" y="395" text-anchor="end" ring="x4">$90</text></g>
--- @mid
# Market is always __@ti3 the middle one__
cards h=200
- @a1 :truck: ((@a1+0.2=black $85)) ;; Replacement cost
- @a2 :panel-bottom: ((@md $90)) ;; The floor
- @a3 :panel-top: ((@a3+0.2=black $120)) ;; The ceiling
text @then __@then2* Then compare it__ with the $100 cost
--- @both
# The same headphones, and __@ti4 two answers__
table If Cub Co. uses | Cost | Compare it with | Report
- @fi __@fi1 FIFO__ | $100 | NRV, __@fi2 $120__ | @fi3 ((@fi3+0.3=black $100))
- @li __@li1 LIFO__ | $100 | Market, __@li2 $90__ | @li3 ((@li3+0.3 $90))
text @lis With LIFO, there is __@lis2* a $10 loss__
```

Now see what happens as replacement cost moves. [zone] The limits stay at [z90] $90 and [z120] $120, [cst] and the cost is $100. [c1] Say that replacement cost is [r1] $125. That's above the ceiling, [c1m] so market stops at [k1] $120. [c1r] [ti1] Cost is lower, so Cub reports [x1] $100. [c2] At [r2] $105, it's between the limits, [c2m] so market is [k2] $105. [c2r] Cost is still lower, so it's [x2] $100 again. [c3] At [r3] $95, it's between them, too, [c3m] so market is [k3] $95. [c3r] This time, [ti2] market is lower, so report [x3] $95. [c4] And the real number, for Cub, is [r4] $85. That's below the floor, [c4m] so market comes up to [k4] $90, [c4r] and Cub reports [x4] $90. [mid] Here's a shortcut. Put the three numbers in order, [a1] $85, [a2] $90, [a3] and $120. Market is always [ti3] the one in the middle, [md] $90. [then] [then2] Then compare it with cost. [both] And here's why the cost method matters so much. [fi] With [fi1] FIFO, you'd compare $100 with NRV, [fi2] $120, [fi3] and there's no write-down. [li] With [li1] LIFO, you compare it with market, [li2] $90, [li3] and there's [lis] a [lis2] $10 loss. They're [ti4] the same headphones, on the same day.

## Goods you promised to buy (commit)

```screen
# Remember __@ti1 NVIDIA's other $2.6 billion__?
logo nvidia
[left 40]
image packages 1:1 w=460
[right]
big @was Chips that it had __@was2 only ordered__
list plain
- @frm A company can __@frm2* promise to buy__ goods // at a fixed price, with no way out
- @drop If the price drops, it __@drop2=yellow has a loss__, // even before the goods arrive
--- @cub
# Cub Co. __@ti2 has to pay $8,000 too much__
stack @c50 max=50000 Its contract, for phone chargers
- @c50 gray 50000 __@c51 $50,000__
stack max=50000 What they are worth on December 31
- @c42 gray 42000 __@c43 $42,000__
- @c8 green 8000 __@c8b* $8,000__ ;; The loss
--- @dr
# The loss goes __@yr1 in Year 1__
journal December 31, Year 1
- @dr Dr __@dl Estimated loss on purchase commitment__ | 8,000
- @cr Cr __@cl* Estimated liability on purchase commitment__ | 8,000
text @chr __@chr2=yellow No chargers__ yet
--- @arr
# In Year 2, __@ti3 the chargers arrive__
journal February 10, Year 2
- @d1 Dr __@d1b Inventory__ | ((@i42 42,000))
- @d2 Dr __@d2b Estimated liability on purchase commitment__ | 8,000
- @d3 Cr __@d3b Cash__ | 50,000
text @nos There is __@nos2* no second loss__
--- @two
# Two facts that __@ti4 change the answer__
buckets h=230
- @sold ![handshake] Cub Co. has __@firm* already sold__ // the chargers
  - @cov A firm contract covers its costs
  - @nol __@nol2=yellow No loss__ to record
- @feb ![calendar] The price __@feb2* drops again__ // in January
  - @nxt That part is __@nxt2 a Year 2 loss__
  - @yr Measure at __@yr2 December 31__
```

[ti1] Remember NVIDIA's other $2.6 billion? [was] That was for chips that it had [was2] only ordered. [frm] A company can [frm2] promise to buy goods at a fixed price, with no way out. [drop] If the market price drops, it [drop2] has a loss right then, before the goods arrive. [cub] Say that Cub has a contract like that for phone chargers. [c50] It has to pay [c51] $50,000. [c42] But on December 31, the market price is down to [c43] $42,000, [c8] so Cub [ti2] has to pay [c8b] $8,000 too much. [dr] The loss goes [yr1] in Year 1. Debit [dl] an estimated loss, [cr] and credit [cl] an estimated liability, [chr] even though [chr2] no chargers have arrived. [arr] In February, [ti3] the chargers arrive. [d1] [d1b] Inventory goes on the books at the lower number, [i42] $42,000. [d2] [d2b] The liability goes away, [d3] and Cub pays the full $50,000 [d3b] in cash. [nos] There's [nos2] no second loss. [two] Two facts can [ti4] change the answer. [sold] What if Cub has [firm] already sold the chargers, [cov] under a firm contract that covers its costs? [nol] Then there's [nol2] no loss to record. [feb] And what if the price [feb2] drops again in January? [nxt] That part is [nxt2] a Year 2 loss. [yr] You measure at [yr2] year-end.

## The whole thing on one screen (recap)

```screen
# Which test, and which number?
recap
- @r1 :arrow-down-to-line: FIFO, average cost, most others | __@r1b* Lower of cost and NRV__
- @r2 :layers: LIFO, and the retail method | __@r2b* Lower of cost or market__
- @r3 :hand-coins: NRV | Selling price, // __@r3b* less costs to finish and sell__
- @r4 :move-vertical: Market | __@r4b* The middle one__ of three
- @r5 :lock: After a write-down | __@r5b* A new cost__
- @r6 :file-signature: A firm promise to buy | Take the loss // __@r6b* when the price drops__
```

Here it is on one screen. [r1] For FIFO, average cost, and most other methods, use [r1b] the lower of cost and NRV. [r2] For LIFO and the retail method, use [r2b] the lower of cost or market. [r3] NRV is the selling price, [r3b] less the costs to finish and sell. [r4] Market is [r4b] the middle one of replacement cost, the ceiling, and the floor. [r5] After a write-down, the goods have [r5b] a new cost, and annual statements don't write it back up. [r6] And if you've made a firm promise to buy, take the loss [r6b] when the price drops.

## Where to go next (outro)

[links] So whenever a price falls, ask how the company measures cost, and then what the goods can still bring in. [next] In the next video, we'll figure out how much inventory a company has when nobody can count it. [date] Thanks for studying with us.
