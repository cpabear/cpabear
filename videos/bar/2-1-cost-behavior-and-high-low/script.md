---
number: 2.1
title: Fixed, variable, or mixed: // the high-low method
subtitle: Two bills are enough to take a cost apart
bear: calculator
question: MCQ-BAR-00058
---

## Three times the hours (hook)

```screen
# Three times the hours, but not three times the bill
[left 50]
cap Hours the freezers ran
columns h=430
- @h1 gray January | 300
- @h2 gray July | 900
[right]
cap Electric bill
columns h=430 $
- @b1 gray January | 1900
- @b2 green July | 3700
```

Polar Inc. makes ice cream, so it runs a lot of freezers. [h1] In January, they ran for 300 hours. [h2] In July, they ran for 900, and that's three times as long. So the electric bill should be three times as big, too. [b1] January's bill was $1,900. [b2] And July's was $3,700. It didn't even double. Did the electric company make a mistake? No. There are two costs hiding in that one bill. [title] In this video, we'll pull them apart, and all we'll need is two months and a little arithmetic.

## Four ways a cost can move (kinds)

```screen
# How does each cost move when Polar makes more?
svg h=420
<g data-at="fx" data-fx="fade"><path class="gr" d="M0 10V270H340" fill="none" aria-hidden="true" /><path d="M4 130H330" fill="none" stroke="var(--text)" stroke-width="8" stroke-linecap="round" /><text x="0" y="346" font-weight="500">Fixed</text><text x="0" y="396" class="ax">Factory rent</text></g>
<g data-at="va" data-fx="fade"><path class="gr" d="M447 10V270H787" fill="none" aria-hidden="true" /><path d="M451 266L777 40" fill="none" stroke="var(--text)" stroke-width="8" stroke-linecap="round" /><text x="447" y="346" font-weight="500">Variable</text><text x="447" y="396" class="ax">Cream</text></g>
<g data-at="st" data-fx="fade"><path class="gr" d="M894 10V270H1234" fill="none" aria-hidden="true" /><path d="M898 210H1006V135H1116V60H1224" fill="none" stroke="var(--text)" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" /><circle data-at="jump!" data-fx="fade" cx="1006" cy="135" r="15" fill="var(--text)" stroke="#ffffff" stroke-width="4" /><text x="894" y="346" font-weight="500">Step-fixed</text><text x="894" y="396" class="ax">Supervisors</text></g>
<g data-at="mi" data-fx="fade"><path class="gr" d="M1341 10V270H1681" fill="none" aria-hidden="true" /><path d="M1345 190L1671 40" fill="none" stroke="var(--green)" stroke-width="8" stroke-linecap="round" /><circle data-at="zero!" data-fx="fade" cx="1345" cy="190" r="15" fill="var(--green)" stroke="#ffffff" stroke-width="4" /><text x="1341" y="346" font-weight="500">Mixed</text><text x="1341" y="396" class="ax">Electricity</text></g>
small Up: the cost for a month. Across: how much Polar makes.
```

Every cost has a habit, and you find it by asking what happens when Polar makes more ice cream. [fx] Take the rent on the factory. It's the same every month, whether Polar makes a little or a lot. That's a fixed cost. [va] Cream is the opposite. No ice cream, no cream, and twice as much needs twice as much. That's a variable cost. [st] Some costs climb like stairs. Say that Polar needs one supervisor for every 30 employees. When it hires employee number 31, it needs a second one, [jump] and the cost jumps. That's step-fixed. [mi] And then there's electricity. The line slopes up, but look at where it starts. [zero] It doesn't start at zero. Part of the bill is there before anybody turns on a freezer. That's a mixed cost.

## Divide by the gallon, and it flips (flip)

```screen
# Per gallon, the two trade places
[left 70]
table For a month | 4,000 gallons | 6,000 gallons
- @r1 Rent, in total | $12,000 | $12,000
- (hl@r3) @r2 Rent, per gallon | $3 | $2
- @c1 Cream, in total | $16,000 | $24,000
- @c2 Cream, per gallon | $4 | $4
note @rr Only inside the relevant range ;; Past that, Polar needs a second factory
[right]
image factory 1:1 w=360
```

