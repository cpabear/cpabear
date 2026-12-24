---
chapter: far-foreign-currency-issues
---

## functional-currency
title: Functional currency
section: what-counts-as-a-foreign-currency-transaction

Functional currency

???

The currency of the **primary economic environment in which the entity operates**. For a U.S. company, that is usually the U.S. dollar.

## currency-of-settlement
title: Foreign sale invoiced in dollars
section: what-counts-as-a-foreign-currency-transaction

U.S. export invoiced in dollars: foreign currency transaction?

???

**No.** The test is the currency of **settlement**, not where the other party is. The receivable is fixed in dollars, so the customer bears the exchange risk.

A loan repayable in euros is a foreign currency transaction for a U.S. company, even if the lender is a U.S. bank.

## three-dates
title: Three dates of a foreign transaction
section: what-counts-as-a-foreign-currency-transaction

Foreign currency transaction: accounting at three dates

???

1. **Transaction date:** record it at the spot rate.
2. **Balance sheet date:** adjust monetary items to the current spot rate, with the change in net income.
3. **Settlement date:** record the cash at that day's spot rate, with any further change since the last balance sheet date in net income.

## monetary-vs-nonmonetary
title: Items adjusted to the spot rate
section: what-counts-as-a-foreign-currency-transaction

Foreign currency items at year-end: adjusted to spot vs. not

???

**Adjusted:** monetary items, which are cash, receivables, and payables denominated in the foreign currency.

**Not adjusted:** nonmonetary items, such as inventory or equipment bought with foreign currency. They stay at their historical dollar amount.

## indirect-quote-payable
title: Payable with an indirect quote
section: direct-and-indirect-quotes

¥6,000,000 payable recorded at 150 yen per dollar. Year-end rate 120 yen per dollar.

Transaction gain or loss?

???

**\$10,000 loss.** Divide by an indirect quote: ¥6,000,000 ÷ 150 = \$40,000 at first, and ¥6,000,000 ÷ 120 = \$50,000 at year-end. The yen has strengthened, so the debt costs more dollars.

## rising-quotes
title: Rising exchange rate quotes
section: direct-and-indirect-quotes

Rising direct quote vs. rising indirect quote

???

- **Rising direct quote** (dollars per foreign unit): the foreign currency has **strengthened**.
- **Rising indirect quote** (foreign units per dollar): it has **weakened**, because a dollar now buys more of it.

Each quote is the reciprocal of the other.

## purchase-recording-date
title: Recording a foreign purchase
section: when-the-transaction-is-recorded

Bear orders a €50,000 machine at \$1.05/€, receives it FOB destination at \$1.10/€, and pays at \$1.12/€.

Recorded cost?

???

**\$55,000**, at the rate on the date title and control pass to Bear: €50,000 × \$1.10. The order is an unrecognized commitment, so nothing is recorded at \$1.05.

The later rise to \$1.12 affects only the payable, never the machine.

## receivable-year-end
title: Foreign receivable at year-end
section: balance-sheet-date

£50,000 credit sale November 1 at \$1.20/£. Still unpaid at December 31, rate \$1.26/£.

Year-end entry?

???

£50,000 × (\$1.26 - \$1.20) = \$3,000. The receivable is worth more dollars.

```journal
Dr. Accounts receivable[a] 3,000
Cr. Foreign currency gain[g] 3,000
```

Sales revenue stays at the \$60,000 recorded at the sale.

## receivable-settlement
title: Settling a foreign receivable
section: settlement-date

£50,000 receivable, carried at \$1.26/£ on the last balance sheet, collected at \$1.24/£.

Collection entry?

???

```journal
Dr. Cash[a] 62,000
Dr. Foreign currency loss[lo] 1,000
Cr. Accounts receivable[a] 63,000
```

The loss is £50,000 × (\$1.26 - \$1.24). It is measured from the last balance sheet rate, not from the rate on the date of sale.

## payable-year-end
title: Foreign payable at year-end
section: a-foreign-currency-payable

€200,000 of inventory bought on credit at \$1.10/€. Unpaid at year-end, rate \$1.08/€.

Year-end entry?

???

The euro has weakened, so the debt costs fewer dollars: €200,000 × (\$1.10 - \$1.08) = \$4,000.

```journal
Dr. Accounts payable[l] 4,000
Cr. Foreign currency gain[g] 4,000
```

The inventory stays at its original cost of \$220,000.

## foreign-loan-interest
title: Foreign loan interest
section: foreign-currency-loans

€10,000 of interest accrued on a euro loan, unpaid at year-end. Average rate \$1.10/€, year-end rate \$1.13/€.

Entry?

???

Expense at the **average rate**, payable at the **year-end spot rate**, and the difference as a transaction loss:

```journal
Dr. Interest expense[x] 11,000
Dr. Foreign currency loss[lo] 300
Cr. Interest payable[l] 11,300
```

The loan principal is also remeasured at the year-end spot rate.

## stronger-foreign-currency
title: A stronger foreign currency
section: summary-of-exchange-rate-effects

Stronger foreign currency: receivable vs. payable

???

- **Receivable: gain.** The company will collect more dollars.
- **Payable: loss.** The company must pay more dollars.

A weaker foreign currency reverses both.

## one-year-gain-or-loss
title: One year's exchange gain or loss
section: summary-of-exchange-rate-effects

One year's foreign currency gain or loss: starting rate

???

The rate at the **later** of the transaction date and the last balance sheet date. Earlier changes already went into an earlier year's income.

## transaction-gain-presentation
title: Transaction gain presentation
section: summary-of-exchange-rate-effects

Foreign currency **transaction** gains: where reported?

???

In **net income**, typically in other income and expense, not in other comprehensive income.

The adjustment that does go to other comprehensive income comes from **translating** a foreign subsidiary's statements when its functional currency is its local currency.
