---
number: 6.4
title: What one day of // the cash cycle is worth
subtitle: The $8,000,000 that Panda cannot touch
bear: hourglass
question: MCQ-BAR-00364
links: Working Capital Management: the chapter, its practice questions, and a simulation
---

## Profit, and no cash (hook)

```screen
# Panda makes money, and it cannot find it
[left 48]
image warehouse 4:3 ;; A warehouse stacked to the ceiling with tents and coolers, and in front of it a manager at a small desk, looking into an empty cash box
[right]
table Panda Industries |
- @a Operating income | $3,000,000
- @b Tied up | $8,000,000
- (hl@h) @c One day sooner | $100,000
```

Panda Industries sells camping gear to stores. [a] It makes $3,000,000 a year, and this month, it can't come up with the cash for a new line of backpacks. How does that happen? [b] It has $8,000,000 tied up, and none of it's in the bank. [c] But if its customers paid just one day sooner, [h] it would have another $100,000. Not a day of profit. A day of cash. [title] In this video, we'll find those $8,000,000, and we'll put a price on every day.

## Follow one tent (trip)

```screen
# Panda's own money is out for 95 days
timeline 0..135
- @t0 0 Day 0 ;; The tent arrives
- @t1 40 Day 40 ;; Panda pays for it
- @t2 90 Day 90 ;; A store buys it
- @t3 135 Day 135 ;; The store pays
- @t4 span green 40..135 Panda's money: 95 days
eq @f 90 days of inventory + 45 of receivables - 40 of payables = ==@f+5 **95 days**==
```

In FAR, you learned to calculate these days one at a time. In BAR, you put them together, and then you change them. So follow one tent. [t0] It gets to the warehouse on day 0, and Panda doesn't pay for it yet. [t1] It pays its supplier on day 40. [t2] The tent sits there until day 90, and then a store buys it, on credit. [t3] The store pays 45 days later, on day 135. So how long was Panda's own money out? Not all 135 days. For the first 40, the supplier was paying for that tent. [t4] It was 95 days. [f] That's the cash conversion cycle. Days in inventory, plus days in receivables, minus days in payables.

## Why the days are not the same (days)

```screen
# Receivables run on sales, and the rest on cost
table  | Balance | One day | Days
- @r1 Receivables | $4,500,000 | @r2 $100,000 | @r3 45
- @i1 Inventory | $6,300,000 | @i2 $70,000 | @i3 90
- @p1 Payables | (2,800,000) | @p2 $70,000 | @p3 (40)
- (total) @z Tied up | $8,000,000 |  | 95
note @why Why not use sales for all three? ;; Inventory and payables are carried at cost
```

Now where did those days come from? You take the balance, and you divide it by one day of something. The question is, a day of what? [r1] Receivables are what customers owe, and they owe Panda the selling price. [r2] So use a day of sales. That's $100,000, [r3] and you get 45 days. [i1] But the tents in the warehouse aren't on the books at the selling price. They're there at cost. [i2] So use a day of cost of goods sold. That's $70,000, [i3] and it's 90 days. [p1] And payables are what Panda owes for those same tents, [p2] so that's cost, too. [p3] 40 days. [why] If you use sales for all three, you'll get a number that looks fine, and it's wrong. [z] Add the first two balances, take away the payables, and there's the $8,000,000.

## A strip for every day (wall)

