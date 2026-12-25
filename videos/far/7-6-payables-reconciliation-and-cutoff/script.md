---
number: 7.6
title: Payables reconciliation // and cutoff
subtitle: What do we really owe on December 31?
bear: aud
strip: One vendor | The ledger | What nobody recorded
question: MCQ-FAR-00965
---

## Two answers to one question (hook)

```screen
# What does Kodiak owe Sun Bear Packaging?
[left 50]
doc Sun Bear's statement ;; December 31
- @v Kodiak owes us | $50,000
[right]
doc Kodiak's books ;; December 31
- @k We owe them | $28,000
[full]
text @gap The two are **$22,000** apart
text @real! Kodiak really owes **$40,000**
```

It's December 31, and Kodiak gets a statement from one of its vendors, Sun Bear Packaging. [v] The statement says that Kodiak owes $50,000. [k] Kodiak's own books say $28,000. [gap] That's a gap of $22,000. So who's right? [real] Neither one. Kodiak owes $40,000. [title] In this video, you'll learn how to track down every dollar of a gap like that, how to tell which record to fix, and how to find the bills that aren't in anybody's records.

## Match them, line by line (match)

```screen
strip 1
# Cross off what matches, and look at the rest
[left 50]
doc Sun Bear's statement
- @s1 ~~@m1 Invoice 61~~ | ~~@m1 $29,000~~
- @s1 Invoice 80 | 4,000
- @s1 Invoice 95 | 9,000
- @s1 Invoice 98 | 8,000
- @s1 (total) Kodiak owes | $50,000
[right]
doc Kodiak's account
- @s2 ~~@m1 Invoice 61~~ | ~~@m1 $29,000~~
- @s2 Boxes returned | (1,000)
- @s2 (total) Kodiak owes | $28,000
[full]
eq @l1 Three invoices, $21,000 | @l2 + one return, $1,000 | @l3 **= the gap**
```

Put the two side by side. [s1] Here's what Sun Bear thinks is open, [s2] and here's what Kodiak has. Now cross off whatever is on both. [m1] Invoice 61, $29,000, is on both, so it isn't the problem. What's left is the whole gap. [l1] Three invoices that only Sun Bear has, $21,000, [l2] and one return that only Kodiak has, $1,000. [l3] That's the $22,000. So there are four items to run down, and each one has a story. You'll find it in the documents, not by guessing.

## Four stories (stories)

```screen
# Two can wait, and two need fixing
table What is left | What the documents say | So
- @i95 Invoice 95 | A check went out December 30 | @i95b **Timing:** wait
- @ret Boxes returned | @reta Sun Bear got them, no credit yet | @retb **Timing:** wait
- @i98 Invoice 98 | @i98a Shipped December 29, not recorded | @i98b **Record it**
- @i80 Invoice 80 | @i80a It is in another vendor's account | @i80b **Move it**
--- @adj
strip done 1 @both $40,000
# Fix each side for what it does not know yet
[left 50]
table fit Sun Bear's side | Amount
- @a1 Its statement | $50,000
- @a2 Check in the mail | (9,000)
- @a3 Boxes returned | (1,000)
- @both (double) (hl@both) Kodiak owes | @a4 $40,000
[right]
table fit Kodiak's side | Amount
- @b1 Its books | $28,000
- @b2 Invoice 98 | 8,000
- @b3 Invoice 80 | 4,000
- @both (double) (hl@both) Kodiak owes | $40,000
[full]
text @je Only Invoice 98 needs an entry: Dr Inventory, Cr Accounts payable
```

