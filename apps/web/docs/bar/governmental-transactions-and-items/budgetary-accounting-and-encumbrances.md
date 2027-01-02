---
uid: bar-budgetary-accounting-and-encumbrances
description: "Recording a government's budget, amendments, encumbrances, and the year-end close. Free BAR chapter with practice questions."
---

# Budgetary Accounting and Encumbrances

<Picture name="gavel" />

In a business, a budget is a management plan. In a government, the budget is law. When a city council adopts the General Fund budget, its **appropriations** become the legal limit on what each department may spend, and spending beyond that limit can be illegal. Governments therefore build the budget into the accounting records themselves, a practice called **budgetary integration**, and they track purchase orders as **encumbrances** so that no department commits more than it has been given.

The BAR blueprint asks you to recall the types of budgets governments use and to prepare journal entries for the original budget, the final (amended) budget, and encumbrances. This chapter takes those in order, then shows what happens at year-end, including how outstanding encumbrances are reported in fund balance.

---

## Types of Budgets {/* #types-of-budgets */}

Governments use several kinds of budgets, and they can be described along a few dimensions.

| Dimension | Types | Notes |
|---|---|---|
| What is covered | **Operating budget** and **capital budget** | The operating budget authorizes the year's spending on services. The capital budget authorizes long-term projects such as buildings and roads. |
| Period | **Annual**, **biennial**, or **project-length** | Most general-purpose governments adopt annual operating budgets; some states adopt two-year budgets. Capital projects funds are often controlled by a budget for the life of the project. |
| Response to activity | **Fixed** or **flexible** | Governmental funds use fixed budgets: the appropriation is a dollar ceiling. Flexible budgets, which adjust allowed costs to the level of activity, suit proprietary funds, where demand drives costs. |
| How spending is organized | **Line-item (object of expenditure)**, **performance**, **program**, **zero-based** | A line-item budget appropriates by type of spending (salaries, supplies). Performance and program budgets tie spending to outputs or goals. A zero-based budget makes every program justify its funding from zero each cycle. |

<Picture name="budget-blueprint-desk" />

The budget that is formally recorded in the ledger is the **legally adopted annual operating budget**, usually for the General Fund and special revenue funds. Proprietary funds generally do not record their budgets, because their spending is controlled by the revenues they earn rather than by appropriations.

The level at which spending cannot exceed appropriations without legislative approval is the **legal level of budgetary control**. It might be the fund, the department, or even the object of expenditure within a department. Spending above an appropriation at that level is an **overexpenditure**.

<MultipleChoice id="MCQ-BAR-01220">

Bear City's legal level of budgetary control for its general fund is the department. During Year 2, the city council amended the police supplies appropriation from \$450,000 to \$500,000. Final appropriations and actual expenditures for Year 2 are:

| Department and object | Final appropriation | Actual expenditures |
|---|--:|--:|
| Police: salaries | \$3,000,000 | \$3,150,000 |
| Police: supplies | 500,000 | 380,000 |
| Police: equipment | 200,000 | 190,000 |
| Fire: salaries | 2,500,000 | 2,440,000 |
| Fire: supplies | 300,000 | 330,000 |

What amount, if any, of overexpenditure did Bear City incur in Year 2?

- \$0
  > This compares total general fund spending (\$6,490,000) with total appropriations (\$6,500,000). The limit applies at the legal level of control, the department, so the fire department's savings cannot cover the police department's overrun.
- [o] \$20,000
  > The police department spent \$3,720,000 against final appropriations of \$3,700,000. The fire department spent \$2,770,000 against \$2,800,000, within its limit.
- \$70,000
  > This uses the original police appropriations of \$3,650,000. Spending is measured against the final budget, which includes the council's \$50,000 amendment.
- \$180,000
  > This tests each object of expenditure separately (\$150,000 over for police salaries and \$30,000 over for fire supplies). With control at the department level, an overrun on one line can be offset by savings on another line of the same department.

An overexpenditure is spending above an appropriation at the legal level of budgetary control. Bear City controls spending by department, so each department's total actual expenditures are compared with its total final appropriations. Police spent \$3,150,000 + \$380,000 + \$190,000 = \$3,720,000 against \$3,700,000, an overexpenditure of \$20,000. Fire spent \$2,770,000 against \$2,800,000, within its budget. The line-item overruns inside each department are not violations at this level of control.

