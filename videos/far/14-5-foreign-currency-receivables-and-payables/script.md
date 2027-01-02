---
number: 14.5
title: Foreign currency // receivables and payables
subtitle: Why the same bill changes in dollars before anyone pays it
bear: globe
voice: Tegan
spoken: shine
links: Foreign Currency Issues: the chapter, practice questions, and a simulation
---

## A bill in another country's money (hook)

```screen
# A bill in __@ti1 another country's money__
[left 40]
image same-bill 4:3 w=600
[right]
list plain
- @h1 A payable: // __@h1b you pay it__ in euros, pounds, or yen
- @h2 A receivable: // __@h2b somebody pays you__ in them
- @h3 The bill __@h3b stays the same__
- @h4 What it is worth in dollars __@h4b* does not__
--- @net
# Netflix owed __@ti2 the same €1.3 billion__ every year
logo netflix
table One loan, due in 2027 | In dollars
- @n1 December 31, 2021 | __@n1b $1.48 billion__
- @n2 December 31, 2022 | __@n2b* $1.39 billion__
- @n3 December 31, 2023 | __@n3b* $1.43 billion__
small Rounded, from Netflix's Forms 10-K for 2022 and 2023
--- @gl
# A gain, then a loss, and __@ti3 not due until 2027__
logo netflix
buckets h=230
- @g1 ![movie-night] 2022: the euro got weaker
  - @g1b €1: from $1.14 __@g1x to $1.07__
  - @g1c A gain: __@g1d* $353 million__
- @g2 ![projector] 2023: the euro got stronger
  - @g2b €1: from $1.07 __@g2x to $1.10__
  - @g2c A loss: __@g2d=yellow* $176 million__
small For all of its euro debt, from Netflix's Forms 10-K for 2022 and 2023; the rates are our own division
```

A foreign currency payable is a bill that you have to pay in [ti1] another country's money. [h1] You owe [h1b] euros, or pounds, or yen. [h2] A receivable is the opposite: [h2b] somebody owes them to you. [h3] The bill [h3b] stays the same, [h4] but exchange rates move, so what it's worth in dollars [h4b] doesn't. And your books are in dollars. [net] Take Netflix. One of its loans was for [ti2] 1.3 billion euros, and that never changed. [n1] At the end of 2021, that was [n1b] $1.48 billion. [n2] A year later, it was [n2b] $1.39 billion, [n3] and a year after that, [n3b] $1.43 billion. [gl] And that shows up in income. [g1] In 2022, the euro got weaker: [g1b] from about $1.14 [g1x] to $1.07. So it would take fewer dollars to pay back all of Netflix's euro debt, [g1c] and that's a gain of [g1d] $353 million. [g2] In 2023, the euro got stronger again, [g2b] and went back up [g2x] to $1.10. [g2c] So Netflix had a loss of [g2d] $176 million. And [ti3] this loan wasn't due until 2027. [title] In this video, we'll see [counts] which deals count, and take one bill through its three dates: [record] the day you record it, [yearend] the end of the year, and [settle] the day you pay. Then we'll turn it around [sale] for a sale, borrow in euros [loan] with a loan, and read [quote] a rate that's written upside down. And we'll finish with [other] what goes somewhere else.

## Which deals count? (counts)

```screen
# Panda Industries does __@ti1 its business in dollars__
[left 38]
image chocolate-line 1:1 w=480
[right]
list plain
- @c1 It makes chocolate in the U.S.
- @c2 So the dollar is // __@c2b* its functional currency__
- @c3 A deal paid in other money is // __@c3b* a foreign currency transaction__
--- @three
# Look at __@ti2 what gets paid__, not at who is far away
table For Panda Industries | Foreign currency?
- @t1 A machine from Germany, paid for in euros | @t1b __@t1c* Yes__
- @t2 A sale to a shop in London, paid in dollars ;; The exchange rate is __@t2x the shop's problem__ | @t2b __@t2c=yellow* No__
- @t3 A loan from a bank in Chicago, repaid in euros | @t3b __@t3c* Yes__
```

