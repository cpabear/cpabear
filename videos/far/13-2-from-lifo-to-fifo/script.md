---
number: 13.2
title: From LIFO to FIFO
subtitle: One change, and three years of statements
bear: laptop
voice: Tegan
spoken: shine
strip: Difference | Entry | Old years | Note
links: Accounting Changes and Error Corrections: the chapter, practice questions, and simulations
---

## When a company changes its method (hook)

```screen
# A change __@ti1 from LIFO to FIFO__
[left 50]
image oldest-first 4:3 w=640
[right]
list plain
- @a1 LIFO is last in, first out: // __@a1b the newest costs__ leave first
- @a2 FIFO is first in, first out: // __@a2b the oldest costs__ leave first
- @a3 The old statements __@a3b weren't wrong__
- @a4 They are __@a4b* shown again, on FIFO__
--- @mil
# MillerKnoll __@ti2 made this change__ in 2022
logo herman-miller
[left 40]
image office-chairs 1:1 w=490
[right]
list plain
- @h1 It makes __@h1b Herman Miller__ chairs
- @h2 It moved __@h2b part of its inventory__ to FIFO
- @h3 Retained earnings, a year earlier: // __@h3b* $10.9 million higher__
small MillerKnoll's Form 10-K for fiscal 2022
```

Some companies measure their inventory with LIFO, [a1] last in, first out. That means [a1b] the newest costs go to expense first. And some of them decide to change, [ti1] from LIFO to FIFO, [a2] first in, first out, where [a2b] the oldest go first. That's a change in accounting principle. [a3] The old statements [a3b] weren't wrong. [a4] But they're [a4b] shown again, as if the company had always used FIFO. [mil] [h1] MillerKnoll, the company behind [h1b] Herman Miller chairs, [ti2] did this in 2022, [h2] with [h2b] part of its inventory. [h3] And the retained earnings from a year earlier went up by [h3b] $10.9 million. So where does a number like that come from? [title] In this video, we'll [diff] count the same coffee both ways, and see [split] which year gets which part of the difference. Then comes [entry] the entry, [again] the old statements, shown again, [open] and retained earnings. We'll check [cash] what happens to cash, and [note] write the note. Then we'll look at [lifo] a change to LIFO. And at the end, [mk] MillerKnoll's own table, where every number ties to another.

## Two methods, the same coffee (diff)

```screen
strip 1
# Kodiak Corp. __@ti1 sells coffee beans__
[left 40]
image two-tallies 1:1 w=490
[right]
list plain
- @k1 It has always used __@k1b LIFO__
- @k2 It changes to FIFO on // __@k2b January 1, Year 4__
- @k3 Its report shows __@k3b three years__
- @k4 Tax rate: __@k4b 25%__
--- @both
# FIFO is __@ti2 higher every year__
columns h=420 $ stacked max=440000
- (legend) gray On LIFO
- (legend) green What FIFO adds
- @y1 End of Year 1 | ((@y1a=black 300000)) | ((@y1b 80000))
- @y2 End of Year 2 | ((@y2a=black 310000)) | ((@y2b 120000))
- @y3 End of Year 3 | ((@y3a=black 340000)) | ((@y3b 100000))
--- @who
# Whose income is __@ti3 the $100,000__?
strip done 1 @w1 $100,000
[left 40]
image beans 1:1 w=490
[right]
list plain
- @w1 On January 1, Year 4, inventory // goes up by __@w1b $100,000__
- @w2 It is __@w2b=yellow* not Year 4's income__
- @w3 It built up over __@w3b* the years before__
```