```drawing
id: FIG-BAR-01109
# Only the last row is tested against the budget
text: A table. Salaries, Police: $150,000 over; Fire: $60,000 under. Supplies, Police: 120,000 under; Fire: 30,000 over. Equipment, Police: 10,000 under. Whole department, Police: $20,000 over; Fire: $30,000 under.
table Over or under budget | Police | Fire
- Salaries | $150,000 over | $60,000 under
- Supplies | 120,000 under | 30,000 over
- Equipment | 10,000 under |
- (total) Whole department | __$20,000 over__ | $30,000 under
[phone]
table | Police | Fire
- Salaries | +$150,000 | -$60,000
- Supplies | -120,000 | +30,000
- Equipment | -10,000 |
- (total) Department | __+$20,000__ | -$30,000
small Above the budget is +, and below it is -.
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-01221">

Bear City's water utility, an enterprise fund, finds that its costs for treatment chemicals and power rise and fall with the volume of water it treats. Which of the following types of budget is best suited to controlling these costs?

- A fixed budget recorded in the ledger with appropriations
  > Fixed budgets with recorded appropriations suit governmental funds, where the appropriation is a legal dollar ceiling. A fixed ceiling does not adjust when demand drives costs up or down.
- A capital budget for the life of the treatment plant
  > A capital budget authorizes long-term projects such as buildings and plants. It does not control the day-to-day operating costs of treating water.
- A line-item budget with a dollar ceiling for each object
  > A line-item budget organizes spending by type, but a fixed ceiling for chemicals would be too low in a busy year and too high in a slow one.
- [o] A flexible budget tied to the volume of water treated
  > A flexible budget adjusts the allowed costs to the level of activity, which suits proprietary funds, where demand drives costs.

Governmental funds use fixed budgets: the appropriation is a legal ceiling, recorded in the ledger. Proprietary funds such as a water utility are controlled by the revenues they earn rather than by appropriations, and they generally do not record their budgets. Because their costs move with demand, a flexible budget, which adjusts allowed costs to the volume of activity, is the better tool for controlling them.

</MultipleChoice>

---

## Budgetary Accounts and the Budget Entry {/* #budgetary-accounts-and-the-budget-entry */}

Budgetary accounts are recorded alongside the actual accounts but with different names, so that planned and actual amounts never mix.

| Budgetary account | Normal balance | Represents |
|---|---|---|
| Estimated Revenues | Debit | Revenues the government expects to collect |
| Estimated Other Financing Sources | Debit | Expected transfers in and bond proceeds |
| Appropriations | Credit | The legal ceiling on expenditures |
| Estimated Other Financing Uses | Credit | Authorized transfers out |
| Budgetary Fund Balance | Debit or credit | The planned surplus (credit) or deficit (debit) |

The budget entry records expected inflows as debits and authorized outflows as credits, with Budgetary Fund Balance as the balancing figure:

$$
\text{Budgetary Fund Balance} = (\text{Estimated Revenues} + \text{Estimated OFS}) - (\text{Appropriations} + \text{Estimated OFU})
$$

A positive result is a planned surplus and is credited. A negative result is a planned deficit and is debited.

<MultipleChoice id="MCQ-BAR-01222">

Grizzly County records its general fund budget, which includes an expected transfer in from a special revenue fund and an authorized transfer out to the debt service fund. Which of the following budgetary accounts normally has a debit balance?

- [o] Estimated Other Financing Sources
  > Expected inflows, Estimated Revenues and Estimated Other Financing Sources, are recorded as debits in the budget entry, so they normally have debit balances.
- Estimated Other Financing Uses
  > Authorized outflows, Appropriations and Estimated Other Financing Uses, are recorded as credits, so this account normally has a credit balance.
- Appropriations
  > Appropriations are the legal ceiling on expenditures. They are credited when the budget is recorded and normally have a credit balance.
- Budgetary Fund Balance Reserved for Encumbrances
  > This account is credited when a purchase order is issued, as the offset to Encumbrances, so it normally has a credit balance.

The budget entry records expected inflows as debits and authorized outflows as credits, with Budgetary Fund Balance as the balancing figure. Estimated Revenues and Estimated Other Financing Sources therefore normally have debit balances, and Appropriations and Estimated Other Financing Uses have credit balances. Budgetary Fund Balance Reserved for Encumbrances, credited when purchase orders are issued, also has a credit balance.

```drawing
id: FIG-BAR-01110
# The budget entry turns the usual sides around
text: A table. Coming in: revenues, transfers in, When planned: Debit; When it happens: Credit. Going out: spending, transfers out, When planned: Credit; When it happens: Debit.
table Money | When planned | When it happens
- Coming in: revenues, transfers in | __Debit__ | Credit
- Going out: spending, transfers out | Credit | Debit
[phone]
table Money | Planned | Actual
- Coming in | __Debit__ | Credit
- Going out | Credit | Debit
```

</MultipleChoice>

### Example: Original Budget With a Surplus {/* #example-original-budget-with-a-surplus */}

Bear City adopts a General Fund budget with estimated revenues of \$5,000,000 and appropriations of \$4,800,000. The planned surplus of \$200,000 is credited to Budgetary Fund Balance.

```journal
Dr. Estimated Revenues[bud] 5,000,000
Cr. Appropriations[bud] 4,800,000
Cr. Budgetary Fund Balance[bud] 200,000
```

None of these accounts records a real transaction. Estimated Revenues is a plan, not cash collected, and Appropriations is authority to spend, not spending. Actual revenues and expenditures are recorded separately as they occur.

<MultipleChoice id="MCQ-BAR-01223">

Bear City's general fund had fund balance of \$1,000,000 at January 1, Year 2. The city recorded a Year 2 budget with estimated revenues of \$5,000,000 and appropriations of \$4,800,000. During Year 2, actual revenues were \$5,100,000 and actual expenditures were \$4,750,000. There were no other financing sources or uses and no encumbrances. What amount should Bear City report as fund balance in its December 31, Year 2, general fund balance sheet?

- \$1,200,000
  > This adds the budgeted surplus of \$200,000 instead of the actual results. Fund balance changes only with actual revenues and expenditures.
- \$1,300,000
  > This subtracts appropriations instead of actual expenditures. Appropriations are authority to spend, not spending.
- [o] \$1,350,000
  > Beginning fund balance of \$1,000,000 plus actual revenues of \$5,100,000 less actual expenditures of \$4,750,000.
- \$1,550,000
  > This adds the budgeted surplus as well as the actual results. The credit to Budgetary Fund Balance in the budget entry is a plan, not an increase in the fund's resources.

The budget entry records plans, not transactions: Estimated Revenues, Appropriations, and Budgetary Fund Balance are budgetary accounts that are reversed at year-end and never reach the fund balance reported in the statements. Fund balance changes only with actual revenues and expenditures: \$1,000,000 + \$5,100,000 - \$4,750,000 = \$1,350,000.

```drawing
id: FIG-BAR-01111
# Only what happened reaches fund balance
text: A table. Revenues, Budget: $5,000,000; Actual: $5,100,000. Spending, Budget: (4,800,000); Actual: (4,750,000). Surplus, Budget: 200,000; Actual: 350,000. Added to the $1,000,000, Budget: Nothing; Actual: $350,000.
table | Budget | Actual
- Revenues | $5,000,000 | $5,100,000
- Spending | (4,800,000) | (4,750,000)
- Surplus | 200,000 | 350,000
- (total) Added to the $1,000,000 | Nothing | __$350,000__
[phone]
table | Budget | Actual
- Revenues | $5,000,000 | $5,100,000
- Spending | (4,800,000) | (4,750,000)
- Surplus | 200,000 | 350,000
- (total) Added | Nothing | __$350,000__
small It is added to the opening $1,000,000.
```

</MultipleChoice>

### Example: Original Budget With a Deficit and Transfers {/* #example-original-budget-with-a-deficit-and-transfers */}

<Picture name="township-deficit-plan" />

Polar Township adopts a budget with estimated revenues of \$3,200,000, an expected transfer in from another fund of \$150,000, appropriations of \$3,500,000, and an authorized transfer out of \$100,000. Inflows of \$3,350,000 fall short of outflows of \$3,600,000 by \$250,000, so Budgetary Fund Balance is debited.

```journal
Dr. Estimated Revenues[bud] 3,200,000
Dr. Estimated Other Financing Sources[bud] 150,000
Dr. Budgetary Fund Balance[bud] 250,000
Cr. Appropriations[bud] 3,500,000
Cr. Estimated Other Financing Uses[bud] 100,000
```

<MultipleChoice id="MCQ-BAR-01224">

Grizzly County's board adopts the following general fund budget for Year 2:

| Budget item | Amount |
|---|--:|
| Estimated revenues | \$6,400,000 |
| Estimated transfer in from a special revenue fund | 300,000 |
| Appropriations | 6,250,000 |
| Estimated transfer out to the debt service fund | 500,000 |

In the entry to record the budget, should Grizzly debit or credit Budgetary Fund Balance, and by what amount, respectively?

- [o] Debit; \$50,000
  > Planned inflows of \$6,700,000 fall \$50,000 short of planned outflows of \$6,750,000, and a planned deficit is a debit to Budgetary Fund Balance.
- Debit; \$350,000
  > This leaves out the estimated transfer in. Estimated other financing sources are debited in the budget entry along with estimated revenues.
- Credit; \$150,000
  > This compares only estimated revenues with appropriations. The budget entry also records the estimated transfers in and out.
- Credit; \$450,000
  > This leaves out the estimated transfer out. Estimated other financing uses are credited in the budget entry along with appropriations.

Budgetary Fund Balance is the balancing figure: (\$6,400,000 + \$300,000) - (\$6,250,000 + \$500,000) = -\$50,000. A negative result is a planned deficit, so Budgetary Fund Balance is debited:

```journal
Dr. Estimated Revenues[bud] 6,400,000
Dr. Estimated Other Financing Sources[bud] 300,000
Dr. Budgetary Fund Balance[bud] 50,000
Cr. Appropriations[bud] 6,250,000
Cr. Estimated Other Financing Uses[bud] 500,000
```

</MultipleChoice>

---

## Budget Amendments and the Final Budget {/* #budget-amendments-and-the-final-budget */}

During the year the legislative body may amend the budget. Each amendment is recorded as its own entry for the **net change** only.

Midway through the year, Bear City's council raises estimated revenues by \$150,000 (to \$5,150,000) and appropriations by \$200,000 (to \$5,000,000). Appropriations grew \$50,000 more than revenues, so the planned surplus shrinks from \$200,000 to \$150,000 and Budgetary Fund Balance is debited \$50,000.

```journal
Dr. Estimated Revenues[bud] 150,000
Dr. Budgetary Fund Balance[bud] 50,000
Cr. Appropriations[bud] 200,000
```

The **final budget** is the original budget plus all amendments: here, estimated revenues of \$5,150,000, appropriations of \$5,000,000, and a planned surplus of \$150,000. Under GASB 103, both the original and final amounts appear in the budgetary comparison schedule, which is presented as required supplementary information, along with two variances: original to final budget, and final budget to actual (see [Budgetary Comparison Reporting](../governmental-financial-statements/budgetary-comparison-reporting.md)).

:::tip[Exam Tip]

If a question asks for the entry to "record the final budget," check whether it wants the amendment alone or a single combined entry. The combined entry for Bear City would debit Estimated Revenues \$5,150,000 and credit Appropriations \$5,000,000 and Budgetary Fund Balance \$150,000.

:::

```drawing
id: FIG-BAR-00252
# The amendment takes $50,000 off the surplus
text: Bear City's budget after its midyear amendment. The original budget planned a surplus of $200,000. Estimated revenues go up by $150,000 and appropriations by $200,000, so the final budget plans a surplus of $150,000.
bridge h=380 max=400000 $
- (start) Planned surplus | 200000
- Estimated revenues | +150000
- Appropriations | -200000
- (total) Final surplus | 150000
[phone]
table Bear City's budget | Surplus
- Original budget | $200,000
- Estimated revenues | 150,000
- Appropriations | (200,000)
- (total) Final budget | $150,000
```

<MultipleChoice id="MCQ-BAR-01225">

Polar Township's original general fund budget had estimated revenues of \$8,000,000 and appropriations of \$7,700,000. Midyear, the township board lowered estimated revenues by \$100,000 and raised appropriations by \$250,000. What entry should Polar Township record for the amendment?

- Debit Budgetary Fund Balance \$250,000; credit Appropriations \$250,000
  > This records only the higher appropriations. The lower revenue estimate must also be recorded, and it reduces the planned surplus further.
- Debit Estimated Revenues \$100,000 and Budgetary Fund Balance \$150,000; credit Appropriations \$250,000
  > This records the revenue decrease as an increase. Lowering Estimated Revenues, a debit-balance account, requires a credit.
- Debit Estimated Revenues \$7,900,000 and Budgetary Fund Balance \$50,000; credit Appropriations \$7,950,000
  > This records the whole final budget. The original budget is already in the ledger, so the amendment entry records only the changes.
- [o] Debit Budgetary Fund Balance \$350,000; credit Estimated Revenues \$100,000 and Appropriations \$250,000
  > The revenue decrease and the appropriation increase are both credits, and together they cut the planned surplus by \$350,000, a debit to Budgetary Fund Balance.

Each amendment is recorded as an entry for the net change only. Estimated Revenues normally has a debit balance, so a \$100,000 decrease is a credit; Appropriations normally has a credit balance, so a \$250,000 increase is also a credit. The planned surplus falls by \$350,000, from \$300,000 to a planned deficit of \$50,000, so Budgetary Fund Balance is debited \$350,000:

```journal
Dr. Budgetary Fund Balance[bud] 350,000
Cr. Estimated Revenues[bud] 100,000
Cr. Appropriations[bud] 250,000
```

</MultipleChoice>

### Transfers Between Appropriations {/* #transfers-between-appropriations */}

<Picture name="coin-move" />

Not every budget change adds money. Often the governing body simply moves spending authority from one appropriation to another, say from the parks department, which has finished its projects, to the police department, which faces unexpected overtime. Whether that move needs legislative action depends on the **legal level of budgetary control**. If control is at the department level, moving amounts between line items within one department is a management decision. Moving amounts between departments crosses the legal level, so it needs the same legislative approval as any other amendment.

In the ledger, a transfer between appropriations changes only the detail. Appropriations is a control account, supported by a subsidiary ledger with an account for each department, and the transfer debits one department's appropriation and credits another's. Total appropriations do not change, and neither does Budgetary Fund Balance, because the planned surplus or deficit is the same.

The Bear City council moves \$80,000 from parks to police:

```journal
Dr. Appropriations (Parks)[bud] 80,000
Cr. Appropriations (Police)[bud] 80,000
```

Both departments' final budgets reflect the transfer, so the police department's spending is measured against its higher appropriation and the parks department's against its lower one.

<MultipleChoice id="MCQ-BAR-01226">

Grizzly County's legal level of budgetary control for its general fund is the department. Midyear, the county's managers propose four changes to the budget, each of which leaves total appropriations unchanged. Which of the following changes requires approval by the county board?

- Moving \$20,000 from police supplies to police overtime
  > Both line items are in the police department. With control at the department level, management can move amounts within a department without the board.
- Moving \$20,000 from fire equipment to fire supplies
  > Both line items are in the fire department, so the department's total appropriation does not change and no board action is needed.
- [o] Moving \$20,000 from fire supplies to police overtime
  > This moves authority from the fire department to the police department. Appropriations by department are set at the legal level of control, so changing them takes the board's approval.
- Moving \$20,000 from parks salaries to parks maintenance
  > Both line items are in the parks department, so the move stays within the legal level of control.

The legal level of budgetary control is the level at which spending cannot exceed appropriations without legislative approval. Grizzly controls spending by department, so management may shift amounts among line items within a department, but moving appropriations from one department to another is an amendment that the board must approve. Either way, total appropriations and Budgetary Fund Balance do not change.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-01227">

During Year 2, the Bear City council made three changes to its general fund budget: it moved \$150,000 of appropriations from the streets department to the police department, raised the fire department's appropriation by \$60,000, and raised estimated revenues by \$40,000 for a new inspection fee. What amount should Bear City debit to Budgetary Fund Balance in recording these changes?

- [o] \$20,000
  > Total appropriations rise by \$60,000 and estimated revenues by \$40,000, so the planned surplus falls by \$20,000. The \$150,000 move changes no totals.
- \$60,000
  > This records the fire department's increase but not the higher revenue estimate, which offsets \$40,000 of it.
- \$100,000
  > This treats the revenue increase as adding to the debit. A higher revenue estimate raises the planned surplus, so it reduces the debit to Budgetary Fund Balance.
- \$170,000
  > This treats the \$150,000 moved to police as new appropriations. A transfer between departments debits one appropriation and credits another, leaving the total unchanged.

A transfer between appropriations changes only the subsidiary ledger. The other two changes are recorded for their net effect: Estimated Revenues is debited \$40,000, Appropriations is credited \$60,000, and Budgetary Fund Balance is debited the \$20,000 difference.

```journal
Dr. Appropriations (Streets)[bud] 150,000
Cr. Appropriations (Police)[bud] 150,000
```

```journal
Dr. Estimated Revenues[bud] 40,000
Dr. Budgetary Fund Balance[bud] 20,000
Cr. Appropriations (Fire)[bud] 60,000
```

</MultipleChoice>

---

## Encumbrances {/* #encumbrances */}

<Picture name="purchase-order-reserve" />

An **encumbrance** is a commitment, such as a purchase order or a signed contract, for goods or services not yet received. Recording it sets aside part of the appropriation so the same money cannot be committed twice. The available appropriation at any moment is:

$$
\text{Available Appropriation} = \text{Appropriations} - \text{Expenditures} - \text{Outstanding Encumbrances}
$$

For example, Bear City's parks department has an appropriation of \$100,000 and has spent \$30,000, so it seems to have \$70,000 left. But it has also ordered benches at an estimated \$40,000, and although no bill has come, that money is promised. Its available appropriation is \$100,000 - \$30,000 - \$40,000 = \$30,000. A \$50,000 water slide for the city pool would put the department over its limit, and the encumbrance is what lets the finance office say no before the order goes out.

```drawing
id: FIG-BAR-01526
# The order leaves only $30,000 to promise
text: The parks department's $100,000 appropriation. Before the benches are ordered, $30,000 is spent and $70,000 is available. Once they are ordered, $30,000 is spent, $40,000 is encumbered, and only $30,000 is available.
stack max=100000 Before the benches are ordered
- dark 30000 $30,000 ;; Spent
- green 70000 $70,000 ;; Available
stack max=100000 After the benches are ordered
- dark 30000 $30,000 ;; Spent
- gray 40000 $40,000 ;; Encumbered
- green 30000 $30,000 ;; Available
```

An encumbrance is **not** an expenditure and **not** a liability. Nothing has been received, so nothing is owed. It is purely a budgetary control.

The life of an encumbrance has three steps:

| Step | Debit | Credit |
|---|---|---|
| Purchase order issued (estimated amount) | Encumbrances | Budgetary Fund Balance (Reserve for Encumbrances) |
| Goods or services received: reverse the encumbrance (estimated amount) | Budgetary Fund Balance (Reserve for Encumbrances) | Encumbrances |
| Goods or services received: record the expenditure (actual amount) | Expenditures | Vouchers Payable (or Cash) |

Textbooks name the credit account differently: Budgetary Fund Balance Reserved for Encumbrances, Encumbrances Outstanding, or Reserve for Encumbrances. Whatever the name, it is a budgetary account. It is not one of the five fund balance classifications of GASB 54.

### Example: Goods Received at the Estimated Cost {/* #example-goods-received-at-the-estimated-cost */}

Bear City issues a purchase order for \$75,000 of supplies.

```journal
Dr. Encumbrances[bud] 75,000
Cr. Budgetary Fund Balance (Reserve for Encumbrances)[bud] 75,000
```

The supplies arrive with an invoice for exactly \$75,000. First reverse the encumbrance, then record the expenditure.

```journal
Dr. Budgetary Fund Balance (Reserve for Encumbrances)[bud] 75,000
Cr. Encumbrances[bud] 75,000
```

```journal
Dr. Expenditures[xp] 75,000
Cr. Vouchers Payable[l] 75,000
```

### Example: Goods Received at a Different Cost {/* #example-goods-received-at-a-different-cost */}

Bear City ordered office furniture estimated at \$40,000. The invoice is \$42,500. The encumbrance is reversed at the **estimated** amount, because that is the amount it was recorded at. The expenditure is recorded at the **actual** amount.

```journal
Dr. Budgetary Fund Balance (Reserve for Encumbrances)[bud] 40,000
Cr. Encumbrances[bud] 40,000
```

```journal
Dr. Expenditures[xp] 42,500
Cr. Vouchers Payable[l] 42,500
```

No other entry is needed for the \$2,500 difference. It simply uses \$2,500 more of the available appropriation than was set aside.

```drawing
id: FIG-BAR-00253
# The order set aside $40,000, and the bill was $42,500
text: Bear City's order for office furniture. The purchase order's estimate, $40,000, is what the city encumbers and what it reverses when the furniture arrives. The invoice, $42,500, is the expenditure.
[left 48]
doc Purchase order ;; Office furniture
- Estimated cost | $40,000
- (hl) Encumbrance | $40,000
[right]
doc Invoice ;; The same furniture
- Amount due | $42,500
- (hl) Expenditure | $42,500
```

<MultipleChoice id="MCQ-BAR-01228">

Bear City's legal level of budgetary control is the department. For Year 2, the public works department's original appropriation was \$2,400,000, and the council later amended it to \$2,500,000. During the year, the department:

| Activity | Amount |
|---|--:|
| Issued purchase orders, at estimated cost | \$900,000 |
| Received goods on purchase orders estimated at \$700,000; the invoices totaled | 690,000 |
| Incurred salaries and other costs that were not encumbered | 1,300,000 |

The remaining purchase orders were still open at year-end. What amount of the public works department's appropriation remained available at the end of Year 2?

- \$210,000
  > This starts from the original appropriation of \$2,400,000. The available appropriation is measured against the final budget, which includes the \$100,000 amendment.
- \$300,000
  > This subtracts the \$700,000 estimate for the goods received. Once the goods arrive, the encumbrance is reversed and the expenditure is recorded at the actual invoice amount, \$690,000.
- [o] \$310,000
  > \$2,500,000 - expenditures of \$1,990,000 (\$690,000 + \$1,300,000) - outstanding encumbrances of \$200,000 (\$900,000 - \$700,000).
- \$510,000
  > This ignores the \$200,000 of purchase orders still open. Outstanding encumbrances reduce the available appropriation even though they are not expenditures.

Available appropriation = appropriations - expenditures - outstanding encumbrances. The final appropriation is \$2,500,000. Expenditures are the actual invoices of \$690,000 plus \$1,300,000 of costs that were not encumbered, or \$1,990,000. Outstanding encumbrances are the orders not yet filled, at their estimated cost: \$900,000 - \$700,000 = \$200,000. So \$2,500,000 - \$1,990,000 - \$200,000 = \$310,000 remains available.

```drawing
id: FIG-BAR-01112
# Open orders take up the appropriation too
text: A bar. The final appropriation: $2,500,000: $1,300,000 (salaries and other), $690,000 (goods received), $310,000 (available) and $200,000 (on order).
stack max=2500000 The final appropriation: $2,500,000
- gray 1300000 $1,300,000 ;; Salaries and other
- gray 690000 $690,000 ;; Goods received
- green 310000 $310,000 ;; Available
- dark 200000 $200,000 ;; On order
```

</MultipleChoice>

### Partial Deliveries and Canceled Orders {/* #partial-deliveries-and-canceled-orders */}

<Picture name="partial-delivery" />

Purchase orders do not always arrive in one piece. When only part of an order is received, the government reverses the encumbrance for the **estimated cost of the part received** and leaves the rest open. The expenditure, as always, is the actual invoice for what arrived. When an order is **canceled**, the government reverses the remaining encumbrance, and that part of the appropriation becomes available again. No expenditure is recorded for goods that never arrive.

Bear City orders 50 radios at an estimated \$800 each, encumbering \$40,000. Thirty arrive with an invoice of \$24,600.

```journal
Dr. Budgetary Fund Balance (Reserve for Encumbrances)[bud] 24,000
Cr. Encumbrances[bud] 24,000
```

```journal
Dr. Expenditures[xp] 24,600
Cr. Vouchers Payable[l] 24,600
```

The reversal is 30 × \$800 = \$24,000, the estimate for the radios received, not the invoice amount. The remaining \$16,000 stays encumbered for the 20 radios still on order. If the city later cancels those 20, it reverses the rest:

```journal
Dr. Budgetary Fund Balance (Reserve for Encumbrances)[bud] 16,000
Cr. Encumbrances[bud] 16,000
```

In the end the order has used \$24,600 of the appropriation, the actual cost of what arrived, and the other \$15,400 of the \$40,000 first set aside is free to spend.

```drawing
id: FIG-BAR-00254
# The canceled radios free $15,400
text: A $40,000 order for 50 radios in three steps. When the order is placed, all $40,000 is encumbered. When 30 radios arrive with an invoice for $24,600, that amount is spent and $16,000 stays encumbered for the other 20. When the city cancels the 20, nothing is encumbered, and $15,400 of the $40,000 is free again.
stack max=40600 50 radios are ordered
- gray 40000 $40,000 ;; Encumbered
stack max=40600 30 radios arrive
- dark 24600 $24,600 ;; Spent
- gray 16000 $16,000 ;; Encumbered
stack max=40600 The other 20 are canceled
- dark 24600 $24,600 ;; Spent
- green 15400 $15,400 ;; Free again
```

<MultipleChoice id="MCQ-BAR-01229">

Grizzly County's general fund issued a purchase order for 200 laptops at an estimated \$1,100 each. During Year 2, 120 laptops arrived with invoices totaling \$129,600, and the other 80 were still on order at December 31, Year 2. What amount should the county report as outstanding encumbrances for this order at December 31, Year 2?

- \$86,400
  > This prices the 80 laptops still on order at the actual cost of the first shipment (\$1,080 each). The open part of an order stays encumbered at its original estimate.
- [o] \$88,000
  > The 80 laptops still on order at the estimated \$1,100 each. The encumbrance for the 120 received was reversed at their estimated cost of \$132,000.
- \$90,400
  > This reverses the encumbrance at the invoice amount of \$129,600. The encumbrance is reversed at the estimated cost of the items received, \$132,000.
- \$220,000
  > This keeps the whole order encumbered until it is complete. The encumbrance for each part of an order is reversed when that part arrives.

The order was encumbered at 200 × \$1,100 = \$220,000. When 120 laptops arrived, the county reversed the encumbrance for their estimated cost, 120 × \$1,100 = \$132,000, and recorded expenditures at the \$129,600 invoiced. The remaining encumbrance is \$220,000 - \$132,000 = \$88,000, the estimate for the 80 laptops still on order.

```drawing
id: FIG-BAR-01113
# The estimate goes on the order, and comes off the same way
text: Bars to compare. Encumbered: 200 laptops at $1,100 each: $132,000 (120 arrived: reversed) and $88,000 (80 still on order). Spent: $129,600 (the invoices for the 120).
stack max=220000 Encumbered: 200 laptops at $1,100 each
- gray 132000 $132,000 ;; 120 arrived: reversed
- green 88000 $88,000 ;; 80 still on order
stack max=220000 Spent
- dark 129600 $129,600 ;; The invoices for the 120
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-01230">

