---
uid: bar-expenditures-and-expenses
description: "Expenditures under modified accrual and expenses under accrual, and converting between them. Free BAR chapter with practice questions."
---

# Expenditures and Expenses

<Picture name="cash-out-vs-used-up" />

Governments report two different measures of what they spend. Governmental funds report **expenditures**: decreases in current financial resources, recognized on the modified accrual basis. The government-wide statements and proprietary funds report **expenses**: the cost of economic resources used up, recognized on the accrual basis. Buying a \$500,000 fire truck with a 10-year life and no salvage value is a \$500,000 expenditure this year but only \$50,000 of expense per year over its life.

The BAR blueprint asks you to calculate both, with journal entries: expenditures paid from available fund resources under modified accrual, and expenses under accrual. This chapter explains the recognition rule for each, works through the items that differ most (supplies, debt service, and employee-related liabilities), and ends with a conversion from fund expenditures to government-wide expenses.

---

## The Two Measures Side by Side {/* #the-two-measures-side-by-side */}

| | Expenditures | Expenses |
|---|---|---|
| **Used in** | Governmental funds | Government-wide statements and proprietary funds |
| **Measurement focus and basis** | Current financial resources, modified accrual | Economic resources, accrual |
| **General recognition** | When the fund liability is incurred, if it will be paid from current resources | When the resources are consumed |
| **Capital assets** | Full cost when acquired (capital outlay) | Depreciation or amortization over the useful life |
| **Long-term debt principal** | Expenditure when due | Not an expense; it reduces the liability |
| **Long-term obligations to employees** | Only the portion that has matured | The full cost as it is incurred |

If a question says "General Fund" or "governmental fund," think expenditures. If it says "government-wide," "statement of activities," or "enterprise fund," think expenses.

---

## Expenditures Under Modified Accrual {/* #expenditures-under-modified-accrual */}

<Picture name="goods-received" />

The general rule is that an expenditure is recognized when the related **fund liability is incurred**: when the goods are received or the services are performed. Most expenditures (salaries, utilities, supplies under the purchase method) follow this rule, just as they would under accrual.

The exceptions are liabilities that are **not normally paid with expendable available financial resources**. For these, the fund recognizes an expenditure only when the amount **matures**, that is, when it becomes due and payable:

- Principal and interest on general long-term debt
- Compensated absences
- Pensions and OPEB
- Claims and judgments, and landfill closure and postclosure care

The unmatured portion of each of these is a general long-term liability, reported only in the government-wide statements.

Governmental fund expenditures are classified by **character** and by **function**. Character tells the reader what kind of spending it was: **current** (salaries, supplies, services), **intergovernmental** (payments to other governments), **capital outlay** (acquiring capital assets), and **debt service** (principal and interest). Function tells the reader what it was for: general government, public safety, public works, health and welfare, culture and recreation, and so on.

<MultipleChoice id="MCQ-BAR-01202">

Bear City's General Fund reports the following expenditures for Year 2:

| Item | Amount |
|---|--:|
| Salaries of police officers | \$900,000 |
| Supplies for the parks department | 60,000 |
| Purchase of a street sweeper | 250,000 |
| Principal paid on a general obligation note | 100,000 |
| Interest paid on the note | 20,000 |
| Grant to Grizzly County to support the county library | 80,000 |

What amount should Bear City report as current expenditures in its classification of General Fund expenditures by character?

- [o] \$960,000
  > Salaries of \$900,000 and supplies of \$60,000. The street sweeper is capital outlay, the note payments are debt service, and the grant is intergovernmental.
- \$980,000
  > This counts the \$20,000 of interest as current. Interest on long-term debt is debt service, along with the principal.
- \$1,040,000
  > This counts the grant to Grizzly County as current. Payments to other governments are a separate character, intergovernmental.
- \$1,210,000
  > This counts the street sweeper as current. Spending to acquire capital assets is capital outlay.

Character tells the reader what kind of spending it was: current (salaries, supplies, services), intergovernmental (payments to other governments), capital outlay (acquiring capital assets), and debt service (principal and interest). Current expenditures are the police salaries and the parks supplies, \$900,000 + \$60,000 = \$960,000. The \$250,000 sweeper is capital outlay, the \$120,000 of note payments is debt service, and the \$80,000 grant is intergovernmental. Function, the other classification, would place the salaries in public safety and the supplies in culture and recreation.

```drawing
id: FIG-BAR-01097
# Only one of the four kinds is current
text: General Fund expenditures: Current: Police salaries $900,000, parks supplies $60,000; Capital outlay: Street sweeper $250,000; Debt service: Principal $100,000, interest $20,000; Intergovernmental: Library grant $80,000.
tree
- General Fund expenditures
  - __Current__ ;; Police salaries $900,000, parks supplies $60,000
  - Capital outlay ;; Street sweeper $250,000
  - Debt service ;; Principal $100,000, interest $20,000
  - Intergovernmental ;; Library grant $80,000
[phone]
table Expenditures | Amount
- __Current: salaries, supplies__ | $960,000
- Capital outlay: sweeper | 250,000
- Debt service: the note | 120,000
- Intergovernmental: grant | 80,000
```

</MultipleChoice>

### Supplies and Prepaid Items: Purchase vs. Consumption Method {/* #supplies-and-prepaid-items-purchase-vs-consumption-method */}

A government may account for supplies inventory and prepaid items under either of two methods.

| Method | At purchase | When used | Year-end balance sheet |
|---|---|---|---|
| **Purchase method** | Debit Expenditures | No entry | Significant inventory is reported as an asset, offset by nonspendable fund balance |
| **Consumption method** | Debit Inventory | Debit Expenditures, credit Inventory | Inventory is an asset; an equal amount of fund balance is nonspendable |

Bear City starts the year with no supplies on hand, buys \$60,000 of supplies during the year, and has \$8,000 on hand at year-end.

Under the **purchase method**, the whole \$60,000 is an expenditure when bought:

```journal
Dr. Expenditures[xp] 60,000
Cr. Cash[a] 60,000
```

At year-end, the inventory on hand is recorded, with an equal amount of nonspendable fund balance:

```journal
Dr. Inventory of Supplies[a] 8,000
Cr. Fund Balance (Nonspendable)[e] 8,000
```

Under the **consumption method**, the purchase is recorded as inventory:

```journal
Dr. Inventory of Supplies[a] 60,000
Cr. Cash[a] 60,000
```

At year-end, the \$52,000 used is recorded as an expenditure:

```journal
Dr. Expenditures[xp] 52,000
Cr. Inventory of Supplies[a] 52,000
```

The balance sheet looks the same under both methods. The difference is **when** the expenditure appears: \$60,000 this year under the purchase method, \$52,000 under the consumption method. The government-wide statements always use consumption, so the expense is \$52,000.

