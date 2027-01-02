---
number: 6.2
title: Trading and available-for-sale // debt securities
subtitle: Same bond, same profit, different years
bear: balloons
voice: Boyd
spoken: shine
links: Investments: the chapter, practice questions, and simulations
---

## Two labels for a bond (hook)

```screen
# A company puts __@ti1 a label__ on every bond it buys
[left 38]
image bond 1:1 w=480
[right]
list plain
- @h1 __@h1b* Trading__: it plans to sell soon
- @h2 __@h2b* Available for sale__ (AFS): it might sell
- @h3 The label decides __@h3b when a change in // the price reaches net income__
--- @svb
# Silicon Valley Bank's AFS securities __@ti2 lost value__
logo svb
stack max=28.6
- @s1 gray 28.6 __@s1b $28.6 billion__ ;; What they cost
stack max=28.6
- @s2 gray 26.1 __@s2b $26.1 billion__ ;; Fair value, on the balance sheet
- @s3 (hatch) 2.5 __@s3b=yellow $2.5 billion__
small Rounded, before tax, at December 31, 2022, from SVB Financial Group's Form 10-K
--- @net
# Net income __@ti3 did not show it__
logo svb
table | 2022
- @n1 Net income | ((@n1c $1.6 billion))
- @n2 __@n2b* Other comprehensive income (OCI)__ | ((@n2c ($1.9 billion)))
- @n3 (double) __@n3b=arrow Comprehensive loss__ | ((@n3c ($0.3 billion)))
text @n4 Nearly all of that OCI came from securities it __@n4b had not sold__
small Rounded, after tax, from SVB Financial Group's Form 10-K for 2022
--- @sold
# Then the bank __@ti4 sold them__
logo svb
[left 38]
image failed-bank 1:1 w=460
[right]
big @m1 __@m1b March 8, 2023__: nearly all sold
list plain
- @m2 A loss of about __@m2b $1.8 billion__, after tax
- @m3 It had to go __@m3b* in net income__ now
- @m4 March 10: the bank __@m4b was closed__
small SVB Financial Group's Form 8-K of March 8, 2023, and the FDIC, March 10, 2023
```

When a company buys a bond, it gives the bond [ti1] a label. [h1] [h1b] Trading means that it plans to sell soon. [h2] [h2b] Available for sale, or AFS, means that it might sell. [h3] And the label decides [h3b] when a change in the bond's price reaches net income. [svb] At the end of 2022, Silicon Valley Bank had a lot of AFS securities. [s1] They'd cost [s1b] $28.6 billion, [s2] and now they were worth [s2b] $26.1 billion. [s3] So they'd [ti2] lost [s3b] $2.5 billion. [net] But look at [ti3] net income. [n1] That year, the company still made [n1c] $1.6 billion. [n2] The loss went to [n2b] other comprehensive income, or OCI, [n4] because the bank [n4b] hadn't sold those securities. After tax, OCI was [n2c] a loss of $1.9 billion. [n3] Add the two, and [n3b] the total was [n3c] a loss of $0.3 billion. [sold] Then, on [m1] [m1b] March 8, 2023, the bank said that it had [ti4] sold nearly all of them, [m2] and lost about [m2b] $1.8 billion after tax. [m3] Once they're sold, the loss goes [m3b] in net income. [m4] Two days later, the bank [m4b] was closed. [title] In this video, we'll take one bond through [trading] both [afs] labels, and [sale] sell it. Then we'll see [credit] which losses can't [limits] wait, and what changes with [discount] a discount, or [moves] a new label.

## One bond, two plans (plan)