Bear City's parks department had a final appropriation of \$600,000 for Year 2. During the year it spent \$380,000 on items that were not encumbered. It also issued a \$90,000 purchase order for playground equipment. Equipment estimated at \$50,000 arrived with an invoice of \$52,000, and the city then canceled the rest of the order. What amount of the parks department's appropriation remained available at the end of Year 2?

- \$128,000
  > This leaves the canceled \$40,000 encumbered. Canceling an order reverses its remaining encumbrance, which frees that part of the appropriation.
- \$130,000
  > This subtracts the whole \$90,000 purchase order as if it had all been spent. Only the \$52,000 invoice became an expenditure; the rest of the order was canceled.
- [o] \$168,000
  > \$600,000 less expenditures of \$432,000 (\$380,000 + \$52,000), with no encumbrance left outstanding.
- \$170,000
  > This records the equipment at its \$50,000 estimate. The expenditure is the \$52,000 invoice, so the overrun uses \$2,000 more of the appropriation.

Available appropriation = appropriations - expenditures - outstanding encumbrances. Expenditures are \$380,000 + \$52,000 = \$432,000. The encumbrance was reversed for \$50,000 when the equipment arrived and for the remaining \$40,000 when the order was canceled, so none is outstanding. \$600,000 - \$432,000 - \$0 = \$168,000.

