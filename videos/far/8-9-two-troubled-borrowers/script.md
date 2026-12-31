---
number: 8.9
title: Two troubled borrowers
subtitle: New terms, an asset handed over, and the 10% test
bear: hub
voice: Rob
spoken: shine
strip: Is it a TDR? | Asset transfer | New terms | The 10% test
links: Long-Term Liabilities and Bonds Payable: the chapter, practice questions, and simulations
---

## When a debt changes, two questions decide it (hook)

```screen
# Renegotiated debt follows __@ti1 two questions__
[left 42]
image troubled-debt-handshake 4:3 w=500
[right]
big Under __@asc ASC 470__, ask // in strict order
list plain
- @h1 Is it a __@h1a* troubled debt restructuring__ // (__@tdr TDR__)?
- @h2 If not, is it a __@h2a modification__ // or an __@h2b extinguishment__?
--- @pair
# Meet __@ti2 two troubled borrowers__
cards h=240
- @p1 ![empty-lot] __@p1a Polar Textiles Co.__ ;; Owes $660,000; // settles with __@p1b* land__
- @p2 ![pen-change] __@p2a Kodiak Foods Corp.__ ;; Owes $880,000; // gets __@p2b* new terms__
--- @map
# Two questions, asked in __@ti3 this order__
fork
- @m1 Is the debtor in trouble, and did // the lender grant a concession? | @m1y Yes > __@m1a* TDR__
- @m2 Do present value cash flows // change by __@m2a 10% or more__? | @m2y Yes > __@m2b* Extinguishment__
- @m3 (end) __@m3a* Modification__
```

When a borrower and lender rewrite a loan, [asc] ASC 470 settles the accounting with [ti1] two questions asked in strict order. [h1] First, is the deal a [h1a] troubled debt restructuring, or [tdr] {TDR|T D R}? [h2] If not, is it a [h2a] modification or an [h2b] extinguishment? [pair] Today we work through [ti2] two troubled borrowers side by side. [p1] [p1a] Polar Textiles Co. owes $660,000 and settles by handing over [p1b] land. [p2] [p2a] Kodiak Foods Corp. owes $880,000 and keeps its loan under [p2b] new terms. Then we turn Kodiak healthy to run the 10% test with fees. [map] Always follow [ti3] this exact fork. [m1] Trouble plus a concession [m1y] goes straight to [m1a] {TDR|T D R}. [m2] Otherwise, a [m2a] 10% present value shift [m2y] is an [m2b] extinguishment, [m3] and anything smaller is a [m3a] modification. [title] In this video, we'll test [qualify] what counts as a {TDR|T D R}, work [asset] Polar's asset transfer and combination deal, run [terms] Kodiak's modified terms, and finish with [tenpct] the 10% test and its fee rules.

## What makes a change a TDR (qualify)

```screen
strip 1
# Element 1 of a TDR: __@ti1 financial difficulty__
[left 38]
image worried 1:1 w=440
[right]
big @q1 The borrower is __@q1a* truly in trouble__
list plain
- @q1b Current or probable __@q1b1 default__ // or bankruptcy
- @q1c Going-concern doubt, or // __@q1d no credit at market rates__
--- @conc
# Element 2 of a TDR: __@ti2 a lender concession__
[left 38]
image banker 1:1 w=440
[right]
big @q2 The lender __@q2a* gives something up__
list plain
- @q2b New effective borrowing rate is // __@q2c lower than the old rate__
- @q2d Granted only because // of the borrower's trouble
--- @check
strip done 1 @ck3 Both met
# Test three deals for __@ti3 TDR status__
table Deal between borrower and lender | Trouble? | Concession? | Result
- @ck1 Healthy firm gets lower market rate | No | Yes | __@ck1a Not a TDR__
- @ck2 Defaulting firm extends at higher rate | Yes | No | __@ck2a=yellow Not a TDR__
- @ck3 Defaulting firm gets rate cut below old | Yes | Yes | __@ck3a* TDR__
--- @who
# These TDR rules are for __@ti4 the debtor__
[left 38]
image ledger 1:1 w=440
[right]
big @wh1 Creditors follow __@wh1a different rules__
list plain
- @wh2 No separate creditor TDR model // exists under __@cecl CECL__
- @wh3 Creditors use general loan // modification rules and __@wh3a* CECL__
```

