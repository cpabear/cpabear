---
number: 3.2
title: Bank reconciliations
subtitle: Two records of the same cash, and how they meet
bear: high-five
voice: Gillian
spoken: shine
links: Cash and Receivables: the chapter, practice questions, and simulations
---

## What a bank reconciliation is (hook)

```screen
# A bank reconciliation compares __@h1 two records of cash__
cards h=270
- @h1b ![ledger] __@h1b+0.3 The company's books__ ;; What the company recorded
- @h1c ![bank] __@h1c+0.3 The bank's record__ ;; What the bank saw
text @h2 They almost never agree, so you __@h3 explain every difference__
--- @wc
# Some of Wirecard's cash __@w3 most likely did not exist__
[left 38]
image newspaper 1:1 w=480
[right]
big @w2 __@w2+0.2 1.9 billion euros__
list plain
- @w4 That was __@w4+0.2 about a quarter__ of its assets
- @w5 Two banks said that __@w5b documents // showing its money were false__
- @w6 Cash on the books is only __@w7* a claim__
small Wirecard and the two banks, as reported by Reuters, June 22, 2020
```

A bank reconciliation takes [h1] two records of the same cash, and compares them. One is [h1b] the company's own books. The other is [h1c] the bank's record. [h2] They almost never agree, and that's normal. The job is to [h3] explain every difference, until you know how much cash there really is. [wc] Here's why it matters. In June 2020, the German payments company Wirecard said that [w2] 1.9 billion euros, in trust accounts at banks, [w3] most likely didn't exist. [w4] That was about a quarter of its assets. [w5] And two banks in the Philippines said that [w5b] documents showing its money with them were false. [w6] So the cash on a company's books is only [w7] a claim. The bank's own record is what proves it. [title] In this video, we'll see [two] why the two records differ, how to correct [bank] the bank's side and [book error] the company's side, and [entry] what to put in the books. Then we'll look at [find old trans] the harder cases, and [proof] what to do when it won't balance.

## Why the two records differ (two)

```screen
# Panda Industries has __@ti1 two balances__ for one account
[left 38]
image chocolate-line 1:1 w=500
[right]
big @p0 Panda Industries __@p1 makes chocolate__
table December 31, Year 1 | Cash
- @p2 On its books | ((@p2+0.8 $48,630))
- @p3 At the bank | ((@p3+0.6 $52,000))
--- @k0
# Each side __@ti2 knows something__ the other does not
buckets h=230
- @k1 ![mailbox] Panda Industries knows
  - @k2 The checks it __@k2b just mailed__
  - @k3 The deposit it __@k3b just dropped off__
- @k4 ![bank] The bank knows
  - @k5 Its __@k5b fees and interest__
  - @k6 Which checks __@k6b bounced__
--- @m0
# Both sides go to __@ti3 a third number__
svg h=430
<picture name="ledger" x="190" y="300" width="330" height="270" />
<picture name="bank" x="1390" y="300" width="330" height="270" />
<text x="190" y="368" text-anchor="middle">The books: $48,630</text>
<text x="1390" y="368" text-anchor="middle">The bank: $52,000</text>
<road y="190" from="400" to="585" class="green" data-at="m1" />
<road y="190" from="1180" to="995" class="green" data-at="m1+0.5" />
<text x="790" y="205" text-anchor="middle" font-weight="500" style="font-size:44px" hl="m2" data-at="m1">The true balance</text>
<text x="790" y="275" text-anchor="middle" data-at="m3">What the balance sheet shows</text>
```

[p0] Panda Industries [p1] makes chocolate. On December 31, its books say that [p2] it has $48,630 in the bank. The bank [p3] says $52,000. So there are [ti1] two balances for the same account, and nobody lied. [k0] Each side just [ti2] knows something that the other hasn't heard yet. [k1] Panda knows [k2] about the checks it [k2b] just mailed, [k3] and the deposit that it [k3b] just dropped off. [k4] And the bank knows [k5] about [k5b] its fees and its interest, [k6] and which customers' checks [k6b] bounced. [m0] So you don't change one number into the other. You bring [m1] both of them to [ti3] a third number, [m2] the true balance. [m3] That's the one that goes on the balance sheet.

## The bank's side (bank)

