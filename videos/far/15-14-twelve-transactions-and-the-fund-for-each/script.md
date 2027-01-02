---
number: 15.14
title: Twelve transactions, and // the fund for each
subtitle: Pick the fund and its basis, from property taxes to a new bridge
bear: flag
voice: Wren
spoken: shine
strip: Governmental | Proprietary | Fiduciary | Special assessments
links: Governmental Accounting: the chapter, practice questions, and simulations
---

## One county, one year (hook)

```screen
# For each transaction, __@ti1 find the fund__, then the accounting
table Kind of fund | What it is for | Basis
- @h1 Governmental | __@h1b The general work__ | @h1c __@h1c+0.2* Modified accrual__
- @h2 Proprietary | __@h2b Customers pay__ | @h2c __@h2c+0.2 Accrual__
- @h3 Fiduciary | __@h3b Money held for others__ | @h3c __@h3c+0.2 Accrual__
--- @co
# Grizzly County had __@co1 a busy Year 1__
[left 38]
image government 1:1 w=480
[right]
big @c2 __@c2b 12 things__ happened
list plain
- @c3 Taxes, a bridge, and a gift
- @c4 Which __@c4b* fund__ does each one go in?
- @c5 And what does that fund __@c5b* write down__?
```

When a government takes in money, or spends it, you need to know two things. [ti1] Which fund does it go in, and how does that fund record it? The first answer gives you the second. [h1] Governmental funds are for [h1b] the general work, like roads and police. [h1c] They use modified accrual, which looks at money that can be spent soon. [h2] Proprietary funds are for services where [h2b] customers pay. [h2c] They use accrual, like a business. [h3] And fiduciary funds are for [h3b] money held for others. [h3c] They use accrual, too. [co] So let's spend a year with [co1] Grizzly County. [c2] In Year 1, [c2b] 12 things happened. [c3] It sent out tax bills, built a bridge, and got a gift. [c4] For each one, we'll find [c4b] the fund, [c5] and see what that fund [c5b] writes down. [title] We'll go in this order: [general] taxes and pay, [bridge] a road tax and the bridge, [debt] a loan payment and the gift, [business] two funds that work like a business, [others] money that belongs to others, and [street] a road that only its neighbors pay for.

## The General Fund: taxes and pay (general)

```screen
strip 1
# 1. The county sends out __@a0 its property tax bills__
[left 38]
image house 1:1 w=460
[right]
big @a1 __@a1b $6,000,000__ goes in // the __@a1c* General Fund__
list plain
- @a2 __@a2b $5,700,000__ comes in Year 1, // or within 60 days
- @a3 __@a3b=yellow $200,000__ comes later
- @a4 __@a4b $100,000__ will never come
--- @aj
# Only what comes __@aj1 within 60 days__ is revenue
journal General Fund, Year 1
- @j1 Dr Property taxes receivable | 6,000,000
- @j2 Cr Allowance for uncollectible taxes | 100,000
- @j3 Cr __@j3b* Property tax revenue__ | 5,700,000
- @j4 Cr __@j4b=yellow* Deferred inflows of resources__ | 200,000
--- @pa
# 2. Its staff work in the last week of __@pa1 December__
[left 38]
image team 1:1 w=480
[right]
big @p1 Their pay is __@p1b $150,000__
list plain
- @p2 The county pays it __@p2b on January 4__
- @p3 This is the __@p3b* General Fund__, too
--- @pe
# An everyday bill counts __@pe1 when the county owes it__
timeline 0..8 pad=0
- @o1 year gray 0..4 Year 1
- @o1 year gray 4..8 Year 2
- @o2 span green 2..4 The week of work
- @o3 5.2 w=300 Payday ;; January 4
journal General Fund, December 31, Year 1
- @o4 Dr __@o4b* Expenditures__ | 150,000
- @o5 Cr __@o5b Salaries payable__ | 150,000
```

