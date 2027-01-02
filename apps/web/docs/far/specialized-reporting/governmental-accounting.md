---
uid: far-governmental-accounting
description: "Governmental accounting for FAR: funds, modified accrual, measurement focus, and government-wide statements. Free FAR chapter with practice questions."
---

# Governmental Accounting

<Picture name="public-school" />

State and local governments, such as cities, counties, school districts, and special-purpose districts like water authorities, follow standards set by the **Governmental Accounting Standards Board (GASB)**, not the Financial Accounting Standards Board (FASB). Government-owned hospitals and public universities follow GASB too. Governments report for a different reason than businesses do. Instead of measuring profit, governmental reporting demonstrates **accountability**: it shows that public money was raised and spent in line with laws, budgets, and donor or grantor restrictions. FAR tests two foundational ideas, the **measurement focus and basis of accounting** used in each kind of statement and the choice of the right **fund** for an activity, and this chapter covers both. Budgetary accounting, encumbrances, fund balance classifications, and the full reporting model are tested in BAR.

The FAR references for this topic are the GASB Codification, GASB pronouncements, and, starting with the 2027 blueprint, the pronouncements of the National Council on Governmental Accounting (NCGA). The NCGA was GASB's predecessor, and its guidance remains in effect unless GASB has superseded it: its original pronouncements set out the basic principles of fund accounting and established the 60-day rule for property tax revenue discussed below.

## Fund Accounting {/* #fund-accounting */}

<Picture name="four-envelopes" />

A government runs many activities with money that comes with strings attached: a gas tax that may be spent only on roads, a bond issue that must pay for a new school, a trust held for retired employees. To show that each pool of money was used as required, governments use **fund accounting**. A **fund** is a fiscal and accounting entity with a **self-balancing set of accounts** that tracks the resources dedicated to a particular activity or objective. Fund accounting serves three purposes:

1. **Monitoring compliance** with legal and contractual requirements
2. **Tracking spending** by purpose
3. **Budgetary control** over appropriations

---

## Measurement Focus and Basis of Accounting {/* #measurement-focus-and-basis-of-accounting */}

Two terms describe how any set of governmental statements is prepared. The **measurement focus** is *what* is being measured: which resources the statement reports. The **basis of accounting** is *when* transactions are recognized. Governments use two combinations:

| Feature | Current Financial Resources Focus, Modified Accrual Basis | Economic Resources Focus, Accrual Basis |
|---|---|---|
| Used by | **Governmental funds** | **Proprietary funds**, **fiduciary funds**, and the **government-wide** statements |
| What is reported | Current financial assets and the liabilities they will be used to pay | All assets and liabilities, including capital assets and long-term debt |
| Revenue recognition | When **measurable and available** | When earned (exchange transactions) or when GASB's criteria for taxes and grants are met, with no availability test |
| Outflows | **Expenditures**, recognized when the fund liability is incurred | **Expenses**, recognized when incurred |
| Capital assets | Expenditure when acquired; not reported in the fund; no depreciation | Capitalized and depreciated |
| Long-term debt | Proceeds are an other financing source; the debt is not reported in the fund | Reported as a liability |
| Interest on long-term debt | Generally recognized when due | Accrued |

The current financial resources focus answers a narrow question: what resources does the fund have available to spend in the near term, and what near-term claims are there against them? That is why a governmental fund reports no buildings and no bonds payable. The economic resources focus answers the business-style question: what does the government own and owe, and what did its services cost this year?

<Picture name="fire-truck" />

Take one fire truck. On January 1, Year 1, Bear City pays \$200,000 for it from the General Fund. The truck should last ten years, with no residual value. The General Fund reports a \$200,000 expenditure in Year 1 and nothing after that, because a truck is not a resource the fund can spend. The government-wide statements report an asset that is used up over ten years, at \$20,000 of straight-line depreciation a year:

```drawing
id: FIG-FAR-00329
# One large year in the fund, or ten small ones government-wide
text: Columns for each year of the $200,000 fire truck. The General Fund reports a $200,000 expenditure in Year 1 and nothing in later years. The government-wide statements report $20,000 of depreciation expense in Year 1 and in each year through Year 10.
slide: far/15.10/truck/5
columns h=420 $
- (legend) gray Expenditure, General Fund
- (legend) green Depreciation, government-wide
- Year 1 | 200000 | 20000
- Year 2 | 0 | 20000
- Year 3 | 0 | 20000
- Years 4 to 10, // each year | 0 | 20000
[phone]
columns h=400 $
- (legend) gray Expenditure, General Fund
- (legend) green Depreciation, government-wide
- Year 1 | 200000 | 20000
- Years 2 to 10, // each year | 0 | 20000
```

<MultipleChoice id="MCQ-FAR-00778">

Grizzly County's motor pool rents vehicles to the county's police, public works, and parks departments and charges each department enough to recover the pool's costs. The county reports the motor pool in an internal service fund. What measurement focus and basis of accounting should Grizzly County use for the motor pool in its fund financial statements, respectively?

- [o] Economic resources; accrual
  > An internal service fund is a proprietary fund, and proprietary funds use the economic resources measurement focus and the accrual basis, as a business does.
- Current financial resources; modified accrual
  > This treats the motor pool as a governmental fund because its customers are governmental departments. Who the customers are does not change the fund's category: it is a proprietary fund.
- Economic resources; modified accrual
  > Modified accrual goes with the current financial resources focus of governmental funds. A fund that measures all economic resources recognizes them on the accrual basis.
- Current financial resources; accrual
  > The current financial resources focus is paired with the modified accrual basis in governmental funds. Proprietary funds measure all economic resources, including capital assets and long-term debt.

Proprietary funds, internal service funds as well as enterprise funds, report on the economic resources measurement focus and the accrual basis, so the motor pool capitalizes and depreciates its vehicles. Serving governmental departments matters only in the government-wide statements, where internal service fund activity is generally folded into governmental activities, which use the same focus and basis.

</MultipleChoice>

---

## Modified Accrual in Practice {/* #modified-accrual-in-practice */}

Under the modified accrual basis, **revenues** are recognized when they are **measurable and available**. *Available* means collectible within the current period or soon enough afterward to pay liabilities of the current period. For property taxes, "soon enough" means no more than **60 days** after year-end. For other revenues, each government sets and discloses its own availability period.

**Expenditures** are recognized when the related fund liability is incurred. The main exception is principal and interest on general long-term debt, which are generally recognized when **due**.

Bear City levies \$5,000,000 of property taxes for the current year. It expects \$4,800,000 to be collected during the year or within 60 days after year-end, \$150,000 to be collected 61 to 120 days after year-end, and \$50,000 to be uncollectible. In the General Fund:

```journal
Dr. Property taxes receivable[a]    5,000,000
    Cr. Allowance for uncollectible taxes[ca]   50,000
    Cr. Property tax revenue[r]              4,800,000
    Cr. Deferred inflows of resources[di]      150,000
```

The \$150,000 is not available at year-end, so it is reported as a **deferred inflow of resources**, not revenue. In the following year, when the taxes are collected and become available, Bear City recognizes them as revenue of that year:

```journal
Dr. Cash[a]                           150,000
    Cr. Property taxes receivable[a]           150,000
```

```journal
Dr. Deferred inflows of resources[di]  150,000
    Cr. Property tax revenue[r]                150,000
```

The government-wide statements use accrual accounting, which has no availability test. There, Bear City reports all \$4,950,000 of collectible taxes levied for the year (\$5,000,000 - \$50,000) as revenue of the current year.

