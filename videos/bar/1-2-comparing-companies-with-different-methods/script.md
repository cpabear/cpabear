---
number: 1.2
title: A fair comparison: // LIFO and FIFO, // leased and owned
subtitle: Two companies that only look different
bear: high-five
question: MCQ-BAR-00010
---

## Two lumber yards (hook)

```screen
# Which one is run better?
[left 44]
image two-shops 1:1 w=440
[right]
table | Grizzly | Kodiak
- @gm Gross margin | @gm1 25% | @gm2 23%
- @to Inventory turnover | @to1 5.0 | @to2 7.7
- @cr Current ratio | @cr1 2.0 | @cr2 1.6
```

Here are two lumber yards, across the road from each other. Grizzly, and Kodiak. [gm] Grizzly's gross margin [gm1] is 25%, [gm2] and Kodiak's is only 23. So Grizzly makes more on each board. [to] But Kodiak sells its whole inventory [to2] almost eight times a year, [to1] and Grizzly only does it five times. [cr] Then there's the current ratio. [cr1] Grizzly looks safer, [cr2] and Kodiak looks a little tight. So you could write a nice report. One has better prices, and the other has a better warehouse. And every word of it would be wrong. They sell the same boards, to the same kind of customers, for the same price, and they buy from the same mill. [title] In this video, we'll find out what makes them look different, and put them on the same footing.

## Two ways to count one pile (pile)

```screen
# The same boards, with different costs on them
svg h=390
<g data-at="kod" data-fx="fade"><text x="0" y="36" font-weight="500">Kodiak: LIFO</text><rect x="0" y="64" width="360" height="44" fill="var(--track)" /><rect x="0" y="64" width="360" height="4" fill="var(--quiet)" /><rect x="0" y="118" width="360" height="44" fill="var(--track)" /><rect x="0" y="118" width="360" height="4" fill="var(--quiet)" /><rect x="0" y="172" width="360" height="44" fill="var(--track)" /><rect x="0" y="172" width="360" height="4" fill="var(--quiet)" /><rect x="0" y="226" width="360" height="44" fill="var(--track)" /><rect x="0" y="226" width="360" height="4" fill="var(--quiet)" /><rect x="0" y="280" width="360" height="44" fill="var(--track)" /><rect x="0" y="280" width="360" height="4" fill="var(--quiet)" /><rect x="0" y="334" width="360" height="44" fill="var(--track)" /><rect x="0" y="334" width="360" height="4" fill="var(--quiet)" /></g>
<g data-at="sold" data-fx="fade"><text x="400" y="158" font-weight="500">Sold: $770,000</text><text x="400" y="202" class="ax">The newest costs</text></g>
<g data-at="left" data-fx="fade"><rect x="0" y="280" width="360" height="44" fill="var(--tint)" /><rect x="0" y="280" width="360" height="4" fill="var(--green)" /><rect x="0" y="334" width="360" height="44" fill="var(--tint)" /><rect x="0" y="334" width="360" height="4" fill="var(--green)" /><text x="400" y="334" font-weight="500">Left: $100,000</text><text x="400" y="378" class="ax">Costs from years ago</text></g>
<g data-at="gri" data-fx="fade"><text x="880" y="36" font-weight="500">Grizzly: FIFO</text><rect x="880" y="64" width="360" height="44" fill="var(--track)" /><rect x="880" y="64" width="360" height="4" fill="var(--quiet)" /><rect x="880" y="118" width="360" height="44" fill="var(--track)" /><rect x="880" y="118" width="360" height="4" fill="var(--quiet)" /><rect x="880" y="172" width="360" height="44" fill="var(--track)" /><rect x="880" y="172" width="360" height="4" fill="var(--quiet)" /><rect x="880" y="226" width="360" height="44" fill="var(--track)" /><rect x="880" y="226" width="360" height="4" fill="var(--quiet)" /><rect x="880" y="280" width="360" height="44" fill="var(--track)" /><rect x="880" y="280" width="360" height="4" fill="var(--quiet)" /><rect x="880" y="334" width="360" height="44" fill="var(--track)" /><rect x="880" y="334" width="360" height="4" fill="var(--quiet)" /></g>
<g data-at="sold2" data-fx="fade"><text x="1280" y="270" font-weight="500">Sold: $750,000</text><text x="1280" y="314" class="ax">The oldest costs</text></g>
<g data-at="left2" data-fx="fade"><rect x="880" y="64" width="360" height="44" fill="var(--tint)" /><rect x="880" y="64" width="360" height="4" fill="var(--green)" /><rect x="880" y="118" width="360" height="44" fill="var(--tint)" /><rect x="880" y="118" width="360" height="4" fill="var(--green)" /><text x="1280" y="112" font-weight="500">Left: $160,000</text><text x="1280" y="156" class="ax">This year's costs</text></g>
note @why Lumber costs more every year ;; So it matters which costs are left in the pile
```

