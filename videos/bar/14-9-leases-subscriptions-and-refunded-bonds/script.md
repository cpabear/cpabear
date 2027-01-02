---
number: 14.9
title: Leases, subscriptions, // and refunded bonds
subtitle: The same deal, in the fund and for the whole city
bear: scale
voice: Wren
spoken: shine
links: Capital Assets and Infrastructure Assets: the chapter, practice questions, and a simulation
---

## One deal, written down twice (hook)

```screen
# A city writes each deal down __@ti1* twice__
[left 40]
image two-books 1:1 w=540
[right]
list plain
- @h1 __@h1b Leases__, such as an office
- @h2 __@h2b Software subscriptions__
- @h3 __@h3b Refunded bonds__: new ones for old
big @h4 One for the fund, // and one for __@h4b the whole city__
--- @of
# The first year of __@ti2 one office lease__
[left 40]
image office 1:1 w=540
[right]
table Bear Creek, Year 1 | Amount
- @f1 In the fund | ((@f1b=black $1,145,000))
- @w1 For the whole city | ((@w1b=black $270,000))
text @sm __@sm1* Both are right__
```

When a city [h1] leases [h1b] an office, [h2] pays for [h2b] software by the year, [h3] or trades [h3b] its old bonds for new ones, it writes the deal down [ti1] twice. [h4] It goes in the fund, and it goes in the statements for [h4b] the whole city. And the two can look nothing alike. [of] Take Bear Creek. It has just leased [ti2] an office for four years. [f1] In the first year, its fund shows [f1b] $1,145,000 for that office. [w1] The statements for the whole city show [w1b] $270,000. [sm] It's the same office, and the same rent, and [sm1] both numbers are right. [title] In this video, we'll see why. First, we'll look at [views] what each set of books is for. Then we'll do [lease] the day that a lease starts, [pay] the first payment, and [short] the leases that don't count. After that comes [sbita] the software, and [refund] the bonds, [defer] in both sets of books. And at the end, we'll see [nica] where the new bonds go in net position.

## This year, or the long run (views)

```screen
# Two sets of books, __@ti1 two questions__
buckets h=230
- @a1 ![ledger] __@a1b* The fund__
  - @a2 What can it spend __@a2b this year__?
- @b1 ![whole-city-model] __@b1b* The whole city__
  - @b2 What does it __@b2b own and owe__?
--- @who
# Who shows the things __@ti2 that last for years__?
table Does it show this at year-end? | The fund | The whole city
- @c1 The office it leases | @c1a __@c1b=yellow No__ | @c1c __@c1d Yes__
- @c2 The debt for it | @c2a __@c2b=yellow No__ | @c2c __@c2d Yes__
```

The two sets of books ask [ti1] two different questions. [a1] [a1b] The fund asks, [a2] what can we spend [a2b] this year? So it follows the money that comes in and goes out. [b1] The government-wide statements are for [b1b] the whole city. [b2] They ask, what does the city [b2b] own, and what does it owe? [who] So think about something [ti2] that lasts for years. [c1] The right to use an office for four years [c1a] is [c1b] never on the fund's balance sheet, [c1c] but it's there [c1d] for the whole city. [c2] And it's the same with a debt that takes years to pay. [c2a] The fund [c2b] leaves it out, [c2c] and the whole city [c2d] shows it.

## The day the lease starts (lease)

```screen
# Bear Creek __@ti1 leases an office__
[left 42]
image read-the-lease 1:1 w=540
[right]
list plain
- @a1 It runs for __@a1b four years__
- @a2 The rent is due __@a2b every December 31__
big @a3 Worth today: ((@a3b $900,000))
text @a4 This is the __@a4b* present value__ of the rent, // at 5% interest
--- @gw
# The whole city: __@ti2 an asset and a debt__
[left 62]
journal January 1, for the whole city
- @g1 Dr __@g1b* Lease asset__ | 900,000
- @g2 Cr __@g2b* Lease liability__ | 900,000
text @g3 Companies have two kinds of lease. // For a city, there is __@g3b only one__.
[right]
image office 1:1 w=400
--- @fd
# The fund: __@ti3 as if it borrowed, and spent__
journal January 1, in the fund
- @h1 Dr Expenditures: __@h1b* capital outlay__ | 900,000
- @h2 Cr __@h2b* Other financing source__: lease | 900,000
text @h3 One goes out and the other comes in, // so fund balance __@h3b has not moved__
```

