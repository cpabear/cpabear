---
number: 2.5
title: Process costing 2: FIFO, // and why the two answers differ
subtitle: March's work stays in March
bear: hourglass
voice: Tegan
spoken: shine
---

## Thirteen or fourteen? (hook)

```screen
# FIFO process costing counts __@ti1* only this month's work__
buckets h=240
- @a ![mixer] __@a2 Weighted average__ ;; Mixes last month in with this month
- @b ![calendar] __@b2 FIFO__ ;; First in, first out
  - @b3 Keeps __@b4* the months apart__
--- @sam
# Kodiak Inc.'s __@ti3 Mixing Department__, one more time
[left 36]
image mixing-tank 1:1 w=430
[right]
table Paint, in April | How much
- @n1 Gallons it worked on | __@n1b 1,000__
- @n2 Finished | __@n2b 800__
- @n3 Half done | __@n3b 200__
- @n4 Costs to explain | __@n4b $12,200__
--- @two
# Same tanks, same costs, __@ti2 two answers__
columns h=470 $
- @w gray Weighted average | __@w2 13__
- @f green FIFO | ((@f2 14))
text @dif Where does __@dif2 the extra dollar__ come from?
```

There are two ways to do process costing, and this video is about the second one, FIFO. [a] The first one, [a2] the weighted average, mixes last month's work in with this month's. [b] [b2] FIFO stands for first in, first out. [b3] It keeps [b4] the months apart, and [ti1] counts only the work that was done this month. [sam] Here's Kodiak's [ti3] Mixing Department again, at the end of April. [n1] It worked on [n1b] 1,000 gallons of paint. [n2] It finished [n2b] 800, [n3] and [n3b] 200 are half done. [n4] It has [n4b] $12,200 to explain. [two] [w] With the weighted average, a gallon cost [w2] $13. Now somebody else takes the same tanks and the same costs, and uses FIFO. [f] They get [f2] $14. That's [ti2] two answers, and nobody made a mistake. [dif] So where does [dif2] the extra dollar come from? [title] In this video, we'll look at [months] the gallons that belong to two months, and [work] count only April's work. We'll learn [short] a shortcut, [rate] find the cost of a gallon, and [assign] send the cost out. Then we'll see [why] why the two methods differ, and [can] do one more month, step by step.

## Two months in one tank (months)

```screen
# The trouble is __@ti1 400 gallons from March__
svg h=370
<g data-at="f1" data-fx="fade"><rect x="0" y="20" width="140" height="250" fill="var(--track)" /><rect x="158" y="20" width="140" height="250" fill="var(--track)" /><rect x="316" y="20" width="140" height="250" fill="var(--track)" /><rect x="474" y="20" width="140" height="250" fill="var(--track)" /><rect x="0" y="82.5" width="140" height="187.5" fill="var(--ahead)" /><rect x="0" y="82.5" width="140" height="5" fill="var(--text)" /><rect x="158" y="82.5" width="140" height="187.5" fill="var(--ahead)" /><rect x="158" y="82.5" width="140" height="5" fill="var(--text)" /><rect x="316" y="82.5" width="140" height="187.5" fill="var(--ahead)" /><rect x="316" y="82.5" width="140" height="5" fill="var(--text)" /><rect x="474" y="82.5" width="140" height="187.5" fill="var(--ahead)" /><rect x="474" y="82.5" width="140" height="5" fill="var(--text)" /><text x="0" y="326" font-weight="500">The 400 old gallons</text></g>
<g data-at="f1" data-fx="fade"><text x="700" y="190" hl="f1b">March did 75%</text><text x="700" y="230" class="ax">$3,800 came with them</text></g>
<g data-at="f2" data-fx="fade"><rect x="0" y="20" width="140" height="62.5" fill="var(--tint)" /><rect x="0" y="20" width="140" height="5" fill="var(--green)" /><rect x="158" y="20" width="140" height="62.5" fill="var(--tint)" /><rect x="158" y="20" width="140" height="5" fill="var(--green)" /><rect x="316" y="20" width="140" height="62.5" fill="var(--tint)" /><rect x="316" y="20" width="140" height="5" fill="var(--green)" /><rect x="474" y="20" width="140" height="62.5" fill="var(--tint)" /><rect x="474" y="20" width="140" height="5" fill="var(--green)" /><text x="700" y="66" hl="f2b">April did the last 25%</text></g>
text @who Whose work do you mean? __@who2 The weighted average does not ask__
--- @lin
# FIFO __@ti2 draws a line__ on April 1
svg h=400
<g data-at="l1" data-fx="fade"><bar x="0" y="70" width="460" class="gray" /><text x="0" y="200" font-weight="500" ring="l1b">$3,800</text><text x="0" y="250" hl="l1c">Spent in March</text><text x="0" y="296" class="ax">It stays with the 400 gallons</text></g>
<g data-at="ti2" data-fx="fade"><path d="M515 20V330" stroke="var(--text)" stroke-width="4" stroke-dasharray="4 12" stroke-linecap="round" /><text x="515" y="380" text-anchor="middle">April 1</text></g>
<g data-at="l2" data-fx="fade"><bar x="570" y="70" width="950" class="green" /><text x="570" y="200" font-weight="500" ring="l2b">$8,400</text><text x="570" y="250" hl="l2c">Spent in April</text><text x="570" y="296" class="ax">It goes over April's work, and nothing else</text></g>
```

