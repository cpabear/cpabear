---
number: 6.4
title: An available-for-sale bond, // year by year
subtitle: What changes, and where it goes
bear: bicycle
voice: Reece
spoken: shine
strip: Year 1 | Year 2 | Year 3 | The sale
links: Investments: the chapter, practice questions, and simulations
---

## A bond that went wrong slowly (hook)

```screen
# Berkshire Hathaway bought __@ti1 $2 billion of bonds__
logo berkshire-hathaway
[left 38]
image power-plant 1:1 w=490
[right]
list plain
- @h1 They came from // __@h1b a power company in Texas__
- @h2 Its future hung on // the price of __@h2b* natural gas__
- @h3 Then __@h3b=yellow* that price fell__
--- @whr
# Where did the money __@ti2 go__?
logo berkshire-hathaway
stack max=1970 What it paid: about $2 billion
- @s1 gray 840 __@s1b $840 million__ ;; Interest it got
- @s3 (hatch) 870 __@s3b=yellow* $870 million__ ;; Lost
- @s2 gray 260 __@s2b $260 million__ ;; The sale
small Rounded and before tax, from Berkshire Hathaway's shareholder letter for 2013
--- @bef
# Most of the loss __@ti3 came before the sale__
[left 38]
image worried 1:1 w=470
[right]
list plain
- @s4 The company might __@s4b=yellow* not pay it all back__
- @s5 That is __@s5b* a credit loss__
- @s6 It goes in net income // __@s6b* before any sale__
```

Berkshire Hathaway once [ti1] bought about $2 billion of bonds [h1] from [h1b] a power company in Texas. [h2] The company's future hung on [h2b] the price of natural gas, [h3] and then [h3b] that price fell. [whr] So where did the money [ti2] go? [s1] About [s1b] $840 million came back as interest. [s2] In 2013, Berkshire sold the bonds, and got [s2b] $260 million. [s3] It lost the rest, [s3b] about $870 million. [bef] But that didn't all show up on the day of the sale. [s4] When a borrower might [s4b] not pay it all back, [s5] that's [s5b] a credit loss, [s6] and it goes in net income [s6b] right away. So most of the loss [ti3] came before the sale. [title] In this video, we'll take one bond from start to finish. We'll [buy] buy it, and do the work for [first] Year 1 and [second] Year 2. Then comes [bad] a bad year, and we'll find [credit] the credit loss, [limit] its limit, and [both] what the statements show. Last, we'll [sell] sell it, [total] add everything up, and look at [real] two real ones.

## Kodiak Corp. buys a bond (buy)

```screen
# Kodiak Corp. has extra cash, so it __@ti1 buys a bond__
[left 38]
image bike-bond 1:1 w=490 | @b1 Kodiak Corp.
[right]
table A power company's bond |
- @b2 Face amount | ((@b2b=black $100,000))
- @b3 Stated rate, 7% | ((@b3b=black $7,000 a year))
- @b4 Price, to earn 10% | ((@b4b=black $90,000))
text @b5 It is __@b5b* available for sale__ (AFS)
--- @job
# Each year, there are __@ti2 two jobs__
buckets h=210
- @j1 ![coin-sprout] __@j1b* The interest__
  - @j2 10% of __@j2b amortized cost__
  - @j3 It goes in net income
- @j4 ![price-list] __@j4b* The fair value__
  - @j5 Compare it with __@j5b amortized cost__
  - @j6 The change goes in other // comprehensive income (OCI)
text @j7 Do the interest __@j7b first__, because it changes amortized cost
```

[b1] Kodiak Corp. sells bicycles, and it has extra cash, so on January 1 of Year 1, it [ti1] buys a power company's bond. [b2] The face amount is [b2b] $100,000. [b3] The stated rate is 7%, so it pays [b3b] $7,000 a year. [b4] That's low, so Kodiak pays only [b4b] $90,000, and at that price it earns 10%. [b5] It isn't trading, but it might sell the bond someday, so it's [b5b] available for sale, or AFS. [job] Now there are [ti2] two jobs each year. [j1] One is [j1b] the interest. [j2] That's 10% of [j2b] amortized cost, [j3] and it goes in net income. [j4] The other is [j4b] the fair value. [j5] Compare it with [j5b] amortized cost, [j6] and the change goes in other comprehensive income, or OCI. [j7] Do the interest [j7b] first. It moves amortized cost, and you need that for the second job.

## Year 1: the price goes up (first)