Now here's something that trips people up. We've been talking about the total. Watch what happens when you divide by the gallon. [r1] The rent is $12,000 at 4,000 gallons, and at 6,000. [r2] But per gallon, it goes from $3 down to $2. [r3] So the fixed cost is the one that moves, because the same rent gets spread over more ice cream. [c1] Cream goes up in total, [c2] but it's $4 a gallon either way. So when you read a question, look for two words. Is it asking for the total, or for the cost per unit? [rr] And all of this holds only inside the relevant range. If Polar makes a lot more than usual, it'll need another building, and then even the rent isn't fixed.

## A year of bills (dots)

```screen
# Twelve bills, and a line through two of them
chart h=700 x=-50..1000 y=0..5000:1000 $ xt="0 0, 300 300 hours, 900 900 hours"
- @all dot gray 350,2150
- @all dot gray 450,2250
- @all dot gray 500,2600
- @all dot gray 600,2750
- @all dot gray 800,3500
- @all dot gray 850,3450
- @all dot gray 700,4300
- @all dot gray 550,2550
- @all dot gray 400,2300
- @all dot gray 330,1950
- @ln line green 300,1900 900,3700
- @back line green 0,1000 300,1900 dash=1
- @lo dot dark 300,1900 at=315,1450 ;; January, $1,900
- @hi dot dark 900,3700 at=815,4430 ;; July, $3,700
- @zero dot green 0,1000 at=22,480 ;; Still $1,000
```

So let's go back to the electricity. [all] Here's a whole year of Polar's bills. Each dot is a month. The further right it is, the longer the freezers ran, and the higher it is, the bigger the bill. We want one line that says how this cost behaves. The high-low method has a very lazy way to get one. [lo] Take the month with the fewest hours. That's January. [hi] Take the month with the most hours. That's July. [ln] Draw a line through those two, and forget the other ten. [back] Now follow the line back to zero hours. [zero] It doesn't go down to nothing. It stops at $1,000. That's the fixed part.

## The two steps (split)

```screen
# First, the variable part
[left 70]
table  | Hours | Bill
- @j1 July, the busiest | 900 | $3,700
- @j2 January, the slowest | 300 | 1,900
- (total) @j3 Difference | 600 | $1,800
eq @e1 $1,800 ÷ 600 hours | @e2 **= $3 an hour**
[right]
image factory-machine 1:1 w=360
--- @fix
# Then what is left is fixed
[left 66]
stack @s1 max=3700 July, 900 hours
- @s3 green 1000 $1,000 ;; Fixed
- @s2 gray 2700 $2,700 ;; 900 × $3
stack @t1 max=3700 January, 300 hours
- @t3 green 1000 $1,000 ;; Fixed
- @t2 gray 900 $900 ;; 300 × $3
text @form Any month: **$1,000 + $3 an hour**
[right]
image workshop 1:1 w=380
```

You don't need a chart for this. It takes two steps. [j1] July had 900 hours, [j2] and January had 300. [j3] So July ran 600 hours longer, and it cost $1,800 more. What made the bill go up? It wasn't the fixed part, because that's the same in both months. It was only the hours. [e1] So divide $1,800 by 600 hours, [e2] and each hour costs $3. That's the variable rate. [fix] Now use it to find the fixed part. [s1] July's bill was $3,700. [s2] The 900 hours cost $3 each, so $2,700 of it is variable. [s3] What's left is $1,000. [t1] It doesn't matter which month you use. January's bill was $1,900. [t2] 300 hours is $900, [t3] and there's the same $1,000. And that's why three times the hours didn't mean three times the bill. [form] So if Polar plans to run the freezers for 600 hours, it should budget $1,000 plus $1,800, or $2,800.

## The biggest bill is a trap (trap)

```screen
# The biggest bill is not the busiest month
[left 44]
image ice-cream 1:1 w=440
[right]
table January paired with | July | September
- @hh Hours | 900 | 700
- @bb Bill | $3,700 | $4,300
- @rate Rate per hour | $3 | $6
- @fc Fixed part | $1,000 | $100
note @act Pick by activity ;; Never by cost
```

There's one dot that didn't fit. In September, somebody left a freezer door open. [bb] The bill was $4,300, the biggest of the year. [hh] But the freezers ran for only 700 hours. If a question gives you a table of months like these, it wants you to grab September, because high sounds like the highest cost. [rate] Do that, and you get $6 an hour, [fc] and a fixed part of only $100. Both of them are wrong. [act] High and low mean activity. Here, that's hours. You pick the months by the hours, and then you take whatever bill comes with them. And that shows you the weak spot, too. The method uses only two dots, so if the strange month is one of the two, the whole line is off. Regression uses all twelve, so it's more accurate.

