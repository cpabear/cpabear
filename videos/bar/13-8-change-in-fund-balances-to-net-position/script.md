---
number: 13.8
title: Simulation: from the change in fund balances // to the change in net position
subtitle: Maple Hollow County, ten lines to fill in
bear: checklist
strip: Assets | Bonds | Zeros | Workers | Taxes | Total
links: This simulation, more like it, and the chapter
---

## One sale, three numbers (hook)

```screen
# Which number goes on the line?
[left 50]
table Used road equipment | Amount
- @p Sold for | $85,000
- @b Book value | 120,000
- (total) @l Loss | -$35,000
[right]
doc The reconciliation ;; For the year
- @d1 Capital outlay | 7,800,000
- @d2 Depreciation | (4,350,000)
- @q Sale of road equipment | ==@q+0.5 ?==
image npv-cash-ladder 1:1 w=200
```

Maple Hollow County sold some used road equipment. [p] It got $85,000. [b] The equipment still had a book value of $120,000, [l] so the county lost $35,000. That part's easy. Now you're filling in the county's reconciliation. [d1] A few lines are done already, [d2] and yours is next. [q] It says "sale of road equipment." What goes there? A lot of people put in the loss, and a lot of people are wrong. [title] In this video, we'll work the whole simulation, and the same two questions will get us through every line.

## What is on the screen (view)

```screen
# Know where everything is before you start
[left 68]
shot exam-view.png
- @exh (until@open) box 38,400,1912,208 ;; 1
- @open (until@sign) box 2010,230,936,1400 ;; 1
- @sign (until@done) box 210,900,1560,212 ;; 2
- @done box 134,1272,1700,340 ;; 3
[right]
list numbers
- @exh Exhibits ;; What the funds did, and what they left out
- @sign Directions ;; Minus signs, and zeros
- @done Five lines are done ;; Ten are yours
[full]
small Practice exam view. Not affiliated with or endorsed by the AICPA, NASBA, or Prometric.
```

This is the simulation, in our practice exam view. It's linked below the video. [exh] There are three exhibits. The first is the operating statement of the governmental funds, so it tells you what the funds did. [open] This one has the notes on capital assets and debt, and there's an email with everything else. Those two tell you what the funds left out. [sign] Read the directions, because they decide your signs. If a line makes the change in net position smaller, put a minus in front of it. And if a line doesn't belong there at all, enter zero. So some of them might be zero. [done] The first five lines are already filled in, and the other ten are yours.

## Two questions for every line (plan)

```screen
# Ask what each side did to the year
eq @e1 Government-wide | @e2 - The funds | @e3 = The line
table Millions | The funds | Government-wide | The line
- @a Capital outlay | @a1 -7.8 | @a2 0 | @a3 +7.8
- @b Depreciation | @b1 0 | @b2 -4.35 | @b3 -4.35
- @c Principal repaid | @c1 -2.6 | @c2 0 | @c3 +2.6
```

In the last video, we compared two balances, on the last day of the year. This time, it's the whole year. We start with the change in fund balances, and we end with the change in net position. So for each line, ask two questions. [e2] What did this do to the year in the funds? [e1] And what did it do in the government-wide statements? [e3] The difference is the line. Let's test that on the lines that are done. [a] Capital outlay. [a1] The funds spent $7.8 million. [a2] Government-wide, buying a road isn't a cost, because the county still has the road. [a3] So the line puts all of it back. [b] Depreciation is the other way around. [b1] The funds don't have any, [b2] and government-wide, it's a cost of $4.35 million, [b3] so it comes off. [c] And principal. [c1] The funds spent $2.6 million, [c2] but paying back debt isn't a cost, [c3] so it goes back, too.

## Your turn first (try)

```screen
# Try it before we work it
[left 58]
list numbers
- @go Open the simulation linked below the video
- @time Give yourself about 20 minutes
- @no Finish every line before you open **Show Correct Answer**
[right]
countdown Come back when you're done
image statehouse 1:1 w=290
```

Try the simulation yourself first. That's how you'll find out which lines you really know. [go] Open it from the link below. [time] Give yourself about 20 minutes, [no] and fill in every line before you look at the answers. [stop] Stop the video here, and come back when you're done. [pause 8]

## The equipment and the land (assets)

