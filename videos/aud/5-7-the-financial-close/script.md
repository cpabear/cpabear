---
number: 5.7
title: The financial close
subtitle: Journal entries, consolidations, and one-time transactions
bear: hourglass
voice: Reece
spoken: shine
links: Business Processes and Walkthroughs: the chapter, practice questions, and simulations
---

## When a company closes its books (hook)

```screen
# Thousands of records, __@cl2* one set of statements__
[left 38]
image books-close 1:1 w=500
[right]
big @fc The __@fc+0.2* financial close__
list plain
- @cl1 A company __@cl1+0.4 closes its books__
- @cl2 Sales, bills, and paychecks // become the __@cl3 statements__
--- @two
# In the last days, __@last* people do it by hand__
buckets h=210
- @all ![servers] All year
  - @all1 The computer __@all1+0.3 records it__
  - @all2 The __@all2+0.1 same way__ every time
- @last ![typing] The last few days
  - @last1 People __@last1+0.2=yellow type it in__
  - @last2 They are __@last2+0.2=yellow in a hurry__
  - @last3 Some of them // are __@last3+0.5=yellow the boss__
--- @ev
# So it matters __@ti3* in every audit__
[left 38]
image closing-books-funnel 4:3 w=560
[right]
list plain
- @ev1 __@ev1+0.2 Every number__ passes through it
- @ev2 And management can __@ev2+1.2=yellow* change one__
```

[cl1] At the end of every year, a company closes its books. We call that [fc] the financial close. [cl2] Thousands of sales, bills, and paychecks have to become one set of [cl3] financial statements, and there are only a few days to do it. [two] [all] All year long, the computer does most of the work. [all1] A sale comes in, and it gets recorded, [all2] the same way every time. [last] But in those last days, people do a lot of it by hand. [last1] They type numbers in. [last2] They're in a hurry. [last3] And some of them are the boss. [ev] So we look at the close [ti3] in every audit. [ev1] Every number in the statements passes through it. [ev2] And it's a place where management can step in and change one. [title] In this video, we'll follow [path] one company's numbers all the way to the statements. We'll meet [kinds] three kinds of entries, and see [rules] what the standards make us check. Then we'll [flaw] find a control that doesn't work, [inside] take out a sale that a company made to itself, and [rare] look at a deal that almost never happens.

## From a sale to the statements (path)

```screen
# Polar Holdings Inc. is __@ti1* three companies__
[left 38]
image frozen-desserts 1:1 w=480
[right]
big It sells __@fz+0.2 frozen food__
list plain
- @p1 North __@p1+0.3 makes it__
- @p2 South __@p2+0.3 sells it to stores__
- @p3 Cold Storage __@p3+0.5 keeps it frozen__
small @p4 A public company, so PCAOB standards apply
--- @tr
# The path that __@ti2 a number takes__
svg h=440
<trail y="306" stops="s1 190, s2 600, s3 1010, s4 1420" />
<g data-at="s1"><picture name="daily-sales-till" x="190" y="240" width="250" height="220" /><text x="190" y="376" text-anchor="middle" hl="s1b">Subledgers</text><text class="ax" x="190" y="424" text-anchor="middle">Every sale and bill</text></g>
<g data-at="s2"><picture name="ledger" x="600" y="240" width="250" height="200" /><text x="600" y="376" text-anchor="middle" hl="s2b">General ledger</text><text class="ax" x="600" y="424" text-anchor="middle">Account totals</text></g>
<g data-at="s3"><picture name="spreadsheet" x="1010" y="240" width="250" height="220" /><text x="1010" y="376" text-anchor="middle" hl="s3b">Consolidation</text><text class="ax" x="1010" y="424" text-anchor="middle">All three, added up</text></g>
<g data-at="s4"><picture name="notes" x="1420" y="240" width="250" height="220" /><text x="1420" y="376" text-anchor="middle" hl="s4b">Statements</text><text class="ax" x="1420" y="424" text-anchor="middle">And the notes</text></g>
--- @ho
# Watch __@ti3* every hand-off__
[left 38]
image invoice-keying-clerk 1:1 w=500
[right]
table North's sales |
- @h1 In its ledger | __@h1+1.2 $12,400,000__
- @h2 In the spreadsheet | __@h2+1.6=yellow $14,200,000__
- (total) @h3 Too high by | ((@h3b $1,800,000))
text @to So compare the two: __@tie* a tie-out__
--- @di
# Some data __@ti4 never becomes an entry__
buckets h=200
- @di1 ![invoice] __@di2* A direct flow__
  - @di1 An invoice
  - @di1+1.0 It becomes revenue
- @in ![receipts] __@in3* An indirect flow__
  - @in1 A list of who pays late
  - @in2 It sets __@in2+0.6 the estimate__ // for bad debts
```

