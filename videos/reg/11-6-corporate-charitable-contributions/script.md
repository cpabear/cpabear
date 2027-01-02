---
number: 11.6
title: A corporation's gifts: // the floor and the cap
subtitle: Only the part in between comes off this year
bear: birthday-cake
voice: Wren
spoken: shine
---

## Two lines that a gift has to meet (hook)

```screen
# The law draws __@ti1 two lines__ on a corporation's gifts
[left 40]
image toy-ward 1:1 w=500
[right]
big A corporation can __@h0 deduct a gift__ to charity
list plain
- @h1 The first __@h1b* 1% of its income__: // __@h1c=yellow no deduction__
- @h2 Between 1% and __@h2b* 10%__: // __@h2c deducted this year__
- @h3 Above that: __@h3b not this year__
text @h4 The 1% line __@h4b starts in 2026__
--- @tg
# Target says that it __@ti2 gives 5%__
logo target
svg h=250
<bar x="0" y="76" width="112" class="gray" /><bar x="138" y="76" width="1074" class="green" /><bar x="1238" y="76" width="242" class="gray" />
<path d="M125 54V150" fill="none" stroke="var(--text)" stroke-width="4" stroke-dasharray="14 10" /><path d="M1225 54V150" fill="none" stroke="var(--text)" stroke-width="4" stroke-dasharray="14 10" />
<text x="125" y="36" text-anchor="middle">1%</text><text x="1225" y="36" text-anchor="middle">10%</text>
<g data-at="t1"><text x="614" y="222" text-anchor="middle" hl="t2">5% of its profits</text></g><pointer from="614 176" to="614 140" class="green" data-at="t1+0.4" bend="0" />
text @t3 The 5% is __@t3b Target's own count__, products included
small Target's website: "Since 1946, we have given 5% of our profits to communities..."
--- @sv
# Most big companies __@ti3 give much less__
columns h=330 max=1.1
- @s1 gray The company in the middle, 2025 | ((@s1b=black 0.39%))
- @s2 green The new floor, from 2026 | ((@s2b 1%))
text @s3 A rough comparison: __@s3b profit on the books__, not taxable income
small CECP, Giving in Numbers, 2026 Edition: 152 large companies
--- @ff
# About __@ti4 4 in 5__ would deduct nothing
svg h=330
<many picture="office" count="5" across="5" x="60" y="10" size="230" step="290" gone="4" data-at="f1" />
text @f2 "...would receive __@f2b=line no deduction at 2025 levels__"
small CECP, Giving in Numbers, 2026 Edition
```

When a corporation gives to charity, it can [h0] deduct the gift. But only part of it may count, because the tax law draws [ti1] two lines on the corporation's income. [h1] The first [h1b] 1% of its income is a floor. What it gives under that line [h1c] isn't deductible. [h2] What it gives between 1% and [h2b] 10% [h2c] comes off this year. [h3] And anything above that [h3b] doesn't. [h4] The 1% line is new. It [h4b] starts in 2026. [tg] How much do big companies give? Target says that it has [ti2] given 5% of [t1] its profits to communities since 1946. [t3] That's [t3b] its own count, with products included. [t2] But 5% would sit between the two lines. [sv] Most big companies [ti3] give much less. One survey asked 152 large companies about their giving in 2025. [s1] For the company in the middle, the gifts that it could deduct came to an estimated [s1b] 0.39% of its profit. [s2] The new floor is at [s2b] 1%. [s3] That's a rough comparison, because the survey uses [s3b] profit on the books. [ff] But at that level, [f1] the survey says that roughly [ti4] four in five of them [f2] would get [f2b] no deduction at all. Everything they gave would be under the floor. [title] In this video, we'll [base] find the right income, and [lines] draw the two lines on it. Then we'll see [small] some gifts that stay under the cap, [over] and one that goes over it. After that come [property] gifts that aren't cash, [soup] a better deal for some of them, and [when] a promise that's paid next year.

## Which income? (base)