</MultipleChoice>

### Encumbrances on Construction Contracts {/* #encumbrances-on-construction-contracts */}

<Picture name="fire-station" />

Large projects, such as a fire station built through a capital projects fund, are encumbered when the construction contract is signed, for the full contract price. As the contractor finishes work, it sends **progress billings**. Each billing is an expenditure, because the work has been done and the government owes for it, so the government reverses the encumbrance for the amount billed and records the expenditure.

Construction contracts usually let the government hold back part of each payment, often 5 or 10 percent, until the project is finished and accepted. This **retainage** (or retained percentage) protects the government if the contractor fails to finish the job or fix defects. Retainage does not reduce the expenditure. The government still owes the full billing and simply pays part of it later, so the amount withheld stays a liability, Contracts Payable (Retained Percentage), until the project is accepted.

Bear City signs a \$2,000,000 contract for a fire station and encumbers it in full. The first progress billing is \$500,000, and the city pays it less 10% retainage.

```journal
Dr. Budgetary Fund Balance (Reserve for Encumbrances)[bud] 500,000
Cr. Encumbrances[bud] 500,000
```

```journal
Dr. Expenditures (Capital Outlay)[xp] 500,000
Cr. Contracts Payable[l] 500,000
```

```journal
Dr. Contracts Payable[l] 500,000
Cr. Cash[a] 450,000
Cr. Contracts Payable (Retained Percentage)[l] 50,000
```