Number one. [a0] The county sends out its property tax bills for Year 1. [a1] They come to [a1b] $6,000,000, and property taxes pay for the general work, so they go in [a1c] the General Fund. [a2] The county expects [a2b] $5,700,000 in Year 1, or in the 60 days after it. [a3] Another [a3b] $200,000 will come later than that. [a4] And [a4b] $100,000 will never come. [aj] Under modified accrual, a property tax has to come [aj1] within 60 days to be revenue. [j1] So debit the receivable for all of it. [j2] Credit the allowance for the part that won't come. [j3] Credit [j3b] revenue for the $5,700,000. [j4] And the late $200,000 waits in [j4b] deferred inflows of resources, until the county can spend it. [pa] Number two. In the last week [pa1] of December, the county's staff are at work, [p1] and they earn [p1b] $150,000. [p2] But payday is [p2b] on January 4. [p3] This is general work, so it's [p3b] the General Fund again. [pe] But which year is it in? [o1] Even under modified accrual, an everyday bill counts [pe1] when the county owes it. [o2] The week of work was in Year 1, [o3] and only the payday is in Year 2. So it belongs to Year 1. [o4] Debit [o4b] expenditures for $150,000, [o5] and credit [o5b] salaries payable.

## A road tax, and a new bridge (bridge)

```screen
# 3. The state shares its __@b0 gas tax__
[left 38]
image paving 1:1 w=480
[right]
big @b1 __@b1b $1,200,000__, and by law, // it is only for roads
list plain
- @b2 A __@b2b* special revenue fund__
- @b3 The last __@b3b $100,000__ comes // in late January of Year 2
--- @li
# Is that last part __@li1 revenue of Year 1__?
table The money | How late can it come?
- @b4 Property taxes | @b4a __@b4b 60 days__ at most
- @b5 Anything else | @b5a The government's __@b5b own limit__
- @b6 This gas tax | @b6a 90 days: __@b6b* all of it counts__
--- @nb
# 4. It sells bonds to build __@nb1 a bridge__
[left 38]
image new-bridge 1:1 w=500
[right]
big @n1 A __@n1b* capital projects fund__
list plain
- @n2 The bonds: __@n2b $4,000,000__
- @n3 Buyers pay __@n3b $80,000__ more: a premium
- @n4 Selling them costs __@n4b $50,000__
--- @nj
# The fund shows money to spend, __@nj1=yellow and no debt__
journal Capital Projects Fund
- @k1 Dr Cash | 4,030,000
- @k2 Dr __@k2b Expenditures: bond issuance costs__ | 50,000
- @k3 Cr __@k3b* Other financing sources: bonds__ | 4,000,000
- @k4 Cr __@k4b* Other financing sources: premium__ | 80,000
--- @nv
# Where are the bridge __@nv1 and the debt__?
buckets h=200
- @v1 ![bills] In the fund
  - @v2 Paying the builder is __@v2b an expenditure__
  - @v3 No bridge, and no debt
- @v4 ![new-bridge] Government-wide
  - @v5 The bridge is __@v5b* an asset__
  - @v6 The bonds are __@v6b* a liability__
```

Number three. [b0] The state shares its gas tax with the county. [b1] This year, it's [b1b] $1,200,000, and by law, it's only for roads. [b2] One set purpose means [b2b] a special revenue fund. [b3] The last [b3b] $100,000 comes in late January of Year 2. [li] Is that part [li1] revenue of Year 1? [b4] For property taxes, it's [b4a] [b4b] 60 days at most, for every government. [b5] For anything else, [b5a] each government [b5b] sets its own limit. [b6] For the gas tax, this county chose [b6a] 90 days, [b6b] so all of it counts. [nb] Number four. The county sells bonds [nb1] to build a bridge. [n1] Something big is being built, so it's [n1b] a capital projects fund. [n2] The bonds have a face amount of [n2b] $4,000,000. [n3] But buyers like the interest rate, so they pay [n3b] $80,000 more. That's called a premium. [n4] And the bank that sells the bonds keeps [n4b] $50,000 for its work. [nj] Here's the entry. [k1] The fund gets $4,030,000 of cash. [k2] The $50,000 is [k2b] an expenditure, right away. [k3] The bonds are [k3b] an other financing source, which means more money to spend, [k4] and so is [k4b] the premium. [nj1] No debt shows up in this fund. [nv] So where are the bridge [nv1] and the debt? [v1] In the fund, [v2] paying the builder is just [v2b] an expenditure, [v3] and that's all you'll see. [v4] But in the government-wide statements, [v5] the bridge is [v5b] an asset, [v6] and the bonds are [v6b] a liability.

## A loan payment, and a gift to keep (debt)

