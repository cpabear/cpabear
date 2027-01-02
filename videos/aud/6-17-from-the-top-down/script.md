---
number: 6.17
title: From the top down
subtitle: How an auditor picks the controls that are worth testing
bear: textbook
voice: Wren
spoken: shine
links: COSO Framework and Reporting on Internal Control: the chapters, practice questions, and simulations
---

## 380 controls (hook)

```screen
# One company has __@h0 380 controls__
svg h=450
<many name="square-check" count="380" across="38" x="0" y="0" size="30" step="41" green="35" data-at="h4" />
--- @st
# Where would you __@st0 start__?
cards h=270
- @s1 ![new-chest] At the bottom ;; With __@s1+0.9 the petty cash__, // and __@s1b=yellow months of work__
- @s2 ![board] At the top ;; With __@s2+0.5 the people in charge__: // __@s2b* the top-down approach__
```

Say that you're auditing a company, and it has [h0] 380 controls. You can't test them all, and you don't have to. You'll probably test [h4] about 35. So which ones? [st] That depends on where you [st0] start. [s1] You could start at the bottom, with the petty cash in one of the offices, and work your way up. [s1b] You'd be busy for months, and you might never get to what matters. [s2] So auditors start at the top, with the people in charge, and work down. [s2b] That's called the top-down approach. [title] In this video, we'll go down the [five] five steps, at one company. We'll look at the controls that cover [whole] the whole company, and at [tone] the people who run it. We'll see [precise] when one big control can save us a lot of work, [accounts] which accounts matter, and [wrong] what could go wrong in them. And then we'll [pick] pick the controls to test.

## Five steps down (five)

```screen
# Meet __@ti1 Panda Supply Inc.__
[left 38]
image warehouse 1:1 w=500
[right]
list plain
- @p1 It sells __@p1+0.5 kitchen equipment__ to restaurants
- @p2 It has __@p2+0.4 12 warehouses__ ;; and sales of __@p2b $80 million__
- @p3 For us, __@p3+0.3* $800,000__ is material
--- @dn
# Each step leaves __@dn0 less to look at__
svg h=450
<path d="M0 4H1500L1477 80H23Z" fill="var(--track)" /><text x="750" y="55" text-anchor="middle" data-at="f1">1. The financial statements as a whole</text>
<path d="M105 94H1395L1372 170H128Z" fill="var(--track)" /><text x="750" y="145" text-anchor="middle" data-at="f2">2. Entity-level controls</text>
<path d="M210 184H1290L1267 260H233Z" fill="var(--track)" /><text x="750" y="235" text-anchor="middle" data-at="f3">3. Significant accounts and assertions</text>
<path d="M315 274H1185L1162 350H338Z" fill="var(--track)" /><text x="750" y="325" text-anchor="middle" data-at="f4">4. What could go wrong</text>
<path d="M470 364H1030L1007 440H493Z" fill="var(--tint)" /><text x="750" y="415" text-anchor="middle" font-weight="500" data-at="f5">5. Controls to test</text>
--- @ru
# Who __@ru0 has to__ work this way?
buckets h=200
- @a1 ![office] A large public company
  - @a2 Two opinions, and one is // __@a2b* on its controls__
  - @a3 The PCAOB's rules __@a3+0.6* require it__
- @b1 ![shop] A private company
  - @b2 Usually one opinion, // __@b2+0.5 on the statements__
  - @b3 The AICPA's rules __@b3+0.8 start // at the top__, too
```

Our company is [ti1] Panda Supply Inc. [p1] It sells kitchen equipment to restaurants. [p2] It has 12 warehouses, and [p2b] sales of $80 million a year. [p3] And for us, a mistake of $800,000 would be material. Now, here are the five steps, and [dn] each one leaves you [dn0] less to look at. [f1] First, the financial statements as a whole. What kind of business is this, and what are its biggest risks? [f2] Second, the entity-level controls. Those are the ones that cover the whole company. [f3] Third, the accounts that matter, and what could be wrong with each. [f4] Fourth, how a mistake like that could happen. [f5] And only then, the controls to test. [ru] Who [ru0] has to work this way? [a1] Panda Supply is public, and big enough that [a2] we give two opinions. One is on its statements, and [a2b] one is on its controls. [a3] For that, the {PCAOB|P C A O B}'s rules require the top-down approach. [b1] At a private company, [b2] there's usually one opinion, on the statements. [b3] But the {AICPA|A I C P A}'s rules also have you start at the top, with the company and its risks.

