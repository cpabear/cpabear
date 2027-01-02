---
number: 7.8
title: Payables reconciliation // and cutoff
subtitle: What do we really owe on December 31?
bear: aud
voice: Gillian
spoken: shine
links: Reconciling Inventory, PP&E, and Payables: the chapter, exercises, and practice questions
---

## Is every bill on the books? (hook)

```screen
# Are all the bills __@ti1 on the books__?
[left 38]
image bills 1:1 w=460
[right]
big @a1 __@a1b* Accounts payable__: what a company owes its vendors
list plain
- @a2 At year-end, __@a2b compare it with the documents__
- @a3 A missing bill can make profit __@a3b=yellow* look too high__
--- @ppg
# The SEC found some bills __@ti2 left for the next quarter__
logo ppg
[left 38]
image waiting-bill 1:1 w=460
[right]
big @p1 The paint company, in __@p1b early 2018__
list plain
- @p2 Legal and property tax bills: __@p2b about $312,000__
- @p3 A senior accounting officer said to // __@p3b=yellow leave them out until the next quarter__
small SEC order against PPG Industries, // September 26, 2019
--- @fix
# They belonged in __@ti3 the first quarter__
logo ppg
[left 38]
image law-books 1:1 w=460
[right]
big @f1 "...recognize expenses // __@f1b=line when they are incurred__ // or the benefit received."
text @f5 The rule goes by __@f5b* when the cost happened__, // not by when the bill is recorded
small SEC order against PPG Industries, // September 26, 2019
--- @out
# Somebody inside PPG __@ti6 spoke up__
logo ppg
[left 38]
image megaphone 1:1 w=460
[right]
list plain
- @f2 PPG fixed the quarter __@f2b before it filed__
- @f3 It later __@f3b restated 2016 and 2017__
- @f4 It settled with the SEC, __@f4b without // admitting or denying__ its findings
small SEC order against PPG Industries, // September 26, 2019
```

[a1] Accounts payable is [a1b] what a company owes its vendors. [a2] At year-end, somebody has to [a2b] compare it with the documents, and make sure that every bill [ti1] is on the books. [a3] If one is missing, an expense is often missing too, so profit [a3b] looks too high. [ppg] It happens at real companies. [p1] In [p1b] early 2018, {PPG|P P G}, the paint company, was closing its first quarter. [p2] The company had [p2b] about $312,000 of legal and property tax costs to record. [p3] The SEC found that a senior accounting officer told the staff to [p3b] leave them out, and put them [ti2] in the next quarter. [fix] The SEC's order gives the rule. [f1] Recognize expenses [f1b] "when they are incurred", and that was [ti3] the first quarter. [f5] So it goes by [f5b] when the cost happened, not by when the bill is recorded. [out] Somebody inside {PPG|P P G} [ti6] spoke up. [f2] The company fixed the quarter [f2b] before it filed. [f3] It later [f3b] restated 2016 and 2017, too. [f4] It settled with the SEC, [f4b] without admitting or denying the findings. [title] In this video, we'll take [match] one vendor's statement, [wait fix98] and explain every dollar of difference. Then we'll check [ledger] the whole list against the ledger, [cutoff] look for bills that nobody recorded, [grni] and count goods that came without one. Last, we'll do [trueup] estimates that were a little wrong, [payroll] and payroll.

## One vendor, two answers (match)

```screen
# Two records, and __@ti1 $22,000 between them__
[left 40]
image chocolate-line 1:1 w=500
[right]
big @k0 Kodiak Corp. makes __@k0b chocolate bars__
table @k1 Owed to __@k1b Sun Bear Packaging__ | Amount
- @v The vendor's statement | ((@v2=black $50,000))
- @k Kodiak Corp.'s books | ((@k2 $28,000))
--- @lay
# Cross off __@ti2 what matches__
[left 50]
doc Sun Bear Packaging's statement
- @s1 ~~@m1 Invoice 61~~ | ~~@m1 $29,000~~
- @s1 Invoice 80 | 4,000
- @s1 Invoice 95 | 9,000
- @s1 Invoice 98 | 8,000
- @s1 (total) Total | $50,000
[right]
doc Kodiak Corp.'s books
- @s2 ~~@m1 Invoice 61~~ | ~~@m1 $29,000~~
- @s2 Boxes returned | (1,000)
- @s2 (total) Total | $28,000
[full]
eq @l1 __@l1b Three invoices: $21,000__ | @l2 + __@l2b one return: $1,000__ | @l3 = __@l3b* $22,000__
```

