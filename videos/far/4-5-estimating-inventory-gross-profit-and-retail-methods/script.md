---
number: 4.5
title: Estimating inventory: // gross profit and retail methods
subtitle: How to value inventory when nobody can count every piece
bear: calculator
voice: Gillian
spoken: shine
links: Inventory: the chapter, practice questions, and simulations
---

## When nobody can count it (hook)

```screen
# Sometimes __@ti1 nobody can count__ the inventory
[left 40]
image flooded-shop 1:1 w=500
[right]
big @wat How much was __@wat2 in there__?
list plain
- @ruin The goods are ruined
- @rec But the records still show __@bou* what it bought // and what it sold__
- @est That is enough for __@est2 a good estimate__
--- @tar
# Target uses __@ti2 a ratio__ for most of its inventory
logo target
[left 38]
image price-list 1:1 w=460
[right]
big @twe __@b12 $12.3 billion__ at January 31, 2026
list plain
- @maj For __@maj2 the vast majority__ of it, // Target starts with the price tags
- @bck Then it works __@bck2 back to cost__
small Target's Form 10-K for 2025, Inventory note
```

Estimating inventory means working out how much there is without counting every piece. [wat] Say that a flood fills a store. How much was [wat2] in there? [ti1] Nobody can count it, [ruin] because the goods are ruined. [rec] But the records still show [bou] what the store bought and what it sold, [est] and that's enough for [est2] a good estimate. [tar] And it isn't only for emergencies. [twe] At the end of January 2026, Target had [b12] $12.3 billion of inventory. [maj] For [maj2] the vast majority of it, Target starts with the price tags, [bck] and works [bck2] back to cost [ti2] with a ratio. [title] In this video, we'll see [split] the idea behind every estimate, and then use it on [flood base claim] a flooded store, with the gross profit method. Then we'll do [retail markdown items] the retail method, and see [annual] which one is good enough for the annual report.

## Sold, or still here (split)

```screen
# If you know how many are gone, __@ti1 you know what is left__
[left 40]
image cookie-tin 1:1 w=500
[right]
list plain
- @tw The tin held __@tw2 12 cookies__
- @ei __@ei2 8 of them__ are gone
- @fo So __@fo2* 4 are left__
- @ope You need not __@ope2 open the tin__
--- @store
# A store works __@ti2 the same way__
stack max=100 __@gav Goods available for sale__
- @beg gray 25 __@beg2 Beginning inventory__
- @pur gray 75 __@pur2 Purchases__
stack max=100 Where it went
- @cog dark 72 __@cog2 Cost of goods sold__
- @lft green 28 __@lft2* Ending inventory__
--- @prob
# The register knows the price, __@ti3 not the cost__
[left 40]
image register 1:1 w=460
[right]
big @reg A sale of __@s50 $50__
text @unk What did those goods __@unk2=yellow cost the store__?
list plain
- @two Two ways to estimate it:
- @gp The usual __@gp2* gross profit__
- @rt The __@rt2* price tags__
```

The idea is simple. [tw] Say that a tin held [tw2] 12 cookies, [ei] and you ate [ei2] 8 of them. [fo] So [fo2] 4 are left. [ope] You don't even have to [ope2] open the tin. [ti1] You knew how many were gone, so you knew what was left. [store] A store works [ti2] the same way. [beg] It starts the year with [beg2] some inventory, [pur] and it buys [pur2] more. Together, those are [gav] the goods available for sale. [cog] Some of them were sold, and that's [cog2] cost of goods sold. [lft] The rest should still be there, and that's [lft2] ending inventory. [prob] Now, here's the problem. [reg] When the store sells something for [s50] $50, the register knows the price, [ti3] but not the cost. [unk] So what did those goods [unk2] cost the store? [two] There are two ways to estimate it. [gp] One uses the store's usual [gp2] gross profit, [rt] and the other uses [rt2] its price tags.

## A flood in August (flood)

