---
number: 3.3
title: The proof of cash
subtitle: Four columns, for the bank and for the books, that have to meet
bear: coins
voice: Boyd
spoken: shine
links: Reconciliations and Rollforwards: the chapter, practice questions, and simulations
---

## What a proof of cash checks (hook)

```screen
# A proof of cash checks __@ti1 a whole month__
cards h=210
- @c1 ![coin-jar] __@c1+0.3 Opening // balance__
- @c2 ![jar-pour] __@c2+0.3 Cash in__ ;; @c2b Receipts
- @c3 ![postbox] __@c3+0.3 Cash out__ ;; @c3b Disbursements
- @c4 ![safe] __@c4+0.3 Closing // balance__
text @c5 A bank reconciliation checks __@c5b* only the last one__
--- @on
# Oneida reconciled its bank accounts __@ti2 every month__
[left 38]
image government 1:1 w=480
[right]
big City of Oneida, New York
list plain
- @o1 For one account, the deposits in transit // were __@o1b=yellow never identified__
- @o1c The number was __@o1d=yellow* whatever made it balance__
--- @pl
# State auditors called it __@ti3=line a "plug"__
[left 38]
image puzzle-plug 1:1 w=480
[right]
big @o2 __@o2b $39,361 too high__ in June 2025
list plain
- @o3 And off by the same amount // __@o3b* every month since January__
small New York State Comptroller, City of Oneida audit 2026M-58, September 2026
```

A proof of cash is a bank reconciliation for [ti1] a whole month. It checks [c1] the balance at the start, [c2] the cash that came in, called [c2b] receipts, [c3] the cash that went out, called [c3b] disbursements, [c4] and the balance at the end. [c5] An ordinary bank reconciliation checks [c5b] only that last number. [on] Is that enough? The City of Oneida, New York, reconciled its bank accounts [ti2] every month. [o1] But for one of them, nobody had [o1b] worked out which deposits were still on their way to the bank. [o1c] The number was [o1d] whatever made the two sides agree. [pl] State auditors called it [ti3] a plug. [o2] In June 2025, it was [o2b] $39,361 too high. [o3] And the city's outside accountant said that it was off by the same amount [o3b] every month since January. [title] In this video, we'll see [agree] how a balance can be right when the month is wrong, and [rule] the rule that every item follows. We'll correct [last this] the bank's side and [new own] the company's, [meet] until they meet. Then come [record] the entries, and [years] transfers around year-end.

## Right balance, wrong month (agree)

```screen
# Grizzly Inc. runs __@ti1 a bakery__
[left 38]
image bakery 1:1 w=480
[right]
table Balance | Bank | Books
- @a1 April 1 | $25,000 | $25,000
- @a2 April 30 | ((@a2b $28,000)) | ((@a3=black $28,000))
text @a4 __@a4b Nothing was on its way__ to the bank
--- @tk
# In April, $3,000 __@ti2=yellow left and came back__
[left 38]
image sneak-back 1:1 w=500
[right]
list plain
- @t1 Someone in the office __@t1b took $3,000__
- @t2 And put it back __@t2b before April 30__
- @t3 The books show __@t3b=yellow* neither one__
--- @fc
# Four columns __@ti3* find it__
table tight April | Opening | Cash in | Cash out | Closing
- @f1 Bank | $25,000 | $48,000 | $45,000 | $28,000
- @f2 Books | 25,000 | 45,000 | 42,000 | 28,000
- @f3 (total) Difference | 0 | ((@f4 3,000)) | ((@f5 3,000)) | 0
text @f6 It says __@f7 where to look__, and not what happened
```

Take Grizzly, which runs [ti1] a bakery. [a1] It starts April with $25,000. [a2] At the end, its bank statement says [a2b] $28,000, and its books [a3] say the same. [a4] No deposits or checks [a4b] were on their way. So the balance is right. [tk] But in the middle of April, someone in the office [t1] [t1b] took $3,000 out of the account, [t2] and [ti2] put it back [t2b] before the month ended. [t3] The books show [t3b] neither one. [fc] Now use four columns. [f1] Here's the bank's April, [f2] and the books'. [f3] The two balances agree. But the cash in is off by [f4] $3,000, [f5] and so is the cash out. [ti3] That's why people do a proof of cash. [f6] It won't tell you what happened, since a bank can also make a mistake and fix it in the same month. It tells you [f7] where to look.

