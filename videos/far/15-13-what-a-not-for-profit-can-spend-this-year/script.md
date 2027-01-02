---
number: 15.13
title: What a not-for-profit // can spend this year
subtitle: The liquidity note, board designations, and colleges and hospitals
bear: piggy
voice: Boyd
spoken: shine
strip: Financial assets | Liquidity note | Board reserves | Colleges, hospitals
links: NFP Statement of Financial Position: the chapter, practice questions, and simulations
---

## How much is there to spend? (hook)

```screen
# A not-for-profit can __@ti1 own a lot__, and still run short
[left 38]
image nfp-liquidity-jar 1:1 w=500
[right]
list plain
- @h1 Some money is ready __@h1b to spend__
- @h2 Some is __@h2b locked away__
--- @wn
# One note tells you __@wn1 how much is ready__
[left 38]
image notes 1:1 w=460
[right]
big @h3 The __@h3b* liquidity and availability__ note
list plain
- @h4 Liquidity: how quickly something // __@h4b turns into cash__
- @h5 Availability: whether anybody // __@h5b has set it aside__
--- @tw
# The note has __@tw1 two parts__
buckets h=230
- @p1 ![receipts] A part in numbers
  - @p2 What it can spend on // general bills __@p2b within one year__
- @p3 ![letter] A part in words
  - @p4 How it makes sure that // there is __@p4b enough cash__
```

How much can a not-for-profit spend this year? You can't tell from its total assets. [ti1] It can own a lot, and still run short of cash. [h1] Some of its money is ready [h1b] to spend. [h2] But some is [h2b] locked away, because a donor, or its own board, set it aside. [wn] So the rules ask for a note [wn1] that tells you how much is ready. [h3] It's called [h3b] the liquidity and availability note. [h4] Liquidity means how quickly something [h4b] turns into cash. [h5] And availability means whether anybody [h5b] has set that cash aside. [tw] The note has [tw1] two parts. [p1] One is in numbers. [p2] It says what there is for general bills [p2b] in the next year. [p3] The other is in words. [p4] It says how the charity makes sure that there's [p4b] enough cash. [title] In this video, we'll build the numbers for one foundation. We'll [assets] start with its financial assets, [subtract] take out what it can't spend, and [board] see what to do with the board's own savings. Then we'll look at two special kinds of not-for-profits, [colleges] colleges and [hospitals] hospitals.

## Start with financial assets (assets)

```screen
strip 1
# Polar Health Foundation __@ti1 runs free clinics__
[left 38]
image doctor 1:1 w=480
[right]
big @a1 It is a nongovernmental // not-for-profit
list plain
- @a2 At the end of Year 1, // it owns __@a2b $2,500,000__
- @a3 How much can it spend __@a3b in Year 2__?
--- @sp
# The note starts only with __@sp1* financial assets__
buckets h=230
- @f1 ![cash] Financial assets
  - @f2 Cash, or a right to get cash
  - @f3 __@f3b* $1,500,000__
- @n1 ![office] Everything else
  - @n2 Buildings, and insurance paid early
  - @n3 __@n3b=yellow* $1,000,000__, left out
--- @li
# This is what is in __@li1 the $1,500,000__
table End of Year 1 | Amount
- @l1 Cash | $300,000
- @l2 Cash for a new clinic building | 100,000
- @l3 Receivables | 50,000
- @l4 Pledges | 150,000
- @l5 Investments | 900,000
- @l6 (double) Total | ((@l6b $1,500,000))
```

Polar Health Foundation [ti1] runs free clinics. [a1] It's a nongovernmental not-for-profit. [a2] At the end of Year 1, it owns [a2b] $2,500,000. [a3] So how much can it spend [a3b] in Year 2? [sp] The note starts only with [sp1] financial assets. [f1] A financial asset is cash, [f2] or a right to get cash, such as a pledge, or a share of stock. [f3] The foundation has [f3b] $1,500,000 of those. [n1] Everything else stays out of the note. [n2] You can't pay a bill with a building. And insurance that's paid early gets used up. It never turns into cash. [n3] So [n3b] $1,000,000 is out already. [li] Now look inside [li1] the $1,500,000. [l1] There's $300,000 of cash. [l2] There's another $100,000 of cash, for a new clinic building. [l3] Receivables are $50,000. [l4] Pledges, which are promises from donors, are $150,000. [l5] And there are $900,000 of investments. [l6] That's [l6b] $1,500,000. Some of it can't be spent this year, so let's find it.