```screen
# Grizzly Inc. has __@ti1 a flood on August 31__
[left 40]
image laptop 1:1 w=480
[right]
table __@onl Its records are online__ | January to August
- @bi Beginning inventory | ((@bi2 $60,000))
- @pu Purchases | ((@pu2 240,000))
- @sa Net sales | ((@sa2 320,000))
- @gr Usual gross profit | ((@gr2 25% of sales))
--- @break
# 75 cents of each sales dollar is __@ti2 cost__
stack max=320000 Net sales of $320,000
- @c75 dark 240000 __@c240* $240,000__ ;; 75%, the estimated cost of goods sold
- @g25 gray 80000 $80,000 ;; __@g25b 25%, gross profit__
--- @work
# So it still owned about __@ti3 $60,000 of goods__
table | Cost
- @w1 Beginning inventory | $60,000
- @w2 Purchases | 240,000
- @w3 (total) Goods available for sale | ((@w3b 300,000))
- @w4 Estimated cost of goods sold | __@w4b (240,000)__
- @w5 (double) Estimated ending inventory | ((@w5b $60,000))
```

Let's try the first way. Grizzly Inc. runs a sporting goods store, and it has [ti1] a flood on August 31. [onl] Its records are online, so they're safe. [bi] It started the year with [bi2] $60,000 of inventory. [pu] It bought [pu2] $240,000 more, [sa] and its net sales were [sa2] $320,000. [gr] In past years, its gross profit has been about [gr2] 25% of sales. [break] What does that mean? [g25] [g25b] 25 cents of each sales dollar is gross profit, [c75] so the other 75 cents is [ti2] cost. 75% of $320,000 is [c240] $240,000. That's the estimated cost of goods sold. [work] Now do what you did with the cookies. [w1] Beginning inventory, [w2] plus purchases, [w3] gives [w3b] $300,000 of goods available for sale. [w4] Take away [w4b] the $240,000 that was sold, [w5] and [w5b] $60,000 is left. [ti3] That's about what it still owned when the water came in.

## 25% of what? (base)

```screen
# A percentage needs __@ti1 a base__
buckets h=210
- @onsa ![register] 25% of __@sal sales__
  - @gpr It is a __@gpr2* gross profit__
- @onco ![packages] 25% of __@cos cost__
  - @mku It is a __@mku2* markup__
--- @one
# Take something that __@ti2 cost $100__
stack @one max=125 __@mk1 A 25% markup__: __@pr1 the price is $125__
- @hun gray 100 __@h100 $100__ ;; Cost
- @twf green 25 __@h25 $25__ ;; Gross profit
eq @div $25 ÷ $125 | @tw2 = ((@tw20 20% of sales))
--- @both
# Grizzly Inc., __@ti3 both ways__
table | 25% of sales | 25% markup on cost
- @hw How to get the cost | __@hw1 × 75%__ | @hw2 __@hw3 ÷ 1.25__
- @cg Cost of goods sold | ((@cg1=black $240,000)) | @cg2 ((@cg3 $256,000))
- @in (total) Ending inventory | ((@in2=black $60,000)) | @in3 ((@in4 $44,000))
--- @chk
# A 25% markup is __@ti4 20% of sales__
stack @chk max=320000 Net sales of $320,000
- @c80 dark 256000 __@chk3 $256,000__ ;; __@c80+0.2 80%__, the estimated cost of goods sold
- @chk gray 64000 $64,000 ;; 20%, gross profit
text @sam So it is __@sam2 the same $44,000__ of inventory
text @gap The wrong base __@gap2=yellow* changes the answer by $16,000__
```

