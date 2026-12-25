---
number: 3.6
title: Receivables rollforward: // ledger against subledger
subtitle: Two records, and the balance they should both show
bear: fishing
question: MCQ-FAR-00930
links: Reconciliations and Rollforwards: the chapter and practice questions
---

## Only $1,000 apart (hook)

```screen
# What do Polar Co.'s customers owe it?
table
- @gl General ledger | $118,000
- @sub Customer subledger | 117,000
- @gap (total) Difference | $1,000
list
- @plug The easy way: write off the $1,000
- @neither Both numbers are wrong, and the right one is **$120,000**
```

On December 31, Polar Co. checks what its customers owe. [gl] The general ledger says $118,000. [sub] The customer records say $117,000. [gap] They're only $1,000 apart. [plug] So somebody on the staff says to write off the $1,000, and go home. [neither] But both numbers are wrong. There are three mistakes in here, and customers really owe Polar $120,000. [title] In this video, you'll learn to build the number that both records should show, find out why they don't, and decide which mistakes need an entry.

## One balance, kept twice (records)

```screen
# One number, and the names behind it
[left 46]
doc General ledger
- @gl (total) Accounts receivable | $118,000
[right]
doc Customer subledger
- @s1 Panda Industries | $52,000
- @s1+0.3 Cub Co. | 40,000
- @s1+0.6 Sloth Security | 25,000
- @s2 (total) All customers | $117,000
[full]
text @both Every credit sale and every payment should reach **both**.
```

First, why are there two records? [gl] The general ledger keeps one number for all of accounts receivable. It's called the control account. [s1] The subledger keeps the detail, one balance for each customer, so Polar knows who to call. [s2] Add up the customers, and you should get the number in the ledger. [both] Every credit sale and every payment is supposed to reach both. When the totals don't match, something reached only one of them, or reached one of them wrong.

## Build it from the source (sources)

```screen
# Do not copy the ledger to test the ledger
table The line | Where it comes from
- @l0 Beginning balance | Last year's statements
- @l1 Credit sales | Sales journal
- @l2 Collections | Cash receipts journal
- @l3 Credit memos | Credit memo register
- @l4 Write-offs and recoveries | Approved lists and collection records
text @never Never solve for a line to make it come out right.
--- @cash
# Not all of the cash came from customers' accounts
table tight Cash receipts journal | $230,000
- @c1 Cash sales | (20,000)
- @c2 Sale of an old van | (5,000)
- @c3 (double) Collections on account | $205,000
```

So which record is right? To find out, build a third number, called a rollforward. Take the balance at the start of the year, add what went up, and subtract what went down. The trick is where each line comes from. [l0] The beginning balance comes from last year's statements. [l1] Credit sales come from the sales journal, [l2] collections from the cash receipts journal, [l3] credit memos from their own register, [l4] and write-offs from the approved list. None of it comes from the ledger, because the ledger is what you're testing. [never] And don't solve for a missing line. A line that you made up to fit will always fit. [cash] Be careful with the cash receipts journal. It shows $230,000 for the year. [c1] But $20,000 of that was cash sales, which were never receivables, [c2] and $5,000 came from selling an old van. [c3] Only $205,000 was collected on account.

## The rollforward (roll)

```screen
# The balance should be $115,000
bridge h=500 max=350 $
- @b0 (start) Beginning balance | 100
- @b1 Credit sales | +240
- @b2 Recoveries put back | +2
- @b3 Collections | -205
- @b4 Credit memos | -14
- @b5 Write-offs | -8
- @b6 (total) Ending balance | 115
small @b0 In thousands of dollars
```

Now put it together. [b0] Polar started the year with $100,000 of receivables. [b1] It sold $240,000 on credit. [b2] It put back $2,000 of accounts that it had written off, because those customers paid after all. [b3] It collected $205,000, [b4] gave credits of $14,000 for returns, [b5] and wrote off $8,000. [b6] That leaves $115,000. So the ledger looks $3,000 too high, and the subledger looks $2,000 too high. Now you know what you're looking for.

## Fix each side for its own mistakes (halves)

```screen
# Two halves, and one corrected balance
[left 50]
table General ledger | $118,000
- @g1 Unposted credit memo | (3,000)
- @g2 (double) Corrected | $115,000
[right]
table Subledger | $117,000
- @h1 Invoice entered twice | (2,000)
- @h2 (double) Corrected | $115,000
[full]
text @net A $1,000 difference was hiding $5,000 of mistakes.
--- @entry
# Only a mistake in the ledger gets an entry
journal The credit memo
- @entry Dr Sales returns and allowances | 3,000
- @e2 Cr Accounts receivable | 3,000
note @dup The invoice entered twice ;; Delete it from the subledger. The ledger already has it right.
```

Work on each side by itself, the way you do in a bank reconciliation. [g1] Polar's register shows a $3,000 credit memo that reached the customer's account, but never reached the ledger. [g2] Take it out, and the ledger is at $115,000. [h1] In the subledger, one $2,000 invoice was typed in twice. [h2] Take one out, and that's $115,000, too. [net] Look at what almost happened. The two records were $1,000 apart, but there were $5,000 of mistakes behind it. [entry] Now, which of them needs a journal entry? Only the one that's wrong in the ledger. Debit sales returns and allowances, [e2] and credit accounts receivable, for $3,000. [dup] The other invoice is only wrong in the subledger, so you fix it there. If you made an entry for it, you'd break a number that was right.