It all comes down to [ti1] 400 gallons. [f1] They were started in March, and they came into April [f1b] 75% done, with $3,800 of March's cost already in them. [f2] Then April did [f2b] the last 25%. So when you ask what a gallon cost, [who] whose work do you mean? The weighted average [who2] doesn't ask. It mixes the two months together. [lin] FIFO [ti2] draws a line on April 1. [l1] The [l1b] $3,800 was [l1c] spent in March, so it stays with those 400 gallons. [l2] The [l2b] $8,400 was [l2c] spent in April. It goes over April's work, and nothing else. That's really the whole method.

## Only April's work (work)

```screen
# April worked on __@ti0 three groups__ of gallons
table Group | How many? | Gallons
- @g1 __@g1b Old ones__, finished in April | There on April 1 | __@g1c 400__
- @g2 __@g2b Started and completed__ in April | @g2c 800 finished - 400 old | ((@g2d 400))
- @g3 __@g3b Still in the tanks__ | There on April 30 | __@g3c 200__
--- @cnv
# Conversion: __@ti1 what did April do__?
svg h=370
<g data-at="c0" data-fx="fade"><rect x="0" y="20" width="140" height="250" fill="var(--track)" /><rect x="158" y="20" width="140" height="250" fill="var(--track)" /><rect x="316" y="20" width="140" height="250" fill="var(--track)" /><rect x="474" y="20" width="140" height="250" fill="var(--track)" /><rect x="632" y="20" width="140" height="250" fill="var(--track)" /><rect x="790" y="20" width="140" height="250" fill="var(--track)" /><rect x="948" y="20" width="140" height="250" fill="var(--track)" /><rect x="1106" y="20" width="140" height="250" fill="var(--track)" /><rect x="1264" y="20" width="140" height="250" fill="var(--track)" /><rect x="1422" y="20" width="140" height="250" fill="var(--track)" /></g>
<g data-at="c1" data-fx="fade"><rect x="0" y="82.5" width="140" height="187.5" fill="var(--ahead)" /><rect x="0" y="82.5" width="140" height="5" fill="var(--text)" /><rect x="158" y="82.5" width="140" height="187.5" fill="var(--ahead)" /><rect x="158" y="82.5" width="140" height="5" fill="var(--text)" /><rect x="316" y="82.5" width="140" height="187.5" fill="var(--ahead)" /><rect x="316" y="82.5" width="140" height="5" fill="var(--text)" /><rect x="474" y="82.5" width="140" height="187.5" fill="var(--ahead)" /><rect x="474" y="82.5" width="140" height="5" fill="var(--text)" /><text x="0" y="326" font-weight="500">400 old ones</text></g>
<g data-at="c2" data-fx="fade"><rect x="0" y="20" width="140" height="62.5" fill="var(--tint)" /><rect x="0" y="20" width="140" height="5" fill="var(--green)" /><rect x="158" y="20" width="140" height="62.5" fill="var(--tint)" /><rect x="158" y="20" width="140" height="5" fill="var(--green)" /><rect x="316" y="20" width="140" height="62.5" fill="var(--tint)" /><rect x="316" y="20" width="140" height="5" fill="var(--green)" /><rect x="474" y="20" width="140" height="62.5" fill="var(--tint)" /><rect x="474" y="20" width="140" height="5" fill="var(--green)" /><text x="0" y="366" class="ax" hl="c2b">400 × 25% = 100</text></g>
<g data-at="c3" data-fx="fade"><rect x="632" y="20" width="140" height="250" fill="var(--tint)" /><rect x="632" y="20" width="140" height="5" fill="var(--green)" /><rect x="790" y="20" width="140" height="250" fill="var(--tint)" /><rect x="790" y="20" width="140" height="5" fill="var(--green)" /><rect x="948" y="20" width="140" height="250" fill="var(--tint)" /><rect x="948" y="20" width="140" height="5" fill="var(--green)" /><rect x="1106" y="20" width="140" height="250" fill="var(--tint)" /><rect x="1106" y="20" width="140" height="5" fill="var(--green)" /><text x="632" y="326" font-weight="500">400 new ones</text><text x="632" y="366" class="ax" hl="c3b">All 400</text></g>
<g data-at="c4" data-fx="fade"><rect x="1264" y="145" width="140" height="125" fill="var(--tint)" /><rect x="1264" y="145" width="140" height="5" fill="var(--green)" /><rect x="1422" y="145" width="140" height="125" fill="var(--tint)" /><rect x="1422" y="145" width="140" height="5" fill="var(--green)" /><text x="1264" y="326" font-weight="500">200 left</text><text x="1264" y="366" class="ax" hl="c4b">200 × 50% = 100</text></g>
eq @s1 100 + 400 + 100 | @s2 = ((@s2b **600 equivalent units**))
--- @mat
# Materials: __@ti2 what did April pour in__?
svg h=370
<g data-at="m0" data-fx="fade"><rect x="0" y="20" width="140" height="250" fill="var(--track)" /><rect x="158" y="20" width="140" height="250" fill="var(--track)" /><rect x="316" y="20" width="140" height="250" fill="var(--track)" /><rect x="474" y="20" width="140" height="250" fill="var(--track)" /><rect x="632" y="20" width="140" height="250" fill="var(--track)" /><rect x="790" y="20" width="140" height="250" fill="var(--track)" /><rect x="948" y="20" width="140" height="250" fill="var(--track)" /><rect x="1106" y="20" width="140" height="250" fill="var(--track)" /><rect x="1264" y="20" width="140" height="250" fill="var(--track)" /><rect x="1422" y="20" width="140" height="250" fill="var(--track)" /></g>
<g data-at="m1" data-fx="fade"><rect x="0" y="20" width="140" height="250" fill="var(--ahead)" /><rect x="0" y="20" width="140" height="5" fill="var(--text)" /><rect x="158" y="20" width="140" height="250" fill="var(--ahead)" /><rect x="158" y="20" width="140" height="5" fill="var(--text)" /><rect x="316" y="20" width="140" height="250" fill="var(--ahead)" /><rect x="316" y="20" width="140" height="5" fill="var(--text)" /><rect x="474" y="20" width="140" height="250" fill="var(--ahead)" /><rect x="474" y="20" width="140" height="5" fill="var(--text)" /><text x="0" y="326" font-weight="500">400 old ones</text><text x="0" y="366" class="ax" hl="m1b">April added 0</text></g>
<g data-at="m2" data-fx="fade"><rect x="632" y="20" width="140" height="250" fill="var(--tint)" /><rect x="632" y="20" width="140" height="5" fill="var(--green)" /><rect x="790" y="20" width="140" height="250" fill="var(--tint)" /><rect x="790" y="20" width="140" height="5" fill="var(--green)" /><rect x="948" y="20" width="140" height="250" fill="var(--tint)" /><rect x="948" y="20" width="140" height="5" fill="var(--green)" /><rect x="1106" y="20" width="140" height="250" fill="var(--tint)" /><rect x="1106" y="20" width="140" height="5" fill="var(--green)" /><text x="632" y="326" font-weight="500">400 new ones</text><text x="632" y="366" class="ax" hl="m2b">All 400</text></g>
<g data-at="m3" data-fx="fade"><rect x="1264" y="20" width="140" height="250" fill="var(--tint)" /><rect x="1264" y="20" width="140" height="5" fill="var(--green)" /><rect x="1422" y="20" width="140" height="250" fill="var(--tint)" /><rect x="1422" y="20" width="140" height="5" fill="var(--green)" /><text x="1264" y="326" font-weight="500">200 left</text><text x="1264" y="366" class="ax" hl="m3b">All 200</text></g>
eq @m4 0 + 400 + 200 | @m5 = ((@m5b **600 equivalent units**))
```