[k0] Kodiak Corp. makes [k0b] chocolate bars, [k1] and it buys its boxes and wrapping film from [k1b] Sun Bear Packaging. On December 31, [v] Sun Bear's statement says that Kodiak owes [v2] $50,000. [k] Kodiak's own books say [k2] $28,000. They're [ti1] $22,000 apart, and as you'll see, neither one is right. [lay] So put them side by side. [s1] Here's what Sun Bear thinks is unpaid, [s2] and here's what Kodiak has. [m1] Now cross off [ti2] what matches. Invoice 61 is on both, so it isn't the problem. What's left is the whole difference: [l1] [l1b] three invoices that only Sun Bear has, [l2] and [l2b] one return that only Kodiak has. [l3] Together, that's [l3b] $22,000.

## Two of them only need time (wait)

```screen
# Invoice 95: __@ti1 the check is in the mail__
[left 38]
image mailbox 1:1 w=460
[right]
list plain
- @c1 December 30: Kodiak Corp. __@c1b mails $9,000__
- @c2 December 31: Sun Bear Packaging // __@c2b does not have it yet__
- @c3 Kodiak Corp. is right, so __@c3b* no entry__
--- @ret
# The return: __@ti2 the credit has not come__
[left 38]
image crushed-boxes 1:1 w=460
[right]
list plain
- @r1 Damaged boxes go back: __@r1b $1,000__
- @r2 Kodiak Corp. __@r2b lowers what it owes__
- @r3 Sun Bear Packaging has not sent // __@r3b its credit memo__ yet
- @r4 Do not reverse the return // __@r4b=yellow* just to make the two agree__
```

Four items are left, and the documents explain each one. The first two only need time. [c1] For invoice 95, Kodiak [c1b] mailed a check for $9,000 on December 30. [c2] On December 31, Sun Bear [c2b] doesn't have it yet, because [ti1] it's still in the mail. [c3] Kodiak's books are right, so there's [c3b] no entry. [ret] The return is the same. [r1] Kodiak sent back [r1b] $1,000 of damaged boxes, [r2] and [r2b] lowered what it owes. [r3] Sun Bear has the boxes, but [ti2] it hasn't sent [r3b] its credit memo. [r4] So ask for the credit. Don't reverse the return [r4b] just to make the two agree.

## Two of them need fixing (fix98)

```screen
# Invoice 98: __@ti1 bought in December__
timeline pad=0 0..9
- @w0 year green 0..5 Year 1
- @w0 year gray 5..9 Year 2
- @w1 2 w=380 __@w1b December 29__ ;; $8,000 of film is shipped
- @w2 7.5 w=300 __@w2b January 4__ ;; The film arrives
- @w3 span green 2..9 Kodiak Corp. owns it
text @w6 Free on board (FOB) shipping point: // __@w6b* the buyer owns it once it is shipped__
--- @ent
# Record the film, __@ti4 even on its way__
[left 38]
image wrap-rolls 1:1 w=460
[right]
journal December 31, Year 1
- @w4 Dr __@w4b Inventory__ | 8,000
- @w5 Cr __@w5b Accounts payable__ | 8,000
text @w7 Count it, too: __@w7b* both must go in the same year__
--- @wrong
# Invoice 80: __@ti2 in the wrong account__
[left 40]
image two-workshops 1:1 w=500
[right]
big @x1 A clerk put it under __@x1b Sun Bear Plastics__
list plain
- @x2 Move the $4,000 to __@x2b* the right vendor__
- @x3 The ledger's total is right: __@x3b no entry__
- @x4 Record it again, and the company // __@x4b=yellow* could pay it twice__
--- @adj
# Both sides __@ti3 come to $40,000__
[left 50]
table fit Sun Bear Packaging | Amount
- @a1 Its statement | $50,000
- @a2 Check in the mail | (9,000)
- @a3 Boxes returned | (1,000)
- @a4 (double) What is owed | ((@a4b $40,000))
[right]
table fit Kodiak Corp. | Amount
- @b1 Its books | $28,000
- @b2 Invoice 98 | 8,000
- @b3 Invoice 80 | 4,000
- @b4 (double) What is owed | ((@b4b $40,000))
```

