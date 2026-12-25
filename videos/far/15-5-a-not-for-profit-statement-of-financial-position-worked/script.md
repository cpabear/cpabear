---
number: 15.5
title: A not-for-profit statement of // financial position, worked
subtitle: Eight mistakes, three kinds
bear: checklist
question: MCQ-FAR-00765
---

## It balances, and it is wrong (hook)

```screen
# Panda Nature Center's trial balance
svg h=330
<g class="icon" transform="translate(720 10) scale(10)" style="stroke-width:0.50"><path d="M12 3v18" /><path d="m19 8 3 8a5 5 0 0 1-6 0zV7" /><path d="M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1" /><path d="m5 8 3 8a5 5 0 0 1-6 0zV7" /><path d="M7 21h10" /></g>
<g data-at="d"><text x="640" y="110" text-anchor="end" style="font-weight: 500">Debits</text><text x="640" y="172" text-anchor="end" style="font-size:52px;font-weight: 500">$1,490,000</text></g>
<g data-at="c"><text x="1040" y="110" style="font-weight: 500">Credits</text><text x="1040" y="172" style="font-size:52px;font-weight: 500">$1,490,000</text></g>
list plain
- @ok (v@ok) It balances
- @bad (x@bad) Eight things in it are wrong
```

The bookkeeper at Panda Nature Center has finished the year-end trial balance. [d] $1,490,000 of debits, [c] and $1,490,000 of credits. [ok] It balances to the dollar. [bad] And eight things in it are wrong. A trial balance only proves that debits equal credits. It can't tell you that somebody used the wrong account, or missed something completely. [title] In this video, we'll go through the year-end file, fix all eight, and finish with a statement of financial position that you could hand to a donor.

## The books, and the file (file)

```screen
# What the bookkeeper has
table tight December 31, Year 1 | Debit | Credit
- @t1 Cash | $350,000 |
- @t1 Pledge receivable | 140,000 |
- @t1 Investments | 400,000 |
- @t1 Land, buildings, and equipment, net | 600,000 |
- @t2 Accounts payable and note payable | | $280,000
- @t3 Net assets without donor restrictions | | 900,000
- @t4 Net assets with donor restrictions | | 310,000
- (total) @t4 Total | $1,490,000 | $1,490,000
--- @docs
# Eight documents, three kinds of mistakes
buckets
- @g1 An asset has the wrong amount
  - Pledge agreement
  - Broker statement
  - Deed for some land
- @g2 It is not revenue yet
  - Grant letter
  - Membership list
- @g3 It is in the wrong class
  - Endowment agreement
  - Truck invoice
  - Board minutes
```

Here are the books. To keep it short, the year's revenue and expenses are already closed into net assets. [t1] There's cash, a pledge, investments, and property. [t2] There's $280,000 owed, [t3] and net assets of $900,000 without donor restrictions, [t4] and $310,000 with them. [docs] And here's the year-end file. Eight documents, and each one shows a mistake. They come in three kinds. [g1] Some assets have the wrong amount. [g2] Some cash got recorded as revenue too early. [g3] And some money is in the wrong class of net assets. Let's fix them in that order.

## The pledge (pledge)

```screen
# A pledge is worth less than its face
stack max=140 A $140,000 pledge, due in two years
- @s1 green 100 $100,000 ;; What it is worth today
- @s2 gray 21 $21,000 ;; Discount
- @s3 dark 19 $19,000 ;; Allowance
eq @e1 $140,000 - $19,000 | @e1b **= $121,000** it expects to collect
eq @e2 $121,000 ÷ 1.1 ÷ 1.1 | @e2b **= $100,000** today, at 10%
note @cl The class was right ;; It is for a butterfly house, and it is due later: with donor restrictions.
```

First, the pledge. A donor has promised $140,000 for a butterfly house, payable in two years. The bookkeeper recorded all $140,000. [e1] But the center doesn't expect to collect $19,000 of it. [e1b] So it's really waiting for $121,000. [e2] And two years is a long wait. The center discounts its pledges at 10%, so divide by 1.1 for each year, [e2b] and that's worth $100,000 today. [s1] So the receivable should be $100,000, net of [s2] a $21,000 discount [s3] and a $19,000 allowance. Keep that order: first the money you won't collect, then the discount. [cl] The bookkeeper did get the class right. So net assets with donor restrictions go down by $40,000.

## The investments and the land (assets)

```screen
# Two assets are too low
table Document | In the books | Should be | Without donor // restrictions
- @b1 Broker statement: investments | $400,000 | @b2 $430,000 | @b3 **+ $30,000**
- @l1 Deed: donated land | $0 | @l2 $80,000 | @l3 **+ $80,000**
note @fv Both use fair value ;; The gain goes in the statement of activities, because there is no OCI.
```