```screen
strip 1
# The interest __@ti1 raises amortized cost__
stack max=9000 Interest income: 10% of $90,000 is ((@i1b=black $9,000))
- @i2 gray 7000 $7,000 ;; Paid in cash
- @i3 green 2000 __@i3b $2,000__ ;; Added to // the bond
text @i4 Amortized cost is now $90,000 + $2,000, or __@i4b* $92,000__
--- @fv
strip done 1 @g3c OCI: +$3,000
# The bond is worth __@ti2 $3,000 more than that__
[left 38]
image share-price 1:1 w=450
[right]
table December 31, Year 1 |
- @g1 Fair value | ((@g1b=black $95,000))
- @g2 Amortized cost | ((@g2b=black (92,000)))
- @g3 (total) The gap | ((@g3b $3,000))
--- @ent
strip done 1
# Two jobs, and __@ti3 two entries__
journal The interest
- @e1 Dr __@e1b Cash__ | 7,000
- @e2 Dr __@e2b Investment in AFS securities__ | 2,000
- @e3 Cr __@e3b* Interest income__ | 9,000
journal The fair value
- @e4 Dr __@e4b Fair value adjustment__ | 3,000
- @e5 Cr __@e5b* Unrealized gain (OCI)__ | 3,000
--- @kep
strip done 1
# Keep the two accounts __@ti4 apart__
cards h=230
- @q1 ![bond] Investment ;; __@q1b $92,000__, amortized cost
- @q2 ![price-list] Fair value adjustment ;; __@q2b $3,000__, the gap
text @q3 Together, they are $95,000, __@q3b* the fair value__
```

Here's Year 1. 10% of $90,000 is [i1b] $9,000 of interest income. [i2] $7,000 of it comes in cash. [i3] The other [i3b] $2,000 is added to the bond, [i4] and that [ti1] raises amortized cost to [i4b] $92,000. [fv] Now for the second job. [g1] On December 31, the bond's fair value is [g1b] $95,000. [g2] Take away [g2b] amortized cost, [g3] and it's worth [ti2] [g3b] $3,000 more. [g3c] That's a gain, in OCI. [ent] So there are [ti3] two entries. For the interest, [e1] debit [e1b] cash for $7,000, [e2] debit [e2b] the investment for $2,000, [e3] and credit [e3b] interest income for all $9,000. For the fair value, [e4] debit [e4b] an account of its own, the fair value adjustment, for $3,000, [e5] and credit [e5b] an unrealized gain, in OCI. [kep] Keep the two accounts [ti4] apart. [q1] The investment has [q1b] amortized cost, so next year's interest is easy. [q2] The adjustment has [q2b] the gap. [q3] Together, they're [q3b] the fair value.

## Year 2: the gap is a balance (second)

```screen
strip 2
# The interest __@ti0 grows a little__
table | Year 1 | Year 2
- @n1 Interest income, 10% | $9,000 | ((@n1b=black $9,200))
- @n2 Cash | (7,000) | ((@n2b=black (7,000)))
- (total) @n3 Added to the bond | $2,000 | ((@n3b $2,200))
text @n4 10% is now on __@n4b* $92,000__, not $90,000
--- @slp
strip 2
# In Year 2, the price __@ti1 slips__
[left 38]
image share-drop 1:1 w=450
[right]
table December 31, Year 2 |
- @a1 Fair value | ((@a1b=black $93,200))
- @a2 Amortized cost, $92,000 + $2,200 | ((@a2b=black (94,200)))
- @a3 (total) The gap | ((@a3b ($1,000)))
--- @bal
strip done 2 @c3c OCI: -$4,000
# The gap is __@ti2 a balance__, not the year's change
[left 38]
image tank-level 1:1 w=490
[right]
table OCI for Year 2 |
- @c1 What the gap is now | ((@c1b=black ($1,000)))
- @c2 Less what the books have | ((@c2b=black (3,000)))
- @c3 (total) OCI | ((@c3b ($4,000)))
--- @why
strip done 2
# The gap closes __@ti3 from both sides__
stack max=4000 The gap moved by $4,000
- @w1 gray 1800 $1,800 ;; The price fell
- @w2 green 2200 __@w2b $2,200__ ;; Amortized cost went up
text @w3 That $2,200 is __@w3b* in net income__, as interest
--- @adj
strip done 2
# The entry gets the account __@ti4 to its new balance__
tacct Fair value adjustment
- @t1 left Year 1 | ((@t1b=black 3,000))
- @t2 right Year 2 | ((@t2b=black 4,000))
- @t3 right (total) Balance | ((@t3b 1,000))
text @t4 The other side of the $4,000 is __@t4b* a loss in OCI__
```