In FAR, you learned how one company counts its inventory. Here, we're comparing two that count it differently. [why] Lumber has gone up in price every year. Each yard sold the same number of boards, and each has the same pile left. The only question is which costs go with the boards that are gone. [kod] Kodiak uses LIFO. Last in, first out. [sold] So the newest, highest costs go to cost of goods sold, $770,000. [left] What's left in the pile is priced at what boards cost years ago, $100,000. [gri] Grizzly uses FIFO. [sold2] The oldest costs go out first, and that's $750,000. [left2] The pile is priced at this year's costs, $160,000. It's the same pile. Now go back to the report. Kodiak's margin is lower because its cost of goods sold has the newest prices in it. And its turnover looks fast because you're dividing by a tiny inventory. Nobody in that warehouse is moving any faster.

## The number in the notes (reserve)

```screen
# The LIFO reserve closes the gap
[left 58]
columns h=470 $ stacked
- (legend) gray Inventory on the balance sheet
- (legend) green LIFO reserve
- @g1 Grizzly | 160,000
- @k1 Kodiak | 100,000 | @k2 60,000
[right]
doc Kodiak's LIFO reserve
- @n1 End of Year 1 | $40,000
- (hl@k2) @n2 End of Year 2 | $60,000
text @def Inventory under FIFO, ==@def2 minus inventory under LIFO==
image warehouse 1:1 w=200
```

So how do you compare them? You can't make Grizzly use LIFO, because you don't have its old costs. But you can move Kodiak to FIFO, because Kodiak gives you the number. It's in the notes, and it's called the LIFO reserve. [def] It's what the inventory would be under FIFO, [def2] minus what it is under LIFO. [n1] It was $40,000 at the end of last year, [n2] and it's $60,000 now. [g1] So here's Grizzly's pile, at $160,000. [k1] Here's Kodiak's, at $100,000. [k2] Add the reserve, and they're the same height. That's the balance sheet done. Inventory under FIFO is inventory under LIFO, plus the reserve.

## Only this year's part (cogs)

```screen
# Cost of goods sold moves by the increase alone
[left 68]
stack max=60000 The reserve at the end of Year 2: $60,000
- @old gray 40000 $40,000 ;; Built up before this year
- @new green 20000 $20,000 ;; Added this year
table tight Kodiak's cost of goods sold
- @c1 Under LIFO | $770,000
- @c2 The increase in the reserve | @c2+0.6 (20,000)
- (total) @c3 On a FIFO basis | @c3b! $750,000
[right]
image eoq-order-cycle 1:1 w=380
--- @both
# Now they match
table Kodiak | As reported | On a FIFO basis | Grizzly
- @f1 Gross margin | 23% | @f1b 25% | @f1c 25%
- @f2 Inventory turnover | 7.7 | @f2b 5.0 | @f2c 5.0
- @f3 Current ratio | 1.6 | @f3b 2.0 | @f3c 2.0
```

Now the income statement, and here's where people slip. The reserve is $60,000, so should you take $60,000 off cost of goods sold? No. [old] $40,000 of it was already there when the year began. Those costs went through other years. [new] Only the $20,000 that was added this year went through this year's cost of goods sold. So the balance sheet uses the whole reserve, and the income statement uses the change in it. [c1] Kodiak reported $770,000. [c2] Take off 20. [c3] So what's its cost of goods sold on a FIFO basis? [pause 2] [c3b] $750,000, the same as Grizzly's. [both] Now do the ratios again. [f1] Gross margin [f1b] goes from 23 to 25%. [f1c] That's Grizzly's. [f2] Turnover isn't 7.7. With the reserve added in, Kodiak's inventory averaged $150,000 for the year, so it turned over [f2b] five times, [f2c] the same as Grizzly's. [f3] And, leaving taxes aside, the current ratio [f3b] goes from 1.6 to 2.0. [f3c] There was never anything to explain.

## One rents, and one owns (lease)

```screen
# The yards cost the same, but EBITDA skips only one
stack max=250 Grizzly borrowed and bought its yard
- @w1 gray 100 $100,000 ;; Wages
- @dep green 60 $60,000 ;; Depreciation
- @int green 40 $40,000 ;; Interest
- @pb dark 50 $50,000 ;; Pretax income
stack @kod max=250 Kodiak rents its yard
- @w2 gray 100 $100,000 ;; Wages
- @rent gray 100 $100,000 ;; Operating lease cost
- @pk dark 50 $50,000 ;; Pretax income
--- @fix
# Add the rent back, and they line up
[left 68]
bridge h=440 $
- @e1 (start) Kodiak's EBITDA | 50,000
- @e2 Operating lease cost | +100,000
- @e3 (total) Kodiak's EBITDAR | 150,000
- @e4 (total) Grizzly's EBITDA | 150,000
[right]
image sale-leaseback-building 1:1 w=380
```

