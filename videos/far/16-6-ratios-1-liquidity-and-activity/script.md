---
number: 16.6
title: Ratios 1: // liquidity and activity
subtitle: Can it pay its bills, and how fast does cash come back?
bear: hourglass
voice: Wren
spoken: shine
links: Financial Ratio Analysis: the chapter and its practice questions
---

## What ratios tell you (hook)

```screen
# A ratio __@ti1 compares two numbers__
[left 38]
image calculator-tape 1:1 w=480
[right]
big Two questions about a company
list plain
- @liq __@liq2* Liquidity__ // Can it pay its bills?
- @act __@act2* Activity__ // How fast does its money come back?
--- @cos
# How long do goods __@ti2 wait to be sold__?
logo costco | @sig kay-jewelers
columns h=420 lines=1
- (legend) green Days in inventory, about
- @cos1 Costco | ((@cos2=black 26))
- @sig Signet, which owns Kay | ((@sig2 172))
small We worked these out from Costco's and Signet's Forms 10-K for fiscal 2026
--- @why
# A good number __@ti3* depends on the business__
cards h=290
- @fd ![grocery-aisle] {costco} ;; Food __@fd2 cannot wait__
- @dm ![jeweler] {kay-jewelers} ;; Diamonds __@dm2 can__
text @cmp Compare a company with __@cmp2* others like it__
```

A ratio takes two numbers from a company's statements, and [ti1] compares them. The ones in this video ask two questions. [liq] [liq2] Liquidity ratios ask if a company can pay its bills. [act] [act2] Activity ratios ask how fast its money comes back. [cos] For example, how long do goods [ti2] wait before somebody buys them? We worked it out for two real companies. [cos1] At Costco, it's about [cos2] 26 days. [sig] At Signet, the company that owns the jewelry stores Kay, {Zales|Zails}, and Jared, it's about [sig2] 172. [why] Does that mean Signet is badly run? No. A good number [ti3] depends on the business. [fd] Food [fd2] can't wait, [dm] and diamonds [dm2] can. [cmp] So compare a company with [cmp2] others like it. [title] In this video, we'll check if one company [liquid push] can pay its bills. Then we'll count the days that its money is gone: [collect] first its customers, then [stock] its goods and its suppliers. We'll [cycle shorter] put those together, and finish with [plant] the rest of its assets, and [lifo] a choice that changes the ratios.

## Three ratios, each one stricter (liquid)

```screen
# Panda Industries __@ti1 made money__ this year
[left 38]
image bamboo-chairs 1:1 w=500
[right]
big It makes bamboo chairs, // and sells them to shops
list plain
- @ni Net income: __@ni2 $220,000__
- @su Its suppliers want to be paid, // and __@su2=yellow it is short of cash__
--- @has
# What could it __@ti2 use to pay them__?
cards h=210
- @c1 ![cash] __@c1b $90,000__ ;; Cash and // securities
- @c2 ![invoice] __@c2b $450,000__ ;; Net receivables
- @c3 ![chair-pile] __@c3b $600,000__ ;; Inventory
- @c4 ![insurance] __@c4b $60,000__ ;; Prepaid // expenses
--- @cur
# The current ratio __@ti5 looks safe__
stack max=1200 Current assets: __@r0b $1,200,000__
- @cur+0.3 green 1200
stack max=1200 Current liabilities: __@r0c $600,000__
- @r0 gray 600
eq @r1 Current ratio: $1,200,000 ÷ $600,000 | @r1n = ((@r1n+0.2 2.00))
--- @bar
# But it __@ti6=yellow* has to sell the chairs first__
svg h=560
<text x="0" y="64" data-at="bar">Current ratio</text><text x="0" y="106" class="ax" data-at="bar">Everything</text>
<bar x="460" y="22" width="820" class="gray" data-at="bar" /><text x="460" y="140" class="ax" data-at="bar">$1,200,000</text><text x="1330" y="76" data-at="bar+0.3">2.00</text>
<text x="0" y="234" data-at="r2">Quick ratio</text><text x="0" y="276" class="ax" data-at="r2" hl="r2b">No inventory, no prepaids</text>
<bar x="460" y="192" width="369" class="gray" data-at="r2" /><text x="460" y="310" class="ax" data-at="r2l">$540,000</text><text x="1330" y="246" data-at="r2n" ring="r2n+0.2">0.90</text>
<text x="0" y="404" data-at="r3">Cash ratio</text><text x="0" y="446" class="ax" data-at="r3" hl="r3b">No receivables, either</text>
<bar x="460" y="362" width="62" class="gray" data-at="r3" /><text x="460" y="480" class="ax" data-at="r3">$90,000</text><text x="1330" y="416" data-at="r3n" ring="r3n+0.2">0.15</text>
<g data-at="bar+0.6"><path d="M870 0V500" fill="none" style="stroke:var(--text)" stroke-width="3" stroke-dasharray="10 9" /><text x="870" y="548" text-anchor="middle">Current liabilities, $600,000</text></g>
--- @hi
# Is higher __@ti3 always better__?
buckets h=230
- @lo1 ![bills] Too low
  - @lo2 It may __@lo2b=yellow not cover the bills__
- @hi1 ![cash-chest] Very high
  - @hi2 Money may sit there // and __@hi2b=yellow earn very little__
```

