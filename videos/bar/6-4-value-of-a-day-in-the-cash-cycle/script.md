---
number: 6.4
title: What one day of // the cash cycle is worth
subtitle: Where Panda Industries' $8,000,000 went
bear: hourglass
voice: Gillian
spoken: shine
links: Working Capital Management: the chapter, its practice questions, and a simulation
---

## Profit, and no cash (hook)

```screen
# __@ti1* The cash conversion cycle__ counts the days without your cash
[left 38]
image working-capital-pipes 1:1 w=480
[right]
big @a1 It starts when you __@a1b pay your supplier__
big @a2 It ends when __@a2b your customer pays you__
--- @pan
# Panda Industries makes money, and it __@ti2=yellow cannot find it__
[left 38]
image camp-gear 1:1 w=460
[right]
table Panda Industries |
- @a Operating income | __@a3 $3,000,000__
- @b Tied up | ((@b2 $8,000,000))
- @c One day sooner | __@c2 $100,000__
```

The cash conversion cycle [ti1] is a number of days. [a1] It starts on the day you [a1b] pay your supplier, [a2] and it ends on the day that [a2b] your customer pays you. In between, your cash is gone. [pan] Panda Industries sells camping gear to stores. [a] It makes [a3] $3,000,000 a year, and this month, it can't [ti2] come up with the cash for a new line of backpacks. How does that happen? [b] It has [b2] $8,000,000 tied up, and none of it's in the bank. [c] But if its customers paid just one day sooner, it would have another [c2] $100,000. Not a day of profit. A day of cash. [title] In this video, we'll [trip] count the days, and [days] see where they come from. We'll [wall] put a price on each one. [levers] Then we'll take some out, [trap] watch for a trap, and [cost] see what that costs. [growth] We'll see why growing makes it worse, [minus] how a cycle can be negative, and [finance] who pays for the rest.

## Follow one tent (trip)

```screen
# In BAR, you __@ti0 put the days together__
buckets h=210
- @y1 ![three-folders] In FAR
  - @y1b You worked out __@y1c each one__
- @y2 ![working-capital-pipes] In BAR
  - @y2b You put them together, and then __@y2c* you change them__
--- @tent
# Follow one tent from __@ti1 the day it arrives__
timeline 0..135
- @t0 0 Day 0 ;; The tent arrives
- @t1 40 Day __@t1b* 40__ ;; Panda Industries pays for it
- @t2 90 Day __@t2b 90__ ;; A store buys it on credit
- @t3 135 Day __@t3b* 135__ ;; The store pays
- @t5 span gray 0..40 The supplier's money
- @t4 span green 40..135 Its own money: 95 days
--- @form
# Add two of them, and __@ti2* subtract the third__
table Panda Industries | Days
- @f1 Days inventory outstanding: on the shelf | __@f1b 90__
- @f2 Days sales outstanding: waiting for customers | __@f2b 45__
- (total) @f3 The operating cycle | __@f3b 135__
- @f4 Days payables outstanding: using the supplier's money | __@f4b=yellow (40)__
- (total) @f5 The cash conversion cycle | ((@f5b 95))
```

Some of this is from FAR. [y1] In FAR, you worked out days in inventory, days in receivables, and days in payables. [y1b] But you did [y1c] each one on its own. [y2] In BAR, [y2b] you [ti0] put them together, [y2c] and then you change them. [tent] So let's follow one tent. [t0] It gets to [ti1] the warehouse on day 0, and Panda doesn't pay for it yet. [t1] It pays its supplier on day [t1b] 40. [t2] The tent sits there until day [t2b] 90, and then a store buys it on credit. [t3] The store pays 45 days later, on day [t3b] 135. So how long was Panda's own money out? Not for all 135 days. For the first 40, [t5] the supplier was paying for that tent. [t4] After that, it was Panda. That's 95 days. [form] Here's how you get that on the exam. [f1] Start with days in inventory. That's [f1b] 90. [f2] Add days in receivables, [f2b] 45. [f3] Those two together are the operating cycle, [f3b] 135 days. [f4] [ti2] Then subtract days in payables, [f4b] 40. [f5] And that's the cash conversion cycle, [f5b] 95 days.