```screen
# Panda Industries __@ti1 buys a bond__
[left 38]
image bamboo-bond 1:1 w=500 | @p1 Panda Industries
[right]
list plain
- @p2 It makes __@p2b bamboo furniture__
- @p3 It has __@p3b $100,000__ of extra cash
- @p4 It pays __@p4b the face amount__ for a bond
--- @lab
# __@ti2 The plan__ decides the label
cards h=230
- @l1 ![share-price] __@l1b* Trading__ ;; Sell soon, for a profit // on the price
- @l2 ![waiting-suitcase] __@l2b* Available for sale__ ;; Hold it for now, // and maybe sell
- @l3 ![safe] Held to maturity ;; Keep it to the end: // __@l3b the next video__
--- @price
# Here is what __@ti3 the price__ does
chart h=500 x=0..2.4 y=80000..110000:10000 $ xt="0 Bought, 1 Year 1 ends, 2 Sold in Year 2"
- @c1 line dark 0,100000 0.25,98500 0.5,96000 0.75,92000 1,90000 1.25,92500 1.5,95500 1.75,101000 2,104000 dur=3
- @c1 dot dark 0,100000 at=0.1,103500 ;; $100,000
- (hl@c2b) @c2 dot dark 1,90000 at=0.88,85500 ;; $90,000
- (hl@c3b) @c3 dot dark 2,104000 at=2.06,105500 ;; $104,000
- @c6! arrow 1,98200 1,91200 ;; $10,000 drop
text @c4 Both labels: __@c4b* fair value__ on the balance sheet, and __@c5b interest__ in income
```

Panda Industries [p1] [p2] makes [p2b] bamboo furniture. [p3] It has [p3b] $100,000 of extra cash, [ti1] so it buys a bond, [p4] and pays [p4b] the face amount. What will it do with that bond? [lab] [ti2] The plan decides the label. [l1] If Panda wants to sell soon, for a profit on the price, it's [l1b] trading. [l2] If it'll hold the bond for now, but it might sell, it's [l2b] available for sale. [l3] There's a third plan, to keep the bond to the end, and that's [l3b] the next video. [price] Here's what [ti3] the price does. [c1] Panda pays $100,000. [c2] At the end of Year 1, the bond is worth [c2b] $90,000. [c3] Then the price comes back, and in Year 2, Panda sells for [c3b] $104,000. [c4] Under both labels, the balance sheet shows [c4b] fair value, and [c5b] interest is income. So what's different? [c6] Only where that $10,000 drop goes.

## Trading: the change counts now (trading)

```screen
# It bought this bond __@ti0 for its price__
[left 38]
image share-price 1:1 w=460
[right]
list plain
- @tp1 The plan: __@tp1b a quick profit__ on the price
- @tp2 So when the price changes, // the change __@tp2b* belongs in net income__
--- @jn
# The loss goes __@ti1 in net income__
journal December 31, Year 1
- @j1 Dr __@j1b* Unrealized holding loss (net income)__ | 10,000
- @j2 Cr __@j2b Investment in trading securities__ | 10,000
list plain
- @j2c The bond is now __@j2d at $90,000__
- @j3 __@j3b Unrealized__: the bond has not been sold yet
- @j4 For trading, __@j4b* the loss counts now__
--- @last
# Year 2 starts from __@ti2 the $90,000__
chart h=500 x=-0.6..2.6 y=80000..110000:10000 $ xt="0 Bought, 1 Year 1 ends, 2 Sold"
- @g1 hline gray 90000
- line dark 0,100000 1,90000 2,104000 dur=1
- dot dark 0,100000
- (hl@g4) dot dark 1,90000 at=0.88,85500 ;; $90,000
- (hl@g5) dot dark 2,104000 at=1.62,106500 ;; $104,000
- (hl@g6) @g1 span -0.06,99300 -0.06,90700 ;; $10,000 loss
- @g2! span 2.06,90700 2.06,103300 dx=26 anchor=start ;; $14,000 gain
text @g3 From cost, it is only __@g3b=yellow* $4,000__
--- @where
# Where trading __@ti3 shows up__
[left 34]
image share-price 1:1 w=400
[right]
table Trading | Year 1 | Year 2
- @w1 Balance sheet, at fair value | ((@w1b $90,000)) | Sold
- @w2 Net income | ((@w2b ($10,000))) | ((@w3b $14,000))
- @w4 OCI | $0 | $0
text @w5 It is __@w5b usually a current asset__
```

