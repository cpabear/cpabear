---
number: 8.3
title: Test a review // that a manager does
subtitle: What a signature proves, and what it doesn't
bear: knitting
voice: Boyd
spoken: shine
links: Tests of Controls: the chapter, practice questions, and simulations
---

## Twelve signed reports (hook)

```screen
# A manager's review __@ti1 is a control__
[left 38]
image signs-report 1:1 w=470
[right]
big @rd Grizzly Inc., every month
list numbers
- @rd2 The controller __@rd2+0.4 reads a report__ of expenses
- @cm Compares it __@cm+0.4 with the budget__
- @sg __@sg+0.3 Signs it__
--- @all
# All 12 reports __@ti2 are signed__
svg h=360
<many picture="report" count="12" across="6" x="60" y="0" size="150" step="200" green="12" data-at="all" />
text @sow So does the review __@sow+0.4 work__?
--- @pca
# A signature proves __@ti3=yellow* very little__
big @pca PCAOB staff, 2013
text @qu "Verifying that a review was signed off provides // __@qu2=line little or no evidence by itself__ // about the control's effectiveness."
small @pca PCAOB: Public Company Accounting Oversight Board. Staff Audit Practice Alert No. 11, October 2013
```

This video is about testing a review, because [ti1] a manager's review is a control, too. [rd] Take Grizzly Inc. Every month, [rd2] its controller reads a report of the expenses, [cm] compares it with the budget, [sg] and signs it. [all] We're the auditors, so we ask for all 12 reports, and [ti2] every one of them is signed. [sow] So does the review work? [pca] In 2013, the staff of the PCAOB, which oversees the audits of public companies, wrote about [ti3] exactly that. [qu] To see that a review was signed, they said, gives you [qu2] "little or no evidence by itself." It shows you that somebody signed. [title] In this video, we find out what's behind a signature. [ask] What does it leave open? [detail limit] Could this review catch a big mistake? [bank] What went wrong at JPMorgan? [data] What if the report is wrong? [follow] What happened to each gap? [fail] And what if the review fails?

## What a signature leaves open (ask)

```screen
# There are __@ti1 two things to test__
cards h=270
- @ds ![plan] The design ;; __@ds+1.6* Could it catch__ // a material mistake?
- @op ![calendar] The operation ;; __@op+0.8* Did it work__ that way, // all year?
--- @aic
# The AICPA's rules __@ti5 ask how it was done__
[left 38]
image review-talk 1:1 w=460
[right]
list numbers
- @a1 How __@a1+0.3 was it done__?
- @a2 Was it done __@a2+0.3 the same way__, all year?
- @a3 __@a3+0.2 By whom__?
text @a4 A signature helps with __@a4+0.6=yellow* the last one__
small @aic AICPA: American Institute of CPAs
--- @six
# A signature leaves __@ti2 six questions__ open
list numbers
- @q1 What is compared? ;; __@q1+1.0 Expenses, with a budget__
- @q2 In how much detail? ;; A total, or each account
- @q3 How big a gap gets a question? ;; __@q3+0.5 The limit__
- @q4 Where do the numbers come from? ;; __@q4+0.5 A report__
- @q5 Who does it? ;; __@q5+0.4 The controller__
- @q6 What happened to each gap? ;; This one is __@q7* the operation__
--- @bud
# First, is __@ti3 the budget__ any good?
[left 38]
image budget-eraser 1:1 w=470
[right]
list
- (v@bv) @bv Set before the year, // from things that __@bv+1.4 we can check__
- (x@bx) @bx Changed every month // __@bx+0.7=yellow to match the books__
text @bx2 They always agree, __@bx2+1.0=yellow* even when the books are wrong__
--- @who
# And who is __@ti4 the reviewer__?
cards h=230
- @kn ![magnifier] The knowledge ;; To __@kn+0.4 see a mistake__
- @au ![stamp] The authority ;; To __@au+0.4* get it fixed__
- @of ![hourglass] Often enough ;; To catch it __@of+1.2* in time__
```