Now watch out for one word. [ti1] A percentage needs a base. [onsa] Is it 25% of [sal] sales? [gpr] Then it's [gpr2] a gross profit. [onco] Or is it 25% of [cos] cost? [mku] Then it's [mku2] a markup, and that's a different number. [one] Take something that [ti2] cost the store $100. [hun] With [mk1] a 25% markup, it adds 25% [h100] of the cost, [twf] which is [h25] $25, and [pr1] the price is $125. [div] $25 out of $125 [tw2] is only [tw20] 20% of sales. [both] So let's do Grizzly [ti3] both ways. [hw] With 25% of sales, you multiplied sales [hw1] by 75%. [hw2] With a 25% markup on cost, you [hw3] divide them by 1.25. [cg] That moves cost of goods sold from [cg1] $240,000 [cg2] to [cg3] $256,000. [in] And ending inventory goes from [in2] $60,000 [in3] to [in4] $44,000. [chk] You can check that. [ti4] A 25% markup is 20% of sales, so cost is [c80] 80% of sales. That's [chk3] $256,000 again, [sam] with [sam2] the same $44,000 of inventory. [gap] So if you use the wrong base, [gap2] your answer is off by $16,000.

## What was really lost? (claim)

```screen
# The estimate is __@ti1 what Grizzly Inc. owned__
[left 40]
image delivery-truck 1:1 w=500
[right]
table | Cost
- @own Estimated inventory | ((@s60=black $60,000))
- @sav Saved from the flood | __@sav2 (6,000)__
- @trk On a truck, __@fob FOB shipping point__ | __@trk2 (5,000)__
- @los (double) Lost in the flood | ((@los2 $49,000))
--- @ent
# Record only __@ti2 what is gone__
journal August 31
- @dr Dr __@dr2* Flood loss__ | 49,000
- @cr Cr __@cr2 Inventory__ | 49,000
text @lef __@lef2 $11,000__ stays in inventory: the goods that were // saved, and the goods on the truck
--- @oth
# Two more lines __@ti3 change the start__
buckets h=210
- @fr ![van] Freight-in
  - @fr __@fr2 Add it__ to purchases
- @re ![returned-helmet] Purchase returns
  - @re __@re2 Take them off__ purchases
text @bef Do both __@bef2=yellow before__ you subtract the cost of goods sold
```

An insurance company won't pay for goods that weren't lost. [own] The $60,000 is [ti1] what Grizzly owned that day. [sav] Say that it saved [sav2] $6,000 of goods from a high shelf. [trk] And [trk2] $5,000 of the goods were still on a truck. They were shipped [fob] FOB shipping point, so they were already part of [s60] the $60,000, but they never got wet. [los] That leaves a loss of [los2] $49,000. [ent] And you record only [ti2] what's gone. [dr] Debit [dr2] a flood loss, on this year's income statement, [cr] and credit [cr2] inventory. [lef] The other [lef2] $11,000 stays on the balance sheet. [oth] A question may also give you two more lines, and they [ti3] change where you start. [fr] Freight-in is part of what the goods cost, [fr2] so add it. [re] Purchase returns went back to the supplier, [re2] so take them off. [bef] Do both [bef2] before you subtract the cost of goods sold.

## Start with the price tags (retail)

```screen
# The retail method uses __@ti1 the price tags__
[left 40]
image tagged-shelf 1:1 w=500
[right]
big @rnm Retail inventory method
list plain
- @adp Add up the prices of the goods // that __@adp2* should be left__
- @trn Turn that into cost with // __@trn2* a cost-to-retail ratio__
--- @two
# Keep __@ti2 two columns__: cost, and retail
table Another store | At cost | At retail
- @r1 Beginning inventory | __@r1b $40,000__ | __@r1c $70,000__
- @r2 Purchases | __@r2b 200,000__ | __@r2c 310,000__
- @r3 __@r3c Net markups__ | | __@r3b 20,000__
- @r4 (total) Goods available for sale | ((@r4b $240,000)) | ((@r4c $400,000))
--- @rat
# 60 cents of each dollar on a tag __@ti4 is cost__
stack @ra0 max=400000 The price tags add up to __@ra0+0.4 $400,000__
- @ra1 green 240000 __@ra1b $240,000__ ;; What the goods cost
- @ra1 gray 160000
eq @rat1 $240,000 ÷ $400,000 | @rat2 = ((@rat3 60%))
--- @down
# At retail, __@ti3 $50,000 of goods__ is left
bridge h=420 $
- @d1 (start) Goods available | ((@d1b=black 400000))
- @d2 Net markdowns | ((@d2b=black -25000))
- @d3 Net sales | ((@d3b=black -325000))
- @d4 (total) Ending, at retail | 50000
eq @d5 $50,000 × 60% | @d6 = ((@d7 $30,000 at cost))
```

