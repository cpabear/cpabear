---
number: 8.8
title: Installment notes, // and retiring part of a bond issue
subtitle: Equal payments, and a gain or loss between interest dates
bear: rocket
voice: Rob
spoken: shine
strip: Installment split | Classification | Mid-period update | Partial retirement
links: Long-Term Liabilities and Bonds Payable: the chapter, practice questions, and simulations
---

## Two everyday debt calculations that trip candidates up (hook)

```screen
# Two debt problems, and __@ti1 two different splits__
cards h=240
- @h1 ![truck-loan] __@h1a Installment note__ ;; Equal checks split into // __@h1b* interest and principal__
- @h2 ![bond] __@h2a Partial retirement__ ;; Update __@h2m mid-period__, then // remove __@h2b* the retired slice__
--- @grizzly
# Meet __@ti2 Grizzly Logistics Inc.__
[left 38]
image warehouse 1:1 w=450
[right]
big @gr1 Two long-term debts // under __@asc ASC 470__
list plain
- @gr2 A __@gr2a $232,050 installment note__ // for new delivery trucks
- @gr3 A __@gr3a $1,000,000 bond issue__ // with discount and issue costs
--- @why
# Why both splits are __@ti3 heavily tested__
cards h=220
- @w1 ![calendar] __@w1a Classification__ ;; Split next year's check // before __@w1b closing the books__
- @w2 ![hourglass] __@w2a Mid-period date__ ;; Update carrying amount // before __@w2b measuring a loss__
- @w3 ![ledger] __@w3a Partial slice__ ;; Leave the unretired // bonds __@w3b untouched__
```

Two long-term debt problems show up on the exam again and again, and both come down to a clean split. [h1] First is an [h1a] installment note, where every check is the same size, [ti1] yet each check splits differently between [h1b] interest and principal. [h2] Second is [h2a] retiring part of a bond issue between interest dates. You update the books [h2m] mid-period, and remove only [h2b] the retired slice. [grizzly] We'll work both through [ti2] Grizzly Logistics Inc., [gr1] under [asc] ASC 470. [gr2] It buys delivery trucks with a [gr2a] $232,050 installment note, [gr3] and it carries a [gr3a] $1,000,000 bond issue that it partly buys back on April 1. [why] Both splits are [ti3] heavily tested: [w1] [w1a] classification depends on splitting next year's check [w1b] cleanly, [w2] [w2a] mid-period dates require an update before [w2b] measuring a loss, [w3] and a [w3a] partial retirement leaves the other bonds [w3b] untouched. [title] In this video, we'll build [install] Grizzly's installment schedule, find [classify] its current portion, [update] update a partial bond retirement, record [retire] the loss or gain, and check [keep] what stays on the books.

## Splitting an equal-payment installment note (install)

```screen
strip 1
# A level payment hides __@ti1 a shifting split__
[left 38]
image truck-loan 1:1 w=450
[right]
big @in1 Borrowed __@in1a $232,050__ on Jan 1, Year 1
list plain
- @in2 Stated and market rate: __@in2a 10%__
- @in3 Repaid in four equal checks // of __@in3a* $73,205__ each Dec 31
--- @open
# Record the note on __@ti2 day one__
journal January 1, Year 1
- @op1 Dr __@op1a Delivery trucks__ | 232,050
- @op2 Cr __@op2a Notes payable__ | 232,050
text @op3 No discount account: stated rate equals the __@op3a 10% market rate__
--- @y1_calc
# Year 1: __@ti3 interest comes out first__
eq @c1a $232,050 × 10% = ((@c1b **$23,205**)) interest | @c1c $73,205 - $23,205 = ((@c1d **$50,000**)) principal
text @c1e Ending balance drops to __@c1f* $182,050__
--- @sched
# Every year, interest falls and __@ti4 principal rises__
table $73,205 payment each year | Beg. bal. | __@sc_i Interest__ | __@sc_p Principal__ | End bal.
- @y1 Year 1 | $232,050 | $23,205 | $50,000 | $182,050
- @y2 Year 2 | 182,050 | ((@y2i 18,205)) | ((@y2p 55,000)) | 127,050
- @y3 Year 3 | 127,050 | 12,705 | 60,500 | 66,550
- @y4 Year 4 | 66,550 | 6,655 | 66,550 | 0
--- @bars
# Watch the __@ti5 $73,205 check__ shift over four years
columns h=350 max=80 $ stacked
- (legend) green Interest, in thousands
- (legend) gray Principal, in thousands
- @b1 Year 1 | 23.2 | 50.0
- @b2 Year 2 | 18.2 | 55.0
- @b3 Year 3 | 12.7 | 60.5
- @b4 Year 4 | 6.7 | 66.5
text @bt Four checks pay __@bt1 $60,770__ of interest and clear all __@bt2 $232,050__ of principal
--- @ent1
strip done 1 @j1b $50,000
# The Year 1 payment __@ti6 splits in two__
journal December 31, Year 1
- @j1a Dr __@j1a1 Interest expense__ | 23,205
- @j1b Dr __@j1b1 Notes payable__ | 50,000
- @j1c Cr __@j1c1 Cash__ | 73,205
--- @ent2
# One year later, __@ti7 Year 2__ flips the mix
journal December 31, Year 2
- @j2a Dr __@j2a1 Interest expense__ | 18,205
- @j2b Dr __@j2b1 Notes payable__ | 55,000
- @j2c Cr __@j2c1 Cash__ | 73,205
text @j2d Lower balance means __@j2d1 $5,000 less interest__ and __@j2d2 $5,000 more principal__
```

