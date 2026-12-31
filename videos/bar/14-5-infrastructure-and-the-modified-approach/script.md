---
number: 14.5
title: Roads that are never depreciated
subtitle: What a county has to promise, and then prove
bear: bicycle
question: MCQ-BAR-01015
links: Capital Assets and Infrastructure Assets: the chapter, practice questions, and a simulation
---

## Same roads, different numbers (hook)

```screen
# Which county is wrong?
[left 50]
image paving 1:1 w=440
[right]
table Roads built for $60 million | Reported today
- @k Kodiak County | $45 million
- @s Sun Bear County | $60 million
```

Ten years ago, two counties each built the same roads. They paid the same price, $60 million. [k] Today, Kodiak County reports its roads at $45 million. [s] Sun Bear County still reports its roads at $60 million, as if nobody had ever driven on them. You might think that somebody forgot to record depreciation. Nobody did. Sun Bear County is allowed to skip it, because it made a promise. [title] In this video, we'll look at that promise, how a county proves that it's keeping it, and what happens when it can't.

## If it never wears out, why depreciate it? (idea)

```screen
# Two ways to count the same road
chart h=540 x=0..40 y=0..75:15 $ xt="0 New, 10 Year 10, 20 Year 20, 30 Year 30, 40 Year 40"
- @d line gray 0,60 40,0 at=24,34 ;; Depreciated
- @m line green 0,60 40,60 at=24,68 ;; Modified approach
small @only Only for roads, bridges, and other assets that work together as a system
```

Normally, a road is like any other asset. [d] Kodiak County thinks that its roads will last 40 years, so it takes off $1.5 million a year, and the number slides down to zero. But think about a real road. If a crew fixes it every summer, it might be just as good in 40 years as it is today. So have you really used it up? [m] That's the idea behind the modified approach. The county keeps the roads at cost, with no depreciation at all. Instead, whatever it spends to keep them up goes straight to expense. [only] It's a choice, and it's only for things like roads and bridges that work together as a system. You can't do it for a truck, or for city hall.

## The score has to stay above the line (score)

```screen
# The repairs hold the score up
svg h=580
<g data-at="line" data-fx="fade"><path d="M0 196H1640" stroke="var(--text)" stroke-width="3" /><text x="1640" y="240" class="sm" text-anchor="end" font-weight="500">The promise: 70</text></g>
<path d="M4 66L230 157" fill="none" stroke="var(--green)" stroke-width="6" data-at="wear" data-fx="draw" pathLength="1000" style="stroke-dasharray:1000" />
<path d="M230 157L238 79L464 157L472 79L698 144L706 66L932 144L940 66L1166 157L1174 79L1400 157L1408 79L1634 170" fill="none" stroke="var(--green)" stroke-width="6" data-at="fix" data-fx="draw" pathLength="1000" style="stroke-dasharray:1000" />
<g data-at="fix" data-fx="up"><column x="72" y="280" width="90" height="120" class="gray" /><column x="306" y="280" width="90" height="120" class="gray" /><column x="540" y="280" width="90" height="120" class="gray" /><column x="774" y="280" width="90" height="120" class="gray" /><column x="1008" y="280" width="90" height="120" class="gray" /><column x="1242" y="280" width="90" height="120" class="gray" /><column x="1476" y="280" width="90" height="120" class="gray" /></g>
<rect x="0" y="400" width="1640" height="64" fill="var(--road)" /><rect x="40" y="429" width="56" height="6" fill="#ffffff" /><rect x="150" y="429" width="56" height="6" fill="#ffffff" /><rect x="260" y="429" width="56" height="6" fill="#ffffff" /><rect x="370" y="429" width="56" height="6" fill="#ffffff" /><rect x="480" y="429" width="56" height="6" fill="#ffffff" /><rect x="590" y="429" width="56" height="6" fill="#ffffff" /><rect x="700" y="429" width="56" height="6" fill="#ffffff" /><rect x="810" y="429" width="56" height="6" fill="#ffffff" /><rect x="920" y="429" width="56" height="6" fill="#ffffff" /><rect x="1030" y="429" width="56" height="6" fill="#ffffff" /><rect x="1140" y="429" width="56" height="6" fill="#ffffff" /><rect x="1250" y="429" width="56" height="6" fill="#ffffff" /><rect x="1360" y="429" width="56" height="6" fill="#ffffff" /><rect x="1470" y="429" width="56" height="6" fill="#ffffff" /><rect x="1580" y="429" width="56" height="6" fill="#ffffff" />
<text x="117" y="510" class="ax" text-anchor="middle">Year 1</text><text x="351" y="510" class="ax" text-anchor="middle">Year 2</text><text x="585" y="510" class="ax" text-anchor="middle">Year 3</text><text x="819" y="510" class="ax" text-anchor="middle">Year 4</text><text x="1053" y="510" class="ax" text-anchor="middle">Year 5</text><text x="1287" y="510" class="ax" text-anchor="middle">Year 6</text><text x="1521" y="510" class="ax" text-anchor="middle">Year 7</text>
<g data-at="fix" data-fx="fade"><text x="0" y="572" class="sm" font-weight="500">$3 million a year of repairs</text></g>
<g data-at="score" data-fx="fade"><text x="246" y="52" class="ax">Score</text></g>
```