In Year 2, start with the interest again. It [ti0] grows a little, [n4] because 10% is now on [n4b] $92,000. [n1] That's [n1b] $9,200. [n2] The cash is [n2b] $7,000 again, [n3] so [n3b] $2,200 goes on the bond. [slp] [a2] Amortized cost is now [a2b] $94,200. [a1] But the price [ti1] slips, and the bond is worth [a1b] $93,200. [a3] So the gap is now [a3b] a loss of $1,000. [bal] Is that the loss for the year? No, and here's what many people miss. The gap is [ti2] a balance. It's like the water in a tank. You check the level now, and compare it with the last mark. [c1] The gap is now [c1b] a loss of $1,000. [c2] But the books still have [c2b] a gain of $3,000 from Year 1. [c3] To get from one to the other, OCI needs [c3b] a loss of $4,000. [c3c] So that's the number for Year 2. [why] It looks like too much, because the price fell only $1,800. But the gap closes [ti3] from both sides. [w1] The price fell by $1,800, [w2] and amortized cost went up by [w2b] $2,200. [w3] That part isn't lost. It's [w3b] in net income, as interest. [adj] You can see it in the account for the fair value adjustment. [t1] It had [t1b] $3,000 on the left. [t2] Now credit it for [t2b] $4,000. [t4] The other side of that entry is [t4b] a loss in OCI. [t3] And the account [ti4] ends at [t3b] $1,000, on the right, just as it should.

## Year 3: the borrower is in trouble (bad)

```screen
strip 3
# In Year 3, the borrower __@ti1 loses a big customer__
[left 38]
image lost-customer 1:1 w=490
[right]
table December 31, Year 3 |
- @d1 Fair value | ((@d1b=black $84,620))
- @d2 Amortized cost, $94,200 + $2,420 | ((@d2b=black (96,620)))
- @d3 (total) The gap | ((@d3b=yellow ($12,000)))
--- @lin
strip 3
# Two lines, and __@ti2 the gap__ between them
chart h=500 x=0..3.6 y=80000..100000:5000 $ xt="0 Bought, 1 Year 1, 2 Year 2, 3 Year 3"
- (hl@l1b) @l1 line gray 0,90000 1,92000 2,94200 3,96620 at=1.6,97500 dur=2 ;; Amortized cost
- (hl@l2b) @l2 line green 0,90000 1,95000 2,93200 3,84620 at=1.6,86500 dur=2 ;; Fair value
- @l3! span 3,96620 3,84620 dx=0 anchor=start ;; $12,000
```

Then, in Year 3, the power company [ti1] loses a big customer. [d2] This year's interest adds $2,420 to the bond, so amortized cost is [d2b] $96,620. [d1] But the price drops to [d1b] $84,620. [d3] That's a gap of [d3b] $12,000. [lin] Let's draw all three years. [l1] [l1b] Amortized cost climbs slowly, because of the interest. [l2] [l2b] Fair value goes wherever the market takes it. It starts out higher, it crosses over in Year 2, and then it falls. [l3] What's [ti2] between the two lines is always the gap, and now it's $12,000.

## How much of it is a credit loss? (credit)

```screen
strip 3
# Is all of it __@ti0 a credit loss__?
[left 38]
image bike-line 1:1 w=470
[right]
list plain
- @wz The gap is __@wzb $12,000__
- @w0 If Kodiak Corp. planned to sell, // it would be __@w0b=yellow* all in net income__
- @w1 It does not __@w1b plan to sell__
- @w2 It probably will not __@w2b have to__
- @w3 So the gap can be __@w3b* split in two__
--- @est
strip 3
# How much will Kodiak Corp. __@ti1 never get__?
[left 38]
image calculator-tape 1:1 w=460
[right]
table The credit loss |
- @p1 Amortized cost | ((@p1b=black $96,620))
- @p2 The cash it still expects, // worth today at 10% | ((@p2b=black (88,620)))
- @p3 (total) What it will not get | ((@p3b $8,000))
--- @spl
strip done 3 @k5c OCI: -$3,000
# The gap goes to __@ti2 two places__
stack max=12000 The whole gap: $12,000
- @k1 green 8000 $8,000 ;; __@k1b* Credit loss:__ // net income
- @k2 gray 4000 $4,000 ;; __@k2b The rest:__ // accumulated OCI (AOCI)
list plain
- @k3 AOCI needs a loss of $4,000, and __@k3b already has $1,000__
- @k5 So OCI for the year is __@k5b* a loss of $3,000__
--- @cj
strip done 3
# The credit loss gets __@ti3 an allowance__
journal December 31, Year 3
- @m1 Dr __@m1b* Credit loss expense__ | 8,000
- @m2 Dr __@m2b Unrealized loss (OCI)__ | 3,000
- @m3 Cr __@m3b* Allowance for credit losses__ | 8,000
- @m4 Cr __@m4b Fair value adjustment__ | 3,000
```