So let's do the office. [ti1] Bear Creek signs the lease on January 1. [a1] It runs for [a1b] four years, [a2] and the rent is due [a2b] every December 31. [a3] Add up all of that rent at what it's worth today, and you get [a3b] $900,000. [a4] That's called [a4b] the present value, and here it's at 5% interest. [gw] For the whole city, it's [ti2] like buying something with borrowed money. [g1] The city has the right to use the office. That's [g1b] a lease asset. [g2] And it owes the rent. That's [g2b] a lease liability. Both start at $900,000. [g3] A company would have to ask if this is a finance lease or an operating lease. A city doesn't. It has [g3b] only one kind. [fd] The fund can't show the asset or the debt. So it writes the deal down [ti3] as if the city had borrowed $900,000, and spent it in the same minute. [h1] The spending is called [h1b] a capital outlay expenditure. [h2] And the borrowing is called [h2b] an other financing source. That's money coming in that isn't revenue. [h3] They're the same size, so on day one, fund balance [h3b] hasn't moved.

## The first payment (pay)

```screen
# On December 31, the city __@ti1 pays the rent__
stack max=245000 The first payment: $245,000
- @b2 gray 45000 __@b2b $45,000__ ;; Interest
- @b3 green 200000 __@b3b $200,000__ ;; Pays down the debt
text @b4 $900,000 × 5% = __@b4b $45,000__ of interest
--- @pf
# Both parts are __@ti2 spending, in the fund__
[left 62]
journal December 31, in the fund
- @p1 Dr __@p1b* Debt service__: interest | 45,000
- @p2 Dr __@p2b* Debt service__: principal | 200,000
- @p3 Cr Cash | 245,000
[right]
image cash 1:1 w=400
--- @pw
# For the whole city, __@ti3 only the interest__ is an expense
table For the whole city | January 1 | December 31
- @c1 Lease liability | $900,000 | @c1b ((@c1c=black $700,000))
- @c2 Lease asset | $900,000 | @c2b ((@c2c=black $675,000))
text @c3 $900,000 / 4 years = __@c3b* $225,000 of amortization__
text @c4 Use the lease, or the asset's own life, // whichever is __@c4b* shorter__
--- @yr
# Here are __@ti4 both of those numbers__
table Year 1 | The fund | The whole city
- @d1 The day it starts | $900,000 | 
- @d2 The payment | 245,000 | 
- @e1 Interest | | $45,000
- @e2 Amortization | | 225,000
- (total) @d3 Year 1 | ((@d3b $1,145,000)) | @e3 ((@e3b $270,000))
text @d5 The fund takes it all at the start. // The whole city __@d5b spreads it out__.
```

Now it's the end of the year, and [ti1] the rent is due. The first payment is $245,000. How much of that is interest? [b2] [b4] Take 5% of the $900,000 that it owed all year, and that's [b2b] [b4b] $45,000. [b3] The other [b3b] $200,000 pays down the debt. [pf] In the fund, [ti2] both parts are spending. The name for it is debt service, which means paying back what you owe. [p1] So there's [p1b] $45,000 of debt service for interest, [p2] and [p2b] $200,000 for principal, [p3] and the cash goes out. [pw] For the whole city, [ti3] only the interest is an expense. [c1] The $200,000 just brings the liability down, [c1b] to [c1c] $700,000. [c2] But the asset gets used up, too. [c3] Spread the $900,000 over four years, and that's [c3b] $225,000 of amortization a year. [c2b] So the asset is down to [c2c] $675,000. [c4] You'd use the asset's own life if that were [c4b] shorter than the lease. [yr] So here's [ti4] the whole year. [d1] The fund shows 900,000 on the day it starts, [d2] and 245,000 for the payment. [d3] That's [d3b] $1,145,000. [e1] The whole city shows 45,000 of interest, [e2] and 225,000 of amortization. [e3] That's [e3b] $270,000. [d5] So the fund takes it all at the start, and the whole city [d5b] spreads it out.

## Leases that don't count (short)

