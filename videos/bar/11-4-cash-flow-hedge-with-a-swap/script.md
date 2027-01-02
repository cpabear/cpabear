---
number: 11.4
title: Cash flow hedge: // a variable-rate loan and a swap
subtitle: The gain that has to wait
bear: hourglass
spoken: shine
links: Derivatives and Hedge Accounting: the chapter, its practice questions, and a simulation
years: as recorded
---

## A cost from a contract that is gone (hook)

```screen
# A cash flow hedge protects __@h0* payments that can change__
[left 40]
image floating-rate-buoy 1:1 w=480
[right]
list plain
- @h1 You __@h1b fix the payment__ now, often with a swap
- @h2 The swap __@h2b gains or loses value__
- @h3 And that gain or loss __@h3b* waits in equity__
--- @sw
# The contracts __@ti0 ended__, but __@ti1=yellow the cost did not__
[left 44]
logo southwest-airlines
image plane 1:1 w=340
[right]
table Southwest Airlines | June 30, 2025
- @a Its fuel hedges | __@a1 Ended__
- @b Still in equity | __@b1* About $209 million__
--- @c
# That loss goes to fuel expense __@ti2 through 2027__
timeline 0..3 pad=70
- @c1 span green 0..3 Added to fuel expense, as the fuel is bought
- @c1 0 June 30, 2025
- @c1 3 End of 2027
text @q So how can a contract that is gone // __@q1* raise the cost of fuel__?
```

A cash flow hedge protects you [h0] from payments that can change. [h1] You [h1b] fix the payment now, often with a swap. [h2] But then the swap itself [h2b] gains or loses value. [h3] And that gain or loss has to [h3b] wait in equity, until the payment is an expense. [pause 0.8] [sw] In the second quarter of 2025, Southwest Airlines [ti0] ended the last of its fuel hedges. [a] The contracts [a1] are closed. [b] But at the end of June, [b1] about $209 million from those contracts was still sitting [ti1] in equity. [c] Southwest said that it would add to fuel expense later, [c1] as the fuel that it had planned for gets bought, [ti2] all the way through 2027. [q] So how can a contract that's gone [q1] raise the cost of fuel two years from now? [title] In this video, we'll follow [loan swap] a loan and a swap [early wait close flat] for two years, and you'll see why [when both] a gain or a loss sometimes has to wait.

## The payments move (loan)

```screen
# Polar Inc. does not know __@ti1 what Year 2 will cost__
table Polar Inc.'s loan | Terms
- @amt Borrowed, for two years | ((@amt1=black $2,000,000))
- @rate The rate, reset each January 1 | __@rate1 SOFR__
- @y1 Interest for Year 1, at 4% | ((@y1b $80,000))
- @y2 Interest for Year 2 | __@y2b=yellow Not known yet__
- @up If SOFR goes up one point | ((@up1 $20,000 more))
[full]
small @rate SOFR: the secured overnight financing rate
--- @fv
# This time, it is __@ti2 the payments__ that move
buckets h=220
- @fv1 ![bond] A fixed-rate note
  - @fv2 The payments __@fv2b never change__
  - @fv3 The value moves: // __@fv3b a fair value hedge__
- @cf ![floating-rate-buoy] A variable-rate loan
  - @cf1 The payments __@cf1b move__
  - @cf2 That makes it // __@cf2b* a cash flow hedge__
```

Here's Polar Inc. [amt] On January 1, it borrows [amt1] $2,000,000 for two years. [rate] The rate isn't fixed. It's {SOFR|so-fer}, [rate1] which follows the market, and it resets at the start of each year. [y1] Right now it's 4%, so Year 1's interest is [y1b] $80,000. [y2] But [ti1] Year 2? [y2b] Nobody knows. [up] If {SOFR|so-fer} goes up one point, that's [up1] another $20,000. [fv] [fv1] In the last video, we had a fixed-rate note. [fv2] Its payments [fv2b] never changed, [fv3] but its value did. [fv3b] Polar has the opposite problem. [cf] [cf1] It's [ti2] the payments [cf1b] that move. [cf2] And when you hedge payments, it's called [cf2b] a cash flow hedge.

## Pay fixed, receive SOFR (swap)