Kodiak [ti1] sells coffee beans, and [k1] it's always used [k1b] LIFO. [k2] On [k2b] January 1 of Year 4, it changes to FIFO. [k3] Its report always shows [k3b] three years, so Year 4's report has Years 2 and 3 in it, too. [k4] And its tax rate is [k4b] 25%. [both] Here's its inventory, counted both ways. [y1] At the end of Year 1, it's [y1a] $300,000 on LIFO, and FIFO adds [y1b] $80,000. [y2] A year later, it's [y2a] $310,000, and FIFO adds [y2b] $120,000. [y3] And at the end of Year 3, it's [y3a] $340,000, and FIFO adds [y3b] $100,000. [ti2] FIFO is higher every year, because LIFO still holds old, low costs from years ago. [who] [w1] So on the day of the change, inventory goes up by [w1b] $100,000. Whose income is [ti3] that? [w2] It's [w2b] not Year 4's. Year 4 is a few minutes old, and it hasn't sold a single bean. [w3] The difference built up over [w3b] the years before. So each of them gets its part.

## Which year gets which part (split)

```screen
strip 1
# A year gets __@ti1* the change in the difference__
svg h=390
<trail y="250" stops="d1 230, d2 790, d3 1350" />
<g text-anchor="middle">
<text x="230" y="170" ring="d1b" data-at="d1">$80,000</text>
<text x="790" y="170" ring="d2b" data-at="d2">$120,000</text>
<text x="1350" y="170" ring="d3b" data-at="d3">$100,000</text>
<text x="230" y="318" class="sm" data-at="d1">End of Year 1</text>
<text x="790" y="318" class="sm" data-at="d2">End of Year 2</text>
<text x="1350" y="318" class="sm" data-at="d3">End of Year 3</text>
<text x="510" y="60" class="sm" data-at="g2">Year 2's part</text>
<text x="1070" y="60" class="sm" data-at="g3">Year 3's part</text>
<text x="510" y="108" data-at="g2" hl="g2b">+$40,000</text>
<text x="1070" y="108" data-at="g3" hl="g3b">-$20,000</text>
</g>
text @d0 The first $80,000 is from __@d0b the years before Year 2__
--- @why
# Why Year 2's cost is __@ti2 $40,000 lower__
table Year 2 | On LIFO | On FIFO | FIFO's effect on cost
- @c1 Beginning inventory | $300,000 | $380,000 | __@c1b $80,000 more__
- @c2 Ending inventory | 310,000 | 430,000 | __@c2b $120,000 less__
- @c3 (total) Cost of goods sold | $600,000 | $560,000 | ((@c3b $40,000 less))
--- @trap
# Year 2 does __@tr1=yellow not get all $120,000__
[left 40]
image worried 1:1 w=450
[right]
stack max=120000 The difference at the end of Year 2
- @tr2 gray 80000 __@tr2b $80,000__ ;; There a year before
- @tr3 green 40000 __@tr3b* $40,000__ ;; Year 2's own
--- @tax
# Then take off __@ti3 tax at 25%__
table What the change does | Before tax | After tax
- @x1 Before Year 2 | __@x1a $80,000__ | ((@x1b $60,000))
- @x2 Year 2 | __@x2a 40,000__ | ((@x2b 30,000))
- @x3 Year 3 | __@x3a (20,000)__ | ((@x3b (15,000)))
- @x4 (total) By January 1, Year 4 | $100,000 | ((@x4b $75,000))
```

Put the three differences in a row. [d1] It starts at [d1b] $80,000. [d2] A year later, it's [d2b] $120,000, [d3] and then [d3b] $100,000. [ti1] Each year gets the change in the difference. [g2] In Year 2, it went up by [g2b] $40,000, and that's Year 2's part. [g3] In Year 3, it went down by [g3b] $20,000. [d0] And the first $80,000 is from [d0b] the years before this report. [why] Why the change? Look at Year 2. [c1] It starts with more expensive coffee, so FIFO puts [c1b] $80,000 more into its cost. [c2] And it ends with more expensive coffee, so [c2b] $120,000 more stays on the shelf. [c3] Together, [ti2] cost of goods sold is [c3b] $40,000 lower. [trap] Here's the mistake that people make. They see the $120,000 at the end of Year 2, and they give [tr1] all of it to Year 2. [tr2] But [tr2b] $80,000 of it was there a year before. [tr3] Only [tr3b] $40,000 is Year 2's own. [tax] Now [ti3] take off the tax. [x1] The years before get [x1a] $80,000, and after tax, that's [x1b] $60,000. [x2] Year 2's [x2a] $40,000 becomes [x2b] $30,000. [x3] Year 3 loses [x3a] $20,000, and after tax, [x3b] $15,000. [x4] Together, that's [x4b] $75,000 after tax.

