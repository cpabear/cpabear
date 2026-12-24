---
chapter: far-reconciling-inventory-ppe-and-payables
---

## shrinkage-is-the-residual
title: Finding shrinkage
section: review-findings-2

Count below perpetual records: two corrections before shrinkage

???

1. Adjust the **count** to the goods the company **owns**: add its goods in transit and out on consignment, and remove goods it holds for others.
2. Correct the **records** for their own errors, such as cutoff errors and unrecorded receipts.

Shrinkage is what is left over.

## count-to-owned-goods
title: From the count to goods owned
section: review-findings-2

Count \$120,000, including \$5,000 held on consignment. Not counted: \$8,000 bought FOB shipping point, \$6,000 at a consignee.

Inventory owned?

???

**\$129,000.** \$120,000 - \$5,000 + \$8,000 + \$6,000.

A count captures what is in the building, which is not the same as what the company owns.

## fob-destination-recorded-early
title: Purchase shipped FOB destination
section: review-findings-2

\$7,000 purchase FOB destination, recorded December 31, arrives January 4.

Kodiak's correcting entry?

???

Kodiak did not own the goods at year-end, so both inventory and payables are overstated:

```journal
Dr. Accounts payable[l] 7,000
Cr. Inventory[a] 7,000
```

## goods-received-not-invoiced
title: Goods received, not invoiced
section: review-findings-2

Goods received December 30, purchase order price \$4,000, no invoice yet.

December 31 entry?

???

It owns the goods, so it accrues them at the purchase order price:

```journal
Dr. Inventory[a] 4,000
Cr. Goods received not invoiced[l] 4,000
```

## shrinkage-entry
title: Shrinkage entry
section: corrected-reconciliation-rollforward-and-entries

After all corrections: perpetual records \$84,000, goods owned per count \$82,500.

Entry?

???

The \$1,500 residual is shrinkage:

```journal
Dr. Cost of goods sold[x] 1,500
Cr. Inventory[a] 1,500
```

Trace it to the item-level count differences before writing it off.

## periodic-cost-of-goods-sold
title: Periodic cost of goods sold
section: rollforwards-under-a-periodic-system

Beginning inventory \$40,000, purchases \$300,000, freight-in \$8,000, returns \$5,000, discounts \$3,000, freight-out \$6,000, ending \$50,000.

COGS?

???

**\$290,000.** Net purchases are \$300,000 + \$8,000 - \$5,000 - \$3,000 = \$300,000, and \$40,000 + \$300,000 - \$50,000 = \$290,000.

Freight-out is a selling expense and stays out.

## periodic-shrinkage-estimate
title: Periodic shrinkage estimate
section: rollforwards-under-a-periodic-system

Periodic: goods available \$340,000, net sales \$400,000, gross profit 30%, count \$52,000.

Likely shrinkage, and where recorded?

???

**\$8,000.** Estimated cost of goods sold is \$400,000 × 70% = \$280,000, so inventory should be \$60,000, against a count of \$52,000.

It needs no entry of its own. Under a periodic system, cost of goods sold is a residual, so shrinkage is **already inside it**.

## shrinkage-vs-write-down
title: Shrinkage vs. write-down
section: damaged-goods-found-in-the-count

Inventory shrinkage vs. write-down

???

**Shrinkage** is goods that are **missing**, and it points to a control problem in the warehouse. A **write-down** is for goods that are **there but worth less than their cost**.

Price the count at the records' unit costs first, to isolate missing goods. Then write down the damaged ones.

## damaged-goods-write-down
title: Damaged goods write-down
section: damaged-goods-found-in-the-count

FIFO, 20 damaged units: cost \$100 each, repair \$15, then sell for \$80.

Entry?

???

Net realizable value is \$80 - \$15 = \$65, so the write-down is \$35 × 20 = \$700.

```journal
Dr. Loss on inventory write-down[lo] 700
Cr. Inventory[a] 700
```

## sold-goods-in-transit
title: Sold goods still in transit
section: review-findings-2

Sold FOB destination, in transit at year-end: add to the seller's count?

???

**Yes.** Goods sold FOB destination still belong to the **seller** while they are in transit, even though they have left the warehouse.

## reconcile-ppe-gross
title: Reconciling PPE at gross cost
section: review-findings-3

Why not reconcile PP&E at net book value?

???

**Net agreement hides gross differences.** A fully depreciated asset that was scrapped but never removed overstates cost and accumulated depreciation by the same amount, so net book value shows nothing wrong.

Reconcile each asset class separately too.

## register-error-reaches-the-ledger
title: Fixed asset register error
section: review-findings-3