## Why the days are not the same (days)

```screen
# __@ti1 A day of what?__
buckets h=210
- @r0 ![register] Receivables are on the books __@r0b at the selling price__
  - @r1 Use a day of sales: // $36,500,000 ÷ 365 = ((@r1b $100,000))
- @i0 ![tagged-tents] Inventory and payables are on the books __@i0b at cost__
  - @i1 Use a day of cost of goods sold: // $25,550,000 ÷ 365 = ((@i1b $70,000))
--- @div
# Divide each balance __@ti2 by its own day__
table  | Balance | One day | Days
- @r2 Receivables | __@r2a $4,500,000__ | @r2b $100,000 | @r3 __@r3b 45__
- @i2 Inventory | __@i2a $6,300,000__ | @i2b $70,000 | @i3 __@i3b 90__
- @p2 Payables | __@p2a (2,800,000)__ | @p2b $70,000 | @p3 __@p3b (40)__
- (total) @z Tied up | ((@zb $8,000,000)) |  | 
--- @no
# Don't use sales __@ti3=yellow for all three__
[left 38]
image tagged-tents 1:1 w=440
[right]
table Panda Industries' inventory | Days
- @j1 $6,300,000 ÷ $100,000 of sales | __@j1b=yellow 63__
- @j2 $6,300,000 ÷ $70,000 of cost | __@j2b* 90__
text @j3 63 looks fine, but __@j3b=yellow it mixes price and cost__
```

Now where did those days come from? You take a balance, and you divide it by one day of something. The question is, [ti1] a day of what? [r0] Receivables are what customers owe, and they owe Panda [r0b] the selling price. [r1] So use a day of sales. That's the year's sales, divided by 365, or [r1b] $100,000. [i0] But the tents in the warehouse are on the books [i0b] at cost, and so is what Panda owes for them. [i1] So use a day of cost of goods sold, [i1b] $70,000. [div] Now [ti2] divide. [r2] Receivables are [r2a] $4,500,000. [r2b] At $100,000 a day, [r3] that's [r3b] 45 days. [i2] Inventory is [i2a] $6,300,000. [i2b] At $70,000 a day, [i3] that's [i3b] 90. [p2] And payables are [p2a] $2,800,000, [p2b] also at $70,000, [p3] so that's [p3b] 40. [z] Now look at the balances. Add the first two, take away the payables, and there's [zb] the $8,000,000. [no] And please don't use sales [ti3] for all three. [j1] If you divide the tents by a day of sales, you'll get [j1b] 63 days. [j3] That looks fine, and it's wrong. [j3b] You took a balance at cost, and you divided it by a day at the selling price. [j2] Use cost for both, and it's [j2b] 90.

## A strip for every day (wall)

