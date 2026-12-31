---
number: 7.10
title: Payroll, sales tax, and property tax
subtitle: What the company owes, and what it only holds for someone else
bear: hourglass
voice: Rob
spoken: shine
strip: Two buckets | Payroll | Wage bases | Sales tax | Property tax
links: Current Liabilities: the chapter, practice questions, and simulations
---

## Whose money is sitting in your bank? (hook)

```screen
# Tax liabilities fall into __@ti1 two very different buckets__
[left 42]
image team 4:3 w=540
[right]
big @op Every tax owed is a current liability
list plain
- @p1 __@p1b* Held in trust__: collected for someone else
- @p2 __@p2b* Own tax__: an extra cost of running the business
- @p3 Mix them up, and __@p3b=yellow* expenses are wrong__
--- @three
# Grizzly Retail Inc. handles __@ti2 three everyday taxes__
cards h=210
- @c1 ![pay-stubs] __@c1b Payroll taxes__ ;; Part withheld, // part matched
- @c2 ![register] __@c2b Sales tax__ ;; Held in trust // for the state
- @c3 ![warehouse] __@c3b Property tax__ ;; Accrued ratably // each month
```

Look at the current liabilities section of a balance sheet, and you'll find several tax lines waiting to be paid. [op] Every one is a current liability, yet they fall into [ti1] two very different buckets. [p1] Some taxes are [p1b] held in trust because the company only collected them from employees or shoppers for the government. [p2] Others are the company's [p2b] own tax, an extra cost of doing business. [p3] Mix those two up, and [p3b] income statement expenses go wrong fast. [three] Grizzly Retail Inc. deals with [ti2] three everyday taxes: [c1] [c1b] payroll taxes, [c2] [c2b] sales tax at checkout, [c3] and [c3b] county property tax on its stores. [title] In this video, we'll separate [two] those two buckets, book [payroll] January withholdings and employer payroll taxes, see [caps] how wage bases reshape December, pull [sales] sales tax out of gross register receipts, accrue [prop] property tax across mismatched fiscal years, and close with [summary] how all of them sit on the balance sheet.

## Two buckets: agent vs. own expense (two)

```screen
strip 1
# Acting as an __@ti1 agent__ adds zero extra expense
buckets h=175
- @b1 ![w2] Held in trust (agent)
  - @b1a Employee payroll withholdings
  - @b1b Customer sales tax
  - @b1c Liability: __@b1d* Yes__ | Extra expense: __@b1e=yellow* No__
- @b2 ![company-adds] Company's own tax
  - @b2a Employer FICA, FUTA, SUTA
  - @b2b Property tax and income tax
  - @b2c Liability: __@b2d* Yes__ | Extra expense: __@b2e* Yes__
--- @ttab
strip done 1 @t4 Two clean buckets
# One quick check separates __@ti2 every tax line__
table Tax item | Who pays it? | Liability? | Extra expense?
- @t1 Income tax & FICA withheld | Employee | Yes | __@t1b=yellow* No__ (in wages)
- @t2 Sales tax at checkout | Customer | Yes | __@t2b=yellow* No__ (not revenue)
- @t3 Employer FICA, FUTA, SUTA | Employer | Yes | __@t3b* Yes__
- @t4 Property & income taxes | Company | Yes | __@t4b* Yes__
```

Before touching any numbers, draw the line between [ti1] acting as an agent and paying your own tax. [b1] When Grizzly withholds [b1a] taxes from paychecks or collects [b1b] sales tax from customers, it holds other people's cash in trust. [b1c] That creates a [b1d] liability, yet [b1e] zero extra expense. [b2] By contrast, [b2a] employer {FICA|fie-ka}, FUTA, and {SUTA|soota}, plus [b2b] property and income taxes, are Grizzly's own bills. [b2c] They create both a [b2d] liability and [b2e] an expense. [ttab] Keep this table in mind for [ti2] every tax line. [t1] Employee withholdings add [t1b] no extra expense because they are already inside gross wages. [t2] Sales tax adds [t2b] no expense and is never revenue. [t3] Employer payroll taxes [t3b] are payroll tax expense. [t4] And property and income taxes [t4b] are the company's own expenses.

