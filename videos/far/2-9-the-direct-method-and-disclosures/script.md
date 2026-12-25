---
number: 2.9
title: Cash flows 4: the direct // method and disclosures
subtitle: From each line of the income statement to cash
bear: lantern
strip: Customers | Suppliers | Expenses | Interest | Taxes
links: Statement of Cash Flows: the chapter, practice questions, and simulations
---

## A simple question (hook)

```screen
# "How much did we pay our suppliers?"
[left 50]
statement @have The indirect method
- @in Net income | $45,000
- @in2 Depreciation | 40,000
- @in3 Other adjustments | (26,000)
- @t1 (total) Cash from operations | $59,000
[right]
statement @d1 The direct method
- @d1 From customers | $485,000
- @d2 To suppliers | [g:**(320,000)**]
- @d3 Everything else | (106,000)
- @t1 (total) Cash from operations | $59,000
```

The owner of a small eyeglass company asks a simple question. How much cash did we pay our suppliers this year? [have] You have a perfectly good statement of cash flows, and it can't tell them. [in] It starts with net income, [in2] adds back depreciation, [in3] and makes some adjustments. Suppliers aren't in there anywhere. [d1] The direct method answers the question. It shows the cash that came in from customers, [d2] and the cash that went out to suppliers, [d3] and so on. [t1] Both end at the same $59,000. [title] In this video, you'll learn how to build the direct method one line at a time, and what has to be disclosed no matter which method you use.

## The idea (idea)

```screen
# Take one income statement line at a time
table Spectacled Frame Co. | This year | <Between it and the cash
- @l1 Sales | $500,000 | < @m1 Receivables, unearned revenue
- @l2 Cost of goods sold | 300,000 | < @m2 Inventory, accounts payable
- @l3 Operating expenses | 90,000 | < @m3 Prepaid and accrued expenses
- @l4 Interest expense | 12,000 | < @m4 Interest payable
- @l5 Income tax expense | 15,000 | < @m5 Taxes payable, deferred taxes
```

This is Spectacled Frame Co. Its income statement has [l1] sales, [l2] cost of goods sold, [l3] operating expenses, [l4] interest, [l5] and taxes. Those are accrual numbers, and the direct method turns each one into cash. For each line, ask which balance sheet accounts sit between it and the cash. [m1] For sales, it's receivables and unearned revenue. [m2] For cost of goods sold, it's inventory and payables. [m3] Expenses have prepaid and accrued expenses. [m4] And interest [m5] and taxes have payables of their own. Then look at what those accounts did during the year.

## Customers (cust)

```screen
strip 1
strip done 1 @tot $485,000
# Not every sale was collected
bridge h=400 min=440 max=505 $
- @s (start) Sales | 500
- @ar dark Receivables up | -20
- @un gray Customer deposits up | +5
- @tot (total) From customers | 485
small @s In thousands of dollars. The bars start at $440.
```

Start with customers. [s] Sales were $500,000. [ar] Receivables went up by $20,000, so that much of the year's sales hasn't been collected yet. Take it off. [un] But some customers paid a deposit on frames they haven't received. That's unearned revenue, and it went up by $5,000. The cash is here, even though the sale isn't, so add it. [tot] The company collected $485,000.

## Suppliers (supp)

```screen
strip 2
strip done 2 @paid2 $320,000
# Cost of goods sold takes two steps
[left 50]
tacct Inventory
- @i1 left Start | 60,000
- @i4 left Bought | @i5! 330,000
- @i3 right Sold | 300,000
- @i2 left (total) End | 90,000
[right]
tacct Accounts payable
- @p1 right Start | 40,000
- @p2 right Bought | 330,000
- @paid left Paid | @paid2! [g:320,000]
- @p3 right (total) End | 50,000
[full]
eq @f1 300,000 + 30,000 more inventory | @f2 - 10,000 more owed | @f3 = **320,000**
```

