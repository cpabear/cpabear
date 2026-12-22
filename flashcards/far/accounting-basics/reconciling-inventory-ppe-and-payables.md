---
chapter: far-reconciling-inventory-ppe-and-payables
---

## shrinkage-is-the-residual
title: Finding shrinkage
section: review-findings-2

A physical count is below the perpetual records. What two corrections come before any of the difference is called shrinkage?

???

1. Adjust the **count** to the goods the company **owns**: add its goods in transit and out on consignment, and remove goods it holds for others.
2. Correct the **records** for their own errors, such as cutoff errors and unrecorded receipts.

Shrinkage is what is left over.

## count-to-owned-goods
title: From the count to goods owned
section: review-findings-2

A count of \$120,000 includes \$5,000 of goods held on consignment for another company. It excludes \$8,000 of purchases in transit FOB shipping point and \$6,000 of goods at a consignee. What inventory does the company own?

???

**\$129,000.** \$120,000 - \$5,000 + \$8,000 + \$6,000.

A count captures what is in the building, which is not the same as what the company owns.

## fob-destination-recorded-early
title: Purchase shipped FOB destination
section: review-findings-2

On December 31, Kodiak Partners records a \$7,000 purchase shipped FOB destination. The goods arrive January 4. What entry corrects the December 31 ledger?

???

Kodiak did not own the goods at year-end, so both inventory and payables are overstated:

```journal
Dr. Accounts payable[l] 7,000
Cr. Inventory[a] 7,000
```

## goods-received-not-invoiced
title: Goods received, not invoiced
section: review-findings-2

Goods with a \$4,000 purchase order price arrive on December 30 and are counted. No invoice has come by year-end, and nothing is recorded. What does the company record at December 31?

???

It owns the goods, so it accrues them at the purchase order price:

```journal
Dr. Inventory[a] 4,000
Cr. Goods received not invoiced[l] 4,000
```

## shrinkage-entry
title: Shrinkage entry
section: corrected-reconciliation-rollforward-and-entries

After all corrections, a company's perpetual records show \$84,000, and the goods it owns, per the count, are \$82,500. What does it record?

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

Periodic system: beginning inventory \$40,000, purchases \$300,000, freight-in \$8,000, purchase returns \$5,000, purchase discounts \$3,000, freight-out \$6,000, ending count \$50,000. What is cost of goods sold?

???

**\$290,000.** Net purchases are \$300,000 + \$8,000 - \$5,000 - \$3,000 = \$300,000, and \$40,000 + \$300,000 - \$50,000 = \$290,000.

Freight-out is a selling expense and stays out.

## periodic-shrinkage-estimate
title: Periodic shrinkage estimate
section: rollforwards-under-a-periodic-system

Goods available for sale are \$340,000, net sales \$400,000, and the gross profit rate a steady 30%. The periodic count is \$52,000. What is the likely shrinkage, and where is it recorded?

???

**\$8,000.** Estimated cost of goods sold is \$400,000 × 70% = \$280,000, so inventory should be \$60,000, against a count of \$52,000.

It needs no entry of its own. Under a periodic system, cost of goods sold is a residual, so shrinkage is **already inside it**.

## shrinkage-vs-write-down
title: Shrinkage vs. write-down
section: damaged-goods-found-in-the-count

In an inventory rollforward, what is the difference between shrinkage and a write-down?

???

**Shrinkage** is goods that are **missing**, and it points to a control problem in the warehouse. A **write-down** is for goods that are **there but worth less than their cost**.

Price the count at the records' unit costs first, to isolate missing goods. Then write down the damaged ones.

## damaged-goods-write-down
title: Damaged goods write-down
section: damaged-goods-found-in-the-count

A FIFO company counts 20 damaged units that cost \$100 each. Repaired for \$15 each, they can be sold for \$80. What does it record?

???

Net realizable value is \$80 - \$15 = \$65, so the write-down is \$35 × 20 = \$700.

```journal
Dr. Loss on inventory write-down[lo] 700
Cr. Inventory[a] 700
```

## sold-goods-in-transit
title: Sold goods still in transit
section: review-findings-2

A year-end count leaves out \$2,000 of goods sold FOB destination that are on their way to the customer. Should they be added to the company's inventory?

???

**Yes.** Goods sold FOB destination still belong to the **seller** while they are in transit, even though they have left the warehouse.

## reconcile-ppe-gross
title: Reconciling PPE at gross cost
section: review-findings-3

Why must cost and accumulated depreciation be reconciled separately, rather than as net book value?

???

**Net agreement hides gross differences.** A fully depreciated asset that was scrapped but never removed overstates cost and accumulated depreciation by the same amount, so net book value shows nothing wrong.

Reconcile each asset class separately too.

## register-error-reaches-the-ledger
title: Fixed asset register error
section: review-findings-3