## Take out what it can't spend (subtract)

```screen
strip 2
# Donors have __@ti1 locked up__ some of it
[left 38]
image safe 1:1 w=480
[right]
list plain
- @d1 The endowment: __@d1b=yellow $600,000__ ;; @d1c It has to stay invested for good
- @d2 The new clinic building: __@d2b=yellow $100,000__ ;; @d2c It cannot pay a general bill
--- @pl
# When will __@pl1 the pledges__ be paid?
[left 38]
image calendar 1:1 w=460
[right]
list
- (v@p1) __@p1b $50,000__ in April of Year 2 ;; @p1c It comes within the year, so it stays in
- (x@p2) __@p2b=yellow $100,000__ in Years 3 and 4 ;; @p2c It comes too late, so it goes out
--- @bd
# The board has __@bd1 locked up__ some, too
[left 38]
image board 1:1 w=480
[right]
big @b1 Set aside for emergencies: // __@b1b=yellow $200,000__
list plain
- @b2 This is called a __@b2b* board designation__
- @b3 The board does not plan to spend it
- @b4 So it goes out, __@b4b as well__
--- @no
# So the note __@no1 looks like this__
statement Polar Health Foundation ;; Liquidity and Availability, December 31, Year 1 | Amount
- @s1 Total financial assets | $1,500,000
- @s2 Endowment | (600,000)
- @s3 Cash for the clinic building | (100,000)
- @s4 Pledges due after one year | (100,000)
- @s5 Board-designated reserve | (200,000)
- @s6 (double) __@s6b Available for general expenditures within one year__ | ((@s6c $500,000))
--- @ov
# It owns $2,500,000, and can spend __@ov1 a fifth of it__
stack max=2500000 Total assets
- @o1 green 500000 __@o1b $500,000__ ;; Ready to spend
- @o2 gray 1000000 __@o2b $1,000,000__ ;; Locked up by donors // or by the board, or due later
- @o3 (hatch) 1000000 __@o3b $1,000,000__ ;; Not financial assets
--- @en
# Two more things about __@en1 an endowment__
[left 38]
image coin-sprout 1:1 w=460
[right]
list
- (x@e1) It lasts only for __@e1b a set number of years__ ;; @e1c Still out, until the years are over
- (v@e2) The board has __@e2b already approved a part__ // to spend in Year 2 ;; @e2c That part stays in
```

Start with the donors. [ti1] They've locked up some of this money. [d1] $600,000 of the investments is [d1b] an endowment. [d1c] It has to stay invested for good, so take it out. [d2] And the cash for the new clinic building, [d2b] $100,000, [d2c] can't pay a general bill, such as the electricity. Take that out, too. [pl] Next, ask when [pl1] the pledges will be paid. [p1] [p1b] $50,000 will come in April of Year 2. [p1c] That's within the year, so it stays in. [p2] The other [p2b] $100,000 will come in Years 3 and 4. [p2c] That's too late, so take it out. [bd] The last part is [bd1] the board's. [b1] It set aside [b1b] $200,000 of the investments for emergencies. [b2] That's called [b2b] a board designation. [b3] The board doesn't plan to spend it, [b4] so it goes out, [b4b] as well. [no] Now [no1] you can write the note. [s1] Start with $1,500,000. [s2] Take out $600,000 for the endowment, [s3] $100,000 for the building, [s4] $100,000 of late pledges, [s5] and the board's $200,000. [s6] What's left is [s6b] available for general expenditures within one year, [s6c] $500,000. [ov] So the foundation owns $2,500,000, and it can spend [ov1] a fifth of it. [o1] [o1b] $500,000 is ready. [o2] [o2b] $1,000,000 is locked up, or comes later. [o3] And [o3b] $1,000,000 was never a financial asset. [en] Before you go on, here are two more things about [en1] endowments. [e1] Some last only for [e1b] a set number of years. That's a term endowment, [e1c] and it's out until the years are over. [e2] But what if the board has [e2b] already approved a part of the earnings to spend in Year 2? [e2c] Then that part stays in.