## Every item changes two columns (rule)

```screen
# Each row has to work __@ti1 all the way across__
bridge h=400 max=80000 $
- @q1 (start) Opening // balance | 25000
- @q2 Cash in | +48000
- @q3 Cash out | -45000
- @q4 (total) Closing // balance | ((@q4+0.4 28000))
--- @ob
# A correction never changes __@ti3=yellow only one column__
table tight April | Opening | Cash in | Cash out | Closing
- @b1 With $1,000 more in | $25,000 | __@b1b=yellow $49,000__ | $45,000 | @b2 __@b2b=yellow $29,000__
- @b3 On the statement | | | | ((@b3b $28,000))
text @q5 So change __@q6* two columns__, or none
--- @wh
# Which two? Ask __@ti2* when it happened__
svg h=420
<text x="590" y="56" text-anchor="middle" font-weight="500">Opening</text>
<text x="880" y="56" text-anchor="middle" font-weight="500">Cash in</text>
<text x="1180" y="56" text-anchor="middle" font-weight="500">Cash out</text>
<text x="1470" y="56" text-anchor="middle" font-weight="500">Closing</text>
<text x="0" y="184" hl="l0" data-at="l0">Last month's item</text>
<circle cx="590" cy="171" r="30" fill="var(--green)" data-at="l1" />
<circle cx="880" cy="171" r="30" fill="var(--green)" data-at="l2" />
<text x="1030" y="184" text-anchor="middle" data-at="l2">or</text>
<circle cx="1180" cy="171" r="30" fill="var(--green)" data-at="l2+0.4" />
<text x="0" y="344" hl="m0" data-at="m0">This month's item</text>
<circle cx="880" cy="331" r="30" fill="var(--green)" data-at="m1" />
<text x="1030" y="344" text-anchor="middle" data-at="m1">or</text>
<circle cx="1180" cy="331" r="30" fill="var(--green)" data-at="m1+0.4" />
<circle cx="1470" cy="331" r="30" fill="var(--green)" data-at="m2" />
```

Behind all of this is one rule: [ti1] each row has to work all the way across. [q1] The opening balance, $25,000, [q2] plus the $48,000 that came in, [q3] less the $45,000 that went out, [q4] has to be the closing balance: $28,000. [ob] Now add $1,000 to the cash in, and to nothing else. [b1] [b1b] The cash in is $49,000, [b2] so the row comes to [b2b] $29,000. [b3] But the balance is still [b3b] $28,000. [ti3] So a correction never changes only one column. [q5] It changes [q6] two. [wh] Which two? Ask [ti2] when it happened. [l0] An item left over from last month changes [l1] the opening balance, [l2] and one column in the middle. [m0] A new one this month changes [m1] one in the middle, [m2] and the closing balance.

## The bank's side: last month (last)

```screen
# Now June, and nothing is __@ti1 corrected yet__
table tight June | May 31 | Cash in | Cash out | June 30
- @j1 Bank | $30,000 | ((@j3 $62,000)) | $58,000 | $34,000
- @j2 Books | 29,000 | ((@j4=black 62,000)) | 55,800 | 35,200
text @j5 The cash in agrees, and __@j6=yellow* both numbers are wrong__
--- @dt
# May's $4,000 reached the bank __@ti2 in June__
timeline pad=0 0..2
- year gray 0..1 May
- year gray 1..2 June
- @d1 0.9 w=360 May 31 ;; Grizzly Inc. // records it
- @d2 1.25 w=360 June 1 ;; The bank // adds it
- @d1 span green 0.9..1.25
table Deposits in transit | May 31 | Cash in
- @d3 On May 31 | @d3 __@d3b + $4,000__ | @d4 __@d4b - $4,000__
--- @ck
# May's $5,000 of checks, paid __@ti3 in June__
[left 38]
image postbox 1:1 w=480
[right]
table Outstanding checks | Bank's side
- @k1 May 31 balance | @k1 __@k1b - $5,000__
- @k2 June's cash out | @k2 __@k2b - $5,000__
text @k3 In June's total, but __@k4* May's payments__
```

