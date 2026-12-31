---
number: 8.9
title: Vesting in steps, // and options priced again
subtitle: Graded vesting, option modifications, tax effects, and profits interests under ASC 718
bear: coins
voice: Rob
spoken: shine
---

## Beyond plain cliff-vested stock options (hook)

```screen
# Stock comp gets tricky after __@ti1 grant day__
[left 40]
image graded-vesting-stairs 1:1 w=480
[right]
big @one Four ASC 718 twists // show up across BAR
list plain
- @a1 __@a1a* Graded vesting:__ front-loaded // expense across tranches
- @a2 __@a2a* Option modifications:__ repricing // underwater awards mid-stream
- @a3 __@a3a* Tax effects:__ excess benefits // go straight to tax expense
- @a4 __@a4a* Profits interests:__ ASC 718 vs. // cash bonus rules
--- @far
# Where FAR stops, and __@ti2 BAR tests the mechanics__
buckets h=190
- @f1 ![bookkeeper] FAR
  - @f2 Basic cliff-vested options // expensed straight-line over service
- @b1 ![option-shares] BAR
  - @b2 Works __@b3* tranche schedules__, // __@b4* repricing math__, and tax true-ups
```

Basic stock compensation feels straightforward: measure fair value on the grant date and divide by the vesting period. [ti1] On BAR, the exam pushes right past grant day into four real-world complications under ASC 718. [one] Watch all four: [a1] awards that vest in steps, called [a1a] graded vesting; [a2] [a2a] option repricings when a falling stock leaves options underwater; [a3] [a3a] income tax true-ups when employees exercise at a higher or lower share price; [a4] and [a4a] profits interests granted by partnerships and LLCs. [far] In FAR, [f1] [f2] you expense plain cliff-vested options straight-line. [b1] In [ti2] BAR, [b2] you build [b3] tranche schedules, compute [b4] incremental modification cost, and place every tax windfall on the right line. [title] In this video, we'll compare [graded] straight-line versus accelerated graded vesting, work [reprice] Bear Co.'s underwater option repricing, spot [traps] three modification traps, trace [taxes] deferred taxes and excess tax benefits, and classify [profits] profits interests cleanly.

## Graded vesting: front-loaded by tranche (graded)

```screen
# A $180,000 three-year RSU grant vesting __@ti1 one-third each year__
[left 70]
columns h=440 $k
- (legend) gray Straight-line (policy option)
- (legend) green Graded (tranche-by-tranche)
- @y1 Year 1 | 60 | ((@g1 110))
- @y2 Year 2 | 60 | 50
- @y3 Year 3 | 60 | 20
text @tot Both total $180,000, yet graded puts __@tot2* $110,000 in Year 1__
[right]
image partners 1:1 w=380
--- @math
# How the __@ti2 $110,000 Year 1__ expense adds up ($60k per tranche)
[left 64]
table Tranche ($60,000 each) | Year 1 | Year 2 | Year 3
- @t1 Tranche 1 (1-yr life) | $60,000 | |
- @t2 Tranche 2 (2-yr life) | 30,000 | $30,000 |
- @t3 Tranche 3 (3-yr life) | 20,000 | 20,000 | $20,000
- (total) @t4 __@t4a=arrow Annual expense__ | ((@v1 $110,000)) | $50,000 | $20,000
note @pol Policy choice rule ;; Service-only awards may elect straight-line; __@pol2=yellow* performance or market awards MUST use graded__
[right]
image graded-vesting-stairs 1:1 w=420
```

Start with graded vesting, where an award vests in installments instead of all at once. Suppose a company grants $180,000 of restricted stock units, or {RSU|R S U}s, vesting [ti1] one-third at the end of Years 1, 2, and 3, so $60,000 per tranche. [y1] [y2] [y3] Look at the two methods side by side: straight-line expenses $60,000 every year, while the graded, tranche-by-tranche method front-loads [g1] $110,000 into Year 1, $50,000 into Year 2, and $20,000 into Year 3. [tot] Both sum to $180,000, [tot2] yet Year 1 is nearly double under graded vesting! [math] Here's why [ti2] Year 1 hits $110,000: treat each tranche as its own separate award. [t1] Tranche 1 vests in one year, so all $60,000 hits Year 1. [t2] Tranche 2 vests over two years, putting $30,000 in Year 1 and $30,000 in Year 2. [t3] Tranche 3 vests over three years, putting $20,000 into each year. [t4] [t4a] Add down Year 1: $60,000 plus $30,000 plus $20,000 equals [v1] $110,000. Same math at Grizzly Industries on a four-year $240,000 grant, $60,000 per tranche: Year 1 takes $60k plus $30k plus $20k plus $15k, or $125,000, and Year 2 drops to $65,000. [pol] Know the policy rule cold: for service-only awards, a company may elect either straight-line or graded, provided cumulative expense always covers vested awards. For [pol2] performance or market conditions, graded vesting is mandatory.

## Option modifications and repricing (reprice)

