---
number: 4.2
title: The cash budget: // which month needs the loan?
subtitle: Sales can grow while the cash runs out
bear: piggy
question: MCQ-BAR-00187
---

## A record month (hook)

```screen
# A record month, and not enough cash
[left 50]
image toys 1:1 w=440
[right]
table Moon Bear's budget | November
- @s Sales, up a third | $160,000
- (hl@c2) @c Cash at the end | $7,000
```

Moon Bear Toys makes wooden toys. [s] In November, it expects to sell $160,000 of them. That's up a third from October, and it's a record. It'll make a profit, too. So the owner is thinking about a bonus. [c] But look at what the bank account will say at the end of the month. $7,000. That's not enough to run the place. [c2] And it's not because something went wrong. It's because everything went right. [title] In this video, we'll build a cash budget, month by month, and we'll find out which month needs a loan, how big it has to be, and what it costs to pay it back.

## When do the sales turn into cash? (collect)

```screen
# October's sales come in over two months
stack @s max=120 October's sales: $120,000
- @a green 48 $48,000 ;; October, 40%
- @b gray 66 $66,000 ;; November, 55%
- @c (hatch) 6 $6,000 ;; Never
table Cash collected | October | November | December
- @r1 From this month, 40% | $48,000 | $64,000 | $80,000
- @r2 From last month, 55% | 55,000 | 66,000 | 88,000
- (total) @r3 Collected | $103,000 | $130,000 | $168,000
```

In the last video, we budgeted sales, and production, and what to buy. None of that was cash yet. So let's start with the money coming in. [s] Moon Bear sells to toy stores, and they take a while to pay. Take October's sales, $120,000. [a] 40% comes in right away, in October. [b] 55% comes in the next month. [c] And 5% never comes in at all. So for any month, you collect from two months of sales. [r1] In November, it gets 40% of November's $160,000, [r2] and 55% of October's $120,000. [r3] Together, that's $130,000. December works the same way, with sales of $200,000. Where's the 5%? It's nowhere. It's an expense on the income statement, but in a cash budget, it just doesn't show up.

## What goes out, and when (pay)

```screen
# The toys for December get paid for in November
table Cash paid | October | November | December
- @p1 Toys, half of next month's sales | $80,000 | @p1b $100,000 | $80,000
- @p2 Operating costs | 45,000 | 45,000 | 45,000
- (total) @p3 Paid | $125,000 | $145,000 | $125,000
note @d Operating costs are $50,000 on the income statement ;; @d2 $5,000 of it is depreciation
```

Now, the money going out. Moon Bear has to make the toys before it can sell them. So every month, it pays for the wood, and the paint, and the wages for the next month's toys. That comes to half of next month's sales. [p1] In October, it pays for November's toys, $80,000. [p1b] In November, it pays for December's, and those are the big one. $100,000. [d] Then there are the operating costs. They're $50,000 a month on the income statement. [d2] But $5,000 of that is depreciation, and nobody writes a check for depreciation. [p2] So the cash part is $45,000. [p3] In November, it pays out $145,000. And we just saw that it only collects $130,000. The record month pays for the month after it.

## Where does each month end? (run)

```screen
# November falls below the minimum
[left 70]
table  | October | November
- @b Beginning cash | $44,000 | @b2 $22,000
- @c Collected | 103,000 | @c2 130,000
- @p Paid | (125,000) | @p2 (145,000)
- (total) @e Before any loan | $22,000 | @e2 $7,000
note @m Moon Bear wants at least $20,000 on hand ;; @m2 Compare with the minimum, not with zero
[right]
image city-bond 1:1 w=360
```

Put them together, and go one month at a time. [b] October starts with $44,000. [c] Add what's collected, [p] take away what's paid, [e] and it ends with $22,000. [b2] That's where November starts. [c2] It collects $130,000, [p2] it pays $145,000, [e2] and it's down to $7,000. That's still a positive number, so is it fine? [m] No, because Moon Bear wants at least $20,000 on hand at the end of every month. If a store pays late, it still has to make payroll. [m2] So you compare with the minimum, and not with zero. This is the line where most of the mistakes happen.

