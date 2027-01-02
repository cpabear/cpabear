---
number: 12.4
title: Installment sales: // how much gain in each year
subtitle: When the buyer pays over time
bear: coins
voice: Gillian
spoken: shine
links: Gains and Losses on Asset Disposition: the chapter, its practice questions, and a simulation
---

## Paid a little, taxed a lot (hook)

```screen
# An installment sale: __@ti1 the buyer pays over time__
[left 42]
image tractor-paid-in-parts 1:1 w=520
[right]
list plain
- @op1 The buyer pays you // over __@op1b more than one year__
- @op2 So you usually report // __@op2b* part of the gain each year__
--- @ja
# Why is his gain __@ti2 more than his pay__?
[left 42]
image seller-note 1:1 w=500
[right]
table Jack sells his cider press | 2027
- @p Price, in five payments | ((@p1=black $150,000))
- @c The first payment | ((@c1=black $30,000))
- (total) @g The gain he has to report | ((@g1* $86,000))
```

An installment sale is one where [ti1] the buyer pays over time, [op1] in [op1b] more than one year. [op2] So you don't usually report the whole gain at once. You report [op2b] part of it each year. [ja] Now meet Jack. He has an orchard, and he's selling the cider press. [p] The price is [p1] $150,000, in five payments, one a year. [c] In 2027, he gets the first one, [c1] $30,000. [g] And then his accountant tells him to report a gain of [g1] $86,000 for the year. That's [ti2] more than twice what he's been paid. How can that be right? [title] In this video, we'll work out how much gain goes in each year. We'll start with [field] an easy sale, then let the buyer take over [mortgage] a mortgage, and then come back to [press] that press. We'll also sell [shop] a building, and look at the sales that [no] can't be spread out. And then there are three things that can end the waiting: [family] a resale in the family, [note] a sale of the buyer's note, and [out] a choice that Jack can make.

## The easy one (field)

```screen
# Jack sells __@ti1 a field__ to a neighbor
[left 42]
image land-deal 1:1 w=480
[right]
table Jack's field, 2027 | Amount
- @p Price | ((@p1=black $250,000))
- @b Basis | ((@b1=black (100,000)))
- (total) @g __@g0=arrow Gross profit__ | ((@g1* $150,000))
--- @pct
# What part of __@ti2 each payment__ is gain?
cap @e0 Gross profit percentage
eq @e1 $150,000 ÷ $250,000 | @e2 **= 60%**
stack max=100 Each dollar that the neighbor pays
- @s1 green 60 __@s1b 60 cents__ ;; Gain
- @s2 gray 40 __@s2b 40 cents__ ;; His own money, coming back
--- @bars
# So __@ti3 60% of each payment__ is gain
small @fv Five payments of __@fv1 $50,000__: the gain adds up to __@fv2 $150,000__
columns h=430 $ stacked
- (legend) green Gain
- (legend) gray His basis, coming back
- @y1 2027 | ((@y1b 30000)) | 20000
- @y2 2028 | 30000 | 20000
- @y3 2029 | 30000 | 20000
- @y4 2030 | 30000 | 20000
- @y5 2031 | 30000 | 20000
--- @auto
# He doesn't have to __@ti4 ask for this__
list plain
- @a1 At least one payment comes // __@a1b after the year of the sale__
- @a2 Then the installment method is __@a2b* automatic__
- @a3 Interest is separate: __@a3b=yellow* ordinary income__
```

Jack also has [ti1] a field that he's held for years, and a neighbor buys it in 2027. [p] The price is [p1] $250,000. [b] His basis is [b1] $100,000, [g] so there's [g1] $150,000 of gain in this sale. It's called [g0] the gross profit. If he'd paid a broker, that would come off, too. [pct] Now, what part of [ti2] each payment is gain? [e0] [e1] Divide the gross profit by the price, [e2] and you get 60%. That number runs everything in this video. [s1] For every dollar that the neighbor pays, [s1b] 60 cents is gain. [s2] And [s2b] 40 cents is just Jack's own money coming back. [bars] [fv] The neighbor pays [fv1] $50,000 at closing, and then $50,000 a year for four more years. [y1] So in 2027, Jack reports [ti3] 60% of $50,000, and that's [y1b] $30,000. [y2] It's the same [y3] in every [y4] other [y5] year, and by the end, he's reported [fv2] all $150,000. [auto] He doesn't have to [ti4] ask for any of this. [a1] If at least one payment comes [a1b] after the year of the sale, [a2] it's [a2b] automatic. [a3] The buyer pays interest, too, but keep that apart. It's just [a3b] ordinary income.

