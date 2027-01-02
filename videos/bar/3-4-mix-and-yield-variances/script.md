---
number: 3.4
title: A cheaper recipe: mix, yield, // and what a variance hides
subtitle: Judge the decision, not the label
bear: birthday-cake
voice: Reece
spoken: shine
---

## The report says $1,400 saved (hook)

```screen
# When the recipe changes, __@ti1* read two variances__
cards h=250
- @a ![recipe-yield] The mix variance ;; What did // __@a2 the swap save__?
- @b ![scale] The yield variance ;; Did it take __@b2 more // to make the same__?
- @c ![puzzle-fit] Together ;; Was it // __@c2 a good decision__?
--- @gr
# Grizzly Inc. makes trail mix with __@ti2 fewer cashews__
[left 46]
svg h=420 w=640
<g transform="translate(170 120) rotate(-20) scale(4)"><circle cx="-13" cy="0" r="17" fill="var(--road)" /><circle cx="13" cy="0" r="17" fill="var(--road)" /></g>
<text data-at="pn" data-fx="fade" x="170" y="290" text-anchor="middle" font-weight="500" hl="pn">Peanuts</text>
<text data-at="pn" data-fx="fade" x="170" y="340" text-anchor="middle" class="ax">$2 a pound</text>
<path transform="translate(480 140) rotate(20) scale(4)" d="M-17 9A19 19 0 0 1 17 9" fill="none" stroke="var(--green)" stroke-width="19" stroke-linecap="round" />
<text data-at="cn" data-fx="fade" x="480" y="290" text-anchor="middle" font-weight="500" hl="cn">Cashews</text>
<text data-at="cn2" data-fx="fade" x="480" y="340" text-anchor="middle" class="ax" hl="cn2">$9 a pound</text>
[right]
table Trail mix | __@rpt March__
- @mix Mix variance | __@mix2=yellow $1,400 F__
- @real! What the change saved | ((@real2 $300))
text @kp The plant manager wants __@kp to keep it__
```

When you make something from a recipe, you can swap an expensive ingredient for a cheap one. [a] The mix variance tells you what [a2] the swap saved. [b] The yield variance tells you if it then took [b2] more to make the same amount. [c] You need [ti1] both of them, to know if it was [c2] a good decision. [gr] Grizzly Inc. makes trail mix, with [pn] peanuts and [cn] cashews. Cashews cost [cn2] a lot more. So in March, the plant manager put in [ti2] fewer cashews and more peanuts. [rpt] Then the report came out. [mix] It says that the mix variance is [mix2] $1,400, favorable. So the manager wants [kp] to keep the new recipe. But the change didn't save $1,400. [real] It saved [real2] $300, and maybe not even that. [title] In this video, [allow two] we'll see what the change did, [work] and work out both numbers. [net] Then we'll judge the whole decision. [staff] We'll do the same for people's hours, [chain crew] follow one decision into other variances, [bad when] and see which variances to worry about.

## What the recipe allows (allow)

```screen
# A recipe has __@ti0 more than one__ material
buckets h=220
- @o1 ![bamboo-truck] A bamboo crate ;; One material: // __@o1b did it use too much__?
- @o2 ![cook] Trail mix ;; Two materials: one can // __@o2b* stand in for the other__
--- @rs
# The recipe says __@ti1* half and half__
table Standard recipe | Share | Price a pound
- @p Peanuts | __@p1 50%__ | __@p3 $2__
- @c Cashews | __@c1 50%__ | __@c3 $9__
- (total) @avg On average | | __@avg2* $5.50__
--- @yl
# It should take 1,000 pounds __@ti2 to make 900__
[left 42]
image recipe-yield 1:1 w=480
[right]
table Pounds | In | Out
- @y1 The recipe | __@y1a 10__ | __@y1b 9__
- @y2 March | __@y2a* 1,000__ | __@y2b 900__
list plain
- @al Allowed ;; __@al1 500 of peanuts__, __@al2 500 of cashews__
```

When we did materials, we had [o1] one thing, bamboo. The quantity variance asked if Panda [o1b] used too much of it. [o2] But trail mix has [ti0] two things in it, and one can [o2b] stand in for the other. [rs] So first, [ti1] what does the recipe say? [p] [p1] Half peanuts, at [p3] $2 a pound, [c] and [c1] half cashews, at [c3] $9. [avg] So a pound of nuts should cost [avg2] $5.50, on average. [yl] And some of it gets lost along the way. [y1] For every [y1a] 10 pounds that go in, [y1b] 9 come out. [y2] In March, Grizzly made [y2b] 900 pounds of trail mix. [ti2] So it was allowed [y2a] 1,000 pounds of nuts. [al] That's [al1] 500 of peanuts, [al2] and 500 of cashews.

