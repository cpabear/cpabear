---
number: 14.7
title: When the parent uses // the equity method
subtitle: Undoing the equity method, then cash flows and earnings per share
bear: globe
voice: Gillian
spoken: shine
links: Consolidated Financial Statements: the chapter, practice questions, and simulations
---

## Two ways to track a subsidiary (hook)

```screen
# In its own books, a parent can __@ti1 pick one of two methods__
buckets h=230
- @a1 ![ledger] The cost method
  - @a1b The investment __@a1c stays at what it paid__
  - @a1d A dividend is __@a1e* income__
- @a2 ![scale] The equity method
  - @a2b The investment goes __@a2c* up with its share of income__
  - @a2d And __@a2e* down with dividends__
--- @same
# The group's statements __@ti2 come out the same__
[left 40]
image explains-books 4:3 w=560
[right]
list plain
- @s1 The parent's income already has // __@s1b its share__ of the subsidiary's income
- @s2 Consolidation brings in __@s2b all of it__
- @s3 So take the parent's share out, // or you __@s3b=yellow* count it twice__
```

A parent company controls another company, its subsidiary. In its own books, the parent can keep track of it [ti1] in two ways. [a1] With the cost method, the investment [a1b] just [a1c] stays at what the parent paid, [a1d] and a dividend is [a1e] income. [a2] With the equity method, [a2b] the investment goes up [a2c] by the parent's share of the subsidiary's income, [a2d] and it goes [a2e] down when the subsidiary pays a dividend. [same] Whichever one it picks, the group's statements [ti2] come out the same. But with the equity method, the worksheet has one more job. [s1] The parent's own income already has [s1b] its share of the subsidiary's income in it. [s2] Then consolidation brings in [s2b] all of that income. [s3] So you have to take the parent's share out, or you'll [s3b] count it twice. [title] In this video, we'll see [books] what the parent records, and then [undo] take it out. We'll look at [later] the years after that, work out the group's [cash] cash flows, and finish with [eps] its earnings per share.

## What the parent records (books)

```screen
# Bear Co. buys __@ti1 80% of Polar Co.__
[left 38]
image ski-factory 1:1 w=500
[right]
list plain
- @b1 Bear Co. has ski shops, // and Polar Co. __@b1d makes skis__
- @b2 The price, on January 1: __@b2b $640,000__
- @b2c Other owners __@b2d keep 20%__
- @b3 Polar Co.'s income in Year 1: __@b3b $100,000__
- @b4 Its dividends: __@b4b $20,000__
--- @fix
# First, fix __@ti2 Polar Co.'s income__
[left 38]
image factory-machine 1:1 w=480
[right]
list plain
- @f1 On the day of the deal, its equipment was // __@f1b worth more than its books said__
- @f2 So the group has extra depreciation // every year: __@f2b* $15,000__
- @f3 Polar Co.'s own books __@f3b=yellow* don't have it__
--- @spl
# Bear Co.'s share is __@ti6 80% of what is left__
stack max=100000 Polar Co.'s income, in its own books: $100,000
- @c2 green 68000 __@c2b $68,000__ ;; Bear Co.'s 80%
- @c3 gray 17000 __@c3b $17,000__ ;; The other // owners' 20%
- @c1 (hatch) 15000 __@c1b $15,000__ ;; Extra // depreciation
text @c4 What they share: __@c4b* $100,000 - $15,000 = $85,000__
--- @inv
# Bear Co. records __@ti3 its share of the income__
journal In Bear Co.'s own books
- @j1 Dr __@j1b* Investment in Polar Co.__ | 68,000
- @j2 Cr __@j2b* Equity in Polar Co.'s earnings__ | 68,000
text @j3 One line in its income statement, with __@j3b none of Polar Co.'s sales or costs__
--- @div
# Then it records __@ti4 80% of the $20,000 dividend__
journal In Bear Co.'s own books
- @k1 Dr __@k1b Cash__ | 16,000
- @k2 Cr __@k2b* Investment in Polar Co.__ | 16,000
text @k3 It is __@k3b=yellow* not income__: that income is in already
--- @bal
# So the investment __@ti5 ends at $692,000__
tacct Investment in Polar Co.
- @l1 left What it paid | __@l1b 640,000__
- @l2 left Its share of the income | __@l2b 68,000__
- @l3 right Its dividend | __@l3b 16,000__
- @l4 left (total) December 31 | ((@l4b 692,000))
--- @own
# And Bear Co.'s own net income __@ti7 is $468,000__
[left 34]
image ski-shop 1:1 w=440
[right]
table Bear Co.'s own books, Year 1 | Amount
- @l5 Its ski shops earned | __@l5a $400,000__
- @l6 Equity in Polar Co.'s earnings | __@l6a 68,000__
- @l7 (double) Its own net income | ((@l7a $468,000))
```

