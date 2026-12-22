---
chapter: far-reconciliations-and-rollforwards
---

## reconciliation-vs-rollforward
title: Reconciliation vs. rollforward
section: how-reconciliations-and-rollforwards-work

What is the difference between a reconciliation and a rollforward?

???

A **reconciliation** compares the ledger balance with another record **at a single date** and explains every difference.

A **rollforward** explains how a balance moved **over a period**: beginning balance + increases - decreases = ending balance.

## rollforward-line-sources
title: Where rollforward lines come from
section: the-rollforward-identity

Where should each activity line of a rollforward come from, and why should none be a balancing figure?

???

From its **own journal or source documents**, not from the ledger account being tested.

A rollforward that solves for one of its lines agrees with the ledger by construction, so it proves nothing about that line.

## receivables-rollforward-lines
title: Receivables rollforward
section: the-rollforward-identity

In a trade receivables rollforward, which two lines are increases, and which three are the usual decreases?

???

**Increases:** credit sales, and recoveries reinstated.

**Decreases:** collections on account, credit memos, and write-offs.

## cash-receipts-journal-total
title: Cash receipts journal total
section: the-rollforward-identity

The cash receipts journal totals \$700,000, including \$60,000 of cash sales and a \$50,000 bank loan. The rest is customer collections. By how much do receivables decrease for collections?

???

**\$590,000.** \$700,000 - \$60,000 - \$50,000.

Cash sales, loan proceeds, and proceeds from selling assets never pass through receivables, so the journal total is not the rollforward line.

## two-sided-subledger-reconciliation
title: Subledger and ledger disagree
section: reconciling-a-subledger-to-the-general-ledger

The receivables ledger shows \$83,000 and the subledger \$80,000. The ledger is missing a \$2,000 credit memo, and the subledger a \$1,000 credit sale. What is the correct balance, and which item needs an entry?

???

**\$81,000**, and only the **credit memo** needs an entry.

- Ledger: \$83,000 - \$2,000 = \$81,000
- Subledger: \$80,000 + \$1,000 = \$81,000

The sale is simply added to the subledger.

## agreement-is-not-proof
title: When subledger and control account agree
section: reconciling-a-subledger-to-the-general-ledger

If a subledger and its control account agree, can the balance still be wrong?

???

**Yes.** A transaction may be missing from both records, or in the wrong period in both.

That is why a reconciliation is paired with evidence from outside the books, such as shipping and receiving records around year-end, the physical count, and vendor statements.

## differences-that-need-an-entry
title: Differences that need an entry
section: classifying-a-difference

Which two kinds of reconciling difference call for a general ledger entry?

???

1. An **error in the general ledger**: a missing, duplicated, or misclassified posting.
2. A **cutoff error**: the ledger has the item in the wrong period.

An error in the subledger or an outside record is fixed there, and a timing difference with the right cutoff is only listed until it clears. Neither gets an entry.

## difference-clues
title: Clues in a difference
section: investigating-an-unexplained-difference

What does each clue suggest about an unexplained difference: it equals one transaction, it is twice an item, or it is evenly divisible by 9?

???

- **Equals one transaction:** posted in one record and not the other.
- **Twice an item:** a sign error, added when it should have been subtracted.
- **Divisible by 9:** a transposition, such as \$640 recorded as \$460.

## never-book-a-plug
title: An unexplained difference
section: investigating-an-unexplained-difference

Why should a small unexplained difference not simply be charged to miscellaneous expense?

???

A plug **buries the cause**, and a small net difference can hide larger errors that offset. A difference in cash may be a theft, and one that recurs or grows signals a control deficiency.

A truly small residual may be written off only after investigation, with approval, and under a set threshold.

## proof-of-cash-columns
title: Proof of cash columns
section: proof-of-cash

What four columns does a proof of cash reconcile from bank to books, and why use one?

???

**Beginning balance, receipts, disbursements, and ending balance.**

Each column must reconcile on its own, so a difference shows up in the column, and the month, where it arose. A bank reconciliation compares only two balances on one date.

## deposits-in-transit-rollforward
title: Deposits in transit rollforward
section: proof-of-cash

