---
number: 2.5
title: OCI in its second year
subtitle: The bond is sold, and the old gain has to move
bear: lantern
voice: Brendon
spoken: shine
links: Statement of Comprehensive Income: the chapter, practice questions, and a simulation
---

## When an old gain or loss comes back (hook)

```screen
# What waits in OCI __@ti1 comes back__ someday
[left 38]
image waiting-suitcase 1:1 w=480
[right]
list plain
- @h1 First, the change in a bond's value goes to // __@h1b* other comprehensive income__ (OCI)
- @h2 Then __@h2b the bond is sold__
- @h3 And the gain or loss moves to __@h3b* net income__
--- @tru
# Truist's bonds __@ti2 lost value in 2022__
logo truist
[left 38]
image bank 1:1 w=480
[right]
list plain
- @t1 Interest rates __@t1b went up__ that year
- @t2 The loss on its bonds went __@t2b* to OCI__
- @t3 In 2024, it sold // __@t3b $27.7 billion of them__
--- @old
# In 2024, old losses __@ti3 moved to net income__
logo truist
cards h=230
- @o1 ![register] In net income ;; __@o1b=yellow* $4.7 billion of old losses__
- @o2 ![waiting-suitcase] In OCI ;; __@o2b* An increase of $4.7 billion__
text @o3 That is __@o3b not a new loss__
small After tax, for the year, from Truist Financial Corporation's Form 10-K for 2024
```

Say that a company has bonds that it isn't trading, but might sell someday. [h1] A change in their value goes to [h1b] other comprehensive income, or OCI. It waits there. [h2] But when [h2b] the bonds are sold, it [ti1] comes back, [h3] and it goes in [h3b] net income. [tru] Take Truist, a large bank. [t1] When interest rates [t1b] went up in 2022, its bonds [ti2] lost value, [t2] and that loss went [t2b] to OCI. [t3] Two years later, it sold [t3b] $27.7 billion of them. [old] In 2024 as a whole, [o1] [o1b] $4.7 billion of old losses, after tax, [ti3] moved to net income. [o2] And moving them added [o2b] the same $4.7 billion back to OCI. [o3] So this was [o3b] not a new loss. It had already been counted once. [title] In this video, we'll follow a gain that [waits] waits in OCI, until [sale] the bonds are sold. We'll see [twice] why it has to leave OCI, with [entries] the entries, [tax] the tax, and [statement] both years' statements. Then we'll do [loss] a loss, and [share] another company's OCI.

## Year 1: the gain waits in OCI (waits)

```screen
# Bear Co. has extra cash, so it __@ti1 buys bonds__
[left 38]
image gear-shop 1:1 w=490
[right]
list plain
- @b1 It sells __@b1b camping lanterns__
- @b2 The bonds cost __@b2b $200,000__
- @b3 They are __@b3b* available for sale__ (AFS)
- @b4 On December 31, Year 1, // they are worth __@b4b* $220,000__
--- @yr
# In Year 1, the gain __@ti2 goes to OCI__
stack max=20000 The $20,000 gain, with a 25% tax rate
- @y1 green 15000 __@y1b $15,000__ ;; Accumulated OCI (AOCI), // in equity
- @y2 (hatch) 5000 __@y2b $5,000__ ;; Deferred tax
list plain
- @y3 Net income has __@y3b=yellow nothing yet__
- @y4 AOCI __@y4b* keeps the gain__ until the sale
```

Let's use round numbers. [b1] Bear Co. sells [b1b] camping lanterns. In January of Year 1, it has extra cash, so it [ti1] buys bonds [b2] for [b2b] $200,000. [b3] It might sell them someday, so they're [b3b] available for sale, or AFS. [b4] By the end of Year 1, they're worth [b4b] $220,000. [yr] That's a $20,000 gain, and it [ti2] goes to OCI. [y2] With a 25% tax rate, [y2b] $5,000 of it is deferred tax, [y1] and the other [y1b] $15,000 goes in AOCI. That's the running total of OCI, in equity. [y3] Net income has [y3b] nothing yet, because nothing was sold. [y4] AOCI [y4b] keeps the gain until there's a sale.