<MultipleChoice id="MCQ-BAR-01203">

Polar County's General Fund uses the purchase method for supplies and reports its significant supplies inventory in its balance sheet. Supplies on hand were \$12,000 on January 1, Year 2. During Year 2, the fund bought \$90,000 of supplies, and \$20,000 was on hand at December 31, Year 2. What amounts should Polar report as supplies expenditures for Year 2 and as nonspendable fund balance for supplies at December 31, Year 2, respectively?

- \$82,000; \$20,000
  > The expenditure amount is the \$82,000 of supplies used, as the consumption method would report. Under the purchase method, the expenditure is everything bought.
- \$90,000; \$0
  > This leaves the inventory off the balance sheet. Under the purchase method, significant inventory is reported as an asset, offset by nonspendable fund balance.
- \$90,000; \$8,000
  > This reports only the year's \$8,000 increase in inventory. Nonspendable fund balance equals the full \$20,000 of inventory on hand at year-end.
- [o] \$90,000; \$20,000
  > The purchase method charges all \$90,000 bought to expenditures, and the \$20,000 on hand is reported as an asset with an equal amount of nonspendable fund balance.

Under the purchase method, supplies are expenditures when bought, so Year 2 expenditures are \$90,000 however much was used. At year-end, the inventory on hand is reported as an asset with an equal nonspendable fund balance of \$20,000; the \$8,000 increase (\$20,000 - \$12,000) is recorded in inventory and fund balance, not in expenditures. The consumption method would report \$82,000 of expenditures (\$12,000 + \$90,000 - \$20,000) with the same balance sheet.

```drawing
id: FIG-BAR-01098
# The purchase method also counts what went on the shelf
text: Bars to compare. Purchase method: everything bought: $82,000 (used) and $8,000 (added to the shelf). Consumption method: only what was used: $82,000 (used). Either way, $20,000 is on hand and nonspendable.
stack max=90000 Purchase method: everything bought
- gray 82000 $82,000 ;; Used
- green 8000 $8,000 ;; Added to the shelf
stack max=90000 Consumption method: only what was used
- gray 82000 $82,000 ;; Used
- (hatch) 8000
small Either way, $20,000 is on hand and nonspendable.
```

</MultipleChoice>

#### Prepaid Insurance and Similar Items {/* #prepaid-insurance-and-similar-items */}

<Picture name="insurance" />

Prepaid items, such as an insurance policy or a maintenance contract paid in advance, follow the same two methods with one difference. Under the purchase method, significant amounts of **inventory** must still be reported in the balance sheet, offset by nonspendable fund balance. **Prepaid items** need not be: payments for insurance and similar services that extend over more than one period may be reported as expenditures of the period in which they are made, with no asset carried forward. Under the consumption method, the unexpired portion is a prepaid asset, with an equal amount of nonspendable fund balance, and only the expired portion is an expenditure. Government-wide, the accrual basis always allocates the cost to the periods it covers.

For example, on October 1 Bear City's general fund pays \$24,000 for a one-year liability insurance policy. At December 31, three months have expired and nine remain.

| | Purchase method | Consumption method | Government-wide |
|---|--:|--:|--:|
| Expenditure or expense for the year | \$24,000 | \$6,000 | \$6,000 |
| Prepaid insurance at December 31 | None required | \$18,000 | \$18,000 |

Under the consumption method, the payment is recorded as an asset, and the expired part is charged at year-end:

```journal
Dr. Prepaid Insurance[a] 24,000
Cr. Cash[a] 24,000
```

```journal
Dr. Expenditures[xp] 6,000
Cr. Prepaid Insurance[a] 6,000
```

```drawing
id: FIG-BAR-00247
# Two methods for the same $24,000 of insurance
text: Bear City pays $24,000 on October 1 for a one-year policy. Under the purchase method, all $24,000 is an expenditure of this year. Under the consumption method, as in the government-wide statements, three months or $6,000 is this year's cost, and nine months or $18,000 is prepaid at December 31.
stack max=24000 Purchase method
- dark 24000 $24,000 ;; This year's cost
stack max=24000 Consumption method, and government-wide
- dark 6000 $6,000 ;; This year's cost
- green 18000 $18,000 ;; Prepaid, for next year
```

<MultipleChoice id="MCQ-BAR-01204">

On October 1, Year 2, Polar County's general fund paid \$36,000 for a one-year insurance policy on county buildings. The fund uses the purchase method for supplies and prepaid items and does not report prepaid items in its balance sheet. The county's fiscal year ends December 31. What amounts should Polar report as insurance expenditures in the general fund and as insurance expense of governmental activities for Year 2, respectively?

- \$9,000; \$9,000
  > The expenditure amount follows the consumption method. Under the purchase method, the whole payment is an expenditure of the period in which it is made.
- [o] \$36,000; \$9,000
  > The purchase method charges the whole payment when it is made, while the accrual basis expenses only the three months of coverage that expired in Year 2.
- \$36,000; \$27,000
  > The expense amount is the unexpired portion. Only the three months of coverage used in Year 2 (\$36,000 × 3/12) are an expense; the other nine months are a prepaid asset.
- \$36,000; \$36,000
  > The expense amount carries the fund's purchase method into the government-wide statements. The accrual basis always allocates the cost to the periods the policy covers.

Under the purchase method, a governmental fund may report payments for insurance and similar services that extend over more than one period as expenditures of the period in which they are paid, with no prepaid asset, so Year 2 expenditures are \$36,000. The government-wide statements use the accrual basis: three months of the policy expired in Year 2, so insurance expense is \$36,000 × 3/12 = \$9,000, and the other \$27,000 is a prepaid asset. In the reconciliation, the \$27,000 difference is added back.

</MultipleChoice>

### Debt Service {/* #debt-service */}

<Picture name="bond" />

Principal and interest on general long-term debt are expenditures, usually of the **debt service fund**, when they are **due**. Interest is not accrued between payment dates.

Bear City's debt service fund pays a \$500,000 principal installment and \$75,000 of interest on their due date:

```journal
Dr. Expenditures (Debt Service, Principal)[xp] 500,000
Dr. Expenditures (Debt Service, Interest)[xp] 75,000
Cr. Cash[a] 575,000
```

There is one optional exception. If the government has already provided resources to the debt service fund for principal and interest that fall due **early in the next year** (no more than one month after year-end), it may accrue the expenditure and the liability at year-end.

```drawing
id: FIG-BAR-00248
# The debt service fund waits for the due date
text: Debt service on Bear City's bonds. Government-wide, interest expense builds up from one payment date to the next. The debt service fund records nothing in between. On the due date it records expenditures of $575,000, which is $500,000 of principal and $75,000 of interest.
timeline 0..6 pad=210
- span green 0..6 Interest expense builds up, government-wide
- 0 w=360 Last payment
- 6 w=400 Due date ;; $575,000 in the fund
```

