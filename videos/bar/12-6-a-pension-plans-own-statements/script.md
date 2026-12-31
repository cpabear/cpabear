---
number: 12.6
title: A pension plan's // own statements, worked
subtitle: Complete defined benefit and 401(k) plan financial statements under ASC 960
bear: piggy
voice: Rob
spoken: shine
---

## Whose financial statements are you looking at? (hook)

```screen
# ASC 960 reports the __@ti1 PLAN'S own books__, NOT the employer's
[left 40]
image retired 1:1 w=480
[right]
big @one Separate the pension trust // from the __@one2* sponsoring employer__
list plain
- @a1 __@a1a* Employer (ASC 715):__ records PBO, // pension expense, and funded status
- @a2 __@a2a* Pension plan (ASC 960):__ reports // net assets & __@a2b* accumulated benefits__
- @a3 __@a3a* No statement of cash flows__ // is required for a benefit plan!
--- @far
# Where FAR stops, and __@ti2 BAR tests the plan statements__
buckets h=190
- @f1 ![bookkeeper] FAR
  - @f2 Standard corporate statements // (with a statement of cash flows)
- @b1 ![safe] BAR
  - @b2 Works all __@b3* four DB plan statements__ // and contrasts __@b4* 401(k) plans__
```

Here is the single biggest trap in employee benefit plan questions on BAR: forgetting whose books you are standing on. [ti1] Under ASC 960, you are not preparing the employer's balance sheet! You are preparing the standalone financial statements of the pension trust itself. [one] [one2] Keep the sponsor and the trust completely separate: [a1] the [a1a] employer follows ASC 715, using future salary raises in its projected benefit obligation, or {PBO|P B O}; [a2] the [a2a] pension plan follows ASC 960, reporting net assets available for benefits and [a2b] accumulated plan benefits; [a3] and notice [a3a] a benefit plan is not required to present a statement of cash flows! [far] In FAR, [f1] [f2] every business prepares a cash flow statement. [b1] In [ti2] BAR, [b2] you walk through all [b3] four defined benefit plan statements and see why [b4] 401(k) defined contribution plans need only two. [title] In this video, we'll build [net] Bear Co. Pension Plan's Statement of Net Assets, roll [chg] the Statement of Changes in Net Assets, measure [apb] Accumulated Plan Benefits versus the PBO trap, trace [apbchg] Changes in Accumulated Plan Benefits, and contrast [dc] defined benefit plans with a 401(k) plan.

## Statement 1: net assets available for benefits (net)

```screen
# Investments at __@ti1 fair value__; benefits stay __@ti2 off__
[left 66]
statement Bear Co. Defined Benefit Plan ;; Net Assets Available for Benefits | Dec 31
- @a1 Investments, at fair value | $17,400,000
- @a2 Contributions receivable (employer & employees) | 380,000
- @a3 Accrued interest & dividends receivable | 140,000
- @a4 Cash | 120,000
- (total) @a5 Total assets | $18,040,000
- @l1 Accounts payable & accrued admin. expenses | (190,000)
- (double) @l2 __@l2a=arrow Net assets available for benefits__ | ((@nav $17,850,000))
[right]
image pension-nest-egg 1:1 w=400
--- @trap
# Two Kodiak Pension Plan traps to catch immediately
buckets h=190
- @k1 ![coins] __@k1a* Include contributions receivable__
  - @k2 Employer & participant amounts // legally owed at year-end
  - @k3 __@k3a* Add__ to plan assets // (plan uses accrual basis!)
- @k4 ![shield] __@k4a* NEVER deduct benefit obligation__
  - @k5 Accumulated plan benefits // stay __@k5a=yellow OFF__ this statement
  - @k6 Only routine payables // (admin fees, broker trades) deduct
```