## The board's own savings (board)

```screen
strip 3
# The same $200,000 is treated __@ti1 in two ways__
buckets h=210
- @r1 ![ledger] Statement of financial position
  - @r2 __@r2b* Without__ donor restrictions
  - @r3 Only a donor can restrict it
- @r4 ![notes] Liquidity note
  - @r5 __@r5b=yellow* Taken out__
  - @r6 The board does not plan to use it
--- @na
# The statement shows it __@na1 on a line of its own__
statement Polar Health Foundation ;; Net Assets, December 31, Year 1 | Amount
- @n1 Without donor restrictions: undesignated | $1,150,000
- @n2 Without donor restrictions: __@n2b* board-designated__ | ((@n2c 200,000))
- @n3 With donor restrictions | 850,000
- @n4 (double) Total net assets | $2,200,000
--- @lc
# What about __@lc1 money it could borrow__?
[left 38]
image bank 1:1 w=480
[right]
big @c1 A bank would lend it __@c1b $300,000__
list plain
- @c2 This is called a __@c2b line of credit__
- @c3 It is a promise to lend, __@c3b=yellow not an asset__
- @c4 So __@c4b* never add it__ to the $500,000
--- @wo
# It belongs in __@wo1* the part in words__
[left 38]
image notes 1:1 w=460
[right]
list ticks
- @q1 Keep enough for __@q1b 6 months__ of bills
- @q2 The board could __@q2b vote__ to use its $200,000
- @q3 The bank would __@q3b lend__ $300,000
```

That $200,000 is a favorite on the exam, because it's treated [ti1] in two ways. [r1] On the statement of financial position, [r2] it's in net assets [r2b] without donor restrictions. [r3] Only a donor can restrict it, and no donor did. The board can change its mind tomorrow. [r4] But in the numbers of the liquidity note, [r5] it's [r5b] taken out, [r6] because the board doesn't plan to use it. [na] The statement can show it [na1] on a line of its own. [n1] The foundation has $1,150,000 that nobody has set aside. [n2] Under it is the [n2b] board-designated part, [n2c] $200,000. Both are without donor restrictions. [n3] Then come the $850,000 with them, [n4] and the total is $2,200,000. [lc] Now, what about [lc1] money that the foundation could borrow? [c1] Say a bank has agreed to lend it up to [c1b] $300,000, whenever it asks. [c2] That's [c2b] a line of credit. [c3] It's only a promise to lend, and [c3b] not an asset. If the foundation takes the cash, it owes the same amount back. [c4] So you [c4b] never add it to the $500,000. [wo] It belongs in [wo1] the other part of the note, the part in words. [q1] There, the foundation says that it keeps enough for [q1b] 6 months of bills. [q2] It says that the board could [q2b] vote to use its $200,000. [q3] And it says that the bank [q3b] would lend $300,000.

## Colleges: tuition and scholarships (colleges)

```screen
strip 4
# Pine Ridge University __@ti1 bills $12,000,000 of tuition__
[left 38]
image university 1:1 w=480
[right]
big @u1 But it also helps its students pay
list plain
- @u2 __@u2b $2,400,000__ of scholarships
- @u3 __@u3b $600,000__ to students who teach classes
--- @wk
# Does the student __@wk1* have to work for it__?
buckets h=230
- @s1 ![student] No: a scholarship
  - @s2 A __@s2b* scholarship allowance__
  - @s3 It __@s3b comes off tuition__
- @s4 ![teacher] Yes: a teaching assistant
  - @s5 __@s5b* Compensation expense__
  - @s6 Tuition __@s6b stays as it is__
--- @tu
# So this is __@tu1 net tuition revenue__
bridge h=370 max=13000000 $
- @t1 (start) Tuition billed | ((@t1b=black 12000000))
- @t2 Scholarship // allowance | ((@t2b=black -2400000))
- @t3 (total) Net tuition // revenue | ((@t3b 9600000))
--- @te
# The entry keeps __@te1 both amounts__
journal Year 1
- @v1 Dr Accounts receivable | 9,600,000
- @v2 Dr __@v2b* Scholarship allowance__ | 2,400,000
- @v3 Cr Tuition revenue | 12,000,000
text @v4 The allowance is __@v4b contra revenue__: it takes away from tuition
--- @do
# What if a donor pays for __@do1 some scholarships__?
[left 38]
image gift 1:1 w=460
[right]
big @g1 A gift for scholarships: __@g1b $800,000__
list plain
- @g2 It is __@g2b* contribution revenue__, // with donor restrictions
- @g3 It is released when the college // __@g3b gives out the scholarships__
- @g4 Net tuition is __@g4b still $9,600,000__
```

