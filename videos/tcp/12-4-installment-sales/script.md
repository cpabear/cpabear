---
number: 12.4
title: Installment sales: // how much gain in each year
subtitle: When the buyer pays over time
bear: coins
links: Gains and Losses on Asset Disposition: the chapter, its practice questions, and a simulation
---

## Paid a little, taxed a lot (hook)

```screen
[left 44]
image delivery-truck 1:1 w=430
[right]
# Why is his gain more than his pay?
table Jack sells his cider press | 2027
- @p Price | $150,000
- @c The buyer's first payment | $30,000
- @g The gain he has to report | ==@g+1.6 $86,000==
```

Jack has an orchard, and he's selling the cider press. [p] The price is $150,000. The buyer can't pay all of that at once, so they agree on five payments, one a year. [c] In 2027, Jack gets the first one, $30,000. [g] And then his accountant tells him to report a gain of $86,000 for the year. That's more than twice what he's been paid. How can that be right? [title] In this video, you'll see how much gain goes in each year when a buyer pays over time. We'll start with an easy sale, then add a mortgage, and then come back to that press.

## The easy one (field)

```screen
# Each payment is part gain, part his own money
[left 50]
table Jack's field | Amount
- @p Price | $250,000
- @b Basis | (100,000)
- (total) @g Gross profit | $150,000
[right]
cap Gross profit percentage
eq @e1 $150,000 ÷ $250,000 | @e2 **= 60%**
image seller-note 1:1 w=280
--- @bars
# So 60% of each payment is gain
columns h=430 $ stacked
- (legend) green Gain
- (legend) gray His basis, coming back
- @y1 2027 | 30000 | 20000
- @y2 2028 | 30000 | 20000
- @y3 2029 | 30000 | 20000
- @y4 2030 | 30000 | 20000
- @y5 2031 | 30000 | 20000
small @int Interest on the note is separate, and it's ordinary income
```

Jack also has a field that he's held for years, and a neighbor buys it in 2027. [p] The price is $250,000. [b] His basis is $100,000, [g] so there's $150,000 of gain in this sale. It's called the gross profit. If he'd paid a broker, that would come off, too. [e1] Now divide it by the price, [e2] and you get 60%. That's the number that runs everything in this video. For every dollar that the neighbor pays, 60 cents is gain, and 40 cents is just Jack's own money coming back. [bars] The neighbor pays $50,000 at closing, and then $50,000 a year for four more years. [y1] So in 2027, Jack reports 60% of $50,000, and that's $30,000. [y2] It's the same [y3] in every [y4] other [y5] year, and by the end, he's reported all of it. He doesn't have to ask for this. If at least one payment comes after the year of the sale, it's automatic. [int] The buyer pays interest, too, but that's kept apart.

## The buyer takes over a mortgage (mortgage)

```screen
# Divide by what he will really be paid
stack max=250 Jack's price for the field: $250,000
- @m (hatch) 50 $50,000 ;; Mortgage
- @c gray 200 $200,000 ;; Contract price
eq @e1 $150,000 ÷ $200,000 | @e2 **= 75%**
text @same A payment of $40,000 has ==@same+1.8 $30,000 of gain==
--- @over
# A mortgage above his basis counts as a payment
stack max=250 The same price, with a $130,000 mortgage
- @o1 (hatch) 100 $100,000 ;; Mortgage, up to his basis
- @o2 green 30 $30,000 ;; Above it
- @o3 gray 120 $120,000 ;; Cash, over five years
table What he reports in 2027, at 100% | Gain
- @t1 The mortgage above his basis | $30,000
- @t2 The first cash payment | 24,000
- (total) @t3 Gain in 2027 | $54,000
```

Now change the deal. There's a mortgage on the field, [m] $50,000, and the neighbor takes it over. Jack's gain is still $150,000, because getting rid of a debt is part of his price. But nobody's ever going to hand him that $50,000. [c] The payments will only add up to $200,000. That's called the contract price, and it's what you divide by. [e1] So it's $150,000 over $200,000, [e2] or 75%. [same] There's less cash, and it has to carry the same gain. [over] What if the mortgage is more than his basis? Say that it's $130,000. [o1] The first $100,000 is just like before. [o2] But the $30,000 above his basis is money that he borrowed, and he'll never pay it back. So the law treats it as a payment in the year of the sale. [o3] Add it to the cash, and the contract price is $150,000. That's the same as his gross profit, so the percentage is 100%. [t1] In 2027, he reports that $30,000, [t2] and all of his first payment, [t3] for $54,000.

## Back to the press (press)