Next, the broker statement. [b1] The books have the investments at cost, $400,000. [b2] At year-end, they're worth $430,000. [fv] A not-for-profit reports them at fair value, and it has no OCI, so the gain goes in the statement of activities. No donor restricted these investments, [b3] so that's $30,000 without donor restrictions. [l1] Then the deed. A neighbor gave the center some land in October, with no strings attached, and nobody recorded it. [l2] An appraiser says that it's worth $80,000. [l3] That's an asset, and a contribution without donor restrictions.

## Cash that is not revenue yet (early)

```screen
# The grant has a string attached
[left]
doc Grant letter
- @g1 Paid in advance | $40,000
- @g2 If you get accredited by June 30
- @g3 If not, send it back
[right]
list
- @g2 A barrier to get past
- @g3 A right of return
text @cond So the grant is **conditional**
text @g4 ==Refundable advance, $40,000== // A liability, not revenue
--- @m1
# The dues are for next year
[left]
doc Membership list
- Paid in December | $20,000
- @m2 Dues for Year 2
[right]
list
- @ex Members get admission and a magazine
- @ex2 Worth about what they pay
text @ex3 So the dues are an **exchange**
text @m3 ==Dues received in advance, $20,000== // A liability, not revenue
```

Now two that the bookkeeper put in revenue. [g1] A foundation sent $40,000 in advance on a grant. [g2] But the center only gets to keep it if it's accredited by June 30, [g3] and if it isn't, it has to send the money back. That's a barrier and a right of return, [cond] so it's conditional. [g4] It isn't revenue yet. It's a refundable advance, which is a liability. [m1] And in December, members paid $20,000 of dues, [m2] for Year 2. [ex] The dues buy admission and a magazine, [ex2] worth about what the members pay, [ex3] so it's an exchange, and the center hasn't earned any of it. [m3] That's a liability, too. Together, they take $60,000 out of net assets without donor restrictions.

## Money in the wrong class (classes)

```screen
# Three amounts have to cross over
svg h=560
<text x="650" y="38" text-anchor="middle" style="font-weight: 500">Without donor restrictions</text>
<text x="1370" y="38" text-anchor="middle" style="font-weight: 500">With donor restrictions</text>
<path class="gr" d="M0 68H1680" fill="none" />
<g data-at="e1"><text x="0" y="152" style="font-weight: 500">Endowment</text><text x="0" y="198" class="ax">A gift to keep forever</text></g>
<g data-at="e2"><text x="1010" y="142" text-anchor="middle">$150,000</text><path d="M650 170H1370M1352 156L1370 170L1352 184" fill="none" style="stroke:var(--text);stroke-width:4;stroke-linecap:round;stroke-linejoin:round" /></g>
<g data-at="t1"><text x="0" y="312" style="font-weight: 500">Truck</text><text x="0" y="358" class="ax">In service since May</text></g>
<g data-at="t2"><text x="1010" y="302" text-anchor="middle">$50,000</text><path d="M1370 330H650M668 316L650 330L668 344" fill="none" style="stroke:var(--text);stroke-width:4;stroke-linecap:round;stroke-linejoin:round" /></g>
<g data-at="b1"><text x="0" y="472" style="font-weight: 500">Land reserve</text><text x="0" y="518" class="ax">Set aside by the board</text></g>
<g data-at="b2"><text x="1010" y="462" text-anchor="middle">$75,000</text><path d="M1370 490H650M668 476L650 490L668 504" fill="none" style="stroke:var(--text);stroke-width:4;stroke-linecap:round;stroke-linejoin:round" /></g>
```

The last three don't change the total. They just put money in the right class. [e1] A family gave $150,000 in cash as a permanent endowment, and the bookkeeper recorded it without donor restrictions. [e2] Move it over. The cash needs its own line, too, because the center can't spend it. [t1] Then the truck. A donor once gave $50,000 to buy a truck, and in May the center bought one for $60,000 and put it to work. The bookkeeper recorded the truck, but not the release. [t2] So move the donor's $50,000 back, and only the $50,000. The other $10,000 was never restricted. [b1] And the board set aside $75,000 to buy more land. The bookkeeper moved that to the restricted class, [b2] so move it right back. A board isn't a donor.

## Add up the eight (total)

