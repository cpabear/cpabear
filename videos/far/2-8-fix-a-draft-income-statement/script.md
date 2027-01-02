---
number: 2.8
title: Find what is wrong // with a draft income statement
subtitle: Eight mistakes that almost cancel out
bear: idea
voice: Wren
spoken: shine
strip: Which line? | Which statement? | Which year?
links: Income Statement: the chapter, practice questions, and a simulation
---

## A net income that is almost right (hook)

```screen
# Black Bear Inc. __@ti1 makes tents__
[left 40]
image sewing-tent 1:1 w=480
[right]
list plain
- @two It had __@two+0.4 ski shops__, too, and sold them in October
- @dr Net income in its draft: __@n1=yellow $68,000__
- @rt The right net income: __@n2 $66,000__
--- @eight
# Almost right is not __@ti3 right__
[left 40]
image seesaw 1:1 w=480
[right]
big The draft has __@eight+0.6=yellow eight mistakes__
list plain
- @cx Some make net income __@cx+0.4 too high__
- @cy Others make it __@cy+0.4 too low__
- @cz Together, they __@cz+0.4* almost cancel out__
--- @up
# The lines above it are __@ti2 much further off__
columns h=400 max=156000 $
- (legend) gray The draft
- (legend) green The right amount
- @o1 Operating income | ((@o1+0.4=black 156000)) | ((@o2 131000))
- @c1 Income from // continuing operations | ((@c1+0.8=black 126000)) | ((@c2 87000))
- @up Net income | 68000 | 66000
```

Black Bear [ti1] makes tents. It had [two] some ski shops, too, but it sold them in October. [dr] Now its accountant has drafted the income statement for the year, and net income comes to [n1] $68,000. [rt] The right answer is [n2] $66,000. That's close, but it's luck. [eight] There are eight mistakes in this draft. [cx] Some of them make net income too high, [cy] and others make it too low, [cz] so they almost cancel out. [ti3] You won't catch them by looking at the bottom line. [up] Look at the lines above it. [o1] Operating income says $156,000, and it should be [o2] $131,000. [c1] Income from continuing operations says $126,000, and it should be [c2] $87,000. [ti2] Those are the lines people use to guess how next year will go. [title] In this video, we'll read [draft] the draft, and then ask three questions about it. Which line does each item go on? That covers [line] two ordinary costs, [storm] a storm, [shops] and the shops that were sold. [other] Which statement is it for? [year] And which year? Then [finish] we'll put the statement back together.

## The draft, from top to bottom (draft)

```screen
# The draft, down to __@ti1 operating income__
[left 34]
image tagged-tents 1:1 w=440
[right]
statement Black Bear Inc. ;; Draft income statement, Year 2 |
- @d1 Net sales | $900,000
- @d2 Cost of goods sold | 500,000
- @d2 (total) Gross profit | 400,000
- @d3 Selling expenses | 100,000
- @d3 Administrative expenses | 105,000
- @d4 __@d4+0.2 Interest expense__ | 15,000
- @d5 __@d5+0.2 Dividends paid__ | 24,000
- @d6 (total) Operating income | ((@d6+0.4=black $156,000))
--- @bot
# And from there to __@ti2 net income__
[left 34]
image books-close 1:1 w=440
[right]
statement Black Bear Inc. ;; Draft income statement, Year 2 |
- @bot Operating income | $156,000
- @e1 __@e1+0.2 Gain on available-for-sale bonds__ | 12,000
- @e2 Income tax expense, 25% | (42,000)
- @e3 (total) __@e3+0.2 Income from continuing operations__ | 126,000
- @e4 __@e4+0.4 Extraordinary storm loss, net of tax__ | (30,000)
- @e5 __@e5+0.2 Discontinued ski shops__ | (28,000)
- @e6 (double) Net income | ((@e6+0.3=black $68,000))
--- @ask
# The math is fine, so ask __@ti3 three questions__
cards h=250
- @a1 ![sorter] __@a1+0.3 Which line?__ ;; Is it in the right place?
- @a2 ![three-folders] __@a2+0.3 Which statement?__ ;; Does it belong on this one?
- @a3 ![calendar] __@a3+0.3 Which year?__ ;; Is it Year 2's?
```

