---
number: 6.3
title: Simulation: // consolidated taxable income
subtitle: Three incomes, seven notes, and one number at the end
bear: laptop
strip: Who is in | Inside the group | Group totals | The answer
links: This simulation, more like it, and the chapter
---

## Three incomes (hook)

```screen
# Add them up, and you get the wrong answer
[left 54]
doc Separate taxable income ;; Bramblewood group, 2026
- @m1 Bramblewood Holdings | $902,000
- @m2 Bramblewood Foods | 420,000
- @m3 Riverbend Logistics | 160,000
- (total) @m4 Total | $1,482,000
[right]
note @w1 Foods paid Holdings $150,000 ;; It never left the group
note @w2 A fourth company is missing ;; Holdings owns 70% of it
image bakery 1:1 w=280
```

Here's a group that files one return. [m1] The parent made $902,000. [m2] Its food company made $420,000, [m3] and its logistics company made $160,000. [m4] Add them up, and you get $1,482,000. So is that the group's taxable income? It can't be. [w1] Foods paid Holdings a dividend of $150,000, and it's in Holdings' income. But for the group, that money just moved from one pocket to another. [w2] And there's a fourth company that isn't on the list at all. [title] In this simulation, you'll decide who belongs, take out what happened inside the group, and get down to one number.

## What is on the screen (view)

```screen
# Three exhibits, and two parts
[left 68]
shot exam-view.png
- @exh (until@open) box 38,400,1912,208 ;; 1
- @open (until@p1) box 2010,230,936,1400 ;; 1
- @p1 (until@p2) box 1032,910,802,136 ;; 2
- @p2 box 1312,1478,522,220 ;; 3
[right]
list numbers
- @exh Exhibits ;; The long one is the memo
- @p1 Part 1 ;; Pick from a list
- @p2 Part 2 ;; Enter eight amounts
[full]
small Practice exam view. Not affiliated with or endorsed by the AICPA, NASBA, or Prometric.
```

This is the simulation, in our practice exam view. The link is below the video. [exh] There are three exhibits: who owns what, each member's separate income, and a memo. [open] The memo is the long one. It has seven notes, and you have to scroll to see them all. [p1] Part 1 asks how to treat two of the companies. [p2] Part 2 asks for eight amounts. An adjustment that lowers income gets a minus sign, but the two deductions don't.

## Sort the memo first (plan)

```screen
# Seven notes, but only two kinds of work
[left 68]
table Notes in the memo | What to do
- @n1 1. Inventory and 2. Equipment | Take out what's still inside
- @n3 3. Interest and 4. Dividends | See if both sides are there
- @n5 5. Land and 6. Stock sale | Net them for the whole group
- @n7 7. Contributions | One floor, and one cap
text @lab Separate income already ==@lab+2 leaves out notes 5, 6, and 7==
[right]
image oven 1:1 w=360
```

Before you enter anything, sort the memo. The notes come in two kinds. [n1] The first four are mostly about what the members did with each other. For inventory and equipment, you take out the profit that hasn't left the group. [n3] For interest and dividends, you check that both sides are in there. [n5] The last three are totals for the whole group. Gains and losses get netted together, [n7] and the gifts to charity have one floor and one cap. [lab] There's a line under the income exhibit that's easy to miss. It says that separate taxable income leaves out capital gains and losses, contributions, and the dividends-received deduction. So you'll add those in yourself.

## Your turn first (try)

```screen
# Try it before we work it
[left 58]
list numbers
- @go Open the simulation linked below the video
- @time Give yourself about 18 minutes
- @no Fill in every cell before you open **Show Correct Answer**
[right]
countdown Come back when you're done
image foreign-tax-baskets 1:1 w=280
```

Now try it yourself. [go] Open it from the link below, [time] and give yourself about 18 minutes. [no] Fill in every cell before you look at the answers. [stop] Stop the video here, and come back when you're done. [pause 8]

## Part 1: who is in (members)

```screen
strip 1
# 80% is the line, and there's no in-between
svg h=450
<path d="M840 90V140M300 200V140H1380V200M840 140V200" fill="none" stroke="var(--quiet)" stroke-width="3" />
<g><icon name="building-2" x="840" y="0" size="76" /><text x="916" y="50" font-weight="500">Holdings</text></g>
<g data-at="f1"><icon name="shopping-basket" x="300" y="222" size="76" class="green" /><text x="300" y="350" text-anchor="middle" font-weight="500">Foods, 100%</text></g>
<g data-at="r1"><icon name="truck" x="840" y="222" size="76" class="green" /><text x="840" y="350" text-anchor="middle" font-weight="500">Riverbend, 85%</text></g>
<g data-at="t1"><icon name="package" x="1380" y="222" size="76" class="gray" /><text x="1380" y="350" text-anchor="middle" font-weight="500">Tidewater, 70%</text></g>
<text data-at="f1" class="ax" x="300" y="398" text-anchor="middle">Member</text>
<text data-at="r3!" class="ax" x="840" y="398" text-anchor="middle">Member: all of its income</text>
<text data-at="t3!" class="ax" x="1380" y="398" text-anchor="middle">Not a member: its dividends</text>
strip done 1 @t3+1 Tidewater is out
```