The other two are Kodiak's mistakes. [w0] [w1] Sun Bear shipped $8,000 of wrapping film on [w1b] December 29. [w2] It didn't arrive until [w2b] January 4, but the terms were FOB shipping point. [w6] That means [w6b] the buyer owns it once it's shipped. [w3] So the film was already Kodiak's, [ti1] and it's a December purchase. [ent] [w4] Debit [w4b] inventory, [ti4] even though the film is still on its way, [w5] and credit [w5b] accounts payable. [w7] And make sure that the film is in the inventory count. The goods and the bill [w7b] go in the same year. [wrong] Invoice 80 looks as if nobody recorded it. [x1] But a clerk did, under [x1b] Sun Bear Plastics, which is another company. So it's just [ti2] in the wrong account. [x2] Move it to [x2b] the right vendor. [x3] The ledger's total doesn't change, so there's [x3b] no entry. [x4] If Kodiak records it again, it [x4b] could pay it twice. [adj] Now fix each side for what it didn't know. [a1] Start with the statement, [a2] take off the check, [a3] and take off the boxes. [a4] That's [a4b] $40,000. [b1] Then start with the books, [b2] add invoice 98, [b3] and add invoice 80. [b4] That's [b4b] $40,000, too. When [ti3] both sides agree, every dollar is explained.

## All the vendors, and the ledger (ledger)

```screen
# The list and the ledger __@ti1 should agree__
buckets h=190
- @g1 ![customer-cards] The subledger
  - An account for each vendor
  - ((@g1b=black $300,000))
- @g2 ![ledger] The general ledger
  - One account for all of them
  - ((@g2b=black $287,000))
text @g3 They are __@g3b $13,000 apart__
--- @doc
# The document says __@ti2 which record is wrong__
table The document | Wrong record | The fix
- @d1 A voided check, __@d1a $6,000__ | @d1b __@d1c The ledger__ | @d1d An entry
- @d2 A freight bill, __@d2a $5,000__ | @d2b __@d2c The ledger__ | @d2d An entry
- @d3 A vendor's credit, __@d3a $2,000__ | @d3b __@d3c=yellow The subledger__ | @d3d __@d3e* No entry__
--- @ent
# The ledger's mistakes __@ti3 take two entries__
journal The voided check
- @e1 Dr __@e1b Cash__ | 6,000
- @e2 Cr __@e2b Accounts payable__ | 6,000
journal The freight bill, moved
- @e3 Dr __@e3b Accrued liabilities__ | 5,000
- @e4 Cr __@e4b Accounts payable__ | 5,000
--- @tie
# Now they agree, __@ti4* with nothing made up__
table | Ledger | Subledger
- @t1 Balance | $287,000 | $300,000
- @t2 Voided check | 6,000 | Already in
- @t3 Freight bill | 5,000 | Already in
- @t4 Vendor's credit | Already in | (2,000)
- @t5 (double) Corrected | ((@t5b $298,000)) | $298,000
--- @hid
# A small gap can __@ti8 hide two big errors__
table In the ledger | Payables
- @b1 A bill that is missing | __@b1b=yellow (50,000)__
- @b2 A bill recorded twice | __@b2b=yellow 49,000__
- @b3 (total) All that you see | $(1,000)
text @b3 Check each item, __@b3b* not only the total__
```

