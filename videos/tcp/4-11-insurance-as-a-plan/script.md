---
number: 4.11
title: Insurance as a plan
subtitle: Four policies that protect income, care, and wealth
bear: hourglass
voice: Rob
spoken: shine
strip: Life insurance | Disability | Long-term care | Umbrella
links: Personal Financial Planning: the chapter, practice questions, and a simulation
---

## Four policies, one plan (hook)

```screen
# Four policies protect __@ti1 four different risks__
cards h=180
- @c1 ![insurance] __@c1b Life policy__ ;; Income for // dependents
- @c2 ![doctor] __@c2b Disability__ ;; Paycheck // protection
- @c3 ![grandparent] __@c3b Long-term care__ ;; Nursing and // home care
- @c4 ![tax-shelter] __@c4b Umbrella__ ;; Excess // lawsuits
--- @swing
# Small setup choices create __@ti2 huge tax swings__
[left 38]
image umbrella-bench 1:1 w=460
[right]
big @ex Two common planning traps
list plain
- @t1 Sell a $500,000 life policy to a __@t1c co-owner__: // ((@t440 $440,000)) __@t1b=yellow* taxed as income__
- @t2 Pay group disability premiums pretax: // __@t2b=yellow* 100% of benefits__ become taxable
--- @ask
# For every policy, check __@ti3 two sides__
[left 38]
image contract 1:1 w=460
[right]
list numbers
- @q1 How are the __@q1b* premiums__ treated today?
- @q2 How are the __@q2b* benefits__ taxed later?
```

Insurance planning on the CPA exam is not about actuarial math. It is about matching [ti1] four policies to four distinct risks, and spotting the tax rules that can flip a tax-free payout into ordinary income. [c1] [c1b] Life insurance replaces income for dependents if an earner dies. [c2] [c2b] Disability insurance protects your paycheck while you are alive and unable to work. [c3] [c3b] Long-term care covers nursing homes and home health care that Medicare skips. [c4] And a personal [c4b] umbrella policy shields your assets from a catastrophic lawsuit. [swing] Small setup choices create [ti2] huge tax swings. [ex] Two traps appear repeatedly on exam questions. [t1] If a corporation sells a $500,000 life policy to a [t1c] co-shareholder for $40,000, the survivor can owe ordinary tax on [t440] $440,000 of the [t1b] death benefit. [t2] And if an employee pays group disability premiums with pretax cafeteria dollars, [t2b] every dollar of disability benefits becomes taxable. [ask] For every policy, check [ti3] two sides: [q1] how the [q1b] premiums are treated today, [q2] and how the [q2b] benefits are taxed when a claim pays. [title] In this video, we'll cover [life] term and permanent life insurance, [mec] modified endowment contracts, [tfv] transfer-for-value, [disab] disability insurance, [ltc] long-term care deductions, [umbrella] personal umbrella layers, and [coord] coordinating all four.

## Life insurance: term versus permanent (life)

```screen
strip 1
# Life insurance comes in __@ti1 two basic forms__
buckets h=210
- @tm ![insurance] __@tm2* Term life__
  - @t1 Covers a __@t1b set number of years__
  - @t2 Lower premiums, __@t2b=yellow no cash value__
- @wh ![safe] __@wh2* Whole or universal life__
  - @w1 __@w1b Lifetime coverage__, higher premiums
  - @w2 Builds __@w2b tax-deferred cash value__
--- @s101
# Death benefits are __@ti2 income tax-free__
[left 38]
image family 1:1 w=460
[right]
big @sec Under __@sec2* Section 101__, // $0 income tax at death
list plain
- @c1 Cash value withdrawals: __@c1b* basis first__
- @c2 Mina paid $40,000; cash value is $70,000
- @c3 Withdraws $48,000: __@c40 $40,000__ free, // __@c8* $8,000__ ordinary income
- @c4 Policy loans stay tax-free // __@c4b=yellow unless policy lapses__
--- @est
# Income tax-free is not __@ti3=yellow estate-tax-free__
[left 40]
image gift-estate-vault 4:3 w=500
[right]
big @own Watch __@own2* incidents of ownership__
list plain
- @e1 Can change beneficiary or borrow? // __@e1b=yellow* Inside the gross estate__
- @e2 Gift to an irrevocable trust: // must __@e2b* survive 3 years__
```