[i95] Invoice 95. Kodiak mailed a check for it on December 30, and Sun Bear doesn't have it yet. [i95b] Kodiak's books are right. It's only a matter of timing, so there's no entry. [ret] The return. Kodiak sent back $1,000 of damaged boxes, and recorded it. [reta] Sun Bear has the boxes, but it hasn't issued the credit. [retb] That's timing, too. Don't reverse it to make the two agree. [i98] Invoice 98 is different. [i98a] Sun Bear shipped $8,000 of film on December 29, FOB shipping point. That means it was Kodiak's as soon as it left Sun Bear's dock, even though it didn't show up until January. [i98b] So Kodiak owes for it, and has to record it. [i80] And Invoice 80. It looks unrecorded, [i80a] but a clerk put it in the account of Sun Bear Plastics, which is a different company. [i80b] So move it. If you recorded it, you'd count it twice. [adj] Now adjust each side. [a1] Start with the statement, [a2] take off the check, [a3] and take off the return. [a4] $40,000. [b1] Then take Kodiak's books, [b2] add Invoice 98, [b3] add Invoice 80. [both] $40,000. When both sides land on the same number, you've found everything between them. [je] And only one of the four needs a journal entry, Invoice 98. Debit inventory, and credit accounts payable, for the $8,000.

## Which record is wrong? (ledger)

```screen
strip 2
# Fix the record that does not match the document
eq @g1 $300,000 in the subledger | @g2 - $287,000 in the ledger | @g3 **= $13,000**
table The document | What is wrong | The fix
- @c1 Voided check, $6,000 | @c1b The ledger | @c1c Dr Cash, Cr Payables
- @c2 Freight bill, $5,000 | @c2b The ledger | @c2c Dr Accruals, Cr Payables
- @c3 Vendor's credit, $2,000 | @c3b The subledger | @c3c Correct it, no entry
--- @tie
strip done 2 @tb $298,000
# Now they agree, without a plug
[left 50]
table fit General ledger | Amount
- @t1 As it was | $287,000
- @t2 Voided check | 6,000
- @t3 Freight bill | 5,000
- @ta (double) Corrected | $298,000
[right]
table fit Subledger | Amount
- @t4 As it was | $300,000
- @t5 Vendor's credit | (2,000)
- @tb (double) Corrected | $298,000
```

That's one vendor. The next check is all of them together. Kodiak's subledger lists every vendor, and the total should match accounts payable in the general ledger. Invoice 98 is in both by now, and they still don't match. [g1] The subledger says $300,000. [g2] The ledger says $287,000. [g3] That's a $13,000 difference. So take each difference back to its document, and ask which record is wrong. [c1] A $6,000 check got lost, and Kodiak voided it. The void is in the subledger, but not in the ledger. [c1b] So the ledger is wrong, [c1c] and that takes an entry. Put the cash back, and put the payable back. [c2] A $5,000 freight bill is in the subledger, but in the ledger, it was coded to accrued liabilities. [c2b] The ledger again. [c2c] Reclassify it. Yes, it's a current liability either way, but these are two separate lines, and each one has to be right. [c3] And a vendor gave Kodiak a $2,000 credit. The ledger has it, and the subledger doesn't. [c3b] This time, the subledger is wrong, [c3c] so correct the vendor's account, and make no entry. [tie] [t1] Now the ledger starts at $287,000, [t2] adds the void, [t3] adds the freight bill, [ta] and comes to $298,000. [t4] The subledger starts at $300,000, [t5] takes off the credit, [tb] and lands in the same place. If a few dollars still won't tie, don't make up an entry to close the gap. That's called a plug, and a small gap can be two big errors that almost cancel.

## What nobody recorded (cutoff)

```screen
strip 3
# Two records can agree, and both be wrong
table @ask Does Kodiak owe it at December 31? | Answer
- @q1 Goods arrived December 29, no invoice yet | @a1! **Yes**
- @q2 A lawyer's bill, dated January 14, for December | @a2! **Yes**
- @q3 Sugar shipped January 5, FOB shipping point | @a3! **No**
- @q4 A check recorded in December, mailed January 8 | @a4! **Yes**, it is still owed
text @look Look at receiving reports, and at January's invoices and payments
```