Now the second way, [rnm] the retail inventory method. [ti1] It uses the price tags. [adp] You add up the prices of the goods that [adp2] should be left, [trn] and then turn that into cost with [trn2] a cost-to-retail ratio. [two] So keep [ti2] two columns. [r1] Another store started with goods that cost [r1b] $40,000, and were priced at [r1c] $70,000. [r2] It bought goods for [r2b] $200,000, and priced them at [r2c] $310,000. [r3] Later, it raised some prices, by [r3b] $20,000. That's [r3c] a net markup, and it changes only the retail column. [r4] So the goods available cost [r4b] $240,000, and were priced at [r4c] $400,000. [rat] Now you can get the ratio. [ra0] The price tags add up to $400,000, [ra1] and the goods cost [ra1b] $240,000. [rat1] Divide cost by retail, [rat2] and it's [rat3] 60%. So of each dollar on a price tag, [ti4] 60 cents is cost. [down] Now stay in the retail column. [d1] Start with [d1b] $400,000. [d2] The store cut some prices, so take off [d2b] $25,000 of markdowns. [d3] Then take off [d3b] the $325,000 it sold, [d4] and [ti3] $50,000 is left. [d5] That's at retail. Multiply it by 60%, [d6] and it's [d7] $30,000 at cost.

## Where do markdowns go? (markdown)

```screen
# Did you notice __@ti0 the markdowns__?
[left 40]
image sale-coat 1:1 w=500
[right]
big __@k25 $25,000__ of price cuts
list plain
- @cam They __@cam2 came off__ the goods that were left
- @wer But they __@wer2=yellow* were not in the ratio__
--- @ver
# Two versions, __@ti1 two ratios__
table | Conventional | Average cost
- @m1 Are markdowns in the ratio? | __@m1b=yellow No__ | @m1c __@m1d Yes__
- @m2 Ratio | @m2 60% | @m2b ((@m2c 64%))
- @m3 (total) Inventory | ((@m3a=black $30,000)) | @m3b ((@m3c $32,000))
--- @why
# Leaving them out gives __@ti2 a lower answer__
stack max=400000 Conventional: $240,000 is __@s60 60% of this__
- @s1 gray 400000 __@s1b $400,000__
stack max=400000 Average cost: $240,000 is 64% of this
- @s2 gray 375000 __@s2b $375,000__
- @s3 (hatch) 25000 __@s3b $25,000__ ;; Markdowns
text @lcm The conventional one is close to __@lcm2* the lower of cost or market__
--- @both
# Markdowns __@bo1 always come off__ the goods that are left
table | With markdowns off | Markdowns forgotten
- Goods available, at retail | $400,000 | $400,000
- @bo2 Net markdowns | __@bo2 (25,000)__ | __@wr=yellow None__
- Net sales | (325,000) | (325,000)
- (total) Ending, at retail | $50,000 | @wr $75,000
- @wr2 (double) At cost, × 60% | $30,000 | @wr2 ((@wr3=black $45,000))
```