Start with life insurance, which replaces lost income for dependents after death. [ti1] It comes in two basic forms. [tm] [tm2] Term life [t1] covers a [t1b] fixed period, such as 20 years, [t2] at lower cost with [t2b] no savings balance. [wh] Permanent policies, like [wh2] whole or universal life, [w1] provide [w1b] lifetime coverage for higher premiums [w2] and build [w2b] tax-deferred cash value. [s101] Either way, [sec] under [sec2] Section 101, the death benefit is generally [ti2] income tax-free to the beneficiary. Tapping cash value while alive works in the reverse order of an annuity: [c1] [c1b] basis comes out first. [c2] Mina paid $40,000 of premiums into a regular whole life policy now worth $70,000. [c3] She withdraws $48,000: the first [c40] $40,000 is a tax-free return of basis, and only the last [c8] $8,000 is ordinary income. [c4] Policy loans are not taxable at all, [c4b] unless the policy lapses with a loan still unpaid. [est] Just never confuse income tax with estate tax: [ti3] income tax-free is not estate-tax-free. [own] If the insured dies holding any [own2] incidents of ownership, [e1] like the right to change the beneficiary or borrow, [e1b] the proceeds enter the gross estate. [e2] Moving an existing policy to an irrevocable life insurance trust keeps it out only if the insured [e2b] survives the transfer by three years.

## Modified endowment contracts (mec)

```screen
# Fund a policy too fast: it becomes __@ti1=yellow a MEC__
[left 38]
image hourglass 1:1 w=460
[right]
big @def __@def2* Modified endowment contract__ (MEC)
list plain
- @m1 Fails the tax law's __@m1b* seven-pay test__
- @m2 Paid up too fast, acting like // __@m2b an investment__
- @m3 Once a MEC, it __@m3b=yellow stays one forever__
--- @flip
# A MEC flips withdrawals to __@ti2=yellow earnings first__
stack max=70000 Mina's policy: $70,000 cash value ($40,000 basis, $30,000 earnings)
- @s1 green 30000 __@s30 $30,000__ ;; Earnings first in a MEC
- @s2 gray 40000 $40,000 ;; Basis last
table Mina, age 48, withdraws $48,000 | Regular policy | MEC
- @r1 Ordinary income | ((@r8=black $8,000)) | ((@r30 $30,000))
- @r2 Tax-free basis | $40,000 | $18,000
- @r3 10% tax, under 59½ | $0 | ((@r3k $3,000))
--- @db
# Even on a MEC, the __@ti3 death benefit__ stays free
[left 38]
image shield 1:1 w=460
[right]
list plain
- @k1 Policy loans from a MEC are // __@k1b=yellow* taxed as withdrawals__ (earnings first)
- @k2 The Section 101 death benefit // is __@k2b* still income tax-free__
```

Congress puts a speed limit on funding permanent life insurance so investors cannot park cash inside a policy and pull out tax-free profits. [def] Pay up a policy too fast, and it becomes a [def2] modified endowment contract, or [ti1] a {MEC|M E C}. [m1] Specifically, it fails the [m1b] seven-pay test, meaning early premiums exceed what would pay up the policy over seven level annual payments. [m2] Congress treats it more like [m2b] a tax-deferred investment than insurance, [m3] and once classified as a {MEC|M E C}, it [m3b] stays one permanently. [flip] Watch what happens to Mina, age 48, on the same $48,000 withdrawal. [s1] A {MEC|M E C} takes [ti2] earnings first, like an annuity: all [s30] $30,000 of earnings leave [s2] before her $40,000 basis. [r1] Instead of [r8] $8,000 of income, she reports [r30] $30,000. [r2] Only $18,000 is tax-free basis. [r3] Under age 59 and a half, the 10% additional tax hits that $30,000, adding [r3k] $3,000. [db] Two final {MEC|M E C} rules: [k1] policy loans are also [k1b] taxed earnings-first like withdrawals, [k2] yet if Mina keeps the policy until death, [ti3] the Section 101 death benefit remains [k2b] completely income tax-free.