```screen
# The $8,000,000 is __@ti1 95 days, side by side__
svg h=440
<path d="M19.7 368V152M31.0 368V152M42.4 368V152M53.7 368V152M65.1 368V152M76.4 368V152M87.8 368V152M99.1 368V152M110.5 368V152M121.8 368V152M133.2 368V152M144.5 368V152M155.9 368V152M167.2 368V152M178.5 368V152M189.9 368V152M201.2 368V152M212.6 368V152M223.9 368V152M235.3 368V152M246.6 368V152M258.0 368V152M269.3 368V152M280.7 368V152M292.0 368V152M303.4 368V152M314.7 368V152M326.1 368V152M337.4 368V152M348.8 368V152M360.1 368V152M371.5 368V152M382.8 368V152M394.2 368V152M405.5 368V152M416.9 368V152M428.2 368V152M439.6 368V152M450.9 368V152M462.3 368V152" fill="none" stroke="var(--ahead)" stroke-width="5" data-at="sup" data-fx="fade" />
<path d="M473.6 368V152M484.9 368V152M496.3 368V152M507.6 368V152M519.0 368V152M530.3 368V152M541.7 368V152M553.0 368V152M564.4 368V152M575.7 368V152M587.1 368V152M598.4 368V152M609.8 368V152M621.1 368V152M632.5 368V152M643.8 368V152M655.2 368V152M666.5 368V152M677.9 368V152M689.2 368V152M700.6 368V152M711.9 368V152M723.3 368V152M734.6 368V152M746.0 368V152M757.3 368V152M768.7 368V152M780.0 368V152M791.3 368V152M802.7 368V152M814.0 368V152M825.4 368V152M836.7 368V152M848.1 368V152M859.4 368V152M870.8 368V152M882.1 368V152M893.5 368V152M904.8 368V152M916.2 368V152M927.5 368V152M938.9 368V152M950.2 368V152M961.6 368V152M972.9 368V152M984.3 368V152M995.6 368V152M1007.0 368V152M1018.3 368V152M1029.7 368V152" fill="none" stroke="var(--quiet)" stroke-width="5" data-at="inv" data-fx="fade" />
<path d="M1041.0 368V60M1052.4 368V60M1063.7 368V60M1075.1 368V60M1086.4 368V60M1097.7 368V60M1109.1 368V60M1120.4 368V60M1131.8 368V60M1143.1 368V60M1154.5 368V60M1165.8 368V60M1177.2 368V60M1188.5 368V60M1199.9 368V60M1211.2 368V60M1222.6 368V60M1233.9 368V60M1245.3 368V60M1256.6 368V60M1268.0 368V60M1279.3 368V60M1290.7 368V60M1302.0 368V60M1313.4 368V60M1324.7 368V60M1336.1 368V60M1347.4 368V60M1358.8 368V60M1370.1 368V60M1381.5 368V60M1392.8 368V60M1404.1 368V60M1415.5 368V60M1426.8 368V60M1438.2 368V60M1449.5 368V60M1460.9 368V60M1472.2 368V60M1483.6 368V60M1494.9 368V60M1506.3 368V60M1517.6 368V60M1529.0 368V60M1540.3 368V60" fill="none" stroke="var(--green)" stroke-width="5" data-at="rec" data-fx="fade" />
<path d="M14 370H1546" stroke="var(--text)" stroke-width="4" />
<text class="ax" x="14" y="420" text-anchor="start">Day 0</text><text class="ax" x="467.9" y="420" text-anchor="middle">40</text><text class="ax" x="1035.3" y="420" text-anchor="middle">90</text><text class="ax" x="1546" y="420" text-anchor="end">Day 135</text>
<text x="241.0" y="124" text-anchor="middle" font-weight="500" data-at="sup" data-fx="fade">The supplier's money</text>
<text x="751.6" y="124" text-anchor="middle" font-weight="500" data-at="inv2" data-fx="fade">$70,000 a day</text>
<text x="1290.7" y="32" text-anchor="middle" font-weight="500" data-at="rec2" data-fx="fade">$100,000 a day</text>
--- @pays
# Panda Industries pays for __@ti2 the other 95__
table  | Days | One day | In all
- @m1 Inventory, after the supplier is paid | __@m1b 50__ | @m1d $70,000 | __@m1c $3,500,000__
- @m2 Receivables | __@m2b 45__ | @m2d $100,000 | __@m2c $4,500,000__
- (total) @m3 Tied up | 95 |  | ((@m3b $8,000,000))
text @m4 To get money back, __@m4b* take out some days__
```

Here's what that looks like. There's a strip for every day of the trip, and the height is how many dollars it takes. [sup] For the first 40 days, it's the supplier's money. [inv] Then it's Panda's, and every day takes [inv2] $70,000. [rec] Once the tents are sold, they turn into receivables, and now every day takes [rec2] $100,000. The strips get taller, because that's what the customer owes. [ti1] [pays] So [ti2] what does Panda pay for? [m1] The tents were there for 90 days, and the supplier paid for the first 40, so that leaves [m1b] 50. [m1d] At $70,000 a day, that's [m1c] $3,500,000. [m2] And there are [m2b] 45 days of receivables. [m2d] At $100,000, that's [m2c] $4,500,000. [m3] And there it is again, [m3b] $8,000,000. [m4] So if you want to get some of that money back, [m4b] you've got to take out some days. And it matters which ones you take.