A test of a review has [ti1] two parts. [ds] The first is the design. If the controller does everything as planned, could the review catch a material mistake? [op] The second is the operation. Did it work that way, all year? [aic] Grizzly is a private company, and for its audit, the AICPA's rules [ti5] want evidence of three things. [a1] How was the control done? [a2] Was it done the same way all year? [a3] And by whom? [a4] A signature only helps with the last one. [six] So behind the design and the operation, there are [ti2] six smaller questions. [q1] What does the controller compare? [q2] In how much detail? [q3] How big does a gap have to be before it gets a question? [q4] Where do the numbers come from? [q5] Who does the review? [q6] And what happened to each gap? Most of those are about the design. [q7] The last one is about the operation. [bud] Start with [ti3] the budget. [bv] It's useful if it was set before the year, from things that we can check. [bx] But if somebody changes it every month to match the books, then [bx2] the two will always agree, even when the books are wrong. [who] Then ask about [ti4] the person. [kn] They need the knowledge to see a mistake, [au] and the authority to get it fixed. [of] And they need to look often enough to catch a mistake in time, before it gets too big.

## How much detail (detail)

```screen
# In total, March __@ti1 looks fine__
columns h=400 $ lines=1
- @b1 gray The budget | ((@b1+0.6=black 2000000))
- @r1 green The books | ((@r1+0.6 2010000))
text @g1 Only __@g1+0.5 $10,000__ apart
--- @acc
# By account, there are __@ti2=yellow two big gaps__
table March | Budget | Books | Gap
- @wg Wages | $1,200,000 | $1,080,000 | ((@wg+1.0 -$120,000))
- @fr Freight | 400,000 | 400,000 | 0
- @fr Rent | 300,000 | 300,000 | 0
- @rp Repairs | 100,000 | 230,000 | ((@rp+1.0 +130,000))
- (total) @tt Total | $2,000,000 | $2,010,000 | __@tt+0.6=yellow* +$10,000__
--- @two
# Both of them __@ti3 are mistakes__
cards h=290
- @mc ![packing-machine] Repairs, $130,000 over ;; A new machine __@mc+1.6=yellow is not a repair__
- @py ![pay-stubs] Wages, $120,000 under ;; One warehouse's pay __@py+1.6=yellow was left out__
text @prc More detail makes a review __@prc+0.8* more precise__: it finds __@prc2 smaller mistakes__
```

The second question is about detail. Here's March, [ti1] in total. [b1] The budget was $2,000,000, [r1] and the books say $2,010,000. [g1] That's $10,000 apart, so nobody would ask about it. [acc] Now look at [ti2] each account. [wg] Wages are $120,000 under the budget. [fr] Freight and rent are right on it. [rp] And repairs are $130,000 over. [tt] In the total, those two almost cancel out. [two] And both of them [ti3] are mistakes. [mc] The repairs include a new packing machine, and that's equipment. [py] And one warehouse's pay was left out of the wages. [prc] So a review of each account is more precise than a review of the total. That means [prc2] it can find smaller mistakes.

## How big a gap (limit)

```screen
# How big is __@ti1 too big__?
stack max=400000 Materiality for this audit
- @mt gray 400000 $400,000
stack max=400000 The controller asks about any gap over
- @lm green 50000 __@lm+1.0 $50,000__
text @ok2 One big mistake __@ok2+0.5 would get a question__
--- @sm
# But small mistakes __@ti2=yellow add up__
chart h=460 x=0..12 y=0..600000:200000 $ xt="1 January, 6 June, 12 December" right=300
- @mat hline gray 400000 ;; Materiality
- @adx line green 0,0 12,540000 at=5.2,60000 ;; Freight, too high
- @tot! ring 12,540000
- @tot! note 9.4,560000 ;; $540,000
text @mo Each month is $45,000 too high, so __@mo2=yellow* no month is over $50,000__
--- @ytd
# So look at __@ti3 the year so far__, too
table Freight, over the budget | This month | Year to date
- @ja January | $45,000 | $45,000
- @fe February | 45,000 | ((@fe+1.2 90,000))
text @fe2 Over $50,000, so __@fe2+0.3* it gets a question__ in February
--- @oth
# What else makes a review __@ti4 precise__?
list numbers
- @p1 Its purpose ;; To __@p1+1.0* find mistakes__, // not only to explain the numbers
- @p2 Its timing ;; Done __@p2+0.6* every month__, // not now and then
- @p3 The amounts ;; __@p3+0.6* Easy to predict__, such as rent
- @p4 The link to the risk ;; It looks __@p4b* right at // what could be wrong__
text @p5 Sales by region: they can't show __@p5b=yellow a sale that nobody recorded__
```

