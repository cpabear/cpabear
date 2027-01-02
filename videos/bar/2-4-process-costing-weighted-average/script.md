---
number: 2.4
title: Process costing 1: // equivalent units and // the weighted average
subtitle: What does a gallon cost when some are half done?
bear: painting
voice: Reece
spoken: shine
---

## What did a gallon cost? (hook)

```screen
# Process costing is for things that are __@ti1* all alike__
[left 38]
image mixing-tank 1:1 w=440
[right]
list numbers
- @a Take what a department __@a2 spent in a month__
- @b Spread it over __@b2 the gallons it made__
text @c But what if some of them are __@c2=yellow only half done__?
--- @kod
# What did __@ti2 one gallon__ cost Kodiak Inc.?
table The Mixing Department, in April | How much
- @k1 Costs | ((@k1b=black $12,200))
- @k2 Gallons it worked on | ((@k2b=black 1,000))
- @k3 Gallons it finished | ((@k3b=black 800))
- @k4 Gallons still __@k4c half done__ | ((@k4b=black 200))
--- @try
# Two easy answers, and __@ti3=yellow both are wrong__
table A gallon in April | Cost | What is wrong?
- (x) @x1 __@x1b $12,200 ÷ 1,000__ worked on | __@x1c $12.20__ | @x1d The 200 count __@x1e=yellow as whole gallons__
- (x) @x2 __@x2b $12,200 ÷ 800__ finished | __@x2c $15.25__ | @x2d The 200 count __@x2e=yellow as nothing__
```

Process costing is for things that are [ti1] all alike, like paint. [a] You take what a department [a2] spent in a month, [b] and you spread it over [b2] the gallons that it made. That sounds easy. [c] But what if some of them are [c2] only half done? [kod] Kodiak Inc. makes paint, and we want to know what [ti2] one gallon cost. [k1] In April, its Mixing Department spent [k1b] $12,200, if you count what was left from March. [k2] It worked on [k2b] 1,000 gallons. [k3] It finished [k3b] 800, [k4] and [k4b] 200 are still [k4c] half done. [try] So, divide. [x1] [x1b] $12,200, divided by 1,000, [x1c] is $12.20. [x1d] But then the 200 half-done gallons count [x1e] as whole ones. [x2] So [x2b] divide by the 800 that are finished. [x2c] That's $15.25. [x2d] But now those 200 count [x2e] as nothing. [ti3] Neither one can be right. [title] In this video, we'll [dept] follow the department, and [half] learn to count the work in place of the gallons. We'll [month] follow April's gallons, [count] count their work, and [blend] find the cost of one gallon. Then we'll [assign] put the cost where it belongs, and [can] do it again in the next department.

## Follow the department (dept)

```screen
# What do you follow: the job, or __@ti1 the department__?
buckets h=230
- @j ![canoe-shop] __@j1 A boat__ ;; Every one is different
  - @j2 Follow __@j3* the job__
- @p ![inside-walls] __@p1 A gallon of paint__ ;; Every one is the same
  - @p2 Follow __@p3* the department__
--- @flow
# The cost __@ti2 moves with the paint__
svg h=420
<road y="130" from="310" to="650" data-at="f2" /><road y="130" from="930" to="1270" data-at="f3" />
<g data-at="f1" data-fx="fade"><picture name="mixing-tank" x="150" y="250" width="260" height="240" /><text x="150" y="320" text-anchor="middle" font-weight="500" hl="f1b">Mixing</text></g>
<g data-at="f2" data-fx="fade"><picture name="conveyor" x="790" y="250" width="260" height="240" /><text x="790" y="320" text-anchor="middle" font-weight="500" hl="f2b">Canning</text></g><text data-at="tr" x="790" y="372" text-anchor="middle" class="ax" hl="tr2*">Transferred-in cost</text>
<g data-at="f3" data-fx="fade"><picture name="warehouse" x="1430" y="250" width="260" height="240" /><text x="1430" y="320" text-anchor="middle" font-weight="500" hl="f3b">Finished goods</text></g>
```