## The buyer takes over a mortgage (mortgage)

```screen
# Divide by what he will __@ti1 really be paid__
[left 36]
image mortgage-taken-over 1:1 w=420
[right]
table The same field, with a mortgage | Amount
- @p Price | $250,000
- @m Mortgage the buyer takes over | ((@m1=black (62,500)))
- (total) @c __@c0=arrow Contract price__ | ((@c1* $187,500))
list plain
- @z1 The debt is __@z1b part of his price__
- @z2 But nobody __@z2b=yellow hands him that $62,500__
--- @new
# The same gain, in __@ti2 fewer dollars__
cap @e0 The gain is still $150,000
eq @e1 $150,000 ÷ $187,500 | @e2 **= 80%**
stack max=37500 Each payment: $37,500
- @s1 green 30000 __@s1b $30,000__ ;; Gain
- @s2 gray 7500 $7,500 ;; His basis
--- @over
# What if the mortgage is __@ti3 more than his basis__?
stack max=250000 The same $250,000 price, with a $130,000 mortgage
- @o1 (hatch) 100000 __@o1b $100,000__ ;; Mortgage, // up to his basis
- @o2 green 30000 __@o2b $30,000__ ;; Above it
- @o3 gray 120000 __@o3b $120,000__ ;; Cash, in five payments of $24,000
text @o4 The part above his basis counts as __@o4b* a payment in the first year__
--- @full
# Now __@ti4 every dollar__ is gain
table What he reports in 2027 | Gain
- @q1 Contract price: $120,000 + $30,000 | $150,000
- @q2 Gross profit, the same number | @q2b __@q2c So it is 100%__
- @t1 The mortgage above his basis | ((@t1b=black $30,000))
- @t2 The first cash payment | ((@t2b=black 24,000))
- (total) @t3 Gain in 2027 | ((@t3b* $54,000))
```

Now change the deal. There's a mortgage on the field, [p] [m] [m1] $62,500, and the neighbor takes it over. Jack's gain is the same, [z1] because getting rid of a debt is [z1b] part of his price. [z2] But nobody's ever going to [z2b] hand him that $62,500. [c] What he'll [ti1] really be paid is [c1] $187,500. That's called [c0] the contract price, and it's what you divide by. [new] [e0] So it's $150,000 [e1] over $187,500, [e2] or 80%. There's [ti2] less cash, and it has to carry the same gain. [s1] If he gets $37,500 a year, [s1b] $30,000 of that is gain, [s2] and only $7,500 is his own money. [over] What if the mortgage is [ti3] more than his basis? Say that it's $130,000. [o1] The first [o1b] $100,000 is just like before. [o2] But the [o2b] $30,000 above his basis is money that he borrowed, and he'll never pay it back. [o3] The neighbor pays the other [o3b] $120,000 in cash. [o4] So the law treats that $30,000 as [o4b] a payment in the year of the sale. [full] Add it to the cash, [q1] and the contract price is $150,000. [q2] That's the same as his gross profit, [q2b] so the percentage [q2c] is 100%. [ti4] Every dollar is gain. [t1] In 2027, he reports [t1b] that $30,000, [t2] and [t2b] all of his first payment. [t3] That's [t3b] $54,000.

## Back to the press (press)

