---
number: 2.12
title: Cash flows 3: a full statement // from two balance sheets
subtitle: Find the missing number in every account
bear: journal
voice: Rob
spoken: shine
strip: Investing | Financing | Operating | Cash
links: Statement of Cash Flows: the chapter, practice questions, and simulations
---

## One change to explain (hook)

```screen
# The statement of cash flows __@ti1 explains one change__
[left 42]
image two-cash-boxes 4:3 w=580
[right]
big Between two balance sheets
list plain
- @a1 __@a1b Last year's cash__
- @a2 __@a2b This year's cash__
- @a3 The statement says // __@a3b* what happened in between__
--- @fdx
# FedEx's year, in __@ti2 three totals__
logo fedex
bridge h=430 max=15 $
- @f0 (start) Cash // at the start | ((@c0=black 6.5))
- @f1 Operating | ((@c1 +7.0))
- @f2 Investing | ((@c2 -4.1))
- @f3 Financing | ((@c3 -4.0))
- @f4 Exchange // rates | +0.1
- @f5 (total) Cash // at the end | ((@c5=black 5.5))
small In billions of dollars. Rounded, from FedEx's Form 10-K for fiscal 2025.
--- @pln
# The change in an account is __@ti3 not the cash__
logo fedex
[left 40]
image cargo-plane 1:1 w=480
[right]
big @p1 It spent __@p1c $4.1 billion__ // on property and equipment
list plain
- @p2 The account rose by only __@p2c=yellow $3.2 billion__
- @p3 So __@p3b* something else__ ran through it
small FedEx's Form 10-K for fiscal 2025. The $3.2 billion is the change in property and equipment, at cost.
```

A statement of cash flows [ti1] explains one change: how [a1] [a1b] last year's cash became [a2] [a2b] this year's cash. [a3] And you can work out [a3b] everything in between from two balance sheets and a few facts. [fdx] Here's FedEx, in the year that ended in May 2025. [f0] It started with [c0] $6.5 billion of cash. [f1] Its operations brought in [c1] $7 billion. [f2] It used [c2] $4.1 billion for investing, [f3] and about [c3] $4 billion for financing. [f4] Exchange rates added a little, [f5] and it ended with [c5] $5.5 billion. [ti2] Three totals explain almost the whole year. [pln] But finding the numbers behind those totals takes some care. [p1] That year, FedEx spent [p1c] $4.1 billion on planes, trucks, and other property. [p2] On its balance sheet, the cost of its property and equipment rose by only [p2c] $3.2 billion. The change in an account [ti3] isn't the cash. [p3] Something else [p3b] ran through it, and your job is to find out what. [title] In this video, we'll see [why] what two balance sheets can tell you, and [have] meet a company that makes kayaks. Then we'll fill in its statement: [equip sale] investing, [debt divs] financing, and [oper] operating. [stmt] We'll check the total, and then [seller] change one fact.

## What two balance sheets can tell you (why)

```screen
# A balance sheet __@ti1 always balances__
[left 40]
image scale 1:1 w=480
[right]
big @e1 Cash + other assets
big @e2 = liabilities + equity
text @e3 If cash changed, // __@e3b* something else changed__, too
--- @tbl
# Each account __@ti2 points to cash__
table When this goes up | Cash goes | Because
- @r1 Another asset | __@r1b=yellow Down__ | Money went into it
- @r2 A liability | __@r2b Up__ | Someone lent it, or is waiting
- @r3 Equity | __@r3b Up__ | A profit, or money from owners
text @r4 Explain every other change, and you have explained __@r4b* cash__
--- @plan
# So here is __@ti3 the plan__
svg h=430
<trail y="268" stops="s1 150, s2 470, s3 790, s4 1110, s5 1430" />
<g data-at="s1"><picture name="checklist" x="150" y="220" width="190" height="190" /><text class="sm" x="150" y="332" text-anchor="middle">List every<tspan x="150" dy="42">change</tspan></text></g>
<g data-at="s2"><picture name="kayak-mold" x="470" y="220" width="190" height="190" /><text class="sm" x="470" y="332" text-anchor="middle">Investing</text></g>
<g data-at="s3"><picture name="bank" x="790" y="220" width="190" height="190" /><text class="sm" x="790" y="332" text-anchor="middle">Financing</text></g>
<g data-at="s4"><picture name="kayak-buyer" x="1110" y="220" width="190" height="190" /><text class="sm" x="1110" y="332" text-anchor="middle">Operating</text></g>
<g data-at="s5"><picture name="scale" x="1430" y="220" width="190" height="190" /><text class="sm" x="1430" y="332" text-anchor="middle">Check<tspan x="1430" dy="42">the total</tspan></text></g>
```

