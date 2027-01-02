---
number: 14.3
title: Bonds, a building, and unused vacation: // expenditure or expense?
subtitle: The same three events in two sets of books
bear: journal
voice: Wren
spoken: shine
links: General and Proprietary Long-Term Liabilities: the chapter, practice questions, and a simulation
---

## $2 million, or $183,000? (hook)

```screen
# __@ti1 Expenditure or expense__: three events in __@ti1b one year__
cards h=240
- @a ![bond-sale] Sold bonds
- @b ![new-library] Bought a library
- @c ![unused-vacation] Saved up vacation
--- @how
# How much did Polar Point __@ti2 spend__?
[left 36]
image report 1:1 w=440
[right]
table Polar Point, Year 1 | Amount
- @n1 The fund: __@n1a expenditures__ | ((@n1b $2,045,000))
- @n2 The city: __@n2a expenses__ | ((@n2b $183,000))
text @ok Both numbers are __@okc* right__
```

[ti1] Expenditure and expense sound like the same thing. But for a city, they can be almost $2 million apart. In [ti1b] one year, a small city called Polar Point did three things. [a] It sold some bonds, [b] it bought a building for a library, [c] and its workers saved up some vacation. [how] So how much did it [ti2] spend? [n1] Its fund statement has [n1a] expenditures of [n1b] $2,045,000. [n2] Its government-wide statement has [n2a] expenses of [n2b] $183,000. [ok] It's the same place, the same year, and the same three things, and [okc] both numbers are right. [title] In this video, we'll see [books] what each set of books asks. Then we'll put in [bonds] the bonds, [building] the building, [interest] the first interest, and [vacation] the vacation. After that, we'll [later] pay some of the bonds back, and see [owes] what the city still owes. Last, we'll [ledgers] get from one number to the other.

## Two books, two questions (books)

```screen
# Each set of books __@ti1 asks its own question__
buckets h=230
- @f ![cash] The fund: __@f1* expenditures__
  - @f2 What did we spend // from __@f3 this year's money__?
- @c ![whole-city-model] The whole city: __@c1* expenses__
  - @c2 What did we // __@c3 use up__ this year?
--- @debt
# The big difference is __@ti2 long-term debt__
[left 38]
image city-owes-list 1:1 w=480
[right]
list plain
- @d1 The whole city ;; Records it __@d1b* as soon as it owes it__
- @d2 The fund ;; Waits until a payment __@d2b* is due__
--- @ask
# For each event, __@ti3 ask two things__
[left 38]
image cash-out-vs-used-up 1:1 w=480
[right]
list numbers
- @as1 Did it take any of __@as1b this year's money__?
- @as2 Did it __@as2b use anything up__?
```

Why are there two numbers? Because [ti1] each set of books asks its own question. [f] A governmental fund is like a checking account for the year. So it reports [f1] expenditures. [f2] That means, what did we spend from [f3] this year's money? [c] The government-wide statements work more like a business. They report [c1] expenses. [c2] That means, what did we [c3] use up this year? [debt] The biggest difference is [ti2] long-term debt, which is anything that the city pays back over years. [d1] The city's books record a debt [d1b] as soon as the city owes it. [d2] The fund doesn't. It waits until a payment [d2b] is due, because that's when it takes this year's money. [ask] So for each event, [ti3] ask two things, as you would if the city bought a fire truck. [as1] Did it take any of [as1b] this year's money? [as2] And did it [as2b] use anything up?

## The bonds (bonds)

```screen
# Polar Point sells __@ti1 $2,000,000 of bonds__
[left 36]
image underwriter-keeps-slice 1:1 w=440
[right]
table July 1, Year 1 | Amount
- @a1 10-year, 4% bonds | ((@a1b $2,000,000))
- @a2 Premium from the investors | ((@a2b 40,000))
- @a3 The bank keeps | ((@a3b (30,000)))
- (total) @a4 Cash the city gets | ((@a4b $2,010,000))
--- @fe
# The fund calls it __@ti2* a financing source__
journal The bond sale, in the fund
- @e1 Dr Cash | ((@e1b 2,010,000))
- @e2 Dr Expenditures: issue costs | ((@e2b 30,000))
- @e3 Cr Other financing sources: bonds | ((@e3b 2,000,000))
- @e4 Cr Other financing sources: __@e4b premium__ | 40,000
text @e5 Nothing gets __@e5b=yellow netted__
--- @ce
# The city calls it __@ti3* a debt__
journal The bond sale, in the city's books
- @g1 Dr Cash | 2,010,000
- @g2 Dr __@g2b Expense__: issue costs | 30,000
- @g3 Cr __@g3b Bonds payable__ | 2,000,000
- @g4 Cr __@g4b Premium__ on bonds payable | 40,000
text @disc A discount: __@disc2 other financing use__ in the fund, off the debt in the city
```

