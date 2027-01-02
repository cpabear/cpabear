---
number: 8.4
title: Substantive analytical procedures: // expect a number first
subtitle: Work out what it should be, and then look
bear: calculator
voice: Wren
spoken: shine
links: Analytical Procedures: the chapter, practice questions, and simulations
---

## A number before you look (hook)

```screen
# Check a total __@ti1 without opening every bill__
[left 38]
image bills 1:1 w=470
[right]
big @sap __@sap+0.5* A substantive // analytical procedure__
list numbers
- @way __@way+0.4 Work out__ what the total should be
- @lk __@lk+0.3 Then look__ at the books
text @sub2 Substantive: it tests __@sub2+1.0* the amount itself__
--- @dom
# Domino's stores pay __@ti2 6% of their sales__
logo dominos
[left 38]
image pizza 1:1 w=470
[right]
list plain
- @st6 Every U.S. store pays __@st6+1.5 6%__ // into an advertising fund
- @fr In fiscal 2025, the U.S. stores // that Domino's does not own // sold __@fr2 about $9.6 billion__
small @fr Our subtraction, from Domino's Pizza, // Form 10-K for fiscal 2025
--- @exp
# So __@ti3 you could expect__ this number
logo dominos
columns h=440 $ lines=1
- @exp gray Our expectation: // 6% of their sales | ((@exp+2.2=black 575))
- @bk green Domino's books: // U.S. franchise advertising | ((@bk+1.0 559))
text @cl __@cl+0.3 Less than 3% apart__
small Rounded, in millions of dollars. Domino's Pizza, Form 10-K for fiscal 2025
--- @whyy
# Then you ask __@ti4 why it is different__
logo dominos
[left 38]
image price-list 1:1 w=470
[right]
text @flg Some stores pay lower rates // "__@flg2=line based on certain incentives__ // __@flg2+0.8=line and waivers__"
small @flg Domino's Pizza, Form 10-K for fiscal 2025
list
- (x@stp) @stp That sounds right, // so __@stp+0.6=yellow we stop__
- (v@asx) @asx Ask for __@asx+0.4 the list of waivers__, // and __@asx2 add it up__
```

You can check some accounts [ti1] without opening every bill. [way] You work out what the total should be, [lk] and then you look at the books. [sap] That's called a substantive analytical procedure. [sub2] Substantive means that it tests the amount itself. [dom] Take Domino's, the pizza company. [st6] Every Domino's store in the United States pays [ti2] 6% of its sales into an advertising fund. [fr] In fiscal 2025, the U.S. stores that Domino's doesn't own sold [fr2] about $9.6 billion. [exp] 6% of that is about $575 million. So [ti3] you could expect that number before you open the books. [bk] The books say about $559 million. [cl] That's less than 3% apart. [whyy] But [ti4] why is it different? [flg] Domino's says that some stores pay lower rates, [flg2] because of incentives and waivers. [stp] An auditor doesn't stop there. [asx] You ask for the list, [asx2] and you add it up. [title] In this video, we do that with a year of rent, in five steps. [fit] Does the test fit? [data] Can you trust the data? [number] What do you expect? [limit] How far off is too far? [gap prove missed quiet] And why is it off?

## A test that you can choose (what)

```screen
# How much rent __@ti1 should there be__?
[left 42]
image sidewalk 1:1 w=540
[right]
big @pan Panda Properties
table tight |
- @apt Apartments | 400
- @rnt Typical rent, each month | $1,500
- @occ Occupied | 95%
--- @tod
# Many small checks, or __@ti2 one calculation__
cards h=270
- @tod ![receipts] Tests of details ;; @tod3 380 tenants × 12 payments: // __@tod2 4,560__ to pick from
- @one ![calculator-tape] An analytical procedure ;; __@one+0.8 One number__ // to compare
--- @when
# Do we __@ti3 have to__ use them?
svg h=290
<trail y="140" stops="p1 230, p2 790, p3 1350" />
<g data-at="p1"><icon name="clipboard-list" x="230" y="36" size="52" /><text x="230" y="214" text-anchor="middle">Planning</text><text x="230" y="266" text-anchor="middle" class="sm" hl="p1b">Required</text></g>
<g data-at="p2"><icon name="search" x="790" y="36" size="52" /><text x="790" y="214" text-anchor="middle">Testing an account</text><text x="790" y="266" text-anchor="middle" class="sm" hl="p2b=yellow*">Optional</text></g>
<g data-at="p3"><icon name="file-check" x="1350" y="36" size="52" /><text x="1350" y="214" text-anchor="middle">The overall review</text><text x="1350" y="266" text-anchor="middle" class="sm" hl="p3b">Required</text></g>
text @p4 We choose one here, so it takes __@p4+1.0 five steps__
```