Start with the installment note. [in1] On January 1, Year 1, Grizzly borrows [in1a] $232,050 for delivery trucks. [in2] The rate is [in2a] 10%, [in3] repaid in four equal checks of [in3a] $73,205 every December 31. [ti1] Every check is equal, yet its split shifts each year. [open] On [ti2] day one, [op1] debit [op1a] Delivery trucks [op2] and credit [op2a] Notes payable. [op3] Because the stated rate equals the [op3a] 10% market rate, no discount arises. [y1_calc] Now split Year 1. [ti3] Interest always comes out first: [c1a] 10% of the opening balance is [c1b] $23,205. [c1c] Subtract that from the check, and [c1d] $50,000 pays down principal. [c1e] The balance drops to [c1f] $182,050. [sched] Repeat that rule across all four years, and [ti4] [sc_i] interest falls while [sc_p] principal rises. [y1] Year 1 leaves $182,050. [y2] In Year 2, 10% of that smaller balance is [y2i] $18,205, so principal climbs to [y2p] $55,000. [y3] Year 3 cuts interest again, [y4] and Year 4 clears the final balance down to zero. [bars] Look at [ti5] the stacked columns: the green interest slice shrinks while the gray principal grows across [b1] Year 1, [b2] Year 2, [b3] Year 3, [b4] and Year 4. [bt] Total payments cover [bt1] $60,770 of interest and [bt2] the full loan principal. [ent1] On December 31, Year 1, [ti6] the entry splits the check: [j1a] debit [j1a1] Interest expense, [j1b] debit [j1b1] Notes payable for $50,000, [j1c] and credit [j1c1] Cash. [ent2] In [ti7] Year 2, [j2a] [j2a1] Interest expense falls, [j2b] [j2b1] Notes payable takes $55,000, [j2c] and [j2c1] Cash stays flat. [j2d] Paying down $50,000 in Year 1 saves [j2d1] $5,000 of interest in Year 2 and puts [j2d2] $5,000 more into principal.

## Current and noncurrent portions of the note (classify)