[wz] So the gap is [wzb] $12,000. Is all of it [ti0] a credit loss? [w0] If Kodiak planned to sell, the question wouldn't matter. It would [w0b] all go in net income. [w1] But it doesn't [w1b] plan to, [w2] and it probably won't [w2b] have to. [w3] So the gap can be [w3b] split in two. [est] The question is how much it will [ti1] never get. [p1] Start with [p1b] amortized cost. [p2] Kodiak still expects some cash, and at the bond's own 10%, that cash is worth [p2b] $88,620 today. [p3] So the credit loss is [p3b] $8,000. [spl] Now the gap goes to [ti2] two places. [k1] The [k1b] credit loss, $8,000, goes in net income. [k2] [k2b] The rest, $4,000, belongs in AOCI, the running total of OCI. [k3] But remember, that's a balance, too. AOCI [k3b] already has a loss of $1,000. [k5] So OCI gets [k5b] $3,000 [k5c] this year. [cj] Here's the entry. [m1] Debit [m1b] credit loss expense for $8,000, [m2] and debit [m2b] OCI for $3,000. [m3] Credit [ti3] [m3b] an allowance for the credit loss, [m4] and credit [m4b] the fair value adjustment for the rest.

## The allowance has a limit (limit)

```screen
strip done 3
# The allowance __@ti1 stops at the gap__
[left 38]
image box-shelf 1:1 w=490
[right]
table If the credit loss is | $8,000 | $14,000
- @q1 The gap | $12,000 | ((@q1b=black $12,000))
- @q2 Allowance | 8,000 | ((@q2c 12,000))
- @q3 What AOCI should be | (4,000) | ((@q3b=black 0))
- @q4 OCI for Year 3 | (3,000) | ((@q4b=black 1,000))
--- @rev
strip done 3
# If the price recovers, it can __@ti2 go back down__
table | Year 3 | If the gap shrinks
- @r1 The gap | $12,000 | ((@r1b=black $5,000))
- @r2 Allowance, at most | 8,000 | ((@r2b=black 5,000))
- @r3 (total) In net income | ($8,000) | ((@r3c $3,000))
list plain
- @r4 The allowance never goes __@r4b=yellow* below zero__
- @r5 Above amortized cost, a gain goes __@r5b* in OCI__
```

There's a limit, though. What if the credit loss had come to $14,000? [q1] The gap would still be [q1b] $12,000. Kodiak could sell today, and lose no more than that. [q2] So the allowance [ti1] stops at [q2c] $12,000. [q3] Then nothing is left for AOCI, so its balance should be [q3b] zero. [q4] But it still has a $1,000 loss from Year 2. To clear that out, OCI gets [q4b] a gain of $1,000. [rev] The allowance can also [ti2] go back down. Say that next year, the price comes up, [r1] and the gap is only [r1b] $5,000. [r2] The allowance can't be more than the gap, so it goes down to [r2b] $5,000, or less. [r3] That puts [r3c] $3,000 back in net income. [r4] But the allowance never goes [r4b] below zero. [r5] If the price climbs above amortized cost, that gain goes [r5b] in OCI.

## Year 3 on the statements (both)

```screen
strip done 3
# The balance sheet has it __@ti1 at fair value__
statement Kodiak Corp. ;; Balance sheet, December 31, Year 3 | Year 3
- @b1 __@b1b AFS debt securities, at fair value__ | ((@b1c $84,620))
- @b2 > Amortized cost, __@b2b $96,620__ |
- @b3 > Allowance for credit losses, __@b3b $8,000__ |
- @b4 Accumulated OCI (AOCI) | ((@b4b=black (4,000)))
--- @inc
strip done 3
# The credit loss takes __@ti2 most of the interest__
statement Kodiak Corp. ;; What the bond adds to Year 3 | Year 3
- @n1 Interest income | ((@n1b=black $9,420))
- @n2 Credit loss expense | ((@n2b=black (8,000)))
- @n3 (total) Net income | ((@n3b $1,420))
- @n4 OCI | ((@n4b=black (3,000)))
- @n5 (double) Comprehensive loss | ((@n5b=black ($1,580)))
--- @thr
strip done 3
# Now find __@ti3 the $12,000__
stack max=12000 The gap at the end of Year 3
- @g1 green 8000 __@g1b $8,000__ ;; Net income
- @g2 gray 3000 $3,000 ;; OCI
- @g3 gray 1000 $1,000 ;; Before
list plain
- @g4 The $1,000 is what AOCI had __@g4b* at the end of Year 2__
- @g5 Every dollar is __@g5b* somewhere in equity__
```

