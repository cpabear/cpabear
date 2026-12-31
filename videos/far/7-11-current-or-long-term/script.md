---
number: 7.11
title: Current or long-term?
subtitle: Refinancing, covenants, demand notes, and what is due this year
bear: lantern
voice: Rob
spoken: shine
strip: Current portion | Refinancing | Covenants | Demand notes
links: Current Liabilities: the chapter, practice questions, and simulations
---

## One line decides how healthy a balance sheet looks (hook)

```screen
# Current or noncurrent decides __@ti1 working capital__
[left 38]
image debt-covenant-calendar 1:1 w=470
[right]
big Under __@asc ASC 470__, timing // and control decide the line
list plain
- @one Settled within __@one1* one year__ // or operating cycle: __@cur current__
- @two Moving one loan across the line // can __@flip flip the current ratio__
--- @kodiak
# Meet __@ti2 Kodiak Hotels Corp.__, at December 31, Year 2
table Kodiak Hotels Corp.'s five debts | Principal | Due date
- @d1 Term loan | $400,000 | Four yearly installments
- @d2 Bank note | 500,000 | February 20, Year 3
- @d3 Commercial paper | 400,000 | April 1, Year 3
- @d4 Mortgage | 600,000 | Year 7 (covenant broken)
- @d5 Demand note | 300,000 | On demand
- @dtot (total) Total debt principal | ((@dtot+0.3 $2,200,000)) |
small @sm1 Year 2 statements issued __@sm2 March 15, Year 3__; operating cycle under one year
--- @map
# Five debts, and __@ti3 four rules__ to sort them
cards h=230
- @c1 ![bills] __@c1+0.2 Part due__ // this year
- @c2 ![note-swap] __@c2+0.2 Refinanced__ // before issue
- @c3 ![letter] __@c3+0.2 Broken__ // covenant
- @c4 ![call-loan] __@c4+0.2 Due on__ // demand
```

Putting a debt in current or long-term liabilities is not just a label. [asc] Under ASC 470, that line shapes [ti1] working capital and the current ratio. [one] A liability is [cur] current if it will be settled within [one1] one year of the balance sheet date, or the operating cycle if longer. [two] Move one large loan across that line, and a healthy balance sheet can [flip] look short of cash. [kodiak] Meet [ti2] Kodiak Hotels Corp. at December 31, Year 2. [sm1] Its operating cycle is under one year, and it issues Year 2 statements on [sm2] March 15, Year 3. Its five debts total [dtot] $2,200,000: [d1] a $400,000 term loan, [d2] a $500,000 bank note, [d3] $400,000 of commercial paper, [d4] a $600,000 mortgage with a broken covenant, [d5] and a $300,000 demand note. [map] Sorting them takes [ti3] four rules: [c1] current maturities, [c2] refinancing, [c3] covenant waivers, [c4] and demand clauses. [title] In this video, we'll sort all five debts, from [portion] the part due this year, through [refi] refinancing and [agree] credit lines, to [covenant] a broken covenant, [demand] demand notes, and [sheet] the finished balance sheet.

## The part due this year (portion)

```screen
strip 1
# Start with __@ti1 the baseline rule__
[left 38]
image calendar 1:1 w=450
[right]
big @base One year from __@bsd Dec 31, Year 2__
list plain
- @in Principal due in Year 3: // __@in2* Current portion of long-term debt__
- @out Principal due after Year 3: // __@out2 Long-term debt__
--- @term
strip done 1 @t_cur $100,000
# Kodiak Hotels Corp.'s __@ti2 $400,000 term loan__
stack max=400000 __@t_four Four annual principal payments__ of $100,000 each June 30
- @t_nc gray 300000 $300,000 ;; Due Years 4 to 6: __@t_n2 Noncurrent__
- @t_cur green 100000 $100,000 ;; Due Year 3: // __@t_c2* Current__
text @t_int Accrued interest at 8% for six months: __@t_i1 $16,000__
--- @trap1
# Trap 1: keep __@ti3 accrued interest__ separate
[left 38]
image bills 1:1 w=450
[right]
big @tr1 Six months of interest: // __@tr1a $16,000__
list plain
- @tr1b Yes, it is a __@tr1c current liability__
- @tr1d Report it as __@tr1e* Interest payable__, // never inside debt principal
--- @trap2
# Trap 2: __@ti4 level-payment__ installment notes
[left 38]
image loan 1:1 w=450
[right]
big @tr2 Equal yearly checks mix // __@tr2a interest and principal__
list plain
- @tr2b Next year's interest is // __@tr2c=yellow not incurred yet__
- @tr2d Only __@tr2e* next year's principal__ // belongs in current debt
```