Let's put some numbers on that. [b1] Bear has ski shops, and Polar [b1d] makes skis. [b2] On January 1, Bear pays [b2b] $640,000 for [ti1] 80% of Polar. [b2c] Other owners [b2d] keep the last 20%. [b3] In Year 1, Polar earns [b3b] $100,000, [b4] and pays [b4b] $20,000 of dividends. [fix] Before Bear takes its share, it has to fix [ti2] Polar's income. [f1] On the day of the deal, Polar's equipment was [f1b] worth more than its books said. [f2] So for the group, there's [f2b] $15,000 of extra depreciation every year, [f3] and Polar's own books [f3b] don't have it. [spl] Take [c1] that [c1b] $15,000 off Polar's $100,000, [c4] and there's [c4b] $85,000 to share. [c2] Bear's share is [ti6] 80% of that, [c2b] $68,000, [c3] and the other owners get [c3b] $17,000. [inv] Now Bear records [ti3] its share. [j1] Debit [j1b] the investment for $68,000, [j2] and credit [j2b] equity in Polar's earnings. [j3] In Bear's income statement, that's just one line, [j3b] with none of Polar's sales or costs in it. [div] And the dividend? Bear gets [ti4] 80% of the $20,000, so that's $16,000. [k1] Debit [k1b] cash, [k2] and credit [k2b] the investment. [k3] It's [k3b] not income this time, because Bear has counted that income once already. [bal] So where does that leave Bear's own books? [l1] The investment started at [l1b] $640,000. [l2] It went up by [l2b] $68,000, [l3] and down by [l3b] $16,000. [l4] That makes it [l4b] $692,000 [ti5] at the end of the year. [own] And its income? [l5] The ski shops earned [l5a] $400,000. [l6] Add Bear's share of Polar, [l6a] $68,000, [l7] and Bear's own net income is [l7a] [ti7] $468,000. Keep that number in mind.

## Take it out again (undo)