What does a reader see? On the balance sheet, the bond is [ti1] [b1] [b1b] at fair value, [b1c] $84,620. [b2] The line also gives [b2b] its amortized cost, [b3] and [b3b] the allowance, in parentheses. [b4] In equity, AOCI has [b4b] a loss of $4,000. [inc] And here's what the bond adds to income. [n1] There's [n1b] $9,420 of interest, [n2] less [n2b] the credit loss. [n3] So it takes [ti2] most of the interest, and net income from the bond is just [n3b] $1,420. [n4] Then OCI takes off [n4b] another $3,000, [n5] for [n5b] a comprehensive loss of $1,580. [thr] As a check, find [ti3] the $12,000. [g1] [g1b] $8,000 went to net income, [g2] and $3,000 went to OCI. [g3] The last $1,000 was there before. [g4] It's what AOCI had [g4b] at the end of Year 2. [g5] So every dollar of the gap is [g5b] somewhere in equity.

## The sale (sell)

```screen
strip 4
# In Year 4, a buyer __@ti1 makes an offer__
[left 38]
image bond-offer 1:1 w=490
[right]
table January 2, Year 4 |
- @o1 Sold for | ((@o1b=black $84,620))
- @o2 Amortized cost | ((@o2b=black (96,620)))
- @o3 Allowance | ((@o3b=black 8,000))
- @o4 (total) Loss on the sale | ((@o4b ($4,000)))
--- @sj
strip 4
# The allowance __@ti2 goes with the bond__
journal January 2, Year 4
- @u1 Dr __@u1b Cash__ | 84,620
- @u2 Dr __@u2b* Allowance for credit losses__ | 8,000
- @u3 Dr __@u3b* Loss on sale (net income)__ | 4,000
- @u4 Cr __@u4b Investment in AFS securities__ | 96,620
--- @rj
strip done 4 @v3 OCI: +$4,000
# And the old loss __@ti3 comes out of AOCI__
journal January 2, Year 4
- @v1 Dr __@v1b Fair value adjustment__ | 4,000
- @v2 Cr __@v2b* Reclassification adjustment (OCI)__ | 4,000
text @v4 The same $4,000 is __@v4b not counted twice__
```

On January 2 of Year 4, a buyer [ti1] makes an offer that Kodiak didn't expect, and it sells. [o1] The price is [o1b] $84,620, the same as at year-end. [o2] Take away [o2b] amortized cost, [o3] but add back [o3b] the allowance, because that $8,000 was already in net income. [o4] The loss on the sale is [o4b] $4,000. [sj] In the entry, the allowance [ti2] goes with the bond. [u1] Debit [u1b] cash. [u2] Debit [u2b] the allowance for $8,000, [u3] and debit [u3b] the loss for $4,000. [u4] Then credit [u4b] the investment, at amortized cost. [rj] One thing is left. That $4,000 loss was sitting in AOCI, so it [ti3] comes out. [v1] Debit [v1b] the fair value adjustment, [v2] and credit [v2b] a reclassification adjustment, in OCI. [v3] OCI goes up by $4,000, [v4] so the loss is [v4b] not counted twice.

## All the years together (total)

```screen
strip off
# OCI __@ti1 adds up to zero__
table | Year 1 | Year 2 | Year 3 | The sale | Total
- @x1 Net income | $9,000 | $9,200 | $1,420 | ($4,000) | ((@x1b=black $15,620))
- @x2 OCI | 3,000 | (4,000) | (3,000) | 4,000 | ((@x2b 0))
- (total) @x3 Total | $12,000 | $5,200 | ($1,580) | $0 | ((@x3b=black $15,620))
text @x4 OCI changes only __@x4b* when__ each part shows up
--- @csh
# Check it __@ti2 with the cash__
bridge h=420 $
- @y1 (start) Interest, // three years | 21000
- @y2 The // sale | +84620
- @y3 What // it paid | -90000
- @y4 (total) What // it made | ((@y4b 15620))
```