Start with trading. Panda bought this bond [ti0] for its price. [tp1] The plan is to make [tp1b] a quick profit, [tp2] so when the price changes, that change [tp2b] belongs in net income right away. [jn] At the end of Year 1, the price is down by $10,000, and that loss goes [ti1] in net income. [j1] Debit [j1b] an unrealized loss. [j2] Credit [j2b] the investment, [j2c] and that takes it down [j2d] to $90,000. [j3] [j3b] Unrealized means that Panda hasn't sold the bond yet. [j4] For trading, that doesn't matter: [j4b] the loss counts now. [last] In Year 2, Panda sells for $104,000. Where do you start counting? From [ti2] the $90,000 on the books. [g1] Year 1 already has a loss of $10,000, [g2] so Year 2 has a gain of $14,000. [g3] If you count from cost, you get [g3b] $4,000, and you forget [g6] that loss. The exam often gives you all three prices. For Year 2, take the change between [g4] the last [g5] two. [where] So here's where it all [ti3] shows up. [w1] The balance sheet has [w1b] $90,000. [w2] Net income has [w2b] a $10,000 loss, and then [w3b] a $14,000 gain. [w4] Nothing goes in OCI. [w5] And a trading bond is [w5b] usually a current asset.

## Available for sale: the change waits (afs)

```screen
# Today's price __@ti1 may never matter__
[left 38]
image hourglass 1:1 w=460
[right]
list plain
- @k1 It did not buy an AFS bond __@k1b for the price__
- @k2 It may keep it __@k2b for years__
- @k3 So the loss __@k3b* stays out of net income__
--- @ent
# The loss __@ti4 goes in OCI__
journal December 31, Year 1
- @j1 Dr __@j1b* Unrealized loss on AFS (OCI)__ | 10,000
- @j2 Cr __@j2b Investment in AFS securities__ | 10,000
text @j3 The bond is still __@j3b at fair value__: __@j3c $90,000__
--- @room
# AOCI is like __@ti2 a waiting room__
[left 38]
image waiting-bill 1:1 w=480
[right]
list plain
- @r1 __@r1b OCI__ is this year's change
- @r2 __@r2b* Accumulated OCI (AOCI)__ is // the running total, in equity
- @r3 The loss waits there // __@r3b until the bond is sold__
--- @st
# Where AFS __@ti3 shows up__
statement Panda Industries ;; Year 1 | AFS bond
- (label) Balance sheet, December 31 |
- @s1 > __@s1b Investment in AFS securities__ | $90,000
- @s2 > __@s2b* AOCI, in equity__ | (10,000)
- (label) Income statement |
- @s3 > __@s3b Unrealized loss__ | $0
text @s4 The bond can be __@s4b current or noncurrent__
```

Now give the same bond the other label. [k1] Panda didn't buy an AFS bond to make money [k1b] on the price. [k2] It may keep the bond [k2b] for years, so today's price [ti1] may never matter. [k3] That's why the loss [k3b] stays out of net income. [ent] Here's the entry. [j1] Debit the same $10,000 loss, but this time, it [ti4] goes [j1b] in OCI, and not in net income. [j2] Credit [j2b] the investment, just like before. [j3] So under both labels, the bond is [j3b] at fair value, [j3c] $90,000. [room] [r1] [r1b] OCI is this year's change. [r2] It adds up in equity, in a line called [r2b] accumulated OCI, or AOCI. Think of that as [ti2] a waiting room. [r3] The loss sits there [r3b] until the bond is sold. [st] So here's where it all [ti3] shows up in Year 1. [s1] The balance sheet has [s1b] the bond, at $90,000. [s2] The $10,000 loss is there, too, [s2b] in equity. [s3] And on the income statement, there's [s3b] nothing. [s4] One more thing. An AFS bond can be [s4b] current or noncurrent. It depends on when the company expects to use the money.

## The sale brings it out (sale)

```screen
# In Year 2, Panda Industries __@ti1 sells__
[left 38]
image sold-bond 1:1 w=500 | @who Panda Industries
[right]
table The AFS bond | Amount
- @a1 Sold for | ((@a1b=black $104,000))
- @a2 Less: __@a2b* amortized cost__ | ((@a2c=black (100,000)))
- @a3 (total) Gain, in net income | ((@a3b $4,000))
--- @ent
# The old loss __@ti2 comes back out__
journal The sale, for $104,000
- @e1 Dr __@e1b Cash__ | 104,000
- @e2 Cr __@e2b Investment in AFS securities__ | 90,000
- @e3 Cr __@e3b* Unrealized loss on AFS (OCI)__ | 10,000
- @e4 Cr __@e4b Gain on sale of investments__ | 4,000
text @e5 Taking it out of AOCI is __@e5b* a reclassification adjustment__
--- @side
# Two labels, but __@ti3 one total__
table | Year 1 | Year 2 | Total
- @t1 __@t1b Trading__: net income | ($10,000) | $14,000 | $4,000
- @t2 __@t2b AFS__: net income | $0 | $4,000 | $4,000
- @t3 __@t3b AFS__: OCI | (10,000) | ((@t3d=black 10,000)) | 0
- @t4 (total) __@t4b=arrow Comprehensive income, either way__ | ($10,000) | $14,000 | $4,000
```

