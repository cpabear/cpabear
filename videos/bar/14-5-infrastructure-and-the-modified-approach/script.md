---
number: 14.5
title: Roads that are never depreciated
subtitle: What a county has to promise, and then prove
bear: bicycle
voice: Tegan
spoken: shine
links: Capital Assets and Infrastructure Assets: the chapter, practice questions, and a simulation
---

## Same roads, different numbers (hook)

```screen
# Two counties built __@ti1 the same roads__
cards h=270
- @k ![highway-through-the-lot] Kodiak County ;; Cost: __@k1 $60 million__
- @s ![paving] Sun Bear County ;; Cost: __@s1 $60 million__
--- @now
# Ten years later, __@ti2 which one is wrong__?
table Roads built for $60 million | On the books today
- @k2 Kodiak County | @k2a ((@k2b $45 million))
- @s2 Sun Bear County | @s2a ((@s2b $60 million))
text @no __@no2* Neither one__ is wrong
text @ma Sun Bear County uses __@ma2* the modified approach__
```

Some counties never depreciate their roads, and that's allowed. Ten years ago, two counties built [ti1] the same roads. [k] Kodiak County paid [k1] $60 million, [s] and Sun Bear County paid [s1] $60 million. [now] [k2] Today, Kodiak County reports its roads [k2a] at [k2b] $45 million. [s2] Sun Bear County [s2a] still reports [s2b] $60 million, as if nobody had ever driven on them. So [ti2] which one is wrong? [no] [no2] Neither one. [ma] Sun Bear County uses [ma2] the modified approach, which lets it skip depreciation. [title] In this video, we'll see [idea] the idea behind it, [score] the promise, and [rules] how the county proves that it's keeping it. Then we'll sort [costs] the costs, add up [net] all of the county's assets, and see [rsi] where the proof goes. Last, we'll see what happens when [break] the promise breaks, and when [flood] a flood comes.

## If it never wears out, why depreciate it? (idea)

```screen
# Two ways to count __@ti1 the same road__
chart h=420 x=0..40 y=0..75:15 $ xt="0 New, 10 Year 10, 20 Year 20, 30 Year 30, 40 Year 40"
- @d line gray 0,60 40,0 at=24,34 ;; Depreciated
- @m line green 0,60 40,60 at=24,68 ;; Modified approach
small In millions of dollars
list plain
- @d1 Kodiak County takes off __@d1b $1.5 million__ a year
- @m1 Sun Bear County takes off __@m2* nothing__
--- @swap
# The upkeep __@ti2 takes the place of depreciation__
buckets h=230
- @u1 ![calendar] Depreciation
  - @u1a No depreciation: // the roads __@u1b* stay at cost__
- @u2 ![pavement-crew] Upkeep
  - @u2a What the county spends // is __@u2b* an expense__
--- @only
# Which assets __@ti3 can use it__?
list ticks
- @o1 __@o1b Infrastructure__: roads, bridges, sewers ;; They work together as __@o1c a network__
- (x@o2) @o2 A truck
- (x@o3) @o3 City hall
text @o4 It's __@o4b a choice__, and only with the right records
```

Here are [ti1] the same roads, counted in two ways. [d] Kodiak County thinks that its roads will last 40 years. [d1] So it takes off [d1b] $1.5 million a year, and the number slides down to zero. But think about a real road. [m] If a crew fixes it every summer, it might be just as good in 40 years as it is today. So has it really been used up? [m1] That's the idea behind the modified approach. Sun Bear County takes off [m2] nothing. [swap] [u1] So what happens to the numbers? [u1a] The roads [u1b] stay at cost. [u2] Instead, [u2a] whatever it spends to keep them up is [u2b] an expense right away. So the upkeep [ti2] takes the place of depreciation. [only] Which assets [ti3] can use it? [o1] It's only for [o1b] infrastructure, which means things like roads, bridges, and sewers, that work together as [o1c] a network. [o2] You can't use it for a truck, [o3] or for city hall. [o4] And it's [o4b] a choice. A county never has to use it.

