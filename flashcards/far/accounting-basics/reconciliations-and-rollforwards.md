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

## deposits-in-transit-rollforward
title: Deposits in transit rollforward
section: proof-of-cash

Deposits in transit start at \$6,000. Book receipts \$90,000; bank deposits \$88,000, including an unbooked \$3,000 note.

Ending?

???

**\$11,000**: \$6,000 + \$90,000 - \$85,000.

The \$85,000 is the company's own deposits, \$88,000 - \$3,000. Leave out items that start at the bank, such as collected notes and interest.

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

## error-in-the-reconciliation-itself
title: Error in the reconciliation itself
section: investigating-an-unexplained-difference

Sign error in a bank reconciliation: \$1,260 difference, books right.

Effect of expensing the \$1,260?

???

It would put cash **\$1,260 below its true balance**, to cover an error that is not in the books at all. Fix the reconciliation instead.

## ending-receivables-from-rollforward
title: Ending receivables from a rollforward
section: the-rollforward-identity

Receivables \$80,000, credit sales \$500,000, collections \$470,000, reinstated \$500, credit memos \$6,000, write-offs \$3,000.

Ending balance?

???

**\$101,500**: \$80,000 + \$500,000 + \$500 - \$470,000 - \$6,000 - \$3,000.

## ledger-above-the-rollforward
title: Ledger above the rollforward
section: investigating-an-unexplained-difference

Receivables ledger \$2,500 above the rollforward: what to do first?

???

**Investigate.** Compare the ledger's postings with each source total, such as credit memos and write-offs, and look for manual entries to the control account.

Adjust only for a ledger error found that way.

## difference-that-grows-each-month
title: Difference that grows each month
section: investigating-an-unexplained-difference

Ledger exceeds the subledger by more each month: likely cause?

???

**Something is failing systematically**, such as a batch of transactions that reaches the ledger but not the subledger, or manual entries to the control account.

It could also be a sign of **lapping** or another misappropriation.

## growing-difference-below-materiality
title: Growing difference below materiality
section: investigating-an-unexplained-difference

Immaterial difference that grows monthly: may it be written off?

???

**No.** Its size does not settle the matter. Find when and how it arises, starting with the first month, and correct the record that is wrong. Treat the failure as a **control deficiency** to fix and report.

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

## bank-rec-items-that-need-entries
title: Bank reconciliation items that need entries
section: corrected-reconciliation-and-entry

Bank reconciliation: items that need an entry vs. not

???

**Entry (book side):** service charges, interest, NSF checks, notes collected by the bank, and errors in the books.

**No entry (bank side):** deposits in transit, outstanding checks, and bank errors.

## nsf-check-entry
title: Entry for an NSF check
section: corrected-reconciliation-and-entry

Customer's \$1,200 check returned NSF.

Entry?

???

The customer still owes the money, so the receivable comes back:

```journal
Dr. Accounts receivable[a] 1,200
Cr. Cash[a] 1,200
```

Post it to the customer's account in the subledger too, or the receivables will not reconcile.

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

## transfer-in-two-reconciliations
title: One transfer, two reconciliations
section: transfers-between-bank-accounts

Own-account transfer booked December 30, clears in January: each bank reconciliation?

???

**Paying account:** an outstanding check. **Receiving account:** a deposit in transit.

Both are bank-side timing items with no entry, and total cash does not change.

## transfer-recorded-in-two-periods
title: Transfer recorded in two periods
section: transfers-between-bank-accounts

Own-account transfer, receipt booked before year-end, payment after: effect on cash

???

**Overstated.** The same cash is counted in both accounts. Recorded the other way round, it is in neither account, and cash is understated.

Either way, record the late side in the right period.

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

## reinstating-an-account
title: Entry to reinstate an account
section: review-findings-1

Customer pays \$700 on an account written off last year.

Entry before the cash entry?

???

Reinstate the account:

```journal
Dr. Accounts receivable[a] 700
Cr. Allowance for credit losses[ca] 700
```

Then record the collection as usual: debit cash and credit accounts receivable.

## aging-run-after-year-end
title: Aging run after year-end
section: review-findings-1

Aging run January 5 reflects January payments: fix for the December 31 allowance?

???

**No ledger entry.** Both records are right as of their own dates. Rerun the aging as of December 31, and compute the allowance on the **corrected aging**, not the one first run.

## allowance-true-up
title: Allowance true-up
section: corrected-schedules-and-entries

Allowance \$5,000, write-offs \$7,000, recoveries \$500, aging requires \$6,500.

Credit loss expense?

???

**\$8,000.** Before adjustment, the allowance is \$5,000 - \$7,000 + \$500, a \$1,500 **debit**. Getting to a \$6,500 credit takes \$1,500 + \$6,500.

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