Before you count, sort the gallons into [ti0] three groups. [g1] The [g1b] old ones were there on April 1. That's [g1c] 400. [g2] The next ones were [g2b] started and completed in April. Questions often leave that number out, but you can find it. [g2c] The department finished 800. Take away the 400 old ones, and [g2d] 400 are left. [g3] And the last group is [g3b] still in the tanks. That's [g3c] 200. [cnv] Now count [ti1] only what April did. [c0] Start with the conversion, which is the labor and the overhead. [c1] The dark part is March's work, so we leave it out. [c2] On those 400 old gallons, April did the last 25%. That's [c2b] 100 equivalent units. [c3] The next 400 were started and completed in April, so [c3b] all 400 count. [c4] And the last 200 are half done. That's [c4b] 100 more. [s1] Add them up, [s2] and April did [s2b] 600. [mat] Now [ti2] the materials, [m0] and remember that Kodiak pours them in at the start. [m1] So the old gallons got all of theirs in March. April [m1b] added nothing. [m2] The 400 new ones [m2b] got everything in April, [m3] and so did [m3b] the 200 that are still in the tanks. [m4] Together, [m5] that's [m5b] 600, too. It's only by chance that the two are the same this time.

## The shortcut (short)

```screen
# Take out __@ti1 what was done before April__
stack @s1 max=1000 Materials, weighted average: __@s1b 1,000__
- @s2 gray 400 __@s2b 400__ ;; Done in March
- @s3 green 600 ((@s3b 600)) ;; FIFO
stack @s4 max=1000 Conversion, weighted average: __@s4b 900__
- @s5 gray 300 __@s5b 300__ ;; 400 × 75%
- @s6 green 600 ((@s6b 600)) ;; FIFO
--- @rul
# So if you have one, __@ti2 you can get the other__
[left 36]
image weigh-dates 1:1 w=430
[right]
list plain
- @r1 Start with the weighted average units
- @r2 Take away __@r2b* the work already in the beginning inventory__
- @r3 What is left is __@r3b* FIFO__
```