```screen
# What has the bank __@ti1 not heard yet__?
[left 38]
image dropoff 1:1 w=500
[right]
big @b1b $9,000, dropped off December 31
list plain
- @b1c The bank added it __@b1d on January 2__
- @d1 It is __@d1+0.2* a deposit in transit__
- @b1e So __@b1f* add it__
--- @b2
# Checks that __@ti4 nobody has cashed__
[left 38]
image january-payment 1:1 w=500
[right]
big @b2b $13,000 of checks, in the mail
list plain
- @d2 They are __@d2+0.2* outstanding checks__
- @b2c The money will leave the account
- @b2d So __@b2e* subtract them__
- @hc1 Still in the drawer, not mailed? // __@hc2=yellow* Not outstanding__
--- @b3
# The bank can __@d3 make a mistake__, too
[left 38]
image mixup 1:1 w=500
[right]
big @b3b $2,000, for somebody else's check
list plain
- @b3c __@b3d* Add it back__
- @b3e And __@b3f ask the bank__ to fix it
--- @bb
# The bank's side comes to __@ti2 $50,000__
bridge h=400 max=66000 $
- @c0 (start) Bank // statement | 52000
- @c1 Deposit // in transit | +9000
- @c2 Outstanding // checks | -13000
- @c3 The bank's // mistake | +2000
- @c4 (total) True // balance | ((@c4+0.4 50000))
text @ne None of these is news to Panda Industries, so there is __@ne2=yellow* no entry__
```

Start with the bank's side. What [ti1] hasn't the bank heard yet? On the evening of December 31, Panda dropped off [b1b] $9,000, [b1c] and the bank only added it [b1d] on January 2. That's [d1] a deposit in transit. The money's on its way, [b1e] so [b1f] add it. [b2] Panda also mailed checks for [b2b] $13,000 that [ti4] nobody has cashed. Those are [d2] outstanding checks. [b2c] That money will leave the account any day now, [b2d] so [b2e] subtract them. But look out for a check that was written and [hc1] never mailed. If it's still in Panda's own drawer, it's [hc2] not outstanding. Leave it off the list, and put the money back on the books. [b3] And the bank [d3] made a mistake of its own. It took out [b3b] $2,000 for a check that another customer wrote. [b3c] So [b3d] add that back, [b3e] and [b3f] ask the bank to fix it. [bb] Now put it together. [c0] $52,000, [c1] plus $9,000, [c2] less $13,000, [c3] plus $2,000, [c4] is [ti2] $50,000. [ne] Panda's books already had all of this right. So for the bank's side, there's [ne2] no entry.

## The company's side (book)

```screen
# The statement tells Panda Industries __@ti1 what is new__
[left 62]
statement Panda Industries' bank statement ;; New to the books, December, Year 1
- @s1 __@s1b Note collected__ | $3,000
- @s2 __@s2b Interest__ | 100
- @s3 Customer's check, __@s3b returned__ | (1,500)
- @s4 __@s4b Service charge__ | (50)
[right]
image check-back 1:1 w=460
--- @ns
# A bounced check __@ti2 was counted too early__
[left 38]
image check 1:1 w=480
[right]
big @ns1 An NSF check
list plain
- @ns2 __@ns2+0.2 Not sufficient funds__ in the // customer's account
- @ns3 Panda Industries added // the $1,500 when it arrived
- @ns4 So now __@ns5* it comes out__
```

Now the company's side. This time, read the bank statement, and look for [ti1] what's new. [s1] The bank [s1b] collected a $3,000 note for Panda, from somebody who owed it money. Add it. [s2] It paid Panda [s2b] $100 of interest. Add that, too. [s3] A customer's check for $1,500 [s3b] came back. [s4] And there's [s4b] a $50 service charge. Subtract both. [ns] Why does the check come out? It's [ns1] an {NSF|N S F} check, which means there were [ns2] not sufficient funds in the customer's account. [ns3] Panda added that money to its books when the check arrived, and that [ti2] was too early. The money never came. [ns4] So now [ns5] it has to come out.

## Which way does a mistake go? (error)