## Year 2: sold for less than last year (sale)

```screen
# The price slips, and Bear Co. __@ti1 sells__
chart h=540 x=0..26 y=190000..230000:10000 $ xt="0 Bought, 12 End of Year 1, 21 Sold on September 30"
- @s0 hline gray 200000
- @s0 line green 0,200000 12,220000 21,212000 dur=2
- (hl@s1b) @s1 dot green 21,212000 at=17.4,207000 ;; $212,000
- @s2! span 21,220000 21,212000 dx=0 anchor=start ;; $8,000 less
- @s3! span 21,212000 21,200000 dx=0 anchor=start ;; $12,000 more
--- @which
# Which one goes __@ti2 in net income__?
[left 38]
image bond-buyer 1:1 w=490 | @who Bear Co.
[right]
table September 30, Year 2 |
- @n1 Sold for | ((@n1b=black $212,000))
- @n2 Cost | ((@n2b=black (200,000)))
- @n3 (total) Realized gain | ((@n3b $12,000))
list plain
- @n5 If there was a discount or a premium, // use __@n5b* amortized cost__
- @n4 Not __@n4b=yellow* a loss of $8,000__
```

In Year 2, [s0] the price slips. On September 30, the bonds are worth [s1] [s1b] $212,000, and Bear [ti1] sells them. So did it gain or lose? [s2] Since the last balance sheet, the bonds are down $8,000. [s3] But since the day that Bear bought them, they're up $12,000. [which] Which one goes [ti2] in net income? [who] The one that counts from what Bear paid. [n1] The bonds sold for [n1b] $212,000. [n2] Take away [n2b] the $200,000, [n3] and it's a [n3b] $12,000 gain. [n5] For bonds bought at a discount or a premium, you'd use [n5b] amortized cost. [n4] A question may also offer you the change since last year, [n4b] a loss of $8,000. That's not the answer for net income.

## Why the old gain has to leave OCI (twice)

```screen
# Without a fix, the gain __@ti1 counts twice__
table Before tax | Year 1 | Year 2 | Both years
- @w1 Net income | $0 | ((@w1b=black $12,000)) | $12,000
- @w2 OCI | ((@w2b=black 20,000)) | ((@w2c=black (8,000))) | 12,000
- (total) @w3 Comprehensive income | $20,000 | $4,000 | @w3b __@w3c=yellow* $24,000__
text @w4 Bear Co. made __@w4b* only $12,000__
--- @mir
# One gain, and __@ti2 two places to see it__
[left 38]
image mirror-lantern 1:1 w=490
[right]
big A __@m1* reclassification adjustment__
list plain
- @m2 The $12,000 is __@m2b in net income__ now
- @m3 So the same $12,000 __@m3b* comes out of OCI__
--- @brg
# AOCI goes __@ti3 back to zero__
bridge h=400 $
- @g1 (start) December 31, // Year 1 | ((@g1b=black 20000))
- @g2 The price // fell | -8000
- @g3 Moved to // net income | -12000
- @g4 (total) After // the sale | ((@g4b 0))
small Before tax
--- @once
# Now it counts __@ti4 only once__
table Before tax | Year 1 | Year 2 | Both years
- Net income | $0 | $12,000 | $12,000
- @x1 OCI | 20,000 | @x1 ((@x1b=black (20,000))) | @x2 ((@x2b=black 0))
- (total) @x3 Comprehensive income | $20,000 | ((@x3b=black ($8,000))) | @x4 ((@x4b $12,000))
text @x5 Year 2's ($8,000) is __@x5b* the change in value that year__
--- @any
# At any price, OCI is __@ti5 the same__
table Year 2, before tax | Sold for $225,000 | $212,000 | $195,000
- @i1 Net income | ((@i1b=black $25,000)) | $12,000 | ((@i1c=black ($5,000)))
- @i2 OCI | (20,000) | (20,000) | @i2 (20,000)
text @i3 OCI takes out __@i3b* what AOCI had__ at the start of the year
```