## Whose fixed cost is it? (whose)

```screen
# The sorbet line shows a loss
[left 60]
table Sorbet, for the year | Amount
- @m1 Contribution margin | $100,000
- @m2 Its own ads and manager | (70,000)
- @m3 Its share of the head office | (45,000)
- (total) @m4 Loss | ($15,000)
[right]
countdown Should Polar drop it?
image npv-cash-ladder 1:1 w=290
```

One more question about fixed costs, because it matters when a company looks at one product at a time. Whose are they? Polar sells a line of sorbet. [m1] After its variable costs, it has $100,000 left over. That's its contribution margin, and we'll use that a lot in the next video. [m2] The line has its own ads and its own manager, for $70,000. [m3] And Polar gives it a share of the head office, $45,000. [m4] So on paper, it loses $15,000. If Polar drops the sorbet, and the ads and the manager go with it, does Polar's profit go up? [stop] Stop the video here, and work it out. [pause 8]

## Traceable and common (segment)

```screen
# Polar would be $30,000 worse off
[left 68]
bridge h=470 $
- @b1 (start) Contribution margin | 100000
- @b2 Traceable fixed costs | -70000
- @b3 (total) green Segment margin | 30000
- @b4 Common fixed costs | -45000
- @b5 (total) Loss on paper | -15000
[right]
image city-safety-hub 1:1 w=380
```

It goes down. [b1] Without sorbet, Polar loses the $100,000. [b2] It saves the $70,000, because the ads and the manager are there only for the sorbet. Those are traceable fixed costs. [b3] So the line really brings in $30,000. That's called its segment margin, and it's the best measure of how a product line does over the long run. [b4] The head office is a common fixed cost. It'll still be there when the sorbet is gone, and the other flavors will just have to carry it. [b5] So the loss is only on paper. But be careful with the word traceable. If the line has a machine that nobody would buy, its depreciation goes on even after the sorbet stops. For a decision to drop something, count only the costs that would really go away.

## Before you answer (recap)

```screen
# How to take a cost apart
recap
- @r1 In total | @r1b Variable costs move
- @r2 Per unit | @r2b Fixed costs move
- @r3 High and low | @r3b The most and the least activity
- @r4 Variable rate | @r4b Change in cost ÷ change in activity
- @r5 Fixed part | @r5b One month's cost - its variable part
```

Let's put it together. [r1] In total, [r1b] it's the variable cost that moves with activity. [r2] Per unit, [r2b] it's the fixed cost. [r3] To split a mixed cost, find the months with the most and the least activity, [r3b] whatever they cost. [r4] The variable rate [r4b] is the change in cost, divided by the change in activity. [r5] And the fixed part [r5b] is what's left of either month's cost.

## One from the book (question)

Here's one from the book. Panda Industries is going to make fewer units than usual next month, and you want its cost per unit. So part of the cost will move, and part of it won't. Decide which is which before you touch the numbers. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Fewer units have to carry the same fixed cost
[left 56]
table Per unit | At 20,000 | At 16,000
- @a1 Variable cost | $15.00 | @a2 $15.00
- @a3 Fixed cost | 10.00 | @a4 12.50
- (total) @a5 Total | $25.00 | @a6 $27.50
[right]
answers
- @x1 $15.00 ;; Leaves out the fixed cost
- @x2 $25.00 ;; The cost at 20,000 units
- @ok $27.50
- @x3 $31.25 ;; Treats it all as fixed
```

Start with the month that you know. The variable part is $300,000, for 20,000 units, [a1] so it's $15 a unit. [a2] That stays $15 when Panda makes fewer. [a3] The fixed part is $200,000. At 20,000 units, that's $10 each. [a4] But spread it over 16,000, and it's $12.50. [a5] So the old cost was $25, [a6] and the new one [ok] is $27.50. [x1] If you got $15, you left out the fixed cost. [x2] $25 is the cost at the old volume, as if nothing changed. [x3] And $31.25 takes the whole $500,000 and divides it by 16,000. That acts as if the variable cost didn't go down when Panda made less.

## Where to go next (outro)

So whenever a cost doesn't move the way you expected, ask what part of it never moves at all. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on cost behavior. [next] In the next video, we'll put fixed costs, variable costs, and sales on one chart, and find the exact point where profit begins. [date] See you there.