Panda Industries makes bamboo chairs, and it sells them to shops. It [ti1] made money this year, [ni] [ni2] $220,000. [su] But its suppliers want to be paid, and [su2] it's short of cash. [has] What could it [ti2] use to pay them? [c1] There's [c1b] $90,000 of cash and securities. [c2] Shops owe it [c2b] $450,000, net of the allowance. [c3] It has [c3b] $600,000 of inventory, [c4] and [c4b] $60,000 of prepaid expenses, such as insurance. [cur] Its current assets add up to [r0b] $1,200,000. [r0] Its current liabilities are [r0c] $600,000. [r1] Divide the two, and the current ratio is [r1n] 2.00. That's two dollars for every dollar of bills, so [ti5] it looks safe. [bar] But Panda [ti6] has to sell the chairs first, and prepaid insurance doesn't pay any bills. [r2] So the quick ratio [r2b] leaves both of them out. It counts only [r2l] $540,000, so it's [r2n] 0.90. Below one is a warning. Panda can't cover its bills unless it sells some chairs. [r3] The cash ratio is the strictest. It [r3b] leaves out the receivables, too, and it's only [r3n] 0.15. [hi] So is higher [ti3] always better? [lo1] If it's too low, [lo2] the company may [lo2b] not cover its bills. [hi1] But if it's very high, [hi2] money may sit there and [hi2b] earn very little.

## A ratio that one payment can raise (push)

```screen
# It __@ti1 pays its suppliers__ on December 31
[left 38]
image check 1:1 w=480
[right]
big @p0 Panda Industries pays // __@p0b $60,000__ of what it owes
text @p6 What happens to __@p6b* its current ratio__?
--- @pay
# Both sides go down, and __@ti4* the ratio goes up__
table Panda Industries | Before | Pays | After
- @p1 Current assets | $1,200,000 | ((@p1b=black (60,000))) | $1,140,000
- @p2 Current liabilities | 600,000 | ((@p2b=black (60,000))) | 540,000
- (total) @p5 Working capital | $600,000 | | __@p5b $600,000__
- @p3 Current ratio | ((@p3b=black 2.00)) | | ((@p4 2.11))
--- @bel
# Below 1.0, __@ti2=yellow* it goes the other way__
table The same $60,000 payment | Before | After | The ratio
- @b1 With $1,200,000 of current assets | 2.00 | 2.11 | __@b1b Goes up__
- @b2 With only $500,000 | ((@b2b=black 0.83)) | ((@b2c=black 0.81)) | __@b2d=yellow Goes down__
text @b3 Borrowing cash for a few months __@b3b does the reverse__
--- @ocf
# One ratio uses __@ti3 the cash that came in__
stack max=600 Current liabilities __@x0* at year-end__: $600,000
- @x1 green 300 __@x1b $300,000__ ;; Cash from operations this year
- @x2 (hatch) 300 $300,000 ;; __@x2b=yellow Not covered__
eq @x3 Operating cash flow ratio: | @x3 $300,000 ÷ $600,000 | @x4 = ((@x4+0.2 0.50))
```

Now, what can change this ratio? On December 31, Panda [ti1] pays its suppliers [p0] some of what it owes them, [p0b] $60,000. [p6] What does that do to [p6b] the current ratio? [pay] [p1] Current assets go down [p1b] by $60,000, [p2] and current liabilities do, too, [p2b] by the same amount. [p5] Working capital is the first minus the second, so it's [p5b] still $600,000. [p3] But the ratio was [p3b] 2.00, and now it's $1,140,000 over $540,000, or [p4] about 2.11. [ti4] It went up. [bel] That's because it [b1] started above one. [b1b] Take the same amount off both sides, and it rises. [b2] Say that Panda had only half a million of current assets. Then the ratio starts [b2b] at 0.83, and the same payment takes it to [b2c] 0.81. [ti2] It goes the other way, [b2d] down. [b3] And borrowing cash for a few months [b3b] does the reverse. [ocf] Another ratio looks at [ti3] the cash that came in during the year. [x1] Panda's operations brought in [x1b] $300,000. [x3] Divide that by its current liabilities [x0] at year-end, not the average, [x4] and you get 0.50. [x2] A whole year of cash leaves half of the bills [x2b] not covered.