## Payroll: withholdings vs. employer taxes (payroll)

```screen
strip 2
# January gross payroll at Grizzly Retail Inc.: __@ti1 $200,000__
[left 38]
image pay-stubs 1:1 w=430
[right]
list plain
- @p1 Gross monthly payroll: __@p1b $200,000__ (no wage caps hit)
- @p2 __@p2b FICA__ (7.65%): Federal Insurance Contributions Act
- @p3 Social Security __@p3b 6.2%__ + Medicare __@p3c 1.45%__
--- @unemp
# Unemployment taxes are paid by the __@ti8 employer alone__
buckets h=175
- @u1 ![government] FUTA (0.6%)
  - @u1a Federal Unemployment Tax Act
  - @u1b Employer only: __@u1c* $1,200__
- @u2 ![statehouse] SUTA (2.0%)
  - @u2a State Unemployment Tax Act
  - @u2b Employer only: __@u2c* $4,000__
--- @wh
# Employee withholdings total __@ti2 $53,300__
table Deducted from $200,000 gross pay | Amount
- @w1 Employee FICA (7.65% × $200,000) | $15,300
- @w2 Federal income tax withheld | 30,000
- @w3 State income tax withheld | 8,000
- @w5 (total) Total withheld from employees | ((@w5b $53,300))
text @w6 Net cash paid to employees: __@w6b* $146,700__
--- @er
# Employer payroll taxes add __@ti3 $20,500__
[left 38]
image company-adds 1:1 w=420
[right]
table Employer's own taxes | Amount
- @e1 Employer FICA match (7.65%) | $15,300
- @e2 FUTA (0.6% × $200,000) | 1,200
- @e3 SUTA (2.0% × $200,000) | 4,000
- @e4 (total) Payroll tax expense | ((@e4b $20,500))
--- @j1
# Entry 1: record gross wages and __@ti4 withholdings__
journal January 31, Year 1 (gross payroll)
- @j1a Dr __@j1b* Wages expense__ | 200,000
- @j1c Cr FICA taxes payable | 15,300
- @j1d Cr Income taxes withheld (fed & state) | 38,000
- @j1f Cr __@j1g Cash (net pay)__ | 146,700
--- @j2
# Entry 2: record __@ti5 employer payroll taxes__
journal January 31, Year 1 (employer taxes)
- @j2a Dr __@j2b* Payroll tax expense__ | 20,500
- @j2c Cr FICA taxes payable | 15,300
- @j2d Cr FUTA taxes payable | 1,200
- @j2e Cr SUTA taxes payable | 4,000
--- @stk
# Withholdings sit __@ti6 inside wages__, never on top
stack max=200000 Wages expense: $200,000
- @s1 gray 146700 $146,700 ;; Paid to employees
- @s2 dark 53300 __@s2b $53,300__ ;; Withheld from pay
stack max=200000 Payroll tax expense: $20,500
- @s3 green 20500 __@s3b $20,500__ ;; Employer's own taxes
eq @s4 Total January cost: $200,000 + $20,500 = ((@s4b **$220,500**))
--- @br
strip done 2 @br5 $73,800 owed
# Total January payroll liabilities reach __@ti7 $73,800__
bridge h=330 $
- @br1 (start) Employee // withholdings | ((@br1b=black 53,300))
- @br2 Employer // FICA match | ((@br2b +15,300))
- @br3 FUTA // (0.6%) | ((@br3b +1,200))
- @br4 SUTA // (2.0%) | ((@br4b +4,000))
- @br5 (total) Total payroll // liabilities | ((@br5b 73,800))
```