## Two bowls, and one in between (two)

```screen
# The new bowl is __@ti1 $300 cheaper__
svg h=600 w=1560
<g data-at="rec"><g transform="translate(400 225) scale(1.25) translate(-400 -225)"><g transform="translate(268.0 210) rotate(-20)"><circle cx="-13" cy="0" r="17" fill="var(--road)" /><circle cx="13" cy="0" r="17" fill="var(--road)" /></g><path transform="translate(334.0 210) rotate(35)" d="M-17 9A19 19 0 0 1 17 9" fill="none" stroke="var(--green)" stroke-width="19" stroke-linecap="round" /><path transform="translate(400.0 210) rotate(10)" d="M-17 9A19 19 0 0 1 17 9" fill="none" stroke="var(--green)" stroke-width="19" stroke-linecap="round" /><g transform="translate(466.0 210) rotate(-40)"><circle cx="-13" cy="0" r="17" fill="var(--road)" /><circle cx="13" cy="0" r="17" fill="var(--road)" /></g><path transform="translate(532.0 210) rotate(25)" d="M-17 9A19 19 0 0 1 17 9" fill="none" stroke="var(--green)" stroke-width="19" stroke-linecap="round" /><g transform="translate(301.0 160) rotate(-10)"><circle cx="-13" cy="0" r="17" fill="var(--road)" /><circle cx="13" cy="0" r="17" fill="var(--road)" /></g><path transform="translate(367.0 160) rotate(50)" d="M-17 9A19 19 0 0 1 17 9" fill="none" stroke="var(--green)" stroke-width="19" stroke-linecap="round" /><g transform="translate(433.0 160) rotate(-30)"><circle cx="-13" cy="0" r="17" fill="var(--road)" /><circle cx="13" cy="0" r="17" fill="var(--road)" /></g><path transform="translate(499.0 160) rotate(15)" d="M-17 9A19 19 0 0 1 17 9" fill="none" stroke="var(--green)" stroke-width="19" stroke-linecap="round" /><g transform="translate(400.0 110) rotate(-55)"><circle cx="-13" cy="0" r="17" fill="var(--road)" /><circle cx="13" cy="0" r="17" fill="var(--road)" /></g><path d="M210 225H590C590 315 510 365 460 365H340C290 365 210 315 210 225Z" fill="var(--building)" /><path d="M210 227H590" stroke="var(--quiet)" stroke-width="5" stroke-linecap="round" /></g></g>
<text data-at="rec" data-fx="fade" x="400" y="464" text-anchor="middle" font-weight="500">The recipe</text>
<text data-at="five" data-fx="fade" x="400" y="512" text-anchor="middle" class="ax" hl="five">1,000 pounds, half cashews</text>
<text data-at="rp" data-fx="fade" x="400" y="580" text-anchor="middle" hl="rp2">500 × $2 + 500 × $9 = $5,500</text>
<g data-at="use" transform="translate(-100 0)"><g transform="translate(1280 225) scale(1.25) translate(-1280 -225)"><g transform="translate(1148.0 210) rotate(-20)"><circle cx="-13" cy="0" r="17" fill="var(--road)" /><circle cx="13" cy="0" r="17" fill="var(--road)" /></g><path transform="translate(1214.0 210) rotate(35)" d="M-17 9A19 19 0 0 1 17 9" fill="none" stroke="var(--green)" stroke-width="19" stroke-linecap="round" /><g transform="translate(1280.0 210) rotate(10)"><circle cx="-13" cy="0" r="17" fill="var(--road)" /><circle cx="13" cy="0" r="17" fill="var(--road)" /></g><g transform="translate(1346.0 210) rotate(-40)"><circle cx="-13" cy="0" r="17" fill="var(--road)" /><circle cx="13" cy="0" r="17" fill="var(--road)" /></g><path transform="translate(1412.0 210) rotate(25)" d="M-17 9A19 19 0 0 1 17 9" fill="none" stroke="var(--green)" stroke-width="19" stroke-linecap="round" /><g transform="translate(1181.0 160) rotate(-10)"><circle cx="-13" cy="0" r="17" fill="var(--road)" /><circle cx="13" cy="0" r="17" fill="var(--road)" /></g><g transform="translate(1247.0 160) rotate(50)"><circle cx="-13" cy="0" r="17" fill="var(--road)" /><circle cx="13" cy="0" r="17" fill="var(--road)" /></g><path transform="translate(1313.0 160) rotate(-30)" d="M-17 9A19 19 0 0 1 17 9" fill="none" stroke="var(--green)" stroke-width="19" stroke-linecap="round" /><g transform="translate(1379.0 160) rotate(15)"><circle cx="-13" cy="0" r="17" fill="var(--road)" /><circle cx="13" cy="0" r="17" fill="var(--road)" /></g><g transform="translate(1214.0 110) rotate(-55)"><circle cx="-13" cy="0" r="17" fill="var(--road)" /><circle cx="13" cy="0" r="17" fill="var(--road)" /></g><path transform="translate(1280.0 110) rotate(40)" d="M-17 9A19 19 0 0 1 17 9" fill="none" stroke="var(--green)" stroke-width="19" stroke-linecap="round" /><g transform="translate(1346.0 110) rotate(5)"><circle cx="-13" cy="0" r="17" fill="var(--road)" /><circle cx="13" cy="0" r="17" fill="var(--road)" /></g><path d="M1090 225H1470C1470 315 1390 365 1340 365H1220C1170 365 1090 315 1090 225Z" fill="var(--building)" /><path d="M1090 227H1470" stroke="var(--quiet)" stroke-width="5" stroke-linecap="round" /></g></g>
<g transform="translate(-100 0)"><text data-at="use" data-fx="fade" x="1280" y="464" text-anchor="middle" font-weight="500">What went in</text>
<text data-at="use2" data-fx="fade" x="1280" y="512" text-anchor="middle" class="ax" hl="use2">1,200 pounds, a third cashews</text>
<text data-at="up" data-fx="fade" x="1280" y="580" text-anchor="middle" hl="up2">800 × $2 + 400 × $9 = $5,200</text></g>
text @qv Materials quantity variance: __@qv2* $300 F__
--- @dif
# But __@ti2 two things changed__, not one
buckets h=220
- @d1 ![scissors] Fewer cashews ;; Half, and then a third
  - @d1b That is __@d1c* the mix__
- @d2 ![scale] More in the bowl ;; 1,000 pounds, and then 1,200
  - @d2b That is __@d2c* the yield__
--- @thr
# So __@ti3 change one thing at a time__
svg h=540
<g data-at="a"><g transform="translate(78.0 195) rotate(-20)"><circle cx="-13" cy="0" r="17" fill="var(--road)" /><circle cx="13" cy="0" r="17" fill="var(--road)" /></g><path transform="translate(144.0 195) rotate(35)" d="M-17 9A19 19 0 0 1 17 9" fill="none" stroke="var(--green)" stroke-width="19" stroke-linecap="round" /><path transform="translate(210.0 195) rotate(10)" d="M-17 9A19 19 0 0 1 17 9" fill="none" stroke="var(--green)" stroke-width="19" stroke-linecap="round" /><g transform="translate(276.0 195) rotate(-40)"><circle cx="-13" cy="0" r="17" fill="var(--road)" /><circle cx="13" cy="0" r="17" fill="var(--road)" /></g><path transform="translate(342.0 195) rotate(25)" d="M-17 9A19 19 0 0 1 17 9" fill="none" stroke="var(--green)" stroke-width="19" stroke-linecap="round" /><g transform="translate(111.0 145) rotate(-10)"><circle cx="-13" cy="0" r="17" fill="var(--road)" /><circle cx="13" cy="0" r="17" fill="var(--road)" /></g><path transform="translate(177.0 145) rotate(50)" d="M-17 9A19 19 0 0 1 17 9" fill="none" stroke="var(--green)" stroke-width="19" stroke-linecap="round" /><g transform="translate(243.0 145) rotate(-30)"><circle cx="-13" cy="0" r="17" fill="var(--road)" /><circle cx="13" cy="0" r="17" fill="var(--road)" /></g><path transform="translate(309.0 145) rotate(15)" d="M-17 9A19 19 0 0 1 17 9" fill="none" stroke="var(--green)" stroke-width="19" stroke-linecap="round" /><g transform="translate(210.0 95) rotate(-55)"><circle cx="-13" cy="0" r="17" fill="var(--road)" /><circle cx="13" cy="0" r="17" fill="var(--road)" /></g><path d="M20 210H400C400 300 320 350 270 350H150C100 350 20 300 20 210Z" fill="var(--building)" /><path d="M20 212H400" stroke="var(--quiet)" stroke-width="5" stroke-linecap="round" /></g>
<text data-at="a" data-fx="fade" x="210" y="420" text-anchor="middle" font-weight="500">The recipe</text>
<text data-at="a" data-fx="fade" x="210" y="468" text-anchor="middle" class="ax">1,000 pounds</text>
<text data-at="a" data-fx="fade" x="210" y="524" text-anchor="middle" hl="a2">$5,500</text>
<g data-at="b" transform="translate(-50 0)"><g transform="translate(708.0 195) rotate(-20)"><circle cx="-13" cy="0" r="17" fill="var(--road)" /><circle cx="13" cy="0" r="17" fill="var(--road)" /></g><path transform="translate(774.0 195) rotate(35)" d="M-17 9A19 19 0 0 1 17 9" fill="none" stroke="var(--green)" stroke-width="19" stroke-linecap="round" /><g transform="translate(840.0 195) rotate(10)"><circle cx="-13" cy="0" r="17" fill="var(--road)" /><circle cx="13" cy="0" r="17" fill="var(--road)" /></g><path transform="translate(906.0 195) rotate(-40)" d="M-17 9A19 19 0 0 1 17 9" fill="none" stroke="var(--green)" stroke-width="19" stroke-linecap="round" /><g transform="translate(972.0 195) rotate(25)"><circle cx="-13" cy="0" r="17" fill="var(--road)" /><circle cx="13" cy="0" r="17" fill="var(--road)" /></g><path transform="translate(741.0 145) rotate(-10)" d="M-17 9A19 19 0 0 1 17 9" fill="none" stroke="var(--green)" stroke-width="19" stroke-linecap="round" /><path transform="translate(807.0 145) rotate(50)" d="M-17 9A19 19 0 0 1 17 9" fill="none" stroke="var(--green)" stroke-width="19" stroke-linecap="round" /><g transform="translate(873.0 145) rotate(-30)"><circle cx="-13" cy="0" r="17" fill="var(--road)" /><circle cx="13" cy="0" r="17" fill="var(--road)" /></g><path transform="translate(939.0 145) rotate(15)" d="M-17 9A19 19 0 0 1 17 9" fill="none" stroke="var(--green)" stroke-width="19" stroke-linecap="round" /><g transform="translate(774.0 95) rotate(-55)"><circle cx="-13" cy="0" r="17" fill="var(--road)" /><circle cx="13" cy="0" r="17" fill="var(--road)" /></g><path transform="translate(840.0 95) rotate(40)" d="M-17 9A19 19 0 0 1 17 9" fill="none" stroke="var(--green)" stroke-width="19" stroke-linecap="round" /><g transform="translate(906.0 95) rotate(5)"><circle cx="-13" cy="0" r="17" fill="var(--road)" /><circle cx="13" cy="0" r="17" fill="var(--road)" /></g><path d="M650 210H1030C1030 300 950 350 900 350H780C730 350 650 300 650 210Z" fill="var(--building)" /><path d="M650 212H1030" stroke="var(--quiet)" stroke-width="5" stroke-linecap="round" /></g>
<text data-at="b" data-fx="fade" x="790" y="420" text-anchor="middle" font-weight="500">More of the recipe</text>
<text data-at="b" data-fx="fade" x="790" y="468" text-anchor="middle" class="ax">1,200 pounds</text>
<text data-at="b" data-fx="fade" x="790" y="524" text-anchor="middle" hl="b2">$6,600</text>
<g data-at="c" transform="translate(-100 0)"><g transform="translate(1338.0 195) rotate(-20)"><circle cx="-13" cy="0" r="17" fill="var(--road)" /><circle cx="13" cy="0" r="17" fill="var(--road)" /></g><path transform="translate(1404.0 195) rotate(35)" d="M-17 9A19 19 0 0 1 17 9" fill="none" stroke="var(--green)" stroke-width="19" stroke-linecap="round" /><g transform="translate(1470.0 195) rotate(10)"><circle cx="-13" cy="0" r="17" fill="var(--road)" /><circle cx="13" cy="0" r="17" fill="var(--road)" /></g><g transform="translate(1536.0 195) rotate(-40)"><circle cx="-13" cy="0" r="17" fill="var(--road)" /><circle cx="13" cy="0" r="17" fill="var(--road)" /></g><path transform="translate(1602.0 195) rotate(25)" d="M-17 9A19 19 0 0 1 17 9" fill="none" stroke="var(--green)" stroke-width="19" stroke-linecap="round" /><g transform="translate(1371.0 145) rotate(-10)"><circle cx="-13" cy="0" r="17" fill="var(--road)" /><circle cx="13" cy="0" r="17" fill="var(--road)" /></g><g transform="translate(1437.0 145) rotate(50)"><circle cx="-13" cy="0" r="17" fill="var(--road)" /><circle cx="13" cy="0" r="17" fill="var(--road)" /></g><path transform="translate(1503.0 145) rotate(-30)" d="M-17 9A19 19 0 0 1 17 9" fill="none" stroke="var(--green)" stroke-width="19" stroke-linecap="round" /><g transform="translate(1569.0 145) rotate(15)"><circle cx="-13" cy="0" r="17" fill="var(--road)" /><circle cx="13" cy="0" r="17" fill="var(--road)" /></g><g transform="translate(1404.0 95) rotate(-55)"><circle cx="-13" cy="0" r="17" fill="var(--road)" /><circle cx="13" cy="0" r="17" fill="var(--road)" /></g><path transform="translate(1470.0 95) rotate(40)" d="M-17 9A19 19 0 0 1 17 9" fill="none" stroke="var(--green)" stroke-width="19" stroke-linecap="round" /><g transform="translate(1536.0 95) rotate(5)"><circle cx="-13" cy="0" r="17" fill="var(--road)" /><circle cx="13" cy="0" r="17" fill="var(--road)" /></g><path d="M1280 210H1660C1660 300 1580 350 1530 350H1410C1360 350 1280 300 1280 210Z" fill="var(--building)" /><path d="M1280 212H1660" stroke="var(--quiet)" stroke-width="5" stroke-linecap="round" /></g>
<text data-at="c" data-fx="fade" x="1370" y="420" text-anchor="middle" font-weight="500">What went in</text>
<text data-at="c" data-fx="fade" x="1370" y="468" text-anchor="middle" class="ax">1,200 pounds</text>
<text data-at="c" data-fx="fade" x="1370" y="524" text-anchor="middle" hl="c2">$5,200</text>
<text data-at="y2" data-fx="fade" x="500" y="276" text-anchor="middle" font-weight="500">Yield</text>
<text data-at="y" data-fx="fade" x="500" y="326" text-anchor="middle" class="ax" hl="y*">$1,100 U</text>
<text data-at="m" data-fx="fade" x="1080" y="276" text-anchor="middle" font-weight="500">Mix</text>
<text data-at="m2" data-fx="fade" x="1080" y="326" text-anchor="middle" class="ax" hl="m2*">$1,400 F</text>
--- @sw
# The saving __@ti4=yellow came with a cost__
[left 42]
image spoiled-units 1:1 w=460
[right]
list plain
- @s1 A cheaper mix ;; Saved __@s1b $1,400__
- @s2 200 more pounds ;; Cost __@s2b $1,100__
- @s3 Why? ;; Maybe the cheap peanuts __@s3b break__
```

