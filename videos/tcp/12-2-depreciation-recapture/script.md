---
number: 12.2
title: Depreciation recapture: // one asset, two prices
subtitle: Which part of the gain is ordinary income
bear: calculator
spoken: shine
---

## An oven for sale (hook)

```screen
# __@ti1* Depreciation recapture__
[left 42]
image depreciation-comes-back 1:1 w=500
[right]
list plain
- @op1 You deducted depreciation, // and now you __@op1b sell at a gain__
- @op2 The law may want __@op2b some of it back__
- @op3 That part of the gain is __@op3b* ordinary income__
--- @ma
# Malik is selling __@ti2 one of his ovens__
[left 42]
image baking 1:1 w=500
[right]
table The oven | Amount
- @c What he paid | ((@c1=black $100,000))
- @d Depreciation taken | ((@d1=black (60,000)))
- (total) @b His basis today | ((@b1* $40,000))
--- @buy
# __@ti3 The price__ changes the kind of gain
[left 36]
image oven 1:1 w=420
[right]
table If he sells it for | His gain is
- @lo ((@lo1=black $70,000)) | @lo2 __@lo3* All ordinary income__
- @hi ((@hi1=black $120,000)) | @hi2 __@hi3* Only partly ordinary__
```

[ti1] When you sell something that you've depreciated, the tax law looks at what you deducted. [op1] If you have [op1b] a gain, [op2] it may want [op2b] some of those deductions back. [op3] So part of your gain turns into [op3b] ordinary income. That's called depreciation recapture. [pause 0.8] [ma] Malik has a bakery, and he's selling [ti2] one of the ovens. [c] He bought it for [c1] $100,000. [d] Over the years, he's deducted [d1] $60,000 of depreciation, [b] so his basis is down to [b1] $40,000. [buy] Now he has a buyer. [lo] If he sells it for [lo1] $70,000, [lo2] he has a gain, and every dollar of it is [lo3] ordinary income. [hi] But if he sells it for [hi1] $120,000, [hi2] part of the gain [hi3] can be taxed at a lower rate. It's the same oven, so how does [ti3] the price change the kind of gain he has? [title] In this video, we'll draw [line] one line, from his basis up to the price, and mark what he paid for it. Once you can see where [prices] the price lands on that line, you know the answer. [pause 0.8] After that, we'll see [loss] a sale at a loss, [all] what else the rule covers, and [gift] what happens if he gives the oven away. Then we'll sell [building] a building and [corp] a corporation.

## The price line (line)

```screen
# Depreciation moved him __@ti1 down the line__
svg h=570
<path d="M520 40V545" stroke="var(--text)" stroke-width="4" />
<text data-at="lw" class="ax" x="560" y="540" hl="lw1">Low prices at the bottom</text>
<g data-at="c"><path d="M500 200H540" stroke="var(--text)" stroke-width="4" /><text x="470" y="198" text-anchor="end" font-weight="500" hl="c1">$100,000</text><text class="ax" x="470" y="242" text-anchor="end">Cost</text></g>
<g data-at="b"><path d="M500 500H540" stroke="var(--text)" stroke-width="4" /><text x="470" y="498" text-anchor="end" font-weight="500" hl="b1">$40,000</text><text class="ax" x="470" y="542" text-anchor="end">Basis</text></g>
<column x="560" y="200" width="230" height="300" class="gray" data-at="d" />
<g data-at="d+0.4"><text x="824" y="342" font-weight="500" hl="d1">$60,000 of depreciation</text></g>
--- @th
# What did __@ti2 those deductions__ do for him?
[left 42]
image pump-wears-out 1:1 w=500
[right]
list plain
- @low They __@low1 lowered his ordinary income__
- @wr The oven was supposed to be __@wr1 wearing out__
- @nt But it __@nt1=yellow didn't lose that much__
- @bk So the law wants __@bk1* some of it back__
--- @ab
# __@ti3 Above the cost__ is different
svg h=570
<path d="M520 40V545" stroke="var(--text)" stroke-width="4" />
<path d="M500 200H540" stroke="var(--text)" stroke-width="4" /><text x="470" y="198" text-anchor="end" font-weight="500">$100,000</text><text class="ax" x="470" y="242" text-anchor="end">Cost</text>
<path d="M500 500H540" stroke="var(--text)" stroke-width="4" /><text x="470" y="498" text-anchor="end" font-weight="500">$40,000</text><text class="ax" x="470" y="542" text-anchor="end">Basis</text>
<column x="560" y="200" width="230" height="300" class="gray" />
<text x="824" y="352" class="ax">He deducted this part</text>
<column x="560" y="60" width="230" height="134" class="green" data-at="ab1" />
<g data-at="ab1"><text x="824" y="112" font-weight="500" hl="ab2">He never deducted this part</text></g>
<text data-at="ab3" class="ax" x="824" y="164" hl="ab4">It is real growth in value</text>
```