[pan] Panda Properties rents out apartments, and we're its auditors. [ti1] How much rent should it have? [apt] It has 400 apartments. [rnt] They rent for about $1,500 a month, [occ] and about 95% of them are occupied. [tod] We could test the details. [tod3] 380 tenants each paid 12 times, so that's [tod2] 4,560 payments to pick from. [one] Or we can do [ti2] one calculation. [when] Do we [ti3] have to use analytical procedures? The exam likes to ask that. [p1] When you plan the audit, yes, [p1b] they're required. [p2] When you test an account, [p2b] they're optional. That's us, right now. [p3] And in the overall review, near the end, [p3b] they're required again. [p4] If you choose one as evidence, there are five steps.

## Step 1: does the test fit? (fit)

```screen
# It fits amounts that __@ti1 follow a pattern__
cards h=240
- @g1 ![keys] Rent ;; Apartments // times rent
- @g2 ![pay-stubs] Payroll ;; Employees // times pay
- @g3 ![loan] Interest ;; Debt // times the rate
text @isb Often a better fit for __@isb+1.0* the income statement__ than the balance sheet
--- @law
# One lawsuit has __@ti2=yellow no pattern__
[left 38]
image courthouse 1:1 w=480
[right]
big @law A lawsuit settlement
list
- (x@law2) @law2 It happens __@law2+0.4=yellow once__
- (v@law3) @law3 So __@law3+0.3 read the agreement__
--- @sig
# For a __@ti3 significant risk__, it is rarely enough
table Whose rules | When you need tests of details, too
- @aic AICPA | When __@aicb substantive tests are your only answer__ // to a significant risk
- @pca PCAOB | For __@pcab every significant risk__
small @aic AICPA: American Institute of CPAs. PCAOB: Public Company Accounting Oversight Board
--- @oks
# Is our rent __@ti4 a significant risk__?
[left 38]
image sidewalk 1:1 w=470
[right]
list
- (x@ok0) @ok0 Revenue normally is: // we __@ok0+1.6=yellow presume a fraud risk__ in it
- (v@ok1) @ok1 But this is __@ok1+1.0 one simple kind__ of revenue
text @ok3 So we can decide that there is none here, // __@oks2* and write down why__
```

Step one: does the test fit? [g1] It works well for rent, [g2] for payroll, [g3] and for interest. Those are a lot of amounts that all [ti1] follow a pattern. [isb] That's why it often fits the income statement better than the balance sheet. [law] What about a lawsuit settlement? [law2] That happens once, so there's [ti2] no pattern to work from. [law3] You read the agreement. [sig] And what if there's a [ti3] significant risk? Then this test is rarely enough by itself. [aic] Under the AICPA's rules, when [aicb] substantive tests are your only answer to that risk, some of them have to be tests of details. [pca] Under the PCAOB's rules, you need those [pcab] for every significant risk. [oks] So is our rent [ti4] a significant risk? [ok0] Revenue normally is, because we have to presume a fraud risk in it. [ok1] But this is one simple kind of revenue. [ok3] So we can decide that there's no such risk here, [oks2] and write down why. This test fits.

## Step 2: can you trust the data? (data)

