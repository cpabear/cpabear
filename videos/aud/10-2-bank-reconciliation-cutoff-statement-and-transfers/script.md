---
number: 10.2
title: Simulation: // a bank reconciliation // and four transfers
subtitle: The arithmetic is perfect. The balance is not.
bear: calculator
voice: Rob
spoken: shine
links: This simulation, more like it, and the chapter
---

## It adds up (hook)

```screen
# A bank reconciliation __@ti1 can add up__
[left 38]
image calculator-tape 1:1 w=490
[right]
list
- (v@h1) @h1 The balance at the bank is __@h1b right__
- (v@h2) @h2 The arithmetic is __@h2b right__
- (x@h3) @h3 The cash in the books __@h3b=yellow* is wrong__
--- @pv
# The books and the bank __@ti2=yellow were far apart__
logo patisserie-valerie
[left 38]
image layer-cake 1:1 w=470
[right]
big @pv Patisserie Valerie, Britain: // one bank account in 2016
stack max=10600000 At the bank
- @p1 green 543261 About half a million pounds
stack max=10600000 Its reconciling items
- @p2 gray 10600000 10.6 million pounds
--- @dt
# And 310 deposits were __@ti3=yellow dated too late__
logo patisserie-valerie
table One of its accounts, in 2016 |
- @d1 The year ended on | __@d1b September 30__
- @d2 310 of its deposits were dated | __@d2b=yellow October 3__
- @d3 The audit firm's fine, in 2021 | 2.34 million pounds
big @q "no reconciliation can be audited properly // without __@q1=line checking the transaction date__..."
small @dt UK Financial Reporting Council, decision on Grant Thornton UK LLP, September 2021
```

Every company checks its cash with a bank reconciliation, and it can [ti1] add up to the dollar. [h1] The balance at the bank can be [h1b] right, [h2] and the arithmetic can be [h2b] right. [h3] And still, the cash in the books [h3b] is wrong. [pv] Patisserie Valerie was a chain of cake shops in Britain. In 2016, one of its accounts had [p1] about half a million pounds in it. [p2] And its reconciliation had 10.6 million pounds of reconciling items. Those explain why [ti2] the bank and the books don't agree. [dt] On one account, [d1] the year ended on [d1b] September 30, [d2] and 310 of the deposits were [ti3] dated [d2b] October 3. Britain's regulator found that the auditor didn't follow them up, [d3] and it fined the firm. [q] It said that you can't audit a reconciliation properly without [q1] checking the date. [title] In this video, we'll do that in a simulation. We'll see [view] what's on the screen, and then follow [deposits] two deposits to the bank. We'll match [checks] the checks, in both directions, [held] and find some in a safe, and [missing] one that nobody listed. Then there are [transfers] four transfers, and [entries] three entries. And at the end, we'll work out [balance] how much cash was really there.

## What is on the screen (view)

```screen
# The audit of __@ti1 Kirkwhistle Toy Works Inc.__
[left 38]
image toys 1:1 w=480
[right]
list plain
- @k1 Its year ended on __@k1b December 31, Year 2__
- @k2 It has __@k2b three bank accounts__: // operating, payroll, and savings
- @k3 We're testing __@k3b* the operating account__, // and the transfers
--- @shot
# There are __@ti2 four exhibits__ and four parts
[left 68]
shot exam-view.png
- @exh (until@open) box 38,400,1912,208 ;; 1
- @open (until@cells) box 2010,231,936,1308 ;; 2
- @cells box 844,1116,1000,408 ;; 3
[right]
list numbers
- @exh Four exhibits
- @open The cutoff bank statement: // __@open2 the first days of January__
- @cells Part 1: __@cells2 six items__ // to judge
[full]
small Practice exam view. Not affiliated with or endorsed by the AICPA, NASBA, or Prometric.
--- @trust
# So __@ti3 which paper__ do you trust?
table | <The reconciliation | <The cutoff statement
- @w1 Who made it? | <The bookkeeper | <@w1b The bank
- @w2 Who sent it to us? | <The client | <@w2b __@w2c The bank__
- @w3 Could the client change it? | <__@w3b=yellow Yes__ | <@w3c __@w3d* No__
text @w4 So check every line __@w4b against the bank__
--- @conf
# The bank's balance is __@ti4 already confirmed__
[left 38]
image letter 1:1 w=470
[right]
big @f0 The reconciliation starts from $214,560, // and __@f0b the bank confirmed it__
list plain
- @f1 Public company (PCAOB standards): // __@f1b* confirm it__, or see the bank's own records
- @f2 Kirkwhistle (AICPA standards): // __@f2b* the auditor decides__
```