In the last video, we followed a boat. [j] That works when [j1] every one is different, [j2] so you follow [j3] the job. [p] But [p1] paint is just paint. Nobody can say which gallon is theirs, and nobody cares. [p2] So [ti1] you follow [p3] the department. [flow] Each department has its own work in process account. [f1] When [f1b] Mixing finishes a gallon, [f2] the gallon moves to [f2b] Canning, and [ti2] its cost moves with it. [tr] Canning calls that [tr2] transferred-in cost. [f3] And from there, it all goes to [f3b] finished goods. So the whole thing starts with one question. What did a gallon cost in Mixing?

## Two halves make a whole (half)

```screen
# __@ti1 Two half-done tanks__ hold one tank of work
svg h=400
<rect x="150" y="20" width="230" height="290" fill="var(--track)" /><rect x="440" y="20" width="230" height="290" fill="var(--track)" />
<g data-at="h1" data-fx="fade"><rect x="150" y="165" width="230" height="145" fill="var(--line)" /><rect x="150" y="165" width="230" height="5" fill="var(--quiet)" /><text x="265" y="366" text-anchor="middle" hl="h1b">Half done</text></g>
<g data-at="h2" data-fx="fade"><rect x="440" y="165" width="230" height="145" fill="var(--line)" /><rect x="440" y="165" width="230" height="5" fill="var(--quiet)" /><text x="555" y="366" text-anchor="middle" hl="h2b">Half done</text></g>
<g data-at="eq" data-fx="fade"><path d="M750 150H850M750 180H850" stroke="var(--text)" stroke-width="7" stroke-linecap="round" /></g>
<g data-at="eq" data-fx="fade"><rect x="930" y="20" width="230" height="290" fill="var(--track)" /><rect x="930" y="20" width="230" height="290" fill="var(--tint)" /><rect x="930" y="20" width="230" height="5" fill="var(--green)" /><text x="1045" y="366" text-anchor="middle" font-weight="500" hl="eq2*">One whole tank</text></g>
--- @eu
# That is __@ti2* an equivalent unit__: one whole unit of work
[left 38]
image wall-paint 1:1 w=430
[right]
eq @e1 200 gallons × 50% done
eq @e2 = ((@e2b **100 equivalent units**))
list
- (x@e3) @e3 Not __@e3b=yellow 200__
- (x@e4) @e4 Not __@e4b=yellow zero__
```

Here's the idea that everything else rests on. Take [ti1] a tank of paint that's half done. [h1] I don't mean that it's half full. It's full of paint, but it's had only [h1b] half of the mixing. The level in this drawing shows the work. [h2] Here's another one, [h2b] just like it. [eq] How much work is that altogether? The same as [eq2] one tank, done from start to finish. [eu] That's all [ti2] an equivalent unit is. It's one whole unit of work, even if it's spread over two tanks. [e1] So if 200 gallons are 50% done, [e2] they count as [e2b] 100 equivalent units. [e3] They aren't [e3b] 200, [e4] and they aren't [e4b] zero.

## April's gallons (month)