<MultipleChoice id="MCQ-BAR-01205">

On July 1, Year 2, Bear City issued \$4,000,000 of 6% general obligation bonds at par. Interest is payable each January 1 and July 1, and the first \$400,000 of principal is due July 1, Year 3. By December 31, Year 2, the city had transferred no resources to its debt service fund for the January 1 payment. What amount should that fund report as debt service expenditures for Year 2?

- [o] \$0
  > No principal or interest came due in Year 2, and no resources had been provided for the January 1 payment, so the fund records no expenditure.
- \$120,000
  > This accrues six months of interest (\$4,000,000 × 6% × 6/12), as the government-wide statements do. A governmental fund records interest when it is due, not as it accrues.
- \$240,000
  > This charges a full year of interest. Only six months of interest had accrued by December 31, and none of it was due during Year 2.
- \$400,000
  > This treats the installment due in Year 3 like the current portion of a business's debt. Principal is an expenditure when it comes due, on July 1, Year 3.

Under modified accrual, principal and interest on general long-term debt are expenditures when they are due, and interest is not accrued between payment dates. The first interest payment is due January 1, Year 3, and the first principal installment July 1, Year 3. The optional exception, which lets a government accrue debt service due no more than one month after year-end, applies only if it has already provided the resources to the debt service fund, and Bear had not. The fund reports no Year 2 expenditures, while the government-wide statements accrue \$120,000 of interest expense.

```drawing
id: FIG-BAR-01099
# The January 1 payment misses the exception
text: Questions in order. Is it due by December 31? If yes: Record it. Is it due within one month after? If no: Too early. Does the debt service fund have the money? If no: Bear: $0 in Year 2. At the end: It may be recorded now.
fork
- Is it due by December 31? | Yes > Record it
- Is it due within one month after? | No > Too early
- Does the debt service fund have the money? | No > __Bear: $0 in Year 2__
- (end) It may be recorded now
```

</MultipleChoice>

### Compensated Absences {/* #compensated-absences */}

Under **GASB 101** (testable since January 1, 2024), a governmental fund recognizes compensated absences expenditures for the amount that would normally be **liquidated with expendable available financial resources**. In practice, that is leave that has matured: for example, accumulated vacation owed to employees who resigned or retired before year-end but have not yet been paid, plus leave that has been used but not yet paid. The rest of the compensated absences liability is reported only in the government-wide statements. The recognition rules for that full liability are covered in [General and Proprietary Long-Term Liabilities](general-and-proprietary-long-term-liabilities.md).

<MultipleChoice id="MCQ-BAR-01206">

At December 31, Year 2, Polar County's liability to General Fund employees for compensated absences is \$900,000, including \$30,000 of vacation owed to employees who retired in December and \$18,000 of leave used in late December, to be paid in January. The rest is expected to be used in future years. During Year 2, the county paid \$400,000 for leave. What amount of the liability should Polar report in its December 31, Year 2, General Fund balance sheet?

- \$0
  > This reports the whole liability only in the government-wide statements. The fund reports the matured portion, which will be paid with expendable available financial resources.
- \$30,000
  > This counts only the vacation owed to retirees. Leave that has been used but not yet paid has also matured.
- [o] \$48,000
  > The \$30,000 owed to retirees plus the \$18,000 of leave used but not yet paid.
- \$900,000
  > This reports the full liability in the fund. Leave expected to be used in future years is a general long-term liability, reported only in the government-wide statements.

Under GASB 101, a governmental fund recognizes compensated absences for the amount normally liquidated with expendable available financial resources, which in practice is leave that has matured. That is the vacation owed to employees who have left but have not been paid (\$30,000) plus leave used but not yet paid (\$18,000), or \$48,000. The other \$852,000 is reported only in the government-wide statements. The \$400,000 paid during the year was a Year 2 expenditure but is no longer owed.

</MultipleChoice>

### Pensions, OPEB, and Claims {/* #pensions-opeb-and-claims */}

<Picture name="pension-nest-egg" />

The same pattern applies to other long-term obligations. A governmental fund's pension or OPEB expenditure equals the amounts paid plus the change in amounts that have matured and remain unpaid (for example, contributions due to the plan at year-end). Claims and judgments are expenditures to the extent the settlement is due and payable at year-end.

<MultipleChoice id="MCQ-BAR-01207">

Bear City's general fund uses the consumption method for supplies. For Year 2:

| Item | Amount |
|---|--:|
| Salaries earned and paid | \$1,840,000 |
| Supplies purchased | 120,000 |
| Supplies on hand, January 1 | 10,000 |
| Supplies on hand, December 31 | 25,000 |
| Increase in the compensated absences liability, including \$12,000 owed to employees who retired in December and had not been paid at year-end | 70,000 |
| Police vehicles purchased | 300,000 |
| Depreciation on capital assets used by general fund departments | 90,000 |

What amount should Bear City report as expenditures in its general fund for Year 2?

- \$2,047,000
  > This substitutes depreciation for the police vehicles. A governmental fund reports the full \$300,000 cost as a capital outlay expenditure and never records depreciation.
- [o] \$2,257,000
  > Salaries \$1,840,000 + supplies used \$105,000 + matured compensated absences \$12,000 + capital outlay \$300,000.
- \$2,272,000
  > This uses the purchase method, charging all \$120,000 of supplies bought. Under the consumption method, the expenditure is the \$105,000 used, because \$15,000 went into inventory.
- \$2,315,000
  > This charges the whole \$70,000 increase in compensated absences. A governmental fund recognizes only the matured portion, the \$12,000 owed to employees who have retired.

Under modified accrual, an expenditure is recognized when the fund liability is incurred, except that long-term obligations such as compensated absences are expenditures only as they mature. Supplies used are \$120,000 + \$10,000 - \$25,000 = \$105,000, and total expenditures are \$1,840,000 + \$105,000 + \$12,000 + \$300,000 = \$2,257,000. Depreciation is an expense in the government-wide statements, not a fund expenditure.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-01208">

During Year 2, Bear City's General Fund paid \$700,000 of pension contributions, including \$50,000 due at December 31, Year 1, and owed \$80,000 more, due at December 31, Year 2. It settled a lawsuit for \$300,000, paying \$100,000 when due on December 31, Year 2, with \$200,000 due March 1, Year 3. Pension expense in the government-wide statements is \$950,000. What total amount should Bear report as General Fund expenditures for the pension contributions and the settlement for Year 2?

- \$730,000
  > This leaves out the \$100,000 installment. The part of a settlement that is due and payable at year-end is a fund expenditure; only the \$200,000 due in Year 3 is a long-term liability.