Next, how big does a gap have to be? [mt] For this audit, materiality is $400,000. [lm] The controller asks about any gap over $50,000. [ok2] So [ti1] one big mistake would get a question. [sm] But what about [ti2] a small one that comes back every month? [mo] Suppose, this time, that freight is $45,000 too high in January, and in every month after that. [mo2] No month is over $50,000, so nobody asks. [adx] But by December, it has grown to [tot] $540,000. [mat] That's more than materiality, and it never got a question. [ytd] Grizzly's report has an answer for that. It also shows [ti3] the year to date. [ja] In January, the gap is $45,000. [fe] In February, the year so far is $90,000 over, [fe2] so it gets a question. So when you judge a limit, think about mistakes that repeat. [oth] What else makes a review [ti4] precise? [p1] Its purpose: is it there to find mistakes, or only to explain why the numbers moved? [p2] Its timing: a review that's done every month beats one that's done now and then. [p3] The amounts: rent is easy to predict, so a mistake in it stands out. Repairs are harder. [p4] And the link to the risk: does it look [p4b] right at what could be wrong? [p5] A review of sales by region won't show you [p5b] a sale that nobody recorded.

## A price check at JPMorgan (bank)

```screen
# One bank __@ti1 checked its traders' prices__
logo jpmorgan-chase
[left 38]
image price-checker 1:1 w=470
[right]
big @jp 2012, in London
list plain
- @tr Traders put prices // on their own investments
- @ck Another unit compared them // __@ck+1.0 with outside prices__
- @fx Too far apart? It __@fx+0.8 corrected them__
small @jp SEC: Securities and Exchange Commission. // Release No. 34-70458, September 2013
--- @one
# At the end of March, __@ti2=yellow one person__ did it
logo jpmorgan-chase
svg h=430
<many name="tag" count="132" across="22" x="380" y="20" size="34" step="54" data-at="one" />
<g data-at="ti2"><icon name="user" x="130" y="120" size="120" /><text x="130" y="280" text-anchor="middle">1 person</text></g>
<text x="380" y="400" hl="cnt">132 prices to check</text>
--- @far
# In some cases, the limits were __@ti6=yellow twice as wide__
logo jpmorgan-chase
svg h=400
<path d="M790 60V340" stroke="var(--green)" stroke-width="5" /><text x="790" y="390" text-anchor="middle">The outside price</text>
<g data-at="nar"><rect x="640" y="70" width="300" height="80" fill="var(--tint)" /><rect x="640" y="70" width="4" height="80" fill="var(--green)" /><rect x="936" y="70" width="4" height="80" fill="var(--green)" /><text x="0" y="122">The right limits</text></g>
<g data-at="wid"><rect x="490" y="220" width="600" height="80" fill="var(--tint)" /><rect x="490" y="220" width="4" height="80" fill="var(--green)" /><rect x="1086" y="220" width="4" height="80" fill="var(--green)" /><text x="0" y="272">Some limits used</text></g>
<g data-at="nar2"><circle cx="1015" cy="110" r="13" fill="var(--text)" /><text x="1130" y="122">Outside: correct it</text></g>
<g data-at="wid2"><circle cx="1015" cy="260" r="13" fill="var(--text)" /><text x="1130" y="272" hl="wid2+0.4=yellow">Inside: let it go</text></g>
small @far The dot is a trader's price
--- @fnd
# The check found __@ti3 $17 million__
logo jpmorgan-chase
columns h=300 $ lines=2
- (legend) gray In millions of dollars
- @c17 green What the check // took off | ((@c17+0.4 17))
- @c307 gray What the right limits // would have taken off | ((@c308=black 307))
text @dff It missed __@dff2=yellow* $290 million__
small @c307 The $307 million is from the bank's own internal auditors
--- @cst
# The SEC called the unit __@ti4=yellow "understaffed"__
logo jpmorgan-chase
[left 38]
image bank 1:1 w=450
[right]
list plain
- @sup "__@sup2=line understaffed, insufficiently supervised__"
- @adm The bank __@adm+0.4 admitted the facts__ of the check
- @rst It __@rst+0.4 restated the quarter__
- @pen It paid the SEC ((@pen+0.6 $200 million))
text @plan Done every month, and it // __@miss=yellow* missed almost everything__
small @sup SEC, Release No. 34-70458, September 2013
```