Start with Question 1: a {TDR|T D R} requires both elements. [q1] First is [ti1] financial difficulty: the borrower is [q1a] truly in trouble. [q1b] Signs include a current or probable [q1b1] default or bankruptcy, [q1c] going-concern doubt, or [q1d] an inability to borrow elsewhere at market rates. [conc] Second is [ti2] a lender concession: [q2] the lender [q2a] gives something up. [q2b] The debtor's new effective borrowing rate is [q2c] lower than the old effective rate, [q2d] and the lender grants it only because of that trouble. [check] Run [ti3] three deals through the test. [ck1] A healthy company gets its rate lowered to market? No trouble, so [ck1a] not a {TDR|T D R}. [ck2] A defaulting borrower extends its maturity at a higher rate? No concession, so [ck2a] not a {TDR|T D R}. [ck3] A defaulting borrower gets its effective rate cut below the old rate? Both elements hold, so it is a [ck3a] {TDR|T D R}. [who] One scope reminder: [ti4] these {TDR|T D R} rules belong to the debtor. [wh1] Creditors follow [wh1a] different rules. [wh2] GAAP removed separate creditor {TDR|T D R} accounting under [cecl] CECL, [wh3] so lenders apply general modification rules and measure losses under [wh3a] CECL.

## Borrower 1: handing over an asset (asset)

```screen
strip 2
# Polar Textiles Co. settles debt with __@ti1 land__
[left 38]
image empty-lot 1:1 w=440
[right]
big @as1 Debt carrying amount: // __@as1a $660,000__
list plain
- @as2 Note payable: $600,000 // Accrued interest: __@as2a* $60,000__
- @as3 Bank accepts land worth __@as3a $450,000__ // (book value: __@as3b $320,000__)
--- @gains
# An asset transfer creates __@ti2 two separate gains__
stack max=660000 Debt carrying amount settled: $660,000
- @g1 gray 320000 $320,000 ;; Land book value
- @g2 dark 130000 $130,000 ;; __@g2a* Land gain__ // ($450k - $320k)
- @g3 green 210000 $210,000 ;; __@g3a* TDR gain__ // (__@g3b $660k - $450k__)
text @g4 Never lump the two: __@g4a accrued interest__ stays in carrying amount
--- @as_j
# Record __@ti3 both gains__ on Polar Textiles Co.'s books
journal December 31, Year 2
- @aj1 Dr __@aj1a Notes payable__ | 600,000
- @aj2 Dr __@aj2a Interest payable__ | 60,000
- @aj3 Cr __@aj3a Land__ | 320,000
- @aj4 Cr __@aj4a Gain on disposition of land__ | 130,000
- @aj5 Cr __@aj5a Gain on restructuring__ | 210,000
--- @as_is
# Both gains land in __@ti4 continuing operations__
statement Polar Textiles Co. ;; Income statement excerpt, Year 2 | Amount
- @is1 Other gains and losses: |
- @is2 > Gain on disposition of land | $130,000
- @is3 > __@is3a* Gain on restructuring__ | 210,000
- @is4 (total) Total pretax income impact | ((@is4a $340,000))
--- @eq_tr
# What if Polar Textiles Co. issued __@ti5 shares instead__?
[left 38]
image shares 1:1 w=440
[right]
big @eq1 Shares worth __@eq1a $450,000__ // settle the $660,000 debt
list plain
- @eq2 Credit Common stock for par // and __@eq2a* APIC__ for the excess
- @eq3 Still a __@eq3a $210,000 TDR gain__, // with __@eq3b no asset gain__
--- @comb1
# Combination TDR: Step 1 transfers __@ti6 a smaller lot__
[left 38]
image land-deal 1:1 w=440
[right]
big @cb1 Lot fair value $200,000 // (book value $140,000)
list plain
- @cb2 Recognize __@cb2a $60,000 land gain__ // and cut debt by fair value
- @cb3 Remaining debt: $660,000 - $200,000 // = __@cb3a* $460,000__ (__@cb3b=yellow $0 TDR gain__ yet)
--- @comb1_j
# Step 1 entry: __@ti7 clear the land__ and cut the debt
journal December 31, Year 2
- @c1a Dr __@c1a1 Notes payable__ | 140,000
- @c1b Dr __@c1b1 Interest payable__ | 60,000
- @c1c Cr __@c1c1 Land__ | 140,000
- @c1d Cr __@c1d1 Gain on disposition of land__ | 60,000
text @c1e Carrying amount drops by the lot's fair value to __@c1e1* $460,000__
--- @comb2_calc
# Step 2 compares __@ti8 $460,000 against $418,000__
stack max=460000 Remaining debt after Step 1: $460,000
- @c2a gray 418000 $418,000 ;; New note undiscounted cash // ($380k + 2 × $19k)
- @c2b green 42000 $42,000 ;; __@c2b1* TDR gain__
eq @c2e $380,000 + (2 × $19,000) = ((@c2e1 **$418,000**)) undiscounted cash
--- @comb2
strip done 2 @cj3 $42,000
# Step 2 entry: __@ti9 book the $42,000 TDR gain__
journal December 31, Year 2
- @cj1 Dr __@cj1a Remaining debt carrying amount__ | 460,000
- @cj2 Cr __@cj2a Restructured note payable__ | 418,000
- @cj3 Cr __@cj3a Gain on restructuring__ | 42,000
text @cj4 Combine both steps into one entry in practice; __@cj4a every number matches__
```