```screen
# 12 months or less: __@ti1* a short-term lease__
[left 42]
image calendar 1:1 w=500
[right]
list plain
- @s1 __@s1b=yellow No__ lease asset
- @s2 __@s2b=yellow No__ lease liability
- @s3 Just __@s3b record each payment__
--- @op
# Count __@ti2 the longest that it could run__
[left 42]
image buses 1:1 w=540
[right]
list plain
- @o1 Some buses, for __@o1b 8 months__
- @o2 The city can add __@o2b 8 more__
big @o3 8 + 8 = ((@o3b=black 16 months))
text @o4 It is __@o4b=yellow* not short-term__
--- @pk
# What if __@ti3 a company runs it__?
[left 42]
image parking-lot 1:1 w=540
[right]
list plain
- @q1 A company runs the city's parking // lot, and __@q1b keeps the fees__
- @q2 __@q2b* The city still reports it__ // as a capital asset
```

Some leases skip all of this. If a lease can't run for more than 12 months, it's [ti1] a short-term lease. [s1] There's [s1b] no asset, [s2] and [s2b] no liability. [s3] The city [s3b] just records each payment. [op] But be careful. You have to count [ti2] the longest that it could run. [o1] Say that Bear Creek leases some buses for [o1b] 8 months, [o2] and the contract lets it add [o2b] 8 more. [o3] That could be [o3b] 16 months. [o4] So it's [o4b] not short-term, even if the city plans to give the buses back. [pk] And sometimes, the city is on the other side. [q1] Say that [ti3] a company runs the city's parking lot, and [q1b] keeps the fees. That's a public-private partnership. [q2] The city [q2b] still reports the parking lot as its own capital asset.

## Software by the year (sbita)

```screen
# Bear Creek pays for software __@ti0 by the year__
[left 42]
image cloud-desk 1:1 w=500
[right]
big @k1 Subscription-based // __@k1b* IT arrangement__ (__@k1c SBITA__)
list plain
- @k2 Subscription __@k2b asset__
- @k3 Subscription __@k3b liability__
--- @st
# Which costs __@ti1 go in the asset__?
cards h=230
- @s1 ![read-the-lease] __@s1b 1. Pick it__ ;; __@s1c=yellow Expense__
- @s2 ![tailor-made-software] __@s2b 2. Set it up__ ;; __@s2c* In the asset__
- @s3 ![cloud-hosts-duties] __@s3b 3. Run it__ ;; __@s3c=yellow Mostly expense__
text @s4 Training is __@s4b=yellow* always an expense__, in any step
--- @m
# Bear Creek's __@ti2 permit software__
stack max=480000 In the subscription asset: $480,000
- @m1 gray 330000 __@m1b $330,000__ ;; Payments to come
- @m2 dark 80000 __@m2b $80,000__ ;; Up front
- @m3 green 70000 __@m3b $70,000__ ;; Setup
stack max=480000 Expensed: $40,000
- @m5 (hatch) 40000 __@m5b Picking it, and training__
--- @sm
# What else __@ti3 changes the asset__?
[left 42]
image office-in-the-cloud 1:1 w=500
[right]
list plain
- @n1 Add what the city __@n1b pays up front__
- @n2 Subtract what it __@n2b gets back__ for signing
eq @n3 $480,000 | @n3+0.5 / 4 years | @n4 = ((@n4+0.3 $120,000 a year))
```

Next, the software. Bear Creek uses its permit software over the internet, and pays for it [ti0] by the year. [k1] That's called a [k1b] subscription-based IT arrangement, and you'll see it written as [k1c] S, B, I, T, A. It works just like the lease, in both sets of books. [k2] There's [k2b] a subscription asset, [k3] and [k3b] a subscription liability. [st] The new part is what it costs to get the software going. [ti1] Which of those costs go in the asset? [s1] First, the city [s1b] picks the software. Those costs are [s1c] an expense. [s2] Then it [s2b] sets it up. It writes code, tests it, and installs it. Those costs [s2c] go in the asset. [s3] And once people are [s3b] using it, the cost of looking after it is [s3c] mostly an expense again. [s4] Training is [s4b] always an expense, even if it happens during the setup. [m] So here's [ti2] Bear Creek's. [m1] The payments to come are worth [m1b] $330,000 today, and that's the liability. [m2] The city also paid [m2b] $80,000 up front, [m3] and [m3b] $70,000 to set it up. So the asset is $480,000. [m5] It spent another $40,000 on [m5b] picking the software, and on training, and that's an expense. [sm] Two things can [ti3] change the asset, for software and for an office. [n1] You add what the city [n1b] pays up front. [n2] And you subtract anything that it [n2b] gets back for signing. [n3] Then you spread it out. Bear Creek has this software for four years, [n4] so that's $120,000 a year.