Many colleges are not-for-profits, too, and they have a rule of their own. [ti1] Pine Ridge University bills $12,000,000 of tuition for Year 1. [u1] But it also helps its students pay. [u2] It gives [u2b] $2,400,000 of scholarships. [u3] And it pays [u3b] $600,000 to students who teach classes. [wk] To tell those two apart, ask one thing. [wk1] Does the student have to work for it? [s1] For a scholarship, no. [s2] So it's [s2b] a scholarship allowance, [s3] and it [s3b] comes off tuition, like a discount. [s4] A teaching assistant does have to work. [s5] So that's pay, or [s5b] compensation expense, [s6] and tuition [s6b] stays as it is. [tu] So let's find [tu1] the revenue. [t1] The college billed [t1b] $12,000,000. [t2] Take off the [t2b] $2,400,000 of scholarships. [t3] And net tuition revenue is [t3b] $9,600,000. [te] The entry keeps [te1] both amounts. [v1] Debit accounts receivable for the $9,600,000 that students owe. [v2] Debit [v2b] the scholarship allowance for $2,400,000. [v3] And credit tuition revenue for the full $12,000,000. [v4] The allowance is [v4b] contra revenue, which just means that it takes away from revenue. [do] What if [do1] a donor pays for some scholarships? [g1] Say somebody gives [g1b] $800,000 for them. [g2] That's [g2b] contribution revenue, with donor restrictions. [g3] The restriction is released when the college [g3b] gives out the scholarships. [g4] But net tuition is [g4b] still $9,600,000.

## Hospitals: what it expects to collect (hospitals)

```screen
# Cedar Valley Hospital __@ti1 has a price list__
[left 38]
image hospital 1:1 w=480
[right]
big @h1 At those prices, its care in Year 1 // came to __@h1b $9,000,000__
list plain
- @h2 It will __@h2b=yellow never collect__ that much
- @h3 Revenue is what it __@h3b* expects to collect__
--- @cc
# Some care is given __@cc1 for free__
[left 38]
image authorization-signed 1:1 w=480
[right]
big @c1 __@c1b* Charity care__: $500,000 // at the list prices
list plain
- @c2 The patients qualify, // and are __@c2b not expected to pay__
- @c3 So it is __@c3b=yellow never revenue__
- @c4 The notes say what it __@c4b cost__: $310,000
--- @le
# Insurance companies pay __@le1 a lower price__
[left 38]
image insurance 1:1 w=480
[right]
big @i1 They agreed on it with the hospital
list plain
- @i2 It is called a // __@i2b* contractual adjustment__
- @i3 It takes off __@i3b $2,100,000__
--- @ip
# Some patients __@ip1 will not pay it all__
[left 38]
image wallet 1:1 w=460
[right]
big @i4 The hospital expects this // __@i4b when it gives the care__
list plain
- @i5 It is called an // __@i5b* implicit price concession__
- @i6 It takes off __@i6b $400,000__
--- @br
# So this is __@br1 net patient revenue__
bridge h=370 max=9800000 $
- @b1 (start) At the // list prices | ((@b1b=black 9000000))
- @b2 Charity // care | ((@b2b=black -500000))
- @b3 Contractual // adjustments | ((@b3b=black -2100000))
- @b4 Implicit price // concessions | ((@b4b=black -400000))
- @b5 (total) Revenue | ((@b5b 6000000))
--- @la
# Later, one patient __@la1=yellow loses a job__
journal Year 1, after the care
- @j1 Dr __@j1b* Credit loss expense__ | 75,000
- @j2 Cr Allowance for credit losses | 75,000
text @j3 The patient could pay at the time of the care, // so revenue __@j3b stays as it is__
--- @wh
# When did the hospital know? __@wh1 That decides it__
table What it will not collect | It knew | So it is
- @m1 Charity care | @m1b Before the care | @m1c __@m1c+0.2=yellow Never revenue__
- @m2 Implicit price concession | @m2b At the time | @m2c __@m2c+0.2* Less revenue__
- @m3 Bad debt | @m3b Afterward | @m3c __@m3c+0.2 An expense__
```