```drawing
id: FIG-FAR-00330
# In the fund, revenue stops 60 days after year-end
text: A timeline of the current year and the start of the next. The $4,800,000 collected during the year or within 60 days after year-end is General Fund revenue of the current year. The $150,000 collected 61 to 120 days after year-end is a deferred inflow in the General Fund at year-end.
slide: far/15.10/tax/3
timeline 8..17.5 pad=0
- year gray 8..12 The current year
- year gray 12..17.5 The next year
- span green 8..14 Revenue of the current year
- span gray 14..16 Deferred inflow
- 14 w=320 Day 60 ;; $4,800,000 collected
- 16 w=300 Day 120 ;; $150,000 more
```

<MultipleChoice id="MCQ-FAR-00779">

Grizzly County levied \$8,000,000 of property taxes for its fiscal year ended December 31, Year 1. By year-end it had collected \$7,300,000. It expects to collect \$300,000 within the first 60 days of Year 2 and \$250,000 between March and June, Year 2, and it does not expect to collect the remaining \$150,000. What amount should Grizzly County report as property tax revenue in its General Fund for Year 1?

- \$7,300,000
  > This counts only the taxes collected by year-end, as the cash basis would. Under modified accrual, taxes collected within 60 days after year-end are also available.
- [o] \$7,600,000
  > The taxes collected during the year (\$7,300,000) and those expected within 60 days after year-end (\$300,000) are measurable and available.
- \$7,850,000
  > This is all the collectible taxes, the revenue the government-wide statements report on the accrual basis. In the General Fund, the \$250,000 collected after 60 days is not available and is a deferred inflow of resources.
- \$8,000,000
  > This is the gross levy. The \$150,000 the county does not expect to collect goes to an allowance for uncollectible taxes and is never revenue.

Under modified accrual, property tax revenue is recognized in the year for which the taxes are levied, to the extent it is measurable and available, which for property taxes means collected within the year or no more than 60 days after it: \$7,300,000 + \$300,000 = \$7,600,000. The \$250,000 expected later in Year 2 is a deferred inflow until it becomes available.

```journal
Dr. Property taxes receivable[a] 8,000,000
    Cr. Allowance for uncollectible taxes[ca] 150,000
    Cr. Property tax revenue[r] 7,600,000
    Cr. Deferred inflows of resources[di] 250,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00780">

Bear City pays its general obligation bonds from its General Fund. On January 1, Year 1, \$4,000,000 of the bonds were outstanding. They bear 6% interest, payable each April 1 and October 1, and \$200,000 of principal is due each October 1. The city paid all amounts due in Year 1 on time. What amount should Bear City report in its General Fund as expenditures for the bonds for its year ended December 31, Year 1?

- \$237,000
  > This is the interest expense the government-wide statements report on the accrual basis, nine months on \$4,000,000 and three months on \$3,800,000. The General Fund uses modified accrual, which reports interest when due and repayments of principal as expenditures.
- \$240,000
  > This leaves out the \$200,000 of principal. The bonds are not a liability of the General Fund, so repaying their principal is an expenditure of the fund.
- [o] \$440,000
  > The two interest payments of \$120,000 each (\$4,000,000 × 6% × 6/12) and the \$200,000 of principal, all due and paid in Year 1.
- \$497,000
  > This also accrues \$57,000 of interest for October through December (\$3,800,000 × 6% × 3/12). Interest on general long-term debt is generally recognized when due, and that interest is not due until April 1, Year 2.

Under modified accrual, principal and interest on general long-term debt are generally recognized as expenditures when they are due. In Year 1, interest of \$120,000 was due on April 1 and again on October 1, and \$200,000 of principal was due on October 1: \$120,000 + \$120,000 + \$200,000 = \$440,000. The interest that accrued after October 1 is not due until April 1, Year 2, so the General Fund does not report it for Year 1; the government-wide statements, on the accrual basis, do.

```drawing
id: FIG-FAR-01515
# The General Fund reports what came due in Year 1
text: A timeline. April 1: $120,000 of interest. October 1: $120,000 of interest and $200,000 of principal. April 1: Next payment. A period: Due: $440,000. A period: Interest not yet due.
timeline 0..17 pad=0
- year gray 0..12 Year 1
- year gray 12..17 Year 2
- 3 w=300 April 1 ;; $120,000 of interest
- 9 w=420 October 1 ;; $120,000 of interest // and $200,000 of principal
- 15 w=300 April 1 ;; Next payment
- span green 0..9 Due: $440,000
- span gray 9..15 Interest not yet due
```

</MultipleChoice>

### Property Taxes Collected in Advance {/* #property-taxes-collected-in-advance */}

<Picture name="early-tax" />

Property taxes are revenue of the year **for which they are levied**, whenever the cash arrives. The governmental funds and the government-wide statements share this rule; where they differ is the availability test, which the funds apply and the government-wide statements do not. Many governments mail their tax bills before the year the taxes are meant to finance, and some owners pay early. Taxes collected before the year for which they are levied are not yet revenue in either view. Both report them as a **deferred inflow of resources** until that year begins.

Suppose Bear City mails its Year 2 tax bills in November, Year 1, and owners pay \$300,000 of them by December 31, Year 1. The General Fund records the cash this way, and the government-wide statements report the same deferred inflow:

```journal
Dr. Cash[a]                             300,000
    Cr. Deferred inflows of resources[di]      300,000