## The transfer-for-value trap (tfv)

```screen
# Selling a life policy can __@ti1=yellow break Section 101__
[left 38]
image pass-file 1:1 w=460
[right]
big @ex Grizzly Inc. sells Eli's $500,000 policy // to __@co=yellow* co-shareholder Mina__
list plain
- @p1 Mina pays Grizzly Inc.: __@p40 $40,000__ cash value
- @p2 Mina pays later premiums: __@p20 $20,000__
- @p3 Eli dies: Mina collects __@p500 $500,000__
--- @calc
# Mina excludes only __@ti2 what she paid in__
bridge h=350 $
- @b1 (start) Death benefit | 500000
- @b2 Price Mina paid | -40000
- @b3 Later premiums | -20000
- @b4 (total) Ordinary income | ((@b440 440,000))
text @rule __@rule2* Transfer-for-value rule__: excludes purchase price + later premiums only
--- @safe
strip done 1 @not Co-shareholder trap
# Five transfers are exempt, and __@ti3=yellow one is not__
buckets h=190
- @ok ![contract] __@ok2* Exempt transfers__
  - @e1 To __@e1b the insured__
  - @e2 To a __@e2b partner or partnership__
  - @e3 To insured's __@e3b corporation__
  - @e4 Carryover basis (__@e4b a gift__)
- @bad ![worried] __@not=yellow* NOT exempt__
  - @n1 Sale to a __@n1b=yellow* co-shareholder__
  - @n2 Fix: buy __@n2b new policies__, or // use a __@n2c partnership__
```

Section 101 has one big buy-sell trap: [ti1] selling an existing policy for value. [ex] Suppose Grizzly Inc. owns a $500,000 policy on its shareholder Eli and sells it to Eli's [co] co-shareholder, Mina, to fund a new cross-purchase agreement. [p1] Mina pays [p40] $40,000 for the policy [p2] and later pays [p20] $20,000 in premiums. [p3] Then Eli dies, and Mina collects [p500] $500,000. [calc] Under [rule] [rule2] the transfer-for-value rule, Mina excludes [ti2] only what she paid in. [b1] Start with $500,000, [b2] subtract her $40,000 purchase price [b3] and $20,000 of later premiums, [b4] and [b440] $440,000 is ordinary income. [safe] Know the [ti3] five exempt transfers cold. [ok] [ok2] Death benefits stay tax-free on a transfer [e1] to [e1b] the insured, [e2] to a [e2b] partner of the insured or a partnership in which the insured is a partner, [e3] to a [e3b] corporation where the insured is a shareholder or officer, [e4] or in a carryover-basis transfer like [e4b] a gift. [bad] Notice who is [not] left out: [n1] a [n1b] co-shareholder. [n2] Avoid the trap by buying [n2b] new policies or owning them through a [n2c] partnership.

## Disability insurance: who pays decides (disab)