## How long customers take to pay (collect)

```screen
# The shops __@ti1 pay later__
[left 38]
image chairs-on-credit 1:1 w=500
[right]
list plain
- @s1 Credit sales this year: __@s1b $3,650,000__
- @s2 ÷ 365 days = __@s2b $10,000__ a day
- @s3 What the shops owed, // on average: __@s3b* $400,000__
--- @d1
# __@ti2 40 days__ of sales are waiting
blocks 40 ;; $10,000 for each day | 40 days
- @d1+0.5 green 40
eq @d2 $400,000 ÷ $10,000 a day | @d3 = ((@d3+0.2 40 days))
text @d4 __@d4b* Days sales outstanding__, or DSO: __@d6 lower is better__
text @d5 If it goes up, shops are __@d5b=yellow paying more slowly__
--- @turn
# Turnover __@ti3 gets you there, too__
table | Panda Industries | Result
- @t1 __@t1b Receivable turnover__ ;; Net credit sales ÷ average net receivables | $3,650,000 ÷ $400,000 | @t2 ((@t2+0.2=black 9.125 times))
- @t3 __@t3b Days sales outstanding__ ;; 365 ÷ turnover | 365 ÷ 9.125 | @t4 ((@t4+0.2 40 days))
text @cr Cash sales __@cr2=yellow stay out__ of both
--- @avg
# Why use __@ti4 the average__?
chart h=420 x=0..12 y=300000..500000:50000 $ xt="0 January 1, 12 December 31"
- @o1 line dark 0,350000 12,450000 at=5.4,362000 to=4.4 ;; What the shops owed
- @o1 dot dark 0,350000
- @o2 dot dark 12,450000
- @o3 hline green 400000 at=0.8,416000 ;; Average: $400,000
text @o4 Sales come __@o4b* all year__, and a balance is __@o4c* only one day__
text @o5 Use the average, __@o5b* unless the question gives you something else__
```

Why is Panda short of cash? Start with its customers. The shops take the chairs now, and [ti1] pay later. [s1] Panda sold [s1b] $3,650,000 on credit this year. [s2] Divide by 365, and that's [s2b] $10,000 a day. [s3] On average, the shops owed it [s3b] $400,000. [d1] [d2] At $10,000 a day, that's [ti2] [d3] 40 days of sales that haven't been paid for. [d4] It's called [d4b] days sales outstanding, or DSO. [d6] A lower number is better, because the cash comes back sooner. [d5] If it goes up, the shops are [d5b] paying more slowly. [turn] Turnover [ti3] gets you there, too. [t1] For [t1b] receivable turnover, divide net credit sales by the average net receivables. [t2] The shops pay a little over nine times a year. [t3] For [t3b] the days, divide 365 by that, [t4] and it's 40 again. [cr] Cash sales [cr2] stay out, unless net sales are all that a question gives you. [avg] And why [ti4] the average? [o1] On January 1, the shops owed $350,000, [o2] and on December 31, $450,000. [o4] Sales come in [o4b] all year, but a balance is [o4c] only one day. [o3] So [o5] to compare the two, use the average, $400,000, [o5b] unless the question gives you something else.

## How long the goods wait (stock)

