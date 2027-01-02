---
number: 14.1
title: A budget in the ledger
subtitle: How a city stops a purchase before it happens
bear: piggy
voice: Gillian
spoken: shine
links: Budgetary Accounting and Encumbrances: the chapter, practice questions, and a simulation
---

## Can the city buy a water slide? (hook)

```screen
# __@ti1* Budgetary accounting__: the budget goes in the books
cards h=250
- @a ![budget-becomes-law] The council ;; Decides the limits
- @b ![ledger] The ledger ;; Records them
- @c ![purchase-order-reserve] Each order ;; Set aside at once
--- @slide
# Can the parks department order __@ti2 a water slide__?
[left 36]
image water-slide 1:1 w=430
[right]
table Bear City parks, this year | Amount
- @may It may spend | ((@may2 $100,000))
- @sp It has spent | ((@sp2 30,000))
- (total) @left Left? | ((@left2 $70,000))
text @play The slide costs __@play2 $50,000__
--- @no
# The finance office __@ti3=yellow says no__
[left 38]
image spending-line-guard 1:1 w=440
[right]
big @forg The director forgot // __@forg2 $40,000__
text @forg3 It __@forg4=yellow isn't in the spending__ yet
```

[ti1] Budgetary accounting means that a city keeps its budget right inside its books. [a] The council decides how much each department may spend. [b] The city records those limits in its ledger, next to the real revenue and the real spending. [c] And every time a department orders something, the city sets that money aside at once. [slide] Here's why. In Bear City, the parks director wants to order [ti2] a water slide for the city pool. [play] It costs [play2] $50,000. [may] The department may spend [may2] $100,000 this year, [sp] and so far, it's spent [sp2] $30,000. [left] That leaves [left2] $70,000, so the answer looks easy. [no] But the finance office [ti3] says no, and it's right. [forg] There's [forg2] $40,000 that the director forgot about, [forg3] and it [forg4] isn't in the spending yet. [title] In this video, we'll see how a city [plan] records its budget, [short] what it does when money is short, and [change] how the budget changes. Then we'll find [jar] that missing $40,000, [entries] record an order and its delivery, and see what happens when [part] only part of it comes. Last, we'll [close] close the year, and [report] compare the budget with the real spending.

## In a city, the budget is law (plan)

```screen
# Two kinds of budget
buckets h=230
- @biz ![board] __@biz2 A business__
  - @biz3 The budget is a plan
- @cty ![gavel] __@cty2* A city__
  - @cty3 The budget is the __@cty4* law__
--- @app
# The limit is called __@ti2* an appropriation__
[left 40]
image premium-pool-departments 1:1 w=450
[right]
big @app1 The most that a department // __@app2 may spend__
text @app3 The city puts it in the ledger
--- @ent
# The council __@ti3 adopts the budget__
journal The General Fund budget
- @er Dr __@er1 Estimated revenues__ | ((@er2 3,000,000))
- @ap Cr __@ap1 Appropriations__ | ((@ap2 2,900,000))
- @fb Cr __@fb1 Budgetary fund balance__ | ((@fb2 100,000))
text @fb3 More coming in than going out: // __@fb4* a planned surplus is a credit__
--- @why
# The plan sits on __@ti4 the opposite side__
table | What really happens | What was planned
- @w0 Money coming in | @w1 Revenues: __@w1b credit__ | @w2 Estimated revenues: __@w2b* debit__
- @w00 Money going out | @w3 Expenditures: __@w3b debit__ | @w4 Appropriations: __@w4b* credit__
text @w5 Separate accounts, so the two __@w6 never get mixed up__
text @w7 And __@w8 nothing has happened__ yet
```

In FAR, you recorded what happened. Now we'll record what's supposed to happen. [biz] For [biz2] a business, [biz3] a budget is a plan. [cty] For [cty2] a city, [cty3] the budget is [cty4] the law. The council votes on it, and going over it can be illegal. [app] So each department gets a limit, called [ti2] an appropriation. [app1] It's the most that the department [app2] may spend. [app3] And the city puts that limit in its ledger, where nobody can overlook it. [ent] Here's the entry when the council [ti3] adopts the budget. [er] Debit [er1] estimated revenues for the [er2] $3 million that the city expects to take in. [ap] Credit [ap1] appropriations for the [ap2] $2.9 million that it's allowed to spend. [fb] The difference goes to [fb1] budgetary fund balance. That's [fb2] $100,000. [fb3] Bear City plans to take in more than it spends, so this is [fb4] a planned surplus, and it's a credit. [why] Does that feel backward? It should. The plan sits on [ti4] the opposite side. [w0] [w1] Real revenue is [w1b] a credit, [w2] so the plan for it is [w2b] a debit. [w00] [w3] Real spending, which a city calls expenditures, is [w3b] a debit, [w4] so the permission to spend is [w4b] a credit. [w5] The two are in separate accounts, so they [w6] never get mixed up. [w7] And remember, [w8] nothing has happened yet. Nobody has paid a tax, and nobody has spent a dollar.