Start with January payroll. [p1] Grizzly's gross January payroll is [ti1] [p1b] $200,000, and because it's January, no worker has hit a wage cap yet. [p2] [p2b] {FICA|fie-ka} stands for Federal Insurance Contributions Act: [p3] [p3b] 6.2% for Social Security plus [p3c] 1.45% for Medicare, or 7.65% total. [unemp] Unemployment taxes are paid by the [ti8] employer alone. [u1] [u1a] FUTA, the Federal Unemployment Tax Act, is 0.6%, adding [u1b] [u1c] $1,200. [u2] [u2a] {SUTA|soota}, the State Unemployment Tax Act, is 2%, adding [u2b] [u2c] $4,000. [wh] First, sum what Grizzly withholds from staff. [w1] Employee {FICA|fie-ka} is 7.65% of 200, or $15,300. [w2] Federal income tax is 30, [w3] and state income tax is 8. [w5] That's [ti2] [w5b] $53,300 withheld, [w6] leaving [w6b] $146,700 of net take-home cash. [er] Second, add Grizzly's own employer taxes. [e1] Grizzly matches {FICA|fie-ka} dollar for dollar, $15,300. [e2] Add $1,200 of FUTA [e3] and $4,000 of {SUTA|soota}, [e4] for [ti3] [e4b] $20,500 of payroll tax expense. [j1] Entry one books gross wages and [ti4] withholdings: [j1a] debit [j1b] wages expense for 200, [j1c] credit {FICA|fie-ka} payable for $15,300, [j1d] credit income taxes withheld for 38, [j1f] and credit [j1g] cash for $146,700. [j2] Entry two books [ti5] employer taxes: [j2a] debit [j2b] payroll tax expense for $20,500, [j2c] and credit {FICA|fie-ka}, [j2d] FUTA, [j2e] and {SUTA|soota} payables. [stk] Look at the two bars side by side. [s1] Take-home pay and [s2] [s2b] withholdings both sit [ti6] inside wages expense. [s3] Only the employer's [s3b] $20,500 adds payroll tax expense, [s4] making total cost [s4b] $220,500. [br] Before remittance, Grizzly owes [ti7] both buckets: [br1] [br1b] $53,300 withheld [br2] plus [br2b] $15,300 match [br3] plus [br3b] $1,200 FUTA [br4] plus [br4b] $4,000 {SUTA|soota}, [br5] or [br5b] $73,800 owed.

## Wage bases: why December looks different (caps)

```screen
strip 3
# Most payroll taxes stop at an annual __@ti1 wage base__
[left 38]
image calendar 1:1 w=430
[right]
list plain
- @c1 __@c1b* FUTA__ (0.6%): stops after first __@c1c $7,000__ per worker
- @c2 __@c2b* SUTA__ (2.0%): each state sets its own cap
- @c3 __@c3b Social Security__ (6.2%): higher annual cap
- @c4 __@c4b* Medicare__ (1.45%): __@c4c=yellow* no wage base__
--- @tl
# Unemployment taxes usually end __@ti2 early in the year__
timeline pad=0 0..12
- @tl year green 0..2 Jan-Feb
- @tl year gray 2..12 Mar to Dec
- @tl1 0 w=260 Jan 1 ;; $4,000/mo starts
- @tl2 1.75 ^ w=420 __@tl2b Late February__ ;; Passes $7,000 FUTA cap
- @tl3 span green 0..1.75 FUTA applies
- @tl4 span gray 1.75..12 Zero FUTA for rest of year
--- @dfact
# Now check December's __@ti5 $200,000 payroll__
[left 38]
image w2 1:1 w=420
[right]
list plain
- @df1 Gross December payroll: __@df1b $200,000__
- @df2 Federal income tax withheld: __@df2b $28,000__
- @df3 All workers passed __@df3b=yellow* FUTA and SUTA caps__
- @df4 Nobody has hit the __@df4b Social Security cap__
--- @dec
# In December, __@ti3 FUTA and SUTA are zero__
table December 31 ($200,000 gross) | Liability | Payroll tax exp.
- @d1 Federal income tax withheld | $28,000 | $0
- @d2 Employee FICA withheld (7.65%) | 15,300 | 0
- @d3 Employer FICA match (7.65%) | 15,300 | __@d3b $15,300__
- @d4 FUTA (0.6%) & SUTA (2.0%) | __@d4b=yellow* 0__ | 0
- @d5 (total) December totals | ((@d5b $58,600)) | ((@d5c=black $15,300))
--- @dcol
strip done 3 @dc2 $58,600 Dec
# Same $200,000 payroll, __@ti4 $5,200 less tax__ in December
columns h=280 max=24 $
- (legend) gray Employer payroll tax expense ($ thousands)
- @dc1 January (no caps hit) | ((@dc1b=black 20.5))
- @dc2 December (past FUTA/SUTA) | ((@dc2b 15.3))
text @dc3 Always check the __@dc3b* month and wage bases__ in a payroll question
```

