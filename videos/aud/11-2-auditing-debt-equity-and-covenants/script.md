---
number: 11.2
title: Debt and equity: // read the contract, // then test the covenant
subtitle: One line in a loan agreement can change the balance sheet
bear: books
voice: Brendon
spoken: shine
links: Auditing Debt and Equity: the chapter, practice questions, and simulations
---

## What one line can do (hook)

```screen
# One line can __@ti1* change the balance sheet__
[left 38]
image reads-loan 1:1 w=500
[right]
big Auditing debt
list plain
- @what It starts with __@wh2* the loan agreement__
- @owe What the company owes, __@ow2 and when__
--- @tup
# One year later, __@ti2=yellow almost all of it__ was current
logo tupperware
[left 34]
image food-tubs 1:1 w=400
[right]
columns h=380 $ stacked max=790
- (legend) green Current debt, in millions
- (legend) gray Noncurrent
- @c21 End of 2021: // __@c21t $712 in all__ | ((@c21b=black 9)) | 703
- @c22 End of 2022: // __@c22t $713 in all__ | ((@c22b 710)) | 3
small @tup Tupperware Brands, Form 10-K for 2022, // filed October 13, 2023
--- @lim
# The limit was __@ti3 about to get tighter__
logo tupperware
chart h=520 x=0..3 y=3..6:1 xt="0.5 End of 2022, 1.5 Next quarter, 2.5 After that"
- @lim (hl@li2) line gray 0,5.25 1,5.25 1,4.25 2,4.25 2,3.75 3,3.75 at=1.55,5.55 to=0.95 ;; The limit: 5.25 times its earnings
- @in (ring@in2) dot green 0.5,4.73 at=0.1,4.4 ;; 4.73
- @nxt hline dark 4.73 dash
- @nx2! note 1.5,3.9 ;; 4.25
--- @quote
# So the bank debt __@ti4 became current__
logo tupperware
[left 34]
image food-tubs 1:1 w=400
[right]
big "...__@q1=line classified as a current obligation__ // __@q2=line as of December 31, 2022__..."
small @quote Tupperware Brands, Form 10-K for 2022, // filed October 13, 2023
--- @usual
# That is __@ti5=yellow not the usual case__
table At year-end | {tupperware} | On the exam
- @us0 The limit was | __@us1 Not broken yet__ | __@us2* Already broken__
- @us3 The debt is current because | It __@us4 expected // to break it__ | The lender __@us5* can // demand it now__
```

To audit a company's debt, you start with [what] [wh2] the loan agreement, because it decides [owe] what the company owes, [ow2] and when. And [ti1] one line in it can change the balance sheet. Look at [tup] Tupperware, which sells plastic food containers. [c21] At the end of 2021, it owed [c21t] $712 million, and only [c21b] $9 million of that was current. [c22] A year later, it owed [c22t] about the same, but now [c22b] $710 million was current. That's [ti2] almost all of it. Why? [lim] Its contract had [li2] a limit. Its debt could be up to 5.25 times its earnings. [in] At the end of 2022, its debt was [in2] 4.73 times, so it was still inside. [nxt] But the limit was [ti3] about to get tighter. In the next quarter, it went down to [nx2] 4.25, and the company expected that it wouldn't make it. [quote] So its bank debt [ti4] became current. Its report says that it was, quote, [q1] "classified as a current obligation [q2] as of December 31, 2022." [usual] That [ti5] isn't the usual case. [us0] Tupperware hadn't [us1] broken the limit yet. [us3] It only [us4] expected to. On the exam, the company has usually [us2] broken it by year-end. So the debt is current because the lender [us5] can ask for its money now. [title] In this video, we'll [contract] read a furniture maker's loan agreement, [interest banks] find a loan that nobody told us about, and see [ratio moves] what it does to the big one. Then we'll see [waiver refi] what can keep a loan noncurrent, and [equity] how you audit equity.

## Read every line (contract)