On July 1, Polar Point sells [ti1] some bonds. [a1] They're 10-year, 4% bonds, with a face value of [a1b] $2 million. [a2] Investors like them, so they pay [a2b] $40,000 extra, which is called a premium. [a3] The bank that sells them keeps [a3b] $30,000 for its work. [a4] So the city gets [a4b] $2,010,000 in cash. [fe] Now, the fund doesn't report long-term debt. It did get money to spend, though, so it calls that [ti2] an other financing source. [e1] Cash is [e1b] $2,010,000. [e2] The [e2b] $30,000 is an expenditure, even though the bank just kept it. [e3] The bonds go in at [e3b] face value, [e4] and the [e4b] premium has a line of its own. [e5] So nothing gets [e5b] netted. [ce] In the city's books, it's [ti3] a debt. [g1] Cash is the same, [g2] and the issue costs are [g2b] an expense right away. [g3] But now there's [g3b] bonds payable, [g4] and the [g4b] premium is added to the debt. [disc] What if the bonds sell for less than face value? The fund calls that discount [disc2] an other financing use, and the city takes it off the debt.

## The building (building)

```screen
# The fund counts it once, and __@ti1 the city for 40 years__
[left 62]
cap @fc The fund: __@fc2* $2,000,000__, all in Year 1
blocks 40
- @fund green 1
cap @gc The city: __@gc2* $50,000__ a year
blocks 40 ;; Year 1 | Year 40
- @gov green 40
[right]
image new-library 1:1 w=420
--- @half
# In Year 1, the city had it for __@ti2 half a year__
table The library building | The fund | The city
- @h1 Cost | $2,000,000 | $2,000,000
- @h2 In Year 1's statement | ((@h2b $2,000,000)) | ((@h2c $25,000))
- @h3 It's called | @h3b __@h3c Capital outlay__ | @h3d __@h3e Depreciation__
- @h4 On the balance sheet? | @h4b __@h4c=yellow No__ | @h4d __@h4e Yes, as an asset__
```

On the same day, Polar Point buys the library building for $2 million. It should last 40 years. [fc] The fund spent the money, [fund] so the whole [fc2] $2 million is an expenditure in Year 1. After that, the fund is done with it. [gc] But the city uses the building up [gov] a little each year, for [ti1] 40 years. That's [gc2] $50,000 a year. [half] In Year 1, it only had the building for [ti2] half a year. [h1] So they start from the same cost. [h2] The fund reports [h2b] $2 million, and the city reports [h2c] $25,000. [h3] The names are different, too. [h3b] In the fund, it's called [h3c] capital outlay. [h3d] In the city's books, it's [h3e] depreciation. [h4] And what about the balance sheet? [h4b] The fund [h4c] doesn't show a building at all. [h4d] The city's statement [h4e] does.

## The first interest payment (interest)

```screen
# The first interest is __@ti1 due on January 1__
timeline 0..6 pad=1
- @t1 0 w=360 July 1 ;; Bonds sold
- @t2 4.9 ^ w=420 December 31 ;; Year-end
- @t3 6 w=400 January 1 ;; First payment: $40,000
table December 31, Year 1 | The fund | The city
- @u1 Six months of interest | @u1b __@u1c=yellow Nothing yet__ | @u1d __@u1e* $40,000 owed__
--- @prem
# Interest expense is __@ti2 a little less__
journal December 31, in the city's books
- @i1 Dr Interest expense | ((@i1b 38,000))
- @i2 Dr Premium on bonds | ((@i2b 2,000))
- @i3 Cr Interest payable | ((@i3b 40,000))
text @i4 Premium: $40,000 over __@i4b 20 payments__ in 10 years
text @i5 An even split is fine if it's close to __@i5b the effective interest method__
--- @opt
# The fund __@ti3 may record it early__
[left 36]
image january-payment 1:1 w=420
[right]
big @o0 Only if both are true
list ticks
- @o1 The money was __@o1b already set aside__
- @o2 It's due __@o2b within a month__ of year-end
```

Now for the interest. [t1] The bonds pay twice a year. At 4%, half a year on $2 million is $40,000. [t3] The first payment is [ti1] due on January 1, [t2] which is one day after the year ends. [u1] So by December 31, six months of interest has built up. [u1b] The fund records [u1c] nothing yet, because the payment isn't due. [u1d] The city owes [u1e] $40,000, and it has to record that now. [prem] Its interest expense is [ti2] a little less than that. [i3] It owes [i3b] $40,000. [i2] But it also uses up some of the premium. [i4] That was $40,000, and there are [i4b] 20 payments in 10 years, so it's [i2b] $2,000 each time. [i1] The expense is what's left, [i1b] $38,000. [i5] The rules ask for [i5b] the effective interest method, but an even split like ours is fine when the answers are close. [opt] There's one exception for the fund. It [ti3] may record that January payment in December, [o0] if two things are true. [o1] The city [o1b] already set the money aside to pay it, [o2] and it's due [o2b] within a month of year-end. Polar Point didn't set it aside, so its fund waits.