```screen
# Goods are counted __@ti1* at cost__
[left 38]
image chair-pile 1:1 w=500
[right]
list plain
- @c1 Cost of goods sold: __@c1b $2,190,000__
- @c2 ÷ 365 days = __@c2b $6,000__ a day
--- @inv
# The chairs __@ti4 wait 90 days__
columns h=300 $ lines=1
- @inv+0.3 gray January 1 | 480000
- @i0 gray December 31 | 600000
- @i1 green Average | ((@i1b 540000))
eq @i2 $540,000 ÷ $6,000 a day | @i2b = ((@i2b+0.2 90 days))
text @i3 __@i3b* Inventory turnover__: cost of goods sold ÷ average inventory // = __@i3c about 4 times__ a year. If it falls, goods may __@i4=yellow be getting old__
--- @trap
# Don't divide by __@ti2=yellow* sales__
table Average inventory, $540,000 | In one day | Days
- @w1 Cost, over __@w1b cost__ | $6,000 | ((@w1c 90))
- @w2 Cost, over __@w2b=yellow selling price__ | $10,000 | ((@w2c=black 54))
text @w3 With the second one, the chairs seem // to __@w3b=yellow sell faster than they do__
--- @sup
# How long do __@ti3 its suppliers__ wait?
[left 38]
image bamboo-truck 1:1 w=500
[right]
big @p0 __@p0b* Days payables outstanding__, // or DPO
list plain
- @p1 It owes them $180,000 // __@p1b* at the end of the year__
- @p2 $180,000 ÷ $6,000 a day // = __@p2b* 30 days__
--- @bal
# Which balance __@ti5 do you use__?
table | The balance | Divided by
- @g1 Days sales outstanding | Average receivables | __@g1b Sales__ a day
- @g2 Days in inventory | Average inventory | __@g2b Cost__ a day
- @g3 Days payables outstanding | __@g3b=yellow* Ending__ payables | Cost a day
text @g4 The exam may call some of these __@g4b* liquidity ratios__, too
```

Now, how long do the chairs wait for a buyer? It works the same way, but goods are counted [ti1] at cost. [c1] Panda's cost of goods sold was [c1b] $2,190,000. [c2] That's [c2b] $6,000 a day. [inv] Inventory went from $480,000 [i0] to $600,000, [i1] so the average is [i1b] $540,000. [i2] At $6,000 a day, the chairs [ti4] wait [i2b] 90 days. [i3] [i3b] Inventory turnover is the cost of goods sold over the average inventory, [i3c] about four times a year. If that falls, some goods may [i4] be getting old. [trap] Be careful not to divide by [ti2] sales here. [w1] Inventory is on the books at cost, so compare it with [w1b] cost, and you get [w1c] 90. [w2] If you compare it with [w2b] the selling price, you get [w2c] 54. [w3] Then the chairs seem to [w3b] sell faster than they do. [sup] And [ti3] its suppliers wait, too. [p0] That's [p0b] days payables outstanding, or DPO. [p1] Panda owes them $180,000 [p1b] at the end of the year. [p2] At $6,000 a day, that's [p2b] 30 days. [bal] So [ti5] which balance do you use? [g1] For customers, average receivables, over [g1b] sales a day. [g2] For the goods, average inventory, over [g2b] cost a day. [g3] But for suppliers, it's [g3b] the ending payables, unless a question gives you the average. [g4] And the exam may call some of these [g4b] liquidity ratios, too.

## The days its cash is gone (cycle)

```screen
# Follow __@ti1 one load of bamboo__
cards h=240
- @k0 ![bamboo-truck] __@k0b Day 0__ ;; It arrives, // on credit
- @k1 ![check] __@k1b Day 30__ ;; The supplier // gets paid
- @k2 ![chair-shop] __@k2b Day 90__ ;; A shop buys // the chairs
- @k3 ![cash] __@k3b Day 130__ ;; The shop pays
--- @ln
# Its cash is gone for __@ti2* 100 days__
timeline 0..130 pad=150
- @ln 0 Day 0 ;; Buys
- @ln 30 Day 30 ;; Pays
- @ln 90 Day 90 ;; Sells
- @ln 130 Day 130 ;; Collects
- @g1 span gray row=2 0..90 In inventory, 90
- @g2 span gray row=2 90..130 Collecting, 40
- @g3 span green row=1 30..130 Cash is gone
eq @f1 90 + 40 | @f2 - 30 | @f3 = ((@f3+0.2 100 days))
text @f4 This is __@f4b* the cash conversion cycle__
--- @wt
# That's why __@ti3 it is short of cash__
[left 38]
image waiting-bill 1:1 w=500
[right]
list plain
- @wt1 It makes money __@wt1b on every chair__
- @wt2 But it waits __@wt2b=yellow* 100 days__ // to get its cash back
```

Now let's [ti1] follow one load of bamboo. [k0] On [k0b] day 0, it arrives, and Panda buys it on credit. [k1] On [k1b] day 30, Panda pays the supplier. [k2] But the chairs don't sell until [k2b] day 90, [k3] and the shop doesn't pay for them until [k3b] day 130. [ln] So Panda is waiting for its money from day 30 to day 130. That's [ti2] 100 days. [f4] It's called [f4b] the cash conversion cycle, and the formula is just this picture. [g1] [f1] Take the days in inventory, [g2] and add the days to collect. [f2] Then subtract the days that the supplier waited. [g3] [f3] 90 plus 40, minus 30, is 100. [wt] So that's why [ti3] Panda is short of cash. [wt1] It makes money [wt1b] on every chair, [wt2] but it waits [wt2b] 100 days to get its cash back.