```screen
# Only a few loans, but __@ti0* big ones__
[left 38]
image bamboo-chairs 1:1 w=500
[right]
table @pan Panda Industries | It owes
- @pn1 Bank loan | $2,400,000
- @pn2 Equipment loan | $800,000
text @pn3 Each one has __@pn4* an agreement__ to read
--- @agr
# __@ti1 Every line__ is something to test
svg h=580
<rect x="0" y="0" width="860" height="562" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<text x="40" y="70" font-weight="500">Panda Industries: loan agreement</text><path class="gr" d="M40 104H820" />
<g data-at="k1"><text x="40" y="178">Borrowed</text><text x="820" y="178" text-anchor="end">$2,400,000</text></g>
<g data-at="k2"><text x="40" y="262">Interest</text><text x="820" y="262" text-anchor="end">5% a year</text></g>
<g data-at="k3"><text x="40" y="346">Due in full</text><text x="820" y="346" text-anchor="end">June 30, Year 5</text></g>
<g data-at="k4"><text x="40" y="430">Secured by</text><text x="820" y="430" text-anchor="end">The warehouse</text></g>
<g data-at="k5"><text x="40" y="514">Current ratio</text><text x="820" y="514" text-anchor="end" hl="k6*">At least 1.5 to 1</text></g>
<text x="960" y="70" font-weight="500">What the auditor does</text>
<text data-at="d1" x="960" y="178" hl="d1b">Confirm it with the bank</text>
<text data-at="d2" x="960" y="262" hl="d2b">Work out the expense</text>
<text data-at="d3" x="960" y="346" hl="d3b">Current, or noncurrent?</text>
<text data-at="d4" x="960" y="430" hl="d4b">Look for it in the notes</text>
<text data-at="d5" x="960" y="514" hl="d5b*">Test the covenant</text>
--- @who
# Did somebody __@ti2 approve the loan__?
[left 38]
image board 1:1 w=500
[right]
big @who The board's minutes
list plain
- @w1 New loans
- @w2 Loans that were __@w2b replaced__
- @w3 Loans __@w3b paid back early__
```

[pan] Panda Industries makes bamboo furniture, and we're its auditors. It has thousands of sales, but only two loans, and [ti0] they're big. [pn1] One is from its bank, [pn2] and one paid for equipment. [pn3] Each one has [pn4] an agreement. [agr] We read the big one, and [ti1] every line gives us something to do. [k1] This is what Panda borrowed. [d1] To check that, we [d1b] ask the bank. [k2] With the interest rate, [d2] we can [d2b] work out the expense. [k3] The due date tells us [d3] if the loan is [d3b] current. Any part that's due within a year would be. This one is all due in Year 5, so for now, it isn't. [k4] The warehouse is collateral, so the bank can take it if Panda doesn't pay, [d4] and that belongs [d4b] in the notes. [k5] And Panda has to keep [k6] its current ratio at 1.5, or better. That's a covenant, a promise to the bank, [d5] and we'll [d5b] test that one, too. [who] We also ask if somebody [ti2] approved the loan. The minutes of the board should show [w1] new loans, [w2] the ones that were [w2b] replaced, [w3] and the ones that were [w3b] paid back early.

## Too much interest (interest)

```screen
# Work out __@ti1 what the interest should be__
table On Panda Industries' list | Months, at 5% | Interest
- @l1 Bank loan, $2,400,000 | @l1b 12 | @l1c __@m1 $120,000__
- @l2 Equipment loan, $800,000 | @l2b __@m2 6__ | @l2c __@m3 20,000__
- (total) @exp __@exp=arrow What we expect__ | | ((@ex2 $140,000))
--- @rec
# That is __@ti2=yellow too much__ for two loans
stack max=165000 What Panda Industries recorded: $165,000
- @old gray 140000 $140,000 ;; What we expected
- @gap green 25000 __@ga2 $25,000__ ;; For what?
eq @sm $25,000 ÷ __@sm2 5%__ | @sm3 = [g:**a $500,000 loan**]
--- @way
# __@ti3 Which way__ is the difference?
cards h=230
- @wh ![loan] Too much interest ;; __@wh1* A loan that is missing__
- @wl ![calendar] Too little interest ;; __@wl1* Interest that was not accrued__
```