## When both records agree, and both are wrong (cutoff)

```screen
# A sale that neither record has
timeline 0..8 w=420
- @ship 1 December 31 ;; Shipped, FOB shipping point
- @inv 6 January 4 ;; Invoiced, in both records
- span row=1 gray 0..2 This year
- @next span row=1 gray 2..8 Next year
stack max=120 Accounts receivable
- @old gray 115 $115,000 ;; Both records
- @new green 5
note @now Now $120,000
--- @fix
# Record the sale in the year it happened
journal December 31
- @fix Dr Accounts receivable | 5,000
- @f2 Dr Cost of goods sold | 3,000
- @f3 Cr Sales revenue | 5,000
- @f4 Cr Inventory | 3,000
```

So both records say $115,000, and the rollforward does, too. Are we done? Not yet. Three records can agree, and all be missing the same thing. [ship] Polar's shipping log shows an order for $5,000 that left on December 31, FOB shipping point. That means it was sold the moment it left. [inv] But the invoice wasn't typed until January 4, so the sales journal, the ledger, and the subledger all put it [next] in the next year. You'd never find it by comparing the books with each other. You need something from outside them, like the shipping log. [old] So the $115,000 [new] is $5,000 short, [now] and the right balance is $120,000. [fix] Record the receivable, [f3] and the sale. [f2] And because the goods are gone, record their $3,000 cost, [f4] and take them out of inventory.

## Reductions with no cash (noncash)

```screen
# Receivables can go down with no cash from customers
cards
- @n1 :signature: A note is signed ;; It moves to notes receivable
- @n2 :handshake: Accounts are factored ;; They come out at face
- @n3 :lock: Accounts are pledged ;; They stay in
```

A few more things belong in a rollforward. [n1] If a customer signs a note for what it owes, the balance moves from accounts receivable to notes receivable. No cash came in, but accounts receivable went down. [n2] If Polar factors some accounts, and it counts as a sale, they come out at their full face amount, not at the cash it got for them. [n3] But if it only pledges them, they're still Polar's, so they stay. And once the balance is fixed, go back to the allowance. The aging schedule comes from the subledger, mistakes and all, so run it again.

## The whole thing on one screen (recap)

```screen
# Whose mistake is it?
recap
- @r1 Wrong in the ledger | @r1b Make an entry
- @r2 Wrong in the subledger | @r2b Fix the subledger
- @r3 Missing from both | @r3b Make an entry, and add it to both
- @r4 Two reports, for different dates | @r4b Run them for the same date
- @r5 No explanation yet | @r5b Keep looking, and never plug it
```

Here it is on one screen. When two records don't match, ask whose mistake it is. [r1] If the ledger is wrong, [r1b] make an entry. [r2] If only the subledger is wrong, [r2b] fix it there. [r3] If something is missing from both, [r3b] it needs an entry, and it goes into both. [r4] If the two reports are for different dates, [r4b] just run them again for the same one. [r5] And if you can't explain it yet, [r5b] keep looking. Don't make up an entry to close the gap.

## Your turn (question)

Now you try one from the book. Polar Co.'s ledger is higher than its subledger again, this time by $1,700. You have four possible mistakes. For each one, ask which record it changes, which way, and by how much. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Which mistake puts the ledger $1,700 higher?
table The mistake | Ledger | Subledger | The ledger is
- @a1 Credit memo, in the ledger only | (1,700) | 0 | @a2 1,700 lower
- @b1 Invoice twice in the subledger | +850 | +1,700 | @b2 850 lower
- @c1 Payment, in the ledger only | (850) | 0 | @c2 850 lower
- @d1 Credit memo posted as a debit | @d2 +850 | @d2 (850) | @d3 **1,700 higher**
--- @ans
# Polar: the credit memo posted as a debit
answers
- @x1 A $1,700 credit memo... ;; The right size, but the wrong way
- @x2 An $850 invoice... ;; Makes the subledger higher
- @x3 An $850 customer payment... ;; Makes the ledger lower
- @ok An $850 credit memo... ;; Up $850, when it should go down $850
```

Take them one at a time. [a1] A credit memo brings receivables down. If it only reached the ledger, [a2] the ledger would be $1,700 lower, not higher. [b1] An invoice entered twice makes the subledger too high by $850, [b2] so again, the ledger is the lower one. [c1] A payment brings receivables down, too. If it only reached the ledger, [c2] the ledger would be $850 lower. [d1] That leaves the last one. This credit memo did get posted, but as a debit. The ledger should have gone down by $850, and it went up by $850. [d2] That's off by twice the amount, [d3] so the ledger is $1,700 too high. [ans] Now look at the wrong answers again. [x1] The first one is there to tempt you, because it has the same $1,700 in it. The size is right, but the direction is wrong. [x2] The second one changes the subledger, and in the wrong direction for us. [x3] The third one is the wrong way, too, and only half the size. [ok] So it's the credit memo posted as a debit. When a difference is an even number, cut it in half, and look for an item of that size. Somebody may have put it on the wrong side.

## Where to go next (outro)

That's the receivables rollforward, and that's the end of this unit. [links] The full chapter is free on cpabear.com, along with practice questions. [next] In the next video, we'll start on inventory, with goods that are still on the truck. [date] See you there.