Deposits in transit began December at \$6,000. The books show receipts of \$90,000. The bank shows deposits of \$88,000, including a \$3,000 note it collected that is not in the books. What are ending deposits in transit?

???

**\$11,000**: \$6,000 + \$90,000 - \$85,000.

The \$85,000 is the company's own deposits, \$88,000 - \$3,000. Leave out items that start at the bank, such as collected notes and interest.

## intercompany-cash-in-transit
title: Intercompany cash in transit
section: reconciling-intercompany-balances

Bear Co. shows a \$50,000 receivable from its subsidiary, which shows a \$42,000 payable to Bear. The subsidiary mailed \$8,000 on December 31. What does Bear record before the balances are eliminated?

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

Bruin Co.'s adjusted book balance is \$1,260 higher than its adjusted bank balance. The only deposit in transit is \$630. What is the likely cause?

???

**A sign error.** The \$630 deposit in transit was subtracted from the balance per bank instead of added, which throws the total off by twice the deposit.

## error-in-the-reconciliation-itself
title: Error in the reconciliation itself
section: investigating-an-unexplained-difference

A sign error in a bank reconciliation leaves a \$1,260 difference, though the books are right. What would charging the \$1,260 to miscellaneous expense do?

???

It would put cash **\$1,260 below its true balance**, to cover an error that is not in the books at all. Fix the reconciliation instead.

## ending-receivables-from-rollforward
title: Ending receivables from a rollforward
section: the-rollforward-identity

Receivables began at \$80,000. The year had credit sales of \$500,000, collections of \$470,000, accounts reinstated of \$500, credit memos of \$6,000, and write-offs of \$3,000. What ending balance does the rollforward support?

???

**\$101,500**: \$80,000 + \$500,000 + \$500 - \$470,000 - \$6,000 - \$3,000.

## ledger-above-the-rollforward
title: Ledger above the rollforward
section: investigating-an-unexplained-difference

The receivables ledger is \$2,500 higher than the rollforward supports. What should the reviewer do before proposing an adjustment?

???

**Investigate.** Compare the ledger's postings with each source total, such as credit memos and write-offs, and look for manual entries to the control account.

Adjust only for a ledger error found that way.

## difference-that-grows-each-month
title: Difference that grows each month
section: investigating-an-unexplained-difference

An unexplained receivables difference has grown every month, from \$200 in January to \$4,800 in June, always with the ledger above the subledger. What does the pattern suggest?

???

**Something is failing systematically**, such as a batch of transactions that reaches the ledger but not the subledger, or manual entries to the control account.

It could also be a sign of **lapping** or another misappropriation.

## growing-difference-below-materiality
title: Growing difference below materiality
section: investigating-an-unexplained-difference

An unexplained receivables difference grows every month but is still far below materiality. May the controller just write it off?

???

**No.** Its size does not settle the matter. Find when and how it arises, starting with the first month, and correct the record that is wrong. Treat the failure as a **control deficiency** to fix and report.

## adjusted-bank-balance
title: Adjusted bank balance
section: review-findings

The bank statement shows \$40,000. Deposits in transit are \$5,000, outstanding checks \$7,500, and the bank charged the account in error for another customer's \$500 check. What is the adjusted cash balance?

???

**\$38,000.** \$40,000 + \$5,000 - \$7,500 + \$500.

A bank error is corrected on the bank side. The company asks the bank to reverse it and records no entry.

## check-recorded-too-high
title: Check recorded at the wrong amount
section: review-findings

A \$680 check to a supplier, for a \$680 invoice, cleared the bank at \$680 but was recorded in the books as \$860. What entry corrects the books?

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

Which items on a bank reconciliation need a journal entry, and which do not?

???

**Entry (book side):** service charges, interest, NSF checks, notes collected by the bank, and errors in the books.

**No entry (bank side):** deposits in transit, outstanding checks, and bank errors.

## nsf-check-entry
title: Entry for an NSF check
section: corrected-reconciliation-and-entry

The bank returns a customer's \$1,200 check for insufficient funds (NSF). What does the company record?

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

