---
number: 4.6
title: How wrong can the plan be? // Tornado, scenarios, // and expected value
subtitle: Every number in a plan is a guess
bear: biplane
voice: Tegan
spoken: shine
links: Sensitivity, Scenarios, and Predictive Analytics: the chapter, its practice questions, and a simulation
---

## Five guesses (hook)

```screen
# __@ti1* Every number__ in a plan is a guess
cards h=240
- @w1 ![magnifier] Sensitivity ;; @w1b Change one guess
- @w2 ![what-if-weather] Scenarios ;; @w2b Change several together
- @w3 ![coins] Expected value ;; @w3b Weigh them by the odds
--- @pl
# Should Grizzly Air __@ti2 buy a plane__?
[left 42]
image plane 1:1 w=500
[right]
table Grizzly Air's plane | It adds
- @a If the plan is right | ((@a1 $99,000))
- @b If the summers are bad | ((@b1=black -$140,000))
text @g There are __@g1 five guesses__ in that plan
```

[ti1] Every number in a plan is a guess. So before you trust a plan, you test it, and there are three ways to do that. [w1] Sensitivity analysis [w1b] changes one guess at a time. [w2] Scenario analysis [w2b] changes several of them together. [w3] And expected value [w3b] weighs the good results and the bad ones by their odds. [pl] Here's a plan to test. Grizzly Air wants to [ti2] buy a small plane, and sell sightseeing flights. [a] The plan says that it'll add [a1] $99,000 to the value of the company. That's a very exact number. [g] But there are [g1] five guesses inside it, like how many people will buy a ticket. [b] And with a few bad summers, it loses [b1] $140,000. [title] In this video, we'll start with [base] what the plan says. Then we'll change [ten] one guess at a time, draw [tor] the tornado, and find [flip] where the answer flips. After that, we'll let [scen] everything go wrong together, [ev] weigh the results by their odds, and [risk] compare the risk of two projects.

## What the plan says (base)

```screen
# The plane should bring in __@ti1 $125,000 a year__
[left 40]
image empty-seat 1:1 w=480
[right]
table Grizzly Air's plan | In a year
- @a 2,500 passengers × $70 | @a1 $175,000
- @b Pilot and hangar | @b1 (50,000)
- (total) @c Cash | @c1 ((@c1b $125,000))
text @c2 It will fly for __@c2b five years__
--- @pv
# What is left is __@ti2* the net present value__
text @d00 Discount rate: __@d0 8%__
stack max=499000 Five years of that cash, in today's money: __@d1* $499,000__
- @e gray 400000 $400,000 ;; Price of the plane
- @f green 99000 __@f1 $99,000__ ;; Net present value, or NPV
--- @rule
# The rule goes by __@ti3 zero__
buckets h=250
- @r1 ![plane] Above zero
  - @r1a __@r1b Buy__ the plane
- @r2 ![manager-says-no] Below zero
  - @r2a __@r2b=yellow Do not__ buy it
```

[a] The plan says that 2,500 passengers will fly each year. Each one leaves $70, after the fuel, [a1] and that's $175,000. [b] The pilot and the hangar cost [b1] $50,000 a year. [c] So the plane should bring in [ti1] [c1] [c1b] $125,000 a year, [c2] for [c2b] five years. [pv] But money that comes later is worth less than money today. So you bring it back to today, at [d00] a discount rate. Grizzly uses [d0] 8%, and at that rate, five years of cash is worth [d1] $499,000. [e] Take away $400,000 for the plane, [f] and you have [f1] $99,000 left. That's [ti2] the net present value, or NPV. We'll work one out step by step in the videos on investments. [rule] For now, you just need the rule, and it goes by [ti3] zero. [r1] If it's above zero, [r1a] [r1b] you buy the plane. [r2] If it's below zero, [r2a] [r2b] you don't.

## One guess at a time (ten)