## Take some days out (levers)

```screen
# There are __@ti1* three ways__ to shorten the cycle
cards h=250
- @c1 ![early-discount-saved] Collect sooner ;; From 45 days to 34: // __@c1b 11 days__
- @c2 ![tagged-tents] Hold less ;; From 90 days to 60: // __@c2b 30 days__
- @c3 ![calendar] Pay suppliers later ;; From day 40 to day 60: // __@c3b 20 days__
--- @free
# Each day is worth __@ti2 its own amount__
svg h=300
<path d="M19.7 230V76M31.0 230V76M42.4 230V76M53.7 230V76M65.1 230V76M76.4 230V76M87.8 230V76M99.1 230V76M110.5 230V76M121.8 230V76M133.2 230V76M144.5 230V76M155.9 230V76M167.2 230V76M178.5 230V76M189.9 230V76M201.2 230V76M212.6 230V76M223.9 230V76M235.3 230V76M246.6 230V76M258.0 230V76M269.3 230V76M280.7 230V76M292.0 230V76M303.4 230V76M314.7 230V76M326.1 230V76M337.4 230V76M348.8 230V76M360.1 230V76M371.5 230V76M382.8 230V76M394.2 230V76M405.5 230V76M416.9 230V76M428.2 230V76M439.6 230V76M450.9 230V76M462.3 230V76" fill="none" stroke="var(--ahead)" stroke-width="5" />
<path d="M473.6 230V76M484.9 230V76M496.3 230V76M507.6 230V76M519.0 230V76M530.3 230V76M541.7 230V76M553.0 230V76M564.4 230V76M575.7 230V76M587.1 230V76M598.4 230V76M609.8 230V76M621.1 230V76M632.5 230V76M643.8 230V76M655.2 230V76M666.5 230V76M677.9 230V76M689.2 230V76M700.6 230V76M711.9 230V76M723.3 230V76M734.6 230V76M746.0 230V76M757.3 230V76M768.7 230V76M780.0 230V76M791.3 230V76M802.7 230V76M814.0 230V76M825.4 230V76M836.7 230V76M848.1 230V76M859.4 230V76M870.8 230V76M882.1 230V76M893.5 230V76M904.8 230V76M916.2 230V76M927.5 230V76M938.9 230V76M950.2 230V76M961.6 230V76M972.9 230V76M984.3 230V76M995.6 230V76M1007.0 230V76M1018.3 230V76M1029.7 230V76" fill="none" stroke="var(--quiet)" stroke-width="5" />
<path d="M1041.0 230V10M1052.4 230V10M1063.7 230V10M1075.1 230V10M1086.4 230V10M1097.7 230V10M1109.1 230V10M1120.4 230V10M1131.8 230V10M1143.1 230V10M1154.5 230V10M1165.8 230V10M1177.2 230V10M1188.5 230V10M1199.9 230V10M1211.2 230V10M1222.6 230V10M1233.9 230V10M1245.3 230V10M1256.6 230V10M1268.0 230V10M1279.3 230V10M1290.7 230V10M1302.0 230V10M1313.4 230V10M1324.7 230V10M1336.1 230V10M1347.4 230V10M1358.8 230V10M1370.1 230V10M1381.5 230V10M1392.8 230V10M1404.1 230V10M1415.5 230V10M1426.8 230V10M1438.2 230V10M1449.5 230V10M1460.9 230V10M1472.2 230V10M1483.6 230V10M1494.9 230V10M1506.3 230V10M1517.6 230V10M1529.0 230V10M1540.3 230V10" fill="none" stroke="var(--quiet)" stroke-width="5" />
<path d="M1426.8 230V10M1438.2 230V10M1449.5 230V10M1460.9 230V10M1472.2 230V10M1483.6 230V10M1494.9 230V10M1506.3 230V10M1517.6 230V10M1529.0 230V10M1540.3 230V10" fill="none" stroke="var(--green)" stroke-width="6" data-at="l1!" data-fx="fade" />
<path d="M700.6 230V76M711.9 230V76M723.3 230V76M734.6 230V76M746.0 230V76M757.3 230V76M768.7 230V76M780.0 230V76M791.3 230V76M802.7 230V76M814.0 230V76M825.4 230V76M836.7 230V76M848.1 230V76M859.4 230V76M870.8 230V76M882.1 230V76M893.5 230V76M904.8 230V76M916.2 230V76M927.5 230V76M938.9 230V76M950.2 230V76M961.6 230V76M972.9 230V76M984.3 230V76M995.6 230V76M1007.0 230V76M1018.3 230V76M1029.7 230V76" fill="none" stroke="var(--green)" stroke-width="6" data-at="l2!" data-fx="fade" />
<path d="M473.6 230V76M484.9 230V76M496.3 230V76M507.6 230V76M519.0 230V76M530.3 230V76M541.7 230V76M553.0 230V76M564.4 230V76M575.7 230V76M587.1 230V76M598.4 230V76M609.8 230V76M621.1 230V76M632.5 230V76M643.8 230V76M655.2 230V76M666.5 230V76M677.9 230V76M689.2 230V76" fill="none" stroke="var(--green)" stroke-width="6" data-at="l3!" data-fx="fade" />
<path d="M473.6 230V76M484.9 230V76M496.3 230V76M507.6 230V76M519.0 230V76M530.3 230V76M541.7 230V76M553.0 230V76M564.4 230V76M575.7 230V76M587.1 230V76M598.4 230V76M609.8 230V76M621.1 230V76M632.5 230V76M643.8 230V76M655.2 230V76M666.5 230V76M677.9 230V76M689.2 230V76" fill="none" stroke="#fff" stroke-width="8" data-at="sp!" data-fx="fade" />
<path d="M473.6 230V76M484.9 230V76M496.3 230V76M507.6 230V76M519.0 230V76M530.3 230V76M541.7 230V76M553.0 230V76M564.4 230V76M575.7 230V76M587.1 230V76M598.4 230V76M609.8 230V76M621.1 230V76M632.5 230V76M643.8 230V76M655.2 230V76M666.5 230V76M677.9 230V76M689.2 230V76" fill="none" stroke="var(--ahead)" stroke-width="6" data-at="sp!" data-fx="fade" />
<text x="354.4" y="48" text-anchor="middle" font-weight="500" data-at="spl" data-fx="fade">The supplier's money</text>
<path d="M14 232H1546" stroke="var(--text)" stroke-width="4" />
<text class="ax" x="14" y="282" text-anchor="start">Day 0</text><text class="ax" x="467.9" y="282" text-anchor="middle">40</text><text class="ax" x="1035.3" y="282" text-anchor="middle">90</text><text class="ax" x="1546" y="282" text-anchor="end">Day 135</text>
table  | Days | One day | Cash freed
- @l1 Collect sooner | 11 | __@l1b $100,000__ | __@l1c $1,100,000__
- @l2 Hold less | 30 | __@l2b $70,000__ | __@l2c $2,100,000__
- @l3 Pay suppliers later | 20 | __@l3b $70,000__ | __@l3c $1,400,000__
--- @sum
# The plan frees __@ti3* more than half__ of the money
bridge h=480 $
- (start) @s0 Tied up now | 8000000
- @s1 green Collect sooner | -1100000
- @s2 green Hold less | -2100000
- @s3 green Pay later | -1400000
- (total) @s4 Still tied up | 3400000
--- @save
# So what is that __@ti4 worth in a year?__
[left 38]
image cash 1:1 w=440
[right]
table Panda Industries borrows less |
- @s5 Cash freed | __@s5b $4,600,000__
- @s6 What it pays to borrow | __@s6b 6%__
- (total) @s7 Interest saved each year | ((@s7b $276,000))
```