Here's the line. It's just prices, with [lw] [lw1] the low ones at the bottom. [c] Malik started here, at [c1] the $100,000 that he paid. [d] Then every year he took [d1] some depreciation, and every dollar of it moved him [ti1] down, [b] until his basis got to [b1] $40,000. [th] Now think about what [ti2] those deductions did for him. [low] They [low1] lowered his ordinary income. [wr] The tax law gave him that, because the oven was supposed to be [wr1] wearing out. [nt] So if it turns out that the oven [nt1] didn't lose that much, [bk] the law wants [bk1] some of it back. That's all recapture is. [ab] Anything [ti3] above the cost is different. [ab1] He [ab2] never deducted that part. [ab3] The oven really did [ab4] go up in value.

## Two prices (prices)

```screen
# Sold for __@ti1 $70,000__: below the cost
svg h=570
<path d="M520 40V545" stroke="var(--text)" stroke-width="4" />
<path d="M500 200H540" stroke="var(--text)" stroke-width="4" /><text x="470" y="198" text-anchor="end" font-weight="500">$100,000</text><text class="ax" x="470" y="242" text-anchor="end">Cost</text>
<path d="M500 500H540" stroke="var(--text)" stroke-width="4" /><text x="470" y="498" text-anchor="end" font-weight="500">$40,000</text><text class="ax" x="470" y="542" text-anchor="end">Basis</text>
<g data-at="lo"><path d="M500 350H540" stroke="var(--text)" stroke-width="4" /><text x="470" y="348" text-anchor="end" font-weight="500">$70,000</text><text class="ax" x="470" y="392" text-anchor="end">Price</text></g>
<column x="560" y="350" width="230" height="150" class="green" data-at="lg0" />
<g data-at="lg0"><text x="824" y="426" font-weight="500" ring="lg1">$30,000</text></g>
<text data-at="lg" class="ax" x="824" y="300" hl="lg2">All of it is below the cost</text>
<text data-at="lo2" class="ax" x="824" y="480" hl="lo3">Ordinary income</text>
--- @hi
# Sold for __@ti2 $120,000__: above the cost
svg h=570
<path d="M520 40V545" stroke="var(--text)" stroke-width="4" />
<g data-at="hi"><path d="M500 100H540" stroke="var(--text)" stroke-width="4" /><text x="470" y="98" text-anchor="end" font-weight="500">$120,000</text><text class="ax" x="470" y="142" text-anchor="end">Price</text></g>
<path d="M500 200H540" stroke="var(--text)" stroke-width="4" /><text x="470" y="198" text-anchor="end" font-weight="500">$100,000</text><text class="ax" x="470" y="242" text-anchor="end">Cost</text>
<path d="M500 500H540" stroke="var(--text)" stroke-width="4" /><text x="470" y="498" text-anchor="end" font-weight="500">$40,000</text><text class="ax" x="470" y="542" text-anchor="end">Basis</text>
<path data-at="hg" d="M1205 100H1225V500H1205" fill="none" stroke="var(--quiet)" stroke-width="4" /><text data-at="hg" x="1265" y="290" font-weight="500" ring="hg1">$80,000</text><text data-at="hg" class="ax" x="1265" y="344">The whole gain</text>
<column x="560" y="200" width="230" height="300" class="green" data-at="h1" />
<g data-at="h1"><text x="824" y="341" font-weight="500" ring="h1b">$60,000</text></g><text data-at="h1c" class="ax" x="824" y="395" hl="h1d">Ordinary income</text>
<column x="560" y="100" width="230" height="94" class="gray" data-at="h2" />
<g data-at="h2"><text x="824" y="132" font-weight="500" ring="h2b">$20,000</text></g><text data-at="h2c" class="ax" x="824" y="186" hl="h2d">Section 1231 gain</text>
<text data-at="net" class="ax" x="824" y="240" hl="net1">Can get long-term rates</text>
--- @small
# The ordinary part is __@ti3 the smaller of two numbers__
table | Sold for $70,000 | Sold for $120,000
- @g The gain | @ga $30,000 | @ga $80,000
- @dp All the depreciation | @dpa 60,000 | @dpa 60,000
- (total) @o Ordinary income | @o1 ((@o1b=black $30,000)) | @o2 ((@o2b* $60,000))
text @loss Sold for less than $40,000: __@loss2=yellow* a loss, and no recapture__
```