[ti1] Here's June, before we correct anything. [j1] The bank's row, [j2] and the books' row. Look at the cash in: [j3] $62,000, [j4] and $62,000. [j5] They agree, and [j6] both are wrong. Start with the bank, and what was on its way on May 31. [dt] Grizzly recorded [d1] a $4,000 deposit that day. [d2] The bank added it [ti2] on June 1. [d3] So the bank's opening balance was too low. [d3b] Add $4,000. [d4] But the bank also counted it as June's cash, and it's May's. So [d4b] subtract $4,000 from the cash in. One deposit, two corrections. [ck] The same goes for $5,000 of checks that Grizzly mailed in May, and the bank paid [ti3] in June. [k1] By May 31, that money was already spent, so [k1b] subtract it from the opening balance. [k2] And the bank has the checks in June's cash out, so [k2b] subtract them there, too. [k3] They're in June's total, but they were [k4] May's payments.

## The bank's side: this month (this)

```screen
# A June 30 deposit is __@ti1 June's cash__
[left 38]
image night-bag 1:1 w=500
[right]
big @e1 $6,000, dropped off that evening
table Deposits in transit | Bank's side
- @e2 June's cash in | @e2 __@e2b + $6,000__
- @e3 June 30 balance | @e3 __@e3b + $6,000__
--- @oc
# June's checks go __@ti2=yellow up, then down__
stack max=66000 June's cash out
- @o1 gray 58000 $58,000 ;; Paid by the bank
- @o2 green 8000 __@o2b + $8,000__
stack @o3 max=66000 June 30 balance at the bank: __@o3b $34,000__
- @o4 gray 26000 $26,000 ;; What is left
- @o5 (hatch) 8000 __@o6 - $8,000__
text @o7 When more goes out, __@o7b* less is left__
--- @bs
# The bank's side __@ti3 is done__
table tight Main account | May 31 | Cash in | Cash out | June 30
- @b1 Bank statement | $30,000 | $62,000 | $58,000 | $34,000
- @b2 Deposits, May | + 4,000 | - 4,000 | |
- @b3 Deposits, June | | + 6,000 | | + 6,000
- @b4 Checks, May | - 5,000 | | - 5,000 |
- @b5 Checks, June | | | + 8,000 | - 8,000
- @b6 (total) Bank, corrected | $29,000 | $64,000 | $61,000 | ((@b7 $32,000))
```

Now, what's on its way on June 30? [e1] That evening, Grizzly drops off $6,000. [ti1] It's June's cash, but the bank won't add it until July. [e2] So [e2b] add it to the cash in, [e3] and [e3b] to the closing balance. [oc] The checks are where people get lost. In June, Grizzly wrote $8,000 of checks that the bank hasn't paid yet. [ti2] Which way do they go? [o1] Look at June's cash out. The bank only knows about $58,000. [o2] Grizzly paid [o2b] $8,000 more, so add it. [o3] And the closing balance? The bank says [o3b] $34,000. [o5] But $8,000 of that is already spent, so [o6] subtract it, and [o4] $26,000 is left, before you add the deposit. [o7] When more goes out, [o7b] less is left. [bs] [b1] Now put it together. [b2] May's deposits: up at the start, down in the cash in. [b3] June's: up, and up. [b4] May's checks: down, and down. [b5] And June's: up in the cash out, and down at the end. [b6] Add each column, and then check the last row across. [ti3] $29,000, plus $64,000, less $61,000, is [b7] $32,000.

## The books: what the bank knew first (new)

```screen
# The bank collected a note __@ti1 for Grizzly Inc.__
[left 38]
image note-for-cash 1:1 w=500
[right]
big @g0 $2,000, from a customer
table New to the books | Books' side
- @g1 June's cash in | @g1 __@g1b + $2,000__
- @g2 June 30 balance | @g2 __@g2b + $2,000__
--- @bc
# A customer's check __@ti2=yellow came back__
[left 38]
image sad-check 1:1 w=500
[right]
table New to the books | Cash out | June 30
- @h1 Returned check | @h2 __@h2b + $800__ | @h3 __@h3b - $800__
- @h4 Bank fee | @h5 __@h5b + 100__ | @h6 __@h6b - 100__
--- @nw
# Why not take it off __@ti3 the cash in__?
statement Grizzly Inc.'s bank statement ;; June | Cash out
- @w1 > Checks and other payments | $57,100
- @w2 > __@w2+0.2=yellow Returned check__ | 800
- @w3 > Fee | 100
- @w4 (total) Total | $58,000
text @w5 The books have to put it __@w6* in the same column__
```