Now watch a classic exam twist: [ti1] wage bases. [c1] [c1b] FUTA applies only to the first [c1c] $7,000 each worker earns in a year. [c2] [c2b] {SUTA|soota} stops at each state's own wage cap. [c3] [c3b] Social Security has a higher yearly cap, [c4] while [c4b] Medicare has [c4c] no wage base at all. [tl] Follow one worker earning $4,000 a month. [tl1] Starting January 1, [tl3] FUTA hits those first checks, [tl2] then by [tl2b] late February the worker passes $7,000. [tl4] From March through December, FUTA is zero, so unemployment taxes end [ti2] early in the year. [dfact] Now check Grizzly's [ti5] December payroll. [df1] Gross pay is still [df1b] $200,000, [df2] with [df2b] $28,000 of federal tax withheld. [df3] Every worker has passed the [df3b] FUTA and {SUTA|soota} caps, [df4] though none has hit the [df4b] Social Security cap. [dec] See what changes. [d1] Income tax withheld adds 28 to liabilities only. [d2] Employee {FICA|fie-ka} adds $15,300 to liabilities only. [d3] Employer {FICA|fie-ka} adds [d3b] $15,300 to both. [d4] And [ti3] FUTA and {SUTA|soota} are [d4b] zero. [d5] So December liabilities total [d5b] $58,600, while payroll tax expense is only [d5c] $15,300. [dcol] Same $200,000 payroll: [dc1] [dc1b] $20,500 in January [dc2] drops to [dc2b] $15,300 in December, [ti4] $5,200 less. [dc3] Always check the [dc3b] month and wage caps before multiplying.

## Sales tax: collected in trust (sales)

```screen
strip 4
# Sales tax collected at checkout is __@ti1=yellow never revenue__
[left 36]
image register 1:1 w=400
[right]
journal Cash sale ($5,000 + 6% tax)
- @sl1 Dr Cash | 5,300
- @sl2 Cr __@sl2b Sales revenue__ | 5,000
- @sl3 Cr __@sl3b* Sales taxes payable__ | 300
text @sl4 Collected __@sl4b* in trust__ for the state
--- @reg
# December register receipts __@ti2 already include 6% tax__
[left 38]
image receipts 1:1 w=430
[right]
list plain
- @rg1 State sales tax rate: __@rg1b 6%__ (remitted 15th of next month)
- @rg2 Remitted Dec 15 for November: __@rg2b $9,000__
- @rg3 December cash receipts (with tax): __@rg3b $212,000__
- @rg4 Question: sales taxes payable on __@rg4b Dec 31__?
--- @ext
# Divide gross receipts by __@ti3 1.06__, not times 6%
list plain
- (x@ex1) @ex1 $212,000 × 6% = __@ex1b=yellow $12,720__ (wrong: tax on tax)
- (v@ex2) @ex2 $212,000 ÷ 1.06 = __@ex2b* $200,000__ sales revenue
- (v@ex3) @ex3 $212,000 - $200,000 = __@ex3b* $12,000__ sales tax payable
note @ex4 Why divide by 1.06? ;; Gross receipts equal __@ex4b 106% of sales__, not 100%.
--- @corr
# If all $212,000 went to sales, __@ti4 correct it__ at year-end
[left 36]
image statehouse 1:1 w=400
[right]
journal December 31, Year 1 (correction)
- @co1 Dr __@co1b* Sales revenue__ | 12,000
- @co2 Cr __@co2b* Sales taxes payable__ | 12,000
text @co3 Moves the state's money __@co3b out of revenue__
--- @stac
strip done 4 @st4 $12,000 Dec
# Check the __@ti5 Sales taxes payable T account__
tacct Sales taxes payable
- @st1 right Balance from November | 9,000
- @st2 left Remitted December 15 | 9,000
- @st3 right Collected in December | 12,000
- @st4 right (total) Ending balance, Dec 31 | ((@st4b $12,000))
text @st5 November's $9,000 was already paid: __@st5b=yellow* do not add it__
```