```screen
# Recapture __@ti1 does not wait__ for the money
[left 36]
image harvest 1:1 w=420
[right]
table Jack's cider press | Amount
- @p Price | $150,000
- @b Basis: $120,000 - __@r0 $80,000__ | ((@b1=black (40,000)))
- (total) @g Gain | ((@g1=black $110,000))
- @r Recapture, all in 2027 | ((@r1=black (80,000)))
- (total) @l Left to spread out | ((@l1* $30,000))
--- @pc
# What part of each payment is __@ti2 gain now__?
eq @e1 $30,000 ÷ $150,000 | @e2 **= 20%**
table The first payment, 2027 | Gain
- @f1 Recapture | ((@f1b=black $80,000))
- @f2 20% of the $30,000 payment | ((@f2b=black 6,000))
- (total) @f3 Gain in 2027 | ((@f3b* $86,000))
--- @bars
# In 2027, his gain is __@ti3 ahead of his cash__
svg h=560
<column x="0" y="0" width="36" height="32" class="gray" /><text x="54" y="29">Paid to Jack</text>
<column x="360" y="0" width="36" height="32" class="green" /><text x="414" y="29">Gain that he reports</text>
<rect x="0" y="499" width="1490" height="3" fill="var(--text)" />
<g data-at="y1"><column x="20" y="369" width="100" height="127" class="gray" /><text x="70" y="351" text-anchor="middle" hl="y1a">$30,000</text><text class="ax" x="140" y="552" text-anchor="middle">2027</text></g>
<g data-at="y1b-0.6"><column x="160" y="132" width="100" height="364" class="green" /><text x="210" y="114" text-anchor="middle" hl="y1b">$86,000</text></g>
<g data-at="y2"><column x="320" y="369" width="100" height="127" class="gray" /><text x="370" y="351" text-anchor="middle">$30,000</text><text class="ax" x="440" y="552" text-anchor="middle">2028</text></g>
<g data-at="y2"><column x="460" y="471" width="100" height="25" class="green" /><text x="510" y="453" text-anchor="middle">$6,000</text></g>
<g data-at="y3"><column x="620" y="369" width="100" height="127" class="gray" /><text x="670" y="351" text-anchor="middle">$30,000</text><text class="ax" x="740" y="552" text-anchor="middle">2029</text></g>
<g data-at="y3"><column x="760" y="471" width="100" height="25" class="green" /><text x="810" y="453" text-anchor="middle">$6,000</text></g>
<g data-at="y4"><column x="920" y="369" width="100" height="127" class="gray" /><text x="970" y="351" text-anchor="middle">$30,000</text><text class="ax" x="1040" y="552" text-anchor="middle">2030</text></g>
<g data-at="y4"><column x="1060" y="471" width="100" height="25" class="green" /><text x="1110" y="453" text-anchor="middle">$6,000</text></g>
<g data-at="y5"><column x="1220" y="369" width="100" height="127" class="gray" /><text x="1270" y="351" text-anchor="middle">$30,000</text><text class="ax" x="1340" y="552" text-anchor="middle">2031</text></g>
<g data-at="y5"><column x="1360" y="471" width="100" height="25" class="green" /><text x="1410" y="453" text-anchor="middle">$6,000</text></g>
--- @cov
# Will the first payment __@ti4 cover the tax__?
table Jack's tax for 2027 | Amount
- @w1 Recapture: $80,000 at 32% | ((@w1b=black $25,600))
- @w2 Other gain: $6,000 at 15% | ((@w2b=black 900))
- (total) @w3 Tax on the press | ((@w3b* $26,500))
- @w4 The first payment | ((@w4b=black $30,000))
text @w5 That only __@w5b=yellow* just covers it__
```

Now you're ready for the press. [p] He's selling it for $150,000. [b] It cost $120,000, and he's deducted $80,000 of depreciation, so his basis is [b1] $40,000. [g] The gain is [g1] $110,000. You already know what happens to [r0] the first $80,000. It's recapture, so it's ordinary income. [r] Here's the new part. Recapture [ti1] can't be spread out. [r1] All of it goes in the year of the sale, even if he hasn't been paid a cent. [l] Only the other [l1] $30,000 follows the payments. [pc] So [e1] divide [ti2] that by the price, [e2] and it's 20%. [f1] Now in 2027, he reports [f1b] $80,000 of recapture, [f2] plus 20% of his first payment, and that's [f2b] $6,000. [f3] There's your [f3b] $86,000. [bars] Here are all five years. [y1] In 2027, he's paid [y1a] $30,000, and reports [y1b] $86,000, so his gain is way [ti3] ahead of his cash. [y2] After that, [y3] he's paid the same, and the gain is only $6,000 [y4] a [y5] year. [cov] So when a client sells equipment this way, ask if the first payment will [ti4] cover the tax. Say that Jack pays 32% on ordinary income, and 15% on long-term gain. [w1] The recapture costs him [w1b] $25,600, [w2] and the $6,000 costs him [w2b] $900. [w3] So he owes [w3b] $26,500, [w4] out of a payment of [w4b] $30,000. [w5] So it [w5b] just covers the tax. With a smaller first payment, he'd have to find the money somewhere else.