Now for OCI. [w1] In Year 2, net income has [w1b] the $12,000 gain. [w2] But OCI had [w2b] $20,000 in Year 1, and [w2c] the $8,000 drop in Year 2. [w3] Add up both years, [w3b] and you get [w3c] $24,000. [w4] But Bear made [w4b] only $12,000, so the gain [ti1] counts twice. [mir] It's like a lantern in front of a mirror. There's one, and [ti2] you see two. The fix is called [m1] a reclassification adjustment. [m2] The $12,000 is [m2b] in net income now, [m3] so the same $12,000 [m3b] comes out of OCI. [brg] Watch what that does to AOCI, before tax. [g1] It started the year at [g1b] $20,000. [g2] The drop in Year 2 takes away $8,000, [g3] and the adjustment takes away $12,000. [g4] The bonds are gone, and AOCI is [ti3] [g4b] back to zero. [once] So here's the finished table. [x1] In Year 2, OCI is [x1b] negative $20,000, [x2] and over both years, it's [x2b] zero. [x3] Year 2's comprehensive income is [x3b] negative $8,000. [x5] That's [x5b] what the bonds lost that year. [x4] And both years come to [x4b] $12,000, [ti4] only once. [any] What if the price had been different? [i1] If Bear had sold for $225,000, net income would have [i1b] a $25,000 gain. For $195,000, it would have [i1c] a $5,000 loss. [i2] But in every case, the year's OCI is [ti5] the same, negative $20,000. [i3] When all of the bonds are sold, OCI just takes out [i3b] what AOCI had when the year began.

## The entries on the day of the sale (entries)

```screen
# First, __@ti1 bring the bonds up to date__
journal September 30, Year 2
- @e1 Dr __@e1b* Holding loss (OCI)__ | 8,000
- @e2 Cr __@e2b Fair value adjustment__ | 8,000
text @e3 The bonds are now at __@e3b $212,000__, the price
--- @tac
# What is left __@ti2 matches the gain__
tacct Fair value adjustment
- @a1 left December 31, Year 1 | ((@a1b=black 20,000))
- @a2 right The price fell | ((@a2b=black 8,000))
- @a3 left (total) Still there | ((@a3b 12,000))
--- @sal
# Then __@ti3 record the sale__
journal September 30, Year 2
- @f1 Dr __@f1b Cash__ | 212,000
- @f2 Cr __@f2b AFS debt securities__ | 200,000
- @f3 Cr __@f3b* Realized gain (net income)__ | 12,000
--- @rec
# And take the gain __@ti4 out of OCI__
journal September 30, Year 2
- @r1 Dr __@r1b* Reclassification adjustment (OCI)__ | 12,000
- @r2 Cr __@r2b Fair value adjustment__ | 12,000
text @r3 Now nothing is left __@r3b of the bonds__
```

Here's how Bear records it. First, it [ti1] brings the bonds up to date. [e1] Debit [e1b] a holding loss, in OCI, for $8,000. [e2] Credit [e2b] the fair value adjustment, the account that takes the bonds from their cost to their fair value. [e3] That puts the bonds at [e3b] the sale price. [tac] Look at that account for a second. [a1] It had [a1b] $20,000 from Year 1. [a2] Take off [a2b] $8,000, [a3] and [a3b] $12,000 is left. That's no accident. It [ti2] matches the gain, because it's the price less the cost. [sal] Next, [ti3] record the sale. [f1] Debit [f1b] cash for $212,000. [f2] Credit [f2b] the bonds for what they cost, [f3] and credit [f3b] a gain of $12,000, in net income. [rec] Last, take that gain [ti4] out of OCI. [r1] Debit [r1b] the reclassification adjustment, in OCI, for $12,000, [r2] and credit [r2b] the fair value adjustment for the same amount. [r3] The bonds are gone, and [r3b] both of their accounts are at zero.

## Each amount has its own tax (tax)