```

In Year 2, the year for which the taxes were levied, Bear City reclassifies the \$300,000 as property tax revenue in both views. A deferred inflow for taxes paid early is easy to confuse with the one for taxes not yet available. The first appears in both views and arises before the levy year; the second appears only in the governmental funds and arises after it.

<MultipleChoice id="MCQ-FAR-00781">

Grizzly County levied \$6,000,000 of property taxes for its fiscal year ended December 31, Year 1, and expects \$100,000 of them to be uncollectible. It collected \$5,500,000 by year-end and expects to collect \$250,000 in the first 60 days of Year 2 and \$150,000 later in Year 2. In December, Year 1, owners also paid \$120,000 of Year 2 taxes. What amount should Grizzly County report as property tax revenue in its government-wide statement of activities for Year 1?

- \$5,750,000
  > This applies the 60-day availability test, which belongs to the General Fund's modified accrual basis. The government-wide statements use the accrual basis, which has no availability test.
- [o] \$5,900,000
  > This is all of the collectible Year 1 levy, \$6,000,000 less the \$100,000 the county does not expect to collect, whenever the cash arrives.
- \$6,000,000
  > This is the gross levy. The \$100,000 the county does not expect to collect goes to an allowance for uncollectible taxes and is never revenue.
- \$6,020,000
  > This adds the \$120,000 paid early for Year 2. Taxes collected before the year for which they are levied are a deferred inflow of resources, not revenue, in both views.

The government-wide statements use the economic resources focus and the accrual basis, so property taxes are revenue of the year for which they are levied, net of the amount not expected to be collected, with no availability test: \$6,000,000 - \$100,000 = \$5,900,000. The \$120,000 paid early is a deferred inflow of resources at December 31, Year 1, and becomes revenue of Year 2. In the General Fund, Year 1 revenue would be \$5,750,000, because the \$150,000 expected after 60 days is not yet available.

</MultipleChoice>

### Liabilities That Are Not Yet Due {/* #liabilities-that-are-not-yet-due */}

<Picture name="hammock" />

The when-due rule for bond principal and interest is one case of a broader GASB principle. A governmental fund reports a liability, and the matching expenditure, only to the extent the liability will be paid from the fund's current financial resources, and a government is normally expected to use those resources for liabilities that have **matured**, meaning they have come due for payment. The same rule therefore covers **claims and judgments**, **compensated absences** such as unused vacation, and similar long-term obligations. The fund reports what came due during the year, including any amount due but still unpaid at year-end, such as vacation pay owed to an employee who retired in December. The rest waits for the years it comes due. The government-wide statements, on the accrual basis, report the whole obligation as an expense and a liability when it is incurred.

Suppose a court orders Bear City in Year 1 to pay \$900,000 to settle a claim, in three yearly installments of \$300,000, the first due and paid in December, Year 1. The General Fund reports a \$300,000 expenditure for Year 1 and no liability. Governmental activities report a \$900,000 expense and a \$600,000 liability at year-end.

```drawing
id: FIG-FAR-00331
# The fund reports only the installment that has come due
text: Two bars of the $900,000 settlement at the end of Year 1. The General Fund reports a $300,000 expenditure, and the $600,000 due in Years 2 and 3 is left out. Government-wide, the $300,000 paid and the $600,000 still owed, a liability, are both part of the $900,000 expense.
slide: far/15.10/due/2
stack max=900000 The General Fund, Year 1
- green 300000 $300,000 ;; Expenditure
- (hatch) 600000 $600,000 ;; Not reported until it is due
stack max=900000 Government-wide: a $900,000 expense in Year 1
- green 300000 $300,000 ;; Paid
- gray 600000 $600,000 ;; A liability
```

<Picture name="calendar" />

The rule has one exception, and it runs the other way. When a government has provided resources to a **debt service fund** during the year for principal and interest due early in the next year, a short period of no more than a month, it may report the expenditure and the liability in the year it provided the resources. The choice is optional, and it does not reach payments due later in the next year, even if their resources are already in the fund.

<MultipleChoice id="MCQ-FAR-00782">

In Year 1, a court ordered Grizzly County to pay \$1,200,000 to settle a claim in four yearly installments of \$300,000. The first was due and paid from the General Fund on December 15, Year 1, and the others are due each December 15 from Year 2 through Year 4. Ignore the time value of money. What amounts should Grizzly County report for the judgment as General Fund expenditures and as expenses of governmental activities in its government-wide statement of activities for Year 1, respectively?

- \$300,000; \$300,000
  > This applies the when-due rule in the government-wide statements too. They use the accrual basis, so the whole judgment is an expense of the year the loss is incurred.
- \$300,000; \$900,000
  > The \$900,000 is the liability governmental activities report at year-end, after the first installment is paid. The expense for Year 1 is the whole \$1,200,000 judgment.
- [o] \$300,000; \$1,200,000
  > The General Fund reports only the installment that came due in Year 1. Governmental activities report the whole judgment as an expense when it is incurred.
- \$1,200,000; \$1,200,000
  > This puts the General Fund on the accrual basis. A governmental fund reports a judgment only as its installments come due, because only matured amounts are paid from current financial resources.

Under modified accrual, claims and judgments become fund liabilities and expenditures only as they mature: here the \$300,000 due and paid on December 15, Year 1. The other \$900,000 is not due until Years 2 through 4, so the General Fund does not report it yet. The government-wide statements use the accrual basis: Grizzly County reports the whole \$1,200,000 as an expense of Year 1 and, after paying the first installment, a \$900,000 liability of governmental activities.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00783">

Bear City recognizes debt service expenditures early whenever GASB standards allow it. In December, Year 1, its General Fund transferred \$750,000 to its debt service fund for two payments of bond principal and interest: \$500,000 due January 10, Year 2, and \$250,000 due April 1, Year 2, including \$37,500 of interest that accrued in Year 1. What amount should the debt service fund report as liabilities for the bonds at its fiscal year-end, December 31, Year 1?

- \$0
  > This applies the when-due rule without the exception. The fund already held the resources for the payment due January 10, only 10 days after year-end, so Bear City may recognize it in Year 1, and its policy is to do so.
- [o] \$500,000
  > The January 10 payment is due early in the next year, and its resources were in the debt service fund at year-end, so Bear City may report it as a Year 1 expenditure and liability.
- \$537,500
  > This also accrues the \$37,500 of interest on the April 1 payment that built up during Year 1. The government-wide statements accrue interest as it builds up, but in the fund the exception covers only payments due early in the next year, no more than a month after year-end.
- \$750,000
  > This recognizes the April 1 payment because its resources were also transferred. The exception is limited to payments due no more than a month after year-end, and April 1 is three months away.

A governmental fund generally reports principal and interest on general long-term debt when they are due. The exception: if resources were provided to the debt service fund during the year for a payment due early in the next year, no more than a month later, the government may report the expenditure and the liability in the current year. The January 10 payment qualifies, so the fund reports a \$500,000 liability. The April 1 payment is due too far into Year 2, so the fund reports it when it is due, even though its resources are already there.

```drawing
id: FIG-FAR-01516
# Only the January payment is close enough to report early
text: A timeline. December: Receives $750,000. December 31: Year-end. January 10: $500,000 due. January 31: One month later. April 1: $250,000 due: too late. A period: Year 1, if it chooses.
timeline 0..4 pad=110
- 0 w=340 December ;; Receives $750,000
- 1 w=300 December 31 ;; Year-end
- 1.33 ^ w=340 January 10 ;; $500,000 due
- 2 w=300 January 31 ;; One month later
- 4 w=340 April 1 ;; $250,000 due: // __=yellow too late__
- span green 1..2 Year 1, if it chooses
```

</MultipleChoice>

---

## Accrual Accounting in Proprietary and Fiduciary Funds {/* #accrual-accounting-in-proprietary-and-fiduciary-funds */}

Proprietary funds operate like businesses within the government, and fiduciary funds hold resources for others. Both use the **economic resources** measurement focus and the **accrual** basis, so their accounting looks much like a company's.

Polar Valley Water Utility, an enterprise fund of Grizzly County, bills customers \$3,000,000 for water services and buys a new water treatment facility for \$8,000,000:

```journal
Dr. Accounts receivable[a]          3,000,000
    Cr. Charges for services (operating revenue)[r]   3,000,000
```

```journal
Dr. Capital assets (water treatment facility)[a]  8,000,000
    Cr. Cash[a]                                  8,000,000
```

At year-end, the utility records depreciation of \$400,000:

```journal
Dr. Depreciation expense[x]            400,000
    Cr. Accumulated depreciation[ca]               400,000