Now work Borrower 1. [as1] Polar Textiles Co. is in trouble and owes [as1a] $660,000: [as2] a $600,000 note plus [as2a] $60,000 of accrued interest. [as3] Its bank accepts [ti1] land worth [as3a] $450,000, carried at [as3b] $320,000, in full settlement. [gains] Handing over an asset creates [ti2] two separate gains. [g1] Start from the land's $320,000 book value. [g2] First, remeasure the land to fair value for a [g2a] $130,000 gain on disposition. [g3] Second, compare the debt carrying amount against [g3b] fair value for a [g3a] $210,000 {TDR|T D R} gain. [g4] Always keep [g4a] accrued interest inside the carrying amount. [as_j] Post [ti3] the entry: [aj1] debit [aj1a] Notes payable, [aj2] debit [aj2a] Interest payable, [aj3] credit [aj3a] Land at book value, [aj4] credit [aj4a] Gain on disposition of land, [aj5] and credit [aj5a] Gain on restructuring. [as_is] Both lines report separately inside [ti4] continuing operations: [is1] [is2] $130,000 from the land [is3] and [is3a] $210,000 from restructuring, [is4] lifting pretax income by [is4a] $340,000. [eq_tr] What if Polar issued [ti5] stock instead of land? [eq1] Shares worth [eq1a] $450,000 go on the books at fair value: [eq2] par to Common stock, excess to [eq2a] APIC. [eq3] Polar still books a [eq3a] $210,000 {TDR|T D R} gain, with [eq3b] no asset gain. [comb1] Now try a combination {TDR|T D R}, where the bank takes an asset and rewrites the rest. [cb1] Polar hands over [ti6] a smaller lot worth $200,000 with a $140,000 book value. [cb2] Step 1 books a [cb2a] $60,000 land gain and cuts debt by fair value, [cb3] leaving [cb3a] $460,000 with [cb3b] zero {TDR|T D R} gain yet. [comb1_j] Look at [ti7] Step 1's entry: [c1a] debit [c1a1] Notes payable and [c1b] [c1b1] Interest payable for $200,000 total, [c1c] credit [c1c1] Land, [c1d] and credit [c1d1] Gain on disposition of land. [c1e] That brings the remaining debt cleanly down to [c1e1] $460,000. [comb2_calc] Step 2 compares [ti8] that $460,000 against the new note. [c2e] Payments of $380,000 plus two years at 5% total [c2e1] $418,000 undiscounted, [c2a] well below the remaining balance, [c2b] leaving a $42,000 [c2b1] {TDR|T D R} gain. [comb2] Post [ti9] Step 2: [cj1] remove [cj1a] the $460,000 balance, [cj2] book [cj2a] Restructured note payable at $418,000, [cj3] and credit [cj3a] Gain on restructuring. [cj4] Combine both steps in practice, and [cj4a] every number matches.