```screen
strip 1
# Take out the cash, and then take the loss
[left 68]
bridge h=380 $
- @s (start) In the funds | 85000
- @c The cash | -85000
- @l The loss | -35000
- @e (total) Government-wide | -35000
note @ln! The line is -$120,000 ;; @bv The same as the book value of what was sold
[right]
image working-capital-pipes 1:1 w=380
--- @land
strip done 1 @tot +$530,000
# The land was free, and it still counts
[left 54]
doc Deed to Maple Hollow County ;; June 20
- @d1 Land for a park | 12 acres
- @d2 Paid by the county | $0
- @d3 The developer's cost | ~~@d3x $480,000~~
- (hl@d4) @d4 Acquisition value | $650,000
[right]
list plain
- @f1 In the funds ;; $0
- @f2 Government-wide ;; $650,000 of revenue
- @f3! The line ;; +$650,000
image city-safety-hub 1:1 w=200
```

Welcome back. Let's start with the equipment. What did the funds do? [s] They got $85,000 of cash, and the whole $85,000 went into the change in fund balances. What happened government-wide? The county lost $35,000. So how do you get from plus 85 to minus 35? [c] First, take out the cash, because the funds counted all of it. [l] Then take off the loss. [e] Now you're there. [ln] The line is negative $120,000. If you put in only the loss, the $85,000 is still in your total, and it shouldn't be. [bv] There's a quick way to check, too. The line is always the book value of what was sold. [land] Next, the land. A developer gave the county [d1] 12 acres for a park, [d2] and the county paid nothing. [f1] No cash moved, so the funds recorded nothing. [f2] But government-wide, the county has land that it didn't have before, and that's revenue. How much? [d3] The developer paid $480,000. [d3x] That was the developer's cost, not the county's, so forget it. [d4] You use acquisition value, what it'd cost the county to get that land on the day it took it. [f3] So the line is plus $650,000. [tot] The two of them together come to plus $530,000. Keep that, because we'll add these up at the end.

## The new bonds (bonds)

```screen
strip 2
# The premium was borrowed, too
stack w=1500
- @f gray 6000 $6,000,000 ;; Face amount
- @p green 240 $240,000 ;; Premium
table | The funds | Government-wide | The line
- @r Bonds, with the premium | @r1 +6,240,000 | @r2 0 | @r3! -6,240,000
--- @am
strip done 2 @tot -$6,228,000
# A little of the premium comes back each year
[left 68]
blocks 20 ;; Year 1 | Year 20
- @y1 green 1
table Interest on these bonds | Cost
- @i1 In the funds | What was paid
- @i2 Government-wide | $12,000 less
- (total) @i3 The line | @i4! +12,000
[right]
image city-bond 1:1 w=380
```

Now the bonds. The county issued $6 million of them at 104. [f] So it got the $6 million, [p] and a premium of 4%, which is $240,000. [r] What did the funds do? [r1] They took in all of it, as other financing sources. [r2] And government-wide? Borrowing doesn't make anybody richer, so nothing. [r3] The line takes out the whole $6,240,000. The line in the simulation even says "including the premium," so don't stop at the $6 million. [am] The next line is the premium, a year later. Straight-line, it's $240,000 over 20 years, [y1] or $12,000 a year. [i1] In the funds, interest is just what was paid. [i2] Government-wide, the premium makes interest $12,000 less. [i3] If the cost is smaller, the year is better, [i4] so it's plus $12,000. Did you look for accrued interest on these bonds? There isn't any. They paid on June 30, the last day of the year. [tot] That's negative $6,228,000 for the bonds.

## The two zeros (zeros)

```screen
strip done 3 @b4 $0
# If both sides agree, enter zero
table | The funds | Government-wide | The line
- @a Bond issuance costs | @a1 -90,000 | @a2 -90,000 | @a3! 0
- @b Transfers | @b3 +1,350,000 - 1,350,000 | 0 | @b4! 0
note @ins Bond insurance would be different ;; It is spread over the years
```

The next two are where the directions help you. [a] Bond issuance costs were $90,000. [a1] The funds counted them as spending. [a2] And government-wide, underwriting and legal fees are an expense right away, too. They don't get spread over the life of the bonds. So both sides took off the same $90,000 in the same year, [a3] and the line is zero. [ins] If the county had paid for bond insurance, that'd be different, because it's spread over the years. It says in the notes that there wasn't any. [b] Then transfers. $1,350,000 went into the Debt Service Fund, and it came out of the General Fund. [b3] Those are both governmental funds, so in the total, it's already zero. [b4] The line is zero, too. The county just moved its own money.

## The leave and the pensions (workers)