Start with [ti1] the baseline rule. [base] Look ahead one year from [bsd] December 31, Year 2. [in] Principal due in Year 3 is the [in2] current portion of long-term debt. [out] Everything due later stays in [out2] long-term debt. [term] Apply that to [ti2] Kodiak's $400,000 term loan, repaid in [t_four] four annual $100,000 installments each June 30. [t_nc] The $300,000 due in Years 4 through 6 is [t_n2] noncurrent. [t_cur] The $100,000 due June 30, Year 3 is [t_c2] current. [t_int] The loan also carries six months of accrued interest at 8%, or [t_i1] $16,000. [trap1] Watch Trap 1: keep [ti3] accrued interest separate. [tr1] That [tr1a] $16,000 [tr1b] is indeed a [tr1c] current liability, [tr1d] but it lands on [tr1e] Interest payable, never lumped into the current portion of debt. [trap2] Watch Trap 2 on [ti4] level-payment installment notes. [tr2] Equal checks blend [tr2a] interest and principal. [tr2b] Because next year's interest is [tr2c] not incurred yet, [tr2d] only [tr2e] next year's principal is current.

## Refinancing a short-term note (refi)

```screen
strip 2
# Short-term debt can __@ti1 move to noncurrent__
[left 38]
image note-swap 1:1 w=450
[right]
big @need Both tests must be met
list plain
- @int1 __@int1a* Intent__ to refinance // on a long-term basis
- @ab1 __@ab1a* Ability__ shown before // the __@issd statements are issued__
--- @dates
# Kodiak Hotels Corp. __@ti2 issues five-year bonds__ in time
timeline 0..7.5 pad=0
- @t0 year gray 0..1.5 Year 2
- @t1 year green 1.5..7.5 Year 3
- @t0 1.5 w=320 __@t0a Dec 31__ ;; $500,000 note on books
- @t1 3.7 ^ w=360 __@t1a Feb 10__ ;; Issues $380,000 bonds
- @t2 5.0 w=340 __@t2a Feb 20__ ;; Pays $500,000 note
- @t3 6.6 ^ w=340 __@t3a Mar 15__ ;; Statements issued
--- @cap
# The exclusion stops at __@ti3 what was refinanced__
stack max=500000 $500,000 bank note at December 31, Year 2
- @c_nc gray 380000 $380,000 ;; Refinanced with bonds: __@c_n2* Noncurrent__
- @c_cu green 120000 $120,000 ;; Paid from cash: // __@c_c2* Current__
text @c_why Only the __@c_w1 bond proceeds__ replace the note long-term
--- @order1
# Order matters: __@ti4 borrow first__, then pay
stack max=500000 Borrow $380,000 first, then pay the note on Feb 20
- @o1 gray 380000 $380,000 ;; Refinanced: __@o1a Noncurrent__
- @o1 green 120000 $120,000 ;; Cash paid: __@o1b Current__
--- @order2
# Flip the order, and __@ti5 all $500,000 stays current__
stack max=500000 Pay __@o2a $500,000 from cash__ on Feb 20, then borrow on __@o2_feb Feb 25__
- @o2 green 500000 $500,000 ;; __@o2b=yellow* All current__: cash settled the note
text @o2c Borrowing later only rebuilds cash; it does not refinance the old note
```

Debt 2 is a $500,000 bank note due February 20, Year 3. [ti1] Short-term debt moves to noncurrent only if [need] both tests hold: [int1] management has the [int1a] intent to refinance long-term, [ab1] and proves the [ab1a] ability before [issd] the statements are issued. [dates] Follow the dates. [t0] At [t0a] December 31, Year 2, Kodiak owes the $500,000 note. [t1] On [t1a] February 10, it [ti2] issues $380,000 of five-year bonds. [t2] On [t2a] February 20, it pairs those proceeds with $120,000 of cash to pay the note. [t3] On [t3a] March 15, it issues its statements. [cap] Ability is proved, [ti3] but only up to the amount refinanced. [c_nc] The $380,000 covered by bonds is [c_n2] noncurrent. [c_cu] The $120,000 paid from cash stays [c_c2] current. [c_why] Only the [c_w1] bond proceeds move across the line. [order1] Watch why the order matters: [ti4] borrow first, then pay, [o1] and $380,000 is [o1a] noncurrent while $120,000 is [o1b] current. [order2] Flip those two dates, and [ti5] the answer flips. [o2] Pay the full [o2a] $500,000 from cash on February 20, then borrow on [o2_feb] February 25 to rebuild cash? All $500,000 stays [o2b] current, [o2c] because current assets already settled the note.

