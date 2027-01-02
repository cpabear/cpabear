---
number: 11.5
title: A cash flow hedge, // from the first day to the last
subtitle: One ferry company, three years, and every entry
bear: laptop
spoken: shine
links: Derivatives and Hedge Accounting: the chapter, its practice questions, and a simulation
---

## The swap swings, and the cost does not (hook)

```screen
# A cash flow hedge __@h0* can run for years__
[left 40]
image ferry 1:1 w=500
[right]
list plain
- @h1 Bear Ferries Inc. owes __@h1b $3,000,000__
- @h2 The rate on the loan __@h2b=yellow moves with the market__
- @h3 So it has __@h3b* an interest rate swap__
--- @sw
# The swap's value __@ti1 swings__
chart h=560 x=0..3 y=-40000..120000:40000 $ xt="0 Day one, 1 Year 1, 2 Year 2, 3 Year 3" right=300
- @ti1 line green 0,0 1,112000 2,-29000 3,0
- @s1 (hl@s1b) dot dark 1,112000 at=1.08,116000 ;; $112,000, an asset
- @s2 (hl@s2b) dot dark 2,-29000 at=2.1,-33000 ;; -$29,000, a liability
- @s3 dot dark 3,0 at=3.05,4000 ;; $0
--- @ie
# The cost of the loan __@ti2* never moves__
columns h=430 $ max=180000
- @i1 green Year 1 | 150000
- @i2 green Year 2 | 150000
- @i3 green Year 3 | ((@i3b 150000))
```

A cash flow hedge [h0] can run for years, with entries in every one of them. Here's one. [h1] Bear Ferries owes [h1b] $3,000,000, [h2] and the interest rate on that loan [h2b] moves with the market. [h3] So it also has [h3b] an interest rate swap. [sw] Now look at that swap. [ti1] [s1] After one year, it's an asset, worth [s1b] $112,000. [s2] After two years, it's a liability of [s2b] $29,000. [s3] And after three, it's gone. [ie] But the cost of the loan? [i1] $150,000 in Year 1, [i2] $150,000 in Year 2, [i3] and [ti2] [i3b] $150,000 in Year 3. [title] In this video, we'll make that happen, one entry at a time. We'll start with [deal day1 rates] the contracts and the rates. Then we'll do [y1] Year 1, [y2v y2c y2r aoci] Year 2, [y3] and Year 3. And at the end, we'll see [flat early] what the hedge changed, and what happens if it ends early.

## The loan and the swap (deal)

```screen
# The loan's rate is __@ti0 SOFR plus 2%__
[left 38]
image floating-rate-buoy 1:1 w=480
[right]
table The loan | Terms
- @a1 Borrowed on January 1, Year 1 | ((@a1b=black $3,000,000))
- @a2 Due | __@a2b In three years__
- @a3 Interest, each December 31 | __@a3b SOFR + 2%__
[full]
small @a3c SOFR: the secured overnight financing rate, a market rate
--- @sp
# The swap trades SOFR for __@ti1 a fixed 3%__
[left 40]
image swap-partners 1:1 w=500
[right]
list plain
- @b1 Bear Ferries Inc. pays the bank __@b1b 3%__
- @b2 The bank pays Bear Ferries Inc. __@b2b SOFR__
- @b3 Both on __@b3b $3,000,000__, every December 31
--- @fi
# Together, they cost __@ti2* 5%__
table What Bear Ferries Inc. pays | Rate
- @c1 On the loan | __@c1b SOFR + 2%__
- @c2 To the bank | __@c2b + 3%__
- @c3 From the bank | __@c3b - SOFR__
- (total) @c4 In all | ((@c4b 5%))
text @c5 5% of $3,000,000 is __@c5b* $150,000 a year__
```