## Controls over the whole company (whole)

```screen
# Does it cover __@ti1 one process__, or __@ti2 everything__?
table At Panda Supply Inc. | Entity-level?
- @c1 An order, a receipt, and a bill have to agree | @c1b __@c1b No__, only purchases
- @c2 Somebody approves each customer's credit | @c2b __@c2b No__, only sales
- @c3 The audit committee meets with internal audit | @c3b __@c3b* Yes__
- @c4 Somebody reviews every entry at year-end | @c4b __@c4b* Yes__
--- @al
# We __@al0 always__ look at the year-end close
[left 38]
image preparer 1:1 w=490
[right]
note @e1 The period-end financial reporting process ;; How the ledger __@e1+1.9 becomes the statements__
list
- @e2 __@e2+0.3 Totals__ go in from the ledger
- @e3 People make __@e3+0.5 adjusting entries__
- @e4 Somebody writes __@e4+0.4 the notes__
text @e5 Every account __@e5+0.5* goes through it__
```

Step one, we know the business. So step two: which controls are entity-level? Ask whether a control covers [ti1] one process, or [ti2] everything. [c1] Before Panda Supply pays a bill, the order, the receipt, and the bill have to agree. [c1b] That's only purchases, so no. [c2] Somebody approves each customer's credit. [c2b] That's only sales. [c3] The audit committee meets with the internal auditors. [c3b] That one covers the whole company. [c4] And somebody reviews every entry that's made at year-end. [c4b] That's entity-level, too. [al] And it's the one that we [al0] always look at. [e1] Its full name is the period-end financial reporting process, and it's how the ledger becomes the statements. [e2] Totals go in from the ledger. [e3] People make adjusting entries. [e4] And somebody writes the notes. [e5] Every account goes through it, so if it fails, good controls everywhere else can't save you.

## The people who run it (tone)

```screen
# Every control rests on __@ti1 the control environment__
svg h=420
<building x="0" y="0" width="640" height="420" />
<picture name="stamp" x="170" y="230" width="190" height="170" data-at="k1" /><picture name="locked-files" x="470" y="230" width="190" height="170" data-at="k1" />
<path d="M0 240H640" stroke="var(--page)" stroke-width="6" fill="none" /><picture name="board" x="320" y="412" width="260" height="165" data-at="k2" />
<text x="730" y="140" data-at="k1">Approvals, locks, and reviews</text>
<text x="730" y="330" data-at="k2" hl="k2+0.5*">The people who run the company</text>
--- @pr
# It has __@pr0 five principles__
table Principle | At Panda Supply Inc.
- @r1 __@r1 Integrity__ | @r1b The CEO follows the same rules as everybody else
- @r2 __@r2 An independent board__ | @r2b The audit committee __@r2b+0.9 isn't management__
- @r3 __@r3 Clear authority__ | @r3b Everybody knows who can approve what
- @r4 __@r4 Competent people__ | @r4b The accountants get training
- @r5 __@r5 Accountability__ | @r5b If a manager skips a control, __@r5b+1.2 the CEO asks why__
--- @hz
# At Hertz, the trouble __@hz0=yellow started at the top__
logo hertz
big @z1 In 2015, it corrected years of financial statements
list plain
- @z2 It found __@z2+0.5=yellow* 11 material weaknesses__
- @z3 "an inconsistent and sometimes // inappropriate __@z3+2.4=line tone at the top__"
small SEC order against Hertz, December 31, 2018
--- @ac
# What if __@ac0 the audit committee__ isn't doing its job?
[left 38]
image shrug 1:1 w=480
[right]
list
- (!) @o1 It's a sign of __@o1+0.4=yellow* a material weakness__
- @o2 We tell __@o2+0.3* the whole board__, in writing
```