The ledger has \$48,000 of equipment that the fixed asset register, its source for depreciation, omits. It went into service July 1, with an eight-year straight-line life and no salvage value. What December 31 entry is needed?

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

A machine cost \$60,000. Accumulated depreciation was \$36,000 at January 1, and annual depreciation is \$6,000. It is sold June 30 for \$19,000. What is the gain or loss?

???

**A \$2,000 loss.** Accumulated depreciation at the **sale date** is \$36,000 + \$3,000 = \$39,000, so book value is \$21,000.

Using the January 1 balance is the trap: it gives a \$5,000 loss.

## retire-fully-depreciated-asset
title: Retiring a fully depreciated asset
section: corrected-rollforward-and-entries

A fully depreciated machine that cost \$18,000 was scrapped with no proceeds, but the ledger was never updated. What entry is needed?

???

```journal
Dr. Accumulated depreciation[ca] 18,000
Cr. Equipment[a] 18,000
```

There is no gain or loss, because book value was zero.

## accumulated-depreciation-rollforward
title: Accumulated depreciation rollforward
section: corrected-rollforward-and-entries

Accumulated depreciation begins at \$300,000. Depreciation is \$50,000, and a \$10,000 impairment is recorded in the account. An asset that cost \$40,000, with a \$15,000 book value when sold, is removed. What is the ending balance?

???

**\$335,000.** The asset sold carried \$40,000 - \$15,000 = \$25,000 of accumulated depreciation, and \$300,000 + \$50,000 + \$10,000 - \$25,000 = \$335,000.

## testing-additions-both-ways
title: Testing additions in both directions
section: testing-additions

PP&E additions are tested in two directions. What does each one do, and what error does it find?

???

1. **Vouch additions to invoices and work orders:** finds costs that were capitalized but should have been expensed, such as ordinary repairs.
2. **Scan repairs and maintenance expense for large items:** finds costs that were expensed but belong in an asset, such as freight, installation, and testing of a new machine.

## repair-capitalized-in-error
title: Repair capitalized in error
section: testing-additions

On April 1, a company capitalized \$10,000 of routine servicing and depreciated it over five years with no salvage value. What is the net effect on the year's income of correcting this at December 31?

???

**A \$8,500 decrease.** The \$10,000 moves to repairs and maintenance expense, and \$1,500 of depreciation (\$10,000 ÷ 5 × 9/12) is reversed.

## project-left-in-cip
title: Finished project left in CIP
section: construction-in-progress

A \$120,000 packing line began operating on September 1 but is still in construction in progress at December 31. What entry reclassifies its cost?

???

```journal
Dr. Equipment[a] 120,000
Cr. Construction in progress[a] 120,000
```

The error is easy to miss, because total cost is right. The missing depreciation needs its own entry.

## depreciation-from-placed-in-service
title: When depreciation starts
section: construction-in-progress

A \$120,000 packing line has a 10-year straight-line life and no salvage value. It began operating on September 1, but its cost is still in construction in progress. How much depreciation is missing at December 31?

???

**\$4,000**: \$120,000 ÷ 10 × 4/12.

Depreciation starts when the asset is **placed in service**, even if the books have not yet moved its cost.

## cash-paid-for-ppe
title: Cash paid for PPE
section: cash-flows-from-the-rollforward

Equipment additions are \$500,000, including an \$80,000 machine bought with a note to the seller. Payables for equipment fell from \$30,000 to \$10,000. How much cash was paid for equipment?

???

**\$440,000.** \$500,000 - \$80,000 + \$20,000.

Subtract noncash acquisitions, then subtract an increase in payables for PP&E or add a decrease.

## seller-financed-ppe-in-cash-flows
title: Seller-financed PPE in cash flows
section: cash-flows-from-the-rollforward

A company buys a machine by signing a note to the seller. How does the statement of cash flows treat the purchase and the later principal payments?

???

**The purchase:** left out of investing activities and disclosed as a **noncash** investing and financing activity.

**Later principal payments:** **financing** outflows.

## disposal-proceeds-from-rollforward
title: Disposal proceeds from rollforward
section: cash-flows-from-the-rollforward

A PP&E rollforward removes \$70,000 of cost and \$45,000 of accumulated depreciation for equipment sold at a \$6,000 loss. What investing inflow is reported?

???

**\$19,000.** Proceeds are book value plus a gain or less a loss: \$70,000 - \$45,000 - \$6,000.

Report it separately from purchases of PP&E, never netted.

## accumulated-depreciation-removed
title: Accumulated depreciation of an asset sold
section: corrected-rollforward-and-entries

An asset that cost \$50,000 is sold when its book value is \$10,000. How much does the sale take out of the accumulated depreciation rollforward?

???

**\$40,000**, the depreciation recorded on that asset to the date of sale: \$50,000 cost - \$10,000 book value.