## The score has to stay above the line (score)

```screen
# The repairs __@ti1 hold the score up__
svg h=580
<g data-at="line" data-fx="fade"><path d="M0 196H1512" stroke="var(--text)" stroke-width="3" /><text x="1500" y="244" class="sm" text-anchor="end" font-weight="500" hl="p70*">The promise: 70 out of 100</text></g>
<path d="M4 66L212 157" fill="none" stroke="var(--green)" stroke-width="6" data-at="wear" data-fx="draw" pathLength="1000" style="stroke-dasharray:1000" />
<path d="M212 157L220 79L428 157L436 79L644 144L652 79L860 157L868 79L1076 144L1084 79L1292 157L1300 79L1508 170" fill="none" stroke="var(--green)" stroke-width="6" data-at="fix" data-fx="draw" pathLength="1000" style="stroke-dasharray:1000" />
<g data-at="fix" data-fx="up"><column x="66" y="280" width="84" height="120" class="gray" /><column x="282" y="280" width="84" height="120" class="gray" /><column x="498" y="280" width="84" height="120" class="gray" /><column x="714" y="280" width="84" height="120" class="gray" /><column x="930" y="280" width="84" height="120" class="gray" /><column x="1146" y="280" width="84" height="120" class="gray" /><column x="1362" y="280" width="84" height="120" class="gray" /></g>
<rect x="0" y="400" width="1512" height="64" fill="var(--road)" /><rect x="30" y="429" width="52" height="6" fill="#ffffff" /><rect x="134" y="429" width="52" height="6" fill="#ffffff" /><rect x="238" y="429" width="52" height="6" fill="#ffffff" /><rect x="342" y="429" width="52" height="6" fill="#ffffff" /><rect x="446" y="429" width="52" height="6" fill="#ffffff" /><rect x="550" y="429" width="52" height="6" fill="#ffffff" /><rect x="654" y="429" width="52" height="6" fill="#ffffff" /><rect x="758" y="429" width="52" height="6" fill="#ffffff" /><rect x="862" y="429" width="52" height="6" fill="#ffffff" /><rect x="966" y="429" width="52" height="6" fill="#ffffff" /><rect x="1070" y="429" width="52" height="6" fill="#ffffff" /><rect x="1174" y="429" width="52" height="6" fill="#ffffff" /><rect x="1278" y="429" width="52" height="6" fill="#ffffff" /><rect x="1382" y="429" width="52" height="6" fill="#ffffff" /><rect x="1486" y="429" width="52" height="6" fill="#ffffff" />
<text x="108" y="510" class="ax" text-anchor="middle">Year 1</text><text x="324" y="510" class="ax" text-anchor="middle">Year 2</text><text x="540" y="510" class="ax" text-anchor="middle">Year 3</text><text x="756" y="510" class="ax" text-anchor="middle">Year 4</text><text x="972" y="510" class="ax" text-anchor="middle">Year 5</text><text x="1188" y="510" class="ax" text-anchor="middle">Year 6</text><text x="1404" y="510" class="ax" text-anchor="middle">Year 7</text>
<g data-at="fix" data-fx="fade"><text x="0" y="572" class="sm" font-weight="500" hl="rep">$3 million a year of repairs</text></g>
<g data-at="score" data-fx="fade"><text x="238" y="48" class="ax" hl="sc2">The score never drops below it</text></g>
```

Here's how Sun Bear County does it. Every road gets a score out of 100, for things like cracks and potholes. [line] Then the county picks a level, and tells everybody what it is. It promised to stay at [p70] 70 or better. [wear] Trucks and winter bring the score down. [fix] So each year, the county spends about [rep] $3 million on repairs, and the score goes back up. [score] Follow that line across. It falls, and it climbs, but [sc2] it never drops below the promise. As long as the repairs [ti1] hold the score up, the roads aren't being used up.