Start with the interest, because it can tell you about a loan that nobody mentioned. We work out [ti1] what it should be. Panda's list has two loans. [l1] It owed the bank $2,400,000 [l1b] all year, so at 5%, [l1c] that's [m1] $120,000. [l2] The equipment loan is $800,000, at the same rate. But Panda got it on July 1, [l2b] so that's [m2] only half a year, [l2c] and [m3] $20,000. [exp] We'd expect [ex2] $140,000. [rec] Panda recorded $165,000. That's [ti2] too much for these two loans. [old] Our $140,000 explains most of it. [gap] What's the other [ga2] $25,000? [sm] At [sm2] 5%, that's a year's interest on [sm3] another $500,000. And there's no loan like that on the list. [way] So check [ti3] which way the difference goes. [wh] Too much interest can mean [wh1] a loan that's missing. [wl] Too little can mean that the company forgot [wl1] to accrue some.

## Ask every bank (banks)

```screen
# Write to __@ti1* every bank it used__
[left 34]
image postbox 1:1 w=420
[right]
table The bank | On the books
- @b1 Brown Bear Bank | $2,400,000
- @b2 Cub Finance | 800,000
- @b3 First Arctic Bank | @b3 ((@zero=black $0))
text @only Only __@on2 the payroll account__ is there
--- @letter
# First Arctic Bank __@ti2 writes back__
[left 54]
doc First Arctic Bank ;; To the auditor
- @reply Payroll account | $38,000
- @loan Loan balance | __@lo2* $500,000__
- @rate Interest | __@ra2 5%__
- @mar Due | __@ma2 March 31, Year 2__
[right]
image truck-loan 1:1 w=400
text @nev Some trucks, and a loan, // that were __@nev2=yellow* never recorded__
text @gave But __@gave2* the interest was__
--- @am
# It happens to __@ti3 well-known companies__, too
logo americanas
[left 34]
image supplier-paid 1:1 w=400
[right]
list plain
- @am5 In 2023, it said that its books // had been __@am6=yellow falsified for years__
- @am1 Banks paid its suppliers, // and it __@am2 owed the banks__, with interest
- @am3 It had __@am4=yellow* not shown that as debt__
small @am Supplier finance, in Brazil, // under international standards
--- @adeb
# The bank __@ti5* knows what it lent__
logo americanas
stack max=27.6 Debt at the end of 2021, in Brazilian reais
- @r12 gray 12 __@r12b 12.0 billion__ ;; As first reported
- @r27 green 15.6 __@r27b 15.6 billion__ ;; Added in 2023
text @r28 That makes __@r28b* 27.6 billion__
small @adeb Americanas S.A., restated financial statements for 2021 and 2022, November 2023
```

So we look for interest that went to some other bank. And we've written to [ti1] every bank that Panda used this year. [b1] The one that made the big loan, [b2] the one that lent it money for the equipment, [b3] and First Arctic Bank, where the books say that Panda owes [zero] nothing. [only] It only has [on2] its payroll account there. [letter] And here's what First Arctic [ti2] writes back. [reply] There's the payroll account. [loan] And there's a loan, for [lo2] $500,000, [rate] at [ra2] 5%, [mar] due in [ma2] March. Panda bought trucks with it, and [nev] [nev2] never recorded the trucks or the loan. [gave] But it [gave2] did record the interest, and that's what led us here. [am] This happens to [ti3] well-known companies, too. Americanas is a chain of stores in Brazil. [am5] In 2023, the company said that its books had been [am6] falsified for years. [am1] Banks had paid its suppliers, and it [am2] owed the banks, with interest. [am3] But it [am4] hadn't shown that as debt. [adeb] [r12] For 2021, it had first reported [r12b] 12 billion reais of debt. [r27] When it corrected that, it added [r27b] 15.6 billion more. [r28] That made [r28b] 27.6 billion, more than twice as much. So the books can leave a loan out. But [ti5] the bank knows what it lent.

## Do the math again (ratio)