```screen
# Bear Co. cuts exercise price from $25 to $15 at __@ti1 start of Year 3__
[left 44]
doc Modification facts ;; 10,000 options, 4-yr cliff
- @f1 Original grant FV | $8 ($80,000 total)
- @f2 Expensed Yr 1 & 2 | $40,000 ($40,000 left)
- @f3 FV just before mod | $2 per option
- @f4 (hl@f4a) FV right after mod | $5 per option
[right]
eq @e1 ($5 - $2) × 10,000 | @e2 = ((@inc $30,000))
cap @c1 Incremental compensation cost
text @c2 Compare fair value __@c2a* right after__ vs. // __@c2b* right before__ (never vs. original $8!)
--- @spread
# Total compensation rises from $80,000 to __@ti2 $110,000__
[left 64]
bridge h=440 $k
- @b1 (start) Unrecognized original | 40
- @b2 green Incremental mod cost | +30
- @b3 (total) Remaining (2 yrs left) | 70
text @b4 Years 3 and 4 each expense $70,000 ÷ 2 = __@b4a* $35,000__ (total over 4 yrs: __@b4b* $110,000__)
[right]
image option-shares 1:1 w=420
```

Now watch what happens when a stock price drops and management reprices underwater options. [f1] Bear Co. granted 10,000 options with a $25 exercise price, $8 grant-date fair value, and a four-year cliff, totaling $80,000. [f2] After Years 1 and 2, Bear has expensed $40,000 and has $40,000 unrecognized. [ti1] At the start of Year 3, Bear cuts the exercise price to $15. [f3] Immediately before the repricing, each option's fair value is $2; [f4] [f4a] immediately after, it jumps to $5. [e1] Multiply the $3 increase by 10,000 options: [e2] [inc] $30,000 of [c1] incremental compensation cost. [c2] Notice the classic trap: compare fair value [c2a] right after against fair value [c2b] right before, never against the original $8 grant-date fair value! [spread] Now spread that across the remaining life. [b1] Take the $40,000 of unrecognized original cost, [b2] add the $30,000 incremental cost, [b3] giving $70,000 left over Years 3 and 4. [b4] Bear expenses [b4a] $35,000 in Year 3 and $35,000 in Year 4, [ti2] bringing total four-year compensation to [b4b] $110,000.

## Three modification traps to watch for (traps)

```screen
# Check __@ti1 vesting status__ and __@ti2 direction__ before spreading
cards h=190
- @m1 ![award-clock] __@m1+0.2* Already vested__ ;; Grizzly adds $24,000: // expense __@m1a* immediately__
- @m2 ![coins-down] __@m2+0.2* Value drops ($7 to $5)__ ;; Polar adds __@m2a=yellow $0__; keep // full $50,000 original cost
- @m3 ![torn-contract] __@m3+0.2* Cancelled outright__ ;; Accelerate remaining // __@m3a* $40,000__ immediately
```

Three quick twists around modifications show up constantly on BAR, so check [ti1] vesting status and [ti2] direction before you divide by remaining years. [m1] First, if Grizzly Industries modifies options that are already fully vested and adds $24,000 of incremental value, there is no future service period left: expense all $24,000 [m1a] immediately. [m2] Second, if Polar Inc. modifies options and fair value falls from $7 to $5, incremental cost is [m2a] zero, not negative! You never reduce total compensation below the original grant-date fair value of $50,000. [m3] Third, if a company cancels unvested awards with no replacement, treat it as an acceleration of vesting and expense the remaining unrecognized cost, such as [m3a] $40,000, right away.

## Income tax effects of stock compensation (taxes)

```screen
# Grant-date DTA; __@ti1 exercise settles the gap__
[left 46]
table Book vs. tax deduction (25% rate) | Amount
- @r1 Book comp expense ($80k) | DTA = $20,000
- @r2 Tax deduction at exercise | $120,000
- @r3 Actual tax benefit (25%) | $30,000
- (total) @r4 __@r4a=arrow Excess tax benefit__ | ((@ex +$10,000))
[right]
journal At exercise (excess benefit)
- @dr Dr Income tax payable | 30,000
- @cr1 Cr Deferred tax asset | 20,000
- @cr2 Cr Income tax expense | 10,000
--- @def
# Windfalls and shortfalls hit __@ti2 tax expense__
buckets h=190
- @w1 ![trend] __@w1a* Excess tax benefit__
  - @w2 Tax deduction > book expense
  - @w3 __@w3a* Reduces__ income tax expense // (lowers effective tax rate)
- @l1 ![share-drop] __@l1a* Tax deficiency__
  - @l2 Tax deduction < book expense
  - @l3 __@l3a=yellow Increases__ income tax expense // (never touches APIC)
note @iso Incentive stock options (ISOs) ;; Employer gets __@iso2=yellow* no tax deduction__, so record __@iso3=yellow* no DTA__
```

