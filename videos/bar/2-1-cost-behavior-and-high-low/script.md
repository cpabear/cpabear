---
number: 2.1
title: Fixed, variable, or mixed: // the high-low method
subtitle: Two bills are enough to take a cost apart
bear: calculator
voice: Gillian
spoken: shine
---

## Three times the hours (hook)

```screen
# Cost behavior: __@ti1* how a cost moves__ when you do more
cards h=240
- @a ![ice-cream] __@a2 It stays the same__ ;; The rent on a factory
- @b ![ice-cream-machine] __@b2 It grows__ ;; The cream in ice cream
- @c ![bills] __@c2 A bit of both__ ;; The electric bill
--- @pol
# Three times the hours, but __@ti3=yellow not three times the bill__
[left 50]
cap @p1 Hours the freezers ran
columns h=400
- @h1 gray January | ((@h1b=black 300))
- @h2 gray July | ((@h2b=black 900))
[right]
cap @p2 Polar Inc.'s electric bill
columns h=400 $
- @e1 gray January | ((@e1b=black 1900))
- @e2 green July | ((@e2b 3700))
```

[ti1] Cost behavior means how a cost moves when a company does more work. [a] Some costs [a2] stay the same, like the rent on a factory. [b] Some [b2] grow with every gallon, like the cream in ice cream. [c] And some do [c2] a bit of both. Those are the hard ones to plan for. [pol] Polar Inc. makes ice cream, so [p1] it runs a lot of freezers. [h1] In January, they ran for [h1b] 300 hours. [h2] In July, they ran for [h2b] 900, and that's three times as long. So [p2] the electric bill should be three times as big, too. [e1] January's bill was [e1b] $1,900. [e2] And July's was [e2b] $3,700. It [ti3] didn't even double. There are two costs hiding in that one bill. [title] In this video, we'll see [kinds] the four ways that a cost can move, and [flip] what happens when you divide it by the gallon. Then we'll [dots] put a line through a year of bills, [split] split a bill into its two parts, [avg] work from averages, and [trap] pick the right two months. Last, we'll ask [whose] whose fixed cost it is.

## Four ways a cost can move (kinds)

```screen
# What happens __@ti1 when Polar Inc. makes more__?
svg h=480
<path d="M2 40V300H620M862 40V300H1480" fill="none" stroke="var(--line)" stroke-width="3" />
<text class="sm ax" x="0" y="20">Cost for a month</text><text class="sm ax" x="620" y="344" text-anchor="end">Gallons made</text>
<text class="sm ax" x="860" y="20">Cost for a month</text><text class="sm ax" x="1480" y="344" text-anchor="end">Gallons made</text>
<path data-at="fx" data-fx="draw" data-d="1.6" d="M6 150H600" fill="none" stroke="var(--text)" stroke-width="8" stroke-linecap="round" pathLength="1000" stroke-dasharray="1000" />
<path data-at="va" data-fx="draw" data-d="1.6" d="M866 296L1460 70" fill="none" stroke="var(--text)" stroke-width="8" stroke-linecap="round" pathLength="1000" stroke-dasharray="1000" />
<g data-at="fx"><text x="0" y="412" font-weight="500" hl="fx2*">Fixed</text></g><text data-at="fx3" x="0" y="464" class="ax">Rent: the same every month</text>
<g data-at="va"><text x="860" y="412" font-weight="500" hl="va2*">Variable</text></g><text data-at="va3" x="860" y="464" class="ax">Cream: twice as much costs twice as much</text>
--- @two
# Two more: __@ti2 one jumps__, and __@ti3 one starts high__
svg h=480
<path d="M2 40V300H620M862 40V300H1480" fill="none" stroke="var(--line)" stroke-width="3" />
<text class="sm ax" x="0" y="20">Cost for a month</text><text class="sm ax" x="620" y="344" text-anchor="end">Employees</text>
<text class="sm ax" x="860" y="20">Cost for a month</text><text class="sm ax" x="1480" y="344" text-anchor="end">Hours</text>
<text data-at="emp!" data-fx="fade" class="sm" x="204" y="344" text-anchor="middle">Number 31</text>
<path data-at="st" data-fx="draw" data-d="1.8" d="M6 240H204V160H402V80H600" fill="none" stroke="var(--text)" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" pathLength="1000" stroke-dasharray="1000" />
<circle data-at="jump!" data-fx="fade" cx="204" cy="160" r="15" fill="var(--text)" stroke="#ffffff" stroke-width="4" />
<path data-at="mi" data-fx="draw" data-d="1.6" d="M866 210L1460 70" fill="none" stroke="var(--green)" stroke-width="8" stroke-linecap="round" pathLength="1000" stroke-dasharray="1000" />
<circle data-at="zero!" data-fx="fade" cx="866" cy="210" r="15" fill="var(--green)" stroke="#ffffff" stroke-width="4" />
<g data-at="st"><text x="0" y="412" font-weight="500" hl="st2*">Step-fixed</text></g><text data-at="st3" x="0" y="464" class="ax">One supervisor for every 30 employees</text>
<g data-at="mi"><text x="860" y="412" font-weight="500" hl="mi2*">Mixed</text></g><text data-at="mi3" x="860" y="464" class="ax">Electricity: never down to zero</text>
```