Let's put that in a bowl. [rec] Every nut you see here is 100 pounds. The peanuts are gray, and the cashews are green. [five] There's five of each. [rp] At the standard prices, this bowl costs [rp2] $5,500. [use] And here's what went in. [use2] It's 800 pounds of peanuts, and only 400 of cashews. [up] Price this one at standard, too, and it's [up2] $5,200. [ti1] So it's $300 cheaper. [qv] That's the whole materials quantity variance, [qv2] $300, favorable. [dif] But look at [ti2] what changed. [d1] There are fewer cashews. They went from half of the nuts to a third. [d1b] That's [d1c] the mix. [d2] And there's more in the bowl. It went from 1,000 pounds to 1,200. [d2b] That's [d2c] the yield. [thr] To see what each one did, [ti3] put a third bowl in between. [a] Start with the recipe, at [a2] $5,500. [b] Then make it bigger, 1,200 pounds, but keep it half and half. That would cost [b2] $6,600. [y] So the extra 200 pounds cost $1,100, unfavorable. [y2] That's the yield variance. [c] Now keep the size, and change only the recipe. With fewer cashews, it's down to [c2] $5,200. [m] That's the mix variance, [m2] $1,400, favorable. [sw] So $1,400 is true. It's just not the whole story. [s1] The new recipe saved [s1b] $1,400, [s2] and then it took 200 more pounds to fill the same bags. [ti4] That cost [s2b] $1,100. [s3] Maybe the cheap peanuts [s3b] break, and get swept up. Whatever the reason was, it came with the change.