There's a quick way to check that. [s1] Last time, for materials, the weighted average counted [s1b] 1,000. Now take out [ti1] what was done before April. [s2] The old gallons already had all of their materials, so that's [s2b] 400. [s3] And what's left is [s3b] 600. [s4] For conversion, it was [s4b] 900. [s5] The old gallons were 75% done, so take away [s5b] 300. [s6] And there's [s6b] 600 again. [rul] So the rule is short. [r1] Start with the weighted average units. [r2] Take away [r2b] the work that was already in the beginning inventory. [r3] What's left is [r3b] FIFO. And if a question gives you [ti2] one of the two, you can get the other in one step.

## Divide April by April (rate)

```screen
# __@ti1 April's cost__ goes over __@ti2* April's work__
table  | Materials | Conversion
- @r1 Spent in April | __@r1a $3,000__ | __@r1b $5,400__
- @r2 Work done in April | __@r2a ÷ 600__ | __@r2b ÷ 600__
- (total) @r3 Cost of one | ((@r3a $5)) | ((@r3b $9))
text @r4 $5 + $9 = ((@r4b **$14 a gallon**))
--- @mix
# The mistake: __@ti3=yellow all of the cost__ over April's work
table Conversion | Cost | Work | Cost of one
- (v) @x1 __@x1a* April over April__ | @x1b $5,400 | @x1c 600 | @x1d $9
- (x) @x2 __@x2a=yellow Both months__ over April | @x2b $7,200 | @x2c 600 | @x2d $12
text @x3 Leave March __@x3b* out of both__, or keep it in both
```

Now the cost has to match the work. If [ti2] April's work is on the bottom, only [ti1] April's cost goes on the top. [r1] April spent [r1a] $3,000 on materials. [r2] [r2a] Divide by 600, [r3] and it's [r3a] $5. [r1b] For conversion, April spent $5,400. [r2b] Divide by 600, [r3b] and it's $9. [r4] Put them together, and there's [r4b] the $14. [mix] This is where people slip. They count only April's work, and then they divide [ti3] all of the cost by it. Look at conversion. [x1] The right way is [x1a] April over April. [x1b] $5,400, [x1c] over 600, [x1d] is $9. [x2] The wrong way puts [x2a] both months on the top. [x2b] That's $7,200, [x2c] over the same 600, [x2d] and you get $12. Nobody ever paid $12. [x3] So if you leave March [x3b] out of one side, leave it out of the other.