## How to make it shorter (shorter)

```screen
# Which of these __@ti1 would help__?
table Panda Industries could | What changes | The cycle
- @o1 Give shops 60 days to pay | It collects later | @o1n! __@o1n+0.2=yellow Longer__
- @o2 Keep more chairs, to be safe | They wait longer | @o2n! __@o2n+0.2=yellow Longer__
- @o3 Pay suppliers early, for a discount | Cash leaves sooner | @o3n! __@o3n+0.2=yellow Longer__
- @o4 Pay suppliers after 45 days, not 30 | Cash leaves later | @o4n! __@o4n+0.2* Shorter__
text @o5 Pay too late, and suppliers __@o5b=yellow may not like it__
--- @amz
# Amazon collects __@ti2* before it pays__
logo amazon
[left 38]
image packages 1:1 w=480
[right]
big @q1 "We seek to turn inventory quickly // and collect from consumers // __@q2=line before our payments to vendors__ // __@q3=line and sellers become due.__"
small Amazon's Form 10-K for 2025
--- @neg
# So its cycle is __@ti3 below zero__
logo amazon
timeline 0..125 pad=150
- @a0 0 Day 0 ;; Buys
- @a1 37 About day 37 ;; Sells
- @a2 69 About day 69 ;; Collects
- @a3 125 About day 125 ;; Pays
- @a4 span green 69..125 It has the cash
eq @a5 Cash conversion cycle: | @a5 about ((@a6 minus 56 days))
text @a7 Its payables __@a7b=yellow include more than goods__, so 125 is __@a8=yellow too high__
small We worked it out from Amazon's Form 10-K for 2025
```

Panda could do four things. Which one [ti1] would help? [o1] It could give the shops 60 days to pay. They may buy more, [o1n] but the cycle is longer. [o2] It could keep more chairs, to be safe. [o2n] Longer, too. [o3] It could pay its suppliers early, to get a discount. That may be worth it, but the cash leaves sooner, [o3n] so it's longer. [o4] Or it could take 45 days to pay them, not 30. [o4n] That one makes it shorter. [o5] But if it pays too late, its suppliers [o5b] may not like it. [amz] Now look at Amazon. It [ti2] collects before it pays. [q1] Its annual report says that it wants to collect from customers [q2] before its payments to vendors and [q3] sellers are due. [neg] We worked out the days from its 2025 statements. [a0] Say that the goods come in on day 0. [a1] They sell on about day 37, [a2] and the customer's money is there by about day 69. [a3] But the bill isn't paid until about day 125. [a4] So Amazon has the cash first, [a5] and its cycle is about [a6] minus 56 days. That's [ti3] below zero. [a7] Its payables [a7b] include more than goods, so 125 is [a8] too high. It's the minus sign that matters.

## How hard the other assets work (plant)

```screen
# Turnover works for __@ti1 all of its assets__
[left 38]
image assets 1:1 w=500
[right]
big __@v1* Total asset turnover__
list plain
- @v2 __@v2b Net sales__ ÷ average total assets
- @v3 $3,650,000 ÷ $1,825,000
- @v4 = __@v4+0.2* 2.0 times__
--- @u0
# Now only __@ti2 the property and equipment__
[left 38]
image bamboo-saw 1:1 w=500
[right]
big __@u1* Fixed asset turnover__
list plain
- @u2 Net sales ÷ average net fixed assets
- @u3 $3,650,000 ÷ $730,000 = __@u4* 5.0 times__
- @u5 If it is low, // __@u5b=yellow some machines may not be used__
```

Turnover works for [ti1] all of a company's assets, too. [v1] Total asset turnover asks how much it sells for each dollar of them. [v2] So this time, use [v2b] sales. [v3] Panda's assets were $1,825,000 on average, [v4] and it sold two dollars of chairs for each dollar of them. [u0] [u1] Fixed asset turnover does that with [ti2] [u2] only the property and equipment. [u3] Panda has an average of $730,000 of those, so it's [u4] five. [u5] If that number is low, the company may have machines [u5b] that nobody is using.

## When the inventory method differs (lifo)