This is the audit of [ti1] Kirkwhistle Toy Works. [k1] Its year ended on [k1b] December 31. [k2] It has [k2b] three bank accounts, [k3] and we're testing [k3b] the operating account, and the transfers between all three. [shot] Here it is in our practice exam view. It's linked below the video. [exh] You get [ti2] four exhibits: the client's reconciliation, a cutoff bank statement, a schedule of transfers, and some notes. [open] The cutoff statement is open here. It's what happened at the bank in [open2] the first 12 days of January. [cells] And in part 1, you judge [cells2] six items. [trust] Before you do, ask [ti3] which paper you can trust. [w1] The bookkeeper made the reconciliation, [w1b] and the bank made the cutoff statement. [w2] The client gave us the first one, [w2b] and [w2c] the bank sent us the second. [w3] So the client could've changed the reconciliation, [w3b] [w3c] and [w3d] not the statement. [w4] That's why you check every line [w4b] against the bank. [conf] One number's been checked for you. [f0] The reconciliation starts from $214,560, and the bank has [ti4] [f0b] confirmed that. [f1] For a public company, the {PCAOB|P C A O B} [f1b] requires you to confirm cash, or to look at the bank's own records. [f2] Kirkwhistle isn't public, so the {AICPA|A I C P A}'s standards leave it to [f2b] the auditor. Most auditors do it anyway.

## Follow the deposits (deposits)

```screen
# Deposit A gets there __@ti1 in two days__
[left 38]
image mailbox 1:1 w=470
[right]
table Deposit A, $18,350 |
- @a1 In the books | December 31
- @a2 On the mailroom's list | __@a2b December 31__
- @a3 At the bank | __@a3b January 2__
text @a4 Item 1: supported, // and __@a4b* no correction needed__
--- @late
# Deposit B __@ti2=yellow wasn't there in December__
timeline 0..10 pad=140
- @b1 0 ^ December 31 ;; In the books w=300
- @b3 6 ^ January 6 ;; __@b3b=yellow The date on the check__ w=420
- @b4 8 January 8 ;; __@b4b=yellow* Opened in the mailroom__ w=440
- @b2 9 ^ January 9 ;; At the bank w=280
text @b5 Deposit B, $22,400: one check, __@b5b from Hobbledown Stores__
--- @eff
# On December 31, __@ti3 Hobbledown still owed it__
table What deposit B did to the books |
- @e1 Cash | __@e1b=yellow $22,400 too high__
- @e2 Accounts receivable | __@e2b=yellow $22,400 too low__
text @e3 Item 2: __@e3b* cash is overstated__, // and accounts receivable is understated
```

Start with the two deposits in transit, on their way to the bank at year-end. [a1] Both of them are in the books on December 31. For deposit A, [a2] the mailroom's list says [a2b] December 31, too. [a3] And it got to the bank on [a3b] January 2, [ti1] two days later. [a4] That's what a deposit in transit should look like, so [a4b] there's nothing to correct. [late] Deposit B is different. [b1] It's also in the books on December 31, [b2] but the bank didn't get it until January 9. That's slow, so look at the notes. [b5] It's one check, [b5b] from a customer called Hobbledown Stores. [b3] And the customer dated it [b3b] January 6. [b4] The mailroom opened it [b4b] on January 8. So [ti2] in December, there was no check. [eff] That means that on December 31, [ti3] Hobbledown still owed the money. [e1] So cash is [e1b] too high, [e2] and accounts receivable is [e2b] too low. [e3] That's item 2: [e3b] cash is overstated, and receivables are understated.

## Match the checks, both ways (checks)