Let's read it from the top. [d1] The company sold $900,000 of tents, [d2] and they cost it $500,000. [d3] Then come the operating expenses. There's selling, administrative, [d4] interest, [d5] and dividends. [d6] That leaves $156,000 of [ti1] operating income. [bot] Below that, there's [e1] a gain on some bonds, [e2] and the tax. [e3] That gets us to income from continuing operations. [e4] Then there's an extraordinary loss from a storm, [e5] and the ski shops. [e6] And at the bottom, [ti2] net income is $68,000. [ask] The math is all correct, so adding it up again won't help. Instead, ask [ti3] three questions about each item. [a1] Is it on the right line? [a2] Does it even belong on this statement? [a3] And is it this year's?

## Two costs on the wrong line (line)

```screen
strip 1
# Sending a tent out is __@ti1 a selling expense__
[left 40]
image delivery-truck 1:1 w=480
[right]
big @f1 $20,000 of freight is in cost of goods sold
list plain
- (x@f2) @f2 It did not __@f2+0.4 bring the tents in__
- (v@f3) @f3 It __@f3+0.4 took them to customers__: __@f4 freight-out__
--- @mv
# It moves __@ti2 below gross profit__
table Black Bear Inc. | Draft | Freight-out | After
- @g1 Cost of goods sold | $500,000 | __@g1+0.4 ($20,000)__ | $480,000
- @g2 (total) Gross profit | 400,000 | __@g2+0.4 20,000__ | 420,000
- @g3 Selling expenses | 100,000 | __@g3+0.4 20,000__ | 120,000
- @g4 (total) Operating income | $156,000 | $0 | ((@g4+0.6 $156,000))
--- @int
# Interest is the cost of __@ti3 borrowing__
[left 40]
image banker 1:1 w=480
[right]
statement Black Bear Inc. |
- @i1 In the draft: operating income | $156,000
- @i2 Interest, taken back out | 15,000
- @i3 (total) __@i3+0.3 Operating income__ | 171,000
- @i4 __@i4+0.3 Interest expense__ | (15,000)
- @i5 (total) Before the gain and tax | ((@i5+0.6=black $156,000))
```

First question: which line? [f1] There's $20,000 of freight in cost of goods sold. [f2] If the company had paid it to bring materials in, that would be fine. [f3] But it paid to ship finished tents to its customers. That's called [f4] freight-out, [ti1] and it's a selling expense. [mv] So move it. [g1] Cost of goods sold goes down by $20,000, [g2] so gross profit goes up. [g3] Selling expenses go up by the same $20,000, [ti2] and once you're past those, [g4] operating income is back where it was. [int] Next, the interest. [i1] The draft takes it out before operating income. [ti3] But interest is what it costs to borrow money, not what it costs to sell tents. [i2] So take that $15,000 out of the operating expenses, [i3] and operating income goes up to $171,000. [i4] The interest goes right below it, [i5] and from there on down, nothing changes.

## A storm that nobody expected (storm)

```screen
strip 1
# Rare, but __@ti1 not extraordinary__
[left 40]
image storm-warehouse 1:1 w=480
[right]
big @s1 A $40,000 loss at the company's own warehouse
list plain
- (x@s2) @s2 "Extraordinary": __@s2+0.6=yellow no such line anymore__
- (x@s3) @s3 Net of tax: __@s3+0.6=yellow not for this__
- (v@s4) @s4 __@s4+0.4* Continuing operations, before tax__
--- @nor
# __@ti2 Norfolk Southern__ gave one accident its own line
logo norfolk-southern
[left 36]
image freight-train 1:1 w=440
[right]
statement ;; Railway operating expenses | 2023
- @n2 __@n2+0.3 Eastern Ohio incident__ | $1.1 billion
- @n3 Everything else | 8.2 billion
- @n4 (total) Total | 9.3 billion
text @n5 Before tax, and __@n5+0.5 part of operating income__
small Rounded, from Norfolk Southern Corporation's Form 10-K for 2023
--- @mv
# One amount becomes __@ti3 two lines__
stack max=40000 The storm loss, before tax
- @m1 green 40000 __@m1+0.3 $40,000__ ;; Among the operating expenses
stack max=40000 In the draft, near the bottom
- @m2 gray 30000 __@m2+0.3 $30,000__ ;; Extraordinary loss, net of tax
- @m3 (hatch) 10000 __@m3+0.3 $10,000__ ;; Tax saved, now in the tax line
text @m4 Net income: __@m4+0.4 no change__. Operating income: __@m5 $40,000 lower__
```