The most important thing at the top is the people. COSO calls it [ti1] the control environment, and you may hear it called the tone at the top. [k1] Approvals, locks, and reviews all sit on top of it. [k2] If the people who run the company don't care about them, nobody else will. [pr] It has [pr0] five principles. [r1] One, integrity. [r1b] The CEO follows the same rules as everybody else. [r2] Two, a board that's independent. [r2b] The audit committee isn't part of management. [r3] Three, clear authority. [r3b] Everybody knows who can approve what. [r4] Four, competent people, [r4b] so the accountants get training. [r5] And five, accountability. [r5b] If a manager skips a control, the CEO asks why. [hz] At Hertz, the car rental company, the trouble [hz0] started at the top. [z1] In 2015, it corrected years of its financial statements, [z2] and found 11 material weaknesses in its controls. [z3] One thing that it admitted to was "an inconsistent and sometimes inappropriate tone at the top." [ac] So what if it's [ac0] the audit committee that isn't doing its job? [o1] That's a sign of a material weakness, the worst kind of problem that controls can have. [o2] And we can't just tell the committee about itself. So we tell the whole board, in writing.

## How close does it look? (precise)

```screen
# Can one review __@ti1 save us work__?
table | Payroll | Purchases
- @v1 Who looks? | The controller | @v1b The CFO
- @v2 How often? | Every month | @v2b Every month
- @v3 At what? | @v3 Each warehouse's __@v3+1.4 pay, // against its staff__ | @v3b Spending, // __@v3b+0.7 against the budget__
- @v4 Any difference over... | @v4 __@v4+1.2* $20,000__ | @v4b __@v4b+0.5=yellow* $2.5 million__
--- @ga
# What gets past __@ga0 the CFO__?
stack max=3200 A mistake in purchases
- @g1 gray 800 Under $800,000 ;; Not material
- @g2 (hatch) 1700 $800,000 to $2.5 million ;; __@g2+1.2=yellow* Nobody sees it__
- @g3 green 700 Over $2.5 million ;; The CFO asks
text @g4 A review is only as good as __@g5* its precision__: // how small a mistake would it catch?
--- @th
# So there are __@th0 three kinds__
table An entity-level control... | How much does it save?
- @x1 The tone at the top | @x1b __@x1b* It helps__, but we still test the rest
- @x2 Checking that other controls work | @x2b We may test those __@x2b+0.5* less__
- @x3 The $20,000 payroll review | @x3b It may be __@x3b+0.5* enough on its own__
```

Now, sometimes one of these controls can [ti1] save us a lot of work. Here are two reviews at Panda Supply. [v1] The controller reviews payroll, [v1b] and the CFO reviews purchases. [v2] Both of them [v2b] do it every month. [v3] The controller compares each warehouse's pay with the people who work there. [v3b] The CFO compares spending with the budget. [v4] The controller asks about any difference over $20,000. [v4b] The CFO asks about any over $2.5 million. [ga] So what gets past [ga0] the CFO? [g1] A mistake under $800,000 isn't material to us. [g3] Over $2.5 million, the CFO asks about it. [g2] But between $800,000 and $2.5 million, a mistake is material, and nobody sees it. [g4] A CFO sounds important. But what counts is how small a mistake the review would catch. [g5] The exam calls that precision. [th] So there are [th0] three kinds of entity-level control. [x1] The tone at the top [x1b] helps everything, but we still have to test other controls. [x2] Some controls check that the others work, such as internal audit, [x2b] and then we may test those less. [x3] And a few are precise, like that payroll review. [x3b] If it works, we may not need to test anything else for that risk.

## Which accounts matter? (accounts)

```screen
# An account is significant if __@ti1 two things are true__
stairs
- @q1 Could it reasonably // be wrong? | No > Leave it
- @q2 Could that // be material? | No > Leave it
- (end) @q3 A significant // account
--- @be
# We ask __@be0 before we think about controls__
[left 38]
image blender-shelf 1:1 w=480
[right]
list
- (x@u1) @u1 "The controls are good, so inventory // __@u1+1.5=yellow isn't significant__."
- (v@u2) @u2 It is, and __@u2+0.5* that's why__ // its controls matter
--- @ps
# Which accounts at __@ps0 Panda Supply Inc.__?
table tight | Balance | Significant?
- @w1 Revenue | $80,000,000 | @w1b __@w1b* Yes__: is it real, and in the right year?
- @w2 Inventory | 14,000,000 | @w2b __@w2b* Yes__: is it there, and worth that much?
- @w3 Prepaid insurance | 90,000 | @w3b __@w3b No__
- @w4 Accrued liabilities | 180,000 | @w4b __@w4b=yellow* Yes__: is anything missing?
--- @sm
# How can __@sm0 $180,000__ matter?
stack max=1300 On the books
- @n1 dark 180 $180,000
stack max=1300 What's material
- @n3 gray 800 $800,000
stack max=1300 What was left out
- @n2 (hatch) 1300 __@n2+1.0=yellow* Nobody knows how much__
--- @nn
# Which mistake has __@nn0=yellow no limit__?
[left 38]
image bills 1:1 w=450
[right]
list plain
- @nn1 The books say __@nn1+0.3 too much__: // by $180,000 at the most
- @nn2 The books say __@nn2+0.3=yellow* too little__: // by any amount
```