Here's how Sun Bear County does it. Every road gets a score out of 100, for things like cracks and potholes. [line] Then the county picks a level, and tells everybody what it is. Sun Bear County promised to stay at 70, or better. [wear] Trucks and winter bring the score down. [fix] So each year, the county spends about $3 million on repairs, and the score goes back up. [score] Follow that line across. It falls, and it climbs, but it never drops through the promise. As long as that's true, the roads aren't being used up. And if the county ever stops paying for the repairs, you can see what's going to happen to that line.

## It has to prove it (rules)

```screen
# A promise isn't enough by itself
[left 64]
list numbers
- @r1 Keep a list ;; @r1b Every road, up to date
- @r2 Check the condition ;; @r2b At least every ==3 years==
- @r3 Estimate the cost ;; @r3b Every year, to stay at the promised level
- @r4 Keep the records ;; @r4b They show that the roads are at the level, or close to it
[right]
image city-safety-hub 1:1 w=400
```

A county can't just say that its roads are fine. It needs a system for managing them. [r1] It keeps a list of everything it has, [r1b] and keeps that list up to date. [r2] It checks the condition of the roads, and gives them a score. [r2b] It has to do that at least every three years. [r3] And every year, it estimates [r3b] what it'll cost to keep them at the level that it promised. [r4] Then it needs the records [r4b] to show that the roads really are at that level, or about there. If you see a question where the last assessment was five years ago, stop right there. That county can't use this method.

## Keeping it up, or making it bigger? (costs)

```screen
# Ask what the money did
svg h=300
<rect x="0" y="46" width="700" height="74" fill="var(--road)" /><rect x="0" y="120" width="700" height="74" fill="var(--road)" /><rect x="20" y="117" width="52" height="6" fill="#ffffff" /><rect x="120" y="117" width="52" height="6" fill="#ffffff" /><rect x="220" y="117" width="52" height="6" fill="#ffffff" /><rect x="320" y="117" width="52" height="6" fill="#ffffff" /><rect x="420" y="117" width="52" height="6" fill="#ffffff" /><rect x="520" y="117" width="52" height="6" fill="#ffffff" /><rect x="620" y="117" width="52" height="6" fill="#ffffff" /><g data-at="keep" data-fx="fade"><rect x="60" y="70" width="84" height="26" rx="8" style="fill:var(--text)" /><rect x="230" y="144" width="84" height="26" rx="8" style="fill:var(--text)" /><rect x="400" y="70" width="84" height="26" rx="8" style="fill:var(--text)" /><rect x="570" y="144" width="84" height="26" rx="8" style="fill:var(--text)" /></g>
<rect x="860" y="46" width="700" height="74" fill="var(--road)" /><rect x="860" y="120" width="700" height="74" fill="var(--road)" /><rect x="880" y="117" width="52" height="6" fill="#ffffff" /><rect x="980" y="117" width="52" height="6" fill="#ffffff" /><rect x="1080" y="117" width="52" height="6" fill="#ffffff" /><rect x="1180" y="117" width="52" height="6" fill="#ffffff" /><rect x="1280" y="117" width="52" height="6" fill="#ffffff" /><rect x="1380" y="117" width="52" height="6" fill="#ffffff" /><rect x="1480" y="117" width="52" height="6" fill="#ffffff" /><g data-at="add" data-fx="sweep"><rect x="860" y="198" width="700" height="70" style="fill:var(--tint)" /><rect x="860" y="263" width="700" height="5" style="fill:var(--green)" /></g>
<text x="0" y="20" class="sm" font-weight="500">Fill, patch, and repave</text><text x="860" y="20" class="sm" font-weight="500">Add a lane</text>
table | Repairs, $3 million | New lane, $8 million
- @c1 What you do with it | @c1 Expense | @c2 Add it to the asset
- @c3 The roads after that | @c3 $60 million | @c3 $68 million
```

