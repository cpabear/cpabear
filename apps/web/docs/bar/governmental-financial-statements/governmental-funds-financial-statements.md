---
uid: bar-governmental-funds-financial-statements
description: "The five governmental fund types, modified accrual, and their two financial statements. Free BAR chapter with practice questions."
---

# Governmental Funds Financial Statements

<Picture name="wallet" />

The government-wide statements show the government's long-run financial health. The governmental fund statements answer a shorter-term question that taxpayers and legislators care about just as much: did the government raise enough this year to pay for what it spent this year? To answer it, these statements report only **current financial resources**, measured on the **modified accrual** basis. That focus on **fiscal accountability** makes them the main way a government shows it has complied with its budget and legal limits.

The BAR section tests the concepts behind these statements and asks you to prepare the balance sheet and the statement of revenues, expenditures, and changes in fund balances from trial balances. This chapter covers the five governmental fund types, the measurement rules, the format of each statement, major fund reporting, the reconciliations to the government-wide statements, and a worked example.

---

## The Five Governmental Fund Types {/* #the-five-governmental-fund-types */}

Governmental funds account for activities financed mainly by taxes, grants, and other nonexchange revenues. FAR's [Governmental Accounting](../../far/specialized-reporting/governmental-accounting.md) chapter covers the fund types and how to choose among them; this summary is a reminder. There are five types:

| Fund | Purpose | When Used |
|---|---|---|
| **General fund** | All financial resources not accounted for in another fund | Always; every government has exactly **one** |
| **Special revenue funds** | Proceeds of specific revenue sources restricted or committed to purposes other than debt service or capital projects | When required by law or chosen by the government; a restricted or committed revenue source must be the fund's foundation |
| **Debt service funds** | Resources restricted, committed, or assigned to pay principal and interest on general long-term debt | When legally required or when resources are being accumulated for future debt service |
| **Capital projects funds** | Resources restricted, committed, or assigned to acquire or build capital facilities and other capital assets | When legally required or chosen for major projects |
| **Permanent funds** | Resources legally restricted so that only the **earnings**, not the principal, may be spent on the government's programs | When the government holds such resources |

<Picture name="locked-fund" />

The general fund is always reported as a **major fund** and is the only fund every government must have. Permanent funds are easy to confuse with private-purpose trust funds. The difference is whose resources they are: a permanent fund holds the **government's own** resources, whose earnings support its programs or its residents (for example, an endowment for a city cemetery, or a donor's gift whose earnings pay scholarships for local students), while a private-purpose trust fund holds resources **in trust for others**, such as escheat property held for its owners. Under GASB 84, a gift the government receives is never a fiduciary activity, whoever its earnings benefit.

```drawing
id: FIG-BAR-00178
# Five kinds of funds, each with its own money
text: The five governmental fund types and what each is for. The general fund holds everything that is not in another fund. Special revenue funds hold money that is tied to one purpose. Debt service funds pay principal and interest. Capital projects funds pay for buildings and other big assets. Permanent funds may spend only their earnings.
svg h=410
<picture name="government" x="150" y="220" width="210" height="200" /><text x="150" y="286" text-anchor="middle" font-weight="500">General</text><text x="150" y="336" text-anchor="middle" class="ax">All that is not<tspan x="150" dy="44">in another fund</tspan></text>
<picture name="foundation-grant" x="495" y="220" width="240" height="200" /><text x="495" y="286" text-anchor="middle" font-weight="500">Special revenue</text><text x="495" y="336" text-anchor="middle" class="ax">Money tied to<tspan x="495" dy="44">one purpose</tspan></text>
<picture name="bond" x="840" y="220" width="200" height="200" /><text x="840" y="286" text-anchor="middle" font-weight="500">Debt service</text><text x="840" y="336" text-anchor="middle" class="ax">Principal<tspan x="840" dy="44">and interest</tspan></text>
<picture name="new-bridge" x="1185" y="220" width="240" height="200" /><text x="1185" y="286" text-anchor="middle" font-weight="500">Capital projects</text><text x="1185" y="336" text-anchor="middle" class="ax">Buildings and<tspan x="1185" dy="44">other big assets</tspan></text>
<picture name="coin-sprout" x="1530" y="220" width="190" height="200" /><text x="1530" y="286" text-anchor="middle" font-weight="500">Permanent</text><text x="1530" y="336" text-anchor="middle" class="ax">Only the earnings<tspan x="1530" dy="44">are spent</tspan></text>
[phone]
svg h=1130 w=760
<picture name="government" x="150" y="195" width="220" height="180" /><text x="330" y="88" font-weight="500">General</text><text x="330" y="134" class="ax">All that is not<tspan x="330" dy="44">in another fund</tspan></text>
<picture name="foundation-grant" x="150" y="425" width="270" height="180" /><text x="330" y="318" font-weight="500">Special revenue</text><text x="330" y="364" class="ax">Money tied to<tspan x="330" dy="44">one purpose</tspan></text>
<picture name="bond" x="150" y="655" width="200" height="180" /><text x="330" y="560" font-weight="500">Debt service</text><text x="330" y="608" class="ax">Principal and interest</text>
<picture name="new-bridge" x="150" y="885" width="220" height="180" /><text x="330" y="778" font-weight="500">Capital projects</text><text x="330" y="824" class="ax">Buildings and<tspan x="330" dy="44">other big assets</tspan></text>
<picture name="coin-sprout" x="150" y="1115" width="220" height="180" /><text x="330" y="1008" font-weight="500">Permanent</text><text x="330" y="1054" class="ax">Only the earnings<tspan x="330" dy="44">are spent</tspan></text>
```

<MultipleChoice id="MCQ-BAR-00855">

A donor gives Bear City \$1,000,000 in cash. The donor requires the city to invest the gift, keep the principal intact permanently, and spend the investment earnings only on books for the city's public library. In which fund should Bear City report the gift, and how should it classify the \$1,000,000 in fund balance, respectively?

- [o] Permanent fund; nonspendable
  > A permanent fund holds resources whose principal must be kept intact while the earnings support the government's own programs, such as its library. Principal that must be maintained intact is nonspendable.
- Permanent fund; restricted
  > The donor's terms are an external restriction, but GASB 54 classifies amounts that must be maintained intact, such as a permanent fund's principal, as nonspendable. The earnings, once received, are restricted.
- Private-purpose trust fund; restricted
  > A private-purpose trust fund holds resources in trust for others. A donor's gift to the city comes from a voluntary nonexchange transaction, which GASB 84 excludes from fiduciary activities, so it belongs in a governmental fund.
- Special revenue fund; committed
  > Resources whose principal must be kept intact belong in a permanent fund. Committed amounts are constrained by the government's own highest decision-making authority, not by a donor.

Permanent funds report resources that are legally restricted so that only the earnings, not the principal, may be spent, for the government's programs or its residents. The \$1,000,000 principal must be kept intact, so GASB 54 classifies it as nonspendable fund balance. As the investments earn income, the earnings are restricted to buying library books. Had the donor let the city spend the gift itself, a special revenue fund would be used instead. A gift is never reported in a private-purpose trust fund, even when its earnings pay scholarships for students, because GASB 84 excludes donations from fiduciary activities.

</MultipleChoice>

---

## Measurement Focus and Basis of Accounting {/* #measurement-focus-and-basis-of-accounting */}

Governmental funds combine a measurement focus and a basis of accounting found nowhere else:

| Feature | Governmental Funds | Government-Wide Statements |
|---|---|---|
| **Measurement focus** | Current financial resources | Economic resources |
| **Basis of accounting** | Modified accrual | Full accrual |
| **Reports capital assets?** | No | Yes |
| **Reports long-term debt?** | No | Yes |
| **Accountability emphasized** | Fiscal | Operational |

Under the **current financial resources** focus, the balance sheet reports only assets that will become cash soon and liabilities that will be paid from those resources. Capital assets are not reported, so purchases are expenditures. Long-term debt is not reported, so borrowing shows up as an other financing source. What is left over is **fund balance**, not net position.

<MultipleChoice id="MCQ-BAR-00856">

On July 1, Year 2, Bear City's general fund borrowed \$300,000 from a bank on a three-year note and used the cash to buy police cars with a five-year useful life. The first principal payment of \$100,000 is due July 1, Year 3. What amounts should the general fund report as expenditures and as other financing sources for these transactions in Year 2, respectively?

- \$0; \$0
  > This capitalizes the cars and records the note as a liability, as the government-wide statements do. A governmental fund reports neither capital assets nor long-term debt.
- \$30,000; \$300,000
  > This records half a year of depreciation. A governmental fund does not depreciate capital assets; it reports the purchase price as an expenditure when the cars are bought.
- \$300,000; \$0
  > This treats the note as a liability of the general fund. Long-term debt is not reported in a governmental fund, so the borrowing appears as an other financing source.
- [o] \$300,000; \$300,000
  > The purchase is a capital outlay expenditure of \$300,000, and the note proceeds are an other financing source of \$300,000.

Under the current financial resources measurement focus, a governmental fund reports neither the cars nor the note. Buying the cars uses current financial resources, so it is an expenditure of \$300,000. Borrowing on the note brings in current financial resources without creating a fund liability, so it is an other financing source of \$300,000. The two offset, leaving fund balance unchanged. The \$100,000 principal payment becomes an expenditure in Year 3, when it is due.

```drawing
id: FIG-BAR-00937
# The general fund shows the cash moving, not the cars or note
text: A table. Borrowing $300,000, In the general fund: Other financing source; Government-wide: A liability. Buying the cars, In the general fund: Expenditure; Government-wide: A capital asset. Left on the balance sheet, In the general fund: Nothing; Government-wide: The cars and the note.
table | In the general fund | Government-wide
- Borrowing $300,000 | Other financing source | A liability
- Buying the cars | Expenditure | A capital asset
- (total) Left on the balance sheet | __Nothing__ | The cars and the note
[phone]
table | General fund | City-wide
- Borrowing | Financing source | Liability
- The cars | Expenditure | Asset
- (total) Left | __Nothing__ | Cars and note
```

</MultipleChoice>

### Revenue Recognition {/* #revenue-recognition */}

<Picture name="hourglass" />