After the billing, \$1,500,000 remains encumbered, the city has \$500,000 of expenditures, and it owes the contractor \$50,000 of retainage.

<MultipleChoice id="MCQ-BAR-01231">

In Year 2, Grizzly County signed a \$4,500,000 contract to build a library, accounted for in a capital projects fund, and encumbered the full amount. By December 31, Year 2, the contractor had billed \$1,800,000, which the county paid less 5% retainage, due when the library is accepted. What amounts should the fund report as Year 2 expenditures and as outstanding encumbrances at December 31, Year 2, respectively?

- \$1,710,000; \$2,700,000
  > This reports expenditures net of the retainage. The county owes the full \$1,800,000 for the work done; the \$90,000 withheld is a liability, not a reduction of the expenditure.
- \$1,710,000; \$2,790,000
  > This bases both amounts on the cash paid. The encumbrance is reversed, and the expenditure recorded, for the full amount billed, including the retainage.
- [o] \$1,800,000; \$2,700,000
  > The progress billings of \$1,800,000 are expenditures, and the encumbrance is reversed by the same amount, leaving \$2,700,000 for work not yet billed.
- \$1,800,000; \$4,500,000
  > This leaves the whole contract encumbered. Each progress billing reverses the encumbrance for the amount billed.

When the contractor bills for completed work, the county reverses \$1,800,000 of the encumbrance and records \$1,800,000 of capital outlay expenditures and a contract payable. It paid \$1,710,000 and holds the \$90,000 of retainage (5% of \$1,800,000) as Contracts Payable (Retained Percentage), a liability until the library is accepted. Outstanding encumbrances are \$4,500,000 - \$1,800,000 = \$2,700,000.

</MultipleChoice>

---

## Year-End {/* #year-end */}

### Closing the Budgetary Accounts {/* #closing-the-budgetary-accounts */}

At year-end the budgetary accounts are closed by reversing the original budget and all amendments. For Bear City after its amendment:

```journal
Dr. Appropriations[bud] 5,000,000
Dr. Budgetary Fund Balance[bud] 150,000
Cr. Estimated Revenues[bud] 5,150,000
```

Actual revenues and expenditures are closed separately to fund balance, as in any fund.

<MultipleChoice id="MCQ-BAR-01232">

Grizzly County's general fund budget for Year 2 had estimated revenues of \$7,800,000 and original appropriations of \$7,200,000. Midyear, the board raised appropriations by \$300,000. Actual expenditures for Year 2 were \$7,350,000, and \$60,000 of purchase orders were open at year-end. In the entry to close the budgetary accounts at year-end, what amount should the county debit to Appropriations?

- \$7,200,000
  > This reverses only the original budget. The closing entry reverses the original budget and every amendment, so it uses final appropriations.
- \$7,350,000
  > This is actual expenditures, which are closed separately to fund balance. The budgetary closing entry reverses the budget amounts.
- \$7,410,000
  > This closes only the appropriations used by expenditures and open purchase orders. The closing entry reverses the whole final appropriation, used or not.
- [o] \$7,500,000
  > Final appropriations: the original \$7,200,000 plus the \$300,000 amendment.

At year-end the budgetary accounts are closed by reversing the original budget and all amendments. Final appropriations are \$7,200,000 + \$300,000 = \$7,500,000, so the entry debits Appropriations \$7,500,000 and Budgetary Fund Balance \$300,000 (the planned surplus) and credits Estimated Revenues \$7,800,000. Actual expenditures are closed separately to fund balance, and the open purchase orders are handled through the encumbrance accounts.

</MultipleChoice>

### Outstanding Encumbrances {/* #outstanding-encumbrances */}

<Picture name="lapsing-budget" />

Some purchase orders are still open at year-end. What happens to them depends on whether the government's appropriations **lapse** at year-end.

**If appropriations lapse** (the more common case), the unused authority expires. If the government intends to honor the open orders, it closes the encumbrances and re-establishes them next year against the new year's appropriations. Meanwhile the committed amount is shown within fund balance.

**If appropriations do not lapse**, the authority carries into the next year, and the encumbrance can stay open until the goods arrive.

Either way, the GAAP reporting is the same: an outstanding encumbrance is **never** an expenditure or a liability in the GAAP statements. GASB 54 does not allow a separate "encumbrances" category of fund balance. Instead, encumbered amounts are reported within whichever classification already applies to the resources that will pay for them: **restricted**, **committed**, or **assigned**. For ordinary General Fund resources, that is usually **assigned**, because the purchase order reflects an intended use approved by management, not a formal commitment by the governing body. Significant encumbrances are also disclosed in the notes.

:::warning[Common Pitfall]

Outstanding encumbrances do not appear as expenditures in the GAAP-basis statement of revenues, expenditures, and changes in fund balances. They can, however, appear as expenditures in the budgetary comparison schedule if the government's budgetary basis treats them that way. That is one reason the schedule needs a reconciliation to GAAP.

:::