Start with the loan. On January 1, Year 1, Bear Ferries borrows [a1] [a1b] $3,000,000. [a2] It's due [a2b] in three years. [a3] Every December 31, it pays interest at {SOFR|so-fer}, [a3b] [ti0] plus 2%. It's a market rate, so nobody knows [a3c] what it'll be next year. [sp] So on the same day, the company signs a swap with a bank. [b1] Bear Ferries pays the bank [b1b] [ti1] a fixed 3%, [b2] and the bank pays back [b2b] {SOFR|so-fer}. [b3] Both are figured on [b3b] $3,000,000, on the same day that the interest is due. [fi] Put the two together. [c1] On the loan, the company pays [c1b] {SOFR|so-fer} plus 2%. [c2] It pays the bank [c2b] another 3%, [c3] and it gets [c3b] {SOFR|so-fer} back. [c4] What's left is [c4b] [ti2] 5%. [c5] And 5% of $3,000,000 is [c5b] $150,000 a year.

## Day one: a memo, and one entry (day1)

```screen
# First, __@ti0 write the hedge down__
[left 38]
image signing 1:1 w=480
[right]
list ticks
- @m1 What is hedged: __@m1b the loan's interest__
- @m2 With what: __@m2b the swap__
- @m3 Against what: __@m3b changes in SOFR__
- @m4 How you will __@m4b test that it works__
[full]
text @m5 Without this on day one, there is __@m5b=yellow* no hedge accounting__
--- @en
# The loan __@ti2 gets an entry__
journal January 1, Year 1
- @e1 Dr __@e1b Cash__ | 3,000,000
- @e2 Cr __@e2b Notes payable__ | 3,000,000
text @e4 Hedging it __@e4b changes nothing here__
--- @ns
# The swap __@ti1 gets no entry__
[left 38]
image empty-page 1:1 w=470
[right]
table The swap on day one | Amount
- @n1 Paid to sign it | ((@n1b=black $0))
- @n2 Fair value | ((@n2b=black $0))
[full]
text @n3 Its $3,000,000 is a notional amount: // __@n3b=yellow* a number to multiply by__
```

On day one, [ti0] write the hedge down. [m1] What's being hedged? [m1b] The interest on the loan. [m2] With what? [m2b] The swap. [m3] Against what risk? [m3b] Changes in {SOFR|so-fer}. [m4] And how will you [m4b] test that it works? Here, that's easy, because the amount, the dates, and the rate all match. [m5] Some private companies get more time. But otherwise, if this isn't on paper from the start, [m5b] you can't use hedge accounting. [en] Now the entries. [ti2] The loan gets one. [e1] Debit [e1b] cash, [e2] and credit [e2b] notes payable, for $3,000,000. [e4] The hedge [e4b] doesn't change it. [ns] And the swap? [n1] The company paid [n1b] nothing to sign it, [n2] and it's worth [n2b] nothing yet. So [ti1] there's no entry. [n3] Its $3,000,000 is a notional amount. Nobody lends it, and nobody owes it. It's only [n3b] a number to multiply by.

## Put each rate with its year (rates)

```screen
# SOFR is set __@ti0 a year ahead__
timeline 0..3 pad=110
- @y1 span gray 0..1 Year 1: SOFR 3%
- @y2 span green 1..2 Year 2: SOFR 5%
- @y3 span gray 2..3 Year 3: SOFR 2%
- @d0 0 January 1, // Year 1
- @d1 1 December 31, // Year 1
- @d2 2 December 31, // Year 2
- @d3 3 December 31, // Year 3
text @t1 The rate set on December 31, Year 1, is __@t1b* for Year 2__
--- @cm
# Compare each year's rate __@ti1 with the fixed 3%__
table | Year 1 | Year 2 | Year 3
- @r1 Gets SOFR | 3% | 5% | 2%
- @r2 Pays | 3% | 3% | 3%
- (total) @r3 On $3,000,000 | @r4 ((@r4b=black $0)) | @r5 ((@r5b $60,000)) | @r6 ((@r6b=black -$30,000))
```

