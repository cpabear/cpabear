---
number: 2.4
title: Other comprehensive income // and AOCI
subtitle: The gains that skip net income, and how they come back
bear: camera
voice: Tegan
spoken: shine
links: Statement of Comprehensive Income: the chapter, practice questions, and a simulation
---

## What other comprehensive income is (hook)

```screen
# Some gains and losses __@ti1 skip net income__
[left 38]
image waiting-coins 1:1 w=500
[right]
big @oci Other comprehensive income (OCI)
list plain
- @o1 The value of something __@o1b has changed__
- @o2 But the change __@o2b stays out of net income__
- @o3 __@o3b* At least for a while__
--- @coke
# Coca-Cola reports __@ti2 in dollars__
logo coca-cola
[left 38]
image globe 1:1 w=460
[right]
big @k0 It does business __@k0b around the world__
list plain
- @k1 In 2024, exchange rates // __@k1b=yellow took away $2.9 billion__
- @k2 In 2025, they // __@k2b gave back $2.9 billion__
- @k3 Neither one is __@k3b* in net income__
small Rounded and after tax, from Coca-Cola's Form 10-K for 2025
--- @cs
# So the company has __@ti3 a second total__
logo coca-cola
statement | 2025
- @c1 __@c1b Net income__ | $13.1 billion
- @c2 __@c2b Currency translation__ | 2.9 billion
- @c3 Everything else in OCI | ((@c3b=black (0.2) billion))
- @c4 (double) __@c4b=arrow Comprehensive income__ | ((@c4c $15.8 billion))
small Rounded and after tax, from Coca-Cola's Form 10-K for 2025
```

Some gains and losses [ti1] skip net income. They go to a place of their own, called [oci] other comprehensive income, or OCI. [o1] The value of something [o1b] has changed, [o2] but accounting rules [o2b] keep that change out of net income, [o3] at least [o3b] for a while. [coke] Coca-Cola is a good example. [k0] It does business [k0b] around the world, but it reports [ti2] in dollars. So the accounts that it keeps in other currencies have to be translated. [k1] In 2024, exchange rates moved against it, and that [k1b] took away $2.9 billion. [k2] In 2025, they moved the other way, and [k2b] gave back $2.9 billion. [k3] You won't find either one [k3b] in net income. [cs] That's why there's [ti3] a second total. In 2025, [c1] Coca-Cola had [c1b] net income of $13.1 billion. [c2] Add the [c2b] currency gain, [c3] take off [c3b] $0.2 billion of other items, [c4] and you get [c4b] comprehensive income, [c4c] $15.8 billion. [title] In this video, we'll see [paths] where these gains go, and [list] the short list of what counts. Then we'll follow [bond] one bond, until [back] its gain comes back, and end with [statement] the finished statement.

## Two paths into equity (paths)

```screen
# There are __@ti1 two paths__ into equity
svg h=500
<g data-at="p0"><text class="ax" x="190" y="36">This year</text></g>
<g data-at="p0b"><text class="ax" x="1010" y="36">Every year so far</text></g>
<g data-at="p1"><picture name="register" x="75" y="210" width="150" height="150" /><text x="190" y="152" font-weight="500" hl="p1b">Net income</text></g>
<road y="139" from="560" to="960" data-at="p2" />
<g data-at="p2+0.6"><text x="1010" y="152" font-weight="500" hl="p2b">Retained earnings</text></g>
<g data-at="p3"><picture name="waiting-coins" x="75" y="430" width="150" height="150" /><text x="190" y="372" font-weight="500" hl="p3b">OCI</text></g>
<road y="359" from="560" to="960" class="green" data-at="p4" />
<g data-at="p4+0.6"><text x="1010" y="352" font-weight="500" hl="p4b*">Accumulated OCI</text><text class="ax" x="1010" y="404" hl="p4c">AOCI</text></g>
--- @sum
# Put together, they have __@ti2 a name__
big @s1 Net income + OCI = __@s1b* comprehensive income__
list
- (v@s2) @s2 __@s2b Every change in equity__ during the year
- (x@s3) @s3 Except what comes __@s3b=yellow from the owners__, // such as money for new shares
- (x@s4) @s4 And what goes __@s4b=yellow to the owners__, such as dividends
```

