---
number: 11.4
title: Cash flow hedge: // a variable-rate loan and a swap
subtitle: The gain that has to wait
bear: hourglass
years: as recorded
---

## A cost from a contract that is gone (hook)

```screen
# The contracts ended, but the cost did not
[left 44]
image plane 1:1 w=440
[right]
cap Southwest Airlines, June 30, 2025
table
- @a Fuel hedges | Ended
- @b In AOCI | About $209 million
- @c To fuel expense | Through 2027
```

In the second quarter of 2025, Southwest Airlines ended the last of its fuel hedges. [a] The contracts are closed. [b] But at the end of June, about $209 million from those contracts was still sitting in equity. [c] Southwest said that it would add to fuel expense later, as the fuel that it had planned for gets bought, all the way through 2027. So how can a contract that's gone raise the cost of fuel two years from now? [title] In this video, we'll follow a loan and a swap for two years, and you'll see why a gain or a loss sometimes has to wait.

## The payments move (loan)

```screen
# Polar does not know what Year 2 will cost
table Polar Inc.'s loan, at SOFR
- @amt Borrowed on January 1, Year 1 | $2,000,000
- @y1 Interest for Year 1, at 4% | $80,000
- @y2 Interest for Year 2 | Not known yet
- @up If SOFR goes up one point | $20,000 more
[left 50]
note @fv Fixed-rate debt ;; Its value moves
[right]
note @cf Variable-rate debt ;; ==@cf+1 Its payments move==
```

Here's Polar Inc. [amt] On January 1, it borrows $2,000,000 for two years. The rate isn't fixed. It's {SOFR|so-fer}, which follows the market, and it resets at the start of each year. [y1] Right now it's 4%, so Year 1's interest is $80,000. [y2] But Year 2? Nobody knows. [up] If {SOFR|so-fer} goes up one point, that's another $20,000. [fv] In the last video, we had a fixed-rate note. Its payments never changed, but its value did. Polar has the opposite problem. [cf] It's the payments that move. And when you hedge payments, it's called a cash flow hedge.

## Pay fixed, receive SOFR (swap)

```screen
# Whatever SOFR does, Polar pays $80,000
[left 66]
chart h=600 x=3..5 y=0..120000:40000 $ xt="3 SOFR at 3%, 4 4%, 5 5%" right=40
- @hi area gray 4,80000 5,100000 5,80000 4,80000
- @lo area gray 3,60000 4,80000 3,80000 3,60000
- @int line dark 3,60000 5,100000 at=3.5,108000 ;; Interest on the loan
- @net line green 3,80000 5,80000 at=3.98,64000 ;; What Polar pays in all
[right]
list plain
- @pay Polar pays 4% ;; Fixed, on $2,000,000
- @get Polar gets SOFR ;; On the same $2,000,000
- @hi At 5%, the swap brings in $20,000
- @lo At 3%, it costs $20,000
image loan 1:1 w=200
```

So Polar goes to a bank, and it signs a swap on the same $2,000,000. [pay] Polar pays the bank a fixed 4%, [get] and the bank pays Polar {SOFR|so-fer}. Now watch what that does. [int] Here's the interest on the loan. It goes up when {SOFR|so-fer} goes up. At 5%, it's $100,000. [hi] But at 5%, the swap pays Polar the extra 1%, and that's $20,000. So Polar is back to $80,000. What if {SOFR|so-fer} drops to 3%? [lo] The interest is only $60,000, but now Polar owes the bank $20,000. So it's $80,000 again. [net] Whatever happens, Polar pays 4%. It gave up the chance of a lower rate, and it got a cost that it can count on.

## The gain comes a year early (early)

```screen
# The swap is worth something before it pays
[left 68]
table December 31, Year 1
- @reset SOFR for Year 2 | 5%
- @rec The swap will pay Polar, in a year | $20,000
- @val (total) What that is worth today | $19,000
[right]
image working-capital-pipes 1:1 w=380
--- @bad
# In earnings, the gain lands in the wrong year
[left 50]
cap @bad If the swap goes to earnings
columns h=430 $ max=110000
- @b1 dark Year 1 | 61000
- @b2 dark Year 2 | 99000
[right]
cap @good What Polar locked in
columns h=430 $ max=110000
- @g1 green Year 1 | 80000
- @g1+0.4 green Year 2 | 80000
```