So under this method, there's one question for every dollar that goes into the road. Did it keep the road up, or make it better than it was? [keep] Filling cracks and repaving just keep it the way it was. [c1] So that $3 million is an expense. [add] Now, suppose the county adds a lane, and more cars can get through. That's more road than it had before. [c2] So the $8 million gets added to the asset. [c3] After that, the roads are at $68 million, and there's still no depreciation. Be careful with that last part. Skipping depreciation doesn't mean that every cost is an expense. If it adds capacity, or makes the road work better, you capitalize it.

## The roads join everything else (net)

```screen
# Net capital assets, in one total
table Sun Bear County, in millions | Cost | Used up | Net
- @n1 Roads | $68 | | $68
- @n2 Land | 5 | | 5
- @n3 Under construction | 3 | | 3
- @n4 Buildings | 40 | (12) | 28
- @n5 Leased equipment | 2 | (1) | 1
- (total) @n6 Net capital assets | $118 | ($13) | $105
```

The exam might ask you for a total called net capital assets. It's everything that the county owns or leases, less what's been used up. [n1] The roads go in at cost, because they aren't depreciated. [n2] Land isn't either, [n3] and neither is anything that's still being built. [n4] For the buildings, take off the depreciation. [n5] For the leased equipment, take off the amortization. [n6] That's $105 million. And remember, that's in the government-wide statements. The General Fund doesn't report roads at all.

## Where the proof goes (rsi)

```screen
# First, the last 3 assessments
[left 70]
table Assessment | Promised | Score
- @a1 Year 4 | 70 | 76
- @a2 Year 7 | 70 | 73
- @a3 Year 10 | 70 | 75
text @lv Remember **3 and 5**
[right]
image gov-sbitas-cloud-bridge 1:1 w=360
--- @sp
# Then the last 5 years of spending
chart h=560 x=6..10 y=0..4:1 xt="6 Year 6, 7 Year 7, 8 Year 8, 9 Year 9, 10 Year 10"
- @y1 line gray 6,3.0 7,3.1 8,3.2 9,3.3 10,3.4 at=8.6,2.6 ;; Estimated
- @y2 line green 6,3.3 7,3.0 8,3.5 9,3.4 10,3.6 at=6.4,3.75 ;; Spent
small Repairs, in millions of dollars
```

How would somebody outside the county know if it's keeping the promise? They look in the required supplementary information, after the notes. There are two schedules, and the numbers to remember [lv] are 3 and 5. The first one has the last three assessments. [a1] Here they're from Year 4, [a2] Year 7, [a3] and Year 10. And you can compare each one to the promise. [sp] The second one covers the last five years. [y1] It puts what the county thought it would need next to what it [y2] really spent. If the green line stays below the gray one, the score will probably be the next thing to drop.

## When the promise breaks (break)

```screen
# Start now, and don't go back
timeline 0..46
- @b1 0 Year 1 ;; $60 million
- @b2 span green 0..12 Modified approach
- @b3 12 Year 13 ;; Below 70
- @b4 span gray 12..46 34 years left
table From Year 13 on | Amount
- @d1 The roads, at cost | $68 million
- @d2 Years left | 34
- (total) @d3 Depreciation each year | $2 million
```