So which deals does this apply to? [c1] Panda Industries makes chocolate in the U.S., and it does most of [ti1] its business in dollars. [c2] That makes the dollar [c2b] its functional currency. [c3] And any deal that will be paid in some other money is [c3b] a foreign currency transaction. [three] So try these three. [t1] It buys a machine from Germany, and it'll pay in euros. [t1b] [t1c] Yes. [t2] It sells chocolate to a shop in London, and the shop will pay in dollars. [t2b] [t2c] No. Panda knows exactly how many dollars it'll get. It's [t2x] the shop that has to worry about the exchange rate. [t3] And what about a loan from a bank in Chicago that has to be paid back in euros? [t3b] [t3c] Yes. The bank is American, but the debt is in euros. So [ti2] look at what gets paid, not at who's far away.

## Date 1: record it (record)

```screen
# An order is __@ti1 only a promise__
timeline 0..60 pad=60
- @o1 10 November 1 ;; Orders it // €1 is $1.08
- @o2 44 December 1 ;; It arrives // €1 is $1.10
text @o3 November 1: __@o3b=yellow* nothing to record__
text @o4 December 1: __@o4b* record it__, at that day's rate
--- @fob
# When is it yours? __@tf Read the seller's terms__
buckets h=230
- @f1 ![ship] Free on board (FOB) // shipping point
  - @f1b It is the buyer's __@f1c when it ships__
- @f2 ![delivery-truck] Free on board (FOB) // destination
  - @f2b It is the buyer's __@f2c* when it arrives__
--- @price
# On December 1, __@ti2 the machine arrives__
[left 38]
image choc-crate 1:1 w=480
[right]
list plain
- @p1 The price: __@p1b €100,000__
- @p2 The spot rate on December 1: // __@p2b $1.10 for a euro__
- @p3 In dollars: __@p3b* $110,000__
--- @ent
# Record both sides __@ti3 at the same rate__
journal December 1: €1 is $1.10
- @j1 Dr __@j1b Equipment__ | 110,000
- @j2 Cr __@j2b Accounts payable__ | 110,000
text @j3 From here on, __@j3b* only one of them moves__
```

[o1] Panda orders that machine on November 1, when a euro costs $1.08. [o3] And there's [o3b] nothing to record, because [ti1] an order is only a promise. [o2] The machine arrives on December 1, [o4] and that's the day [o4b] to record it. [fob] Why that day? You record it when it becomes yours, so [tf] read the seller's terms. [f1] With {FOB|F O B} shipping point, that's [f1b] the day that [f1c] it ships. [f2] With {FOB|F O B} destination, it's [f2b] the day that [f2c] it arrives, and that's what Panda has. [price] [p1] The price is [p1b] 100,000 euros. [p2] Now you need the spot rate, which is just that day's exchange rate. [ti2] On December 1, it's [p2b] $1.10 for a euro. [p3] So multiply, and it's [p3b] $110,000. [ent] [j1] Debit [j1b] equipment for $110,000, [j2] and credit [j2b] accounts payable, [ti3] both at that day's rate. Now, watch those two accounts. [j3] Because from here on, [j3b] only one of them moves.

## Date 2: the year ends (yearend)

```screen
# The bill moves, and __@ti1 the machine does not__
[left 44]
image bill-balloon 4:3 w=660
[right]
list plain
- @m1 The machine is __@m1b nonmonetary__: // it stays at __@m1c $110,000__
- @m2 The bill is __@m2b monetary__: // it is a fixed number of euros
- @m3 So use __@m3b* the rate on December 31__
--- @sorts
# So what moves, and __@ts what stays__?
buckets h=210
- @s4 ![cash] Monetary: it moves
  - @s4b Cash in a foreign currency
  - @s4c __@s4d* Receivables, payables, and loans__
- @s5 ![packages] Nonmonetary: it stays
  - @s5b Inventory and equipment
  - @s5c __@s5d=yellow* Anything paid for in advance__
--- @bars
# December 31: a euro is __@ti2 $1.16__
stack max=116000 The machine: still at $1.10 for a euro
- @s1 gray 110000 __@s1b $110,000__ ;; What it cost
stack max=116000 The bill: €100,000, now at $1.16 for a euro
- @s2 gray 110000 $110,000 ;; What it was
- @s3 green 6000 __@s3b* $6,000__ ;; More
--- @who
# Who loses, __@tw and why__?
cards h=230
- @v1 ![chocolate-line] Panda Industries // keeps its books in dollars ;; Needs more dollars: // __@v1b=yellow* a $6,000 loss__
- @v2 ![factory] The seller in Germany // keeps its books in euros ;; Gets the same €100,000: // __@v2b* no gain, no loss__
small @v3 €1 went from $1.10 to $1.16
--- @loss
# The loss counts now, __@ti3 before anything is paid__
journal December 31: €1 is $1.16
- @k1 Dr __@k1b Foreign currency transaction loss__ | 6,000
- @k2 Cr __@k2b Accounts payable__ | 6,000
text @k3 It goes __@k3b* in net income__
text @k4 __@k4b=yellow Not__ in other comprehensive income (OCI)
--- @which
# Which rate do you use __@ti4 on December 31__?
table Dollars for a euro | Rate | Use it?
- @w1 Spot rate on December 31 | $1.16 | @w1b __@w1c* Yes__
- @w2 Spot rate on January 30, when it pays | $1.13 | @w2b __@w2c=yellow* No__
- @w3 Forward rate on December 31, // for euros on January 30 | $1.17 | @w3b __@w3c=yellow* No__
```