- \$800,000
  > This uses only the contributions paid. The expenditure also reflects the \$30,000 increase in contributions due and unpaid (\$80,000 at the end of Year 2 less \$50,000 at the end of Year 1).
- [o] \$830,000
  > Pension expenditure of \$700,000 + \$80,000 - \$50,000 = \$730,000, plus the \$100,000 of the settlement that was due in Year 2.
- \$1,030,000
  > This charges the whole \$300,000 settlement. The \$200,000 due in March, Year 3, was not due and payable at year-end, so it is reported only in the government-wide statements.

A governmental fund's pension expenditure is the amount paid plus the change in matured, unpaid amounts: \$700,000 + (\$80,000 - \$50,000) = \$730,000. A settlement is an expenditure to the extent it is due and payable at year-end, here the \$100,000 installment due December 31. Total expenditures are \$730,000 + \$100,000 = \$830,000. The \$950,000 of pension expense under GASB 68 is the government-wide measure.

```drawing
id: FIG-BAR-01100
# What matured this year, whenever it is paid
text: A running total: Pension paid, $700,000; due last December, minus $50,000; due this December, plus $80,000; settlement due, plus $100,000; expenditures, $830,000.
bridge h=360 min=500000 $
- (start) Pension // paid | 700000
- Due last // December | -50000
- Due this // December | +80000
- Settlement // due | +100000
- (total) Expenditures | 830000
small The columns start at $500,000.
[phone]
table | Amount
- Pension paid | $700,000
- Due last December | (50,000)
- Due this December | 80,000
- Settlement due | 100,000
- (total) Expenditures | $830,000
```

</MultipleChoice>

### Construction Contracts and Retained Percentages {/* #construction-contracts-and-retained-percentages */}

Capital projects are usually built under contracts that run for months or years, and the expenditure follows the work. Signing the contract creates no expenditure; the government records an encumbrance, a budgetary commitment, for the contract amount. The capital outlay expenditure is recognized as the contractor performs the work and bills for it, because that is when the fund liability is incurred.

Most construction contracts let the government withhold a **retained percentage**, or retainage, of each progress billing, often 5% or 10%, until the project is finished and accepted. The retainage is part of the cost of work already done. The fund therefore records the full billing as an expenditure and reports the amount withheld as a liability, contracts payable (retained percentage), which it will pay from current resources once the work is accepted.

For example, Grizzly County signs a \$2,000,000 contract for a community center, and the contractor bills \$800,000 for work completed during the year. The contract withholds 10%. The capital projects fund records the billing and reverses \$800,000 of the encumbrance:

```journal
Dr. Expenditures (Capital Outlay)[xp] 800,000
Cr. Contracts Payable[l] 720,000
Cr. Contracts Payable (Retained Percentage)[l] 80,000
```

The \$1,200,000 of work not yet performed is neither an expenditure nor a liability; it remains an encumbrance. Government-wide, the \$800,000 is construction in progress, not an expense.

<MultipleChoice id="MCQ-BAR-01209">

On March 1, Year 2, Polar County's capital projects fund recorded an encumbrance for a \$3,000,000 contract to build a library. In Year 2, the contractor billed \$1,500,000 for completed work, 10% of which is withheld until the library is accepted. The county paid \$1,200,000 by December 31, Year 2, and the rest of the amount then due in January. What amount should the fund report as capital outlay expenditures for Year 2?

- \$1,200,000
  > This counts only the cash paid. A governmental fund recognizes an expenditure when the fund liability is incurred, as the work is performed and billed, whether or not it has been paid.
- \$1,350,000
  > This leaves out the 10% retainage. The amount withheld is part of the cost of work already performed; it is reported as a liability, not as a reduction of the expenditure.
- [o] \$1,500,000
  > The full amount billed for work performed in Year 2, including the \$150,000 the county retained.
- \$3,000,000
  > This treats the encumbrance as an expenditure. An encumbrance is a budgetary commitment for work not yet performed; the expenditure follows the work.

The capital outlay expenditure is recognized as the contractor performs and bills the work, because that is when the fund liability is incurred. Year 2 billings were \$1,500,000. Of that amount, \$1,200,000 was paid, \$150,000 (\$1,350,000 due less \$1,200,000 paid) is contracts payable, and \$150,000 is contracts payable (retained percentage). The other \$1,500,000 of the contract is still an encumbrance at year-end.

```drawing
id: FIG-BAR-01101
# Work that is billed is spent, even when it is not paid
text: A bar. Billed in Year 2: $1,500,000: $1,200,000 (paid), $150,000 (due) and $150,000 (withheld). The other $1,500,000 of the contract is still encumbered.
stack max=1500000 Billed in Year 2: $1,500,000
- gray 1200000 $1,200,000 ;; Paid
- green 150000 $150,000 ;; Due
- dark 150000 $150,000 ;; Withheld
small The other $1,500,000 of the contract is still encumbered.
```

</MultipleChoice>

### Pass-Through Grants {/* #pass-through-grants */}

<Picture name="state-aid-river" />

Governments often receive grant money that they must hand on to others. A state education grant may flow through a county to its school districts, or a federal housing grant through a city to local nonprofit organizations. The government in the middle is the recipient, and the entities it pays are subrecipients.

GASB 24 sets the rule. As a general rule, a cash pass-through grant is reported as **revenue and expenditures** of the recipient government, in a governmental fund (or as revenue and expenses in a proprietary fund), because the government takes part in running the program. **Administrative involvement** counts: monitoring subrecipients for compliance, choosing which subrecipients or projects qualify, even under the grantor's criteria, or having discretion over how the money is allocated. So does **direct financial involvement**, such as paying part of the program's costs to meet a matching requirement or being liable for disallowed costs. Payments to subrecipients that are other governments are intergovernmental expenditures.

The exception is a government that serves only as a **cash conduit**: it merely transmits the grantor's money, with no administrative or direct financial involvement. It reports the grant in a **custodial fund**, as additions and deductions, and the money never appears as revenue or expenditures of its governmental funds.

<Picture name="paving" />

For example, Kodiak County receives \$500,000 of state road aid that it must distribute to its cities. If the county chooses which city projects qualify and monitors the cities' compliance, it reports \$500,000 of revenue and \$500,000 of intergovernmental expenditures. If state law fixes each city's share and the county only writes the checks, it reports the money in a custodial fund.

```drawing
id: FIG-BAR-00249
# Writing the checks is not running the program
text: Kodiak County passes $500,000 of state road aid on to its cities. If it chooses the projects and monitors the cities, it reports revenue and expenditures of $500,000. If it only writes the checks, it reports the money in a custodial fund.
cards h=220
- ![checklist] It chooses and monitors ;; Revenue and expenditures
- ![check] It only writes the checks ;; A custodial fund
```