## Send the cost out (assign)

```screen
# First out: __@ti1 the 400 old gallons__
table The gallons from March | Cost
- @o1 What they brought with them | __@o1b $3,800__
- @o2 April's work on them: __@o2a 100 × $9__ | __@o2b 900__
- (total) @o3 400 gallons | ((@o3b $4,700))
- @o4 For each gallon | __@o4b $11.75__
--- @nex
# Next: __@ti2 the 400 that are all April's__
[left 60]
eq @n1 400 × $14 = ((@n1b **$5,600**))
eq @n2 $4,700 + $5,600 = ((@n2b **$10,300**))
journal April 30
- @n3 Dr Work in process, Canning | 10,300
- @n4 Cr Work in process, Mixing | 10,300
[right]
image conveyor 1:1 w=390
--- @lef
# Still in the tanks: __@ti3 200 gallons__
table Work in process, April 30 | Equivalent units | Cost
- @l1 Materials, at $5 | __@l1a 200__ | __@l1b $1,000__
- @l2 Conversion, at $9 | __@l2a 100__ | __@l2b 900__
- (total) @l3 Half-done gallons | | ((@l3b $1,900))
--- @cmp
# Both methods explain __@ti4 the same $12,200__
stack @q1 max=12.2 FIFO
- @q1 gray 10.3 __@q1b $10,300__ ;; Sent to Canning
- @q2 green 1.9 __@q2b $1,900__ ;; In the tanks
stack @q3 max=12.2 Weighted average
- @q3 gray 10.4 __@q3b $10,400__ ;; Sent to Canning
- @q4 green 1.8 __@q4b $1,800__ ;; In the tanks
text @q5 FIFO leaves __@q5b $100 more__ in the tanks
```

Now send the cost out. The [ti1] old gallons were the first in, so they're the first out. [o1] They bring along [o1b] the $3,800 from March. [o2] April did 100 units of conversion on them, [o2a] at $9, [o2b] and that's $900. [o3] So the 400 gallons cost [o3b] $4,700. [o4] That's [o4b] $11.75 each. [nex] Next come [ti2] the 400 that were started and completed. They're all April's, [n1] so they cost $14 each. That's [n1b] $5,600. [n2] Put the two groups together, and [n2b] $10,300 moves on. [n3] It goes into Canning, [n4] and out of Mixing. [lef] And last, [ti3] the 200 that are still in the tanks. [l1] They have [l1a] all of their materials, [l1b] which is $1,000. [l2] They have [l2a] half of their conversion, at $9, [l2b] which is $900. [l3] Together, that's [l3b] $1,900. [cmp] Now compare. [q1] FIFO sent out [q1b] $10,300, [q2] and kept [q2b] $1,900. [q3] The weighted average sent out [q3b] $10,400, [q4] and kept [q4b] $1,800. Either way, [ti4] it's the same $12,200. [q5] FIFO just leaves [q5b] $100 more in the tanks.

## Where the dollar comes from (why)

```screen
# One unit of conversion __@ti1 cost more in April__
[left 62]
columns h=440 $
- @w1 gray March | __@w1b 6__
- @w3 green April, by FIFO | __@w3b 9__
- @w2 gray Weighted average | ((@w2b 8))
[right]
table  | Cost ÷ units
- @w1 March | __@w1c $1,800 ÷ 300__
- @w3 April | __@w3c $5,400 ÷ 600__
- @w2 Both | __@w2c $7,200 ÷ 900__
--- @two
# The two methods differ when __@ti2 two things are true__
buckets h=230
- @y1 ![price-tag] __@y1b* Costs changed__ ;; From $6 to $9
  - @y3 $6 in both months? __@y3b Same answer__
- @y2 ![tank-almost-full] __@y2b* A lot was left over__ ;; 400 of the 1,000 gallons
  - @y4 Only a few gallons? __@y4b Almost the same__
--- @jud
# To judge the month, __@ti3 use FIFO__
[left 36]
image boss 1:1 w=450
[right]
table What did April's conversion cost? |
- @j1 Weighted average | __@j1b=yellow $8__
- @j2 FIFO: __@j2c* April alone__ | ((@j2b $9))
```