```screen
# On the worksheet, take out __@ti1 Bear Co.'s share__
journal On the worksheet
- @m1 Dr __@m1b* Equity in Polar Co.'s earnings__ | 68,000
- @m2 Cr __@m2b* Investment in Polar Co.__ | 68,000
text @m3 It is the entry from Bear Co.'s books, __@m3b turned around__
--- @dvb
# Then take out __@ti2 the whole dividend__
journal On the worksheet
- @n1 Dr __@n1b* Investment in Polar Co.__ | 16,000
- @n2 Dr __@n2b Noncontrolling interest__ | 4,000
- @n3 Cr __@n3b Dividends declared__ | 20,000
text @n4 With the cost method, the first line __@n4b* would be dividend income__
--- @zero
# The investment is back to __@ti3 what Bear Co. paid__
table Investment in Polar Co. | Amount
- @o1 In Bear Co.'s own books | __@o1b $692,000__
- @o2 Take out its share of the income | __@o2b (68,000)__
- @o3 Put its dividend back | __@o3b 16,000__
- @o4 (total) What it paid | ((@o4b $640,000))
--- @usual
# Now CAR IN BIG __@ti8 can do its job__
[left 40]
image car-in-big 1:1 w=500
[right]
list plain
- @o5 Take out Polar Co.'s own equity, // __@o5b and the $640,000 investment__
- @o6 Put in the other owners, the higher // value of the equipment, __@o6b and goodwill__
- @o7 From here on, all of it is // __@o7b* the same as with the cost method__
--- @twice
# What if you __@ti4=yellow forget to take it out__?
table The group's income, Year 1 | Right | Forgotten
- @p1 Bear Co.'s ski shops | $400,000 | $400,000
- @p2 Polar Co., after the extra depreciation | 85,000 | 85,000
- @p3 Bear Co.'s share of Polar Co. | __@p3b 0__ | @p5 __@p5b=yellow 68,000__
- @p4 (double) The group's net income | ((@p4b $485,000)) | @p6 __@p6b=yellow $553,000__
--- @chk
# Here is __@ti5 a good check__
stack max=485000 The group's net income: $485,000
- @q1 gray 468000 __@q1b* $468,000__ ;; Attributable to Bear Co.
- @q2 green 17000 __@q2b $17,000__ ;; The other owners
text @q3 Bear Co.'s own net income: __@q3b* $468,000, too__
```

Now consolidate the two. First, take out [ti1] Bear's share. [m1] Debit [m1b] equity in Polar's earnings for $68,000, [m2] and credit [m2b] the investment. [m3] It's the entry that Bear made, [m3b] turned around. [dvb] Then take out [ti2] the whole $20,000 dividend. [n1] Debit [n1b] the investment for the $16,000 that went to Bear. [n2] Debit [n2b] the noncontrolling interest, which is what we call the other owners' part, for their $4,000. [n3] And credit [n3b] Polar's dividends. [n4] If Bear used the cost method, that first line [n4b] would be dividend income. [zero] Look at what that did to the investment. [o1] Bear's books had it at [o1b] $692,000. [o2] Take out [o2b] the $68,000, [o3] put [o3b] the $16,000 back, [o4] and you're at [o4b] $640,000, [ti3] which is what Bear paid. [usual] So now the usual entry [ti8] can do its job. You may know it as {CAR IN BIG|car, in, big}. [o5] It takes out Polar's own equity, [o5b] and that $640,000 investment. [o6] It puts in the other owners, the higher value of the equipment, [o6b] and the goodwill. [o7] From here on, everything is [o7b] the same as with the cost method. [twice] What if you [ti4] forget all this? [p1] The group has $400,000 from Bear's shops, [p2] and $85,000 from Polar. [p3] Bear's share should [p3b] be gone, [p4] so the group earned [p4b] $485,000. [p5] If you leave [p5b] the $68,000 in, [p6] you get [p6b] $553,000, because Bear's share of Polar is in there twice. [chk] And here's [ti5] a good check. [q2] Give the other owners [q2b] their $17,000, [q1] and [q1b] $468,000 is attributable to Bear. [q3] And what was Bear's own net income? It was [q3b] $468,000, too. With the equity method, those two should match.

## The years after that (later)