<MultipleChoice id="MCQ-BAR-01210">

In Year 2, Polar County received a \$600,000 federal housing grant and passed all of it through to local nonprofit organizations that it selects and monitors for compliance. To meet the grant's match requirement, it also paid them \$150,000 of its own general fund money. What amounts should Polar report as revenue and expenditures for this program in its governmental funds for Year 2, respectively?

- \$0; \$150,000
  > This treats the county as a cash conduit and reports only its own matching money. Because the county selects and monitors the subrecipients, the grant is its own revenue and expenditure.
- \$600,000; \$150,000
  > This recognizes the grant as revenue but treats the money passed to the organizations as their spending rather than the county's. Payments to subrecipients are the county's expenditures for the program.
- \$600,000; \$600,000
  > This leaves out the matching payments. The \$150,000 the county paid from its own resources is an expenditure for the program too.
- [o] \$600,000; \$750,000
  > Revenue is the \$600,000 grant. Expenditures are the \$600,000 passed through plus the county's \$150,000 match.

Under GASB 24, a cash pass-through grant is the recipient government's revenue and expenditure unless the government serves only as a cash conduit. Polar selects and monitors the subrecipients, which is administrative involvement, and its matching requirement is direct financial involvement as well. It reports the \$600,000 grant as revenue, and its expenditures are the \$600,000 passed through plus the \$150,000 match paid from its own resources, \$750,000. The match is not grant revenue; it comes from the county's own general fund.