```screen
# Say that bamboo __@ti4 costs more every month__
columns h=400 $ lines=2
- @l1 green January's load // __@l1b In inventory__ | 1000
- @l2 gray June's load // Sold | 1200
- @l3 gray December's load // On LIFO, __@l3b sold first__ | 1400
--- @look
# LIFO leaves __@ti1* old costs__ in inventory
table When prices are rising | LIFO, next to FIFO
- @m1 Cost of goods sold | @m1b __@m1b+0.2 Higher__
- @m2 Inventory | @m2b __@m2b+0.2 Lower__
- @m3 Inventory turnover | @m3b __@m3b+0.2* Higher__
- @m4 Current ratio | @m4b __@m4b+0.2 Lower__
--- @bear
# To compare them, __@ti2 go back to FIFO__
table Bear Co. | LIFO | LIFO reserve | FIFO
- @n1 Cost of goods sold | $660,000 | @n1b ((@n1c=black (20,000))) | @n1d $640,000
- @n2 Average inventory | 110,000 | @n2b ((@n2c=black 50,000)) | @n2d 160,000
- (total) @n3 Turnover | ((@n3b=black 6.0)) | | @n3c ((@n3d 4.0))
text @n0 The reserve went from __@n0b $40,000__ to __@n0c $60,000__
--- @cst
# Costco uses LIFO, __@ti3 in the United States__
logo costco
[left 38]
image grocery-aisle 1:1 w=480
[right]
list plain
- @z1 On FIFO, its inventory // __@z1b could look larger__
- @z2 So its 26 days // __@z2b could look longer__
- @z3 Before you compare two companies, // __@z3b* check the method__
```

One more thing can change a ratio, even if the business is the same. Say that bamboo [ti4] costs more every month: [l1] $1,000 a load in January, [l2] $1,200 in June, [l3] and $1,400 in December. LIFO treats the newest load as [l3b] the first one sold, so what's left [l1b] in inventory is January's. [look] So LIFO leaves [ti1] old costs in inventory. [m1] Cost of goods sold is [m1b] higher, [m2] and inventory is [m2b] lower. [m3] Turnover divides one by the other, so it looks [m3b] higher, [m4] and the current ratio looks [m4b] lower. [bear] To compare a LIFO company with the others, [ti2] go back to FIFO. Bear Co. makes chairs, too. [n3] On LIFO, its turnover is [n3b] 6. [n0] Its LIFO reserve, the difference in inventory between the two methods, went from [n0b] $40,000 to [n0c] $60,000. [n1] For cost of goods sold, [n1b] subtract [n1c] the increase, $20,000, [n1d] [n2] and for the average inventory, [n2b] add [n2c] the average reserve, $50,000. [n2d] [n3c] Now it's [n3d] 4. So Bear isn't selling faster. It only counts differently. [cst] Remember Costco? It [ti3] uses LIFO in the United States. [z1] On FIFO, its inventory [z1b] could look larger, [z2] and its 26 days [z2b] could look longer. [z3] So before you compare two companies, [z3b] check the method.

## The whole thing on one screen (recap)

```screen
# First what it has, then how long it takes
recap
- @r1 :wallet: Current, quick, cash | @r1b Each one __@r1c* leaves out more__
- @r2 :store: Days sales outstanding (DSO) | @r2b Average receivables ÷ __@r2c* sales a day__
- @r3 :armchair: Days in inventory | @r3b Average inventory ÷ __@r3c* cost a day__
- @r4 :truck: Days payables outstanding (DPO) | @r4b __@r4c* Ending__ payables ÷ cost a day
- @r5 :refresh-cw: Cash conversion cycle | @r5b __@r5c* Add two, subtract one__
- @r6 :layers: LIFO | @r6b __@r6c* Go back to FIFO__ to compare
```

Here's the whole thing. [r1] The current, quick, and cash ratios: [r1b] each one [r1c] leaves out more. [r2] For DSO, divide the average receivables [r2b] by [r2c] sales a day. [r3] For days in inventory, divide the average inventory [r3b] by [r3c] cost a day. [r4] For DPO, use [r4b] [r4c] the ending payables. [r5] For the cash conversion cycle, [r5b] [r5c] add the first two, and subtract the third. [r6] And if a company uses LIFO, [r6b] [r6c] go back to FIFO before you compare it.

## Where to go next (outro)

[links] So a company can make money on every sale, and still run out of cash while it waits. [next] In the next video, we'll use ratios to ask who paid for a company's assets, and what its owners earn on their part.