<MultipleChoice id="MCQ-BAR-01233">

At December 31, Year 2, Bear City's general fund has the following purchase orders and contracts open. Appropriations lapse at year-end, and the city intends to honor all of them in Year 3.

| Open commitment | Amount |
|---|--:|
| Office equipment ordered by the purchasing department, payable from general fund resources with no other constraint | \$60,000 |
| Park renovation contract, payable from resources the city council committed to the project by ordinance | 30,000 |
| Police radios, payable from an unspent state grant restricted to public safety | 40,000 |

What amount should Bear City report as assigned fund balance for these encumbrances in its December 31, Year 2, general fund balance sheet?

- \$0
  > Encumbrances are budgetary, but GASB 54 does not let encumbered amounts stay in unassigned fund balance. Ordinary resources set aside for an open purchase order are reported as assigned.
- [o] \$60,000
  > Only the office equipment order is payable from resources that are not already restricted or committed, so only it is reported as assigned.
- \$90,000
  > This includes the park contract. Those resources were committed by ordinance, so the encumbered amount stays within committed fund balance.
- \$130,000
  > This includes all three. An encumbered amount is reported within the classification that already applies to its resources: restricted for the grant, committed for the park, and assigned only for the office equipment.

GASB 54 has no separate category for encumbrances. An encumbered amount is reported within the classification that already applies to the resources that will pay it: the \$40,000 payable from the restricted grant stays restricted, and the \$30,000 payable from resources the council committed by ordinance stays committed. Encumbered amounts whose resources are not already restricted or committed may not be reported as unassigned, so the \$60,000 office equipment order is reported as assigned. Significant encumbrances are also disclosed in the notes.