Next, sales tax. [sl1] When Grizzly collects $5,300 on a $5,000 sale with 6% sales tax, [sl2] only 5 is [sl2b] revenue. [sl3] The other $300 is [sl3b] sales taxes payable from the moment of sale, [sl4] held [sl4b] in trust for the state and [ti1] never revenue. [reg] Now work the register-receipt trap. [rg1] Grizzly collects [rg1b] 6% sales tax and remits it on the 15th of the next month. [rg2] On December 15, it paid the state [rg2b] $9,000 collected in November. [rg3] During December, cash register receipts totaled [rg3b] $212,000, and those receipts [ti2] already include the 6% tax. [rg4] What is payable on [rg4b] December 31? [ext] [ex1] Do not take 6% of 212: that gives [ex1b] $12,720, taxing the tax itself. [ex4] Gross receipts are [ex4b] 106% of sales, [ex2] so divide by [ti3] 1.06 to find [ex2b] $200,000 of sales revenue. [ex3] The remaining [ex3b] $12,000 is sales taxes payable. [corr] What if a clerk booked all 212 as sales revenue? [co1] [ti4] Correct it by debiting [co1b] sales revenue [co2] and crediting [co2b] sales taxes payable for 12, [co3] moving the state's share [co3b] out of revenue. [stac] Check the [ti5] T account. [st1] November left 9 owed, [st2] and the December 15 payment wiped that 9 out. [st3] December added 12, [st4] leaving [st4b] $12,000 owed at year-end. [st5] Never add November's $9,000 back in: [st5b] it's already paid.

## Property tax: follow the taxing authority (prop)