Did you notice [ti0] the markdowns? The store cut its prices by [k25] $25,000. [cam] That [cam2] came off the goods that were left, [wer] but it [wer2] wasn't in the ratio. [ver] There are two versions of the retail method, [ti1] and this is what sets them apart. The one we did was [m1] the conventional method, [m1b] with no markdowns in the ratio, [m2] [m3] and it gave us [m3a] $30,000. [m1c] The other version, average cost, [m1d] puts them in. [m2b] Its ratio is [m2c] 64%, [m3b] and its inventory is [m3c] $32,000. [why] Here's why. [s1] The conventional method divides by [s1b] $400,000. [s2] [s3] Average cost takes off [s3b] the markdowns first, and divides by [s2b] $375,000. When you divide by a bigger number, you get [s60] a lower ratio, [ti2] and a lower inventory. [lcm] That's why the conventional method comes close to [lcm2] the lower of cost or market. [both] But don't forget them at the end. [bo1] In both versions, markdowns [bo2] come off the goods that are left. [wr] If you skip that step, you get $75,000 at retail, [wr2] and [wr3] $45,000 at cost, for goods that the store will never sell at the old prices.

## Everything else on the list (items)

```screen
# These lines __@ti1 change the ratio__
table __@inr What is in the ratio__ | Cost | Retail
- @a1 __@a1b Freight-in__ | Add | Nothing
- @a2 __@a2b Purchase returns__ | Subtract | Subtract
- @a3 __@a3b Purchase discounts__ | Subtract | Nothing
- @a4 __@a4b Goods stolen in a break-in__ | Subtract | Subtract
text @a5 Report the theft as __@a5b a loss of its own__
--- @b0
# These come off later, __@ti2 like sales__
[left 40]
image store 1:1 w=500
[right]
big @b0 Take them off at retail
list plain
- @b1 __@b1b* Normal shrinkage__: the few things // that every store loses
- @b2 __@b2b* Employee discounts__
- @b3 And __@b3b=yellow* skip sales discounts__: they // change __@b3c the cash__, not the goods
--- @try
# Try it with __@ti3 three more facts__
table The same store | At cost | At retail
- @t1 Goods available, as before | $240,000 | $400,000
- @t2 Freight-in | ((@t2b 8,000)) |
- @t3 (total) For the ratio | ((@t3d=black $248,000)) | $400,000
eq @t3 $248,000 ÷ $400,000 | @t3b = ((@t3c 62%))
--- @t4
# Then __@ti4 take off the rest__, at retail
table | At retail
- @t4 What was left before | $50,000
- @t5 Employee discounts | __@t5b (2,000)__
- @t6 Normal shrinkage | __@t6b (3,000)__
- @t7 (total) Ending, at retail | ((@t7b=black $45,000))
eq @t8 $45,000 × 62% | @t8 = ((@t9 $27,900 at cost))
```

Real records have more lines than that. Some of them [ti1] change the goods that were available, so they go [inr] in the ratio. [a1] [a1b] Freight-in adds to cost. [a2] [a2b] Purchase returns come out of both columns, [a3] and [a3b] purchase discounts come out of cost. [a4] If [a4b] goods are stolen in a break-in, take them out of both, [a5] and report that as [a5b] a loss of its own. [b0] Others come off later, at retail, [ti2] like sales. [b1] One is [b1b] normal shrinkage, the few things that every store loses. [b2] Another is [b2b] employee discounts. [b3] But [b3b] skip sales discounts for paying early, because they change [b3c] the cash, and not the goods. [try] Let's go back to the same store, with [ti3] three more facts. [t1] [t2] It also paid [t2b] $8,000 of freight-in. [t3] So the cost is [t3d] $248,000, [t3b] and the ratio is [t3c] 62%. [t4] Before, $50,000 was left at retail. Now [ti4] take off the rest: [t5] [t5b] $2,000 of employee discounts, [t6] and [t6b] $3,000 of normal shrinkage. [t7] That leaves [t7b] $45,000. [t8] And 62% of that is [t9] $27,900.

## Good enough for year-end? (annual)