```screen
# First, __@ti1 from the list to the bank__
svg h=550
<rect x="0" y="0" width="590" height="540" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect x="990" y="0" width="590" height="540" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif">
<text x="36" y="66" font-weight="500" hl="c0">Outstanding, says the client</text><path d="M36 96H554" stroke="var(--line)" stroke-width="3" />
<text x="1026" y="66" font-weight="500" hl="c00">December checks, now paid</text><path d="M1026 96H1544" stroke="var(--line)" stroke-width="3" />
<text x="36" y="160" hl="c4=yellow*">4987</text><text x="554" y="160" text-anchor="end">$1,275</text>
<text x="36" y="226">5098</text><text x="554" y="226" text-anchor="end">6,830</text>
<text x="36" y="358">5105</text><text x="554" y="358" text-anchor="end">11,920</text>
<text x="36" y="424" hl="c3=yellow*">5110 to 5113</text><text x="554" y="424" text-anchor="end">38,700</text>
<text x="1026" y="226">5098</text><text x="1544" y="226" text-anchor="end">$6,830</text>
<text x="1026" y="292">5102</text><text x="1544" y="292" text-anchor="end">9,640</text>
<text x="1026" y="358">5105</text><text x="1544" y="358" text-anchor="end">11,920</text>
<text x="1026" y="490">5116</text><text x="1544" y="490" text-anchor="end">15,000</text>
</g>
<pointer from="612 213" to="972 213" class="green" data-at="c1" bend="0" />
<pointer from="612 345" to="972 345" class="green" data-at="c2" bend="0" />
<text x="790" y="424" text-anchor="middle" data-at="c3+0.7" data-fx="fade">Not paid yet</text>
<text x="790" y="160" text-anchor="middle" data-at="c4+0.7" data-fx="fade">Not paid yet</text>
--- @back
# Then __@ti2 from the bank to the list__
svg h=550
<rect x="0" y="0" width="590" height="540" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect x="990" y="0" width="590" height="540" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif">
<text x="36" y="66" font-weight="500">Outstanding, says the client</text><path d="M36 96H554" stroke="var(--line)" stroke-width="3" />
<text x="1026" y="66" font-weight="500">December checks, now paid</text><path d="M1026 96H1544" stroke="var(--line)" stroke-width="3" />
<text x="36" y="160">4987</text><text x="554" y="160" text-anchor="end">$1,275</text>
<text x="36" y="226">5098</text><text x="554" y="226" text-anchor="end">6,830</text>
<text x="36" y="358">5105</text><text x="554" y="358" text-anchor="end">11,920</text>
<text x="36" y="424">5110 to 5113</text><text x="554" y="424" text-anchor="end">38,700</text>
<text x="1026" y="226">5098</text><text x="1544" y="226" text-anchor="end">$6,830</text>
<text x="1026" y="292" hl="g2=yellow*">5102</text><text x="1544" y="292" text-anchor="end">9,640</text>
<text x="1026" y="358">5105</text><text x="1544" y="358" text-anchor="end">11,920</text>
<text x="1026" y="490" hl="g3=yellow*">5116</text><text x="1544" y="490" text-anchor="end">15,000</text>
</g>
<pointer from="612 213" to="972 213" class="green" data-at="back" bend="0" />
<pointer from="612 345" to="972 345" class="green" data-at="back" bend="0" />
<text x="790" y="292" text-anchor="middle" data-at="g2+0.7" data-fx="fade">Not on the list</text>
<text x="790" y="490" text-anchor="middle" data-at="g3+0.7" data-fx="fade">Not on the list</text>
--- @why
# Each direction finds __@ti3 something else__
[left 38]
image both-ways 1:1 w=490
[right]
list numbers
- @y1 From the list to the bank: // is it __@y1b real__, and did it clear?
- @y2 From the bank to the list: // did somebody __@y2b* leave one out__?
```

Now the checks. [c0] Here's the client's list of outstanding checks, the ones that the bank hasn't paid yet. [c00] And here are the checks dated in December that the bank paid in January. First, go [ti1] from the list to the bank. [c1] Check {5098|fifty ninety-eight} was paid, for the same amount. [c2] So was {5105|fifty-one oh five}. That's item 3, and there's nothing to correct. [c3] But {5110|fifty-one ten} to {5113|fifty-one thirteen} hadn't been paid by January 12. [c4] And neither had {4987|forty-nine eighty-seven}. [back] Now [ti2] go the other way, from the bank to the list. [g2] The bank paid check {5102|fifty-one oh two}, and it isn't on the list. [g3] Neither is {5116|fifty-one sixteen}. [why] So [ti3] each direction finds something else. [y1] The first one tells you if what's on the list [y1b] is real. [y2] And the second one tells you if somebody [y2b] left a check out.