## A building, over time (shop)

```screen
# He sells __@ti1 a small shop building__, too
[left 36]
image shop-flats 1:1 w=420
[right]
table The building | Amount
- @p Price, in five payments of $60,000 | ((@p1=black $300,000))
- @g Gain: __@g2 40% of the price__ | ((@g1=black $120,000))
- @e Gain in each payment | ((@e1=black $24,000))
- @d Gain from depreciation | ((@d1* $45,000))
text @n Straight-line: __@n1 the whole gain can wait__
--- @ord
# The 25% part comes out __@ti2 first__
small @fo __@fo1 $45,000__ of the gain is taxed at 25% or less
stack max=24000 2027
- @y1 dark 24000 __@y1b $24,000__ ;; 25% or less
stack max=24000 2028
- @y2 dark 21000 __@y2b $21,000__ ;; 25% or less
- @y2c green 3000 __@y2d $3,000__ ;; Usual rates
text @y3 2029, 2030, and 2031: __@y4* all $24,000 at the usual rates__
```

What about a building? Say that he also sells [ti1] a small shop that he rented out. [p] The price is [p1] $300,000, in five payments of $60,000. [g] The gain is [g1] $120,000, and that's [g2] 40%. [e] So each payment has [e1] $24,000 of gain in it. [d] And [d1] $45,000 of the gain comes from straight-line depreciation. [n] With straight-line, there's usually no ordinary recapture, so [n1] the whole gain can wait for the payments. [ord] [fo] But [fo1] that $45,000 is the kind that's taxed at up to 25%, and it comes out [ti2] first. [y1] So in 2027, [y1b] all $24,000 is the 25% kind. [y2] In 2028, [y2b] $21,000 is, and that uses it up. The other [y2c] [y2d] $3,000 gets the usual rates. [y3] And so does everything [y4] after that.

## When he can't use it (no)

```screen
# Some sales are __@ti1 taxed all at once__
buckets h=190
- @a ![packages] Inventory
  - @a1 __@a1b What he sells // to customers__
- @b ![shares] Traded stock
  - @b1 __@b1b As good as cash__
- @c ![share-drop] Anything at a loss
  - @c1 __@c1b Only gains // are spread__
--- @d
# Be careful with __@ti2 a company that he controls__
[left 38]
image partner-sells-to-own-firm 1:1 w=460
[right]
list plain
- @d1 Jack sells equipment to // __@d1b his own company__
- @d2 The company can __@d2b depreciate it__
- @d3 So he is usually treated // as __@d3b=yellow* paid in full in the first year__
```

This method isn't for everything. Some sales are [ti1] taxed all at once. [a] One is inventory, [a1] the goods that [a1b] he sells to customers. [b] Another is stock that trades on an exchange, [b1] because [b1b] he could turn that into cash any day. [c] And a loss is out, [c1] because this method [c1b] only spreads gains. [d] Also, be careful with [ti2] a company that he controls. [d1] Say that Jack sells equipment to [d1b] his own company, for payments over ten years. [d2] The company gets to [d2b] depreciate the full price, while he waits to pay tax. [d3] So the law usually treats him as [d3b] paid in full in the first year.

## His daughter resells it (family)

```screen
# His daughter __@ti1 buys the field__
[left 38]
image quick-resale-in-the-family 1:1 w=460
[right]
table Jack's field, sold to Nell in 2027 | Amount
- @a Price, on the first terms | ((@a1=black $250,000))
- @b What she pays him in 2027 | ((@b1=black $50,000))
- @c His gain on that, at 60% | ((@c1=black $30,000))
- (hl@d2) @d Six months later, she sells it for | $230,000
text @e The family has the money. __@e1=yellow* His gain is still waiting__
--- @done
# Her cash __@ti2 counts as if he got it__
table When Nell resells | Amount
- @s1 The smaller of $230,000 and $250,000 | ((@s1b=black $230,000))
- @s2 Already paid to him | ((@s2b=black (50,000)))
- (total) @s3 Treated as paid to him now | ((@s3b=black $180,000))
- @s4 His gain on that, at 60% | ((@s4b* $108,000))
--- @two
# When does this rule __@ti3 stop__?
[left 38]
image two-year-wait-for-family 1:1 w=460
[right]
list plain
- @x1 After __@x1b* two years__, she can resell it freely
- @x2 After __@x2b one of them dies__
- @x3 When a fire or the government takes it
- @x4 When neither sale was __@x4b about avoiding tax__
```