What can they tell you? Start with this: [ti1] a balance sheet always balances. [e1] Cash and the other assets [e2] equal liabilities plus equity. [e3] So if cash changed, [e3b] something else on the page changed with it. [tbl] And each account [ti2] tells you which way cash went. [r1] When another asset goes up, cash goes [r1b] down, because money went into that asset. [r2] When a liability goes up, cash goes [r2b] up. Somebody lent the company money, or is still waiting to be paid. [r3] And when equity goes up, cash goes [r3b] up, too, from a profit, or from the owners. [r4] So explain every other change, and you've explained [r4b] cash. [plan] That gives us [ti3] a plan. [s1] List every change. [s2] Do investing, [s3] and financing, first, because that's where numbers are missing. [s4] Operating takes what's left. [s5] And at the end, the total has to match the change in cash.

## Sun Bear Co.'s two balance sheets (have)

```screen
# __@ti1 Sun Bear Co.__ makes kayaks
[left 40]
image kayak-shop 1:1 w=500
[right]
big Its cash
list plain
- @h1 Last year: __@h1b $40,000__
- @h2 This year: __@h2b $66,000__
- @h3 To explain: __@h3b* $26,000__
--- @bott
# Write __@ti2 the end__ first
[left 54]
statement Statement of cash flows
- @x4 __@x4b* Operating activities__ | ?
- @x4 __@x4c* Investing activities__ | ?
- @x4 __@x4d* Financing activities__ | ?
- @x1 (total) Increase in cash | $26,000
- @x2 Cash, January 1 | 40,000
- @x3 (double) Cash, December 31 | $66,000
[right]
image two-cash-boxes 4:3 w=520
--- @lst
# Then __@ti3 list the change__ in every other account
[left 49]
table tight Assets | Last // year | This // year | Change
- @l1 Receivables | 50 | 62 | 12
- @l1 Inventory | 70 | 64 | (6)
- @l2 Equipment | 300 | 380 | 80
- @l2 Depreciation | (90) | (105) | (15)
[right]
table tight Liabilities // and equity | Last // year | This // year | Change
- @l3 Accounts payable | 45 | 52 | 7
- @l3 Dividends payable | 5 | 10 | 5
- @l4 Note payable | 120 | 130 | 10
- @l5 Stock and APIC | 150 | 170 | 20
- @l5 Retained earnings | 50 | 105 | 55
[full]
text @l6 Nine changes, and each one gets __@l6b* explained once__
small In thousands of dollars. APIC: additional paid-in capital. Depreciation: the accumulated balance.
--- @fac
# And here are __@ti4 the facts__ for the year
cards h=165
- @f1 ![coins] Net income ;; __@f1w $80,000__
- @f1b ![kayak-mold] Depreciation ;; __@f1x $45,000__ of expense
- @f2 ![old-press] Old machine sold ;; Cost __@f2w $50,000__, // less __@f2x $30,000__
- @f2c ![cash] Cash from it ;; __@f2y $26,000__
- @f3 ![bank] Borrowed ;; __@f3w $40,000__, a note
- @f4 ![shares] New stock ;; __@f4w All sold for cash__
```