## One entry, on the first day (entry)

```screen
strip 2
# One entry __@ti1 brings the books up to date__
journal January 1, Year 4
- @e1 Dr __@e1b Inventory__ | 100,000
- @e2 Cr __@e2b Deferred tax liability__ | 25,000
- @e3 Cr __@e3b* Retained earnings__ | 75,000
text @e4 None of it is __@e4b=yellow* Year 4's income__
--- @def
# Why is the tax __@ti3 a liability__?
[left 40]
image tax-return 1:1 w=450
[right]
list plain
- @de1 For tax, the coffee still has // __@de1b its LIFO cost__
- @de2 The extra $100,000 // __@de2b has not been taxed yet__
- @de3 So Kodiak Corp. pays the $25,000 __@de3b* later__
--- @brg
# The $75,000 is __@ti2 our three parts__
strip done 2 @b4 $75,000
bridge h=430 $
- @b1 (start) Before // Year 2 | ((@b1b 60000))
- @b2 Year 2 | ((@b2b +30000))
- @b3 Year 3 | ((@b3b -15000))
- @b4 (total) Retained // earnings | ((@b4b 75000))
```

Now the entry. [e1] Debit [e1b] inventory for $100,000, because the coffee costs that much more on FIFO. [e2] Credit [e2b] a deferred tax liability for the $25,000 of tax. [e3] And credit [e3b] retained earnings for $75,000, because that's where the income of past years goes. [ti1] That one entry fixes the books, [e4] and [e4b] nothing touches Year 4's income. [def] But why is the tax [ti3] a liability? [de1] On that day, the coffee still has [de1b] its lower LIFO cost for tax. [de2] So that extra $100,000 [de2b] hasn't been taxed yet, [de3] and Kodiak pays the tax [de3b] later. [brg] And look at what's inside the $75,000. [ti2] It's our three parts. [b1] [b1b] $60,000 from before Year 2, [b2] plus [b2b] $30,000, [b3] less [b3b] $15,000. [b4] That's [b4b] the whole credit.

## The old statements, shown again (again)

```screen
strip 3
# Year 2 on FIFO: __@ti1 $30,000 more__
statement Kodiak Corp. ;; Income statement, Year 2, on LIFO and on FIFO | As reported | As adjusted
- @s1 Sales | $1,000,000 | $1,000,000
- @s2 Cost of goods sold | __@s2a (600,000)__ | __@s2b (560,000)__
- @s3 Operating expenses | (240,000) | (240,000)
- @s4 (total) Income before taxes | 160,000 | 200,000
- @s5 Income tax expense | __@s5a (40,000)__ | __@s5b (50,000)__
- @s6 (double) Net income | __@s6a $120,000__ | __@s6b* $150,000__
--- @thr
# Year 3 on FIFO: __@ti2 $15,000 less__
statement Kodiak Corp. ;; Income statement, Year 3, on LIFO and on FIFO | As reported | As adjusted
- @u1 Sales | $1,060,000 | $1,060,000
- @u2 Cost of goods sold | __@u2a (620,000)__ | __@u2b (640,000)__
- @u3 Operating expenses | (240,000) | (240,000)
- @u4 (total) Income before taxes | 200,000 | 180,000
- @u5 __@u5+0.2 Income tax expense__ | (50,000) | (45,000)
- @u6 (double) Net income | __@u6a $150,000__ | __@u6b* $135,000__
--- @trd
# Was Year 3 __@ti3 better than Year 2__?
[left 50]
cap On LIFO: __@v1b yes__
columns h=360 $ max=150000
- @v1 gray Year 2 | 120000
- @v1c green Year 3 | ((@v1c+0.4 150000))
[right]
cap On FIFO: __@v2b=yellow no__
columns h=360 $ max=150000
- @v2 gray Year 2 | 150000
- @v2c green Year 3 | ((@v2c+0.4 135000))
--- @alw
# FIFO is __@al1=yellow not always higher__
[left 40]
image roastery 1:1 w=520
[right]
table The difference | Net income on FIFO
- @al2 It grows | __@al2b Higher__
- @al3 It shrinks | __@al3b* Lower__
text @al4 In Year 3, __@al4b coffee got cheaper__
--- @fre
# So the report shows __@ti4 every year on FIFO__
[left 40]
image fresh-pages 1:1 w=490
[right]
list plain
- @z1 Years 2 and 3: __@z1b* as adjusted__
- @z2 Year 4: __@z2b on FIFO__ from its first day
- @z3 Now a reader can __@z3b* compare them__
```