## New bonds for old, in the fund (refund)

```screen
# Trading old bonds for new ones is __@ti1* a refunding__
[left 42]
image note-swap 1:1 w=540
[right]
list plain
- @a1 The old bonds __@a1b built the library__
- @a2 New bonds cost __@a2b less interest__
- @a3 The money waits with __@a3b* an escrow agent__, // who pays off the old bonds
--- @es
# The agent needs __@ti2 $8,500,000__
stack max=8500000 Where the money comes from
- @e1 green 8000000 __@e1b $8,000,000__ ;; From the new bonds
- @e2 dark 500000 __@e2b $500,000__ ;; The city's own cash
--- @fx
# Ask __@ti3 where the money came from__
table In the fund | Amount | What it is
- @x1 New bonds sold | $8,000,000 | @x1b __@x1c Other financing source__
- @x2 Paid from the new bonds | 8,000,000 | @x2b __@x2c* Other financing use__
- @x3 Paid from its own cash | 500,000 | @x3b __@x3c=yellow* Debt service expenditure__
--- @fee
# The fee for selling bonds __@ti4 counts right away__
[left 42]
image underwriter-keeps-slice 1:1 w=520
[right]
list plain
- @y1 In the fund: __@y1b debt service expenditure__
- @y2 For the whole city: __@y2b expense__
- @y3 A company __@y3b=yellow spreads it out__
```

Now the bonds. [a1] Years ago, Bear Creek sold bonds to [a1b] build its library. [a2] Interest rates have dropped since then, so new bonds would [a2b] cost it less. It sells new ones, and uses that money to pay off the old ones. That's called [ti1] a refunding. [a3] Often, it can't pay them off that day, so it locks the money up with [a3b] an escrow agent, who does it later. [es] Here, the agent needs [ti2] $8,500,000. [e1] The new bonds bring in [e1b] $8,000,000, [e2] and the city adds [e2b] $500,000 of its own cash. [fx] In the fund, you have to ask [ti3] where the money came from. [x1] The new bonds bring money in, so they're [x1b] [x1c] an other financing source. [x2] The $8,000,000 then goes straight to the agent. It came from the new bonds, [x2b] so it's [x2c] an other financing use. That's money going out that isn't an expenditure. [x3] But the last $500,000 was the city's own cash. [x3b] So it's [x3c] a debt service expenditure, like any other payment on a debt. [fee] And the bank that sells the new bonds keeps a fee. [y1] In the fund, that's [y1b] a debt service expenditure. [y2] For the whole city, it's [y2b] an expense. [y3] A company [y3b] spreads that fee out over the years. A city [ti4] takes it right away.

## New bonds for old, for the whole city (defer)

```screen
# It paid __@ti1=yellow more than the books said__
[left 42]
image new-library 1:1 w=520
[right]
table The old bonds | Amount
- @a1 Price to pay them off | ((@a1b=black $8,500,000))
- @a2 Net carrying amount | ((@a2b=black (8,260,000)))
- (total) @a3 The difference | ((@a3b $240,000))
text @a4 Net carrying amount: what it owes, // plus __@a4b the premium that's left__
--- @co
# Where does __@ti2 the $240,000 go__?
buckets h=220
- @b1 ![office] A company
  - @b2 __@b2b=yellow A loss__, right now
- @c1 ![whole-city-model] The whole city
  - @c2 __@c2b* Deferred outflow // of resources__
  - @c3 It goes into interest expense, // __@c3b a little each year__
--- @ov
# Over how long? __@ti3* The shorter one__
stack max=10 Years left on the old bonds
- @d1 green 6 __@d1b 6 years__
stack max=10 Years on the new bonds
- @d2 gray 10 __@d2b 10 years__
eq @d3 $240,000 | @d3+0.5 / 6 years | @d4 = ((@d4+0.3 $40,000 a year))
--- @less
# What if it had __@ti4 paid less__?
table Compared with the books | What the city has | Interest expense
- @e1 It paid more | @e1b __@e1c Deferred outflow__ | @e1d Goes up
- @e2 It paid less | @e2b __@e2c Deferred inflow__ | @e2d __@e2e Goes down__
```