We're auditing Polar Holdings. It sells [fz] frozen food, and it's really [ti1] three companies. [p1] North makes the food, [p2] South sells it to stores, and [p3] Cold Storage keeps it frozen. [p4] And Polar's a public company, so we follow PCAOB standards. [tr] Here's [ti2] the path that a number takes. [s1] Every sale and every bill starts in a detailed list, called [s1b] a subledger. [s2] The totals go into [s2b] the general ledger, and each of the three companies has its own. [s3] Then somebody adds up all three in a spreadsheet. That's called [s3b] consolidation. [s4] And that turns into [s4b] the statements, and the notes. [ho] Now, watch every place where a number moves from one system to another. That's [ti3] a hand-off. [h1] North's ledger says that its sales were $12.4 million. [h2] But somebody typed $14.2 million into the spreadsheet. Two digits traded places. [h3] So sales are too high, by [h3b] $1.8 million. [to] How would Polar catch that? Somebody compares the spreadsheet with the ledger, and they have to agree. It's called [tie] a tie-out. [di] One more thing about the path. [di1] An invoice becomes revenue. We call that [di2] a direct flow. [in] But some data [ti4] never becomes an entry. [in1] Take a list of customers who are paying late. [in2] Polar uses it to estimate its bad debts, so if the list is wrong, the estimate's wrong. That's [in3] an indirect flow, and we follow those, too.

## Three kinds of entries (kinds)

```screen
# __@ti1 Who made__ the entry?
cards h=230
- @k1 ![servers] __@k1b* Standard__ ;; The computer // posts it
- @k2 ![ledger] __@k2b* Nonstandard__ ;; A person types it // into the ledger
- @k3 ![spreadsheet] __@k3b* Top-side__ ;; A person types it // into the spreadsheet
--- @wc
# The risk __@ti2=yellow goes up__ as you go down
table Entry | What stops a bad one
- @w1 Standard | __@w1+0.3 The system__, every time
- @w2 Nonstandard | __@w2+1.0 A second person__, if somebody looks
- @w3 Top-side | The same, and __@w3b=yellow* no ledger will show it__
--- @sp
# Nobody's ledger has __@ti3=yellow* this number__
cap Polar Holdings Inc.'s spreadsheet, in millions
table tight | North | South | Cold Storage | Top-side | Total
- Sales | @v1 $12.4 | @v2 $9.6 | @v3 $6.2 | @v4 ((@v4b=black -$1.2)) | @v5 __@v5+0.6 $27.0__
text @any Somebody could type __@any+0.6=yellow any number__ in that column
```

Some journal entries are a lot riskier than others. So always ask, [ti1] who made this one? [k1] A sale happens every day, and the computer posts it. That's [k1b] a standard entry. [k2] An estimate, a correction, or a one-time deal is different. A person has to type it into the ledger, and we call that [k2b] a nonstandard entry. [k3] And some entries never go into a ledger at all. Somebody types them straight into the spreadsheet. Those are [k3b] top-side entries. [wc] So what would stop a bad one? [w1] With a standard entry, the system checks it, every time. [w2] With a nonstandard one, you need a second person to look at it. [w3] It's the same with a top-side entry, and [w3b] no ledger will ever show it. So [ti2] the risk goes up. [sp] Here's Polar's spreadsheet. [v1] Sales were $12.4 million at North, [v2] $9.6 million at South, [v3] and $6.2 million at Cold Storage. [v4] But then there's one more column, and it takes away [v4b] $1.2 million. [v5] So the total is $27 million. [ti3] That number isn't in any ledger. We'll see soon why this one's fine. [any] But somebody could type any number in there.

## What we have to check (rules)