Now here's the accounting problem. [reset] On December 31, {SOFR|so-fer} resets to 5% for Year 2. [rec] So a year from now, the swap will pay Polar $20,000. [val] Today, that's worth $19,000, and the swap goes on the balance sheet as an asset. So where does the gain go? A derivative's gains normally go straight to earnings. [bad] Try that here. [b1] Take $19,000 off Year 1's interest, and Year 1 looks like $61,000. [b2] And Year 2 looks like $99,000. But Polar never had a cheap year or an expensive one. [good] It locked in 4% for both. [g1] $80,000, and $80,000. The gain isn't wrong. It's just early. It showed up a year before the interest that it's for. So it has to wait.

## Where the gain waits (wait)

```screen
# In Year 1, the gain skips earnings
[left 60]
journal December 31, Year 1
- @dr Dr Interest rate swap | 19,000
- @cr Cr Other comprehensive income | 19,000
[right]
table Year 1
- @i1 Interest expense | $80,000
- @i2 AOCI | $19,000
[full]
note @trap There is no entry for the loan ;; In a fair value hedge, you adjust the debt. ==@trap+4 Here, you leave it alone.==
```

The waiting room is other comprehensive income. [dr] Debit the swap for $19,000, [cr] and credit OCI, not a gain. [i1] So Year 1's interest expense is just the interest, $80,000. The swap didn't settle for anything, because 4% in and 4% out cancel. [i2] And the $19,000 collects in equity, in accumulated OCI. In FAR, that's where the gains on available-for-sale bonds waited. This is the same place. [trap] Now look at what isn't here. In a fair value hedge, you also change the carrying amount of the debt. In a cash flow hedge, you leave the loan alone. So if an answer adjusts the loan, it's describing the other hedge.

## You do Year 2 (try)

```screen
# Now close out Year 2
[left 56]
table
- @f1 Interest rate on the loan | 5%
- @f2 The swap, on January 1 | $19,000
- @f3 The swap, just before it settles | $20,000
list numbers
- @n1 Cash from the swap
- @n2 Interest expense for Year 2
- @n3 What is left in AOCI
[right]
countdown
image banker 1:1 w=290
```

Now you do Year 2. The loan is still $2,000,000. [f1] The rate is 5%. [f2] The swap starts the year at $19,000, [f3] and just before it settles, it's worth the full $20,000. So, three questions. [n1] How much cash does Polar get from the swap? [n2] What's its interest expense for the year? [n3] And what's left in AOCI at the end? [stop] Stop the video here, and work it out. [pause 8]

## The last day of Year 2 (close)

```screen
# The swap settles, but AOCI does not clear itself
[left 50]
tacct Interest rate swap
- @b1 left Start | 19,000
- @u1 left Up | 1,000
- @s1 right Cash | 20,000
- @z1 left (total) End | 0
[right]
tacct AOCI
- @b2 right Start | 19,000
- @u2 right Up | 1,000
- @r1 left Out | 20,000
- @z2 right (total) End | 0
[full]
text @still Settling the swap leaves **$20,000** in AOCI
--- @ent
# It goes where the interest goes
[left 60]
journal December 31, Year 2
- @e1 Dr Other comprehensive income | 20,000
- @e2 Cr Interest expense | 20,000
[right]
table Interest expense | Year 2
- @i1 On the loan | $100,000
- @i2 From AOCI | (20,000)
- (total) @i3 For the year | $80,000
```

Let's go through it. [b1] The swap starts at $19,000, [b2] and so does AOCI. [u1] The swap goes up by one more thousand, [u2] and that goes to OCI, too. [s1] Then the bank pays. 5% less 4%, on $2,000,000, is $20,000 in cash. [z1] And the swap is gone. But look at the other account. [still] There's still $20,000 in AOCI. The cash didn't clear it, and that's the step that people forget. So what does? The interest. [r1] Year 2's interest is an expense now, so the gain can stop waiting, [z2] and AOCI goes to zero. [ent] Here's that entry. [e1] Debit OCI for $20,000, [e2] and credit interest expense. Not a gain. It goes on the same line as the thing that it was hedging. [i1] The loan cost $100,000. [i2] Take off the $20,000, [i3] and interest expense is $80,000.

## One flat line (flat)