Then came the storm. It tore part of the roof off the company's warehouse, [s1] and the loss was $40,000. Nothing like that had ever happened in this town, [s2] so the accountant called it extraordinary. [ti1] U.S. GAAP doesn't have that line anymore. [s3] And it doesn't let you show a loss like this net of tax. [s4] However rare it is, it stays in continuing operations, before tax. [nor] A real company shows how that looks. In 2023, one of [ti2] Norfolk Southern's trains derailed in Ohio. [n2] The railroad gave the accident a line of its own, for $1.1 billion. [n3] And that line sits right with its other operating expenses, [n4] in the same total. [n5] So it came out of operating income, before tax. [mv] Do the same with the storm. It's damage to a building that the company works in, so [m1] the whole $40,000 goes into operating expenses, on a line of its own. [m2] The draft had only $30,000, [m3] because it took off the $10,000 of tax that the loss saves. Now that part goes into [ti3] the regular tax line. [m4] It's the same $30,000 off net income as before. But the loss is higher up now, [m5] so operating income is $40,000 lower.

## The shops that were sold (shops)

```screen
strip 1
# The ski shops are in __@ti1 the right place__
[left 40]
image shops-sold 1:1 w=480
[right]
list plain
- (v@k1) @k1 __@k1+0.4 One of two businesses__
- (v@k2) @k2 __@k2+0.4 A strategic shift__
- (v@k3) @k3 __@k3+0.4 Sold in October__
big @k4 A discontinued operation, // but __@k5=yellow* the amount is wrong__
--- @tx
# This is the one section shown __@ti2 net of tax__
stack max=28000 The ski shops' loss for the year, before tax: $28,000
- @t2 green 21000 __@t2+0.3 $21,000__ ;; The loss to show
- @t1 (hatch) 7000 __@t1+0.3 $7,000__ ;; Tax saved, at 25%
text @t3 Net income goes __@t3+0.4 up by $7,000__
--- @sum
strip done 1 @sum Four items
# Four items changed lines or amounts
table What each one changes | Operating income | Continuing operations | Net income
- @r1 Freight-out | 0 | 0 | 0
- @r2 Interest | __@r2+0.4 $15,000__ | 0 | 0
- @r3 Storm loss | __@r3+0.4 (40,000)__ | __@r3+1.4 (30,000)__ | 0
- @r4 Tax on the ski shops' loss | 0 | 0 | __@r4+0.6 $7,000__
```

Now the ski shops. [k1] They were one of the company's two businesses, [k2] selling them was a strategic shift, which means a big change in what the company does, [k3] and the sale is done. [k4] So they're a discontinued operation, and the draft has them [ti1] in the right place. [k5] It's the amount that's wrong. [tx] They lost $28,000, and that's before tax. [t1] At 25%, the loss saves $7,000 of tax. [t2] So the line should say $21,000. [ti2] Discontinued operations are the only thing on this statement that you show net of tax. [t3] And with that, net income goes up by $7,000. [sum] That's four items. Here's what each one did. [r1] The freight changed gross profit, but none of these three. [r2] The interest only changed operating income. [r3] The storm brought down operating income and continuing operations. [r4] And the ski shops changed nothing but net income.

## Two items that belong somewhere else (other)

