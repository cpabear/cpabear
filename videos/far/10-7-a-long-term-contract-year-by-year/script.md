---
number: 10.7
title: A long-term contract, // year by year
subtitle: One library, three years, one schedule
bear: chart
voice: Wren
spoken: shine
strip: Year 1 | Year 2 | Year 3
links: Revenue Recognition: the chapter, practice questions, and simulations
---

## One price, and three years (hook)

```screen
# How much profit __@ti1* belongs to each year__?
[left 40]
image new-library 1:1 w=500
[right]
big @h1 A job that takes three years
list plain
- @h2 The price is known __@h2b on the first day__
- @h3 The real cost is known __@h3b=yellow on the last__
- @h4 In between, you __@h4b estimate__
--- @noc
# New estimates __@ti2 move real money__
logo northrop-grumman
stack max=1696 They raised its profit in 2025: __@n1b almost $1.7 billion__
- @n1 green 1696 Contracts that look better
stack max=1696 They lowered it: __@n2b=yellow almost $1.5 billion__
- @n2 dark 1487 Contracts that look worse
text @n3 The net effect on one year: __@n3b* $209 million__
small Rounded, from Northrop Grumman's Form 10-K for 2025
--- @trk
# So follow __@ti3 three amounts__
cards h=280
- @t1 ![library-walls] __@t1b Earned__ ;; The work so far
- @t2 ![invoice] __@t2b Billed__ ;; What the bills ask for
- @t3 ![cash] __@t3b Collected__ ;; What has come in
text @t4 The gaps between them go __@t4b* on the balance sheet__
```

Some jobs take years, [h1] and somebody has to decide [ti1] how much of the profit belongs to each one. [h2] The price is known [h2b] on the first day. [h3] But the real cost isn't known until [h3b] the last. [h4] So in between, you [h4b] estimate, and every year, you estimate again. [noc] Those new estimates [ti2] move real money. Northrop Grumman builds aircraft on long contracts. [n1] In 2025, better estimates raised its profit by [n1b] almost $1.7 billion. [n2] Worse ones lowered it by [n2b] almost $1.5 billion. [n3] The difference was [n3b] $209 million. [trk] To keep a long contract straight, follow [ti3] three amounts: [t1] what the work has [t1b] earned so far, [t2] what's been [t2b] billed to the customer, [t3] and what the customer [t3b] has paid. [t4] The gaps between them go [t4b] on the balance sheet. [title] In this video, we'll [deal] meet a builder, and fill in one schedule for [one two] three years. We'll find [catch] some revenue that seems to be missing, see [ahead] what happens when the bills run ahead, and [three] watch it all end at zero. Then we'll change the facts: [late] an old estimate, [waste] a wall in the wrong place, [loss] and a job that loses money.

## A library for $12 million (deal)

```screen
# __@ti1 Grizzly Inc.__ builds a library
[left 40]
image builder 1:1 w=480
[right]
big @p The price is __@p2 $12 million__
list plain
- @l1 It stands on __@l1b the city's own land__
- @l2 So its revenue comes __@l2b* over time__
- @l3 Progress is measured __@l3b by cost__
--- @fac
# Three years of facts, __@ti2 in millions__
[left 70]
table Each year | Year 1 | Year 2 | Year 3
- @f1 Costs | $2.0 | $5.0 | $3.0
- @f2 Costs still expected | 6.0 | 3.0 | 0
- @f3 Billed | 2.5 | 6.7 | 2.8
- @f4 Collected | 2.2 | 6.3 | 3.5
[right]
image calendar 1:1 w=360
--- @two
# Keep __@ti3 two tracks__ apart
buckets h=210
- @w ![library-start] The work
  - @w1 Costs and the estimate
  - @w2 They give you __@w2b* revenue__
- @m ![invoice] The money
  - @m1 Bills and collections
  - @m2 They __@m2b=yellow* never change revenue__
```

Our builder is [ti1] Grizzly, and it's building a library for a city, [p] for a fixed [p2] $12 million. [l1] The library stands on [l1b] the city's own land, so the city controls it as it goes up. [l2] That means revenue comes [l2b] over time, [l3] and Grizzly measures its progress [l3b] by cost. [fac] Here are all three years, [ti2] in millions. [f1] First, what Grizzly spent each year. [f2] Then what it still expected to spend, at the end of each year. [f3] The bills it sent, on a schedule in the contract, each one due right away. [f4] And what the city paid. [two] Before we touch those numbers, [ti3] split them into two tracks. [w] The first is the work. [w1] Costs and the estimate [w2] give you [w2b] revenue. [m] The second is the money. [m1] Bills and collections matter for the balance sheet, [m2] but they [m2b] never change revenue.

