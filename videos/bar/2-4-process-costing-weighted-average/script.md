---
number: 2.4
title: Process costing 1: // equivalent units and // the weighted average
subtitle: What does a gallon cost when some are half done?
bear: painting
question: MCQ-BAR-00090
---

## What did a gallon cost? (hook)

```screen
# 1,000 gallons, $12,200, and no easy answer
[left 42]
image paint 4:3 ;; A row of large paint mixing tanks in a factory, most of them full of blue paint, with two at the end still being stirred
[right]
table A gallon in April | Cost
- @a $12,200 ÷ 1,000 worked on | @a2 $12.20
- @b $12,200 ÷ 800 finished | @b2 $15.25
- (hl) @c The right answer | ?
```

Kodiak Inc. makes paint. At the end of April, its Mixing Department has $12,200 of costs to explain, and it worked on 1,000 gallons. So what did a gallon cost? [a] Divide, [a2] and you get $12.20. But 200 of those gallons aren't finished yet. They've had only half of the work, so they shouldn't count as whole gallons. [b] So should we divide by the 800 that are done? [b2] That's $15.25, and now those 200 gallons cost nothing at all. That can't be right, either. [c] The answer is somewhere in between. [title] In this video, we'll find it, and the trick is to stop counting gallons and start counting work.

## Follow the department (dept)

```screen
# Nobody orders tank number 7
svg h=330
<road y="80" from="240" to="1440" around="840" data-at="f2" />
<g data-at="f1" data-fx="fade"><icon name="barrel" x="150" y="25" size="110" /><text x="150" y="200" text-anchor="middle" font-weight="500">Mixing</text><text x="150" y="248" text-anchor="middle" class="ax">Work in process</text></g>
<g data-at="f2" data-fx="fade"><icon name="paint-bucket" x="840" y="25" size="110" /><text x="840" y="200" text-anchor="middle" font-weight="500">Canning</text><text x="840" y="248" text-anchor="middle" class="ax">Work in process</text></g>
<g data-at="f3" data-fx="fade"><icon name="warehouse" x="1530" y="25" size="110" /><text x="1530" y="200" text-anchor="middle" font-weight="500">Finished goods</text><text x="1530" y="248" text-anchor="middle" class="ax">Ready to sell</text></g>
[left 50]
note @avg One average cost ;; Every gallon is the same
[right]
note @tr Transferred-in cost ;; Mixing's cost, inside Canning
```

In the last video, every boat had its own cost sheet. That works when each job is different. But paint is just paint. Nobody can say which gallon is theirs, and nobody cares. [avg] So we don't follow the gallon. We follow the department, add up what it spent in a month, and spread it over everything it made. That's process costing. [f1] Each department has its own work in process account. When Mixing finishes a gallon, [f2] the gallon moves to Canning, and its cost moves with it. [tr] Canning calls that transferred-in cost. [f3] And at the end, it all lands in finished goods. So if we can get the cost of one gallon out of Mixing, the rest is easy.

## Two halves make a whole (half)

```screen
# Two half-finished tanks hold one tank of work
svg h=430
<g><rect x="120" y="40" width="220" height="280" fill="var(--track)" /><rect x="400" y="40" width="220" height="280" fill="var(--track)" /></g>
<g data-at="h1" data-fx="fade"><rect x="120" y="180" width="220" height="140" fill="var(--line)" /><rect x="120" y="180" width="220" height="5" fill="var(--quiet)" /><text x="230" y="376" text-anchor="middle" class="ax">Half done</text></g>
<g data-at="h2" data-fx="fade"><rect x="400" y="180" width="220" height="140" fill="var(--line)" /><rect x="400" y="180" width="220" height="5" fill="var(--quiet)" /><text x="510" y="376" text-anchor="middle" class="ax">Half done</text></g>
<g data-at="eq" data-fx="fade"><path d="M700 170H760M700 194H760" stroke="var(--text)" stroke-width="6" stroke-linecap="round" /></g><g data-at="eq" data-fx="fade"><rect x="840" y="40" width="220" height="280" fill="var(--track)" /><rect x="840" y="40" width="220" height="280" fill="var(--tint)" /><rect x="840" y="40" width="220" height="5" fill="var(--green)" /><text x="950" y="376" text-anchor="middle" font-weight="500">One whole tank</text></g>
<g data-at="eu" data-fx="fade"><text x="1160" y="170" font-weight="500">Equivalent units</text><text x="1160" y="220" class="ax">Whole units of work</text></g>
text @ex 200 gallons, half done = **100 equivalent units**
```