## How to work it (work)

```screen
# For the mix, __@ti1* take each ingredient__
table Mix | Used | At the recipe | Price | Variance
- @p Peanuts | __@p1 800__ | __@p2 600__ | $2 | __@pv $400 U__
- @c Cashews | __@c1 400__ | __@p2b 600__ | $9 | __@cv $1,800 F__
- (total) @tv Total | 1,200 | __@half 1,200__ | | ((@tv2 $1,400 F))
--- @y
# For the yield, __@ti2* take the total__
[left 62]
table Yield | Pounds
- @u1 Used | __@u1b 1,200__
- @u2 Allowed | 1,000
- (total) @u3 Too many | __@u3b 200__
eq @av 200 × __@av1 $5.50__, the average | @yv **= __@yv1 $1,100 U__**
[right]
image recipe-yield 1:1 w=420
--- @chk
# Check it: __@ti4 compare with what was allowed__
table Each ingredient | Used | Allowed | Price | Variance
- @n1 Peanuts | 800 | 500 | $2 | __@n1b $600 U__
- @n2 Cashews | 400 | 500 | $9 | __@n2b $900 F__
- (total) @n3 Quantity variance | | | | ((@n3b $300 F))
text @n4 Mix $1,400 F, and yield $1,100 U: __@n4b* the same $300 F__
--- @std
# Both of them use __@ti3* standard prices__
buckets h=220
- @st1 ![recipe-yield] Mix and yield ;; What the plant did, // at __@st1b the prices it expected__
- @st2 ![price-list] The price variance ;; What Grizzly Inc. // __@st2b really paid__
```