```screen
# A private company: __@ti1* journal entries__
[left 38]
image workpaper-review-notes 1:1 w=500
[right]
big Always look at the __@a1* controls over them__
list plain
- @a2 Is the control __@a2+0.3* designed well__?
- @a3 Is it __@a3+0.6* in use__? (implemented)
- @a4 Even if we __@a4+1.0 only test the numbers__
small @a0 AICPA standards, for nonissuers
--- @iq
# Asking is __@ti2=yellow* never enough__
[left 38]
image review-talk 1:1 w=500
[right]
big @iq1 We ask (__@iq1+0.2 inquiry__), and then:
list plain
- @q1 We __@q1+0.1* watch__ them do it
- @q2 Or we __@q2+0.1* read__ what they signed
- @q3 Or we __@q3+0.1* do it again__ ourselves
--- @pc
# A public company: __@ti3* the whole close__
table We ask | At Polar Holdings Inc.
- @b1 What goes in, and what comes out? | Ledgers in, statements out
- @b2 Where does the computer stop? | @b2+1.6 At the spreadsheet
- @b3 Who takes part? | @b3+1.2 The controller and the CFO
- @b4 Where? | @b4+0.8 All three companies
- @b5 What kinds of entries? | @b5+0.8 Adjusting and consolidating
- @b6 Who is watching? | @b6+0.5 Management, the board, // and the audit committee
small @pc PCAOB standards, for an audit of internal control, too
```

So what do the standards make us check? [a0] With a private company, AICPA standards apply. [a1] And in every audit, we look at the controls over [ti1] journal entries. [a2] Is the control designed well? [a3] And is the company really using it? The word for that is implemented. [a4] We do this even when we don't plan to rely on any controls, and we'll only test the numbers. [iq] [iq1] Now, say that somebody tells us, "A manager looks at every entry." That's good to know, but asking is [ti2] never enough. So we do one more thing. [q1] We watch the manager do it, [q2] or we read an entry that the manager signed, [q3] or we do the check again ourselves. [pc] Polar is a public company, and we're auditing its internal control, too. So under PCAOB standards, we look at [ti3] the whole close. [b1] What goes in, and what comes out? [b2] Where does the computer stop? Here, it's at the spreadsheet. [b3] Who takes part? It's the controller and the CFO, the chief financial officer. [b4] Where does it happen? At all three companies. [b5] What kinds of entries do they make? [b6] And who's watching? That means management, the board, and the audit committee.

## A control that doesn't work (flaw)

```screen
# What __@ti1 good__ looks like
[left 38]
image checklist 1:1 w=480
[right]
list ticks
- (v@g1) @g1 __@g1+0.3 A contract or a memo__ behind it
- (v@g2) @g2 __@g2+0.1 A second person__ checks it
- (v@g3) @g3 They check it __@g3+0.5 before it is posted__
- (v@g4) @g4 The spreadsheet __@g4+1.0 ties to the ledger__
--- @cs
# What we find __@ti2=yellow at Cold Storage__
[left 38]
image no-review 1:1 w=500
[right]
list
- (x@f1) @f1 The controller makes an entry // and posts it, __@f1b=yellow alone__
- (x@f2) @f2 A top-side entry __@f2b=yellow under $250,000__ // needs no review
- (x@f3) @f3 __@f3+0.2=yellow Nobody ties__ the spreadsheet // to the ledger
--- @sp
# Three small entries, and __@ti3=yellow nobody looks__
svg h=520
<path d="M0 90H1180" stroke="var(--text)" stroke-width="4" stroke-dasharray="14 12" data-at="sp" />
<text x="1210" y="78" data-at="sp" hl="lim">$250,000</text><text class="ax" x="1210" y="126" data-at="sp">Somebody reviews it</text>
<g data-at="e1"><column x="80" y="162" width="250" height="288" class="green" /><text x="205" y="150" text-anchor="middle">$200,000</text><text class="ax" x="205" y="500" text-anchor="middle">First</text></g>
<g data-at="e2"><column x="460" y="162" width="250" height="288" class="green" /><text x="585" y="150" text-anchor="middle">$200,000</text><text class="ax" x="585" y="500" text-anchor="middle">Second</text></g>
<g data-at="e3"><column x="840" y="162" width="250" height="288" class="green" /><text x="965" y="150" text-anchor="middle">$200,000</text><text class="ax" x="965" y="500" text-anchor="middle">Third</text></g>
<text x="1210" y="330" data-at="e4" ring="e4+0.4">$600,000</text><text class="ax" x="1210" y="396" data-at="e4">In the statements</text>
--- @wh
# Nobody __@ti4=yellow broke the rule__
[left 38]
image open-gate 1:1 w=480
[right]
big @d1 The control is __@d1+0.9=yellow* not designed well__
list plain
- @d2 Test __@d2+0.2 more journal entries__
- @d3 Test the spreadsheet // __@d3+0.9 before we rely on it__
- @d4 Serious? Tell management and // the audit committee, __@d4+2.6* in writing__
```