Next, the report shows Years 2 and 3 again. [s1] In Year 2, sales don't change, [s2] but cost of goods sold drops from [s2a] $600,000 to [s2b] $560,000. [s3] Operating expenses stay as they were. [s4] So there's more income before taxes, [s5] and the tax goes up, from [s5a] $40,000 to [s5b] $50,000. [s6] And net income goes from [s6a] $120,000 to [s6b] $150,000. [ti1] That's our $30,000. [thr] [u1] Year 3 goes the other way. [u2] Its cost of goods sold goes up, from [u2a] $620,000 to [u2b] $640,000. [u3] [u4] So there's less income before taxes, [u5] and less tax. [u6] Net income drops from [u6a] $150,000 to [u6b] $135,000. [ti2] That's our $15,000. [trd] So was Kodiak's Year 3 [ti3] better than its Year 2? On LIFO, [v1b] yes. [v1] Net income started at $120,000, and it rose to [v1c] $150,000. On FIFO, [v2b] no. [v2] It started at $150,000, and it fell to [v2c] $135,000. [alw] Maybe you've learned that FIFO gives the higher income. [al1] Not always. [al2] It's [al2b] higher while the difference grows, as it does when prices rise. [al3] When the difference shrinks, it's [al3b] lower. [al4] And in Year 3, [al4b] coffee got cheaper. [fre] That's why one year can't stay on LIFO while the next is on FIFO. You'd see a trend that isn't there. [z1] So Years 2 and 3 are [z1b] adjusted, [z2] Year 4 is [z2b] on FIFO from the first day, [ti4] and every year uses the same method. [z3] Now a reader can [z3b] compare them.

## Retained earnings, from the top (open)

```screen
strip 3
# Where do __@op1 the years before Year 2__ go?
[left 40]
image two-kinds 1:1 w=460
[right]
list plain
- @op2 They are __@op2b not in the report__
- @op3 Their part of the change is __@op3b $60,000__
- @op4 It goes into __@op4b* opening retained earnings__
--- @sre
# The years before are __@ti1 one line at the top__
statement Kodiak Corp. ;; Retained earnings | Year 2 | Year 3
- @o1 January 1, as reported | __@o1b $500,000__ |
- @o2 __@o2b* Change to FIFO, net of tax__ | 60,000 |
- @o3 (total) January 1, as adjusted | __@o3b 560,000__ | @o7 __@o7+0.2 $690,000__
- @o4 Net income, on FIFO | __@o4b 150,000__ | @o8 135,000
- @o5 Dividends | __@o5b (20,000)__ | @o8 (20,000)
- @o6 (double) December 31 | __@o6c $690,000__ | @o9 __@o9b $805,000__
--- @tie
# It ends where __@ti2 the entry__ ends
strip done 3 @q3 $805,000
stack max=805000 Retained earnings, end of Year 3
- @q1 gray 730000 __@q1b $730,000__ ;; On LIFO
- @q2 green 75000 __@q2b* $75,000__ ;; The entry
text @q3 On FIFO, that makes __@q3b* $805,000__
--- @few
# What if the report shows __@ti3 fewer years__?
table The first year shown | The difference, // the day before | After 25% tax
- @f1 Year 2 | $80,000 | ((@f1b=black $60,000))
- @f2 Year 3 | __@f2a $120,000__ | ((@f2b $90,000))
text @f3 The line at the top takes in // __@f3b* every year that is not shown__
```