To see how a cost behaves, ask [ti1] what happens when Polar makes more ice cream. [fx] Take the rent on the factory. [fx3] It's the same every month, whether Polar makes a little or a lot. That's [fx2] a fixed cost. [va] Cream is the opposite. No ice cream, no cream, and [va3] twice as much ice cream needs twice as much. That's [va2] a variable cost. [two] [st] Some costs climb like stairs, and those are [st2] step-fixed. [st3] Say that Polar needs one supervisor for every 30 employees. When it hires [emp] employee number 31, it needs a second supervisor, [jump] and the cost [ti2] jumps. [mi] And then there's electricity. The line goes up, but look at [ti3] where it starts. [zero] It doesn't start at zero. [mi3] Part of the bill is there before anybody turns on a freezer. That's [mi2] a mixed cost.

## Divide by the gallon, and it flips (flip)

```screen
# Per gallon, __@ti1 the two change places__
table For a month | 4,000 gallons | 6,000 gallons
- @r1 Rent, in total | @r1a $12,000 | @r1b $12,000
- @r2 Rent, per gallon | ((@r2a=black $3)) | ((@r2b $2))
- @c1 Cream, in total | @c1a $16,000 | @c1b $24,000
- @c2 Cream, per gallon | ((@c2a=black $4)) | ((@c2b $4))
--- @word
# Look for __@ti2 two words in the question__
[left 38]
image magnifier 1:1 w=440
[right]
table The question asks for | This one moves
- @w1 The __@w1b* total__ cost | @w1c __@w1d The variable cost__
- @w2 The cost __@w2b* per unit__ | @w2c __@w2d The fixed cost__
--- @rr
# All of this holds inside __@ti3* the relevant range__
[left 38]
image ice-cream 1:1 w=440
[right]
list plain
- @q1 It is the amount that Polar Inc. __@q1b usually makes__
- @q2 Far beyond it? __@q2b=yellow Another building__
- @q3 So even the rent __@q3b=yellow is not fixed__
```

So far, we've talked about the total. Watch what happens when you divide by the gallon. [r1] The rent is [r1a] $12,000 at 4,000 gallons, [r1b] and it's still $12,000 at 6,000. [r2] But per gallon, it goes from [r2a] $3 [r2b] down to $2. The same rent is spread over more ice cream. [c1] Cream goes up in total, [c1a] from $16,000 [c1b] to $24,000. [c2] But per gallon, it's [c2a] $4 [c2b] either way. So [ti1] the two change places. [word] That's why you look for [ti2] two words in a question. [w1] Does it ask for [w1b] the total? [w1c] Then it's [w1d] the variable cost that moves. [w2] Or does it ask for the cost [w2b] per unit? [w2c] Then it's [w2d] the fixed cost. [rr] And all of this holds only inside [ti3] the relevant range. [q1] That's the amount that Polar [q1b] usually makes, more or less. [q2] If it makes far more than that, it'll need [q2b] another building, [q3] and then even the rent [q3b] isn't fixed.

## A year of bills (dots)

```screen
# __@ti1 Twelve bills__, one for each month
chart h=590 x=-50..1000 y=0..5000:1000 $ xt="0 0, 300 300 hours, 900 900 hours"
- @all dot gray 300,1900
- @all dot gray 900,3700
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
- @one! ring 600,2750
- @hrs! vline 600 ;; 600 hours
- @bil! arrow 250,3600 585,2850 ;; A bill of $2,750
small __@far Further right: more hours__. __@hig Higher up: a bigger bill__.
--- @lin
# The high-low method uses __@ti2 only two of them__
chart h=680 x=-50..1000 y=0..5000:1000 $ xt="0 0, 300 300 hours, 900 900 hours"
- dot gray 350,2150
- @all dot gray 450,2250
- @all dot gray 500,2600
- @all dot gray 600,2750
- @all dot gray 800,3500
- @all dot gray 850,3450
- @all dot gray 700,4300
- @all dot gray 550,2550
- @all dot gray 400,2300
- dot gray 330,1950
- @ln line green 300,1900 900,3700
- @back line green 0,1000 300,1900 dash=1
- @lo (hl@lo2) dot dark 300,1900 at=315,1400 ;; January, $1,900
- @hi (hl@hi2) dot dark 900,3700 at=815,4430 ;; July, $3,700
- @zero (ring@zero2) dot green 0,1000 at=22,480 ;; Still $1,000
```