Panda has [ti1] three ways to do it. [c1] It can get its customers to pay sooner, in 34 days, not 45. That's [c1b] 11 days. [c2] It can keep fewer tents around, and go from 90 days to 60. That's [c2b] 30 days. [c3] Or it can pay its suppliers later, on day 60 and not on day 40. That's [c3b] 20 days. [free] So how much cash is that? [ti2] [l1] Start with the customers. Those are the tall strips, at [l1b] $100,000 a day. 11 of them are [l1c] $1,100,000. [l2] The inventory is 30 days, at [l2b] $70,000. That's [l2c] $2,100,000. [l3] And paying later is 20 days, also at [l3b] $70,000. That's [l3c] $1,400,000. Now, [sp] those strips are still there. It's just [spl] the supplier's money now. [sum] So let's add it up. [s0] Panda had $8,000,000 tied up. [s1] Take off 1.1 million for the customers, [s2] 2.1 for the inventory, [s3] and 1.4 for the supplier. [s4] Now it only needs $3,400,000. [ti3] More than half of the money is back. [save] And [ti4] what's that worth? [s5] It freed [s5b] $4,600,000. [s6] If Panda pays [s6b] 6% to borrow, [s7] then it saves [s7b] $276,000 of interest, every year.

## Don't multiply them all at once (trap)