## It has to prove it (rules)

```screen
# First, it needs __@ti1 a system__
[left 36]
image road-condition-check 1:1 w=440
[right]
list numbers
- @r1 Keep a list ;; Every road, __@r1b up to date__
- @r2 Check the condition ;; At least __@r2b* every 3 years__
- @r3 Estimate the cost ;; __@r3b* Every year__, to stay at the promised level
--- @rec
# Then it needs __@ti2 the records__
[left 36]
image three-folders 1:1 w=440
[right]
list plain
- @r4 The roads are __@r4b at the promised level__, // or close to it
- @r5 Last checked 5 years ago? // __@r5b=yellow* It can't use this method__
```

A county can't just say that its roads are fine. First, it needs [ti1] a system for managing them. [r1] It keeps a list of everything it has, [r1b] up to date. [r2] It checks the condition of the roads, and gives them a score, at least [r2b] every 3 years. [r3] And [r3b] every year, it estimates what it'll cost to keep them at the level that it promised. [rec] Then it needs [ti2] the records. [r4] They have to show that the roads really are [r4b] at the promised level, or close to it. [r5] So what if the roads were last checked 5 years ago? Then the county [r5b] can't use this method. It has to depreciate its roads.

## Keeping it up, or making it bigger? (costs)

```screen
# Ask __@ti1 what the money did__
svg h=300
<rect x="0" y="46" width="700" height="74" fill="var(--road)" /><rect x="0" y="120" width="700" height="74" fill="var(--road)" /><rect x="20" y="117" width="52" height="6" fill="#ffffff" /><rect x="120" y="117" width="52" height="6" fill="#ffffff" /><rect x="220" y="117" width="52" height="6" fill="#ffffff" /><rect x="320" y="117" width="52" height="6" fill="#ffffff" /><rect x="420" y="117" width="52" height="6" fill="#ffffff" /><rect x="520" y="117" width="52" height="6" fill="#ffffff" /><rect x="620" y="117" width="52" height="6" fill="#ffffff" /><g data-at="keep" data-fx="fade"><rect x="60" y="70" width="84" height="26" rx="8" style="fill:var(--text)" /><rect x="230" y="144" width="84" height="26" rx="8" style="fill:var(--text)" /><rect x="400" y="70" width="84" height="26" rx="8" style="fill:var(--text)" /><rect x="570" y="144" width="84" height="26" rx="8" style="fill:var(--text)" /></g>
<rect x="860" y="46" width="700" height="74" fill="var(--road)" /><rect x="860" y="120" width="700" height="74" fill="var(--road)" /><rect x="880" y="117" width="52" height="6" fill="#ffffff" /><rect x="980" y="117" width="52" height="6" fill="#ffffff" /><rect x="1080" y="117" width="52" height="6" fill="#ffffff" /><rect x="1180" y="117" width="52" height="6" fill="#ffffff" /><rect x="1280" y="117" width="52" height="6" fill="#ffffff" /><rect x="1380" y="117" width="52" height="6" fill="#ffffff" /><rect x="1480" y="117" width="52" height="6" fill="#ffffff" /><g data-at="add" data-fx="sweep"><rect x="860" y="198" width="700" height="70" style="fill:var(--tint)" /><rect x="860" y="263" width="700" height="5" style="fill:var(--green)" /></g>
<text x="0" y="20" class="sm" font-weight="500" hl="keep2">Fill, patch, and repave</text><text x="860" y="20" class="sm" font-weight="500" hl="add2">Add a lane</text>
list plain
- @k1 Repairs: __@k1b $3 million__ a year
- @k2 A new lane: __@k2b $8 million__
--- @both
# They don't go in the __@ti2 same place__
table | Repairs, $3 million | New lane, $8 million
- @c1 What you do with it | @c1a __@c1b* Expense__ | @c2 __@c2b* Add it to the asset__
- @c3 The roads after that | @c3a ((@c3b=black $60 million)) | @c4 ((@c4b $68 million))
text @c5 More capacity, or a better road? // __@c5b Add it to the asset__
text @c6 In a governmental fund: __@c6b both are expenditures__
```