## When the plan is short of money (short)

```screen
# Some budgets plan __@ti1 a deficit__
[left 28]
image township-deficit-plan 1:1 w=340
[right]
journal A small town's budget
- @t1 Dr Estimated revenues | ((@t1b 800,000))
- @t2 Dr __@t2b Estimated other financing sources__ | 50,000
- @t5 Dr __@t5b* Budgetary fund balance__ | ((@t5c 30,000))
- @t4 Cr Appropriations | ((@t4b 880,000))
list plain
- @t6 A planned deficit is __@t6b* a debit__
- @t7 A planned transfer out is __@t7b* a credit__
--- @wh
# __@ti2 Which funds__ put the budget in the ledger?
buckets h=230
- @g1 ![whole-city-model] General Fund, and // special revenue funds
  - @g2 Usually __@g2b* yes__
  - @g3 A fixed budget: one dollar limit
- @u1 ![water-company] A water utility
  - @u2 Usually __@u2b=yellow* no__
  - @u3 A flexible budget: // it moves with demand
```

[ti1] Other budgets plan to spend more than they bring in. Take a small town nearby. [t1] It expects [t1b] $800,000 of revenue, [t2] and a transfer of $50,000 from another of its funds. A transfer isn't revenue, so it gets its own account, [t2b] estimated other financing sources. [t4] The town allows [t4b] $880,000 of spending. [t5] So it's [t5c] $30,000 short, and [t5b] budgetary fund balance makes up the difference. [t6] This time, it's [t6b] a debit, because it's a planned deficit. [t7] And if the town planned to send money to another fund, that would be [t7b] a credit. [wh] [ti2] Which funds do this? [g1] The General Fund, and the special revenue funds, whose money is for one purpose only. [g2] They [g2b] usually do, [g3] because each has a fixed budget. The limit is a dollar amount, and it stays there. [u1] A water utility [u2] usually [u2b] doesn't. When people use more water, its costs go up. [u3] So its budget is flexible, and it moves with the demand.

## The council changes the budget (change)

```screen
# Record __@ti1* only the change__
[left 40]
image budget-blueprint-desk 1:1 w=440
[right]
journal The council amends the budget
- @c1 Dr Estimated revenues | ((@c1b 50,000))
- @c2 Dr Budgetary fund balance | ((@c2b 30,000))
- @c3 Cr Appropriations | ((@c3b 80,000))
--- @fin
# Original, plus the change, is __@ti2* the final budget__
table | Original | Change | Final
- @f1 Estimated revenues | $3,000,000 | $50,000 | ((@f1b $3,050,000))
- @f2 Appropriations | 2,900,000 | 80,000 | ((@f2b 2,980,000))
- (total) @f3 Planned surplus | $100,000 | $(30,000) | ((@f3b $70,000))
text @ask Read closely: __@ask2 the change alone__, or __@ask3 one entry for the final budget__?
--- @mv
# Money moves from __@ti3 one department to another__
[left 30]
image coin-move 1:1 w=370
[right]
journal The library to the police
- @m1 Dr Appropriations, __@m1b library__ | 20,000
- @m2 Cr Appropriations, __@m2b police__ | 20,000
list plain
- @m3 The total __@m3b stays the same__
- @m4 Does it take a vote? See the // __@m4b* legal level of budgetary control__
- @m5 Between departments, __@m5b yes__
```