Think of it as [ti1] two paths into stockholders' equity. [p1] This year's [p1b] net income goes into [p2] an account that you know, [p2b] retained earnings. [p3] This year's [p3b] OCI goes into [p4] an account of its own, [p4b] accumulated other comprehensive income. People call it [p4c] AOCI. So [p0] OCI is one year, and [p0b] AOCI is the running total. [sum] [s1] Put this year's two amounts together, and the total has [ti2] a name, too: [s1b] comprehensive income. [s2] It's [s2b] every change in equity during the year, except for what happens with the owners themselves. [s3] Money [s3b] from the owners for new shares doesn't count, [s4] and neither do [s4b] dividends paid to them.

## The short list (list)

```screen
# What goes in OCI spells __@ti1 PUFI__
svg h=560
<g data-at="p"><picture name="retired" x="150" y="230" width="220" height="220" /><text x="40" y="330" font-weight="500" style="font-size:76px" hl="pb">P</text><text x="40" y="400">Pension</text><text x="40" y="452">amounts</text></g>
<g data-at="u"><picture name="bond" x="545" y="230" width="220" height="220" /><text x="435" y="330" font-weight="500" style="font-size:76px" hl="ub">U</text><text x="435" y="400" hl="uc">Unrealized</text><text x="435" y="452">gains and losses</text><text class="ax" x="435" y="504" hl="ud">Some debt and hedges</text></g>
<g data-at="f"><picture name="globe" x="980" y="230" width="220" height="220" /><text x="870" y="330" font-weight="500" style="font-size:76px" hl="fb">F</text><text x="870" y="400">Foreign currency</text><text x="870" y="452" hl="fc">translation</text></g>
<g data-at="i"><picture name="share-drop" x="1375" y="230" width="220" height="220" /><text x="1265" y="330" font-weight="500" style="font-size:76px" hl="ib">I</text><text x="1265" y="400">Instrument-</text><text x="1265" y="452">specific credit risk</text></g>
--- @afs
# U covers __@ti2 two things__
buckets h=210
- @a1 ![bond] __@a1b Available-for-sale__ (AFS) debt
  - @a2 Bonds that a company __@a2b might sell someday__
- @a3 ![safe] __@a3b Cash flow hedges__
  - @a4 Contracts that __@a4b lock in a future amount__
--- @ins
# The I is __@ti3 the strange one__
[left 38]
image worried 1:1 w=480
[right]
big A company's __@i1b own debt__, at fair value
list plain
- @i2 The company __@i2b=yellow gets into trouble__
- @i3 Now its debt __@i3b is worth less__
- @i4 On paper, that is __@i4b a gain__
- @i5 It would look odd in net income, // so it __@i5b* goes to OCI__
```

What goes in OCI is a short list, and the first letters spell [ti1] {PUFI|puffy}. [p] [pb] P is for pension amounts. [u] [ub] U is for [uc] unrealized gains and losses, but only on [ud] some kinds of debt, and on some hedges. [f] [fb] F is for foreign currency [fc] translation, like Coca-Cola's. [i] And [ib] I is for instrument-specific credit risk. [afs] Two of those need a closer look. The U covers [ti2] two things. [a1] One is [a1b] available-for-sale debt securities, or AFS. [a2] Those are bonds that a company [a2b] might sell someday, but isn't trading day to day. [a3] The other is [a3b] cash flow hedges, [a4] contracts that [a4b] lock in an amount the company expects to pay or receive. [ins] And the I is [ti3] the strange one. A company can choose to carry its [i1b] own debt at fair value. [i2] If the company [i2b] gets into trouble, [i3] then its debt [i3b] is worth less, [i4] and on paper, that's [i4b] a gain. [i5] That would look odd in net income, so it [i5b] goes to OCI. For a company's own items, those four letters are the whole list.

## Lookalikes that go to net income (fool)

```screen
# Polar Co. makes skis, and __@ti1 invests its extra cash__
[left 38]
image ski-factory 1:1 w=480
[right]
table Polar Co. buys | It paid | Now worth
- @b1 __@b1b Stock__ in another company | $50,000 | @b3 ((@b3b $58,000))
- @b2 __@b2b A bond__, available for sale | $50,000 | @b4 ((@b4b $58,000))
--- @same
# The same gain goes to __@ti2 two different places__
buckets h=200
- @g1 ![shares] The stock is up $8,000
  - @g1b __@g1c Net income__
- @g2 ![bond] The bond is up $8,000
  - @g2b __@g2c* OCI__
text @g3 Stock is __@g3b=yellow never on the list__
--- @cl
# A bond can fall for __@ti3 two reasons__
cards h=210
- @l1 ![share-price] __@l1b Interest rates rise__ ;; @l1c __@l1d OCI__
- @l2 ![bills] __@l2b The borrower may not pay__ ;; @l2c __@l2d=yellow* A credit loss, in net income__
--- @fx
# Two amounts in __@ti4 a foreign currency__
cards h=230
- @f1 ![french-ski-shop] __@f1b A subsidiary in France__ ;; @f1c Translating its books: __@f1d* OCI__
- @f2 ![invoice] __@f2b A bill to pay in yen__ ;; @f2c A gain or loss: __@f2d=yellow* net income__
```