```drawing
id: FIG-BAR-01114
# Each order follows the money that will pay for it
text: Questions in order. Is the money restricted by a grant? If yes: Radios: restricted, $40,000. Did the council commit it by ordinance? If yes: Park: committed, $30,000. At the end: Office equipment: assigned, $60,000.
fork
- Is the money restricted by a grant? | Yes > Radios: restricted, $40,000
- Did the council commit it by ordinance? | Yes > Park: committed, $30,000
- (end) Office equipment: assigned, $60,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-01234">

Bear City's general fund budget treats encumbrances outstanding at year-end as expenditures. For Year 2, the general fund's GAAP-basis expenditures were \$6,300,000, and purchase orders of \$200,000 were outstanding at December 31, Year 2. No encumbrances were outstanding at the beginning of the year. What amounts should Bear City report as actual expenditures in its budgetary comparison schedule and in its statement of revenues, expenditures, and changes in fund balances, respectively?

- \$6,300,000; \$6,300,000
  > This ignores the budgetary basis. Because Bear City's budget treats outstanding encumbrances as expenditures, the budgetary comparison schedule includes them so that actual amounts are measured the same way as the budget.
- \$6,300,000; \$6,500,000
  > This reverses the two bases. The outstanding orders count as expenditures only on the budgetary basis; in the GAAP statement they are never expenditures.
- [o] \$6,500,000; \$6,300,000
  > The budgetary comparison schedule adds the \$200,000 of outstanding encumbrances to GAAP expenditures, while the GAAP-basis statement reports only the \$6,300,000.
- \$6,500,000; \$6,500,000
  > This treats the outstanding encumbrances as GAAP expenditures. An open purchase order is not an expenditure or a liability in the GAAP statements.

An outstanding encumbrance is never an expenditure in the GAAP-basis statement of revenues, expenditures, and changes in fund balances, so that statement reports \$6,300,000. The budgetary comparison schedule reports actual amounts on the budgetary basis, and Bear City's budget counts open orders as expenditures, so the schedule shows \$6,300,000 + \$200,000 = \$6,500,000. The \$200,000 difference is one of the items in the reconciliation of budgetary amounts to GAAP.

</MultipleChoice>

### Closing the Actual Accounts {/* #closing-the-actual-accounts */}

<Picture name="books-close" />

The budgetary closing entry removes the plan. A separate entry closes what actually happened. Revenues, expenditures, and other financing sources and uses are temporary accounts, closed to fund balance at year-end, so fund balance changes by the actual excess of inflows over outflows. In this chapter's entries, that excess is closed to unassigned fund balance, and the entry that reports open purchase orders within assigned fund balance then moves the encumbered amount out of unassigned. That second entry only moves amounts between classifications, so it leaves total fund balance unchanged.

For Year 2, Bear City's general fund had revenues of \$5,300,000 and expenditures of \$4,900,000, and it received a \$100,000 transfer in from a special revenue fund.

```journal
Dec 31
Dr. Revenues[r] 5,300,000
Dr. Other Financing Sources (Transfer In)[ofs] 100,000
Cr. Expenditures[xp] 4,900,000
Cr. Fund Balance (Unassigned)[e] 500,000
```

If \$30,000 of purchase orders payable from ordinary general fund resources are open at year-end, the city then moves \$30,000 from unassigned to assigned fund balance, as in Step 5 of the worked example below. Total fund balance rises by \$500,000: \$470,000 in unassigned and \$30,000 in assigned. The budgetary accounts play no part, because their closing entry only reverses the budget.

<MultipleChoice id="MCQ-BAR-01235">

For Year 2, Grizzly County's general fund reports revenues of \$8,200,000, expenditures of \$7,900,000, and a transfer out of \$250,000. Before closing, Budgetary Fund Balance has a credit balance of \$120,000, the planned surplus. At year-end, purchase orders of \$40,000, payable from unconstrained resources, are open, and the county intends to honor them in Year 3. By what amount does unassigned fund balance increase as a result of the year-end entries?

- [o] \$10,000
  > Actual inflows exceed actual outflows by \$50,000, which is closed to unassigned fund balance, and the \$40,000 of open orders is then moved from unassigned to assigned.
- \$50,000
  > This is the increase in total fund balance. The open purchase orders are reported within assigned fund balance, so \$40,000 moves out of unassigned.
- \$130,000
  > This also adds the \$120,000 planned surplus. Budgetary Fund Balance is closed by reversing the budget and never reaches the fund balance reported in the statements.
- \$260,000
  > This leaves out the transfer out. Other financing uses are closed to fund balance along with revenues and expenditures.

Actual revenues, expenditures, and other financing sources and uses are closed to fund balance: \$8,200,000 - \$7,900,000 - \$250,000 = \$50,000. The \$40,000 of open purchase orders is then moved from unassigned to assigned fund balance, so unassigned fund balance rises by \$10,000 and assigned by \$40,000. The budgetary accounts, including the \$120,000 in Budgetary Fund Balance, are closed by reversing the budget and have no effect on fund balance.

</MultipleChoice>

---

## Complete Worked Example {/* #complete-worked-example */}

**Grizzly County General Fund, fiscal year 20X5.** Appropriations lapse at year-end, and the county intends to honor open purchase orders.

**Step 1: Record the original budget.** Estimated revenues are \$10,000,000 and appropriations are \$9,600,000.

```journal
Dr. Estimated Revenues[bud] 10,000,000
Cr. Appropriations[bud] 9,600,000
Cr. Budgetary Fund Balance[bud] 400,000
```

**Step 2: Record an amendment.** Midyear, the county increases appropriations by \$250,000 with no change in estimated revenues. The final budget is estimated revenues of \$10,000,000, appropriations of \$9,850,000, and a planned surplus of \$150,000.

```journal
Dr. Budgetary Fund Balance[bud] 250,000
Cr. Appropriations[bud] 250,000
```

**Step 3: Issue a purchase order.** The county orders a vehicle fleet estimated at \$320,000.

```journal
Dr. Encumbrances[bud] 320,000
Cr. Budgetary Fund Balance (Reserve for Encumbrances)[bud] 320,000
```

**Step 4: Receive the vehicles.** The invoice is \$318,500. Reverse the encumbrance at \$320,000 and record the expenditure at \$318,500.

```journal
Dr. Budgetary Fund Balance (Reserve for Encumbrances)[bud] 320,000
Cr. Encumbrances[bud] 320,000
```

```journal
Dr. Expenditures[xp] 318,500
Cr. Vouchers Payable[l] 318,500
```

**Step 5: Deal with the open order at year-end.** A \$45,000 order for computer equipment has not been filled. Close the encumbrance, then show the amount as assigned fund balance.

```journal
Dr. Budgetary Fund Balance (Reserve for Encumbrances)[bud] 45,000
Cr. Encumbrances[bud] 45,000
```

```journal
Dr. Fund Balance (Unassigned)[e] 45,000
Cr. Fund Balance (Assigned)[e] 45,000
```

**Step 6: Close the budgetary accounts.**

```journal
Dr. Appropriations[bud] 9,850,000
Dr. Budgetary Fund Balance[bud] 150,000
Cr. Estimated Revenues[bud] 10,000,000
```

**Step 7: Next year, re-establish the encumbrance.** When the new budget includes appropriations for the open order, the county records the encumbrance again and reverses the \$45,000 assignment of fund balance back to unassigned.

```journal
Dr. Encumbrances[bud] 45,000
Cr. Budgetary Fund Balance (Reserve for Encumbrances)[bud] 45,000
```

```journal
Dr. Fund Balance (Assigned)[e] 45,000
Cr. Fund Balance (Unassigned)[e] 45,000
```

```drawing
id: FIG-BAR-00255
# An open order of $45,000 crosses the year-end
text: Grizzly County's $45,000 order for computer equipment, still unfilled when fiscal year 20X5 ends. During 20X5 it is encumbered. At year-end the encumbrance is closed and $45,000 of fund balance is assigned instead. When the 20X6 budget includes the order, it is encumbered again and the assignment is reversed.
timeline 0..6 pad=0
- year gray 0..3 20X5
- year gray 3..6 20X6
- 1 w=380 Order placed ;; Encumbered
- 2.95 w=380 Year-end ;; __Assigned__ fund balance
- 5 w=380 New budget ;; Encumbered again
```

<MultipleChoice id="MCQ-BAR-01236">

At December 31, Year 2, Grizzly County's general fund has an open purchase order for computer equipment estimated at \$52,000. Appropriations lapse at year-end, and the county intends to honor the order, so it re-establishes the encumbrance against its Year 3 appropriations. The equipment arrives in February, Year 3, with an invoice of \$53,500. What amounts should the county report as GAAP-basis expenditures for the equipment for Year 2 and Year 3, respectively?

- \$0; \$52,000
  > This records the Year 3 expenditure at the estimate. The encumbrance is reversed at its estimated amount, but the expenditure is recorded at the actual invoice.
- [o] \$0; \$53,500
  > An open purchase order is never a GAAP expenditure, so Year 2 has none. The expenditure is recorded in Year 3, when the equipment arrives, at the invoice amount.
- \$52,000; \$1,500
  > This treats the open order as a Year 2 expenditure and records only the price difference in Year 3. In the GAAP statements, an encumbrance is never an expenditure.
- \$52,000; \$53,500
  > This counts the equipment twice: once as a Year 2 expenditure while the order was open, and again when it arrived. Only the Year 3 receipt is an expenditure.

Because appropriations lapse, the county closes the encumbrance at the end of Year 2 and reports the \$52,000 within fund balance (assigned, for ordinary general fund resources), not as an expenditure. In Year 3 it re-establishes the encumbrance against the new appropriations. When the equipment arrives, it reverses the encumbrance at the \$52,000 estimate and records the expenditure at the \$53,500 invoice amount, all in Year 3.

</MultipleChoice>

---

## Summary {/* #summary */}

| Event | Debit | Credit |
|---|---|---|
| Adopt budget with a surplus | Estimated Revenues (and Estimated OFS) | Appropriations (and Estimated OFU); Budgetary Fund Balance |
| Adopt budget with a deficit | Estimated Revenues (and Estimated OFS); Budgetary Fund Balance | Appropriations (and Estimated OFU) |
| Amend budget to raise appropriations only | Budgetary Fund Balance | Appropriations |
| Issue purchase order | Encumbrances | Reserve for Encumbrances |
| Receive goods: reverse encumbrance (estimate) | Reserve for Encumbrances | Encumbrances |
| Receive goods: record expenditure (actual) | Expenditures | Vouchers Payable |
| Close open encumbrance at year-end | Reserve for Encumbrances | Encumbrances |
| Show open encumbrance in fund balance | Fund Balance (Unassigned) | Fund Balance (Assigned) |
| Close budgetary accounts | Appropriations; Budgetary Fund Balance (if a surplus) | Estimated Revenues; Budgetary Fund Balance (if a deficit) |

When you work a budget or encumbrance problem, ask three questions. Is this a budgetary entry or an actual one? Is the amount the estimate (encumbrances) or the actual cost (expenditures)? And do appropriations lapse, which decides the year-end treatment?

---

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-BAR-01237">

Bear City prepares several budgets each year. Which of the following does the city record in its general fund ledger through budgetary integration?

- [o] The annual operating budget adopted by the council
  > The legally adopted annual operating budget is recorded in the ledger, through Estimated Revenues, Appropriations, and the other budgetary accounts, because its appropriations are the legal limit on spending.
- The budget requests submitted by each department
  > Department requests are proposals. Only the budget the council adopts becomes law, so only it is recorded.
- The five-year capital improvement plan for the city
  > A multiyear plan for long-term projects is not the general fund's legal authority to spend. Long-term projects are controlled through a capital budget, often one for the life of each project in a capital projects fund.
- The flexible budget prepared for the water utility
  > The water utility is an enterprise fund, not part of the general fund, and proprietary funds generally do not record their budgets, because their revenues rather than appropriations control their spending.

Budgetary integration builds the legally adopted annual operating budget, usually for the general fund and special revenue funds, into the accounting records. Its appropriations are the legal ceiling on spending, so the city records them along with estimated revenues and any estimated other financing sources and uses. Department requests and multiyear plans are not legal authority to spend, and the water utility's flexible budget is a management tool for a proprietary fund.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-01238">

Polar Township recorded an original general fund budget for Year 2 with estimated revenues of \$9,000,000, appropriations of \$8,600,000, and an estimated transfer out to the debt service fund of \$200,000. Midyear, the township board amended the budget to raise estimated revenues by \$300,000 and appropriations by \$450,000, and to add an estimated transfer in of \$100,000 from a special revenue fund. After the amendment is recorded, what is the balance in Budgetary Fund Balance?

- \$50,000
  > This leaves out the transfer in added by the amendment. Estimated other financing sources are planned inflows, so the \$100,000 offsets part of the higher appropriations.
- [o] \$150,000
  > The original planned surplus of \$200,000 falls by \$50,000, because the amendment adds \$400,000 of planned inflows and \$450,000 of appropriations.
- \$200,000
  > This is the original planned surplus. The amendment is also recorded in the ledger, so the balance reflects the final budget.
- \$350,000
  > This leaves out the original transfer out. Estimated other financing uses are planned outflows, so they reduce the planned surplus along with appropriations.

The original budget entry credits Budgetary Fund Balance for the planned surplus: \$9,000,000 - (\$8,600,000 + \$200,000) = \$200,000. The amendment is recorded for its net change. Planned inflows rise by \$300,000 + \$100,000 = \$400,000 and appropriations by \$450,000, so Budgetary Fund Balance is debited \$50,000:

```journal
Dr. Estimated Revenues[bud] 300,000
Dr. Estimated Other Financing Sources[bud] 100,000
Dr. Budgetary Fund Balance[bud] 50,000
Cr. Appropriations[bud] 450,000
```

The balance is a credit of \$200,000 - \$50,000 = \$150,000, the final planned surplus: (\$9,300,000 + \$100,000) - (\$9,050,000 + \$200,000) = \$150,000.

```drawing
id: FIG-BAR-01115
# The final budget is the original plus the changes
text: A table. Estimated revenues, Original: $9,000,000; Change: $300,000; Final: $9,300,000. Transfer in, Original: 0; Change: 100,000; Final: 100,000. Appropriations, Original: (8,600,000); Change: (450,000); Final: (9,050,000). Transfer out, Original: (200,000); Change: 0; Final: (200,000). Budgetary Fund Balance, Original: $200,000; Change: ($50,000); Final: $150,000.
table Budget | Original | Change | Final
- Estimated revenues | $9,000,000 | $300,000 | $9,300,000
- Transfer in | 0 | 100,000 | 100,000
- Appropriations | (8,600,000) | (450,000) | (9,050,000)
- Transfer out | (200,000) | 0 | (200,000)
- (total) Budgetary Fund Balance | $200,000 | ($50,000) | __$150,000__
[phone]
table In thousands | First | Final
- Estimated revenues | $9,000 | $9,300
- Transfer in | 0 | 100
- Appropriations | (8,600) | (9,050)
- Transfer out | (200) | (200)
- (total) Surplus | $200 | __$150__
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-01239">