## Year 1: a quarter done (one)

```screen
strip 1
# Cost says the library is __@ti1 a quarter done__
[left 40]
image library-start 1:1 w=480
[right]
table In millions | Year 1
- @c1 Costs to date | $2.0
- @c2 Total cost, with __@c1b $6.0 to come__ | ((@c2b=black 8.0))
- @c3 (total) Done | ((@c3b 25%))
- @r1 Revenue, 25% of $12.0 | ((@r1b $3.0))
- @g1 Costs for the year | (2.0)
- @g2 (double) Gross profit | ((@g2b $1.0))
--- @ent
strip 1
# The work __@ti2 creates an asset__
[left 72]
journal The costs, Year 1
- @e1 Dr __@e1b Construction expense__ | 2,000,000
- @e1c Cr Cash, materials, or payables | 2,000,000
journal The revenue, Year 1
- @e2 Dr __@e2b* Contract asset__ | 3,000,000
- @e3 Cr __@e3b Revenue__ | 3,000,000
[right]
image excavator 1:1 w=340
--- @bil
strip 1
# Then the bills __@ti3 use it up__
[left 72]
journal The bills, Year 1
- @b1 Dr __@b1b Accounts receivable__ | 2,500,000
- @b2 Cr __@b2b* Contract asset__ | 2,500,000
journal The city pays, Year 1
- @b3 Dr __@b3b Cash__ | 2,200,000
- @b4 Cr __@b4b Accounts receivable__ | 2,200,000
[right]
image cash 1:1 w=340
--- @bal
strip done 1 @y4 $1.0 million profit
# Where is Year 1's __@ti4 $3.0 million__?
stack max=3 Revenue to date: $3.0 million
- @y1 gray 2.2 __@y1b $2.2 million__ ;; Collected
- @y2 dark 0.3 __@y2b $0.3__ ;; Receivable
- @y3 green 0.5 __@y3b* $0.5 million__ ;; Contract asset
text @y4 One revenue, in __@y4b three places__ on December 31
```

In [ti1] Year 1, [c1] Grizzly spent $2 million, [c2] and it expected to spend [c1b] another $6 million. So the whole job should cost [c2b] $8 million, [c3] and it's [c3b] 25% done. [r1] A quarter of the price is [r1b] $3 million of revenue. [g1] Take away the costs, [g2] and gross profit is [g2b] $1 million. [ent] Now the entries. [e1] The costs go to [e1b] construction expense, [e1c] and the credit is to whatever paid for them. [e2] The revenue goes to [e2b] a contract asset, [e3] with [e3b] revenue on the other side. That asset is [ti2] work that nobody has been billed for. [bil] So each bill [ti3] uses some of it up. [b1] Debit [b1b] accounts receivable for the $2.5 million that Grizzly billed, [b2] and credit [b2b] the contract asset. [b3] When the city pays, debit [b3b] cash, [b4] and credit [b4b] the receivable. [bal] So where did Year 1's [ti4] $3 million of revenue end up? [y1] [y1b] $2.2 million is cash. [y2] [y2b] $300,000 has been billed, but not paid. [y3] And [y3b] $500,000 can't be billed yet, so it's still a contract asset. [y4] That's one revenue, in [y4b] three places.

## Year 2: a new estimate (two)

```screen
strip 2
# In Year 2, __@ti1=yellow the estimate changes__
[left 40]
image library-walls 1:1 w=480
[right]
big @s1 Steel and labor __@s1b=yellow cost more__
list plain
- @s2 Total expected cost: // __@s2b $8 million__, and now __@s2c* $10 million__
- @s3 The price: __@s3b still $12 million__
--- @sch
strip 2
# Start over, with __@ti2 the latest total__
table In millions | Year 1 | Year 2
- @c1 Costs to date | $2.0 | ((@c1b=black $7.0))
- @c2 Total expected cost | 8.0 | ((@c2b=black 10.0))
- @c3 (total) Done | 25% | ((@c3b 70%))
- @c4 Revenue to date | $3.0 | ((@c4b $8.4))
- @c5 Less earlier years | 0 | ((@c5b=black (3.0)))
- @c6 (double) Revenue for the year | $3.0 | ((@c6b $5.4))
--- @prf
strip done 2 @g3 $0.4 million profit
# More work, and __@ti3=yellow less profit__
columns h=310 $ max=5.4
- (legend) green Revenue
- (legend) gray Costs
- @g1 Year 1 | 3.0 | 2.0
- @g2 Year 2 | 5.4 | 5.0
text @g3 In millions. Gross profit fell from $1.0 to __@g3b* $0.4__.
```