Our company is [ti1] Sun Bear, and it makes kayaks. [h1] Its cash went from [h1b] $40,000 [h2] to [h2b] $66,000. [h3] So the statement has to explain [h3b] $26,000. [bott] Start by writing down [ti2] the end of the statement, because you already have it. [x1] An increase of $26,000, [x2] the $40,000 it started with, [x3] and the $66,000 at the end. [x4] Our job is the three totals above: [x4b] operating, [x4c] investing, [x4d] and financing. [lst] Next, [ti3] list the change in every other account. [l1] Receivables and inventory. [l2] Equipment, and its depreciation. [l3] Two payables. [l4] The note. [l5] And in equity, the stock, and retained earnings. [l6] That's nine changes, in thousands, and we'll explain [l6b] each one once. [fac] We also get [ti4] a few facts. [f1] Sun Bear earned [f1w] $80,000 [f1b] after [f1x] $45,000 of depreciation. [f2] It sold an old machine that had cost [f2w] $50,000, with [f2x] $30,000 of depreciation on it, [f2c] for [f2y] $26,000 in cash. [f3] It borrowed [f3w] $40,000 on its note. [f4] And [f4w] all of its new stock was sold for cash.

## Equipment: find the missing number (equip)

```screen
strip 1
# Equipment went up by __@ti1 $80,000__
cards h=280
- @k1 ![kayak-mold] __@k1+0.3 New machines came in__ ;; Cost: not given
- @k2 ![old-press] __@k2+0.3 An old one went out__ ;; Its full cost: $50,000
text @k3 The $80,000 is only __@k3b=yellow* what is left of the two__
--- @acc
strip 1
# Draw __@ti2 the T account__, and solve it
[left 56]
tacct Equipment
- @beg left Start | 300,000
- @buy left Bought | @buy2! ((@buy2+0.3 130,000))
- @sold right Sold | 50,000
- @endb left (total) End | 380,000
[right]
list plain
- @m1 Nothing bought: __@m1b $250,000__
- @m2 But it is at __@m2b $380,000__
- @buy So it bought __@buy2+1.2* $130,000__
--- @dep
strip 1
# Its depreciation works __@ti3 the same way__
[left 56]
tacct Accumulated depreciation
- @d1 right Start | 90,000
- @d2 right Expense | 45,000
- @d3 left Sold | 30,000
- @d4 right (total) End | 105,000
[right]
list plain
- @d5 This change is // __@d5b* explained__, too
- @d6 On the exam, any of these // __@d6b can be the missing one__
```

[ti1] Equipment went up by $80,000. Is that what Sun Bear spent? [k1] No. New machines came in, [k2] but an old one went out, at its full cost of $50,000. [k3] The $80,000 is only [k3b] what's left of the two. [acc] When a number is missing, draw [ti2] the T account, and solve it. [beg] Equipment starts at $300,000, [endb] and ends at $380,000. [sold] The old machine takes out $50,000. [m1] With nothing bought, the account would be down to [m1b] $250,000. [m2] But it's at [m2b] $380,000. [buy] So Sun Bear must have bought [buy2] $130,000 of equipment. That's the number for the statement. [dep] Its depreciation works [ti3] the same way. [d1] It starts at $90,000. [d2] This year's expense adds $45,000. [d3] The old machine takes its $30,000 with it, [d4] and that leaves $105,000. [d5] It fits, so [d5b] that change is explained, too. [d6] On the exam, any of these four [d6b] can be the one that's missing.

## The sale, the gain, and investing (sale)

```screen
strip 1
# Here is the sale, __@ti1 as an entry__
[left 64]
journal The old machine is sold
- @e1 Dr __@e1b Cash__ | 26,000
- @e2 Dr __@e2b Accumulated depreciation__ | 30,000
- @e3 Cr __@e3b Equipment__ | 50,000
- @e4 Cr __@e4b* Gain on sale of equipment__ | 6,000
[right]
image old-press 1:1 w=400
--- @prt
strip 1
# The cash is __@ti2 one payment__, and it is all investing
stack max=26000 __@g0 $26,000__ came in
- @g1 gray 20000 __@g1b $20,000__ ;; What the books carried it at
- @g2 green 6000 __@g2b $6,000__ ;; The gain
list plain
- @g3 __@g3b* All $26,000__ goes in investing
- @g4 The gain is in net income, too, // so it has to __@g4b=yellow* come out of operating__
--- @inv
strip done 1 @i3 -$104,000
# __@ti3 Investing__ is done
[left 56]
statement Statement of cash flows
- Operating activities | ?
- @i1 > Equipment bought | ($130,000)
- @i2 > Equipment sold | 26,000
- @i3 __@i3b* Investing activities__ | (104,000)
- Financing activities | ?
- (total) Increase in cash | $26,000
[right]
cap Changes explained
list
- (v@i5) @i5 __@i5+0.2 Equipment__
- (v@i6) @i6 __@i6+0.2 Its depreciation__
```