```screen
# Where can you __@ti1 use each one__?
table | Gross profit | Retail
- @u1 Quarterly report | Yes | Yes
- @u2 __@u2b Insurance claim, or a quick check__ | Yes | Yes
- @u3 Annual statements | __@u3b=yellow* No__ | @u4 __@u4b* Yes, with a count__
--- @pas
# The gross profit rate __@ti5 is an old one__
[left 38]
image dusty-files 1:1 w=460
[right]
list plain
- @pas It comes from __@pas2 past years__
- @cut What if the store cut its prices this year?
- @les Then it __@les2=yellow earned less__ on each sale, // and the estimate is __@les3=yellow* too high__
--- @cou
# The retail method can use __@ti2 a real count__
[left 38]
image shopkeeper 1:1 w=480
[right]
list numbers
- @n1 Count the goods __@n1b at their prices__
- @n2 Multiply by the ratio
- @n3 That is the cost
--- @quo
# Target calls it __@ti3 practical__
logo target
text @tq0 The retail inventory method is
big @tq "__@q1=line an averaging method__ that has been // widely used in the retail industry // due to __@q2=line its practicality__."
small Target's Form 10-K for 2025, Inventory note
--- @mac
# An average can __@ti4 hide things__
logo macys
[left 38]
image one-ratio 1:1 w=480
[right]
list plain
- @mc1 It used __@mc1b one average ratio__ // for each department
- @mc2 __@mc2y In 2024__, it changed to a method that // gives __@mc2b* each item its own cost__
- @mc3 It said that this is __@mc3b* more accurate__
small Macy's Form 10-K for 2025, Note 1
```

So are these estimates good enough for year-end? [u1] For a quarterly report, [ti1] you can use either one. [u2] [u2b] An insurance claim, or a quick check of the records, is fine, too. [u3] But for annual statements, GAAP doesn't allow [u3b] the gross profit method, [u4] and it does allow [u4b] the retail method. [pas] The gross profit rate [ti5] is an old one, from [pas2] past years. [cut] What if the store cut its prices this year? [les] Then it [les2] earned less on each sale, more of each dollar was cost, and the estimate of what's left is [les3] too high. [cou] The retail method can use [ti2] a real count. [n1] The store counts what's on the shelves, [n1b] at the prices on the tags. [n2] Then it multiplies by the ratio, [n3] and that's the cost. [quo] So why do stores use it? [tq0] In its annual report, Target calls it, quote, [tq] [q1] "an averaging method that has been widely used in the retail industry due to [q2] its practicality." [ti3] In other words, it's practical. [mac] But an average can [ti4] hide things. [mc1] For years, Macy's used [mc1b] one average ratio for each department. [mc2] [mc2y] In 2024, it changed to a method that gives [mc2b] each item its own cost, [mc3] and it said that this was [mc3b] more accurate.

## The whole thing on one screen (recap)

```screen
# Two ways to estimate inventory
recap
- @z1 :cookie: Goods available, less goods sold | __@z1b* Ending inventory__
- @z2 :percent: Gross profit on sales | __@z2b* The rest is cost__
- @z3 :divide: Markup on cost | __@z3b* Divide sales by 1 + markup__
- @z4 :tag: Retail method | Ending retail __@z4b* × the ratio__
- @z5 :scissors: Markdowns, conventional | __@z5b* Not in the ratio__
- @z6 :calendar-check: Annual statements | __@z6b* Retail only__, with a count
```

Here it is on one screen. [z1] Goods available, less the goods that were sold, is [z1b] ending inventory. [z2] With a gross profit on sales, [z2b] the rest of each sales dollar is cost. [z3] With a markup on cost, [z3b] divide sales by 1 plus the markup. [z4] With the retail method, find what's left at retail, [z4b] and multiply by the ratio. [z5] In the conventional method, markdowns [z5b] stay out of the ratio. [z6] And of the two, annual statements allow only [z6b] the retail method, with a count.

## Where to go next (outro)

[links] So when a question gives you a percentage, find its base before you do anything else. [next] In the next video, we'll count everything, and see what to do when the count and the records disagree.