```screen
# __@ti1 Koala Inc.__ makes soup
[left 40]
image soup-pot 1:1 w=520
[right]
big @k1 It wants to help // __@k1b a children's hospital__
list plain
- @k2 The year is __@k2b 2026__
- @k3 1% and 10% __@k3b* of what__?
--- @tb
# Start with __@ti2 its income before the gift__
table Koala Inc., 2026 | Amount
- @t1 Gross profit from soup | ((@t1b=black $950,000))
- @t2 Operating expenses | ((@t2b=black (400,000)))
- @t3 Dividends that it received | ((@t3b=black 50,000))
- (total) @t4 __@t4c* Modified taxable income__ | ((@t4b $600,000))
--- @nt
# __@ti3=yellow Three things__ do not come off yet
cards h=230
- @n1 ![check] __@n1b The gift itself__
- @n2 ![shares] __@n2b The deduction // for dividends__
- @n3 ![hourglass] __@n3b A loss carried // back__
--- @cf
# A loss carried __@ti4* forward__ comes off first
table Koala Inc. | No old loss | With an old loss
- @c1 Income | $600,000 | $600,000
- @c2 A loss from an earlier year | 0 | ((@c2b (100,000)))
- (total) @c3 The two lines use | $600,000 | ((@c3b $500,000))
text @c4 Dividends that Koala Inc. __@c4b=yellow pays__ are never a deduction
```

Meet [ti1] Koala. It makes soup, [k1] and it wants to help [k1b] a children's hospital [k2] in [k2b] 2026. [k3] Both lines are a percentage. But a percentage [k3b] of what? [tb] Start with [ti2] its income before the gift. [t1] Koala made [t1b] $950,000 of gross profit from its soup. [t2] It had [t2b] $400,000 of expenses, [t3] and it received [t3b] $50,000 of dividends. [t4] That's [t4b] $600,000, and it's called [t4c] modified taxable income. [nt] Now be careful, because [ti3] three things don't come off yet. [n1] The first is [n1b] the gift itself. [n2] The second is [n2b] the deduction for dividends, which is the topic of the next video. [n3] And the third is [n3b] a loss that's carried back from a later year. [cf] A loss that's carried [ti4] forward is different. That one does come off first. [c1] [c2] If Koala had an old loss of [c2b] $100,000, [c3] both lines would be measured on [c3b] $500,000. [c4] And if a question tells you about dividends that the corporation [c4b] pays, leave those alone. They're never a deduction.

## The floor and the cap (lines)

```screen
# Both lines are __@ti1 near the start__
svg h=330
<g data-at="wh" data-fx="sweep"><bar x="0" y="76" width="1500" class="gray" /></g><g data-at="wh+0.4"><text x="1500" y="36" text-anchor="end" ring="w1=black">$600,000</text><text class="ax" x="1500" y="196" text-anchor="end">Koala Inc.'s income</text></g>
<g data-at="w2"><path d="M12 58V150" fill="none" stroke="var(--text)" stroke-width="4" stroke-dasharray="14 10" /><text x="0" y="316" font-weight="500" hl="w2b">Floor: $6,000</text></g><pointer from="60 270" to="17 164" class="dark" data-at="w2+0.3" bend="0.2" />
<g data-at="w3"><path d="M156 58V150" fill="none" stroke="var(--text)" stroke-width="4" stroke-dasharray="14 10" /><text x="420" y="316" font-weight="500" hl="w3b">Cap: $60,000</text></g><pointer from="470 270" to="169 158" class="dark" data-at="w3+0.3" bend="0.24" />
--- @zm
# Look closer, at __@ti2 the first $80,000__
svg h=300
<g data-at="z1" data-fx="fade"><bar x="0" y="86" width="91" class="hatch" /></g><g data-at="z2" data-fx="sweep"><bar x="119" y="86" width="917" class="green" /></g><g data-at="z3" data-fx="sweep"><bar x="1064" y="86" width="336" class="gray" /></g>
<g><path d="M105 56V172" fill="none" stroke="var(--text)" stroke-width="4" stroke-dasharray="14 10" /><text x="0" y="36" font-weight="500">Floor: $6,000</text></g>
<g><path d="M1050 56V172" fill="none" stroke="var(--text)" stroke-width="4" stroke-dasharray="14 10" /><text x="1050" y="36" text-anchor="middle" font-weight="500">Cap: $60,000</text></g>
<g data-at="z1"><text x="0" y="220" hl="z1b=yellow">Not deducted</text></g>
<g data-at="z2"><text x="577" y="220" text-anchor="middle" hl="z2b">Deducted this year</text></g>
<g data-at="z3"><text x="1064" y="220" hl="z3b">Not this year</text></g>
--- @mx
# What is __@ti3 the most__ that Koala Inc. can deduct?
table Of $600,000 | Share | Amount
- @m1 Up to the cap | 10% | ((@m1b=black $60,000))
- @m2 Less the part under the floor | 1% | ((@m2b=black (6,000)))
- (total) @m3 __@m3+0.1=arrow The most in one year__ | @m3! __@m4* 9%__ | @m3! ((@m3b $54,000))
--- @jc
# Is it 9%, or 10%?
buckets h=210
- @j1 ![government] At most __@j1b* 9%__
  - @j1 The staff of the __@j1c Joint Committee // on Taxation__, in Congress
  - @j2 And __@j2b this book__
- @j3 ![law-books] Up to __@j3b 10%__
  - @j3 Some practitioners, once gifts // __@j3c reach 11%__
text @j4 The staff says that the law may need __@j4b a correction__
```