Welcome back. Part 1 is ownership, and you need 80% of the votes and the value. [f1] Foods is easy, at 100%. [r1] Holdings has 85% of Riverbend, so it's a member. How much of its income goes on the return? One of the choices says 85% of it. [r3] But a member's income goes in whole, even though somebody else owns the other 15%. [t1] Tidewater is only at 70%, so it's out, and it files its own return. [t3] That makes its dividend an ordinary dividend, from a company outside the group. It goes in income, and it gets a dividends-received deduction. Hold on to that one.

## Goods on the shelf (inventory)

```screen
strip 2
# Take out the profit on what's still inside
[left 68]
stack max=100 Foods' profit on its sales to Holdings: $100,000
- @a gray 70 $70,000 ;; Holdings sold these outside
- @b green 30 $30,000 ;; Still on the shelf
table Part 2 | Enter
- @c Foods' inventory sales | @d! -30,000
[right]
image globe 1:1 w=360
```

Now part 2, and the matching rule. Foods sold goods to Holdings for $400,000, and they cost $300,000. So there's $100,000 of profit, and all of it is in Foods' separate income. [a] Holdings sold 70% of the goods to real customers, so that much of the profit counts. [b] The other 30% is still on the shelf. [c] So you take out $30,000, [d] with a minus sign. If you took out the whole $100,000, you forgot about the goods that were sold.

## The equipment (equipment)

```screen
strip 2
# One year of five has gone by
[left 68]
blocks 5 ;; 2026 | 2030
- @y green 1
table tight Holdings' gain on the equipment | Amount
- @g1 In its separate income | $40,000
- @g2 Riverbend's extra depreciation for 2026 | (8,000)
- (total) @g3 Still waiting, so enter it as a minus | ==@g4 $32,000==
[right]
image passport 1:1 w=360
```

Next, Holdings sold a machine to Riverbend, and it had a gain of $40,000. [g1] That's all in Holdings' income, too. Riverbend isn't going to resell the machine, it's going to use it. So the gain comes in as Riverbend takes the extra depreciation. [y] The memo gives it to you: five years, at $8,000 a year. [g2] So $8,000 of the gain counts in 2026, [g3] and the other $32,000 has to wait. [g4] That's what you take out. If you entered 40,000, you left out the first year.

## Interest and a dividend (sides)

```screen
strip 2
# Look for the other side
table Paid to Holdings | Holdings has | The payer has | Enter
- @i Interest, from Riverbend | $20,000 | @i2 ($20,000) | @i3! 0
- @v Dividend, from Foods | 150,000 | @v2 0 | @v3! -150,000
strip done 2 @sum $212,000 comes out
```

Two more payments went on inside the group. [i] Riverbend paid Holdings $20,000 of interest. That's income for Holdings, [i2] and it's a deduction for Riverbend. Both sides are already in there, so they cancel. [i3] Enter zero. If you take out just the income, you've counted Riverbend's deduction for nothing. [v] The dividend looks the same, but it isn't. Holdings has $150,000 of income, [v2] and Foods has no deduction, because nobody deducts a dividend. There's nothing to cancel it. [v3] So it all comes out. And don't take a dividends-received deduction on it, too. It's already gone. [sum] All together, $212,000 comes out.

## The land comes back (land)

```screen
strip 3
# This is the year that the land leaves
timeline 0..10 pad=190
- @l1 0 2015 ;; Riverbend buys it for $160,000
- @s1 span green 0..6.25 Riverbend's $50,000
- @l2 6.25 2025 ;; Holdings pays $210,000
- @s2 span gray 6.25..10 Holdings' $30,000
- @l3 10 October 2026 ;; A stranger pays $240,000
table tight Net capital gain | Amount
- @k1 The land: both gains | $80,000
- @k2 Foods' stock loss | (20,000)
- (total) @k3 Enter | @k3b! $60,000
```

Now the group totals, and the land first. [l1] Riverbend bought it in 2015 for $160,000. [l2] In 2025, it sold the land to Holdings for $210,000, and that $50,000 gain waited. [l3] Then in October of 2026, Holdings sold it to a stranger for $240,000. It's outside. So what counts this year? [s1] The $50,000 that was waiting, [s2] and Holdings' own $30,000. [k1] That's $80,000. And the check is quick. One company would've paid $160,000 and sold for $240,000. [k2] Foods also has a $20,000 capital loss on some stock. On its own, it couldn't use that loss this year, because it has no gains. But here, you net everybody together. [k3] [k3b] So it's $60,000. If you only counted Holdings' part, you'd have $10,000.