```screen
# 5. It pays back __@d0 some older bonds__
[left 38]
image city-bond 1:1 w=480
[right]
big @d1 A __@d1b* debt service fund__
stack max=320000 Due in Year 1: $320,000
- @d2 green 200000 __@d2b $200,000__ ;; Principal
- @d3 gray 120000 __@d3b $120,000__ ;; Interest
text @d4 Both are expenditures __@d4b* when they are due__
text @d5 Interest that is __@d5b=yellow not due yet__ is left out
--- @ex
# What if the money is there, but __@ex1 the payment is not due__?
[left 38]
image calendar 1:1 w=460
[right]
list
- (v@e1) Due __@e1b January 15__, Year 2 ;; @e1c It may count in Year 1, if the county wants
- (x@e2) Due __@e2b=yellow April 1__, Year 2 ;; @e2c It is too far away, so it waits
--- @gi
# 6. Somebody gives money for __@gi1 the county's library__
[left 38]
image endowment-gift 1:1 w=480
[right]
big @g1 The gift is __@g1b $1,000,000__
list plain
- @g2 The county must __@g2b keep it__, // and spend only what it earns
- @g3 A __@g3b* permanent fund__
- @g4 It is for the county's own library, // so it is __@g4b=yellow not a trust for others__
```

Number five. The county makes a payment on [d0] some older bonds. [d1] Paying back long-term debt goes in [d1b] a debt service fund. [d2] In Year 1, [d2b] $200,000 of principal [d3] and [d3b] $120,000 of interest come due. [d4] The fund records both as expenditures [d4b] when they're due. [d5] So if some interest has built up by year-end, but it's [d5b] not due yet, the fund leaves it out. [ex] There's one exception. Say that in December, the county puts money in this fund for [ex1] the next payments. [e1] If one is due [e1b] within a month, like on January 15, [e1c] the county may count it in Year 1. It's a choice. [e2] But if it's due [e2b] on April 1, [e2c] that's too far away, even if the money is already there. [gi] Number six. Somebody gives the county money for [gi1] its library. [g1] It's [g1b] $1,000,000. [g2] The county has to [g2b] keep the gift for good, and can spend only what it earns. [g3] That's [g3b] a permanent fund. [g4] It may sound like a trust, but the library is the county's own, so this [g4b] isn't money held for others.

## Two that work like a business (business)

```screen
strip 2
# 7. The county's water company __@w0 buys a pump__
[left 38]
image water-company 1:1 w=480
[right]
big @w1 The public pays for water: // an __@w1b* enterprise fund__
list plain
- @w2 The pump costs __@w2b $600,000__
- @w3 It should last __@w3b 10 years__
--- @wj
# Here, a pump __@wj1* is an asset__
journal January 1, Year 1
- @x1 Dr __@x1b* Capital assets__ | 600,000
- @x2 Cr Cash | 600,000
--- @wd
# And each year __@wd1 uses up a tenth of it__
eq @x5 $600,000 | @x5+0.4 ÷ 10 years | @x6 = ((@x6+0.3 $60,000)) a year
journal December 31, Year 1
- @x3 Dr __@x3b* Depreciation expense__ | 60,000
- @x4 Cr Accumulated depreciation | 60,000
--- @it
# 8. One department looks after __@it1 all the computers__
[left 38]
image system-setup 1:1 w=480
[right]
big @i1 It bills the other departments // __@i1b $750,000__, to cover its costs
list plain
- @i2 An __@i2b* internal service fund__
- @i3 It uses __@i3b accrual__, like the water company
--- @gw
# Government-wide, they go __@gw1 in different places__
buckets h=200
- @m1 ![water-company] The water company
  - @m2 __@m2b* Business-type activities__
  - @m3 Its customers are the public
- @m4 ![system-setup] The computer department
  - @m5 Usually, __@m5b* governmental activities__
  - @m6 Its customers are the county's own offices
```

The next two have customers. Number seven. The county owns a water company, and [w0] it buys a new pump. [w1] The public pays for the water, so this is [w1b] an enterprise fund. [w2] The pump costs [w2b] $600,000, [w3] and it should last [w3b] 10 years. [wj] Remember the bridge? Its fund showed no asset. But this fund keeps books like a business, [wj1] so the pump is an asset. [x1] Debit [x1b] capital assets for $600,000, [x2] and credit cash. [wd] And each year [wd1] uses up a part of it. [x5] $600,000 over 10 years [x6] is $60,000 a year. [x3] So at the end of Year 1, debit [x3b] depreciation expense, [x4] and credit accumulated depreciation. [it] Number eight. One department looks after [it1] the computers for everybody in the county. [i1] It sends the other departments bills for [i1b] $750,000, to cover its costs. [i2] Its customers are inside the county, so it's [i2b] an internal service fund. [i3] It uses [i3b] accrual, too. [gw] But in the government-wide statements, those two go [gw1] in different places. [m1] The water company is in [m2] [m2b] business-type activities, [m3] because its customers are the public. [m4] The computer department is usually in [m5] [m5b] governmental activities, [m6] because it works for the county's own offices.