```screen
# Where did __@ti1 each number__ come from?
table The number | It came from | We checked it against
- @d1 400 apartments | Panda Properties | @d1b __@d1b+0.5 County property records__
- @d2 $1,500 a month | The rent list | @d2b __@d2b+0.7 Signed leases__
- @d3 95% occupied | The leasing office | @d3b __@d3b+0.6 Controls__ over its reports
--- @trap
# Don't compare the books __@ti2=yellow with themselves__
svg h=400
<g data-at="trap"><icon name="user" x="130" y="118" size="100" /><text x="130" y="276" text-anchor="middle">One person</text></g>
<g data-at="sm1"><pointer from="260 130" to="560 80" class="gray" data-at="sm1" bend="-0.15" /><icon name="file-text" x="640" y="34" size="64" /><text x="710" y="80">95% occupied</text></g>
<g data-at="sm2"><pointer from="260 210" to="560 262" class="gray" data-at="sm2" bend="0.15" /><icon name="book-open" x="640" y="234" size="64" /><text x="710" y="280">Rent on the books</text></g>
<g data-at="sm3"><pointer from="1050 80" to="1200 140" class="gray" data-at="sm3" bend="0.2" /><pointer from="1080 262" to="1200 206" class="gray" data-at="sm3" bend="-0.2" /><text x="1230" y="160" hl="sm3+0.9=yellow*">The same mistake</text><text x="1230" y="216">in both</text></g>
--- @oth
# Two more numbers __@ti3 to be careful with__
cards h=230
- @avg ![office] The industry's average ;; __@avg+1.2=yellow May not fit__ this client
- @bud ![plan] Management's budget ;; __@bud+0.8=yellow May be a goal__, // not a forecast
```

Step two: can you trust the data? Your number is only as good as what goes into it, so ask where [ti1] each part came from. [d1] Panda says that it has 400 apartments. [d1b] So do the county's records, and those come from outside the company. [d2] The $1,500 is from Panda's rent list, [d2b] and we agreed some of it to signed leases. [d3] The 95% is from the leasing office, [d3b] and we tested the controls over its reports. [trap] But what if one person [sm1] writes that report, [sm2] and also records the rent? [sm3] Then a mistake could be in both, and you'd be comparing the books [ti2] with themselves. [oth] Be careful with [ti3] two more. [avg] An industry average may not fit your client. Panda's apartments may be bigger than most, or in a better part of town. [bud] And a budget may be a goal that management hopes to reach, not a forecast.

## Step 3: work out your number (number)

```screen
# We expect __@ti1 $6,840,000__
eq @e1 400 | @e2 × $1,500 | @e3 × 12 | @e4 = $7,200,000
stack max=7200000 If every apartment were full
- @exp green 6840000 __@exp+0.6* $6,840,000__ ;; Occupied
- @emp (hatch) 360000 $360,000 ;; 5% empty
--- @wri
# Write it down __@ti2 before you look__
[left 38]
image closed-book 1:1 w=510
[right]
list
- (v@wri2) @wri2 __@wri2+0.4 Our number first__, // and then theirs
- (x@bel) @bel See theirs first, // and it is easy to __@bel+1.0=yellow believe it__
--- @prc
# __@ti3* Precision__: how close is our number likely to be?
svg h=510
<path d="M1060 10V470" stroke="var(--green)" stroke-width="4" /><text x="1060" y="506" text-anchor="middle" class="sm">The right amount</text>
<g data-at="k1"><text x="0" y="60">Trend</text><text x="0" y="98" class="sm">Last year's amount</text><bar x="560" y="40" width="1000" class="gray" /></g>
<g data-at="k2"><text x="0" y="176">Ratio</text><text x="0" y="214" class="sm">Such as a profit margin</text><bar x="700" y="156" width="720" class="gray" /></g>
<g data-at="k3"><text x="0" y="292" hl="k3b">Reasonableness test</text><text x="0" y="330" class="sm">Units times a price</text><bar x="880" y="272" width="360" class="green" /></g>
<g data-at="k4"><text x="0" y="408">Regression</text><text x="0" y="446" class="sm">A statistical model</text><bar x="970" y="388" width="180" class="gray" /></g>
--- @det
# More detail makes it __@ti4 sharper__
stack max=12 One total for the year
- @d4 gray 12 A mistake can __@d4+0.6=yellow hide in here__
blocks 12 ;; January | December
- @d5 gray 6
- @d5+0.6 green 1
- @d5 gray 5
text @d5 In one month, or one building, it is __@d6 much harder to hide__
```