## How big a loan? (loan)

```screen
# Short $13,000, so it borrows $15,000
svg h=580
<column x="130" y="120" width="260" height="330" class="gray" data-at="o" /><text data-at="o" x="260" y="508" text-anchor="middle" font-weight="500">October</text><text data-at="o" x="260" y="554" text-anchor="middle" class="ax">$22,000</text>
<column x="720" y="345" width="260" height="105" class="gray" data-at="n" /><text data-at="n" x="850" y="508" text-anchor="middle" font-weight="500">November</text><text data-at="f" x="850" y="554" text-anchor="middle" class="ax">$22,000</text><text data-at="n" x="1010" y="410" class="ax">$7,000 before any loan</text>
<path data-at="c" data-fx="fade" d="M850 158V337" stroke="var(--text)" stroke-width="4" /><text data-at="c" x="1010" y="237">Short $13,000</text>
<column x="720" y="120" width="260" height="222" class="green" data-at="d2" /><text data-at="d2" x="1010" y="289" font-weight="500">Borrow $15,000</text>
<path d="M90 451H1680" stroke="var(--text)" stroke-width="3" />
<path data-at="a" data-fx="fade" d="M90 150H1680" stroke="var(--quiet)" stroke-width="3" stroke-dasharray="10 10" /><g data-at="a" data-fx="fade"><text x="555" y="198" text-anchor="middle">$20,000</text><text x="555" y="244" text-anchor="middle" class="ax">Minimum</text></g>
```

So how much does it need? [o] October stays just above the minimum. [n] November ends at $7,000. [a] It wants $20,000, [c] so it's short $13,000. Can it borrow exactly that? Not from this bank. It only lends in steps of $5,000. If Moon Bear borrowed $10,000, it'd still be short. So you always round up. [d2] It borrows $15,000. Add that to the $7,000, [f] and November ends with $22,000. That's called the financing section of the cash budget. It's the same few lines every time: what you'd have before the loan, what you want, and how much you borrow. We'll say it borrows on November 1, because a question usually tells you to put the loan at the start of the month.

## December pays it back (dec)

```screen
# The loan fills November, and December pays for it
svg h=600
<column x="110" y="329" width="230" height="141" class="gray" data-at="o" /><text data-at="o" x="225" y="528" text-anchor="middle" font-weight="500">October</text><text data-at="o" x="225" y="574" text-anchor="middle" class="ax">$22,000</text>
<column x="570" y="425" width="230" height="45" class="gray" data-at="n" /><text data-at="n" x="685" y="528" text-anchor="middle" font-weight="500">November</text><text data-at="n2" x="685" y="574" text-anchor="middle" class="ax">$22,000</text>
<column x="570" y="327" width="230" height="96" class="green" data-at="n2" /><text data-at="n2" x="824" y="415" font-weight="500">$15,000 loan</text>
<column x="1140" y="152" width="230" height="318" class="gray" data-at="d" /><text data-at="d" x="1255" y="528" text-anchor="middle" font-weight="500">December</text><text data-at="d3" x="1255" y="574" text-anchor="middle" class="ax">$49,700</text>
<bar x="1140" y="52" width="230" height="98" class="hatch" data-at="d2" /><text data-at="d2" x="1394" y="90" font-weight="500">Paid back</text><text data-at="d2" x="1394" y="136" class="ax">$15,300</text>
<path d="M90 471H1680" stroke="var(--text)" stroke-width="3" />
<path data-at="m" data-fx="fade" d="M90 342H1680" stroke="var(--quiet)" stroke-width="3" stroke-dasharray="10 10" /><g data-at="m" data-fx="fade"><text x="455" y="324" text-anchor="middle">$20,000</text><text x="455" y="390" text-anchor="middle" class="ax">Minimum</text></g>
```