## Refinancing with a credit agreement (agree)

```screen
strip 2
# No bonds yet? Use __@ti1 a financing agreement__
[left 38]
image contract 1:1 w=450
[right]
big @cp $400,000 commercial paper // due __@cpd April 1, Year 3__
list plain
- @ag1 Signed __@ag1a Feb 15, Year 3__: // a __@ag1b three-year credit line__
- @ag2 Zero borrowed yet, // but it can __@ag2a still prove ability__
--- @conds
# Three rules for __@ti2 a qualifying agreement__
cards h=220
- @k1 ![calendar] __@k1a* Over one year__ ;; Noncancelable except for // __@k1b objective breaches__
- @k2 ![height-bar] __@k2a* No breach__ ;; No unwaived violation // through issue date
- @k3 ![banker] __@k3a* Capable lender__ ;; Financially able // to fund the loan
--- @base
# A moving borrowing base uses __@ti3 the minimum__
table Borrowing base: 80% of receivables | Receivables | __@r_lim 80% limit__
- @r1 At December 31, Year 2 | $450,000 | $360,000
- @r2 __@r_min Expected low__, Apr 1 to Dec 31, Year 3 | ((@r2a $350,000)) | ((@r2b $280,000))
- @r3 Expected high, Apr 1 to Dec 31, Year 3 | $500,000 | $400,000
--- @base_eq
strip done 2 @b_nc $660,000
# Only __@ti4 the $280,000 floor__ leaves current debt
stack max=400000 $400,000 commercial paper at December 31, Year 2
- @b_nc gray 280000 $280,000 ;; Minimum available: __@b_n2* Noncurrent__
- @b_cu green 120000 $120,000 ;; Above floor: // __@b_cu1* Current__
text @b_est No reasonable estimate? Then __@b_e2=yellow all $400,000__ stays current
--- @fail1
# Deal-breaker 1: __@ti5 a line that expires too soon__
[left 38]
image calendar 1:1 w=440
[right]
big @f1 A 10-month financing line // expires __@f1c=yellow within one year__
list plain
- @f1d Fails the one-year rule
- @f1e All $400,000 stays __@f1f=yellow* current__
--- @fail2
# Deal-breaker 2: __@ti6 subjective cancellation__
[left 38]
image worried 1:1 w=440
[right]
big @f2 Lender can cancel on // __@f2c=yellow* its own judgment__
list plain
- @f2b For example, a vague // "material adverse change"
- @f2d Fails the ability test: // all $400,000 stays __@f2e current__
```

What if no new debt is issued yet? [ti1] A financing agreement can prove ability too. [cp] Debt 3 is $400,000 of commercial paper due [cpd] April 1, Year 3. [ag1] On [ag1a] February 15, Kodiak signs [ag1b] a three-year credit line. [ag2] With zero drawn yet, it can [ag2a] still move the paper out of current, if it passes three tests. [conds] Here are [ti2] the three rules. [k1] First, the agreement runs [k1a] over one year from the balance sheet date, and the lender can cancel only for [k1b] objectively measurable breaches. [k2] Second, [k2a] no unwaived violation exists at year-end or before issue. [k3] Third, the lender is [k3a] financially capable of funding it. [base] Kodiak's line lets it borrow up to 80% of receivables. [r1] Receivables are $450,000 at year-end, [r2] and from April 1 to December 31, Year 3 they should move between [r2a] $350,000 [r3] and $500,000. [ti3] When [r_lim] credit fluctuates, use the [r_min] minimum expected between maturity and year-end: 80% of $350,000, or [r2b] $280,000. [base_eq] So [ti4] only the $280,000 floor leaves current debt. [b_nc] $280,000 is [b_n2] noncurrent, [b_cu] and $120,000 stays [b_cu1] current. [b_est] Without a reasonable estimate, [b_e2] all $400,000 stays current. [fail1] Watch two deal-breakers. [f1] First, [ti5] a 10-month line expires [f1c] within one year. [f1d] That fails the one-year rule, [f1e] leaving all $400,000 [f1f] current. [fail2] Second, [ti6] a subjective cancel clause [f2] lets the lender walk away on [f2c] its own judgment, [f2b] such as a vague adverse change. [f2d] That disqualifies the line, keeping all $400,000 [f2e] current.