```screen
# Step 1: __@ti1 follow the gallons__. What came in?
svg h=370
<g data-at="a1" data-fx="fade"><rect x="0" y="20" width="140" height="250" fill="var(--track)" /><rect x="0" y="82.5" width="140" height="187.5" fill="var(--ahead)" /><rect x="0" y="82.5" width="140" height="5" fill="var(--text)" /><rect x="158" y="20" width="140" height="250" fill="var(--track)" /><rect x="158" y="82.5" width="140" height="187.5" fill="var(--ahead)" /><rect x="158" y="82.5" width="140" height="5" fill="var(--text)" /><rect x="316" y="20" width="140" height="250" fill="var(--track)" /><rect x="316" y="82.5" width="140" height="187.5" fill="var(--ahead)" /><rect x="316" y="82.5" width="140" height="5" fill="var(--text)" /><rect x="474" y="20" width="140" height="250" fill="var(--track)" /><rect x="474" y="82.5" width="140" height="187.5" fill="var(--ahead)" /><rect x="474" y="82.5" width="140" height="5" fill="var(--text)" /><text x="0" y="326" font-weight="500">400 gallons from March</text></g>
<g data-at="a1"><text x="0" y="366" class="ax" hl="a1b">75% done</text></g>
<g data-at="a2" data-fx="fade"><rect x="632" y="20" width="140" height="250" fill="var(--track)" /><rect x="790" y="20" width="140" height="250" fill="var(--track)" /><rect x="948" y="20" width="140" height="250" fill="var(--track)" /><rect x="1106" y="20" width="140" height="250" fill="var(--track)" /><rect x="1264" y="20" width="140" height="250" fill="var(--track)" /><rect x="1422" y="20" width="140" height="250" fill="var(--track)" /><text x="632" y="326" font-weight="500">600 gallons started in April</text></g>
small One tank is __@hun 100 gallons__
text @a3 400 + 600 = __@a3b* 1,000 gallons to explain__
--- @wh
# Where were they __@ti2 on April 30__?
svg h=370
<g data-at="b1" data-fx="fade"><rect x="0" y="20" width="140" height="250" fill="var(--track)" /><rect x="0" y="20" width="140" height="250" fill="var(--ahead)" /><rect x="0" y="20" width="140" height="5" fill="var(--text)" /><rect x="158" y="20" width="140" height="250" fill="var(--track)" /><rect x="158" y="20" width="140" height="250" fill="var(--ahead)" /><rect x="158" y="20" width="140" height="5" fill="var(--text)" /><rect x="316" y="20" width="140" height="250" fill="var(--track)" /><rect x="316" y="20" width="140" height="250" fill="var(--ahead)" /><rect x="316" y="20" width="140" height="5" fill="var(--text)" /><rect x="474" y="20" width="140" height="250" fill="var(--track)" /><rect x="474" y="20" width="140" height="250" fill="var(--ahead)" /><rect x="474" y="20" width="140" height="5" fill="var(--text)" /><text x="0" y="326" font-weight="500">400 old ones</text><text x="0" y="366" class="ax" hl="b1b">Finished</text></g>
<g data-at="b2" data-fx="fade"><rect x="632" y="20" width="140" height="250" fill="var(--track)" /><rect x="632" y="20" width="140" height="250" fill="var(--line)" /><rect x="632" y="20" width="140" height="5" fill="var(--quiet)" /><rect x="790" y="20" width="140" height="250" fill="var(--track)" /><rect x="790" y="20" width="140" height="250" fill="var(--line)" /><rect x="790" y="20" width="140" height="5" fill="var(--quiet)" /><rect x="948" y="20" width="140" height="250" fill="var(--track)" /><rect x="948" y="20" width="140" height="250" fill="var(--line)" /><rect x="948" y="20" width="140" height="5" fill="var(--quiet)" /><rect x="1106" y="20" width="140" height="250" fill="var(--track)" /><rect x="1106" y="20" width="140" height="250" fill="var(--line)" /><rect x="1106" y="20" width="140" height="5" fill="var(--quiet)" /><text x="632" y="326" font-weight="500">400 new ones</text><text x="632" y="366" class="ax" hl="b2b">Started and completed</text></g>
<g data-at="b3" data-fx="fade"><rect x="1264" y="20" width="140" height="250" fill="var(--track)" /><rect x="1264" y="145" width="140" height="125" fill="var(--tint)" /><rect x="1264" y="145" width="140" height="5" fill="var(--green)" /><rect x="1422" y="20" width="140" height="250" fill="var(--track)" /><rect x="1422" y="145" width="140" height="125" fill="var(--tint)" /><rect x="1422" y="145" width="140" height="5" fill="var(--green)" /><text x="1264" y="326" font-weight="500">200 left</text><text x="1264" y="366" class="ax" hl="b3b">Half done</text></g>
text @ck 800 finished + 200 left = __@ck2* the same 1,000__. __@ck3 Check it first__
```

Now let's look at the whole month. The first step is to [ti1] follow the gallons. Each tank here holds [hun] 100. [a1] On April 1, there were 400 gallons left over from March, and they were already [a1b] 75% done. [a2] During the month, Kodiak started 600 more. [a3] So it has [a3b] 1,000 gallons to explain. [wh] Where were they [ti2] on April 30? [b1] The 400 old ones were [b1b] finished. [b2] So were 400 of the new ones. We say that those were [b2b] started and completed, because they did the whole trip in one month. [b3] And the last 200 are still in the tanks, [b3b] half done. [ck] 800 finished, and 200 left. That's [ck2] the same 1,000. [ck3] Always check this first. If the gallons don't add up, nothing after them will.