```screen
# Polar Inc. trades SOFR for __@ti1 a fixed 4%__
[left 40]
image swap-partners 1:1 w=500
[right]
big @two A swap, on __@two1 $2,000,000__
list plain
- @pay Polar Inc. pays the bank __@pay1 a fixed 4%__
- @get The bank pays Polar Inc. __@get1 SOFR__
--- @wat
# At 5%, __@ti2 the swap pays the extra__
chart h=560 x=3..5 y=0..120000:40000 $ xt="3 SOFR at 3%, 4 4%, 5 5%" right=520
- @hi area gray 4,80000 5,100000 5,80000 4,80000
- @int line dark 3,60000 5,100000 at=3.45,98000 ;; Interest on the loan
- @i5 (hl@i5+0.4) dot dark 5,100000 at=5.05,103000 ;; $100,000
- @h80 (hl@h80+0.4) dot dark 5,80000 at=5.05,79000 ;; $80,000, after $20,000 // from the swap
--- @low
# At 3%, Polar Inc. __@ti3 pays the bank__
table Polar Inc.'s cost for the year | SOFR at 3%
- @l1 Interest on the loan | ((@l1b=black $60,000))
- @lo Paid on the swap | ((@lo2=black 20,000))
- (total) @net0 In all | ((@net1 $80,000))
--- @fin
# Whatever happens, it pays __@ti4* 4%__
[left 40]
image safe 1:1 w=450
[right]
list plain
- @gv It gave up __@gv1=yellow the chance of a lower rate__
- @got It got __@got1* a cost that it can count on__
```

So Polar goes to a bank, [two] and it signs a swap on the same [two1] $2,000,000. [pay] Polar pays the bank [pay1] [ti1] a fixed 4%, [get] and the bank pays Polar [get1] {SOFR|so-fer}. [wat] Now watch what that does. [int] Here's the interest on the loan. It goes up when {SOFR|so-fer} goes up. At 5%, it's [i5] $100,000. [hi] But at 5%, [ti2] the swap pays Polar the extra 1%, and that's $20,000. So Polar is [h80] back to $80,000. [low] What if {SOFR|so-fer} drops to 3%? [l1] The interest is only [l1b] $60,000, [lo] but now [ti3] Polar owes the bank [lo2] $20,000. [net0] So it's [net1] $80,000 again. [fin] Whatever happens, [ti4] Polar pays 4%. [gv] It gave up [gv1] the chance of a lower rate, [got] and it got [got1] a cost that it can count on.

## The gain comes a year early (early)

```screen
# The swap is worth something __@ti1 before it pays__
table December 31, Year 1 | Amount
- @reset SOFR for Year 2 | ((@reset1=black 5%))
- @rec The swap will pay, in a year | ((@rec1=black $20,000))
- @val (total) What that is worth today | ((@val1 $19,000))
text @as On the balance sheet, it is __@as1 an asset__
text @wh So where does the gain go? __@wh1=yellow Normally, straight to earnings__
--- @bad
# In earnings, the gain lands __@ti2=yellow in the wrong year__
[left 50]
columns h=430 $ max=110000
- @b1 dark Year 1 | ((@b1a=black 61000))
- @b2 dark Year 2 | ((@b2a=black 99000))
[right]
text @b0 Year 1: $80,000 of interest, // less __@b0a the $19,000 gain__
text @b3 Polar Inc. never had a cheap year // __@b3a=yellow or an expensive one__
--- @good
# Polar Inc. __@ti3* locked in 4%__ for both years
[left 50]
columns h=430 $ max=110000
- @g1 green Year 1 | ((@g1a 80000))
- @g2 green Year 2 | ((@g2a 80000))
[right]
text @ea The gain is not wrong. // It is __@ea1 a year early__
text @wa So it has __@wa1* to wait__
```

Now here's the accounting problem. [reset] On December 31, {SOFR|so-fer} [reset1] resets to 5% for Year 2. [rec] So a year from now, the swap will pay Polar [rec1] $20,000. [val] [ti1] Today, that's worth [val1] $19,000, [as] and the swap goes on the balance sheet [as1] as an asset. [wh] So where does the gain go? A derivative's gains normally go [wh1] straight to earnings. [bad] Try that here. [b0] Take [b0a] $19,000 off Year 1's interest, [b1] and Year 1 looks like [b1a] $61,000. [b2] And Year 2 looks like [b2a] $99,000. [b3] But Polar never had a cheap year [ti2] [b3a] or an expensive one. [good] It [ti3] locked in 4% for both. [g1] [g1a] $80,000, [g2] [g2a] and $80,000. [ea] The gain isn't wrong. It's just early. [ea1] It showed up a year before the interest that it's for. [wa] So it has [wa1] to wait.