At December 31, Year 2, Bear City's general fund has the following items, all payable from general fund resources with no other constraints. Appropriations lapse at year-end, and the city intends to honor its open orders and contracts in Year 3.

| Item | Amount |
|---|--:|
| Supplies received on purchase orders, invoices not yet paid | \$100,000 |
| Purchase orders for office equipment, not yet filled | 60,000 |
| Signed contract for building repairs, no work yet performed | 120,000 |

What amounts should Bear City report for these items as liabilities and as assigned fund balance, respectively, in its December 31, Year 2, general fund balance sheet?

- \$0; \$280,000
  > This keeps the supplies encumbered until the invoices are paid. When goods arrive, the encumbrance is reversed and the expenditure and liability are recorded, whether or not the invoice has been paid.
- [o] \$100,000; \$180,000
  > The supplies have been received, so their invoices are owed. The open purchase orders and the unstarted contract are encumbrances, reported within assigned fund balance.
- \$220,000; \$60,000
  > This treats the signed contract as a liability. A contract is an encumbrance like a purchase order: until work is performed, nothing is owed.
- \$280,000; \$0
  > This treats every open commitment as a liability. An encumbrance is not a liability, because nothing has been received.

A liability arises when goods or services are received, not when they are ordered or when they are paid for. The \$100,000 of supplies has arrived, so the city has reversed the encumbrance and recorded expenditures and vouchers payable of \$100,000. The \$60,000 of purchase orders and the \$120,000 contract are encumbrances, which are never liabilities. Because appropriations lapse, the city closes them at year-end and reports \$60,000 + \$120,000 = \$180,000 within fund balance, and because the resources have no other constraint, the classification is assigned.

```drawing
id: FIG-BAR-01116
# An order becomes a liability on the day it arrives
text: The life of an order on a line. Once ordered, it is an encumbrance, as the $60,000 of equipment and the $120,000 of repairs still are. Once it arrives, it is an expenditure and a liability, as the $100,000 of supplies is. Payment ends the liability.
timeline 0..6
- 0 Ordered
- 3 __It arrives__
- 6 Paid
- span gray 0..3 Encumbrance: $180,000
- span green 3..6 Liability: $100,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-01240">

Polar Township's final general fund budget for Year 2 included estimated revenues of \$5,600,000, an estimated transfer in of \$200,000, appropriations of \$5,700,000, and an estimated transfer out of \$300,000. Actual revenues for Year 2 were \$5,750,000. In the entry to close the budgetary accounts at December 31, Year 2, should Polar Township debit or credit Budgetary Fund Balance, and by what amount, respectively?

- Debit; \$100,000
  > This leaves out the estimated transfer out, which turns the planned deficit into a \$100,000 planned surplus. Estimated other financing uses are planned outflows, just like appropriations.
- Debit; \$200,000
  > This repeats the direction of the budget entry. A planned deficit is debited when the budget is recorded, so the closing entry, which reverses the budget, credits it.
- Credit; \$100,000
  > This compares only estimated revenues with appropriations. The estimated transfers in and out are budgetary accounts too, and they are reversed in the closing entry.
- [o] Credit; \$200,000
  > Planned outflows of \$6,000,000 exceed planned inflows of \$5,800,000, so Budgetary Fund Balance carries a \$200,000 debit balance, and the closing entry reverses it with a credit.

The final budget planned inflows of \$5,600,000 + \$200,000 = \$5,800,000 and outflows of \$5,700,000 + \$300,000 = \$6,000,000, a planned deficit of \$200,000, which left Budgetary Fund Balance with a debit balance. The closing entry reverses the final budget, so it credits Budgetary Fund Balance \$200,000. Actual revenues are closed in a separate entry.

```journal
Dec 31
Dr. Appropriations[bud] 5,700,000
Dr. Estimated Other Financing Uses[bud] 300,000
Cr. Estimated Revenues[bud] 5,600,000
Cr. Estimated Other Financing Sources[bud] 200,000
Cr. Budgetary Fund Balance[bud] 200,000
```

```drawing
id: FIG-BAR-01117
# Closing takes the planned deficit back out
text: A T account of Budgetary Fund Balance: debit side, Budget entry: planned deficit, $200,000; credit side, Closing entry, $200,000; debit side, After closing, $0.
tacct Budgetary Fund Balance
- left Budget entry: planned deficit | 200,000
- right Closing entry | __200,000__
- left (total) After closing | 0
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-01241">

At December 31, Year 2, Bear City had an open \$70,000 purchase order for a street sweeper. Appropriations lapsed, and the city re-established the encumbrance against its public works department's Year 3 appropriation of \$3,000,000. In Year 3, the sweeper arrived with a \$72,000 invoice, the department's other expenditures were \$2,600,000, and \$50,000 of Year 3 purchase orders were still open at year-end. What amount of the department's Year 3 appropriation remained available at year-end?

- [o] \$278,000
  > \$3,000,000 less expenditures of \$2,672,000 (\$72,000 + \$2,600,000) and outstanding encumbrances of \$50,000.
- \$280,000
  > This charges the sweeper at its \$70,000 estimate. The expenditure is the \$72,000 invoice, so the sweeper uses \$2,000 more of the appropriation than was set aside.
- \$328,000
  > This leaves out the \$50,000 of Year 3 purchase orders still open. Open orders tie up part of the appropriation even though they are not yet expenditures.
- \$350,000
  > This charges the sweeper to Year 2. Because appropriations lapsed, the order was re-established against the Year 3 appropriation, and the sweeper's cost uses that appropriation.

Because Year 2 appropriations lapsed, the open order was closed at the end of Year 2 and re-established against the Year 3 appropriation. When the sweeper arrived, the city reversed the \$70,000 encumbrance and recorded a \$72,000 expenditure. Available appropriation = \$3,000,000 - (\$72,000 + \$2,600,000) - \$50,000 = \$278,000.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-01242">

Which of the following events, all recorded in Bear City's general fund during Year 2, reduces the total fund balance reported in the general fund's balance sheet?

- Issuing a purchase order for office furniture
  > A purchase order is an encumbrance, recorded only in budgetary accounts. Even if it is still open at year-end, it moves an amount within fund balance to assigned without changing the total.
- Recording an amendment that raises appropriations
  > An amendment changes only budgetary accounts, Appropriations and Budgetary Fund Balance. Authority to spend is not spending.
- Closing the budgetary accounts at year-end
  > The closing entry reverses the budget and touches only budgetary accounts, so it has no effect on the fund balance reported in the statements.
- [o] Receiving encumbered consulting services
  > When the services are received, the encumbrance is reversed and an expenditure is recorded, and the expenditure is closed to fund balance at year-end.

Budgetary accounts (Estimated Revenues, Appropriations, Encumbrances, and Budgetary Fund Balance, including its reserve for encumbrances) record plans and commitments, and they are reversed or closed without reaching the fund balance reported in the statements. Only actual revenues, expenditures, and other financing sources and uses change total fund balance. Receiving the services creates an expenditure, which reduces fund balance when the actual accounts are closed.

</MultipleChoice>