## Checks that didn't go out (held)

```screen
# Four checks were __@ti1 in a safe__
[left 38]
image checks-in-safe 1:1 w=490
[right]
table Checks 5110 to 5113, $38,700 |
- @s1 Recorded as paid | Dec. 30
- @s2 Kept by the treasurer | __@s2b=yellow in a safe__
- @s3 With the vendors | Jan. 19 to 21
text @s4 So on December 31, // __@s4b* nothing had been paid__
--- @both
# So __@ti2 two numbers are too low__
table Item 4 | In the books | Really
- @t1 The cash for those checks | __@t1b gone__ | __@t1c still there__
- @t2 What the four vendors are owed | __@t2b $0__ | __@t2c $38,700__
text @t3 Item 4: cash and accounts payable // are __@t3b* both understated__
--- @june
# One check has waited __@ti3=yellow since June__
[left 38]
image unread 1:1 w=490
[right]
big @j1 Check 4987: $1,275 // to a repair contractor
list
- (?) @j2 Did it __@j2b get lost__?
- (?) @j3 Or was it __@j3b never owed__?
text @j4 Item 5: __@j4b* not explained yet__, so ask
```

So what happened to those four checks? The notes say that they were in [ti1] a safe. [s1] They're recorded as paid on December 30. [s2] But the treasurer [s2b] kept them, to save cash, [s3] and the vendors didn't get them until January 19 to 21. [s4] So on December 31, [s4b] nothing had been paid. [both] That makes [ti2] two numbers too low. [t1] The books say that the cash was [t1b] gone, and it was [t1c] still there. [t2] They say that the vendors are owed [t2b] nothing, and it's still [t2c] $38,700. [t3] So cash and accounts payable are [t3b] both understated. [june] Then there's {4987|forty-nine eighty-seven}. [j1] It went to a repair contractor, and it's been waiting [ti3] since June. [j2] Did the contractor [j2b] lose it? [j3] Or did Kirkwhistle [j3b] never owe the money? The exhibits don't say, so don't guess. [j4] The answer is that it's [j4b] not explained yet.

## The check that nobody listed (missing)

```screen
# Check 5102 __@ti1=yellow belongs on the list__
table Check 5102, $9,640 |
- @m1 In the books | __@m1b December 27__
- @m2 Paid by the bank | __@m2b January 4__
- @m3 So on December 31, it was | __@m3b outstanding__
--- @hole
# Put it back, and __@ti2=yellow it doesn't add up__
table | As the client did it | With check 5102
- @n1 Balance at the bank | $214,560 | $214,560
- @n2 Deposits in transit | 40,750 | 40,750
- @n3 Outstanding checks | (58,725) | __@n3b=yellow (68,365)__
- (total) @n4 That comes to | $196,585 | __@n4b $186,945__
- @n5 The books say | 196,585 | 196,585
- (total) @n6 The hole | $0 | ((@n6b $9,640))
--- @who
# One person did __@ti3=yellow every step__
[left 38]
image bookkeeper 1:1 w=490
[right]
list numbers
- @o1 __@o1b Opens__ the bank statements
- @o2 __@o2b Records__ receipts and payments
- @o3 __@o3b Prepares__ the reconciliation
text @o4 And __@o4b=yellow nobody reviews it__
text @o5 Item 6: __@o5b* a possible cash shortage__
```