Step three: work out your own number. [e1] 400 apartments, [e2] at $1,500, [e3] for 12 months, [e4] is $7,200,000. [emp] But 5% of them are empty, so take off $360,000. [exp] We expect [ti1] $6,840,000. [wri] Write that down [ti2] before you look at the books. [wri2] Your number comes first. [bel] If you see theirs first, it's easy to believe it. [prc] How close is your number likely to be? That's called [ti3] precision. [k1] Last year's amount is the roughest guess. That's a trend. [k2] A ratio is a little closer. [k3] Our kind of calculation is better still. It's called [k3b] a reasonableness test. [k4] And regression, which is a statistical model, is usually the closest. [det] More detail makes your number [ti4] sharper, too. [d4] In one total for the year, a mistake can hide, because it's such a small part of it. [d5] Work it out for one month, or for one building, and the same mistake is [d6] much harder to hide.

## Step 4: set the limit, and look (limit)

```screen
# How far apart is __@ti1 too far__?
svg h=390
<path d="M0 190H1580" stroke="var(--line)" stroke-width="4" />
<g data-at="lim"><rect x="316" y="140" width="474" height="100" fill="var(--tint)" /><rect x="316" y="140" width="4" height="100" fill="var(--green)" /><rect x="786" y="140" width="4" height="100" fill="var(--green)" /><text x="553" y="300" text-anchor="middle" hl="lim+1.0">$60,000 either way</text></g>
<path d="M553 124V256" stroke="var(--green)" stroke-width="6" /><text x="553" y="52" text-anchor="middle">We expect</text><text x="553" y="98" text-anchor="middle">$6,840,000</text>
<g data-at="rec" data-hide="1"><circle cx="1185" cy="190" r="14" fill="var(--text)" /><text x="1185" y="300" text-anchor="middle">The books</text><text x="1185" y="346" text-anchor="middle">$7,000,000</text></g>
text @pm Decided first, from __@pm+0.4* performance materiality__
text @gap1 $160,000 apart: __@gap2=yellow outside the limit__
small @pm2 Performance materiality: the smaller amount that we plan our tests with
--- @pol
# Higher risk, __@ti2* lower limit__
table Polar Inc. | Rent expense | Commissions expense
- @po2 The risk | Low: a few long leases | @po3 Higher: a new bonus plan, // and __@po3+1.2=yellow weak controls__
- @po4 We accept | ((@po4+0.5 $60,000)) | ((@po4b $20,000))
- @po5 A difference of $35,000 | @po5b __@po5b+0.3 No more work__ | @po6 __@po6+0.3=yellow Look into it__
```

Step four: how far apart is [ti1] too far? The books won't match you to the dollar, [pm] so you decide this before you look, and it starts with performance materiality, [pm2] which is the smaller amount that we plan our tests with. [lim] For Panda, we accept $60,000 either way. [rec] Now look. The books say $7,000,000. [gap1] That's $160,000 apart, [gap2] and outside the limit. Are the books wrong? We don't know yet. Maybe our number is. [pol] When the risk is higher, the limit is [ti2] lower. Say that Polar has two expenses. [po2] Its rent comes from a few long leases, so the risk is low. [po3] Its sales commissions have a new bonus plan, and weak controls. [po4] So for the rent, the auditor accepts $60,000, [po4b] and for the commissions, only $20,000. [po5] Now say that each one is off by $35,000. [po5b] For the rent, that's fine. [po6] For the commissions, you look into it.

## Step 5: find out why (gap)

```screen
# When did __@ti1 the gap__ begin?
chart h=470 x=1..12 y=560000..600000:20000 $ xt="1 January, 7 July, 12 December" right=440
- @me line gray 1,570000 12,570000 ;; We expected $570,000
- @bk line green 1,570000 6,570000 7,596667 12,596667 ;; The books
text @jul2 Now there's a better question: __@what what happened in July__?
--- @man
# "The rents __@ti2=line went up on July 1__."
[left 38]
image manager-says 1:1 w=520 | @aud2 We | @man The manager
[right]
list
- (v@sou) @sou It sounds right
- (x@evi) @evi But an explanation // is __@evi+0.8=yellow* not evidence__
```

Step five: find out why. This is where the detail helps. [me] We expected $570,000 a month. [bk] From January to June, that's what the books say. Then [ti1] they jump, and they stay up. [jul2] So now you can ask a better question. Not "why is your rent high?" but [what] "what happened in July?" [man] The manager has an answer for [aud2] us. "We renewed a lot of leases, and [ti2] the rents went up on July 1." [sou] That sounds right. [evi] But an explanation isn't evidence. It's something that you still have to check.