```screen
strip 2
# Only next year's __@ti1 principal__ is current
[left 38]
image coins-down 1:1 w=440
[right]
big @cl1 Balance at Dec 31, Year 1: // __@cl1a $182,050__
list plain
- @cl2 Next check is __@cl2b $73,205__, // but $18,205 is __@cl2a=yellow future interest__
- @cl3 Future interest is __@cl3a not a liability__ yet
--- @bs1
strip done 2 @bs_c $55,000
# Where the note lands at __@ti2 December 31, Year 1__
statement Grizzly Logistics Inc. ;; Balance sheet, Dec 31, Year 1 | Amount
- @bs_h1 (label) Current liabilities |
- @bs_c > __@bs_c1* Current portion of notes payable__ | ((@bs_c2 $55,000))
- @bs_h2 (label) Noncurrent liabilities |
- @bs_nc > Long-term notes payable | ((@bs_n2=black $127,050))
- @bs_t (total) Total notes payable | $182,050
--- @trap1
# Trap 1: using __@ti3 the whole check__
[left 38]
image cash 1:1 w=440
[right]
big @m1a Putting all $73,205 in current // __@m1c=yellow counts future interest__
list plain
- @m1d Overstates current debt by $18,205
- @m1e Always strip out __@m1f next year's interest__
--- @trap2
# Trap 2: dividing into __@ti4 equal thirds__
[left 38]
image calendar 1:1 w=440
[right]
big @m2a Dividing $182,050 by 3 // gives $60,683
list plain
- @m2c __@m2d=yellow Wrong__: principal is not flat
- @m2e Each year pays off __@m2f more principal__ than the last
--- @m_3
# Trap 3: what if __@ti5 market rates__ drop to 8%?
[left 38]
image ledger 1:1 w=440
[right]
big @m3a Market rate falls to 8% // at December 31, Year 1
list plain
- @m3b Schedule and classification // __@m3c* do not change__
- @m3d Notes stay at __@m3e amortized cost__ // using the __@m3f 10% issuance rate__
```

Right after Year 1's payment, [cl1] Grizzly owes [cl1a] $182,050. How does it classify that balance? [cl2] Next December's check is [cl2b] $73,205, yet part of it is [cl2a] Year 2 interest. [cl3] Future interest has not accrued yet, so it is [cl3a] not a liability at year-end. [ti1] Only next year's principal is current. [bs1] On [ti2] the Year 1 balance sheet, [bs_h1] current liabilities report [bs_c] [bs_c1] [bs_c2] $55,000 as the current portion. [bs_h2] Noncurrent liabilities hold [bs_nc] [bs_n2] $127,050, [bs_t] tying back to the full balance. [trap1] Watch Trap 1: [ti3] using the whole check. [m1a] Listing the full check as current [m1c] counts future interest [m1d] and overstates current liabilities. [m1e] Always strip out [m1f] next year's interest first. [trap2] Watch Trap 2: [ti4] dividing into equal thirds. [m2a] Straight-line gives the wrong figure, [m2c] [m2d] because principal is never flat on a level-payment loan; [m2e] each year retires [m2f] more principal than the last. [m_3] And Trap 3: what if [ti5] market rates drop to 8%? [m3a] Ignore the new rate. [m3b] Neither the schedule nor classification [m3c] changes, [m3d] because the note stays at [m3e] amortized cost using the [m3f] 10% rate from issuance.

## Bringing a partial bond retirement up to date (update)

```screen
strip 3
# Grizzly Logistics Inc. buys back __@ti1 40% of its bonds__
[left 38]
image bond 1:1 w=440
[right]
big @bd1 $1,000,000 of 8% bonds, // yielding __@bd1a 10%__ (5% a half-year)
list plain
- @bd2 Dec 31, Year 2 discount: __@bd2a $30,000__ // Issue costs: __@bd2b $10,000__
- @bd3 Net carrying amount: __@bd3a $960,000__
- @bd4 On __@bd4a April 1, Year 3__, Grizzly Logistics Inc. // buys back __@bd4b* 40%__ at 101 plus interest
--- @slice
# First, carve out __@ti2 the 40% slice__
table Whole issue vs. 40% retired | Whole issue | __@sl_h 40% retired__
- @sl1 Face value | $1,000,000 | $400,000
- @sl2 Less: unamortized discount | (30,000) | (12,000)
- @sl3 Less: unamortized issue costs | (10,000) | (4,000)
- @sl4 (total) Net carrying amount, Dec 31 | $960,000 | ((@sl4a $384,000))
--- @mid
# Three months pass before __@ti3 April 1, Year 3__
timeline 0..6 pad=0
- @tm1 0 w=300 __@tm1a Dec 31, Year 2__ ;; Last interest date
- @tm2 3 w=320 __@tm2a April 1, Year 3__ ;; 40% bought back
- @tm3 6 w=300 __@tm3a June 30, Year 3__ ;; Next coupon date
- @tm2 span green 0..3 __@tm2b* 3 months elapsed__
--- @mid_calc
# Compute __@ti4 three months__ of expense and amortization
eq @eq1 $384,000 × 5% × 3/6 = ((@eq1a **$9,600**)) interest expense
eq @eq2 $400,000 × 8% × 3/12 = ((@eq2a **$8,000**)) accrued interest
text @eq3 $1,600 amortization splits 75% to discount (__@eq3a $1,200__) and 25% to issue costs (__@eq3b $400__)
--- @upd_j
strip done 3 @uj4 $385,600
# Entry 1: update __@ti5 the retired 40%__ on April 1
journal April 1, Year 3
- @uj1 Dr __@uj1a Interest expense__ | 9,600
- @uj2 Cr __@uj2a Discount on bonds payable__ | 1,200
- @uj3 Cr __@uj3a Debt issue costs__ | 400
- @uj4 Cr __@uj4a Interest payable__ | 8,000
text @uj5 Carrying amount rises from $384,000 to __@uj5a* $385,600__
```