Item 6 is the big one. [m1] Check {5102|fifty-one oh two} was recorded on [m1b] December 27, [m2] and the bank paid it on [m2b] January 4. [m3] So on December 31, it was [m3b] outstanding, and [ti1] it belongs on the list. [hole] Let's put it back. [n1] The balance at the bank is the same, [n2] and so are the deposits. [n3] But the outstanding checks go up [n3b] by $9,640. [n4] And now it comes to [n4b] $186,945. [n5] The books still say $196,585, [n6] so [ti2] there's a hole of [n6b] $9,640. Leaving the check out had covered it up. [who] And look at who does what here. The bookkeeper [o1] [o1b] opens the bank statements, [o2] [o2b] records the cash, [o3] and [o3b] prepares the reconciliation. That's [ti3] every step, [o4] and [o4b] nobody reviews it. [o5] We can't say that anybody stole anything. But it's [o5b] a possible cash shortage, so you find out why that check wasn't listed.

## Which year is each side in? (transfers)

```screen
# Now the cash __@ti0 moves around__
[left 38]
image moves-cash 1:1 w=490
[right]
big @x0 Four transfers between // Kirkwhistle's __@x0b own accounts__
text @x01 The total __@x01b* shouldn't change__
text @x02 Part 2: how wrong is __@x02b total cash__ // at December 31?
--- @table
# For transfers, use __@ti1 the dates in the books__
table tight Transfer | Amount | <Out of // the books | <Into // the books | <Paid // by a bank | <Credited // by a bank
- @x1 1 | $20,000 | <Dec. 29 | <Dec. 29 | <Dec. 30 | <Dec. 30
- @x1+0.3 2 | 8,000 | <Dec. 31 | <Jan. 2 | <Jan. 3 | <Jan. 2
- @x1+0.6 3 | 5,500 | <Dec. 30 | <Dec. 30 | <Jan. 3 | <Jan. 2
- @x1+0.9 4 | 15,000 | <Jan. 3 | <Dec. 31 | <Jan. 5 | <Dec. 31
text @x2 Are the two dates // __@x2b* on the same side of year-end__?
--- @t12
# At year-end, transfer 2 __@ti2=yellow isn't anywhere__
svg h=400
<text x="800" y="34" text-anchor="middle" font-weight="500">December</text><text x="1130" y="34" text-anchor="middle" font-weight="500">January</text><text x="1540" y="34" text-anchor="end" font-weight="500">Total cash is</text>
<path d="M0 62H1540" stroke="var(--line)" stroke-width="3" /><path d="M965 0V386" stroke="var(--text)" stroke-width="3" />
<text x="0" y="140" font-weight="500" data-at="t1">1: Operating to savings</text><text x="0" y="188" class="ax" data-at="t1">$20,000</text>
<circle data-at="o1" data-fx="fade" cx="700" cy="127" r="13" fill="var(--quiet)" /><text x="730" y="140" data-at="o1" data-fx="fade">Out, Dec. 29</text>
<circle data-at="i1" data-fx="fade" cx="700" cy="175" r="13" fill="var(--green)" /><text x="730" y="188" data-at="i1" data-fx="fade">In, Dec. 29</text>
<text x="1540" y="164" text-anchor="end" data-at="r1" data-fx="fade" hl="r1+0.4">right</text>
<text x="0" y="290" font-weight="500" data-at="t2">2: Savings to payroll</text><text x="0" y="338" class="ax" data-at="t2">$8,000</text>
<circle data-at="o2" data-fx="fade" cx="700" cy="301" r="13" fill="var(--quiet)" /><text x="730" y="314" data-at="o2" data-fx="fade">Out, Dec. 31</text>
<circle data-at="i2" data-fx="fade" cx="1030" cy="301" r="13" fill="var(--green)" /><text x="1060" y="314" data-at="i2" data-fx="fade">In, Jan. 2</text>
<text x="1540" y="314" text-anchor="end" data-at="r2" data-fx="fade" hl="r2+0.4=yellow">$8,000 too low</text>
--- @t34
# At year-end, transfer 4 is __@ti3=yellow in two accounts__
svg h=400
<text x="800" y="34" text-anchor="middle" font-weight="500">December</text><text x="1130" y="34" text-anchor="middle" font-weight="500">January</text><text x="1540" y="34" text-anchor="end" font-weight="500">Total cash is</text>
<path d="M0 62H1540" stroke="var(--line)" stroke-width="3" /><path d="M965 0V386" stroke="var(--text)" stroke-width="3" />
<text x="0" y="140" font-weight="500" data-at="t3">3: Payroll to savings</text><text x="0" y="188" class="ax" data-at="t3">$5,500</text>
<circle data-at="o3" data-fx="fade" cx="700" cy="127" r="13" fill="var(--quiet)" /><text x="730" y="140" data-at="o3" data-fx="fade">Out, Dec. 30</text>
<circle data-at="i3" data-fx="fade" cx="700" cy="175" r="13" fill="var(--green)" /><text x="730" y="188" data-at="i3" data-fx="fade">In, Dec. 30</text>
<text x="1540" y="164" text-anchor="end" data-at="r3" data-fx="fade" hl="r3+0.4">right</text>
<text x="0" y="290" font-weight="500" data-at="t4">4: Operating to payroll</text><text x="0" y="338" class="ax" data-at="t4">$15,000</text>
<circle data-at="i4" data-fx="fade" cx="700" cy="301" r="13" fill="var(--green)" /><text x="730" y="314" data-at="i4" data-fx="fade">In, Dec. 31</text>
<circle data-at="o4" data-fx="fade" cx="1030" cy="301" r="13" fill="var(--quiet)" /><text x="1060" y="314" data-at="o4" data-fx="fade">Out, Jan. 3</text>
<text x="1540" y="314" text-anchor="end" data-at="r4" data-fx="fade" hl="r4+0.4=yellow">$15,000 too high</text>
text @kt In before out: that is __@kt2* the pattern of kiting__
```