```

Compare a governmental fund. If Grizzly County built a new courthouse through a capital projects fund, the fund would report the \$8,000,000 as an **expenditure**, report no capital asset, and record no depreciation. The courthouse would appear, and be depreciated, only in the government-wide statements.

<MultipleChoice id="MCQ-FAR-00784">

Polar Valley Water Utility, an enterprise fund of Grizzly County, had the following transactions in Year 1:

| Transaction | Amount |
|---|---:|
| Water bills sent to customers | \$3,000,000 |
| Salaries, power, and chemicals, incurred and paid | 1,200,000 |
| Equipment bought for cash on January 2 (six-year life, no salvage value, straight-line) | 600,000 |
| Revenue bonds issued at par on July 1, 5% interest payable each January 1 and July 1 | 2,000,000 |
| Repayment of an interest-free advance from the county's General Fund | 300,000 |

What amount should the utility report as total expenses for Year 1 in its statement of revenues, expenses, and changes in fund net position?

- \$1,300,000
  > This leaves out the \$50,000 of interest accrued from July 1 to December 31. Recognizing interest on long-term debt when it is due is a governmental fund rule; an enterprise fund accrues it.
- [o] \$1,350,000
  > Operating costs of \$1,200,000, depreciation of \$100,000 (\$600,000 ÷ 6), and accrued interest of \$50,000 (\$2,000,000 × 5% × 6/12).
- \$1,650,000
  > This treats repaying the General Fund's advance as an expense. Repaying a liability reduces cash and the liability; it is not an expense.
- \$1,850,000
  > This expenses the \$600,000 cost of the equipment, much as a governmental fund reports a capital outlay expenditure. An enterprise fund capitalizes the equipment and depreciates it.

An enterprise fund uses the economic resources measurement focus and the accrual basis, like a business. It capitalizes the equipment and records \$100,000 of depreciation, accrues six months of interest on the bonds, and treats the bond proceeds and the repayment of the advance as changes in liabilities, not as revenues or expenses: \$1,200,000 + \$100,000 + \$50,000 = \$1,350,000. The \$3,000,000 of water bills is operating revenue.

```drawing
id: FIG-FAR-01517
# What the utility paid or received is not its expense
text: A table. Salaries, power, and chemicals, Cash in Year 1: $1,200,000; Expense: $1,200,000. Equipment: one of six years, Cash in Year 1: 600,000; Expense: 100,000. Bonds: six months of interest, Cash in Year 1: 2,000,000; Expense: 50,000. Advance repaid, Cash in Year 1: 300,000; Expense: None. Total expenses, Expense: $1,350,000.
table | Cash in Year 1 | Expense
- Salaries, power, and chemicals | $1,200,000 | $1,200,000
- Equipment: one of six years | 600,000 | __100,000__
- Bonds: six months of interest | 2,000,000 | __50,000__
- Advance repaid | 300,000 | None
- (total) Total expenses | | $1,350,000
[phone]
table | Cash | Expense
- Salaries, power, chemicals | $1,200,000 | $1,200,000
- Equipment | 600,000 | __100,000__
- Bonds | 2,000,000 | __50,000__
- Advance | 300,000 | None
- (total) Total | | $1,350,000
```

</MultipleChoice>

---

## The Three Fund Categories {/* #the-three-fund-categories */}

Governments group their funds into three categories, each with its own fund types:

```mermaid
%% FIG-FAR-00332
graph TD
    A[Government Funds] --> B[Governmental Funds]
    A --> C[Proprietary Funds]
    A --> D[Fiduciary Funds]
    B --> B1["GRaSPP<br/>General<br/>Special Revenue<br/>Debt Service<br/>Capital Projects<br/>Permanent"]
    C --> C1["SE<br/>Internal Service<br/>Enterprise"]
    D --> D1["CIPPOE<br/>Custodial<br/>Investment Trust<br/>Private Purpose Trust<br/>Pension Trust<br/>Other Employee Benefits Trust"]
```

The mnemonics **GRaSPP** (governmental), **SE** (proprietary), and **CIPPOE** (fiduciary) are a quick way to remember the fund types. GASB treats pension and other employee benefit trust funds as a single fund type, so its official count is eleven: five governmental, two proprietary, and four fiduciary.

### Governmental Funds (GRaSPP) {/* #governmental-funds-graspp */}

Governmental funds account for the government's general activities, which are financed mainly by taxes and grants.

| Fund | Purpose |
|---|---|
| **General Fund** | All resources not required to be reported in another fund; every government has exactly one |
| **Special Revenue Fund** | Proceeds of specific revenue sources that are restricted or committed to a specified purpose other than debt service or capital projects (for example, a gas tax for road maintenance) |
| **Debt Service Fund** | Resources restricted, committed, or assigned to pay principal and interest on general long-term debt |
| **Capital Projects Fund** | Resources restricted, committed, or assigned to capital outlays, such as acquiring or constructing capital facilities and other capital assets (other than those of proprietary or trust funds) |
| **Permanent Fund** | Resources legally restricted so that only earnings, not principal, may be used to support the government's own programs (for example, a cemetery perpetual-care endowment) |

<MultipleChoice id="MCQ-FAR-00785">

The state awards Bear City a \$2,000,000 grant that may be spent only to build a new branch library for the city. In which of the following funds should Bear City report the grant?

- [o] Capital projects fund
  > Resources restricted to acquiring or constructing a capital facility, such as a library branch, are reported in a capital projects fund.
- General fund
  > The general fund reports resources that are not required to be reported in another fund. This grant is restricted to a capital project.
- Private-purpose trust fund
  > A private-purpose trust fund holds resources in trust for individuals, private organizations, or other governments. The library will be the city's own facility, so the grant belongs in a governmental fund.
- Special revenue fund
  > A special revenue fund reports revenue restricted to purposes other than debt service or capital projects. Building a library is a capital project.

Each governmental fund type is defined by what its resources may be used for. Resources restricted, committed, or assigned to acquiring or constructing capital facilities belong in a capital projects fund. A special revenue fund holds specific revenue sources restricted to other purposes, such as running the library once it is built, and a restriction imposed by the grantor does not turn the grant into a trust for others.

</MultipleChoice>

### Proprietary Funds (SE) {/* #proprietary-funds-se */}

Proprietary funds account for business-type activities financed mainly by user charges.

| Fund | Purpose |
|---|---|
| **Internal Service Fund** | Provides goods or services to **other departments** of the government, on a cost-reimbursement basis (for example, a motor pool, central IT, or printing) |
| **Enterprise Fund** | Provides goods or services to the **general public** for a fee (for example, water, sewer, and electric utilities, airports, and toll roads) |

<Picture name="water-company" />

An activity **must** be reported as an enterprise fund if any one of three criteria is met: it is financed with debt secured solely by a pledge of the net revenues from its fees and charges; laws or regulations require its costs, including capital costs, to be recovered through fees; or its pricing policies set fees to recover its costs, including capital costs.

<MultipleChoice id="MCQ-FAR-00786">

Bear City charges fees for four activities. Which of the following activities must Bear City report in an enterprise fund?

- A golf course whose fees are set to cover only its operating costs
  > Fees set to recover operating costs alone do not trigger the requirement; the pricing policy must aim to recover capital costs too. Bear City may still choose an enterprise fund, because the golf course charges the public.
- A print shop that charges city departments for the cost of its work
  > A print shop that serves other departments on a cost-reimbursement basis is reported in an internal service fund, not an enterprise fund.
- [o] A parking garage financed by bonds secured only by its fees
  > Debt secured solely by a pledge of the net revenues from an activity's fees and charges is one of the three criteria that require an enterprise fund.
- A swimming pool whose admission fees cover half of its costs
  > A pool that relies on taxes for half its costs meets none of the three criteria. Bear City may report it in the General Fund or, because it charges the public, choose an enterprise fund.

An activity that charges external users for goods or services may be reported in an enterprise fund, and it must be if any one of three criteria is met: it is financed with debt secured solely by a pledge of the net revenues from its fees and charges; laws or regulations require its costs, including capital costs, to be recovered through fees; or its pricing policies set fees to recover its costs, including capital costs. Only the parking garage meets a criterion. The print shop sells to other departments, so it belongs in an internal service fund.

</MultipleChoice>

#### Internal Service or Enterprise Fund {/* #internal-service-or-enterprise-fund */}

An internal service fund and an enterprise fund can do the same kind of work. Both charge for goods or services, and both use the economic resources focus and the accrual basis. What separates them is who the customers are. An internal service fund may serve other governments as well as the government's own departments, on a cost-reimbursement basis, but only if the reporting government itself is the **predominant participant** in the activity. If outside customers predominate, the activity is reported in an **enterprise fund**, even when it charges them only enough to recover its costs.

Grizzly County's printing office prints forms and reports for county departments. In Year 1 it began selling printing at cost to five towns and the local school district, which together bought 30% of its output. The county is still the predominant participant, so the internal service fund remains the right choice. If the outside governments came to buy most of the office's work, the county would report the office in an enterprise fund instead. The choice matters beyond the fund statements: an internal service fund is generally folded into governmental activities in the government-wide statements, while an enterprise fund is reported in business-type activities.

```drawing
id: FIG-FAR-00333
# The county still buys most of the printing
text: Ten blocks for the printing office's output. The county's own departments buy 70% of it, seven blocks, and the towns and the school district buy 30%, three blocks. The county is the predominant participant, so the office stays in an internal service fund.
slide: far/15.11/customers/4
[left 32]
image print-shop 1:1 w=420
[right]
blocks 10 ;; County departments: 70% | Other governments: 30%
- green 7
- gray 3
text Still __an internal service fund__
```

<MultipleChoice id="MCQ-FAR-00787">

Bear City's information technology department provides computing services on a cost-reimbursement basis. In Year 1 it billed \$2,000,000: \$600,000 to the city's own departments and \$1,400,000 to four neighboring towns, which are separate governments. The department's equipment cost \$3,000,000. In which of the following funds should Bear City report the department?

- [o] Enterprise fund
  > The towns buy 70% of the department's services, so Bear City is not the predominant participant, and the activity is reported in an enterprise fund.
- Custodial fund
  > A custodial fund holds resources that belong to others. The fees the towns pay belong to Bear City, in return for the services it provides.
- General fund
  > The general fund reports resources not required to be reported elsewhere. An activity that sells services at cost mainly to outside governments is reported in an enterprise fund.
- Internal service fund
  > An internal service fund may serve other governments, but only if the reporting government is the predominant participant. Here the towns buy most of the services.

An internal service fund reports an activity that provides goods or services to the government's own departments, and possibly to other governments, on a cost-reimbursement basis, but only when the government itself is the predominant participant. Bear City's departments account for \$600,000 of the \$2,000,000 billed, or 30%, so the towns predominate, and the department is reported in an enterprise fund. In the government-wide statements it is then part of business-type activities.

</MultipleChoice>

### Fiduciary Funds (CIPPOE) {/* #fiduciary-funds-cippoe */}

Fiduciary funds account for resources the government holds **in a trust or custodial capacity** for others. Because the resources belong to others, fiduciary funds are **excluded** from the government-wide statements.

| Fund | Purpose |
|---|---|
| **Custodial Fund** | Resources held for other parties that are not held in a qualifying trust (for example, taxes collected on behalf of other governments) |
| **Investment Trust Fund** | The external portion of investment pools the government manages, held in a qualifying trust for other governments |
| **Private-Purpose Trust Fund** | Trust arrangements whose principal and income benefit individuals, private organizations, or other governments (for example, escheat property held in trust for its owners) |
| **Pension Trust Fund** | Resources held in trust for employee pension plans |
| **Other Employee Benefit Trust Fund** | Resources held in trust for other postemployment benefit (OPEB) plans and similar plans |

Fiduciary funds use the accrual basis, but they report no revenues or expenses, because the money is not the government's. What comes in is an **addition**, and what goes out is a **deduction**. One payment can therefore appear in two funds under two names. When Grizzly County's General Fund pays \$2,000,000 into the trust for its employees' pensions, the General Fund reports an expenditure:

```journal
Dr. Expenditures (pension contributions)[xp]    2,000,000
    Cr. Cash[a]                                       2,000,000