In Year 2, the walls go up, [ti1] and the estimate changes. [s1] Steel and labor [s1b] cost more. [s2] The whole job was going to cost [s2b] $8 million, and now, it's [s2c] 10. [s3] The city's price [s3b] doesn't move. [sch] So start over, with [ti2] the latest total. [c1] Costs to date are [c1b] $7 million, [c2] out of [c2b] 10, [c3] and the library is [c3b] 70% done. [c4] 70% of the price is [c4b] $8.4 million of revenue to date. [c5] Year 1 already recorded [c5b] 3 of it, [c6] and that leaves [c6b] $5.4 million for Year 2. [prf] Now look at the profit. [g1] Year 1 earned $3 million, and it cost 2. [g2] Year 2 earned $5.4 million, but it cost 5. [g3] So Grizzly did [ti3] much more work, and its profit fell to [g3b] $400,000.

## Where the other $600,000 went (catch)

```screen
strip 2
# Half of the job, but __@ti1=yellow not half of the price__
[left 40]
image magnifier 1:1 w=460
[right]
table Year 2 alone, in millions |
- @h1 Its share, $5.0 ÷ $10.0 | ((@h1b 50%))
- @h2 Half of the $12.0 price | ((@h2b=black $6.0))
- @h3 Its revenue | ((@h3b=black 5.4))
- @h4 (double) Missing | ((@h4b $0.6))
--- @old
strip 2
# Look at __@ti2 Year 1's work__ again
stack max=3 At $8 million, it was 25% of the job
- @o1 gray 3.0 __@o1b $3.0 million__ ;; What Year 1 recorded
stack max=3 At $10 million, it is __@o2b 20%__
- @o2 green 2.4 __@o2c $2.4 million__ ;; What it really earned
- @o3 (hatch) 0.6 __@o3b=yellow $0.6 million__ ;; Too much
--- @cum
strip 2
# Year 2 pays for __@ti3 the difference__
bridge h=330 $
- @k1 (start) Year 2's // own work | 6.0
- @k2 Year 1's // extra | ((@k2b -0.6))
- @k3 (total) Year 2's // revenue | ((@k3b=black 5.4))
note @k4 A cumulative catch-up ;; It all goes in the year of the new estimate. __@k5* Year 1 is not restated.__
```

But something looks wrong. [h1] In Year 2, Grizzly spent 5 of the $10 million, so it did [h1b] half of the job. [h2] Half of the price is [h2b] $6 million. [h3] And Year 2 got only [h3b] $5.4 million. [ti1] [h4] So where's the other [h4b] $600,000? [old] Look at [ti2] Year 1 again. [o1] When the job was going to cost $8 million, Year 1's work was a quarter of it, worth [o1b] $3 million. [o2] But out of $10 million, the same work is only [o2b] 20%. That's worth [o2c] $2.4 million, [o3] so Year 1 recorded [o3b] $600,000 too much. [cum] And [ti3] Year 2 has to give it back. [k1] It earned $6 million of its own, [k2] less [k2b] the $600,000, [k3] and that's [k3b] our $5.4 million. [k4] This is the cumulative catch-up: the whole effect goes in the year of the new estimate, and [k5] Year 1 isn't restated, because its estimate was fine for what Grizzly knew then.

## When the bills run ahead (ahead)