Now suppose that things go wrong. [b1] Sun Bear County has used this method since Year 1. [b2] For 12 years, it works. Then the money gets cut, and the crews stop coming. [b3] In Year 13, the score falls well below 70, and there's no plan to get it back. The county can't use the modified approach anymore. So what does it do about all of those years without depreciation? Nothing. The roads really were in good shape then. It just starts depreciating now. [d1] With that new lane, the roads are on the books at $68 million. [d2] The engineers think that they have [b4] 34 years left. [d3] So that's $2 million a year from here on. It's a change in estimate, and you don't restate the past.

## A flood is something else (flood)

```screen
# Damage gets its own test
[left 56]
table A flood hits a bridge | Amount
- @f1 On the books | $6,000,000
- @f2 Cost to repair it | 3,000,000
- @f3 Cost to replace it | 15,000,000
- (total) @f4 Loss, 20% of $6,000,000 | $1,200,000
[right]
note @n Why not $3,000,000? ;; @n2 That's today's price for an older bridge
image government 1:1 w=310
```

Falling below the promise isn't the same thing as an impairment. That's for something big that nobody expected, like a flood. [f1] Say that a bridge is on the books at $6 million. [f2] Fixing the damage would cost $3 million, [f3] and a whole new bridge would cost 15. So the flood took out 20 percent of the bridge. [f4] Take 20 percent of the $6 million, and the loss is $1.2 million. [n] Why not use the $3 million? [n2] Because that's in today's prices, and the bridge on your books isn't. The exam likes to put that number in the choices.

## What to check, and when (recap)

```screen
# No depreciation, as long as it's kept up
recap
- @z1 Repairs that keep it the same | @z1b Expense
- @z2 More capacity, or a better road | @z2b Add it to the asset
- @z3 In the supplementary information | @z3b 3 assessments, 5 years of costs
- @z4 The promise is broken | @z4b Depreciate from now on
- @z5 Sudden damage | @z5b Test for impairment
```

So the roads stay at cost for as long as the county keeps them up. [z1] Repairs that keep them the same [z1b] are an expense. [z2] If the money adds capacity, or makes them better, [z2b] it's added to the asset. [z3] The supplementary information [z3b] has three assessments, and five years of costs. [z4] If the county can't keep the promise, [z4b] it starts depreciating from that point on. [z5] And if there's sudden damage, [z5b] that's an impairment question.

## A city that lets its bridges go (question)

Here's one from the book. A city has been using the modified approach for its bridges, and it isn't keeping them up. Think about what it should do now, and what it should do about the years before. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# From Year 6 on, and no earlier
[left 46]
blocks 10 ;; Year 1 | Year 10
- @w1 gray 5
- @w2 green 5
text @w3 Years 1 to 5: leave them alone
text @w4 Year 6 on: **depreciate**
[right]
answers
- @x1 Keep the modified approach and explain the ... ;; It no longer qualifies
- @x2 Restate prior years for the depreciation that ... ;; Those years were right
- @ok Depreciate them prospectively, as a change in estimate
- @x3 Write off the bridges' carrying amount as ... ;; They're still standing
```

The city met the rules until Year 6, and then it didn't. [w1] So the first five years were done right, [w3] and they stay the way they are. [w2] From Year 6 on, [w4] it depreciates the bridges. [ok] That's a change in estimate, and it only goes forward. [x1] It can't keep using the method and just explain the problem, because you only get to use it while you meet the rules. [x2] It doesn't restate the earlier years, since nothing was wrong with them. [x3] And it doesn't write the bridges off. They need work, but cars are still driving over them.

## Where to go next (outro)

As it turns out, neither county was wrong. One of them counts the wear, and the other one pays to stop it. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation about a county's roads and bridges. [next] In the next video, a city's funds start paying each other, and we'll see which of those payments disappear when you look at the whole city. [date] See you there.