Here's the idea that everything else rests on. Take a tank of paint that's half done. [h1] I don't mean that it's half full. It's full of paint, but it's had only half of the mixing. The level in this drawing shows the work. [h2] Here's another one, just like it. [eq] How much work is that altogether? The same as one tank, done from start to finish. [eu] That's all an equivalent unit is. It's the number of whole units that you could've made with the same work. [ex] So 200 gallons that are 50% done count as 100. Not 200, and not zero.

## April, tank by tank (month)

```screen
# First, follow the gallons
svg h=560
<g data-at="a1" data-fx="fade"><text x="0" y="86" font-weight="500">What came in</text><text x="0" y="134" class="ax">1,000 gallons</text></g>
<g data-at="a1" data-fx="fade"><rect x="340" y="20" width="118" height="150" fill="var(--track)" /><rect x="340" y="58" width="118" height="112" fill="var(--ahead)" /><rect x="340" y="58" width="118" height="5" fill="var(--text)" /><rect x="476" y="20" width="118" height="150" fill="var(--track)" /><rect x="476" y="58" width="118" height="112" fill="var(--ahead)" /><rect x="476" y="58" width="118" height="5" fill="var(--text)" /><rect x="612" y="20" width="118" height="150" fill="var(--track)" /><rect x="612" y="58" width="118" height="112" fill="var(--ahead)" /><rect x="612" y="58" width="118" height="5" fill="var(--text)" /><rect x="748" y="20" width="118" height="150" fill="var(--track)" /><rect x="748" y="58" width="118" height="112" fill="var(--ahead)" /><rect x="748" y="58" width="118" height="5" fill="var(--text)" /><text x="340" y="222">400, 75% done</text></g>
<g data-at="a2" data-fx="fade"><rect x="884" y="20" width="118" height="150" fill="var(--track)" /><rect x="1020" y="20" width="118" height="150" fill="var(--track)" /><rect x="1156" y="20" width="118" height="150" fill="var(--track)" /><rect x="1292" y="20" width="118" height="150" fill="var(--track)" /><rect x="1428" y="20" width="118" height="150" fill="var(--track)" /><rect x="1564" y="20" width="118" height="150" fill="var(--track)" /><text x="884" y="222">600, started in April</text></g>
<g data-at="b1" data-fx="fade"><text x="0" y="386" font-weight="500">Where it went</text><text x="0" y="434" class="ax">1,000 gallons</text></g>
<g data-at="b1" data-fx="fade"><rect x="340" y="320" width="118" height="150" fill="var(--track)" /><rect x="340" y="320" width="118" height="150" fill="var(--ahead)" /><rect x="340" y="320" width="118" height="5" fill="var(--text)" /><rect x="476" y="320" width="118" height="150" fill="var(--track)" /><rect x="476" y="320" width="118" height="150" fill="var(--ahead)" /><rect x="476" y="320" width="118" height="5" fill="var(--text)" /><rect x="612" y="320" width="118" height="150" fill="var(--track)" /><rect x="612" y="320" width="118" height="150" fill="var(--ahead)" /><rect x="612" y="320" width="118" height="5" fill="var(--text)" /><rect x="748" y="320" width="118" height="150" fill="var(--track)" /><rect x="748" y="320" width="118" height="150" fill="var(--ahead)" /><rect x="748" y="320" width="118" height="5" fill="var(--text)" /><text x="340" y="522">400, finished</text></g>
<g data-at="b2" data-fx="fade"><rect x="884" y="320" width="118" height="150" fill="var(--track)" /><rect x="884" y="320" width="118" height="150" fill="var(--line)" /><rect x="884" y="320" width="118" height="5" fill="var(--quiet)" /><rect x="1020" y="320" width="118" height="150" fill="var(--track)" /><rect x="1020" y="320" width="118" height="150" fill="var(--line)" /><rect x="1020" y="320" width="118" height="5" fill="var(--quiet)" /><rect x="1156" y="320" width="118" height="150" fill="var(--track)" /><rect x="1156" y="320" width="118" height="150" fill="var(--line)" /><rect x="1156" y="320" width="118" height="5" fill="var(--quiet)" /><rect x="1292" y="320" width="118" height="150" fill="var(--track)" /><rect x="1292" y="320" width="118" height="150" fill="var(--line)" /><rect x="1292" y="320" width="118" height="5" fill="var(--quiet)" /><text x="884" y="522">400, start to finish</text></g>
<g data-at="b3" data-fx="fade"><rect x="1428" y="320" width="118" height="150" fill="var(--track)" /><rect x="1428" y="395" width="118" height="75" fill="var(--line)" /><rect x="1428" y="395" width="118" height="5" fill="var(--quiet)" /><rect x="1564" y="320" width="118" height="150" fill="var(--track)" /><rect x="1564" y="395" width="118" height="75" fill="var(--line)" /><rect x="1564" y="395" width="118" height="5" fill="var(--quiet)" /><text x="1428" y="522">200, half done</text></g>
```