[wh] Here's all of Koala's income, [w1] $600,000, as one bar. [w2] The floor is 1% of it, [w2b] $6,000. [w3] The cap is 10%, [w3b] $60,000. So both lines are [ti1] near the start. [zm] Let's look closer, at only [ti2] the first $80,000. [z1] What Koala gives under the floor [z1b] isn't deductible. [z2] What it gives between the two lines [z2b] comes off this year. [z3] And what goes over the cap [z3b] doesn't come off this year. [mx] So what's [ti3] the most that it can deduct? [m1] It isn't the whole [m1b] $60,000. [m2] The first [m2b] $6,000 doesn't count this year. [m3] That leaves [m3b] $54,000, and that's [m4] 9% of its income, not 10%. [jc] You may read about this somewhere else, and see 10%. [j1] The [j1b] 9% is how [j1c] the staff of the Joint Committee on Taxation explains the new rule, [j2] and it's the reading that [j2b] we follow. [j4] But the staff also said that the law may need [j4b] a correction to say so clearly. [j3] And some practitioners read it to allow up to [j3b] 10%, once the gifts [j3c] reach 11%.

## Gifts that stay under the cap (small)

```screen
# A gift of $5,000 __@ti1=yellow never reaches the floor__
svg h=420
<g><path d="M105 56V344" fill="none" stroke="var(--text)" stroke-width="4" stroke-dasharray="14 10" /><text x="0" y="36" font-weight="500">Floor: $6,000</text></g>
<g><path d="M1050 56V344" fill="none" stroke="var(--text)" stroke-width="4" stroke-dasharray="14 10" /><text x="1050" y="36" text-anchor="middle" font-weight="500">Cap: $60,000</text></g>
<bar x="0" y="76" width="91" class="gray" /><bar x="119" y="76" width="917" class="gray" /><bar x="1064" y="76" width="336" class="gray" /><text class="ax" x="126" y="198">Its income: the first $80,000 of $600,000</text>
<g data-at="a1" data-fx="fade"><bar x="0" y="250" width="87" class="hatch" /></g><g data-at="a1"><text x="126" y="302" ring="a1b=black">$5,000</text></g>
text @a3 Koala Inc. deducts __@a3b=yellow nothing__
--- @fo
# A gift of $40,000 lands __@ti2 between the lines__
svg h=420
<g><path d="M105 56V344" fill="none" stroke="var(--text)" stroke-width="4" stroke-dasharray="14 10" /><text x="0" y="36" font-weight="500">Floor: $6,000</text></g>
<g><path d="M1050 56V344" fill="none" stroke="var(--text)" stroke-width="4" stroke-dasharray="14 10" /><text x="1050" y="36" text-anchor="middle" font-weight="500">Cap: $60,000</text></g>
<bar x="0" y="76" width="91" class="gray" /><bar x="119" y="76" width="917" class="gray" /><bar x="1064" y="76" width="336" class="gray" /><text class="ax" x="126" y="198">Its income: the first $80,000 of $600,000</text>
<g data-at="b1"><text x="736" y="302" ring="b1b=black">$40,000</text></g>
<g data-at="b1" data-fx="fade"><bar x="0" y="250" width="91" class="hatch" /></g><g data-at="b1" data-fx="sweep"><bar x="119" y="250" width="581" class="green" /></g>
<g data-at="b2"><text x="0" y="400" hl="b2b=yellow">$6,000</text></g><g data-at="b3"><text x="410" y="400" text-anchor="middle" hl="b3b">$34,000</text></g>
eq @b4 $40,000 - $6,000 | @b5 = ((@b5b $34,000)) deducted
--- @lo
# What happens to __@ti3=yellow the $6,000__?
[left 38]
image tax-return 1:1 w=460
[right]
big @l1! "the amount disallowed because of the // 1% limitation is __@l1b=line permanently lost__"
list plain
- @l2! On the books, __@l2b an expense__
- @l3! On the return, __@l3b=yellow never a deduction__
- @l4! So it is __@l4b* a permanent difference__
small IRS, draft instructions for Form 1120 (2026), December 17, 2026
```