In Year 2, [who] Panda [ti1] sells the bond to another investor. [a1] It gets [a1b] $104,000. [a2] For an AFS bond, the gain counts from [a2b] amortized cost, because the Year 1 loss was never in net income. For this bond, that's just what Panda paid, [a2c] $100,000. [a3] The gain is [a3b] $4,000. [ent] Here's the entry. [e1] Debit [e1b] cash. [e2] Take [e2b] the bond off the books at $90,000. [e3] Credit [e3b] OCI for $10,000, because the old loss [ti2] has to come back out of the waiting room. [e4] And [e4b] the gain, $4,000, goes in net income. [e5] Taking that loss out is called [e5b] a reclassification adjustment. [side] Now put the two labels side by side. [t1] [t1b] Trading has a loss, and then a big gain. [t2] [t2b] AFS has nothing, and then $4,000. It's [ti3] the same total, in different years. [t3] What if Panda forgets the adjustment? Then [t3b] OCI keeps a $10,000 loss for good, on a bond that made money. So [t3d] it goes back out, [t4] and [t4b] comprehensive income is the same either way, in both years.

## A credit loss cannot wait (credit)

```screen
# __@ti1 Why__ did the bond lose $10,000?
buckets h=220
- @b1 ![wait-out-rain] __@b1b Interest rates rose: $4,000__
  - @b2 Panda Industries still // expects every dollar
  - @b3 Waiting can help: __@b3b* OCI__
- @b4 ![broken-bridge] __@b4b A credit loss: $6,000__
  - @b5 The borrower is in trouble, // and may not pay it all
  - @b6 Waiting will not help: __@b6b=yellow* net income__
--- @ent
# So the entry __@ti2 splits the loss__
journal December 31, Year 1
- @e1 Dr __@e1b* Credit loss expense__ | 6,000
- @e2 Dr __@e2b Unrealized loss on AFS (OCI)__ | 4,000
- @e3 Cr __@e3b* Allowance for credit losses (AFS)__ | 6,000
- @e4 Cr __@e4b Investment in AFS securities__ | 4,000
--- @bs
# The bond is still __@ti3 at fair value__
statement Panda Industries ;; December 31, Year 1 | AFS bond
- @s1 __@s1b Amortized cost__ | $100,000
- @s2 __@s2b Allowance for credit losses__ | (6,000)
- @s3 __@s3b Unrealized loss, in OCI__ | (4,000)
- @s4 (double) __@s4b=arrow Investment in AFS securities, at fair value__ | $90,000
--- @rec
# What if the borrower __@ti4 recovers__?
[left 38]
image new-bridge 1:1 w=480
[right]
list plain
- @s5 The allowance __@s5b gets smaller__
- @s7 Net income __@s7b* goes up__
- @s6 A trading bond __@s6b never needs this split__
```

One kind of loss isn't allowed to wait. Ask [ti1] why the bond fell. [b1] Say that [b1b] $4,000 of the drop came from higher interest rates. [b2] Panda still expects every dollar, [b3] so it can wait that out, in [b3b] OCI. [b4] But the other [b4b] $6,000 is a credit loss. [b5] The borrower is in trouble, and may not pay it all. [b6] Waiting won't bring that back, so it goes in [b6b] net income now. [ent] So the entry [ti2] splits the loss. [e1] Debit [e1b] credit loss expense for $6,000, [e2] and [e2b] OCI for the other $4,000. [e3] The credit loss goes in [e3b] an allowance, [e4] and the rest comes off [e4b] the investment. [bs] What's on the balance sheet? [s1] Start from [s1b] amortized cost, $100,000. [s2] Take off [s2b] the allowance, $6,000. [s3] Then take off [s3b] the $4,000 that's in OCI. [s4] That brings you [ti3] to fair value, [s4b] $90,000. So splitting the loss doesn't change the bond. It changes net income. [rec] What if the borrower [ti4] recovers? [s5] Then the allowance [s5b] gets smaller, [s7] and net income [s7b] goes up. [s6] A trading bond [s6b] never needs this split, because its whole loss is in net income already.