Now let's sell it. [lo] The first price is [ti1] $70,000. [lg0] That's [lg1] $30,000 above his basis, so that's his gain. And where is it on the line? [lg] All of it is [lg2] below the cost. It's just money that he'd already deducted. [lo2] So the whole $30,000 is [lo3] ordinary income. [hi] Now try the second price, [ti2] $120,000. [hg] The gain is [hg1] $80,000 this time. [h1] The part that gets him back up to his cost is [h1b] $60,000, [h1c] and that's [h1d] ordinary. [h2] The other [h2b] $20,000 is above the cost, [h2c] so that's [h2d] {Section 1231|Section twelve thirty-one} gain. [net] It goes into the netting from the last video, and it can [net1] end up with long-term rates. [small] You don't have to draw this every time. Just put [ti3] two numbers side by side. [g] One is the gain, [ga] [dp] and the other is all the depreciation [dpa] that he took. [o] The smaller one is the ordinary income. [o1] At $70,000, [o1b] the gain is smaller. [o2] At $120,000, [o2b] the depreciation is. [loss] And if he sold it for less than $40,000, he'd have [loss2] a loss, and no recapture at all.

## Sold at a loss (loss)

```screen
# What if nobody pays __@ti1 more than $28,000__?
[left 42]
image selling-off-the-shop 1:1 w=500
[right]
table The oven, sold at a loss | Amount
- @l1 The price | ((@l1b=black $28,000))
- @l2 His basis | ((@l2b=black (40,000)))
- (total) @l3 His loss | ((@l3b* ($12,000)))
--- @only
# Recapture __@ti2 only works on a gain__
list plain
- @n1 It can't __@n1b=yellow create a loss__
- @n2 It can't make a loss __@n2b=yellow bigger__
- @n3 So all $12,000 is __@n3b* a Section 1231 loss__
- @n4 It goes into __@n4b the year's net__, with his other sales
```

Let's do that one, too. Say that nobody will pay [ti1] more than $28,000. [l1] He takes [l1b] the $28,000, [l2] his basis is [l2b] $40,000, [l3] and he loses [l3b] $12,000. [only] Recapture [ti2] only works on a gain. [n1] It never [n1b] creates a loss, [n2] and it never makes one [n2b] bigger. [n3] So the whole $12,000 is [n3b] a Section 1231 loss. [n4] It goes into [n4b] the year's net, along with the other things that he sold.