With this method, there's one question for every dollar that goes into the road, and that's [ti1] what the money did. Did it keep the road the same, or make it better than it was? [keep] Filling cracks and repaving [keep2] just keep it the way it was. [k1] That's the [k1b] $3 million a year. [add] Now, suppose that the county [add2] adds a lane, and more cars can get through. [k2] That costs [k2b] $8 million, and it's more road than the county had before. [both] So they don't go in the [ti2] same place. [c1] The repairs [c1a] are [c1b] an expense, [c2] and the lane [c2b] is added to the asset. [c3] After that, the roads [c3a] would still be at [c3b] $60 million with the repairs alone. [c4] With the new lane, they're at [c4b] $68 million, and there's still no depreciation. [c5] So be careful. Skipping depreciation doesn't mean that every cost is an expense. If it [c5b] adds capacity, or makes the road work better, it goes on the asset. [c6] And in a governmental fund, [c6b] both are just expenditures.

## The roads join everything else (net)

```screen
# Some assets __@ti1 aren't used up__
cards h=230
- @g1 ![paving] The roads ;; __@g1b Modified approach__
- @g2 ![empty-lot] Land ;; It __@g2b doesn't wear out__
- @g3 ![builder] Under construction ;; __@g3b Not in use yet__
--- @all
# __@ti2 Net capital assets__, in one total
table Sun Bear County, in millions | Cost | Used up | Net
- @n1 Roads | $68 | | ((@n1b $68))
- @n2 Land | 5 | | ((@n2b 5))
- @n3 Under construction | 3 | | ((@n3b 3))
- @n4 Buildings | 40 | @n4a __@n4b (12)__ | @n4c ((@n4d 28))
- @n5 Leased equipment | 2 | @n5a __@n5b (1)__ | @n5c ((@n5d 1))
- (total) @n6 Net capital assets | $118 | ($13) | ((@n6b $105))
text @n7 The General Fund shows __@n7b=yellow none of it__
```

What about everything else that the county owns? Three of its assets [ti1] aren't used up at all. [g1] The roads aren't depreciated, because of [g1b] the modified approach. [g2] Land [g2b] doesn't wear out. [g3] And anything under construction [g3b] isn't in use yet. Once it's finished, it moves to its own line, and depreciation starts. [all] The exam may ask you for the total, which is called [ti2] net capital assets. It's everything that the county owns or leases, less what's been used up. [n1] The roads go in at cost, [n1b] $68 million. [n2] Land is [n2b] $5 million, [n3] and what's being built is [n3b] $3 million. [n4] The buildings cost $40 million. [n4a] Take off [n4b] $12 million of depreciation, [n4c] and that leaves [n4d] $28 million. [n5] The leased equipment cost $2 million. [n5a] Take off [n5b] $1 million of amortization, [n5c] and that leaves [n5d] $1 million. [n6] So the total is [n6b] $105 million. [n7] That goes in the government-wide statements. The General Fund [n7b] doesn't report roads at all.

## Where the proof goes (rsi)