```screen
# Recapture does not wait for the money
[left 66]
table Jack's cider press | Amount
- @p Price | $150,000
- @b Basis: $120,000 - $80,000 | (40,000)
- (total) @g Gain | $110,000
- @r Recapture, all of it in 2027 | (80,000)
- (total) @l Left to spread | $30,000
[right]
cap Gain in each payment
eq @e1 $30,000 ÷ $150,000 | @e2 **= 20%**
image obbba-cost-recovery-flow 1:1 w=280
--- @bars
# In 2027, his gain is ahead of his cash
svg h=560
<column x="0" y="0" width="36" height="32" class="gray" /><text x="54" y="29">Paid to Jack</text>
<column x="360" y="0" width="36" height="32" class="green" /><text x="414" y="29">Gain that he reports</text>
<path d="M0 500H1680" stroke="var(--text)" stroke-width="3" />
<g data-at="y1"><column x="34" y="369" width="122" height="127" class="gray" /><text x="95" y="351" text-anchor="middle">$30,000</text><text class="ax" x="171" y="552" text-anchor="middle">2027</text></g>
<g data-at="y1+0.5"><column x="186" y="132" width="122" height="364" class="green" /><text x="247" y="114" text-anchor="middle">$86,000</text></g>
<g data-at="y2"><column x="370" y="369" width="122" height="127" class="gray" /><text x="431" y="351" text-anchor="middle">$30,000</text><text class="ax" x="507" y="552" text-anchor="middle">2028</text></g>
<g data-at="y2"><column x="522" y="471" width="122" height="25" class="green" /><text x="583" y="453" text-anchor="middle">$6,000</text></g>
<g data-at="y3"><column x="706" y="369" width="122" height="127" class="gray" /><text x="767" y="351" text-anchor="middle">$30,000</text><text class="ax" x="843" y="552" text-anchor="middle">2029</text></g>
<g data-at="y3"><column x="858" y="471" width="122" height="25" class="green" /><text x="919" y="453" text-anchor="middle">$6,000</text></g>
<g data-at="y4"><column x="1042" y="369" width="122" height="127" class="gray" /><text x="1103" y="351" text-anchor="middle">$30,000</text><text class="ax" x="1179" y="552" text-anchor="middle">2030</text></g>
<g data-at="y4"><column x="1194" y="471" width="122" height="25" class="green" /><text x="1255" y="453" text-anchor="middle">$6,000</text></g>
<g data-at="y5"><column x="1378" y="369" width="122" height="127" class="gray" /><text x="1439" y="351" text-anchor="middle">$30,000</text><text class="ax" x="1515" y="552" text-anchor="middle">2031</text></g>
<g data-at="y5"><column x="1530" y="471" width="122" height="25" class="green" /><text x="1591" y="453" text-anchor="middle">$6,000</text></g>
small @b25 On a building, the gain taxed at up to 25% is counted first
```

Now you're ready for the press. [p] He's selling it for $150,000. [b] It cost $120,000, and he's deducted $80,000 of depreciation, so his basis is $40,000. [g] The gain is $110,000. You know from the last two videos what happens to the first $80,000. It's recapture, and it's ordinary income. [r] Here's the new part. Recapture can't be spread out. All of it goes in the year of the sale, even if he hasn't been paid a cent. [l] Only the other $30,000 follows the payments. [e1] Divide that by the price, [e2] and it's 20%. [bars] So in 2027, he reports $80,000 of recapture, [y1] plus 20% of his $30,000 payment, and that's $6,000. There's your $86,000. [y2] After that, [y3] it's only $6,000 [y4] a [y5] year. So when a client sells equipment this way, ask if the down payment will cover the tax. A building that was depreciated straight-line usually has nothing to recapture, so its gain can wait. [b25] But the part that's taxed at up to 25% comes out first.

## When he can't use it (no)

```screen
# Some sales can't be spread out
[left 68]
table What is sold | When it's taxed
- @a Inventory | All at once
- @b Stock that trades on an exchange | All at once
- @c Anything, at a loss | A loss isn't spread
- @d Equipment, to a company he controls | Usually all at once
[right]
image qsbs-exclusion-shield 1:1 w=360
```

This method isn't for everything. [a] Goods that he sells to customers are out. [b] So is stock that trades on an exchange, which he could turn into cash any day. [c] A loss is out, because this only spreads gains. [d] And be careful with anything that the buyer can depreciate. If Jack sells equipment to a company that he controls, it's usually treated as if he got all of the money in the first year.

## The buyer is his daughter (family)