```screen
# Test the covenant with __@ti1* audited numbers__
table At December 31, Year 1 | Its own numbers | Audited
- @ca Current assets | $3,300,000 | @ca2 $3,300,000
- @cl Current liabilities | 2,000,000 | @cl2 __@cl3 2,500,000__
- (total) @r1 Current ratio | ((@r1b=black 1.65)) | @r2 ((@r2b 1.32))
text @tl The truck loan adds __@tl2 $500,000__, due in March
--- @line
# The line is at __@ti2 1.5__
svg h=360
<path class="gr" d="M0 180H1580" /><path d="M790 90V270" stroke="var(--text)" stroke-width="4" />
<text x="790" y="60" text-anchor="middle" hl="ln1">At least 1.5</text>
<circle data-at="lp" cx="1264" cy="180" r="15" fill="var(--quiet)" /><text data-at="lp" x="1264" y="250" text-anchor="middle">1.65</text><text data-at="lp" x="1264" y="300" text-anchor="middle" class="ax">Its own numbers</text>
<circle data-at="lf" cx="221" cy="180" r="15" fill="var(--text)" /><text data-at="lf" x="221" y="250" text-anchor="middle" hl="lf2=yellow*">1.32</text><text data-at="lf" x="221" y="300" text-anchor="middle" class="ax">Audited</text>
text @did Panda Industries broke the covenant, // and __@did2 it did not know__
```

Now back to that promise. Panda has already tested it for us. [ca] At December 31, it has $3,300,000 of current assets, [cl] and $2,000,000 of current liabilities. [r1] That's [r1b] 1.65, so it passes. But we don't use the client's numbers for this. We use [ti1] audited numbers. [ca2] The current assets are fine. [tl] But the truck loan is due in March, so that's [tl2] another $500,000 of current liabilities. [cl2] It makes [cl3] $2,500,000. [r2] Now the ratio is [r2b] 1.32. [line] And the line in the contract is at [ti2] [ln1] 1.5. [lp] Panda thought that it was above, [lf] and it was [lf2] below. [did] So Panda broke its promise to the bank, and [did2] didn't even know.

## The whole loan moves (moves)

```screen
# Now the bank __@ti1=yellow can ask for all of it__
[left 38]
image call-loan 1:1 w=500
[right]
big @ban The loan is __@th2* current__
list
- (x@n1) @n1 It __@n1b never missed a payment__
- (x@n2) @n2 It is __@n2b not due until Year 5__
text @nei Neither one __@ne2 matters now__
--- @col
# Current liabilities, __@ti2 three times__
columns h=420 $
- @c1 On its own books | 2,000,000
- @c2 With the truck loan | 2,500,000
- @c3 green With the big loan, too | 4,900,000
text @one One small loan __@one2* moved the big one__
--- @gc
# If the bank asks, __@ti3=yellow can it pay__?
[left 38]
image coins-down 1:1 w=500
[right]
big @gc The $2,400,000 loan
list plain
- @gd1 Planned for __@gd2 Year 5__
- @gd3 The bank may want it __@gd4=yellow this year__
text @gg So look at __@gc2* going concern__, too
```

Why does that matter so much? Once the covenant is broken, the bank can [ti1] ask for all of its money back. [ban] And if it can ask for it now, the loan is [th2] current. [n1] Panda [n1b] never missed a payment. [n2] And the loan isn't [n2b] due until Year 5. [nei] But [ne2] neither one matters now. [col] So look at the current liabilities, [ti2] three times. [c1] On Panda's own books, they were $2,000,000. [c2] With the truck loan, they're $2,500,000. [c3] And with the big loan, they're $4,900,000. [one] One small loan that Panda left out has [one2] moved one that's almost five times its size. [gc] And if the bank does ask for its money, [ti3] can Panda pay? [gd1] It was planning to pay in [gd2] Year 5, [gd3] and now the bank may want it [gd4] this year. [gg] So we have to think about [gc2] going concern, too, which means whether Panda can stay in business.

## What can keep it noncurrent (waiver)

```screen
# Two ways out, and __@ti0 the first is a waiver__
[left 38]
image waiver-letter 1:1 w=500
[right]
big @wai A waiver
list plain
- @wa1 The bank __@wa2* gives up its right__ // to ask for the money now
- @wa3 In writing, and __@wa4* for how long__?
--- @tim
# A waiver has to last __@ti1* more than a year__
timeline -1..15.4 pad=0
- @ye year gray -1..0
- @ye year gray 0..12 Year 2
- @yr year gray 12..15.4 Year 3
- @ye 0 w=300 __@ye2 December 31__ ;; Year-end
- @yr 12 w=300 __@yr2 December 31__ ;; One year later
- @wsh span gray 0..9 To September 30: __@sh2=yellow* still current__
- @lng span green row=2 0..14 To the end of February: __@ln2* noncurrent__
--- @ways
# What works, and __@ti2=yellow what doesn't__
cards h=230
- @g1 ![letter] A waiver ;; For __@g1b* more than a year__
- @g2 ![calendar] A grace period ;; If it is __@g2b* probably fixed__ in time
- @g3 ![handshake] A promise to do better ;; __@g3b=yellow* Still current__
```