Next, put each rate with its own year. Be careful. [ti0] Each rate is set on the day before its year begins. [d0] [y1] On the first day, {SOFR|so-fer} is 3%. That's for Year 1. [d1] On December 31, Year 1, it's reset to 5%. [y2] The date says Year 1, [t1] but the rate is [t1b] for Year 2. [d2] A year later, it drops to 2%. [y3] That's for Year 3, [d3] and then everything ends. [cm] Now compare each rate [ti1] with the fixed 3%. [r1] The company gets {SOFR|so-fer}, [r2] and it pays 3%. [r3] [r4] In Year 1, those are equal, so [r4b] no cash moves. [r5] In Year 2, it gets 2% more than it pays. On $3,000,000, that's [r5b] $60,000, coming in. [r6] And in Year 3, it gets 1% less. That's [r6b] $30,000, going out.

## Year 1: a gain that waits (y1)

```screen
# At the end of Year 1, the swap __@ti0 is worth something__
timeline 0..2 pad=130
- @v0 0 December 31, // Year 1 ;; __@v3b* About $112,000__
- @v1 1 A year later ;; __@v1b $60,000__ coming in
- @v2 2 Two years later ;; __@v2b $60,000__ coming in
text @v3 That is what both payments are __@v3c worth today, at 5%__
--- @en
# The whole gain __@ti1 goes to OCI__
journal December 31, Year 1
- @e1 Dr __@e1b Interest rate swap__ | 112,000
- @e2 Cr __@e2b* Other comprehensive income (OCI)__ | 112,000
text @e3 It is for interest __@e3b that has not happened yet__
--- @ic
# So Year 1's interest __@ti2 is not touched__
table Interest expense | Year 1
- @i1 On the loan, at SOFR (3%) + 2% | ((@i1b=black $150,000))
- @i2 From the swap | ((@i2b=black 0))
- (total) @i3 For the year | ((@i3b $150,000))
```

Now it's December 31, Year 1. {SOFR|so-fer} just went up to 5%, so [ti0] the swap is worth something. Why? [v0] If the rate stays there, the bank will pay [v1] [v1b] $60,000 in a year, [v2] and [v2b] another $60,000 the year after. [v3] Discount those back to today [v3c] at 5%, and together they're worth about [v3b] $112,000. [en] [e1] Debit [e1b] the swap. [e2] And the credit goes to [e2b] other comprehensive income, or OCI. [ti1] All of it. [e3] The gain is for interest [e3b] that hasn't happened yet. [ic] Now Year 1's interest. [i1] {SOFR|so-fer} was 3%, plus 2%, so the loan cost [i1b] $150,000. [i2] The swap didn't pay or collect [i2b] anything. [i3] So [ti2] interest expense is [i3b] $150,000.

## Year 2, step one: the new value (y2v)

```screen
# At the end of Year 2, __@ti0 look at the swap before the cash__
[left 38]
image seesaw 1:1 w=480
[right]
table Just before it settles | Amount
- @v1 Coming in today, for Year 2 | ((@v1b=black $60,000))
- @v2 $30,000 going out in a year, worth today | ((@v2b=black (29,000)))
- (total) @v3 The swap is worth | ((@v3b $31,000))
--- @dn
# It fell __@ti1 by $81,000__
bridge h=440 $
- @b1 (start) Start of // Year 2 | 112000
- @b2 Change in value | -81000
- @b3 (total) Before // the cash | 31000
text @b4 Two good years became __@b4b only one__
--- @en
# A drop in value __@ti2 comes out of OCI__
journal December 31, Year 2
- @e1 Dr __@e1b* Other comprehensive income__ | 81,000
- @e2 Cr __@e2b Interest rate swap__ | 81,000
text @e3 That is __@e3b where the gain went__
```

Year 2 is the busy one, so we'll take three steps. Step one is the new value, [ti0] before any cash moves. On December 31, {SOFR|so-fer} drops to 2%. So what is the swap worth? [v1] The bank owes [v1b] $60,000 for Year 2, and it pays that today. [v2] But for Year 3, it's the company that will owe $30,000. At 2%, that's worth [v2b] $29,000 today. [v3] Take one from the other, and the swap is worth [v3b] $31,000. [dn] [b1] It started the year at $112,000. [b3] Now it's at $31,000, [b2] so it fell [ti1] by $81,000. [b4] A year ago, two good years were coming. [b4b] Now there's only one, and it's due today. [en] Here's the entry. [e1] Debit [e1b] OCI for $81,000, [ti2] [e3] because that's [e3b] where the gain went. [e2] And credit [e2b] the swap.