```screen
# The cycle is now __@ti0* 34 days__
table Panda Industries | Before | After
- @n1 Days in inventory | 90 | @n1b __@n1c 60__
- @n2 Days in receivables | 45 | @n2b __@n2c 34__
- @n3 Days in payables | (40) | @n3b __@n3c (60)__
- (total) @n4 The cash conversion cycle | 95 | @n4b ((@n4c 34))
--- @alike
# 61 days, and they're __@ti1=yellow not all alike__
[left 38]
image scale 1:1 w=440
[right]
table The cycle is 61 days shorter | Cash freed
- @x1 All 61 at a day of sales | __@x1b=yellow $6,100,000__
- @x2 All 61 at a day of cost | __@x2b=yellow $4,270,000__
- (total) @x3 Each at its own day | ((@x3b $4,600,000))
```

So how long is the cycle now? [n1] Inventory went from 90 days [n1b] down to [n1c] 60. [n2] Receivables went from 45 [n2b] down to [n2c] 34. [n3] And payables went from 40 [n3b] up to [n3c] 60. [n4] So that's 60, plus 34, minus 60. [n4b] The new cycle is [n4c] 34 days, [ti0] and it was 95. [alike] And here's the trap. The cycle is 61 days shorter, so it's tempting [ti1] to multiply all 61 by the same thing. [x1] If you use a day of sales, you'll get [x1b] $6,100,000. [x2] If you use a day of cost, it's [x2b] $4,270,000. Plenty of people do one or the other, and they're both wrong. [x3] Only 11 of those days are days of sales. So do each one at its own amount, and then add. It's [x3b] $4,600,000.

## The days are not free (cost)

```screen
# None of those days come __@ti1=yellow for free__
buckets h=200
- @k1 ![early-discount-saved] Collect sooner
  - @k1b You may have to __@k1c offer a discount__
- @k2 ![empty-warehouse] Hold less
  - @k2b You order more often
  - @k2d You can __@k2c run out__
- @k3 ![waiting-bill] Pay suppliers later
  - @k3b You can __@k3c lose a discount__
  - @k3d The supplier __@k3e won't be happy__
```

And none of those days come [ti1] for free. [k1] If you want customers to pay sooner, [k1b] you may have to [k1c] give them a discount. [k2] If you hold fewer tents, [k2b] you'll order more often, [k2d] and sometimes you'll [k2c] run out. [k3] And if you pay late, [k3b] you could [k3c] lose a discount of your own, [k3d] and your supplier [k3e] won't be happy. We'll put prices on those in the next two videos.