```drawing
id: FIG-BAR-01102
# The match goes out, but it never came in as a grant
text: Bars to compare. Revenue: $600,000: $600,000 (federal grant). Expenditures: $750,000: $600,000 (passed through) and $150,000 (the county's match).
stack max=750000 Revenue: $600,000
- gray 600000 $600,000 ;; Federal grant
stack max=750000 Expenditures: $750,000
- gray 600000 $600,000 ;; Passed through
- green 150000 $150,000 ;; The county's match
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-01211">

State law requires Bear City to remit a state grant to three school districts outside its reporting entity and fixes each district's share. The city has no say in, and no liability for, how the money is spent. How should Bear City report the \$2,000,000 it received and remitted in Year 2?

- [o] As additions and deductions of a custodial fund
  > A government that only transmits grantor-supplied money, with no administrative or direct financial involvement, is a cash conduit and reports the money in a custodial fund.
- As revenue and intergovernmental expenditures of its general fund
  > This is the general rule, which applies when the city takes part in running the program. Bear City only transmits the money, so it is a cash conduit.
- As revenue of its general fund and a transfer out to the districts
  > Transfers are flows between funds of the same government. The districts are separate governments, and a cash conduit reports the money outside its governmental funds.
- As a liability of its general fund until the money is remitted
  > A cash conduit does not run the money through its governmental funds at all. It reports the receipts and payments in a custodial fund.

GASB 24 treats a cash pass-through grant as the recipient's revenue and expenditure unless the recipient serves only as a cash conduit, transmitting the grantor's money without administrative or direct financial involvement. Bear City does not choose the recipients, set their shares, monitor them, or bear any liability for disallowed costs, so it is a cash conduit and reports the \$2,000,000 as additions and deductions of a custodial fund.

</MultipleChoice>

---

## Expenses Under Accrual {/* #expenses-under-accrual */}

Under the accrual basis, an expense is recognized when the resources are used up, whenever the cash is paid. The contrast with modified accrual is sharpest for these items:

| Transaction | Expenditure (modified accrual) | Expense (accrual) |
|---|---|---|
| Buy a \$500,000 asset with a 10-year life | \$500,000 in the year of purchase | \$50,000 per year of depreciation |
| Pay \$200,000 of bond principal | \$200,000 when due | None; the liability decreases |
| Buy \$80,000 of supplies, use \$65,000 | \$80,000 (purchase method) or \$65,000 (consumption method) | \$65,000 |
| Employees earn \$120,000 of leave, of which \$90,000 matures and is paid | \$90,000 | \$120,000 |
| Interest accrues for 3 months but is not due until next year | None | The accrued amount |

Government-wide entries look like business entries. Depreciation on equipment:

```journal
Dr. Depreciation Expense[x] 50,000
Cr. Accumulated Depreciation[ca] 50,000
```

The full cost of leave earned during the year:

```journal
Dr. Compensated Absences Expense[x] 120,000
Cr. Compensated Absences Payable[l] 120,000
```

Proprietary funds record the same kinds of entries in the fund itself. For example, an enterprise fund that owes its employees \$150,000 of wages at year-end accrues them as an operating expense:

```journal
Dr. Operating Expenses (Wages)[x] 150,000
Cr. Accrued Wages Payable[l] 150,000
```

```drawing
id: FIG-BAR-00250
# Leave costs $120,000, but the fund shows $90,000
text: Employees earn $120,000 of leave in the year. The $90,000 that matures and is paid is both an expenditure of the fund and an expense. The other $30,000 is an expense in the government-wide statements alone.
stack max=120000 Expenditure in the fund
- dark 90000 $90,000 ;; Matured and paid
stack max=120000 Expense, government-wide
- dark 90000 $90,000 ;; Matured and paid
- green 30000 $30,000 ;; Still owed
```

<MultipleChoice id="MCQ-BAR-01212">

Bear City's general fund uses the purchase method for supplies. For Year 2:

| Item | Amount |
|---|--:|
| Supplies purchased | \$80,000 |
| Supplies used | 65,000 |
| Vacation leave earned by employees, all of it expected to be used | 120,000 |
| Vacation leave used and paid during the year | 90,000 |
| Required pension contribution, paid in full | 800,000 |
| Pension expense for the government-wide statements | 1,050,000 |

What total amounts should Bear City report for these items as general fund expenditures and as governmental activities expenses, respectively?

- \$955,000; \$1,235,000
  > The expenditure amount charges only the \$65,000 of supplies used, as the consumption method would. Under the purchase method, the whole \$80,000 bought is an expenditure.
- \$970,000; \$985,000
  > The expense amount uses the \$800,000 contribution as the pension cost. Government-wide, pension expense is measured under GASB 68, here \$1,050,000.
- \$970,000; \$1,205,000
  > The expense amount uses only the \$90,000 of leave paid. Under accrual, the expense is the full \$120,000 of leave employees earned during the year.
- [o] \$970,000; \$1,235,000
  > Expenditures: supplies bought \$80,000 + leave paid \$90,000 + contribution \$800,000. Expenses: supplies used \$65,000 + leave earned \$120,000 + pension expense \$1,050,000.

The general fund recognizes expenditures on the modified accrual basis: supplies when bought (purchase method), leave only as it matures and is paid, and pension cost equal to the contribution paid or due for the year. That is \$80,000 + \$90,000 + \$800,000 = \$970,000. The government-wide statements use accrual: supplies as used, leave as earned, and pension expense as measured under GASB 68, or \$65,000 + \$120,000 + \$1,050,000 = \$1,235,000.

```drawing
id: FIG-BAR-01103
# The same year, measured in two ways
text: A table. Supplies, General fund: $80,000 bought; Government-wide: $65,000 used. Vacation leave, General fund: $90,000 paid; Government-wide: $120,000 earned. Pensions, General fund: $800,000 contributed; Government-wide: $1,050,000 expense. Total, General fund: $970,000; Government-wide: $1,235,000.
table | General fund | Government-wide
- Supplies | $80,000 bought | $65,000 used
- Vacation leave | $90,000 paid | $120,000 earned
- Pensions | $800,000 contributed | $1,050,000 expense
- (total) Total | $970,000 | $1,235,000
[phone]
table | Spent | Expense
- Supplies | $80,000 | $65,000
- Vacation leave | 90,000 | 120,000
- Pensions | 800,000 | 1,050,000
- (total) Total | $970,000 | $1,235,000
```

</MultipleChoice>

---

## Converting Fund Expenditures to Government-Wide Expenses {/* #converting-fund-expenditures-to-government-wide-expenses */}

<Picture name="calculator-tape" />

When the government-wide statements are prepared, governmental fund expenditures are converted to expenses. The full set of conversion adjustments is covered in [Deriving Government-Wide Financial Statements](deriving-government-wide-financial-statements.md); here is the expenditure side for one fund.

Bear City's General Fund reports these expenditures:

| Item | Expenditure |
|---|--:|
| Salaries | \$2,000,000 |
| Supplies (purchase method) | 300,000 |
| Capital outlay (equipment) | 400,000 |
| Debt service: principal | 250,000 |
| Debt service: interest | 100,000 |
| **Total expenditures** | **\$3,050,000** |

Additional information:

- Supplies on hand rose from \$30,000 to \$45,000 during the year.
- Depreciation on all capital assets for the year, including the new equipment, is \$180,000.
- Accrued interest payable rose by \$15,000.
- The compensated absences liability rose by \$60,000, none of which has matured.

| Adjustment | Amount |
|---|--:|
| Total fund expenditures | \$3,050,000 |
| Remove capital outlay | (400,000) |
| Add depreciation | 180,000 |
| Remove debt principal | (250,000) |
| Remove the increase in supplies inventory (\$45,000 - \$30,000) | (15,000) |
| Add the increase in accrued interest | 15,000 |
| Add the increase in compensated absences | 60,000 |
| **Government-wide expenses** | **\$2,640,000** |

The supplies adjustment works because the purchase method expensed everything bought (\$300,000), while accrual expenses only what was used. Purchases of \$300,000 less the \$15,000 that went into inventory is \$285,000 used. If inventory had decreased instead, the city would have used more than it bought, and the decrease would be added.

A lease paid from a governmental fund needs two more adjustments. At commencement the fund records a capital outlay expenditure and an equal other financing source for the initial lease liability, and each later payment is a debt service expenditure for principal and interest. Government-wide, the capital outlay becomes a lease asset that is amortized, and the principal payments reduce the lease liability, so only the amortization and the interest are expenses.

```drawing
id: FIG-BAR-00251
# From fund expenditures to $2,640,000 of expenses
text: Bear City's General Fund, in thousands of dollars. Expenditures of 3,050 become expenses of 2,640. Capital outlay takes off 400 and depreciation adds 180. Debt principal takes off 250. The other items add a net 60: 60 more owed for leave and 15 more interest, less 15 of supplies still on hand.
bridge h=380 min=2000 max=3200
- (start) Expenditures | 3050
- Capital outlay | -400
- Depreciation | +180
- Debt principal | -250
- Other, net | +60
- (total) Expenses | 2640
small In thousands of dollars. The columns start at $2,000,000.
[phone]
table Bear City's General Fund | In thousands
- Expenditures | $3,050
- Capital outlay | (400)
- Depreciation | 180
- Debt principal | (250)
- Other, net | 60
- (total) Expenses | $2,640
```

<MultipleChoice id="MCQ-BAR-01213">

Bear City's general fund reports the following expenditures for Year 2:

| Item | Expenditure |
|---|--:|
| Salaries | \$2,500,000 |
| Supplies (purchase method) | 300,000 |
| Capital outlay: five-year lease of office equipment, recorded at commencement on January 1 | 240,000 |
| Debt service: lease principal | 40,000 |
| Debt service: lease interest | 12,000 |

Supplies on hand decreased from \$45,000 to \$30,000 during the year. The lease asset is amortized straight-line over the five-year lease term, and each annual lease payment is due and paid on December 31. What amount should Bear City report as expenses for these items in its Year 2 government-wide statement of activities?

- \$2,845,000
  > This subtracts the \$15,000 decrease in supplies. A decrease means the city used more than it bought (\$300,000 + \$15,000 = \$315,000), so the adjustment is added.
- [o] \$2,875,000
  > Salaries \$2,500,000 + supplies used \$315,000 + lease amortization \$48,000 + lease interest \$12,000.
- \$2,915,000
  > This leaves the \$40,000 of lease principal in expenses. Government-wide, principal payments reduce the lease liability; only the interest is an expense.
- \$3,067,000
  > This keeps the \$240,000 capital outlay as an expense and records no amortization. Government-wide, the lease is a capital asset, amortized at \$240,000 ÷ 5 = \$48,000 a year.

Start from the fund's expenditures of \$3,092,000. Remove the \$240,000 capital outlay and the \$40,000 of principal, which are an asset and a reduction of the liability government-wide. Add amortization of \$48,000 (\$240,000 ÷ 5) and the \$15,000 decrease in supplies inventory, because the city used \$315,000 of supplies while buying \$300,000. \$3,092,000 - \$240,000 - \$40,000 + \$48,000 + \$15,000 = \$2,875,000. The interest is an expense on both bases because it was due and paid at year-end.

```drawing
id: FIG-BAR-01104
# From what the fund spent to what the year cost
text: A running total: Expenditures, $3,092,000; leased equipment, minus $240,000; lease principal, minus $40,000; a year of amortization, plus $48,000; supplies used up, plus $15,000; expenses, $2,875,000.
bridge h=360 min=2500000 $
- (start) Expenditures | 3092000
- Leased // equipment | -240000
- Lease // principal | -40000
- A year of // amortization | +48000
- Supplies // used up | +15000
- (total) Expenses | 2875000
small The columns start at $2,500,000.
[phone]
table | Amount
- Expenditures | $3,092,000
- Leased equipment | (240,000)
- Lease principal | (40,000)
- A year of amortization | 48,000
- Supplies used up | 15,000
- (total) Expenses | $2,875,000
```

</MultipleChoice>

### Short-Term Leases {/* #short-term-leases */}

<Picture name="rented-stage-for-summer" />

Not every rental creates a lease liability. GASB 87 exempts **short-term leases**: leases whose maximum possible term under the contract, at commencement, is 12 months or less, **including any options to extend**, however likely or unlikely their exercise. A short-term lease creates no lease asset and no lease liability. The lessee reports its payments as outflows of resources based on the contract's payment provisions, as expenditures in a governmental fund and as expenses government-wide, so no conversion adjustment is needed.

The test looks at the maximum possible term, not the expected one. A 12-month equipment rental with an option to renew for another 12 months has a maximum possible term of 24 months, so it is not short-term even if the government never expects to renew. It is accounted for like any other lease: at commencement the fund reports a capital outlay expenditure and an other financing source equal to the initial lease liability. That liability is measured over the **lease term**, which includes an option period only if the government is reasonably certain to exercise the option.

For example, Bear City rents a backhoe for 10 months at \$5,000 a month, with no option to extend. The general fund reports \$5,000 of expenditures each month, and the government-wide statements report the same amounts as expenses. Had the contract allowed a three-month extension, the maximum possible term would be 13 months, and the city would report a lease liability and a lease asset instead.

<MultipleChoice id="MCQ-BAR-01214">

On July 1, Year 2, Bear City's general fund leased a street sweeper for 12 months at \$3,000 a month, with an option to extend for 12 months that it does not expect to exercise. At the city's incremental borrowing rate, the present value of 12 payments is \$35,000, and of 24 payments, \$68,000. What amount should the general fund report as a capital outlay expenditure at the commencement of the lease?

- \$0
  > This treats the lease as short-term. The option to extend makes the maximum possible term 24 months, and the short-term test counts every option, however unlikely its exercise.
- [o] \$35,000
  > The lease is not short-term, so the fund reports a capital outlay expenditure equal to the initial lease liability, measured over the 12-month lease term.
- \$36,000
  > This uses the undiscounted payments (12 × \$3,000). The lease liability, and so the capital outlay expenditure, is measured at the present value of the payments.
- \$68,000
  > This measures the liability over 24 months. The lease term includes the option period only if the city is reasonably certain to exercise the option, and it does not expect to.

A short-term lease has a maximum possible term of 12 months or less, counting every option to extend regardless of its probability. With the option, this lease could run 24 months, so it is not short-term. At commencement the general fund reports a capital outlay expenditure and an other financing source equal to the initial lease liability. The liability is measured over the lease term, which excludes the option period because the city is not reasonably certain to exercise it: the present value of the 12 payments, \$35,000. The six payments made in Year 2 are debt service expenditures.

```drawing
id: FIG-BAR-01105
# The option counts for the first question, not the second
text: Bars to compare. Is it short-term? Count 24 months: no: 12 months (the lease) and 12 more (the option). How much is owed? Count 12 months: $35,000: 12 months (the lease) and Not expected to be used.
stack max=24 Is it short-term? Count 24 months: no
- gray 12 12 months ;; The lease
- dark 12 12 more ;; The option
stack max=24 How much is owed? Count 12 months: $35,000
- green 12 12 months ;; The lease
- (hatch) 12 Not expected to be used
```

</MultipleChoice>

---

## Summary {/* #summary */}

| Transaction | Governmental fund (modified accrual) | Government-wide (accrual) |
|---|---|---|
| Buy equipment | Capital outlay expenditure for the full cost | Capitalize the asset; depreciate it |
| Pay bond principal | Expenditure when due | Reduce bonds payable |
| Pay bond interest | Expenditure when due | Expense as it accrues |
| Employees earn leave | Expenditure only for the matured portion | Expense for the full liability increase |
| Buy supplies and use some | Expenditure at purchase or at use, depending on method | Expense when used |
| Pension and OPEB cost | Amounts paid plus matured unpaid amounts | Pension or OPEB expense under GASB 68 or 75 |

---

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-BAR-01215">

Which of the following is reported as an expense of governmental activities in the government-wide statements but never as an expenditure of a governmental fund?

- Interest paid on general obligation bonds
  > Interest is both. The fund reports it as a debt service expenditure when due, and the government-wide statements report interest expense as it accrues.
- Principal repaid on general obligation bonds
  > This works the other way. Principal is a debt service expenditure in the fund, but government-wide it only reduces the liability and is never an expense.
- [o] Depreciation of police vehicles
  > A governmental fund charges the full cost of a capital asset as capital outlay when it is acquired and never records depreciation. Government-wide, the cost is spread over the asset's life as depreciation expense.
- Vacation pay owed to employees who have retired
  > Matured leave is both. The fund reports it as an expenditure because it is due and payable, and the government-wide statements expense leave as employees earn it.

Expenditures measure the use of current financial resources, and expenses measure the cost of economic resources used up. A capital asset is a capital outlay expenditure when it is acquired, and the funds never record it again, while the government-wide statements expense its cost through depreciation. Principal repayments are the reverse: an expenditure but never an expense. Interest and matured leave appear on both bases, though not always in the same amounts or periods.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-01216">

Polar County's general fund uses the consumption method for supplies. Supplies on hand were \$30,000 at January 1, Year 2. During Year 2 the fund bought \$150,000 of supplies, and \$18,000 was on hand at December 31, Year 2. What amounts should Polar report as supplies expenditures for Year 2 and as nonspendable fund balance for supplies at December 31, Year 2, respectively?

- \$138,000; \$18,000
  > The expenditure amount subtracts the \$12,000 decrease in inventory from purchases. When inventory falls, the fund used more than it bought: \$30,000 + \$150,000 - \$18,000 = \$162,000.
- \$150,000; \$18,000
  > The expenditure amount is the supplies purchased, as the purchase method would report. Under the consumption method, the expenditure is the supplies used.
- \$162,000; \$0
  > The expenditure amount is right, but the inventory on hand is not in spendable form, so an equal amount of fund balance is nonspendable under either method.
- [o] \$162,000; \$18,000
  > Supplies used are \$30,000 + \$150,000 - \$18,000 = \$162,000, and the \$18,000 on hand is offset by nonspendable fund balance.

Under the consumption method, purchases are recorded as inventory, and the expenditure is the amount used: beginning inventory of \$30,000 + purchases of \$150,000 - ending inventory of \$18,000 = \$162,000. The \$18,000 still on hand is an asset, and an equal amount of fund balance is nonspendable because it is not in spendable form. The government-wide statements report the same \$162,000 as expense.

```drawing
id: FIG-BAR-01106
# More was used than was bought
text: A T account of Supplies inventory: debit side, January 1, $30,000; debit side, Bought, $150,000; credit side, Used: the expenditure, $162,000; debit side, December 31, $18,000.
tacct Supplies inventory
- left January 1 | 30,000
- left Bought | 150,000
- right Used: the expenditure | __162,000__
- left (total) December 31 | 18,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-01217">