```screen
strip 5
# Property taxes accrue __@ti1 month by month__
[left 38]
image warehouse 1:1 w=430
[right]
list plain
- @pr1 Accrued __@pr1b* ratably__ over the tax year
- @pr2 Follow the __@pr2b* taxing authority's__ fiscal year
- @pr3 Cash payment date does __@pr3b=yellow* not set__ expense
- @pr4 Example: $24,000 yearly bill = __@pr4b $2,000 a month__
--- @prj
# Record one month of __@ti2 property tax__
journal January 31, Year 1 (monthly accrual)
- @pj1 Dr __@pj1b* Property tax expense__ | 2,000
- @pj2 Cr __@pj2b Property taxes payable__ | 2,000
text @pj3 Expense spreads evenly, __@pj3b whether billed yet or not__
--- @mis
# Now mismatch the __@ti3 two fiscal years__
[left 38]
image government 1:1 w=430
[right]
list plain
- @ms1 Grizzly Retail Inc.'s fiscal year ends __@ms1b June 30__
- @ms2 Bear County levies taxes on the __@ms2b calendar year__
- @ms3 Calendar Year 1 tax (paid Mar 1, Yr 1): __@ms3b $30,000__
- @ms4 Calendar Year 2 tax (paid Mar 1, Yr 2): __@ms4b $36,000__
--- @ptl
# Fiscal Year ended June 30, Year 2 spans __@ti4 two tax bills__
timeline pad=0 0..18
- @ptl year gray 0..6 Jul-Dec Yr 1
- @ptl year green 6..12 Jan-Jun
- @ptl year gray 12..18 Jul-Dec Yr 2
- @pt1 6 w=300 Jan 1, Yr 2
- @pt2 8 ^ w=360 __@pt2b Mar 1, Yr 2__ ;; Pays $36,000 bill
- @pt3 12 w=340 __@pt3b June 30, Yr 2__ ;; Fiscal year-end
- @pt4 span green 0..6 6 mos × $30k = $15,000
- @pt5 span green 6..12 6 mos × $36k = $18,000
- @pt6 span gray 12..18 Prepaid: $18,000
--- @pcalc
# Combine six months of __@ti5 each calendar bill__
table Fiscal year ended June 30, Year 2 | Computation | Expense
- @pc1 Jul to Dec, Year 1 | $30,000 × 6/12 | $15,000
- @pc2 Jan to Jun, Year 2 | $36,000 × 6/12 | 18,000
- @pc3 (total) Property tax expense | | ((@pc3b $33,000))
text @pc4 Cash paid in March was $36,000, __@pc4b=yellow* not the expense__
--- @pstk
# Half of March's $36,000 payment is __@ti6 prepaid__ on June 30
stack max=36000 Calendar Year 2 tax paid March 1, Year 2: $36,000
- @ps1 green 18000 __@ps1b $18,000__ ;; Jan to Jun: expense
- @ps2 gray 18000 __@ps2b* $18,000__ ;; Jul to Dec: prepaid asset
text @ps3 Paid before months pass = __@ps3b* prepaid asset__; paid after = __@ps3c* payable__
--- @inc
strip done 5 @in3 $33,000 exp
# Current __@ti7 income taxes__ are the company's own expense
journal December 31, Year 1 (current income tax)
- @in1 Dr __@in1b* Income tax expense__ | 75,000
- @in2 Cr __@in2b Income taxes payable__ | 75,000
text @in3 Based on __@in3b taxable income__, owed as a current liability until paid
```

Now turn to property tax. [pr1] Property tax accrues [pr1b] ratably, [ti1] month by month, [pr2] over the [pr2b] taxing authority's fiscal year. [pr3] The cash payment date does [pr3b] not decide when expense hits. [pr4] For a $24,000 annual tax, that's [pr4b] $2,000 a month. [prj] Each month, [pj1] debit [pj1b] [ti2] property tax expense [pj2] and credit [pj2b] property taxes payable for 2, [pj3] [pj3b] even before the bill is paid. [mis] Now try the classic exam twist: [ti3] two different fiscal years. [ms1] Suppose Grizzly's fiscal year ends [ms1b] June 30, [ms2] while Bear County levies property tax on the [ms2b] calendar year, due March 1. [ms3] Calendar Year 1 was [ms3b] $30,000, [ms4] and Calendar Year 2 is [ms4b] $36,000. [ptl] Draw the timeline to see why Grizzly's fiscal year spans [ti4] two tax bills. [pt4] July through December of Year 1 carries half of the 30 bill, or $15,000. [pt1] [pt2] On [pt2b] March 1, Year 2, Grizzly pays the full $36,000 bill for calendar Year 2. [pt5] By [pt3] [pt3b] June 30, six months of Year 2 have passed, adding $18,000, [pt6] while the second half of calendar Year 2 is prepaid. [pcalc] Put [ti5] both halves in one table: [pc1] 15 from Year 1 [pc2] plus 18 from Year 2 [pc3] gives [pc3b] $33,000 of property tax expense. [pc4] Do not pick $36,000: cash paid is [pc4b] not the expense. [pstk] Split that $36,000 March payment on June 30: [ps1] [ps1b] 18 was used up from January to June, [ps2] and [ps2b] $18,000 sits as a [ti6] prepaid asset for July to December. [ps3] Pay early, you carry a [ps3b] prepaid asset; pay late, you carry a [ps3c] payable. [inc] One quick word on [ti7] current income taxes: like property tax, they're the company's own expense. [in1] Debit [in1b] income tax expense [in2] and credit [in2b] income taxes payable [in3] based on [in3b] taxable income.