```screen
# Ask what the books __@ti1 should have said__
stack max=860 h=90 What the bank paid
- @e1 green 860 __@e1b $860__
stack max=860 h=90 What Panda Industries recorded
- @e2 gray 680 __@e2b $680__
- (hatch) @e3 gray 180 __@e4 $180__ ;; Never taken out
text @e5 The books show too much cash, so __@e6* subtract $180__
--- @fl
# Turn it around, and __@ti2 you add__
table A check to a supplier | Paid | Recorded | The books need
- @fl1 Recorded too low | $860 | $680 | @fl1b __@fl1b+0.2 Subtract $180__
- @fl2 Recorded too high | ((@fl2a=black $680)) | ((@fl2b=black $860)) | @fl3 __@fl3+0.2 Add $180__
--- @nine
# Two digits that __@nine1 traded places__
[left 38]
image typing 1:1 w=500
[right]
big @nine0 $860, typed as $680
list plain
- @nine2 The gap __@nine2+0.4* divides evenly by 9__
- @nine3 $180 ÷ 9 = __@nine3+1.4 $20__
--- @bk
# The company's side comes to __@ti3 $50,000__, too
bridge h=430 max=62000 $
- @g0 (start) Books | 48630
- @g1 Note | +3000
- @g2 Interest | +100
- @g3 NSF check | -1500
- @g4 Fee | -50
- @g5 Mistake | -180
- @g6 (total) True // balance | ((@g6+0.3 50000))
```

There's one more thing, and Panda did it to itself. [e1] It wrote a supplier a check for [e1b] $860, and that's what the bank paid. [e2] But Panda's bookkeeper typed [e2b] $680. Which way do you fix that? Ask what the books [ti1] should have said. [e3] They should've taken out [e4] $180 more. [e5] So the books show too much cash, and you [e6] subtract $180. [fl] [fl1] Here, Panda recorded too little, [fl1b] so you subtract. What if it goes the other way? [fl2] Say the check was for [fl2a] $680, and Panda typed [fl2b] $860. Then it took out too much, [fl3] and [ti2] you add $180 back. [nine] And here's a clue for finding a mistake like this. When two digits [nine1] trade places, [nine0] as they did here, the gap always [nine2] divides evenly by 9. [nine3] $180 divided by 9 is exactly 20. [bk] So here's the company's side. [g0] $48,630, [g1] plus the note, [g2] plus the interest, [g3] less the check that bounced, [g4] the fee, [g5] and the mistake. [g6] That's [ti3] $50,000, the same as the bank's side.

## The entry (entry)

```screen
# Both sides say __@en0 $50,000__, so __@en1 what needs an entry__?
buckets h=230
- @en2 ![bank] The bank's side
  - @en3 It clears __@en4 without any help__
  - @en5 __@en5+0.2=yellow No entry__
- @en6 ![ledger] The company's side
  - @en7 The books __@en8 still say $48,630__
  - @ti1 __@ti1+0.2* Record all of it__
--- @j1
# Five items, and __@j7 one entry__
journal December 31, Year 1
- @j1 Dr __@j1+0.2 Cash__ | 1,370
- @j2 Dr __@j2+0.2 Accounts receivable__ | 1,500
- @j3 Dr __@j3+0.2 Bank service charge expense__ | 50
- @j4 Dr __@j4+0.2 Accounts payable__ | 180
- @j5 Cr __@j5+0.2 Notes receivable__ | 3,000
- @j6 Cr __@j6+0.2 Interest income__ | 100
--- @af
# Now the books say __@af1 $50,000__
[left 48]
tacct Cash
- @af2 left Before | 48,630
- @af3 left Entry | 1,370
- @af4 left (total) After | ((@af4+0.4 50,000))
[right]
text @ni Net income is up __@ni2 only $50__: // the interest, __@ni3 less the fee__
text @ni4 The rest __@ni5 just moved__
```

Both sides say [en0] $50,000. So [en1] what needs an entry? [en2] The bank's items [en3] will clear [en4] without any help, [en5] so there's no entry for those. [en6] But Panda's own books [en7] [en8] still say $48,630. So [ti1] everything on the company's side has to be recorded. [j1] Debit cash for $1,370, which is the net of [j7] all five items. [j2] Debit accounts receivable for the $1,500 check. That customer still owes the money, so it isn't an expense. [j3] The $50 fee is. [j4] Debit accounts payable for $180, because Panda paid the supplier that much more than it recorded. [j5] Then credit notes receivable for the $3,000 that the bank collected, [j6] and credit interest income for $100. [af] So what changed? [af2] Cash was $48,630. [af3] The entry adds $1,370, [af4] and now it's [af1] $50,000, the number that goes on the balance sheet. [ni] But net income went up by [ni2] only $50. That's the interest, [ni3] less the fee. [ni4] The rest [ni5] just moved from one balance sheet account to another.

## When a number is missing (find)