Here's how to work it without the bowls. [ti1] For the mix, take each ingredient by itself. How much did you use, and how much would it have been at the recipe? [half] The total was 1,200, so the recipe says [p2] [p2b] 600 of each. [p] Grizzly used [p1] 800 of peanuts. That's 200 too many, at $2, [pv] so $400, unfavorable. [c] It used [c1] 400 of cashews. That's 200 fewer, at $9, [cv] so $1,800, favorable. [tv] Together, [tv2] $1,400. [y] For the yield, forget the ingredients, and [ti2] take the total. [u1] Grizzly used [u1b] 1,200 pounds, [u2] and it was allowed 1,000. [u3] That's [u3b] 200 too many. [av] The price is [av1] the average, $5.50. [yv] So that's [yv1] $1,100, unfavorable. [chk] You can check yourself. [ti4] Skip the recipe, and compare what was used with what was allowed. [n1] That's 300 pounds too many of peanuts, [n1b] or $600, unfavorable. [n2] And it's 100 fewer of cashews, [n2b] or $900, favorable. [n3] That's [n3b] $300, favorable. [n4] It's what you get when you put the mix and the yield together, [n4b] so it all fits. [std] Did you notice that the prices were [ti3] all standard? [st1] These two tell you [st1b] what the plant did. [st2] If cashews got cheaper at the store, that's in [st2b] the price variance.