```screen
# AOCI holds the gain until its year comes
svg h=640
<column x="280" y="112" width="300" height="278" class="gray" data-at="c1" />
<column x="960" y="112" width="300" height="278" class="gray" data-at="c2" />
<bar x="960" y="42" width="300" height="64" class="hatch" data-at="hat" data-fx="fade" />
<path d="M200 109H1340" stroke="var(--green)" stroke-width="6" pathLength="1000" stroke-dasharray="1000" data-at="line" data-fx="draw" />
<path d="M200 392H1340" stroke="var(--text)" stroke-width="3" />
<text x="430" y="446" text-anchor="middle">Year 1</text>
<text x="1110" y="446" text-anchor="middle">Year 2</text>
<text data-at="c1" data-fx="fade" x="176" y="121" text-anchor="end" font-weight="500">$80,000</text>
<g data-at="hat" data-fx="fade"><text x="1370" y="66" font-weight="500">$20,000</text><text x="1370" y="112" class="ax">Out of AOCI</text></g>
<text x="0" y="560" font-weight="500">AOCI</text>
<trail y="546" stops="t1 280, t2 620, t3 960, t4 1260" />
<text class="sm" data-at="t1" data-fx="fade" x="280" y="612" text-anchor="middle">$0</text>
<text class="sm" data-at="t2" data-fx="fade" x="620" y="612" text-anchor="middle">$19,000</text>
<text class="sm" data-at="t3" data-fx="fade" x="960" y="612" text-anchor="middle">$20,000</text>
<text class="sm" data-at="t4" data-fx="fade" x="1260" y="612" text-anchor="middle">$0</text>
```

Here are both years together. [c1] $80,000 of interest in Year 1. [c2] $100,000 in Year 2, [hat] less the $20,000 that was waiting. [line] And there's your flat line. [t1] Underneath it, AOCI starts with nothing. [t2] It holds $19,000 at the end of Year 1, [t3] and $20,000 by the end of Year 2. [t4] Then the interest arrives, and it lets go.

## What if it is not interest? (when)

```screen
# The copper came in, and the gain still waits
[left 50]
table Panda's copper
- @g Gain on the hedge, in AOCI | $100,000
- @p Paid for the copper | $2,100,000
- @inv Recorded in inventory | ==@inv+1 $2,100,000==
[right]
stack max=100000 The $100,000 gain
- @s green 60000 $60,000 ;; To cost of goods sold
- @w gray 40000 $40,000 ;; Still waiting
[full]
note @no Not $2,000,000 ;; The cost is the price that Panda paid
--- @rule
# Ask when the hedged item reaches earnings
[left 68]
table What was hedged | The amount leaves AOCI
- @r1 Interest on a loan | As the interest is recorded
- @r2 A purchase of inventory | As the inventory is sold
- @r3 A purchase of equipment | As it is depreciated
- @r4 A purchase that probably will not happen | ==@r4+2 Right away==
text @sw Southwest's $209 million is waiting for the fuel
[right]
image bond 1:1 w=380
```

With interest, the wait ends when the interest is recorded. What if you hedge something that you're going to buy? Panda Industries hedges a purchase of copper. [g] By the day that it buys, the hedge has gained $100,000, and that's in AOCI. [p] Panda pays $2,100,000 for the copper, [inv] and that's what goes into inventory. [no] The gain doesn't come off the cost. And it doesn't go to earnings yet, because buying copper isn't an expense. [s] By December, Panda has sold the products that used 60% of it. So 60% of the gain, $60,000, goes to cost of goods sold. [w] The other $40,000 keeps waiting. [rule] So always ask the same question. When does the hedged item reach earnings? [r1] For a loan, it's as the interest is recorded. [r2] For inventory, it's as you sell it. [r3] For equipment, it's as you depreciate it. [r4] And if the purchase probably won't happen at all, there's nothing left to wait for, so the amount goes to earnings right away. [sw] So back to Southwest. Ending the contract didn't empty AOCI. That $209 million is a loss, and it's waiting for the fuel.

## The five things to remember (recap)

```screen
# A cash flow hedge in five lines
recap
- @k1 What moves | @k1b The payments, not the value
- @k2 The swap | @k2b At fair value on the balance sheet
- @k3 Its gain or loss | @k3b To OCI, not to earnings
- @k4 The loan | @k4b No adjustment
- @k5 Out of AOCI | @k5b With the hedged item, on the same line
```

Let's put it together. [k1] In a cash flow hedge, what moves is the payments, [k1b] not the value. [k2] The swap is on the balance sheet [k2b] at fair value, like any derivative. [k3] Its gain or loss [k3b] goes to OCI. [k4] The loan [k4b] doesn't get adjusted. [k5] And the amount comes out of AOCI [k5b] when the hedged item reaches earnings, and it goes on the same line.

## Where to go next (outro)

So when you see a gain in AOCI, don't think of it as extra income. Think of it as early. [links] The full chapter is free on cpabear.com, along with practice questions on all of this. [next] In the next video, we'll work through a full simulation on this, with a three-year loan, a swap that goes up and then comes back down, and the entries for both years. [date] See you there.