Back to the electricity. Here's [ti1] a whole year of Polar's bills. [all] Each dot is one month. [one] Take this one. [hrs] The freezers ran for 600 hours, [bil] and the bill was $2,750. So [far] the further right a dot is, the longer they ran. [hig] The higher it is, the bigger the bill. [lin] Now we want one line that says how this cost behaves. The high-low method gets it from [ti2] only two of the dots. [lo] Take the month with [lo2] the fewest hours. That's January. [hi] Then take the month with [hi2] the most hours. That's July. [ln] Draw a line through those two, and leave out the other ten. [back] Now follow the line back to zero hours. [zero] It doesn't go down to nothing. It stops at [zero2] $1,000, and that's the fixed part.

## The two steps (split)

```screen
# Step 1: __@ti1 the variable part__
[left 62]
table  | Hours | Bill
- @j1 July, the busiest month | @j1a 900 | @j1b $3,700
- @j2 January, the slowest | @j2a 300 | @j2b 1,900
- (total) @j3 The difference | ((@j3a=black 600)) | ((@j3b $1,800))
[right]
image bills 1:1 w=340
--- @why
# What made the bill __@ti4 go up__?
[left 38]
image power-plant 1:1 w=420
[right]
list
- (x@y1) @y1 Not the fixed part: __@y1b it is the same in both months__
- (v@y2) @y2 Only __@y2b* the 600 extra hours__
eq @e1 $1,800 ÷ 600 hours | @e2 = ((@e2b **$3 an hour**))
--- @fix
# Step 2: __@ti2 what is left is fixed__
stack @s1 max=3700 July's bill: __@s1b $3,700__
- @s2 gray 2700 __@s2b $2,700__ ;; 900 hours × $3
- @s3 green 1000 __@s3b $1,000__ ;; Fixed
stack @t1 max=3700 January's bill: __@t1b $1,900__
- @t2 gray 900 __@t2b $900__ ;; 300 hours × $3
- @t3 green 1000 __@t3b $1,000__ ;; Fixed
--- @bud
# Now Polar Inc. __@ti3 can plan any month__
[left 38]
image budget-blueprint-desk 1:1 w=450
[right]
big @f1 __@f1b* $1,000 + $3 an hour__
list plain
- @f2 Next June: __@f2b 600 hours__
- @f3 600 × $3 = __@f3b $1,800__
- @f4 $1,000 + $1,800 = __@f4b $2,800__
```

You don't need a chart for this. It takes two steps, and the first one finds [ti1] the variable part. [j1] July had [j1a] 900 hours, [j1b] and a bill of $3,700. [j2] January had [j2a] 300 hours, [j2b] and a bill of $1,900. [j3] So July ran [j3a] 600 hours longer, and it cost [j3b] $1,800 more. [why] So what made the bill [ti4] go up? [y1] It wasn't the fixed part, because that's [y1b] the same in both months. [y2] It was only [y2b] the hours. [e1] So divide $1,800 by 600 hours, [e2] and each hour costs [e2b] $3. That's the variable rate. [fix] Step two finds the fixed part. It's [ti2] what's left. [s1] July's bill was [s1b] $3,700. [s2] The 900 hours cost $3 each, so [s2b] $2,700 of it is variable. [s3] That leaves [s3b] $1,000. [t1] You can check it with the other month. January's bill was [t1b] $1,900. [t2] 300 hours, at $3, is [t2b] $900, [t3] and there's the same [t3b] $1,000. [bud] So now Polar [ti3] can plan any month. [f1] The bill is [f1b] $1,000, plus $3 for every hour. [f2] Say that it expects [f2b] 600 hours next June. [f3] 600 times $3 is [f3b] $1,800. [f4] Add the $1,000, and the budget is [f4b] $2,800.

## When you get averages (avg)