## All of it counts (all)

```screen
# The rule is called __@ti1* Section 1245__
svg h=420
<text data-at="w" x="0" y="52" hl="w1">It covers the things that a business uses up</text>
<g data-at="x1"><icon name="cog" x="130" y="190" size="92" /><text x="130" y="310" text-anchor="middle" class="sm">Machines</text></g>
<g data-at="x2"><icon name="truck" x="450" y="190" size="92" /><text x="450" y="310" text-anchor="middle" class="sm">Vehicles</text></g>
<g data-at="x3"><icon name="armchair" x="770" y="190" size="92" /><text x="770" y="310" text-anchor="middle" class="sm">Furniture</text></g>
<g data-at="x4"><icon name="monitor" x="1090" y="190" size="92" /><text x="1090" y="310" text-anchor="middle" class="sm">Computers</text></g>
<g data-at="x5"><icon name="users" x="1410" y="190" size="92" class="green" /><text x="1410" y="310" text-anchor="middle" class="sm" hl="x5b">A customer list<tspan x="1410" dy="42">that it bought</tspan></text></g>
--- @how
# It doesn't matter __@ti2 how the depreciation was figured__
list ticks
- @y1 __@y1b All of it__ counts
- @y2 __@y2b Bonus depreciation__ counts
- @y3 __@y3b Section 179__ counts
--- @c0
# The same oven, __@ti3 deducted in one year__
[left 36]
image oven 1:1 w=420
[right]
table The whole cost, in the first year | Amount
- @c Cost | ((@c1=black $100,000))
- @d Deducted in the first year | ((@d1=black (100,000)))
- (total) @b His basis | ((@b1=black $0))
- @s Sold for | @sa $70,000
- (total) @so Ordinary income | ((@s1* $70,000))
text @fast Worth having, but __@fast1=yellow* look for the sale__
```

This rule is called [ti1] {Section 1245|Section twelve forty-five}. [w] It covers the things that [w1] a business uses up: [x1] machines, [x2] vehicles, [x3] furniture, [x4] computers, [x5] and even [x5b] a customer list that it bought from somebody. [how] And it doesn't matter [ti2] how the depreciation was figured. [y1] [y1b] All of it counts. [y2] That includes [y2b] bonus depreciation, [y3] and [y3b] {Section 179|Section one seventy-nine}. [c0] So say that Malik bought the same oven [c] for [c1] $100,000, [d] and deducted [ti3] the whole thing [d1] in the first year. [b] His basis is [b1] zero. [s] When he sells it for $70,000, [sa] [so] the entire [s1] $70,000 is ordinary income. [fast] A fast deduction is still worth having. But when you see one in a question, look for [fast1] the sale.

## If he gives it away (gift)

```screen
# If he __@ti1 gives the oven away__, the recapture waits
[left 38]
image gift-with-baggage 1:1 w=440
[right]
table His daughter gets it as a gift | Amount
- @g1 She sells it for | ((@g1b=black $70,000))
- @g2 She keeps his basis | ((@g2b=black (40,000)))
- (total) @g3 Her gain: __@g3b* all ordinary__ | ((@g3c $30,000))
text @gw No recapture on the day of the gift, // but __@gw1=yellow it doesn't go away__
--- @her
# If she __@ti2 inherits it__, the recapture is gone
[left 38]
image heirs-get-a-fresh-price 1:1 w=440
[right]
table She gets it when he dies | Amount
- @h1 She sells it for | ((@h1b=black $70,000))
- @h2 Her basis: __@h2b the value that day__ | ((@h2c=black (70,000)))
- (total) @h3 Her gain | ((@h3b* $0))
text @h4 The same two rules go for __@h4b buildings__
```