## Money that belongs to others (others)

```screen
strip 3
# 9. The county pays into __@y0 its workers' pensions__
[left 38]
image retired 1:1 w=480
[right]
big @y1 It pays in __@y1b $2,000,000__
list plain
- @y2 The money is held in a trust, // __@y2b for the workers__
- @y3 A __@y3b* pension trust fund__
--- @yt
# One payment is recorded in __@yt1 two funds__
buckets h=200
- @z1 ![bills] The General Fund
  - @z2 The money goes out
  - @z3 __@z3b* An expenditure__
- @z4 ![safe] The pension trust fund
  - @z5 The money comes in
  - @z6 __@z6b* An addition__, and not revenue
--- @ip
# 10. It invests money __@ip1 together with the schools__
[left 32]
image piggybank 1:1 w=420
[right]
stack max=40000000 In one trust: $40,000,000
- @q1 gray 28000000 __@q1b $28,000,000__ ;; The county's own
- @q2 green 12000000 __@q2b $12,000,000__ ;; The school districts'
text @q3 Only the school districts' part goes in // an __@q3b* investment trust fund__
--- @un
# 11. It holds money that __@un1 nobody has claimed__
[left 38]
image wallet 1:1 w=460
[right]
big @u1 __@u1b $450,000__, held in a trust // for the owners
list plain
- @u2 A __@u2b* private-purpose trust fund__
- @u3 The owners are __@u3b outside the government__
--- @lo
# None of it can pay __@lo1=yellow the county's bills__
table Trust | Whose money is it?
- @o1 Pension | __@o1b The workers'__
- @o2 Investment | __@o2b The school districts'__
- @o3 Private-purpose | __@o3b The owners'__
text @o4 The __@o4b* government-wide statements__ leave it out
```

With the next three, ask whose money it is. Number nine. The county pays into [y0] its workers' pensions, [y1] and this year, it's [y1b] $2,000,000. [y2] That money is held in a trust, [y2b] for the workers. [y3] So it's in [y3b] a pension trust fund. [yt] That one payment is recorded in [yt1] two funds. [z1] In the General Fund, [z2] money goes out, [z3] so it's [z3b] an expenditure. [z4] In the pension trust fund, [z5] money comes in. [z6] But a fiduciary fund has no revenue, so it's called [z6b] an addition. And when a retired worker gets paid, that's a deduction. [ip] Number ten. The county invests its money [ip1] together with some school districts, in one trust of $40,000,000. [q1] [q1b] $28,000,000 is the county's own, and that stays in the county's own funds. [q2] The other [q2b] $12,000,000 belongs to the school districts. [q3] Only that part goes in [q3b] an investment trust fund. [un] Number eleven. The county holds money that [un1] nobody has claimed, like deposits that people forgot. [u1] There's [u1b] $450,000, held in a trust for whoever owns it. [u2] That's [u2b] a private-purpose trust fund, [u3] because the owners are [u3b] outside the government. [lo] Now look at who owns the money in all three. [o1] The pension trust belongs to [o1b] the workers, [o2] the investment trust to [o2b] the school districts, [o3] and the last one to [o3b] the people who forgot it. None of it can pay [lo1] the county's bills. [o4] So the [o4b] government-wide statements leave it out.

## A road that its neighbors pay for (street)