That was one vendor. Next, check all of them together. [g1] Kodiak's subledger has an account for each vendor, and they add up to [g1b] $300,000. [g2] The general ledger has one account for all of them, and it says [g2b] $287,000. Those two [ti1] should agree, [g3] but they're [g3b] $13,000 apart. [doc] So take each difference back to its document, and ask [ti2] which record is wrong. [d1] Kodiak voided, or canceled, a check for [d1a] $6,000 that got lost. Only the subledger has the void, [d1b] so [d1c] the ledger is wrong, [d1d] and it needs an entry. [d2] A [d2a] $5,000 freight bill is in the subledger, but the ledger has it in accrued liabilities. [d2b] That's [d2c] the ledger again, [d2d] so make another entry. [d3] And a vendor gave Kodiak a [d3a] $2,000 credit, which only the ledger has. [d3b] This time, it's [d3c] the subledger. [d3d] Correct it, with [d3e] no entry. [ent] So [ti3] the ledger needs two entries. [e1] The voided check paid nobody, so put back [e1b] the cash, [e2] and [e2b] the payable. [e3] For the freight, debit [e3b] accrued liabilities, [e4] and credit [e4b] accounts payable, because they're separate lines on the balance sheet. [tie] [t1] Start with the two balances. [t2] The ledger goes up by $6,000 for the check, [t3] and by $5,000 for the freight. [t4] The subledger goes down by $2,000 for the credit. [t5] Now both are [t5b] $298,000, and you got there [ti4] with nothing made up. [hid] What if only $1,000 is left? Don't just write it off. [b1] One missing bill could make the ledger [b1b] $50,000 too low, [b2] and a bill that's in there twice, [b2b] $49,000 too high. [b3] [ti8] They almost cancel, [b3b] so check each item, not only the total.

## Bills that nobody recorded (cutoff)

```screen
# Two records can agree, and __@ti1=yellow* both be wrong__
[left 40]
image missed-envelope 1:1 w=500
[right]
list plain
- @n1 A bill that is __@n1b in neither record__ // makes no difference between them
- @n2 So ask one question: __@n2b* had it happened // by December 31?__
--- @ask
# Does Kodiak Corp. __@ti2 owe it at December 31__?
table What happened | Owed?
- @q1 Cocoa arrived on December 29, with no invoice | @a1! __@a1b Yes__
- @q2 A lawyer's bill, dated January 14, for December | @a2! __@a2b Yes__
--- @way
# Were the goods __@ti7 on their way__?
[left 36]
image delivery-truck 1:1 w=450
[right]
table Shipped | Owed at year-end?
- @q3 January 5: sugar, // FOB shipping point | @a3! __@a3b=yellow No__
- @q4 December 30: nuts, // FOB destination | @a4! __@a4b=yellow No__
--- @law
# The lawyer's bill __@ti3 changes two statements__
journal December 31, Year 1
- @j1 Dr __@j1b Legal expense__ | 2,500
- @j2 Cr __@j2b Accrued liabilities__ | 2,500
list plain
- @j3 Without it, Year 1's profit is __@j3b=yellow $2,500 too high__
- @j4 And its liabilities are __@j4b=yellow $2,500 too low__
--- @held
# A check in the drawer __@ti4=yellow* has paid nobody__
[left 38]
image drawer-check 1:1 w=460
[right]
text @h1 Recorded December 31, __@h1b mailed January 8__
journal December 31, Year 1
- @h2 Dr __@h2b Cash__ | 7,000
- @h3 Cr __@h3b Accounts payable__ | 7,000
--- @where
# Where do you __@ti5 find them__?
cards h=200
- @y1 ![packages] __@y1b Receiving reports__ ;; With no invoice
- @y2 ![bills] __@y2b January's bills__ ;; Not paid yet
- @y3 ![check] __@y3b January's payments__ ;; The small ones, too
```