## How all three sit on the balance sheet (summary)

```screen
strip off
# Every unpaid tax is a __@ti1 current liability__ until remitted
[left 36]
image bills 1:1 w=410
[right]
statement Grizzly Retail Inc. ;; Current liabilities (Dec 31, Year 1) |
- @su1 Payroll taxes payable | $58,600
- @su2 Sales taxes payable | 12,000
- @su3 Property taxes payable (if unpaid) | 12,000
- @su4 (total) Total tax liabilities | ((@su4b $82,600))
--- @trap
# Four fast rules to __@ti2 beat every exam trap__
table Tax | Expense or trust? | Key exam check
- @tr1 Payroll withholdings | __@tr1b=yellow* Held in trust__ | Already in wages expense
- @tr2 Employer payroll | __@tr2b* Expense__ | Check month & wage caps
- @tr3 Sales tax | __@tr3b=yellow* Held in trust__ | Divide gross receipts by 1 + rate
- @tr4 Property tax | __@tr4b* Expense__ | Follow taxing authority's year
```

Step back and look at the December 31 balance sheet. [su1] Unremitted payroll taxes of $58,600, [su2] December sales taxes of 12, [su3] and any unpaid property tax accrual of 12 [su4] all sit together as [ti1] current liabilities until Grizzly sends the checks, totaling [su4b] $82,600 here. [trap] Keep these four checks handy to [ti2] beat every trap. [tr1] Payroll withholdings are [tr1b] held in trust inside gross wages. [tr2] Employer payroll taxes are [tr2b] expense, subject to wage caps. [tr3] Sales tax is [tr3b] held in trust; divide gross receipts by one plus the rate. [tr4] And property tax is [tr4b] expense accrued ratably over the taxing authority's year.

## The whole thing on one screen (recap)

```screen
# Payroll, sales tax, and property tax
recap
- @r1 :users: Withholdings | __@r1b=yellow* Held in trust__; liability yes, extra expense no
- @r2 :building: Employer payroll | Match __@r2b* FICA (7.65%)__, plus FUTA & SUTA
- @r3 :calendar-off: Wage bases | FUTA caps at __@r3b* $7,000__; Medicare has __@r3c* no cap__
- @r4 :shopping-bag: Sales tax | __@r4b=yellow* Never revenue__; divide gross by 1 + rate
- @r5 :landmark: Property tax | Accrue __@r5b* ratably__ over taxing authority's year
- @r6 :file-text: Early vs. late | Paid ahead = __@r6b* prepaid__; unpaid = __@r6c* payable__
```

Here it is on one screen. [r1] Employee withholdings are [r1b] held in trust: a liability, with no extra expense. [r2] Employer payroll taxes add matching [r2b] {FICA|fie-ka}, plus FUTA and {SUTA|soota}. [r3] Check wage bases: FUTA stops at [r3b] $7,000 per worker, while Medicare has [r3c] no cap. [r4] Sales tax is [r4b] never revenue; divide gross register receipts by one plus the rate. [r5] Property tax accrues [r5b] ratably over the taxing authority's fiscal year. [r6] And paying ahead creates a [r6b] prepaid asset, while paying later creates a [r6c] payable.

## Where to go next (outro)

Before you book any tax line, ask one question: is this the company's own cost, or money it only holds for someone else? [links] The full chapter is free on cpabear.com, along with practice questions and current liability simulations. [next] Next, we look at the line between current and long-term debt, including short-term refinancing, covenant violations, and demand notes. [date] See you there.