The hard part is what looks like it's on the list. Take Polar Co., which makes skis. It had some [ti1] extra cash in Year 1, so [b1] it bought [b1b] stock in another company, [b2] and it bought [b2b] a bond that's available for sale. Each one cost $50,000. At year-end, [b3] the stock is worth [b3b] $58,000, [b4] and [b4b] so is the bond. [same] It's the same $8,000 gain, and it goes to [ti2] two different places. [g1] The gain on the stock [g1b] goes in [g1c] net income. [g2] The gain on the bond [g2b] goes in [g2c] OCI. [g3] A gain on stock is [g3b] never on the list. [cl] A bond can also go down, for [ti3] two reasons. [l1] If it's because [l1b] interest rates went up, [l1c] that's [l1d] OCI. [l2] If it's because [l2b] the borrower may not pay, [l2c] that part is a credit loss, and it goes in [l2d] net income. [fx] And watch out for [ti4] foreign currency. [f1] Polar Co. has [f1b] a subsidiary in France that does its business in euros. [f1c] Translating its books into dollars [f1d] goes in OCI. [f2] But say it owes [f2b] a supplier in Japan, in yen. [f2c] If the dollar moves before it pays, the gain or loss is in [f2d] net income.

## One bond, and its own tax (bond)

```screen
# Polar Co. records __@ti1 the bond's gain__
journal December 31, Year 1
- @j1 Dr __@j1b Fair value adjustment__ | 8,000
- @j2 Cr __@j2b* Unrealized gain (OCI)__ | 8,000
text @j3 The bond is on the balance sheet at __@j3b $58,000__
--- @tax
# The gain brings __@ti2 its own tax__
stack max=8000 The bond's gain, with a 25% tax rate
- @t1 green 6000 __@t1b $6,000__ ;; Goes into AOCI
- @t2 (hatch) 2000 __@t2b $2,000__ ;; Tax
list plain
- @t3 There is nothing to pay __@t3b until the bond is sold__
- @t4 So for now, it is __@t4b* a deferred tax liability__
--- @entry
# The tax goes __@ti3 where the gain went__
journal December 31, Year 1
- @x1 Dr __@x1b* Tax on the unrealized gain (OCI)__ | 2,000
- @x2 Cr __@x2b Deferred tax liability__ | 2,000
text @x3 Income tax expense __@x3b=yellow does not change__
```

Let's follow that bond. At the end of Year 1, Polar Co. records [ti1] the gain. [j1] Debit [j1b] the fair value adjustment, an account that sits beside the bond's cost, [j2] and credit [j2b] an unrealized gain, in OCI. [j3] That brings the bond up to [j3b] $58,000 on the balance sheet. [tax] But every gain in OCI brings [ti2] its own tax with it. At a 25% tax rate, [t2] that's [t2b] $2,000, [t1] so [t1b] $6,000 goes into AOCI. [t3] Polar Co. doesn't owe that tax [t3b] until it sells the bond, [t4] so for now it's [t4b] a deferred tax liability. [entry] Here's the entry, and [ti3] the tax follows the gain. [x1] Debit [x1b] OCI, not income tax expense, [x2] and credit [x2b] the deferred tax liability. [x3] Because the gain never touched net income, its tax [x3b] doesn't either.

## When the gain comes back (back)