Now the sale, [ti1] as an entry. [e1] Debit [e1b] cash for the $26,000 that came in. [e2] Debit [e2b] accumulated depreciation, because the $30,000 leaves with the machine. [e3] Credit [e3b] equipment for its full cost, $50,000. [e4] And credit [e4b] a gain for the difference, $6,000. [prt] So what goes on the statement? [g0] The cash. [g1] $20,000 of it is [g1b] what the books carried the machine at, [g2] and [g2b] $6,000 is the gain. [g3] But it's [ti2] one payment, and [g3b] all of it is investing. [g4] The gain is in net income as well, so it'll have to [g4b] come out of operating. Otherwise, you'd count it twice. [inv] That finishes [ti3] investing. [i1] $130,000 went out for equipment, [i2] and $26,000 came in, on separate lines. [i3] So [i3b] investing used $104,000. And two changes on our list are explained: [i5] equipment, [i6] and its depreciation.

## The note and the stock (debt)

```screen
strip 2
# The note went up by $10,000, in __@ti1 two events__
[left 58]
tacct Note payable
- @beg right Start | 120,000
- @bor right Borrowed | 40,000
- @rep left Repaid | @rep2! ((@rep2+0.3 30,000))
- @endb right (total) End | 130,000
[right]
list plain
- @n1 One loan? __@n1b=yellow No__
- @bor2 It borrowed __@bor2+0.1 $40,000__
- @rep2 It repaid __@rep2+1.2 $30,000__
- @n2 Show __@n2b* both__
--- @net
strip 2
# Two kinds of cash flows __@ti2 may be shown net__
buckets h=200
- @w1 ![calendar] __@w1+0.3 Short, fast, and large__
  - @w1a Investments, loans, and debt
  - @w1b An original maturity of // __@w1c* three months or less__
- @w2 ![safe] __@w2+0.3 Held for customers__
  - @w2a Such as a bank's // __@w2b demand deposits__
--- @sixty
strip 2
# What if these were __@ti3 60-day notes__?
table Sun Bear Co. borrows with | 60-day notes | Six-month notes
- @z1 Borrowed | | __@z1b $40,000__
- @z1 Repaid | | __@z1c (30,000)__
- @y2 Net borrowings | __@y2b $10,000__ |
- @z3 (total) In financing | $10,000 | $10,000
text @z4 The total __@z4b* is the same__, and only the detail differs
--- @stk
strip 2
# The stock is __@ti4 one event__
[left 44]
image shareholders 4:3 w=560
[right]
big @q1 Common stock and APIC // went up by __@q1b $20,000__
list plain
- @q2 All of it was __@q2b sold for cash__
- @q3 So __@q3b* $20,000 came in__, // from the owners
```

Next is the note. [beg] It went from $120,000 [endb] to $130,000. [n1] So did Sun Bear borrow $10,000? [n1b] No. [bor] We know that it borrowed [bor2] $40,000. [rep] To end at $130,000, it must have paid back [rep2] $30,000. That's [ti1] two events, [n2] and the statement shows [n2b] both, on separate lines. [net] In general, cash flows are reported gross. But two kinds [ti2] may be shown net. [w1] The first is fast and large, [w1a] like some investments, loans, and debt, [w1b] with an original maturity of [w1c] three months or less. [w2] The second is money that a company only holds for its customers, [w2a] such as [w2b] the deposits in a bank. [sixty] So what if Sun Bear had borrowed with [ti3] 60-day notes? [y2] It could show one line, net borrowings of [y2b] $10,000. [z1] With six-month notes, it has to show [z1b] the $40,000 and [z1c] the $30,000. [z3] [z4] The financing total [z4b] is the same either way. [stk] The stock is [ti4] only one event. [q1] Common stock and additional paid-in capital went up by [q1b] $20,000. [q2] All of it was [q2b] sold for cash, [q3] so [q3b] $20,000 came in.