```screen
strip 2
# Disability insurance protects __@ti1 your ability to earn__
[left 38]
image doctor 1:1 w=460
[right]
big @rep Replaces __@r50 50% to 70%__ of pay // after a waiting period
list plain
- @o1 __@o1b* Own-occupation__: cannot do // __@o1c your own job__ (costs more)
- @o2 __@o2b* Any-occupation__: cannot do // __@o2c any suited job__
--- @who
# __@ti2 Who paid the premiums__ decides the tax
buckets h=210
- @aft ![wallet] __@aft2* You paid after tax__
  - @a1 Personal premiums are // __@a1b=yellow not deductible__
  - @a2 Disability benefits are // __@a2b* 100% tax-free__
- @pre ![office] __@pre2* Employer paid tax-free__
  - @p1 Excluded from your wages
  - @p2 Disability benefits are // __@p2b=yellow* 100% taxable__
--- @split
# Watch the __@ti3=yellow cafeteria plan__ trap
stack max=50000 Mina's $50,000 benefit: Grizzly Inc. pays 60%, Mina pays 40% after tax
- @g1 dark 30000 __@g30 $30,000__ ;; Employer 60%: taxable
- @g2 green 20000 __@g20* $20,000__ ;; Mina 40% after tax: free
stack max=50000 Same split, but Mina pays her 40% pretax via cafeteria plan
- @c1 dark 50000 __@c50 $50,000__ ;; __@c1b=yellow* Pretax salary counts as employer-paid__
--- @plan
strip done 2 @pay2 Pay after tax
# A small tax today buys __@ti4 tax-free benefits__
[left 40]
image client-visit 4:3 w=500
[right]
big @pay2 Choose __@pay3* after-tax premiums__
list plain
- @pl1 Skip the cafeteria plan // for disability coverage
- @pl2 Or include employer premiums // in __@pl2b* taxable W-2 wages__
- @pl3 Trade a small tax now for // __@pl3b* tax-free income__ if disabled
```

For working clients, being unable to earn is often a bigger financial risk than dying early. [ti1] Disability insurance replaces [rep] [r50] 50% to 70% of pay after a waiting period. [o1] An [o1b] own-occupation policy pays if you cannot do [o1c] your own job, like a surgeon who injures a hand, so it costs more. [o2] An [o2b] any-occupation policy pays only if you cannot do [o2c] any job suited to your education and experience. [who] On the exam, [ti2] who paid the premiums decides the tax. [aft] [aft2] Pay with after-tax dollars, [a1] and personal premiums are [a1b] not deductible because they insure lost earnings rather than medical care, [a2] so benefits arrive [a2b] 100% tax-free. [pre] [pre2] When an employer pays and excludes the premiums, [p1] you paid no tax going in, [p2] so benefits are [p2b] 100% taxable ordinary income. [split] When both pay, benefits split in proportion, with one trap: [ti3] the cafeteria plan. Grizzly pays 60% and Mina receives $50,000 of benefits. [g1] If Mina paid her 40% after tax, [g30] $30,000 is taxable [g2] and [g20] $20,000 is tax-free. [c1] If she paid her 40% with pretax cafeteria salary, [c1b] pretax salary counts as employer-paid, making all [c50] $50,000 taxable. [plan] The CPA planning move is clear: [pay2] [pay3] pay disability premiums after tax. [pl1] Keep them out of a cafeteria plan, [pl2] or add employer premiums to [pl2b] taxable W-2 wages, [pl3] trading a tiny tax today for [ti4] [pl3b] tax-free income when you need it most.

## Qualified long-term care insurance (ltc)

```screen
strip 3
# Long-term care fills the gap __@ti1 Medicare leaves__
[left 38]
image grandparent 1:1 w=460
[right]
big @cov Covers __@cov2* custodial care__
list plain
- @l1 Nursing home, assisted living, // and __@l1b home health care__
- @l2 Health plans and Medicare // __@l2b=yellow skip long stays__
- @l3 Benefits are __@l3b* tax-free__ up to // per-diem limit or actual cost
--- @otto
# Premiums face __@ti2 two limits__ for most people
table tight Otto, age 64, retired, AGI $80,000 | Amount
- @o1 Qualified premiums paid | $6,000
- @o2 Capped at __@o2b* age-based limit__ | ((@o48=black $4,800))
- @o3 Other unreimbursed medical | 3,200
- (total) @o4 Counted medical expenses | $8,000
- @o5 Less __@o5b=yellow* 7.5% of AGI__ | (6,000)
- (total) @o6 __@o6a=arrow Medical deduction__ | ((@o20 $2,000))
--- @se
strip done 3 @se2 Age cap stays
# Self-employed owners skip the __@ti3 7.5% floor__
buckets h=200
- @em ![retired] Retired or employee
  - @em1 Itemized __@em1b medical expense__
  - @em2 Must clear __@em2b=yellow* 7.5% of AGI__
- @sf ![shopkeeper] Self-employed
  - @sf1 Deducted __@sf1b* above the line__
  - @sf2 Still capped at __@se2* age-based limit__
```