Can Panda keep the big loan noncurrent? There are two ways, and [ti0] the first is a waiver. [wai] [wa1] The bank [wa2] gives up its right to ask for the money now. [wa3] So read the bank's letter, and see [wa4] how long it's good for. [tim] It has to last [ti1] more than a year, [ye] counted from [ye2] the balance sheet date, [yr] so past [yr2] the next December 31. [wsh] Say that the bank waives it until September 30. That's nine months, so the loan is [sh2] still current. [lng] And if it's the end of February, in Year 3? That's fourteen months, so it's [ln2] noncurrent. [ways] So [g1] a waiver works when it's for [g1b] more than a year. [g2] The second way is a grace period in the contract, when it's [g2b] probable that Panda will fix the problem before it runs out. [g3] And [ti2] what doesn't work is a promise to do better. With only that, the loan is [g3b] still current.

## A short loan that becomes a long one (refi)

```screen
# Trading a short loan __@ti1 for a long one__
[left 38]
image note-swap 1:1 w=500
[right]
big @griz Grizzly Inc. owes $1,000,000
list plain
- @due1 Due __@due2 March 1, Year 2__: current
- @int It has to __@int2* mean to__ refinance
- @abl And __@abl2* show that it can__, before its // statements are issued
--- @two
# How does it __@ti2 show that it can__?
buckets h=190
- @t1 ![shares] It does it ;; After the balance sheet date
  - @t1a It __@t1b* borrows long-term__, // or sells shares
- @t2 ![contract] It signs an agreement
  - @t2a The lender __@t2b* can pay__
  - @t2c The lender __@t2d* cannot cancel__
  - @t2g Its rules are __@t2h* not broken__
  - @t2e It lasts __@t2f* more than a year__
--- @ex
# It signs __@ti3 an $800,000 agreement__
stack max=1000000 Grizzly Inc.'s note, at December 31, Year 1
- @s8 green 800000 __@s8b $800,000__ ;; Noncurrent
- @s2 gray 200000 __@s2b $200,000__ ;; Current
note @own If it pays the note with its own cash first ;; And borrows later, __@own2=yellow* all of it stays current__
```

Sometimes it works the other way, and a loan that's due soon [ti1] isn't current. Grizzly Inc. [griz] owes $1,000,000, [due1] and it's due on [due2] March 1. But it wants to replace it with a long-term loan. [int] It has to really [int2] mean to, [abl] and it has to [abl2] show that it can, before its statements are issued. [two] And [ti2] how does it show that? [t1] One way is to do it. [t1a] After year-end, it [t1b] borrows the long-term money, or sells shares. [t2] The other way is to sign an agreement. [t2a] The lender has to be [t2b] able to pay, [t2c] it can't have the right [t2d] to cancel, [t2g] Grizzly can't have [t2h] broken the agreement's rules, [t2e] and the agreement has to last [t2f] more than a year from the balance sheet date. [ex] In January, Grizzly signs one, for up to [ti3] $800,000. [s8] So [s8b] $800,000 is noncurrent, because that's the most it can borrow, [s2] and the other [s2b] $200,000 stays current. [own] But if it pays the note from its own cash first, and borrows later, [own2] all of it stays current.

## The papers behind equity (equity)