```screen
# What if his daughter resells the field?
[left 62]
table Jack's sale to Nell, 2027 | 
- @a Price, on the same terms | $250,000
- @b His percentage | 60%
- @c She has paid him | $50,000
- @d Her cash price, 6 months on | $230,000
[right]
countdown How much more gain for Jack?
image land-deal 1:1 w=280
--- @done
# Her cash counts as if Jack got it
[left 68]
table When Nell resells | Amount
- @s1 The smaller of $230,000 and $250,000 | $230,000
- @s2 Already paid to him | (50,000)
- (total) @s3 Treated as paid to him now | $180,000
- @s4 His gain on that, at 60% | ==@s4+0.8 $108,000==
small @two A resale within 2 years of his sale to her
[right]
image oven 1:1 w=360
```

What if the buyer is his daughter, Nell? Selling land to family on time is fine. But look at this. [a] She buys the field on the same terms, [b] so his percentage is 60%. [c] She pays the first $50,000, and he reports $30,000. [d] Then six months later, still in 2027, she sells it to a stranger for $230,000 in cash. So the family has all of the money, and Jack's gain is still waiting. How much more does he report this year? [stop] Stop the video here, and work it out. [pause 8] [done] [two] If a related buyer resells within two years, the law acts as if Jack got her money. [s1] Take the smaller of her price and his price. That's $230,000. [s2] He's already been paid $50,000, [s3] so that leaves $180,000. [s4] And 60% of that is $108,000. There are a few narrow exceptions, such as a resale after one of them dies.

## Saying no (out)

```screen
# He can choose to be taxed now
[left 68]
table Report the whole gain now if | Because
- @a His income is very low this year | The rate is, too
- @b He has capital losses to use | They cover the gain
- @c He expects higher rates later | Today's rate is better
text @h He reports it all on a ==@h+1.4 return filed on time==
[right]
image moving 1:1 w=360
```

One more choice. Jack can say no to all of this, and report the whole gain in the year of the sale. Why would anybody want to pay sooner? [a] Maybe this is a year with very little income, so the rate is low. [b] Maybe he has capital losses that would go to waste. [c] Or maybe he thinks that rates are going up. [h] He does it by reporting all of the gain on a return that's filed on time, and extensions count. But he can't change his mind later, unless the IRS agrees.

## In order (recap)

```screen
# Four steps for a sale on time
[left 64]
list numbers
- @r1 Take out the recapture ;; All of it in the year of the sale
- @r2 Find the contract price ;; Price, less the mortgage, up to his basis
- @r3 Divide the rest of the gain by it ;; That's the percentage
- @r4 Multiply each payment ;; Plus any mortgage above basis, in year one
[right]
image marked-return 1:1 w=380
```

So here's how to do any of these. [r1] Take out the recapture first, because it doesn't wait. [r2] Find the contract price. That's the price, less any mortgage that the buyer takes over, but only up to the basis. [r3] Divide what's left of the gain by that, [r4] and multiply each payment by the percentage. And if the mortgage is more than the basis, the extra is a payment in the first year.

## One from the book (question)

Here's one from the chapter. Avery sells some equipment, and the buyer pays in four equal parts. You're looking for the gain in the first year. Do the recapture before you do anything else. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Recapture first, then 10% of the payment
[left 56]
table Avery's equipment | Amount
- @a Gain: $200,000 - $80,000 | $120,000
- @b Recapture, all in 2027 | (100,000)
- (total) @c Left to spread | $20,000
- @d 10% of the $50,000 payment | $5,000
text @e $100,000 + $5,000 = **$105,000**
[right]
answers
- @ok $105,000
- @x1 $30,000 ;; Spreads the recapture, too
- @x2 $100,000 ;; Leaves out the payment
- @x3 $120,000 ;; Taxes all of it now
```

[a] The gain is $120,000. [b] Avery took $100,000 of depreciation, so the first $100,000 of gain is recapture, and all of it goes in 2027. [c] That leaves $20,000 to spread. Divide it by the $200,000 price, and you get 10%. [d] So the first payment, $50,000, brings in $5,000 more. [e] Add them up, [ok] and it's $105,000. [x1] If you got $30,000, you put the whole gain on the installment method, and recapture can't wait. [x2] $100,000 stops at the recapture, and forgets that there was a payment. [x3] And $120,000 taxes everything in the first year. That's only right if Avery elects out.

## Where to go next (outro)

So when a buyer pays over time, ask what can't wait. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation with two sales like these. [next] In the next video, we'll buy stock in a small company, and tell its story twice. In one, it fails, and in the other, it takes off. [date] See you there.