## The vacation nobody took (vacation)

```screen
# Does the city __@ti1 owe it__?
[left 36]
image hammock 1:1 w=420
[right]
big @k0 __@k0b $90,000__ of leave, // earned and not used
list ticks
- @k1 The work is __@k1b already done__
- @k2 The leave __@k2b carries over__
- @k3 It'll __@k3b likely be used or paid__
--- @part
# The fund looks for the part that's __@ti2 due now__
stack max=90000 Leave at the end of Year 1: $90,000
- @v2 green 15000 __@v2b $15,000__ ;; Owed now
- @v3 gray 75000 __@v3b $75,000__ ;; Owed later
table Year 1 | Amount
- @w1 The city's expense | ((@w1b $90,000))
- @w2 The fund's expenditure | ((@w2b 15,000))
--- @cl
# Claims from __@ti3 lawsuits__ work the same way
[left 36]
image courthouse 1:1 w=430
[right]
big @cl0 Somebody sues the city
list plain
- @cl1 The city records a claim ;; If a loss is __@cl1b probable__, and it can __@cl1c be estimated__
- @cl2 The fund waits ;; Until the payment __@cl2b* is due__
```

The last one is the vacation. [k0] This year, Polar Point's workers earned [k0b] $90,000 of leave that they haven't used. Does the city [ti1] owe it? Check three things. [k1] The work is [k1b] already done. [k2] The leave [k2b] carries over to next year. [k3] And it's more likely than not that they'll [k3b] use it, or get paid for it. So the answer is yes. [part] [w1] The city records the whole [w1b] $90,000 as an expense and a liability. But the fund looks for [ti2] what's due now. [v2] Two people retired in December, and they're owed [v2b] $15,000 for their unused days. [w2] That's [w2b] the fund's expenditure. [v3] The other [v3b] $75,000 won't be paid from this year's money, so the fund leaves it out. [cl] Claims from [ti3] lawsuits work the same way. [cl0] Say that somebody sues the city. [cl1] The city records the claim if a loss is [cl1b] probable, and it can [cl1c] be estimated. [cl2] The fund waits until the payment [cl2b] is due.

## Paying some of it back (later)

```screen
# Next July, the city __@ti1 pays $240,000__
journal July 1, Year 2, in the fund
- @p1 Dr Expenditures: __@p1b principal__ | ((@p1c 200,000))
- @p2 Dr Expenditures: __@p2b interest__ | ((@p2c 40,000))
- @p3 Cr Cash | 240,000
text @p4 It usually comes from __@p4b a debt service fund__
--- @cb
# For the city, principal is __@ti2=yellow* not an expense__
journal July 1, Year 2, in the city's books
- @q1 Dr __@q1b Bonds payable__ | ((@q1c 200,000))
- @q2 Dr Interest expense | ((@q2b 38,000))
- @q3 Dr Premium on bonds | 2,000
- @q4 Cr Cash | 240,000
```

What happens in Year 2? On July 1, Polar Point [ti1] pays $240,000. [p1] Of that, [p1c] $200,000 is [p1b] principal, which means that it pays back a part of what it borrowed. [p2] The other [p2c] $40,000 is [p2b] interest for the last six months. [p3] Both take this year's money, so in the fund, both are expenditures. [p4] A city often keeps this money in a fund of its own, called [p4b] a debt service fund. [cb] In the city's books, paying back principal is [ti2] not an expense. [q1] The city just [q1b] owes less, [q1c] $200,000 less. [q2] The only expense is the interest, and that's [q2b] $38,000 again, [q3] after $2,000 of the premium. [q4] The cash is the same in both.

## What does the city still owe? (owes)

```screen
# The bonds are reported __@ti1 with their premium__
[left 32]
image bond 1:1 w=390
[right]
table Bonds, December 31, Year 1 | Amount
- @s1 Face value | ((@s1b $2,000,000))
- @s2 Premium that's left | ((@s2b 38,000))
- (total) @s3 In the city's statement | ((@s3b $2,038,000))
text @s4 Due within one year: __@s4c principal__, __@s4b $200,000__
--- @wat
# Who __@ti2 will pay it back__?
buckets h=230
- @x ![new-library] Taxes will
  - @x1 In the city's statement, // and __@x2=yellow* in no fund__
- @y ![water-company] Water customers will
  - @y1 In the city's statement, // and __@y2* in the water fund__, too
```