```screen
# The bank's total is __@ti1 not all deposits__
stack @f0 max=83100 h=100 What the bank added in December: __@f0b $83,100__
- @f1 green 80000 __@f1+0.4 $80,000__ ;; Panda Industries' deposits
- @f2 gray 3100 __@f3 $3,100__ ;; Note and interest
eq @f5 $83,100 - $3,000 - $100 = | @f6 ((@f6+0.3 $80,000))
--- @ro
# Follow the deposits, and __@ti2 $9,000 is left__
[left 58]
tacct Deposits in transit
- @r1 left At the start | 5,000
- @r2 left Recorded | 84,000
- @r3 right Reached the bank | 80,000
- @r4 left (total) At the end | ((@r4+0.4 9,000))
[right]
image coin-jar 1:1 w=400
--- @oc
# Outstanding checks __@oc2 work the same way__
[left 38]
image envelope 1:1 w=460
[right]
list plain
- @oc3 Start with __@oc3+0.4 the old ones__
- @oc4 Add the checks __@oc4+0.4 you wrote__
- @oc5 Subtract the checks __@oc5+0.4 the bank paid__
text @oc6 Leave out its __@oc7=yellow* fees, bounced checks, // and mistakes__
```

Sometimes a question doesn't give you the deposits in transit, and you have to work them out. [f0] Say you know that the bank added [f0b] $83,100 to the account in December. But careful, that's [ti1] not all deposits. [f2] It includes [f3] the $3,000 note and the $100 of interest. [f5] Take those out, and [f1] Panda's own deposits [f6] were $80,000. [ro] Now follow them. [r1] On December 1, $5,000 was already on its way. [r2] In December, Panda recorded $84,000 of deposits. [r3] $80,000 reached the bank. [r4] So [ti2] $9,000 is left, and that's the deposit in transit. [oc] Outstanding checks [oc2] work the same way. [oc3] Start with the old ones, [oc4] add the checks that Panda wrote, and [oc5] subtract the ones that the bank paid. [oc6] Just leave out [oc7] the bank's fees, its mistakes, and the checks that bounced, because Panda never wrote those.

## Certified checks and stale checks (old)

```screen
# A certified check is __@ti1=yellow never outstanding__
[left 38]
image certified 1:1 w=500
[right]
big @o1 The bank __@o2 guarantees it__
list plain
- @o3 It takes the money out __@o4 right away__
- @o5 On the outstanding list, it // would be __@o6=yellow* subtracted twice__
--- @st
# A stale check is one that __@ti2 nobody ever cashed__
[left 38]
image stale-check 1:1 w=480
[right]
big @st1 An $800 check, 14 months old
list plain
- @st2 After six months, the bank // __@st3 does not have to pay it__
- @st4 So Panda Industries __@st5* voids it__
--- @vd
# Voiding the check is __@ti3=yellow not income__
journal
- @v1 Dr __@v1+0.2 Cash__ | 800
- @v2 Cr __@v2+0.2 Accounts payable__ | 800
text @v3 Panda Industries __@v4* still owes the supplier__
text @v5 State law may send the money __@v6 to the state__
```

Two kinds of checks need care. The first is a certified check. That's one that [o1] the bank has [o2] guaranteed. [o3] It takes the money out of the account [o4] right away, before the check even goes out. So a certified check is [ti1] never outstanding. [o5] If you put it on that list, you'd [o6] subtract it twice. [st] The second is a stale check, one that [ti2] nobody ever cashed. [st1] Say that Panda mailed a supplier $800, and 14 months later, the check's still on the list. [st2] Once a check is more than six months old, the bank [st3] doesn't have to pay it. [st4] So Panda [st5] voids it, which means that the check no longer counts. [vd] [v1] Debit cash, because the money never left. [v2] And credit accounts payable. It's [ti3] not income, because [v3] Panda [v4] still owes the supplier. [v5] And if the supplier never turns up, state law may say that the money has to go [v6] to the state.

## Cash between two accounts (trans)

```screen
# Panda Industries moves $15,000 to __@ti1 its payroll account__
timeline pad=0 0..8
- @t1 1 w=400 December 30 ;; Panda Industries // records both sides
- @t2 4.6 w=330 January 2 ;; The payroll bank // adds it
- @t3 7 w=330 January 3 ;; The main bank // takes it out
- @t1 year gray 0..3 Year 1
- @t1 year gray 3..8 Year 2
text @t4 On December 31, __@t5 neither bank__ has moved it yet
--- @ip
# One $15,000 transfer is in __@ip0 two reconciliations__
[left 38]
image moves-cash 1:1 w=500
[right]
list plain
- @ip1 Main account: // __@ip2 an outstanding check__
- @ip3 Payroll account: // __@ip4* a deposit in transit__
--- @sd
# Record __@ti2 both sides on the same day__
table Recorded in December | Main account | Payroll account | Total cash
- @sd1 Both sides | -$15,000 | +$15,000 | @sd2 __@sd2+0.2 No change__
- @sd3 Only the deposit | __@sd3b 0__ | +$15,000 | @sd4 __@sd4+0.2=yellow $15,000 too high__
- @sd5 Only the payment | -$15,000 | 0 | @sd6 __@sd6+0.2=yellow $15,000 too low__
```