So where do [op1] the years before Year 2 go? [op2] They're [op2b] not in the report, so there's no income statement to change. [op3] But they have [op3b] $60,000 of the change. [op4] It goes into [op4b] opening retained earnings. [sre] [ti1] It's one line. [o1] Kodiak had started Year 2 with [o1b] $500,000 of retained earnings. [o2] The next line is [o2b] the change to FIFO, net of tax. [o3] So Year 2 starts at [o3b] $560,000. [o4] Add [o4b] $150,000 of net income, on FIFO, [o5] and take off [o5b] $20,000 of dividends. [o6] Year 2 ends at [o6c] $690,000, [o7] and that's where Year 3 starts. [o8] Do the same for Year 3, [o9] and it ends at [o9b] $805,000. [tie] Does that fit [ti2] the entry? [q1] On LIFO, Kodiak had [q1b] $730,000. [q2] The entry adds [q2b] $75,000, [q3] and that's [q3b] $805,000. It ties. [few] Now change one fact. Say that the report [ti3] starts a year later. [f1] With Year 2 in it, the line at the top was [f1b] $60,000. [f2] If it starts with Year 3, go to the day before that. The difference then was [f2a] $120,000, and after tax, that's [f2b] $90,000. [f3] So it always takes in [f3b] every year that isn't shown.

## What happens to cash (cash)

```screen
strip 3
# Did Kodiak Corp. __@ca1 get any money__?
[left 40]
image eli 1:1 w=480
[right]
list plain
- @ca0 Year 2's income: __@ca0b $30,000 more__
- @ca2 It bought __@ca2b the same beans__
- @ca3 It paid __@ca3b the same bills__
- @ca4 The tax __@ca4b is not paid yet__
--- @cfo
# The change __@ti1 moves no cash__
table Year 2, cash from operations | On LIFO | On FIFO
- @m1 Net income | __@m1a $120,000__ | __@m1b $150,000__
- @m2 Increase in deferred taxes | 0 | __@m2b 10,000__
- @m3 Increase in inventory | __@m3a (10,000)__ | __@m3b (50,000)__
- @m4 (total) Cash from operations | ((@m4b=black $110,000)) | ((@m4c $110,000))
```

[ca0] Year 2's income went up by [ca0b] $30,000. So did Kodiak [ca1] get any money? [ca2] It bought [ca2b] the same beans, [ca3] and paid [ca3b] the same bills. [ca4] And the extra tax [ca4b] isn't paid yet. [cfo] So [ti1] no cash moved, and the indirect method shows it. [m1] Net income goes from [m1a] $120,000 to [m1b] $150,000. [m2] The deferred tax is an expense that wasn't paid, so add back [m2b] $10,000. [m3] But inventory grew by [m3a] $10,000 on LIFO, and by [m3b] $50,000 on FIFO. [m4] So it's [m4b] $110,000 on LIFO, [m4c] and $110,000 on FIFO.

## What the note has to say (note)