Now let some gifts land on it. [a1] Say that Koala gives [a1b] $5,000. The whole gift is [ti1] under the floor. [a3] So it deducts [a3b] nothing. [fo] Next, make it [b1] [b1b] $40,000. That one lands [ti2] between the lines. [b2] The first [b2b] $6,000 is under the floor. [b3] The rest, [b3b] $34,000, is above it, and below the cap. [b4] So take $6,000 off the gift, [b5] and Koala deducts [b5b] $34,000. [lo] But what happens to [ti3] the $6,000? Does it wait for next year? [l1] Here's how the IRS puts it, in the draft of its instructions for 2026. The amount is, quote, [l1b] "permanently lost." [l2] The books counted it as [l2b] an expense. [l3] The return [l3b] never will. [l4] So it's [l4b] a permanent difference.

## A gift that goes over the cap (over)

```screen
# A gift of $75,000 __@ti1 goes over the cap__
svg h=456
<g><path d="M105 56V344" fill="none" stroke="var(--text)" stroke-width="4" stroke-dasharray="14 10" /><text x="0" y="36" font-weight="500">Floor: $6,000</text></g>
<g><path d="M1050 56V344" fill="none" stroke="var(--text)" stroke-width="4" stroke-dasharray="14 10" /><text x="1050" y="36" text-anchor="middle" font-weight="500">Cap: $60,000</text></g>
<bar x="0" y="76" width="91" class="gray" /><bar x="119" y="76" width="917" class="gray" /><bar x="1064" y="76" width="336" class="gray" /><text class="ax" x="126" y="198">Its income: the first $80,000 of $600,000</text>
<g data-at="p1"><text x="1340" y="302" ring="p1b=black">$75,000</text></g>
<g data-at="p1" data-fx="fade"><bar x="0" y="250" width="91" class="hatch" /></g><g data-at="p1" data-fx="sweep"><bar x="119" y="250" width="917" class="green" /></g><g data-at="p1+0.4" data-fx="sweep"><bar x="1064" y="250" width="248" class="gray" /></g>
<g data-at="p2"><text x="577" y="396" text-anchor="middle" hl="p2b">$54,000</text><text class="ax" x="577" y="444" text-anchor="middle">Deducted</text></g>
<g data-at="p3"><text x="1188" y="396" text-anchor="middle" hl="p3b">$15,000</text><text class="ax" x="1188" y="444" text-anchor="middle">Carried forward</text></g>
--- @wg
# Over the cap, __@ti2* the $6,000 comes along__
[left 40]
image two-wagons 3:2 w=600
[right]
table Koala Inc. carries forward |
- @g1 Over the cap | ((@g1b=black $15,000))
- @g2 Under the floor | ((@g2b 6,000))
- (total) @g3 In all | ((@g3b $21,000))
--- @cm
# One income, and __@ti3 three gifts__
svg h=560
<text x="308" y="36" text-anchor="middle" font-weight="500">Floor</text><text x="1010" y="36" text-anchor="middle" font-weight="500">Cap</text><path d="M308 56V540" fill="none" stroke="var(--text)" stroke-width="4" stroke-dasharray="14 10" /><path d="M1010 56V540" fill="none" stroke="var(--text)" stroke-width="4" stroke-dasharray="14 10" />
<g data-at="q1"><text x="0" y="152">$5,000</text></g><bar x="230" y="110" width="65" class="hatch" /><g data-at="q1"><text x="1250" y="152" hl="q1b=yellow">$5,000 lost</text></g>
<g data-at="q2"><text x="0" y="312">$40,000</text></g><bar x="230" y="270" width="66" class="hatch" /><bar x="320" y="270" width="430" class="green" /><g data-at="q2"><text x="1250" y="312" hl="q2b=yellow">$6,000 lost</text></g>
<g data-at="q3"><text x="0" y="472">$75,000</text></g><bar x="230" y="430" width="66" class="gray" /><bar x="320" y="430" width="678" class="green" /><bar x="1022" y="430" width="183" class="gray" /><g data-at="q3"><text x="1250" y="472" hl="q3b">Nothing lost</text></g>
--- @ex
# What if it gives __@ti4 exactly $60,000__?
table Koala Inc. gives | Deducts | Carries forward | Loses
- @x1 $60,000 | ((@x1b=black $54,000)) | 0 | __@x1c=yellow $6,000__
- @x2 $75,000 | 54,000 | ((@x2b $21,000)) | 0
text @x3 The gift has to go __@x3b* over__ the cap, not only reach it
--- @yr
# The $21,000 has __@ti5* five years__
timeline pad=0 0..6 h=400
- @y0 year gray 0..1 2026
- @y1 year gray 1..2 2027
- @y1+0.2 year gray 2..3 2028
- @y1+0.4 year gray 3..4 2029
- @y1+0.6 year gray 4..5 2030
- @y1+0.8 year gray 5..6 2031
- @y0 0.5 w=230 __@y0b The gift__
- @y1 span green 1..6 __@y1b Used in a year with room for it__
text @y2 A gift is __@y2b=yellow* never carried back__
--- @zr
# What if Koala Inc. __@ti6 has no income__?
[left 38]
image trend 1:1 w=460
[right]
list plain
- @z1 10% of nothing __@z1b is nothing__
- @z2 So it deducts __@z2b=yellow nothing this year__
- @z3 And the gift __@z3b* carries forward__
text @z4 A gift cannot __@z4b create a loss__
```