## Year 2, step two: the cash (y2c)

```screen
# Then __@ti0 the bank pays__
[left 38]
image settled-in-cash 1:1 w=480
[right]
journal December 31, Year 2
- @e1 Dr __@e1b Cash__ | 60,000
- @e2 Cr __@e2b Interest rate swap__ | 60,000
[full]
text @e3 The cash is __@e3b=yellow not a new gain__. // It is __@e3c* part of the swap's value__, paid out
--- @lb
# Now the swap is __@ti1=yellow a liability__
bridge h=440 $
- @b1 (start) Before // the cash | 31000
- @b2 Cash received | -60000
- @b3 (total) After // the cash | -29000
text @b5 It is what Bear Ferries Inc. owes __@b5b for Year 3__
--- @mi
# One day, and __@ti2* two values__
buckets h=210
- @c1 ![scale] Before the cash: __@c1b $31,000__
  - @c2 Use it for __@c2b the change in value__
- @c3 ![cash] After the cash: __@c3b -$29,000__
  - @c4 Use it for __@c4b the balance sheet__
text @c5 From $112,000 straight to -$29,000 is __@c5a $141,000__, // and $60,000 of that __@c5b=yellow is cash__
```

Step two is the cash. [ti0] The bank pays its $60,000. [e1] Debit [e1b] cash, [e2] and credit [e2b] the swap. [e3] Why not credit a gain? Because this [e3b] isn't a new one. That payment [e3c] was already in the swap's value. [lb] So look at the swap now. [b1] It was worth $31,000, [b2] and $60,000 just came out of it. [b3] It's at negative $29,000, so [ti1] it's a liability. [b5] That's what the company owes [b5b] for Year 3. [mi] So the swap has two values on one day, and you need [ti2] both. [c1] Use the value before the cash, [c1b] $31,000, [c2] for [c2b] the change in value. [c3] Use the value after the cash, [c3b] negative $29,000, [c4] for [c4b] the balance sheet. [c5] Go straight from one year-end to the next, and you'd get a loss of [c5a] $141,000. But $60,000 of that [c5b] is just cash.

## Year 2, step three: the interest (y2r)

```screen
# Year 2's interest __@tia is here__, so __@ti0* the gain can leave__
journal December 31, Year 2
- @e1 Dr __@e1b Other comprehensive income__ | 60,000
- @e2 Cr __@e2b* Interest expense__ | 60,000
list plain
- @e3 How much? The part __@e3b that was for Year 2__
- @e4 Which line? The one __@e4b that was hedged__
- @e5 This is a __@e5b reclassification__: out of equity, into net income
--- @ic
# Year 2 costs __@ti1 $150,000__, too
table Interest expense | Year 2
- @i1 On the loan, at SOFR (5%) + 2% | ((@i1b=black $210,000))
- @i2 From OCI | ((@i2b=black (60,000)))
- (total) @i3 For the year | ((@i3b $150,000))
text @i4 That is 5% of the loan: __@i4b* 3% from the swap, and 2% on top__
```

Step three is the one that people forget. Year 2's interest [tia] is an expense now, so the gain that was waiting for it [ti0] can leave. [e3] How much? [e3b] The part that was for Year 2, and that's the same $60,000. [e1] Debit [e1b] OCI, [e2] and credit [e2b] interest expense. [e4] It goes there because that's the line [e4b] that was hedged. [e5] It's called [e5b] a reclassification, because an amount moves out of equity and into net income. [ic] Now look at Year 2's interest. [i1] {SOFR|so-fer} was 5%, plus 2%, so the loan cost [i1b] $210,000. [i2] Take off [i2b] the $60,000, [i3] and you're at [ti1] [i3b] $150,000. [i4] Don't expect 3%. The swap fixed {SOFR|so-fer} at 3%, [i4b] but the other 2% is always there.

## OCI is the year, and AOCI is the balance (aoci)