```screen
# In Year 2, Polar Co. __@ti1 sells skis to Bear Co.__
[left 38]
image skis 1:1 w=480
[right]
list plain
- @r1 On December 31, some are __@r1b still in the shops__
- @r2 Polar Co.'s profit on those: __@r2b $10,000__
- @r3 So Bear Co. leaves its 80% __@r3b* out of its // Year 2 income: $8,000__
--- @y3
# In Year 3, __@ti2 customers buy those skis__
journal On the worksheet, Year 3
- @t1 Dr __@t1b* Investment in Polar Co.__ | 8,000
- @t2 Dr __@t2b Noncontrolling interest__ | 2,000
- @t3 Cr __@t3b Cost of goods sold__ | 10,000
text @t4 Lower costs mean __@t4b* $10,000 more income, in Year 3__
--- @why
# Why __@ti3 the investment__?
buckets h=230
- @u1 ![scale] The equity method
  - @u1b Bear Co. took its $8,000 __@u1c out in Year 2__
  - @u1d So debit __@u1e* the investment__
- @u2 ![ledger] The cost method
  - @u2b Nobody took it out of __@u2c last year's income__
  - @u2d So debit __@u2e* beginning retained earnings__
--- @lnd
# In Year 2, Bear Co. also __@ti4 sells land to Polar Co.__
[left 38]
image land-deal 1:1 w=480
[right]
list plain
- @w0 Bear Co.'s gain: __@w0b $30,000__
- @w3 This time, the parent made it, // so __@w3b* all of it is Bear Co.'s__
- @w4 Bear Co. leaves __@w4b all $30,000 out__ // of its Year 2 income
--- @lnj
# Every year after, __@ti9 bring the land back to cost__
journal On the worksheet, each year after
- @w1 Dr __@w1b* Investment in Polar Co.__ | 30,000
- @w2 Cr __@w2b Land__ | 30,000
list plain
- @w5 Until Polar Co. __@w5b sells the land to an outsider__
- @w6 In that year, credit __@w6b* the gain__ instead of the land
```

The next years need a little more care. Say that in Year 2, [ti1] Polar sells skis to Bear. [r1] On December 31, some of them are [r1b] still in Bear's shops, [r2] with [r2b] $10,000 of Polar's profit in them. The group hasn't earned that yet. [r3] So with the equity method, Bear leaves its 80%, $8,000, [r3b] out of its own income for Year 2. [y3] In Year 3, [ti2] customers buy those skis, and now the group has earned it. [t1] Debit [t1b] the investment for Bear's $8,000, [t2] debit [t2b] the noncontrolling interest for the other $2,000, [t3] and credit [t3b] cost of goods sold for $10,000. [t4] Lower costs mean [t4b] $10,000 more income in Year 3. [why] But why debit [ti3] the investment? [u1] Because Bear [u1b] already took its $8,000 [u1c] out in Year 2, and that made the investment smaller. [u1d] So the debit [u1e] puts it back. [u2] With the cost method, [u2b] nobody took anything out of [u2c] last year's income. [u2d] So you'd debit [u2e] beginning retained earnings. [lnd] Land works the same way. Say that in Year 2, Bear also [ti4] sells some land to Polar, [w0] at a [w0b] $30,000 gain. [w3] This time, the parent made the profit, so [w3b] all of it is Bear's, and the other owners have no part in it. [w4] So Bear leaves [w4b] all $30,000 out of its income for Year 2. [lnj] And every year after that, [w1] you debit [w1b] the investment, [w2] and credit [w2b] the land, [ti9] to bring it back to what it cost Bear. [w5] You do that until Polar [w5b] sells the land to an outsider. [w6] In that year, credit [w6b] the gain instead of the land, because now the group has earned it.

## The group's cash flows (cash)