Now the company's side. Last month's books were right, so everything here is new in June. [g0] The bank collected $2,000 that a customer owed on a note, [ti1] and Grizzly hasn't recorded it. [g1] So [g1b] add $2,000 to the cash in, [g2] and [g2b] to the closing balance. [bc] Then a customer's $800 check [ti2] came back unpaid. [h1] The bank took that money out again, so it's [h2] [h2b] more cash out, [h3] [h3b] and less at the end. [h4] A $100 fee works the same way: [h5] [h5b] more out, [h6] [h6b] less left. [nw] But the money from that check never came. So why not take it off [ti3] the cash in? On the bank statement, [w1] the cash out has checks and other payments, [w2] and the returned check is there, too, [w3] with [w4] the fee. [w5] The books have to put it [w6] in the same column, or the two middle columns will never meet.

## The books: an error and a transfer (own)

```screen
# One check was recorded __@ti1=yellow twice__
[left 38]
image twin-checks 1:1 w=480
[right]
big @i1 $700, to a flour supplier
table Take out the second one | Books' side
- @i2 June's cash out | @i2 __@i2b - $700__
- @i3 June 30 balance | @i3 __@i3b + $700__
--- @tr
# __@ti4 $5,000 moved__, and the books __@ti2=yellow missed it__
[left 38]
image moves-cash 1:1 w=500
[right]
table A transfer | Main | Payroll
- @r3 Cash in | | @r3 __@r3b + $5,000__
- @r1 Cash out | @r1 __@r1b + $5,000__ | 
- @r2 June 30 | @r2 __@r2b - $5,000__ | @r4 __@r4b + $5,000__
```

Next, a mistake. Grizzly paid [i1] a flour supplier $700, and recorded that check [ti1] twice. The second one isn't real, so take it out. [i2] That's [i2b] $700 less cash out, [i3] and [i3b] $700 more at the end. [tr] The last item is a transfer. In June, Grizzly moved [ti4] $5,000 from its main account to its payroll account. Both banks have it, and the books [ti2] missed it. [r1] In the main account, that's [r1b] $5,000 more cash out, [r2] and [r2b] $5,000 less at the end. But the payroll account has a proof of cash of its own. [r3] There, it's [r3b] $5,000 more cash in, [r4] and [r4b] $5,000 more at the end. One transfer, four corrections.

## Do they meet? (meet)

```screen
# The company's side __@ti1 comes to the same four__
table tight Main account | May 31 | Cash in | Cash out | June 30
- @p1 Books | $29,000 | $62,000 | $55,800 | $35,200
- @p2 Note | | + 2,000 | | + 2,000
- @p3 Returned check | | | + 800 | - 800
- @p4 Fee | | | + 100 | - 100
- @p5 Recorded twice | | | - 700 | + 700
- @p6 Transfer | | | + 5,000 | - 5,000
- @p7 (total) Books, corrected | ((@p7+0.2 $29,000)) | ((@p8 $64,000)) | ((@p9 $61,000)) | ((@p10 $32,000))
--- @no
# If they do not meet, see __@ti2* which two are off__
table Off by the same amount | Where to look
- @x1 __@x1+0.2 Opening__, and one in the middle | @x1b __@x1b+0.2 Last month's lists__
- @x5 __@x5+0.2 Opening__ and __@x5+0.8 closing__ | @x5b __@x5b+0.2 An old item, still open__
- @x2 __@x2+0.2 Cash in__ and closing | @x2b __@x2b+0.2 A receipt this month__
- @x3 __@x3+0.2 Cash out__ and closing | @x3b __@x3b+0.2 A payment this month__
- @x4 __@x4+0.2 Cash in__ and __@x4+1 cash out__ | @x4b __@x4b+0.2 Money that came and went,__ // __@x4c or the wrong column__
```

[p1] Now add up the company's side. [p2] The note: up, and up. [p3] The returned check: more out, less left. [p4] The fee, the same way. [p5] The check that was recorded twice: less out, more left. [p6] And the transfer: more out, less left. [p7] That's $29,000, [p8] $64,000, [p9] $61,000, [p10] and $32,000. [ti1] They're the bank's four numbers. [no] If they weren't, see [ti2] which two are off. [x1] The opening balance, and one in the middle? [x1b] Check last month's lists. [x5] The opening and the closing balance? [x5b] An old item is still open. [x2] The cash in, and the closing balance? [x2b] Look for a receipt this month. [x3] The cash out, and the closing balance? [x3b] Look for a payment. [x4] And if only the two in the middle are off, [x4b] some money came and went, like the $3,000 in April, [x4c] or an item is in the wrong column.