## Prove it, and fix your number (prove)

```screen
# So we __@ti1 look at the leases__
doc Lease renewal ;; Panda Properties, apartment 5C
- Starts | July 1
- (hl@olr) Old rent | $1,500
- (hl@nw) New rent | $1,600
- (hl@up1) The increase | $100
text @li 200 leases were renewed. __@smp We test a sample__, and we __@pay see the tenants pay__.
--- @fixb
# Then __@ti2 fix our own number__
table |
- @was We expected | $6,840,000
- @add 200 × $100 × 6 months | 120,000
- (total) @now We expect now | __@now+1.0 $6,960,000__
- @books The books | 7,000,000
- (total) @left Still apart | ((@left+0.5 $40,000))
text @in __@in+0.2* Inside our limit__ of $60,000
--- @file
# Then put it all __@ti4 in the file__
doc Workpaper: Panda Properties, rent ;; Year 1
- @f1 What we expected, and why | __@f1+0.6 400 × $1,500 × 12, less 5%__
- @f2 How it compared | $160,000 apart
- @f3 What we did about it | __@f3+0.6 Leases tested__, now __@f3b $40,000__ apart
--- @whs
# Is that __@ti5 always required__?
table Whose rules | Put it in the file
- @f4 AICPA | __@f4+0.8* Every time__
- @f5 PCAOB | When it is the main test for __@f5+2.0* a significant assertion__
text @f6 Significant: it could be __@f6+0.8 materially wrong__
--- @non
# What if the leases __@ti3=yellow don't agree__?
svg h=300
<trail y="140" stops="n1 230, n2 790, n3 1350" />
<g data-at="n1"><icon name="circle-question-mark" x="230" y="36" size="52" /><text x="230" y="214" text-anchor="middle">The difference</text><text x="230" y="262" text-anchor="middle" hl="n1+0.8=yellow">is still open</text></g>
<g data-at="n2"><icon name="triangle-alert" x="790" y="36" size="52" /><text x="790" y="214" text-anchor="middle">Treat it as a</text><text x="790" y="262" text-anchor="middle" hl="n2+0.8*">possible misstatement</text></g>
<g data-at="n3"><icon name="files" x="1350" y="36" size="52" /><text x="1350" y="214" text-anchor="middle">Usually,</text><text x="1350" y="262" text-anchor="middle" hl="n3+0.5*">test the details</text></g>
```

[li] So we get the list of renewals. There are 200, and [smp] we [ti1] look at a sample of the leases. Here's one. [olr] The old rent was $1,500, [nw] and on July 1, it goes to $1,600. [up1] That's $100 more, and the others in our sample say the same. [pay] We see the tenants pay it, too. [fixb] So the manager was right, and it was [ti2] our number that was out of date. [was] We expected $6,840,000. [add] 200 apartments, at $100 more, for 6 months, is $120,000. [now] Now we expect $6,960,000. [books] The books say $7,000,000, [left] so we're $40,000 apart. [in] That's inside our limit, and we can stop. [file] All of this goes [ti4] in the file: [f1] what we expected, and how we worked it out, [f2] how it compared with the books, [f3] and what we did about the difference. We tested leases, and now it's [f3b] $40,000. [whs] Is that [ti5] always required? [f4] Under the AICPA's rules, it is, every time. [f5] Under the PCAOB's rules, it is when this is your main test for a significant assertion. [f6] That's a claim in the statements that could be materially wrong. [non] What if the leases [ti3] don't agree with the story? [n1] Then the difference is still open. [n2] You treat it as a possible misstatement, together with the others in the audit, [n3] and you usually test the details.

## When your number misses something (missed)

```screen
# Domino's stores __@ti1 also pay a royalty__
logo dominos
columns h=340 $ lines=1
- @ro1 gray Our expectation: // 5.5% of their sales | ((@ro1+2.4=black 527))
- @ro2 green Domino's books: // U.S. franchise royalties and fees | ((@ro2+0.8 677))
text @ro3 The books are __@ro3+0.8=yellow about $150 million higher__
text @ro4 The line says "__@nam=line and fees__."
small Rounded, in millions of dollars. Domino's Pizza, Form 10-K for fiscal 2025
--- @tec
# So what did __@ti2 we leave out__?
logo dominos
[left 38]
image phone-order 1:1 w=470
[right]
big @tec __@tec+0.8 A technology fee__
list plain
- @tec2 The stores also pay __@tec2+0.9 37.5 cents__ // for each digital order
- @tec3 The books have __@tec3+0.6 both__, // and our number had only one
small @tec2 Domino's Pizza, Form 10-K for fiscal 2025
```