Next is qualified long-term care insurance. [cov] It covers [cov2] custodial care: [l1] nursing homes, assisted living, and [l1b] home health care [l2] that regular health insurance and Medicare [ti1] [l2b] generally do not cover. [l3] Benefits from a qualified contract are generally [l3b] tax-free up to an indexed daily per-diem limit or the actual cost of care. [otto] On premiums, most clients face [ti2] two limits. Otto, age 64, retired, has $80,000 AGI and itemizes. [o1] He pays $6,000 in qualified premiums. [o2] First, the [o2b] age-based limit caps counted premiums at [o48] $4,800; the extra $1,200 never enters medical expenses. [o3] Add $3,200 of other unreimbursed medical bills [o4] for $8,000 total. [o5] Second, subtract [o5b] 7.5% of AGI, or $6,000. [o6] [o6a] Otto's itemized medical deduction is [o20] $2,000. [se] Now switch Otto to self-employed. [em] Employees and retirees treat capped premiums as [em1] itemized [em1b] medical expenses [em2] stuck behind [em2b] the 7.5% floor. [sf] Self-employed owners deduct them [sf1] [sf1b] above the line as self-employed health insurance, skipping the [ti3] 7.5% floor, [sf2] while keeping the [se2] age-based cap.

## Personal umbrella liability policies (umbrella)

```screen
strip 4
# An umbrella stacks __@ti1 above home and auto__
[left 38]
image tax-shelter 1:1 w=460
[right]
big @cat Protects net worth from // __@cat2* catastrophic lawsuits__
list plain
- @u1 Adds coverage above homeowners // and auto __@u1b underlying policies__
- @u2 Personal umbrella premiums are // __@u2b=yellow* not tax deductible__
--- @stack
# How an umbrella covers __@ti2 two big lawsuits__
columns h=350 $ stacked max=1600000
- (legend) gray Underlying auto or home limit ($300,000)
- (legend) green Personal umbrella layer
- @s1 Auto crash ($1.4M) | ((@s300=black 300000)) | ((@s1100 1100000))
- @s2 Home injury ($800k) | 300000 | ((@s500 500000))
text @why Without the umbrella, __@why2=yellow* savings and future wages__ are exposed
--- @gap
strip done 4 @req Match the base
# Mind the __@ti3=yellow* required underlying limits__
[left 38]
image bank-umbrella 1:1 w=460
[right]
big @req Match base limits // to the umbrella's floor
list plain
- @g1 Umbrella kicks in only at its // __@g1b required floor__ (say $300,000)
- @g2 Carry only $100,000 on auto? // __@g2b=yellow* You pay the $200,000 gap__
```

Fourth is a personal umbrella liability policy. [cat] It protects a client's wealth from [cat2] catastrophic personal lawsuits. [u1] It does not replace homeowners or auto coverage; it stacks [ti1] above those [u1b] underlying liability limits. [u2] And personal umbrella premiums are personal expenses that are [u2b] never tax deductible. [stack] Picture how it responds to [ti2] two big lawsuits. [s1] After a $1.4 million auto crash judgment, the underlying auto policy pays its [s300] $300,000 limit first, and the personal umbrella pays the remaining [s1100] $1,100,000. [s2] On an $800,000 home injury claim, homeowners liability covers $300,000 and the umbrella covers [s500] $500,000. [why] Without that extra layer, [why2] savings, investments, and future wages are exposed. [gap] Always verify [ti3] required underlying limits. [req] An umbrella insurer requires minimum liability limits on your base auto and homeowners policies, often $300,000. [g1] The umbrella kicks in only at that [g1b] required floor. [g2] Cut auto liability down to $100,000, and [g2b] you pay the $200,000 gap out of pocket.