## Dividends take two accounts (divs)

```screen
strip 2
# First, find what was __@ti1 declared__
[left 58]
tacct Retained earnings
- @beg right Start | 50,000
- @ni right Income | 80,000
- @dec left Declared | @dec2! ((@dec2+0.3=black 25,000))
- @endb right (total) End | 105,000
[right]
list plain
- @t1 No dividends: __@t1b $130,000__
- @t2 But it is at __@t2b $105,000__
- @dec So it declared // __@dec2+1.2 $25,000__
--- @dcl
strip 2
# Declared is __@ti2 not paid__
[left 40]
image four-envelopes 1:1 w=480
[right]
list plain
- @v1 Declared: the board __@v1b makes a promise__
- @v2 Paid: __@v2b cash goes out__
- @v3 The statement wants __@v3b* what was paid__
--- @pay
strip 2
# Then, find what was __@ti3 paid__
[left 58]
tacct Dividends payable
- @p1 right Start | 5,000
- @p2 right Declared | 25,000
- @p4 left Paid | @p4b! ((@p4b+0.3 20,000))
- @p3 right (total) End | 10,000
[right]
list plain
- @p2 It owed __@p2b $30,000__
- @p3 It still owes __@p3b $10,000__
- @p4 So it paid __@p4b+1.2* $20,000__
--- @fin
strip done 2 @s5 +$10,000
# __@ti4 Financing__ is done
[left 56]
statement Statement of cash flows
- Operating activities | ?
- Investing activities | ($104,000)
- @s1 > Borrowed on the note | 40,000
- @s2 > Repaid on the note | (30,000)
- @s3 > Common stock issued | 20,000
- @s4 > Dividends paid | (20,000)
- @s5 __@s5b* Financing activities__ | 10,000
- (total) Increase in cash | $26,000
[right]
cap Changes explained
list tight
- (v) Equipment
- (v) Its depreciation
- (v@c1) @c1 Note payable
- (v@c2) @c2 Stock and APIC
- (v@c3) @c3 Retained earnings
- (v@c4) @c4 Dividends payable
```

Dividends take two accounts. [beg] Retained earnings starts at $50,000, [ni] and net income adds $80,000. [t1] With no dividends, it would be at [t1b] $130,000. [endb] [t2] But it's only at [t2b] $105,000. [dec] So Sun Bear [ti1] declared [dec2] $25,000 of dividends. [dcl] Can that go on the statement? No, because declared [ti2] isn't paid. [v1] When the board declares a dividend, it [v1b] makes a promise. [v2] The [v2b] cash goes out later, [v3] and the statement wants [v3b] what was paid. [pay] So go to the second account, dividends payable. [p1] Sun Bear owed $5,000 from last year. [p2] It declared $25,000 more, so it owed [p2b] $30,000 in all. [p3] At the end of the year, it still owed [p3b] $10,000. [p4] So it [ti3] paid [p4b] $20,000. [fin] And that finishes [ti4] financing. [s1] $40,000 borrowed, [s2] $30,000 repaid, [s3] $20,000 from the stock, [s4] and $20,000 of dividends paid. [s5] So [s5b] financing brought in $10,000, and four more changes are explained: [c1] the note, [c2] the stock, [c3] retained earnings, [c4] and dividends payable.

## What is left is operating (oper)