Now the year ends, and Panda hasn't paid yet. So go back to those two accounts. [m1] The machine is [m1b] a nonmonetary item. It's a thing, and not an amount of money. It cost [m1c] $110,000, and it [ti1] stays there. [m2] But the bill is [m2b] a monetary item. It's a fixed number of euros, [m3] so you measure it again [m3b] at today's rate. [sorts] So before you touch anything, [ts] sort it. [s4] These items move, because they're a fixed number of euros: [s4b] cash, [s4c] [s4d] receivables, payables, and loans. [s5] And these stay: [s5b] inventory and equipment, [s5c] and [s5d] anything paid for in advance, like insurance. No more euros will change hands for that. [bars] On December 31, [ti2] a euro costs $1.16. [s1] The machine is [s1b] still $110,000. [s2] The bill was $110,000, too, [s3] and now it takes [s3b] $6,000 more to pay it. [who] So [tw] who loses here? [v3] The euro got stronger, [v1] so Panda needs more dollars for the same 100,000 euros. That's [v1b] a loss for Panda. [v2] And the seller? Its books are in euros, and it gets the same 100,000 as before, so it has [v2b] no gain at all. [loss] [k1] So debit [k1b] a foreign currency loss for $6,000, [k2] and credit [k2b] accounts payable, because Panda owes more dollars now. [k3] The loss goes [k3b] in net income, [ti3] even though Panda hasn't paid anything. [k4] It does [k4b] not go in other comprehensive income, or OCI. [which] And be careful [ti4] which rate you pick. [w1] It's the spot rate on December 31: [w1b] [w1c] $1.16. [w2] It isn't the $1.13 on the day that Panda pays, [w2b] [w2c] even if you know it by the time the statements go out. [w3] And it isn't the forward rate, [w3b] [w3c] which is a price that you can agree on today for euros that come later.

## Date 3: pay it (settle)

```screen
# On January 30, __@ti1 Panda Industries pays__
journal January 30: €1 is $1.13
- @j1 Dr __@j1b Accounts payable__ | 116,000
- @j2 Cr __@j2b Cash__ | 113,000
- @j3 Cr __@j3b* Foreign currency transaction gain__ | 3,000
text @j4 The euro got weaker, so the bill took __@j4b* fewer dollars__
--- @years
# Each year has __@ti2 its own part__
chart h=560 x=0..70 y=104000..120000:4000 $ xt="5 December 1, 35 December 31, 65 January 30"
- @y1 line dark 5,110000 35,116000 at=9,117600 to=21 ;; Year 1: $6,000 loss
- @y2 line green 35,116000 65,113000 at=47,118200 ;; Year 2: $3,000 gain
- @y0 (hl@y0b) dot dark 5,110000 at=8,107000 ;; €1 is $1.10: $110,000
- @y1 (hl@y1b) dot dark 35,116000 at=29,112000 ;; €1 is $1.16: $116,000
- @y3 (hl@y3b) dot green 65,113000 at=52,109400 ;; €1 is $1.13: $113,000
--- @trap
# What if a question asks __@ti3 for Year 2 alone__?
table The €100,000 bill | Dollars for a euro | Net income
- @r1 Year 1 | $1.10 to $1.16 | ($6,000)
- @r2 Year 2 | __@r2a $1.16 to $1.13__ | ((@r2b $3,000))
- @r3 (total) Both years | $1.10 to $1.13 | __@r3b=yellow ($3,000)__
text @r4 Start from __@r4b* the last balance sheet__, if there was one
```

