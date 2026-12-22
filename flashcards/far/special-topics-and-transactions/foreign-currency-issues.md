---
chapter: far-foreign-currency-issues
---

## functional-currency
title: Functional currency
section: what-counts-as-a-foreign-currency-transaction

Define functional currency.

???

The currency of the **primary economic environment in which the entity operates**. For a U.S. company, that is usually the U.S. dollar.

## currency-of-settlement
title: Foreign sale invoiced in dollars
section: what-counts-as-a-foreign-currency-transaction

A U.S. company sells goods to a British customer and invoices in dollars. Is this a foreign currency transaction for the seller?

???

**No.** The test is the currency of **settlement**, not where the other party is. The receivable is fixed in dollars, so the customer bears the exchange risk.

A loan repayable in euros is a foreign currency transaction for a U.S. company, even if the lender is a U.S. bank.

## three-dates
title: Three dates of a foreign transaction
section: what-counts-as-a-foreign-currency-transaction

What does a company do at the transaction, balance sheet, and settlement dates of a foreign currency transaction?

???

1. **Transaction date:** record it at the spot rate.
2. **Balance sheet date:** adjust monetary items to the current spot rate, with the change in net income.
3. **Settlement date:** record the cash at that day's spot rate, with any further change since the last balance sheet date in net income.

## monetary-vs-nonmonetary
title: Items adjusted to the spot rate
section: what-counts-as-a-foreign-currency-transaction

At the balance sheet date, which items from foreign currency transactions are adjusted to the current spot rate, and which are not?

???

**Adjusted:** monetary items, which are cash, receivables, and payables denominated in the foreign currency.

**Not adjusted:** nonmonetary items, such as inventory or equipment bought with foreign currency. They stay at their historical dollar amount.

## indirect-quote-payable
title: Payable with an indirect quote
section: direct-and-indirect-quotes

Bear Co. owes ¥6,000,000, recorded when the rate was 150 yen per dollar. At year-end the rate is 120 yen per dollar. What is the transaction gain or loss?

???

**\$10,000 loss.** Divide by an indirect quote: ¥6,000,000 ÷ 150 = \$40,000 at first, and ¥6,000,000 ÷ 120 = \$50,000 at year-end. The yen has strengthened, so the debt costs more dollars.

## rising-quotes
title: Rising exchange rate quotes
section: direct-and-indirect-quotes

What does a rising direct quote say about the foreign currency, and what does a rising indirect quote say?

???

- **Rising direct quote** (dollars per foreign unit): the foreign currency has **strengthened**.
- **Rising indirect quote** (foreign units per dollar): it has **weakened**, because a dollar now buys more of it.

Each quote is the reciprocal of the other.

## purchase-recording-date
title: Recording a foreign purchase
section: when-the-transaction-is-recorded

Bear Co. orders a machine for €50,000 when the rate is \$1.05/€. It arrives, FOB destination, when the rate is \$1.10/€, and Bear pays when the rate is \$1.12/€. At what cost is the machine recorded?

???

**\$55,000**, at the rate on the date title and control pass to Bear: €50,000 × \$1.10. The order is an unrecognized commitment, so nothing is recorded at \$1.05.

The later rise to \$1.12 affects only the payable, never the machine.

## receivable-year-end
title: Foreign receivable at year-end
section: balance-sheet-date

On November 1, Bear Co. sells goods for £50,000, due in February, when the spot rate is \$1.20/£. At December 31 the rate is \$1.26/£. Record the year-end adjustment.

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

A £50,000 receivable was carried at \$1.26/£ on the last balance sheet. Bear Co. collects it when the spot rate is \$1.24/£. Record the collection.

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

Bear Co. buys inventory for €200,000 on credit when the spot rate is \$1.10/€. At year-end the payable is unpaid and the rate is \$1.08/€. Record the year-end adjustment.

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

Interest of €10,000 accrues on Bear Co.'s euro loan and is unpaid at year-end. The average rate for the period is \$1.10/€ and the year-end rate is \$1.13/€. What does Bear record?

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

The foreign currency strengthens. Is there a gain or a loss on a receivable in that currency, and on a payable?

???

- **Receivable: gain.** The company will collect more dollars.
- **Payable: loss.** The company must pay more dollars.

A weaker foreign currency reverses both.

## one-year-gain-or-loss
title: One year's exchange gain or loss
section: summary-of-exchange-rate-effects

When a question asks for one year's transaction gain or loss, from which earlier rate do you measure the change?

???

The rate at the **later** of the transaction date and the last balance sheet date. Earlier changes already went into an earlier year's income.

## transaction-gain-presentation
title: Transaction gain presentation
section: summary-of-exchange-rate-effects

Where are foreign currency **transaction** gains and losses reported?

???

In **net income**, typically in other income and expense, not in other comprehensive income.

The adjustment that does go to other comprehensive income comes from **translating** a foreign subsidiary's statements when its functional currency is its local currency.