In June, the council amends, or changes, the budget. You leave the first entry alone, and record [ti1] only the change. [c1] The city expects [c1b] $50,000 more revenue. [c3] The departments may spend [c3b] $80,000 more. [c2] So the planned surplus shrinks by [c2b] $30,000, and that's a debit. [fin] Add the two entries together, and you have [ti2] the final budget. [f1] Estimated revenues are now [f1b] $3,050,000. [f2] Appropriations are [f2b] $2,980,000. [f3] And the planned surplus is down to [f3b] $70,000. [ask] If the exam asks for the final budget's entry, read closely. Does it want [ask2] the change alone, or [ask3] one entry for all of it? [mv] Sometimes, money just moves from [ti3] one department to another. Say that it's $20,000. [m1] You debit the [m1b] library's appropriations, [m2] and credit [m2b] the police's. [m3] The total [m3b] stays the same. [m4] Does the council have to vote? That depends on [m4b] the legal level of budgetary control, where nobody may go over the limit without the council. [m5] If that's the department, a move between departments [m5b] takes a vote. A move inside one of them doesn't.

## An order comes out of the jar (jar)

```screen
# Picture the department's __@ti1 $100,000__ as a jar
svg h=510
<g data-at="a" data-fx="fade"><rect x="162" y="0" width="186" height="24" rx="6" style="fill:var(--road)" /><path d="M174 34H336Q370 34 370 72V400Q370 438 332 438H178Q140 438 140 400V72Q140 34 174 34Z" style="fill:var(--track)" /><path d="M152 174H358V398Q358 426 330 426H180Q152 426 152 398Z" style="fill:var(--ahead)" /><rect x="152" y="174" width="206" height="5" style="fill:var(--quiet)" /><text x="140" y="494" font-weight="500">Before the order</text></g>
<g data-at="a1" data-fx="fade"><text x="402" y="114" font-weight="500" hl="a1b">$30,000</text><text x="402" y="156" class="ax">spent</text></g>
<g data-at="a2" data-fx="fade"><text x="402" y="294" font-weight="500" hl="a2b">$70,000</text><text x="402" y="336" class="ax">left</text></g>
<g data-at="b" data-fx="fade"><rect x="782" y="0" width="186" height="24" rx="6" style="fill:var(--road)" /><path d="M794 34H956Q990 34 990 72V400Q990 438 952 438H798Q760 438 760 400V72Q760 34 794 34Z" style="fill:var(--track)" /><path d="M772 318H978V398Q978 426 950 426H800Q772 426 772 398Z" style="fill:var(--ahead)" /><rect x="772" y="318" width="206" height="5" style="fill:var(--quiet)" /><rect x="772" y="174" width="206" height="140" style="fill:var(--tint)" /><rect x="772" y="174" width="206" height="5" style="fill:var(--green)" /><text x="760" y="494" font-weight="500">Benches ordered</text></g>
<g data-at="b" data-fx="fade"><text x="1022" y="114" font-weight="500">$30,000</text><text x="1022" y="156" class="ax">spent</text></g>
<g data-at="b" data-fx="fade"><text x="1022" y="240" font-weight="500" hl="b2">$40,000</text><text x="1022" y="282" class="ax" hl="sa">set aside:</text><text x="1192" y="282" class="ax" hl="enc*">an encumbrance</text></g>
<g data-at="free" data-fx="fade"><text x="1022" y="366" font-weight="500" hl="free2">$30,000</text><text x="1022" y="408" class="ax">free</text></g>
--- @ans
# Does the water slide fit? __@ti2=yellow No__
[left 36]
image water-slide 1:1 w=430
[right]
stack max=50000 Free to promise
- @x1 green 30000 ((@x1b $30,000))
stack max=50000 What the slide costs
- @x2 gray 50000 ((@x2b=black $50,000))
--- @for
# What a department __@ti3* can still spend__
bridge h=420 $
- @p1 (start) Appropriation | ((@p1b 100000))
- @p2 Spent | ((@p2b -30000))
- @p3 On order | ((@p3b -40000))
- @p4 (total) Free | ((@p4b 30000))
```

So where's the missing $40,000? Picture the department's [ti1] $100,000 as a jar. [a] [a1] Parks has spent [a1b] $30,000, [a2] so [a2b] $70,000 is still in there. Last month, though, the department ordered some park benches. [b] They should cost about [b2] $40,000. Nothing has come yet, and nobody has sent a bill. But the city [sa] sets that money aside right away, so that nobody can promise it twice. That's called [enc] an encumbrance. [free] So only [free2] $30,000 is really free. [ans] There's the answer about the water slide. [x1] Parks can still promise [x1b] $30,000, [x2] and the slide costs [x2b] $50,000. [ti2] It doesn't fit. [for] So here's how you find what a department [ti3] can still spend. [p1] Start with [p1b] its appropriation. [p2] Take away [p2b] what it has spent. [p3] Then take away [p3b] what it has on order. [p4] What's left is [p4b] free.