```screen
# Is the county __@ti0 keeping its promise__?
[left 36]
image report 1:1 w=430
[right]
big @w1 Required // supplementary information
list plain
- @w2 It comes __@w2b after the notes__
- @w3 It has __@w3b two schedules__ for the roads
--- @as
# First, the last __@ti1* 3 assessments__
[left 32]
image road-condition-check 1:1 w=400
[right]
table Checked in | Promised | Score
- @a1 Year 4 | 70 | ((@a1b 76))
- @a2 Year 7 | 70 | ((@a2b 73))
- @a3 Year 10 | 70 | ((@a3b 75))
text @a4 Every score is __@a4b above 70__
--- @sp
# Then the last __@ti2* 5 years__ of spending
chart h=430 x=6..10 y=0..4:1 xt="6 Year 6, 7 Year 7, 8 Year 8, 9 Year 9, 10 Year 10"
- @y1 line gray 6,3.0 7,3.1 8,3.2 9,3.3 10,3.4 at=8.6,2.6 ;; Estimated
- @y2 line green 6,3.3 7,3.0 8,3.5 9,3.4 10,3.6 at=6.4,3.75 ;; Spent
small Repairs, in millions of dollars
list plain
- @y3 In Year 10, it needed __@y3b $3.4 million__, and spent __@y3c $3.6 million__
- @y4 Spend too little, and __@y4b=yellow the score drops__
```

How would somebody outside the county know if it's [ti0] keeping its promise? [w1] They look in the required supplementary information, [w2] which comes [w2b] after the notes. [w3] It has [w3b] two schedules for the roads. [as] The first one has the last [ti1] 3 assessments, which are the times that the county checked. [a1] In Year 4, the score was [a1b] 76. [a2] In Year 7, it was [a2b] 73, [a3] and in Year 10, it was [a3b] 75. [a4] The promise was 70, so every one is [a4b] above it. [sp] The second schedule covers the last [ti2] 5 years. [y1] It puts what the county thought it would need [y2] next to what it really spent. [y3] In Year 10, for example, it thought it would need [y3b] $3.4 million, and it spent [y3c] $3.6 million. That's a good sign. [y4] If a county spends too little, year after year, [y4b] the score will probably be the next thing to drop.

## When the promise breaks (break)

```screen
# In Year 13, the score __@ti1 falls below 70__
timeline 0..46
- @b1 0 w=300 Year 1 ;; Roads built
- @b2 span green 0..12 No depreciation
- @b3 12 w=300 Year 13 ;; __@b3b=yellow* Below 70__
- @b4 span gray 12..46 __@b4b 34 years left__
text @b5 The first 12 years __@b5b stay as they are__
--- @dep
# Start now, and __@ti2=yellow* don't go back__
[left 34]
image pavement-crew 1:1 w=410
[right]
table From Year 13 on | Amount
- @d1 The roads, at cost | ((@d1b $68 million))
- @d2 Years left | ((@d2b 34))
- (total) @d3 Depreciation each year | ((@d3b $2 million))
text @d4 It's __@d4b* a change in estimate__
```

Now suppose that things go wrong. [b1] Sun Bear County has used this method since Year 1. [b2] For 12 years, it works. Then the money gets cut, and the crews stop coming. [b3] In Year 13, the score [ti1] [b3b] falls well below 70, and there's no plan to get it back. So the county can't use the modified approach anymore. [b4] Its engineers think that the roads have [b4b] 34 years left. What does it do about all of those years without depreciation? [b5] Nothing. The roads really were in good shape then, so those years [b5b] stay as they are. [dep] It starts depreciating now, and it [ti2] doesn't go back. [d1] With the new lane, the roads are on the books at [d1b] $68 million. [d2] Spread that over [d2b] 34 years, [d3] and it's [d3b] $2 million a year from here on. [d4] That's [d4b] a change in estimate, and you never restate the past for one.

## A flood is something else (flood)