## Count twice (count)

```screen
# Step 2: __@ti1 when does each cost go in__?
buckets h=230
- @s1 ![pitcher] __@s1b* Materials__ ;; Poured in at the start
  - @s2 Half done, but __@s2b all of them are in__
- @s3 ![worker-and-machine] __@s3b* Conversion__ ;; Labor and overhead
  - @s4 Half done, so __@s4b half of it is in__
--- @mat
# Materials: __@ti2 every tank counts in full__
svg h=370
<g data-at="m1" data-fx="fade"><rect x="0" y="20" width="140" height="250" fill="var(--track)" /><rect x="0" y="20" width="140" height="250" fill="var(--line)" /><rect x="0" y="20" width="140" height="5" fill="var(--quiet)" /><rect x="158" y="20" width="140" height="250" fill="var(--track)" /><rect x="158" y="20" width="140" height="250" fill="var(--line)" /><rect x="158" y="20" width="140" height="5" fill="var(--quiet)" /><rect x="316" y="20" width="140" height="250" fill="var(--track)" /><rect x="316" y="20" width="140" height="250" fill="var(--line)" /><rect x="316" y="20" width="140" height="5" fill="var(--quiet)" /><rect x="474" y="20" width="140" height="250" fill="var(--track)" /><rect x="474" y="20" width="140" height="250" fill="var(--line)" /><rect x="474" y="20" width="140" height="5" fill="var(--quiet)" /><rect x="632" y="20" width="140" height="250" fill="var(--track)" /><rect x="632" y="20" width="140" height="250" fill="var(--line)" /><rect x="632" y="20" width="140" height="5" fill="var(--quiet)" /><rect x="790" y="20" width="140" height="250" fill="var(--track)" /><rect x="790" y="20" width="140" height="250" fill="var(--line)" /><rect x="790" y="20" width="140" height="5" fill="var(--quiet)" /><rect x="948" y="20" width="140" height="250" fill="var(--track)" /><rect x="948" y="20" width="140" height="250" fill="var(--line)" /><rect x="948" y="20" width="140" height="5" fill="var(--quiet)" /><rect x="1106" y="20" width="140" height="250" fill="var(--track)" /><rect x="1106" y="20" width="140" height="250" fill="var(--line)" /><rect x="1106" y="20" width="140" height="5" fill="var(--quiet)" /><text x="0" y="326" font-weight="500">800 finished</text></g>
<g data-at="m2" data-fx="fade"><rect x="1264" y="20" width="140" height="250" fill="var(--track)" /><rect x="1264" y="20" width="140" height="250" fill="var(--tint)" /><rect x="1264" y="20" width="140" height="5" fill="var(--green)" /><rect x="1422" y="20" width="140" height="250" fill="var(--track)" /><rect x="1422" y="20" width="140" height="250" fill="var(--tint)" /><rect x="1422" y="20" width="140" height="5" fill="var(--green)" /><text x="1264" y="326" font-weight="500">200 left</text><text x="1264" y="366" class="ax" hl="m2b">Still 100% in</text></g>
eq @m3 800 + 200 | @m4 = ((@m4b **1,000 equivalent units**))
--- @con
# Conversion: __@ti3 count the work__
svg h=370
<g data-at="c1" data-fx="fade"><rect x="0" y="20" width="140" height="250" fill="var(--track)" /><rect x="0" y="20" width="140" height="250" fill="var(--line)" /><rect x="0" y="20" width="140" height="5" fill="var(--quiet)" /><rect x="158" y="20" width="140" height="250" fill="var(--track)" /><rect x="158" y="20" width="140" height="250" fill="var(--line)" /><rect x="158" y="20" width="140" height="5" fill="var(--quiet)" /><rect x="316" y="20" width="140" height="250" fill="var(--track)" /><rect x="316" y="20" width="140" height="250" fill="var(--line)" /><rect x="316" y="20" width="140" height="5" fill="var(--quiet)" /><rect x="474" y="20" width="140" height="250" fill="var(--track)" /><rect x="474" y="20" width="140" height="250" fill="var(--line)" /><rect x="474" y="20" width="140" height="5" fill="var(--quiet)" /><rect x="632" y="20" width="140" height="250" fill="var(--track)" /><rect x="632" y="20" width="140" height="250" fill="var(--line)" /><rect x="632" y="20" width="140" height="5" fill="var(--quiet)" /><rect x="790" y="20" width="140" height="250" fill="var(--track)" /><rect x="790" y="20" width="140" height="250" fill="var(--line)" /><rect x="790" y="20" width="140" height="5" fill="var(--quiet)" /><rect x="948" y="20" width="140" height="250" fill="var(--track)" /><rect x="948" y="20" width="140" height="250" fill="var(--line)" /><rect x="948" y="20" width="140" height="5" fill="var(--quiet)" /><rect x="1106" y="20" width="140" height="250" fill="var(--track)" /><rect x="1106" y="20" width="140" height="250" fill="var(--line)" /><rect x="1106" y="20" width="140" height="5" fill="var(--quiet)" /><text x="0" y="326" font-weight="500">800 finished</text></g>
<g data-at="c2" data-fx="fade"><rect x="1264" y="20" width="140" height="250" fill="var(--track)" /><rect x="1264" y="145" width="140" height="125" fill="var(--tint)" /><rect x="1264" y="145" width="140" height="5" fill="var(--green)" /><rect x="1422" y="20" width="140" height="250" fill="var(--track)" /><rect x="1422" y="145" width="140" height="125" fill="var(--tint)" /><rect x="1422" y="145" width="140" height="5" fill="var(--green)" /><text x="1264" y="326" font-weight="500">200 × 50%</text><text x="1264" y="366" class="ax" hl="c2b">Counts as 100</text></g>
eq @c3 800 + 100 | @c4 = ((@c4b **900 equivalent units**))
--- @trp
# The mistake to watch for: __@ti4=yellow 50% on the materials__
table The 200 gallons left | Materials | Conversion
- (v) @t1 __@t1b Count each one__ | @t1c __@t1d 200__ | @t1e __@t1f 100__
- (x) @t2 __@t2b=yellow Use 50% on both__ | @t2c __@t2d=yellow 100__ | 100
```