Is a certified check that the payee has not yet cashed listed as an outstanding check?

???

**No.** The bank deducted it from the account when it certified the check, so the balance per bank already reflects it. Listing it would subtract it twice.

## void-a-stale-check
title: Voiding a stale check
section: certified-and-stale-checks

Bear Co. voids a \$600 check to a supplier that has been outstanding for over a year. What does it record?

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

A company records both sides of a check transfer between its own accounts on December 30. Both banks process it in January. How does it appear in each December 31 reconciliation?

???

**Paying account:** an outstanding check. **Receiving account:** a deposit in transit.

Both are bank-side timing items with no entry, and total cash does not change.

## transfer-recorded-in-two-periods
title: Transfer recorded in two periods
section: transfers-between-bank-accounts

For a transfer between two of a company's accounts, the books record the receipt before year-end and the disbursement after. How is year-end cash misstated?

???

**Overstated.** The same cash is counted in both accounts. Recorded the other way round, it is in neither account, and cash is understated.

Either way, record the late side in the right period.

## book-balance-before-adjustment
title: Book balance before adjustment
section: review-findings

A company's adjusted cash balance is \$27,500. Its books have not yet recorded a \$2,000 note the bank collected, a \$30 service charge, or a \$900 NSF check. What was the book balance before adjustment?

???

**\$26,430.** Work backward from the adjusted balance: \$27,500 - \$2,000 + \$30 + \$900.

To undo the adjustments, subtract the note and add back the charge and the NSF check.

## sale-missing-from-both-records
title: Shipped in December, invoiced in January
section: review-findings-1

Polar Co. ships \$5,000 of goods (cost \$3,000) FOB shipping point on December 31 and invoices them in January. It keeps perpetual records. What entry does December need?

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

A customer whose account was written off last year pays \$700. Which two lines does this add to the receivables rollforward?

???

**An increase of \$700** for the account reinstated, and **a decrease of \$700** for the cash collected.

Leave out the reinstatement, and the rollforward comes out \$700 too low.

## reinstating-an-account
title: Entry to reinstate an account
section: review-findings-1

A customer pays \$700 on an account that was written off last year. What entry comes before the one that records the cash?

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

The aged trial balance was run on January 5 without an as-of date, so it reflects customer payments received in January. What must be done for the December 31 reconciliation and allowance?

???

**No ledger entry.** Both records are right as of their own dates. Rerun the aging as of December 31, and compute the allowance on the **corrected aging**, not the one first run.

## allowance-true-up
title: Allowance true-up
section: corrected-schedules-and-entries

The allowance began at \$5,000. Write-offs were \$7,000 and recoveries \$500. The aging requires \$6,500. What is credit loss expense?

???

**\$8,000.** Before adjustment, the allowance is \$5,000 - \$7,000 + \$500, a \$1,500 **debit**. Getting to a \$6,500 credit takes \$1,500 + \$6,500.

## solve-for-collections
title: Solving for collections
section: reductions-that-are-not-collections

Receivables began at \$60,000 and ended at \$70,000. Credit sales were \$400,000 and write-offs \$4,000. A \$10,000 account became a note, and \$30,000 of receivables were factored in a sale for \$28,000. What did customers pay?

???

**\$346,000.** \$60,000 + \$400,000 - \$4,000 - \$10,000 - \$30,000 - \$70,000.

Factored receivables leave at **face amount**, not at the cash received, and an account converted to a note leaves with no cash at all.

## pledged-receivables-stay
title: Pledged receivables
section: reductions-that-are-not-collections

Do receivables pledged as collateral for a loan leave the receivables rollforward?

???

**No.** The company still owns and collects them. The loan is a liability, and the pledge is disclosed.

Receivables in a transfer that fails the conditions for a sale also stay, because the transfer is accounted for as a borrowing.

## which-record-to-correct
title: Which record to correct
section: common-traps

A credit memo is in the subledger but not in the ledger. How do you decide which record to correct?

???

Trace it to the **source document**. The record that matches the source is right, whichever it is.

If the memo is valid, the ledger needs the entry. Reversing it in the subledger would make the two agree by making both wrong.