What can a weak limit let through? [jp] In 2012, traders at JPMorgan in London [tr] put prices on their own investments, and those prices went into the bank's books. [ck] So [ti1] another unit compared them with outside prices. [fx] If one was too far off, the unit corrected it. [one] At the end of March, there were [cnt] 132 of them to check, and [ti2] one person did it. [far] How far off was too far? [nar] The bank had a policy for that. [nar2] Outside the limits, you correct the price. [wid] But in some cases, the limits were set [ti6] twice as wide. [wid2] So more of the prices got through. [fnd] In the end, the check took [ti3] [c17] $17 million off the value. [c307] The bank's own internal auditors worked out what the right limits would have done: [c308] $307 million. [dff] So the check missed [dff2] $290 million. [cst] The SEC said that the unit was [sup] [ti4] "understaffed," and [sup2] "insufficiently supervised." [adm] JPMorgan admitted the facts of that check, [rst] and restated the quarter. [pen] It paid the SEC $200 million. So the check was done, [plan] at the end of every month. And it still [miss] missed almost everything that it was there to catch.

## What is not on the report (data)

```screen
# The controller sees __@ti1 only what is on the report__
[left 42]
image missing-warehouse 1:1 w=520
[right]
big @nw August
list plain
- @nw2 Grizzly Inc. opens __@nw2+0.4 a new warehouse__
- @nob __@nob+0.3=yellow* Nobody adds it__ to the report
--- @cmpr
# The report says __@ti2 one thing__, and the ledger another
stack max=2150000 August's expenses, on the report
- @rpt gray 2000000 $2,000,000 ;; Right on budget
stack max=2150000 August's expenses, in the ledger
- @led gray 2000000 $2,000,000
- @mis green 150000 ((@mis+0.6 $150,000)) ;; __@mis2=yellow* Never reviewed__
--- @tst
# So we __@ti3 test the report__, too
[left 38]
image report 1:1 w=440
[right]
big @w1 The report itself
list
- (v@w1b) @w1b Agree its total __@w1b+0.4 to the ledger__
- (v@w1c) @w1c Agree some amounts __@w1c+0.6 to their source__
- (v@w1d) @w1d Check its __@w1d+0.4 dates and filters__
--- @w2
# Or we test __@ti4 the controls behind it__
[left 38]
image servers 1:1 w=440
[right]
big @w2 The system that makes the report
list plain
- @w2b Who can __@w2b+0.4 change the program__?
- @w2c The review depends on this, // so the AICPA calls these __@w2c2* indirect controls__
```

Back to Grizzly, and the fourth question. [ti1] The controller can only see what's on the report. [nw] Say that in August, [nw2] Grizzly opens a new warehouse, [nob] and nobody adds it. [cmpr] [rpt] The report shows [ti2] $2,000,000, right on budget, so there's nothing to ask about, and the controller signs. [led] But the ledger, which is the company's main set of books, has more. [mis] It has $150,000 from the new warehouse. [mis2] That was never reviewed, and nothing on the report says so. [tst] That's why we [ti3] test the report, too. There are two ways. [w1] We can test the report itself. [w1b] Agree its total to the ledger, [w1c] and some of its amounts to their source, [w1d] and check the dates and the filters. [w2] Or we can test [ti4] the controls over the system that makes it, [w2b] such as who can change the program. [w2c] The review depends on those, so the AICPA's rules call them [w2c2] indirect controls.