Let's go back to the end of Year 1. How much debt does the city's statement show? It reports the bonds [ti1] with their premium. [s1] The face value is [s1b] $2 million, [s2] and [s2b] $38,000 of the premium is left. [s3] So that's [s3b] $2,038,000. [s4] The statement also shows how much is due within one year. For bonds, that's the [s4c] principal that the city pays next year, so it's [s4b] $200,000. [wat] One more thing decides where a debt goes, and that's [ti2] who will pay it back. [x] Taxes will pay for the library. [x1] So its bonds are in the city's statement, and [x2] in no fund at all. [y] But suppose that the bonds were for the water system, and the customers' water bills will pay them back. [y1] Then they're in the city's statement, and [y2] in the water fund, too. That fund keeps its books like a business.

## From one number to the other (ledgers)

```screen
# Now __@ti1 both numbers__ make sense
table Year 1 | The fund | The city
- @l1 Bond issue costs | @l1a ((@l1b=black $30,000)) | @l1c ((@l1d=black $30,000))
- @l2 The building | @l2a ((@l2b=black 2,000,000)) | @l2c ((@l2d=black 25,000))
- @l3 Interest | @l3a ((@l3b=black 0)) | @l3c ((@l3d=black 38,000))
- @l4 Vacation | @l4a ((@l4b=black 15,000)) | @l4c ((@l4d=black 90,000))
- (total) @l5 Total | @l5a ((@l5b $2,045,000)) | @l6 ((@l6b $183,000))
--- @walk
# Start with the fund, and __@ti2 change four things__
[left 64]
table What changes | Amount
- @m1 Expenditures | ((@m1b $2,045,000))
- @m2 Take out the building | ((@m2b (2,000,000)))
- @m3 Put in depreciation | ((@m3b 25,000))
- @m4 Add interest that built up | ((@m4b 38,000))
- @m5 Add leave that isn't due | ((@m5b 75,000))
- (total) @m6 Expenses | ((@m6b $183,000))
[right]
image calculator-tape 1:1 w=360
text @m7 Bonds paid back? // Take out __@m7b principal__, too
```

Now let's put the two books next to each other. [l1] The issue costs are [l1a] [l1b] $30,000 [l1c] in [l1d] both. [l2] The building is [l2a] [l2b] $2 million in the fund, [l2c] and [l2d] $25,000 in the city's books. [l3] Interest is [l3a] [l3b] zero, [l3c] and [l3d] $38,000. [l4] Vacation is [l4a] [l4b] $15,000, [l4c] and [l4d] $90,000. [l5] So the fund has [l5a] [l5b] $2,045,000, [l6] and the city has [l6b] $183,000. That's how [ti1] both can be right. [walk] On the exam, you may have to get from the fund's number to the city's. So [ti2] change what's different. [m1] Start with expenditures, [m1b] $2,045,000. [m2] Take out what the city bought, [m2b] $2 million, [m3] and put in [m3b] $25,000 of depreciation. [m4] Add the interest that's built up, [m4b] $38,000, [m5] and the leave that isn't due yet, [m5b] $75,000. [m6] And there's the expense, [m6b] $183,000. [m7] In a year when the city pays bonds back, take out [m7b] the principal, too, because that isn't an expense.

## Is it due, or is it used up? (recap)

```screen
# The fund asks __@ti1 what's due__, the city __@ti2 what's used up__
recap
- @r1 :banknote: Bonds are sold | @r1b Fund: __@r1c* a source__. City: __@r1d* a debt__
- @r2 :receipt: Issue costs | @r2b __@r2c* A cost__ in both
- @r3 :landmark: Something is bought | @r3b Fund: __@r3c* all of it__. City: __@r3d* depreciation__
- @r4 :coins: Principal is paid | @r4b Fund: __@r4c* an expenditure__. City: __@r4d* less debt__
- @r5 :calendar: Interest and leave | @r5b Fund: __@r5c* when due__. City: __@r5d* as it builds up__
```

So first, look for whose books it's in. The fund asks [ti1] what's due, and the city asks [ti2] what's used up. [r1] When bonds are sold, [r1b] the fund has [r1c] a financing source, and the city has [r1d] a debt. [r2] Issue costs [r2b] are [r2c] a cost in both. [r3] When something is bought, [r3b] the fund counts [r3c] all of it now, and the city [r3d] depreciates it. [r4] Paying back principal [r4b] is [r4c] an expenditure for the fund, and just [r4d] less debt for the city. [r5] And interest and leave [r5b] go in the fund [r5c] when they're due, and in the city's books [r5d] as they build up.

## Where to go next (outro)

[links] So the fund wasn't hiding anything, and the city wasn't either. They were asking different questions. [next] In the next video, we'll look at the biggest thing that many cities owe, and it isn't bonds. It's what they've promised their retirees. [date] Before you go, write down the one thing you want to remember.