## Growing makes it worse (growth)

```screen
# 20% more sales takes __@ti1* $1,600,000 more cash__
[left 38]
image growing-pains-stock 1:1 w=460
[right]
table Panda Industries | Now | 20% more sales
- @g1 Receivables | $4,500,000 | @g1b __@g1c $5,400,000__
- @g2 Inventory | 6,300,000 | @g2b __@g2c 7,560,000__
- @g3 Payables | (2,800,000) | @g3b __@g3c (3,360,000)__
- (total) @g4 Tied up | $8,000,000 | @g4b ((@g4c $9,600,000))
--- @quick
# If everything grows by 20%, __@ti3 so does the total__
stack max=9600000 Tied up now
- @q1 gray 8000000 $8,000,000
stack max=9600000 With 20% more sales, and the same days
- @q2 gray 8000000 $8,000,000
- @q3 green 1600000 __@q3b* $1,600,000__ ;; 20% of $8,000,000
--- @last
# That money is __@ti2 not coming back__ next month
[left 38]
image locked-fund 1:1 w=440
[right]
big @h1 It's tied up for as long as __@h1b sales stay that high__
big @h2 So pay for it with __@h2b* long-term money__
```

What happens if Panda has a great year? Say that sales go up 20%, and the days don't change. [g1] Customers still take 45 days to pay, but they owe more. [g1b] Receivables go up to [g1c] $5,400,000. [g2] [g2b] Inventory goes up to [g2c] $7,560,000. [g3] [g3b] Payables help, but they only go up to [g3c] $3,360,000. [g4] So now Panda has [g4b] [g4c] $9,600,000 tied up. That's [ti1] $1,600,000 more. [quick] And there's a quick way to get it. [q1] Panda had $8,000,000 tied up. [q2] If sales and costs both grow by 20%, and none of the days change, [ti3] then the whole thing grows by 20%, too. [q3] And 20% of $8,000,000 is [q3b] $1,600,000. That's how a company can grow itself right out of cash. [last] That money [ti2] isn't coming back next month. [h1] It's tied up for as long as [h1b] sales stay that high. [h2] So you'd pay for it with [h2b] long-term money.

## When suppliers pay for it all (minus)

```screen
# A cycle can be __@ti1* negative__
[left 38]
image supermarket 1:1 w=460
[right]
table A supermarket | Days
- @n1 Food on the shelf | __@n1b 20__
- @n2 Waiting for the card company | __@n2b 2__
- @n3 Using the supplier's money | __@n3b (45)__
- (total) @n4 The cash conversion cycle | ((@n4b (23)))
text @n5 The more it sells, __@n5b the more cash it has__
```

Now, it can go the other way. Take a supermarket. [n1] The food is on the shelf for [n1b] 20 days. [n2] Customers pay by card, so the money is there in [n2b] 2. [n3] And the supplier waits [n3b] 45 days. [n4] That's 22 minus 45, or [n4b] negative 23 days. [ti1] It has the customer's money for 23 days before it has to pay for the food. [n5] So for a business like that, growing [n5b] brings cash in.

## Who pays for the rest? (finance)