But [n1] what about a bill that's [n1b] in neither record? It makes no difference between them. They [ti1] agree, and they're both wrong. [n2] So go and look, with one question: [n2b] had it happened by December 31? [ask] Let's go through what somebody finds, and ask each time if Kodiak [ti2] owes the money at December 31. [q1] Some cocoa came on December 29, and there's no invoice yet. [a1] Kodiak [a1b] owes that money, because it already has the cocoa. [q2] A lawyer's bill is dated January 14, and it's for work in December. [a2] Kodiak [a2b] owes that, too. Go by when the work was done, not by the date on the bill. [way] What about goods [ti7] on their way? [q3] Sugar was shipped on January 5, FOB shipping point. [a3] That's [a3b] not owed in Year 1, because nothing had been shipped by December 31. [q4] And nuts were shipped on December 30, FOB destination, which means that they're Kodiak's only when they arrive. [a4] They're still on a truck, so that's [a4b] not owed yet. [law] Take the lawyer's bill, for $2,500. [j1] Debit [j1b] legal expense, [j2] and credit [j2b] accrued liabilities. [ti3] Two statements change. [j3] Without the entry, Year 1's profit would be [j3b] too high, [j4] and its liabilities [j4b] too low. [held] Now a check for $7,000. [h1] Kodiak recorded it on December 31, but kept it in a drawer, and [h1b] mailed it on January 8. A check [ti4] pays nobody until it leaves the building. [h2] So put back [h2b] the cash, [h3] and [h3b] what's owed. [where] Where do you [ti5] find these? [y1] Look at [y1b] receiving reports that have no invoice, [y2] at [y2b] bills that come in January, [y3] and at [y3b] January's payments, the small ones too.

## Goods that came with no bill (grni)

```screen
# The list stopped __@ti1 a day too soon__
timeline pad=0 0..10
- @i0 year green 0..6 Year 1
- @i0 year gray 6..10 Year 2
- @i1 2 w=400 __@i1b December 30__ ;; The list of goods received, // not invoiced: __@i1c $9,000__
- @i2 6 ^ w=520 __@i2b December 31__ ;; An invoice for $4,000 is entered
list plain
- @i4 The same day, __@i4b $2,000 more goods__ arrive
- @i3 The list and the ledger need __@i3b* the same last day__
--- @bri
# Bring the list __@ti2 up to December 31__
bridge h=400 $
- @o1 (start) The list | 9000
- @o2 Now in payables | -4000
- @o3 Came in later | +2000
- @o4 (total) To accrue | ((@o4b 7000))
text @o5 Dr Inventory, Cr __@o5b* Goods received, not invoiced__
```

For goods with no invoice, [i0] Kodiak keeps a list, and accrues the total. But [i1] it ran the list on [i1b] December 30, [ti1] a day too soon. It came to [i1c] $9,000. [i2] On [i2b] December 31, somebody entered the invoice for $4,000 of those goods. [i4] And [i4b] $2,000 of new goods arrived. [i3] The list and the ledger need [i3b] the same last day. [bri] So bring the list [ti2] up to December 31. [o1] Start with $9,000. [o2] Take off the $4,000 that's in accounts payable now, or it counts twice. [o3] Add the $2,000 that came in later, or it's in neither place. [o4] Kodiak accrues [o4b] $7,000. [o5] Debit inventory, and credit a liability called [o5b] goods received, not invoiced.

## When the real bill comes (trueup)

```screen
# The electric bill __@ti1 has not come yet__
[left 38]
image power-plant 1:1 w=480
[right]
table December's electricity | Amount
- @u1 Estimated, and accrued | ((@u1b=black $18,000))
- @u2 The real bill | ((@u2b $19,200))
- @u3 (total) Still to record | $1,200
--- @whe
# Which year __@ti2 gets the $1,200__?
timeline pad=0 0..12
- @whe year green 0..2 Year 1
- @whe year gray 2..12 Year 2
- @z0 7 ^ w=420 __@z0b February 20__ ;; The statements are issued
- @z1 3.6 w=360 __@z1b January 12__ ;; If the bill comes here
- @z2 10 w=360 __@z2b March 10__ ;; If the bill comes here
buckets
- @z3 Before the statements are issued
  - @z3 __@z3b* Year 1__: raise the accrual
- @z4 After the statements are issued
  - @z4 __@z4b* Year 2__: a change in estimate
--- @bon
# The SEC found one __@ti3 put off for a quarter__
logo ppg
[left 38]
image calendar 1:1 w=440
[right]
list plain
- @l5 PPG's bonus cost not yet recorded: __@l5b about $963,000__
- @l6 The officer said to __@l6b=yellow wait for the next quarter__
- @l7 If the facts were already there, // waiting is __@l7b=yellow* an error__, not an estimate
```