```screen
# An __@ti1* impairment__ is big, and nobody expected it
[left 36]
image broken-bridge 1:1 w=440
[right]
table A flood hits a bridge | Amount
- @f1 On the books | ((@f1b $6 million))
- @f2 Cost to repair it today | ((@f2b $3 million))
- @f3 Cost to replace it today | ((@f3b $15 million))
--- @loss
# The flood took __@ti2* 20% of the bridge__
stack max=15 A new bridge, at today's prices: $15 million
- @h1 green 3 __@h1b $3 million__ ;; The repair: __@h1c 20%__
- gray 12 The rest
stack max=6 The same bridge, on the books: $6 million
- @h3 green 1.2 __@h3b* $1.2 million__ ;; The loss: 20%
- @h2 gray 4.8 $4.8 million ;; Still there
text @h6 Not $3 million: that's in __@h6b=yellow today's prices__
--- @ins
# Insurance __@ti4 lowers the loss__
[left 32]
image insurance 1:1 w=400
[right]
table Insurance pays in the same year | Amount
- @h4a The loss | $1,200,000
- @h4 From the insurance company | ((@h4b (500,000)))
- (total) @h5 The loss that's reported | ((@h5b $700,000))
text @h7 Paid in a later year? It's __@h7b revenue__ then
--- @oth
# __@ti3 Other causes__ have their own test
cards h=200
- @i1 ![flooded-school] Damage ;; __@i1c Cost to restore__
- @i2 ![courthouse] A new law ;; __@i2c Service lost__
- @i3 ![builder] Work stopped ;; Lower of // __@i3c book or fair value__
- @i4 ![calendar] Temporary ;; __@i4b No loss__
```

Falling below the promise isn't the same thing as [ti1] an impairment. That's for something big that nobody expected, like a flood. [f1] Say that a bridge is on the books at [f1b] $6 million. [f2] To repair the damage, the county would pay [f2b] $3 million today, [f3] and a whole new bridge would cost [f3b] $15 million. [loss] So how much of the bridge did the flood take? [h1] The repair is [h1b] $3 million out of $15 million, [h1c] or 20%. So the flood took [ti2] 20% of the bridge. Now do the same on the books. [h3] 20% of $6 million is a loss of [h3b] $1.2 million, [h2] and $4.8 million is still there. [h6] Why isn't the loss just $3 million? Because that's in [h6b] today's prices, and the bridge on the books isn't. [ins] What if the county has insurance? That [ti4] lowers the loss. [h4a] The loss was $1.2 million. [h4] If the insurance company pays [h4b] $500,000 in the same year, take that off, [h5] and you report [h5b] $700,000. [h7] If the money comes in a later year, it's [h7b] revenue then. [oth] That was the test for damage, but [ti3] other causes have their own. [i1] For damage, you look at [i1c] the cost to restore it. [i2] If a new law or new technology makes the asset less useful, you look at how much [i2c] service was lost, like beds in a jail. [i3] If the county stops in the middle of a project, you use [i3c] the book value or the fair value, whichever is lower. [i4] And if the county can show that it's only temporary, there's [i4b] no loss at all.

## What to check, and when (recap)

```screen
# The roads __@ti1 stay at cost__ while they're kept up
recap
- @z1 :hammer: Repairs that keep it the same | @z1b __@z1c* Expense__
- @z2 :plus: More capacity, or a better road | @z2b __@z2c* Add it to the asset__
- @z3 :folder-open: In the supplementary information | @z3b __@z3c* 3 assessments__, // __@z3d* 5 years__ of costs
- @z4 :trending-down: The promise is broken | @z4b __@z4c* Depreciate from now on__
- @z5 :waves: Sudden damage | @z5b __@z5c* Test for impairment__
```

So the roads [ti1] stay at cost for as long as the county keeps them up. [z1] Repairs that keep them the same [z1b] are [z1c] an expense. [z2] If the money adds capacity, or makes them better, [z2b] it's [z2c] added to the asset. [z3] The supplementary information [z3b] has [z3c] 3 assessments, and [z3d] 5 years of costs. [z4] If the county can't keep the promise, [z4b] it [z4c] depreciates from that point on. [z5] And if there's sudden damage, [z5b] you [z5c] test for an impairment.

## Where to go next (outro)

[links] So neither county was wrong. One of them counts the wear, and the other one pays to stop it. [next] In the next video, a city's funds start paying each other, and we'll see which of those payments disappear when you look at the whole city. [date] Think it over until then.