Now put the years side by side. [x1] Net income from the bond comes to [x1b] $15,620. [x2] OCI went up, then down twice, and then up, and it [ti1] adds up to [x2b] zero. [x3] So the total is [x3b] the same $15,620. [x4] OCI didn't change how much Kodiak made, only [x4b] when each part showed up. And you can [csh] check it [ti2] with the cash. [y1] Three years of interest is $21,000. [y2] The sale brought in $84,620, [y3] and Kodiak had paid $90,000. [y4] That leaves [y4b] $15,620.

## Two real bonds (real)

```screen
# The write-downs __@ti1 came before the sale__
logo berkshire-hathaway
columns h=380 $
- @z1 2010 | ((@z1b=black 1000))
- @z2 2011 | 390
- @z2+0.8 2012 | 337
- @z2+1.6 2013 | 228
text @z3 A write-down was final then. Today, an allowance __@z3b* can be reversed__
small In millions, rounded, from Berkshire Hathaway's annual reports for 2011 to 2013
--- @tre
# And what if __@ti2 the borrower pays__?
[left 38]
image government 1:1 w=480
[right]
list plain
- @t1 A real three-year Treasury note, // for each __@t1b $100,000__
- @t2 In January 2021, it cost __@t2b $99,674__
- @t3 Then interest rates __@t3b=yellow* went up__
--- @clo
# Then the gap can __@ti3 close by itself__
chart h=440 x=0..3.5 y=94000..102000:2000 $ xt="0 Bought, 1 End of 2021, 2 End of 2022, 3 End of 2023"
- (hl@f1b) @f1 line gray 0,99674 1,99778 2,99887 3,99996 at=0.9,101300 dur=2 ;; Amortized cost
- (hl@f2b) @f2 line green 0,99674 1,98750 2,95313 3,99875 at=0.9,96200 dur=2 ;; Fair value
- @f3! span 2,99887 2,95313 dx=0 anchor=start ;; $4,600
- (hl@f4b) @f4 dot green 3,99875 at=3.02,98300 ;; Almost gone
text @f5 For an AFS bond, the loss __@f5b* comes back through OCI__
small Rounded, from U.S. Treasury auction results and prices
```

So why was most of Berkshire's loss in net income before the sale? [z1] Because its write-downs [ti1] came before it. [z1b] They were about $1 billion in 2010, [z2] and less in each of the next three years. [z3] The rule was older then, and a write-down was final. Today, there's an allowance, and it [z3b] can be reversed. [tre] And what if [ti2] the borrower pays? [t1] Here's a real three-year Treasury note, for each [t1b] $100,000. [t2] In January 2021, it cost [t2b] a little less than that. [t3] Then interest rates [t3b] went up. [clo] [f1] [f1b] Amortized cost hardly moved, [f2] but [f2b] fair value dropped. [f3] By the end of 2022, the gap was about $4,600. [f4] A year later, it was [f4b] almost gone. Two weeks after that, the note ended, and the Treasury paid all of it back. So the gap can [ti3] close by itself. If its owner had called it available for sale, [f5] the loss would have gone to OCI, and [f5b] come back through OCI.

## The whole thing on one screen (recap)

```screen
# An AFS bond, in short
recap
- @r1 :percent: Interest first | @r1b Market rate, on __@z1* amortized cost__
- @r2 :scale: The gap | @r2b Fair value less __@z2* amortized cost__
- @r3 :droplets: OCI for the year | @r3b The gap now, less __@z3* what the books have__
- @r4 :shield-alert: Credit loss | @r4b In net income, __@z4* up to the gap__
- @r5 :banknote: The sale | @r5b Compare with cost __@z5* less the allowance__
- @r6 :undo-2: What was in AOCI | @r6b __@z6* Comes out__ with the sale
```

Here's all of it on one screen. [r1] Do the interest first, [r1b] at the market rate, on [z1] amortized cost. [r2] The gap [r2b] is fair value less [z2] amortized cost. [r3] OCI for the year [r3b] is the gap now, less [z3] what the books have already. [r4] A credit loss goes [r4b] in net income, [z4] up to the gap. [r5] When the bond is sold, [r5b] compare the price with amortized cost [z5] less the allowance. [r6] And what was in AOCI [r6b] [z6] comes out.

## Where to go next (outro)

[links] So each year, ask what the gap should be now, and record only what's missing. [next] In the next video, we'll look at stock, which never pays you back on a set date and sometimes has no price to look up. [date] Ready when you are.