## Two limits (limits)

```screen
# The allowance __@ti1 has a ceiling__
stack max=12000 The credit loss that Panda Industries estimates
- @c1 gray 12000 __@c1b $12,000__
stack max=12000 The credit loss that it records
- @c2 green 10000 $10,000 ;; __@c2b The whole drop in value__
- @c3 (hatch) 2000 $2,000 ;; Not recorded
text @c4 It could __@c4b* sell the bond today__, and lose only $10,000
--- @plan
# It splits the loss __@ti2 only if it can wait__
fork
- @q1 Does it __@q1b intend to keep__ the bond for now? | @q2 No > All in net income
- @q3 Is it likely to be __@q3b able to keep it__? ;; Not __@q3c* more likely than not__ to have to sell first | @q4 No > All in net income
- @q5 (end) Split it: net income and OCI
--- @cmp
# The same $10,000, __@ti3 two ways__
[left 32]
image bamboo-saw 1:1 w=400
[right]
table The AFS bond | It can wait | It will sell
- @m1 In net income | ($6,000) | ((@m1b ($10,000)))
- @m2 In OCI | (4,000) | ((@m2b 0))
- @m3 Allowance | $6,000 | __@m3b=yellow* None__
- @m4 Amortized cost | $100,000 | ((@m4b $90,000))
```

Two limits come up on the exam. First, the allowance [ti1] has a ceiling. [c1] Say Panda estimates a credit loss of [c1b] $12,000. But the bond has only dropped by $10,000. [c2] So it records [c2b] that much, [c3] and stops there. [c4] Why? Because it could always [c4b] sell the bond today, and lose $10,000 and no more. [plan] Second, OCI [ti2] only makes sense if Panda can wait. [q1] Does it [q1b] intend to keep the bond for now? [q2] If it's going to sell, the whole drop goes in net income. [q3] And is it likely to be [q3b] able to keep it? If it's [q3c] more likely than not that Panda will have to sell before the price comes back, the answer is no, [q4] and the whole drop goes in net income again. [q5] With two yeses, it can wait, so it splits the loss. [cmp] So say that Panda needs a new saw, and it'll sell the bond to pay for it. Look at [ti3] the difference. [m1] All [m1b] $10,000 is in net income, even the part from interest rates. [m2] OCI gets [m2b] nothing. [m3] There's [m3b] no allowance, either. [m4] Amortized cost itself goes down, to [m4b] $90,000.

## A bond bought at a discount (discount)

```screen
# Another AFS bond costs __@ti1 less than its face__
[left 32]
image bond 1:1 w=400
[right]
table $100,000 face, 5% stated, 6% market | Year 1
- @d1 __@d1b What it paid__ | $90,000
- @d2 Interest income, __@d2b 6% of $90,000__ | 5,400
- @d3 Less: cash, __@d3b 5% of $100,000__ | (5,000)
- @d4 (total) __@d4b=arrow Amortized cost, December 31__ | ((@d4c $90,400))
--- @up
# At year-end, it is __@ti2 worth $93,000__
stack max=3000 Fair value is $3,000 above what it paid
- @u1 gray 400 $400 ;; __@u1b Interest__
- @u2 green 2600 $2,600 ;; __@u2b* The gain in OCI__
text @u3 Compare fair value with __@u3b* amortized cost__, __@u3c=yellow not what it paid__
--- @nxt
# In Year 2, OCI gets __@ti3 only the change__
table December 31 | Year 1 | Year 2
- @x1 Fair value | $93,000 | ((@x1b=black $92,824))
- @x2 Amortized cost | (90,400) | ((@x2b=black (90,824)))
- @x3 (total) The gap, in AOCI | ((@x3b=black $2,600)) | ((@x3c=black $2,000))
- @x4 OCI for the year | $2,600 | ((@x4b ($600)))
```