Now a bigger one. [p1] Koala gives [p1b] $75,000, and this gift [ti1] goes over the cap. [p2] It deducts everything between the two lines, and that's the full [p2b] $54,000. [p3] The other [p3b] $15,000 is over the cap. It isn't lost. It carries forward to later years. [wg] And here's the surprise. When a gift goes over the cap, [ti2] the part under the floor comes along. [g1] So Koala carries forward the [g1b] $15,000, [g2] and the [g2b] $6,000 with it. [g3] That's [g3b] $21,000. [cm] Look at [ti3] the three gifts together. [q1] The first one was [q1b] all lost. [q2] The second one [q2b] lost $6,000. [q3] And the biggest one [q3b] loses nothing. [ex] Now change one fact. Say that Koala gives [ti4] exactly $60,000. [x1] It still deducts [x1b] $54,000. But the gift only reached the cap, so the $6,000 [x1c] is lost. [x2] At $75,000, it was saved, as part of the [x2b] $21,000. [x3] The gift has to go [x3b] over the cap. [yr] Koala then has [ti5] five years. [y0] The gift [y0b] was in 2026, [y1] so it can use the $21,000 [y1b] from 2027 through 2031. [y2] And a gift is [y2b] never carried back. [zr] What if Koala [ti6] had no income at all? [z1] 10% of nothing [z1b] is nothing. [z2] So it deducts [z2b] nothing this year, [z3] and the gift [z3b] carries forward. [z4] A gift can't [z4b] create a loss.

## When the gift is not cash (property)