Now let's walk one entry through the close, from the person who makes it to the statements. What does [ti1] good look like? [g1] There's a contract or a memo behind it. [g2] A second person checks it, [g3] and they check it before it's posted, not after. [g4] And somebody ties the spreadsheet back to the ledger. [cs] Then we go to [ti2] Cold Storage. [f1] The controller there can make an entry and post it, [f1b] alone. [f2] Somebody does review the top-side entries, but not the ones [f2b] under $250,000. [f3] And nobody ties the spreadsheet to the ledger. [sp] So say that the controller wants to put in $600,000, and doesn't want anybody to ask. [e1] The first entry is for $200,000. [e2] So is the second one, [e3] and so is the third. [lim] Every one of them is under $250,000, so [ti3] nobody looks. [e4] And $600,000 goes into the statements. [wh] Here's the part to notice. [ti4] Nobody broke the rule. The rule is the problem. [d1] So we say that this control isn't designed well. It wouldn't work even if everybody followed it. [d2] So we test more journal entries. [d3] We don't rely on that spreadsheet until we've tested it. [d4] And if the problem is serious, we tell management and the audit committee in writing.

## A sale inside the group (inside)

```screen
# North __@ti1* sold food to South__
[left 38]
image packages 1:1 w=460
[right]
stack max=1200000 South paid __@n1 $1,200,000__
- @n2 gray 900000 __@n2+0.5 $900,000__ ;; What it cost North
- @n3 green 300000 __@n3+0.7* $300,000__ ;; North's profit
text @n4 But Polar Holdings Inc. // sold it __@n5=yellow* to itself__
--- @hf
# Half of it is __@ti2* still in the freezer__
stack max=300000 North's profit on that food
- @hf green 150000 __@hf1 $150,000__ ;; South sold it to stores
- @hs (hatch) 150000 __@hs1=yellow $150,000__ ;; Still in South's freezer
text @rl Profit is real __@rl+0.5* when an outsider buys__
--- @je
# The entry that takes it out: __@ti3* an elimination__
journal December 31, Year 2
- @j1 Dr Sales | __@j1+0.8 1,200,000__
- @j2 Cr Inventory | __@j2+0.6 150,000__
- @j3 Cr Cost of goods sold | __@j3+0.8 1,050,000__
--- @mi
# What if __@ti4=yellow nobody makes it__?
table On Polar Holdings Inc.'s statements | Too high by
- @m1 Sales | ((@m1b $1,200,000))
- @m2 Inventory | ((@m2b $150,000))
- @m3 Profit | ((@m3b $150,000))
text @m4 So ask how it __@m4+0.6* finds every sale__ between its companies
```

Remember the column that took away $1.2 million? Here's why. During the year, North [ti1] sold food to South, and South paid [n1] $1.2 million for it. [n2] It had cost North $900,000, [n3] so North has a profit of $300,000. [n4] But North and South are both Polar. So Polar sold something [n5] to itself, and you can't make a profit that way. [hf] By year-end, South has sold half of that food to stores. So half of the profit is real, and that's [hf1] $150,000. [hs] But the other half of the food is [ti2] still in South's freezer. So the other [hs1] $150,000 isn't real yet. [rl] It's real when somebody outside the group buys the food. [je] So at year-end, somebody at Polar makes an entry that takes it out. It's called [ti3] an elimination. [j1] Debit sales for the whole $1.2 million. [j2] Credit inventory for $150,000, the profit that isn't real yet. [j3] And credit cost of goods sold for the rest, $1,050,000. [mi] That's a top-side entry, so it's easy to forget. What if [ti4] nobody makes it? [m1] Then sales are too high by [m1b] $1.2 million. [m2] Inventory is too high by [m2b] $150,000, [m3] and so is [m3b] profit. [m4] So we ask how Polar makes sure that it finds every sale between its own companies.

## A deal that almost never happens (rare)