```screen
# How much does __@ti1 long-term money__ cover?
[left 62]
svg h=570 w=940
<rect data-at="perm" data-fx="fade" x="0" y="200" width="940" height="300" fill="var(--building)" />
<path data-at="seas" data-fx="fade" d="M0 200C218 190 400 80 627 80C790 80 860 130 940 146V200Z" fill="var(--tint)" />
<path d="M0 502H940" stroke="var(--text)" stroke-width="4" />
<text data-at="perm" data-fx="fade" x="627" y="420" text-anchor="middle">Always there</text>
<text data-at="seas" data-fx="fade" x="627" y="156" text-anchor="middle">Seasonal</text>
<path data-at="con!" data-fx="fade" d="M0 80H940" stroke="var(--text)" stroke-width="5" /><text data-at="con!" data-fx="fade" x="20" y="122" font-weight="500">Conservative</text>
<path data-at="mat!" data-fx="fade" d="M0 200H940" stroke="var(--text)" stroke-width="5" /><text data-at="mat!" data-fx="fade" x="20" y="242" font-weight="500">Matching</text>
<path data-at="agg!" data-fx="fade" d="M0 312H940" stroke="var(--text)" stroke-width="5" /><text data-at="agg!" data-fx="fade" x="20" y="354" font-weight="500">Aggressive</text>
<text class="ax" x="0" y="552">First quarter</text><text class="ax" x="627" y="552" text-anchor="middle">Third</text><text class="ax" x="940" y="552" text-anchor="end">Fourth</text>
[right]
list plain
- @mat Matching ;; What is __@mat3 always there__
- @con Conservative ;; __@con3 The season__, too
- @agg Aggressive ;; __@agg3=yellow Only some__ of what is always there
--- @rank
# More return, and __@ti2=yellow more risk__
[left 38]
image thin-ice-skater 1:1 w=440
[right]
table  | Current ratio | Return on equity
- @u1 Conservative | __@u1a 3.50__ | @u1b __@u1c 17.1%__
- @u2 Matching | 2.00 | @u2b 18.0%
- @u3 Aggressive | __@u3a=yellow 1.11__ | @u3b __@u3c 19.7%__
text @u4 The bank __@u4b=yellow may not renew__ a short-term loan
```

Whatever's still tied up, somebody has to finance it. [perm] Some of Panda's current assets are always there, even in its slowest quarter. [seas] The rest is seasonal. It builds up before the holidays, and then it turns back into cash. So how much should Panda cover with [ti1] long-term money? [mat] The matching approach covers what's [mat3] always there, and it borrows short term for the season. [con] A conservative company covers [con3] the season, too. [agg] And an aggressive one doesn't even do that. It covers [agg3] only some of what's always there, and it uses short-term loans for the rest. [rank] So who does best? [u1] The conservative one is the safest, with a current ratio of [u1a] 3.5. [u1b] But it pays for money that it doesn't always need, so it only earns [u1c] 17.1%. [u2] [u2b] Matching is in the middle. [u3] [u3b] The aggressive one earns the most, [u3c] 19.7%. It holds less cash and stock, and short-term money is usually cheaper. But look at its current ratio, [u3a] 1.11. [ti2] [u4] Its loans have to be renewed again and again. And one year, [u4b] the bank could say no.

## What a day is worth (recap)

```screen
# Ask what kind of day it is
recap
- @r1 :repeat: The cycle | @r1b Inventory plus receivables, __@r1c* minus payables__
- @r2 :users: A day of receivables | @r2b Worth __@r2c* a day of sales__
- @r3 :package: A day of the other two | @r3b Worth __@r3c* a day of cost__
- @r4 :calculator: More than one change | @r4b Price __@r4c* each one on its own__, and then add
- @r5 :trending-up: More sales | @r5b __@r5c* More cash tied up__, in most companies
- @r6 :scale: An aggressive strategy | @r6b __@r6c* More return__, and more risk
```

So, let's put it together. [r1] The cash conversion cycle [r1b] is inventory days, plus receivables days, [r1c] minus payables days. [r2] A day of receivables [r2b] is worth [r2c] a day of sales. [r3] A day of inventory, or a day of payables, [r3b] is worth [r3c] a day of cost. [r4] If more than one of them changes, [r4b] price [r4c] each one on its own, and then add. [r5] When sales go up, [r5b] [r5c] more cash gets tied up, in most companies. [r6] And if a company uses more short-term money, [r6b] it usually [r6c] earns more, and it has more to worry about.

## Where to go next (outro)

[links] [next] In the next video, Panda goes the other way. It gives its customers more time to pay, so that it can sell more. We'll find out if that's worth it. [date] Nice work getting through this one.