## Where the gain waits (wait)

```screen
# In Year 1, the gain __@ti1 skips earnings__
journal December 31, Year 1
- @dr Dr __@dr1 Interest rate swap__ | 19,000
- @cr Cr __@cr1 Other comprehensive income (OCI)__ | 19,000
text @room OCI is __@room1* the waiting room__
--- @i1
# So Year 1's interest is __@ti2 just the interest__
table At the end of Year 1 | Amount
- @i1a Interest expense | ((@i1b $80,000))
- @i1c Settlement of the swap, 4% in and 4% out | ((@i1d=black $0))
- @i2 Accumulated OCI (AOCI), in equity | ((@i2a $19,000))
text @afs As in FAR, where gains on available-for-sale bonds __@afs1 waited__
--- @trap
# Look at __@ti3=yellow what is not here__
buckets h=210
- @t1 ![pen-change] A fair value hedge
  - @t2 You __@t2a adjust the debt__
- @t3 ![note-swap] A cash flow hedge
  - @t4 You __@t4a=yellow* leave the loan alone__
text @t5 The loan was adjusted? That is __@t5a the other hedge__
```

[room] The waiting room is [room1] other comprehensive income. [dr] Debit [dr1] the swap for $19,000, [cr] and credit [cr1] OCI, [ti1] not a gain. [i1] [i1a] So Year 1's interest expense is just the interest, [i1b] [ti2] $80,000. [i1c] The swap didn't settle for anything, because 4% in and 4% out [i1d] cancel. [i2] And the [i2a] $19,000 collects in equity, in accumulated OCI. [afs] In FAR, that's where the gains on available-for-sale bonds waited. [afs1] This is the same place. [trap] Now look at [ti3] what isn't here. [t1] In a fair value hedge, [t2] you also change [t2a] the carrying amount of the debt. [t3] In a cash flow hedge, [t4] you [t4a] leave the loan alone. [t5] So if an answer adjusts the loan, it's describing [t5a] the other hedge.

## The last day of Year 2 (close)

```screen
# Year 2 has __@ti0 a higher rate__
table Year 2 | Amount
- @f1 Interest on $2,000,000, at 5% | ((@f1a=black $100,000))
- @f2 The swap, on January 1 | ((@f2a=black $19,000))
- @f3 The swap, just before it settles | ((@f3a=black $20,000))
text @f4 Three things are left: // __@f5 the cash__, __@f6 the gain that waits__, and __@f7 the interest__
--- @tt
# The swap settles __@ti1 for $20,000__
[left 50]
tacct Interest rate swap
- @b1 left Start | ((@b1a=black 19,000))
- @u1 left Up | ((@u1a=black 1,000))
- @s1 right Cash | ((@s1a=black 20,000))
- @z1 left (total) End | __@z1a 0__
[right]
tacct AOCI
- @b2 right Start | ((@b2a=black 19,000))
- @u2 right Up | ((@u2a=black 1,000))
[full]
text @s0 5% less 4%, on $2,000,000, is __@s1a $20,000 in cash__
--- @still
# There is still __@ti2=yellow $20,000__ in AOCI
[left 50]
tacct AOCI
- right Start | 19,000
- right Up | 1,000
- @r1 left Out | ((@r1a 20,000))
- @z2 right (total) End | __@z2a 0__
[right]
list plain
- @cl1 The cash __@cl1a=yellow did not clear it__
- @cl2 __@cl2a* The interest__ does
--- @ent
# It goes __@ti3 where the interest goes__
journal December 31, Year 2
- @e1 Dr __@e1a Other comprehensive income (OCI)__ | 20,000
- @e2 Cr __@e2a Interest expense__ | 20,000
text @e3 The same line as __@e3a* the thing that it hedges__
--- @cost
# Year 2 costs __@ti4* $80,000__, too
table Interest expense | Year 2
- @i1 On the loan | ((@i1a=black $100,000))
- @i2 From AOCI | ((@i2a=black (20,000)))
- (total) @i3 For the year | ((@i3a $80,000))
```