Step three: which accounts are significant? [ti1] Two things have to be true. [q1] Could it reasonably be wrong? If not, leave it. [q2] And could that be material, alone or together with others? If not, leave it. [q3] If it's yes twice, it's a significant account. [be] And we ask [be0] before we think about the controls. [u1] You can't say that the controls are good, so inventory isn't significant. [u2] It is significant, and that's why its controls matter. [ps] So let's look at the accounts at [ps0] Panda Supply. [w1] Revenue is $80 million. [w1b] Yes. Is it real, and is it in the right year? [w2] Inventory is $14 million. [w2b] Yes. Is it there, and is it worth that much? [w3] Prepaid insurance is $90,000. [w3b] No. [w4] And accrued liabilities are only $180,000. [w4b] But that's a yes. [sm] How can [sm0] $180,000 matter? [n1] That's only what's on the books. [n3] A mistake has to reach $800,000 to be material. [n2] But what was left out could be far more than that, and nobody knows how much. [nn] So think about which mistake has [nn0] no limit. [nn1] If the books say too much, they can't be wrong by more than the $180,000 that's on them. [nn2] But if they say too little, they could be wrong by any amount.

## What could go wrong? (wrong)

```screen
# Now ask how a mistake __@ti1 could happen__
svg h=420
<trail y="250" stops="y1 120, y2 550, y3 980, y4 1410" />
<g data-at="y1"><picture name="phonecall" x="120" y="195" width="180" height="190" /><text x="120" y="340" text-anchor="middle">Order</text></g>
<g data-at="y2"><picture name="delivery-truck" x="550" y="195" width="200" height="190" /><text x="550" y="340" text-anchor="middle">Delivery</text></g>
<g data-at="y3"><picture name="invoice" x="980" y="195" width="200" height="190" /><text x="980" y="340" text-anchor="middle">Bill</text></g>
<g data-at="y4"><picture name="ledger" x="1410" y="195" width="200" height="190" /><text x="1410" y="340" text-anchor="middle">Ledger</text></g>
--- @yy
# What if the bill __@yy0=yellow goes out first__?
timeline 0..12 pad=0
- span gray 0..6 Year 1
- span gray 6..12 Year 2
- @y5 4 w=420 December 30 ;; The bill goes out
- @y6 8 w=420 January 4 ;; The oven is delivered
text @y7 The sale is in __@y7+0.5=yellow* the wrong year__
--- @wk
# A walkthrough answers __@wk0 three questions__
table | It shows you
- @j1 What could go wrong? | __@j1+0.4* Yes__
- @j2 Would the control stop it? | __@j2+0.4* Yes__
- @j3 Is the control really in use? | __@j3+0.4* Yes__
- @j4 Did it work all year? | @j4b __@j4b=yellow* No, that takes a test__
```

Step four. For each of those accounts, ask how a mistake [ti1] could happen. The best way is a walkthrough, where you follow one sale through the whole process. [y1] An order comes in. [y2] The oven is delivered. [y3] A bill goes out, [y4] and the sale goes in the ledger. And at each step, you ask, "What if?" [yy] What if the bill [yy0] goes out first? [y5] It's sent on December 30, [y6] and the oven isn't delivered until January 4. [y7] Then it's a sale of Year 2, and it's sitting in Year 1. It's in the wrong year. [wk] So a walkthrough answers [wk0] three questions. [j1] What could go wrong? [j2] Would the control stop it? [j3] And is the control really in use? [j4] But it was only one sale. So did the control work all year? [j4b] It can't tell you that. For that, you need a test.