Panda also has a second bank account, just for payroll. [t1] On December 30, it writes a $15,000 check from its main account [ti1] to payroll. [t2] The payroll bank adds the money on January 2. [t3] The main bank takes it out on January 3. [t4] So on December 31, [t5] neither bank has moved it yet. [ip] When Panda [ip0] reconciles the main account, [ip1] the $15,000 is [ip2] an outstanding check. [ip3] When it reconciles payroll, it's [ip4] a deposit in transit. [sd] What matters is that Panda records [ti2] both sides on the same day. [sd1] One account goes down, the other goes up, and [sd2] total cash doesn't change. [sd3] But say Panda records the deposit in December, and the payment in January. Then the main account [sd3b] still has the $15,000 at year-end, and so does payroll. [sd4] Cash is $15,000 too high. [sd5] Record only the payment in December, and [sd6] it's too low.

## When it will not balance (proof)

```screen
# If it will not balance, __@ti1=yellow never force it__
[left 38]
image search 1:1 w=480
[right]
list plain
- @n1 A small gap can hide // __@n2 two big mistakes, or a theft__
- @n3 Look for an amount that is __@n4 the gap__
- @n5 Or __@n6 half of the gap__: // added, but it should be subtracted
--- @pc
# A proof of cash checks __@ti2 four numbers__, not one
table tight December, Year 1 | Opening | Cash in | Cash out | Closing
- @pc1 The bank, corrected | $40,000 | $87,100 | $77,100 | $50,000
- @pc2 The books, corrected | 40,000 | 87,100 | 76,920 | 50,180
- @pc3 (total) Difference | 0 | 0 | @pc4 ((@pc4+0.2 180)) | @pc5 ((@pc5+0.2=black 180))
text @pc6 The mistake is in __@pc7* a payment, in December__
```

What if the two sides still don't match? [ti1] Never add a number just to make it work. [n1] Even a small gap can hide [n2] two big mistakes that almost cancel out, or a theft. So look for it. [n3] Look for an amount that's [n4] the same as the gap. Something may be missing. [n5] Then look for [n6] half of the gap. Something may have been added when it should've been subtracted. [pc] There's also a bigger version, called a proof of cash. It checks [ti2] four numbers: the opening balance, the cash that came in, the cash that went out, and the closing balance. [pc1] Say that Panda has found everything but the $180 mistake. [pc2] The opening balance and the cash in [pc3] both agree. [pc4] The cash out is off by $180, [pc5] and so is the closing balance. [pc6] So you know where to look, at [pc7] a payment in December.

## The whole thing on one screen (recap)

```screen
# How the two sides meet
recap
- @r1 :landmark: The bank's side | @r1b Add __@y1 deposits in transit__, // subtract __@y1b* outstanding checks__
- @r2 :book-open: The company's side | @r2b Whatever is __@y2* new on the statement__
- @r3 :pencil: A mistake | @r3b Ask what the books __@y3* should have said__
- @r4 :file-text: The entry | @r4b __@y4* The company's side__ only
- @r5 :arrow-left-right: A transfer | @r5b Both sides on __@y5* the same day__
- @r6 :search: No match | @r6b __@y6* Find it__, never force it
```

Here's the whole thing. [r1] On the bank's side, [r1b] [y1] add deposits in transit, and [y1b] subtract outstanding checks. [r2] On the company's side, [r2b] pick up [y2] whatever is new on the bank statement. [r3] For a mistake, [r3b] ask what the books [y3] should have said. [r4] The entry [r4b] is for [y4] the company's side only. [r5] Record a transfer [r5b] on [y5] the same day in both accounts. [r6] And if the two don't match, [r6b] [y6] find out why.

## Where to go next (outro)

[links] So don't worry when two records disagree. Every difference has a story, and your job is to find it. [next] In the next video, we'll reconcile a whole month of cash, the money coming in and the money going out, and not just the balance at the end.