```screen
# The $8,000,000 is 95 days, side by side
svg h=390
<path d="M36 320V173M48 320V173M60 320V173M72 320V173M84 320V173M96 320V173M108 320V173M120 320V173M132 320V173M144 320V173M156 320V173M168 320V173M180 320V173M192 320V173M204 320V173M216 320V173M228 320V173M240 320V173M252 320V173M264 320V173M276 320V173M288 320V173M300 320V173M312 320V173M324 320V173M336 320V173M348 320V173M360 320V173M372 320V173M384 320V173M396 320V173M408 320V173M420 320V173M432 320V173M444 320V173M456 320V173M468 320V173M480 320V173M492 320V173M504 320V173" fill="none" stroke="var(--ahead)" stroke-width="5" data-at="sup" data-fx="fade" />
<path d="M516 320V173M528 320V173M540 320V173M552 320V173M564 320V173M576 320V173M588 320V173M600 320V173M612 320V173M624 320V173M636 320V173M648 320V173M660 320V173M672 320V173M684 320V173M696 320V173M708 320V173M720 320V173M732 320V173M744 320V173M756 320V173M768 320V173M780 320V173M792 320V173M804 320V173M816 320V173M828 320V173M840 320V173M852 320V173M864 320V173M876 320V173M888 320V173M900 320V173M912 320V173M924 320V173M936 320V173M948 320V173M960 320V173M972 320V173M984 320V173M996 320V173M1008 320V173M1020 320V173M1032 320V173M1044 320V173M1056 320V173M1068 320V173M1080 320V173M1092 320V173M1104 320V173" fill="none" stroke="var(--quiet)" stroke-width="5" data-at="inv" data-fx="fade" />
<path d="M1116 320V110M1128 320V110M1140 320V110M1152 320V110M1164 320V110M1176 320V110M1188 320V110M1200 320V110M1212 320V110M1224 320V110M1236 320V110M1248 320V110M1260 320V110M1272 320V110M1284 320V110M1296 320V110M1308 320V110M1320 320V110M1332 320V110M1344 320V110M1356 320V110M1368 320V110M1380 320V110M1392 320V110M1404 320V110M1416 320V110M1428 320V110M1440 320V110M1452 320V110M1464 320V110M1476 320V110M1488 320V110M1500 320V110M1512 320V110M1524 320V110M1536 320V110M1548 320V110M1560 320V110M1572 320V110M1584 320V110M1596 320V110M1608 320V110M1620 320V110M1632 320V110M1644 320V110" fill="none" stroke="var(--green)" stroke-width="5" data-at="rec" data-fx="fade" />
<path d="M30 322H1650" stroke="var(--text)" stroke-width="4" />
<text class="ax" x="30" y="372" text-anchor="start">Day 0</text>
<text class="ax" x="510" y="372" text-anchor="middle">40</text>
<text class="ax" x="1110" y="372" text-anchor="middle">90</text>
<text class="ax" x="1650" y="372" text-anchor="end">Day 135</text>
<text x="270" y="145" text-anchor="middle" font-weight="500" data-at="sup" data-fx="fade">Supplier's money</text>
<text x="810" y="145" text-anchor="middle" font-weight="500" data-at="inv" data-fx="fade">Inventory: $70,000 a day</text>
<text x="1380.0" y="82" text-anchor="middle" font-weight="500" data-at="rec" data-fx="fade">Receivables: $100,000 a day</text>
table  | Panda's days | One day | In all
- @m1 Inventory | 50 | $70,000 | $3,500,000
- @m2 Receivables | 45 | $100,000 | $4,500,000
```

Here's what that looks like. There's a strip for every day of the cycle, and the height is how many dollars it takes. [sup] For the first 40 days, it's the supplier's money. [inv] Then it's Panda's, and every day takes $70,000. [rec] Once the tents are sold, they turn into receivables, and now every day takes $100,000. The strips get taller, because that's what the customer owes. [m1] So Panda is paying for 50 days of inventory, [m2] and 45 days of receivables. If you want to get some of that money back, you've got to take out some strips. And it matters which ones you take.

## Take some days out (try)

```screen
# What are the other two worth?
[left 60]
table The plan | From | To | Cash freed
- @d1 Collect sooner | 45 | 34 | @d1b $1,100,000
- @d2 Hold less | 90 | 60 | 
- @d3 Pay suppliers later | 40 | 60 | 
[right]
countdown Days saved × what one day is worth
```