## The order and the delivery (entries)

```screen
# The order: __@ti1* record the estimate__
[left 28]
image purchase-order-reserve 1:1 w=340
[right]
journal Parks orders the benches
- @o1 Dr __@o1b Encumbrances__ | ((@o1c 40,000))
- @o2 Cr __@o2b Reserve for encumbrances__ | 40,000
text @o3 Some books call the credit // __@o4 budgetary fund balance__
--- @nt
# An order is __@ti2=yellow not spending yet__
[left 36]
image ordered-not-arrived 1:1 w=400
[right]
list plain
- (x@n1) Not __@n1b=yellow* an expenditure__ ;; @n1c Nothing has come
- (x@n2) Not __@n2b=yellow* a liability__ ;; @n2c So nothing is owed
--- @inv
# The benches arrive: __@ti3 two things to do__
journal First, turn the order around
- @u1 Dr Reserve for encumbrances | ((@u1b 40,000))
- @u2 Cr Encumbrances | 40,000
journal Then, record the bill
- @r1 Dr __@r1b* Expenditures__ | ((@r1c 41,000))
- @r2 Cr Vouchers payable | 41,000
--- @ext
# What about __@ti4 the extra $1,000__?
svg h=510
<g><rect x="162" y="0" width="186" height="24" rx="6" style="fill:var(--road)" /><path d="M174 34H336Q370 34 370 72V400Q370 438 332 438H178Q140 438 140 400V72Q140 34 174 34Z" style="fill:var(--track)" /><path d="M152 318H358V398Q358 426 330 426H180Q152 426 152 398Z" style="fill:var(--ahead)" /><rect x="152" y="318" width="206" height="5" style="fill:var(--quiet)" /><rect x="152" y="174" width="206" height="140" style="fill:var(--tint)" /><rect x="152" y="174" width="206" height="5" style="fill:var(--green)" /><text x="140" y="494" font-weight="500">Benches ordered</text></g>
<text x="402" y="114" font-weight="500">$30,000</text><text x="402" y="156" class="ax">spent</text>
<text x="402" y="240" font-weight="500">$40,000</text><text x="402" y="282" class="ax">on order</text>
<text x="402" y="366" font-weight="500">$30,000</text><text x="402" y="408" class="ax">free</text>
<g data-at="e1" data-fx="fade"><rect x="782" y="0" width="186" height="24" rx="6" style="fill:var(--road)" /><path d="M794 34H956Q990 34 990 72V400Q990 438 952 438H798Q760 438 760 400V72Q760 34 794 34Z" style="fill:var(--track)" /><path d="M772 321.6H978V398Q978 426 950 426H800Q772 426 772 398Z" style="fill:var(--ahead)" /><rect x="772" y="321.6" width="206" height="5" style="fill:var(--quiet)" /><text x="760" y="494" font-weight="500">Benches delivered</text></g>
<g data-at="e1" data-fx="fade"><text x="1022" y="187.8" font-weight="500" hl="e2">$71,000</text><text x="1022" y="229.8" class="ax">spent</text></g>
<g data-at="e1" data-fx="fade"><text x="1022" y="367.8" font-weight="500" hl="e3">$29,000</text><text x="1022" y="409.8" class="ax" hl="e4">free</text></g>
```

In the ledger, the order gets an entry, and it goes in at [ti1] the estimated cost. [o1] Debit [o1b] encumbrances for the [o1c] $40,000, [o2] and credit [o2b] the reserve for encumbrances. [o3] Some books call that credit [o4] budgetary fund balance, reserved for encumbrances. [nt] Just remember, an order is [ti2] not spending yet. [n1] It isn't [n1b] an expenditure, [n1c] because no benches have come. [n2] And it isn't [n2b] a liability, [n2c] because the city doesn't owe anybody anything yet. [inv] Then the benches arrive, with a bill for $41,000. Now there are [ti3] two things to do. [u1] First, turn the order around, at the [u1b] $40,000 [u2] that it went in at. [r1] Then record [r1b] the expenditure, at the [r1c] $41,000 [r2] on the bill. So the estimate comes out, and the actual cost goes in. [ext] What about [ti4] the extra $1,000? You don't need an entry for it. [e1] Parks has now spent [e2] $71,000, and only [e3] $29,000 is free, instead of $30,000. So the extra just came out of [e4] what was free.