Now let's look at the whole month. Each tank holds 100 gallons. [a1] On April 1, there were 400 gallons left over from March, and they were already 75% done. [a2] During the month, Kodiak started 600 more. So it has 1,000 gallons to explain. [b1] By April 30, the old 400 were finished. [b2] So were 400 of the new ones. We say that those were started and completed, because they did the whole trip in one month. [b3] And the last 200 are still in the tanks, half done. 800 out, 200 left, and that's the same 1,000. Always do this step first. If the gallons don't add up, nothing after it will.

## Count twice (count)

```screen
# Materials and conversion get counted separately
svg h=540
<text x="1680" y="30" text-anchor="end" class="ax">Equivalent units</text>
<g data-at="m1" data-fx="fade"><text x="0" y="136" font-weight="500">Materials</text><text x="0" y="184" class="ax">In at the start</text><rect x="340" y="66" width="104" height="150" fill="var(--track)" /><rect x="340" y="66" width="104" height="150" fill="var(--line)" /><rect x="340" y="66" width="104" height="5" fill="var(--quiet)" /><rect x="459" y="66" width="104" height="150" fill="var(--track)" /><rect x="459" y="66" width="104" height="150" fill="var(--line)" /><rect x="459" y="66" width="104" height="5" fill="var(--quiet)" /><rect x="578" y="66" width="104" height="150" fill="var(--track)" /><rect x="578" y="66" width="104" height="150" fill="var(--line)" /><rect x="578" y="66" width="104" height="5" fill="var(--quiet)" /><rect x="697" y="66" width="104" height="150" fill="var(--track)" /><rect x="697" y="66" width="104" height="150" fill="var(--line)" /><rect x="697" y="66" width="104" height="5" fill="var(--quiet)" /><rect x="816" y="66" width="104" height="150" fill="var(--track)" /><rect x="816" y="66" width="104" height="150" fill="var(--line)" /><rect x="816" y="66" width="104" height="5" fill="var(--quiet)" /><rect x="935" y="66" width="104" height="150" fill="var(--track)" /><rect x="935" y="66" width="104" height="150" fill="var(--line)" /><rect x="935" y="66" width="104" height="5" fill="var(--quiet)" /><rect x="1054" y="66" width="104" height="150" fill="var(--track)" /><rect x="1054" y="66" width="104" height="150" fill="var(--line)" /><rect x="1054" y="66" width="104" height="5" fill="var(--quiet)" /><rect x="1173" y="66" width="104" height="150" fill="var(--track)" /><rect x="1173" y="66" width="104" height="150" fill="var(--line)" /><rect x="1173" y="66" width="104" height="5" fill="var(--quiet)" /><rect x="1292" y="66" width="104" height="150" fill="var(--track)" /><rect x="1292" y="66" width="104" height="150" fill="var(--line)" /><rect x="1292" y="66" width="104" height="5" fill="var(--quiet)" /><rect x="1411" y="66" width="104" height="150" fill="var(--track)" /><rect x="1411" y="66" width="104" height="150" fill="var(--line)" /><rect x="1411" y="66" width="104" height="5" fill="var(--quiet)" /></g>
<g data-at="m2" data-fx="fade"><text x="1680" y="156" text-anchor="end" font-weight="500">1,000</text></g>
<g data-at="c1" data-fx="fade"><text x="0" y="366" font-weight="500">Conversion</text><text x="0" y="414" class="ax">Added evenly</text><rect x="340" y="296" width="104" height="150" fill="var(--track)" /><rect x="340" y="296" width="104" height="150" fill="var(--line)" /><rect x="340" y="296" width="104" height="5" fill="var(--quiet)" /><rect x="459" y="296" width="104" height="150" fill="var(--track)" /><rect x="459" y="296" width="104" height="150" fill="var(--line)" /><rect x="459" y="296" width="104" height="5" fill="var(--quiet)" /><rect x="578" y="296" width="104" height="150" fill="var(--track)" /><rect x="578" y="296" width="104" height="150" fill="var(--line)" /><rect x="578" y="296" width="104" height="5" fill="var(--quiet)" /><rect x="697" y="296" width="104" height="150" fill="var(--track)" /><rect x="697" y="296" width="104" height="150" fill="var(--line)" /><rect x="697" y="296" width="104" height="5" fill="var(--quiet)" /><rect x="816" y="296" width="104" height="150" fill="var(--track)" /><rect x="816" y="296" width="104" height="150" fill="var(--line)" /><rect x="816" y="296" width="104" height="5" fill="var(--quiet)" /><rect x="935" y="296" width="104" height="150" fill="var(--track)" /><rect x="935" y="296" width="104" height="150" fill="var(--line)" /><rect x="935" y="296" width="104" height="5" fill="var(--quiet)" /><rect x="1054" y="296" width="104" height="150" fill="var(--track)" /><rect x="1054" y="296" width="104" height="150" fill="var(--line)" /><rect x="1054" y="296" width="104" height="5" fill="var(--quiet)" /><rect x="1173" y="296" width="104" height="150" fill="var(--track)" /><rect x="1173" y="296" width="104" height="150" fill="var(--line)" /><rect x="1173" y="296" width="104" height="5" fill="var(--quiet)" /></g>
<g data-at="c2" data-fx="fade"><rect x="1292" y="296" width="104" height="150" fill="var(--track)" /><rect x="1292" y="371" width="104" height="75" fill="var(--tint)" /><rect x="1292" y="371" width="104" height="5" fill="var(--green)" /><rect x="1411" y="296" width="104" height="150" fill="var(--track)" /><rect x="1411" y="371" width="104" height="75" fill="var(--tint)" /><rect x="1411" y="371" width="104" height="5" fill="var(--green)" /></g>
<g data-at="c3" data-fx="fade"><text x="1680" y="386" text-anchor="end" font-weight="500">900</text></g>
<g data-at="c1" data-fx="fade"><text x="340" y="498" class="ax">800 finished</text></g><g data-at="c2" data-fx="fade"><text x="1292" y="498" class="ax">200 × 50%</text></g>
```