Step two is to count the work. But first, ask [ti1] when each cost goes in. [s1] Kodiak pours in all of [s1b] the materials at the start. [s2] So a tank that's half done has [s2b] all of its materials. [s3] The labor and the overhead are called [s3b] conversion, because they turn materials into paint. They go in little by little. [s4] So a tank that's half done has [s4b] half of its conversion. That means that we count twice. [mat] Take the materials first. [m1] The 800 finished gallons have them. [m2] And the 200 that are left [m2b] have all of theirs, too. So [ti2] every tank counts in full. [m3] 800 and 200 [m4] is [m4b] 1,000 equivalent units. [con] For conversion, [ti3] count the work. [c1] The 800 finished gallons count as 800. [c2] The 200 are half done, so they [c2b] count as 100. [c3] Together, [c4] that's [c4b] 900. [trp] The mistake to watch for is using [ti4] the 50% on the materials. [t1] [t1b] Count each cost by itself. [t1c] It's [t1d] 200 for the materials, [t1e] and [t1f] 100 for conversion. [t2] If you [t2b] use 50% on both, [t2c] you lose [t2d] 100 gallons of materials that are really in there.

## One pot (blend)

```screen
# Step 3: the weighted average puts __@ti1* both months in one pot__
stack @p0 max=12.2 Costs to explain: __@p0b $12,200__
- @p1 dark 3.8 __@p1b $3,800__ ;; From March, in the 400
- @p2 green 8.4 __@p2b $8,400__ ;; Added in April
text @pw Nobody asks __@pw2 which month a dollar came from__
--- @wk
# It does __@ti4 the same with the work__
stack @p3 max=400 The 400 old gallons: __@p7 75% done__ on April 1
- @p4 dark 300 300 ;; Done in March
- @p5 green 100 100 ;; Done in April
text @p6 All of it counts, __@p6b* whenever it was done__
--- @div
# Step 4: __@ti2 divide__
table  | Materials | Conversion
- @r1 From March | @r1a $2,000 | @r1b $1,800
- @r2 Added in April | @r2a 3,000 | @r2b 5,400
- (total) @r3 Costs | ((@r3a=black $5,000)) | ((@r3b=black $7,200))
- @r4 Equivalent units | @r4a ÷ 1,000 | @r4b ÷ 900
- (total) @r5 Cost of one | ((@r5a $5)) | ((@r5b $8))
--- @ans
# So a finished gallon costs __@ti3* $13__
[left 38]
image price-tag 1:1 w=400
[right]
eq @q1 $5 of materials + $8 of conversion
eq @q2 = ((@q2b **$13**))
text @q3 It is between __@q3b $12.20 and $15.25__
```