```screen
# Polar Holdings Inc. __@ti1 sold a brand__
[left 38]
image cart 1:1 w=460
[right]
big @nt __@nt+0.3* A nonroutine transaction__
stack max=4500000 Sold for __@w1 $4,500,000__
- @w2 gray 3200000 __@w2+0.8 $3,200,000__ ;; On the books
- @w3 green 1300000 __@w3+0.4* $1,300,000__ ;; Gain
text @nt2 Unusual __@nt2+0.1 in size__, or __@nt2+0.8 in kind__
--- @mk
# Somebody new __@mk0=yellow could get this wrong__
table The brand | Sales | Gain
- @mk1 What they might record | ((@mk1b=black $4,500,000)) | $0
- @mk2 What is right | $0 | ((@mk2b $1,300,000))
--- @ea
# Why is it __@ti2=yellow* easier to get wrong__?
cards h=230
- @y1 ![boss] __@y1+0.3 Management__ ;; It has more say
- @y2 ![typing] __@y2+0.5 By hand__ ;; No system does it
- @y3 ![law-books] __@y3+0.2 Harder rules__ ;; And more math
--- @sk
# The everyday checks __@ti3=yellow never see it__
table The check | What it looks at | Sees it?
- @c1 The price check | Orders for frozen food | @c1b __@c1b+0.1=yellow No__
- @c2 The shipping check | Boxes that leave the freezer | @c2b __@c2b+0.1=yellow No__
- @c3 The CFO's review | The contract and the entry | @c3b __@c3b+0.1* Yes__
--- @fq
# __@ti4* Four questions__ for a one-time deal
list numbers
- @q1 How does accounting __@q1+0.6 find out about it__?
- @q2 Who __@q2+0.3 picks the accounting__?
- @q3 Who __@q3+0.2 prepares the entry__?
- @q4 Who __@q4+0.3* reviews it, before it is posted__?
text @fq2 Then read __@fq2+0.3 the contract__, and look for __@fq3 signs of the review__
```

This year, Polar also [ti1] sold a brand. It was an ice cream that Polar had bought years ago, and it had never sold a brand before. [w1] It got $4.5 million. [w2] The brand was on the books at $3.2 million, [w3] so there's a gain of $1.3 million. [nt] We call this a nonroutine transaction. [nt2] It's unusual in size, or in kind, so it doesn't happen often. [mk] Say that the accountant has never recorded one. They [mk0] could get it wrong, [mk1] and put the whole [mk1b] $4.5 million into sales. [mk2] The right answer is a gain of [mk2b] $1.3 million, and no sales at all. [ea] So why is a deal like this [ti2] easier to get wrong? [y1] Management has more say in how it's recorded. [y2] The entry is typed in by hand. [y3] And the rules are often harder. [sk] Worse, [ti3] the everyday checks never see it. [c1] One control checks the prices on orders for food, [c1b] so no. [c2] Another one checks the boxes that leave the freezer, [c2b] so no. [c3] But in the close, the CFO reads the contract, and then checks the entry. [c3b] That's the control that would catch a mistake. [fq] So for any one-time deal, ask [ti4] four questions. [q1] How does the accounting department find out about it? [q2] Who picks the accounting? [q3] Who prepares the entry? [q4] And who reviews it before it's posted? That has to be somebody who knows enough to disagree. [fq2] Then we read the contract ourselves, and look for [fq3] signs that the review really happened.

## Six things to take with you (recap)

```screen
# The financial close
recap
- @r1 :calendar-check: The close | We look at it __@z1* in every audit__
- @r2 :arrow-left-right: Hand-offs | The spreadsheet has to __@z2* tie to the ledger__
- @r3 :file-pen: Entries | Watch the ones that __@z3* people type in__
- @r4 :search: Controls | Asking is __@z4* never enough__
- @r5 :building-2: Inside the group | __@z5* Take out__ sales to yourself
- @r6 :handshake: One-time deals | Review __@z6* the contract and the entry__
```

So, [r1] we look at the financial close [z1] in every audit. [r2] At every hand-off, the spreadsheet has to [z2] tie to the ledger. [r3] Watch the entries that [z3] people type in, and most of all the ones that never reach a ledger. [r4] When you check a control, asking is [z4] never enough. [r5] When a group adds up its companies, it has to [z5] take out the sales that it made to itself. [r6] And for a one-time deal, somebody has to review [z6] the contract and the entry before it's posted.

## Where to go next (outro)

[links] So when you see a total that isn't in any ledger, ask who typed it. [next] In the next video, we go back to the start of an audit, and see how an auditor finds the risks in the first place.