```

The pension trust fund reports an addition for the same \$2,000,000, and later a deduction when it pays a retired employee:

```journal
Dr. Cash[a]                                     2,000,000
    Cr. Additions (employer contributions)[add]       2,000,000
```

An investment pool often mixes the government's own money with money that belongs to other governments. Suppose Grizzly County invests \$40,000,000 together in one qualifying trust, \$28,000,000 of its own and \$12,000,000 that belongs to school districts. Only the \$12,000,000, the external portion, is reported in an investment trust fund. The county's own \$28,000,000 stays in the county funds that put it in.

<MultipleChoice id="MCQ-FAR-00788">

Grizzly County administers a pension plan for its employees. The plan's assets are held in a qualifying trust, and the county reports them in a pension trust fund. Where should Grizzly County report the net position of the pension trust fund in its basic financial statements?

- In governmental activities in the government-wide statements
  > Fiduciary funds are excluded from the government-wide statements. The plan's assets are held in trust for the employees and cannot be used to support the county's programs.
- [o] In the fiduciary fund statements only
  > Fiduciary funds hold resources for others, so they appear only in the fiduciary fund statements and are left out of the government-wide statements.
- In business-type activities in the government-wide statements
  > Business-type activities are mainly the county's enterprise funds, which charge the public for services. A pension trust fund is a fiduciary fund, excluded from the government-wide statements.
- In the governmental fund statements, beside the General Fund
  > Governmental funds account for the county's own general activities, financed mainly by taxes and grants. A pension trust fund is a fiduciary fund, reported with the other fiduciary funds.

Because fiduciary resources belong to others, here the employees in the pension plan, a government reports its fiduciary funds only in the fiduciary fund statements. The government-wide statements, which show the governmental and business-type activities of the government itself, exclude them.

</MultipleChoice>

---

## Choosing the Right Fund {/* #choosing-the-right-fund */}

A government should use the **General Fund** unless a law, contract, GASB standard, or sound financial administration calls for a separate fund. NCGA guidance adds that it should establish only the minimum number of funds consistent with its legal and operating requirements. The exam often describes an activity and asks which fund records it:

| Activity | Fund |
|---|---|
| Police and fire department salaries | General Fund |
| A state gas tax that must be spent on road maintenance | Special Revenue Fund |
| Resources set aside to pay principal and interest on general obligation bonds | Debt Service Fund |
| Constructing a new city hall with bond proceeds | Capital Projects Fund |
| An endowment whose earnings maintain a public cemetery | Permanent Fund |
| A municipal water utility that charges residents for service | Enterprise Fund |
| A central motor pool that charges other departments for vehicle use | Internal Service Fund |
| Property taxes the county collects for the school district | Custodial Fund |
| A trust for city employees' retirement benefits | Pension Trust Fund |
| Unclaimed (escheat) property the state holds in trust for its owners | Private-Purpose Trust Fund |

<Picture name="library-gift" />

Two contrasts trip up candidates. A **permanent fund** holds the government's own resources, such as a donor's gift, when only the earnings may be spent, while a **private-purpose trust fund** holds resources in trust for others. Older materials often give a scholarship trust as the classic private-purpose trust, but under GASB fiduciary fund rules, gifts a government receives come from voluntary nonexchange transactions, which are never fiduciary activities. A donated scholarship fund therefore goes in a governmental fund: a permanent fund when only the earnings may be spent, or a special revenue fund when the gift itself may be. An **internal service fund** sells to other departments, while an **enterprise fund** sells to the public.

For an activity that is not in the table, two questions narrow the choice to one of the three categories. After that, the fund's purpose decides:

```drawing
id: FIG-FAR-00334
# Two questions find the category
text: Two questions, in order. Does the money belong to others, held in trust or in custody? If so, it goes in a fiduciary fund. Is the activity financed mainly by user charges? If so, it goes in a proprietary fund. If neither, it goes in a governmental fund, and the purpose of the money decides which one.
slide: far/15.11/kinds/3
fork
- Is the money held for others? ;; In trust, or in custody | Yes > Fiduciary fund
- Do user charges mainly pay for it? | Yes > Proprietary fund
- (end) A governmental fund
```

San Francisco's [annual report](https://api.sf.gov/documents/71081/CCSF_ACFR_FY2026.pdf) for the year ended June 30, 2026, has nearly every kind of fund, and each goes with something you can point to in the city. The shop that maintains the city's vehicles bills the departments. State gas taxes are restricted to streets and highways, and \$41.2 billion is restricted for the pensions of the city's employees. Gifts that people left to the city are in a permanent fund, because only what they earn may be spent.

```drawing
id: FIG-FAR-00335
# Four of San Francisco's funds
text: Four activities of the City and County of San Francisco and the fund that reports each. The airport is an enterprise fund. The shop that maintains the city's vehicles is an internal service fund. State gas taxes for streets are in a special revenue fund. The employees' retirement system is a pension trust fund.
slide: far/15.11/real
cards h=230
- ![plane] The airport ;; Enterprise
- ![motor-pool] The vehicle shop ;; Internal service
- ![paving] Gas taxes ;; Special revenue
- ![retired] Employee pensions ;; Pension trust
```

A fee alone does not settle the question. San Francisco's six public golf courses charge players, and yet the city reports them in a special revenue fund. A government may use an enterprise fund for any activity that charges the public a fee, but it must use one only when the activity meets one of the three criteria above.

One project can also use several funds, because each part of it has a purpose of its own. When Bear City builds a fire station with bond proceeds, paying the builder, repaying the bonds, and paying the firefighters are in three different funds:

```drawing
id: FIG-FAR-01695
# One fire station, three funds
text: Three things that happen with a new fire station, and the fund for each. Bond money pays the builder in a capital projects fund. The bonds are paid back in a debt service fund. The firefighters are paid from the General Fund.
slide: far/15.11/purpose/3
cards h=230
- ![excavator] The building work ;; Capital projects
- ![city-bond] Paying back the bonds ;; Debt service
- ![fire-station] The firefighters' pay ;; General Fund
```

None of the three funds reports the station as an asset or the bonds as a liability. Only the government-wide statements do.

Two cases with a new building are easy to get wrong. A state grant that may be spent only to build a library sounds like special revenue, since it has one restricted purpose. But that purpose is to build, so it goes in a **capital projects fund**. And when a water utility builds a new plant, the plant and the debt that pays for it stay in the utility's own **enterprise fund**, because a proprietary fund reports its own capital assets and long-term debt.

<MultipleChoice id="MCQ-FAR-00789">

A resident gives Bear City \$1,500,000 of investments. The gift agreement requires the city to keep the principal intact and to spend the investment earnings only on books for the city's public library. In which of the following funds should Bear City report the gift?

- General fund
  > The general fund reports resources that are not required to be reported in another fund. Resources legally restricted so that only their earnings may be spent belong in a permanent fund.
- Private-purpose trust fund
  > A private-purpose trust fund holds resources in trust for others. A gift the city receives comes from a voluntary nonexchange transaction, which GASB fiduciary fund rules never treat as a fiduciary activity, and the library is the city's own program.
- Special revenue fund
  > A special revenue fund holds restricted resources that will be spent for the specified purpose. Here the principal may never be spent; only its earnings may.
- [o] Permanent fund
  > The principal must be kept intact, and only the earnings may be spent, on a program of the city itself. That is what a permanent fund reports.

Two questions sort out the fund: whose resources are they, and may the principal be spent? A gift the city receives is its own resource, so it goes in a governmental fund, never a fiduciary fund; GASB fiduciary fund rules exclude voluntary nonexchange transactions such as donations from fiduciary activities. When only the earnings may be spent, as here, that governmental fund is a permanent fund. Had the donor let the city spend the gift itself on library books, it would be a special revenue fund.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00790">

Grizzly County collects property taxes for the Grizzly School District, a separate government, along with its own taxes. It holds the school district's share until it remits it each month, and no trust agreement covers the money. In which of the following funds should Grizzly County report the taxes it collects for the school district?

- General fund
  > The general fund reports the county's own resources that are not required to be reported elsewhere. These taxes belong to the school district; the county only holds them.
- Private-purpose trust fund
  > A private-purpose trust fund can benefit another government, but only under a trust arrangement. Resources held for others outside a qualifying trust go in a custodial fund.
- Special revenue fund
  > A special revenue fund reports the government's own revenue restricted to a purpose. The school district's taxes are not Grizzly County's revenue at all.
- [o] Custodial fund
  > The county holds the taxes for another government, outside a qualifying trust, until it passes them on. That is what a custodial fund reports.

A government that holds resources for others reports them in a fiduciary fund. When the resources are not held in a qualifying trust, as with taxes a county collects for a school district and remits each month, the fund is a custodial fund. The taxes are not the county's revenue, so they do not belong in any of its governmental funds.

</MultipleChoice>

### Special Assessment Projects {/* #special-assessment-projects */}

<Picture name="new-sidewalk" />

Some capital improvements benefit only one neighborhood: new sidewalks, streetlights, or sewer lines along a few streets. A government often charges their cost to the owners of the property that benefits, through **special assessments**, and finances the work with special assessment bonds that the assessments repay. Such a project has two phases, and they can land in different funds.

The construction is reported like any other capital improvement, usually in a capital projects fund. The fund for the debt service depends on whether the government is **obligated in some manner** for the debt:

| Government's obligation for the debt | Debt service reported in | The debt in the government-wide statements |
|---|---|---|
| Obligated in some manner (for example, it must cover delinquent assessments from its own resources) | Debt service fund | Reported as a liability |
| Not obligated in any manner | Custodial fund | Not reported; disclosed in the notes |

"Obligated in some manner" is read broadly. It covers almost any promise to step in if the assessments fall short, so most special assessment debt is serviced through a debt service fund and reported as general long-term debt. Only when the government has no obligation at all, for example because the law bars it from paying the bonds, is its role limited to collecting the assessments and passing them to the bondholders. It then acts as an agent for the property owners and the bondholders, and a custodial fund, which holds resources for others, reports the debt service.

<MultipleChoice id="MCQ-FAR-00791">

Grizzly County built sidewalks financed by special assessment bonds that the owners of the benefiting properties repay through assessments. State law bars the county from paying the bonds, and it is not obligated in any manner for them. In which fund should Grizzly County report the collection of the assessments and the payments to the bondholders?

- Capital projects fund
  > This fund reports the construction of the sidewalks. Collecting the assessments and paying the bondholders is the debt service phase, which is reported elsewhere.
- Debt service fund
  > A debt service fund reports special assessment debt service only when the government is obligated in some manner for the debt. Grizzly County is not.
- [o] Custodial fund
  > The county is not obligated in any manner for the bonds, so it only collects the assessments and passes them on, as an agent for others.
- Special revenue fund
  > A special revenue fund reports the government's own revenue restricted to a purpose. The assessments go to the bondholders, not to the county's programs.

A special assessment project has two phases. The construction is reported like other capital improvements, here in a capital projects fund. The debt service depends on the government's obligation: when it is obligated in some manner, it reports the debt service in a debt service fund and the bonds as a liability. When it is not obligated in any manner, its role is limited to collecting the assessments and paying the bondholders, so it reports the debt service in a custodial fund and only discloses the bonds.

</MultipleChoice>

---

## Government-Wide and Fund Financial Statements {/* #government-wide-and-fund-financial-statements */}

<Picture name="government" />

Under **GASB Statement No. 34 (GASB 34)**, a government's basic financial statements present two views of the same government.

The **government-wide statements** (the statement of net position and the statement of activities) report the government as a whole using the **economic resources** focus and **accrual** basis. They separate **governmental activities** from **business-type activities** and exclude fiduciary funds. Internal service funds, although they are proprietary funds, are generally folded into governmental activities, because they mainly serve governmental departments.

The **fund financial statements** report each fund category using its own measurement focus: governmental funds on the current financial resources focus and modified accrual basis, and proprietary and fiduciary funds on the economic resources focus and accrual basis.

Because governmental funds and governmental activities are measured differently, the government must **reconcile** them. The reconciling items come straight from the measurement focus table above: capital assets (expenditures in the funds, depreciated assets government-wide), long-term debt (an other financing source in the funds, a liability government-wide), accrued interest, and revenues deferred in the funds because they were not available.

San Francisco shows how far apart the two views can be. On June 30, 2026, its General Fund had \$1.1 billion that was not set aside for anything. On the same day, the government-wide statements showed a \$2.3 billion deficit in the unrestricted net position of governmental activities. Both are right: the second also counts what the city owes later, such as pensions and retirees' health care. Total net position of governmental activities was still a positive \$6.4 billion, and the city's [annual report](https://api.sf.gov/documents/71081/CCSF_ACFR_FY2026.pdf) reconciles it to the \$7.1 billion of fund balances in all of the governmental funds:

```drawing
id: FIG-FAR-00336
# From San Francisco's fund balances to its net position
text: A running total in billions of dollars at June 30, 2026. Fund balances of all governmental funds are $7.1 billion. Capital assets add $8.3 billion. Long-term liabilities take off $6.5 billion, pensions $1.3 billion, and retirees' health care $2.0 billion. Other items add $0.8 billion. The net position of governmental activities is $6.4 billion.
slide: far/15.10/gap/2
bridge h=420 $
- (start) Fund // balances | 7.1
- Capital // assets | +8.3
- Long-term // liabilities | -6.5
- Pensions | -1.3
- Retirees' // health care | -2.0
- Other, // net | +0.8
- (total) Net // position | 6.4
small In billions, rounded, June 30, 2026. "Other, net" is our arithmetic.
[phone]
table June 30, 2026 | In billions
- Fund balances | $7.1
- Capital assets | 8.3
- Long-term liabilities | (6.5)
- Pensions | (1.3)
- Retirees' health care | (2.0)
- Other, net (our arithmetic) | 0.8
- (total) Net position | $6.4
```

<MultipleChoice id="MCQ-FAR-00792">

In Year 1, Bear City's General Fund paid police salaries of \$2,000,000. On January 2, Year 1, it also paid \$600,000 for new police vehicles with a five-year useful life and no salvage value, which the city depreciates on the straight-line basis. What amounts should Bear City report for these items as expenditures in its General Fund and as expenses of governmental activities in its government-wide statement of activities, respectively?

- \$2,000,000; \$2,120,000
  > This leaves the vehicles out of the General Fund. A governmental fund reports a capital asset as an expenditure when it is bought; it never capitalizes or depreciates it.
- \$2,120,000; \$2,120,000
  > This puts the General Fund on the accrual basis too. Governmental funds use modified accrual, so the fund reports the vehicles' full cost as an expenditure rather than depreciation.
- \$2,120,000; \$2,600,000
  > This reverses the two statements. The General Fund reports the full cost of the vehicles, and the government-wide statements, on the accrual basis, report only depreciation.
- [o] \$2,600,000; \$2,120,000
  > The General Fund reports the salaries and the \$600,000 vehicle purchase as expenditures. Government-wide, the vehicles are capitalized, and only \$120,000 of depreciation joins the salaries as expense.

A governmental fund uses the current financial resources focus and the modified accrual basis. Buying a capital asset uses current financial resources, so the \$600,000 is a capital outlay expenditure, and expenditures are \$2,000,000 + \$600,000 = \$2,600,000. The government-wide statements use the economic resources focus and the accrual basis: the vehicles are capital assets depreciated at \$600,000 ÷ 5 = \$120,000 a year, and expenses are \$2,000,000 + \$120,000 = \$2,120,000. The \$480,000 difference is one of the items that reconcile the two statements.

```drawing
id: FIG-FAR-01518
# One statement takes the vehicles at once, one a fifth
text: Bars to compare. General Fund: $2,600,000 of expenditures: $2,000,000 (salaries) and $600,000 (vehicles). Government-wide: $2,120,000 of expenses: $2,000,000 (salaries) and $120,000 (vehicles). The other $480,000 is still an asset in the government-wide statements.
stack max=2600000 General Fund: $2,600,000 of expenditures
- gray 2000000 $2,000,000 ;; Salaries
- green 600000 $600,000 ;; Vehicles
stack max=2600000 Government-wide: $2,120,000 of expenses
- gray 2000000 $2,000,000 ;; Salaries
- green 120000 $120,000 ;; Vehicles
small The other $480,000 is still an asset in the government-wide statements.
```

</MultipleChoice>

### Bond Premiums and Issuance Costs {/* #bond-premiums-and-issuance-costs */}

<Picture name="city-bond" />

A bond issue shows how differently the two views treat the same cash. In a governmental fund, the face amount of the bonds is an **other financing source**. A premium is an additional other financing source and a discount an other financing use, and issuance costs are **debt service expenditures**, whether the government pays them itself or the underwriter withholds them from the proceeds. Nothing is deferred or amortized, because the fund reports no debt. In the government-wide statements, the bonds are a liability reported with their unamortized premium or discount, which is amortized over the life of the bonds, and issuance costs, other than any prepaid bond insurance, are expensed when incurred.

Bear City issues \$4,000,000 of general obligation bonds at 102 to build a fire station, and the underwriter withholds \$60,000 of issuance costs, so the city receives \$4,020,000. In the capital projects fund:

```journal
Dr. Cash[a]                                        4,020,000
Dr. Expenditures (bond issuance costs)[xp]            60,000
    Cr. Other financing sources (bonds issued)[ofs]         4,000,000
    Cr. Other financing sources (premium on bonds)[ofs]        80,000