Step three is to add up the costs. [p0] The [p0b] $12,200 comes from two months. [p1] The 400 old gallons came into April with [p1b] $3,800 of March's cost already in them. [p2] In April, the department spent [p2b] $8,400 more. [pw] The weighted average method doesn't ask [pw2] which month a dollar came from. It puts [ti1] both months in one pot. [wk] And it does [ti4] the same with the work. [p3] Look at the 400 old gallons. They came in [p7] 75% done, [p4] so 300 units of their conversion happened in March, [p5] and only 100 in April. [p6] But we counted all of it, [p6b] whenever it was done. [div] Step four is to [ti2] divide. [r1] There's [r1a] $2,000 of materials from March, [r2] [r2a] and $3,000 from April. [r3] That's [r3a] $5,000. [r4] [r4a] Over 1,000 units, [r5] it's [r5a] $5 each. For conversion, [r1b] it's $1,800, [r2b] and $5,400. [r3b] That's $7,200. [r4b] Over 900 units, [r5b] it's $8 each. [ans] [q1] Put the two together, $5 and $8, [q2] and a finished gallon costs [ti3] [q2b] $13. [q3] And there's our answer, right between [q3b] $12.20 and $15.25.

## Where did the money go? (assign)

```screen
# Step 5: give out the __@tw $12,200__, __@ti1 finished gallons__ first
[left 60]
eq @w1 800 gallons × $13 = ((@w1b **$10,400**))
journal April 30
- @w2 Dr Work in process, Canning | 10,400
- @w3 Cr Work in process, Mixing | 10,400
[right]
image conveyor 1:1 w=390
--- @lef
# The 200 that are left __@ti2 need both counts__
table Still in the tanks | Equivalent units | Cost
- @l1 Materials, at $5 | @l1b 200 | ((@l1c=black $1,000))
- @l2 Conversion, at $8 | @l2b 100 | ((@l2c=black 800))
- (total) @l3 Work in process, April 30 | | ((@l3b $1,800))
--- @chk
# Did we get back to __@ti3 $12,200__?
stack @s1 max=13.2 Costs explained
- @s1 gray 10.4 __@s1b $10,400__ ;; Sent to Canning
- @s2 green 1.8 __@s2b $1,800__ ;; Still in the tanks
list
- (v@s4) @s4 They __@s4b* add up__: nothing is missing
--- @thi
# The 200 gallons __@ti4=yellow do not cost $13 each__
[left 38]
image scale 1:1 w=420
[right]
list plain
- @s3 200 × $13 = ((@s5=black $2,600))
- @s6 That is __@s3b=yellow $800 too high__
- @s7 It pays for __@s3c=yellow work that nobody has done yet__
```

The last step is to put [tw] the $12,200 back onto the gallons. [ti1] Start with the 800 that are finished. [w1] At $13 each, that's [w1b] $10,400. [w2] It goes into Canning's work in process, [w3] and out of Mixing's. [lef] For the 200 that are left, [ti2] use both counts again. [l1] They have all of their materials. [l1b] That's 200 units, at $5, [l1c] or $1,000. [l2] And they have half of their conversion. [l2b] That's 100 units, at $8, [l2c] or $800. [l3] Together, the paint in the tanks is worth [l3b] $1,800. [chk] Now check it. [s1] [s1b] $10,400, [s2] plus [s2b] $1,800, [ti3] is $12,200. [s4] They [s4b] add up, so nothing is missing. If they don't, stop, and find out why. [thi] And what if somebody takes the 200 gallons that are left, and [ti4] charges them $13 each? [s3] That's [s5] $2,600. [s6] It's [s3b] $800 too high, [s7] because it pays for [s3c] work that nobody has done yet.