```screen
# The same steps, __@ti1 net of tax__
table Year 2 | Before tax | Tax, 25% | Net of tax
- @c1 The price fell | ($8,000) | $2,000 | ((@c1b=black ($6,000)))
- @c2 Moved to net income | (12,000) | 3,000 | ((@c2b=black (9,000)))
- (total) @c3 OCI | ($20,000) | $5,000 | ((@c3b ($15,000)))
text @c4 It takes out __@c4b* the $15,000__ from Year 1
--- @dtl
# The tax __@ti2 moves with the gain__
buckets h=200
- @d1 ![hourglass] __@d1b In OCI__
  - @d2 The deferred tax of $5,000 // __@d2b goes away__
- @d3 ![tax-return] __@d3b In net income__
  - @d4 The $12,000 gain adds // __@d4b* $3,000 of tax expense__
--- @ask
# A question can ask for it __@ti3 either way__
[left 38]
image magnifier 1:1 w=450
[right]
table The reclassification adjustment |
- @q1 __@q1b Before tax__ | ((@q1c=black $12,000))
- @q2 __@q2b Net of tax__ | ((@q2c $9,000))
text @q3 Look for __@q3b=yellow* "net of tax"__ in the question
```

All of that was before tax. A company often shows OCI [ti1] net of tax, and each amount has its own. [c1] The drop of $8,000 is [c1b] $6,000 after tax. [c2] The adjustment of $12,000 is [c2b] $9,000. [c3] Together, that's [c3b] $15,000 out of OCI, [c4] which is [c4b] exactly what Year 1 put in. [dtl] And where does the tax go? It [ti2] moves with the gain. [d1] [d1b] In OCI, [d2] the $5,000 of deferred tax from Year 1 [d2b] goes away. [d3] [d3b] In net income, [d4] the $12,000 gain adds [d4b] $3,000 of tax expense, and now Bear has to pay it. [ask] So a question can ask for this adjustment [ti3] either way. [q1] [q1b] Before tax, it's [q1c] $12,000. [q2] [q2b] Net of tax, it's [q2c] $9,000. [q3] Read [q3b] those words before you pick.

## Both years on the statements (statement)

```screen
# Here are both years, __@ti1 side by side__
statement Bear Co. ;; Statements of comprehensive income | Year 2 | Year 1
- @v1 __@v1b Net income__ | $84,000 | $75,000
- @v2 (label) Other comprehensive income, __@v2b* net of tax__ | |
- @v3 > __@v3b Holding gain or loss this year__ | (6,000) | 15,000
- @v4 > __@v4b* Reclassification adjustment__ | (9,000) | 0
- @v5 (total) Total OCI | (15,000) | 15,000
- @v6 (double) __@v6b=arrow Comprehensive income__ | ((@v6c $69,000)) | $90,000
--- @bal
# On the balance sheet, __@ti2 both lines are gone__
[left 34]
image safe-empty 1:1 w=430
[right]
statement Bear Co. ;; December 31 | Year 2 | Year 1
- @k1 __@k1b AFS debt securities__ | $0 | $220,000
- @k2 __@k2b* AOCI__, net of tax | 0 | 15,000
--- @agr
# Over both years, the totals __@ti3 agree__
stack max=159000 Net income: ((@z1b $159,000))
- @z1 gray 75000 $75,000 ;; Year 1
- @z1+0.6 green 84000 $84,000 ;; Year 2
stack max=159000 Comprehensive income: ((@z2b $159,000))
- @z2 gray 90000 $90,000 ;; Year 1
- @z2+0.6 green 69000 $69,000 ;; Year 2
text @z3 OCI only changed __@z3b* which year__ got the gain
```

Now put it on the statements. Everything else at Bear earns $75,000 a year, after tax. [v1] In Year 2, [v1b] net income also has the $9,000 gain, so it's $84,000. [v2] Then comes OCI, [v2b] net of tax, [v3] with [v3b] this year's drop, [v4] and [v4b] the reclassification adjustment. [v5] With the years [ti1] side by side, you can see $15,000 go in, and then come out. [v6] So [v6b] comprehensive income is [v6c] $69,000. [bal] On the balance sheet, [ti2] both lines are gone: [k1] [k1b] the bonds, because Bear sold them, [k2] and their part of [k2b] AOCI, because the gain has moved. [agr] And here's a good check. [z1] Over both years, net income is [z1b] $159,000. [z2] Comprehensive income is [z2b] $159,000, too. Once the bonds are sold, the totals [ti3] agree. [z3] OCI only changed [z3b] which year got the gain.