```screen
# Change one number, and __@ti1* leave the rest alone__
columns h=380 $
- @a gray The plan | 99,000
- @b green Passengers // 10% fewer | 29,000
- @c green Margin // 10% lower | 29,000
- @d gray Fixed costs // 10% higher | 79,000
text @sa That is __@sb* sensitivity analysis__
--- @own
# Is a 10% miss __@ti2=yellow just as likely__ for each one?
buckets h=230
- @o1 ![price-tag] Grizzly Air decides
  - @o1a The __@o1b ticket price__
  - @o2 So the margin will be close
- @o3 ![rainy-park] The weather decides
  - @o3a How many __@o3b=yellow people come__
  - @o4 It could be off by far more
text @o5 So give each guess __@o6* a range of its own__
```

So let's be wrong on purpose. Change one number, and [ti1] leave all the others alone. [a] The plan was $99,000. [b] If 10% fewer passengers come, it drops to $29,000. [c] If each one leaves 10% less, it's exactly the same, because you multiply those two together. [d] If the fixed costs are 10% higher, it's $79,000, so that guess doesn't matter as much. [sa] And that's [sb] sensitivity analysis. [own] But is a 10% miss [ti2] just as likely for all of them? [o1] Grizzly sets [o1a] its own [o1b] ticket price, and it knows about what fuel costs. [o2] So the margin will be close. [o3] But the weather decides [o3a] how many [o3b] people come, [o4] and that could be off by a lot more than 10%. [o5] So don't use 10% for everything. Give each guess [o6] a range of its own.

## The tornado (tor)

```screen
# How bad could it get, and __@ti1 how good__?
table Grizzly Air's five guesses | Bad end | Good end
- @a Passengers a year | @a1 1,800 | @a2 2,900
- @b Margin on each one | @b1 $64 | @b2 $74
- @c Discount rate | @c1 10% | @c2 6%
- @d Price of the plane | @d1 $430,000 | @d2 $380,000
- @e Fixed costs a year | @e1 $56,000 | @e2 $46,000
--- @dr
# The widest bar goes __@ti2* on top__
svg h=560
<text x="1187" y="46" text-anchor="middle" class="ax">The plan: $99,000</text>
<path d="M1187 74V530" stroke="var(--quiet)" stroke-width="3" />
<text data-at="t1" data-fx="fade" x="0" y="134" hl="sw">Passengers a year</text><bar x="560" y="92" width="992" height="58" class="green" data-at="t1" />
<text data-at="t2" data-fx="fade" x="0" y="222">Margin on each one</text><bar x="995" y="180" width="326" height="58" class="gray" data-at="t2" />
<text data-at="t3" data-fx="fade" x="0" y="310">Discount rate</text><bar x="1107" y="268" width="176" height="58" class="gray" data-at="t3" />
<text data-at="t4" data-fx="fade" x="0" y="398">Price of the plane</text><bar x="1091" y="356" width="166" height="58" class="gray" data-at="t4" />
<text data-at="t5" data-fx="fade" x="0" y="486">Fixed costs a year</text><bar x="1110" y="444" width="134" height="58" class="gray" data-at="t5" />
--- @z
# Only __@ti3 passengers__ could turn it into a loss
svg h=530
<text x="1187" y="46" text-anchor="middle" class="ax">The plan: $99,000</text>
<path d="M1187 74V530" stroke="var(--quiet)" stroke-width="3" />
<g data-at="z0" data-fx="fade"><path d="M870 74V530" stroke="var(--text)" stroke-width="4" /><text x="870" y="46" text-anchor="middle" font-weight="500">$0</text></g>
<text x="0" y="134" hl="z2">Passengers a year</text><bar x="560" y="92" width="992" height="58" class="green" />
<text x="0" y="222">Margin on each one</text><bar x="995" y="180" width="326" height="58" class="gray" />
<text x="0" y="310">Discount rate</text><bar x="1107" y="268" width="176" height="58" class="gray" />
<text x="0" y="398">Price of the plane</text><bar x="1091" y="356" width="166" height="58" class="gray" />
<text x="0" y="486">Fixed costs a year</text><bar x="1110" y="444" width="134" height="58" class="gray" />
<text data-at="z1" data-fx="fade" x="840" y="322" text-anchor="end" class="ax">None of these</text><text data-at="z1" data-fx="fade" x="840" y="372" text-anchor="end" class="ax">four reach zero</text>
text @ck So check __@ck2* the number of passengers__ first
```