Now go back to the field, and say that the buyer is his daughter, Nell. [ti1] Selling land to family on time is fine. But watch this. [a] She buys it on the first terms, [a1] $250,000, [b] and pays him [b1] $50,000 in 2027. [c] His percentage is 60%, so he reports [c1] $30,000. [d] Then six months later, she sells it to a stranger for [d2] $230,000 in cash. [e] The family has all of the money, and [e1] Jack's gain is still waiting. [done] So if a related buyer resells within two years, [ti2] the law acts as if Jack got her money. [s1] Take the smaller of her price and his price. That's [s1b] $230,000. [s2] He's already been paid [s2b] $50,000, [s3] so that leaves [s3b] $180,000. [s4] And 60% of that is [s4b] $108,000 more gain in 2027. [two] When does this rule [ti3] stop? [x1] After [x1b] two years, she can resell it, and nothing happens to him. [x2] It also doesn't apply after [x2b] one of them dies, [x3] or if a fire or the government takes the field. [x4] And it doesn't apply if they can show that neither sale was [x4b] about avoiding tax.

## He sells the note (note)

```screen
# What if he wants __@ti1 the cash now__?
[left 36]
image note-for-cash 1:1 w=420
[right]
table The neighbor still owes him $200,000 | Amount
- @a The bank pays him | ((@a1=black $190,000))
- @b His basis: __@b2 40% of $200,000__ | ((@b1=black (80,000)))
- (total) @c Gain now | ((@c1* $110,000))
list plain
- @g Giving the note away __@g1=yellow* ends the waiting, too__
- @h If he dies, __@h1 his heirs report it__ // as they are paid
```

One more way to end the waiting. Say that the neighbor still owes him $200,000, and Jack wants [ti1] the cash now. So he sells the neighbor's note to a bank. [a] The bank pays him [a1] $190,000. [b] His basis in the note is the part that isn't gain, [b2] 40% of it, or [b1] $80,000. [c] So he has [c1] $110,000 of gain this year. [g] And giving the note to somebody, or forgiving it, [g1] ends the waiting, too. [h] If he dies, the waiting goes on, and [h1] his heirs report the gain as they're paid.

## He can say no (out)

```screen
# He can choose to be __@ti1 taxed now__
[left 38]
image tax-return 1:1 w=460
[right]
list plain
- @a His income is __@a1 very low__ this year
- @b He has __@b1 capital losses__ to use up
- @c He expects __@c1 higher rates__ later
- @h Report it all on __@h1* a return filed on time__ ;; @i Only the IRS __@i1 can let him change his mind__
```

And Jack can say no to all of this, and [ti1] be taxed on the whole gain in the year of the sale. Why would anybody want to pay sooner? [a] Maybe his income is [a1] very low this year, so his rate is, too. [b] Maybe he has [b1] capital losses that the gain would use up. [c] Or maybe he expects [c1] higher rates later. [h] He does it by reporting all of the gain on [h1] a return that's filed on time, and extensions count. [i] After that, he can't change his mind unless [i1] the IRS agrees.

## In order (recap)

```screen
# Four steps for __@ti1 any installment sale__
recap
- @r1 :scissors: Take out the recapture | @r1b __@r1c* All in the first year__
- @r2 :file-text: Find the contract price | @r2b __@r2c* Price less the mortgage__
- @r3 :percent: Divide the gain that is left | @r3b __@r3c* That is the percentage__
- @r4 :coins: Multiply each payment | @r4b __@r4c* Count any mortgage above basis__
```

So here's how to do [ti1] any of these. [r1] Take out the recapture first, [r1b] [r1c] because it doesn't wait. [r2] Find the contract price. [r2b] That's the price, less [r2c] any mortgage that the buyer takes over, but only up to the basis. [r3] Divide what's left of the gain by that, [r3b] [r3c] and you have the percentage. [r4] Then multiply each payment by it. [r4b] And if the mortgage is more than the basis, [r4c] the extra is a payment in the first year.

## Where to go next (outro)

[links] So when a buyer pays over time, ask what can't wait. [next] In the next video, we'll buy stock in a small company, and tell its story twice. In one, it fails, and in the other, it takes off.