## Pick the controls to test (pick)

```screen
# For each risk, pick __@ti1 enough controls__, and no more
svg h=450
<many name="square-check" count="380" across="38" x="0" y="0" size="30" step="41" green="35" data-at="l0" />
--- @sk
# Three controls for __@sk0 one risk__
table The sale is in the wrong year | Test it?
- @d1 The system won't bill before the truck leaves | @d1b __@d1b* Yes__
- @d2 A clerk also compares the two dates | @d2b __@d2b No__, it does the same job
- @d3 A manager reads the list of bills | @d3b __@d3b No__, it's too rough to catch this
--- @mo
# More risk takes __@mo0 more proof__
buckets h=200
- @i1 ![typing] Low risk
  - @i2 The same small entry, // __@i2+0.6 every month__
  - @i3 __@i3+0.3 Less testing__, and internal audit // can do some of it
- @i4 ![tilted-scale] High risk
  - @i5 An estimate that // __@i5+0.4=yellow takes judgment__
  - @i6 __@i6+0.3* More testing__, nearer year-end, // and __@i6b* we do it ourselves__
--- @lo
# Do we go to __@lo0 all 12 warehouses__?
svg h=410
<many picture="warehouse" count="12" across="6" x="0" y="0" size="150" step="250" green="3" data-at="lo1" />
text @lo2 Three of them hold __@lo2+0.7 most of the inventory__
text @lo3 A mistake at the others wouldn't be material, // even __@lo4* all together__
--- @yr
# Last year's tests __@yr0=yellow aren't enough__
[left 38]
image calendar 1:1 w=450
[right]
text @m1 Our opinion is on the controls // __@m1+0.6 at the end of this year__
text @m2 So we test them __@m2+0.5* every year__
```

And step five: [ti1] pick enough controls for each risk, and no more. [l0] That's how 380 become 35. [sk] Take [sk0] one risk, that a sale is in the wrong year. Panda Supply has three controls for it. [d1] The system won't send a bill before the truck leaves. [d1b] We test that one. [d2] A clerk also compares the two dates. [d2b] That does the same job, so we don't need it. [d3] And a manager reads a list of the bills. [d3b] That's too rough to catch this. [mo] Then, more risk takes [mo0] more proof. [i1] When the risk is low, as with [i2] the same small entry every month, [i3] we test less, and good internal auditors can do some of it for us. [i4] When the risk is high, as with [i5] an estimate that takes judgment, [i6] we test more, and nearer year-end, [i6b] and we do it ourselves. [lo] Do we have to go to [lo0] all 12 warehouses? No, we go where the risk is. [lo1] We pick three, [lo2] because they hold most of the inventory. [lo3] The others can stay off our list only if a mistake there wouldn't be material, [lo4] even if you added them all together. [yr] And last year's tests [yr0] aren't enough. [m1] Our opinion is on the controls at the end of this year. [m2] So we need new proof every year.

## Recap (recap)

```screen
# The whole way __@ti1 down__
recap
- @t1 :building-2: The whole | Know the business, and __@t1b* its biggest risks__
- @t2 :users: Entity-level | Always look at __@t2b* the year-end close__
- @t3 :search: Precision | How small a mistake __@t3b* would it catch__?
- @t4 :list-checks: Accounts | Small ones count, if __@t4b* something could be missing__
- @t5 :footprints: Walkthrough | One sale shows __@t5b* what could go wrong__
- @t6 :target: Controls | Enough for each risk, and __@t6b* no more__
```

So here's the whole way [ti1] down. [t1] Start with the company as a whole, and [t1b] its biggest risks. [t2] Then the entity-level controls, and always [t2b] the year-end close. [t3] With a review, ask how small a mistake [t3b] it would catch. [t4] Pick the accounts, and keep a small one if [t4b] something could be missing. [t5] Follow one sale, to see [t5b] what could go wrong. [t6] And then test enough controls for each risk, and [t6b] no more.

## Send-off (outro)

[links] When you don't know where to start with a question about controls, start at the top. [next] In the next video, we go all the way down to a few machines in a factory: who approves them, who counts them, and who takes them off the books.