## Borrower 2: modifying terms in trouble (terms)

```screen
strip 3
# Kodiak Foods Corp. gets __@ti1 new terms__ in a TDR
[left 38]
image pen-change 1:1 w=440
[right]
big @tm1 Debt carrying amount: // __@tm1a $880,000__
list plain
- @tm2 $800,000 note + __@tm2a $80,000 interest__
- @tm3 Bank cuts principal to $650,000 // at __@tm3a 4%__ ($26,000/yr) for 3 years
- @tm4 Market rate is 10%: __@tm4a=yellow* ignored__ in TDR
--- @undisc
# The TDR test uses __@ti2 undiscounted cash flows__
stack max=880000 Debt on Kodiak Foods Corp.'s books: $880,000
- @un1 gray 728000 $728,000 ;; Total future cash // ($650k + $78k)
- @un3 green 152000 $152,000 ;; __@un3a* TDR gain__
eq @un4 $650,000 + (3 × $26,000) = ((@un4a **$728,000**)) total future cash
--- @tm_j
strip done 3 @tj4 $152,000
# Record the __@ti3 $152,000 restructuring gain__
journal December 31, Year 2
- @tj1 Dr __@tj1a Notes payable__ | 800,000
- @tj2 Dr __@tj2a Interest payable__ | 80,000
- @tj3 Cr __@tj3a Restructured note payable__ | 728,000
- @tj4 Cr __@tj4a Gain on restructuring__ | 152,000
--- @zero
# After a TDR gain, __@ti4 interest expense is zero__
journal December 31, Year 3 (Year 1 payment)
- @zr1 Dr __@zr1a Restructured note payable__ | 26,000
- @zr2 Cr __@zr2a Cash__ | 26,000
text @zr3 All future interest is already inside the $728,000 note
--- @zero_tbl
# Watch the balance drop with __@ti5 $0 interest expense__
table Restructured note rollforward | Payment | __@zt_i Interest exp.__ | End balance
- @zt0 Dec 31, Year 2 | | | $728,000
- @zt1 Year 3 | $26,000 | __@zt1a=yellow $0__ | 702,000
- @zt2 Year 4 | 26,000 | 0 | 676,000
- @zt3 Year 5 (final) | 676,000 | 0 | 0
--- @nogain
# Change one fact: __@ti6 payments exceed carrying amount__
stack max=920400 New terms: $780,000 at 6% ($46,800/yr) for 3 years
- @ng1 gray 880000 $880,000 ;; Carrying amount stays
- @ng2 green 40400 $40,400 ;; __@ng2a Future interest__
text @ng3 Total cash ($920,400) > $880,000: __@ng3a=yellow* no gain__; new rate is __@ng3b 1.59%__
--- @nogain_yr
# With no gain, __@ti7 the new rate__ runs forward
[left 38]
image ledger 1:1 w=440
[right]
big @ny1 Carrying amount stays // at __@ny1a $880,000__
list plain
- @ny2 Year 3 interest expense: // $880,000 × 1.59% = __@ny2a $13,992__
- @ny3 Rest of the $46,800 check // cuts __@ny3a principal__ prospectively
```