```screen
# When the gift is not cash, __@ti5 add a step__
[left 38]
image shares-instead-of-cash 1:1 w=480
[right]
list numbers
- @g1 How much does the gift __@g1b* count for__?
- @g2 Then the floor and the cap, __@g2b* as before__
--- @sa
# What would __@ti1* a sale__ have brought?
buckets h=200
- @s1 ![shop] Ordinary income, or // a short-term gain
  - @s1 __@s1b Its soup__, or stock held // __@s1c for a year or less__
  - @s2 Counts at __@s2b* its basis__, // or its value if that is lower
- @s3 ![share-price] A long-term gain
  - @s3 Stock held __@s3b for over a year__
  - @s4 Counts at __@s4b* its full value__
--- @ex2
# Two gifts count __@ti2=yellow only at basis__
buckets h=230
- @e1 ![painting-sale] A painting // from its lobby
  - @e1 If the hospital __@e1b sells it__
  - @e2 That is __@e2b an unrelated use__
- @e3 ![family] To a private foundation
  - @e3 One that is __@e3b nonoperating__
  - @e4 Unless the gift is stock that // __@e4b trades publicly__
--- @pt
# So what do __@ti3 three gifts__ count for?
table Koala Inc. gives | Basis | Value | Counts for
- @r1 Soup | $8,000 | $14,000 | ((@r1b $8,000))
- @r2 Stock, held for three years | 10,000 | 25,000 | ((@r2b 25,000))
- @r3 A painting that is sold | 5,000 | 30,000 | ((@r3b 5,000))
text @r4 Then use __@r4b the floor and the cap__
--- @ad
# Several gifts, but __@ti4* only one floor__
stack max=60000 What Koala Inc. gives in a year
- @ad1 gray 8000 $8,000 ;; Soup
- @ad2 gray 25000 $25,000 ;; Stock
- @ad3 gray 12000 $12,000 ;; Cash
eq @ad4 $45,000 - $6,000 | @ad5 = ((@ad5b $39,000)) deducted
```

So far, Koala gave cash. When it gives property, [ti5] there's a step before the two lines. [g1] First, ask how much the gift [g1b] counts for. [g2] Then draw the floor and the cap, [g2b] the same way as before. [sa] To find what it counts for, ask [ti1] what a sale would have brought. [s1] If Koala sold [s1b] its soup, it would have ordinary income. Stock that it's held [s1c] for a year or less would bring a short-term gain. [s2] So both count at [s2b] their basis, or their value, if that's lower. [s3] Stock that it's held [s3b] for over a year would bring a long-term gain. [s4] That counts at [s4b] its full value, and Koala pays no tax on the growth. [ex2] But two gifts like that count [ti2] only at basis. [e1] One is an object, such as a painting, if the hospital [e1b] just sells it. [e2] That has nothing to do with its work, so it's [e2b] an unrelated use. [e3] The other is a gift to a private foundation, one that's [e3b] nonoperating, so it mostly gives money to others. [e4] There, only stock that [e4b] trades publicly still gets its full value. [pt] So take [ti3] three gifts. [r1] The soup counts for its basis, [r1b] $8,000. [r2] Koala held the stock for three years, so it counts for its full value, [r2b] $25,000. [r3] And the hospital sells the painting, so that one counts for its basis, [r3b] $5,000. [r4] Then you go on to [r4b] the floor and the cap. [ad] And you do that once, for the whole year. Say that Koala gives [ad1] the soup, [ad2] the stock, [ad3] and $12,000 of cash. Add them up first. [ad4] That's $45,000, and there's [ti4] only one floor. [ad5] So it deducts [ad5b] $39,000.

## A better deal for some soup (soup)

```screen
# Soup can __@ti1 count for more__ than its basis
[left 40]
image soup-table 1:1 w=520
[right]
list plain
- @o1 From __@o1b* a C corporation__
- @o2 To __@o2b* a public charity__
- @o3 Only to care for __@o3b* the ill, // the needy, or infants__
- @o4 And the charity says so __@o4b* in writing__
--- @u0
# It counts for basis, plus __@ti2* half of the growth__
stack max=15000 Soup for a shelter, worth $14,000
- @u1 green 8000 __@u1b $8,000__ ;; Basis
- @u2 green 3000 __@u2b $3,000__ ;; Half of $6,000
- @u3 (hatch) 3000 $3,000 ;; Not counted
eq @u4 $8,000 + $3,000 | @u4b = ((@u4c $11,000))
--- @v0
# It stops at __@ti3=yellow* twice the basis__
stack max=30000 Soup worth __@v0b $30,000__
- @v1 green 8000 $8,000 ;; Basis
- @v2 green 8000 $8,000 ;; Growth that counts
- @v3 (hatch) 14000 $14,000 ;; Not counted
- (mark) @v4 16000 Twice the basis
table What the gift counts for |
- @v5 Basis, plus half of the growth | ((@v5b=black $19,000))
- @v6 __@v6+0.1=arrow Twice the basis__ | ((@v6b $16,000))
--- @mu
# And if __@ti4 a museum__ sells it?
[left 40]
image museum-cafe 1:1 w=520
[right]
list plain
- @mu1 The museum is __@mu1b a public charity__
- @mu2 But this soup is not for // __@mu2b=yellow the ill or the needy__
- @mu3 So the soup counts for __@mu3b* $8,000__
```

