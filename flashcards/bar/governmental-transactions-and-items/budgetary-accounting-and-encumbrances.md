---
chapter: bar-budgetary-accounting-and-encumbrances
---

## operating-vs-capital-budget
title: Operating vs. capital budget
section: types-of-budgets

What does a city's operating budget authorize, and what does its capital budget authorize?

???

**Operating budget:** the year's spending on services.

**Capital budget:** long-term projects such as buildings and roads. Capital projects funds are often controlled by a budget for the life of the project rather than for a year.

## fixed-vs-flexible-budget
title: Fixed vs. flexible budget
section: types-of-budgets

Which kind of budget do governmental funds use, fixed or flexible, and which kind suits proprietary funds?

???

**Governmental funds: fixed**, because the appropriation is a dollar ceiling.

**Proprietary funds: flexible.** Demand drives their costs, so the allowed costs adjust to the level of activity.

## budget-recorded-in-ledger
title: Budget recorded in the ledger
section: types-of-budgets

Which budget does a government formally record in its ledger, and for which funds?

???

The **legally adopted annual operating budget**, usually for the General Fund and special revenue funds.

Proprietary funds generally do not record their budgets, because the revenues they earn, not appropriations, control their spending.

## legal-level-of-control
title: Legal level of budgetary control
section: types-of-budgets

What is a government's legal level of budgetary control?

???

The level at which spending cannot exceed appropriations **without legislative approval**. It may be the fund, the department, or the object of expenditure within a department.

Spending above an appropriation at that level is an overexpenditure.

## budgetary-normal-balances
title: Normal balances of budgetary accounts
section: budgetary-accounts-and-the-budget-entry

When the General Fund records its budget, which budgetary accounts are debited and which are credited?

???

- **Debit (expected inflows):** Estimated Revenues and Estimated Other Financing Sources.
- **Credit (authorized outflows):** Appropriations and Estimated Other Financing Uses.
- **Balancing figure:** Budgetary Fund Balance.

The plan for inflows is a debit, the opposite of actual revenues.

## budgetary-fund-balance-sign
title: Budgetary Fund Balance in the budget entry
section: budgetary-accounts-and-the-budget-entry

In the General Fund's budget entry, is Budgetary Fund Balance debited or credited for a planned surplus? For a planned deficit?

???

**Surplus: credit. Deficit: debit.** It is the balancing figure:

(Estimated Revenues + Estimated Other Financing Sources) - (Appropriations + Estimated Other Financing Uses)

## budget-entry-with-transfers
title: Budget entry with transfers
section: example-original-budget-with-a-deficit-and-transfers

Koala City's General Fund budget has estimated revenues of \$900,000, an expected transfer in of \$60,000, appropriations of \$950,000, and an authorized transfer out of \$40,000. Record the budget.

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

Midyear, a city council raises the General Fund's estimated revenues by \$40,000 and its appropriations by \$70,000. Record the amendment.

???

Record the **net change only**. Appropriations rose \$30,000 more than revenues, so the planned surplus shrinks (or the deficit grows) by \$30,000.

```journal
Dr. Estimated Revenues[bud] 40,000
Dr. Budgetary Fund Balance[bud] 30,000
Cr. Appropriations[bud] 70,000
```

## transfer-between-appropriations
title: Transfer between appropriations
section: transfers-between-appropriations

A city council moves \$25,000 of General Fund spending authority from the library to the fire department. What happens to total appropriations and to Budgetary Fund Balance?

???

**Neither changes.** Only the detail in the subsidiary ledger moves:

```journal
Dr. Appropriations (Library)[bud] 25,000
Cr. Appropriations (Fire)[bud] 25,000
```

## approval-for-moving-appropriations
title: Approval to move appropriations
section: transfers-between-appropriations

A city's legal level of budgetary control is the department. Which needs council approval: moving an appropriation between line items within one department, or between departments?

???

**Between departments.** That move crosses the legal level of control, so it needs the same legislative approval as any other amendment. Moving amounts between line items within one department is a management decision.

## encumbrance-definition
title: What an encumbrance is
section: encumbrances

What is an encumbrance in a governmental fund, and is it an expenditure or a liability?

???

A commitment, such as a purchase order or signed contract, for goods or services **not yet received**. It is **neither** an expenditure nor a liability, because nothing is owed until something is received.

It is a budgetary control that sets aside part of the appropriation.

## available-appropriation
title: Available appropriation
section: encumbrances

A General Fund department has appropriations of \$500,000, expenditures to date of \$310,000, and outstanding encumbrances of \$45,000. How much may it still commit?

???

**\$145,000** = \$500,000 - \$310,000 - \$45,000.

Available appropriation is appropriations less expenditures less outstanding encumbrances.

## purchase-order-entry
title: Entry for a purchase order
section: encumbrances

Kodiak City's General Fund issues a purchase order for supplies estimated at \$18,000. Record it.

???

```journal
Dr. Encumbrances[bud] 18,000
Cr. Budgetary Fund Balance (Reserve for Encumbrances)[bud] 18,000
```

The credit is a budgetary account, whatever a question calls it (Encumbrances Outstanding, say). It is not one of the five fund balance classifications.