Now work Borrower 2. [tm1] Kodiak Foods Corp. is in trouble and owes [tm1a] $880,000: [tm2] an $800,000 note plus [tm2a] $80,000 of accrued interest. [tm3] The bank forgives the interest, cuts principal to $650,000, and lowers the rate to [tm3a] 4% for three years, giving [ti1] new terms. [tm4] The 10% market rate is [tm4a] ignored in a {TDR|T D R}. [undisc] Why? Because [ti2] a {TDR|T D R} compares carrying amount against total undiscounted future cash flows. [un4] Add $650,000 of principal plus three $26,000 payments for [un4a] $728,000. [un1] That $728,000 total leaves $152,000 that Kodiak will never pay, [un3] which is a [un3a] {TDR|T D R} gain. [tm_j] Post [ti3] the entry: [tj1] debit [tj1a] Notes payable, [tj2] debit [tj2a] Interest payable, [tj3] credit [tj3a] Restructured note payable for $728,000, [tj4] and credit [tj4a] Gain on restructuring for $152,000. [zero] Here is a classic exam trap: [ti4] after a {TDR|T D R} gain, [zr3] all future interest sits inside the liability. [zr1] Each annual check debits [zr1a] Restructured note payable [zr2] and credits [zr2a] Cash. [zero_tbl] Watch the rollforward: [zt0] starting at $728,000, [zt1] Year 3 pays $26,000 with [ti5] [zt_i] [zt1a] zero interest expense, [zt2] Year 4 drops the note to $676,000, [zt3] and Year 5 pays it off cleanly. [nogain] Now change one fact: suppose the bank only cuts principal to $780,000 at 6% for three years. [ti6] Undiscounted cash totals $920,400, above $880,000, [ng3] so Kodiak books [ng3a] no gain. [ng1] The note stays at $880,000, [ng2] and the $40,400 excess becomes [ng2a] future interest at a [ng3b] 1.59% effective rate. [nogain_yr] In Year 3, [ti7] that new rate runs prospectively: [ny1] on the [ny1a] $880,000 balance, [ny2] interest expense is [ny2a] $13,992, [ny3] and the rest of the check reduces [ny3a] principal.

## When the borrower is healthy: the 10% test (tenpct)