## One decision, one number (net)

```screen
# One decision __@ti1 made both of them__
bridge h=460 $
- @b (start) Allowed | __@b1 5,500__
- @y gray Yield | __@y1 +1,100__
- @m green Mix | __@m1 -1,400__
- @e (total) Used, at standard | __@e1 5,200__
text @pr Don't praise one and __@pr2=yellow blame somebody for the other__
--- @k
# It saved $300, __@ti2=yellow before anybody tastes it__
[left 42]
image shopkeeper 1:1 w=460
[right]
list plain
- @k1 In the materials variances ;; __@k1b $300 F__
- @k2 If customers stop buying ;; It shows __@k2b* in the sales variances__
```

So how should Grizzly's board read this? [b] The recipe allowed [b1] $5,500. [y] The extra pounds [y1] took it up, [m] and the cheaper mix [m1] brought it down, [e] to [e1] $5,200. [pr] You can't praise the manager for one, and then [pr2] blame somebody else for the other. It was one decision, and [ti1] it made both of them. [k] [k1] So put them together. The change saved [k1b] $300. And that's [ti2] before we ask if the customers want trail mix with fewer cashews. [k2] If they stop buying it, you won't see that in the materials variances at all. It'll be [k2b] in sales.

## It works for people, too (staff)

```screen
# Hours have __@ti1 a recipe__ too
[left 38]
image team 1:1 w=460
[right]
table One tax job | Plan | Actual
- @h1 Senior staff, $60 an hour | __@h1a 50__ | __@h1b 66__
- @h2 Junior staff, $30 an hour | __@h2a 50__ | __@h2b 44__
- (total) @h3 Hours | 100 | __@h3b 110__
--- @lv
# They split __@ti2* the labor efficiency variance__
text @lv 110 hours, half and half: __@hf 55 of each__
table One tax job | How | Variance
- @l1 Labor mix | 11 × $60 - 11 × $30 | __@l1b $330 U__
- @l2 Labor yield | 10 × $45 | __@l2b $450 U__
- (total) @l3 Labor efficiency | | ((@l3b $780 U))
```

