---
chapter: far-cash-and-receivables
---

## cash-equivalent-test
title: Cash equivalent test
section: cash-and-cash-equivalents

Cash equivalent: definition and maturity test

???

It is short-term, highly liquid, readily convertible to a known amount of cash, and so close to maturity that interest rate risk is insignificant.

In practice, it has an original maturity of **three months or less, measured from the date the entity buys it**.

## maturity-measured-at-purchase
title: Commercial paper near maturity
section: cash-and-cash-equivalents

Koala buys commercial paper October 1, matures February 1: a cash equivalent at December 31?

???

**No.** Four months remained when Koala bought it. The test looks at the time to maturity at purchase, not at the balance sheet date, so the paper never becomes a cash equivalent.

## cash-total
title: Cash total
section: cash-and-cash-equivalents

Checking \$30,000, petty cash \$200, commercial paper \$15,000 (bought one month from maturity), one-year CD \$25,000.

Cash and equivalents?

???

**\$45,200**: \$30,000 + \$200 + \$15,000.

The certificate of deposit is a short-term investment.

## look-alikes-that-are-not-cash
title: Post-dated checks and postage stamps
section: cash-and-cash-equivalents

Balance sheet: customer's post-dated and NSF checks, stamps

???

**Both checks:** receivables.

**Postage stamps:** prepaid expense.

None of them is cash.

## restricted-cash
title: Restricted cash
section: restricted-cash-and-overdrafts

Restricted cash: balance sheet vs. cash flow statement

???

**Balance sheet:** separately from unrestricted cash, as a current or noncurrent asset depending on when the cash will be used.

**Statement of cash flows:** together with cash and cash equivalents, in the beginning and ending balances.

## bank-overdraft
title: Bank overdraft
section: restricted-cash-and-overdrafts

Bank overdraft: how reported?

???

As a **current liability**. It may be offset against a positive balance only in another account **at the same bank**, never against an account at a different bank.

## cash-equivalents-policy-change
title: Commercial paper as cash equivalents
section: the-cash-equivalents-policy

Cash equivalents policy change: type of accounting change

???

A **change in accounting principle**, applied **retrospectively**: the comparative statements for earlier years are restated. It must be justified as preferable.

Each entity sets a policy for which qualifying investments it treats as cash equivalents. The policy can narrow the category but never widen it.

## petty-cash-replenishment
title: Petty cash replenishment
section: petty-cash-funds

\$300 petty cash fund: receipts \$180 postage, \$75 supplies; currency \$50.

Replenishment entry?

???

The check restores the currency to \$300, so it is for \$250. Receipts and currency total \$305, so the fund is \$5 over:

```journal
Dr. Postage expense[x] 180
Dr. Office supplies expense[x] 75
Cr. Cash over and short[r] 5
Cr. Cash[a] 250
```

Petty Cash itself changes only when the fund is set up or its fixed amount is changed.

## bank-side-vs-book-side
title: Bank side vs. book side
section: bank-reconciliations

Bank reconciliation: bank-side vs. book-side items

???

**Bank:** deposits in transit (add), outstanding checks (subtract), and bank errors.

**Books:** notes collected by the bank and interest earned (add), service charges and NSF checks (subtract), and the company's own errors.

Ask who does not yet know about the item, and adjust that side.

## bank-reconciliation-entries
title: Bank reconciliation entries
section: bank-reconciliations

Bank reconciliation: which items need journal entries?

???

**Only the book-side items.** Bank-side items, such as deposits in transit and outstanding checks, clear on their own when the bank records them.

A customer's NSF check is debited back to accounts receivable, because the customer still owes the money.

## check-recording-error
title: Check recording error
section: bank-reconciliations

Kodiak books a \$720 check to a supplier as \$270.

Bank reconciliation adjustment?

???

**Subtract \$450 from the book balance.** The error is in Kodiak's books, which show too little paid out:

```journal
Dr. Accounts payable[l] 450
Cr. Cash[a] 450
```