Walk through all four statements of Bear Co.'s Defined Benefit Pension Plan on December 31. Start with Statement 1: Statement of Net Assets Available for Benefits. [a1] Plan investments are carried at [ti1] fair value, $17,400,000, using trade-date accounting for security purchases and sales. [a2] Add contributions receivable of $380,000, [a3] accrued interest and dividends of $140,000, [a4] and cash of $120,000, [a5] totaling $18,040,000. [l1] Subtract only routine plan liabilities like administrative fees payable, $190,000, [l2] [l2a] giving Net Assets Available for Benefits of [nav] $17,850,000. [trap] Catch two favorite exam traps right away: [k1] [k1a] because a pension plan uses accrual accounting, [k2] unpaid employer and participant contributions owed for the year [k3] [k3a] are included as receivables. [k4] [k4a] Conversely, the actuarial promise to pay retirees, accumulated plan benefits, [ti2] [k5] [k5a] never reduces net assets here: [k6] it lives on its own separate statement!

## Statement 2: changes in net assets (chg)

```screen
# Roll net assets from __@ti1 $16.80M__ to __@ti2 $17.85M__
[left 70]
bridge h=440 $k
- @b1 (start) Beginning net assets | 16,800
- @b2 green Investment income + apprec. | +2,380
- @b3 green Employer + employee contrib. | +1,680
- @b4 gray Benefits paid + admin fees | -3,010
- @b5 (total) Ending net assets | 17,850
[right]
image piggybank 1:1 w=380
--- @detail
# Inside the __@ti3 $4,060,000 additions__ and __@ti4 $3,010,000 deductions__
statement Bear Co. Pension Plan ;; Changes in Net Assets | Year 1
- @c1 Interest ($620k) + dividends ($310k) | $930,000
- @c2 Net appreciation in FV (realized + unrealized) | 1,450,000
- @c3 Employer ($1,200k) + participant ($480k) contrib. | 1,680,000
- (total) @c4 Total additions | $4,060,000
- @d1 Benefits paid directly to participants | (2,850,000)
- @d2 Administrative expenses | (160,000)
- (total) @d3 Total deductions | ($3,010,000)
- (double) @d4 __@d4a=arrow Net increase (+$1.05M to $17.85M)__ | ((@inc +$1,050,000))
```

Now roll net assets across the year with Statement 2: Statement of Changes in Net Assets Available for Benefits. [b1] Start at [ti1] $16,800,000. [b2] Investment returns add $2,380,000, [b3] contributions add $1,680,000, [b4] and payouts plus fees deduct $3,010,000, [b5] landing right on [ti2] $17,850,000. [detail] Look inside the lines so nothing surprises you on exam day. [c1] Additions begin with interest of $620,000 and dividends of $310,000. [c2] Next comes Net appreciation in fair value of investments, $1,450,000: notice ASC 960 combines both realized gains and unrealized market changes into that one net appreciation line! [c3] Add employer contributions of $1,200,000 and participant contributions of $480,000, [c4] for [ti3] $4,060,000 of additions. [d1] Deductions show benefits paid to retirees, $2,850,000, [d2] plus administrative expenses of $160,000, [d3] totaling [ti4] $3,010,000. [d4] [d4a] The net increase of [inc] $1,050,000 carries $16,800,000 straight to $17,850,000.

## Statement 3: accumulated plan benefits (apb)