Under modified accrual, revenues are recognized when they are both **measurable** (the amount can be reasonably estimated) and **available** (collectible within the period or soon enough after it to pay the period's liabilities). For property taxes, "soon enough" means within **60 days** after year-end, and many governments apply a similar period to other revenues.

| Revenue Type | Recognition Rule |
|---|---|
| Property taxes | In the year for which they are levied, to the extent collected during the year or within 60 days after |
| Sales and income taxes | When the underlying sale or income occurs, if available |
| Expenditure-driven grants | When the qualifying expenditures are incurred, if available |
| Other grants | When all eligibility requirements are met, if available |

Amounts that are receivable but not yet available are reported as **deferred inflows of resources (unavailable revenue)**. They become revenue in the period they become available.

For example, Bear City levies \$4,000,000 of property taxes for Year 2 and expects \$80,000 of them to be uncollectible. It collects \$3,500,000 during Year 2 and \$250,000 in the first 60 days of Year 3, and it expects to collect the other \$170,000 it considers collectible later in Year 3. Its general fund reports Year 2 property tax revenue of \$3,750,000, the amount collected during the year or within 60 days after it. That \$170,000 is a receivable offset by a deferred inflow of resources, and it becomes revenue in Year 3, when it becomes available. The government-wide statements, on the full accrual basis, report the whole levy net of the allowance, \$3,920,000, as Year 2 revenue.

<MultipleChoice id="MCQ-BAR-00857">

Grizzly County levies property taxes of \$10,000,000 for its fiscal year ended December 31, Year 2, and expects \$200,000 of the levy to be uncollectible. It collects \$8,500,000 during Year 2 and \$700,000 in the first 60 days of Year 3, and it expects to collect the other \$600,000 it considers collectible later in Year 3. What amount should Grizzly County report as property tax revenue for Year 2 in its general fund?

- \$8,500,000
  > This is the cash collected during Year 2. Modified accrual also recognizes the year's taxes collected soon enough after year-end, within 60 days, to pay the year's liabilities.
- [o] \$9,200,000
  > Property taxes levied for Year 2 and collected during the year (\$8,500,000) or within 60 days after it (\$700,000) are available, so they are Year 2 revenue.
- \$9,800,000
  > This is the levy net of the allowance, the full accrual amount reported in the government-wide statements. In the general fund, the \$600,000 expected after the 60-day period is not available, so it is a deferred inflow of resources.
- \$10,000,000
  > This is the gross levy. Even on the full accrual basis, the \$200,000 expected to be uncollectible is not revenue.

Under modified accrual, revenue must be measurable and available. For property taxes, available means collected during the year or within 60 days after it. Year 2 revenue is \$8,500,000 + \$700,000 = \$9,200,000. The \$600,000 expected later in Year 3 is reported as a receivable offset by a deferred inflow of resources (unavailable revenue), and it becomes revenue in the period it becomes available.

```drawing
id: FIG-BAR-00938
# Sixty days past year-end, the window closes
text: A timeline. A period: $8,500,000. A period: $700,000. A period: $600,000. 60 days: What comes later is not Year 2 revenue.
timeline 6..18
- year gray 6..12 Year 2
- year gray 12..18 Year 3
- span green 6..12 $8,500,000
- span green 12..14 $700,000
- span gray 14..18 $600,000
- 14 w=420 60 days ;; What comes later // is not Year 2 revenue
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00858">

Grizzly County's road fund, a special revenue fund, receives a state grant that reimburses qualifying road repair costs, up to \$900,000. In Year 2, the county incurred \$600,000 of qualifying costs. The state paid \$450,000 of them during Year 2 and \$100,000 within 60 days after year-end, the county's availability period, and is expected to pay the other \$50,000 five months after year-end. What amount should the road fund report as grant revenue for Year 2?

- \$450,000
  > This is the cash received during Year 2. Reimbursements collected within the 60-day availability period after year-end are also available.
- [o] \$550,000
  > Revenue on an expenditure-driven grant is recognized as qualifying costs are incurred, to the extent it is available: \$450,000 collected during the year plus \$100,000 collected within 60 days.
- \$600,000
  > This recognizes all the qualifying costs incurred, as the full accrual basis would. The \$50,000 expected five months after year-end is not available, so it is a deferred inflow of resources.
- \$900,000
  > This is the grant's maximum. The county earns a reimbursement grant only as it incurs qualifying costs, and it had incurred \$600,000.

For an expenditure-driven (reimbursement) grant, the county earns the grant as it incurs qualifying costs, here \$600,000. Under modified accrual, the revenue must also be available. The \$450,000 received during Year 2 and the \$100,000 received within the county's 60-day period qualify, so Year 2 revenue is \$550,000. The \$50,000 is reported as a receivable offset by a deferred inflow of resources (unavailable revenue) and becomes revenue when it becomes available.

</MultipleChoice>

#### Property Taxes Collected in Advance {/* #property-taxes-collected-in-advance */}

<Picture name="mailbox" />

Some taxpayers pay early. If Bear City mails its Year 3 property tax bills in November, Year 2, part of the Year 3 levy may be collected before Year 2 ends. That cash is not Year 2 revenue, because property taxes are revenue of the period **for which they are levied**, a time requirement that early payment does not change. It is not a liability either, because the city will not have to give the money back. The city holds resources that belong to a later period, so it reports a **deferred inflow of resources** until the levy year begins, in the general fund and in the government-wide statements alike.

Cash received before an **eligibility requirement** is met is different. A reimbursement grant paid in advance, before the government has incurred the costs the grant covers, is money the government is not yet entitled to keep, so the advance is a liability (unearned revenue), not a deferred inflow.

For example, Bear City collects \$400,000 of its Year 3 levy in December, Year 2. The general fund records:

```journal
Dr. Cash[a] 400,000
Cr. Deferred Inflows: Property Taxes Levied for Year 3[di] 400,000
```

<Picture name="early-taxpayer" />

In Year 3, the year for which the taxes were levied, the \$400,000 becomes property tax revenue. So at December 31, Year 2, the general fund balance sheet can show two kinds of property tax deferred inflows: Year 2 taxes that are not yet available, and Year 3 taxes received early.

<MultipleChoice id="MCQ-BAR-00859">

Grizzly County's fiscal year ends December 31. At December 31, Year 2, its general fund reports the following:

| Item | Amount |
|---|--:|
| Cash collected in December, Year 2, for property taxes levied for Year 3 | \$350,000 |
| Year 2 property taxes receivable, expected to be collected within 60 days after year-end | 500,000 |
| Year 2 property taxes receivable, expected to be collected later in Year 3 | 120,000 |
| Cash advanced by the state under a reimbursement grant before the county incurred any qualifying costs | 80,000 |

What amount should Grizzly County report as deferred inflows of resources in its general fund balance sheet at December 31, Year 2?

- \$120,000
  > This reports only the Year 2 taxes that are not yet available. The \$350,000 collected for the Year 3 levy is not Year 2 revenue, because property taxes are revenue of the year for which they are levied, and it is not a liability, because nothing is owed back to the taxpayers. It is a deferred inflow.
- [o] \$470,000
  > The \$350,000 received before the year for which the taxes are levied and the \$120,000 of Year 2 taxes that will not be collected within the 60-day availability period are both deferred inflows of resources.
- \$550,000
  > This adds the \$80,000 grant advance. Cash received before an eligibility requirement is met, here incurring the qualifying costs, is a liability (unearned revenue), not a deferred inflow.
- \$970,000
  > This adds the \$500,000 of Year 2 taxes collectible within 60 days after year-end. Those taxes are available, so they are Year 2 revenue.

A governmental fund reports a deferred inflow of resources when it has received or recorded resources that belong to a later period. Two items qualify: property taxes collected before the year for which they are levied (\$350,000), which become revenue in Year 3, and Year 2 taxes receivable that will not be collected within 60 days after year-end (\$120,000), which are unavailable revenue. \$350,000 + \$120,000 = \$470,000. The \$500,000 collectible within 60 days is Year 2 revenue, and the grant advance is a liability because the county has not met the grant's eligibility requirement.

```drawing
id: FIG-BAR-00939
# Taxes too early and taxes too late wait in the same place
text: Revenue: $500,000: Year 2 taxes, expected in 60 days. Deferred inflow: $470,000: Year 3 taxes, paid early: $350,000; Year 2 taxes, not soon enough: $120,000. Liability: $80,000: Grant cash, not yet earned.
buckets
- Revenue: $500,000
  - Year 2 taxes, // expected in 60 days
- Deferred inflow: $470,000
  - Year 3 taxes, // paid early: $350,000
  - Year 2 taxes, // not soon enough: $120,000
- Liability: $80,000
  - Grant cash, // not yet earned
```

</MultipleChoice>

### Expenditure Recognition {/* #expenditure-recognition */}

Expenditures are generally recognized when the fund liability is incurred. The important exceptions involve long-term obligations, which are recognized only as they come due for payment from current resources:

| Item | Recognition Rule |
|---|---|
| General operating costs | When the liability is incurred |
| Debt service principal and interest | When **due** (payable) |
| Compensated absences | Only the amount that has matured, such as unpaid leave owed to employees who have left |
| Claims and judgments | Only the amount that has matured and is payable |
| Pensions and OPEB | The amount paid or due to the plan for the period |

:::warning[Key Exception: Debt Service]

Debt service principal and interest are expenditures when they are **due**, not as interest accrues. Interest owed for December on a bond that pays in March is not recorded at a December 31 year-end. There is one option: if resources for debt service due early in the next year (no more than a month after year-end) have already been provided to the debt service fund, the government may recognize the expenditure and liability in the current year.

:::

<MultipleChoice id="MCQ-BAR-00860">

Grizzly County's fiscal year ends December 31. For Year 2:

| Item | Amount |
|---|--:|
| Required pension contribution for Year 2: \$700,000 paid during the year, and the rest due to the plan on December 31 and paid January 10, Year 3 | \$800,000 |
| Pension expense reported in the government-wide statements | 1,100,000 |
| Court judgment against the county entered in November: \$150,000 due December 15, Year 2, and unpaid at year-end, and the rest due in Year 4 | 500,000 |
| Interest on general obligation bonds accrued from August 1 to December 31 and due February 1, Year 3; no resources have been set aside for it | 125,000 |

What total amount of expenditures should Grizzly County report for these items in its governmental funds for Year 2?

- \$850,000
  > This counts only the \$700,000 of pension contributions paid in cash. The \$100,000 contribution due to the plan at year-end has matured, so it is also an expenditure and a fund liability.
- [o] \$950,000
  > The full \$800,000 pension contribution, which was paid or due by year-end, plus the \$150,000 of the judgment that was due and payable at year-end.
- \$1,075,000
  > This adds the \$125,000 of accrued bond interest. Interest on general long-term debt is an expenditure when it is due, February 1, Year 3, and the county has not provided resources early to accrue it.
- \$1,250,000
  > This uses pension expense of \$1,100,000. In a governmental fund, the pension expenditure is the amount paid or due to the plan, not the accrual-basis expense the government-wide statements report.

Under modified accrual, long-term obligations become expenditures only as they mature, that is, as amounts become due and payable from current resources. The pension expenditure is the \$800,000 contribution paid or due for the year. Only \$150,000 of the judgment had matured at year-end; the \$350,000 due in Year 4 is a long-term liability reported only government-wide. The bond interest is not due until February 1, Year 3, so it is not a Year 2 expenditure. \$800,000 + \$150,000 = \$950,000.

```drawing
id: FIG-BAR-00940
# Only what came due in Year 2 is an expenditure
text: Bars to compare. Pension contribution: $800,000: $800,000 (paid or due in Year 2). Court judgment: $500,000: $150,000 (due December 15) and Due in Year 4. Bond interest: $125,000: Due February 1.
stack max=800000 Pension contribution: $800,000
- green 800000 $800,000 ;; Paid or due in Year 2
stack max=800000 Court judgment: $500,000
- green 150000 $150,000 ;; Due December 15
- (hatch) 350000 Due in Year 4
stack max=800000 Bond interest: $125,000
- (hatch) 125000 Due February 1
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00861">

Bear City's fiscal year ends December 31, and its policy is to recognize debt service early whenever GASB allows it. In December, Year 2, the general fund transferred cash to the debt service fund for two payments on general obligation bonds:

| Payment | Amount |
|---|--:|
| Principal and interest due January 20, Year 3 | \$1,200,000 |
| Interest due March 1, Year 3, for the six months beginning September 1, Year 2 | 300,000 |

What amount should the debt service fund report as Year 2 debt service expenditures for these payments?

- \$0
  > This applies the general rule that debt service is an expenditure when due. Because the resources were in the debt service fund before year-end, Bear City may recognize the January payment in Year 2.
- [o] \$1,200,000
  > The January 20 payment is due within a month after year-end, and its resources were provided to the debt service fund in Year 2, so the city may recognize it in Year 2.
- \$1,400,000
  > This also accrues four months of interest on the March payment (\$200,000). Governmental funds do not accrue interest on long-term debt as it builds up; the March payment is recognized when due.
- \$1,500,000
  > This recognizes the March payment too. The early recognition option applies only to debt service due early in the next year, no more than a month after year-end.

Debt service on general long-term debt is normally an expenditure when it is due. There is one option: when resources for debt service due early in the next year, no more than a month after year-end, have already been provided to the debt service fund, the government may recognize the expenditure and liability in the current year. The \$1,200,000 due January 20 qualifies. The \$300,000 due March 1 is more than a month after year-end, so it is a Year 3 expenditure even though the cash was transferred in December.

```drawing
id: FIG-BAR-00941
# Only the January payment falls within the month
text: A timeline. December 31. January 20: $1,200,000: May count in Year 2. March 1: $300,000: A Year 3 expenditure. A period: One month.
timeline 0..3
- 0 w=300 December 31
- 0.65 ^ w=420 January 20: $1,200,000 ;; May count in Year 2
- 2 ^ w=420 March 1: $300,000 ;; A Year 3 expenditure
- span green 0..1 One month
```

</MultipleChoice>

### Short-Term Notes {/* #short-term-notes */}

<Picture name="note-for-cash" />

The rule that borrowing is an other financing source applies to **long-term** debt, which the governmental funds leave to the government-wide statements. Short-term borrowing is different. It will be repaid from the fund's current financial resources, so it is a **fund liability**, and the cash received is not an other financing source. The common example is a **tax anticipation note** (or revenue anticipation note), which a government issues to pay its bills in the months before its taxes come in and repays when they do. Issuing it increases cash and notes payable in the fund, repaying it reduces both, and only the interest is an expenditure.

**Bond anticipation notes** are short-term notes issued to start a capital project before the long-term bonds are sold. They are fund liabilities too, unless the government has taken all legal steps to refinance them and has shown that it can do so on a long-term basis: for example, by selling the long-term bonds after year-end but before the financial statements are issued, or by signing a financing agreement that clearly permits the refinancing. Notes that meet those criteria are general long-term liabilities, reported only in the government-wide statements, so the fund reports their proceeds as an other financing source, as it would bond proceeds.

<Picture name="bond-sale" />

For example, Bear City's capital projects fund issues \$3,000,000 of bond anticipation notes in October, Year 2. If the city sells long-term bonds in February, Year 3, before issuing its Year 2 statements, and uses the proceeds to repay the notes, the fund reports a \$3,000,000 other financing source for Year 2. If the city has not arranged the refinancing, the fund reports a \$3,000,000 note payable instead.

<MultipleChoice id="MCQ-BAR-00862">

During Year 2, Bear City's general fund had the following transactions:

| Transaction | Amount |
|---|--:|
| Proceeds of six-month tax anticipation notes issued in March | \$600,000 |
| Repayment of the tax anticipation notes in September | 600,000 |
| Interest paid on the tax anticipation notes in September | 18,000 |
| Proceeds of a five-year note payable used to buy fire trucks | 400,000 |
| Transfer in from a special revenue fund | 250,000 |

What amount should the general fund report as total other financing sources for Year 2?

- \$250,000
  > This leaves out the five-year note. Long-term borrowing is not a liability of a governmental fund, so its proceeds are an other financing source.
- \$400,000
  > This leaves out the transfer in. A transfer from another fund is an other financing source, not revenue.
- [o] \$650,000
  > The five-year note proceeds (\$400,000) and the transfer in (\$250,000). The tax anticipation notes are a fund liability, so their proceeds are not a financing source.
- \$1,250,000
  > This adds the tax anticipation note proceeds. Short-term notes repaid from the fund's current resources are fund liabilities: issuing them increases cash and notes payable, and repaying them reduces both.

In a governmental fund, long-term borrowing is an other financing source because the debt is reported only government-wide, but short-term borrowing is a fund liability. The tax anticipation notes were issued and repaid within the year, so they affect the operating statement only through the \$18,000 of interest, which is an expenditure. The other financing sources are the five-year note proceeds and the transfer in: \$400,000 + \$250,000 = \$650,000.

```drawing
id: FIG-BAR-00942
# The length of the loan decides where its proceeds go
text: A table. Cash borrowed, Six-month notes: Fund liability; Five-year note: Other financing source. Principal repaid, Six-month notes: Takes off the liability; Five-year note: Expenditure. Interest paid, Six-month notes: Expenditure; Five-year note: Expenditure.
table | Six-month notes | Five-year note
- Cash borrowed | Fund liability | __Other financing source__
- Principal repaid | Takes off the liability | Expenditure
- Interest paid | Expenditure | Expenditure
[phone]
table | Six-month | Five-year
- Borrowed | Liability | __Financing source__
- Repaid | Less liability | Expenditure
- Interest | Expenditure | Expenditure
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00863">

In November, Year 2, Grizzly County's capital projects fund issued \$5,000,000 of six-month bond anticipation notes for a courthouse and spent \$1,200,000 on construction by December 31. In February, Year 3, before its Year 2 financial statements were issued, the county sold \$5,000,000 of 20-year bonds and repaid the notes with the proceeds. What amounts should the capital projects fund report as notes payable at December 31, Year 2, and as other financing sources for Year 2, respectively?

- [o] \$0; \$5,000,000
  > The county refinanced the notes on a long-term basis before the statements were issued, so they are general long-term liabilities, reported only government-wide. The fund reports their proceeds as an other financing source.
- \$0; \$10,000,000
  > This also counts the \$5,000,000 of bonds sold in February, Year 3. That sale is a Year 3 transaction; for Year 2 it only shows that the notes qualify as long-term debt.
- \$5,000,000; \$0
  > This treats the notes as short-term borrowing. Bond anticipation notes are fund liabilities only when the government has not taken the steps, and shown the ability, to refinance them on a long-term basis.
- \$5,000,000; \$5,000,000
  > This reports the notes both as a fund liability and as an other financing source. A governmental fund reports a borrowing one way or the other: as a fund liability if it is short-term, or as an other financing source if it is general long-term debt.

Bond anticipation notes are fund liabilities unless all legal steps have been taken to refinance them and the government has shown that it can do so on a long-term basis, for example by selling the long-term bonds after year-end but before the statements are issued. Grizzly County did that in February, Year 3, so at December 31, Year 2, the notes are general long-term liabilities, reported only in the government-wide statements. The capital projects fund reports no notes payable and a \$5,000,000 other financing source for the note proceeds. The \$1,200,000 of construction is a capital outlay expenditure and does not change either amount.

```drawing
id: FIG-BAR-00943
# The bonds were sold in time to change the Year 2 statements
text: A timeline. November: Notes issued. December 31: Year-end. February: Bonds sold, notes repaid. Later: Statements issued.
timeline 10..16
- year gray 10..12 Year 2
- year gray 12..16 Year 3
- 10.5 w=300 November ;; Notes issued
- 12 w=300 December 31 ;; Year-end
- 13.5 ^ w=420 February ;; __Bonds sold, notes repaid__
- 15 w=300 Later ;; Statements issued
```

</MultipleChoice>

---

## Required Financial Statements {/* #required-financial-statements */}

Governmental funds present two statements, each with a column for every **major** fund and one aggregated column for all **nonmajor** funds:

| Statement | Purpose |
|---|---|
| **Balance Sheet** | Assets, deferred outflows, liabilities, deferred inflows, and fund balances at year-end |
| **Statement of Revenues, Expenditures, and Changes in Fund Balances** | Inflows, outflows, and the net change in fund balance for the year |

Each statement must also be reconciled to the government-wide statements, as discussed later in this chapter.

---

## Balance Sheet: Format and Components {/* #balance-sheet-format-and-components */}

The balance sheet uses a balance sheet format:

$$
\text{Assets} + \text{Deferred Outflows of Resources} = \text{Liabilities} + \text{Deferred Inflows of Resources} + \text{Fund Balances}
$$

| Assets | Liabilities | Fund Balances |
|---|---|---|
| Cash and cash equivalents | Accounts payable | Nonspendable |
| Investments | Accrued liabilities | Restricted |
| Receivables (taxes, accounts) | Due to other funds | Committed |
| Due from other funds | Unearned revenue | Assigned |
| Inventories | Matured debt and interest payable | Unassigned |
| Prepaid items | | |

<Picture name="pension-nest-egg" />

Because of the current financial resources focus, several large items are **not** on this balance sheet: capital assets, bonds and notes payable, the net pension and OPEB liabilities, and interest accrued on long-term debt that is not yet due. All of them appear only on the government-wide statement of net position.

### Fund Balance Classifications {/* #fund-balance-classifications */}

GASB 54 classifies fund balance by how tightly its use is constrained:

| Classification | Description |
|---|---|
| **Nonspendable** | Not in spendable form (inventories, prepaid items) or legally or contractually required to stay intact (permanent fund principal) |
| **Restricted** | Constrained by external parties (creditors, grantors, contributors, other governments' laws) or by the government's constitution or enabling legislation |
| **Committed** | Constrained by formal action of the government's highest decision-making authority, such as an ordinance; only the same kind of action can remove the constraint |
| **Assigned** | Intended for a specific purpose by the governing body or an official it has delegated that authority to. In governmental funds other than the general fund, any remaining positive balance that is not restricted or committed is assigned |
| **Unassigned** | The residual. Only the general fund reports a positive unassigned balance; another governmental fund reports negative unassigned fund balance if it has a deficit |

<MultipleChoice id="MCQ-BAR-00864">

At December 31, Year 2, Bear City's general fund reports total fund balance of \$5,000,000, which includes the following:

| Item | Amount |
|---|---:|
| Supplies inventories | \$200,000 |
| Unspent state grant that the grantor restricted to public safety | 600,000 |
| Amount the city council, its highest decision-making authority, set aside by ordinance for a new park | 900,000 |
| Amount the finance director, under authority delegated by the council, intends to spend on computer upgrades | 300,000 |

What amount should Bear City report as unassigned fund balance in its general fund?

- [o] \$3,000,000
  > Total fund balance of \$5,000,000 less the nonspendable inventories (\$200,000), the restricted grant (\$600,000), the committed park amount (\$900,000), and the assigned computer amount (\$300,000).
- \$3,200,000
  > This leaves the inventories in unassigned. Inventories are not in spendable form, so that part of fund balance is nonspendable.
- \$3,300,000
  > This leaves the finance director's amount in unassigned. An official to whom the governing body has delegated the authority can assign fund balance to a purpose without formal action by the council.
- \$3,900,000
  > This leaves the park amount in unassigned. An ordinance of the highest decision-making authority commits fund balance, and only another ordinance can remove the constraint.

The general fund classifies fund balance from most to least constrained: nonspendable (\$200,000 of inventories), restricted by an external grantor (\$600,000), committed by ordinance (\$900,000), and assigned by a delegated official (\$300,000). The residual, \$5,000,000 - \$2,000,000 = \$3,000,000, is unassigned. Only the general fund reports a positive unassigned balance.

```drawing
id: FIG-BAR-00944
# Four constraints come off before anything is unassigned
text: A running total: Fund balance, $5,000,000; nonspendable, minus $200,000; restricted, minus $600,000; committed, minus $900,000; assigned, minus $300,000; unassigned, $3,000,000.
bridge h=360 $
- (start) Fund balance | 5000000
- Nonspendable | -200000
- Restricted | -600000
- Committed | -900000
- Assigned | -300000
- (total) Unassigned | 3000000
[phone]
table | Amount
- Fund balance | $5,000,000
- Nonspendable | (200,000)
- Restricted | (600,000)
- Committed | (900,000)
- Assigned | (300,000)
- (total) Unassigned | $3,000,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00865">

Bear City's library construction fund, a capital projects fund, has a fund balance of \$700,000. Of that amount, \$500,000 is unspent bond proceeds that the bond covenants require the city to spend on the library. The other \$200,000 is from a general fund transfer, and neither an outside party nor a city ordinance constrains it. What amounts should the library construction fund report as restricted and assigned fund balance, respectively?

- \$0; \$700,000
  > This treats the bond proceeds as assigned. Bond covenants are a constraint imposed by creditors, an outside party, so the unspent proceeds are restricted.
- \$500,000; \$0
  > This leaves the \$200,000 as unassigned, as the general fund would. Only the general fund reports a positive unassigned balance; in other governmental funds, the remaining positive balance is assigned.
- [o] \$500,000; \$200,000
  > The bond proceeds are restricted by the covenants, and the rest of the balance, which is neither restricted nor committed, is assigned to the fund's purpose.
- \$700,000; \$0
  > This treats the whole balance as restricted because the fund exists to build the library. Only the bond proceeds carry an external constraint; the transfer from the general fund does not.

GASB 54 classifies fund balance by the source of its constraints. The \$500,000 of unspent bond proceeds is restricted because creditors imposed the constraint. The \$200,000 from the general fund is neither restricted nor committed, and because it sits in a governmental fund other than the general fund, it is assigned rather than unassigned.

</MultipleChoice>

#### Stabilization Arrangements {/* #stabilization-arrangements */}

<Picture name="bank-umbrella" />

Many governments keep a rainy-day reserve, an amount set aside for emergencies or for revenue shortfalls. GASB 54 does not give these **stabilization arrangements** a classification of their own; it sorts them by the source of the constraint, like any other fund balance. A stabilization amount is restricted if an outside party or enabling legislation imposes the constraint. It is committed only if two conditions are met: the highest decision-making authority set the amount aside by formal action, such as an ordinance, and that action spells out the circumstances in which the amount may be spent, which must be specific and **not expected to occur routinely**. A stabilization amount that meets neither test is not assigned. In the general fund it is reported as **unassigned**. The notes describe each stabilization arrangement: the authority for it, the requirements for adding to it, and the conditions under which it may be spent.

<Picture name="house-storm" />

For example, Bear City's council passes an ordinance that sets aside \$2,000,000 of general fund balance to be spent only after a natural disaster declared by the governor. That condition is specific and not routine, so the \$2,000,000 is committed. If the ordinance instead let the council draw on the money whenever the budget does not balance, the condition would be routine, and the \$2,000,000 would remain in unassigned fund balance even though an ordinance set it aside.

<MultipleChoice id="MCQ-BAR-00866">

At December 31, Year 2, Grizzly County's general fund reports total fund balance of \$9,000,000, which includes the following:

| Item | Amount |
|---|---:|
| Prepaid insurance | \$100,000 |
| Amount set aside by ordinance of the county board, the county's highest decision-making authority, to be spent only if sales tax revenue falls more than 15% below the prior year's | 1,500,000 |
| Amount set aside by ordinance of the county board to be spent whenever budgeted expenditures exceed budgeted revenues | 800,000 |
| Amount the finance director, under authority delegated by the board, intends to spend on a new payroll system | 400,000 |

What amounts should Grizzly County report as committed and unassigned fund balance in its general fund, respectively?

- \$0; \$8,500,000
  > This leaves both stabilization amounts in unassigned. A stabilization amount is committed when the highest authority sets it aside by formal action for specific circumstances that are not expected to occur routinely, as a 15% drop in sales tax revenue is.
- \$1,500,000; \$6,200,000
  > This reports the \$800,000 as assigned. GASB 54 does not allow a stabilization amount that fails the committed criteria to be assigned; in the general fund, it is unassigned.
- [o] \$1,500,000; \$7,000,000
  > The sales tax reserve is committed. The budget-gap reserve stays in unassigned: \$9,000,000 - \$100,000 nonspendable - \$1,500,000 committed - \$400,000 assigned.
- \$2,300,000; \$6,200,000
  > This commits both reserves because both were set aside by ordinance. Formal action is not enough: a gap between budgeted expenditures and revenues arises routinely, so the \$800,000 is not committed.

GASB 54 has no separate classification for stabilization arrangements. A stabilization amount is committed only if the highest decision-making authority set it aside by formal action and the circumstances for spending it are specific and not expected to occur routinely. A fall in sales tax revenue of more than 15% qualifies; a budget gap, which arises routinely, does not, so that \$800,000 is unassigned. Fund balance is nonspendable \$100,000 (prepaid insurance), committed \$1,500,000, assigned \$400,000, and unassigned \$9,000,000 - \$2,000,000 = \$7,000,000.

```drawing
id: FIG-BAR-00945
# A reserve for ordinary budget gaps is not committed
text: Questions in order. Did the board set it aside by formal action? If no: Unassigned. Does it say exactly when it may be spent? If no: Unassigned. Is that something that seldom happens? If no: $800,000 is unassigned. At the end: $1,500,000 is committed.
fork
- Did the board set it aside by formal action? | No > Unassigned
- Does it say exactly when it may be spent? | No > Unassigned
- Is that something that seldom happens? | No > $800,000 is unassigned
- (end) $1,500,000 is committed
```

</MultipleChoice>

### Example: Bear City Governmental Funds Balance Sheet {/* #example-bear-city-governmental-funds-balance-sheet */}

```statement
Bear City Governmental Funds
Balance Sheet

| General fund | Debt service fund | Capital projects fund | Nonmajor funds | Total
Assets:
  Cash and investments | $4,800,000 | $1,200,000 | $3,500,000 | $950,000 | $10,450,000
  Property taxes receivable | 1,600,000 | 400,000 | - | 200,000 | 2,200,000
  Due from other funds | 300,000 | - | - | - | 300,000
  Inventories | 150,000 | - | - | - | 150,000
---
    Total assets | $6,850,000 | $1,600,000 | $3,500,000 | $1,150,000 | $13,100,000
===

Liabilities:
  Accounts payable | $620,000 | - | $800,000 | $90,000 | $1,510,000
  Due to other funds | - | - | - | 300,000 | 300,000
  Unearned revenue | 200,000 | - | - | 50,000 | 250,000
---
    Total liabilities | 820,000 | - | 800,000 | 440,000 | 2,060,000

Deferred inflows of resources:
  Unavailable revenue (property taxes) | 400,000 | 100,000 | - | 50,000 | 550,000

Fund balances:
  Nonspendable | 150,000 | - | - | - | 150,000
  Restricted | - | 1,500,000 | 2,700,000 | 500,000 | 4,700,000
  Committed | 800,000 | - | - | 160,000 | 960,000
  Assigned | 500,000 | - | - | - | 500,000
  Unassigned | 4,180,000 | - | - | - | 4,180,000
---
    Total fund balances | 5,630,000 | 1,500,000 | 2,700,000 | 660,000 | 10,490,000
---
Total liabilities, deferred inflows, and fund balances | $6,850,000 | $1,600,000 | $3,500,000 | $1,150,000 | $13,100,000
===
```

<MultipleChoice id="MCQ-BAR-00867">

At December 31, Year 2, Bear City's general fund has the following:

| Item | Amount |
|---|--:|
| Accounts payable to vendors | \$400,000 |
| Salaries for the last week of December, paid January 5, Year 3 | 60,000 |
| Cash received from a state grant whose eligibility requirements the city has not yet met | 90,000 |
| Property taxes receivable not expected to be collected within 60 days after year-end | 150,000 |
| Compensated absences of general fund employees, including \$20,000 owed to employees who retired in December and had not been paid | 800,000 |
| Interest accrued on general obligation bonds, due February 1, Year 3 | 70,000 |

What amount should Bear City report as total liabilities in its general fund balance sheet?

- [o] \$570,000
  > Accounts payable \$400,000 + salaries payable \$60,000 + the grant advance \$90,000 + matured compensated absences \$20,000.
- \$640,000
  > This includes the \$70,000 of accrued bond interest. Interest on general long-term debt is not a fund liability until it is due, on February 1, Year 3.
- \$720,000
  > This counts the \$150,000 of unavailable property taxes as a liability. That receivable is offset by a deferred inflow of resources, not a liability.
- \$1,350,000
  > This includes the whole compensated absences liability. Only the matured \$20,000 owed to retired employees is a fund liability; the rest is reported only in the government-wide statements.

A governmental fund balance sheet reports only the liabilities that will be paid from current financial resources. Accounts payable and salaries owed at year-end qualify, and so does the \$90,000 grant advance, which is a liability (unearned revenue) because the city has not met the grant's eligibility requirements. Only the matured \$20,000 of compensated absences is a fund liability. The accrued bond interest is not due until next year, and the \$150,000 of property taxes not yet available is a deferred inflow of resources. \$400,000 + \$60,000 + \$90,000 + \$20,000 = \$570,000.

```drawing
id: FIG-BAR-00946
# What the general fund owes now, and what waits
text: Fund liability: $570,000: Vendors: $400,000; Salaries: $60,000; Grant advance: $90,000; Retirees' leave: $20,000. Not a fund liability: Other leave: $780,000; Bond interest: $70,000; Late taxes: $150,000, a deferred inflow.
buckets
- Fund liability: $570,000
  - Vendors: $400,000
  - Salaries: $60,000
  - Grant advance: $90,000
  - Retirees' leave: $20,000
- Not a fund liability
  - Other leave: $780,000
  - Bond interest: $70,000
  - Late taxes: $150,000, // a deferred inflow
```

</MultipleChoice>

---

## Statement of Revenues, Expenditures, and Changes in Fund Balances {/* #statement-of-revenues-expenditures-and-changes-in-fund-balances */}

<Picture name="checklist" />

The operating statement for governmental funds follows a fixed order:

1. **Revenues**, classified by source.
2. **Expenditures**, classified by function for current operations, then debt service and capital outlay.
3. **Excess (deficiency) of revenues over expenditures.**
4. **Other financing sources and uses.**
5. **Unusual or infrequent items**, if any.
6. **Net change in fund balances**, then beginning and ending fund balances.

| Revenue Category | Examples |
|---|---|
| Taxes | Property, sales, and income taxes |
| Licenses and permits | Business licenses, building permits, vehicle registrations |
| Intergovernmental | Federal and state grants, shared revenues |
| Charges for services | Recording fees, park fees, court costs |
| Fines and forfeitures | Traffic fines, code enforcement penalties |
| Investment earnings | Interest, changes in the fair value of investments |
| Miscellaneous | Donations, small sales of surplus property |

| Expenditure Classification | Examples |
|---|---|
| **Current:** general government, public safety, public works, health and welfare, culture and recreation, education | City council and finance department; police and fire; streets and sanitation; clinics; parks and libraries; schools (if the government runs them) |
| **Debt service:** principal and interest | Bond principal and interest payments |
| **Capital outlay** | Building construction, equipment purchases |

**Other financing sources and uses** change fund balance but are not revenues or expenditures:

| Item | Classification |
|---|---|
| Transfers in and transfers out | Other financing source; other financing use |
| Face amount of bonds issued | Other financing source |
| Premium on bonds issued (discount) | Other financing source (use) |
| Proceeds from sales of capital assets | Usually an other financing source; small amounts are often reported as miscellaneous revenue |
| Payment to a refunding bond escrow agent | Other financing use |

<Picture name="underwriter-keeps-slice" />

Bond issuance costs, such as underwriting and legal fees, are debt service expenditures, even when the underwriter withholds them from the proceeds. The face amount and any premium are still reported in full as other financing sources.

**Unusual or infrequent items.** GASB 103 replaced the old special and extraordinary items with one category: transactions and events that are unusual in nature **or** infrequent in occurrence. In the governmental fund operating statement, each such item is reported **after** other financing sources and uses, as the last flow before the net change in fund balances. Its inflows and outflows are shown separately, not netted. For example, flood cleanup costs of \$10,000,000 and the \$2,500,000 state grant received to help pay them would appear as two lines. Debt refundings are never unusual or infrequent items in governmental funds, because they are already reported as other financing sources and uses.

<MultipleChoice id="MCQ-BAR-00868">

During Year 2, Grizzly County's debt service fund had the following transactions:

| Transaction | Amount |
|---|--:|
| Transfer in from the general fund | \$1,500,000 |
| Principal paid on serial bonds | 1,000,000 |
| Interest paid on serial bonds | 400,000 |
| Face amount of refunding bonds issued at par | 3,050,000 |
| Issuance costs withheld from the refunding bond proceeds by the underwriter | 50,000 |
| Remaining refunding bond proceeds paid to an escrow agent to defease old bonds | 3,000,000 |

What amount should the debt service fund report as total expenditures for Year 2?

- \$450,000
  > This leaves out the \$1,000,000 of principal, as the government-wide statements would. In a governmental fund, principal paid on long-term debt is a debt service expenditure.
- \$1,400,000
  > This leaves out the issuance costs, as if they simply reduced the bond proceeds. Issuance costs are debt service expenditures, even when the underwriter withholds them.
- [o] \$1,450,000
  > Principal (\$1,000,000), interest (\$400,000), and the refunding bond issuance costs (\$50,000).
- \$4,450,000
  > This counts the payment to the escrow agent as an expenditure. A payment to a refunding bond escrow agent from refunding bond proceeds is an other financing use.

The debt service fund's expenditures are the principal and interest it paid, \$1,400,000, plus the \$50,000 of issuance costs on the refunding bonds, for \$1,450,000. The other items are not expenditures: the transfer in and the \$3,050,000 face amount of the refunding bonds are other financing sources, and the \$3,000,000 paid to the escrow agent is an other financing use.

</MultipleChoice>

### Example: Bear City Statement of Revenues, Expenditures, and Changes in Fund Balances {/* #example-bear-city-statement-of-revenues-expenditures-and-changes-in-fund-balances */}

```statement
Bear City Governmental Funds
Statement of Revenues, Expenditures, and Changes in Fund Balances

| General fund | Debt service fund | Capital projects fund | Nonmajor funds | Total
Revenues:
  Property taxes | $8,200,000 | $2,100,000 | - | $600,000 | $10,900,000
  Sales taxes | 3,400,000 | - | - | - | 3,400,000
  Licenses and permits | 450,000 | - | - | 80,000 | 530,000
  Intergovernmental | 1,800,000 | - | 2,500,000 | 400,000 | 4,700,000
  Charges for services | 900,000 | - | - | 150,000 | 1,050,000
  Investment earnings | 180,000 | 50,000 | 120,000 | 30,000 | 380,000
---
    Total revenues | 14,930,000 | 2,150,000 | 2,620,000 | 1,260,000 | 20,960,000

Expenditures:
  Current:
    General government | 3,200,000 | - | - | 200,000 | 3,400,000
    Public safety | 5,800,000 | - | - | 300,000 | 6,100,000
    Public works | 2,400,000 | - | - | 500,000 | 2,900,000
    Culture and recreation | 1,100,000 | - | - | 180,000 | 1,280,000
  Debt service:
    Principal | - | 1,800,000 | - | - | 1,800,000
    Interest | - | 950,000 | - | - | 950,000
  Capital outlay | 600,000 | - | 4,200,000 | - | 4,800,000
---
    Total expenditures | 13,100,000 | 2,750,000 | 4,200,000 | 1,180,000 | 21,230,000
---
Excess (deficiency) of revenues over expenditures | 1,830,000 | (600,000) | (1,580,000) | 80,000 | (270,000)

Other financing sources (uses):
  Transfers in | - | 700,000 | 500,000 | - | 1,200,000
  Transfers out | (1,200,000) | - | - | - | (1,200,000)
  Bond proceeds | - | - | 3,000,000 | - | 3,000,000
---
    Total other financing sources (uses) | (1,200,000) | 700,000 | 3,500,000 | - | 3,000,000
---
Net change in fund balances | 630,000 | 100,000 | 1,920,000 | 80,000 | 2,730,000
Fund balances, beginning | 5,000,000 | 1,400,000 | 780,000 | 580,000 | 7,760,000
---
Fund balances, ending | $5,630,000 | $1,500,000 | $2,700,000 | $660,000 | $10,490,000
===
```

The ending fund balances tie to the balance sheet. Transfers in and out offset to zero in the total column, and the \$3,000,000 of bond proceeds is an other financing source, never revenue.

```drawing
id: FIG-BAR-00179
# Borrowing, not revenue, raised the fund balances
text: A running total of Bear City's governmental fund balances. They begin at $7,760,000. Revenues add $20,960,000, and expenditures take off a little more, $21,230,000. Bond proceeds, an other financing source, add $3,000,000. The balances end at $10,490,000.
bridge h=420 lines=2 $
- (start) Beginning // balances | 7760000
- Revenues | +20960000
- Expenditures | -21230000
- Bond // proceeds | +3000000
- (total) Ending // balances | 10490000
[phone]
svg h=570 w=760
<text x="0" y="34">Beginning balances</text><text x="760" y="34" text-anchor="end" font-weight="500">$7,760,000</text><bar x="0" y="52" width="205" height="40" class="gray" />
<text x="0" y="152">Revenues</text><text x="760" y="152" text-anchor="end" font-weight="500">+$20,960,000</text><bar x="205" y="170" width="555" height="40" class="green" />
<text x="0" y="270">Expenditures</text><text x="760" y="270" text-anchor="end" font-weight="500">-$21,230,000</text><bar x="198" y="288" width="562" height="40" class="dark" />
<text x="0" y="388">Bond proceeds</text><text x="760" y="388" text-anchor="end" font-weight="500">+$3,000,000</text><bar x="198" y="406" width="79" height="40" class="green" />
<text x="0" y="506">Ending balances</text><text x="760" y="506" text-anchor="end" font-weight="500">$10,490,000</text><bar x="0" y="524" width="278" height="40" class="gray" />
```

<MultipleChoice id="MCQ-BAR-00869">

During Year 2, Grizzly County's capital projects fund for a new jail had the following transactions:

| Transaction | Amount |
|---|--:|
| General obligation bonds issued at 102, face amount | \$5,000,000 |
| Issuance costs withheld from the bond proceeds by the underwriter | 60,000 |
| Transfer in from the general fund | 400,000 |
| State construction grant received | 1,000,000 |
| Payments to the construction contractor | 4,200,000 |

What amount should the capital projects fund report as total other financing sources for Year 2?

- \$5,400,000
  > This leaves out the \$100,000 premium. In a governmental fund, a premium on bonds issued is an other financing source, along with the face amount.
- \$5,440,000
  > This nets the \$60,000 of issuance costs against the bond proceeds. Issuance costs are debt service expenditures, even when the underwriter withholds them, so the face amount and premium are reported in full.
- [o] \$5,500,000
  > Face amount \$5,000,000 + premium \$100,000 + transfer in \$400,000.
- \$6,500,000
  > This adds the state construction grant. A grant is intergovernmental revenue, reported above the excess of revenues over expenditures, not an other financing source.

In a governmental fund, borrowing and transfers are other financing sources, not revenues. The bonds sold at 102, so the fund reports the \$5,000,000 face amount and the \$100,000 premium as other financing sources and the \$60,000 of issuance costs as a debt service expenditure. Adding the \$400,000 transfer in gives \$5,500,000. The state grant is intergovernmental revenue, and the contractor payments are capital outlay expenditures.

</MultipleChoice>

### Leases Paid from Governmental Funds {/* #leases-paid-from-governmental-funds */}

<Picture name="rental" />

When a government leases equipment or a building as lessee under GASB 87, it gets the right to use an asset in exchange for a stream of payments, much like buying the asset with borrowed money. The governmental funds treat it that way. At the **commencement** of the lease term, the fund reports a capital outlay expenditure and an other financing source, each equal to the initial lease liability, the present value of the payments expected during the lease term. Neither the lease asset nor the lease liability appears on the fund balance sheet. Each later payment is treated like a payment on general long-term debt: a debt service expenditure, split between principal and interest, recognized when it is due.

**Short-term leases** are the exception. A lease whose maximum possible term under the contract, including any options to extend, is 12 months or less creates no lease liability or lease asset, so nothing is recorded at commencement. The payments are simply expenditures as they come due under the contract.

<Picture name="big-copier" />

For example, on January 1, Year 2, Bear City's general fund leases copiers for three years, with payments of \$20,000 due each December 31. At a 5% discount rate, the initial lease liability is \$20,000 × 2.723248 = \$54,465. On January 1, the general fund reports a capital outlay expenditure and an other financing source of \$54,465. On December 31, it reports debt service expenditures of \$2,723 for interest (5% of \$54,465) and \$17,277 for principal. The fund's entries are:

```journal
Jan 1
Dr. Expenditures (Capital Outlay)[xp] 54,465
Cr. Other Financing Source (Lease)[ofs] 54,465
```

```journal
Dec 31
Dr. Expenditures (Debt Service, Interest)[xp] 2,723
Dr. Expenditures (Debt Service, Principal)[xp] 17,277
Cr. Cash[a] 20,000
```

The government-wide statements instead report a lease asset, which is amortized, and a lease liability. So the same lease gives two very different amounts for Year 2. The fund reports \$54,465 + \$20,000 = \$74,465 of expenditures. The government-wide statements report amortization of \$54,465 ÷ 3 = \$18,155 and interest of \$2,723, for \$20,878 of expense. In Years 3 and 4, the fund reports only the \$20,000 payment.

```drawing
id: FIG-BAR-01520
# The fund shows the whole lease on day one
text: Bear City's copier lease in Year 2. The general fund reports $74,465 of expenditures: $54,465 of capital outlay when the lease starts, and $20,000 of debt service. The government-wide statements report $20,878 of expense: $18,155 of amortization and $2,723 of interest.
stack max=74465 Expenditures in the fund: $74,465
- gray 54465 $54,465 ;; Capital outlay
- green 20000 $20,000 ;; Debt service
stack max=74465 Expense government-wide: $20,878
- dark 18155 $18,155 ;; Amortization
- green 2723 $2,723 ;; Interest
```

<MultipleChoice id="MCQ-BAR-00870">

On January 1, Year 2, Grizzly County's general fund leased road equipment with a 10-year useful life for four years, with payments of \$100,000 due each December 31 and no purchase option. The county's discount rate is 6%, and the present value of an ordinary annuity of \$1 for four periods at 6% is 3.465106. What total amount should the general fund report as expenditures for the lease for Year 2?

- \$100,000
  > This reports only the December 31 payment, as if no lease liability were recognized. At commencement, the fund also reports a capital outlay expenditure equal to the initial lease liability.
- \$107,419
  > This is the government-wide expense: amortization of \$86,628 (\$346,511 ÷ 4) plus interest of \$20,791. A governmental fund does not amortize the lease asset; it reports capital outlay at commencement and debt service when payments come due.
- \$346,511
  > This reports only the capital outlay at commencement. The \$100,000 paid on December 31 is also an expenditure, reported as debt service for principal and interest.
- [o] \$446,511
  > A capital outlay expenditure of \$346,511 at commencement, equal to the initial lease liability, plus the \$100,000 payment on December 31, reported as debt service: \$20,791 of interest and \$79,209 of principal.

The initial lease liability is \$100,000 × 3.465106 = \$346,511. At commencement, the general fund reports a capital outlay expenditure and an other financing source of \$346,511. The December 31 payment is a debt service expenditure, split into interest of \$346,511 × 6% = \$20,791 and principal of \$79,209. Total Year 2 expenditures are \$346,511 + \$100,000 = \$446,511, offset in part by the \$346,511 other financing source. The equipment's useful life matters only government-wide, where the lease asset is amortized over the shorter of the lease term and the useful life.

```drawing
id: FIG-BAR-00947
# In its first year, a lease is an expenditure twice
text: Bars to compare. Expenditures: $446,511: $346,511 (capital outlay, for the equipment) and $100,000 (the payment). Other financing source: $346,511 (the lease liability). The payment is $20,791 of interest and $79,209 of principal.
stack max=446511 Expenditures: $446,511
- gray 346511 $346,511 ;; Capital outlay, for the equipment
- green 100000 $100,000 ;; The payment
stack max=446511 Other financing source
- gray 346511 $346,511 ;; The lease liability
small The payment is $20,791 of interest and $79,209 of principal.
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00871">

During Year 2, Bear City's general fund signed four leases:

| Leased asset | Noncancelable term | Option to extend |
|---|---|---|
| Backhoe | 6 months | One 6-month extension, which the city expects to exercise |
| Office trailer | 9 months | None |
| Parking lot | 12 months | None |
| Storage tent | 10 months | One 4-month extension, which the city does not expect to exercise |

For which lease should the general fund report a capital outlay expenditure and an other financing source at commencement?

- The backhoe lease
  > Including the extension, the backhoe lease can run at most 12 months, so it is a short-term lease, even though the city expects to extend it. Its payments are expenditures as they come due.
- The office trailer lease
  > A 9-month lease with no option to extend is a short-term lease. Nothing is recorded at commencement; the payments are expenditures as they come due.
- The parking lot lease
  > The short-term lease exception covers a maximum possible term of 12 months or less, so a 12-month lease with no option to extend qualifies.
- [o] The storage tent lease
  > With the extension, the lease could run 14 months. The short-term test uses the maximum possible term, however unlikely the extension is, so this lease is not short-term and is recorded at commencement.

A short-term lease is one whose maximum possible term under the contract, including any options to extend, is 12 months or less at commencement, regardless of how likely the options are to be exercised. The backhoe (6 + 6 = 12 months), office trailer (9 months), and parking lot (12 months) leases qualify, so the general fund simply reports their payments as expenditures when due. The storage tent lease could run 10 + 4 = 14 months, so it is not short-term: the general fund reports a capital outlay expenditure and an other financing source equal to the lease liability.

```drawing
id: FIG-BAR-00948
# An option counts even when no one expects to use it
text: Columns. Backhoe: 6 (Months of the term), 6 (Months of the option). Office trailer: 9 (Months of the term). Parking lot: 12 (Months of the term). Storage tent: 10 (Months of the term), 4 (Months of the option). Only the tent's lease could run past 12 months.
columns h=360 stacked
- (legend) gray Months of the term
- (legend) green Months of the option
- Backhoe | 6 | 6
- Office trailer | 9
- Parking lot | 12
- Storage tent | 10 | 4
small Only the tent's lease could run past 12 months.
[phone]
table Months | Term | Option | Longest
- Backhoe | 6 | 6 | 12
- Trailer | 9 | | 9
- Parking lot | 12 | | 12
- Tent | 10 | 4 | __14__
```

</MultipleChoice>

### Interfund Activity in the Operating Statement {/* #interfund-activity-in-the-operating-statement */}

Transfers are only one of four kinds of interfund activity, and the other three never appear as other financing sources and uses. Each is reported by its substance:

| Activity | How the funds report it |
|---|---|
| **Interfund loan**, to be repaid | A receivable (due from other funds) in the lending fund and a payable (due to other funds) in the borrowing fund |
| **Interfund services provided and used**, such as water the general fund buys from the city's utility at its normal rates | Revenue in the selling fund and an expenditure (or expense) in the buying fund, as if they were outside parties |
| **Reimbursement** of a cost one fund paid for another | The paying fund reduces its expenditure, and the fund responsible for the cost reports it |
| **Transfer**, with no repayment and no exchange | An other financing use in the paying fund and an other financing source in the receiving fund |

<Picture name="two-pockets" />

If a loan will not be repaid within a reasonable time, the part not expected to be repaid is reported as a transfer.

Payments to component units follow a related rule. A **blended** component unit is reported as one of the government's funds, so a subsidy to it is a transfer. A **discretely presented** component unit is not, so flows between it and the primary government are reported as if it were an outside party: a subsidy from the general fund is an expenditure. Loans to it and repayments, which affect only the balance sheet, are still receivables and payables.

For example, during Year 2 Bear City's general fund pays the water utility \$80,000 for water, sends \$300,000 to the debt service fund for bond payments, lends \$100,000 to a capital projects fund that will repay it in Year 3, and is repaid \$20,000 by a special revenue fund for supplies the general fund bought on that fund's behalf. The general fund reports an \$80,000 expenditure, a \$300,000 transfer out, a \$100,000 receivable, and \$20,000 less in supplies expenditures.

<MultipleChoice id="MCQ-BAR-00872">

Grizzly County's general fund has recorded \$9,000,000 of expenditures for Year 2, including \$40,000 for road salt it bought for the road fund, a special revenue fund. It has not yet recorded the following:

| Item | Amount |
|---|--:|
| Electricity billed by the county's electric utility, an enterprise fund, at its normal rates | \$150,000 |
| Payment to the debt service fund for principal and interest due on general obligation bonds | 600,000 |
| Repayment received from the road fund for the road salt | 40,000 |
| Loan to the county's internal service fund, to be repaid in Year 3 | 200,000 |

What amount should the general fund report as total expenditures for Year 2?

- [o] \$9,110,000
  > \$9,000,000 plus the \$150,000 electricity bill, an interfund service reported like a purchase from an outside utility, less the \$40,000 reimbursement, which moves the road salt to the road fund.
- \$9,150,000
  > This leaves the road salt in general fund expenditures and treats the repayment as revenue. A reimbursement moves the cost to the fund responsible for it, so the general fund reduces its expenditures by \$40,000.
- \$9,310,000
  > This counts the loan as an expenditure. A loan that the internal service fund will repay is a receivable (due from other funds) in the general fund.
- \$9,710,000
  > This counts the payment to the debt service fund as a debt service expenditure. The general fund reports it as a transfer out; the debt service fund reports the principal and interest expenditures.

Only two of the items change the general fund's expenditures. The electricity is an interfund service provided and used, so the general fund reports an expenditure, as it would for a bill from an outside utility, and the electric utility reports revenue. The road fund's repayment is a reimbursement, so the general fund reduces its expenditures and the road fund reports the \$40,000 as its own expenditure. The payment to the debt service fund is a transfer out, and the loan is a receivable. \$9,000,000 + \$150,000 - \$40,000 = \$9,110,000.

```drawing
id: FIG-BAR-00949
# What each kind of payment is, on both sides
text: A table. Electricity billed, General fund: Expenditure; The other fund: Revenue. Road salt repaid, General fund: Less expenditure; The other fund: Expenditure. Money for debt service, General fund: Transfer out; The other fund: Transfer in. Loan, General fund: Receivable; The other fund: Liability.
table | General fund | The other fund
- Electricity billed | Expenditure | Revenue
- Road salt repaid | __Less expenditure__ | Expenditure
- Money for debt service | Transfer out | Transfer in
- Loan | Receivable | Liability
[phone]
table For | General fund | Other fund
- Power | Expenditure | Revenue
- Salt | __Less expenditure__ | Expenditure
- Debt | Transfer out | Transfer in
- Loan | Receivable | Liability
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00873">

During Year 2, Bear City's general fund made the following payments:

| Payment | Amount |
|---|--:|
| Annual subsidy to the city's transit authority, a discretely presented component unit | \$500,000 |
| Annual subsidy to the city's housing authority, a blended component unit reported as a special revenue fund | 200,000 |
| Payment to the capital projects fund for a new fire station, with no repayment expected | 700,000 |
| Loan to the parking enterprise fund, of which the city does not expect \$100,000 to be repaid within a reasonable time | 300,000 |

What amount should the general fund report as other financing uses for Year 2?

- \$800,000
  > This treats the housing authority subsidy as an expenditure. A blended component unit is reported as one of the city's funds, so a subsidy to it is a transfer out.
- \$900,000
  > This treats the whole \$300,000 as a loan. The \$100,000 the city does not expect to be repaid within a reasonable time is a transfer, not a loan.
- [o] \$1,000,000
  > Transfers out to the housing authority (\$200,000) and the capital projects fund (\$700,000), plus the \$100,000 of the loan that will not be repaid.
- \$1,500,000
  > This adds the transit authority subsidy. Flows to a discretely presented component unit are reported as if it were an outside party, so the subsidy is an expenditure, not a transfer.

The general fund's other financing uses are its transfers out. The payments to the capital projects fund and to the blended housing authority are transfers, and so is the \$100,000 of the loan that will not be repaid within a reasonable time; the other \$200,000 of the loan is a receivable from the parking fund. The transit authority is a discretely presented component unit, so its \$500,000 subsidy is an expenditure. \$200,000 + \$700,000 + \$100,000 = \$1,000,000.

```drawing
id: FIG-BAR-00950
# Not every payment to a part of the city is a transfer
text: Questions in order. Is it to a discretely presented unit? If yes: Expenditure: $500,000. Will it be paid back in a reasonable time? If yes: Receivable: $200,000. At the end: Transfers out: $1,000,000.
fork
- Is it to a discretely presented unit? | Yes > Expenditure: $500,000
- Will it be paid back in a reasonable time? | Yes > Receivable: $200,000
- (end) Transfers out: $1,000,000
```

</MultipleChoice>

### Refundings Paid from Existing Resources {/* #refundings-paid-from-existing-resources */}

<Picture name="bond-swap" />

A payment to a refunding bond escrow agent is an other financing use when it comes from the proceeds of the refunding bonds: the new debt brings resources in as an other financing source, and the same resources go out to retire the old debt. A government can also defease bonds with money it already has, by placing existing resources, such as cash accumulated in the debt service fund, in an irrevocable trust with an escrow agent that will pay the old bonds' principal and interest. No new debt comes in to offset that payment, so it is reported as a **debt service expenditure**. The same is true of any part of an escrow deposit that comes from existing resources rather than from refunding bond proceeds.

For example, Bear City issues \$4,000,000 of refunding bonds at par and deposits \$4,300,000 with an escrow agent: the \$4,000,000 of proceeds and \$300,000 already in its debt service fund. The debt service fund reports a \$4,000,000 other financing source for the refunding bonds, a \$4,000,000 other financing use for the payment to the escrow agent from the proceeds, and a \$300,000 debt service expenditure for the payment from existing resources:

```journal
Dr. Cash[a] 4,000,000
Cr. Other Financing Source (Refunding Bonds Issued)[ofs] 4,000,000
```

```journal
Dr. Other Financing Use (Payment to Escrow Agent)[ofu] 4,000,000
Dr. Expenditures (Debt Service)[xp] 300,000
Cr. Cash[a] 4,300,000
```

In the government-wide statements, the old bonds are removed and the new bonds are reported as a liability. The price paid to retire the old bonds (the **reacquisition price**) is rarely the same as their **net carrying amount**, which is the face amount plus any unamortized premium or less any unamortized discount. A business would report the difference at once as a gain or loss. A government defers it, because it has only replaced one debt with another:

- **Price higher than the carrying amount:** the difference is a **deferred outflow of resources**, which adds to interest expense over time.
- **Price lower than the carrying amount:** it is a **deferred inflow of resources**, which reduces interest expense over time.

Either one is recognized over the remaining life of the old debt or the life of the new debt, whichever is **shorter**. Suppose Bear City's old bonds had a net carrying amount of \$4,120,000 and 9 years left, and the new bonds run for 12 years. The deferred outflow is \$4,300,000 - \$4,120,000 = \$180,000, and it adds \$180,000 ÷ 9 = \$20,000 a year to interest expense.

```journal
Dr. Bonds Payable (Old Bonds)[l] 4,120,000
Dr. Deferred Outflow (Loss on Refunding)[do] 180,000
Cr. Cash[a] 4,300,000
```

```drawing
id: FIG-BAR-01521
# One payment, split two ways
text: Bear City pays $4,300,000 to the escrow agent. In the debt service fund, the $4,000,000 that came from the new bonds is an other financing use, and the $300,000 that came from the city's own cash is a debt service expenditure. Government-wide, $4,120,000 removes the old bonds, and $180,000 is a deferred outflow of resources.
stack max=4300000 In the fund, by where the money came from
- gray 4000000 $4,000,000 ;; Financing use: the new bonds
- green 300000 $300,000 ;; Expenditure: its own cash
stack max=4300000 Government-wide, by what it paid for
- gray 4120000 $4,120,000 ;; The old bonds
- green 180000 $180,000 ;; Deferred outflow
```

Proprietary funds defer the difference in the same way (see [Deferred Amounts From Debt Refundings](proprietary-funds-financial-statements.md#deferred-amounts-from-debt-refundings)).

<MultipleChoice id="MCQ-BAR-00874">

Grizzly County's debt service fund had the following transactions in Year 2:

| Transaction | Amount |
|---|--:|
| Interest paid on general obligation bonds | \$900,000 |
| Principal paid on general obligation bonds at maturity | 1,500,000 |
| Cash already held in the fund, placed in an irrevocable trust with an escrow agent to defease term bonds with a face amount of \$2,000,000; no new debt was issued | 2,100,000 |
| Transfer in from the general fund | 2,600,000 |

What amount should the debt service fund report as total debt service expenditures for Year 2?

- \$2,400,000
  > This treats the payment to the escrow agent as an other financing use. That treatment applies only to payments from refunding bond proceeds; a payment from existing resources is a debt service expenditure.
- \$3,000,000
  > This leaves out the \$1,500,000 of principal paid at maturity, as the government-wide statements would. In a governmental fund, principal is a debt service expenditure.
- \$4,400,000
  > This uses the \$2,000,000 face amount of the defeased bonds. The expenditure is the \$2,100,000 the fund actually paid to the escrow agent.
- [o] \$4,500,000
  > Interest (\$900,000), principal (\$1,500,000), and the \$2,100,000 paid to the escrow agent from existing resources.

Debt service expenditures include the principal and interest paid on general long-term debt. When a government defeases debt by paying an escrow agent from existing resources, no refunding bonds provide an offsetting other financing source, and the payment is a debt service expenditure. \$900,000 + \$1,500,000 + \$2,100,000 = \$4,500,000. The transfer in is an other financing source.

</MultipleChoice>

---

## Major Fund Reporting {/* #major-fund-reporting */}

<Picture name="hurdles" />

Each **major** fund gets its own column; all other governmental funds are combined in one nonmajor column. A fund is major if:

- it is the **general fund** (always major); or
- it passes **both** parts of the size test for the same element (total assets and deferred outflows, total liabilities and deferred inflows, revenues, or expenditures):
  1. the element is at least **10%** of the corresponding total for **all governmental funds**, and
  2. the same element is at least **5%** of the corresponding total for **all governmental and enterprise funds combined**; or
- management believes it is particularly important to users and chooses to report it as major.

```mermaid
%% FIG-BAR-00180
flowchart TD
    A{"General fund?"} -->|Yes| B["Major fund"]
    A -->|No| C{"Any element at least 10%<br/>of the total for all<br/>governmental funds?"}
    C -->|No| F["Nonmajor, unless management<br/>chooses to report it as major"]
    C -->|Yes| D{"Same element at least 5%<br/>of governmental and<br/>enterprise funds combined?"}
    D -->|Yes| B
    D -->|No| F
```

Nonmajor funds appear in a **single aggregated column**, usually labeled "Other Governmental Funds" or "Nonmajor Governmental Funds." Detail for each nonmajor fund is presented in **combining statements**, which are supplementary information, not part of the basic financial statements.

```drawing
id: FIG-BAR-00181
# Three of Bear City's funds clear the 10% line
text: The assets of Bear City's governmental funds against 10% of their $13,100,000 total, or $1,310,000. The general fund has $6,850,000, the capital projects fund $3,500,000, and the debt service fund $1,600,000. The nonmajor funds together have $1,150,000.
svg h=420
<path d="M621 54V412" stroke="var(--text)" stroke-width="3" stroke-dasharray="10 8" /><text x="621" y="34" text-anchor="middle" class="ax">10%: $1,310,000</text>
<text x="0" y="108">General fund</text><bar x="430" y="70" width="1000" height="56" class="green" /><text x="1680" y="108" text-anchor="end" font-weight="500">$6,850,000</text>
<text x="0" y="200">Capital projects fund</text><bar x="430" y="162" width="511" height="56" class="green" /><text x="1680" y="200" text-anchor="end" font-weight="500">$3,500,000</text>
<text x="0" y="292">Debt service fund</text><bar x="430" y="254" width="234" height="56" class="green" /><text x="1680" y="292" text-anchor="end" font-weight="500">$1,600,000</text>
<text x="0" y="384">Nonmajor funds</text><bar x="430" y="346" width="168" height="56" class="gray" /><text x="1680" y="384" text-anchor="end" font-weight="500">$1,150,000</text>
[phone]
svg h=540 w=760
<text x="165" y="34" class="ax">10%: $1,310,000</text><path d="M145 8V62M145 114v56M145 232v56M145 350v56M145 468v56" stroke="var(--text)" stroke-width="3" />
<text x="0" y="104">General fund</text><text x="760" y="104" text-anchor="end" font-weight="500">$6,850,000</text><bar x="0" y="122" width="760" height="40" class="green" />
<text x="0" y="222">Capital projects fund</text><text x="760" y="222" text-anchor="end" font-weight="500">$3,500,000</text><bar x="0" y="240" width="388" height="40" class="green" />
<text x="0" y="340">Debt service fund</text><text x="760" y="340" text-anchor="end" font-weight="500">$1,600,000</text><bar x="0" y="358" width="178" height="40" class="green" />
<text x="0" y="458">Nonmajor funds</text><text x="760" y="458" text-anchor="end" font-weight="500">$1,150,000</text><bar x="0" y="476" width="128" height="40" class="gray" />
small Total assets of each fund
```

Both percentages must come from the **same element**. Suppose Polar Harbor's fire station fund, a capital projects fund, spends \$5,000,000. That is 27% of the \$18,600,000 that all governmental funds spend, and 23% of the \$22,000,000 of expenditures and expenses once the enterprise funds are added. One element clears both lines, so the fund is major, and its other elements do not matter. A fund that passes the 10% part only on assets and the 5% part only on revenues is not major.

<MultipleChoice id="MCQ-BAR-00875">

Bear City's Library Fund is a special revenue fund. For Year 2, the Library Fund and Bear City's fund totals are:

| Element | Library Fund | All governmental funds | All governmental and enterprise funds |
|---|---:|---:|---:|
| Revenues | \$4,400,000 | \$40,000,000 | \$100,000,000 |
| Expenditures or expenses | 3,500,000 | 38,000,000 | 94,000,000 |
| Assets and deferred outflows | 3,000,000 | 35,000,000 | 55,000,000 |
| Liabilities and deferred inflows | 400,000 | 9,000,000 | 30,000,000 |

Management has not chosen to report the Library Fund as major because of its importance to users. How should Bear City report the Library Fund in its governmental fund financial statements?

- In its own column, because its revenues exceed 10% of governmental fund revenues
  > Revenues of 11% pass the 10% test, but the same element must also be at least 5% of governmental and enterprise fund revenues, and 4.4% is not.
- In its own column, because its revenues pass the 10% test and its assets the 5% test
  > Both tests must be met by the same element. Revenues pass only the 10% test, and assets pass only the 5% test (5.5% of the combined total, but 8.6% of governmental fund assets).
- [o] In the nonmajor column, because no single element passes both size tests
  > Revenues pass only the 10% test, assets pass only the 5% test, and expenditures and liabilities pass neither, so the Library Fund is nonmajor.
- In the nonmajor column, because only the general fund can be a major fund
  > The general fund is always major, but any other governmental fund is major when one element passes both size tests or when management chooses to report it as major.

A governmental fund other than the general fund is major when the same element (assets and deferred outflows, liabilities and deferred inflows, revenues, or expenditures) is at least 10% of the total for all governmental funds and at least 5% of the total for all governmental and enterprise funds. The Library Fund's revenues are 11% and 4.4% of those totals, its expenditures 9.2% and 3.7%, its assets 8.6% and 5.5%, and its liabilities 4.4% and 1.3%. No element passes both tests, so the fund goes in the nonmajor column, with its own detail in the combining statements.

```drawing
id: FIG-BAR-00951
# Each element passes one test at most
text: A table. Revenues, Governmental funds: 11.0%; With enterprise funds: 4.4%. Expenditures, Governmental funds: 9.2%; With enterprise funds: 3.7%. Assets, Governmental funds: 8.6%; With enterprise funds: 5.5%. Liabilities, Governmental funds: 4.4%; With enterprise funds: 1.3%. Needed, in one row, Governmental funds: 10%; With enterprise funds: 5%.
table Library Fund's share | Governmental funds | With enterprise funds
- Revenues | __11.0%__ | 4.4%
- Expenditures | 9.2% | 3.7%
- Assets | 8.6% | __5.5%__
- Liabilities | 4.4% | 1.3%
- (total) Needed, in one row | 10% | 5%
[phone]
table Share of | Governmental | All
- Revenues | __11.0%__ | 4.4%
- Expenditures | 9.2% | 3.7%
- Assets | 8.6% | __5.5%__
- Liabilities | 4.4% | 1.3%
- (total) Needed | 10% | 5%
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00876">

Bear City's governmental funds are the general fund, a major capital projects fund, and nine nonmajor special revenue funds. Where should Bear City present the separate statements of each nonmajor special revenue fund?

- [o] In combining statements after the RSI
  > Each nonmajor fund's detail appears in combining statements, which are supplementary information presented after the required supplementary information, not part of the basic financial statements.
- In separate columns of the fund statements
  > The governmental fund statements give a column only to each major fund. All nonmajor funds share one aggregated column.
- In the notes to the basic financial statements
  > The notes explain the amounts in the statements; they do not present each nonmajor fund's balance sheet and operating statement.
- In required supplementary information
  > RSI covers items GASB requires outside the basic statements, such as MD&A and budgetary comparisons. Combining statements are other supplementary information, not RSI.

The governmental fund statements show each major fund in its own column and all nonmajor funds in a single aggregated column, usually labeled "Nonmajor Governmental Funds." The detail for each nonmajor fund is presented in combining statements. They are supplementary information, which follows the RSI in the annual report, and they are not part of the basic financial statements.

</MultipleChoice>

---

## Reconciliation to the Government-Wide Statements {/* #reconciliation-to-the-government-wide-statements */}

<Picture name="bridge" />

Because the two sets of statements measure different things, the governmental fund statements must be reconciled to the governmental activities column of the government-wide statements. The reconciliation appears at the bottom of each fund statement or in an accompanying schedule.

### Fund Balance to Net Position {/* #fund-balance-to-net-position */}

| Reconciling Item | Effect |
|---|---|
| Capital assets used in governmental activities, net of accumulated depreciation | **Add** (not reported in the funds) |
| Long-term liabilities (bonds, notes, compensated absences, net pension liability) | **Subtract** (not reported in the funds) |
| Deferred outflows and inflows related to pensions and OPEB | **Add** outflows; **subtract** inflows |
| Unavailable revenue (deferred inflows in the funds) | **Add** (recognized as revenue under full accrual) |
| Internal service fund net position | **Add** (included in governmental activities) |
| Accrued interest on long-term debt | **Subtract** (not recorded in the funds until due) |

```statement
Bear City
Reconciliation of Fund Balances to Net Position

| Amount
Total fund balances (governmental funds) | $10,490,000
Capital assets used in governmental activities | 68,000,000
Accumulated depreciation | (22,000,000)
Bonds payable | (28,000,000)
Compensated absences | (1,200,000)
Net pension liability | (5,500,000)
Deferred outflows related to pensions | 2,200,000
Deferred inflows related to pensions | (1,800,000)
Unavailable revenue recognized under full accrual | 550,000
Internal service fund net position | 1,260,000
Accrued interest payable | (450,000)
---
Net position of governmental activities | $23,550,000
===
```

```drawing
id: FIG-BAR-00182
# The funds leave out both the buildings and the debt
text: A running total from Bear City's fund balances to the net position of its governmental activities. Fund balances are $10,490,000. Capital assets, after depreciation, add $46,000,000. Bonds, pensions, compensated absences, and accrued interest take off $35,150,000. Everything else adds $2,210,000. Net position is $23,550,000.
bridge h=420 lines=2 $
- (start) Fund // balances | 10490000
- Capital // assets, net | +46000000
- Bonds, pensions, // and other debts | -35150000
- Everything // else | +2210000
- (total) Net // position | 23550000
[phone]
svg h=570 w=760
<text x="0" y="34">Fund balances</text><text x="760" y="34" text-anchor="end" font-weight="500">$10,490,000</text><bar x="0" y="52" width="141" height="40" class="gray" />
<text x="0" y="152">Capital assets, net</text><text x="760" y="152" text-anchor="end" font-weight="500">+$46,000,000</text><bar x="141" y="170" width="619" height="40" class="green" />
<text x="0" y="270">Bonds, pensions, other debts</text><text x="760" y="270" text-anchor="end" font-weight="500">-$35,150,000</text><bar x="287" y="288" width="473" height="40" class="dark" />
<text x="0" y="388">Everything else</text><text x="760" y="388" text-anchor="end" font-weight="500">+$2,210,000</text><bar x="287" y="406" width="30" height="40" class="green" />
<text x="0" y="506">Net position</text><text x="760" y="506" text-anchor="end" font-weight="500">$23,550,000</text><bar x="0" y="524" width="317" height="40" class="gray" />
```

<MultipleChoice id="MCQ-BAR-00877">

At December 31, Year 2, Grizzly County's governmental funds report total fund balances of \$6,000,000. Other information about its governmental activities:

| Item | Amount |
|---|--:|
| Capital assets, net of accumulated depreciation | \$30,000,000 |
| General obligation bonds payable | 18,000,000 |
| Compensated absences, including \$100,000 owed to retired employees and reported as a liability in the general fund | 900,000 |
| Net pension liability | 7,000,000 |
| Property taxes receivable reported as unavailable revenue (deferred inflows) in the funds | 400,000 |
| Net position of the internal service fund, which mainly serves governmental departments | 600,000 |

What amount should Grizzly County report as net position of governmental activities?

- \$10,400,000
  > This subtracts the unavailable revenue instead of adding it. The funds offset the receivable with a deferred inflow, but the full accrual basis recognizes the taxes as revenue, which raises net position by \$400,000.
- \$10,600,000
  > This leaves out the internal service fund. Its net position is part of governmental activities because it mainly serves governmental departments.
- \$11,100,000
  > This subtracts all \$900,000 of compensated absences. The \$100,000 owed to retired employees is already a liability in the general fund, so only the other \$800,000 is a reconciling item.
- [o] \$11,200,000
  > Fund balances, plus capital assets, unavailable revenue, and the internal service fund's net position, less the bonds, the \$800,000 of compensated absences not reported in the funds, and the net pension liability.

The reconciliation starts with fund balances and adds or subtracts what the funds leave out under the current financial resources focus. Capital assets are added and long-term liabilities subtracted, but only the part of the compensated absences that is not already a fund liability, \$800,000. The unavailable revenue is added because the full accrual basis recognizes it, and the internal service fund's net position is added because the fund is part of governmental activities. \$6,000,000 + \$30,000,000 - \$18,000,000 - \$800,000 - \$7,000,000 + \$400,000 + \$600,000 = \$11,200,000.

</MultipleChoice>

### Net Change in Fund Balances to Change in Net Position {/* #net-change-in-fund-balances-to-change-in-net-position */}

| Reconciling Item | Effect |
|---|---|
| Capital outlay (expenditure in the funds, capitalized government-wide) | **Add** |
| Depreciation (not in the funds) | **Subtract** |
| Bond proceeds (other financing source in the funds, liability government-wide) | **Subtract** |
| Debt principal repaid (expenditure in the funds, reduction of the liability government-wide) | **Add** |
| Change in unavailable revenue | **Add** an increase; **subtract** a decrease |
| Increase in accrued interest | **Subtract** |
| Internal service fund change in net position | **Add** (or subtract a decrease) |
| Pension and OPEB expense in excess of contributions | **Subtract** |

The chapter on [Deriving Government-Wide Financial Statements](../governmental-transactions-and-items/deriving-government-wide-financial-statements.md) works through these reconciliations step by step.

<MultipleChoice id="MCQ-BAR-00878">

Bear City's governmental funds report a net change in fund balances of \$1,000,000 for Year 2. Other information about its governmental activities for Year 2:

| Item | Amount |
|---|--:|
| Decrease in unavailable property tax revenue (deferred inflows in the funds) | \$100,000 |
| Pension expense in excess of the city's contributions | 250,000 |
| Increase in net position of the internal service fund, which mainly serves governmental departments | 80,000 |
| Transfer from the general fund to the debt service fund | 150,000 |

There were no capital asset or long-term debt transactions. What amount should Bear City report as the change in net position of governmental activities for Year 2?

- \$650,000
  > This leaves out the internal service fund. Its assets and liabilities are part of governmental activities, so its \$80,000 increase in net position is added.
- [o] \$730,000
  > \$1,000,000 - \$100,000 decrease in unavailable revenue - \$250,000 excess pension expense + \$80,000 internal service fund increase.
- \$930,000
  > This adds the decrease in unavailable revenue. The funds recognized \$100,000 of revenue this year that the accrual basis recognized in an earlier year, so the change in net position is lower than the change in fund balances.
- \$980,000
  > This leaves out the pension adjustment. The funds recorded only the contributions as expenditures; government-wide, the \$250,000 of pension expense above them also reduces net position.

A decrease in unavailable revenue means the funds recognized revenue this year, as it became available, that the accrual basis had already recognized in an earlier year, so it is subtracted. Pension expense above contributions is an expense the funds never recorded, so it is subtracted too. The internal service fund's increase in net position is added because the fund is included in governmental activities. The transfer is between two governmental funds and is eliminated, so it is not a reconciling item. \$1,000,000 - \$100,000 - \$250,000 + \$80,000 = \$730,000.

```drawing
id: FIG-BAR-00952
# The same $100,000 of tax, counted in two different years
text: A table. Governmental activities, An earlier year: $100,000. Governmental funds, Year 2: $100,000. To get from the funds to the city, Year 2: Take off $100,000.
table Revenue | An earlier year | Year 2
- Governmental activities | $100,000 |
- Governmental funds | | $100,000
- (total) To get from the funds to the city | | __Take off $100,000__
[phone]
table Revenue | Earlier | Year 2
- City-wide | $100,000 |
- Funds | | $100,000
- (total) Adjust | | __-$100,000__
```

</MultipleChoice>

---

## Worked Example: Grizzly County General Fund {/* #worked-example-grizzly-county-general-fund */}

Grizzly County's general fund reports the following adjusted trial balance at September 30, 20X7, before closing:

| Account | Debit | Credit |
|---|---:|---:|
| Cash | \$3,200,000 | |
| Property taxes receivable | 800,000 | |
| Due from special revenue fund | 150,000 | |
| Inventories | 60,000 | |
| Accounts payable | | \$420,000 |
| Due to capital projects fund | | 100,000 |
| Unearned revenue | | 90,000 |
| Deferred inflows: unavailable property taxes | | 180,000 |
| Fund balance, beginning | | 2,700,000 |
| Property tax revenue | | 7,500,000 |
| Sales tax revenue | | 2,800,000 |
| Charges for services | | 620,000 |
| Expenditures: general government | 2,100,000 | |
| Expenditures: public safety | 4,200,000 | |
| Expenditures: public works | 1,500,000 | |
| Expenditures: culture and recreation | 700,000 | |
| Expenditures: capital outlay | 350,000 | |
| Transfer out to debt service fund | 800,000 | |
| Transfer out to capital projects fund | 550,000 | |
| **Totals** | **\$14,410,000** | **\$14,410,000** |

### Step 1: Statement of Revenues, Expenditures, and Changes in Fund Balance {/* #step-1-statement-of-revenues-expenditures-and-changes-in-fund-balance */}

Start with the operating statement, because its result updates fund balance.

```statement
Grizzly County General Fund
Statement of Revenues, Expenditures, and Changes in Fund Balance
Year Ended September 30, 20X7

| Amount
Revenues:
  Property taxes | $7,500,000
  Sales taxes | 2,800,000
  Charges for services | 620,000
---
    Total revenues | 10,920,000

Expenditures:
  Current:
    General government | 2,100,000
    Public safety | 4,200,000
    Public works | 1,500,000
    Culture and recreation | 700,000
  Capital outlay | 350,000
---
    Total expenditures | 8,850,000
---
Excess of revenues over expenditures | 2,070,000

Other financing uses:
  Transfer out to debt service fund | (800,000)
  Transfer out to capital projects fund | (550,000)
---
    Total other financing uses | (1,350,000)
---
Net change in fund balance | 720,000
Fund balance, beginning | 2,700,000
---
Fund balance, ending | $3,420,000
===
```

The closing entry moves the year's activity into fund balance:

```journal
Sep 30, 20X7
Dr. Property Tax Revenue[r] 7,500,000
Dr. Sales Tax Revenue[r] 2,800,000
Dr. Charges for Services[r] 620,000
    Cr. Expenditures: General Government[xp] 2,100,000
    Cr. Expenditures: Public Safety[xp] 4,200,000
    Cr. Expenditures: Public Works[xp] 1,500,000
    Cr. Expenditures: Culture and Recreation[xp] 700,000
    Cr. Expenditures: Capital Outlay[xp] 350,000
    Cr. Transfer Out to Debt Service Fund[ofu] 800,000
    Cr. Transfer Out to Capital Projects Fund[ofu] 550,000
    Cr. Fund Balance[e] 720,000
```

### Step 2: Balance Sheet {/* #step-2-balance-sheet */}

```statement
Grizzly County General Fund
Balance Sheet
September 30, 20X7

| Amount
Assets:
  Cash | $3,200,000
  Property taxes receivable | 800,000
  Due from special revenue fund | 150,000
  Inventories | 60,000
---
    Total assets | $4,210,000
===

Liabilities:
  Accounts payable | $420,000
  Due to capital projects fund | 100,000
  Unearned revenue | 90,000
---
    Total liabilities | 610,000

Deferred inflows of resources:
  Unavailable property taxes | 180,000

Fund balance:
  Nonspendable (inventories) | 60,000
  Unassigned | 3,360,000
---
    Total fund balance | 3,420,000
---
Total liabilities, deferred inflows, and fund balance | $4,210,000
===
```

<Picture name="warehouse" />

The check: \$610,000 + \$180,000 + \$3,420,000 = \$4,210,000, and the \$3,420,000 fund balance matches the ending balance on the operating statement. Because inventories are not in spendable form, \$60,000 of fund balance is classified as nonspendable, and the rest of the general fund's balance is unassigned.

Two items that often come with a fund's trial balance work differently from a company's books:

- **Open purchase orders.** An encumbrance is a commitment to buy, not a purchase. Until the goods arrive, there is no expenditure and no liability, so an open order never reduces total fund balance. It can change only how part of fund balance is classified: when the money for the order is not already restricted, committed, or assigned, it is reported as committed or assigned (see [Encumbrances](../governmental-transactions-and-items/budgetary-accounting-and-encumbrances.md#encumbrances)).
- **Sales of equipment.** The fund never carried the equipment as an asset, so there is no book value to compare with the price, and no gain or loss. The whole amount received is an other financing source.

For example, Grizzly County's road fund, a special revenue fund, collects fuel taxes that the law allows to be spent only on roads. During the year it also sold an old truck for \$50,000 and ordered \$120,000 of asphalt that had not arrived by year-end:

| Road fund | Amount |
|---|---:|
| Fund balance, beginning | \$400,000 |
| Fuel tax revenue | 2,000,000 |
| Expenditures for road repairs | (1,800,000) |
| Other financing source: sale of the truck | 50,000 |
| **Fund balance, ending** | **\$650,000** |

The \$120,000 order is not in the computation. Because the law limits the money to roads, all \$650,000 is restricted, and the open order does not change that.

<MultipleChoice id="MCQ-BAR-00879">

Grizzly County's road fund, a special revenue fund, reports the following balances before closing for the year ended September 30, Year 2:

| Account | Amount |
|---|--:|
| Motor fuel tax revenue | \$2,400,000 |
| Intergovernmental revenue: state road grant | 600,000 |
| Expenditures: public works | 2,300,000 |
| Expenditures: capital outlay | 900,000 |
| Transfer in from the general fund | 300,000 |
| Proceeds from the sale of a used road grader | 40,000 |
| Encumbrances for purchase orders open at year-end | 150,000 |
| Fund balance, October 1, Year 1 | 500,000 |

What amount should the road fund report as total fund balance at September 30, Year 2?

- \$300,000
  > This stops at the \$200,000 deficiency of revenues over expenditures and leaves out the other financing sources. The transfer in and the sale proceeds also increase fund balance.
- \$490,000
  > This subtracts the \$150,000 of open encumbrances. Encumbrances are budgetary commitments, not expenditures or liabilities, so they do not reduce total fund balance; they affect only how part of it is classified.
- \$600,000
  > This leaves out the \$40,000 from selling the grader. In a governmental fund, proceeds from selling a capital asset are an other financing source (or, if small, miscellaneous revenue), so they increase fund balance.
- [o] \$640,000
  > \$500,000 + revenues \$3,000,000 - expenditures \$3,200,000 + transfer in \$300,000 + sale proceeds \$40,000.

Fund balance changes by revenues less expenditures, plus other financing sources and less other financing uses. Revenues of \$3,000,000 less expenditures of \$3,200,000 leave a \$200,000 deficiency. The \$300,000 transfer in and the \$40,000 of sale proceeds are other financing sources, so the net change is \$140,000 and ending fund balance is \$500,000 + \$140,000 = \$640,000. Capital outlay is an expenditure in a governmental fund, and the open encumbrances are reported within fund balance (restricted, committed, or assigned) rather than as a reduction of it.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key rule | What the exam tests |
|---|---|---|
| **Five fund types (GRaSPP)** | General Fund, Special Revenue, Capital Projects, Debt Service, and Permanent Funds | Selecting the right fund type for a restriction, capital project, bond repayment, or permanent endowment |
| **Focus and basis** | **Current financial resources** focus and **modified accrual** basis: revenues recognized when measurable and available (60-day rule for property taxes); capital outlays and bond principal are **expenditures** | Recognizing why capital assets and general long-term debt stay off the governmental fund balance sheet |
| **Two required statements** | Balance Sheet (Assets + Deferred outflows = Liabilities + Deferred inflows + Fund balances in 5 GASB 54 layers) and Statement of Revenues, Expenditures, and Changes in Fund Balances (GASB 103 shows unusual or infrequent items on their own, just before the net change) | Classifying nonspendable, restricted, committed, assigned, and unassigned fund balance, plus other financing sources and uses |
| **Major fund thresholds** | General Fund is always major; another governmental fund is major if it meets **10%** of total governmental funds AND **5%** of governmental + enterprise funds on the same element (assets + deferred outflows, liabilities + deferred inflows, revenues, or expenditures) | Testing whether a fund qualifies as a major fund and must get its own column |
| **Reconciliation** | Required summary reconciliation on the face of the statements (or accompanying schedule) tying total governmental fund balances and net change to government-wide governmental activities | Identifying which conversion items add vs. subtract in the reconciliation |

---

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-BAR-00880">

Bear City levies a 1% local sales tax under a state law that requires the proceeds to be spent only on maintaining city streets. In which fund should Bear City report the tax, and how should it classify the unspent proceeds in fund balance, respectively?

- [o] Special revenue fund; restricted
  > A specific revenue source restricted to a purpose other than debt service or capital projects is the foundation of a special revenue fund, and a constraint imposed by state law is a restriction.
- Capital projects fund; restricted
  > Capital projects funds report resources for acquiring or building capital assets. Maintaining existing streets is an operating purpose.
- General fund; unassigned
  > This treats the tax as a general revenue. State law limits its use to street maintenance, so the unspent proceeds are restricted, and a restricted revenue source is what a special revenue fund is built on.
- Special revenue fund; committed
  > Committed amounts are constrained by the city's own highest decision-making authority. A constraint imposed by state law, from outside the city's governing body, makes the amounts restricted.

Special revenue funds report the proceeds of specific revenue sources that are restricted or committed to purposes other than debt service or capital projects. Street maintenance is such a purpose, and the constraint comes from state law, which GASB 54 treats as a restriction rather than a commitment. So the tax belongs in a special revenue fund, and its unspent proceeds are restricted fund balance.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00881">

Grizzly County's fiscal year ends December 31, and it treats revenues as available if they are collected within 60 days after year-end. The state collects a local sales tax for the county and remits it the month after the sale. The county's records show:

| Item | Amount |
|---|--:|
| Tax on sales made January through November, Year 2, remitted to the county during Year 2 | \$5,500,000 |
| Tax on December, Year 2, sales, remitted on January 31, Year 3 | 500,000 |
| Tax on Year 2 sales found in state audits of retailers, expected to be remitted in September, Year 3 | 100,000 |
| Tax on January, Year 3, sales, remitted on February 28, Year 3 | 450,000 |

What amount should Grizzly County report as sales tax revenue in its general fund for Year 2?

- \$5,500,000
  > This counts only the cash received during Year 2. The tax on December sales is remitted within the 60-day availability period, so it is also Year 2 revenue.
- [o] \$6,000,000
  > The tax on Year 2 sales that is collected during the year or within 60 days after it: \$5,500,000 + \$500,000.
- \$6,100,000
  > This adds the audit assessments, as the full accrual basis would. They will be collected about nine months after year-end, so in the general fund they are a receivable offset by a deferred inflow of resources until they become available.
- \$6,450,000
  > This adds the tax on January, Year 3, sales because it arrives within 60 days. Sales tax revenue belongs to the period of the underlying sale, so that tax is Year 3 revenue.

Sales taxes are recognized in the period of the underlying sale. Under modified accrual, they must also be available, which Grizzly County defines as collected within 60 days after year-end. The tax on Year 2 sales received during Year 2 (\$5,500,000) and on January 31 (\$500,000) qualifies, for \$6,000,000. The audit assessments relate to Year 2 sales but are not available, and the tax remitted on February 28 relates to Year 3 sales.

```drawing
id: FIG-BAR-00953
# The sale must be in Year 2, and the cash must come soon
text: A table. January to November, Year 2 sale?: Yes; Cash within 60 days?: Yes; Revenue: $5,500,000. December, Year 2 sale?: Yes; Cash within 60 days?: Yes; Revenue: 500,000. Year 2, found in audits, Year 2 sale?: Yes; Cash within 60 days?: No; Revenue: 0. January, Year 3, Year 2 sale?: No; Cash within 60 days?: Yes; Revenue: 0. Year 2, Revenue: $6,000,000.
table Tax on sales in | Year 2 sale? | Cash within 60 days? | Revenue
- January to November | Yes | Yes | $5,500,000
- December | Yes | Yes | 500,000
- Year 2, found in audits | Yes | __No__ | 0
- January, Year 3 | __No__ | Yes | 0
- (total) Year 2 | | | $6,000,000
[phone]
table Sales | In Year 2? | In 60 days? | Revenue
- To November | Yes | Yes | $5,500,000
- December | Yes | Yes | 500,000
- From audits | Yes | __No__ | 0
- January | __No__ | Yes | 0
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00882">

In November, Year 2, Grizzly County agreed to pay \$900,000 to settle a lawsuit against its police department. It paid \$300,000 in December, Year 2, and will pay \$300,000 on June 30 of each of Year 3 and Year 4. The county's fiscal year ends December 31. Ignore the time value of money. What amounts should Grizzly County report for the settlement as expenditures in its general fund and as expenses of governmental activities for Year 2, respectively?

- \$300,000; \$300,000
  > This applies the modified accrual rule to the government-wide statements too. On the full accrual basis, the whole \$900,000 settlement is an expense when the county incurs the obligation.
- [o] \$300,000; \$900,000
  > The general fund reports only the \$300,000 that came due and was paid in Year 2; governmental activities report the full \$900,000 obligation as an expense.
- \$600,000; \$900,000
  > This adds the \$300,000 due June 30, Year 3, because it is due within a year. A governmental fund recognizes claims and judgments only as they mature; an amount not yet due at year-end is reported only in the government-wide statements.
- \$900,000; \$900,000
  > This records the whole settlement in the general fund, as full accrual would. Under modified accrual, only the amount that has matured is an expenditure.

Claims and judgments are long-term obligations, so a governmental fund reports them as expenditures only as they mature and become payable from current resources. In Year 2, only the \$300,000 paid in December matured. The government-wide statements use full accrual, so they report the full \$900,000 as a Year 2 expense and the unpaid \$600,000 as a liability, \$300,000 of it due within one year.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00883">

At December 31, Year 2, Bear City's debt service fund reports the following. Bond covenants require the city to use the fund's resources only for principal and interest on its general obligation bonds.

| Item | Amount |
|---|--:|
| Cash and investments | \$1,300,000 |
| Year 2 property taxes receivable, none of them expected to be collected within 60 days after year-end | 200,000 |
| Bond interest that came due December 31, Year 2, not yet paid to bondholders | 50,000 |
| Bond interest accrued from November 1, Year 2, and due May 1, Year 3 | 120,000 |
| General obligation bonds outstanding | 10,000,000 |

What amount should the debt service fund report as restricted fund balance?

- \$0
  > This classifies the balance as assigned to debt service. The bond covenants are a constraint imposed by creditors, an outside party, so the balance is restricted.
- \$1,130,000
  > This subtracts the \$120,000 of interest accrued but not yet due. Interest on general long-term debt is not a fund liability until it is due, on May 1, Year 3.
- [o] \$1,250,000
  > Assets of \$1,500,000, less the \$50,000 of matured interest payable and the \$200,000 deferred inflow for unavailable property taxes, all of it restricted by the bond covenants.
- \$1,450,000
  > This counts the property taxes receivable in fund balance. Taxes that will not be collected within the availability period are offset by a deferred inflow of resources (unavailable revenue).

The debt service fund's balance sheet reports only current financial resources and the claims against them. Assets are \$1,300,000 + \$200,000 = \$1,500,000. The interest that came due on December 31 is a matured liability of \$50,000, and the unavailable property taxes are a \$200,000 deferred inflow. The accrued interest not yet due and the bonds are reported only government-wide. Fund balance is \$1,500,000 - \$50,000 - \$200,000 = \$1,250,000, and because the bond covenants constrain all of it, it is restricted.

```drawing
id: FIG-BAR-00954
# The late taxes add to the assets, not to fund balance
text: Bars to compare. Assets: $1,500,000: $1,300,000 (cash and investments) and $200,000 (late taxes). Who has a claim on them: $1,250,000 (restricted fund balance) and $200,000 (deferred inflow). The thin part is the $50,000 of interest that came due December 31.
stack max=1500000 Assets: $1,500,000
- gray 1300000 $1,300,000 ;; Cash and investments
- dark 200000 $200,000 ;; Late taxes
stack max=1500000 Who has a claim on them
- green 1250000 $1,250,000 ;; Restricted fund balance
- gray 50000
- dark 200000 $200,000 ;; Deferred inflow
small The thin part is the $50,000 of interest that came due December 31.
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00884">

Grizzly County's library capital projects fund reports the following for Year 2:

| Item | Amount |
|---|--:|
| State construction grant revenue | \$800,000 |
| Investment earnings | 30,000 |
| Payments to the construction contractor | 2,900,000 |
| Bond issuance costs withheld from the proceeds by the underwriter | 40,000 |
| General obligation bonds issued at 99, face amount | 2,000,000 |
| Transfer in from the general fund | 300,000 |

What amount should the fund report as its deficiency of revenues over expenditures for Year 2?

- \$110,000
  > This counts the \$2,000,000 face amount of the bonds as revenue. Bond proceeds are an other financing source, reported below the excess (deficiency) line.
- \$2,070,000
  > This leaves out the \$40,000 of issuance costs, netting them against the bond proceeds. Issuance costs are debt service expenditures, even when the underwriter withholds them.
- [o] \$2,110,000
  > Revenues of \$830,000 (the grant and investment earnings) less expenditures of \$2,940,000 (capital outlay and issuance costs).
- \$2,130,000
  > This also subtracts the \$20,000 bond discount. A discount on bonds issued is an other financing use, reported with the other financing sources and uses below the excess (deficiency) line.

The operating statement reports revenues and expenditures first, and only then other financing sources and uses. Revenues are the grant and the investment earnings, \$830,000. Expenditures are the \$2,900,000 of capital outlay and the \$40,000 of issuance costs, \$2,940,000. The deficiency of revenues over expenditures is \$2,110,000. The \$2,000,000 face amount and the \$300,000 transfer in are other financing sources and the \$20,000 discount is an other financing use, so fund balance increases by \$2,000,000 + \$300,000 - \$20,000 - \$2,110,000 = \$170,000.

```drawing
id: FIG-BAR-00955
# The deficiency comes before the bonds are counted
text: A running total: Revenues, $830,000; expenditures, minus $2,940,000; bonds, less discount, and transfer in, plus $2,280,000; change in fund balance, $170,000. After the first two, the deficiency is $2,110,000.
bridge h=400 $
- (start) Revenues | 830000
- Expenditures | -2940000
- Bonds, less discount, // and transfer in | +2280000
- (total) Change in // fund balance | 170000
small After the first two, the deficiency is $2,110,000.
[phone]
table | Amount
- Revenues | $830,000
- Expenditures | (2,940,000)
- Bonds, less discount, and transfer in | 2,280,000
- (total) Change in fund balance | $170,000
small After the first two, the deficiency is $2,110,000.
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00885">

In Year 2, a tornado, which is unusual in Grizzly County's region, damaged the county's government center. The general fund paid \$3,000,000 for cleanup and received a \$1,200,000 state disaster grant to help pay for it. How should the general fund report these amounts in its Year 2 statement of revenues, expenditures, and changes in fund balances?

- Within revenues and expenditures, before other financing sources and uses
  > Under GASB 103, unusual or infrequent items are reported after other financing sources and uses, as the last flows before the net change in fund balances.
- As a restatement of beginning fund balance, described in the notes
  > A restatement corrects an error or applies a change in accounting principle. The tornado is a Year 2 event, so its flows are reported in Year 2.
- As one net outflow of \$1,800,000, after other financing sources and uses
  > The placement is right, but the inflows and outflows of an unusual or infrequent item are shown separately, not netted.
- [o] As two separate lines, after other financing sources and uses
  > Each unusual or infrequent item is reported after other financing sources and uses, with its \$3,000,000 outflow and \$1,200,000 inflow shown separately.

GASB 103 replaced special and extraordinary items with a single category: transactions and events that are unusual in nature or infrequent in occurrence. In the governmental fund operating statement, each such item is reported after other financing sources and uses, as the last flow before the net change in fund balances, with its inflows and outflows shown separately. So the \$3,000,000 of cleanup costs and the \$1,200,000 grant appear as two lines in that position.

```drawing
id: FIG-BAR-00956
# The tornado's two lines come last, and are not netted
text: A table. Revenues and expenditures: . Other financing sources and uses: . Tornado cleanup costs: ($3,000,000). State disaster grant: 1,200,000. Net change in fund balances: .
table Year 2 operating statement | Amount
- Revenues and expenditures |
- Other financing sources and uses |
- Tornado cleanup costs | ($3,000,000)
- State disaster grant | 1,200,000
- (total) Net change in fund balances |
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00886">

Bear City's governmental funds are the general fund; a debt service fund and a park capital projects fund, which meet the major fund criteria; a library capital projects fund and three special revenue funds, which do not; and a cemetery permanent fund, which does not but which management reports as major because of its importance to readers. How many fund columns, not counting the total column, should the city's governmental funds balance sheet present?

- 4
  > This puts the permanent fund in the nonmajor column. Management may report any governmental fund it considers particularly important to users as a major fund, in its own column.
- [o] 5
  > One column each for the general fund, the debt service fund, the park capital projects fund, and the permanent fund, plus one column for all nonmajor funds.
- 6
  > This gives the nonmajor capital projects fund and the nonmajor special revenue funds separate columns. All nonmajor funds share a single aggregated column, whatever their type.
- 8
  > This gives every fund its own column. Only major funds get their own columns; the detail for each nonmajor fund appears in combining statements.

The governmental fund statements present a column for each major fund and one aggregated column for all nonmajor funds, followed by a total column. The major funds are the general fund (always major), the two funds that meet the size criteria, and the permanent fund that management chose to report as major: four columns. The library capital projects fund and the three special revenue funds share the nonmajor column, for five columns before the total.

```drawing
id: FIG-BAR-00957
# Four funds get their own column, and four share one
text: A column each: General fund; Debt service fund; Park capital projects fund; Cemetery permanent fund. One column together: Library capital projects fund; Three special revenue funds.
buckets
- A column each
  - General fund
  - Debt service fund
  - Park capital projects fund
  - Cemetery permanent fund
- One column together
  - Library capital projects fund
  - Three special revenue funds
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00887">

Bear City is preparing the reconciliation of total governmental fund balances to the net position of governmental activities. Which of the following is a reconciling item?

- Supplies inventory reported in the general fund
  > Inventory is a current asset reported the same way in the fund and in the government-wide statements, so it needs no adjustment.
- Unspent bond proceeds held in a capital projects fund
  > The cash is an asset in both the fund and the government-wide statements. The bonds themselves are a reconciling item, but the unspent cash is not.
- Property taxes collected within 60 days after year-end
  > Taxes that are available are revenue on both bases, so the receivable and the revenue are the same in both sets of statements.
- [o] Interest accrued on bonds but not yet due
  > Governmental funds do not record interest on long-term debt until it is due, but the government-wide statements accrue it, so it is subtracted in the reconciliation.

The reconciliation adjusts total fund balances for what the current financial resources focus leaves out or measures differently: capital assets, long-term liabilities, accrued interest on long-term debt, deferred outflows and inflows related to pensions and OPEB, unavailable revenue, and internal service fund net position. Accrued interest not yet due is one of them. Inventory, unspent bond proceeds, and available property taxes are measured the same way in both sets of statements.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00888">

Bear City's governmental funds report a net change in fund balances of \$2,000,000 for Year 2. During Year 2, the funds also reported:

| Item | Amount |
|---|--:|
| Capital outlay expenditures, all for assets capitalized government-wide | \$5,000,000 |
| Proceeds of general obligation bonds issued at par | 4,000,000 |
| Principal repaid on general obligation bonds | 1,500,000 |

Depreciation on capital assets used in governmental activities was \$2,200,000, and interest accrued on the bonds but not yet due increased by \$100,000. What amount should Bear City report as the change in net position of governmental activities for Year 2?

- [o] \$2,200,000
  > \$2,000,000 + \$5,000,000 capital outlay - \$2,200,000 depreciation - \$4,000,000 bond proceeds + \$1,500,000 principal repaid - \$100,000 increase in accrued interest.
- \$2,300,000
  > This leaves out the increase in accrued interest. Government-wide, interest expense accrues as it is incurred, so the \$100,000 increase reduces the change in net position.
- \$4,400,000
  > This leaves out depreciation. Depreciation is never recorded in the funds, so it is subtracted in the reconciliation.
- \$6,200,000
  > This leaves the bond proceeds in. Government-wide, issuing bonds creates a liability rather than an inflow, so the \$4,000,000 other financing source is subtracted.

Starting from the net change in fund balances, add the capital outlay that is capitalized government-wide and subtract depreciation; subtract the bond proceeds, which increase a liability, and add the principal repaid, which reduces one; and subtract the increase in accrued interest, an expense the funds have not yet recorded. \$2,000,000 + \$5,000,000 - \$2,200,000 - \$4,000,000 + \$1,500,000 - \$100,000 = \$2,200,000.

```drawing
id: FIG-BAR-00958
# Buying and borrowing change the funds, not net position
text: A running total: Change in fund balances, $2,000,000; capital outlay, plus $5,000,000; depreciation, minus $2,200,000; bond proceeds, minus $4,000,000; principal repaid, plus $1,500,000; accrued interest, minus $100,000; change in net position, $2,200,000.
bridge h=400 $
- (start) Change in // fund balances | 2000000
- Capital // outlay | +5000000
- Depreciation | -2200000
- Bond // proceeds | -4000000
- Principal // repaid | +1500000
- Accrued // interest | -100000
- (total) Change in // net position | 2200000
[phone]
table | Amount
- Change in fund balances | $2,000,000
- Capital outlay | 5,000,000
- Depreciation | (2,200,000)
- Bond proceeds | (4,000,000)
- Principal repaid | 1,500,000
- Accrued interest | (100,000)
- (total) Change in net position | $2,200,000
```

</MultipleChoice>