```screen
strip 4
# What changed, and __@ti1 why it is better__
[left 54]
doc Note 2 ;; Change in accounting principle
- @n1 (hl@n1b) In Year 4, we changed from LIFO to FIFO.
- @n2 FIFO is preferable, because
- @n2+0.1 (hl@n2b) our oldest beans are sold first.
[right]
image oldest-first 4:3 w=560
--- @eff
# The effect on each line, in __@ti2 every year shown__
table FIFO's effect on | __@p5=yellow Year 4__ | Year 3 | Year 2
- @p1 __@p1b Cost of goods sold__ | $(60,000) | $20,000 | $(40,000)
- @p2 __@p2b Income tax expense__ | 15,000 | (5,000) | 10,000
- @p3 (total) __@p3b Net income__ | $45,000 | $(15,000) | $30,000
- @p4 __@p4b Earnings per share__ | $0.45 | $(0.15) | $0.30
small @p6 Kodiak Corp. has 100,000 shares. The note has __@p6b* the balance sheet's lines__, too.
--- @yr4
# Year 4 needs __@ti3 LIFO one last time__
[left 40]
image two-tallies 1:1 w=490
[right]
table Year 4's net income |
- @j1 On FIFO, as reported | ((@j1b=black $210,000))
- @j2 On LIFO, to compare | ((@j2b=black $165,000))
- @j3 (total) For the note | ((@j3b $45,000))
--- @mor
# And __@ti4 three more things__
cards h=230
- @l1 ![report] __@l1b $60,000__ // January 1, Year 2
- @l2 ![calendar] __@l2b* Only once__
- @l3 ![letter] SEC filers: // __@l3b* a letter, too__
```

Last, the note. [n1] It says [n1b] what changed, and [ti1] why the new method is better. A company can't change just because it wants to. [n2] FIFO has to be preferable, and here's Kodiak's reason: [n2b] its oldest beans really are sold first. [eff] Then the note gives the effect on every line that moved, [ti2] for every year in the report. [p1] On the income statement, that's [p1b] cost of goods sold, [p2] [p2b] income tax, [p3] [p3b] net income, [p4] and [p4b] earnings per share, [p6] on 100,000 shares. The lines of [p6b] the balance sheet go in, too. We've worked out two of those years. But look at [p5] Year 4. It's on FIFO already, so why is it there? [yr4] Because the note compares this year, too. So Kodiak has to work out [ti3] LIFO one last time. [j1] On FIFO, Year 4's net income is [j1b] $210,000. [j2] On LIFO, it would've been [j2b] $165,000. [j3] So the note says that the change added [j3b] $45,000. [mor] And there are [ti4] three more things. [l1] The note gives [l1b] the $60,000 at the start of Year 2. [l2] Next year's note [l2b] doesn't have to repeat any of this. [l3] And one is only for companies that file with the SEC: [l3b] a letter from the auditor, which says whether the new method is preferable.

## A change to LIFO is different (lifo)

```screen
strip off
# A change to LIFO usually __@ti1 starts with this year__
[left 40]
image layer-cake 1:1 w=480
[right]
list plain
- @i1 LIFO needs the costs of __@i1b every year__, // back to the beginning
- @i2 Often nobody has them: __@i2b=yellow* impracticable__
- @i3 The inventory on January 1 // becomes __@i3b* the first layer__
```

What about the other direction, from FIFO to LIFO? [i1] LIFO is built from the costs of [i1b] every year, back to the beginning, [i2] and often nobody can work those out. It's [i2b] impracticable. So the change starts on the earliest date that it can. That's usually [ti1] the first day of the year of the change. [i3] The inventory on that day becomes [i3b] the first layer, and the old years stay as they were.

## MillerKnoll's own table (mk)