```screen
# An average is __@ti1=yellow not a total__
[left 64]
table Packing costs | Busy month | Slow month
- @g1 Gallons | @g1a 6,000 | @g1b 4,000
- @g2 Average per gallon | ((@g2a=black $2.00)) | ((@g2b=black $2.50))
text @g4 There is __@g4b some fixed cost__ in both
[right]
image packages 1:1 w=340
--- @mul
# So __@ti5* multiply first__
table Packing costs | How | In total
- @g3 The busy month | @g3c 6,000 × $2.00 | ((@g3a $12,000))
- @g5 The slow month | @g5c 4,000 × $2.50 | ((@g3b $10,000))
--- @then
# Then it is __@ti2 the same two steps__
table From the totals | How | Answer
- @k1 The variable part | @k1a $2,000 ÷ 2,000 gallons | ((@k1b $1 a gallon))
- @k2 The fixed part | @k2a $10,000 - 4,000 × $1 | ((@k2b $6,000))
text @k3 The averages, $2.00 and $2.50, __@k3b=yellow never go into the formula__
```

Sometimes a question gives you averages instead. Say that it's the cost of packing the ice cream. [g1] In a busy month, Polar packed [g1a] 6,000 gallons, [g2] at an average of [g2a] $2 each. In a slow month, it packed [g1b] 4,000, at an average of [g2b] $2.50. Be careful. An average is [ti1] not a total. [g4] There's [g4b] some fixed cost mixed into both of them. [mul] So you [ti5] multiply first. [g3] In the busy month, [g3c] 6,000 gallons, at $2, is [g3a] $12,000. [g5] In the slow month, [g5c] 4,000 gallons, at $2.50, is [g3b] $10,000. [then] And now it's [ti2] the same two steps. [k1] The cost went up by $2,000, [k1a] for 2,000 more gallons. So it's [k1b] $1 a gallon. [k2] For the fixed part, take the slow month. [k2a] $10,000, less 4,000 gallons at $1, leaves [k2b] $6,000. [k3] Those two averages [k3b] never go into the formula themselves.

## The biggest bill is a trap (trap)

```screen
# September had __@ti1 the biggest bill of the year__
[left 38]
image open-door 1:1 w=420
[right]
big @d0 Somebody left __@d0b a freezer door open__
list plain
- @d1 The bill was __@d1b $4,300__
- @d2 But the freezers ran for __@d2b=yellow only 700 hours__
--- @use
# Use September, and __@ti2=yellow both parts are wrong__
table January paired with | July | September
- @hh Hours | 900 | @hh2 700
- @bb Bill | $3,700 | @bb2 $4,300
- @ra Rate per hour | $3 | ((@ra2=black $6))
- @fc Fixed part | $1,000 | ((@fc2=black $100))
--- @act
# High and low mean __@act2* the hours__
[left 38]
image clock 1:1 w=400
[right]
list
- (v@act5) @act5 The months with __@act6 the most and the fewest hours__
- (x@act3) @act3 The months with __@act7=yellow the highest and lowest cost__
text @act8 Then take __@act4 their bills__, whatever they are
--- @weak
# The weak spot: __@ti3=yellow it uses only two months__
stack @m1 max=12 The high-low method
- @m1b green 2 2 months
- @m1b (hatch) 10 10 left out
stack @m2 max=12 Regression
- @m2b green 12 12 months
text @m3 One strange month can __@m3b=yellow move the whole line__
```

One of those twelve dots didn't fit in with the rest. [d0] In September, [d0b] somebody left a freezer door open. [d1] The bill was [d1b] $4,300, [ti1] the biggest of the year. [d2] But the freezers ran for [d2b] only 700 hours. [use] If a question gives you a list of months, this is the trap in it, because high sounds like the highest cost. [hh] September has [hh2] 700 hours, [bb] and a bill of [bb2] $4,300. [ra] Pair it with January, and you get [ra2] $6 an hour, [fc] and a fixed part of only [fc2] $100. [ti2] Both of them are wrong. [act] High and low mean [act2] the hours. [act5] You want the months with [act6] the most and the fewest hours, [act3] not the months with [act7] the highest and the lowest cost. [act8] Once you've picked them, you take [act4] whatever bill comes with them. [weak] That shows you the weak spot, too. [m1] The high-low method uses [ti3] only two months [m1b] out of twelve. [m3] So if a strange month is one of the two, [m3b] the whole line moves. [m2] Regression uses [m2b] all twelve, so it's more accurate. It takes a spreadsheet, though, and this takes a minute.

## Whose fixed cost is it? (whose)