What if Malik doesn't sell the oven at all? [ti1] Say that he gives it to his daughter. [gw] There's no recapture when he gives it. But [gw1] it doesn't go away, either. [g2] She keeps his basis, [g2b] $40,000, and his old deductions come along with it. [g1] So when she sells the oven for [g1b] $70,000, [g3] she has [g3c] a $30,000 gain, and [g3b] all of it is ordinary, just as his would have been. [her] It's different if she [ti2] inherits the oven. [h2] Then her basis starts over, at [h2b] what it's worth on the day he dies. Say that's [h2c] $70,000. [h1] She sells it for [h1b] $70,000, [h3] and there's [h3b] no gain, so there's nothing to take back. His depreciation is never recaptured. [h4] And the same two rules go for [h4b] buildings.

## A building (building)

```screen
# He sells __@ti1 the building__, too
[left 40]
image bakery 1:1 w=480
[right]
small @ld Without the land: __@ld1 land isn't depreciated__
table The building | Amount
- @p Sold for | @pa ((@p1=black $450,000))
- @c Cost: __@c9 $400,000__ |
- @b Basis, after $100,000 of depreciation | @ba ((@b1=black (300,000)))
- (total) @gn His gain | ((@gn1* $150,000))
--- @if
# A building goes by __@ti2* Section 1250__
[left 38]
image straight-line-staircase 1:1 w=450
[right]
list plain
- @i1 An oven: __@i1b the first $100,000 is ordinary__
- @i2 A building: only the part that was // __@i2b faster than straight-line__
- @i3 In use after 1986? // It __@i3b has to be straight-line__
- @z So the ordinary income is // __@z1* usually $0__
--- @a0
# He still pays __@ti3 a higher rate__ on part of it
svg h=570
<path d="M520 30V545" stroke="var(--text)" stroke-width="4" />
<path d="M500 50H540" stroke="var(--text)" stroke-width="4" /><text x="470" y="52" text-anchor="end" font-weight="500">$450,000</text><text class="ax" x="470" y="96" text-anchor="end">Price</text>
<path d="M500 200H540" stroke="var(--text)" stroke-width="4" /><text x="470" y="198" text-anchor="end" font-weight="500">$400,000</text><text class="ax" x="470" y="242" text-anchor="end">Cost</text>
<path d="M500 500H540" stroke="var(--text)" stroke-width="4" /><text x="470" y="498" text-anchor="end" font-weight="500">$300,000</text><text class="ax" x="470" y="542" text-anchor="end">Basis</text>
<column x="560" y="200" width="230" height="300" class="dark" data-at="a1" />
<g data-at="a1"><text x="824" y="310" font-weight="500" hl="a1b">$100,000 from depreciation</text></g><text data-at="a1c" class="ax" x="824" y="362" hl="a1d">Taxed at 25% or less</text><text data-at="nm" class="ax" x="824" y="414" hl="nm1*">Unrecaptured Section 1250 gain</text>
<column x="560" y="50" width="230" height="144" class="green" data-at="a2" />
<g data-at="a2"><text x="824" y="106" font-weight="500" hl="a2b">$50,000 above the cost</text></g><text data-at="a2c" class="ax" x="824" y="158" hl="a2d">Usual rates: 0%, 15%, or 20%</text>
--- @wn
# One warning: __@ti4=yellow bonus depreciation inside__
[left 38]
image inside-walls 1:1 w=440
[right]
list plain
- @wn1 He __@wn1b fixed up the inside__, // and deducted it all at once
- @wn2 That is __@wn2b faster than straight-line__
- @wn3 So __@wn3b* the extra part is ordinary__
--- @qp
# New walls and lights, __@ti5 all deducted in one year__
small @qg $60,000 of __@qg1 the gain__ comes from them
stack max=60000 Deducted in the first year
- @q1 gray 60000 __@q1b $60,000__
stack max=60000 The same $60,000, in two parts
- @q2 gray 12000 __@q2b $12,000__ ;; Straight-line: // __@q4b 25% or less__
- @q3 green 48000 __@q3c $48,000__ ;; The extra: // __@q3b* ordinary income__
--- @rf
# A new roof, __@ti6 under Section 179__
[left 38]
image new-roof 1:1 w=450
[right]
list plain
- @rf1 The law treats it __@rf1b like the oven__
- @rf2 __@rf2b* All of that deduction__ can come back
```