One more thing before we divide. Kodiak pours in all of the materials at the start. The labor and the overhead, which we call conversion, go in little by little. So a tank that's half mixed has half of its conversion, but it has all of its materials. That means that we count twice. [m1] For materials, every tank is full, even the last two. [m2] That's 1,000 equivalent units. [c1] For conversion, the 800 finished gallons count as 800. [c2] The other 200 are half done, so they count as 100. [c3] Together, 900. This is the mistake to watch for. Don't use the 50% on the materials. If they go in at the start, they're in there, all of them.

## Blend the two months (blend)

```screen
# Weighted average puts March and April in one pot
table  | Materials | Conversion | Total
- @r1 From March, in the first 400 | $2,000 | $1,800 | $3,800
- @r2 Added in April | 3,000 | 5,400 | 8,400
- (total) @r3 To account for | $5,000 | $7,200 | $12,200
- @r4 Equivalent units | ÷ 1,000 | ÷ 900 | 
- (total) (hl@r6) @r5 Cost of a gallon | $5 | $8 | @r6 $13
```

So what do we divide? The $12,200 comes from two months. [r1] The first 400 gallons came into April with $3,800 of March's cost already in them. [r2] In April, the department spent $8,400 more. [r3] The weighted average method doesn't care which month a dollar came from. It puts them all in one pot. And it does the same with the work. We counted those 400 gallons as whole units, even though three quarters of the mixing happened in March. [r4] Now divide. [r5] $5,000 over 1,000 is $5 of materials. $7,200 over 900 is $8 of conversion. [r6] So a finished gallon costs $13. And there's our answer, between $12.20 and $15.25.

## Where did the money go? (assign)