```screen
strip done 4 @tot -$635,000
# Workers cost more than the funds counted
[left 50]
table Unused leave | Amount
- @l2 June 30 | $3,275,000
- @l1 A year before | 3,120,000
- (total) @l3 The line | @l4! -$155,000
note @why Use the change for the year ;; @why2 The rest was counted before
[right]
table Pensions | Amount
- @p1 Paid in, in the funds | $2,900,000
- @p2 Pension expense | 3,380,000
- (total) @p3 The line | @p4! -$480,000
```

Next, the people who work there. First, the leave that they've earned and haven't used. [l1] A year ago, the county owed $3,120,000 for it. [l2] Now it owes $3,275,000. None of that is due yet, so the funds left it out. [l3] Government-wide, the extra $155,000 is a cost, [l4] so the line is negative $155,000. [why] Notice that we don't use the whole $3,275,000. This is a reconciliation of the year, and [why2] most of that was counted in earlier years. If you're given two balances, use the change. Now pensions. [p1] The funds counted what the county paid into the plan, $2,900,000. [p2] Government-wide, pension expense was $3,380,000. [p3] The funds already have the first $2,900,000, so only the rest is missing. [p4] That's negative $480,000. [tot] Together, workers take off another $635,000.

## The property taxes (taxes)

```screen
strip done 5 @tot +$120,000
# Two kinds of taxes are held back, in thousands
columns h=330 $
- @a1 July 1 | 940
- @a2 green June 30 | 1060
- @b1 July 1 | 0
- @b2 June 30 | 300
[left 50]
note @a Earned, but coming in late ;; The two sets disagree, so ==@a3 +$120,000==
[right]
note @b Next year's, paid early ;; Both sets hold it back, so ==@b3 zero==
```

The last item is property taxes, and the email gives you two piles of them. [a] The first pile is taxes for this year and earlier, that won't come in soon enough. The funds hold them back as a deferred inflow. Government-wide, they're already revenue. [a1] The pile was $940,000 at the start, [a2] and it's $1,060,000 at the end. [a3] So government-wide had $120,000 more revenue this year, and the line is plus $120,000. [b] The second pile is next year's taxes, from people who paid early. [b1] There were none a year ago, [b2] and now it's $300,000. It's a deferred inflow, too, so it's easy to add. But next year's taxes aren't revenue yet in either set. [b3] Both sides hold them back, so that's zero. [tot] Plus $120,000 is all.

## Add it up (total)

```screen
strip done 6 @e $4,347,000
# From one change to the other, in millions
bridge h=430 $
- @s (start) Change in fund balances | 4.555
- @g Lines already done | +6.005
- @a Assets | +0.53
- @b Bonds | -6.228
- @w Workers | -0.635
- @t Taxes | +0.12
- @e (total) Change in net position | 4.347
--- @fix
# If your total is off, look here first
[left 68]
table If you got | What happened
- @x1 $4,432,000 | Only the loss on the equipment
- @x2 $4,587,000 | The premium was left in
- @x3 $4,647,000 | Next year's taxes were added
[right]
image government 1:1 w=380
```

Now add it up. [s] The funds went up by $4,555,000. [g] The lines that were done for us add about $6 million, mostly for the assets that the county bought. [a] Our two assets add $530,000. [b] The bonds take away more than $6 million. [w] Workers take off $635,000, [t] and taxes add $120,000. [e] That's $4,347,000, the change in net position. The two ends look close, but that's luck. There was more than $6 million going up, and more than $6 million coming down, in between. [fix] If your total's different, it can tell you which line to check. [x1] If you got $4,432,000, you put in only the loss on the equipment. [x2] If you got $4,587,000, you took out the bonds and left the premium in. [x3] And $4,647,000 means that you added next year's taxes.

## The habits to keep (recap)

```screen
# Five habits for this kind of simulation
recap
- @r1 Ask what the funds already did | @r1b Then ask about government-wide
- @r2 Enter only the difference | @r2b Not the whole amount
- @r3 Same on both sides | @r3b Zero
- @r4 Given two balances | @r4b Use the change
- @r5 Costs more government-wide | @r5b Minus sign
```

So here's what to take to the next one. [r1] Start with what the funds already did, [r1b] and then ask about government-wide. [r2] Enter only the difference. [r2b] That's why the equipment isn't just the loss. [r3] If both sides did the same thing, [r3b] enter zero, and don't second-guess it. [r4] If you're given two balances, [r4b] use the change. [r5] And if something costs more government-wide than it did in the funds, [r5b] it gets a minus sign.

## Where to go next (outro)

[links] This simulation is free on cpabear.com, along with more like it and the full chapter. [next] In the next video, we'll put a city's budget right in its ledger, and see how that stops a purchase before it happens. [date] See you there.