## Only part of it arrives (part)

```screen
# Ten picnic tables, and __@ti1 only six arrive__
blocks 10 ;; Table 1 | Table 10
- @six green 6
- @four gray 4
table At an estimated __@s0 $900 each__ | Amount
- @s1 Ordered, 10 × $900 | ((@s1b $9,000))
- @s2 Arrived, 6 × $900 | ((@s2b (5,400)))
- (total) @s3 Still set aside, 4 × $900 | ((@s3b $3,600))
--- @bil
# Two numbers for __@ti2 the same six tables__
[left 34]
image partial-delivery 1:1 w=400
[right]
table Six tables | Amount | Where it goes
- @v1 Estimate | ((@v1b $5,400)) | @v1c Out of __@v1d encumbrances__
- @v2 Bill | ((@v2b $5,700)) | @v2c Into __@v2d expenditures__
--- @can
# What if the city __@ti3 cancels the rest__?
[left 40]
image jar-plain 1:1 w=430
[right]
big @c1 Turn around the last __@c1b $3,600__
list plain
- @c2 That money is __@c2b* free again__
- @c3 __@c3b=yellow No expenditure__ for a table // that never comes
```

Orders don't always come all at once. Parks also orders ten picnic tables, and expects them to cost [s0] $900 each. [s1] So it sets aside [s1b] $9,000. [six] Then [ti1] only six of them arrive. How much of the order do you turn around? [s2] Just what those six were supposed to cost. Six times $900 is [s2b] $5,400. [four] The other four are still on order, [s3] so [s3b] $3,600 stays set aside. [bil] But the bill says $5,700. So now you have two numbers for [ti2] the same six tables, and each has its place. [v1] The estimate, [v1b] $5,400, [v1c] comes out of [v1d] encumbrances. [v2] The bill, [v2b] $5,700, [v2c] goes into [v2d] expenditures. [can] And what if the city [ti3] cancels the last four? [c1] Then it turns around the last [c1b] $3,600, too, [c2] and that money is [c2b] free again. [c3] There's [c3b] no expenditure for a table that never comes.

## What happens on December 31 (close)

```screen
# At year-end, __@ti1 the plan comes back out__
[left 34]
image books-close 1:1 w=400
[right]
journal Close the budget
- @k1 Dr Appropriations | ((@k1b 2,980,000))
- @k2 Dr Budgetary fund balance | ((@k2b 70,000))
- @k3 Cr Estimated revenues | ((@k3b 3,050,000))
text @k4 The real accounts are __@k4b closed on their own__
--- @op
# Four tables are __@ti2 still on order__
[left 36]
image lapsing-budget 1:1 w=420
[right]
big @op1 Does the permission // to spend __@op1b lapse__?
list plain
- @op2 __@op2b* Yes__: take the encumbrance out, // and set it up again next year
- @op3 __@op3b* No__: leave it open
--- @fb
# In the financial statements: __@ti3 fund balance__
list plain
- (x@f1) Not __@f1b=yellow* an expenditure__
- (x@f2) Not __@f2b=yellow* a liability__
text @cl Restricted, committed, or assigned
journal The four tables, inside fund balance
- @f3 Dr Fund balance, unassigned | 3,600
- @f4 Cr Fund balance, __@f4b* assigned__ | ((@f4c 3,600))
```

At year-end, the budget has done its job, so [ti1] the plan comes back out of the books. [k1] Debit appropriations for the final [k1b] $2,980,000, [k2] debit budgetary fund balance for the [k2b] $70,000, [k3] and credit estimated revenues for the [k3b] $3,050,000. [k4] The real revenues and expenditures are [k4b] closed on their own, to the real fund balance. [op] Then there are the four tables that are [ti2] still on order. [op1] In most places, the permission to spend will [op1b] lapse at year-end. That means it runs out. [op2] If it [op2b] does, and the city still wants the tables, it takes the encumbrance out, and sets it up again next year, against the new budget. [op3] If it [op3b] doesn't, the encumbrance just stays open. [fb] So where are those tables in the financial statements? [f1] They aren't [f1b] an expenditure, [f2] and they aren't [f2b] a liability. They're inside [ti3] fund balance, though you won't see a line called encumbrances. [cl] The money stays in the class that it belongs to: restricted, committed, or assigned. [f3] For ordinary General Fund money, [f4] it's usually [f4b] assigned, which means that the city plans to use it for something. So [f4c] $3,600 moves there.