Bear City pays interest on \$5,000,000 of 6% bonds each January 15 and July 15, and the first \$500,000 of principal is due January 15, Year 3. In December, Year 2, the general fund transferred \$650,000 to the debt service fund for that payment. The city accrues debt service for which it has provided resources, but it did not accrue the January 15, Year 2, payment in Year 1. What amounts should Bear report as debt service fund expenditures and as interest expense of governmental activities for the year ended December 31, Year 2, respectively?

- \$300,000; \$300,000
  > The expenditure amount ignores the optional exception. The city provided resources in Year 2 for debt service due within one month after year-end, and its policy is to accrue, so the \$650,000 is a Year 2 expenditure.
- \$450,000; \$300,000
  > The expenditure amount accrues only the January 15 interest. The exception covers principal and interest due early in the next year, so the \$500,000 installment is accrued as well.
- [o] \$950,000; \$300,000
  > The fund's expenditures are the two Year 2 interest payments (\$300,000) plus the \$650,000 accrued under the exception. Government-wide interest expense is a year of interest on \$5,000,000 at 6%.
- \$950,000; \$450,000
  > The expense amount uses the fund's interest expenditures, including the January 15, Year 3, payment. Government-wide, interest expense is the interest that accrued during Year 2.

Debt service expenditures are normally recognized when due, but a government that has provided resources to the debt service fund for principal and interest due early in the next year (no more than one month after year-end) may accrue them. Bear City did both, so its Year 2 expenditures are \$150,000 (January 15) + \$150,000 (July 15) + \$650,000 (January 15, Year 3) = \$950,000. Government-wide, interest expense is \$5,000,000 × 6% = \$300,000 for the year, and the \$500,000 of principal reduces the bonds rather than being an expense.