There's one more place where these two look different. After you put them on the same footing, each has $250,000 of gross profit to spend. [w1] Grizzly pays $100,000 in wages. It borrowed money and bought its yard, so the yard shows up as [dep] $60,000 of depreciation [int] and $40,000 of interest. [pb] That leaves $50,000. [kod] Kodiak [w2] pays the same wages, and it rents. [rent] Its operating lease costs $100,000. [pk] And that leaves $50,000, too. But analysts often compare EBITDA, which is income before interest, taxes, depreciation, and amortization. We'll build it in 1.6. Look at what that does. For Grizzly, it skips the whole cost of the yard. For Kodiak, it doesn't, because rent isn't one of the letters. So Grizzly's EBITDA is $150,000, and Kodiak's is 50. [fix] The fix is to add the rent back. [e1] Start with 50, [e2] add the $100,000 of operating lease cost, [e3] and you're at $150,000. [e4] That's called EBITDAR, with an R at the end for rent. Watch the kind of lease, though. The cost of a finance lease is amortization and interest, so EBITDA already skips it. Don't add it back twice.

## Before you compare anybody (before)

```screen
# Take out the method, and what is left is real
flow
- @q1 Is inventory counted the same way? | @a1 No > Use the LIFO reserve
- @q2 Do both rent, or both own? | @a2 No > Use EBITDAR
- @q3 Same business, same places? | @a3 No > Find a closer match
- @fin (end) Now the gap is about how they are run
```

So before you compare a company to a competitor, or to an industry average, ask a few questions. [q1] Do they count inventory the same way? [a1] If not, use the reserve. [q2] Do they pay for their buildings the same way? [a2] If not, use EBITDAR. [q3] And are they really in the same business, in the same kinds of places? A company that sells in different countries may have different margins for that reason alone. [a3] If they aren't alike, find a closer match. [fin] Then look at the gap that's left. That part is about how they're run, and that's the part worth writing about.

## What to remember (recap)

```screen
# When prices rise, a LIFO company looks like this
recap
- @r1 Gross margin | @r1b Lower
- @r2 Inventory turnover | @r2b Higher, from the small inventory
- @r3 Current ratio | @r3b Lower
- @r4 To fix the balance sheet | @r4b Add the whole reserve
- @r5 To fix cost of goods sold | @r5b Subtract this year's increase
```

Here's the part to remember. When prices are rising, a LIFO company has [r1] a gross margin that looks [r1b] lower, [r2] a turnover that looks [r2b] higher, [r3] and a current ratio that looks [r3b] lower. To fix it, [r4] on the balance sheet, [r4b] add the whole reserve. [r5] In cost of goods sold, [r5b] take off only this year's increase. And if one rents and one owns, add the rent back.

## One from the book (question)

Now try one from the book. It has two companies that are identical, except that Polar uses LIFO and its competitor uses FIFO. There are no numbers. You need the direction of two ratios, in the right order. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Ask what LIFO does to each half
[left 50]
table tight Under LIFO, with rising prices
- @t1 Cost of goods sold | @t1b Higher
- @t2 Inventory | @t2b Lower
- (total) @t3 Turnover: cost ÷ inventory | @t3b Higher
- @t4 Current assets | @t4b Lower
- (total) @t5 Current ratio | @t5b Lower
[right]
answers
- @x1 Higher; higher ;; Less inventory means fewer current assets
- @ok Higher; lower
- @x3 Lower; higher ;; Both are backward
- @x4 Lower; lower ;; Turnover gets a big top and a small bottom
```

Take each ratio apart. Turnover is cost of goods sold, divided by inventory. [t1] Under LIFO, the newest costs go to cost of goods sold, [t1b] so the top is higher. [t2] The oldest costs stay in inventory, [t2b] so the bottom is lower. [t3] Both of those push turnover [t3b] up. [t4] Now, inventory is a current asset, so current assets [t4b] are lower, and the bills are the same. [t5] So the current ratio [t5b] is lower. [ok] Higher, then lower. [x1] If you said higher for both, you forgot that the smaller inventory also makes current assets smaller. [x3] Lower and then higher has both of them backward. [x4] And if you said lower for both, you had the current ratio, but not the turnover.

## Where to go next (outro)

So before you praise a company, or worry about it, check how it counts. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation that compares a company's ratios with last year's and with its industry's. [next] In the next video, a company's return on equity jumps in one year, and it didn't get any better at anything. We'll take the ratio apart, and see what moved. [date] See you there.