Part 2 is about cash that [ti0] moves around. [x0] There are four transfers, all between Kirkwhistle's [x0b] own accounts, [x01] so the total [x01b] shouldn't change. [x02] For each one, you enter how wrong [x02b] total cash is at year-end. [table] [x1] The schedule has four dates for each transfer. But the balance sheet comes from the books, so use [ti1] the dates in the books. [x2] So for each transfer, are the two dates [x2b] on the same side of year-end? [t12] [t1] For transfer 1, [o1] it went out on December 29, [i1] and came in on December 29. [r1] So the total is right, and you enter zero. [t2] Transfer 2 [o2] went out on December 31, [i2] and didn't come in until January 2. So at year-end, that money [ti2] isn't anywhere. [r2] Cash is $8,000 too low, so you enter minus 8,000. [t34] [t3] Be careful with transfer 3. The banks handled it in January. But in the books, [o3] it went out on December 30, [i3] and came in the same day. [r3] So it's zero. [t4] And then transfer 4. [i4] It came in on December 31, [o4] and didn't go out until January 3. So the same money is [ti3] in two accounts, [r4] and cash is $15,000 too high. [kt] And in before out is [kt2] the pattern of kiting.

## Put it right (entries)

```screen
# Two entries just __@ti1 undo December__
journal Entry 1: deposit B
- @e1 Dr Accounts receivable | 22,400
- @e1b Cr Cash - Operating | 22,400
journal Entry 2: the checks in the safe
- @e2 Dr Cash - Operating | 38,700
- @e2b Cr Accounts payable | 38,700
--- @third
# The third one __@ti2=yellow has a trap__
[left 38]
image coin-move 1:1 w=490
[right]
big @u1 When transfer 4 came in, // the bookkeeper credited __@u1b=yellow Other income__
text @u2 But moving your own money // __@u2b isn't income__
journal Entry 3: transfer 4
- @u3 Dr __@u3b* Other income__ | 15,000
- @u4 Cr Cash - __@u4b Operating__ | 15,000
```

Part 3 asks for three entries. The first two just [ti1] undo what somebody did in December. [e1] For deposit B, debit accounts receivable, [e1b] and credit cash, for $22,400. [e2] For the checks in the safe, debit cash, [e2b] and credit accounts payable, for $38,700. [third] The third one, for transfer 4, [ti2] has a trap. [u1] When the $15,000 came into the payroll account, the bookkeeper credited [u1b] other income. [u2] But you don't earn anything by [u2b] moving your own money. [u3] So debit [u3b] other income, to take it out. The payroll account really got the money, so leave it alone. [u4] Credit cash in [u4b] the operating account, because its check was written in December.

## How much was really there? (balance)