```screen
# OCI is __@ti0 what happened this year__
table Other comprehensive income | Year 2
- @o1 The swap lost value | ((@o1b=black -$81,000))
- @o2 Moved to interest expense | ((@o2b=black -60,000))
- (total) @o3 OCI for Year 2 | ((@o3b -$141,000))
--- @ac
# AOCI is __@ti1 what is left in equity__
table Accumulated OCI (AOCI) | Amount
- @a1 At the start of Year 2 | ((@a1b=black $112,000))
- @a2 OCI for Year 2 | ((@a2b=black -141,000))
- (total) @a3 At the end of Year 2 | ((@a3b -$29,000))
--- @ck
# Now check it: __@ti2* the two should match__
[left 38]
image scale 1:1 w=480
[right]
table December 31, Year 2 | Amount
- @c1 The swap, a liability | ((@c1b $29,000))
- @c2 AOCI, a loss in equity | ((@c2b $29,000))
[full]
text @c3 What waits in equity is __@c3b only for Year 3__
```

Keep two totals apart. OCI is [ti0] what happened this year. [o1] In Year 2, the swap lost [o1b] $81,000. [o2] Then you moved [o2b] another $60,000 to interest expense, and that takes OCI down, too. [o3] So OCI for Year 2 is [o3b] negative $141,000. [ac] AOCI is accumulated OCI, [ti1] what's left in equity. [a1] It started the year at [a1b] $112,000. [a2] Take off [a2b] the $141,000, [a3] and it's [a3b] negative $29,000. [ck] And here's a check for a hedge like this one. [c1] The swap is a liability of [c1b] $29,000. [c2] AOCI is a loss of [c2b] $29,000. [ti2] They match, [c3] because what still waits is [c3b] only for Year 3. If they don't, an entry is missing.

## Year 3: the other way around (y3)

```screen
# In Year 3, __@ti0=yellow Bear Ferries Inc. pays the bank__
table December 31, Year 3 | Amount
- @v1 The swap, at the start of the year | ((@v1b=black -$29,000))
- @v2 The swap, just before it settles | ((@v2b=black -$30,000))
- (total) @v3 One more loss, to OCI | ((@v3b -$1,000))
--- @cs
# The cash __@ti1 ends the swap__
journal The settlement
- @e1 Dr __@e1b Interest rate swap__ | 30,000
- @e2 Cr __@e2b Cash__ | 30,000
journal The reclassification
- @e3 Dr __@e3b* Interest expense__ | 30,000
- @e4 Cr __@e4b Other comprehensive income__ | 30,000
--- @ic
# The loss __@ti2 makes interest go up__
table Interest expense | Year 3
- @i1 On the loan, at SOFR (2%) + 2% | ((@i1b=black $120,000))
- @i2 From OCI | ((@i2b=black 30,000))
- (total) @i3 For the year | ((@i3b $150,000))
text @i4 The swap and AOCI are both __@i4b* at zero__
```

Year 3 has the same steps, but now [ti0] the company pays. [v1] The swap starts the year at [v1b] negative $29,000. [v2] The payment is a year closer now, so just before it settles, it's [v2b] negative $30,000. [v3] That's [v3b] one more thousand of loss, and it goes to OCI. [cs] Then the cash. [e1] Debit [e1b] the swap, [e2] and credit [e2b] cash for $30,000. [ti1] The swap is over. And last, the reclassification. It's a loss this time, [e3] so you debit [e3b] interest expense, [e4] and credit [e4b] OCI. [ic] [i1] {SOFR|so-fer} was only 2%, plus 2%, so the loan cost [i1b] $120,000. [i2] The loss [ti2] [i2b] adds $30,000, [i3] and it's [i3b] $150,000 again. [i4] The swap is at zero, and so is AOCI, [i4b] because there's nothing left to wait for.

## What the hedge changed (flat)