```screen
strip 2
# The gain on the bonds __@ti1 is not in net income yet__
[left 40]
image bond 1:1 w=440
[right]
list plain
- @b1 The bonds went up by __@b1+0.4 $12,000__
- @b2 The company __@b2+0.4 still owns them__: // the gain is unrealized
- @b3 They are __@b3+0.4 available for sale__
--- @b4
# It goes to __@b5 other comprehensive income__
stack max=12000 The gain on the bonds
- @b6 green 9000 __@b6+0.4 $9,000__ ;; In other comprehensive income
- @b6b (hatch) 3000 __@b6b+0.3 $3,000__ ;; Tax, at 25%
text @b7 It reaches net income __@b7+0.6 when the bonds are sold__
--- @div
# A dividend is __@ti2 not an expense__
[left 40]
image shareholders 1:1 w=480
[right]
big @v0 It paid its owners __@v0b $24,000__
list plain
- (x@v1) @v1 A cost of __@v1+0.4 earning the profit__
- (v@v2) @v2 A share of __@v2+0.4 the profit it earned__
text @v3 It comes out of __@v3+0.4* retained earnings__
--- @ent
# Take it off __@ti3 the income statement__
journal December 31, Year 2
- @j1 Dr __@j1+0.3 Dividends__ | 24,000
- @j2 Cr __@j2+0.3 Dividends paid, in operating expenses__ | 24,000
text @j3 Its new home: __@j3b the statement of changes in equity__
--- @sum
strip done 2 @sum Two items
# Two items left this statement
table What each one changes | Operating income | Continuing operations | Net income
- @r1 Gain on the bonds | 0 | __@r1+0.8 (9,000)__ | __@r1+1.6 (9,000)__
- @r2 Dividends | __@r2+0.6 24,000__ | __@r3 18,000__ | __@r3+0.8 18,000__
text @r4 The draft left out __@r4b $6,000 of tax__, __@r4c 25% of the dividend__. It is __@r5=yellow not a deduction__
```

Second question: which statement? Look at the gain on the bonds. [b1] They went up by $12,000 this year. [b2] But the company still owns them, so it hasn't made that money yet. The gain is unrealized. [b3] And because the bonds are available for sale, and not for trading, [ti1] an unrealized gain stays out of net income. [b4] Instead, it goes to [b5] other comprehensive income, net of tax. [b6] That's $9,000, [b6b] after $3,000 of tax. [b7] The gain gets to net income later, in the year the company sells the bonds. [div] Then there's the dividend. [v0] The company paid its owners [v0b] $24,000. [v1] That didn't help it sell any tents. [v2] It's the owners' share of the profit, [ti2] so it's not an expense. [v3] It comes out of retained earnings. [ent] So [ti3] take it off this statement. [j1] Debit dividends for $24,000, [j2] and credit the line in operating expenses. [j3] Its new home is with everything else between a company and its owners: [j3b] the statement of changes in equity. [sum] What did those two do? [r1] Without the gain, continuing operations and net income each drop by $9,000. [r2] Without the dividend, operating income goes up by the whole $24,000. [r3] The other two only go up by $18,000. Why? [r4] Because the draft also left out [r4b] $6,000 of tax, which is [r4c] 25% of the dividend. It took the dividend off before it worked out the tax, and for tax, [r5] a dividend isn't a deduction.

## Two items in the wrong year (year)