```screen
strip off
# MillerKnoll's reason is __@ti1 the same as Kodiak Corp.'s__
logo herman-miller
[left 40]
image office-chairs 1:1 w=490
[right]
text @r1 FIFO "more closely resembles
text @r2 __@r2b=line the physical flow of inventory__
text @r3 being used in production"
small MillerKnoll's Form 10-K for fiscal 2022
--- @tw2
# Fiscal 2022, the year of the change, __@z0 both ways__
logo herman-miller
columns h=330 $ max=36
- (legend) gray Net loss for its shareholders, in millions
- @z1 gray On FIFO, as reported | ((@z1b=black 27.1))
- @z2 gray On LIFO, to compare | ((@z2b 35.5))
text @z3 FIFO made the loss __@z3b* $8.4 million smaller__
small MillerKnoll's Form 10-K for fiscal 2022
--- @inc
# Fiscal 2021: __@ti2 lower cost, higher tax__
logo herman-miller
table In millions | As reported | Change | As adjusted
- @t1 Cost of sales | $1,515.9 | __@t1b (1.9)__ | $1,514.0
- @t2 Income taxes | 47.9 | __@t2b 0.4__ | 48.3
- @t3 (total) __@t3b* Net earnings__ | $178.8 | ((@t3c 1.5)) | $180.3
small MillerKnoll's Form 10-K for fiscal 2022. Some lines are left out.
--- @bal
# The end of that year: inventory, tax, and equity
logo herman-miller
table In millions | As reported | __@ti3 Change__ | As adjusted
- @g1 Inventories | $213.6 | __@g1b 15.0__ | $228.6
- @g2 Other liabilities | 128.2 | __@g2b 4.1__ | 132.3
- @g3 __@g3b* Retained earnings__ | 808.4 | ((@g3c 10.9)) | 819.3
small May 29, 2021. MillerKnoll's Form 10-K for fiscal 2022.
--- @sum
# The $10.9 million, __@ti4 year by year__
logo herman-miller
bridge h=400 $
- @y1 (start) Before // fiscal 2020 | ((@y1b 9.0))
- @y2 Fiscal // 2020 | ((@y2b +0.4))
- @y3 Fiscal // 2021 | ((@y3b +1.5))
- @y4 (total) May 29, // 2021 | ((@y4b 10.9))
small In millions. MillerKnoll's Form 10-K for fiscal 2022.
```

Now you can read a real one. [r1] MillerKnoll wrote that FIFO, quote, "more closely resembles [r2] [r2b] the physical flow of inventory [r3] being used in production." [ti1] That's Kodiak's reason, too. [tw2] Its note, too, shows the year of the change [z0] both ways. [z1] MillerKnoll lost [z1b] $27.1 million. [z2] On LIFO, it would've lost [z2b] $35.5 million. [z3] So in that one year, the change was worth [z3b] $8.4 million. [inc] Now go back a year, to fiscal 2021. [t1] Cost of sales went down by [t1b] $1.9 million, [t2] and taxes went up by [t2b] $0.4 million, [ti2] because there was more income to tax. [t3] So [t3b] net earnings went up by [t3c] $1.5 million. [bal] Now follow [ti3] the change at the end of that year. [g1] Inventories were up by [g1b] $15 million. [g2] Other liabilities were up by [g2b] $4.1 million, and that's the tax. [g3] What's left is [g3b] retained earnings, up by [g3c] $10.9 million. [sum] There's the number we started with. And it has [ti4] its own parts, just like Kodiak's. [y1] [y1b] $9 million came from the years before the report, [y2] [y2b] $0.4 million from fiscal 2020, [y3] and [y3b] $1.5 million from fiscal 2021. [y4] That makes [y4b] $10.9 million.

## The whole thing on one screen (recap)

```screen
strip off
# From LIFO to FIFO
recap
- @r1 :arrow-left-right: Each year's part | __@r1b* The change in the difference__
- @r2 :landmark: The years before | __@r2b* Opening retained earnings__, net of tax
- @r3 :notebook-pen: The entry | __@r3b* Inventory, deferred tax, retained earnings__
- @r4 :files: The old years | __@r4b* Shown again__, as adjusted
- @r5 :banknote: Cash | __@r5b=yellow* It does not move__
- @r6 :message-square-text: The note | __@r6b* Why, how much__, and this year on LIFO, too
```

Here's the whole thing. [r1] Each year gets [r1b] the change in the difference. [r2] The years before the report go into [r2b] opening retained earnings, net of tax. [r3] The entry has three lines: [r3b] inventory, deferred tax, and retained earnings. [r4] The old years are [r4b] shown again on the new method. [r5] Cash [r5b] doesn't move. [r6] And the note says [r6b] why, and how much, with this year on LIFO one last time.

## Where to go next (outro)

[links] So the old statements weren't wrong. They're shown again so that every year is counted the same way. [next] In the next video, the old statements were wrong, and we'll correct a mistake across two years of income and equity. [date] Ready when you are.