```screen
strip 4
# 12. One neighborhood gets __@s0 a new road__
[left 38]
image new-subdivision-street 1:1 w=500
[right]
big @s1 The owners along it pay: // a __@s1b* special assessment__
list plain
- @s2 The county sells __@s2b $1,500,000__ of bonds
- @s3 The owners pay them back, // __@s3b a little each year__
--- @ph
# This one needs __@ph1 two funds__
buckets h=200
- @f1 ![paving] First, the road is built
  - @f2 A __@f2b* capital projects fund__
- @f3 ![city-bond] Then the bonds are paid back
  - @f4 It depends on __@f4b one question__
--- @ob
# If the owners don't pay, __@ob1 does the county have to__?
fork
- @r1 Would it have to help in any way? ;; @r1b "Obligated in some manner" | @r1c Yes > __@r1d* Debt service fund__
- @r2 (end) It has no duty at all: __@r2b* custodial fund__
--- @cm
# The answer decides __@cm1 where the debt shows__, too
table Does it have to help? | Fund | Government-wide
- @m1 Yes, in some manner | @m2 __@m2a Debt service__ | @m3 The bonds are __@m3a* a liability__
- @m1b Not at all | @m2b __@m2b+0.2 Custodial__ | @m3b They are __@m3c=yellow only in the notes__
```

One more is left, and it's harder. Number twelve. One neighborhood gets [s0] a new road. It helps only the houses along it, [s1] so the county charges those owners. That's [s1b] a special assessment. [s2] The county sells [s2b] $1,500,000 of bonds to pay the builder, [s3] and the owners pay the bonds back, [s3b] a little each year. [ph] So this one needs [ph1] two funds. [f1] First, the road is built. [f2] That's [f2b] a capital projects fund, just like the bridge. [f3] Then the bonds are paid back, [f4] and that fund depends on [f4b] one question. [ob] If some owners don't pay, [ob1] does the county have to help? [r1] The rule is broad. Almost any promise to step in is enough, [r1b] and it's called obligated in some manner. [r1c] If the answer is yes, it's [r1d] a debt service fund. [r2] But if the county has no duty at all, it only collects the money and passes it on. So it's [r2b] a custodial fund. [cm] And the answer decides [cm1] where the debt shows, too. [m1] If the county is obligated in some manner, [m2] [m2a] it's debt service, [m3] and the bonds are [m3a] a liability in the government-wide statements. [m1b] If it isn't obligated at all, [m2b] it's custodial. [m3b] Then the bonds aren't a liability of the county, and you find them [m3c] only in the notes.

## All twelve, with their funds (recap)

```screen
strip off
# The general work: __@rt1 modified accrual__
table What happened | Fund
- @t1 1. Property tax bills | @t1b __@t1c* General Fund__
- @t2 2. Pay for December | @t2b __@t2c* General Fund__
- @t3 3. A gas tax for roads | @t3b __@t3c* Special revenue__
- @t4 4. Bonds for a bridge | @t4b __@t4c* Capital projects__
- @t5 5. Paying back bonds | @t5b __@t5c* Debt service__
- @t6 6. A gift to keep | @t6b __@t6c* Permanent__
--- @sec
# Customers, others, and __@rt2 one road__
table What happened | Fund
- @t7 7. A pump for the water company | @t7b __@t7c* Enterprise__
- @t8 8. The computer department | @t8b __@t8c* Internal service__
- @t9 9. Pensions | @t9b __@t9c* Pension trust__
- @t10 10. The schools' investments | @t10b __@t10c* Investment trust__
- @t11 11. Money nobody claimed | @t11b __@t11c* Private-purpose trust__
- @t12 12. A neighborhood's road | @t12b __@t12c* Capital projects__, __@t13* debt service__
```

Here are all twelve. The first six are the county's general work, [rt1] with modified accrual. [t1] Property taxes, [t2] and the pay for December, [t1b] [t1c] are in the General Fund, [t2b] [t2c] both of them. [t3] The gas tax for roads is in [t3b] [t3c] special revenue. [t4] The bonds for the bridge are in [t4b] [t4c] capital projects, [t5] and paying back bonds is [t5b] [t5c] debt service. [t6] The gift to keep is in [t6b] [t6c] a permanent fund. [sec] Then come the ones with customers, [rt2] the ones for others, and the road. [t7] The water company's pump is in [t7b] [t7c] an enterprise fund, [t8] and the computer department is in [t8b] [t8c] internal service. [t9] Pensions are in [t9b] [t9c] a pension trust. [t10] The schools' investments are in [t10b] [t10c] an investment trust, [t11] and the money that nobody claimed is in [t11b] [t11c] a private-purpose trust. [t12] And the neighborhood's road is in [t12b] [t12c] capital projects, and its bonds are in [t13] debt service, if the county may have to help.

## Where to go next (outro)

[links] So find the fund first, and you'll know how to record it. [next] In the next video, we'll leave governments, and see what a public company has to file with the SEC: Forms 10-K, 10-Q, and 8-K.