```screen
strip 4
# Healthy borrower? Skip TDR and run __@ti1 the 10% test__
[left 42]
image contract-modification-fork 4:3 w=500
[right]
big @ht1 Healthy Kodiak Foods Corp. // owes __@ht1a $1,000,000__ at 10%
list plain
- @ht2 Issued at par; __@ht2a 5 years__ left
- @ht3 Bank lowers rate to __@ht3a 7%__ // ($70,000/yr)
- @ht4 Discount both sets of cash // at the __@ht4a* original 10% rate__
--- @pv_calc
# Without fees, the change __@ti2 clears 10%__
table Present value at original 10% (5 years) | PV factor | Present value
- @pv1 New coupons: $70,000 / year | 3.790787 | $265,355
- @pv2 New principal: $1,000,000 | 0.620921 | 620,921
- @pv3 (total) New cash flows PV | | ((@pv3a $886,276))
eq @pv4 ($1,000,000 - $886,276) ÷ $1,000,000 | @pv5 = ((@pv5a **11.4%**)) __@pv5b* Extinguishment__
--- @fee_lender
# Add a $20,000 fee __@ti3 paid to the lender__
[left 38]
image banker 1:1 w=440
[right]
big @fw1 Lender fees are __@fw1c* included__ // in the 10% test
list plain
- @fw1b New PV rises: // $886,276 + $20,000 = __@fw1n $906,276__
- @fw1d Gap drops to __@fw1e* 9.4%__: // flips to __@fw1f Modification__
--- @fee_third
# Instead, pay $20,000 to __@ti4 an outside lawyer__
[left 38]
image lawyer 1:1 w=440
[right]
big @fw2 Third-party fees are __@fw2c=yellow* excluded__ // from the 10% test
list plain
- @fw2b New PV stays at $886,276
- @fw2d Gap stays __@fw2e* 11.4%__: // remains __@fw2f Extinguishment__
--- @ext_fv
# In extinguishment, book new debt at __@ti5 fair value__
table New 7% note at 8% market rate (5 years) | PV factor | Fair value
- @fv1 New coupons: $70,000 / year | 3.992710 | $279,490
- @fv2 New principal: $1,000,000 | 0.680583 | 680,583
- @fv3 (total) New note fair value | | ((@fv3a $960,073))
text @fv4 Carrying amount ($1,000,000) - FV ($960,073) = __@fv4a* $39,927 gain__
--- @ext_j
# Extinguishment entry: __@ti6 old debt out, new debt in__
journal January 1, Year 3
- @ej1 Dr __@ej1a Old notes payable__ | 1,000,000
- @ej2 Dr __@ej2a Discount on new note__ | 39,927
- @ej3 Cr __@ej3a New notes payable__ | 1,000,000
- @ej4 Cr __@ej4a Gain on extinguishment__ | 39,927
--- @ext_fee
# Capitalize the __@ti7 $20,000 legal fee__ on new debt
journal January 1, Year 3 (third-party fee)
- @ef1 Dr __@ef1a* Debt issue costs__ | 20,000
- @ef2 Cr __@ef2a Cash__ | 20,000
text @ef3 Net carrying amount drops to __@ef3a $940,073__ ($960,073 - $20,000)
--- @mod_rule
# Under modification, __@ti8 carrying amount stays__
[left 38]
image loan 1:1 w=440
[right]
big @md1 With the $20,000 lender fee // (9.4% shift)
list plain
- @md2 Old $1,000,000 balance continues; // __@md2a* no gain or loss__
- @md3 Lender fee and old issue costs // __@md3a amortize__ via new rate
- @md4 Outside legal fees are // __@md4a=yellow* expensed as incurred__
--- @old_costs
# What about __@ti9 pre-existing issue costs__?
buckets
- @oc1 __@oc1a* In extinguishment__
  - @oc1b Old loan is gone, so old costs // are __@oc1c written off__ in gain or loss
- @oc2 __@oc2a* In modification__
  - @oc2b Old loan stays, so old costs // stay on books and __@oc2c keep amortizing__
--- @fees_tbl
strip done 4 @ft3 Opposite rules
# Fee rules are __@ti10 exact opposites__
table Cost item | __@ft_e Extinguishment (10%+)__ | __@ft_m Modification (< 10%)__
- @ft1 Lender fees | In gain or loss now | Deferred and amortized
- @ft2 Third-party costs | Capitalized as issue costs | __@ft2a=yellow* Expensed as incurred__
- @ft3 Pre-existing issue costs | __@ft3a Written off__ in gain or loss | __@ft3b Kept and amortized__
```