```screen
# Defined benefit plans only: __@ti1 Accumulated Plan Benefits__
statement Bear Co. Pension Plan ;; Accumulated Plan Benefits | Dec 31
- @v1 Vested: currently receiving payments | $8,400,000
- @v2 Vested: other vested participants | 6,900,000
- (total) @v3 Total vested benefits | $15,300,000
- @v4 Nonvested benefits | 1,200,000
- (double) @v5 __@v5a=arrow Total accumulated plan benefits__ | ((@apb $16,500,000))
--- @fund
# Bear Co. Pension Plan is __@ti3 overfunded by $1,350,000__
[left 64]
stack max=18000 Net assets available for benefits ($k)
- @s1 green 17850 $17,850k ;; Net assets available
stack max=18000 Actuarial present value of benefits ($k)
- @s2 dark 16500 $16,500k ;; Accumulated plan benefits
text @ov Net assets ($17.85M) minus accumulated benefits ($16.50M) = __@ov2* $1,350,000 surplus__
[right]
image retired 1:1 w=420
--- @pbo
# Never confuse __@ti2 plan benefits__ with PBO
buckets h=190
- @p1 ![safe] __@p1a* Plan books (ASC 960)__
  - @p2 Uses __@p2a* current salary levels__ // and service rendered to date
  - @p3 Ignores future salary raises // (matches __@p3a* ABO__, not PBO!)
- @e1 ![office] __@e1a* Employer books (ASC 715)__
  - @e2 Projected benefit obligation (PBO) // includes __@e2a=yellow future salary raises__
  - @e3 Panda trap: NEVER report PBO // on the plan's ASC 960 statements
```

Now look at Statement 3, required for [ti1] defined benefit plans only: the Statement of Accumulated Plan Benefits. It shows the actuarial present value of benefits employees have earned so far, split into three required layers: [v1] vested benefits for participants currently receiving payments, $8,400,000; [v2] vested benefits for other vested participants, $6,900,000, [v3] totaling $15,300,000 vested; [v4] plus nonvested benefits of $1,200,000, [v5] [v5a] totaling [apb] $16,500,000. [fund] [s1] [s2] Compare $17,850,000 of net assets against $16,500,000 of accumulated benefits: [ov] Bear's plan is [ti3] [ov2] overfunded by $1,350,000. [pbo] Now catch the Panda Pension Plan trap: [ti2] never confuse accumulated plan benefits with the employer's PBO! [p1] [p1a] On the plan's own ASC 960 statements, accumulated plan benefits are measured using [p2] [p2a] history and current salary levels only, [p3] matching [p3a] the accumulated benefit obligation, not future pay raises. [e1] [e1a] Only the sponsoring employer under ASC 715 bakes [e2] [e2a] future salary projections into PBO. [e3] On the plan's books, ignore future salary raises!

## Statement 4: changes in benefits (apbchg)

```screen
# Roll the benefit obligation from __@ti1 $17.30M__ to __@ti2 $16.50M__
[left 70]
bridge h=440 $k
- @b1 (start) Beginning accum. benefits | 17,300
- @b2 dark Benefits earned + interest | +2,140
- @b3 green Actuarial assumption change | -90
- @b4 green Benefits paid to retirees | -2,850
- @b5 (total) Ending accum. benefits | 16,500
[right]
image calendar 1:1 w=380
--- @what
# What moves __@ti3 accumulated plan benefits__, and what does NOT
buckets h=190
- @y1 ![calendar] __@y1a* Moves the obligation__
  - @y2 New service earned (+$1.10M) // + interest (+$1.04M)
  - @y3 Plan amendments & __@y3a* discount rate__ // (Grizzly: higher rate cuts by $1.2M)
  - @y4 Benefits paid (-$2.85M)
- @n1 ![coins] __@n1a* Does NOT touch it__
  - @n2 Employer or employee // __@n2a=yellow contributions__ (net assets only!)
  - @n3 __@n3a=yellow Investment gains or losses__ // (net assets only!)
  - @n4 Administrative expenses
```

Statement 4 reconciles the actuarial obligation across the year: the Statement of Changes in Accumulated Plan Benefits. [b1] Bear's plan starts at [ti1] $17,300,000. [b2] Benefits accumulated during the year ($1,100,000) plus interest from the passage of time ($1,040,000) add $2,140,000. [b3] An actuarial assumption change trims $90,000. [b4] And benefits paid to retirees reduce the remaining promise by $2,850,000, [b5] ending at [ti2] $16,500,000. [what] Keep [ti3] the two statements completely untangled on exam day! [y1] [y1a] Only benefit-side drivers move Statement 4: [y2] new service, passage-of-time interest, [y3] plan amendments, [y3a] actuarial rate changes (like Grizzly's higher discount rate cutting its obligation by $1,200,000 to $41.4 million), [y4] and benefits paid. [n1] [n1a] Asset-side items never appear here: [n2] [n2a] contributions, [n3] [n3a] investment appreciation, [n4] and administrative fees move Statement 2 (Net Assets), never Statement 4!