## Two entries (record)

```screen
# Record __@ti1 only the company's side__
journal June 30, the first four items
- @y1 Dr __@y1+0.2 Cash, main account__ | 1,800
- @y2 Dr __@y2+0.2 Accounts receivable__ | 800
- @y3 Dr __@y3+0.2 Bank service charge expense__ | 100
- @y4 Cr __@y4+0.2 Notes receivable__ | 2,000
- @y5 Cr __@y5+0.2 Accounts payable__ | 700
--- @te
# A transfer is __@ti2=yellow* not revenue, and not an expense__
[left 38]
image coin-move 1:1 w=480
[right]
journal June 30, the transfer
- @z1 Dr __@z1+0.2 Cash, payroll account__ | 5,000
- @z2 Cr __@z2+0.2 Cash, main account__ | 5,000
--- @sh
# On the balance sheet, it is __@ti3 one number__
statement Grizzly Inc. ;; June 30 | Before | After
- @s1 > Main account | $35,200 | __@s1b $32,000__
- @s2 > Payroll account | 3,000 | __@s2b 8,000__
- @s3 (total) __@s3+0.2=arrow Cash__ | $38,200 | ((@s4 $40,000))
text @s5 The $1,800 came from __@s6 the first four items__
text @s7 The transfer __@s8* added nothing__
```

The bank's items clear without any help, so you record [ti1] only the company's side. [y1] Debit cash for $1,800, the net of the first four items. [y2] Debit accounts receivable, because that customer still owes the $800. [y3] Debit an expense for the fee. [y4] Credit notes receivable, since the note's been paid. [y5] And credit accounts payable for the $700 that came off twice. [te] The transfer gets its own entry. [z1] Debit cash in the payroll account, [z2] and credit cash in the main one. [ti2] It isn't revenue, and it isn't an expense. [sh] The balance sheet adds the accounts together, so here [ti3] it's one number. [s1] The main account goes down [s1b] to $32,000. [s2] Payroll goes up [s2b] to $8,000. [s3] Total cash was $38,200, and now it's [s4] $40,000. [s5] That's $1,800 more, all of it from [s6] the first four items. [s7] The transfer [s8] added nothing, so the statement of cash flows leaves it out.

## Transfers around year-end (years)

```screen
# A schedule of transfers has __@ti1 four dates__ for each
table tight Transfer | Out, books | In, books | Out, bank | In, bank
- @v1 1: $6,000 | __@v1b Dec. 30__ | __@v1b+0.3 Dec. 30__ | Jan. 3 | Jan. 2
- @v2 2: $9,000 | __@v5=yellow* Jan. 2__ | Dec. 31 | Jan. 4 | Jan. 3
- @v3 3: $4,000 | Dec. 31 | __@v6=yellow* Jan. 2__ | Jan. 4 | Jan. 3
text @v4 Look at __@v4b the books' two dates__ first
--- @wn
# Transfer 2 is __@ti2=yellow in both accounts__
timeline pad=0 0..8
- year gray 0..4 Year 1
- year gray 4..8 Year 2
- @w1 3 w=400 December 31 ;; Into payroll
- @w2 5.6 w=400 January 2 ;; Out of main
- @w1 span green 3..5.6
text @w3 On December 31, cash is __@w3b $9,000 too high__
--- @wm
# Transfer 3 is __@ti3=yellow in neither one__
timeline pad=0 0..8
- year gray 0..4 Year 1
- year gray 4..8 Year 2
- @w4 3 w=400 December 31 ;; Out of main
- @w5 5.6 w=400 January 2 ;; Into payroll
- @w4 span gray 3..5.6
text @w6 On December 31, cash is __@w6b $4,000 too low__
--- @fx
# Together, cash is __@ti6=yellow $5,000 too high__
table Move the late side into December | Main | Payroll | Total cash
- @fx1 Transfer 2: __@fx1b the payment__ | ((@fx1c=black -$9,000)) | | -$9,000
- @fx2 Transfer 3: __@fx2b the receipt__ | | ((@fx2c=black +$4,000)) | +$4,000
- @fx3 (total) The correction | -$9,000 | +$4,000 | ((@fx3b -$5,000))
text @fx4 A list that stops on December 31 __@fx5=yellow* misses both__
--- @ac
# Acreage's cash __@ti4=yellow did not stay__
[left 38]
image visiting-cash 1:1 w=500
[right]
big @a1 __@a1b About $4.2 million__
list plain
- @a2 December 26, 2019: it __@a2b came in__
- @a3 January 3, 2020: it __@a3b went back__
- @a4 The SEC called it __@a4b=line "a round-trip transfer of cash"__
small SEC order in the matter of Acreage Holdings, January 10, 2025
--- @cc
# It made December 31 __@ti5=yellow look better__
[left 50]
columns h=380 $M
- @c1 gray Without it | 26.5
- @c2 green With it | 30.7
[right]
list plain
- @c3 It never reached // the __@c3b published statements__
- @c4 Look at __@c4b* January__, too
small Acreage's own records, in millions, December 31, 2019. It settled without admitting or denying the findings.
```