## deposits-in-transit-rollforward
title: Deposits in transit rollforward
section: finding-deposits-in-transit-and-outstanding-checks

Deposits in transit \$5,000, book deposits \$80,000, bank credits \$79,000 including a \$2,000 collected note.

Ending deposits in transit?

???

**\$8,000.** Take the note out first, since it is not a deposit: the bank credited \$77,000 of deposits. Then \$5,000 + \$80,000 - \$77,000 = \$8,000.

Outstanding checks work the same way: beginning + checks per books - checks paid by the bank.

## customer-credit-balances
title: Customer credit balances
section: credit-balances-and-nontrade-receivables

Receivables: customer debit balances \$90,000, credit balances \$7,000 from overpayments.

Credit balances reported how?

???

As a **\$7,000 current liability**, not netted against the other customers' balances. Gross trade receivables are \$90,000, because one customer's overpayment does not reduce what another owes.

## nontrade-receivables
title: Nontrade receivables
section: credit-balances-and-nontrade-receivables

Receivables from officers or affiliates: presentation

???

**Always separately**, never under a general heading such as accounts receivable. They are nontrade receivables, and each is current or noncurrent according to when it will be collected.

## cecl-model
title: CECL model
section: the-allowance-for-credit-losses-cecl

CECL allowance: when first recorded?

???

**On the day the receivable is recognized**, for its **lifetime expected credit losses**. The company does not wait for a specific account to go bad.

The estimate starts with historical loss experience and adjusts it for current conditions and reasonable and supportable forecasts.

## direct-write-off-method
title: Direct write-off method
section: the-allowance-for-credit-losses-cecl

Direct write-off method

???

It records credit loss expense only when a specific account proves uncollectible. It is **not acceptable when credit losses are material**, because it puts the expense in the wrong period and overstates receivables until the write-off.

## allowance-target-balance
title: What an aging schedule computes
section: estimating-the-allowance

Aging schedule: what does it compute?

???

The **required ending balance of the allowance**. Credit loss expense is whatever adjustment brings the allowance to that balance, so the balance already in the account always matters.

## individually-evaluated-receivable
title: Receivable from a bankrupt customer
section: estimating-the-allowance

Bankrupt customer's balance: how is its allowance measured?

???

**On its own, outside the pool.** The allowance is the part of that balance the company does not expect to collect. Leaving it in the pool as well would count the loss twice.

## current-receivables-expedient
title: Current receivables expedient
section: estimating-the-allowance

ASU 2025-05 expedient, current receivables: what to assume?

???

It may assume that **conditions at the balance sheet date do not change** over the asset's remaining life, so it needs no forecast.

It must still adjust historical loss rates for **current conditions**.

## cash-collected-after-year-end
title: Cash collected after year-end
section: estimating-the-allowance

ASU 2025-05: who may consider cash collected after year-end?

???

Entities **other than public business entities** that elect the practical expedient for current receivables.

Balances collected before the statements are available to be issued then need no allowance.

## credit-loss-expense
title: Credit loss expense
section: recording-the-allowance-write-offs-and-recoveries

Allowance \$6,000 credit, write-offs \$7,500, recoveries \$500, aging requires \$8,000.

Credit loss expense?

???

**\$9,000.** Before the adjustment, the allowance is \$6,000 - \$7,500 + \$500 = a \$1,000 **debit** balance. Reaching an \$8,000 credit balance takes \$9,000.

A debit balance adds to the expense; a credit balance reduces it.

## write-off-effect
title: Write-off effect
section: recording-the-allowance-write-offs-and-recoveries

Allowance write-off: effect on expense and net receivables

???

**Nothing to either.** The write-off debits the allowance and credits accounts receivable, so gross receivables and the allowance fall by the same amount. The expense was recognized when the allowance was established.

## recovery-entries
title: Recovery entries
section: recording-the-allowance-write-offs-and-recoveries

Customer pays \$800 on an account written off earlier.

Entries?

???

First reinstate the account, then record the collection:

```journal
Dr. Accounts receivable[a] 800
Cr. Allowance for credit losses[ca] 800
```

```journal
Dr. Cash[a] 800
Cr. Accounts receivable[a] 800
```

The recovery increases the allowance rather than going straight to income.

## cash-collected-rollforward
title: Cash collected rollforward
section: rollforwards-and-reconciliations

Receivables \$100,000 to \$120,000, credit sales \$600,000, write-offs \$5,000, no recoveries.

Cash collected?

???

**\$575,000.** \$100,000 + \$600,000 - \$5,000 - \$120,000 = \$575,000.

Remember the write-offs: they reduce gross receivables without bringing in cash.

## non-interest-bearing-note
title: Non-interest-bearing note
section: notes-receivable

Long-term note receivable, no or low interest: measurement

???

At the **present value** of its future cash receipts, discounted at the market rate. The difference from face value is a **discount**, amortized to interest income by the effective interest method.

Recording the full face amount would overstate sales and understate interest income.

## discounted-note-proceeds
title: Discounted note proceeds
section: discounting-a-note-at-a-bank

\$10,000, 12%, six-month note, discounted at a bank at 15% after two months, as a sale.

Proceeds, and gain or loss?

???

**Proceeds \$10,070; loss \$130.**

1. Maturity value: \$10,000 + \$600 = \$10,600
2. Bank discount: \$10,600 × 15% × 4/12 = \$530
3. Proceeds: \$10,600 - \$530 = \$10,070
4. Carrying amount: \$10,000 + \$200 accrued interest = \$10,200, so the loss is \$130

The bank's discount is on the maturity value, not the face value.

## note-at-cash-price
title: Goods sold for a note
section: using-the-cash-price-to-value-a-note

Goods with a \$20,000 cash price sold for a \$24,200 non-interest-bearing note due in two years.

Entry?

???

Revenue is the **cash price**. Everything the note adds above it is interest:

```journal
Dr. Notes receivable[a] 24,200
Cr. Sales revenue[r] 20,000
Cr. Discount on notes receivable[ca] 4,200
```

The implicit rate is 10% (\$20,000 × 1.10 × 1.10 = \$24,200), so first-year interest income is \$2,000.

## sale-of-receivables-conditions
title: Conditions for a sale of receivables
section: transfers-of-receivables

Transfer of receivables as a sale: three conditions

???

1. The receivables are **legally isolated** from the transferor, even in bankruptcy.
2. The transferee has the **right to pledge or exchange** them.
3. The transferor does **not keep effective control**, such as through an agreement to repurchase them.

## failed-sale-secured-borrowing
title: Transfer that fails the sale conditions
section: transfers-of-receivables

Receivables transfer that is not a sale: accounting

???

As a **secured borrowing**. The receivables stay on its balance sheet, the cash received is recorded as a liability, and the lender's charges are interest expense over the term. There is no gain or loss on sale.

## pledge-vs-assignment
title: Pledge vs. assignment
section: transfers-of-receivables

Pledging vs. assigning receivables

???

Both are borrowings with the receivables as collateral.

**Pledge:** receivables in general back the loan. Record only the loan, and disclose the pledge.

**Assignment:** specific receivables back the loan. Record the loan, reclassify them to Accounts receivable assigned, and disclose the arrangement.

## factoring-without-recourse
title: Factoring without recourse
section: transfers-of-receivables

\$200,000 of receivables factored without recourse: 3% fee, 10% held back for returns.

Entry?

???

```journal
Dr. Cash[a] 174,000
Dr. Due from factor[a] 20,000
Dr. Loss on sale of receivables[lo] 6,000
Cr. Accounts receivable[a] 200,000
```

The holdback is an asset, not part of the loss, because the factor will pay it once the accounts are settled.

## factoring-with-recourse
title: Factoring with recourse
section: transfers-of-receivables

Can factoring with recourse be a sale?

???

**Yes**, if the control conditions are met. The seller then records its recourse obligation as a **liability at fair value**, which **increases the loss** on the sale.
