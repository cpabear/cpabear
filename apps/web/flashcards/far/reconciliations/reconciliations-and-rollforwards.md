---
chapter: far-reconciliations-and-rollforwards
---

## reconciliation-vs-rollforward
title: Reconciliation vs. rollforward
section: how-reconciliations-and-rollforwards-work

Reconciliation vs. rollforward

???

A **reconciliation** compares the ledger balance with another record **at a single date** and explains every difference.

A **rollforward** explains how a balance moved **over a period**: beginning balance + increases - decreases = ending balance.

## rollforward-line-sources
title: Where rollforward lines come from
section: the-rollforward-identity

Rollforward lines: where should each come from?

???

From its **own journal or source documents**, not from the ledger account being tested.

A rollforward that solves for one of its lines agrees with the ledger by construction, so it proves nothing about that line.

## receivables-rollforward-lines
title: Receivables rollforward
section: the-rollforward-identity

Receivables rollforward: two increases and three decreases

???

**Increases:** credit sales, and recoveries reinstated.

**Decreases:** collections on account, credit memos, and write-offs.

## cash-receipts-journal-total
title: Cash receipts journal total
section: the-rollforward-identity

Cash receipts journal \$700,000, including cash sales \$60,000 and a bank loan \$50,000.

Decrease in receivables?

???

**\$590,000.** \$700,000 - \$60,000 - \$50,000.

Cash sales, loan proceeds, and proceeds from selling assets never pass through receivables, so the journal total is not the rollforward line.

## two-sided-subledger-reconciliation
title: Subledger and ledger disagree
section: reconciling-a-subledger-to-the-general-ledger

Ledger \$83,000, missing a \$2,000 credit memo. Subledger \$80,000, missing a \$1,000 credit sale.

Correct balance, and which needs an entry?

???

**\$81,000**, and only the **credit memo** needs an entry.

- Ledger: \$83,000 - \$2,000 = \$81,000
- Subledger: \$80,000 + \$1,000 = \$81,000

The sale is simply added to the subledger.

## agreement-is-not-proof
title: When subledger and control account agree
section: reconciling-a-subledger-to-the-general-ledger

Subledger and control account agree: can both be wrong?

???

**Yes.** A transaction may be missing from both records, or in the wrong period in both.

That is why a reconciliation is paired with evidence from outside the books, such as shipping and receiving records around year-end, the physical count, and vendor statements.

## differences-that-need-an-entry
title: Differences that need an entry
section: classifying-a-difference

Reconciling differences that need a ledger entry: two kinds

???

1. An **error in the general ledger**: a missing, duplicated, or misclassified posting.
2. A **cutoff error**: the ledger has the item in the wrong period.

An error in the subledger or an outside record is fixed there, and a timing difference with the right cutoff is only listed until it clears. Neither gets an entry.

## difference-clues
title: Clues in a difference
section: investigating-an-unexplained-difference

Clues in a difference: equals one transaction, twice an item, divisible by 9

???

- **Equals one transaction:** posted in one record and not the other.
- **Twice an item:** a sign error, added when it should have been subtracted.
- **Divisible by 9:** a transposition, such as \$640 recorded as \$460.

## never-book-a-plug
title: An unexplained difference
section: investigating-an-unexplained-difference

Why not expense a small unexplained difference?

???

A plug **buries the cause**, and a small net difference can hide larger errors that offset. A difference in cash may be a theft, and one that recurs or grows signals a control deficiency.

A truly small residual may be written off only after investigation, with approval, and under a set threshold.

## proof-of-cash-columns
title: Proof of cash columns
section: proof-of-cash

Proof of cash: four columns, and why use one

???

**Beginning balance, receipts, disbursements, and ending balance.**

Each column must reconcile on its own, so a difference shows up in the column, and the month, where it arose. A bank reconciliation compares only two balances on one date.

## proof-of-cash-two-columns
title: Columns that one item changes
section: each-item-changes-two-columns

Proof of cash: columns changed by last month's item vs. this month's item