```screen
# Every dollar is in a finished gallon or in a tank
stack @s1 max=12.2 Costs to account for, $12,200
- @o1 gray 10.4 $10,400 ;; Transferred out
- @o2 green 1.8 $1,800 ;; Still in process
[left 50]
eq @w1 800 × $13 | @w1b **= $10,400**
[right]
eq @w2 200 × $5 | @w2b + 100 × $8 | @w2c **= $1,800**
```

The last step is to put the $12,200 back onto the gallons. [w1] The 800 that were finished get $13 each. [w1b] [o1] That's $10,400, and it moves on to Canning. [w2] For the ones that are left, use the two counts again. 200 gallons have all of their materials, at $5. [w2b] And they hold 100 equivalent units of conversion, at $8. [w2c] [o2] That's $1,800. [s1] Now add them up, and you're back at $12,200. If you're not, don't go on. Go back and find it. And if somebody multiplies all 200 gallons by $13, they'll be $800 too high, because they've paid for work that nobody has done yet.

## Your turn (try)

```screen
# Now Canning takes over
[left 60]
table tight 700 finished, 100 left | Count
- @t1 Paint from Mixing, in at the start | @u1! 800
- @t2 Cans, added at the very end | @u2! 700
- @t3 Conversion, the 100 are 40% done | @u3! 740
[right]
countdown How many equivalent units of each?
```

Now you try it, one department later. Canning got those 800 gallons from Mixing. It finished 700 of them, and 100 are still on the line, 40% done. And in Canning, there are three kinds of cost to count. [t1] The paint that came from Mixing, [t2] the cans, which go on at the very end, [t3] and the conversion. How many equivalent units are there of each? [stop] Stop the video here, and work it out. [pause 8] [u1] The paint has to be there before Canning can start, so it's all in, and that's 800. Transferred-in cost always works like a material that's added at the start. [u2] The cans come last, so only the 700 finished gallons have one. [u3] And conversion is 700, plus 40% of 100. 740.

## The five steps (recap)

```screen
# The production cost report, in five steps
recap
- @r1 The gallons | @r1b In = finished + still there
- @r2 Equivalent units | @r2b Materials, then conversion
- @r3 The costs | @r3b Last month's + this month's
- @r4 Cost per unit | @r4b Costs ÷ equivalent units
- @r5 Assign it | @r5b Finished + in process = the total
```

What you just did has a name. It's a production cost report, and it always has the same five steps. [r1] Follow the gallons, [r1b] and make sure that they add up. [r2] Count the equivalent units, [r2b] once for materials, and once for conversion. [r3] Add up the costs. [r3b] For the weighted average, that's both months. [r4] Divide, [r4b] to get the cost of one unit. [r5] And then assign it, [r5b] to what's finished and to what isn't, until it matches the total.

## One from the book (question)

Here's one from the book, and it's about the first step. Grizzly Industries wants to know how many units it both started and completed in the same month. Read that part twice. Two of the numbers here are only there to pull you away from it. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Started and completed leaves out the old units
[left 56]
table Assembly Department | Units
- @a1 On hand, September 1 | 2,500
- @a2 Started | 22,000
- @a3 Left, September 30 | (3,500)
- (total) @a4 Completed | 21,000
- @a5 On hand, September 1 | (2,500)
- (total) @a6 Started and completed | 18,500
[right]
answers
- @ok 18,500
- @x1 19,500 ;; Started, less the old units
- @x2 21,000 ;; All the units completed
- @x3 24,500 ;; Everything it worked on
```

Follow the units. [a1] There were 2,500 at the beginning, [a2] and Grizzly started 22,000. [a3] Take away the 3,500 that were left, [a4] and it completed 21,000. [a5] But 2,500 of those were started the month before. [a6] Take them out, [ok] and it's 18,500. And the percentages? You didn't need them. They're for the next step, the equivalent units. [x1] If you got 19,500, you took the old units away from the ones started, and forgot about the ones still in process. [x2] 21,000 is everything that was completed, old units included. [x3] And 24,500 is everything that the department worked on.

## Where to go next (outro)

So when a question gives you units that are half done, count the work, and the cost takes care of itself. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation. [next] In the next video, we'll take the same tanks and the same $12,200, and get a different cost per gallon. That's FIFO, and we'll see where the difference comes from. [date] See you there.