```screen
# Without hedge accounting, __@ti0=yellow the cost jumps around__
columns h=470 $ max=320000
- @g1 dark Year 1 // $150,000 - $112,000 | ((@g1b=black 38000))
- @g2 dark Year 2 // $210,000 + $81,000 | ((@g2b=black 291000))
- @g3 dark Year 3 // $120,000 + $1,000 | ((@g3b=black 121000))
text @g0 Each year's interest, with the swap's gain or loss __@g0b in earnings__
--- @wi
# With it, each year __@ti1* looks the same__
table Cost in earnings | Without | With
- @w1 Year 1 | $38,000 | ((@w1b $150,000))
- @w2 Year 2 | 291,000 | ((@w2b 150,000))
- @w3 Year 3 | 121,000 | ((@w3b 150,000))
- (total) @w4 All three years | ((@w4a=black $450,000)) | ((@w4b=black $450,000))
text @w5 Hedge accounting changes the year, __@w5b* not the total__
```

What if nobody had written that memo on day one? Then the swap's gains and losses go [g0] [g0b] straight to earnings. [g1] In Year 1, take the $112,000 gain off the interest, and it looks like the loan cost [g1b] $38,000. [g2] In Year 2, add the $81,000 loss, and it's [g2b] $291,000. [ti0] [g3] And in Year 3, it's [g3b] $121,000. [wi] With hedge accounting, it's [w1] [w1b] $150,000, [w2] [w2b] $150,000, [w3] and [ti1] [w3b] $150,000. Now add up [w4] each column. [w4a] $450,000, [w4b] and $450,000. [w5] So hedge accounting doesn't change what the loan costs. It changes [w5b] which year the gain or loss lands in.

## What if the swap ends early? (early)

```screen
# Suppose the swap ends __@ti0 after Year 1__
[left 38]
image torn-contract 1:1 w=480
[right]
list plain
- @p1 The bank pays its value, __@p1b $112,000__
- @p2 The swap __@p2b is off the books__
- @p3 But __@p3b* AOCI still holds $112,000__
--- @qu
# Now ask: __@ti1 will the interest still come?__
buckets h=220
- @q1 ![loan] The loan __@q1b is still there__
  - @q2 The gain __@q2b stays in AOCI__
  - @q3 To interest expense, // __@q3b* in Years 2 and 3__
- @q4 ![check] The loan __@q4b is paid off, too__
  - @q5 The interest __@q5b=yellow probably will not happen__
  - @q6 All $112,000 goes // __@q6b* to earnings now__
```

One more case. Suppose the company ends the swap [ti0] after Year 1. [p1] The bank pays what it's worth, [p1b] $112,000. [p2] The swap [p2b] is off the books. [p3] But AOCI [p3b] still holds $112,000. Where does that go? [qu] Ask one question. [ti1] Will the interest still come? [q1] If the loan [q1b] is still there, yes. [q2] So the gain [q2b] stays in AOCI, [q3] and it moves to interest expense [q3b] over Years 2 and 3, as that interest is recorded. [q4] But suppose that the company [q4b] pays off the loan, too. [q5] Then that interest [q5b] probably won't happen, so there's nothing to wait for. [q6] The whole $112,000 [q6b] goes to earnings right away.

## The steps to remember (recap)

```screen
# The same steps, __@ti0 every year__
recap
- @k1 Day one | @k1b __@k1c* Write the memo__, and leave the notional alone
- @k2 The rates | @k2b __@k2c* Put each one__ with its own year
- @k3 The new value | @k3b __@k3c* The change goes to OCI__, before the cash
- @k4 The cash | @k4b __@k4c* Goes against the swap__, not to a gain
- @k5 The interest | @k5b __@k5c* Move that year's part__ out of OCI
- @k6 The check | @k6b __@k6c* AOCI matches the swap__
```

So here are the steps, [ti0] the same every year. [k1] On day one, [k1b] [k1c] write the memo, and leave the notional amount alone. [k2] Put each rate [k2b] [k2c] with its own year. [k3] At year-end, find the new value first. [k3b] [k3c] The change goes to OCI. [k4] Then the cash [k4b] [k4c] goes against the swap. [k5] Then move [k5b] [k5c] that year's part out of OCI, to interest expense. [k6] And at the end, check that [k6b] [k6c] AOCI matches the swap.

## Where to go next (outro)

[links] The swap went up, and then it came back down. But with every entry in its place, the loan cost the same each year. [next] In the next video, we'll go back to leases, but this time, you're the one who owns the truck.