Now switch to Grizzly's bonds. [bd1] It has $1,000,000 of 8% bonds paying interest every June 30 and December 31, yielding [bd1a] 10%, or 5% per half-year. [bd2] After December 31, Year 2, unamortized discount is [bd2a] $30,000 and unamortized issue costs are [bd2b] $10,000. [bd3] Both deduct directly from debt, giving a carrying amount of [bd3a] $960,000. [bd4] On [bd4a] April 1, Year 3, Grizzly buys back [ti1] [bd4b] 40% of the issue at 101 plus accrued interest. [slice] Step one: [ti2] carve out [sl_h] the 40% slice. [sl1] Face value is $400,000. [sl2] Forty percent of the discount is $12,000, [sl3] and 40% of issue costs is $4,000. [sl4] The retired slice opens Year 3 at [sl4a] $384,000. [mid] Step two: update those bonds to [ti3] April 1. [tm1] Between [tm1a] December 31 and [tm2] [tm2a] April 1, [tm2b] three of the six months before [tm3] [tm3a] June 30 have passed. [mid_calc] Run [ti4] the three-month math. [eq1] Effective interest expense for half a coupon period is [eq1a] $9,600. [eq2] Accrued cash interest at 8% for three months is [eq2a] $8,000. [eq3] That $1,600 gap amortizes proportionally: three-quarters, or [eq3a] $1,200, to discount, and one-quarter, or [eq3b] $400, to issue costs. [upd_j] Post [ti5] Entry 1 on April 1. [uj1] Debit [uj1a] Interest expense for $9,600. [uj2] Credit [uj2a] Discount on bonds payable for $1,200, [uj3] credit [uj3a] Debt issue costs for $400, [uj4] and credit [uj4a] Interest payable for $8,000. [uj5] Carrying amount on the retired slice is now [uj5a] $385,600.

## Recording the partial retirement and the loss (retire)

```screen
strip 4
# Separate __@ti1 the bond price__ from accrued interest
[left 38]
image offer 1:1 w=440
[right]
big @pr1 Total cash paid on April 1: // __@pr1a $412,000__
list plain
- @pr2 Bond price at 101: // $400,000 × 101% = __@pr2a* $404,000__
- @pr3 Accrued interest: __@pr3a $8,000__ // Settles __@pr3b=yellow* Interest payable__, not price
--- @pay_int
# First, settle __@ti2 accrued interest__
journal April 1, Year 3
- @pi1 Dr __@pi1a Interest payable__ | 8,000
- @pi2 Cr __@pi2a Cash__ | 8,000
text @pi3 Settling accrued interest __@pi3a=yellow never creates__ a gain or loss
small @pi4 You can also combine both cash legs into one $412,000 payment entry
--- @cmp
# Compare __@ti3 carrying amount__ with the bond price
stack max=404000 Updated carrying amount on April 1 ($384,000 + $1,600)
- @br1 gray 385600 $385,600 ;; Updated carrying amount
- @br2 green 18400 ((@br2a $18,400)) ;; __@br2b=yellow* Loss__
stack max=404000 Reacquisition price at 101 ($400,000 × 101%)
- @br3 dark 404000 $404,000 ;; Bond price paid
--- @ret_j
strip done 4 @rj3 -$18,400
# Entry 2: retire __@ti4 the 40% slice__
journal April 1, Year 3
- @rj1 Dr __@rj1a Bonds payable__ | 400,000
- @rj3 Dr __@rj3a Loss on extinguishment__ | 18,400
- @rj4 Cr __@rj4a Discount on bonds payable__ | 10,800
- @rj5 Cr __@rj5a Debt issue costs__ | 3,600
- @rj6 Cr __@rj6a Cash__ | 404,000
--- @where
# Where does the __@ti5 $18,400 loss__ land?
[left 38]
image bills 1:1 w=440
[right]
big @wh1 Income from __@wh1a* continuing operations__
list plain
- @wh2 No extraordinary item section // exists under GAAP
- @wh3 Cash flow statement: // __@wh3a financing outflow__ for bond price
--- @gain95
# What if the bonds traded at __@ti6 95 instead__?
stack max=385600 Updated carrying amount on April 1
- @g9a gray 385600 $385,600 ;; Carrying amount
stack max=385600 Bought back at 95 ($400,000 × 95%)
- @g9b gray 380000 $380,000 ;; Reacquisition price
- @g9c green 5600 $5,600 ;; __@g9c2* Gain__
text @g9d Paying less than carrying amount creates a __@g9d1 $5,600 gain__ in continuing operations
```