```screen
# Operating cash flows start from __@ti1 all of the income__
bridge h=380 $
- @x1 (start) The group's // net income | 485000
- @x2 Depreciation and // amortization | +75000
- @x3 Increase in // receivables | -20000
- @x4 (total) Cash from // operations | ((@x4b 540000))
--- @keep
# The other owners' $17,000 __@x5b stays in__
[left 40]
image cash 1:1 w=480
[right]
list plain
- @x6 Don't __@x6b=yellow* take it off__
- @x7 Don't __@x7b=yellow* add it back__
- @x8 Sharing the income __@x8b* doesn't move any cash__
--- @ctl
# Paying for control __@ti2 is investing__
stack max=640000 What Bear Co. paid for Polar Co.: $640,000
- @y1 green 600000 __@y1b* $600,000__ ;; What goes on the statement
- @y2 (hatch) 40000 __@y2b $40,000__ ;; Cash in Polar Co.
text @y3 Take off __@y3b* all of its cash__, not 80%
--- @law
# What Bear Co. pays its lawyers __@ti10 is operating__
[left 38]
image lawyer 1:1 w=460
[right]
list plain
- @y4 The fees for the deal __@y4b are an expense__
- @y5 So the cash for them is // __@y5b* in operating cash flows__
--- @dvd
# Dividends that leave the group __@ti3 are financing__
table Dividends paid in Year 1 | Amount | The group's statement
- @z1 Bear Co., to its stockholders | $80,000 | __@z1b $80,000__
- @z2 Polar Co., to the other owners | 4,000 | __@z2b* 4,000__
- @z3 Polar Co., to Bear Co. | 16,000 | __@z3b=yellow* 0__
- @z4 (total) Financing outflow | | ((@z4b $84,000))
--- @more
# After that, __@ti4 buying more shares is financing__
timeline 0..12 pad=0
- @aa1 span gray 0..5 Investing
- @aa2 span green 5..12 Financing
- @aa1 2.5 w=420 Gets control, in Year 1 ;; Pays $600,000, // after Polar Co.'s cash
- @aa2 8.5 w=420 Buys 10% more, in Year 2 ;; Pays $90,000
--- @nog
# And there is __@ti11 no gain or loss__ on it
stack max=90000 What Bear Co. paid for 10% more: $90,000
- @aa4 gray 86500 __@aa4b $86,500__ ;; Half of the other owners' $173,000
- @aa5 green 3500 __@aa5b $3,500__ ;; The rest
text @aa6 The rest __@aa6b* lowers Bear Co.'s additional paid-in capital__
```

Now the group's statement of cash flows. Operating cash flows start from [ti1] all of the group's income, [x1] $485,000, and not just Bear's part. [x2] Add back depreciation and amortization, $75,000. [x3] Take off the increase in receivables, $20,000. [x4] And you have [x4b] $540,000. [keep] What about the other owners' $17,000? It just [x5b] stays in there. [x6] Don't [x6b] take it off, [x7] and don't [x7b] add it back. [x8] Sharing the income [x8b] doesn't move any cash. [ctl] Next, the deal. Paying to get control of a company [ti2] is investing. Bear paid $640,000. [y2] But Polar had [y2b] $40,000 of cash, and that came into the group. [y1] So the statement shows [y1b] $600,000. [y3] And take off [y3b] all of Polar's cash, not 80% of it. [law] Bear also paid some lawyers for the deal. [y4] Those fees [y4b] are an expense, [y5] so that cash [y5b] is [ti10] operating, and not investing. [dvd] Then there are dividends. If they leave the group, they're [ti3] financing. [z1] Bear paid [z1b] $80,000 to its own stockholders. [z2] Polar paid [z2b] $4,000 to the other owners, and that counts, too. [z3] But the $16,000 from Polar to Bear [z3b] never left, so it's not there at all. [z4] That's [z4b] $84,000. [more] Last, say that in Year 2, Bear buys another 10% of Polar for $90,000. [aa1] Getting control was investing. [aa2] But Bear already has control now, so buying [ti4] more shares is financing. It's a deal between owners. [nog] And that means [ti11] no gain or loss. [aa4] At the end of Year 1, the other owners' part was $173,000, and Bear buys half of that, [aa4b] $86,500. [aa5] The other [aa5b] $3,500 [aa6] just [aa6b] lowers Bear's additional paid-in capital.

## Earnings per share (eps)