Next, follow the taxes under ASC 718 and ASC 740. For nonqualified stock options and {RSU|R S U}s, book expense uses grant-date fair value, while the IRS gives the employer a tax deduction only when the employee exercises or vests, based on actual share value then. [r1] As Bear Co. books $80,000 of expense at a 25% tax rate, it builds a $20,000 deferred tax asset. [r2] Suppose the stock climbs, giving Bear a $120,000 tax deduction at exercise, [r3] worth $30,000 of actual tax savings. [r4] [r4a] That's a [ex] $10,000 excess tax benefit. [dr] Debit Income tax payable for $30,000, [cr1] clear the $20,000 DTA, [cr2] and credit Income tax expense for [ti1] $10,000. [def] Lock in the rule that trips up candidates who remember old GAAP: [ti2] Both windfalls and shortfalls go straight to income tax expense, never to additional paid-in capital, or {APIC|A pick}. [w1] [w1a] An excess tax benefit [w2] [w3] [w3a] reduces income tax expense. [l1] [l1a] A tax deficiency, when the share price falls and the deduction is smaller than book expense, [l2] [l3] [l3a] increases income tax expense directly. [iso] And remember incentive stock options, or {ISO|I S O}s: if employees hold them, the company gets [iso2] no tax deduction at all, so record [iso3] no DTA.

## Profits interests in partnerships and LLCs (profits)

```screen
# Does a __@ti1 profits interest__ belong under ASC 718?
flow
- @q1 Does the award share in the entity's // __@q1a* equity value or exit proceeds__? | No > __@n1* Cash bonus (ASC 710)__ (e.g., % of annual net income)
- @q2 Is it settled in __@q2a* equity units__ // rather than mandatory cash? | No > __@n2* Liability award (ASC 718)__ (remeasure FV each period)
- (end) @q3 __@q3a* Equity award (ASC 718)__ (lock grant-date FV)
--- @ex
# Three partnership awards, __@ti2 three buckets__
cards h=190
- @c1 ![shares] __@c1+0.2* Class B equity units__ ;; Shares exit proceeds // above hurdle: __@c1a* Equity (718)__
- @c2 ![coins] __@c2+0.2* Cash-settled units__ ;; Tied to equity value // paid in cash: __@c2a* Liability (718)__
- @c3 ![bills] __@c3+0.2* Net-income phantom units__ ;; Pays 2% of annual // net income: __@c3a* Bonus (710)__
```

Close with a modern BAR blueprint favorite: [ti1] profits interests. Partnerships and LLCs grant employees units that share only in future growth above a threshold, avoiding upfront tax. The exam asks which accounting model applies. [q1] First, ask whether the payout is tied to the entity's [q1a] equity value or exit proceeds. If it merely pays a slice of annual operating profit or net income, it is not share-based payment at all: account for it as a [n1] cash bonus under ASC 710. [q2] If it is linked to equity value, it falls under ASC 718; next ask whether it settles in [q2a] equity units or mandatory cash. Mandatory cash settlement makes it a [n2] liability-classified award under ASC 718, remeasured to fair value every period. [q3] Equity settlement makes it an [q3a] equity-classified award under ASC 718, locking grant-date fair value. [ex] Keep [ti2] all three examples clear: [c1] Class B units sharing exit proceeds above a hurdle are [c1a] equity awards under ASC 718; [c2] cash-settled units linked to equity value are [c2a] liability awards under ASC 718; [c3] and phantom units paying 2% of annual net income are [c3a] bonus plans under ASC 710.

## The whole thing on one screen (recap)

```screen
# Graded vesting, modifications, taxes, and profits interests
recap
- @r1 :bar-chart-2: Graded vesting | Front-loaded by tranche; mandatory for __@r1a* performance or market__ awards
- @r2 :refresh-cw: Modification cost | Fair value __@r2a* right after minus right before__ (never below original cost)
- @r3 :clock: Vesting & cancellation | Vested mods & cancellations expense __@r3a* immediately__
- @r4 :receipt: Tax differences | Both excess benefits & deficiencies hit __@r4a* income tax expense__ (never APIC)
- @r5 :ban: ISOs | No employer tax deduction means __@r5a* no DTA__
- @r6 :layers: Profits interests | Equity-value linked = __@r6a* ASC 718__; net-income bonus = ASC 710
```

Here's the whole screen. [r1] Graded vesting front-loads expense tranche by tranche and is mandatory for [r1a] performance or market conditions. [r2] Measure option modification cost as fair value [r2a] right after minus right before, and never reduce total cost below the original grant. [r3] Expense vested modifications and outright cancellations [r3a] immediately. [r4] Route every stock-comp tax windfall or shortfall through [r4a] income tax expense, never APIC, [r5] and record [r5a] no DTA on incentive stock options. [r6] Finally, equity-linked profits interests belong under [r6a] ASC 718, while net-income profit-sharing plans sit under ASC 710.

## Where to go next (outro)

Master those four post-grant twists and almost nothing in ASC 718 can catch you off guard. [links] The full Stock Compensation chapter is free on cpabear.com, with practice questions on graded vesting, repricings, tax true-ups, and profits interests. [next] Next, we move into Unit 9 on business combinations for a complete acquisition worked from purchase price to deferred taxes and goodwill. [date] See you there.