## When a loss comes back (loss)

```screen
# A loss works __@ti1 the same way, turned around__
[left 38]
image coins-down 1:1 w=450
[right]
table Cost $50,000, now $44,000 | Year 1 | Year 2
- @p1 Net income | $0 | @p2 ((@p2b=black ($6,000)))
- @p1 OCI | ((@p1b=black (6,000))) | @p3 ((@p3b 6,000))
- (total) @p4 Comprehensive income | ($6,000) | ((@p4b=black $0))
text @p5 In Year 2, OCI __@p5b* goes up__
--- @tr2
# Truist __@ti2 still had a loss__ in AOCI
logo truist
bridge h=420 $
- @u1 (start) End of // 2023 | ((@u1b=black -8.8))
- @u2 New // losses | -0.5
- @u3 Moved to // net income | +4.7
- @u4 (total) End of // 2024 | ((@u4b -4.6))
small In billions, rounded and after tax. AOCI for available-for-sale securities, // from Truist Financial Corporation's Form 10-K for 2024
--- @kep
# Only the part that is sold __@ti3 moves__
buckets h=200
- @i1 ![bond-sale] __@i1b Bonds that were sold__
  - @i2 Their loss is __@i2b* in net income__
- @i3 ![safe] __@i3b Bonds that it kept__
  - @i4 Their loss __@i4b* waits in AOCI__
```

What about a loss? It works [ti1] the same way, turned around. Say that bonds cost $50,000. [p1] In Year 1, interest rates go up, and the bonds fall to $44,000, so OCI has [p1b] a $6,000 loss. In Year 2, they're sold at that price. [p2] Net income has [p2b] the loss, [p3] and OCI [p3b] gets $6,000 back. [p5] So in the year of the sale, the adjustment makes OCI [p5b] go up, [p4] and comprehensive income is [p4b] zero. [tr2] That's what Truist's numbers show. [u1] At the end of 2023, it had [u1b] $8.8 billion of losses in AOCI, after tax. [u2] In 2024, there was another half a billion. [u3] Then $4.7 billion moved to net income, [u4] and that left [u4b] $4.6 billion. Why did it [ti2] still have a loss? [kep] Because it didn't sell everything, and only the part that's sold [ti3] moves. [i1] The loss on [i1b] the bonds that it sold [i2] is [i2b] in net income. [i3] The loss on [i3b] the ones that it kept [i4] still [i4b] waits in AOCI.

## A share of another company's OCI (share)

```screen
# Bear Co. also owns __@ti1 30% of Polar Co.__
[left 38]
image ski-factory 1:1 w=480 
[right]
list plain
- @j1 It uses __@j1b* the equity method__
- @j2 Polar Co. had OCI of $50,000
- @j3 Bear Co.'s 30% is __@j3b $15,000__, // and it goes in __@j3c* Bear Co.'s own AOCI__
--- @thi
# Later, it sells __@ti2 a third of its shares__, and __@ti2b keeps 20%__
[left 38]
image third-of-shares 1:1 w=490
[right]
table Ignoring tax |
- @l1 Sold for | ((@l1b=black $170,000))
- @l2 A third of the investment, $450,000 | ((@l2b=black (150,000)))
- (total) @l2c More than its carrying amount | ((@l2d=black 20,000))
- @l3 A third of the AOCI, $15,000 | ((@l3b=black 5,000))
- @l4 (total) Gain in net income | ((@l4b $25,000))
--- @jrn
# Its share of the OCI __@ti3 is part of the gain__
journal The day of the sale
- @o1 Dr __@o1b* Reclassification adjustment (OCI)__ | 5,000
- @o2 Cr __@o2b Gain on sale of investment__ | 5,000
text @o3 The other $10,000 __@o3b waits in AOCI__
```