## When a covenant breaks (covenant)

```screen
strip 3
# A broken covenant makes __@ti1 the whole loan callable__
[left 38]
image debt-covenant-calendar 1:1 w=460
[right]
big @m1 $600,000 mortgage // due in Year 7
list plain
- @m2 At December 31, Year 2, Kodiak Hotels Corp. // breaks its __@m2a current ratio covenant__
- @m3 Callable at year-end: // all $600,000 moves to __@m3a=yellow* current__
--- @exc
# Two exceptions can __@ti2 save long-term treatment__
cards h=230
- @e1 ![letter] __@e1a* Lender waiver__ ;; Obtained before issue, // lasting __@e1b over one year__
- @e2 ![hourglass] __@e2a* Grace period__ ;; In the contract, with // __@e2b probable cure__
text @e3 Neither exception met? All $600,000 stays __@e3a=yellow current__
--- @w_short
# A waiver ending __@ti3 within one year__ fails
timeline 0..16 pad=0
- @w0 year gray 0..1.5 Year 2
- @w1 year gray 1.5..12.5 Year 3
- @w_yr year green 12.5..16 Year 4
- @w0 1.5 w=280 __@w0a Dec 31__ ;; Balance sheet
- @w1 3.5 ^ w=280 __@w1a Mar 15__ ;; Issue date
- @w_bad 9.0 w=340 __@w_b1=yellow Oct 1, Year 3__ ;; Only 9 months: current
- @w_yr 12.5 ^ w=280 __@w_y1 Dec 31, Year 3__ ;; One-year mark
--- @w_long
strip done 3 @w_ok Noncurrent
# Kodiak Hotels Corp.'s waiver reaches __@ti4 past one year__
timeline 0..16 pad=0
- @w0 year gray 0..1.5 Year 2
- @w1 year gray 1.5..12.5 Year 3
- @w_ok year green 12.5..16 Year 4
- @w0 1.5 w=280 Dec 31 ;; Balance sheet
- @w1 3.5 ^ w=280 Mar 15 ;; Issue date
- @w_yr 12.5 ^ w=280 Dec 31, Year 3 ;; One-year mark
- @w_ok 15.0 w=340 __@w_o1* Mar 31, Year 4__ ;; 15 months: noncurrent
--- @sub12
# What if the loan tests covenants __@ti5 every quarter__?
[left 38]
image letter 1:1 w=440
[right]
big @q_h One waiver is __@q_h1=yellow not enough__ // on its own
list plain
- @q1 With Year 3 quarterly checks, // it must be __@q1a* probable__ // Kodiak Hotels Corp. will pass
- @q2 Another probable unwaived breach // keeps the loan __@q2a=yellow current__
--- @post
# What if the breach happens __@ti6 after year-end__?
[left 38]
image notes 1:1 w=440
[right]
big @p_h Compliant Dec 31, Year 2 // Breached __@p_d Feb 5, Year 3__
list plain
- @p1 A __@p1a* nonrecognized subsequent event__
- @p2 Mortgage stays __@p2a noncurrent__ // on the Year 2 balance sheet
- @p3 __@p3a Disclose__ the breach in the notes
```

Now look the other way. [m1] Debt 4 is a $600,000 mortgage due in Year 7. [m2] At December 31, Year 2, Kodiak breaks its [m2a] current ratio covenant. [m3] Even with every payment on time, a breach that makes the debt callable [ti1] moves all $600,000 to [m3a] current liabilities. [exc] Only [ti2] two exceptions keep it noncurrent. [e1] First, a [e1a] lender waiver signed before the issue date waiving the right to call for [e1b] more than one year from December 31, Year 2. [e2] Second, a contractual [e2a] grace period where curing the breach is [e2b] probable. [e3] Without either, the mortgage stays [e3a] current. [w_short] Check the waiver's end date. [w0] The clock begins on [w0a] December 31, Year 2, [w1] and the waiver must arrive before [w1a] March 15. [w_bad] A waiver ending [w_b1] October 1, Year 3 covers just nine months, [ti3] inside one year, so the loan stays current. [w_yr] It must pass [w_y1] December 31, Year 3. [w_long] Kodiak's waiver runs through [w_ok] [w_o1] March 31, Year 4, fifteen months out, [ti4] safely past one year. [sub12] Check one trap if the loan tests covenants [ti5] every quarter in Year 3. [q_h] That year-end waiver is [q_h1] not enough alone. [q1] It must also be [q1a] probable that Kodiak passes those quarterly tests, or the waiver covers them too. [q2] Otherwise the mortgage stays [q2a] current. Kodiak expects to pass, so it stays noncurrent. [post] What if Kodiak broke the covenant [ti6] after year-end, on [p_d] February 5, Year 3? [p_h] It was compliant on December 31. [p1] That is a [p1a] nonrecognized subsequent event: [p2] the loan stays [p2a] noncurrent, [p3] and Kodiak [p3a] discloses the breach in the notes.