Suppliers take two steps. The first one is, how much did we buy? The second is, how much of that did we pay for? [i1] Inventory started at $60,000 [i2] and ended at $90,000. [i3] The company sold $300,000 of it, and still ended up with $30,000 more. [i4] So it must have bought [i5] $330,000. [p1] Now go to accounts payable. It started at $40,000. [p2] Purchases added $330,000, [p3] but it ended at only $50,000. [paid] So the company paid [paid2] $320,000. Once you've seen why, you can do it in one line. [f1] Start with cost of goods sold, and add the increase in inventory. [f2] Then subtract the increase in payables. [f3] It's the same $320,000.

## Operating expenses (opex)

```screen
strip 3
strip done 3 @tot $85,000
# Depreciation gets no line at all
stack max=130 Operating expenses and depreciation: $130,000
- @w gray 90 $90,000 ;; Wages, rent, and so on
- @dep (hatch) 40 $40,000 ;; Depreciation: ==@out left out==
table
- @w2 Operating expenses, without depreciation | $90,000
- @pre Prepaid expenses went down | (2,000)
- @acc Accrued expenses went up | (3,000)
- @tot (total) Cash paid for operating expenses | $85,000
```

Now operating expenses. [w] There's $90,000 for wages, rent, and so on. [dep] There's also $40,000 of depreciation. In the indirect method, you add it back. In the direct method, you just [out] leave it out. Nobody was paid, so there's no line for it. A gain on selling equipment stays out, too. [w2] So start with the $90,000. [pre] Prepaid expenses went down by $2,000. The company used up something it had paid for last year, so this year's cash is lower. [acc] Accrued expenses went up by $3,000. That's a cost it hasn't paid yet, so take that off, too. [tot] It paid $85,000.

## Interest and taxes (inte)

```screen
strip 4
strip done 4 @tot $11,000
# Interest: take out the part that is not cash
table
- @a Interest expense | $12,000
- @b Amortization of a bond discount | (2,000)
- @c Interest payable went down | 1,000
- @tot (total) Interest paid | $11,000
--- @tax
strip 5
strip done 5 @tot2 $10,000
# Taxes work the same way
table
- @tax Income tax expense | $15,000
- @t2 Deferred tax liability went up | (4,000)
- @t3 Income taxes payable went up | (1,000)
- @tot2 (total) Income taxes paid | $10,000
```

Interest and taxes work the same way, with one extra step. Before you look at the payable, take out any part of the expense that was never cash. [a] Interest expense was $12,000. [b] $2,000 of that was amortization of a bond discount, and nobody gets a check for that. [c] Then interest payable went down by $1,000, so the company paid this year's interest and some of last year's. Add it. [tot] It paid $11,000. [tax] Now taxes. The expense was $15,000. [t2] The deferred tax liability went up by $4,000. That's expense now, but no cash yet, so subtract it. [t3] Taxes payable went up by $1,000, so subtract that, too. [tot2] The company paid $10,000.

## Same answer (same)

```screen
# The direct method has to bring the indirect one along
[left 50]
statement Operating activities
- @d From customers | $485,000
- @d2 To suppliers | (320,000)
- @d3 For operating expenses | (85,000)
- @d4 For interest | (11,000)
- @d5 For income taxes | (10,000)
- @d6 (total) Net cash provided | $59,000
[right]
statement Reconciliation
- @r Net income | $45,000
- @r2 Noncash expenses | 42,000
- @r3 Gain on equipment | (2,000)
- @r4 Operating accounts | (26,000)
- @r6 (total) Net cash provided | $59,000
```

Here's the finished section. [d] $485,000 in from customers. [d2] Then the four payments: suppliers, [d3] operating expenses, [d4] interest, [d5] and taxes. [d6] That leaves $59,000. Now, here's the catch. If you use the direct method, GAAP also wants a separate schedule that reconciles [r] net income to that same number. [r2] Depreciation and amortization, [r3] gains, [r4] changes in the operating accounts. [r6] That's the indirect method. So a company that picks the direct method ends up doing both. You'll rarely see it in practice.