```screen
strip 2
# Year 2's bills: __@ti1 $6.7 million__
stack max=6.7 What the bills are for
- @a2 gray 5.9 __@a2b $5.9 million__ ;; Work already done: $0.5 from Year 1, and __@a2c $5.4 from Year 2__
- @a3 (hatch) 0.8 __@a3b* $0.8__ ;; Not built
text @a4 Billed for work it has not done: __@a4b=yellow* Grizzly Inc. owes the city__
--- @ent
strip 2
# One bill, __@ti2 two credits__
[left 68]
journal The bills, Year 2
- @e1 Dr Accounts receivable | 6,700,000
- @e2 Cr __@e2b Contract asset__ | 5,900,000
- @e3 Cr __@e3b* Contract liability__ | 800,000
[right]
image waiting-bill 1:1 w=360
--- @tac
strip 2
# Think of it as __@ti3 one account__
[left 58]
tacct The library contract, in millions
- @x1 left Year 1 work | 3.0
- @x2 right Year 1 bills | 2.5
- @x3 left Year 2 work | 5.4
- @x4 right Year 2 bills | 6.7
- @x5 right (total) Balance | ((@x5b 0.8))
[right]
list plain
- @z1 On the left: __@z1b a contract asset__
- @z2 On the right: __@z2b a contract liability__
- @z3 Never __@z3b=yellow* both at once__
```

Now the second track. In Year 2, Grizzly sent [ti1] $6.7 million of bills. How much of that had it earned? [a2] There was $500,000 of work left over from Year 1. [a2c] Year 2 added $5.4 million of its own. So that's [a2b] $5.9 million. [a3] The last [a3b] $800,000 is for work that it hasn't done yet. [a4] So for that part, [a4b] Grizzly owes the city. [ent] One set of bills, and [ti2] two credits. [e1] Debit accounts receivable for all of it. [e2] Credit [e2b] the contract asset for the $5.9 million that was waiting, [e3] and credit [e3b] a contract liability for the other $800,000. [tac] If that feels like a lot, think of the contract as [ti3] one account. [x1] Revenue goes on the left, [x2] and bills go on the right. [x3] After Year 2, [x4] there's more on the right, [x5] by [x5b] $800,000. [z1] When the balance is on the left, call it [z1b] a contract asset. [z2] On the right, call it [z2b] a contract liability. [z3] One contract never has [z3b] both.

## Year 3: back to zero (three)

```screen
strip 3
# In Year 3, __@ti1 the library is finished__
table In millions | Year 1 | Year 2 | Year 3
- @c1 Done | 25% | 70% | ((@c1b 100%))
- @c2 Revenue to date | $3.0 | $8.4 | ((@c2b=black $12.0))
- @c3 (total) Revenue for the year | $3.0 | $5.4 | ((@c3b $3.6))
- @c4 Costs for the year | (2.0) | (5.0) | (3.0)
- @c5 (double) Gross profit | $1.0 | $0.4 | ((@c5b $0.6))
--- @chk
strip 3
# __@ti2 Two checks__ prove the schedule
[left 40]
image new-library 1:1 w=480
[right]
eq @v1 $3.0 + $5.4 + $3.6 | @v1b **= $12.0**
text @v1c Revenue adds up to __@v1d* the price__
eq @v2 $1.0 + $0.4 + $0.6 | @v2b **= $2.0**
text @v2c Profit adds up to // __@v2d* the price, less the real cost__
--- @zer
strip done 3 @w4 $0.6 million profit
# The balance sheet goes __@ti3 back to zero__
table December 31, in millions | Year 1 | Year 2 | Year 3
- @w1 Contract asset | ((@w1b $0.5)) | |
- @w2 Contract liability | | ((@w2b $0.8)) |
- @w3 Accounts receivable | $0.3 | $0.7 |
- @w4 (total) Left to settle | | | ((@w4b None))
```

In Year 3, Grizzly spends the last $3 million, and [ti1] the library is finished. [c1] It's [c1b] 100% done, [c2] so revenue to date is [c2b] the whole $12 million. [c3] Take away what's already recorded, and Year 3 gets [c3b] $3.6 million. [c4] It cost 3, [c5] so the profit is [c5b] $600,000. [chk] Now, [ti2] two checks. [v1] Add up the revenue of all three years, [v1b] and you get $12 million. [v1c] That's [v1d] the price. [v2] Add up the profit, [v2b] and you get 2. [v2c] That's [v2d] the price, less what the library really cost. [zer] And the balance sheet? [w1] The contract asset was [w1b] $500,000 after Year 1. [w2] Then it was a liability of [w2b] $800,000. [w3] By the end of Year 3, every bill has been sent and paid, [w4] so [ti3] [w4b] nothing is left.