## Follow each gap to its end (follow)

```screen
# We pick 3 months, and __@ti1 do the review again__
blocks 12 ;; January | December
- @pk gray 2
- @pm green 1
- @pk gray 2
- @pj green 1
- @pk gray 3
- @po green 1
- @pk gray 2
text __@pm2 March__, __@pj2 June__, and __@po2 October__
list
- (v@qt) @qt Months __@qt+0.5 with big gaps__: // a quiet month shows us little
- (v@rf) @rf Our own list of gaps, from the same report: // __@rf2* reperformance__
--- @cmp2
# Is our list __@ti5 the same as theirs__?
table Gaps over $50,000 | Our list | The controller's
- @l1 March | 2 | 2
- @l1+0.6 June | 1 | 1
- @l1+1.2 October | 1 | 1
- (total) @l2 In all | 4 | __@l2+0.6 4__
text @l3 If theirs were shorter, the review __@l3+1.6=yellow missed something__
--- @tab
# Then we __@ti2 follow each gap__
table tight The gap | The controller | What we saw
- @m1 March: repairs, +$130,000 | Found the machine | @m1b __@m1b+0.4 The invoice, and the fix__
- @m2 March: wages, -$120,000 | Found the missing pay | @m2b __@m2b+0.3 The fix__
- @jn June: freight, +$60,000 | Read the new prices | @jn2 __@jn2+0.4 No mistake__
- @oc October: freight, +$80,000 | @tm Wrote __@tm+0.3=yellow "timing"__ | @tmq __@tmq=yellow* Nothing__
--- @wt
# __@ti3=yellow "Timing"__ of what?
[left 42]
image double-bill 1:1 w=520
[right]
list plain
- @dk The controller says it was fine, // but __@dk+1.4=yellow has nothing to show us__
- @bl One carrier's bill, for $80,000, // was __@bl+1.6 recorded twice__
- @sw The controller __@sw+0.4=yellow saw the gap__, // and __@sw2=yellow signed anyway__
text @inq Asking __@inq2=yellow* is not enough__ by itself
--- @mt2
# What if the review is __@ti4 a meeting__?
[left 38]
image board 1:1 w=470
[right]
list
- (x@mn) @mn The minutes may say // __@mn+0.6=yellow only that they met__
- (v@si) @si Better: __@si+0.3* sit in__ on one
small @sp PCAOB staff, Spotlight: Bank Financial Reporting Audits, September 2024
```

That was the design. Did the review work that way, all year? To find out, we pick [pk] three months: [pm] [pm2] March, [pj] [pj2] June, [po] [po2] and October. And we [ti1] do the review again. [qt] We choose months with big gaps, because a quiet month shows us little. [rf] We take the same report, and make our own list of gaps. [rf2] That's called reperformance. [cmp2] Next, is it [ti5] the same as the controller's? [l1] We have two gaps in March, one in June, and one in October. [l2] That's four, and the controller has the same four. [l3] If the controller's list were shorter than ours, the review would have missed something. [tab] Then we [ti2] follow each gap to its end. [m1] In March, the controller found the machine and moved it to equipment. [m1b] We see the invoice, and the correction. [m2] The missing pay [m2b] was fixed, too. [jn] In June, freight was $60,000 over, because the carrier's prices went up. [jn2] We see the new price list, so there's no mistake. A gap can have a good reason. [oc] In October, freight was $80,000 over. [tm] The controller wrote one word: "timing." [tmq] And that's all. [wt] [ti3] Timing of what? [dk] The controller says that it was fine, but can't show us why. [bl] So we look at the bills, and one of them, for $80,000, was recorded twice. [sw] The controller saw that gap, [sw2] and signed anyway. [inq] That's why asking the controller [inq2] isn't enough by itself. [mt2] And if a review is [ti4] a meeting? [mn] The minutes may say only that people met, and not what they asked. [sp] In 2024, the PCAOB's staff saw that problem in audits of banks. [si] Some auditors did better: they sat in on the meetings.