```screen
# Earnings per share (EPS) is for __@ti1 Bear Co.'s stockholders__
table Year 1 | Amount
- @ab1 Net income attributable to Bear Co. | __@ab1b* $468,000__
- @ab2 Less: Bear Co.'s preferred dividends | __@ab2b (28,000)__
- @ab3 (total) For its common stockholders | __@ab3b $440,000__
- @ab4 Bear Co.'s common shares | __@ab4b* 100,000__
- @ab5 (double) Basic EPS | ((@ab5b $4.40))
--- @wrong
# What if you use __@ti2=yellow the wrong figure__?
table Basic EPS | Income | Shares | EPS
- @ac1 Bear Co.'s part, and its shares | $440,000 | 100,000 | ((@ac1b $4.40))
- @ac2 All of the group's income | __@ac2b=yellow 457,000__ | 100,000 | __@ac2c=yellow $4.57__
- @ac3 Polar Co.'s 25,000 shares, too | 440,000 | __@ac3b=yellow 125,000__ | __@ac3c=yellow $3.52__
--- @disc
# Each line of EPS __@ti3 works the same way__
table If Polar Co. __@ad0 lost $30,000__ // on a business that it closed | Bear Co.'s 80% | Per share
- @ad2 Continuing operations | __@ad2b $464,000__ | __@ad2c $4.64__
- @ad1 Discontinued operations | __@ad1b* (24,000)__ | __@ad1c* (0.24)__
- @ad3 (double) Net income | $440,000 | ((@ad3b $4.40))
text @ad4 Diluted EPS __@ad4b* starts from Bear Co.'s part__, too
```

That leaves earnings per share, or EPS. The group's EPS is for [ti1] Bear's own common stockholders. [ab1] So start from net income attributable to Bear, [ab1b] $468,000. [ab2] Take off Bear's own preferred dividends, [ab2b] $28,000, [ab3] and [ab3b] $440,000 is left. [ab4] Then divide by Bear's common shares, [ab4b] 100,000. [ab5] Basic EPS is [ab5b] $4.40. [wrong] What if you use [ti2] the wrong figure? [ac1] We got [ac1b] $4.40. [ac2] If you start from all of the group's income, you have [ac2b] $457,000 after the preferred dividends, [ac2c] and EPS is too high. [ac3] If you add Polar's 25,000 shares, you divide by [ac3b] 125,000, [ac3c] and EPS is too low. Those are shares in Polar, and EPS here is for a share of Bear. [disc] If there's more than one line of EPS, each one [ti3] works the same way. Say that in Year 1, Polar closed a whole line of business, a discontinued operation, and [ad0] lost $30,000 on it, after tax. [ad1] Bear's 80% of that is [ad1b] $24,000, or [ad1c] 24 cents a share. [ad2] So continuing operations are [ad2b] $464,000, [ad2c] or $4.64. [ad3] Put the two together, and you're back at [ad3b] $4.40. [ad4] Diluted EPS [ad4b] starts from Bear's part, too.

## The whole thing on one screen (recap)

```screen
# Undo the parent's method, __@z0 then consolidate__
recap
- @rr1 :trending-up: The equity method | @rr1b Up with its share of income, // __@zz1* down with dividends__
- @rr2 :undo-2: On the worksheet | @rr2b Take out __@zz2* equity in earnings__
- @rr3 :circle-check: The check | @rr3b Its own net income is // __@zz3* the group's, less the others' part__
- @rr4 :calendar: The next years | @rr4b Debit __@zz4* the investment__
- @rr5 :banknote: Cash flows | @rr5b Start from __@zz5* all of the income__
- @rr6 :chart-column: EPS | @rr6b Only __@zz6* the parent's part, and its shares__
```

Here's the whole thing on one screen. [rr1] With the equity method, the investment [rr1b] goes up with the parent's share of income, and [zz1] down with dividends. [rr2] On the worksheet, [rr2b] take out [zz2] equity in earnings [z0] before you consolidate. [rr3] As a check, [rr3b] the parent's own net income should be [zz3] the group's, less the other owners' part. [rr4] In the next years, [rr4b] debit [zz4] the investment, and not retained earnings. [rr5] The group's cash flows [rr5b] start from [zz5] all of its income. [rr6] And for EPS, [rr6b] use only [zz6] the parent's part, and the parent's shares.

## Where to go next (outro)

[links] So whatever a parent does in its own books, the group comes out the same. [next] In the next video, we'll look at statements for a place that nobody owns: a not-for-profit. [date] Go and get some fresh air.