Now make Kodiak healthy. No trouble means no {TDR|T D R}; [ti1] run the 10% test instead. [ht1] Healthy Kodiak owes [ht1a] $1,000,000 at 10%, [ht2] issued at par with [ht2a] five years left. [ht3] The bank cuts the coupon to [ht3a] 7%. [ht4] Always discount both old and new cash flows at the [ht4a] original 10% effective rate. [pv_calc] Old cash flows equal $1,000,000 at 10%. [pv1] At 10%, five coupons are worth $265,355, [pv2] and the principal is worth $620,921, [pv3] totaling [pv3a] $886,276. [pv4] That drop is [pv5] [pv5a] 11.4%, [ti2] clearing 10%, which triggers [pv5b] extinguishment. [fee_lender] Now add a $20,000 fee [ti3] paid to the lender. [fw1] Lender fees are [fw1c] included in the 10% test, [fw1b] lifting new cash flows to [fw1n] $906,276. [fw1d] The shift shrinks to [fw1e] 9.4%, flipping the deal into a [fw1f] modification. [fee_third] Instead, pay that $20,000 to [ti4] an outside lawyer. [fw2] Third-party costs are [fw2c] excluded from the test, [fw2b] keeping the present value at $886,276. [fw2d] The shift stays [fw2e] 11.4%, still an [fw2f] extinguishment. [ext_fv] Under extinguishment, record the new note at [ti5] fair value using today's 8% market rate. [fv1] Five coupons plus [fv2] principal [fv3] give a fair value of [fv3a] $960,073. [fv4] Removing $1,000,000 for $960,073 produces a [fv4a] $39,927 gain. [ext_j] Post [ti6] the exchange entry: [ej1] debit [ej1a] Old notes payable, [ej2] debit [ej2a] Discount on new note for $39,927, [ej3] credit [ej3a] New notes payable, [ej4] and credit [ej4a] Gain on extinguishment. [ext_fee] Then [ti7] capitalize the $20,000 legal fee: [ef1] debit [ef1a] Debt issue costs [ef2] and credit [ef2a] Cash, [ef3] lowering net carrying amount to [ef3a] $940,073. [mod_rule] By contrast, under [ti8] modification with the lender fee, [md1] the change stays under 10%. [md2] The old balance continues with [md2a] no gain or loss. [md3] The lender fee and any old issue costs [md3a] amortize prospectively, [md4] while outside legal fees are [md4a] expensed immediately. [old_costs] Check [ti9] pre-existing unamortized debt issue costs too, because candidates mix them up often. [oc1] [oc1a] In an extinguishment, the old loan leaves the balance sheet, [oc1b] so any unamortized costs on it are [oc1c] written off inside the gain or loss. [oc2] [oc2a] In a modification, the old loan stays alive, [oc2b] so those old costs stay on the books and [oc2c] keep amortizing over the new term. [fees_tbl] Lock in [ti10] the opposite fee rules: [ft1] lender fees hit gain or loss in [ft_e] extinguishment, yet amortize in [ft_m] modification; [ft2] third-party costs capitalize in extinguishment, yet are [ft2a] expensed in modification; [ft3] and pre-existing issue costs are [ft3a] written off in extinguishment, yet [ft3b] kept and amortized in modification.

## The whole thing on one screen (recap)

```screen
strip off
# Troubled debt and the 10% test, in six rules
recap
- @r1 :life-buoy: Is it a TDR? | @r1b Needs __@z1* both__ trouble and concession (CECL for lenders)
- @r2 :landmark: Asset transfer | @r2b __@z2* Two gains__: asset to FV, then debt vs. FV
- @r3 :layers: Combination TDR | @r3b Cut debt by asset FV first; test __@z3* remaining__ debt
- @r4 :calculator: Modified TDR | @r4b __@z4* Undiscounted cash__ vs. carrying value
- @r5 :git-branch: 10% test | @r5b __@z5* Original rate__; lender fees in, lawyer fees out
- @r6 :receipt: Fees and costs | @r6b Extinguishment vs. modification: __@z6* opposite__ __@z6b rules__
```

Here are all six rules on one screen. [r1] A {TDR|T D R} requires [z1] both financial difficulty [r1b] and a concession, while creditors follow CECL. [r2] Settling with an asset creates [z2] two separate gains: [r2b] book value to fair value, then carrying amount over fair value. [r3] In a combination deal, [r3b] deduct asset fair value first, then test the [z3] remaining balance. [r4] For modified terms in a {TDR|T D R}, [r4b] compare [z4] undiscounted cash with carrying amount; a gain leaves zero future interest expense. [r5] For healthy borrowers, discount at the [z5] original rate, [r5b] including lender fees and excluding third-party fees. [r6] And extinguishment and modification apply [r6b] exact [z6] opposite [z6b] rules to lender fees, third-party costs, and old issue costs. Ask both questions in order.

## Where to go next (outro)

That's troubled debt restructuring and the 10% test. [links] The full Long-Term Liabilities and Bonds Payable chapter is free on cpabear.com, along with practice questions and simulations. [next] Next, we move into Stockholders' Equity with Issuing stock: cash, property, services, and subscriptions. [date] See you there.