```screen
strip 3
# When did the customer __@ti1 take over the tents__?
timeline 0..12
- @y0 year gray 0..6 Year 2
- @y0 year green 6..12 Year 3
- @y1 2.2 w=380 A $30,000 order
- @y3 6 ^ w=380 December 31 ;; Still in the warehouse
- @y2 8.4 w=420 January 3 ;; Shipped, FOB shipping point
text @y4 They changed hands __@y4+0.6 when they shipped__: Year 3's sale
--- @out
# Take out the sale, and __@ti2 its cost, too__
[left 50]
journal The sale
- @w1 Dr __@w1+0.3 Sales revenue__ | 30,000
- @w2 Cr __@w2+0.3 Accounts receivable__ | 30,000
[right]
journal The cost
- @w3 Dr __@w3+0.3 Inventory__ | 18,000
- @w4 Cr __@w4+0.3 Cost of goods sold__ | 18,000
[full]
text @w5 Gross profit falls by $12,000, __@w6=yellow not by $30,000__
--- @com
# One expense is __@ti3 not in the draft at all__
[left 40]
image commission-win 1:1 w=480
[right]
big @c1 $12,000 of commissions
list plain
- @c1b Earned on __@c1b+0.4 December's sales__
- @c2 Paid in January, so __@c2+0.6=yellow nobody recorded them__
- (v@c3) @c3 __@c3+0.4* Year 2's expense__: that is when // they were earned
--- @acc
# So add it __@ti5 before the year closes__
journal December 31, Year 2
- @a1 Dr __@a1+0.3 Selling expenses__ | 12,000
- @a2 Cr __@a2+0.3 Commissions payable__ | 12,000
text @a3 On December 31, the company __@a3b* already owed it__
--- @sum
strip done 3 @sum Two items
# Each one lowers __@ti4 all three__
table What each one changes | Operating income | Continuing operations | Net income
- @r1 January's sale | __@r1+1 (12,000)__ | (9,000) | (9,000)
- @r1 December's commissions | (12,000) | (9,000) | __@r2+0.6 (9,000)__
text @r3 To find a missing expense, look at __@r3+0.8 what was paid in January__
```

Third question: which year? [y0] The draft's sales include one that was very close to year-end. [y1] A customer ordered $30,000 of tents in December, [y2] and they were shipped on January 3. The terms were FOB shipping point, which means [ti1] the customer takes over when the tents ship. [y3] On December 31, they were still Black Bear's. [y4] So this is next year's sale. [out] Take out the revenue, [w1] $30,000, [w2] and the receivable. [ti2] But don't stop there. [w3] The tents go back into inventory, [w4] and their $18,000 comes out of cost of goods sold. [w5] Gross profit falls by $12,000. [w6] If you forget the cost, you'd think it fell by $30,000. [com] The last mistake is the hardest, because [ti3] there's nothing to see. [c1] The salespeople earned $12,000 of commissions [c1b] on December's sales. [c2] The company paid them in January, so nobody wrote anything down in December. [c3] But that's when they earned the money, so it's this year's expense. [acc] So add it [ti5] before the year closes. [a1] Debit selling expenses for $12,000, [a2] and credit commissions payable. [a3] It's a liability, too, because on December 31, the company [a3b] already owed the money. [sum] These two happen to be the same size. [r1] Each one takes $12,000 off operating income, [r2] and $9,000, after tax, [ti4] off the other two. So how do you find something that isn't in a draft? [r3] Look at what the company paid just after year-end, and ask what it was for.

## The finished statement (finish)

```screen
strip off
# The finished statement, down to __@ti1 operating income__
[left 34]
image gear-shop 1:1 w=440
[right]
statement Black Bear Inc. ;; Income statement, Year 2 |
- @d1 Net sales | $870,000
- @d1 Cost of goods sold | 462,000
- @d2 (total) __@d2+0.3 Gross profit__ | 408,000
- @d3 __@d3+0.3 Selling expenses__ | 132,000
- @d3 Administrative expenses | 105,000
- @d4 __@d4+0.3 Loss from storm damage__ | 40,000
- @d5 (total) Operating income | ((@d5+0.4 $131,000))
--- @bot
# And from there to __@ti2 net income__
statement Black Bear Inc. ;; Income statement, Year 2 |
- @bot Operating income | $131,000
- @e1 __@e1+0.3 Interest expense__ | (15,000)
- @e2 (total) __@e2+0.3 Income before income taxes__ | ((@e2b=black 116,000))
- @e3 __@e3+0.3 Income tax expense, 25%__ | (29,000)
- @e4 (total) __@e4+0.3 Income from continuing operations__ | 87,000
- @e5 __@e5+0.3 Discontinued ski shops, net of $7,000 of tax__ | (21,000)
- @e6 (double) Net income | ((@e6+0.3 $66,000))
--- @br
# How eight mistakes __@ti3 hid each other__
bridge h=420 $
- @br (start) Draft | 68000
- @h1 Tax on // ski shops | +7000
- @h2 Bonds | -9000
- @h3 Dividends | +18000
- @h4 January's // sale | -9000
- @h5 Commissions | -9000
- @h6 (total) Finished | ((@h6+0.6 66000))
small Net income
--- @bk
# What moved, and __@ti4 what changed__
buckets h=200
- @bk ![refile] __@bk+0.6 Moved to another line__
  - @bk1 Freight-out, interest, storm loss
  - @bk2 Net income: __@bk2+0.5* the same__
- @bk3 ![receipts] __@bk3+0.4 Added, or taken out__
  - @bk4 Ski shops' tax, bonds, // dividends, January's sale, // commissions
  - @bk5 Net income: __@bk5+0.3* different__
--- @ny
# What does __@ti5 a buyer__ look at?
[left 40]
image tent-buyer 1:1 w=460
[right]
big Income from continuing operations
list plain
- @ny1 In the draft: __@ny1+0.5=yellow $126,000__
- @ny2 Finished: __@ny2+0.5 $87,000__
- @ny3 The storm is __@ny3+0.6* on a line of its own__, // and it __@ny4 may not come back__
```