## invoice-differs-from-estimate
title: Invoice differs from the estimate
section: example-goods-received-at-a-different-cost

A General Fund purchase order was encumbered at \$60,000. The goods arrive with an invoice for \$61,500. Record the reversal of the encumbrance.

???

```journal
Dr. Budgetary Fund Balance (Reserve for Encumbrances)[bud] 60,000
Cr. Encumbrances[bud] 60,000
```

An encumbrance is reversed at the **estimate**, the amount first recorded.

## expenditure-above-encumbrance
title: Expenditure above the encumbrance
section: example-goods-received-at-a-different-cost

A General Fund order encumbered at \$60,000 arrives with an invoice for \$61,500, and the encumbrance is reversed. Record the expenditure.

???

```journal
Dr. Expenditures[xp] 61,500
Cr. Vouchers Payable[l] 61,500
```

An expenditure is recorded at **actual** cost. The \$1,500 difference needs no entry of its own.

## partial-delivery
title: Partial delivery of an order
section: partial-deliveries-and-canceled-orders

A city's General Fund orders 40 desks at an estimated \$500 each. The first 25 arrive with an invoice for \$13,000. How much of the encumbrance is reversed, and how much stays open?

???

**\$12,500 is reversed** (25 × \$500) and **\$7,500 stays open** (15 × \$500).

The trap is reversing the \$13,000 invoice amount. That is the expenditure; the reversal uses the estimate for the part received.

## canceled-order
title: Canceled purchase order
section: partial-deliveries-and-canceled-orders

A city cancels a General Fund purchase order that is still encumbered. What does it record?

???

It **reverses the remaining encumbrance**, which makes that part of the appropriation available again. No expenditure is recorded, because the goods never arrive.

## encumbering-a-construction-contract
title: Encumbering a construction contract
section: encumbrances-on-construction-contracts

A capital projects fund signs a \$3,000,000 construction contract and is later billed \$800,000 for work done. How much is encumbered at signing, and how much after the billing?

???

**\$3,000,000 at signing**, the full contract price, and **\$2,200,000 after the billing**. Each progress billing reverses the encumbrance for the amount billed.

## construction-retainage
title: Retainage on a progress billing
section: encumbrances-on-construction-contracts

A city's capital projects fund receives an \$800,000 progress billing and pays it less 5% retainage. What are the expenditure, the cash paid, and the liability that remains?

???

- **Expenditure: \$800,000**, the full billing. Retainage does not reduce it.
- **Cash paid:** \$760,000.
- **Liability:** \$40,000 of Contracts Payable (Retained Percentage), owed until the project is accepted.

## closing-budgetary-accounts
title: Closing the budgetary accounts
section: closing-the-budgetary-accounts

A General Fund's final budget had estimated revenues of \$2,000,000 and appropriations of \$2,080,000. Record the year-end entry that closes the budgetary accounts.

???

Reverse the final budget. The planned deficit was a debit to Budgetary Fund Balance, so it is now credited.

```journal
Dr. Appropriations[bud] 2,080,000
Cr. Estimated Revenues[bud] 2,000,000
Cr. Budgetary Fund Balance[bud] 80,000
```

Actual revenues and expenditures are closed separately.

## lapsing-appropriations
title: Lapsing vs. nonlapsing appropriations
section: outstanding-encumbrances

What happens to a General Fund's open encumbrances at year-end if appropriations lapse, and if they do not?

???

**Lapse:** the unused authority expires. If the government will honor the orders, it closes the encumbrances and re-establishes them next year against the new appropriations.

**Do not lapse:** the authority carries over, so the encumbrance can stay open until the goods arrive.

## encumbrances-in-fund-balance
title: Encumbrances in fund balance
section: outstanding-encumbrances

Under GASB 54, where are encumbered amounts reported in a governmental fund's fund balance?

???

Within whichever classification already applies to the resources that will pay for them: **restricted, committed, or assigned**. There is no separate encumbrances category.

For ordinary General Fund resources it is usually **assigned**, because management, not the governing body, approved the order.

## closing-actual-accounts
title: Closing the actual accounts
section: closing-the-actual-accounts

A General Fund has revenues of \$1,200,000, expenditures of \$1,130,000, and a transfer in of \$20,000. At year-end the city assigns \$25,000 for open purchase orders. How do total, unassigned, and assigned fund balance change?

???

- **Total: up \$90,000** (\$1,200,000 + \$20,000 - \$1,130,000)
- **Unassigned:** up \$65,000
- **Assigned:** up \$25,000

The open orders only move amounts between classifications. The budgetary accounts play no part.

## open-order-year-end-entries
title: Year-end entries for an open order
section: complete-worked-example

A city's General Fund has a \$12,000 purchase order open at year-end. Appropriations lapse, but the city will honor the order. What two entries does it make?

???

Close the encumbrance, then show the amount as assigned fund balance:

```journal
Dr. Budgetary Fund Balance (Reserve for Encumbrances)[bud] 12,000
Cr. Encumbrances[bud] 12,000
```

```journal
Dr. Fund Balance (Unassigned)[e] 12,000
Cr. Fund Balance (Assigned)[e] 12,000
```