Equipment in the ledger at \$48,000, not in the register used for depreciation. In service July 1, eight years, no salvage.

December 31 entry?

???

The ledger missed six months of depreciation: \$48,000 ÷ 8 × 6/12.

```journal
Dr. Depreciation expense[x] 3,000
Cr. Accumulated depreciation[ca] 3,000
```

The ledger's cost is right, so add the cost to the register only.

## disposal-uses-sale-date-balance
title: Gain or loss on a machine
section: review-findings-3

Machine cost \$60,000, January 1 accumulated depreciation \$36,000, \$6,000 a year. Sold June 30 for \$19,000.

Gain or loss?

???

**A \$2,000 loss.** Accumulated depreciation at the **sale date** is \$36,000 + \$3,000 = \$39,000, so book value is \$21,000.

Using the January 1 balance is the trap: it gives a \$5,000 loss.

## retire-fully-depreciated-asset
title: Retiring a fully depreciated asset
section: corrected-rollforward-and-entries

Fully depreciated \$18,000 machine scrapped, no proceeds, never recorded.

Entry?

???

```journal
Dr. Accumulated depreciation[ca] 18,000
Cr. Equipment[a] 18,000
```

There is no gain or loss, because book value was zero.

## accumulated-depreciation-rollforward
title: Accumulated depreciation rollforward
section: corrected-rollforward-and-entries

Accumulated depreciation \$300,000, plus \$50,000 depreciation, \$10,000 impairment. Sold: cost \$40,000, book value \$15,000.

Ending balance?

???

**\$335,000.** The asset sold carried \$40,000 - \$15,000 = \$25,000 of accumulated depreciation, and \$300,000 + \$50,000 + \$10,000 - \$25,000 = \$335,000.

## testing-additions-both-ways
title: Testing additions in both directions
section: testing-additions

Testing PP&E additions: two directions

???

1. **Vouch additions to invoices and work orders:** finds costs that were capitalized but should have been expensed, such as ordinary repairs.
2. **Scan repairs and maintenance expense for large items:** finds costs that were expensed but belong in an asset, such as freight, installation, and testing of a new machine.

## repair-capitalized-in-error
title: Repair capitalized in error
section: testing-additions

\$10,000 of routine servicing capitalized April 1, five-year life, no salvage.

Effect on income of correcting at December 31?

???

**A \$8,500 decrease.** The \$10,000 moves to repairs and maintenance expense, and \$1,500 of depreciation (\$10,000 ÷ 5 × 9/12) is reversed.

## project-left-in-cip
title: Finished project left in CIP
section: construction-in-progress

\$120,000 packing line in use, still in construction in progress.

Entry for its cost?

???

```journal
Dr. Equipment[a] 120,000
Cr. Construction in progress[a] 120,000
```

The error is easy to miss, because total cost is right. The missing depreciation needs its own entry.

## depreciation-from-placed-in-service
title: When depreciation starts
section: construction-in-progress

\$120,000 line in use since September 1, still in CIP. 10 years, straight-line, no salvage.

Depreciation missing at December 31?

???

**\$4,000**: \$120,000 ÷ 10 × 4/12.

Depreciation starts when the asset is **placed in service**, even if the books have not yet moved its cost.

## cash-paid-for-ppe
title: Cash paid for PPE
section: cash-flows-from-the-rollforward

Equipment additions \$500,000, including \$80,000 by seller's note. Related payables \$30,000 to \$10,000.

Cash paid for equipment?

???

**\$440,000.** \$500,000 - \$80,000 + \$20,000.

Subtract noncash acquisitions, then subtract an increase in payables for PP&E or add a decrease.

## seller-financed-ppe-in-cash-flows
title: Seller-financed PPE in cash flows
section: cash-flows-from-the-rollforward

Machine bought with a seller's note: cash flow statement

???

**The purchase:** left out of investing activities and disclosed as a **noncash** investing and financing activity.

**Later principal payments:** **financing** outflows.

## disposal-proceeds-from-rollforward
title: Disposal proceeds from rollforward
section: cash-flows-from-the-rollforward

Equipment sold: cost \$70,000, accumulated depreciation \$45,000, loss \$6,000.

Investing inflow?

???

**\$19,000.** Proceeds are book value plus a gain or less a loss: \$70,000 - \$45,000 - \$6,000.

Report it separately from purchases of PP&E, never netted.

## accumulated-depreciation-removed
title: Accumulated depreciation of an asset sold
section: corrected-rollforward-and-entries

Asset that cost \$50,000 sold when book value is \$10,000.

Accumulated depreciation removed?

???

**\$40,000**, the depreciation recorded on that asset to the date of sale: \$50,000 cost - \$10,000 book value.