## Demand notes and acceleration clauses (demand)

```screen
strip 4
# A demand note is __@ti1 always current__
[left 38]
image call-loan 1:1 w=450
[right]
big @dm1 $300,000 note with // a __@dm1a due-on-demand__ clause
list plain
- @dm2 Lender says it does not // expect to call it next year
- @dm3 Still __@dm3a=yellow* current__: borrower cannot // stop a call tomorrow
--- @sac
# A __@ti2 subjective acceleration clause__ is different
[left 38]
image loan 1:1 w=440
[right]
big @sc1 Long-term note lets lender call // for a __@sc1a "material adverse change"__
list plain
- @sc2 No objective covenant // has been broken
- @sc3 Classification follows // the __@sc3a* likelihood__ of a call
--- @like
strip done 4 @lk3 $300,000
# Three likelihood levels for __@ti3 acceleration__
table Likelihood lender calls the loan | Balance sheet | Notes
- @lk1 Remote | __@lk1a Noncurrent__ | No disclosure required
- @lk2 Reasonably possible | __@lk2a Noncurrent__ | __@lk2b Disclose__ the clause
- @lk3 Probable | __@lk3a=yellow* Current__ | Disclose terms and impact
--- @comp
# Do not mix up __@ti4 these two clauses__
buckets
- @cp1 __@cp1a Due-on-demand note__
  - @cp1b Lender can call __@cp1c for any reason__
  - @cp1d __@cp1e=yellow* Always current__, even if // a call seems unlikely
- @cp2 __@cp2a Subjective acceleration__
  - @cp2b Needs a __@cp2c material adverse change__
  - @cp2d Stays __@cp2e noncurrent__ unless // calling is probable
```

Now check Debt 5. [dm1] Kodiak owes a $300,000 note with a [dm1a] due-on-demand clause. [dm2] The banker says the bank does not expect to call it next year. [dm3] Still, a demand note is [ti1] always [dm3a] current, because the borrower has no right to defer payment past twelve months. [sac] Contrast that with [ti2] a subjective acceleration clause. [sc1] Many long-term notes let the lender call the debt for a [sc1a] material adverse change. [sc2] No objective ratio failed. [sc3] Here, GAAP looks at the [sc3a] likelihood of a call. [like] There are [ti3] three levels. [lk1] Remote stays [lk1a] noncurrent with no note required. [lk2] Reasonably possible stays [lk2a] noncurrent, and Kodiak must [lk2b] disclose the clause. [lk3] Probable moves the debt to [lk3a] current liabilities. [comp] Keep [ti4] both clauses clear. [cp1] A [cp1a] demand note lets the lender call [cp1b] [cp1c] for any reason, [cp1d] so it is [cp1e] always current. [cp2] A [cp2a] subjective acceleration clause [cp2b] requires an [cp2c] adverse change, [cp2d] so the loan stays [cp2e] noncurrent unless a call is probable.

## Kodiak Hotels Corp.'s finished balance sheet (sheet)