Sometimes, the difference is on your side. Go back to Domino's. Its stores [ti1] also pay a royalty, which is generally 5.5% of their sales. [ro1] So you could expect about $527 million. [ro2] But the books say $677 million. [ro3] That's about $150 million more. Is something wrong? Not by itself. [ro4] Look at the name of that line. It's royalties, [nam] and fees. [tec] So [ti2] what did we leave out? A technology fee. [tec2] In fiscal 2025, the stores also paid 37.5 cents for each digital order. [tec3] The books have both, and our number had only one. So we'd fix our number, and then compare again.

## When nothing moves (quiet)

```screen
# The price went up, and __@ti1=yellow the bill hardly moved__
[left 34]
image power-meter 1:1 w=440
[right]
table tight Electricity | Year 1 | Year 2 | Change
- @q1 Price | 10 cents | 11 cents | __@q1b +10%__
- @use Power | Same | Same | None
- @q2 Expense | $900,000 | $905,000 | __@ti1+0.4=yellow +$5,000__
--- @don
# It __@ti2 should have moved__
stack max=1000000 We expect __@e1 $900,000, plus 10%__
- @e1b gray 990000 $990,000
stack max=1000000 The books
- @e2 gray 905000 $905,000
- @e3 (hatch) 85000 __@e3+0.4=yellow $85,000__
text @e4 Our limit is $40,000. __@bill=yellow Is a bill missing?__
--- @les
# No change can be __@ti3=yellow* a warning__, too
[left 38]
image calendar 1:1 w=460
[right]
list
- (x@ly) @ly Compare only __@ly+0.4=yellow with last year__: // it moved by $5,000
- (v@kn) @kn Compare __@kn+0.4* with what you know__: // it is $85,000 short
```

Here's one that's easy to miss. Panda pays for the building's electricity. [q1] The price of each unit went from 10 cents to 11, so [q1b] it's up 10%. [use] The building used the same amount of power. [q2] And the expense went from $900,000 to $905,000, so [ti1] it hardly moved. Is that good news? It isn't. [don] Work out what [ti2] it should be. [e1] 10% more than $900,000 [e1b] is $990,000. [e2] The books say $905,000, [e3] so they're $85,000 short. [e4] Our limit is $40,000. [bill] Maybe somebody left a bill out. [les] So don't stop at last year's number. [ly] Next to last year, it moved by $5,000, and it looks fine. [kn] Next to what you know, it's $85,000 short. When something should change, and it doesn't, that's [ti3] a warning, too.

## Recap (recap)

```screen
# __@ti1 Expect first__, and look second
recap
- @r1 :chart-line: Does it fit? | Many amounts that __@r1b* follow a pattern__
- @r2 :database: The data | From __@r2b* outside__, or tested
- @r3 :calculator: Your number | __@r3b* Before__ you look, and in detail
- @r4 :ruler: The limit | __@r4b* Lower__ when the risk is higher
- @r5 :message-square-warning: The difference | Ask, and then __@r5b* prove the answer__
- @r6 :folder-check: The file (AICPA) | What we __@r6b* expected, found, and did__
```

So [ti1] expect first, and look second. [r1] One: use this test for amounts that [r1b] follow a pattern. [r2] Two: use data from [r2b] outside the company, or data that you've tested. [r3] Three: work out your number [r3b] before you look, in as much detail as you can. [r4] Four: set the limit first, and make it [r4b] lower when the risk is higher. [r5] Five: if the books are outside the limit, ask why, and then [r5b] prove the answer. [r6] And put it all in the file. The AICPA wants to see [r6b] what you expected and why, what you found, and what you did about the difference.

## Send-off (outro)

[links] Now you can check a year of rent with one calculation, and you know what to do when it doesn't match. [next] Next time, we'll build more of those expected numbers, and see what makes one good enough to trust.