## vendor-statement-differences
title: Vendor statement differences
section: review-findings-4

Vendor statement, needs an entry: mailed check, return, or unrecorded invoice?

???

**Only the unrecorded invoice.** The company owned the goods, and owed for them, once they shipped.

The check is a timing difference. The return is the vendor's to record, so ask for its credit memo.

## grni-cutoff
title: Cutoff for goods received not invoiced
section: review-findings-4

Goods received not invoiced: why the same cutoff as payables?

???

**To avoid double counting.** If the list is run first and a vendor's invoice is entered in payables before the cutoff, the same goods are in both balances.

## search-for-unrecorded-liabilities
title: Search for unrecorded liabilities
section: review-findings-4

Unrecorded: \$2,000 goods received December 29, \$6,000 December legal fees, \$9,000 goods shipped January 3 FOB shipping point.

December 31 accrual?

???

**\$8,000.** \$2,000 + \$6,000. The goods shipped January 3 are a purchase of the new year.

The test is whether the goods were owned, or the services received, by year-end, not the invoice date. Search unpaid invoices as well as January payments.

## void-missing-from-ledger
title: Voided check missing from the ledger
section: corrected-reconciliations-and-entries

Lost \$3,000 vendor check replaced. Ledger recorded both checks, but not the void.

Entry?

???

The ledger shows the invoice paid twice, so cash and payables are both understated:

```journal
Dr. Cash[a] 3,000
Cr. Accounts payable[l] 3,000
```

## withholding-balance-that-grows
title: Withheld health premiums
section: payroll-liabilities

Health premiums: \$1,500 a month withheld, \$5,000 a month paid, all debited to Employee benefits expense.

Correction after 12 months?

???

The payments settled the liability, so \$1,500 × 12 = \$18,000 moves out of expense:

```journal
Dr. Health insurance premiums withheld[l] 18,000
Cr. Employee benefits expense[x] 18,000
```

A withholding balance that grows every month is the warning sign.

## vacation-expense
title: Vacation expense
section: payroll-liabilities

Accrued vacation \$20,000 to \$26,000, vacation paid \$35,000.

Vacation expense?

???

**\$41,000.** Ending liability + vacation paid - beginning liability = \$26,000 + \$35,000 - \$20,000.

The liability comes from the schedule of days earned but not used, at current pay rates, so raises reprice the whole balance.

## accrual-vs-actual-invoice
title: Accrual vs. actual invoice
section: truing-up-accruals

Utilities accrued at \$10,000, invoice \$11,500.

Year for the extra \$1,500: invoice before vs. after issuance?

???

**Before issuance: the year just ended.** It is a recognized subsequent event, so the accrual is raised to \$11,500.

**After issuance: the new year.** It is a change in estimate, with no restatement. Only an accrual that ignored available information, or contained an arithmetic mistake, is an error.

## payables-errors-in-one-record
title: Payables errors in one record
section: review-findings-4

\$2,000 invoice in the ledger twice, subledger once. \$1,000 credit memo in the ledger only.

Which needs a ledger entry?

???

**Only the duplicate invoice.** Reverse it with a \$2,000 debit to accounts payable.

The ledger already has the credit memo, so enter it in the subledger.

## early-invoice-in-both-records
title: Early invoice in both records
section: review-findings-4

FOB destination invoice, goods received January 3, in both ledger and subledger December 31.

Will reconciling find it?

???

**No.** Both records are wrong by the same amount, so they agree.

It is a cutoff error: the company did not own the goods until January 3. Reverse the invoice out of **both** records.

## january-payments-and-accruals
title: January payments and year-end accruals
section: review-findings-4

January payments: \$8,000 for unrecorded inventory received December 28, \$4,000 already in payables.

Added to December accruals?

???

**\$8,000**, for goods it owned at year-end. The \$4,000 is already in payables, so accruing it would count it twice.

## goods-shipped-in-january
title: Goods shipped after year-end
section: review-findings-4

\$6,000 of goods shipped to us January 3 FOB shipping point; \$2,500 January invoice for December repairs.

In December's payables?

???

**The \$2,500 for the repairs**, which were performed in December.

The goods are a January purchase, because title passed when they shipped on January 3.

## checks-held-at-year-end
title: Checks held at year-end
section: common-traps

Bear records \$15,000 of vendor checks December 31 but holds them until January.

Correcting entry?

???

Bear still has the cash and still owes the vendors:

```journal
Dr. Cash[a] 15,000
Cr. Accounts payable[l] 15,000
```

Holding checks flatters a current ratio above 1, because it cuts current assets and current liabilities by the same amount.
