---
chapter: bar-budgetary-accounting-and-encumbrances
---

## budgets-by-organization-of-spending
title: Budgets by how spending is organized
section: types-of-budgets

Line-item, program, and zero-based budgets

???

- **Line-item:** appropriates by type of spending, such as salaries and supplies.
- **Program:** ties spending to goals.
- **Zero-based:** makes every program justify its funding from zero each cycle.

## fixed-vs-flexible-budget
title: Fixed vs. flexible budget
section: types-of-budgets

Fixed or flexible budget: governmental vs. proprietary funds

???

**Governmental funds: fixed**, because the appropriation is a dollar ceiling.

**Proprietary funds: flexible.** Demand drives their costs, so the allowed costs adjust to the level of activity.

## budget-recorded-in-ledger
title: Budget recorded in the ledger
section: types-of-budgets

Which budget does a government record in its ledger?

???

The **legally adopted annual operating budget**, usually for the General Fund and special revenue funds.

Proprietary funds generally do not record their budgets, because the revenues they earn, not appropriations, control their spending.

## legal-level-of-control
title: Legal level of budgetary control
section: types-of-budgets

Legal level of budgetary control

???

The level at which spending cannot exceed appropriations **without legislative approval**. It may be the fund, the department, or the object of expenditure within a department.

Spending above an appropriation at that level is an overexpenditure.

## budgetary-normal-balances
title: Normal balances of budgetary accounts
section: budgetary-accounts-and-the-budget-entry

Budgetary accounts: which are debited, which credited?

???

- **Debit (expected inflows):** Estimated Revenues and Estimated Other Financing Sources.
- **Credit (authorized outflows):** Appropriations and Estimated Other Financing Uses.
- **Balancing figure:** Budgetary Fund Balance.

The plan for inflows is a debit, the opposite of actual revenues.

## budget-entry-with-transfers
title: Budget entry with transfers
section: example-original-budget-with-a-deficit-and-transfers

General Fund: estimated revenues \$900,000, transfer in \$60,000, appropriations \$950,000, transfer out \$40,000.

Budget entry?

???

Inflows of \$960,000 less outflows of \$990,000 is a planned deficit of \$30,000, which is debited.

```journal
Dr. Estimated Revenues[bud] 900,000
Dr. Estimated Other Financing Sources[bud] 60,000
Dr. Budgetary Fund Balance[bud] 30,000
Cr. Appropriations[bud] 950,000
Cr. Estimated Other Financing Uses[bud] 40,000
```

## budget-amendment-entry
title: Entry for a budget amendment
section: budget-amendments-and-the-final-budget

Midyear, estimated revenues rise \$40,000 and appropriations rise \$70,000.

Budget amendment entry?

???

Record the **net change only**. Appropriations rose \$30,000 more than revenues, so the planned surplus shrinks (or the deficit grows) by \$30,000.

```journal
Dr. Estimated Revenues[bud] 40,000
Dr. Budgetary Fund Balance[bud] 30,000
Cr. Appropriations[bud] 70,000
```

## encumbrance-definition
title: What an encumbrance is
section: encumbrances

Encumbrance

???

A commitment, such as a purchase order or signed contract, for goods or services **not yet received**. It is **neither** an expenditure nor a liability, because nothing is owed until something is received.

It is a budgetary control that sets aside part of the appropriation.

## available-appropriation
title: Available appropriation
section: encumbrances

Appropriations \$500,000, expenditures \$310,000, outstanding encumbrances \$45,000.

How much can still be committed?

???

**\$145,000** = \$500,000 - \$310,000 - \$45,000.

Available appropriation is appropriations less expenditures less outstanding encumbrances.

## purchase-order-entry
title: Entry for a purchase order
section: encumbrances

General Fund issues a purchase order estimated at \$18,000.

Entry?

???

```journal
Dr. Encumbrances[bud] 18,000
Cr. Budgetary Fund Balance (Reserve for Encumbrances)[bud] 18,000
```

The credit is a budgetary account, whatever a question calls it (Encumbrances Outstanding, say). It is not one of the five fund balance classifications.

## goods-received-entries
title: Order received above the estimate
section: example-goods-received-at-a-different-cost

General Fund order encumbered at \$60,000 arrives, invoiced at \$61,500.

Two entries?

???

Reverse the encumbrance at the **estimate**, then record the expenditure at **actual** cost:

```journal
Dr. Budgetary Fund Balance (Reserve for Encumbrances)[bud] 60,000
Cr. Encumbrances[bud] 60,000
```

```journal
Dr. Expenditures[xp] 61,500
Cr. Vouchers Payable[l] 61,500
```

## closing-budgetary-accounts
title: Closing the budgetary accounts
section: closing-the-budgetary-accounts

General Fund final budget: estimated revenues \$2,000,000, appropriations \$2,080,000.

Year-end entry to close the budgetary accounts?

???

Reverse the final budget. The planned deficit was a debit to Budgetary Fund Balance, so it is now credited.

```journal
Dr. Appropriations[bud] 2,080,000
Cr. Estimated Revenues[bud] 2,000,000
Cr. Budgetary Fund Balance[bud] 80,000
```

Actual revenues and expenditures are closed separately.

## encumbrances-in-fund-balance
title: Encumbrances in fund balance
section: outstanding-encumbrances

GASB 54: where encumbered amounts sit in fund balance

???

Within whichever classification already applies to the resources that will pay for them: **restricted, committed, or assigned**. There is no separate encumbrances category.

For ordinary General Fund resources it is usually **assigned**, because management, not the governing body, approved the order.