Now Panda buys a second AFS bond, and this one costs [ti1] less than its face amount: [d1] [d1b] $90,000. [d2] Interest income uses the market rate, [d2b] 6% of $90,000, or $5,400. [d3] The cash is [d3b] 5% of the face amount, $5,000. [d4] The other $400 is added to [d4b] amortized cost, so that's now [d4c] $90,400. [up] At year-end, the bond is [ti2] worth $93,000. So is the gain $3,000? No. [u1] [u1b] $400 of that is interest, and it's in income already. [u2] Only [u2b] $2,600 goes in OCI. [u3] So compare fair value with [u3b] amortized cost, [u3c] not with what Panda paid. [nxt] A year later, [x1] fair value is [x1b] $92,824. [x2] Amortized cost has gone up again, by another year of interest, [x2b] to $90,824. [x3] So the gap was [x3b] $2,600, and now it's [x3c] $2,000. [x4] OCI gets [ti3] only the change, [x4b] a loss of $600.

## When the label changes (moves)

```screen
# Every move is made __@ti1 at fair value__
[left 38]
image move-drawer 1:1 w=490
[right]
big @v1 The gain or loss so far // goes __@v1b where the new label puts it__
--- @tab
# Where the __@ti2 gain or loss so far__ goes
table The move | The gain or loss so far
- @y1 __@y1b Into trading__ | __@y1d* Net income, at once__, with any AOCI
- @y2 __@y2b Out of trading__ | __@y2d Stays in net income__
- @y3 __@y3b Held to maturity to AFS__ | __@y3d* OCI__
- @y4 __@y4b AFS to held to maturity__ | __@y4d* Stays in AOCI__, and is amortized
--- @sch
# Charles Schwab __@ti3 made the last move__ in 2022
logo charles-schwab
table AFS to held to maturity | 2022
- @z1 Mortgage-backed securities | ((@z1b=black $188.6 billion))
- @z2 Their unrealized loss | ((@z2b $18.2 billion))
text @z3 The loss __@z3b* stayed in AOCI__
small Rounded, from Charles Schwab's Form 10-K for 2022
```

Last, a plan can change, and then so does the label. The bond moves [ti1] at fair value on that day. [v1] And the gain or loss so far goes [v1b] where the new label puts it. [tab] There are [ti2] four moves to know. [y1] [y1b] Into trading, it goes in [y1d] net income at once, and so does anything in AOCI. [y2] [y2b] Out of trading, it's in net income already, and [y2d] it stays there. [y3] From [y3b] held to maturity to AFS, it goes in [y3d] OCI. [y4] And from [y4b] AFS to held to maturity, it [y4d] stays in AOCI, and it's amortized over the time that's left. [sch] Charles Schwab [ti3] made that last move in 2022, [z1] with [z1b] $188.6 billion of mortgage-backed securities. [z2] They came with [z2b] $18.2 billion of unrealized losses. [z3] A new label didn't make those losses go away. They [z3b] stayed in AOCI.

## The whole thing on one screen (recap)

```screen
# Where does each change go?
recap
- @r1 :zap: Trading | @r1b __@z1* Net income__, from the last value
- @r2 :hourglass: Available for sale | @r2b __@z2* OCI__, until the sale
- @r3 :hand-coins: Selling an AFS bond | @r3b Sale price less __@z3* amortized cost__
- @r4 :triangle-alert: A credit loss | @r4b __@z4* Net income__, up to the drop
- @r5 :door-open: About to sell | @r5b __@z5* All of it__ in net income
- @r6 :shuffle: A new label | @r6b __@z6* Fair value__ on that day
```

Here's all of it on one screen. [r1] For trading, [r1b] every change goes in [z1] net income, counted from the last value. [r2] For AFS, [r2b] it waits in [z2] OCI until the sale. [r3] Then [r3b] the gain counts from [z3] amortized cost. [r4] A credit loss [r4b] goes in [z4] net income, up to the drop in value. [r5] If the company is about to sell, [r5b] [z5] the whole drop goes there. [r6] And a new label [r6b] starts from [z6] fair value on that day.

## Where to go next (outro)

[links] So when you read that a company's bonds lost value, look for the label first, and you'll know where the loss is. [next] In the next video, we'll keep a bond to the end, and leave its price out of the books.