```

In the government-wide statements, Bear City reports the \$4,000,000 of bonds plus the \$80,000 unamortized premium, a liability of \$4,080,000, and a \$60,000 expense for the issuance costs.

<MultipleChoice id="MCQ-FAR-00793">

On July 1, Year 1, Bear City issued \$5,000,000 of 20-year general obligation bonds at 103 to finance a new library, and it paid \$75,000 of issuance costs from the proceeds. The bonds pay 4% interest each January 1 and July 1. The city reports the proceeds in a capital projects fund. What amount should the capital projects fund report as other financing sources from the bond issue for Year 1?

- \$0
  > This treats the bonds as a liability of the fund, as the government-wide statements do. A governmental fund reports no long-term debt; the proceeds are an other financing source.
- \$5,000,000
  > This reports only the face amount. In a governmental fund, the \$150,000 premium is also an other financing source; it is not deferred and amortized there.
- \$5,075,000
  > This nets the issuance costs against the proceeds. Issuance costs are reported separately, as debt service expenditures, even when they are paid from the proceeds.
- [o] \$5,150,000
  > The face amount of \$5,000,000 and the \$150,000 premium (\$5,000,000 × 3%) are both other financing sources.

In a governmental fund, the face amount of debt issued and any premium are other financing sources, a discount is an other financing use, and issuance costs are debt service expenditures. The fund reports \$5,000,000 + \$150,000 = \$5,150,000 of other financing sources and \$75,000 of expenditures. The government-wide statements instead report the bonds as a liability, \$5,150,000 at issuance including the premium, amortize the premium over the 20 years, which lowers the liability a little by year-end, and expense the issuance costs. The interest rate does not affect the proceeds.

</MultipleChoice>

---

## Looking Ahead to BAR {/* #looking-ahead-to-bar */}

The BAR section builds on this foundation with budgetary accounting and encumbrances, fund balance classifications (nonspendable, restricted, committed, assigned, and unassigned), interfund activity, and the full financial reporting model, including GASB financial reporting model updates. Start with [Budgetary Accounting and Encumbrances](../../bar/governmental-transactions-and-items/budgetary-accounting-and-encumbrances.md) and [Deriving Government-Wide Financial Statements](../../bar/governmental-transactions-and-items/deriving-government-wide-financial-statements.md).

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-FAR-00794">

Bear City's General Fund balance sheet reports none of the city's police stations and none of the general obligation bonds that the General Fund repays. Which of the following explains why?

- [o] The fund measures only current financial resources
  > A governmental fund uses the current financial resources measurement focus. It reports what it can spend in the near term and the near-term claims against it, so capital assets and long-term debt are left out.
- GASB does not allow governments to capitalize buildings
  > Governments do capitalize and depreciate capital assets, in the government-wide statements and in proprietary funds. Only the governmental funds leave them out.
- The stations and bonds belong in an internal service fund
  > An internal service fund reports an activity that sells goods or services to other departments. Police stations serve the public through a department financed by the General Fund.
- Long-term items are reported only in the notes
  > The government-wide statements report the stations as capital assets and the bonds as a liability. Long-term items are not left to the notes.

The measurement focus decides which resources a statement reports. The General Fund, like every governmental fund, uses the current financial resources focus and the modified accrual basis, so buying a police station is an expenditure and issuing bonds is an other financing source; neither the building nor the debt stays in the fund. The government-wide statements, on the economic resources focus, report both.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00795">

State law requires Bear City to spend its share of a state motor fuel tax on road maintenance. During its fiscal year ended December 31, Year 1, it received \$1,100,000 for fuel sold from January through November, and on January 20, Year 2, it received \$100,000 for December. The city treats the tax as available if collected within 60 days after year-end. In which fund and in what amount should Bear City report motor fuel tax revenue for Year 1, respectively?

- Capital projects fund; \$1,200,000
  > A capital projects fund reports resources for acquiring or building capital assets. Maintaining existing roads is an operating purpose.
- General fund; \$1,200,000
  > The general fund reports resources not required to be reported elsewhere. State law restricts this tax to road maintenance, so it goes in a special revenue fund.
- Special revenue fund; \$1,100,000
  > This counts only the cash received during Year 1. The December share was measurable at year-end and was collected within the city's 60-day availability period.
- [o] Special revenue fund; \$1,200,000
  > A tax restricted to road maintenance belongs in a special revenue fund, and the December share is measurable and available, so it is Year 1 revenue.

A specific revenue source restricted to a purpose other than debt service or capital projects is reported in a special revenue fund. That fund uses modified accrual, so revenue is recognized when it is measurable and available. The December share was known at year-end and collected within Bear City's 60-day availability period: \$1,100,000 + \$100,000 = \$1,200,000.

```drawing
id: FIG-FAR-01519
# The purpose of the money picks the fund
text: Questions in order. Is it for repaying debt? If yes: Debt service fund. Is it for building or buying capital assets? If yes: Capital projects fund. May only its earnings be spent? If yes: Permanent fund. Is it restricted to some other purpose? If no: General Fund. At the end: Special revenue fund.
fork
- Is it for repaying debt? | Yes > Debt service fund
- Is it for building or buying capital assets? | Yes > Capital projects fund
- May only its earnings be spent? | Yes > Permanent fund
- Is it restricted to some other purpose? | No > General Fund
- (end) Special revenue fund
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00796">