On January 30, the euro is down to $1.13, and [ti1] Panda pays. [j1] Take [j1b] the whole bill off the books. It's there at $116,000. [j2] But buying the euros only takes [j2b] $113,000 in cash. [j3] So there's [j3b] a $3,000 gain. [j4] Why a gain? The euro got weaker, so the bill took [j4b] fewer dollars than the books said. [years] Here's the whole trip. [y0] It started at [y0b] $110,000. [y1] In Year 1, it went up to [y1b] $116,000, so there's a $6,000 loss. [y2] In Year 2, [y3] it came down to [y3b] $113,000, and that's a $3,000 gain. [ti2] Each year reports its own part. [trap] Now, what if a question asks [ti3] for Year 2 alone? [r1] The $6,000 loss was last year's. [r2] This year, the euro went [r2a] from $1.16 to $1.13, so the answer is [r2b] a $3,000 gain. [r3] If you go all the way back to the first rate, you get [r3b] a $3,000 loss, and that's for both years together. [r4] So start from [r4b] the last balance sheet, unless the deal came after it.

## A sale works the other way (sale)

```screen
# Now Panda Industries __@ti1 sells__
[left 38]
image london-sweets 1:1 w=480
[right]
list plain
- @a1 Chocolate for a shop in London: // __@a1b £50,000__
- @a2 November 15: __@a2b £1 is $1.30__
- @a3 Sales revenue: __@a3b* $65,000__
- @a4 That number __@a4b* never changes__
--- @rows
# Only __@ti2 the receivable__ moves
table £50,000 to collect | Dollars for a pound | Receivable | Net income
- @b1 November 15, the sale | $1.30 | __@b1b $65,000__ |
- @b2 December 31 | __@b2a $1.36__ | __@b2b $68,000__ | @b2c __@b2d* $3,000 gain__
- @b3 January 15, the shop pays | __@b3a $1.33__ | __@b3b $66,500__ | @b3c __@b3d=yellow* $1,500 loss__
--- @ren
# On January 15, __@tr the shop pays__
journal January 15: £1 is $1.33
- @y3 Dr __@y3b Cash__ | 66,500
- @y4 Dr __@y4b=yellow* Foreign currency transaction loss__ | 1,500
- @y5 Cr __@y5b Accounts receivable__ | 68,000
text @y6 The pound got weaker, so it brought in __@y6b=yellow* fewer dollars__
--- @ask
# Ask how many dollars you will __@ti3 get, or pay__
table If the foreign currency gets | Stronger | Weaker
- @q1 You will be paid in it | @q1b __@q1c* Gain__ | @q3 Loss
- @q2 You have to pay in it | @q2b __@q2c=yellow* Loss__ | @q3 Gain
--- @dol
# A weaker dollar is __@td a stronger foreign currency__
buckets h=230
- @u1 ![london-sweets] A receivable in pounds
  - @u1b Brings in more dollars: // __@u1c* a gain__
- @u2 ![choc-crate] A payable in euros
  - @u2b Takes more dollars: // __@u2c=yellow* a loss__
small The dollar gets weaker when €1 or £1 costs more dollars
```