## Coordinating all four policies (coord)

```screen
# All four policies __@ti1 side by side__
table Policy | Premiums | Benefits
- @r1 Life | Not deductible | __@r1b* Tax-free__ (watch MEC & sale)
- @r2 Disability | Not deductible | __@r2b* Tax-free__ if paid after tax
- @r3 Long-term care | __@r3b* Medical__, age cap | __@r3c* Tax-free__ up to limit
- @r4 Umbrella | __@r4b=yellow Not deductible__ | Covers excess lawsuits
--- @cpa
# The CPA's checklist for __@ti2 every client review__
[left 38]
image insurance 1:1 w=460
[right]
list numbers
- @k1 Life: check __@k1b owner__, beneficiary, // and buy-sell transfers
- @k2 Disability: move employee share // to __@k2b* after-tax dollars__
- @k3 Long-term care: apply __@k3b age cap__ // and self-employed rule
- @k4 Umbrella: match __@k4b underlying // auto and home limits__
```

Put all [ti1] four policies side by side so nothing blurs together. [r1] Life insurance premiums are not deductible, and death benefits are [r1b] tax-free unless a transfer-for-value breaks Section 101, while cash value flips only on a {MEC|M E C}. [r2] Disability premiums are not deductible, and benefits are [r2b] tax-free only when paid after tax. [r3] Qualified long-term care premiums are [r3b] age-capped medical expenses, and benefits are [r3c] tax-free up to the per-diem limit or actual cost. [r4] Personal umbrella premiums are [r4b] not deductible. [cpa] Use [ti2] four quick checks on every client review: [k1] verify life policy [k1b] owners, beneficiary forms, and buy-sell transfers; [k2] move disability coverage to [k2b] after-tax dollars; [k3] apply the long-term care [k3b] age cap and check self-employment; [k4] and confirm [k4b] underlying auto and home limits match the umbrella floor.

## The whole thing on one screen (recap)

```screen
# Insurance as a plan, in six rules
recap
- @r1 :shield-check: Life death benefit | @r1b __@z1* Section 101 tax-free__; check estate ownership
- @r2 :hourglass: Cash value vs. MEC | @r2b Basis first; __@z2=yellow* earnings first + 10%__ if MEC
- @r3 :handshake: Transfer for value | @r3b __@z3=yellow* Co-shareholder__ not exempt; cost only
- @r4 :stethoscope: Disability benefits | @r4b __@z4* After-tax__ = free; pretax = taxable
- @r5 :heart-pulse: Long-term care | @r5b __@z5* Age-capped__ medical; tax-free per-diem
- @r6 :umbrella: Personal umbrella | @r6b Stacks over __@z6* underlying limits__; not deductible
```

Here is the plan on one screen. [r1] Life death benefits are [r1b] [z1] tax-free under Section 101, though keeping incidents of ownership pulls them into the gross estate. [r2] Regular cash value returns basis first, [r2b] while a {MEC|M E C} takes [z2] earnings first plus 10% before 59 and a half. [r3] Selling a policy to [r3b] a [z3] co-shareholder limits the exclusion to purchase price plus later premiums. [r4] Disability benefits are [r4b] tax-free only from [z4] after-tax premiums, never pretax cafeteria dollars. [r5] Long-term care premiums face an [r5b] [z5] age-based cap, with tax-free per-diem benefits. [r6] And personal umbrella premiums are never deductible, [r6b] stacking coverage above [z6] required underlying limits.

## Where to go next (outro)

Good insurance planning protects both the family and the tax return, because one wrong owner or pretax box can undo the coverage. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on personal financial planning. [next] Next, we move into entity tax compliance, starting with how property transfers into a C corporation work under Section 351. [date] See you there.