Panda has three ways to do it. [d1] It can get its customers to pay sooner, in 34 days, not 45. That's 11 days, and they're the tall ones. [d1b] 11 times $100,000 is $1,100,000. [d2] It can keep fewer tents around, and go from 90 days to 60. [d3] Or it can pay its suppliers later, on day 60 and not on day 40. How much cash would those two free up? [stop] Stop the video here, and work it out. [pause 8]

## $4,600,000 back (freed)

```screen
# The plan frees more than half of the money
svg h=390
<path d="M36 320V173M48 320V173M60 320V173M72 320V173M84 320V173M96 320V173M108 320V173M120 320V173M132 320V173M144 320V173M156 320V173M168 320V173M180 320V173M192 320V173M204 320V173M216 320V173M228 320V173M240 320V173M252 320V173M264 320V173M276 320V173M288 320V173M300 320V173M312 320V173M324 320V173M336 320V173M348 320V173M360 320V173M372 320V173M384 320V173M396 320V173M408 320V173M420 320V173M432 320V173M444 320V173M456 320V173M468 320V173M480 320V173M492 320V173M504 320V173" fill="none" stroke="var(--ahead)" stroke-width="5" />
<path d="M516 320V173M528 320V173M540 320V173M552 320V173M564 320V173M576 320V173M588 320V173M600 320V173M612 320V173M624 320V173M636 320V173M648 320V173M660 320V173M672 320V173M684 320V173M696 320V173M708 320V173M720 320V173M732 320V173M744 320V173M756 320V173M768 320V173M780 320V173M792 320V173M804 320V173M816 320V173M828 320V173M840 320V173M852 320V173M864 320V173M876 320V173M888 320V173M900 320V173M912 320V173M924 320V173M936 320V173M948 320V173M960 320V173M972 320V173M984 320V173M996 320V173M1008 320V173M1020 320V173M1032 320V173M1044 320V173M1056 320V173M1068 320V173M1080 320V173M1092 320V173M1104 320V173" fill="none" stroke="var(--quiet)" stroke-width="5" />
<path d="M1116 320V110M1128 320V110M1140 320V110M1152 320V110M1164 320V110M1176 320V110M1188 320V110M1200 320V110M1212 320V110M1224 320V110M1236 320V110M1248 320V110M1260 320V110M1272 320V110M1284 320V110M1296 320V110M1308 320V110M1320 320V110M1332 320V110M1344 320V110M1356 320V110M1368 320V110M1380 320V110M1392 320V110M1404 320V110M1416 320V110M1428 320V110M1440 320V110M1452 320V110M1464 320V110M1476 320V110M1488 320V110M1500 320V110M1512 320V110M1524 320V110M1536 320V110M1548 320V110M1560 320V110M1572 320V110M1584 320V110M1596 320V110M1608 320V110M1620 320V110M1632 320V110M1644 320V110" fill="none" stroke="var(--quiet)" stroke-width="5" />
<path d="M1524 320V110M1536 320V110M1548 320V110M1560 320V110M1572 320V110M1584 320V110M1596 320V110M1608 320V110M1620 320V110M1632 320V110M1644 320V110" fill="none" stroke="var(--green)" stroke-width="6" data-at="l1!" data-fx="fade" />
<path d="M756 320V173M768 320V173M780 320V173M792 320V173M804 320V173M816 320V173M828 320V173M840 320V173M852 320V173M864 320V173M876 320V173M888 320V173M900 320V173M912 320V173M924 320V173M936 320V173M948 320V173M960 320V173M972 320V173M984 320V173M996 320V173M1008 320V173M1020 320V173M1032 320V173M1044 320V173M1056 320V173M1068 320V173M1080 320V173M1092 320V173M1104 320V173" fill="none" stroke="var(--green)" stroke-width="6" data-at="l2!" data-fx="fade" />
<path d="M516 320V173M528 320V173M540 320V173M552 320V173M564 320V173M576 320V173M588 320V173M600 320V173M612 320V173M624 320V173M636 320V173M648 320V173M660 320V173M672 320V173M684 320V173M696 320V173M708 320V173M720 320V173M732 320V173M744 320V173" fill="none" stroke="var(--green)" stroke-width="6" data-at="l3!" data-fx="fade" />
<path d="M30 322H1650" stroke="var(--text)" stroke-width="4" />
<text class="ax" x="30" y="372" text-anchor="start">Day 0</text>
<text class="ax" x="510" y="372" text-anchor="middle">40</text>
<text class="ax" x="1110" y="372" text-anchor="middle">90</text>
<text class="ax" x="1650" y="372" text-anchor="end">Day 135</text>
<text x="1584.0" y="82" text-anchor="middle" font-weight="500" data-at="l1!" data-fx="fade">$1,100,000</text>
<text x="930" y="145" text-anchor="middle" font-weight="500" data-at="l2!" data-fx="fade">$2,100,000</text>
<text x="630" y="145" text-anchor="middle" font-weight="500" data-at="l3!" data-fx="fade">$1,400,000</text>
[left 50]
note @sum 61 days, and $4,600,000 ;; At 6%, that saves $276,000 a year
[right]
note @trap 61 × $100,000 = $6,100,000? ;; No. Only 11 of those days are worth $100,000.
--- @cost
# None of those days come for free
table To get a day back | You may have to
- @k1 Collect sooner | <Give customers a discount
- @k2 Hold less | <Order more often, and sometimes run out
- @k3 Pay later | <Lose a discount, and upset the supplier
```