## The next department (can)

```screen
# Canning got __@ti1 800 gallons__ from Mixing
[left 38]
image conveyor 1:1 w=450
[right]
list plain
- @n1 __@n1b 700__ went into cans, and are finished
- @n2 __@n2b 100__ are still on the line, __@n2c 40% done__
--- @thr
# When does __@ti2 each cost__ go in?
table In Canning | When? | The 100 count as | In all
- @t1 The paint, __@t1b* transferred in__ | @t1c At the start | @t1d 100 | ((@t1e 800))
- @t2 __@t2b* The cans__ | @t2c At the very end | @t2d 0 | ((@t2e 700))
- @t3 __@t3b* Conversion__ | @t3c Little by little | @t3d 40 | ((@t3e 740))
--- @mid
# What if something goes in __@ti3 halfway__?
svg h=300
<path d="M60 130H1520" stroke="var(--line)" stroke-width="10" stroke-linecap="round" />
<path data-at="v1" data-fx="draw" data-d="1.2" d="M60 130H644" fill="none" stroke="var(--text)" stroke-width="10" stroke-linecap="round" pathLength="1000" stroke-dasharray="1000" />
<text x="60" y="210" class="ax">Start</text><text x="1520" y="210" text-anchor="end" class="ax">Finished</text>
<g data-at="v1" data-fx="fade"><circle cx="644" cy="130" r="20" fill="var(--text)" /><text x="644" y="80" text-anchor="middle" hl="v1b">The 100 gallons: 40%</text></g>
<g data-at="v2" data-fx="fade"><circle cx="790" cy="130" r="20" fill="var(--green)" /><text x="790" y="210" hl="v2b">A color goes in at 50%</text></g>
text @v3 They have not reached it, so they __@v3b* count as zero__
```

Now do it one more time, one department later. Canning got [ti1] those 800 gallons from Mixing. [n1] It put [n1b] 700 of them into cans, so they're finished. [n2] And [n2b] 100 are still on the line, [n2c] 40% done. [thr] Ask the same question. When does [ti2] each cost go in? [t1] The paint [t1b] was transferred in from Mixing. [t1c] It has to be there before Canning can start, so [t1d] all 100 count. [t1e] With the 700, that's 800. Transferred-in cost always works like a material that's added at the start. [t2] Next, [t2b] the cans. [t2c] They go on at the very end, so the 100 [t2d] don't have any yet. [t2e] That's 700. [t3] And [t3b] conversion goes in [t3c] little by little. 40% of 100 [t3d] is 40, [t3e] so that's 740. [mid] And what if something goes in [ti3] halfway? [v1] The 100 gallons are [v1b] 40% of the way through. [v2] Say that Canning stirs in [v2b] a color at the 50% point. [v3] Those gallons haven't reached it yet, so for the color, they [v3b] count as zero. If they were 60% done, they'd count in full.

## The five steps (recap)

```screen
# __@ti1* The production cost report__, in five steps
recap
- @r1 :list-ordered: The gallons | @r1b What came in = __@r1c* finished + still there__
- @r2 :layers: Equivalent units | @r2b Materials and conversion, __@r2c* each by itself__
- @r3 :wallet: The costs | @r3b __@r3c* Last month's + this month's__
- @r4 :divide: Cost of one | @r4b Costs ÷ __@r4c* equivalent units__
- @r5 :check-check: Assign it | @r5b Finished + in process = __@r5c* the total__
```

What we just did has a name. It's called [ti1] a production cost report, and it always has the same five steps. [r1] Follow the gallons. [r1b] What came in is what's [r1c] finished, plus what's still there. [r2] Count the equivalent units, [r2b] with materials and conversion [r2c] each by itself. [r3] Add up the costs. [r3b] For the weighted average, that's [r3c] both months. [r4] Divide them [r4b] by [r4c] the equivalent units. [r5] And then assign the cost, [r5b] until it matches [r5c] the total.

## Where to go next (outro)

[links] So when a question gives you units that are half done, count the work, and the cost takes care of itself. [next] In the next video, we'll take the same tanks and the same $12,200, and get a different cost per gallon. That's FIFO, and we'll see where the difference comes from. [date] Tell a friend what you learned today.