```screen
# Equity: __@ti1 follow the papers__
svg h=330
<trail y="190" stops="e1 190, e2 590, e3 990, e4 1390" />
<g data-at="e1"><icon name="gavel" x="190" y="100" size="56" /><text x="190" y="256" text-anchor="middle" hl="e1b">Board minutes</text><text x="190" y="306" text-anchor="middle" class="ax">Approved?</text></g>
<g data-at="e2"><icon name="scroll-text" x="590" y="100" size="56" /><text x="590" y="256" text-anchor="middle" hl="e2b">Articles</text><text x="590" y="306" text-anchor="middle" class="ax">Enough shares?</text></g>
<g data-at="e3"><icon name="landmark" x="990" y="100" size="56" /><text x="990" y="256" text-anchor="middle" hl="e3b">Bank statement</text><text x="990" y="306" text-anchor="middle" class="ax">Paid for?</text></g>
<g data-at="e4"><icon name="mail" x="1390" y="100" size="56" /><text x="1390" y="256" text-anchor="middle" hl="e4b*">Transfer agent</text><text x="1390" y="306" text-anchor="middle" class="ax">How many now?</text></g>
note @inda Ask the transfer agent directly ;; It __@indb keeps the records__, and it is __@indc* not part of the company__
--- @div
# How much is __@ti2 the dividend__?
[left 38]
image shareholders 1:1 w=480
[right]
table Polar Inc. |
- @q1 Shares issued | 600,000
- @q2 Its own, in treasury | __@q2b=yellow (50,000)__
- @q3 Shares outstanding | 550,000
- (total) @q4 At $0.40 a share | ((@q4b $220,000))
--- @liab
# When does it __@ti3 become a liability__?
timeline -2..3 pad=0
- @liab year gray -2..0 Year 1
- @liab year gray 0..3 Year 2
- @t10 -0.7 w=360 __@t10b* December 10__ ;; The board declares it
- @t15 0.5 w=360 __@t15b January 15__ ;; It is paid
text @lb The day the board __@lb2* declares it__, so it is a liability at year-end
text @re A loan agreement may __@re2* limit dividends__: check it, and check the note
```

Equity is audited the same way. Each change [ti1] leaves papers. Say that Panda sold some new shares. [e1] Did the board approve that? Read [e1b] the minutes. [e2] Was it allowed to sell that many? [e2b] The articles of incorporation say. [e3] Did the money come in? Look at [e3b] the bank statement. [e4] And how many shares are out there now? If there's [e4b] a transfer agent, ask the agent. [inda] It [indb] keeps the records, and it [indc] isn't part of the company. [div] With [ti2] dividends, you do the math. [q1] Polar Inc. has issued 600,000 shares, [q2] but [q2b] 50,000 are treasury shares, and those get no dividend. [q3] So 550,000 shares, [q4] at 40 cents each, is [q4b] $220,000. [liab] And [ti3] when does Polar owe it? [t10] The board declared it on [t10b] December 10, [t15] and it's paid in [t15b] January. [lb] It's a liability from the day that the board [lb2] declares it, so it's on the balance sheet at year-end. If the board had waited until January, it wouldn't be. [re] And look at the loan agreement again. Some of them [re2] limit dividends, and the notes should say so.

## All of it on one screen (recap)

```screen
# Read it, confirm it, and work it out
recap
- @x1 :file-text: The contract | Test __@z1* every line__
- @x2 :percent: The interest | Too much can mean __@z2* a missing loan__
- @x3 :mail: The letters | __@z3* Every bank it used__, even with no loan
- @x4 :calculator: The covenant | Work it out from __@z4* audited numbers__
- @x5 :triangle-alert: If it is broken | Current, unless __@z5* waived for more than a year__, // or __@z6* probably fixed__ in a grace period
- @x6 :scroll-text: Equity | Minutes, articles, cash, and __@z7* the transfer agent__
```

So here's all of it. [x1] Read the contract, and test [z1] every line. [x2] Compare the interest with the loans you know about. Too much can mean [z2] a missing loan. [x3] Write to [z3] every bank that the company used. [x4] Work out the covenant from [z4] audited numbers. [x5] If it's broken, and the lender can ask for its money, the debt is current, unless it's [z5] waived for more than a year, or [z6] probably fixed in a grace period. [x6] And for equity, follow the minutes, the articles, and the cash, and ask [z7] the transfer agent.

## Where to go next (outro)

[links] So read the contract first, and then do the math yourself. [next] In the next video, we'll audit a number that nobody can look up, because it hasn't happened yet. [date] Hope to see you there.