Now measure the retirement. [pr1] Grizzly writes a check for [pr1a] $412,000 in all, [ti1] and you must split it cleanly. [pr2] The bond price at 101 is [pr2a] $404,000. [pr3] The other [pr3a] $8,000 pays accrued interest since December 31, which settles [pr3b] Interest payable and never enters the loss. [pay_int] Separating [ti2] accrued interest makes the logic clear: [pi1] debit [pi1a] Interest payable [pi2] and credit [pi2a] Cash. [pi3] Paying interest you already owe [pi3a] never creates a gain or loss. [pi4] You can combine both cash legs in one entry if you prefer, and the loss stays the exact same. [cmp] Now [ti3] compare the two bond numbers. [br1] Updated carrying amount is $385,600. [br3] Grizzly pays $404,000 to cancel those bonds. [br2] Paying more than carrying amount produces an [br2a] $18,400 [br2b] loss. [ret_j] Record [ti4] the retirement entry. [rj1] Debit [rj1a] Bonds payable to clear the retired face value. [rj3] Debit [rj3a] Loss on extinguishment for $18,400. [rj4] Credit the remaining [rj4a] Discount on bonds payable to take its debit balance off the ledger. [rj5] Credit remaining [rj5a] Debt issue costs for the exact same reason. [rj6] And credit [rj6a] Cash for the bond price paid. [where] Where does [ti5] that loss land? [wh1] In [wh1a] income from continuing operations. [wh2] Extraordinary items no longer exist under GAAP. [wh3] On the cash flow statement, the bond buyback is a [wh3a] financing outflow, while accrued interest paid is an operating outflow. [gain95] Change one fact: what if Grizzly bought those bonds at [ti6] 95 plus interest? [g9a] Carrying amount is still $385,600, [g9b] while the bond price drops to $380,000. [g9c] Paying less than carrying amount creates a [g9c2] gain, [g9d] a [g9d1] $5,600 gain in continuing operations.

## What stays on the books (keep)

```screen
strip off
# Watch the __@ti1 Discount T-account__ drop to 60%
tacct Discount on bonds payable
- @t1 left Dec 31 balance (100%) | 30,000
- @t2 right Apr 1 amort. (40% slice) | 1,200
- @t3 right Apr 1 retired (40% slice) | 10,800
- @t4 left (total) __@t4a Remaining balance__ (__@t4c 60%__) | ((@t4b 18,000))
--- @rem60
# The remaining __@ti2 60%__ keeps amortizing normally
table Remaining 60% of the bond issue | Balance, April 1
- @k1 Bonds payable | $600,000
- @k2 Less: unamortized discount | (18,000)
- @k3 Less: unamortized issue costs | (6,000)
- @k4 (total) Carrying amount | ((@k4a $576,000))
text @k5 On June 30, Grizzly Logistics Inc. accrues __@k5a six months__ on this __@k5b $576,000__
--- @treas
# Treasury bonds still __@ti3 extinguish the debt__
[left 38]
image safe 1:1 w=440
[right]
big @df1 Grizzly Logistics Inc. buys back // its own bonds, __@df1c uncanceled__
list plain
- @df1b Holding them as __@df1a* treasury bonds__ // still pays the creditor
- @df1d Debt leaves the balance sheet, // with gain or loss __@df1e recognized now__
--- @defeas
# __@ti4 In-substance defeasance__ does not extinguish debt
[left 38]
image locked-fund 1:1 w=440
[right]
big @df2 Risk-free securities go into // an __@df2c irrevocable trust__
list plain
- @df2b Creditor is neither paid // nor legally released
- @df2d Both debt and trust // __@df2e=yellow* stay on the balance sheet__
--- @bs2
# Remember __@ti5 the two-way rule__ for derecognition
[left 38]
image hourglass 1:1 w=440
[right]
big @ex1 Debt leaves the balance sheet // in only __@ex1a two ways__
list plain
- @ex2 The debtor __@ex2a* pays the creditor__ // and is relieved of the obligation
- @ex3 The creditor or a court __@ex3a* legally releases__ // the debtor as primary obligor
```