The same idea works for [ti1] people's hours. Say that an office plans a tax job. [h1] It should take [h1a] 50 hours of senior staff, at $60, [h2] and [h2a] 50 of junior staff, at $30. [h3] It takes [h3b] 110 in all. [h1b] Seniors work 66 of them, [h2b] and juniors work 44. [lv] Half and half would be [hf] 55 of each. [l1] So 11 hours went to somebody who costs $30 more. [l1b] That's the labor mix variance, $330. [l2] And the job took 10 hours too long, at an average of $45. [l2b] That's the labor yield variance, $450. [l3] Together, they're [ti2] the labor efficiency variance, [l3b] $780.

## How one variance starts three more (chain)

```screen
# One cheap purchase, __@ti1 four variances__
svg h=560
<trail y="250" stops="s1 210, s2 610, s3 1010, s4 1410" />
<picture name="price-list" x="210" y="200" width="170" height="170" /><picture name="spoiled-units" x="610" y="200" width="170" height="170" /><picture name="hourjar" x="1010" y="200" width="170" height="170" /><picture name="power-plant" x="1410" y="200" width="170" height="170" />
<g data-at="s1"><text x="210" y="330" text-anchor="middle" font-weight="500">Lower-grade nuts</text><text x="210" y="390" text-anchor="middle" class="ax">Price</text><text x="210" y="438" text-anchor="middle" class="ax" hl="s1b">Favorable</text></g>
<g data-at="s2"><text x="610" y="330" text-anchor="middle" font-weight="500">More thrown out</text><text x="610" y="390" text-anchor="middle" class="ax">Quantity</text><text x="610" y="438" text-anchor="middle" class="ax" hl="s2b=yellow">Unfavorable</text></g>
<g data-at="s3"><text x="1010" y="330" text-anchor="middle" font-weight="500">Slower work</text><text x="1010" y="390" text-anchor="middle" class="ax">Labor efficiency</text><text x="1010" y="438" text-anchor="middle" class="ax" hl="s3b=yellow">Unfavorable</text></g>
<g data-at="s4"><text x="1410" y="330" text-anchor="middle" font-weight="500">More overhead</text><text x="1410" y="390" text-anchor="middle" class="ax">Overhead efficiency</text><text x="1410" y="438" text-anchor="middle" class="ax" hl="s4b=yellow">Unfavorable</text></g>
--- @byr
# Ask what __@ti2* one decision__ could cause them all
[left 42]
image bonus-not-yet-paid 1:1 w=500
[right]
list plain
- @j1 Look only at the price variance ;; The buyer __@j1b=yellow gets a bonus__
- @j2 Look at all four ;; The buyer __@j2b started it__
```

One decision can also reach much further than this. Here's the classic one. [s1] A buyer finds a cheap batch of nuts. It's a lower grade, but the price variance [s1b] looks great. [s2] Then a lot of them turn out to be bad, so more get thrown out. [s2b] That's the quantity variance. [s3] The crew has to sort through them, so the work goes slower. [s3b] That's labor efficiency. [s4] And since overhead goes by labor hours, [s4b] that one goes bad, too. [ti1] That's four variances. [byr] [j1] If you judge the buyer on the price variance alone, you'd [j1b] give them a bonus. [j2] But the buyer [j2b] started all of it. So when several variances move at once, [ti2] ask what one decision could've caused them.

## Did the cheaper crew pay off? (crew)

```screen
# The manager says the new crew __@ti1=yellow saved $100__
[left 38]
image conveyor 1:1 w=460
[right]
table Packing, March | Allowed | Actual
- @t1 Hours | __@t1a 100__ | __@t1b 120__
- @t2 Wage | __@t2a $25__ | __@t2b $20__
- (total) @t3 Labor cost | __@t3a $2,500__ | __@t3b $2,400__
--- @go
# The extra hours __@ti2 brought overhead along__
table The crew decision | How | Variance
- @g1 Labor rate | 120 × $5 | __@g1b $600 F__
- @g2 Labor efficiency | 20 × $25 | __@g2b 500 U__
- @g3 Variable overhead efficiency | 20 × $10 | __@g3b* 200 U__
- (total) @g4 Together | | ((@g4b $100 U))
```

Now let's judge another one. Grizzly also hired a new crew to do the packing. [t1] March's work was allowed [t1a] 100 hours, and the new crew took [t1b] 120. [t2] But the standard wage is [t2a] $25, and they work for [t2b] $20. [t3] So labor cost [t3b] $2,400, when it should've cost [t3a] $2,500. The manager says that the crew [ti1] has saved $100 already. Is that right? [go] [g1] The lower wage saved $5 on each of 120 hours. That's [g1b] $600, favorable. [g2] The 20 extra hours, at $25, cost [g2b] $500. So far, the manager is right. [g3] But those hours [ti2] brought variable overhead with them, at $10 each. That's [g3b] $200. [g4] So all together, the new crew cost Grizzly [g4b] $100 more than standard. If they get faster with practice, it may still work out.