For each guess, ask how bad it could reasonably get, and [ti1] how good. [a] For passengers, that's [a1] 1,800, [a2] up to 2,900. [b] The margin could be [b1] $64, [b2] or $74. [c] The discount rate could be [c1] 10%, [c2] or only 6%. [d] The plane could cost [d1] $430,000, [d2] or $380,000. [e] And the fixed costs could be [e1] $56,000, [e2] or $46,000. [dr] Now draw them, with the widest bar [ti2] on top. Each one goes from the bad end to the good end. [t1] Here are the passengers, [t2] the margin, [t3] the discount rate, [t4] the price of the plane, [t5] and the fixed costs. It looks like a tornado, so that's what it's called. The wider the bar, [sw] the more that guess matters. [z] So which ones could change your mind? [z0] Here's zero. [z1] Four of the bars never touch it. The hangar could cost as much as anybody thinks it might, and you'd still buy the plane. [z2] But the [ti3] passengers go right across. [ck] So don't spend your time on a better deal for the hangar. Go and find out [ck2] how many people will really come.

## Where does the answer flip? (flip)

```screen
# Ask __@ti0* how wrong you can be__
[left 42]
image dashboard-inspector 1:1 w=480
[right]
list plain
- @q01 Not this: What happens if we are wrong?
- @q02 This: __@q03 How wrong can we be__, // and still buy the plane?
--- @wb
# How many passengers __@ti1 make it zero__?
table Work backward from zero | A year
- @s1 Cash that pays for a $400,000 plane | @s1b $100,200
- @s2 Pilot and hangar | @s2b 50,000
- (total) @s3 What the passengers have to leave | @s3b $150,200
eq @s4 $150,200 ÷ $70 = | @s5 ((@s5b 2,146 passengers))
--- @rm
# That tells you __@ti2* how much room__ there is
table It flips at zero | Plan | Flips at | Room
- @a Passengers a year | 2,500 | @a1 2,146 | ((@a2=black 14%))
- @b Margin on each one | $70 | @b1 $60 | @b2 14%
- @c Price of the plane | $400,000 | @c1 $499,000 | @c2 25%
text @q Are __@q1* 2,146 passengers__ a safe bet?
```

You can also turn the question around. [q01] Don't ask what happens if you're wrong. [q02] Ask [ti0] [q03] how wrong you can be, and still buy the plane. [wb] So work backward, and find the number of passengers that [ti1] makes the net present value zero. [s1] The cash has to be worth $400,000 today. Over five years, at 8%, that takes about [s1b] $100,200 a year. [s2] Add the pilot and the hangar, [s2b] $50,000, [s3] and the passengers have to leave [s3b] $150,200. [s4] At $70 each, [s5] that's [s5b] 2,146 passengers. [rm] So now you know [ti2] how much room there is. [a] The plan says 2,500, and it flips at [a1] 2,146. [a2] That's 14% of room. [b] The margin can fall [b1] to about $60. [b2] That's 14%, too, but nobody thinks that it'll get that low. [c] And the plane could cost [c1] $499,000. [c2] That's 25% more. [q] So now it isn't about a formula anymore. Somebody at Grizzly can look at last summer, and tell you if [q1] 2,146 is a safe bet.

## When everything goes wrong together (scen)

```screen
# In a bad year, __@ti1=yellow more than one thing__ goes wrong
cards h=230 arrows
- @a ![trend] The economy is bad
- @b ![unused-vacation] Fewer people // travel
- @c ![price-tag] So it cuts // the ticket price
text @d One story moves __@d1* two of the guesses__
--- @tb
# So tell __@ti2* three stories__
table Grizzly Air | Worst | Base | Best
- @p Passengers a year | @w1 1,800 | @m1 2,500 | @g1 2,900
- @p2 Margin on each one | @w2 $64 | @m2 $70 | @g2 $74
- @p3 Fixed costs a year | @fx $50,000 | @fx $50,000 | @fx $50,000
- (total) @n Net present value | ((@n1=black -$140,000)) | @n2 $99,000 | ((@n3 $257,000))
--- @df
# One number, or __@ti3 one story__?
buckets h=240
- @d2 ![magnifier] Sensitivity analysis
  - @d2a It changes __@d2b* one number__ at a time
- @d3 ![what-if-weather] Scenario analysis
  - @d3a It changes __@d3b* several__ at once
```