```drawing
id: FIG-BAR-01107
# The fund takes next January's payment early
text: Bars to compare. Debt service fund: $950,000: $150,000 (January 15), $150,000 (July 15) and $650,000 (January 15, Year 3, with $500,000 of principal). Government-wide: a year of interest: $300,000 (6% of $5,000,000).
stack max=950000 Debt service fund: $950,000
- gray 150000 $150,000 ;; January 15
- gray 150000 $150,000 ;; July 15
- green 650000 $650,000 ;; January 15, Year 3, with $500,000 of principal
stack max=950000 Government-wide: a year of interest
- dark 300000 $300,000 ;; 6% of $5,000,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-01218">

Bear City's water utility, an enterprise fund, made the following cash payments in Year 2:

| Payment | Amount |
|---|--:|
| Wages, including \$40,000 owed to employees at December 31, Year 1 | \$900,000 |
| Principal on revenue bonds | 300,000 |
| Interest on revenue bonds, due and paid each December 31 | 120,000 |
| New pump | 200,000 |

At December 31, Year 2, the utility owed its employees \$55,000 of wages. Depreciation for Year 2, including the new pump, was \$150,000. What total amount should the utility report as expenses for these items in its Year 2 statement of revenues, expenses, and changes in fund net position?

- [o] \$1,185,000
  > Wages earned of \$915,000 + interest of \$120,000 + depreciation of \$150,000.
- \$1,225,000
  > This adds the wages owed at year-end but does not remove the \$40,000 paid in Year 2 for work done in Year 1, which was an expense of Year 1.
- \$1,235,000
  > This expenses the pump instead of depreciating it. An enterprise fund capitalizes the pump, and only depreciation is an expense.
- \$1,485,000
  > This includes the \$300,000 of principal. Repaying principal reduces the bond liability; it is not an expense.

An enterprise fund uses the economic resources measurement focus and the accrual basis, as a business does. Wages are expensed as earned: \$900,000 paid - \$40,000 earned in Year 1 + \$55,000 earned but unpaid = \$915,000. The pump is capitalized and depreciated, and the principal payment reduces the liability. Expenses are \$915,000 + \$120,000 + \$150,000 = \$1,185,000.

```drawing
id: FIG-BAR-01108
# What was paid is not what was earned
text: A T account of Wages payable: credit side, January 1, $40,000; credit side, Earned: the expense, $915,000; debit side, Paid, $900,000; credit side, December 31, $55,000. With $120,000 of interest and $150,000 of depreciation: $1,185,000.
tacct Wages payable
- right January 1 | 40,000
- right Earned: the expense | __915,000__
- left Paid | 900,000
- right (total) December 31 | 55,000
small With $120,000 of interest and $150,000 of depreciation: $1,185,000.
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-01219">

Bear City's general fund uses the consumption method for supplies. It reports these Year 2 expenditures:

| Item | Expenditure |
|---|--:|
| Salaries | \$3,000,000 |
| Supplies used | 200,000 |
| Capital outlay | 500,000 |
| Debt service: principal | 300,000 |
| Debt service: interest | 90,000 |
| Leave paid to employees who retired | 20,000 |

Supplies on hand rose from \$40,000 to \$55,000 during the year. Depreciation on the general fund departments' capital assets was \$220,000, accrued interest payable fell by \$5,000, and the part of the compensated absences liability reported only in the government-wide statements rose by \$35,000. What amount should Bear City report as expenses for these items in its Year 2 government-wide statement of activities?

- \$3,545,000
  > This subtracts the \$15,000 increase in supplies, as for the purchase method. Under the consumption method, the fund's expenditure is already the amount used, which is also the government-wide expense.
- [o] \$3,560,000
  > \$4,110,000 - \$500,000 capital outlay - \$300,000 principal + \$220,000 depreciation - \$5,000 decrease in accrued interest + \$35,000 increase in compensated absences.
- \$3,570,000
  > This adds the decrease in accrued interest. A decrease means the fund paid interest that accrued in the prior year, so interest expense is \$5,000 less than the interest expenditure.
- \$3,860,000
  > This leaves the \$300,000 of principal in expenses. Government-wide, principal payments reduce the liability.

Start with the fund's expenditures of \$4,110,000. Remove the capital outlay and the principal, which government-wide are an asset and a reduction of debt, and add depreciation. Interest expense is \$90,000 - \$5,000 = \$85,000, because accrued interest fell. Compensated absences expense includes the \$35,000 increase in the unmatured liability. No supplies adjustment is needed, because the consumption method already reports supplies used. \$4,110,000 - \$500,000 - \$300,000 + \$220,000 - \$5,000 + \$35,000 = \$3,560,000.

</MultipleChoice>