```screen
# Which checks were __@ti3 really outstanding__?
table Checks written, and not paid by December 31 |
- @v1 On the client's list: 4987, 5098, and 5105 | $20,025
- @v2 Left off the list: __@v2b 5102__ | 9,640
- @v3 Transfer 4: __@v3b 5116__ | 15,000
- @v5 Still in the safe: __@v5b=yellow 5110 to 5113__ | __@v5c=yellow not sent__
- (total) @v4 Really outstanding | __@v4b* $44,665__
--- @calc
# Start with __@ti1 the bank's own number__
bridge h=470 $
- @z1 (start) At the bank | 214560
- @z2 Deposit A | +18350
- @z3 The checks | -44665
- @z4 (total) Really there | ((@z4b 188245))
--- @gap
# The books are __@ti2=yellow still too high__
table The operating account, in the books |
- @q1 Before the entries | $196,585
- @q2 After all three | __@q2b $197,885__
- @q3 What was really there | 188,245
- (total) @q4 Still not explained | ((@q4b=black $9,640))
text @q5 That is __@q5b=yellow* check 5102__, to the dollar
--- @proof
# What a reconciliation __@ti4=yellow can't show__
table Polar Inc., December | Start | Receipts | Payments | End
- @pr1 The bank | $50,000 | $90,000 | $80,000 | $60,000
- @pr1+0.4 The books | 50,000 | 65,000 | 55,000 | 60,000
- (total) @pr2 Difference | $0 | @pr3 __@pr3b=yellow $25,000__ | @pr3 __@pr3c=yellow $25,000__ | $0
text @pr2 One receipt and one payment __@pr2b=yellow aren't in the books__
text @pr4 These four columns are __@pr4b* a proof of cash__
```

Part 4 wants one number: the cash that was really in the operating account. So first, which checks were [ti3] really outstanding? [v1] There are three from the client's list. [v2] Add [v2b] the one that was left out, [v3] and [v3b] the one for transfer 4. [v5] The four [v5b] in the safe don't count, [v5c] because they never went out. [v4] That's [v4b] $44,665. [calc] Now start with [ti1] the bank's own number, [z1] $214,560. [z2] Add deposit A, because that one was real in December. [z3] Take off the checks, [z4] and you get [z4b] $188,245. [gap] Now compare that with the books. [q1] They started at $196,585. [q2] After your three entries, they're at [q2b] $197,885. [q3] So they're [ti2] still too high, [q4] by [q4b] $9,640. [q5] And that's [q5b] check {5102|fifty-one oh two}, to the dollar. [proof] There's still something that this [ti4] can't show you. [pr1] Take another company, Polar Inc., in a month with nothing on its way to the bank. [pr2] Its balances agree at the start and at the end. But somebody left a receipt out of the books, and a payment for the same amount, [pr2b] so you'd never know. [pr3] Only the columns in the middle show it: [pr3b] $25,000 of receipts, [pr3c] and $25,000 of payments. [pr4] That's called [pr4b] a proof of cash.

## What to do every time (recap)

```screen
# How to test __@ti1 a bank reconciliation__
recap
- @y5 :landmark: Trust | Use a statement __@s5* straight from the bank__
- @y6 :calendar-days: Deposits | Was it received __@s6* by December 31__?
- @y7 :arrow-left-right: Checks | Match them __@s7* in both directions__
- @y8 :vault: Not sent | A check in a safe __@s8* hasn't paid anybody__
- @y9 :building-2: Transfers | Compare the two dates __@s9* in the books__
- @y10 :calculator: The balance | Build it __@s10* from the bank's number__
```

So here's how to test [ti1] a bank reconciliation. [y5] Use a statement that came [s5] straight from the bank. [y6] For each deposit, ask if it was received [s6] by December 31. [y7] Match the checks [s7] in both directions, because only one of them finds a check that was left out. [y8] A check that's still in a safe [s8] hasn't paid anybody. [y9] For a transfer between accounts, compare the two dates [s9] in the books. [y10] And for the real balance, start [s10] from the bank's number, and not from the client's.

## Where to go next (outro)

A reconciliation that adds up only tells you that somebody can add. [links] This simulation is free on cpabear.com, along with more like it, and the full chapter. [next] In the next video, we'll test an investment that nobody quotes a price for. [date] See you there.