A tornado moves one number, and holds the rest still. But in a bad year, does [ti1] only one thing go wrong? [a] Say that the economy is bad. [b] Fewer people travel. [c] So Grizzly has to cut its price to fill the seats. [d] That's one story, and it moves [d1] two of the guesses. [tb] So tell the story, and change everything that belongs in it. That's a scenario, and most people write [ti2] three. [p] [w1] In the worst case, 1,800 passengers come, [p2] [w2] and each one leaves $64. [m1] The base case [m2] is the plan. [g1] In the best case, 2,900 come, [g2] and they leave $74. [p3] [fx] The pilot and the hangar cost the same in all three. [n] And now you can see the whole range. [n1] In the worst case, it loses $140,000. [n2] The plan makes $99,000, [n3] and the best case makes $257,000. [df] So keep the two apart. [d2] Sensitivity analysis [d2a] changes [d2b] one number at a time. [d3] Scenario analysis [d3a] changes [d3b] several at once, because they all belong to [ti3] one story.

## Weigh them by the odds (ev)

```screen
# __@ti1* The expected value__ is a weighted average
table Grizzly Air's plane | Odds | Net present value | Odds × value
- @w Worst | @wp 25% | -$140,000 | @w3 __@w4=yellow ($35,000)__
- @b Base | @bp 50% | $99,000 | @b3 49,500
- @g Best | @gp 25% | $257,000 | @g3 64,250
- (total) @t Expected value | 100% | | ((@t1 $78,750))
--- @lk
# It is __@ti2=yellow not a prediction__
svg h=560
<g data-at="c1" data-fx="fade"><rect x="110" y="300" width="230" height="137" fill="var(--track)" /><rect x="110" y="432" width="230" height="5" fill="var(--quiet)" /><text x="225" y="483" text-anchor="middle">-$140,000</text><text x="225" y="529" text-anchor="middle" font-weight="500">Worst</text></g>
<column x="350" y="203" width="470" height="97" class="gray" data-at="c2" /><text data-at="c2" x="585" y="181" text-anchor="middle">$99,000</text><text data-at="c2" x="585" y="352" text-anchor="middle" font-weight="500">Base</text>
<column x="830" y="48" width="230" height="252" class="gray" data-at="c3" /><text data-at="c3" x="945" y="26" text-anchor="middle">$257,000</text><text data-at="c3" x="945" y="352" text-anchor="middle" font-weight="500">Best</text>
<path d="M90 300H1090" stroke="var(--text)" stroke-width="3" />
<g data-at="ln" data-fx="fade"><path d="M90 223H1090" stroke="var(--green)" stroke-width="5" stroke-dasharray="12 12" /><text x="1120" y="213" font-weight="500" hl="ln+0.6">Expected value</text><text x="1120" y="265">$78,750</text></g>
--- @use
# Use it to __@ti3* compare two projects__
cards h=240
- @av ![plane] The plane ;; __@av2 $78,750__, on average
- @cm ![shopkeeper] Another project ;; __@cm2 What is its average?__
text @od The odds __@od2=yellow are guesses__, too
```

Now, how likely is each one? [w] Grizzly gives the worst case [wp] 25%, [b] the base case [bp] 50%, [g] and the best case [gp] 25%. Multiply each result by its odds. [w3] The worst case takes away $35,000. [w4] Don't lose that minus sign. [b3] The base case adds $49,500, [g3] and the best case adds $64,250. [t] Put them together, and it's [t1] $78,750. That's [ti1] the expected value. [lk] But look at it next to the three results. [c1] The plane could lose $140,000. [c2] It could make $99,000, [c3] or $257,000. [ln] The expected value is here, and none of them stops there. So it's [ti2] not a prediction. Grizzly will buy one plane, and it'll get one of these three. [use] [av] The $78,750 is [av2] only an average. [od] And the odds [od2] are guesses, too, so it's only as good as they are. [cm] But if you have two projects, and you work out an average for each one, [cm2] [ti3] you can compare them.

## Which one is riskier? (risk)