## If nobody changes the estimate (late)

```screen
strip off
# What if the new total __@ti1=yellow stayed in a drawer__?
[left 40]
image hidden-paper 1:1 w=480
[right]
table Year 2, in millions | Latest | Old
- @d1 Total cost | $10.0 | ((@d1b=black $8.0))
- @d2 Done | 70% | ((@d2b=black 87.5%))
- @d3 (total) Gross profit | $0.4 | ((@d3b $2.5))
--- @cmp
# The old estimate __@ti2 only moves the bad news__
svg h=560
<path d="M40 340H1540" fill="none" style="stroke:var(--line);stroke-width:2" />
<g data-at="q1"><column x="110" y="220" width="150" height="120" class="green" /><text class="ax" x="185" y="196" text-anchor="middle">$1.0</text><column x="290" y="220" width="150" height="120" class="gray" /><text class="ax" x="365" y="196" text-anchor="middle">$1.0</text><text x="275" y="400" text-anchor="middle" font-weight="500">Year 1</text></g>
<g data-at="q2"><column x="600" y="292" width="150" height="48" class="green" /><text class="ax" x="675" y="268" text-anchor="middle">$0.4</text><column x="780" y="40" width="150" height="300" class="gray" /><text class="ax" x="855" y="16" text-anchor="middle">$2.5</text><text x="765" y="400" text-anchor="middle" font-weight="500">Year 2</text></g>
<g data-at="q3"><column x="1090" y="268" width="150" height="72" class="green" /><text class="ax" x="1165" y="244" text-anchor="middle">$0.6</text><path d="M1270 340H1420V520H1270Z" style="fill:var(--track)" /><path d="M1270 520H1420" fill="none" style="stroke:var(--quiet);stroke-width:4" /><text class="ax" x="1345" y="560" text-anchor="middle" ring="q3b">($1.5)</text><text x="1165" y="400" text-anchor="middle" font-weight="500">Year 3</text></g>
<g data-at="q1"><rect x="110" y="470" width="30" height="30" rx="4" style="fill:var(--green)" /><text class="ax" x="156" y="497">Latest estimate</text><rect x="430" y="470" width="30" height="30" rx="4" style="fill:var(--ahead)" /><text class="ax" x="476" y="497">Old estimate</text></g>
</svg>
small Gross profit, in millions. Both add up to $2.0.
--- @flu
# What the SEC found at __@ti3 Fluor Corporation__
[left 38]
image factory 1:1 w=460
[right]
big @u1 A plant, for a fixed __@u1b $245 million__
list plain
- @u2 It left out costs that it __@u2b=yellow knew about__, // or should have
- @u3 So a losing contract __@u3b=yellow did not show its loss__
- @u4 Net earnings for 2018 // were overstated by __@u4b* $43 million__
- @u5 It settled, __@u5b without admitting or denying__ it
small SEC order, Fluor Corporation, September 2023
```

Everything rests on that estimate. So what if, in Year 2, Grizzly knew about the $10 million, [ti1] and kept quiet? [d1] With [d1b] the old total, [d2] the library looks [d2b] 87.5% done, [d3] and Year 2 shows a profit of [d3b] $2.5 million. [cmp] But the library still costs $10 million. [q1] Year 1 is the same, [q2] Year 2 looks wonderful, [q3] and then Year 3 has [q3b] a loss of $1.5 million. The old estimate [ti2] only moves the bad news. And hiding what you know isn't a change in estimate. It's an error. [flu] [ti3] Fluor Corporation had one. [u1] In 2015, it took a job to build a plant for the U.S. Army, for a fixed [u1b] $245 million. [u2] Later, the SEC found that Fluor had left out costs that it [u2b] knew about, or should have. [u3] So a contract that was losing money [u3b] didn't show its loss. [u4] In 2018 alone, it overstated its net earnings by [u4b] $43 million. [u5] Fluor settled [u5b] without admitting or denying it, and it restated its results.

## A wall in the wrong place (waste)