Bear City Electric, an enterprise fund of Bear City, bills its customers in the month after it delivers power. During Year 1 it sent bills totaling \$2,800,000, including \$220,000 for power delivered in December of the prior year. Power delivered in December, Year 1, will be billed in January, Year 2, for \$250,000. Customers paid \$2,700,000 during Year 1. What amount should the utility report as charges for services for Year 1?

- \$2,700,000
  > This is the cash collected. An enterprise fund uses the accrual basis, so it recognizes revenue when it delivers the power, not when customers pay.
- \$2,800,000
  > This is the bills sent in Year 1. They include \$220,000 for power delivered in the prior year and leave out the \$250,000 delivered in December, Year 1, but not yet billed.
- [o] \$2,830,000
  > The Year 1 bills, less the \$220,000 for the prior year's deliveries, plus the \$250,000 of December, Year 1, deliveries not yet billed.
- \$3,050,000
  > This adds the unbilled December, Year 1, deliveries but keeps the \$220,000 billed for the prior year's deliveries, which was revenue of that year.

An enterprise fund uses the economic resources focus and the accrual basis, so it recognizes revenue when it delivers the service, not when it bills or collects. Year 1 revenue is the bills sent in Year 1, less the \$220,000 for power delivered in the prior year, plus the \$250,000 delivered in December, Year 1, but not yet billed: \$2,800,000 - \$220,000 + \$250,000 = \$2,830,000.