```screen
# Grizzly Air could open __@ti1 a gift shop__ instead
[left 34]
image shopkeeper 1:1 w=420
[right]
table Gift shop | Odds | Value | Odds × value
- @a Worst | 20% | -$40,000 | @a1 ($8,000)
- @b Base | 50% | $30,000 | @b1 15,000
- @c Best | 30% | $80,000 | @c1 24,000
- (total) @d Together | | | ((@d1 $31,000))
--- @sd
# How far do the results __@ti2* spread out__?
table Gift shop | Result | Away from $31,000
- @e1 Worst | -$40,000 | @f1 -$71,000
- @e2 Base | $30,000 | @f2 -$1,000
- @e3 Best | $80,000 | @f3 +$49,000
--- @sq
# Square, weigh, add, and __@h4x* take the square root__
table In millions | Squared | Odds | Squared × odds
- @h1 Worst | 5,041 | @h2 20% | @h2 1,008
- @h1 Base | 1 | @h2 50% | @h2 1
- @h1 Best | 2,401 | @h2 30% | @h2 720
- (total) @h3 Variance | | | @h3 1,729
eq @h4 The square root is the standard deviation: | @h6 ((@h7 $42,000))
--- @cv
# Divide by the expected value, and it is __@ti3 a fair comparison__
table | Plane | Gift shop
- @j1 Standard deviation | @j2 $142,000 | @j3 $42,000
- @k1 Expected value | @k2 ÷ $78,750 | @k3 ÷ $31,000
- (total) @l1 Coefficient of variation | ((@l2=black 1.80)) | ((@l3 1.34))
text @l4 It is the risk for __@l5* each dollar you expect__
text @l6 The gift shop has __@l7 less of it__
```

Let's try it. Grizzly could open [ti1] a gift shop instead. [a] There's a 20% chance that it loses $40,000, [b] a 50% chance that it makes $30,000, [c] and a 30% chance that it makes $80,000. [a1] That's minus $8,000, [b1] plus $15,000, [c1] plus $24,000. [d] So the expected value is [d1] $31,000. The plane's is higher. But which one is riskier? [sd] For that, you measure how far the results [ti2] spread out around the average. [e1] The worst one is [f1] $71,000 below it, [e2] the base case is [f2] only $1,000 below, [e3] and the best one is [f3] $49,000 above. [sq] Now [h1] square each distance, so that the minus signs go away. [h2] Weigh each one by its odds, just like before. [h3] Add them up, and that's called the variance. But it's in squared dollars, and nobody knows what those are. [h4] So [h4x] take the square root, and you're back to dollars, [h6] about [h7] $42,000. That's the standard deviation. [cv] [j1] Do the same for the plane, [j2] and it's $142,000. [j3] But the plane is a bigger project, so of course it swings more. [k1] To make it [ti3] a fair comparison, divide by [k2] [k3] the expected value. [l1] That's the coefficient of variation. [l2] The plane is 1.80, [l3] and the gift shop is 1.34. [l4] It's the risk that you take for [l5] each dollar you expect. So the plane makes more on average, [l6] but the gift shop takes [l7] less risk for each dollar.

## What to keep (recap)

```screen
# How do you test a plan?
recap
- @r1 Sensitivity | @r1b __@r1c* One guess__ at a time
- @r2 Tornado | @r2b __@r2c* The widest bar__ matters most
- @r3 Where it flips | @r3b __@r3c* Work backward__ from zero
- @r4 Scenario | @r4b Several guesses, __@r4c* one story__
- @r5 Expected value | @r5b __@r5c* Weigh each result__ by its odds
- @r6 Coefficient of variation | @r6b Standard deviation ÷ __@r6c* expected value__
```

So how do you test a plan? [r1] With sensitivity analysis, you change [r1b] [r1c] one guess at a time. [r2] In a tornado, [r2b] [r2c] the widest bar matters most. [r3] To find where the answer flips, [r3b] [r3c] work backward from zero. [r4] A scenario [r4b] changes several guesses, because they belong to [r4c] one story. [r5] For the expected value, [r5b] [r5c] weigh each result by its odds. [r6] And to compare the risk of two projects, [r6b] divide the standard deviation by [r6c] the expected value.

## Where to go next (outro)

[links] So the next time somebody shows you one exact number, ask them which guess it depends on. [next] In the next video, we'll test the forecast itself. We'll see what a computer can tell you about how good it is, and how you can find out, a year later, if the person who made it was too hopeful.