Around year-end, list every transfer with [ti1] four dates: when it went out and when it came in, in the books and at the bank. [v4] Look at [v4b] the books' two dates first. [v1] In the first transfer, [v1b] both are in December, so cash is right. [v2] The second one goes out [v5] on January 2, [v3] and the third comes in [v6] on January 2. [wn] Where's the second transfer on December 31? [w1] It's already in payroll, [w2] and it hasn't left the main account. [ti2] It's in both, [w3] so cash is [w3b] $9,000 too high. [wm] The third one is the other way around. [w4] It has left the main account, [w5] and it isn't in payroll yet. [ti3] It's in neither, [w6] so cash is [w6b] $4,000 too low. [fx] $9,000 too high and $4,000 too low leave cash [ti6] $5,000 too high. To fix it, move the late side of each one into December. [fx1] For the second transfer, that's [fx1b] the payment: [fx1c] take $9,000 out of the main account. [fx2] For the third, it's [fx2b] the receipt: [fx2c] add $4,000 to payroll. [fx3] Total cash goes down by [fx3b] $5,000. And look at where those late sides were. They were both in January. So [fx4] a list that stops on December 31 [fx5] misses them both. [ac] Sometimes, every date is right. The SEC found that the cannabis company Acreage got [a1] [a1b] about $4.2 million from a related business [a2] on December 26, 2019, [a2b] and [a3] eight days later, [ti4] [a3b] it went back. [a4] The SEC called that [a4b] a round-trip transfer of cash. [cc] In Acreage's own records, cash at year-end went from [c1] $26.5 million [c2] to [ti5] $30.7 million. [c3] Employees spoke up, and that inflated figure never reached [c3b] the published statements. [c4] So always look at [c4b] January, too.

## The whole thing on one screen (recap)

```screen
# How the four columns meet
recap
- @r1 :calendar-days: A proof of cash | @r1b A whole month, in __@y1* four columns__
- @r2 :move-horizontal: Each row | @r2b Works __@y2* all the way across__
- @r3 :history: Last month's item | @r3b __@y3* Opening__, and one in the middle
- @r4 :calendar-plus: This month's item | @r4b One in the middle, and __@y4* closing__
- @r5 :arrow-left-right: A transfer | @r5b __@y5* Two accounts__, and no new cash
- @r6 :search: Around year-end | @r6b Compare __@y6* the books' two dates__
```

Here's the whole thing. [r1] A proof of cash [r1b] reconciles a whole month, in [y1] four columns. [r2] Each row [r2b] has to work [y2] all the way across. [r3] An item from last month [r3b] changes [y3] the opening balance, and one column in the middle. [r4] An item from this month [r4b] changes one in the middle, and [y4] the closing balance. [r5] A transfer [r5b] is in [y5] two accounts, and it's never new cash. [r6] And around year-end, [r6b] compare [y6] the two dates in the books.

## Where to go next (outro)

[links] When somebody shows you a balance that agrees, ask about the money that came in and went out on the way there. [next] In the next video, we'll look at the customers who haven't paid yet, and how much of that money a company really expects to get. [date] Before you go, write down the one thing you want to remember.