## Defined benefit vs. 401(k) plans (dc)

```screen
# A 401(k) plan drops __@ti1 half the statements__
table Required under ASC 960 / 962 | Defined benefit plan | Defined contribution (401k)
- @r1 Statement of Net Assets Available | __@a1* Yes__ | __@b1* Yes__
- @r2 Statement of Changes in Net Assets | __@a2* Yes__ | __@b2* Yes__
- @r3 Accumulated Plan Benefits (2 stmts) | __@a3* Yes__ | __@b3=yellow* No (not required)__
- @r4 Statement of Cash Flows | __@a4=yellow* No__ | __@b4=yellow* No__
note @loan 401(k) participant loans ;; Classified as __@loan2* notes receivable from participants__ (carried at unpaid principal + accrued interest, not investments!)
```

Close with the side-by-side comparison BAR tests constantly: a defined benefit pension plan versus a defined contribution 401(k) plan. [r1] [r2] Both present the first two statements: [a1] [b1] Net Assets Available for Benefits and [a2] [b2] Changes in Net Assets Available for Benefits. [r3] Only a defined benefit plan promises a fixed future pension and needs [a3] the two Accumulated Plan Benefits statements; [ti1] a 401(k) simply holds each employee's account balance, so [b3] no accumulated benefits statements exist! [r4] And [a4] [b4] neither type of plan requires a statement of cash flows. [loan] Catch one classic 401(k) detail: when an employee borrows from their own 401(k), the plan records it as [loan2] Notes receivable from participants at unpaid principal plus accrued interest, never inside investments at fair value.

## The whole thing on one screen (recap)

```screen
# Employee benefit plan statements under ASC 960
recap
- @r1 :landmark: Plan's own books | Covers the __@r1a* trust__, not employer; no cash flows
- @r2 :coins: Net assets | Investments at __@r2a* fair value__ + contrib. receivable
- @r3 :trending-up: Changes in assets | Net appreciation combines __@r3a* realized & unrealized__
- @r4 :users: Accum. benefits | DB only; __@r4a* current salaries__ (never PBO raises)
- @r5 :refresh-cw: Benefit changes | Service, interest, rates, payouts (__@r5a* no contrib./returns__)
- @r6 :file-text: 401(k) plans | Only __@r6a* 2 statements__; participant loans = notes rec.
```

Here's the whole ASC 960 map. [r1] Employee benefit plan statements report the [r1a] trust's own books with no cash flow statement. [r2] On Net Assets Available for Benefits, carry investments at [r2a] fair value, include contributions receivable, and never subtract the benefit obligation. [r3] On Changes in Net Assets, combine [r3a] realized and unrealized investment changes into net appreciation, add contributions, and deduct benefits paid and admin fees. [r4] Defined benefit plans add Accumulated Plan Benefits based on [r4a] current salaries, never future salary raises. [r5] Changes in that obligation reflect service, interest, actuarial changes, and payouts, [r5a] never contributions or investment returns. [r6] And 401(k) plans present only [r6a] the two net-asset statements, classifying participant loans as notes receivable.

## Where to go next (outro)

Separate the employer from the trust and the asset statements from the benefit statements, and ASC 960 becomes one of the cleanest wins on BAR. [links] The full Employee Benefit Plans chapter is free on cpabear.com, with practice questions on defined benefit and 401(k) statements. [next] Next, we enter Area Three on state and local government accounting, starting with building a general fund directly from its trial balance. [date] See you there.