Now turn it around. [ti1] Panda sells [a1] chocolate to a shop in London, and this time, the shop will pay in pounds: [a1b] 50,000 of them. [a2] On November 15, [a2b] a pound is $1.30, [a3] so Panda records [a3b] $65,000 of sales revenue. [a4] And that number [a4b] never changes. [rows] Only [ti2] the receivable moves. [b1] It starts at [b1b] $65,000. [b2] On December 31, the pound is up to [b2a] $1.36, so those pounds are worth [b2b] $68,000. [b2c] That's more dollars for Panda, so it has [b2d] a $3,000 gain. [b3] On January 15, the shop pays, and the pound is down to [b3a] $1.33. Panda gets [b3b] $66,500, [b3c] and that's [b3d] a $1,500 loss. [ren] On that day, when [tr] the shop pays, [y3] debit [y3b] cash for $66,500, [y4] debit [y4b] the loss, [y5] and take [y5b] the whole receivable off, at $68,000. [y6] The pound got weaker, so it brought in [y6b] fewer dollars than the books said. [ask] You don't have to memorize any of this. Just ask: how many dollars will I [ti3] get, or pay? [q1] Say that the pound gets stronger. If somebody's going to pay you pounds, [q1b] you'll get more dollars. [q1c] That's a gain. [q2] If you have to pay in pounds, [q2b] you'll need more dollars. [q2c] That's a loss. [q3] And if the pound gets weaker, both of those flip. [dol] A question may talk about the dollar instead. If the dollar gets weaker, that just means that [td] the other currency got stronger. [u1] So a receivable [u1b] brings in more dollars, [u1c] a gain, [u2] and a payable [u2b] takes more of them, [u2c] a loss.

## A loan in euros (loan)

```screen
# On October 1, Panda Industries __@ti1 borrows €1,000,000__
[left 38]
image banker 1:1 w=480
[right]
list plain
- @l0 From a bank in Germany, __@l0b at 6%__
- @l1 October 1: €1 is $1.10
- @l1a So it owes __@l1b* $1,100,000__
--- @more
# On December 31, it owes __@tm more dollars__
stack max=1160000 October 1: €1 is $1.10
- gray 1100000 $1,100,000
stack max=1160000 December 31: €1 is $1.16
- @l2 gray 1100000 $1,100,000
- @l3 green 60000 __@l3b=yellow* $60,000__ ;; Loss
text @l2 It owes __@l2b $1,160,000__ now
--- @three
# Interest builds up __@t3 a little every day__
timeline 0..60 pad=60
- @n0 5 October 1 ;; €1 is $1.10
- @n0 span green 5..55 Three months of interest
- @n0 55 December 31 ;; €1 is $1.16
text @n1 €1,000,000 × 6% × 3/12 = __@n2 €15,000__
text @n3 Interest expense: __@n3b* the average rate__, €1 is $1.11
--- @int
# The interest __@ti2 has two rates__
table Interest of €15,000 | Dollars for one euro | Amount
- @i1 Interest payable, at December 31's rate | $1.16 | __@i1b $17,400__
- @i2 Less: interest expense, __@i2c at the average rate__ | $1.11 | __@i2b (16,650)__
- @i3 (total) Foreign currency transaction loss | | ((@i3b $750))
```

A loan works like a bill. That's what Netflix has. Say that on October 1, [ti1] Panda borrows a million euros [l0] from a bank in Germany, [l0b] at 6%. [l1] A euro is $1.10, [l1a] so it owes [l1b] $1,100,000. [more] [l2] On December 31, at $1.16, it owes [l2b] $1,160,000. It needs [tm] more dollars to pay the same euros, [l3] so that's a loss of [l3b] $60,000. [three] [n0] A loan also has interest, and it builds up [t3] a little every day. [n1] For three months, that's [n2] 15,000 euros. [n3] So the expense uses [n3b] the average rate for those months, $1.11. [int] But the interest that Panda still owes is a payable, so [ti2] it has another rate. [i1] At December 31's $1.16, it's [i1b] $17,400. [i2] Take off the expense, [i2c] at the average rate, [i2b] $16,650. [i3] The other [i3b] $750 is one more foreign currency loss.

## A rate that's upside down (quote)

```screen
# A rate can be written __@ti1 two ways__
buckets h=230
- @d1 ![coins] Dollars for one euro
  - @d1b December 1: $1.10
  - @d1c Direct: __@d1d* multiply__
- @d2 ![cash] Yen for one dollar
  - @d2b December 1: ¥150
  - @d2c Indirect: __@d2d* divide__
--- @yen
# Panda Industries owes __@ti2 ¥4,800,000__
table A bill for wrapping paper | Yen for a dollar | In dollars
- @e1 December 1 | ¥150 | __@e1b $32,000__
- @e2 December 31 | ¥160 | __@e2b 30,000__
- @e3 (total) The bill takes fewer dollars: a gain | | ((@e3b $2,000))
--- @up
# The rate went up, and __@ti3=yellow the yen went down__
[left 38]
image seesaw 1:1 w=480
[right]
list plain
- @u1 A dollar buys __@u1b more yen__: // ¥150 on December 1, ¥160 on December 31
- @u2 So each yen is __@u2b=yellow* worth less__
- @u3 A weaker yen is good news // __@u3b* if you owe yen__
```