Some bills have to be estimated. [u1] Kodiak's electric bill for December [ti1] hasn't come yet, so it accrues [u1b] $18,000. [u2] Then the real bill comes, and it's [u2b] $19,200. [u3] That leaves $1,200 to record. [whe] In [ti2] which year? It depends on [z0] when the statements are issued. Here, that's [z0b] February 20. [z1] If the bill comes [z1b] on January 12, [z3] that's before, so raise the accrual, and it's an expense of [z3b] Year 1. [z2] If it comes [z2b] on March 10, [z4] that's after. It's a change in estimate, and an expense of [z4b] Year 2. Nothing is restated. [bon] That's called truing up an accrual. The SEC found one at {PPG|P P G} that was [ti3] put off for a quarter. [l5] The company had [l5b] about $963,000 more bonus cost to record, [l6] and the same officer told the staff to [l6b] wait for the next quarter. [l7] When the facts are already there, leaving them out is [l7b] an error, and an error gets corrected.

## Money held back from paychecks (payroll)

```screen
# Payroll has no __@ti1 vendor to compare with__
[left 38]
image pay-stubs 1:1 w=460
[right]
big @p0 Each month, for health insurance
list plain
- @p1 Held back from paychecks: __@p1b $2,000__
- @p2 Paid to the insurance company: __@p2b $6,000__
- @p3 All $6,000 is recorded as __@p3b=yellow an expense__
--- @gro
# The balance __@ti2=yellow only goes up__
columns h=360 bare lines=2
- @m1 March // $6,000 | 6000
- @m2 June // $12,000 | 12000
- @m3 September // $18,000 | 18000
- @m4 December // $24,000 | 24000
text @m5 It should usually hold __@m5b* the last payday or two__
--- @mov
# Move it out of __@ti3 expense__
journal December 31, Year 1
- @s1 Dr __@s1b Health insurance premiums withheld__ | 24,000
- @s2 Cr __@s2b Employee benefits expense__ | 24,000
text @s3 The employees' part is __@s3b* already in wages expense__
```

Last, payroll. When Kodiak holds back money from paychecks, it owes that money to somebody. But there's [ti1] no vendor's statement, so compare the account with the payroll records. [p0] Each month, [p1] it holds back [p1b] $2,000 for health insurance. [p2] It pays the insurance company [p2b] $6,000, which is the employees' part and its own, [p3] and it records all of it as [p3b] an expense. [gro] So nothing ever lowers the liability. [m1] It's $6,000 by March, [m2] and it [ti2] only goes up, [m3] month [m4] after month, to $24,000. [m5] It should usually hold [m5b] the last payday or two. [mov] When it keeps growing, the payments are going somewhere else. Here, it's to expense. [s1] So debit [s1b] the liability, [s2] and credit [s2b] benefits expense. [s3] The employees' part was [s3b] already in wages expense, so [ti3] the expense was counted twice.

## The whole thing on one screen (recap)

```screen
# One question for each difference
recap
- @r1 :mail: Only waiting? | __@r1b* No entry__
- @r2 :book-open: The ledger is wrong? | __@r2b* Make an entry__
- @r3 :users: The subledger is wrong? | __@r3b* Correct it__, with no entry
- @r4 :search: In neither record? | __@r4b* Look in January__, and at receiving reports
- @r5 :zap: An estimate was off? | __@r5b* Were the statements issued?__
- @r6 :wallet: A payroll balance grows? | __@r6b* The payments went elsewhere__
```

Here it is on one screen. [r1] If a difference is only waiting for the mail, or for the vendor, there's [r1b] no entry. [r2] If the ledger is wrong, [r2b] make an entry. [r3] If the subledger is wrong, [r3b] correct it, and leave the ledger alone. [r4] For bills in neither record, look at receiving reports, and at [r4b] what comes in January. [r5] If an estimate was off, ask [r5b] if the statements were already issued. [r6] And if a payroll liability keeps growing, [r6b] the payments went somewhere else.

## Where to go next (outro)

[links] So when two records disagree, don't ask which one looks better. Ask what the document says. [next] In the next video, we'll go back to contingencies, and correct a draft note that has mistakes in it.