Now Year 2. The loan is still $2,000,000, and [ti0] the rate is 5%. [f1] So the interest is [f1a] $100,000. [f2] The swap starts the year [f2a] at $19,000, [f3] and just before it settles, it's worth [f3a] the full $20,000. [f4] So three things are left: [f5] the cash from the swap, [f6] the gain that's waiting, and [f7] the interest expense. [pause 1.5] [tt] Let's go through it. [b1] The swap starts at [b1a] $19,000, [b2] and [b2a] so does AOCI. [u1] The swap goes up by [u1a] one more thousand, [u2] and that goes [u2a] to OCI, too. [s1] Then [ti1] the bank pays. [s0] 5% less 4%, on $2,000,000, is [s1a] $20,000 in cash. [z1] And the swap is [z1a] gone. But look at the other account. [still] There's still [ti2] $20,000 in AOCI. [cl1] The cash [cl1a] didn't clear it, and that's the step that people forget. So what does? [cl2] [cl2a] The interest. [r1] Year 2's interest is an expense now, so the gain [r1a] can stop waiting, [z2] and AOCI goes [z2a] to zero. [ent] Here's that entry. [e1] Debit [e1a] OCI for $20,000, [e2] and credit [e2a] interest expense. Not a gain. [e3] [ti3] It goes on the same line as [e3a] the thing that it was hedging. [cost] [i1] The loan cost [i1a] $100,000. [i2] Take off [i2a] the $20,000, [i3] and interest expense is [i3a] [ti4] $80,000.

## One flat line (flat)