So why are they different? Look at what conversion cost in each month. [w1] In March, it was $1,800, for 300 units. [w1c] That's [w1b] $6. [w3] In April, it was [w3c] $5,400, for 600. That's [w3b] $9, so [ti1] it went up. [w2] The weighted average puts [w2c] both months together, and lands in between, [w2b] at $8. So the two methods differ when [two] [ti2] two things are true. [y1] The first is that [y1b] costs changed. [y3] If April had cost $6, too, both methods would [y3b] give the same answer. [y2] The second is that [y2b] a lot was left over from last month. [y4] If only a few gallons had come over, their old cost would hardly matter, and the answers would be [y4b] almost the same. [jud] And this is [ti3] what FIFO is good for. Say that you run this department, and you want to know how April went. [j1] The [j1b] $8 looks better than it was, because some of it is March. [j2] April, [j2c] by itself, cost [j2b] $9.

## One more month (can)

```screen
# Now do it for __@ti1 Canning, in August__
[left 36]
image conveyor 1:1 w=430
[right]
table In August | Gallons | How far?
- @p1 At the start | __@p1b 500__ | __@p1c 20% done__
- @p2 Started and completed | __@p2b 1,000__ | __@p2c All of it__
- @p3 At the end | __@p3b 300__ | __@p3c 40% done__
--- @sol
# How much conversion did __@ti2 August__ do?
table Conversion | August's share | Equivalent units
- @s1 500 at the start | __@s1b 100% - 20% = 80%__ | __@s1c 400__
- @s2 1,000 started and completed | __@s2b 100%__ | __@s2c 1,000__
- @s3 300 at the end | __@s3b 40%__ | __@s3c 120__
- (total) @s4 FIFO units | | ((@s4b 1,520))
--- @trp
# The start and the end __@ti3 ask different questions__
buckets h=200
- @t1 ![hourglass] __@t1b Gallons at the start__ ;; 20% was July's work
  - @t2 What was __@t2b* left to do__?
- @t3 ![calendar] __@t3b Gallons at the end__ ;; 40% is August's work
  - @t4 What was __@t4b* done__?
```

Now take a new month, and a new department. It's [ti1] August, in Canning. [p1] It starts with [p1b] 500 gallons that are [p1c] 20% done. [p2] It starts and completes [p2b] 1,000 more, [p2c] so it does all of the work on those. [p3] And at the end, it has [p3b] 300 that are [p3c] 40% done. How much conversion did [sol] [ti2] August do? [s1] Take the 500 first. They came in 20% done, [s1b] so August did the other 80%. [s1c] That's 400. [s2] The next group is [s2b] all August's, [s2c] so it's 1,000. [s3] The last 300 got [s3b] 40%, [s3c] which is 120. [s4] Add them up, and August did [s4b] 1,520. [trp] Did you see that we used the two percentages [ti3] in different ways? [t1] For [t1b] the gallons at the start, the 20% was July's work. So ask [t2] what was [t2b] left to do. [t3] For [t3b] the gallons at the end, the 40% is August's work. So ask [t4] what was [t4b] done.

## Side by side (recap)

```screen
# The only difference is __@ti1* the beginning inventory__
table  | Weighted average | FIFO
- @r1 The work | @r1a All of it | @r1b __@r1c* Only this month's__
- @r2 The cost | @r2a Both months | @r2b __@r2c* Only this month's__
- @r3 Old gallons leave at | @r3a The average cost | @r3b __@r3c* Old cost + the finish__
- @r4 Better for | @r4a Keeping it simple | @r4b __@r4c* Judging the month__
```

Let's put them side by side. Both methods follow the same five steps, and they differ in only one thing, [ti1] the beginning inventory. [r1] For the work, [r1a] the weighted average counts all of it, [r1b] and FIFO counts [r1c] only this month's. [r2] The cost goes the same way. [r2a] Both months, [r2b] or [r2c] only this one. [r3] When the old gallons leave, [r3a] the weighted average charges them the average. [r3b] With FIFO, they leave with [r3c] their old cost, plus what it took to finish them. [r4] And last, [r4a] the weighted average is simpler, [r4b] but FIFO is better for [r4c] judging the month.

## Where to go next (outro)

[links] So when two answers come from the same tanks, look for the work that was done last month. [next] In the next video, a company makes two bikes. One of them looks like its best product, and it's been losing money on every single one. [date] Thanks for listening.