```screen
# In Year 2, Polar Co. __@ti1 sells the bond__
[left 38]
image polar-bond 1:1 w=500
[right]
table June 30, Year 2 |
- @s1 It sells for | ((@s1b=black $61,000))
- @s2 It paid | ((@s2b=black (50,000)))
- (total) @s3 Gain, in net income | ((@s3b $11,000))
--- @sal
# The sale puts the gain __@ti6 in net income__
journal June 30, Year 2
- @k1 Dr __@k1b Cash__ | 61,000
- @k2 Cr __@k2b AFS debt securities__ | 50,000
- @k3 Cr __@k3b* Realized gain (net income)__ | 11,000
--- @twice
# But part of that gain was __@ti2 counted already__
table Before tax | Year 1 | Year 2 | Both years
- @w1 Net income | $0 | ((@w1b=black $11,000)) | $11,000
- @w2 OCI | ((@w2b=black 8,000)) | 0 | 8,000
- (total) @w3 Comprehensive income | $8,000 | $11,000 | @w3b __@w3c=yellow* $19,000__
text @w4 Polar Co. only made __@w4b $11,000__
--- @fix
# So OCI __@ti3 takes the gain back out__
[left 38]
image carry-coins 1:1 w=500
[right]
big @r1 A __@r1b* reclassification adjustment__
list plain
- @r2 First, Year 2's $3,000 gain goes __@r2b into OCI__: // the bond goes __@r2c up to $61,000__
- @r3 Then all $11,000 moves __@r3b out to net income__
--- @rj
# Year 2 goes in, and __@ti4 all $11,000 comes out__
journal June 30, Year 2
- @e1 Dr __@e1b Fair value adjustment__ | 3,000
- @e1c Cr __@e1d Unrealized gain (OCI)__ | 3,000
- @e2 Dr __@e2b* Reclassification adjustment (OCI)__ | 11,000
- @e2c Cr __@e2d Fair value adjustment__ | 11,000
text @e3 Net in OCI: ($8,000), and __@e3b $2,000 of tax__ comes back out, too
--- @once
# Now it is counted __@ti5 only once__
table Before tax | Year 1 | Year 2 | Both years
- Net income | $0 | $11,000 | $11,000
- @n2 OCI | 8,000 | @n2 ((@n2b=black (8,000))) | @n2c ((@n2d=black 0))
- (total) @n3 Comprehensive income | $8,000 | ((@n3b=black $3,000)) | @n3c ((@n3d $11,000))
text @n4 Inside Year 2's OCI: __@n4a +$3,000 holding gain__, __@n4b* ($11,000) reclassified__
```

On June 30, Year 2, Polar Co. [ti1] sells the bond. [s1] It gets [s1b] $61,000. [s2] It paid [s2b] $50,000, [s3] so the whole gain is [s3b] $11,000. [sal] Here's the entry. [k1] Debit [k1b] cash for $61,000. [k2] Credit [k2b] the bond for what it cost, $50,000, [k3] and credit [k3b] a realized gain of $11,000. All of it goes [ti6] in net income. [twice] There's just one problem. Part of that gain [ti2] was counted already. [w1] Net income has [w1b] $11,000 in Year 2, [w2] but OCI had [w2b] $8,000 of it in Year 1. [w3] Over both years, comprehensive income [w3b] would come to [w3c] $19,000, [w4] and Polar Co. only made [w4b] $11,000. [fix] So in Year 2, OCI [ti3] takes the gain back out. [r1] That's called [r1b] a reclassification adjustment. [r2] First, the bond's $3,000 gain in Year 2 goes [r2b] into OCI, which brings the bond [r2c] up to $61,000, the sale price. [r3] Then the whole $11,000 realized gain moves [r3b] out to net income. [rj] Here are the entries for both steps. [e1] Debit [e1b] the fair value adjustment [e1c] and credit [e1d] OCI for $3,000. [e2] Then debit [e2b] the reclassification adjustment in OCI for $11,000, so [ti4] all $11,000 comes out, [e2c] and credit [e2d] the fair value adjustment, so nothing is left of the bond. [e3] Together, OCI drops by $8,000 before tax, and [e3b] the $2,000 of deferred tax comes back out, too. [once] Now look at the same table. [n2] In Year 2, net OCI is [n2b] negative $8,000, [n2c] so over both years, it's [n2d] zero. [n3] Year 2 has only the new gain, [n3b] $3,000. [n3c] And both years together have [n3d] $11,000, counted [ti5] only once. [n4] Inside Year 2's OCI, you see both parts: [n4a] the $3,000 holding gain, and [n4b] the $11,000 reclassified out.

## Pension amounts leave slowly (pension)