## When a review fails (fail)

```screen
# October is __@ti1* a deviation__
svg h=330
<trail y="150" stops="f1 230, f2 790, f3 1350" />
<g data-at="f1"><icon name="circle-question-mark" x="230" y="44" size="52" /><text x="230" y="226" text-anchor="middle" hl="f1+0.4">Why did it happen?</text></g>
<g data-at="f2"><icon name="shield" x="790" y="44" size="52" /><text x="790" y="226" text-anchor="middle">Can we still</text><text x="790" y="274" text-anchor="middle" hl="f2+0.6">rely on the review?</text></g>
<g data-at="f3"><icon name="triangle-alert" x="1350" y="44" size="52" /><text x="1350" y="226" text-anchor="middle">Is it a</text><text x="1350" y="274" text-anchor="middle" hl="f3+0.6">control deficiency?</text></g>
text @fxb Correcting the $80,000 fixes __@fxb+0.8 the books__, and __@fxb2=yellow not the review__
--- @use
# So how much __@ti3 do we test ourselves__?
cards h=250
- @u1 ![checklist] The review works ;; __@u1+1.0 Fewer tests__ // of the expenses
- @u2 ![magnifier] It does not ;; __@u2+0.6=yellow* More tests__ // of the expenses
--- @rev
# No mistakes? That __@ti2=yellow proves nothing__ about it
[left 38]
image careless 1:1 w=470
[right]
list
- (x@nm) @nm We tested freight, and it was right, // __@nm+1.4=yellow so the review works__
- (v@mb) @mb Maybe there was // __@mb+0.4* nothing to catch__
```

So the review failed in October. An auditor calls that [ti1] a deviation. [fxb] Grizzly corrects the $80,000, but that fixes the books. [fxb2] It doesn't fix the review. [f1] We find out why it happened. [f2] We decide if we can still rely on the review. [f3] And we ask if it's a control deficiency, and how serious it is. [use] Why does that matter? Because it decides [ti3] how much we test ourselves. [u1] If the review works, we can do less work on the expenses. [u2] If it doesn't, we do more. [rev] What about the other way around? [nm] Say that we test the freight ourselves, and we find no mistakes. Does that show that the review works? No, that [ti2] proves nothing about it. [mb] Maybe there was nothing to catch.

## Recap (recap)

```screen
# Test __@ti1 what is behind__ the signature
recap
- @r1 :pen-line: The signature | Somebody signed, and __@r1b* not much more__
- @r2 :list-tree: The detail | In a total, mistakes can __@r2b* cancel out__
- @r3 :ruler: The limit | Below materiality, and __@r3b* small ones add up__
- @r4 :file-search: The report | __@r4b* Complete__, and right
- @r5 :route: Each gap | Followed __@r5b* to its end__
- @r6 :triangle-alert: A failure | Fixing the books __@r6b* does not fix the control__
```

So when you test a review, test [ti1] what's behind the signature. [r1] By itself, it shows that somebody signed, and [r1b] not much more. [r2] Look at the detail, because in a total, mistakes can [r2b] cancel out. [r3] Compare the limit with materiality, and remember that [r3b] small mistakes add up. [r4] Make sure that the report is [r4b] complete, and that its numbers are right. [r5] Then take the big gaps, and follow each one [r5b] to its end. [r6] And if the review failed, fixing the books [r6b] doesn't fix the control.

## Send-off (outro)

[links] The next time a client hands you a signed report, you'll know what to ask. [next] Next time, we'll check a year of rent from 400 apartments, and we'll know what the number should be before we look. [date] You'll want a calculator for that one.