```screen
# Year 1 again, with __@ti1=yellow one mistake__
[left 40]
image wrong-wall 1:1 w=480
[right]
big @m1 This time, Year 1 costs __@m1b $2.4 million__
list plain
- @m2 __@m2b $0.4 million__ went into a wall // that had to come down
- @m3 Does it count __@m3b=yellow* as progress__?
--- @cnt
# It is an expense, but __@ti2=yellow not progress__
[left 66]
table Year 1, in millions | As planned | With the wall
- @j1 Costs that count | $2.0 | ((@j1b=black $2.0))
- @j2 Done | 25% | ((@j2b 25%))
- @j3 Revenue | $3.0 | ((@j3b $3.0))
- @j4 All the costs | (2.0) | ((@j4b=black (2.4)))
- @j5 (double) Gross profit | $1.0 | ((@j5b $0.6))
[right]
image demolition 1:1 w=400
```

Not every cost counts, either. Go back to Year 1, [ti1] and add one mistake. [m1] Now Grizzly spends [m1b] $2.4 million, [m2] because [m2b] $400,000 went into a wall in the wrong place, and it had to come down. [m3] Is that [m3b] progress? [cnt] No. The city has nothing more to show for it, so leave out [ti2] the cost of a big mistake that the price didn't allow for. [j1] The costs that count are still [j1b] $2 million. [j2] The library is still [j2b] 25% done, [j3] and revenue is still [j3b] $3 million. [j4] But all [j4b] $2.4 million is expense, [j5] so profit drops to [j5b] $600,000.

## When the whole job loses money (loss)

```screen
# What if the new total were __@ti1=yellow $13 million__?
[left 40]
image worried 1:1 w=460
[right]
table At the end of Year 2, in millions |
- @i1 Expected loss, $12.0 - $13.0 | ((@i1b=black ($1.0)))
- @i2 Take back Year 1's profit | ((@i2b=black (1.0)))
- @i3 (double) Year 2 reports | ((@i3b ($2.0)))
--- @bom
# A loss __@ti2 does not wait for the work__
logo northrop-grumman
[left 40]
image covered-plane 1:1 w=500
[right]
big @b1 The first five batches // of the B-21 stealth bomber
list plain
- @b2 Their prices are __@b2b largely fixed__
- @b3 Late 2023: __@b3b=yellow a $1.56 billion loss__
- @b4 Early 2025: __@b4b=yellow $477 million more__
small Northrop Grumman's Forms 10-K, // 2023 and 2025
```

One last change. At the end of Year 2, say that the new total isn't $10 million, [ti1] but 13. [i1] Now the whole job will lose [i1b] $1 million, and all of it gets recorded right away. [i2] Year 2 also takes back [i2b] the $1 million that Year 1 recorded, [i3] so it reports a loss of [i3b] $2 million. [bom] Northrop Grumman did this with [b1] the B-21, a stealth bomber for the U.S. Air Force. [b2] The first five batches have prices that are [b2b] largely fixed. [b3] At the end of 2023, it expected to lose money on them, and it recorded [b3b] $1.56 billion [ti2] at once, for planes that'll be built through about the end of the decade. [b4] In early 2025, the estimate got worse, and it recorded [b4b] $477 million more.

## The whole contract on one screen (recap)

```screen
# One schedule, a year at a time
recap
- @r1 :calculator: Progress | @r1b Costs to date, over __@z1* the latest total__
- @r2 :calendar-days: Revenue for the year | @r2b The total so far, __@z2* less earlier years__
- @r3 :history: A new estimate | @r3b The whole catch-up, __@z3* this year__
- @r4 :hammer: Work ahead of the bills | @r4b __@z4* A contract asset__
- @r5 :receipt: Bills ahead of the work | @r5b __@z5* A contract liability__
- @r6 :flag: The end | @r6b The price, the real cost, and __@z6* zero__
```

Here's the whole contract. [r1] Progress is [r1b] costs to date, divided by [z1] the latest total. [r2] Revenue for the year [r2b] is the total so far, [z2] less earlier years. [r3] A new estimate [r3b] puts the whole catch-up [z3] in this year. [r4] Work ahead of the bills [r4b] is [z4] a contract asset. [r5] Bills ahead of the work [r5b] are [z5] a contract liability. [r6] And at the end, [r6b] the revenue is the price, the profit is what's left after the real cost, and the balance sheet is back to [z6] zero.

## Where to go next (outro)

[links] So the next time you walk past a half-built library, remember that somebody is estimating what it'll cost, and this year's profit depends on the answer. [next] In the next video, we'll sort the three lines that a contract can leave on the balance sheet: a contract asset, a receivable, or a contract liability.