```screen
strip 3
# __@ti1 Three changes__ are left
cards h=240
- @o1 ![kayak-buyer] __@o1+0.3 Receivables, up $12,000__ ;; @o1b Not collected yet, // so __@o1c=yellow subtract it__
- @o2 ![canoe-rack] __@o2+0.3 Inventory, down $6,000__ ;; @o2b Sold, and not replaced, // so __@o2c add it__
- @o3 ![bills] __@o3+0.3 Payables, up $7,000__ ;; @o3b Not paid yet, // so __@o3c add it__
--- @br
strip 3
strip done 3 @b6 +$120,000
# So start from __@ti2 net income__
bridge h=400 max=135 $
- @b0 (start) Net // income | ((@b0b=black 80))
- @b1 Depre- // ciation | ((@b1b +45))
- @b2 Gain | ((@b2b -6))
- @b3 Receiv- // ables | ((@b3b -12))
- @b4 Inventory | ((@b4b +6))
- @b5 Payables | ((@b5b +7))
- @b6 (total) Operating | ((@b6b 120))
small In thousands of dollars
--- @miss
strip done 3
# __@ti3 All nine changes__ are explained
[left 46]
list
- (v) Equipment
- (v) Its depreciation
- (v) Note payable
- (v) Stock and APIC
- (v) Retained earnings
[right]
list
- (v@ms0) @ms0 Receivables
- (v@ms0+0.3) @ms0+0.3 Inventory
- (v@ms0+0.6) @ms0+0.6 Accounts payable
- (v) __@ms1b=yellow* Dividends payable__: a payable, // but __@ms2b=yellow* not an operating one__
```

So what's left on our list? [ti1] Three changes, and all of them are operating. [o1] Receivables went up by $12,000. [o1b] Customers have their kayaks, but they haven't paid yet, so [o1c] subtract. [o2] Inventory went down by $6,000. [o2b] Sun Bear sold more than it replaced, so [o2c] add. [o3] And accounts payable went up by $7,000. [o3b] That's not paid yet, so [o3c] add. [br] Now start from [ti2] net income, [b0] [b0b] $80,000. [b1] Add back [b1b] $45,000 of depreciation, which used no cash. [b2] Take out [b2b] the $6,000 gain, because that cash is already in investing. [b3] Subtract [b3b] the receivables, [b4] add [b4b] the inventory, [b5] and add [b5b] the payables. [b6] Operations brought in [b6b] $120,000. [miss] [ms0] And now [ti3] all nine changes are explained. Be careful with [ms1b] dividends payable. It's a payable, but it's [ms2b] not an operating one, and we've already used it in financing.

## The statement, and the check (stmt)

```screen
strip 4
strip done 4 @net +$26,000
# Here is __@ti1 the whole statement__
[left 52]
statement Operating activities
- @o Net income | $80,000
- Depreciation | 45,000
- Gain on the sale | (6,000)
- Increase in receivables | (12,000)
- Decrease in inventory | 6,000
- Increase in payables | 7,000
- @o2 (total) Net cash provided | $120,000
[right]
statement The three totals
- @o2 __@o2b Operating activities__ | $120,000
- @i __@ib Investing activities__ | (104,000)
- @f __@fb Financing activities__ | 10,000
- @net (total) Increase in cash | $26,000
- @c1 Cash, January 1 | 40,000
- @c2 (double) __@c2b* Cash, December 31__ | $66,000
--- @off
strip done 4
# If your total is off, __@ti3 the size is a clue__
[left 34]
image magnifier 1:1 w=420
[right]
table Off by | Look for
- @m1 __@m1b $5,000__ | @m1c The dividends __@m1d=yellow declared__
- @m2 __@m2b $6,000__ | @m2c __@m2d=yellow The gain__, left in operating
- @m3 __@m3b $14,000__ | @m3c Payables, __@m3d=yellow the wrong way__
- @m4 __@m4b $50,000__ | @m4c __@m4d=yellow The change__ in equipment
```

Here's [ti1] the whole statement. [o] Net income, and its adjustments: [o2] [o2b] operating brought in $120,000. [i] [ib] Investing used $104,000. [f] [fb] Financing brought in $10,000. [net] Together, that's an increase of $26,000. [c1] Add the $40,000 at the start of the year, [c2] and [c2b] you get $66,000, just as the balance sheet says. [off] What if your total doesn't match? Then [ti3] the size of the miss is a clue. [m1] If you're off by [m1b] $5,000, [m1c] you used the dividends [m1d] declared, not the ones paid. [m2] If it's [m2b] $6,000, [m2c] you left [m2d] the gain in operating. [m3] [m3b] $14,000 is twice $7,000, [m3c] so payables went [m3d] the wrong way. [m4] And if it's [m4b] $50,000, [m4c] you used [m4d] the change in equipment, and not what the company bought.