Now let's sell [ti1] the building that the bakery was in. [ld] We'll leave out the land, because [ld1] land isn't depreciated. [c] The building cost [c9] $400,000. [b] Malik took $100,000 of depreciation, straight-line, so his basis is [ba] [b1] $300,000. [p] And he sells it for [pa] [p1] $450,000. [gn] That's a gain of [gn1] $150,000. [if] [i1] If this were an oven, [i1b] the first $100,000 would be ordinary. But a building goes by [ti2] {Section 1250|Section twelve fifty}, and that one's easier on him. [i2] It only takes back the part of the depreciation that was [i2b] faster than straight-line. [i3] Any building that went into service after 1986 [i3b] has to use straight-line. [z] So the ordinary income is [z1] usually zero. [a0] He doesn't get off [ti3] completely, though. [a1] The [a1b] $100,000 that came from depreciation [a1c] is taxed at a rate of [a1d] up to 25%. [nm] It has a terrible name: [nm1] unrecaptured {Section 1250|Section twelve fifty} gain. [a2] Only the [a2b] $50,000 above his cost [a2c] gets [a2d] the usual long-term rates. [wn] One [ti4] warning. [wn1] If he'd [wn1b] fixed up the inside and taken bonus depreciation on that, [wn2] it's [wn2b] faster than straight-line, [wn3] so [wn3b] the extra part would be ordinary. [pause 0.8] [qp] Say that he put in new walls and lights, [q1] and [ti5] deducted all [q1b] $60,000 in the first year. [q2] Straight-line would have given him only [q2b] $12,000 by now. [qg] And say that $60,000 of [qg1] his gain comes from those walls and lights. [q3] Then the extra [q3c] $48,000 [q3b] is ordinary income, and the other $12,000 is [q4b] taxed at 25% or less. [rf] A new roof that he deducted [ti6] under Section 179 is even harsher. [rf1] The law treats it [rf1b] like the oven, [rf2] so [rf2b] all of that deduction can come back.

## A corporation (corp)

```screen
# Now the owner is __@ti1 a C corporation__
[left 36]
image office 1:1 w=450
[right]
list plain
- @k1 It gets __@k1b=yellow no lower rate__ // on long-term gains
- @k2 So a 25% rate __@k2b means nothing to it__
- @k3 It has its own rule: __@k3b* Section 291__
--- @band
# It gives back __@ti2 20% of the depreciation part__
svg h=570
<path d="M520 30V545" stroke="var(--text)" stroke-width="4" />
<path d="M500 50H540" stroke="var(--text)" stroke-width="4" /><text x="470" y="52" text-anchor="end" font-weight="500">$450,000</text><text class="ax" x="470" y="96" text-anchor="end">Price</text>
<path d="M500 200H540" stroke="var(--text)" stroke-width="4" /><text x="470" y="198" text-anchor="end" font-weight="500">$400,000</text><text class="ax" x="470" y="242" text-anchor="end">Cost</text>
<path d="M500 500H540" stroke="var(--text)" stroke-width="4" /><text x="470" y="498" text-anchor="end" font-weight="500">$300,000</text><text class="ax" x="470" y="542" text-anchor="end">Basis</text>
<text data-at="band" class="ax" x="470" y="370" text-anchor="end" hl="bd1">$100,000 of depreciation</text>
<column x="560" y="440" width="230" height="60" class="green" data-at="b1" />
<g data-at="b1"><text x="824" y="460" font-weight="500" ring="b1b">$20,000</text></g><text data-at="b1c" class="ax" x="824" y="516" hl="b1d">Ordinary income</text>
<column x="560" y="50" width="230" height="384" class="gray" data-at="b2" />
<g data-at="b2"><text x="824" y="232" font-weight="500" ring="b2c">$130,000</text><text class="ax" x="824" y="288" hl="b2b">Section 1231 gain</text></g>
--- @u
# 20% __@ti3 of which number__?
list plain
- (x) @u1 20% of __@u1b=yellow the whole gain__ ;; The usual mistake
- (v) @u2 20% of __@u2b the depreciation__, // or of __@u2c the gain, if that's smaller__
--- @low2
# The price is lower: __@ti4 now the gain is smaller__
table The same building | Amount
- @m1 Sold for | @m1a ((@m1b=black $370,000))
- @m2 Basis | ((@m2b=black (300,000)))
- (total) @m3 The gain, less than $100,000 | ((@m3b $70,000))
- @m4 Ordinary income, 20% of the gain | ((@m4b* $14,000))
- @m5 Section 1231 gain | ((@m5b=black $56,000))
```