## One floor for everybody (charity)

```screen
strip 3
# First, the income that the 1% is based on
table tight Before charity and the DRD | Amount
- @b1 The three members | $1,482,000
- @b2 Inside the group | (212,000)
- @b3 Net capital gain | 60,000
- (total) @b4 Adjusted income | $1,330,000
--- @gift
strip 3
# The first $13,300 of gifts doesn't count
stack max=55 Gifts from Holdings and Foods: $55,000
- @c1 gray 13.3 $13,300 ;; Below the 1% floor
- @c2 green 41.7 $41,700 ;; Deducted
table Part 2 | Based on $1,330,000 | Enter
- @cap The 10% cap | $133,000, so there's room |
- @c1 The 1% floor | $13,300 | 
- @c3 Charitable deduction | $55,000 - $13,300 | @c3! 41,700
```

The gifts to charity depend on the group's income, so work that out first. [b1] Start with the three members, [b2] take out the $212,000, [b3] and add the capital gain. [b4] That's $1,330,000. The regulations call it adjusted consolidated taxable income, and it's before the charitable deduction and the dividends-received deduction. [gift] Holdings gave $30,000, and Foods gave $25,000. So that's $55,000 for the group. [cap] The cap is 10% of income, and they're nowhere near it. [c1] But starting in 2026, a corporation's gifts only count above a floor of 1%. Here, that's $13,300. [c2] So the deduction is $41,700. [c3] The floor applies once, to the group, and not to each member.

## Tidewater's dividend (drd)

```screen
strip 3
# Tidewater's dividend is still in there
[left 70]
eq $80,000 | @d1 × 65% | @d2! **= $52,000**
table Holdings owns | Its dividend | The deduction
- @t1 70% of Tidewater | Stays in income | 65%
- @t2 100% of Foods | Already taken out | None
strip done 3 @d2+2 Three totals
[right]
image milk-dividend 1:1 w=340
```

Now go back to Tidewater. It paid Holdings $80,000, and that's in Holdings' income. [t1] Holdings owns 70% of it. REG taught that when you own at least 20%, but less than 80%, the deduction is 65%. [d1] [d2] So that's $52,000. [t2] Foods' dividend gets nothing here, because you already took it out. There's also a limit, based on taxable income, but this group makes far too much for that to matter.

## One number (total)

```screen
strip 4
# Now bring it down to one number
[left 68]
table Consolidated taxable income | Amount
- @z1 Adjusted income | $1,330,000
- @z2 Charitable deduction | (41,700)
- @z3 Dividends-received deduction | (52,000)
- (total) @z4 Enter | @z4b! ==@z4b+0.6 $1,236,300==
strip done 4 @z4b $1,236,300
[right]
image donation-jar 1:1 w=360
--- @later
strip 4
# $62,000 of gain is only waiting
table Still inside at the end of 2026 | Amount | When it counts
- @q1 Goods on Holdings' shelf | $30,000 | When they're sold
- @q2 The equipment | 32,000 | $8,000 a year, through 2030
- (total) @q3 Total | $62,000 |
```

And now the last line. [z1] Start with $1,330,000. [z2] Take off the charitable deduction, [z3] and the dividends-received deduction. [z4] [z4b] It's $1,236,300. At 21%, the tax is $259,623. [later] Before you move on, ask yourself what's still waiting. [q1] There's $30,000 on the shelf, [q2] and $32,000 in the equipment. [q3] So $62,000 of gain isn't on this return, and it'll be on a later one. Nothing was forgiven. In real life, somebody has to keep a list, or next year's return will be wrong.

## Five habits (recap)

```screen
# For any consolidated income problem
[left 66]
recap
- @r1 Decide who is in | @r1b 80%, and then all of the income
- @r2 Take out what's still inside | @r2b Only the part that hasn't left
- @r3 Look for the other side | @r3b Interest cancels, dividends don't
- @r4 Look back a year | @r4b An old gain may count now
- @r5 Do the limits last | @r5b Once, on group totals
[right]
image ship 1:1 w=360
```

So here's what to take to the next one. [r1] Decide who's in, [r1b] and then bring in all of their income. [r2] Take out the profit that's still inside, [r2b] and only that part. [r3] For a payment, look for the other side. [r3b] Interest cancels, and a dividend doesn't. [r4] Look back a year, [r4b] because an old gain may finally count. [r5] And do the limits last, [r5b] once, for the whole group.

## Where to go next (outro)

That's a whole consolidated return, from three incomes down to one. [links] This simulation is free on cpabear.com, along with more like it, and the full chapter. [next] In the next video, we leave the country. We'll meet a foreign company with work to do here, and find out which of its income the U.S. can tax. [date] See you there.