```screen
# __@ti0 Whose fixed costs__ are these?
[left 62]
table __@sor Polar Inc.'s sorbet__, for a year | Amount
- @m1 __@m1b* Contribution margin__ | @m1c $100,000
- @m2 Its own ads and manager | @m2b (70,000)
- @m3 Its share of the head office | @m3b (45,000)
- (total) @m4 __@ti1=yellow Loss__ | ((@m4b=black ($15,000)))
[right]
image frozen-desserts 1:1 w=380
--- @drop
# Drop it, and Polar Inc. is __@ti2=yellow $30,000 worse off__
stack @x1 max=100000 What Polar Inc. would lose
- @x1 dark 100000 __@x1b $100,000__ ;; Contribution margin
stack @x2 max=100000 What it would save
- @x2 green 70000 __@x2b $70,000__ ;; The ads and the manager
text @x3 The __@x3b $45,000 of head office costs__ would still be there
--- @two
# Two kinds of __@ti3 fixed cost__
buckets h=210
- @y1 ![megaphone] __@y1b* Traceable__ ;; Only there for the sorbet
  - @y2 Its ads, and its manager
- @y3 ![office] __@y3b* Common__ ;; Shared by every flavor
  - @y4 The head office
--- @seg
# The __@ti4* segment margin__ says how a line is doing
bridge h=430 $
- @b1 (start) Contribution // margin | 100000
- @b2 Traceable // fixed costs | -70000
- @b3 (total) green Segment // margin | ((@b3b 30000))
- @b4 Common // fixed costs | -45000
- @b5 (total) Loss // on paper | -15000
--- @sunk
# Traceable __@ti5=yellow does not always mean avoidable__
[left 38]
image ice-cream-machine 1:1 w=430
[right]
list plain
- @z1 A machine that makes __@z1b only sorbet__
- @z2 Nobody would __@z2b buy it__
- @z3 So its depreciation __@z3b=yellow goes on anyway__
text @z4 Count only __@z4b* the costs that would really go away__
```

One more question about fixed costs: [ti0] whose are they? It matters when you look at one product at a time. Polar also sells [sor] a line of sorbet. [m1] After its variable costs, it has [m1c] $100,000 left over. That's called [m1b] its contribution margin. [m2] The line has its own ads and its own manager, [m2b] for $70,000. [m3] And Polar gives it a share of the head office, [m3b] $45,000. [m4] So on paper, it [ti1] loses [m4b] $15,000. Should Polar drop it? [drop] Look at what would really change. [x1] Without the sorbet, Polar loses [x1b] the whole $100,000. [x2] It saves only [x2b] $70,000, because the ads and the manager would go. So it ends up [ti2] $30,000 worse off. [x3] And the [x3b] head office costs? They'd still be there, and the other flavors would have to carry them. [two] So there are [ti3] two kinds of fixed cost here. [y1] [y1b] A traceable cost is there only because of this one line, [y2] like its ads and its manager. [y3] [y3b] A common cost is shared, [y4] like the head office. [seg] Now put them in order. [b1] Start with the contribution margin, [b2] and take off only the traceable fixed costs. [b3] That leaves [b3b] $30,000, which is called [ti4] the segment margin. It's the best measure of how a product line does over the long run. [b4] The common costs come after it, [b5] and the loss is only on paper. [sunk] Just be careful. Traceable [ti5] doesn't always mean that you can avoid it. [z1] Say that one machine makes [z1b] only sorbet, [z2] and nobody would [z2b] buy it. [z3] Its depreciation [z3b] goes on, even after the sorbet stops. [z4] So before you drop anything, count only [z4b] the costs that would really go away.

## How to take a cost apart (recap)

```screen
# How to __@ti1 take a cost apart__
recap
- @r1 :chart-line: In total | @r1b __@r1c* Variable costs move__
- @r2 :divide: Per unit | @r2b __@r2c* Fixed costs move__
- @r3 :calendar-search: High and low | @r3b __@r3c* The most and the least activity__
- @r4 :trending-up: Variable rate | @r4b __@r4c* Change in cost ÷ change in activity__
- @r5 :anchor: Fixed part | @r5b __@r5c* One month's cost - its variable part__
- @r6 :layers: Segment margin | @r6b __@r6c* Contribution margin - traceable fixed costs__
```

So here's how to [ti1] take a cost apart. [r1] In total, [r1b] it's [r1c] the variable cost that moves with activity. [r2] Per unit, [r2b] it's [r2c] the fixed cost. [r3] To split a mixed cost, find the months with [r3b] [r3c] the most and the least activity, whatever they cost. [r4] The variable rate [r4b] is [r4c] the change in cost, divided by the change in activity. [r5] The fixed part [r5b] is [r5c] what's left of either month's cost. [r6] And to judge one product line, [r6b] take the contribution margin, less [r6c] its own traceable fixed costs.

## Where to go next (outro)

[links] So whenever a cost doesn't move the way you expected, ask what part of it never moves at all. [next] In the next video, we'll put fixed costs, variable costs, and sales on one chart, and find the exact point where profit begins. [date] Watch this one again first, if any of it was shaky.