???

- **Last month's, settled this month:** the beginning balance, and receipts or disbursements.
- **This month's:** receipts or disbursements, and the ending balance.
- **Last month's, still open:** the beginning and ending balances.

No item changes one column alone.

## proof-of-cash-outstanding-checks
title: Outstanding checks in a proof of cash
section: each-item-changes-two-columns

Proof of cash, bank's side: this month's outstanding checks

???

**Add** them to disbursements, and **subtract** them from the ending balance. They are this month's payments that the bank has not made yet, and paying more leaves less.

**Last month's** come off both the beginning balance and disbursements.

## corrected-book-disbursements
title: Corrected disbursements per books
section: a-proof-of-cash-item-by-item

Books' disbursements \$55,000. Unbooked: \$300 bank fee, \$900 NSF check. One \$600 check was recorded twice.

Corrected disbursements?

???

**\$55,600.** \$55,000 + \$300 + \$900 - \$600.

The same items change the books' ending balance the other way: the fee and the NSF check lower it, and the second \$600 is put back.

## transfer-between-own-accounts
title: Transfer between own accounts
section: a-proof-of-cash-item-by-item

Transfer between a company's own accounts: revenue, expense, or cash flow?

???

**None of them.** One account's balance falls, the other's rises, and total cash stays the same.

The books still record both sides. When a proof of cash adds up several accounts, take transfers out of both receipts and disbursements.

## cash-missing-from-both-records
title: Limit of a proof of cash
section: when-the-balance-agrees-but-the-month-does-not

Proof of cash: theft it finds vs. theft it misses

???

**Finds:** cash taken from the account and put back within the month. The bank's receipts and disbursements are both higher than the books', though the balances agree.

**Misses:** cash sales pocketed before anyone records or deposits them. They are in neither record.

## intercompany-cash-in-transit
title: Intercompany cash in transit
section: reconciling-intercompany-balances

Bear's receivable from its subsidiary \$50,000; subsidiary's payable \$42,000, after mailing \$8,000 December 31.

Bear's entry?

???

The company that has not caught up records the item in transit:

```journal
Dr. Cash[a] 8,000
Cr. Receivable from subsidiary[a] 8,000
```

Both balances are now \$42,000, which is eliminated **in full**, whatever Bear's ownership percentage.

## adjusted-balances-do-not-agree
title: Adjusted cash balances that disagree
section: investigating-an-unexplained-difference

Adjusted book balance \$1,260 above adjusted bank balance. Only deposit in transit: \$630.

Likely cause?

???

**A sign error.** The \$630 deposit in transit was subtracted from the balance per bank instead of added, which throws the total off by twice the deposit.

## ending-receivables-from-rollforward
title: Ending receivables from a rollforward
section: the-rollforward-identity

Receivables \$80,000, credit sales \$500,000, collections \$470,000, reinstated \$500, credit memos \$6,000, write-offs \$3,000.

Ending balance?

???

**\$101,500**: \$80,000 + \$500,000 + \$500 - \$470,000 - \$6,000 - \$3,000.

## difference-that-grows-each-month
title: Difference that grows each month
section: investigating-an-unexplained-difference

Ledger exceeds the subledger by more each month: likely cause?

???

**Something is failing systematically**, such as a batch of transactions that reaches the ledger but not the subledger, or manual entries to the control account.

It could also be a sign of **lapping** or another misappropriation.

## adjusted-bank-balance
title: Adjusted bank balance
section: review-findings

Bank \$40,000, deposits in transit \$5,000, outstanding checks \$7,500, another customer's \$500 check charged in error.

Adjusted cash?

???

**\$38,000.** \$40,000 + \$5,000 - \$7,500 + \$500.

A bank error is corrected on the bank side. The company asks the bank to reverse it and records no entry.

## check-recorded-too-high
title: Check recorded at the wrong amount
section: review-findings

\$680 check to a supplier recorded in the books as \$860.

Correcting entry?

???

The books took out \$180 too much, so cash goes **up**:

```journal
Dr. Cash[a] 180
Cr. Accounts payable[l] 180
```

Had the books recorded the check at less than \$680, the difference would be subtracted from the book balance.

## certified-check-not-outstanding
title: Certified checks
section: certified-and-stale-checks

Is an uncashed certified check an outstanding check?

???

**No.** The bank deducted it from the account when it certified the check, so the balance per bank already reflects it. Listing it would subtract it twice.

## void-a-stale-check
title: Voiding a stale check
section: certified-and-stale-checks

\$600 check to a supplier, outstanding over a year, is voided.

Entry?

???

Voiding the check does not cancel the debt, so the payable comes back. It is **never income**.

```journal
Dr. Cash[a] 600
Cr. Accounts payable[l] 600
```

A liability is removed only when it is paid or the creditor legally releases the debtor.

## transfer-recorded-in-two-periods
title: Transfer recorded in two periods
section: transfers-between-bank-accounts

Own-account transfer, receipt booked before year-end, payment after: effect on cash

???

**Overstated.** The same cash is counted in both accounts. Recorded the other way round, it is in neither account, and cash is understated.

Either way, record the late side in the right period.

## transfer-dates-books-and-banks
title: Dates on a schedule of transfers
section: a-schedule-of-transfers-around-year-end

Transfers around year-end: books' dates vs. banks' dates

???

**Books' dates** decide whether total cash is right. It is when both sides are recorded on the same side of year-end.

**Banks' dates** say only whether the transfer is a reconciling item: an outstanding check in one account, a deposit in transit in the other.

## book-balance-before-adjustment
title: Book balance before adjustment
section: review-findings

Adjusted cash \$27,500. Unbooked: \$2,000 note collected, \$30 service charge, \$900 NSF check.

Book balance before adjustment?

???

**\$26,430.** Work backward from the adjusted balance: \$27,500 - \$2,000 + \$30 + \$900.

To undo the adjustments, subtract the note and add back the charge and the NSF check.

## sale-missing-from-both-records
title: Shipped in December, invoiced in January
section: review-findings-1

\$5,000 of goods (cost \$3,000) shipped FOB shipping point December 31, invoiced in January. Perpetual records.

December entry?

???

```journal
Dr. Accounts receivable[a] 5,000
Dr. Cost of goods sold[x] 3,000
Cr. Sales revenue[r] 5,000
Cr. Inventory[a] 3,000
```

The sale is in neither the ledger nor the subledger, so no reconciliation finds it. Only the **shipping log** does.

## recovery-in-the-rollforward
title: A recovery in the rollforward
section: review-findings-1

Customer pays \$700 on an account written off last year.

Two lines in the receivables rollforward?

???

**An increase of \$700** for the account reinstated, and **a decrease of \$700** for the cash collected.

Leave out the reinstatement, and the rollforward comes out \$700 too low.

## solve-for-collections
title: Solving for collections
section: reductions-that-are-not-collections

Receivables \$60,000 to \$70,000. Credit sales \$400,000, write-offs \$4,000, \$10,000 became a note, \$30,000 factored for \$28,000.

Collections?

???

**\$346,000.** \$60,000 + \$400,000 - \$4,000 - \$10,000 - \$30,000 - \$70,000.

Factored receivables leave at **face amount**, not at the cash received, and an account converted to a note leaves with no cash at all.

## pledged-receivables-stay
title: Pledged receivables
section: reductions-that-are-not-collections

Do pledged receivables leave the receivables rollforward?

???

**No.** The company still owns and collects them. The loan is a liability, and the pledge is disclosed.

Receivables in a transfer that fails the conditions for a sale also stay, because the transfer is accounted for as a borrowing.

## which-record-to-correct
title: Which record to correct
section: common-traps

Credit memo in the subledger, not the ledger: which is right?

???

Trace it to the **source document**. The record that matches the source is right, whichever it is.

If the memo is valid, the ledger needs the entry. Reversing it in the subledger would make the two agree by making both wrong.