But here's what matching can't do. If a bill isn't in either record, the two agree perfectly, and they're both wrong. So you have to look somewhere else, [ask] and the question is always the same. Had it happened by December 31? Try these. [q1] Goods arrived on December 29, and there's no invoice yet. [pause 1.5] [a1] Yes, Kodiak owes for them. It has the goods. [q2] A lawyer's bill, dated January 14, for work done in December. [pause 1.5] [a2] Yes. Don't go by the date on the bill. Go by when the work was done. [q3] Sugar that shipped on January 5. [pause 1.5] [a3] No, that's next year's purchase. [q4] And a check that Kodiak recorded on December 31, but kept in the office until January 8. [pause 1.5] [a4] Kodiak still owes that money. A check doesn't pay anybody until it leaves the building, so put the cash and the payable back. [look] To find things like these, look at receiving reports with no invoice, and at the invoices and payments that come in after year-end. And don't skip the small ones.

## Run the list on the right day (grni)

```screen
# The list and the ledger need the same cutoff
timeline 0..10 pad=170
- @run 2 December 30 ;; List of goods received, // not invoiced: $9,000
- @inv 8 December 31 ;; An invoice on the list // is entered: $4,000
- @dup span green 8..10 In both
eq @e1 $9,000 on the list | @e2 - $4,000 now in payables | @e3 **= $5,000**
text @other It works the other way, too: **add** goods that came in after the list was run
```

One more trap. At year-end, Kodiak makes a list of goods it's received, but hasn't been invoiced for, and accrues the total. [run] It ran the list on December 30, and it came to $9,000. [inv] The next day, the invoice for $4,000 of those goods came in, and somebody entered it in accounts payable. [dup] Now that $4,000 is in both places. [e1] So take the list, [e2] take out what's been invoiced since, [e3] and accrue $5,000. [other] It can go wrong the other way, too. If more goods come in after the list is run, and there's no invoice, they're in neither place, so you have to add them. The list has to stop on the same day as the ledger.

## One question at a time (recap)

```screen
# For each difference, ask in this order
flow
- @r1 Is it only waiting? | @r1b Yes > Timing: no entry | No
- @r2 Is the ledger wrong? | @r2b Yes > Make an entry | No
- @r3 (end) Fix the subledger: no entry
text @r4 Then look for what is in **neither one**
```

So for each difference, ask three things in order. [r1] Is it just waiting, on the mail or on the vendor? [r1b] Then it's timing, and there's nothing to record. [r2] If not, is the ledger wrong? [r2b] Then make an entry. [r3] If the ledger is right, the subledger is wrong, so correct the vendor's account, and leave the ledger alone. [r4] And when everything agrees, you're still not finished. Go and look for the bills that aren't in either one.

## Your turn (question)

Now you try one from the book. Grizzly Inc. mailed a check in one year, and recorded it in the next. You'll see three dates. Decide which one matters, and then ask what's wrong with Grizzly's books on December 31. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Both are $12,000 too high
[left 52]
table fit In December | Cash | Payables
- @a What happened | @a1 $(12,000) | $(12,000)
- @b What Grizzly recorded | @b1 $0 | $0
- @ok (total) (hl@ok) Too high by | $12,000 | $12,000
[right]
answers
- @x1 Overstated; no effect ;; Misses the payable
- @x2 No effect; overstated ;; Uses the bank's cash
- @ok Overstated; overstated
- @x3 Understated; understated ;; Recorded in December, but never mailed
```

A check pays the vendor when it leaves the building, and this one left on December 30. So that's the date that matters. [a] In December, Grizzly paid $12,000. [a1] Cash went down, and what it owed went down, too. [b] But the books don't show that until January. [b1] On December 31, nothing's been recorded. [ok] So cash and payables are both $12,000 too high. Now the wrong answers. [x1] The first one sees that the cash is gone, but forgets that the bill is paid. [x2] The second one looks at the bank, where the money was still sitting at year-end. But cash on the balance sheet comes from the books. The check is only outstanding. [x3] And the last one has it backward. That's what happens when a check is recorded in December, but stays in the office until January.

## Where to go next (outro)

When two records disagree, go to the document, and fix the one that's wrong. [links] The full chapter is free on cpabear.com, along with an exercise that takes a whole set of payables from start to finish. [next] In the next video, we'll put this unit to work in a simulation, with a draft note on contingencies that somebody got wrong. [date] See you there.