```screen
# Polar Co. improves __@ti1 its pension plan__
[left 38]
image retired 1:1 w=480
[right]
big @q1 It adds benefits for __@q1b work already done__
list plain
- @q2 The cost is __@q2b $20,000__
- @q3 That is __@q3b* prior service cost__
- @q4 In Year 2, all of it goes __@q4b to OCI__
--- @slow
# Then it moves to expense, __@ti2 a bit each year__
columns h=340 max=20000 $
- (legend) gray __@m0 Prior service cost__ left in AOCI at year-end, before tax
- @m1 Year 2 | ((@m1b=black 20,000))
- @m2 Year 3 | ((@m2b=black 15,000))
- @m3 Year 4 | ((@m3b=black 10,000))
- @m4 Year 5 | ((@m4b=black 5,000))
text @m5 At the end of Year 6, __@m5b* nothing is left__
--- @pj
# Each year's part is __@ti3 a reclassification__, too
journal December 31, Year 3
- @y1 Dr __@y1b Pension expense__ | 5,000
- @y2 Cr __@y2b* Prior service cost (OCI)__ | 5,000
list plain
- @y4 Comprehensive income __@y4b stays the same__
- @y3 __@y3a Actuarial gains and losses__ start in OCI, too, // and __@y3b* leave once they grow large enough__
```

A bond's gain comes back all at once. Pension amounts [ti1] take longer. At the end of Year 2, Polar Co. improves its pension plan, [q1] and it gives employees extra benefits for [q1b] work they've already done. [q2] That costs [q2b] $20,000, [q3] and it's called [q3b] prior service cost. [q4] It goes [q4b] to OCI first, all of it. [slow] Then it moves into pension expense, [ti2] a little each year. Say it's $5,000 a year. [m1] So AOCI starts with [m1b] $20,000 of [m0] this cost, [m2] and a year later, [m2b] $15,000 is left. [m3] A year after that, it's [m3b] $10,000, [m4] then [m4b] $5,000, [m5] and by the end of Year 6, [m5b] nothing is left. [pj] Each year's part is [ti3] a reclassification, just like the bond's. [y1] Debit [y1b] pension expense, [y2] and credit [y2b] OCI. [y4] Net income goes down, OCI goes up, and comprehensive income [y4b] stays the same. [y3] The other pension item is [y3a] actuarial gains and losses, when a plan does better or worse than expected. Those go to OCI first, too, and they [y3b] start to leave once they've grown large enough.

## The finished statement (statement)

```screen
# __@ti1 Polar Co.'s__ statement of comprehensive income
statement | Year 2
- @v1 __@v1b Net income__ | $200,000
- @v2 (label) Other comprehensive income, __@v2b* net of tax__ |
- @v3 > __@v3b Holding gain on the bond__ | 2,250
- @v3c > __@v3d Reclassification of realized gain__ | (8,250)
- @v4 > __@v4b Foreign currency translation__ | 30,000
- @v5 > __@v5b Prior service cost__ | (15,000)
- @v6 (total) __@v6b Other comprehensive income__ | ((@v6c 9,000))
- @v7 (double) __@v7b=arrow Comprehensive income__ | ((@v7c $209,000))
--- @run
# AOCI is __@ti2 the running total__
bridge h=400 max=36000 $
- @z1 (start) __@z1c January 1__ | ((@z1b=black 6,000))
- @z2 The bond, // net | -6,000
- @z3 Translation | +30,000
- @z4 Prior service cost | -15,000
- @z5 (total) __@z5c December 31__ | ((@z5b 15,000))
--- @chk
# You can __@ti3 check it from equity__
table Polar Co.'s equity, Year 2 |
- @h1 It went from $900,000 to $1,159,000 | ((@h1b=black $259,000))
- @h2 Take out the __@h2c new stock sold__ | ((@h2b=black (100,000)))
- @h3 Add back __@h3c the dividends__ | ((@h3b=black 50,000))
- (total) @h4 Comprehensive income | ((@h4b $209,000))
--- @fmt
# There are __@ti4 two ways__ to present it
buckets h=190
- @d1 ![report] __@d1b One statement__
  - @d1 Net income, then OCI, then the total
- @d2 ![invoice] __@d2b Two statements__, one after the other
  - @d2 The second one __@d2c starts with net income__
note @d3 __@d3b=yellow* Not allowed__ ;; Showing OCI only in the statement of changes in equity
```