Hospitals have a different problem. [ti1] Cedar Valley Hospital has a price list. [h1] At those prices, its care in Year 1 came to [h1b] $9,000,000. [h2] But it'll [h2b] never collect that much, [h3] and revenue is only what it [h3b] expects to collect. [cc] First, some care is given [cc1] for free. [c1] That's [c1b] charity care, and at the list prices, it's $500,000. [c2] These patients qualify for it under the hospital's policy, and they're [c2b] not expected to pay. [c3] So it's [c3b] never revenue, and never a receivable. [c4] The notes tell you about it instead, and they give what it [c4b] cost the hospital, $310,000. [le] Next, most of the other patients have insurance, and insurance companies pay [le1] a lower price. [i1] They agreed on it with the hospital in advance. [i2] The difference is called [i2b] a contractual adjustment, [i3] and it takes off [i3b] $2,100,000. [ip] And then there's the part that patients pay themselves. Some of them [ip1] won't manage to pay it all. [i4] The hospital expects that already [i4b] when it gives the care. [i5] So it's called [i5b] an implicit price concession, [i6] and it takes off [i6b] $400,000. [br] So let's find [br1] the revenue. [b1] Start with [b1b] $9,000,000. [b2] Take off [b2b] the charity care, [b3] [b3b] the contractual adjustments, [b4] and [b4b] the implicit price concessions. [b5] That leaves [b5b] $6,000,000. [la] One more thing happens, later. [la1] A patient who could pay loses a job, and now can't pay $75,000. [j1] Debit [j1b] credit loss expense, which is also called bad debt expense, [j2] and credit the allowance. [j3] The patient could pay when the care was given, so revenue [j3b] stays as it is. [wh] So ask when the hospital knew. [wh1] That decides it. [m1] With charity care, it knew [m1b] before the care, [m1c] so it's never revenue. [m2] With an implicit price concession, it knew [m2b] at the time, [m2c] so there's less revenue. [m3] And with a bad debt, it found out [m3b] afterward, [m3c] so that's an expense.

## The whole thing on one screen (recap)

```screen
strip off
# What a not-for-profit can spend this year
recap
- @r1 :wallet: Where the note starts | @r1b With __@r1c* financial assets__ only
- @r2 :calendar-clock: What comes out | @r2b __@r2c* Locked up, or due later__
- @r3 :landmark: The board's reserve | @r3b Out of the note, but // __@r3c* without donor restrictions__
- @r4 :credit-card: A line of credit | @r4b __@r4c* Only in the words__, never in the total
- @r5 :graduation-cap: A college | @r5b Tuition, __@r5c* less scholarships__
- @r6 :heart-pulse: A hospital | @r6b What it __@r6c* expects to collect__
```

Here's all of it on one screen. [r1] The liquidity note starts [r1b] with [r1c] financial assets only. [r2] Then you take out [r2b] what's [r2c] locked up, or due after a year. [r3] The board's own reserve [r3b] comes out of the note, too, but it's still in net assets [r3c] without donor restrictions. [r4] A line of credit that isn't used goes [r4b] [r4c] only in the words, and never in the total. [r5] A college reports tuition, [r5b] [r5c] less scholarships that need no work. [r6] And a hospital reports [r6b] what it [r6c] expects to collect, with no charity care in it.

## Where to go next (outro)

[links] So don't stop at total assets. Ask what's in cash, or soon will be, and who has locked it up. [next] In the next video, we'll go back to governments, and place twelve transactions, each in its own fund. [date] Sleep on this one first, if it's late.