[m] [o] [n] [n2] So the loan fills the gap. [d] Then December comes. The stores pay for November's toys, and January's order is smaller, so there's $65,000 before any financing. That's $45,000 more than it needs. [d2] So it pays back the $15,000, with interest. At 12% a year, two months of interest is $300. [d3] It ends the year with $49,700. And notice when the interest shows up. It builds up in November and in December. But it gets paid with the loan, in December, so that's the month it goes in.

## What to do about it (why)

```screen
# The cash budget shows it months ahead
cards h=180
- @a ![working-capital-pipes] :hand-coins: Collect sooner ;; More than 40% right away
- @b ![cash] :calendar-clock: Pay later ;; 30 days from the lumber yard
- @c ![bond] :landmark: Borrow early ;; With $44,000 in the bank
```

So was it a bad plan? No. This is what growth does. You pay for the bigger month before the smaller one has finished paying you. The reason for the budget is that you can see it coming. In September, Moon Bear already knows about November. [a] So it can try to collect sooner. [b] It can ask the lumber yard for more time. [c] Or it can go to the bank now, while there's still $44,000 in the account. That's a much easier conversation than the one you'd have at the end of November.

## Your turn: May (try)

```screen
# How much should Koala borrow?
[left 60]
table tight Koala Inc., May | Amount
- @t1 Beginning cash | $18,000
- @t2 Collections | $90,000
- @t3 Costs, with $4,000 depreciation | $74,000
- @t4 A new loom, paid in cash | $40,000
- @t5 Minimum cash | $10,000
[right]
countdown Loans come in $5,000 steps
image banker 1:1 w=290
--- @go
# It borrows $15,000
[left 68]
table Koala Inc., May | Cash
- @g1 Beginning and collected | $108,000
- @g2 Operating costs, without depreciation | (70,000)
- @g3 The loom | (40,000)
- (total) @g4 Before any loan | ($2,000)
eq @g5 $10,000 + $2,000 = $12,000 short, | @g6 **so borrow $15,000**
[right]
image loan 1:1 w=380
```

You try one, with a different company. [t1] Koala starts May with $18,000, [t2] and it'll collect $90,000. [t3] Its operating costs are $74,000, and that includes $4,000 of depreciation. [t4] It's also buying a loom, for $40,000 in cash. [t5] It wants $10,000 on hand, and its bank lends in steps of $5,000, too. How much should it borrow? [stop] Stop the video here, and work it out. [pause 8] [go] [g1] It has $108,000 to work with. [g2] Take out the depreciation, and the operating costs are $70,000. [g3] The loom counts in full, all $40,000. The income statement will spread it over years, but the cash goes out now. [g4] So it ends up at $2,000 below zero. [g5] It needs $12,000 to get back up to the minimum, [g6] and that means a loan of $15,000.

## Three months of sales in one (question)

Here's one from the book. It's only the collections, but this company waits longer for its money. So May collects from three different months. Before you add anything up, write down which percentage goes with which month. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# May collects from three months
[left 54]
table Collected in May | Cash
- @a 50% of May's $400,000 | $200,000
- @b 30% of April's $360,000 | 108,000
- @c 18% of March's $300,000 | 54,000
- (total) @d Total | $362,000
[right]
answers
- @x1 $308,000 ;; Leaves out March
- @x2 $354,800 ;; Mixes up the months
- @ok $362,000
- @x3 $368,000 ;; Collects the 2%
```

[a] May pays half of its own sales, $200,000. [b] April is one month back, so it's 30%, or $108,000. [c] March is two months back, so it's 18%, or $54,000. [d] That's $362,000, [ok] and there's the answer. [x1] $308,000 stops after two months, and it forgets March. [x2] $354,800 has the right percentages on the wrong months, 30% for March and 18% for April. [x3] And $368,000 collects 20% from March. It figures that everybody pays in the end. But 2% never does, and that never goes in a cash budget. June's sales are in the question, too, and May doesn't get any of that.

## Where to go next (outro)

So when a company is growing, don't look at the profit first. Look at the month before the biggest one. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation. [next] All of this depends on the sales forecast. So in the next video, we'll make one from old records. And we'll see what one bad record can do to it. [date] See you there.