## vendor-statement-differences
title: Vendor statement differences
section: review-findings-4

A vendor's statement is higher than the payables subledger because of a check in the mail, a return the vendor has not credited, and an unrecorded invoice for goods shipped FOB shipping point before year-end. Which needs an entry?

???

**Only the unrecorded invoice.** The company owned the goods, and owed for them, once they shipped.

The check is a timing difference. The return is the vendor's to record, so ask for its credit memo.

## grni-cutoff
title: Cutoff for goods received not invoiced
section: review-findings-4

Why must the list of goods received not invoiced be run at the same cutoff as the payables balance?

???

**To avoid double counting.** If the list is run first and a vendor's invoice is entered in payables before the cutoff, the same goods are in both balances.

## search-for-unrecorded-liabilities
title: Search for unrecorded liabilities
section: review-findings-4

None of these is recorded at December 31: \$2,000 of goods received December 29, a \$6,000 January invoice for December legal services, and \$9,000 of goods shipped to the company FOB shipping point January 3. How much is accrued?

???

**\$8,000.** \$2,000 + \$6,000. The goods shipped January 3 are a purchase of the new year.

The test is whether the goods were owned, or the services received, by year-end, not the invoice date. Search unpaid invoices as well as January payments.

## void-missing-from-ledger
title: Voided check missing from the ledger
section: corrected-reconciliations-and-entries

A lost \$3,000 vendor check was stopped, voided in the payables subledger, and replaced by a check that cleared. The ledger recorded both checks but not the void. What entry is needed?

???

The ledger shows the invoice paid twice, so cash and payables are both understated:

```journal
Dr. Cash[a] 3,000
Cr. Accounts payable[l] 3,000
```

## withholding-balance-that-grows
title: Withheld health premiums
section: payroll-liabilities

A company withholds \$1,500 a month for employees' health premiums. It pays the insurer \$5,000 a month, all debited to Employee benefits expense. What entry corrects the accounts after 12 months?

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

Accrued vacation pay began the year at \$20,000. Employees were paid \$35,000 for vacation taken, and the year-end schedule shows \$26,000. What is vacation expense?

???

**\$41,000.** Ending liability + vacation paid - beginning liability = \$26,000 + \$35,000 - \$20,000.

The liability comes from the schedule of days earned but not used, at current pay rates, so raises reprice the whole balance.

## accrual-vs-actual-invoice
title: Accrual vs. actual invoice
section: truing-up-accruals

A company reasonably accrued \$10,000 for December utilities, and the invoice is \$11,500. Which year bears the extra \$1,500 if the invoice arrives before the statements are issued? After?

???

**Before issuance: the year just ended.** It is a recognized subsequent event, so the accrual is raised to \$11,500.

**After issuance: the new year.** It is a change in estimate, with no restatement. Only an accrual that ignored available information, or contained an arithmetic mistake, is an error.

## payables-errors-in-one-record
title: Payables errors in one record
section: review-findings-4

A \$2,000 invoice was posted to the payables ledger twice but to the subledger once. A valid \$1,000 vendor credit memo was posted to the ledger but not the subledger. Which error needs a ledger entry?

???

**Only the duplicate invoice.** Reverse it with a \$2,000 debit to accounts payable.

The ledger already has the credit memo, so enter it in the subledger.

## early-invoice-in-both-records
title: Early invoice in both records
section: review-findings-4

A \$4,000 invoice for goods shipped FOB destination and received January 3 is in both the payables ledger and the subledger at December 31. Will reconciling the two find the error?

???

**No.** Both records are wrong by the same amount, so they agree.

It is a cutoff error: the company did not own the goods until January 3. Reverse the invoice out of **both** records.

## january-payments-and-accruals
title: January payments and year-end accruals
section: review-findings-4

In January, Polar Co. pays \$8,000 for inventory received December 28 and not yet recorded, and \$4,000 on an invoice already in December's payables. How much do these add to its December 31 accruals?

???

**\$8,000**, for goods it owned at year-end. The \$4,000 is already in payables, so accruing it would count it twice.

## goods-shipped-in-january
title: Goods shipped after year-end
section: review-findings-4

A company pays \$6,000 on January 12 for goods shipped to it FOB shipping point on January 3, and gets a \$2,500 invoice on January 15 for repairs done in December. Which belongs in December's payables?

???

**The \$2,500 for the repairs**, which were performed in December.

The goods are a January purchase, because title passed when they shipped on January 3.

## checks-held-at-year-end
title: Checks held at year-end
section: common-traps

Bear Co. records \$15,000 of vendor checks on December 31 but holds them in the office until January. What entry corrects year-end?

???

Bear still has the cash and still owes the vendors:

```journal
Dr. Cash[a] 15,000
Cr. Accounts payable[l] 15,000
```

Holding checks flatters a current ratio above 1, because it cuts current assets and current liabilities by the same amount.