```drawing
id: FIG-FAR-01520
# From the power billed to the power delivered
text: A running total: Billed in Year 1, $2,800,000; delivered the year before, minus $220,000; delivered, but not yet billed, plus $250,000; delivered in Year 1, $2,830,000.
bridge h=360 min=2400000 $
- (start) Billed in // Year 1 | 2800000
- Delivered // the year before | -220000
- Delivered, but // not yet billed | +250000
- (total) Delivered in // Year 1 | 2830000
small The columns start at $2,400,000.
[phone]
table | Amount
- Billed in Year 1 | $2,800,000
- Delivered the year before | (220,000)
- Delivered, but not yet billed | 250,000
- (total) Delivered in Year 1 | $2,830,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00797">

Bear City's central warehouse buys supplies in bulk and sells them at cost to the city's police, fire, and parks departments. The city reports the warehouse in an internal service fund. In its government-wide statement of net position, where does Bear City generally report the warehouse's assets and liabilities?

- [o] In governmental activities
  > The warehouse mainly serves governmental departments, so its balances are generally folded into governmental activities, the activities it supports.
- In business-type activities
  > Business-type activities report enterprise funds, which charge outside users. An internal service fund that serves governmental departments is folded into governmental activities.
- In a separate internal service column
  > The government-wide statements present governmental activities and business-type activities, not individual fund types. Internal service balances are merged into one of the two.
- Nowhere; they are excluded like fiduciary funds
  > Only fiduciary funds are excluded from the government-wide statements, because their resources belong to others. The warehouse's resources belong to the city.

Internal service funds are proprietary funds, but because they mainly serve the government's own departments, their assets and liabilities are generally reported in governmental activities in the government-wide statements. Only an internal service fund that mainly serves enterprise funds is folded into business-type activities instead.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00798">

Grizzly County runs an investment pool for its own funds and for four school districts, which are separate governments outside the county's reporting entity. The pool is held in a trust that meets GASB's criteria for a fiduciary trust. At December 31, Year 1, the pool's net position was \$50,000,000, of which \$18,000,000 belonged to the school districts. In which fund and in what amount should Grizzly County report the pool's net position held for the school districts, respectively?

- Custodial fund; \$18,000,000
  > A custodial fund reports resources held for others outside a qualifying trust. The external portion of an investment pool held in a trust has a fund type of its own.
- [o] Investment trust fund; \$18,000,000
  > The external portion of an investment pool that the county manages for other governments is reported in an investment trust fund, a fiduciary fund.
- Investment trust fund; \$50,000,000
  > This includes the county's own \$32,000,000 share. That internal portion belongs to the county's own funds and is reported in them, not in a fiduciary fund.
- Private-purpose trust fund; \$18,000,000
  > A private-purpose trust fund holds trust arrangements that benefit others and are not reported in another kind of trust fund. The external portion of an investment pool has its own fund type.

An investment trust fund reports the external portion of an investment pool that a government manages for other governments: here the school districts' \$18,000,000. The county's own \$32,000,000 share is the internal portion, reported as investments of the county funds that own it. Because the investment trust fund is a fiduciary fund, it appears only in the fiduciary fund statements.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00799">

Bear City had the following transactions in Year 1. Which of them should Bear City report as an expense of governmental activities in its government-wide statement of activities?

- Repaying \$200,000 of general obligation bond principal
  > Repaying principal reduces the bonds payable reported in governmental activities. It is an expenditure in a governmental fund, but not an expense.
- Paying \$900,000 for new fire trucks on January 2
  > Government-wide, the trucks are capital assets. The purchase is an expenditure in a governmental fund, but in the statement of activities only depreciation is an expense.
- Remitting \$500,000 of taxes it collected for the school district
  > Taxes collected for another government pass through a custodial fund, a fiduciary fund that the government-wide statements exclude. They are never the city's expense.
- [o] Depreciating the fire trucks by \$90,000
  > The government-wide statements use the accrual basis and capitalize the trucks, so their depreciation is an expense of governmental activities.

The government-wide statements use the economic resources focus and the accrual basis, and they exclude fiduciary funds. Capital assets are capitalized and depreciated, so the \$90,000 of depreciation is an expense, while buying the trucks and repaying principal only change assets and liabilities. In the General Fund, by contrast, the truck purchase and the principal repayment are expenditures, and depreciation is not reported. The school district's taxes are not Bear City's resources at all.

</MultipleChoice>