[l1] Here are the 11 days that we already took out. [l2] The inventory is 30 days, at $70,000 each. That's $2,100,000. [l3] Paying later is 20 days, at $70,000. That's $1,400,000. Those strips are still there. It's just the supplier's money now. [sum] Add up all three, and it's $4,600,000. If Panda pays 6% to borrow, that saves $276,000 of interest a year. [trap] Here's the trap. The cycle got 61 days shorter, so it's tempting to multiply 61 by $100,000. But only 11 of those days are days of sales. Do each one at its own rate, and then add. [cost] And none of this is free. [k1] If you want customers to pay sooner, you may have to give them a discount. [k2] If you hold fewer tents, sometimes you'll run out. [k3] And if you pay late, you could lose a discount of your own, and your supplier won't be happy. We'll put prices on those in the next two videos.

## Growing makes it worse (growth)

```screen
# 20% more sales takes $1,600,000 more cash
stack max=9600000 Tied up today
- @g1 gray 8000000 $8,000,000
stack max=9600000 With 20% more sales, and the same 95 days
- @g2 gray 8000000 $8,000,000
- @g3 green 1600000 $1,600,000 ;; More to finance
note @g4 This need does not go away ;; So pay for it with long-term money
```

What happens if Panda has a great year? [g1] Say that sales go up 20%, and the days don't change. [g2] There are still 95 strips, but every one of them is 20% taller. [g3] So Panda needs another $1,600,000, just to stay where it is. That's how a company can grow itself right out of cash. [g4] And that money isn't coming back next month. It's tied up for as long as the sales stay that high.

## Who pays for the rest? (finance)