For the whole city, the old bonds come off the books, and the new ones go on. [a1] The city paid [a1b] $8,500,000 to get rid of the old bonds. [a2] But they were on the books at [a2b] $8,260,000. [a4] That's the net carrying amount, which is what it owes on the bonds, plus [a4b] the premium that's left. [a3] So it paid [ti1] [a3b] $240,000 more than the books said. [co] Where does [ti2] that go? [b1] A company would call it [b2] [b2b] a loss, right now. [c1] But a city has only swapped one debt for another. So the $240,000 waits [c2] in [c2b] a deferred outflow of resources, as a cost for later years. [c3] Then it goes into interest expense, [c3b] a little each year. [ov] Over how many years? [d1] The old bonds had [d1b] 6 years to go. [d2] The new ones run for [d2b] 10. [ti3] Take the shorter one. [d3] So that's 240,000, over 6 years, [d4] and it adds $40,000 a year to interest expense. [less] It can go the other way, too. [e1] When the city pays more than the books say, [e1b] it has [e1c] a deferred outflow, [e1d] and interest goes up. [e2] If it had [ti4] paid less, [e2b] it would have [e2c] a deferred inflow, [e2d] and interest [e2e] would go down.

## Where the new bonds go (nica)

```screen
# The new bonds go __@ti1* where the old ones did__
[left 34]
image new-library 1:1 w=440
[right]
table Net investment in capital assets | Amount
- @a1 The library, less depreciation | ((@a1b=black $15,000,000))
- @a2 The new bonds | ((@a2b=black (8,000,000)))
- @a3 The deferred outflow | ((@a3b=black 240,000))
- (total) @a4 Library and its bonds | ((@a4b $7,240,000))
--- @pn
# What if the old bonds __@ti2 paid for pensions__?
[left 42]
image pension-nest-egg 1:1 w=520
[right]
list plain
- @b1 __@b1b=yellow No building__ goes with them
- @b2 The new bonds come out of // __@b2b* unrestricted__
```

One question is left. Where do the new bonds go in net position? They go [ti1] where the old ones did. The old bonds built the library, so the new ones belong with the capital assets. [a1] The library is at [a1b] $15,000,000, after depreciation. [a2] Take off [a2b] the $8,000,000 of new bonds. [a3] The deferred outflow goes along with them, so add [a3b] $240,000. [a4] So the library and its bonds put [a4b] $7,240,000 in net investment in capital assets. [pn] But what if the old bonds had [ti2] paid for pensions? [b1] Then there's [b1b] no building that goes with them. [b2] The new bonds would come out of [b2b] unrestricted, just like the old ones.

## Both sets, side by side (recap)

```screen
# The fund, and the whole city
recap
- @r1 :building-2: A lease | @r1b Spending in the fund, __@r1c* an asset and a debt__ for the city
- @r2 :cloud: Software | @r2b Like a lease, with __@r2c* setup costs__ in the asset
- @r3 :landmark: Refunding, in the fund | @r3b Its own cash is __@r3c* debt service__
- @r4 :scale: Refunding, whole city | @r4b The difference waits, over __@r4c* the shorter life__
- @r5 :library: The new bonds | @r5b They go __@r5c* where the old ones did__
```

Let's put it side by side. [r1] A lease [r1b] is spending in the fund, and for the whole city, it's [r1c] an asset and a debt. [r2] Software [r2b] works the same way, and [r2c] the setup costs go in the asset. [r3] When a city refunds its bonds, [r3b] the fund asks where the money came from. The city's own cash is [r3c] debt service. [r4] For the whole city, [r4b] the difference waits, over [r4c] the shorter life. [r5] And the new bonds [r5b] go [r5c] where the old ones did.

## Where to go next (outro)

[links] And that's the last video in the BAR series. We started with one company's numbers, and we've ended with everything that a city owns and owes. If there's a topic that you're still not sure about, go back to its video, and then do its questions. [date] Good luck on the exam.