What stays on Grizzly's books after April 1? [t1] Watch [ti1] the Discount T-account. It opened the year at $30,000. [t2] April 1 amortized $1,200 on the retired slice [t3] and cleared the other $10,800 belonging to that retired slice. [t4] That leaves [t4a] [t4b] $18,000 on the debit side, which is [t4c] 60% of the opening balance. [rem60] Every piece of [ti2] the remaining 60% stays intact: [k1] $600,000 of Bonds payable, [k2] $18,000 of discount, [k3] and $6,000 of issue costs, [k4] giving a carrying amount of [k4a] $576,000. [k5] When June 30 arrives, Grizzly records [k5a] a regular six-month interest entry on [k5b] that remaining balance, with 5% interest expense and 4% cash paid. [treas] Finish with two derecognition traps. First, [df1] what if Grizzly buys back its bonds and holds the paper [df1c] uncanceled? [df1b] Even as [df1a] treasury bonds, paying the bondholders [ti3] extinguishes the debt, [df1d] so the liability leaves the balance sheet and gain or loss is [df1e] recognized now. [defeas] Contrast [ti4] in-substance defeasance. [df2] Grizzly locks U.S. Treasury securities inside an [df2c] irrevocable trust earmarked to pay the bonds. [df2b] Because bondholders were neither paid nor legally released, [df2d] both the bonds and the trust [df2e] stay on the balance sheet, with no gain or loss. [bs2] Keep [ti5] the two-way rule close: [ex1] a liability leaves the balance sheet [ex1a] only when [ex2] the debtor [ex2a] pays the creditor, [ex3] or gets [ex3a] legally released as primary obligor.

## The whole thing on one screen (recap)

```screen
# Installment notes and partial retirements, in six steps
recap
- @r1 :calculator: Installment split | @r1b Balance × rate = interest; rest cuts __@z1* principal__
- @r2 :calendar-days: Current portion | @r2b Next year's __@z2* principal only__, never interest
- @r3 :scissors: Partial slice | @r3b Remove retired share of __@z3* discount and costs__
- @r4 :clock-3: Between dates | @r4b Accrue and __@z4* amortize first__ up to retirement
- @r5 :scale: Gain or loss | @r5b Carrying value vs. price; __@z5=yellow* no accrued interest__
- @r6 :lock: Extinguished? | @r6b Treasury bonds: yes; trust __@z6=yellow* stays on books__
```

Here are all six steps on one screen. [r1] On an installment note, multiply opening balance by the issuance rate for interest; [r1b] the rest reduces [z1] principal, which climbs every year. [r2] Classify [r2b] only next year's [z2] principal as current, never future interest. [r3] On a partial bond retirement, [r3b] pull out only the retired share of face, [z3] discount, and issue costs. [r4] Between interest dates, [r4b] accrue interest and [z4] amortize up to retirement first. [r5] Measure gain or loss in continuing operations using updated carrying value against bond price, [r5b] keeping [z5] accrued interest out. [r6] Finally, treasury bonds extinguish debt, [r6b] while a defeasance trust [z6] leaves both debt and trust on the books. Keep each split clean, and both problems stay easy.

## Where to go next (outro)

That's installment notes and partial bond retirements. [links] The full Long-Term Liabilities and Bonds Payable chapter is free on cpabear.com, along with practice questions and simulations. [next] In the next video, we follow Two troubled borrowers through asset transfers, modified terms, and the 10% test. [date] See you there.