```screen
# The last three add up to zero
statement | Without donor // restrictions | With donor // restrictions | Total
- @r0 Before | $900,000 | $310,000 | $1,210,000
- @r1 1. Pledge | | (40,000) | (40,000)
- @r2 2. Investments | 30,000 | | 30,000
- @r3 3. Land | 80,000 | | 80,000
- @r4 4. Grant | (40,000) | | (40,000)
- @r5 5. Dues | (20,000) | | (20,000)
- @r6 (hl@z) 6. Endowment | (150,000) | 150,000 | 0
- @r7 (hl@z) 7. Truck | 50,000 | (50,000) | 0
- @r8 (hl@z) 8. Land reserve | 75,000 | (75,000) | 0
- (total) @r9 After | $925,000 | $295,000 | $1,220,000
```

Let's add them up. [r0] Start with $900,000 and $310,000. [r1] The pledge takes $40,000 from the second column. [r2] The investments [r3] and the land add to the first, [r4] and the grant [r5] and the dues come out of it. [r6] The endowment crosses one way, [r7] and the truck [r8] and the board's reserve cross the other. [r9] That leaves $925,000, and $295,000, for a total of $1,220,000. [z] Look at the last column. Moving money between classes can't change the total. Only a change in an asset or a liability can do that.

## The finished statement (statement)

```screen
# The finished statement
[left 48]
table tight Assets |
- @a1 Cash | $200,000
- @a2 Pledge receivable, net | 100,000
- @a3 Investments, at fair value | 430,000
- @a4 Cash for endowment | 150,000
- @a5 Land, buildings, // and equipment, net | 680,000
- @a6 (total) Total | $1,560,000
[right]
table tight Liabilities and net assets |
- @l1 Payables and note | $280,000
- @l2 Dues in advance | 20,000
- @l3 Refundable advance | 40,000
- @l4 (total) Total liabilities | $340,000
- @n1 Without donor restrictions | 925,000
- @n2 With donor restrictions | 295,000
- @nt (total) Total net assets | $1,220,000
- @n3 (total) Total | $1,560,000
```

And here's the statement. [a1] Cash is $200,000, because [a4] the other $150,000 belongs to the endowment, on a line of its own. [a2] The pledge is net, [a3] the investments are at fair value, [a5] and property includes the donated land. [a6] That's $1,560,000 of assets. [l1] On the other side, there's what the center already owed, [l2] plus the dues [l3] and the refundable advance. [l4] That's $340,000. [n1] Then net assets, $925,000 without donor restrictions, including the board's $75,000, [n2] and $295,000 with. [nt] The statement has to show their total, too, and it's the same $1,220,000 we just added up. [n3] So the two sides match, and this time, the amounts behind them are right.

## What to look for (recap)

```screen
# What each document is telling you
recap
- @r1 Pledge over years | @r1b Expected cash, then present value
- @r2 Investments, donated land | @r2b Fair value
- @r3 Conditional cash, next year's dues | @r3b A liability
- @r4 Endowment | @r4b Restricted, on its own cash line
- @r5 Asset put in service | @r5b Release the gift, and only the gift
- @r6 Board vote | @r6b Still without donor restrictions
```

Here's what to look for on a simulation. [r1] For a pledge that's paid over years, [r1b] take the cash you expect, and then its present value. [r2] Investments and donated land [r2b] go at fair value. [r3] Cash with a condition, and next year's dues, [r3b] are liabilities. [r4] An endowment is [r4b] with donor restrictions, and its cash gets a separate line. [r5] When the thing a gift paid for goes into service, [r5b] release the gift, and only the gift. [r6] And a board vote [r6b] never makes money restricted.

## Your turn (question)

Now you try one from the book. Another bookkeeper made four errors, and you've seen all four kinds. This time, you only want to know which one changes the total. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Only the grant changes the total
[left 50]
table fit The fix | Changes the | Total
- @t1 Board's reserve | Class | Same
- @t2 Endowment gift | Class | Same
- @t3 Release | Class | Same
- (hl@t4) @t4 Grant advance | Liabilities | **Lower**
[right]
answers
- @x1 Recording a board-designated ... ;; Back to the first class
- @x2 Recording a perpetual ... ;; Over to the second class
- @x3 Omitting the release ... ;; Out of the second class
- @ok Crediting a conditional ...
```

Moving money between classes can't change the total, so look for the error that isn't about a class. [t1] [x1] The board's reserve goes back to the class without donor restrictions. The total stays the same. [t2] [x2] The endowment gift goes to the class with donor restrictions. Again, the total stays the same. [t3] [x3] The release takes money out of one class, and puts it in the other. It's the same story. [t4] [ok] But the grant is conditional, so the money that came in early isn't revenue at all. It's a refundable advance. Liabilities go up, and total net assets go down.

## Where to go next (outro)

That's the whole statement, fixed. [links] The chapter on cpabear.com works through a bigger one, with the entry for every mistake, and it's free. [next] In the next video, a college gets two checks for the same building, and they land in different parts of the statement of cash flows. [date] See you there.