## Disclosures (disc)

```screen
# What goes along with the statement
table When you use | Also show
- @m1 The direct method | A reconciliation of net income to operating cash
- @m2 The indirect method | Interest paid, and income taxes paid ;; @cap Not interest added to the cost of an asset
- @m3 Either one | Noncash investing and financing activities
--- @non
# No cash moved, but readers need to know
doc Spectacled Frame Co. ;; Noncash investing and financing activities
- @n1 Equipment acquired under a finance lease | $60,000
- @n2 Bonds converted into common stock | $50,000
note @n3 Neither one is on the statement itself ;; They go in a schedule or a note, because no cash changed hands.
```

So what has to come with the statement? [m1] With the direct method, that reconciliation. [m2] With the indirect method, it's the two numbers you can't see: cash paid for interest, and cash paid for income taxes. You just learned how to find both. [cap] If a company added interest to the cost of a building, that part stays out of interest paid. It's an investing outflow. [m3] And with either method, you disclose the big investing and financing deals that didn't use cash. [non] Here are two. [n1] Spectacled leases new lab equipment with a finance lease. It has the equipment and it has the debt, but no cash moved. [n2] And some of its bondholders trade their bonds for stock. [n3] Leave them both off the statement, and put them in a schedule or a note.

## The whole thing on one screen (recap)

```screen
# From accrual to cash
recap
- @r1 From customers | @r1b Sales - receivables + unearned
- @r2 To suppliers | @r2b COGS + inventory - payables
- @r3 Operating expenses | @r3b Add prepaids, subtract accruals
- @r4 Interest and taxes | @r4b Noncash part out first
- @r5 Noncash deals | @r5b Disclosed, not reported
```

Here it is on one screen. [r1] Cash from customers [r1b] is sales, minus the increase in receivables, plus the increase in unearned revenue. [r2] Cash to suppliers [r2b] is cost of goods sold, plus the increase in inventory, minus the increase in payables. [r3] For operating expenses, [r3b] leave out depreciation, add the increase in prepaids, and subtract the increase in accruals. If an account went down, flip the sign. [r4] For interest and taxes, [r4b] take out the noncash part first. [r5] And noncash deals [r5b] are disclosed, not reported on the statement.

## Your turn (question)

Now you try one. This question is from the book. Panda Industries wants to know how much cash it paid to suppliers. One of the numbers in the list is there to distract you. And watch the direction that accounts payable moved. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Panda: $955,000
[left 52]
table
- @a1 Cost of goods sold | $900,000
- @a2 Increase in inventory | 40,000
- @a3 (total) Purchases | $940,000
- @a4 Decrease in accounts payable | 15,000
- @ok (double) Paid to suppliers | $955,000
[right]
answers
- @w1 $875,000 ;; Subtracts the inventory
- @w2 $925,000 ;; Subtracts the drop in payables
- @w3 $940,000 ;; Stops at purchases
- @ok $955,000
```

Two steps. [a1] Cost of goods sold is $900,000. [a2] Inventory went up by $40,000, so Panda bought more than it sold. [a3] Purchases were $940,000. [a4] Accounts payable went down by $15,000. Panda paid for everything it bought, and then paid off some of last year's bills, too. So add it. [ok] That's $955,000. The $25,000 increase in receivables was the distraction. It belongs with customers. Now the wrong answers. [w1] $875,000 subtracts the inventory instead of adding it. [w2] $925,000 subtracts the decrease in payables. [w3] And $940,000 is what Panda bought, not what it paid.

## Where to go next (outro)

That's the direct method, and the last piece of the statement of cash flows. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on this exact skill. [next] In the next video, we'll turn to the notes: what they have to say, and how to check them against the statements. [date] See you there.