```screen
# AOCI holds the gain __@ti1* until its year comes__
svg h=640
<column x="280" y="112" width="300" height="278" class="gray" data-at="c1" />
<column x="960" y="112" width="300" height="278" class="gray" data-at="c2" />
<bar x="960" y="42" width="300" height="64" class="hatch" data-at="hat" data-fx="fade" />
<path d="M200 109H1340" stroke="var(--green)" stroke-width="6" pathLength="1000" stroke-dasharray="1000" data-at="line" data-fx="draw" />
<path d="M200 392H1340" stroke="var(--text)" stroke-width="3" />
<text data-at="c2" data-fx="fade" x="1110" y="262" text-anchor="middle" font-weight="500">Interest: $100,000</text>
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

Here are both years together. [c1] $80,000 of interest in Year 1. [c2] $100,000 in Year 2, [hat] less the $20,000 that was waiting. [line] And there's your flat line. [t1] Underneath it, AOCI starts with nothing. [t2] It holds $19,000 at the end of Year 1, [t3] and $20,000 by the end of Year 2. [ti1] [t4] Then the interest arrives, and it lets go.

## What if it is not interest? (when)

```screen
# Now hedge __@ti1 something that you will buy__
[left 38]
image goods-received 1:1 w=470
[right]
table Panda Industries' copper | Amount
- @g Gain on the hedge, in AOCI | ((@g1 $100,000))
- @p Paid for the copper | ((@p1=black $2,100,000))
- @inv Recorded in inventory | ((@inv1 $2,100,000))
[full]
text @no The gain __@no1=yellow does not come off the cost__, // and buying copper __@no2=yellow is not an expense__
--- @part
# The gain follows __@ti2* the copper that is sold__
stack max=100000 The $100,000 gain in AOCI
- @s green 60000 __@s1 $60,000__ ;; __@s2 60% of the copper is sold__ // To cost of goods sold
- @w gray 40000 __@w1 $40,000__ ;; Still waiting
--- @rule
# Ask when __@ti3* the hedged item reaches earnings__
table What you hedged | The amount leaves AOCI
- @r1 Interest on a loan | __@r1a As the interest is recorded__
- @r2 A purchase of inventory | __@r2a As the inventory is sold__
- @r3 A purchase of equipment | __@r3a As it is depreciated__
- @r4 A purchase that __@r4b=yellow probably will not happen__ | __@r4a=yellow* Right away__
--- @sw
# Southwest's loss is __@ti4* waiting for the fuel__
[left 44]
logo southwest-airlines
image plane 1:1 w=340
[right]
list plain
- @sw1 The contract __@sw1a ended__
- @sw2 The fuel __@sw2a is not bought yet__
- @sw3 So __@sw3a* $209 million__ stays in AOCI
```

With interest, the wait ends when the interest is recorded. What if you hedge [ti1] something that you're going to buy? Panda Industries hedges a purchase of copper. [g] By the day that it buys, the hedge has gained [g1] $100,000, and that's in AOCI. [p] Panda pays [p1] $2,100,000 for the copper, [inv] and that's [inv1] what goes into inventory. [no] The gain [no1] doesn't come off the cost. And it doesn't go to earnings yet, because [no2] buying copper isn't an expense. [part] By December, Panda has sold [ti2] the products that used 60% of it. [s] So [s2] 60% of the gain, [s1] $60,000, goes to cost of goods sold. [w] The other [w1] $40,000 keeps waiting. [rule] So always ask the same question. [ti3] When does the hedged item reach earnings? [r1] For a loan, it's [r1a] as the interest is recorded. [r2] For inventory, it's [r2a] as you sell it. [r3] For equipment, it's [r3a] as you depreciate it. [r4] And if the purchase [r4b] probably won't happen at all, there's nothing left to wait for, so the amount goes to earnings [r4a] right away. [sw] So back to Southwest. [sw1] Ending the contract [sw1a] didn't empty AOCI. [sw3] That [sw3a] $209 million is a loss, [sw2] [sw2a] and it's [ti4] waiting for the fuel.

## The two swap hedges, side by side (both)

```screen
# The two swaps __@ti1 go opposite ways__
table | Fair value hedge | Cash flow hedge
- @x1 You owe | @x1a __@x1b A fixed rate__ | @x1c __@x1d A variable rate__
- @x2 What moves | @x2a __@x2b The value__ | @x2c __@x2d The payments__
- @x3 The swap | @x3a __@x3b* Receive fixed__ | @x3c __@x3d* Pay fixed__
--- @bks
# And the books __@ti2 treat them differently__
table | Fair value hedge | Cash flow hedge
- @x4 The swap's gain | @x4a __@x4b To earnings__ | @x4c __@x4d* To OCI first__
- @x5 The debt | @x5a __@x5b Adjusted__ | @x5c __@x5d* Left alone__
- @x6 It ends up like | @x6a __@x6b Variable-rate debt__ | @x6c __@x6d* Fixed-rate debt__
```

Questions like to mix up the two swap hedges, so put them [ti1] side by side. [x1] In a fair value hedge, [x1a] you owe [x1b] a fixed rate, [x2] [x2a] so [x2b] the value moves. [x3] [x3a] In the swap, you [x3b] receive fixed. [x1c] In a cash flow hedge, you owe [x1d] a variable rate, [x2c] so [x2d] the payments move. [x3c] And in the swap, you [x3d] pay fixed. [bks] Now [ti2] the books. [x4] The swap's gain goes [x4a] [x4b] to earnings in the first one, [x4c] and [x4d] to OCI in the second. [x5] You adjust [x5a] [x5b] the note, [x5c] and you leave [x5d] the loan alone. [x6] And at the end, [x6a] the fixed-rate note costs the same as [x6b] variable-rate debt, [x6c] and the variable-rate loan costs the same as [x6d] fixed-rate debt.

## The five things to remember (recap)

```screen
# A cash flow hedge in __@ti1 five lines__
recap
- @k1 What moves | @k1b __@k1c* The payments__, not the value
- @k2 The swap | @k2b __@k2c* At fair value__, on the balance sheet
- @k3 Its gain or loss | @k3b __@k3c* To OCI__, not to earnings
- @k4 The loan | @k4b __@k4c* No adjustment__
- @k5 Out of AOCI | @k5b __@k5c* With the hedged item__, on the same line
```

Let's put it [ti1] together. [k1] In a cash flow hedge, what moves is [k1b] [k1c] the payments, not the value. [k2] The swap is on the balance sheet [k2b] [k2c] at fair value, like any derivative. [k3] Its gain or loss [k3b] goes [k3c] to OCI. [k4] The loan [k4b] [k4c] doesn't get adjusted. [k5] And the amount comes out of AOCI [k5b] when [k5c] the hedged item reaches earnings, and it goes on the same line.

## Where to go next (outro)

[links] So when you see a gain in AOCI, don't think of it as extra income. Think of it as early. [next] In the next video, we'll do a longer one. It's a three-year loan, with a swap that goes up and then comes back down, and we'll write every entry.