Let's keep the same building, and change who owns it. Say that it belongs to [ti1] a C corporation. [k1] A corporation doesn't get [k1b] lower rates on long-term gains, [k2] so a 25% rate [k2b] doesn't mean anything to it. [k3] It has its own rule, and that's [k3b] {Section 291|Section two ninety-one}. [band] It goes back to [bd1] the depreciation part, and it takes [ti2] 20% of that. [b1] 20% of $100,000 is [b1b] $20,000, [b1c] and that's [b1d] ordinary income. [b2] Everything else is [b2b] {Section 1231|Section twelve thirty-one} gain, and that's [b2c] $130,000. [u] The usual mistake [u1] is to take 20% of [u1b] the whole gain. Don't. [u2] Take it from [u2b] the depreciation, or from [u2c] the gain if that's smaller. It's [ti3] the same two numbers as before. [pause 0.8] [low2] Here's one where [ti4] the gain is smaller. [m1] The corporation sells the building for [m1a] only [m1b] $370,000. [m2] Its basis is [m2b] $300,000, [m3] so the gain is [m3b] $70,000, and that's less than the $100,000 of depreciation. [m4] 20% of $70,000 is [m4b] $14,000, so that's ordinary. [m5] The other [m5b] $56,000 is Section 1231 gain.

## The whole thing (recap)

```screen
# Find __@ti1 the original cost__, and split the gain there
table | Up to the cost | Above the cost
- @m Equipment | @m1 __@m1b* All ordinary__ | @m2 __@m2b Section 1231__
- @i A person's building | @i1 Section 1231, // __@i1b* at 25% or less__ | @i2 __@i2b Section 1231__
- @k A C corporation's building | @k1 __@k1b* 20% ordinary__, // the rest Section 1231 | @k2 __@k2b Section 1231__
--- @sm
# Does the price __@ti2 get back up to the cost__?
[left 38]
image baking 1:1 w=460
[right]
list plain
- @sm1 If not, the gain is __@sm2 the smaller number__
- @sm3 So use __@sm4* the gain__
```

So here's how to do any of these. Find [ti1] the original cost, and split the gain right there. [m] For equipment, [m1] everything up to the cost [m1b] is ordinary. [i] For a building that a person owns, [i1] that part is taxed [i1b] at 25% or less. [k] For a building that a C corporation owns, [k1] [k1b] 20% of it is ordinary. [m2] And [m2b] whatever's above [i2] [i2b] the cost [k2] [k2b] is {Section 1231|Section twelve thirty-one} gain, every time. [sm] If the price never [ti2] gets back up to the cost, [sm1] the gain is [sm2] the smaller number, [sm3] so use [sm4] the gain.

## Where to go next (outro)

[links] So the next time you see a price, ask if it's above the cost or below it. [next] In the next video, somebody else has already filled in the form, and the software has a couple of complaints about it. We'll review a draft {Form 4797|Form forty-seven ninety-seven}, one sale at a time.