Now put it back together. [d1] Without January's sale and the freight, [d2] gross profit is $408,000. [d3] Selling expenses have the freight and the commissions in them. [d4] The storm has a line of its own. [d5] That makes [ti1] operating income $131,000. [bot] Below it, [e1] there's the interest. [e2] Income before taxes is $116,000, and only now can you work out the tax, because [e2b] five of the eight corrections changed that number. [e3] At 25%, it's $29,000. [e4] Income from continuing operations is $87,000. [e5] The ski shops come after it, net of tax, [e6] and [ti2] net income is $66,000. [br] So how did the draft get so close? [h1] The ski shops' tax pushes net income up by $7,000, [h2] the bonds bring it down by $9,000, [h3] and the dividend pushes it up by $18,000. [h4] Then January's sale takes off $9,000, [h5] and so do the commissions. [h6] After all that, [ti3] it's only $2,000 lower. [bk] The other three aren't here. [bk1] The freight, the interest, and the storm only moved to another line, [bk2] so net income is the same. [bk3] It only [ti4] changes when you add something or take it out, [bk4] and that's what we did with these five. [bk5] Each one made it different. [ny] Does it matter which line is wrong? It does to someone who wants [ti5] to buy the company. The ski shops are gone, so they'd look at income from continuing operations. [ny1] The draft says $126,000, [ny2] and it's really $87,000. [ny3] And because the storm has its own line, they can see that part of this year's costs [ny4] may not come back.

## The whole thing on one screen (recap)

```screen
# __@ti1 Which line__, which statement, which year?
recap
- @r1 :truck: Freight-out | @r1b __@r1b+0.3* A selling expense__
- @r2 :landmark: Interest | @r2b __@r2b+0.3* Below__ operating income
- @r3 :cloud-lightning: An unusual loss | @r3b __@r3b+0.3* Continuing operations__, before tax
- @r4 :store: A discontinued operation | @r4b __@r4b+0.3* Net of tax__, and nothing else is
- @r5 :coins: Bond gain, dividend | @r5b __@r5b+0.3* Off this statement__
- @r6 :calendar: Year-end | @r6b When it __@r6b+0.3* shipped__, or was __@r6b+1.2* earned__
```

Here it is on one screen. [r1] Shipping goods to customers [r1b] is a selling expense. [r2] Interest goes [r2b] below operating income. [r3] An unusual loss [r3b] stays in continuing operations, before tax. [r4] A discontinued operation [r4b] is shown net of tax, and nothing else is. [r5] Unrealized gains on available-for-sale bonds, and dividends, [r5b] don't belong on this statement. [r6] And around year-end, [r6b] ask when the goods shipped, and when the money was earned. And don't stop at the bottom. [ti1] An item on the wrong line won't change net income, but it can change the totals above it.

## Where to go next (outro)

[links] That's how to check a draft income statement. [next] In the next video, we'll start on cash flows, and sort them into operating, investing, and financing. [date] Go get a snack first.