## Favorable, and bad news (bad)

```screen
# Favorable is arithmetic, __@ti1=yellow not praise__
table When this is favorable | It may be because
- @b1 __@b1n Materials price__ | __@b1a Somebody bought a lower grade__
- @b2 __@b2n Fixed overhead spending__ | __@b2a Maintenance was put off__
- @b3 __@b3n Production volume__ | __@b3a It made more than it can sell__
- @b4 __@b4n Labor efficiency__ | __@b4a The work was rushed__
```

So favorable is just arithmetic. [ti1] It doesn't mean good. The exam likes these four. [b1] [b1n] A favorable price variance. [b1a] Did somebody buy a lower grade? [b2] [b2n] Fixed overhead came in under budget. [b2a] Or did somebody put off the maintenance? You'll pay for that later. [b3] [b3n] The volume variance is favorable. [b3a] But is Grizzly making more than it can sell? [b4] [b4n] And the crew beat the standard hours. [b4a] Did they rush, and will the bags come back?

## Which ones do you look into? (when)

```screen
# Look into the __@ti1* ones that matter__
cards h=250
- @w1 ![magnifier] Large ;; __@w1b In dollars__ // and in percent
- @w2 ![same-plan-new-year] It keeps // coming back ;; __@w2b Even if it's small__
- @w3 ![power-button] Somebody // can fix it ;; __@w3b Under your control__
--- @resp
# Ask who could __@ti3* have changed it__
buckets h=220
- @n1 ![price-list] The price ;; Usually, __@n1b the buyer__
- @n2 ![worker-and-machine] The quantity ;; Usually, __@n2b the plant__
text @n3 A rush order: the price goes up, but __@n4=yellow the plant ordered late__
--- @test
# Is it __@ti2 worth the cost__?
[left 62]
table One variance | Amount
- @x1 Cost to look into it | __@x1b $500__
- @x2 Saved, if something is wrong | __@x2b $5,000__
- (total) @x3 $500 ÷ $5,000 | ((@x3b 10%))
text @x4 Look into it if the chance of a problem is __@x4b* more than 10%__
[right]
image magnifier 1:1 w=400
```

You can't look into every variance, because that costs money, too. [ti1] So pick the ones that matter. [w1] It's large, [w1b] in dollars and as a percent. [w2] Or it's small, but [w2b] it keeps coming back. [w3] And it's something [w3b] that you can control. [resp] Then find the person who [ti3] could've changed it. [n1] That's usually [n1b] the buyer, for the price, [n2] and [n2b] the plant, for the quantity. But not always. [n3] Say that the plant ordered its nuts late, so the buyer had to pay for a rush. The price went up, and it was [n4] the plant that caused it. [test] Last, ask [ti2] if it's worth it. [x1] Say that it costs [x1b] $500 to look into one. [x2] If something really is wrong, fixing it saves [x2b] $5,000. [x3] $500 over $5,000 is [x3b] 10%. [x4] So look into it if you think there's [x4b] more than a 10% chance of a problem.

## The way to work it (recap)

```screen
# Judge __@ti1 the decision__
recap
- @r1 :blend: Mix | @r1b Each ingredient, against __@r1c* the recipe__
- @r2 :scale: Yield | @r2b Extra pounds × __@r2c* the average price__
- @r3 :plus: Together | @r3b __@r3c* The quantity variance__
- @r4 :link: One decision | @r4b Add up __@r4c* every variance it caused__
- @r5 :search: Favorable | @r5b __@r5c Ask why__
```

Here's the whole thing on one screen. [r1] For the mix, [r1b] compare each ingredient with [r1c] what the recipe says for the same total. [r2] For the yield, [r2b] take the extra pounds, [r2c] at the average price. [r3] Together, [r3b] they're [r3c] the quantity variance. [r4] When one decision moves several variances, [r4b] add up [r4c] all of them, [ti1] and judge the decision. [r5] And when something's favorable, [r5b] [r5c] ask why.

## Where to go next (outro)

[links] So when one variance looks great, look at the ones next to it. [next] In the next video, we'll go over to the sales side. A company sells 20% more than it planned, and makes less money. We'll split that miss into price, mix, and what the market did. [date] Jot down whatever surprised you today.