OCI can also come from [ti1] another company. Bear owns 30% of Polar Co., which makes skis, [j1] and it uses [j1b] the equity method, so it reports its share of what Polar does. [j2] When Polar has OCI of $50,000, [j3] Bear's share is [j3b] $15,000, and it goes in [j3c] Bear's own AOCI. Then it waits, just like the bonds' gain. [thi] A few years later, Bear sells [ti2] a third of those shares, and it [ti2b] keeps 20% of Polar. [l1] It gets [l1b] $170,000. [l2] The whole investment is on the books at $450,000, so a third is [l2b] $150,000. [l2c] That's a gain of [l2d] $20,000 so far. [l3] But a third of the $15,000 comes out of AOCI, too, [l3b] $5,000. [l4] So the gain in net income is [l4b] $25,000. [jrn] Here's that last part. [o1] Debit [o1b] OCI for $5,000, [o2] and credit [o2b] the gain. Many people forget it, so remember that Bear's share of the OCI [ti3] is part of the gain. [o3] The other $10,000 [o3b] waits.

## What happens to the rest of it (rest)

```screen
# The rest depends on __@ti1 its influence__
buckets h=200
- @f1 ![board] With 20%, it __@f1b still has influence__
  - @f2 The rest __@f2b* waits in AOCI__
- @f3 ![empty-chair] It __@f3b lost its influence__
  - @f4 The rest goes __@f4b* against the investment__
  - @f5 __@f5b=yellow Not in net income__
--- @alt
# Altria's gain got __@ti2 smaller__
text @a0 It sold shares of a brewer, held by __@a0b the equity method__
stack max=408 Gain above the carrying amount: ((@a1b=black $408 million))
- @a2 green 165 __@a2b $165 million__ ;; The gain it reported
- @a3 (hatch) 243 __@a3b $243 million__ ;; Old losses from AOCI
text @a4 Mostly its share of __@a4b another company's OCI__
small In 2024, before tax and transaction costs, from Altria Group's Form 10-K for 2024
```

What happens to the rest? [ti1] It depends on how much influence Bear has left. [f1] With 20%, it [f1b] still has influence, [f2] so the rest [f2b] waits in AOCI. [f3] But if it sells so much that it [f3b] loses its influence, [f4] the rest goes [f4b] against the investment, so the shares that it keeps start at a lower amount. [f5] It does [f5b] not go in net income. [alt] And here's a real one, with losses. Altria, which makes Marlboro cigarettes, owns part of a brewer, [a0] and it uses [a0b] the equity method. In 2024, it sold some of those shares for [a1b] $408 million more than their carrying amount. [a3] But [a3b] $243 million of old losses came out of AOCI, [a4] mostly [a4b] its share of the brewer's OCI. [a2] So the gain was [a2b] $165 million, and that's [ti2] a lot smaller.

## The whole thing on one screen (recap)

```screen
# OCI in the year of the sale
recap
- @r1 :banknote: The gain in net income | @r1b Price less __@z1* amortized cost__
- @r2 :chart-line: This year's change | @r2b __@z2* Still goes in OCI__
- @r3 :undo-2: The gain that is now in net income | @r3b __@z3* Comes out__ of OCI
- @r4 :percent: Tax | @r4b __@z4* Moves with__ each amount
- @r5 :trending-down: A loss | @r5b Makes OCI __@z5* go up__
- @r6 :building-2: An investee's OCI | @r6b Joins the gain when __@z6* the shares are sold__
```

Here's all of it on one screen. [r1] The gain in net income [r1b] is the price less [z1] amortized cost. [r2] This year's change in value [r2b] [z2] still goes in OCI, up to the day of the sale. [r3] The gain that's now in net income [r3b] [z3] comes out of OCI. [r4] The tax [r4b] [z4] moves with each amount. [r5] A loss does the same, [r5b] so when it comes out, OCI [z5] goes up. [r6] And your share of another company's OCI [r6b] joins the gain when [z6] the shares are sold.

## Where to go next (outro)

[links] So when a bond is sold, ask what OCI already said about it, and take that part back. [next] In the next video, we'll build the statement of changes in equity, where AOCI gets a column of its own. [date] Have a pencil and some paper ready.