## Did the city keep to its budget? (report)

```screen
# A __@ti1* budgetary comparison schedule__
[left 36]
image report 1:1 w=400
[right]
list plain
- @q1 __@q1c The General Fund__ needs one
- @q2 So does a major special revenue fund with // __@q2c a legally adopted annual budget__
- @q3 It goes in // __@q3b* required supplementary information__
--- @tb
# It has to show __@ti2* two differences__
table Parks department | Amount
- @b1 Original budget | ((@b1b $90,000))
- @v1 __@v1b The council's change__ | ((@v1c 10,000))
- (total) @b2 Final budget | ((@b2b $100,000))
- @b3 Actual | ((@b3b 80,300))
- (total) @v2 __@v2b Under the final budget__ | ((@v2c $19,700))
text @v3 A significant difference? __@v3b The notes explain it__
--- @bas
# Why does it say __@ti3 $80,300__?
[left 32]
image two-books 1:1 w=370
[right]
table Parks department | Amount
- @g0 Spent, after the benches | ((@g0b $71,000))
- @g1 The bill for six tables | ((@g1b 5,700))
- (total) @g2 Under GAAP | ((@g2b $76,700))
- @g3 Four tables on order | ((@g3b 3,600))
- (total) @g4 On the __@g4b* budgetary basis__ | $80,300
text @rec Show __@rec2 a reconciliation__
```

People want to know if the city kept to its budget. So the annual report has [ti1] a budgetary comparison schedule. [q1] [q1c] The General Fund needs one. [q2] So does each major special revenue fund, if it has [q2c] an annual budget that was adopted by law. [q3] It isn't a basic statement. It comes after them, in [q3b] required supplementary information. [tb] Here's what it says about parks, and it has to show [ti2] two differences. [b1] The original budget was [b1b] $90,000. [v1] In June, [v1b] the council added [v1c] $10,000. [b2] That made the final budget [b2b] $100,000. [b3] The actual amount is [b3b] $80,300, [v2] so parks came in [v2b] under its final budget, by [v2c] $19,700. [v3] If a difference is significant, [v3b] the notes have to explain it. [bas] But why does it say [ti3] $80,300? [g0] After the benches, parks had spent [g0b] $71,000. [g1] Add the bill for the tables, [g1b] $5,700. [g2] So under GAAP, it's [g2b] $76,700. [g3] The rest is the [g3b] $3,600 that's still on order. Bear City's budget counts an open order as if it were spent, [g4] so the actual column follows the same rule. That's called [g4b] the budgetary basis. [rec] When it doesn't match GAAP, the city has to [rec2] show how to get from one to the other.

## Estimate or actual? (recap)

```screen
# __@ti1* Estimate__ for the order, __@ti2* actual__ for the bill
recap
- @r1 :landmark: The budget is adopted | @r1b Debit __@r1c* estimated revenues__, // credit __@r1d* appropriations__
- @r2 :pencil: The budget is changed | @r2b Record __@r2c* only the change__
- @r3 :clipboard-list: An order goes out | @r3b Set aside __@r3c* the estimate__
- @r4 :package: Something arrives | @r4b Estimate out, __@r4c* actual cost__ in
- @r5 :calendar: Still open at year-end | @r5b Inside __@r5c* fund balance__
```

Let's put it together. [r1] When the budget is adopted, [r1b] debit [r1c] estimated revenues, and credit [r1d] appropriations. [r2] When it's changed, [r2b] record [r2c] only the change. [r3] When an order goes out, [r3b] set aside [r3c] the estimate. [r4] When something arrives, [r4b] take its estimate out, and [r4c] put the actual cost in. [r5] And an order that's still open at year-end [r5b] is inside [r5c] fund balance. So it's [ti1] the estimate for the order, and [ti2] the actual cost for the bill.

## Where to go next (outro)

[links] So the finance office wasn't being difficult. It could see an order that the director had forgotten. [next] In the next video, four checks arrive at city hall in the same week, and we'll find out which one is really revenue.