## Change one fact: the seller lends (seller)

```screen
strip off
# What if __@ti1 the seller__ lent the $40,000?
[left 46]
image seller-note 4:3 w=600 | @who The seller | @sun Sun Bear Co.
[right]
list plain
- @w1 Sun Bear Co. __@w1b signs a note__ // for part of a machine
- @w2 __@w2b=yellow No cash__ changes hands
- @w3 Both balance sheets are // __@w3b* exactly the same__
--- @ent
# The entry __@ti2 has no cash in it__
journal A machine, for a note
- @j1 Dr __@j1b Equipment__ | 40,000
- @j2 Cr __@j2b Note payable__ | 40,000
note @j3 A noncash investing and financing activity ;; It __@j3b=yellow stays off__ the statement, and it is __@j4* disclosed__.
--- @cmp
# A different statement, with __@ti3 the same total__
table Sun Bear Co. | Cash loan | Seller's note
- @t1 Operating | $120,000 | $120,000
- @t2 Investing | (104,000) | ((@t2b (64,000)))
- @t3 Financing | 10,000 | ((@t3b (30,000)))
- @t4 (double) Increase in cash | $26,000 | ((@t4b $26,000))
small Both columns end with the same cash, $66,000.
--- @prf
# A total that matches __@t5b=yellow* does not prove__ every line
[left 40]
image audit 1:1 w=480
[right]
list plain
- @t6 The balance sheets give you __@t6b the changes__
- @t7 The facts say __@t7b* what was cash__, // and what was not
```

Now let's change one fact: who lent the $40,000. Say that it was [who] [ti1] the seller of a new machine, and not a bank. [w1] [sun] Sun Bear [w1b] signed a note for part of the price, [w2] and [w2b] no cash changed hands. [w3] Both balance sheets are still [w3b] exactly the same. So is the statement the same, too? [ent] Look at the entry. [j1] Debit [j1b] equipment, [j2] credit [j2b] note payable. There's [ti2] no cash in it. [j3] So it [j3b] stays off the statement, and it's [j4] disclosed, as a noncash investing and financing activity. [cmp] Now compare the two. [t1] Operating doesn't change. [t2] Investing has only $90,000 of purchases, so it used [t2b] $64,000. [t3] Financing loses the $40,000 that came in, so it used [t3b] $30,000. [t4] And [ti3] the total is still [t4b] $26,000. [prf] So a total that matches [t5b] doesn't prove that every line is right. [t6] Balance sheets only give you [t6b] the changes. [t7] You need the facts to know [t7b] which of them were cash.

## The whole thing on one screen (recap)

```screen
# From two balance sheets to one statement
recap
- @r1 :factory: Equipment bought | @r1b __@z1* Solve the T account__
- @r2 :tag: Equipment sold | @r2b __@z2* All the cash__, in investing
- @r3 :landmark: Notes and bonds | @r3b Borrowed and repaid, __@z3* separately__
- @r4 :hand-coins: Dividends | @r4b What was __@z4* paid__, not declared
- @r5 :store: Operating | @r5b The changes __@z5* that are left__
- @r6 :scale: The check | @r6b It equals __@z6* the change in cash__
```

Here it is on one screen. [r1] For equipment that was bought, [r1b] [z1] solve the T account. [r2] For equipment that was sold, [r2b] put [z2] all of the cash in investing, and take the gain out of operating. [r3] For notes and bonds, [r3b] show what was borrowed and what was repaid [z3] separately. [r4] For dividends, [r4b] go from declared to [z4] paid. [r5] Operating [r5b] gets the changes [z5] that are left. [r6] And the total [r6b] has to equal [z6] the change in cash.

## Where to go next (outro)

So before you copy a change from the balance sheet, ask what happened inside the account. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation on investing, financing, and noncash activities. [next] In the next video, one number is missing from the records, and we'll work it out from the balances around it. [date] See you there.