```screen
strip off
# First, __@ti1 current liabilities__ on December 31, Year 2
statement Kodiak Hotels Corp. ;; Current debt and interest | Amount
- @s2 Interest payable (term loan) | $16,000
- @s3 Current portion of term loan | 100,000
- @s4 Bank note (not refinanced) | 120,000
- @s5 Commercial paper (above floor) | 120,000
- @s6 Demand note | 300,000
- @s7 (total) __@s7a=arrow Current debt and interest__ | ((@s7b $656,000))
--- @nc_bs
# Next, __@ti2 noncurrent debt__ on December 31, Year 2
statement Kodiak Hotels Corp. ;; Long-term liabilities | Amount
- @n1 Term loan (net of current portion) | $300,000
- @n2 Bank note (refinanced with bonds) | 380,000
- @n3 Commercial paper (credit line floor) | 280,000
- @n4 Mortgage (waived past one year) | 600,000
- @n5 (total) __@n5a=arrow Total long-term debt__ | ((@n5b $1,560,000))
--- @ratio
# What one short waiver does to __@ti3 the current ratio__
columns h=350 max=1500 $
- (legend) gray Total current liabilities, in thousands
- (legend) green Current assets, in thousands
- @ra1 15-month waiver (ratio 1.25) | ((@ra1b=black 800)) | 1000
- @ra2 9-month waiver (ratio 0.71) | ((@ra2b 1400)) | 1000
text @ra3 Three months too short adds __@ra3a $600,000__ and flips ratio to __@ra3b=yellow* 0.71__
--- @why
# Why exam questions love __@ti4 classification__
[left 38]
image ledger 1:1 w=440
[right]
big @wh1 Total debt is __@wh1a $2,200,000__ // either way
list plain
- @wh2 Moving the mortgage changes // __@wh2a nothing__ about total debt
- @wh3 Yet working capital swings // from __@wh3a +$200,000__ to __@wh3b=yellow -$400,000__
- @wh4 That alone can break // __@wh4a another loan's covenant__
```

Now put all five debts on Kodiak's balance sheet. [s2] In [ti1] current liabilities, $16,000 of interest payable sits on its own line. [s3] Add $100,000 for the term loan, [s4] $120,000 of unrefinanced bank note, [s5] $120,000 of commercial paper above the floor, [s6] and the $300,000 demand note. [s7] That is $640,000 of current debt, or [s7a] [s7b] $656,000 with interest. [nc_bs] In [ti2] noncurrent debt, [n1] $300,000 of the term loan, [n2] $380,000 of refinanced bank note, [n3] $280,000 of commercial paper, [n4] and the $600,000 waived mortgage [n5] total [n5a] [n5b] $1,560,000. [ratio] Now see [ti3] why one date matters. With $1,000,000 of current assets and $144,000 of accounts payable, [ra1] the 15-month waiver keeps current liabilities at [ra1b] $800,000, a 1.25 current ratio. [ra2] Cut that waiver to nine months, and current liabilities jump to [ra2b] $1,400,000. [ra3] That adds [ra3a] $600,000 and drops the ratio to [ra3b] 0.71. [why] That is why [ti4] classification matters so much. [wh1] Total debt is [wh1a] $2,200,000 either way. [wh2] Moving one mortgage changes [wh2a] nothing in total liabilities, [wh3] yet swings working capital from [wh3a] positive $200,000 to [wh3b] negative $400,000, [wh4] which can trip [wh4a] another loan's covenant.

## The whole thing on one screen (recap)

```screen
# Current or long-term, in six rules
recap
- @r1 :calendar-clock: Current portion | @r1b Principal due in __@z1* 12 months__
- @r2 :arrow-left-right: Refinancing | @r2b Intent and __@z2* ability before issue__
- @r3 :file-check-2: Credit line | @r3b Over 1 year; floor is __@z3* minimum expected__
- @r4 :shield-alert: Broken covenant | @r4b Callable is __@z4=yellow* current__, unless waived past 1 yr
- @r5 :bell-ring: Demand note | @r5b __@z5=yellow* Always current__; subjective call if probable
- @r6 :calendar-x-2: After year-end | @r6b Stays __@z6* noncurrent__ with a note
```

Here are all six rules on one screen. [r1] Report principal due in the next [z1] twelve months as current, [r1b] and keep accrued interest on Interest payable. [r2] Short-term debt moves to noncurrent only with intent and [z2] ability before the issue date, [r2b] capped at the amount refinanced, never if cash paid it first. [r3] A qualifying credit line runs over one year with no breach, [r3b] and a moving limit uses the [z3] minimum expected. [r4] A broken covenant making debt callable is [z4] current, [r4b] unless a waiver passes one year with probable Year 3 compliance, or a cure is probable. [r5] A demand note is [z5] always current, [r5b] while subjective acceleration moves only if a call is probable. [r6] And a breach after year-end stays [z6] noncurrent [r6b] with a note. Track the dates and who holds the right to call cash, and every debt lands right.

## Where to go next (outro)

That's current versus long-term debt classification. [links] The full Current Liabilities chapter is free on cpabear.com, along with practice questions and simulations. [next] In the next video, we open Long-Term Liabilities with Present value for FAR, in one lesson. [date] See you there.