```screen
# How much of it does long-term money cover?
[left 50]
svg h=570 w=820
<rect data-at="perm" data-fx="fade" x="0" y="200" width="820" height="300" fill="var(--building)" />
<path data-at="seas" data-fx="fade" d="M0 200C190 190 350 80 547 80C690 80 750 130 820 146V200Z" fill="var(--tint)" />
<path d="M0 502H820" stroke="var(--text)" stroke-width="4" />
<text data-at="perm" data-fx="fade" x="547" y="420" text-anchor="middle">Always there</text>
<text data-at="seas" data-fx="fade" x="547" y="156" text-anchor="middle">Seasonal</text>
<path data-at="con!" data-fx="fade" d="M0 80H820" stroke="var(--text)" stroke-width="5" /><text data-at="con!" data-fx="fade" x="20" y="122" font-weight="500">Conservative</text>
<path data-at="mat!" data-fx="fade" d="M0 200H820" stroke="var(--text)" stroke-width="5" /><text data-at="mat!" data-fx="fade" x="20" y="242" font-weight="500">Matching</text>
<path data-at="agg!" data-fx="fade" d="M0 312H820" stroke="var(--text)" stroke-width="5" /><text data-at="agg!" data-fx="fade" x="20" y="354" font-weight="500">Aggressive</text>
<text class="ax" x="0" y="552">First quarter</text><text class="ax" x="547" y="552" text-anchor="middle">Third</text><text class="ax" x="820" y="552" text-anchor="end">Fourth</text>
[right]
table  | Current ratio | Return on equity
- @con2 Conservative | 3.50 | 17.1%
- @mat2 Matching | 2.00 | 18.0%
- @agg2 Aggressive | 1.11 | 19.7%
```

Whatever's still tied up, somebody has to finance it. [perm] Some of Panda's current assets are always there, even in its slowest quarter. [seas] The rest is seasonal. It builds up before the holidays, and then it turns back into cash. So how much of this should Panda cover with long-term money? [mat] The matching approach covers what's always there, and it borrows short term for the season. [mat2] That's Panda now. [con] A conservative company covers all of it with long-term money. [con2] It's very safe, and it pays for money that it doesn't always need. [agg] An aggressive company uses short-term loans even for some of what's always there. It also keeps less cash and stock around to begin with. And short-term money is usually cheaper, [agg2] so it earns the most. But some of that debt never gets paid off. It gets renewed. And one year, the bank could say no.

## What a day is worth (recap)

```screen
# Ask what kind of day it is
recap
- @r1 A day of receivables | @r1b A day of sales
- @r2 A day of inventory | @r2b A day of cost
- @r3 A day of payables | @r3b A day of cost, and you subtract it
- @r4 A more aggressive strategy | @r4b More return, and more risk
```

So, let's put it together. [r1] A day of receivables [r1b] is worth a day of sales. [r2] A day of inventory [r2b] is worth a day of cost. [r3] So is a day of payables, [r3b] but that one works in your favor, so you subtract it. [r4] And if a company borrows more of it short term, [r4b] it usually earns more, and it has more to worry about.

## One from the book (question)

Now one from the book. Kodiak Partners has sales, cost of goods sold, and three balances. Before you divide anything, work out what one day is worth. You'll need two of those. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Two kinds of days, and then one cycle
[left 56]
table Balance ÷ one day | Days
- @a Receivables ;; $3,200,000 ÷ $80,000 | @a2 40
- @b Inventory ;; $4,800,000 ÷ $60,000 | @b2 80
- @c Payables ;; $2,100,000 ÷ $60,000 | @c2 (35)
- (total) @d Cash conversion cycle | 85
[right]
answers
- @x1 74 days ;; All three at a day of sales
- @ok 85 days
- @x2 98 days ;; Receivables at a day of cost
- @x3 120 days ;; Forgets the payables
```

[a] Kodiak's sales are $80,000 a day, and receivables go with sales. [a2] That's 40 days. [b] Cost of goods sold is $60,000 a day, so inventory is [b2] 80 days. [c] Payables go with cost, too, [c2] and that's 35. [d] 40 plus 80, minus 35, [ok] is 85 days. [x1] If you got 74, you used sales for everything. [x2] 98 is what you get if you divide the receivables by cost. [x3] And 120 is the operating cycle. That's the whole trip, before you take out the days that the supplier paid for.

## Where to go next (outro)

[links] The full chapter is free on cpabear.com, along with practice questions and a simulation where you change a cycle like this one. [next] In the next video, Panda goes the other way. It gives its customers more time to pay, so that it can sell more. We'll find out if that's worth it. [date] See you there.