Now we can put together [ti1] Polar Co.'s Year 2. [v1] It starts with [v1b] net income, $200,000. [v2] Then comes other comprehensive income, with every item [v2b] net of tax. [v3] For the bond, there's [v3b] Year 2's $2,250 holding gain after tax, [v3c] and the reclassification adjustment takes out [v3d] the realized gain, $8,250 after tax. [v4] There's [v4b] a translation gain on the French subsidiary, $30,000. [v5] And there's [v5b] the prior service cost, $15,000 after tax. [v6] So [v6b] other comprehensive income is [v6c] $9,000, [v7] and [v7b] the bottom line is [v7c] $209,000. [run] On the balance sheet, AOCI is [ti2] the running total. [z1] It [z1c] started the year at [z1b] $6,000, from the bond. [z2] The bond's net minus $6,000 clears that out, [z3] the translation gain comes in, [z4] and the pension cost comes off. [z5] It [z5c] ends the year at [z5b] $15,000. [chk] You can also [ti3] check comprehensive income from equity, and a question may ask for it that way. [h1] Polar's equity went up by [h1b] $259,000. [h2] Take out [h2b] $100,000 of [h2c] new stock, [h3] add back [h3b] $50,000 of [h3c] dividends, [h4] and you're at [h4b] $209,000 again. [fmt] There are [ti4] two ways to present all this. [d1] It can be [d1b] one long statement, with net income, then OCI, and then the total. [d2] Or it can be [d2b] two statements, one right after the other. The first one is the income statement, and the second one [d2c] starts with net income. [d3] What's [d3b] not allowed is showing OCI only in the statement of changes in equity.

## A share of someone else's OCI (share)

```screen
# In Year 3, Polar Co. buys __@ti1 30% of a ski hotel__
[left 38]
image mountain-hotel 1:1 w=480
[right]
big @eq By __@eqb the equity method__
table Moon Bear Lodge, Year 3 | All of it | Polar Co.'s 30%
- @g1 Net income | $200,000 | @g1b ((@g1c $60,000))
- @g2 OCI | 50,000 | @g2b ((@g2c 15,000))
--- @gj
# Each part __@ti2 stays what it is__
journal December 31, Year 3
- @o1 Dr Investment in Moon Bear Lodge | 75,000
- @o2 Cr __@o2b Equity in earnings (net income)__ | 60,000
- @o3 Cr __@o3b* Share of Moon Bear Lodge's OCI__ | 15,000
text @o4 Dividends are __@o4b=yellow in neither one__: they reduce the investment
```

There's one more way to get OCI, and that's from [ti1] another company. In Year 3, Polar Co. buys 30% of Moon Bear Lodge, which runs a ski hotel, [eq] and accounts for it by [eqb] the equity method. [g1] The lodge has net income of $200,000, [g1b] so Polar Co.'s share is [g1c] $60,000. [g2] It also has OCI of $50,000, [g2b] and 30% of that is [g2c] $15,000. [gj] Each part [ti2] stays what it is. [o1] The investment goes up by $75,000. [o2] $60,000 goes in [o2b] Polar Co.'s net income, [o3] and $15,000 goes in [o3b] Polar Co.'s own OCI. [o4] If the lodge pays dividends, they go [o4b] in neither one. They just make the investment smaller.

## The whole thing on one screen (recap)

```screen
# Other comprehensive income, in short
recap
- @r1 :list-checks: The list | @r1b __@z1* PUFI__, four kinds of items
- @r2 :chart-line: Stock, credit losses, bills in yen | @r2b __@z2=yellow* Net income__
- @r3 :percent: Tax | @r3b __@z3* Follows each item__ into OCI
- @r4 :undo-2: When a bond is sold | @r4b The gain __@z4* moves to net income__
- @r5 :calendar-days: Pension amounts | @r5b Move to expense __@z5* over time__
- @r6 :layers: AOCI | @r6b __@z6* The running total__, in equity
```

Here's all of it on one screen. [r1] What goes in OCI [r1b] spells [z1] {PUFI|puffy}. [r2] A gain on stock, a credit loss, and a bill in yen [r2b] all go in [z2] net income. [r3] Tax [r3b] [z3] follows each item into OCI. [r4] When a bond is sold, [r4b] its gain [z4] moves over to net income, so it's counted once. [r5] Pension amounts [r5b] move to expense [z5] over time. [r6] And AOCI [r6b] is [z6] the running total, in stockholders' equity. So before you do any math, check the list.

## Where to go next (outro)

[links] That's other comprehensive income. [next] In the next video, we'll stay with the year of the sale: what happens to OCI when the price has slipped since last year, when it's a loss, and when it belongs to another company. [date] Catch your breath first.