One more trap is in how a rate is written, and there are [ti1] two ways. [d1] So far, it's been dollars for one euro. [d1b] On December 1, that was $1.10. [d1c] That's a direct quote, and you [d1d] multiply. [d2] But you might get yen for one dollar, [d2b] such as 150. [d2c] That's an indirect quote, and you [d2d] divide. [yen] Say that Panda buys wrapping paper from Japan, and it owes [ti2] 4.8 million yen. [e1] On December 1, at 150 yen for a dollar, that's [e1b] $32,000. [e2] On December 31, the rate is 160, and the bill is down to [e2b] $30,000. [e3] So Panda has [e3b] a $2,000 gain. [up] Wait, the rate went up. Didn't the yen get stronger? [ti3] No, it's the opposite. [u1] A dollar buys [u1b] more yen now, [u2] and that means each yen is [u2b] worth less. [u3] And that's good news [u3b] for anyone who owes yen.

## What goes somewhere else (other)

```screen
# A bill, or __@ti1 a whole subsidiary__?
cards h=250
- @x1 ![invoice] __@x1b A bill in euros__ ;; Gain or loss: // __@x1c* net income__
- @x2 ![chocolate-shop] __@x2b A subsidiary in France__ // that does its business in euros ;; Translating its books: // __@x2c=yellow* OCI__
--- @fwd
# You can __@tl lock in a rate__ ahead of time
[left 38]
image handshake 1:1 w=480
[right]
list plain
- @f3 __@f3b A forward contract__: // agree today on a rate // for euros that come later
- @f4 That is called __@f4b hedging__
- @f5 Hedging and translation are in // __@f5b* Business Analysis and Reporting (BAR)__
```

Last, don't mix this up with something that sounds the same. [x1] A bill, or a loan, [x1b] in euros is what we've been doing, and the gain or loss is [x1c] in net income. [x2] But say that Panda owns [x2b] a company in France that does its business in euros. Then [ti1] a whole set of books has to be turned into dollars, and that adjustment goes [x2c] in OCI. [fwd] And what if Panda doesn't want to take a chance on the euro? It can [tl] lock in a rate. [f3] That's [f3b] a forward contract, [f4] and using one like that is [f4b] hedging. [f5] Both of these are taught in [f5b] BAR.

## The whole thing on one screen (recap)

```screen
# The bill moves, and __@z0 the rest stays__
recap
- @r1 :banknote: Does it count? | @r1b If it is __@z1* paid in another currency__
- @r2 :calendar-plus: The day of the deal | @r2b Record it at __@z2* that day's spot rate__
- @r3 :calendar-check: The end of the year | @r3b Move only __@z3* what is owed__
- @r4 :hand-coins: The day it is paid | @r4b Use __@z4* that day's rate__
- @r5 :scale: Gain, or loss? | @r5b Ask how many dollars // you will __@z5* get, or pay__
- @r6 :chart-column: Where it goes | @r6b __@z6* Net income__, each year its own part
```

Here's the whole thing on one screen. [r1] A deal counts if it'll be [r1b] [z1] paid in another currency. [r2] On the day of the deal, [r2b] record it at [z2] that day's spot rate. [r3] At the end of the year, [r3b] move only [z3] what's owed. [z0] The machine, and the sales revenue, stay where they are. [r4] On the day it's paid, [r4b] use [z4] that day's rate. [r5] To tell a gain from a loss, [r5b] ask how many dollars you'll [z5] get, or pay. [r6] And it all goes in [r6b] [z6] net income, each year with its own part.

## Where to go next (outro)

[links] So the bill never changes. What changes is how many dollars it takes to pay it. [next] In the next video, we'll go back to parents and subsidiaries, and fill in one consolidation worksheet from start to finish. [date] Enjoy the rest of your day.