Some soup gets a better deal. [ti1] It can count for more than its basis, if four things are true. [o1] It comes from [o1b] a C corporation. [o2] It goes to [o2b] a public charity. [o3] The charity uses it only to care for [o3b] the ill, the needy, or infants. [o4] And it says so [o4b] in writing. [u0] Say that all four are true, and Koala gives soup to a shelter. [u1] The basis is [u1b] $8,000, and it's worth $14,000. The growth is $6,000, and Koala counts [ti2] half of that, [u2] which is [u2b] $3,000. [u3] The other half doesn't count. [u4] [u4b] So the gift counts for [u4c] $11,000. [v0] But what if the same soup were worth [v0b] $30,000? [v5] The basis, [v1] plus half of the growth, would be [v5b] $19,000. [v6] [v4] And here's the ceiling. It's [ti3] twice the basis, [v2] so it stops at [v6b] $16,000. [v3] The rest doesn't count. [mu] And what if it goes to [ti4] a museum, which sells it in its cafe? [mu1] The museum is [mu1b] a public charity, too. [mu2] But this soup isn't for [mu2b] the ill or the needy. [mu3] So it's back to the basis, [mu3b] $8,000.

## A promise in December (when)

```screen
# The board __@ti1 promises a gift__ in December
[left 40]
image board 1:1 w=520
[right]
list plain
- @d1 The vote is on __@d1b December 10__
- @d2 Koala Inc. __@d2b=yellow has not paid__ by year-end
- @d3 Which year gets the deduction?
--- @tl
# It can still __@ti2* count for 2026__
timeline pad=0 0..10 h=430
- @tl year gray 0..4 2026
- @tl year gray 4..10 2027
- @e1 3.1 w=300 __@e1b December 10__ ;; The board votes
- @e2 7.5 w=380 __@e2b* April 15__ ;; The 15th day of the 4th month: the last day to pay
- @e3 9 ^ w=300 __@e3b=yellow In May__ ;; A gift of 2027
- @e2+0.5 span green 3.1..7.5 A gift of 2026
text @e4 For a corporation on __@e4b* the accrual method__
```

Last, the date. [d1] On [d1b] December 10, Koala's board [ti1] promises a gift. [d2] The year ends, and Koala [d2b] hasn't paid. [d3] Can it take the deduction for 2026? [tl] It can, [e4] because it uses [e4b] the accrual method. [e1] The board voted on [e1b] December 10, [e2] and Koala has until the 15th day of the fourth month after year-end. That's [e2b] April 15. If it pays by then, the gift can [ti2] count for 2026. [e3] If it pays [e3b] in May, it's a gift of 2027.

## Six steps for a gift (recap)

```screen
# Two lines, and __@ti1 one question__
recap
- @r1 :gift: What does it count for? | @r1b Cash, __@r1c* value, or basis__
- @r2 :calculator: Which income? | @r2b __@r2c* Before the gift__, and the // deduction for dividends
- @r3 :arrow-down-to-line: Under 1% | @r3b __@r3c=yellow* No deduction__
- @r4 :check: Between 1% and 10% | @r4b Deducted __@r4c* this year__
- @r5 :calendar-range: Over 10% | @r5b Forward for __@r5c* five years__
- @r6 :link: The 1%, if the gift went over | @r6b __@r6c* Goes along__
```

Here are the steps. [r1] First, work out what the gift counts for. [r1b] It's the cash, or the property's [r1c] value, or only its basis. [r2] Find the right income, [r2b] [r2c] before the gift comes off, and before the deduction for dividends. [r3] What's under 1% [r3b] gets [r3c] no deduction. [r4] What's between the lines [r4b] comes off [r4c] this year. [r5] What's over 10% [r5b] goes forward for [r5c] five years. [r6] And then ask [ti1] one question. Did the gift go over the cap? If it did, the 1% [r6b] [r6c] goes along.

## Where to go next (outro)

[links] So draw the two lines, and look at where the gift ends. [next] In the next video, one corporation gets a dividend from another, and we'll see the deduction that keeps the same profit from being taxed again and again.
