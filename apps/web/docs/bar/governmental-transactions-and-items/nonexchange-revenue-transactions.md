---
uid: bar-nonexchange-revenue-transactions
description: "Derived tax, imposed, government-mandated, and voluntary nonexchange revenue: when to record. Free BAR chapter with practice questions."
---

# Nonexchange Revenue Transactions

<Picture name="postbox" />

When a city sells water, the customer gets water and the city gets cash of about equal value. That is an **exchange transaction**. Most government revenue does not work that way. A property owner who pays \$5,000 of tax does not receive \$5,000 of services in return, and a federal agency that gives a city a grant receives nothing of equal value back. These are **nonexchange transactions**, and they make up most of the revenue of governmental funds. **GASB 33** groups them into four classes and sets out when each one produces an asset and when it produces revenue.

The BAR blueprint asks you to calculate nonexchange revenue, with journal entries, under both the accrual basis (government-wide statements) and the modified accrual basis (governmental funds). This chapter introduces the four classes, then covers the accrual rules, the "available" test that modified accrual adds, and full examples for sales taxes, property taxes, and a grant.

---

## The Four Classes {/* #the-four-classes */}

| Class | What it is | Examples |
|---|---|---|
| **Derived tax revenues** | Taxes imposed on exchange transactions between other parties | Sales tax, income tax, motor fuel tax |
| **Imposed nonexchange revenues** | Assessments imposed on people or property, not tied to an exchange | Property tax, fines, penalties, forfeitures |
| **Government-mandated nonexchange transactions** | One government requires another to carry out a program and provides the money for it | A state that requires counties to run a program and funds it |
| **Voluntary nonexchange transactions** | Resources given by agreement, with no legal mandate | Most federal and state grants a government applies for, entitlements, private donations |

<MultipleChoice id="MCQ-BAR-01179">

Bear City is sorting its Year 2 nonexchange revenues into the four classes of nonexchange transactions so that it can apply the right recognition rule to each. Which of the following is an imposed nonexchange revenue?

- [o] Traffic fines imposed by the municipal court
  > Fines are assessed by the government on people, not on an exchange between other parties, so they are imposed nonexchange revenues, like property taxes.
- A sales tax that retailers collect on their sales
  > A sales tax is a derived tax revenue. It is imposed on an exchange between other parties, the retailer and its customer.
- A grant from the state that the city applied for
  > A grant that the city applies for and receives by agreement, with no legal mandate, is a voluntary nonexchange transaction.
- State money for a program the state requires the city to run
  > When one government requires another to carry out a program and provides the money for it, the transaction is government-mandated.

GASB 33 classifies a nonexchange revenue by what gives rise to it. Derived tax revenues are taxes on exchanges between other parties (sales, income, and motor fuel taxes). Imposed nonexchange revenues are assessments on people or property that are not tied to an exchange: property taxes, fines, penalties, and forfeitures. Government-mandated transactions are programs that one government requires another to carry out and funds, and voluntary transactions are resources given by agreement, such as most grants and private donations. Of the four, only the traffic fines are imposed.

```drawing
id: FIG-BAR-01217
# What gives rise to the revenue decides its class
text: Questions in order. Does it tax other people's sales or income? If yes: Derived tax revenue. Does a higher government require and fund it? If yes: Government-mandated. Is it given by agreement, as most grants are? If yes: Voluntary. At the end: Imposed: the traffic fines.
fork
- Does it tax other people's sales or income? | Yes > Derived tax revenue
- Does a higher government require and fund it? | Yes > Government-mandated
- Is it given by agreement, as most grants are? | Yes > Voluntary
- (end) Imposed: the traffic fines
```

</MultipleChoice>

---

## Recognition on the Accrual Basis {/* #recognition-on-the-accrual-basis */}

Each class has its own trigger for recognizing the asset (usually a receivable) and the revenue.

| Class | Recognize the asset | Recognize the revenue |
|---|---|---|
| **Derived tax revenues** | When the underlying exchange occurs or cash is received, whichever is first | When the underlying exchange occurs (net of estimated refunds) |
| **Imposed nonexchange revenues** | When an enforceable legal claim arises or cash is received, whichever is first | Property taxes: in the period **for which they are levied**. Other imposed revenues, such as fines: when the claim becomes enforceable, unless a time requirement applies |
| **Government-mandated and voluntary** | When **all eligibility requirements** are met or cash is received, whichever is first | When **all eligibility requirements** are met |

For the last two classes, the key is the **eligibility requirements**:

| Requirement | Meaning | Example |
|---|---|---|
| **Required characteristics of recipients** | The recipient must have the characteristics the provider specifies | Only counties with a population over 50,000 qualify |
| **Time requirements** | The resources must be used in, or may not be used before, a specified period | Funds are for fiscal year 20X6 only |
| **Reimbursements** | The provider pays only after the recipient incurs allowable costs | A cost-reimbursement grant |
| **Contingencies** (voluntary transactions only) | The resources are provided only after the recipient takes a specified action | A donor will give \$1,000,000 for a library only after the city raises \$500,000 from others |

**Purpose restrictions are not eligibility requirements.** A grant that must be spent on road repairs is recognized as revenue as soon as the eligibility requirements are met, even if no road has been repaired yet. The purpose restriction shows up as restricted net position (or restricted fund balance), not as delayed revenue.

<Picture name="check" />

The **provider** of a government-mandated or voluntary transaction, such as a state that gives grants to its cities, applies the same eligibility requirements from the other side. It recognizes an expense (and a liability, if it has not yet paid) when all eligibility requirements are met, which is the same point at which the recipient recognizes revenue.

```drawing
id: FIG-BAR-00243
# Each kind of revenue waits for its own event
text: What starts the revenue in each class of nonexchange transaction. Sales and income taxes wait for the exchange that is taxed. Property taxes wait for the year they are levied for. Grants and gifts, whether government-mandated or voluntary, wait until all eligibility requirements are met.
cards h=220
- ![receipts] Sales and income taxes ;; When the taxed exchange // happens
- ![house] Property taxes ;; In the year they are // levied for
- ![foundation-grant] Grants and gifts ;; When every eligibility // requirement is met
```

<MultipleChoice id="MCQ-BAR-01180">

During fiscal Year 2, a private foundation promised Bear City \$1,000,000 toward a new public library. The foundation will pay the full amount only after the city has raised \$500,000 from other donors. By the end of fiscal Year 2, the city had raised \$300,000 of that amount. How should Bear City report the foundation's promise in its government-wide financial statements at the end of fiscal Year 2?

- As a receivable and a deferred inflow of \$1,000,000
  > This treats the matching requirement as a time requirement. A deferred inflow is used only when the passage of time is all that is missing; here the city has not yet taken the action the foundation requires.
- As a receivable and revenue of \$600,000
  > This recognizes the promise in proportion to the matching gifts raised so far (\$300,000 of \$500,000, applied to \$1,000,000). The foundation pays nothing until the full \$500,000 is raised, so no part of the contingency has been met.
- [o] As neither a receivable nor revenue
  > A contingency is an eligibility requirement of a voluntary nonexchange transaction. Until the city raises the \$500,000, it has no asset and no revenue to recognize.
- As revenue of \$1,000,000, with restricted net position
  > This treats the matching requirement as a purpose restriction. Using the money for a library is a purpose restriction, but raising \$500,000 first is a contingency, which delays recognition.

A private donation is a voluntary nonexchange transaction, recognized when all eligibility requirements are met. A contingency, an action the recipient must take before the provider gives the resources, is one of those requirements. Bear City has not met it and has received no cash, so it reports nothing for the promise. Once the city has raised \$500,000, it will recognize a receivable and \$1,000,000 of revenue, and the library purpose will then show up as restricted net position.

```drawing
id: FIG-BAR-01218
# The $1,000,000 waits until this bar is full
text: A bar. What the city has to raise: $500,000: $300,000 (raised) and $200,000 (still to raise).
stack max=500000 What the city has to raise: $500,000
- green 300000 $300,000 ;; Raised
- (hatch) 200000 $200,000 ;; Still to raise
```

</MultipleChoice>

### What to Record When Cash Arrives Early {/* #what-to-record-when-cash-arrives-early */}

Cash sometimes arrives before the revenue can be recognized. What to record depends on **why** the revenue is not yet recognized:

| Situation | Recipient records | Provider records |
|---|---|---|
| Received before a **time requirement** is met (all other requirements met), or property taxes received before the period for which levied | **Deferred inflow of resources** | Deferred outflow of resources |
| Received before **other eligibility requirements** are met, such as a reimbursement requirement | **Liability** (unearned revenue) | Asset (advance) |
| Derived taxes received before the underlying exchange occurs | **Liability** | Not applicable |

:::warning[Common Exam Trap]

An advance on a cost-reimbursement grant is a **liability**, not a deferred inflow. Deferred inflows arise only when the one thing missing is the passage of time (or, in the governmental funds, availability).

:::

```drawing
id: FIG-BAR-00244
# Early cash is a liability unless only time is missing
text: How to record cash that arrives before the revenue. A derived tax received before the taxed exchange has happened is a liability. So is a grant with any requirement other than time still unmet, such as costs to be reimbursed. When time is the only thing missing, the cash is a deferred inflow of resources.
stairs
- Has the taxed sale // already happened? | No > Liability
- Is time the only // thing missing? | No > Liability
- (end) Deferred inflow // of resources
```

<MultipleChoice id="MCQ-BAR-01181">

During its fiscal Year 2, a state made the following payments to Bear City. Bear City meets the required recipient characteristics for each.

| Payment | Amount |
|---|--:|
| Unrestricted aid, with all eligibility requirements met | \$1,000,000 |
| Aid that may be used only in fiscal Year 3, with all other requirements met | 400,000 |
| Advance on a cost-reimbursement grant, before Bear City incurred any allowable costs | 600,000 |

What amount should the state report as grant expense in its fiscal Year 2 government-wide statement of activities?

- [o] \$1,000,000
  > Only the unrestricted aid met all eligibility requirements in fiscal Year 2, so only it is an expense of the state.
- \$1,400,000
  > This adds the aid that may be used only in fiscal Year 3. Until that time requirement is met, the state reports a deferred outflow of resources, the mirror of the city's deferred inflow.
- \$1,600,000
  > This adds the advance on the cost-reimbursement grant. Until Bear City incurs allowable costs, the state reports the payment as an advance, an asset, and the city reports a liability.
- \$2,000,000
  > This expenses every payment when it is made. A provider applies the same eligibility requirements as the recipient and recognizes expense only when all of them are met.

Providers of government-mandated and voluntary nonexchange transactions recognize expense when all eligibility requirements are met, the same point at which the recipient recognizes revenue. A payment made before a time requirement is met is a deferred outflow of resources, and a payment made before another requirement is met, such as incurring allowable costs, is an asset (an advance). Grant expense is \$1,000,000.

```drawing
id: FIG-BAR-01219
# The state's entries mirror the city's
text: A table. Unrestricted aid, The state: Expense; Bear City: Revenue. For Year 3 only, The state: Deferred outflow; Bear City: Deferred inflow. Before any costs, The state: Asset; Bear City: Liability.
table Payment | The state | Bear City
- Unrestricted aid | __Expense__ | Revenue
- For Year 3 only | Deferred outflow | Deferred inflow
- Before any costs | Asset | Liability
```

</MultipleChoice>

---

## Recognition on the Modified Accrual Basis {/* #recognition-on-the-modified-accrual-basis */}

Governmental funds apply the accrual rules above and then add one more test: the revenue must be **available**, meaning collected within the period or soon enough afterward to pay the period's liabilities.

| Class | Modified accrual revenue |
|---|---|
| Derived tax revenues | When the underlying exchange occurs **and** the resources are available |
| Imposed nonexchange revenues | In the period for which levied (property taxes) or when the claim is enforceable **and** the resources are available |
| Government-mandated and voluntary | When all eligibility requirements are met **and** the resources are available |

Each government sets and discloses its availability period. For **property taxes**, it generally may not exceed **60 days** after year-end. For other revenues, such as grants, governments often use longer periods.

A receivable that meets the accrual criteria but will not be collected within the availability period is recorded in the fund with an offsetting **deferred inflow of resources (unavailable revenue)**. The revenue is recognized in the fund in the later period when the resources become available. Government-wide, it is revenue now.

<MultipleChoice id="MCQ-BAR-01182">

Grizzly County's fiscal year ends December 31. Its availability periods are 60 days after year-end for property taxes and one year after year-end for reimbursement grants. For Year 2:

| Item | Amount |
|---|--:|
| Year 2 property tax levy collected during Year 2 | \$4,000,000 |
| Year 2 property tax levy collected February 15, Year 3 | 150,000 |
| Year 2 property tax levy collected April 15, Year 3 | 100,000 |
| Allowable costs incurred in Year 2 under a state cost-reimbursement grant; the state paid the county in May, Year 3 | 300,000 |

The county expects to collect all of the levy. What total amount of property tax and grant revenue should Grizzly report in its Year 2 general fund statement of revenues, expenditures, and changes in fund balance?

- \$4,000,000
  > This counts only cash collected during Year 2. Under modified accrual, revenue that meets the accrual criteria and is collected within the availability period is also revenue of Year 2.
- \$4,150,000
  > This applies the 60-day property tax period to the grant. The 60-day limit is for property taxes; under the county's one-year period for reimbursement grants, the May payment is available.
- \$4,300,000
  > This leaves out the taxes collected February 15. They were collected within 60 days after year-end, so they are available and are revenue of Year 2.
- [o] \$4,450,000
  > Property taxes collected during the year or within 60 days after it (\$4,150,000), plus the grant, whose costs were incurred in Year 2 and whose payment came within the one-year grant period (\$300,000).

Modified accrual applies the accrual rule first and then the availability test, using the period the government has set for each kind of revenue. Property taxes of \$4,000,000 + \$150,000 are available; the \$100,000 collected in April is a deferred inflow of resources (unavailable revenue) at year-end. The grant's eligibility requirement was met when the county incurred the allowable costs, and the May payment falls within the one-year availability period for grants. Revenue is \$4,150,000 + \$300,000 = \$4,450,000.

```drawing
id: FIG-BAR-01220
# The grant has a year to arrive, and the tax has 60 days
text: A timeline. December 31, Year 2. A period: Taxes count. A period: Grants still count. February 15: Tax: $150,000. April 15: Tax: $100,000. May: Grant: $300,000.
timeline 0..8
- 0 w=300 December 31, Year 2
- span green 0..2 Taxes count
- span gray 2..8 Grants still count
- 1.5 ^ w=300 February 15 ;; Tax: $150,000
- 3.5 w=300 April 15 ;; __=yellow Tax: $100,000__
- 5 ^ w=300 May ;; Grant: $300,000
```

</MultipleChoice>

---

## Derived Tax Revenue: Sales Tax {/* #derived-tax-revenue-sales-tax */}

<Picture name="sales-tax-at-till" />

Bear City imposes a 2% sales tax. December 20X4 taxable sales are \$15,000,000, so retailers owe \$300,000, which they remit in January 20X5. Bear City's availability period for sales taxes is 60 days.

The revenue belongs to 20X4 because the sales happened in December. Because the cash arrives within 60 days, it is also available, so the entry is the same in the government-wide statements and the General Fund:

```journal
Dec 31, 20X4
Dr. Sales Tax Receivable[a] 300,000
Cr. Sales Tax Revenue[r] 300,000
```

If the tax would not be collected within 60 days, the government-wide entry would be unchanged, but the General Fund would record:

```journal
Dec 31, 20X4
Dr. Sales Tax Receivable[a] 300,000
Cr. Deferred Inflows of Resources (Unavailable Revenue)[di] 300,000
```

<MultipleChoice id="MCQ-BAR-01183">

Bear City imposes a sales tax, uses a 60-day availability period for sales taxes, and has a December 31 year-end. For Year 2:

| Item | Amount |
|---|--:|
| Tax on Year 2 sales, remitted by retailers during Year 2 | \$2,400,000 |
| Tax on December, Year 2, sales, remitted January 20, Year 3 | 250,000 |
| Tax on fourth-quarter Year 2 sales by quarterly filers, remitted April 30, Year 3 | 80,000 |
| Payment received from a retailer in December, Year 2, for tax on its January, Year 3, sales | 30,000 |

What amount should Bear City report as sales tax revenue in its Year 2 government-wide statement of activities?

- \$2,400,000
  > This counts only cash received during Year 2. On the accrual basis, derived tax revenue is recognized when the underlying sales occur, whenever the tax is remitted.
- \$2,650,000
  > This applies the 60-day availability test, which is the general fund's amount. The government-wide statements use the accrual basis, with no availability test, so the April remittance counts too.
- [o] \$2,730,000
  > Tax on all Year 2 sales: \$2,400,000 + \$250,000 + \$80,000, whenever it is remitted.
- \$2,760,000
  > This adds the payment for January, Year 3, sales. Derived tax revenue is recognized when the underlying sale occurs; cash received before the sale is a liability.

Sales tax is derived tax revenue. On the accrual basis, it belongs to the period of the underlying sales, net of estimated refunds: \$2,400,000 + \$250,000 + \$80,000 = \$2,730,000. The \$30,000 received for January sales is a liability. In the general fund, the \$80,000 remitted in April falls outside the 60-day availability period, so it is a deferred inflow of resources there, and fund revenue is \$2,650,000.

</MultipleChoice>

### Shared Revenues {/* #shared-revenues */}

Often the state imposes the sales tax and shares part of it with its cities. To the state, the tax is derived tax revenue. To a city receiving a share, it is a government-mandated or voluntary nonexchange transaction, but **GASB 36** makes the timing match the state's: the city recognizes its share in the period the underlying sales occur, estimating the amount if the state has not yet reported it. In the city's governmental funds, the share must also be available. So if Panda City, whose fiscal year ends December 31, is owed a \$90,000 share of December sales taxes and the state remits it in February, within the city's 60-day availability period, the city reports the \$90,000 as revenue of the year just ended on both bases.

<MultipleChoice id="MCQ-BAR-01184">

Panda City receives a share of its state's sales tax. During Year 2, the state remitted \$300,000 for November and December, Year 1, sales, which the city had accrued in Year 1, and \$1,600,000 for January through October, Year 2, sales. At December 31, Year 2, the city estimated its share for November and December at \$340,000, which it received on January 25 and February 25, Year 3. Its availability period is 60 days. What amount should Panda City report as shared sales tax revenue in its general fund for Year 2?

- \$1,600,000
  > This leaves out the share of tax on November and December, Year 2, sales. Those sales occurred in Year 2, so the share is Year 2 revenue, estimated because the state had not reported it, and it was received within the 60-day availability period.
- \$1,900,000
  > This counts the cash the state remitted during Year 2, which includes \$300,000 for Year 1 sales. The city recognizes its share in the period of the underlying sales, so that \$300,000 was Year 1 revenue.
- [o] \$1,940,000
  > The city's share of tax on all Year 2 sales: \$1,600,000 remitted during the year plus the \$340,000 estimated at year-end and received within 60 days.
- \$2,240,000
  > This adds the year-end share to all the cash remitted during Year 2. The \$300,000 for Year 1 sales was already revenue of Year 1, so counting it again double counts it.

To Panda City, a share of a state sales tax is a government-mandated or voluntary nonexchange transaction, but GASB 36 makes its timing match the state's: the city recognizes its share in the period the underlying sales occur, estimating it when the state has not yet reported it. In the general fund, the share must also be available. The \$340,000 arrived within 60 days after year-end, so Year 2 revenue is \$1,600,000 + \$340,000 = \$1,940,000.

```drawing
id: FIG-BAR-01221
# The month of the sale decides, not the month of the check
text: A timeline. A period: $300,000. A period: $1,600,000 of tax on Year 2 sales. A period: $340,000. November and December, Year 1. November and December, Year 2. February 25: The last check.
timeline -2..14
- span gray -2..0 $300,000
- span green 0..10 $1,600,000 of tax on Year 2 sales
- span green 10..12 $340,000
- -1 w=300 November and // December, Year 1
- 11 w=300 November and // December, Year 2
- 13.8 ^ w=300 February 25 ;; The last check
```

</MultipleChoice>

### Income Taxes {/* #income-taxes */}

<Picture name="income-tax-withheld" />

An income tax is also a derived tax revenue: it is imposed on exchanges between other parties, such as an employer paying wages or a business earning profits. The underlying exchange is the **earning of the income**, so on the accrual basis a government recognizes income tax revenue in the period in which taxpayers earn the income, net of the refunds it expects to pay on that income. When the cash arrives does not matter. Tax withheld from December wages and remitted in January is revenue of the year the wages were earned, and so is the balance taxpayers pay with their returns after year-end. Withholding that exceeds the tax due is not revenue, because the government expects to refund it. Cash received before the income is earned, such as an estimated payment toward next year's tax, is a liability.

For example, Bear City levies a 1% tax on income earned in the city. On Year 2 income, employers withhold and remit \$4,800,000 during Year 2 and another \$400,000 in January, Year 3, taxpayers pay \$300,000 more with their returns in April, Year 3, and the city expects to refund \$250,000 of overwithholding. Year 2 income tax revenue on the accrual basis is \$4,800,000 + \$400,000 + \$300,000 - \$250,000 = \$5,250,000. In the General Fund the revenue must also be available. With a 60-day availability period, the April payments are a deferred inflow of resources at year-end, and fund revenue is \$4,950,000.

<MultipleChoice id="MCQ-BAR-01185">

Panda City levies a tax on wages and business income earned in the city. Its fiscal year ends December 31, and its availability period for income taxes is 60 days. The city reports the following:

| Item | Amount |
|---|--:|
| Tax withheld from Year 2 wages, remitted by employers during Year 2 | \$6,000,000 |
| Tax withheld from December, Year 1, wages, remitted in January, Year 2 | 450,000 |
| Tax withheld from December, Year 2, wages, remitted in January, Year 3 | 500,000 |
| Balances due on Year 2 income, paid with returns in April, Year 3 | 700,000 |
| Refunds of Year 2 overwithholding that the city expects to pay in Year 3 | 400,000 |

What amount should Panda City report as income tax revenue in its Year 2 government-wide statement of activities?

- \$6,100,000
  > This applies the 60-day availability test, which gives the general fund's amount. The government-wide statements use the accrual basis, so the balances paid in April are also Year 2 revenue.
- \$6,300,000
  > This leaves out the tax withheld from December, Year 2, wages. Those wages were earned in Year 2, so the tax on them is Year 2 revenue, whenever employers remit it.
- \$6,450,000
  > This is the cash received during Year 2, which includes \$450,000 withheld from Year 1 wages. Revenue follows the period in which the income was earned, not the period of collection.
- [o] \$6,800,000
  > Tax on income earned in Year 2 (\$6,000,000 + \$500,000 + \$700,000), less the \$400,000 of expected refunds.

An income tax is a derived tax revenue, recognized on the accrual basis in the period the underlying income is earned, net of estimated refunds: \$6,000,000 + \$500,000 + \$700,000 - \$400,000 = \$6,800,000. The \$450,000 remitted in January, Year 2, was tax on Year 1 wages, so it was Year 1 revenue. In the general fund, the \$700,000 paid in April falls outside the 60-day availability period, so fund revenue would be \$6,100,000.

```drawing
id: FIG-BAR-01222
# April's payments count, because the income was Year 2's
text: A running total: Remitted in Year 2, $6,000,000; in January, for December, plus $500,000; with returns in April, plus $700,000; expected refunds, minus $400,000; Year 2, $6,800,000.
bridge h=360 $
- (start) Remitted // in Year 2 | 6000000
- In January, // for December | +500000
- With returns // in April | +700000
- Expected // refunds | -400000
- (total) Year 2 | 6800000
[phone]
table | Amount
- Remitted in Year 2 | $6,000,000
- In January, for December | 500,000
- With returns in April | 700,000
- Expected refunds | (400,000)
- (total) Year 2 | $6,800,000
```

</MultipleChoice>

---

## Imposed Nonexchange Revenue: Property Taxes {/* #imposed-nonexchange-revenue-property-taxes */}

Property taxes are the most heavily tested nonexchange revenue. The rule has two parts. Revenue belongs to the **period for which the taxes are levied** (a time requirement), and in the governmental funds it must also be **available**.

| Situation | Accrual basis | Modified accrual basis |
|---|---|---|
| Levied for the current year and collected during the year or within 60 days after | Revenue | Revenue |
| Levied for the current year but collected more than 60 days after year-end | Revenue | Deferred inflow (unavailable revenue) until collected |
| Collected before the year for which levied | Deferred inflow | Deferred inflow |
| Estimated uncollectible | Allowance; revenue is reported net | Allowance; revenue is reported net |

<MultipleChoice id="MCQ-BAR-01186">

On November 1, Year 1, Bear City levied \$5,000,000 of property taxes to finance its Year 2 operations, with 2% estimated to be uncollectible. Taxpayers paid \$600,000 in Year 1 and \$3,900,000 in Year 2, and the city expects \$200,000 within 60 days after December 31, Year 2, and \$200,000 later in Year 3. What amount should Bear City report as property tax revenue from this levy in its government-wide statement of activities for Year 2?

- \$0
  > This recognizes the levy in Year 1, when it was adopted. Property tax revenue belongs to the period for which the taxes are levied, here Year 2, whenever the levy is adopted.
- \$4,300,000
  > This treats the \$600,000 paid in Year 1 as Year 1 revenue. Taxes received before the period for which they are levied are a deferred inflow of resources until that period, so they are Year 2 revenue.
- \$4,700,000
  > This applies the availability test, which belongs to the general fund's modified accrual basis. The government-wide statements use the accrual basis, so the \$200,000 to be collected after 60 days is also Year 2 revenue.
- [o] \$4,900,000
  > The Year 2 levy net of the 2% estimated to be uncollectible (\$100,000), all of it revenue of the year for which it was levied.

On the accrual basis, property taxes are revenue of the period for which they are levied, net of estimated uncollectible amounts, whenever the levy is adopted or the cash is collected. The \$600,000 paid in Year 1 was a deferred inflow of resources at December 31, Year 1, and becomes revenue in Year 2. Year 2 revenue is \$5,000,000 - \$100,000 = \$4,900,000. In the general fund, the \$200,000 expected after the 60-day availability period would be a deferred inflow, so fund revenue would be \$4,700,000.

```drawing
id: FIG-BAR-01223
# All that will ever be collected is Year 2 revenue
text: A bar. The $5,000,000 levied for Year 2, by when it is paid: $600,000 (in Year 1), $3,900,000 (in Year 2) and $400,000 (in Year 3). The last $100,000 is never collected, so it is not revenue.
stack max=5000000 The $5,000,000 levied for Year 2, by when it is paid
- green 600000 $600,000 ;; In Year 1
- green 3900000 $3,900,000 ;; In Year 2
- green 400000 $400,000 ;; In Year 3
- (hatch) 100000
small The last $100,000 is never collected, so it is not revenue.
```

</MultipleChoice>

### Example {/* #example */}

<Picture name="property-tax-lineup" />

Bear City levies \$10,000,000 of property taxes for fiscal year 20X5 (July 1, 20X4 to June 30, 20X5). It expects 2% (\$200,000) to be uncollectible. Collections are:

- \$9,200,000 during fiscal 20X5
- \$500,000 between July 1 and August 29, 20X5 (within 60 days of year-end)
- \$100,000 after August 29, 20X5

**Government-wide (accrual).** The full net levy of \$9,800,000 is revenue of fiscal 20X5, because that is the year for which it was levied.

```journal
Levy date
Dr. Property Taxes Receivable[a] 10,000,000
Cr. Allowance for Uncollectible Taxes[ca] 200,000
Cr. Property Tax Revenue[r] 9,800,000
```

```journal
During FY 20X5
Dr. Cash[a] 9,200,000
Cr. Property Taxes Receivable[a] 9,200,000
```

The \$600,000 collected after year-end simply reduces the receivable; no further revenue is recorded.

**General Fund (modified accrual).** The fund records the same levy and collections. At year-end, though, the \$100,000 that will not be collected within 60 days is not available, so it is moved out of revenue:

```journal
Jun 30, 20X5
Dr. Property Tax Revenue[r] 100,000
Cr. Deferred Inflows of Resources (Unavailable Revenue)[di] 100,000
```

| Component | Amount | Modified accrual treatment |
|---|--:|---|
| Collected during fiscal 20X5 | \$9,200,000 | Revenue |
| Collected within 60 days after year-end | 500,000 | Revenue |
| Collected after 60 days | 100,000 | Deferred inflow |
| Estimated uncollectible | 200,000 | Allowance |
| **Revenue recognized** | **\$9,700,000** | |

In fiscal 20X6, when the last \$100,000 is collected, it becomes revenue of that year:

```journal
FY 20X6
Dr. Cash[a] 100,000
Cr. Property Taxes Receivable[a] 100,000
```

```journal
FY 20X6
Dr. Deferred Inflows of Resources (Unavailable Revenue)[di] 100,000
Cr. Property Tax Revenue[r] 100,000
```

A shortcut for the modified accrual amount: levy, less estimated uncollectible, less the amount collected after the availability period. Here, \$10,000,000 - \$200,000 - \$100,000 = \$9,700,000.

```drawing
id: FIG-BAR-00245
# The General Fund stops counting after 60 days
text: When Bear City collects its property taxes for fiscal 20X5. It collects $9,200,000 during the year and $500,000 in the 60 days after it, by August 29, 20X5, and both are General Fund revenue of 20X5. The last $100,000 comes later, so it is a deferred inflow at year-end.
timeline 0..12
- span gray 0..6 Fiscal 20X5
- span green 6..9 60 days
- span gray 9..12 Later
- 3 $9,200,000 ;; Revenue of 20X5
- 7.5 $500,000 ;; Revenue of 20X5
- 10.5 $100,000 ;; Deferred inflow
```

<MultipleChoice id="MCQ-BAR-01187">

For its fiscal year ended June 30, Year 2, Grizzly County levied \$6,000,000 of property taxes, with 2% estimated to be uncollectible. It collected \$5,400,000 during the year and \$240,000 from July 1 through August 29, within 60 days after year-end, and expects \$240,000 later. In June, Year 2, it also received \$90,000 of taxes levied for fiscal Year 3. What amount should Grizzly report as property tax revenue in its general fund for fiscal Year 2?

- \$5,400,000
  > This counts only cash collected during the year. Under modified accrual, taxes collected within the 60-day availability period after year-end are also revenue of fiscal Year 2.
- [o] \$5,640,000
  > The net levy of \$5,880,000 less the \$240,000 that will be collected more than 60 days after year-end, which is not available.
- \$5,730,000
  > This adds the \$90,000 received for the fiscal Year 3 levy. Property taxes collected before the period for which they are levied are a deferred inflow of resources.
- \$5,880,000
  > This is the accrual-basis revenue reported in the government-wide statements. The general fund must also apply the availability test, so the \$240,000 collected after 60 days is a deferred inflow.

Property tax revenue belongs to the period for which the tax is levied, net of estimated uncollectible amounts: \$6,000,000 - \$120,000 = \$5,880,000. In the general fund, it must also be available, which for property taxes generally means collected within 60 days after year-end. The \$240,000 expected later is a deferred inflow of resources (unavailable revenue), so fund revenue is \$5,400,000 + \$240,000 = \$5,640,000. The \$90,000 received for the fiscal Year 3 levy is a deferred inflow on both bases.

</MultipleChoice>

### Fines and Penalties {/* #fines-and-penalties */}

Fines are imposed nonexchange revenues. They are recognized when the government has an **enforceable legal claim** (for example, when a court imposes the fine), net of estimated uncollectible amounts. In the governmental funds, they must also be available.

<MultipleChoice id="MCQ-BAR-01188">

Bear City's municipal court imposed \$800,000 of fines during Year 2, of which the city estimates 25% will never be collected. It collected \$450,000 in Year 2 and expects \$90,000 within its 60-day availability period and \$60,000 later in Year 3. It also expects the court to impose \$70,000 of fines in Year 3 in trials under way at year-end. What amount should Bear City report as fines revenue in its government-wide statement of activities for Year 2?

- \$540,000
  > This applies the 60-day availability test, which gives the general fund's amount. The government-wide statements use the accrual basis, so the \$60,000 to be collected later is also Year 2 revenue.
- [o] \$600,000
  > The fines the court imposed in Year 2, net of the 25% estimated to be uncollectible: \$800,000 - \$200,000.
- \$670,000
  > This adds the fines expected from the trials still under way. The city has no enforceable legal claim to those fines until the court imposes them in Year 3.
- \$800,000
  > This reports the fines at their gross amount. Imposed nonexchange revenues are reported net of estimated uncollectible amounts.

Fines are imposed nonexchange revenues, recognized when the government has an enforceable legal claim, here when the court imposes the fine, net of estimated uncollectible amounts. Year 2 revenue on the accrual basis is \$800,000 × 75% = \$600,000, however much of it was collected by year-end. In the general fund, the \$60,000 expected after the availability period would be a deferred inflow of resources, so fund revenue would be \$540,000.

```drawing
id: FIG-BAR-01224
# Only the general fund asks when the fines will be paid
text: Bars to compare. Government-wide: $600,000 (revenue) and $200,000 never. General fund: $540,000 (revenue) and $60,000 (too late).
stack max=800000 Government-wide
- green 600000 $600,000 ;; Revenue
- (hatch) 200000 $200,000 never
stack max=800000 General fund
- green 540000 $540,000 ;; Revenue
- dark 60000 $60,000 ;; Too late
- (hatch) 200000
```

</MultipleChoice>

### The Lien Date and Next Year's Levy {/* #the-lien-date-and-next-years-levy */}

<Picture name="calendar" />

Two dates matter for property taxes, and they need not fall in the same year. Revenue belongs to the period **for which the taxes are levied**. The receivable, though, is recognized when the government first has an **enforceable legal claim** to the taxes, a date usually set by law and often called the **lien date** (some laws call it the assessment date), or when cash is received, if that comes first.

When the lien date comes before the year for which the taxes are levied, the government has a receivable before it has revenue. It records the receivable, net of the estimated uncollectible amount, with an equal deferred inflow of resources, on both the accrual and the modified accrual basis. Suppose Bear City, with a December 31 year-end, levies \$8,000,000 of property taxes for Year 2, the lien attaches on November 1, Year 1, and the city expects 1% to be uncollectible:

```journal
Nov 1, Year 1
Dr. Property Taxes Receivable[a] 8,000,000
Cr. Allowance for Uncollectible Taxes[ca] 80,000
Cr. Deferred Inflows of Resources[di] 7,920,000
```

Taxes collected in November and December reduce the receivable but not the deferred inflow, which stays at \$7,920,000 at year-end. In Year 2 the deferred inflow becomes revenue (in the governmental funds, subject to the availability test). Had the lien date been January 1, Year 2, the city would have had no receivable at the end of Year 1; only cash collected early would appear, as a deferred inflow.

<MultipleChoice id="MCQ-BAR-01189">

On October 1, Year 1, Grizzly County levied \$6,000,000 of property taxes to finance its Year 2 operations, with 2% expected to be uncollectible. The county's lien on the taxed property attached on December 1, Year 1. Taxpayers paid \$900,000 of the levy in December, Year 1. What amount should Grizzly report as deferred inflows of resources for this levy in its December 31, Year 1, government-wide statement of net position?

- \$900,000
  > This defers only the cash collected early, as if the county could record no receivable before Year 2. The lien gave it an enforceable legal claim on December 1, Year 1, so it records the receivable then.
- \$4,980,000
  > This is the net receivable left after the December collections. The cash collected is also a deferred inflow, because the taxes are for Year 2, so collections do not reduce the deferred inflow.
- [o] \$5,880,000
  > The levy net of the 2% estimated to be uncollectible. The receivable and the cash collected on it are offset by a deferred inflow until Year 2, the year for which the taxes were levied.
- \$6,000,000
  > This defers the gross levy. The receivable is recorded net of the \$120,000 allowance, and the deferred inflow equals the net amount.

The county's enforceable legal claim arose on December 1, Year 1, so it records the receivable then, but the revenue belongs to Year 2, the year for which the taxes were levied. Until then, the net levy of \$6,000,000 - \$120,000 = \$5,880,000 is a deferred inflow of resources. At December 31, Year 1, that amount is matched by \$900,000 of cash and a net receivable of \$4,980,000.

```drawing
id: FIG-BAR-01225
# The lien starts the receivable, the year starts the revenue
text: A timeline. October 1, Year 1: Levy adopted. December 1, Year 1: Lien: the county can claim. January 1, Year 2. A period: Deferred inflow. A period: Revenue.
timeline 0..4
- 0 w=380 October 1, Year 1 ;; Levy adopted
- 2 w=380 December 1, Year 1 ;; Lien: the county can claim
- 3 w=380 January 1, Year 2
- span gray 2..3 Deferred inflow
- span green 3..4 Revenue
```

</MultipleChoice>

---

## Grants: Government-Mandated and Voluntary {/* #grants-government-mandated-and-voluntary */}

### Example: A Cost-Reimbursement Grant {/* #example-a-cost-reimbursement-grant */}

<Picture name="apartments" />

Kodiak County is awarded a \$2,000,000 federal grant to build low-income housing, a voluntary nonexchange transaction. The county already meets the required characteristics. The grant may be used only in fiscal 20X6 (a time requirement), and the county is reimbursed only for eligible costs it has incurred (a reimbursement requirement).

**Fiscal 20X5: the county receives a \$500,000 advance.** Neither the time requirement nor the reimbursement requirement is met. Because a requirement other than time is unmet, the advance is a **liability** on both bases:

```journal
FY 20X5
Dr. Cash[a] 500,000
Cr. Unearned Revenue (Grant Advance)[l] 500,000
```

**Fiscal 20X6: the county incurs \$1,200,000 of eligible costs.** Now both requirements are met for \$1,200,000. The advance covers \$500,000, and the county bills the federal government for the other \$700,000. On the accrual basis:

```journal
FY 20X6
Dr. Unearned Revenue (Grant Advance)[l] 500,000
Dr. Intergovernmental Receivable[a] 700,000
Cr. Grant Revenue[r] 1,200,000
```

The governmental fund records the same entry if the \$700,000 will be received within the county's availability period for grants. If it would not be, the fund credits \$700,000 to deferred inflows (unavailable revenue) instead of revenue until it becomes available.

When the reimbursement arrives:

```journal
FY 20X6
Dr. Cash[a] 700,000
Cr. Intergovernmental Receivable[a] 700,000
```

```drawing
id: FIG-BAR-00246
# The advance is not revenue until the county spends
text: Kodiak County's $2,000,000 housing grant. At the end of fiscal 20X5, it has a $500,000 advance, which is a liability, and none of the grant is revenue. In fiscal 20X6 it incurs $1,200,000 of eligible costs, so $1,200,000 is revenue, and the other $800,000 is not yet earned.
stack max=2000000 End of fiscal 20X5
- dark 500000 $500,000 ;; Advance, a liability
- (hatch) 1500000 $1,500,000 ;; Not yet received
stack max=2000000 End of fiscal 20X6
- green 1200000 $1,200,000 ;; Revenue for costs incurred
- (hatch) 800000 $800,000 ;; Not yet earned
```

<MultipleChoice id="MCQ-BAR-01190">

Kodiak County's \$2,000,000 federal grant reimburses allowable costs of a housing program and has no time requirement. In fiscal Year 1, the county received a \$500,000 advance and incurred no allowable costs. In fiscal Year 2, it incurred \$1,200,000 of allowable costs, applied the advance, and billed the other \$700,000. It received \$450,000 of that within its 90-day availability period and expects \$250,000 five months after year-end. What amount should Kodiak report as grant revenue in its special revenue fund for fiscal Year 2?

- \$450,000
  > This counts only the reimbursements received within the availability period and leaves out the advance, as if it had been revenue of fiscal Year 1. The advance was a liability until the county incurred allowable costs in fiscal Year 2.
- [o] \$950,000
  > The \$500,000 advance, earned when the county incurred allowable costs in fiscal Year 2, plus the \$450,000 of the billing received within the availability period.
- \$1,200,000
  > This is the accrual-basis revenue reported in the government-wide statements. In the fund, the \$250,000 expected five months after year-end is not available, so it is a deferred inflow of resources.
- \$2,000,000
  > This recognizes the whole award. On a cost-reimbursement grant, the eligibility requirements are met only as allowable costs are incurred.

A reimbursement requirement is an eligibility requirement, so the advance was a liability (unearned revenue) in fiscal Year 1. Incurring \$1,200,000 of allowable costs in fiscal Year 2 meets the requirement for that amount, so on the accrual basis the advance and the \$700,000 billing become revenue. The fund also applies the availability test: the advance is already in hand and \$450,000 of the billing arrived within 90 days, but the \$250,000 due five months after year-end is a deferred inflow of resources (unavailable revenue). Fund revenue is \$500,000 + \$450,000 = \$950,000.

```drawing
id: FIG-BAR-01226
# Costs of $1,200,000, less the payment that comes too late
text: A bar. The $1,200,000 of allowable costs: $500,000 (already in hand), $450,000 (within 90 days) and $250,000 (five months after).
stack max=1200000 The $1,200,000 of allowable costs
- green 500000 $500,000 ;; Already in hand
- green 450000 $450,000 ;; Within 90 days
- (hatch) 250000 $250,000 ;; Five months after
```

</MultipleChoice>

### Example: A Time Requirement Only {/* #example-a-time-requirement-only */}

<Picture name="wait-for-next-year" />

In June 20X5, Bear City receives \$300,000 from the state that may be spent only in fiscal 20X6, with no other conditions. All requirements except time are met, so the city records a **deferred inflow** on both bases and recognizes the revenue in fiscal 20X6.

```journal
Jun 20X5
Dr. Cash[a] 300,000
Cr. Deferred Inflows of Resources[di] 300,000
```

<MultipleChoice id="MCQ-BAR-01191">

Kodiak County meets the required recipient characteristics of each of the following grants. During fiscal Year 2:

| Grant | Amount |
|---|--:|
| State grant received in cash, restricted to road repairs; no repairs had been made by year-end | \$300,000 |
| Federal cost-reimbursement grant awarded; the county received a \$400,000 advance and incurred \$150,000 of allowable costs during fiscal Year 2 | 1,000,000 |
| State grant received in June, Year 2, that may be spent only in fiscal Year 3 | 350,000 |

What amount should Kodiak report as grant revenue in its government-wide statement of activities for fiscal Year 2?

- [o] \$450,000
  > The road grant (\$300,000), whose purpose restriction is not an eligibility requirement, plus the \$150,000 of allowable costs incurred under the federal grant.
- \$700,000
  > This recognizes the whole \$400,000 advance on the federal grant. Revenue on a cost-reimbursement grant is limited to allowable costs incurred; the other \$250,000 of the advance is a liability.
- \$800,000
  > This includes the \$350,000 grant that may be spent only in fiscal Year 3. Until that time requirement is met, the cash is a deferred inflow of resources.
- \$1,300,000
  > This recognizes the full federal award. On a cost-reimbursement grant, the eligibility requirements are met only as allowable costs are incurred.

Grants are government-mandated or voluntary nonexchange transactions, recognized as revenue when all eligibility requirements are met. A purpose restriction is not an eligibility requirement, so the road grant is revenue now (and restricted net position). The reimbursement requirement limits the federal grant's revenue to the \$150,000 of costs incurred, and the unused \$250,000 of the advance is a liability. The fiscal Year 3 grant does not yet meet its time requirement, so it is a deferred inflow. Revenue is \$300,000 + \$150,000 = \$450,000.

```drawing
id: FIG-BAR-01227
# How much of each grant's cash is revenue
text: Bars to compare. For road repairs: $300,000. The federal advance: $150,000 (costs incurred) and $250,000 (a liability). For use in Year 3: $350,000 (deferred inflow).
stack max=400000 For road repairs
- green 300000 $300,000
stack max=400000 The federal advance
- green 150000 $150,000 ;; Costs incurred
- (hatch) 250000 $250,000 ;; A liability
stack max=400000 For use in Year 3
- (hatch) 350000 $350,000 ;; Deferred inflow
```

</MultipleChoice>

### Pass-Through Grants and On-Behalf Payments {/* #pass-through-grants-and-on-behalf-payments */}

GASB 24 covers two arrangements in which grant money passes through, or around, the government that reports it.

A **pass-through grant** is one a government receives and then passes to, or spends on behalf of, a secondary recipient, as when a state grant for local libraries flows through a county to the library districts. As a general rule, the government that receives it reports the grant as its own: revenue when the eligibility requirements are met, and expenditures (or expenses) when it pays the secondary recipients. The exception is a government that serves only as a **cash conduit**, transmitting the grantor's money with no administrative involvement (such as choosing the recipients or monitoring their compliance) and no direct financial involvement (such as matching the grant or being liable for disallowed costs). A cash conduit reports the money in a custodial fund, not as revenue.

**On-behalf payments** go around the government instead. A state may pay health insurance premiums or salary supplements directly to third parties for the employees of a county or school district. The employer government recognizes revenue for these payments, equal to the amounts the third parties received and the amounts receivable at year-end for the current year. If it is not legally responsible for the payments, it recognizes an equal amount of expenditures (or expenses), so its fund balance does not change, but its statements show the full cost of its workforce. Contributions another government makes to a pension or OPEB plan for a government's employees follow the pension and OPEB standards instead.

<MultipleChoice id="MCQ-BAR-01192">

During fiscal Year 2, Grizzly County received the following from the state and federal governments. All eligibility requirements were met, and the county paid out the grants for other organizations in full during the year.

| Receipt | Amount |
|---|--:|
| Federal grant covering 80% of the cost of emergency shelters run by nonprofit organizations; the county pays the other 20% from its own resources and is liable for any costs the grantor disallows | \$800,000 |
| State aid for school districts; the county forwards checks the state has made out, in the amounts the state sets, with no other role | 1,200,000 |
| Unrestricted state aid for the county's own operations | 500,000 |

What amount should Grizzly report as grant revenue in its fiscal Year 2 government-wide statement of activities?

- \$500,000
  > This treats the shelter grant as money merely passed through. The county matches it and is liable for disallowed costs, which is direct financial involvement, so the grant is the county's revenue.
- [o] \$1,300,000
  > The shelter grant (\$800,000), in which the county has direct financial involvement, and the unrestricted aid (\$500,000). The school aid passes through a cash conduit.
- \$1,500,000
  > This adds the county's \$200,000 share of the shelter costs. The county pays its match from its own resources, so it is an expense, not grant revenue.
- \$2,500,000
  > This adds the school aid. The county only forwards the state's checks, with no administrative or direct financial involvement, so it is a cash conduit and reports that money in a custodial fund.

A pass-through grant is revenue of the government that receives it, and its payments to secondary recipients are expenses, unless the government is only a cash conduit with no administrative or direct financial involvement. Matching the shelter grant and bearing the risk of disallowed costs are direct financial involvement, so the \$800,000 is county revenue. The school aid is reported in a custodial fund. Grant revenue is \$800,000 + \$500,000 = \$1,300,000.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-01193">

During its fiscal year ended June 30, Year 2, the state paid an insurer \$900,000 of health insurance premiums for Kodiak County School District's teachers. It paid the \$100,000 premium for June, due at year-end, in July. The district, which is not legally responsible for these premiums, itself paid \$300,000 of premiums for its administrative staff. What amount should the district recognize as revenue for the state's payments in its fiscal Year 2 government-wide statement of activities?

- \$0
  > This leaves the payments out because the district received no cash. Payments a third party makes for the district's employees are on-behalf payments, which the district reports as revenue and expenses.
- \$900,000
  > This counts only the premiums paid during the year. Revenue for on-behalf payments also includes amounts receivable at year-end for the current year, such as the June premium.
- [o] \$1,000,000
  > The \$900,000 the insurer received during the year plus the \$100,000 June premium receivable at year-end.
- \$1,300,000
  > This adds the premiums the district paid itself. Those are the district's own expenses, paid from its own resources, not on-behalf payments.

On-behalf payments for fringe benefits and salaries are reported by the employer government as revenue, equal to the amounts the third-party recipients received and those receivable at year-end for the current year: \$900,000 + \$100,000 = \$1,000,000. Because the district is not legally responsible for the premiums, it also recognizes \$1,000,000 of expenses, so its net position is unchanged.

</MultipleChoice>

### Endowments and Donated Capital Assets {/* #endowments-and-donated-capital-assets */}

<Picture name="endowment-gift" />

Two kinds of gifts from private donors need a closer look.

**Endowments.** Cash received before a time requirement is met is normally a deferred inflow. Endowments are the exception. When a donor requires the government to hold the resources permanently (a permanent endowment), or not to spend them until a number of years have passed or an event has occurred (a term endowment), GASB 33 has the government recognize revenue when it receives the resources, provided all other eligibility requirements are met. The resulting net position is reported as restricted for as long as the donor's requirement lasts, nonexpendable in the case of a permanent endowment's principal. A gift that may be spent only in a specified future year is different: it is a deferred inflow until that year arrives.

**Donated capital assets.** A developer that gives a city land for a park makes a voluntary nonexchange transaction. In the government-wide statements, the city records the land at its **acquisition value**, the price it would pay on the date of the gift to acquire an asset with equivalent service potential, and recognizes the same amount as revenue (a capital contribution) when it receives the land, assuming all eligibility requirements are met. The governmental funds report nothing: the land is not a current financial resource, so the gift produces no fund revenue. A government that receives \$1,200,000 of donated land therefore reports \$1,200,000 of revenue in its government-wide statement of activities and none in its general fund.

<MultipleChoice id="MCQ-BAR-01194">

During fiscal Year 2, Bear City received the following cash gifts from private donors. Except as noted, all eligibility requirements were met.

| Gift | Amount |
|---|--:|
| Gift the city must invest permanently, spending only the earnings on park maintenance | \$2,000,000 |
| Gift that may not be spent until 10 years after it is received, and then only on library books | 500,000 |
| Gift for a youth sports program that may be spent only in fiscal Year 3 | 300,000 |
| Gift for a new playground, which the city may spend at any time | 150,000 |

What amount should Bear City report as revenue from these gifts in its fiscal Year 2 government-wide statement of activities?

- \$150,000
  > This treats both endowments as deferred inflows because the city cannot spend them yet. Permanent and term endowments are revenue when received, with the net position reported as restricted.
- \$2,150,000
  > This defers the term endowment until its 10 years have passed. Like a permanent endowment, a term endowment is revenue when received, and its net position is restricted until it may be spent.
- [o] \$2,650,000
  > The permanent endowment (\$2,000,000), the term endowment (\$500,000), and the playground gift (\$150,000).
- \$2,950,000
  > This adds the gift that may be spent only in fiscal Year 3. That gift has a time requirement for when it may be used, so it is a deferred inflow until fiscal Year 3.

Gifts are voluntary nonexchange transactions, recognized when all eligibility requirements are met. A gift that may be used only in a future period is a deferred inflow until then, but gifts that must be held permanently or for a number of years are revenue when received, with the resulting net position restricted. Revenue is \$2,000,000 + \$500,000 + \$150,000 = \$2,650,000, and the youth sports gift becomes revenue in fiscal Year 3.

```drawing
id: FIG-BAR-01228
# A gift to hold for 10 years is still revenue now
text: Revenue now: $2,000,000 to hold for good; $500,000 to hold for 10 years; $150,000 for any time. Deferred inflow: $300,000 to use only in Year 3.
buckets
- Revenue now
  - $2,000,000 to hold for good
  - $500,000 to __hold for // 10 years__
  - $150,000 for any time
- Deferred inflow
  - $300,000 to __use only // in Year 3__
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-01195">

During Year 2, a developer donated land for a park to Grizzly County. The developer had paid \$700,000 for it years earlier. At the date of the gift, the county would have had to pay \$1,100,000 for equivalent land, and the land could have been sold for \$1,050,000. The county paid \$20,000 of recording fees from its general fund. What amounts should Grizzly report as Year 2 revenue from the donation in its government-wide statements and its general fund, respectively?

- \$0; \$0
  > This records the land without any revenue. A donated capital asset is a voluntary nonexchange transaction, recognized as revenue in the government-wide statements when it is received.
- \$700,000; \$0
  > This uses the developer's cost. A donated capital asset is measured at its acquisition value on the date of the gift.
- \$1,050,000; \$0
  > This uses the price at which the land could be sold, an exit price. Acquisition value is an entry price: what the county would pay to acquire equivalent land.
- [o] \$1,100,000; \$0
  > Government-wide, the gift is revenue at its \$1,100,000 acquisition value. The land is not a current financial resource, so the general fund reports no revenue.

The government-wide statements record the donated land at its acquisition value, the price the county would pay to acquire equivalent land on the date of the gift, and recognize the same amount as revenue: \$1,100,000. The general fund uses the current financial resources measurement focus, so it reports neither the land nor any revenue from it; its only entry is the \$20,000 of recording fees, an expenditure.

```drawing
id: FIG-BAR-01229
# What it would cost to buy, not what it would sell for
text: Columns. The developer paid: $700,000. Could be sold for: $1,050,000. Would cost to buy: $1,100,000.
columns h=340 $
- gray The developer // paid | 700000
- gray Could be // sold for | 1050000
- green Would cost // to buy | 1100000
```

</MultipleChoice>

---

## Summary {/* #summary */}

| Class | Revenue (accrual) | Revenue (modified accrual) | Early cash |
|---|---|---|---|
| **Derived tax** | When the underlying exchange occurs | Same, and available | Liability |
| **Imposed** | Period for which levied (property tax); when enforceable (fines) | Same, and available (property tax: within 60 days) | Deferred inflow (property taxes received before the levy year) |
| **Government-mandated** | All eligibility requirements met | Same, and available | Liability, or deferred inflow if only time is missing |
| **Voluntary** | All eligibility requirements met | Same, and available | Liability, or deferred inflow if only time is missing |

### Common Exam Scenarios {/* #common-exam-scenarios */}

| Scenario | Modified accrual treatment |
|---|---|
| Property taxes levied for the current year, collected 45 days after year-end | Revenue (within 60 days) |
| Property taxes levied for the current year, collected 90 days after year-end | Deferred inflow (unavailable revenue) |
| Property taxes collected in advance for next year's levy | Deferred inflow |
| Sales tax on December sales, received in January within the availability period | Revenue of the year of the sale |
| Grant with all requirements met, cash due in 30 days | Revenue |
| Grant cash received before the time requirement is met (all else met) | Deferred inflow |
| Advance on a cost-reimbursement grant before costs are incurred | Liability (unearned revenue) |
| Unconditional donation of cash | Revenue when received |

To solve any nonexchange problem, work in three steps: classify the transaction, apply that class's accrual rule (and check what is missing if cash came early), and then, for governmental funds, apply the availability test.

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-BAR-01196">

Bear City levies a 5% tax on hotel room rentals in the city. Hotels collect the tax from their guests and remit it to the city by the 20th of the following month. In its government-wide statements, how should Bear City classify the tax and when should it recognize the revenue, respectively?

- [o] Derived tax revenue; when the guests' hotel stays occur
  > The tax is imposed on an exchange between other parties, the hotel and its guest, so it is a derived tax revenue, recognized when that exchange occurs.
- Derived tax revenue; when the hotels remit the tax
  > This uses the date the cash arrives. On the accrual basis, derived tax revenue is recognized when the underlying exchange occurs, whenever the tax is remitted.
- Imposed nonexchange revenue; when the tax rate is adopted
  > This classifies the tax by who sets it. Every tax is imposed by a government; what makes this one a derived tax is that it falls on an exchange between other parties. No tax revenue arises when a rate is adopted.
- Imposed nonexchange revenue; in the period for which levied
  > This applies the property tax rule. A hotel tax falls on room rentals, exchanges between hotels and guests, not on people or property, so it is a derived tax revenue.

GASB 33 classifies a tax by what it is imposed on. A hotel occupancy tax, like a sales tax, is imposed on exchanges between other parties, so it is a derived tax revenue. On the accrual basis, derived tax revenue is recognized when the underlying exchange occurs (here, when guests stay in the hotels), net of estimated refunds. Tax on December stays that hotels remit in January is therefore revenue of the year of the stays. In the governmental funds it must also be available.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-01197">

Grizzly County receives money from the state under programs that state law requires it to carry out, and from private donors and the federal government under grants it applies for. GASB lists four kinds of eligibility requirements for government-mandated and voluntary nonexchange transactions. Which kind can apply to Grizzly's voluntary nonexchange transactions but never to its government-mandated ones?

- Time requirements
  > Time requirements apply to both kinds of transactions. A state that requires and funds a program may specify the fiscal year in which the money is to be used.
- [o] Contingencies
  > A contingency makes the provider's giving depend on an action the recipient takes first, such as raising matching gifts. It applies only to voluntary nonexchange transactions.
- Reimbursements
  > Reimbursement requirements apply to both kinds of transactions. A state may fund a program it requires by reimbursing the county's allowable costs.
- Required characteristics of recipients
  > Required characteristics apply to both kinds of transactions. A state may fund a mandated program only for counties of a certain size, for example.

Recipients of government-mandated and voluntary nonexchange transactions recognize revenue when all eligibility requirements are met. Required characteristics of recipients, time requirements, and reimbursements can apply to either kind of transaction. Contingencies, under which the provider gives the resources only after the recipient takes a specified action, apply only to voluntary nonexchange transactions.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-01198">

Bear City's fiscal year ends December 31. During Year 2, it received the following cash before it could recognize the related revenue:

| Receipt | Amount |
|---|--:|
| Advance on a federal cost-reimbursement grant; the city had incurred no allowable costs by year-end | \$200,000 |
| Property taxes paid in December, Year 2, toward the Year 3 levy; the city's enforceable legal claim for that levy arises on January 1, Year 3 | 150,000 |
| State aid that may be spent only in Year 3; all other eligibility requirements are met | 100,000 |
| Sales tax a retailer paid in December, Year 2, on its January, Year 3, sales | 30,000 |

What amount should Bear City report as deferred inflows of resources in its December 31, Year 2, government-wide statement of net position?

- [o] \$250,000
  > The property taxes received before the year for which they are levied (\$150,000) and the state aid received before its time requirement is met (\$100,000).
- \$280,000
  > This adds the sales tax paid before the sale. Derived taxes received before the underlying exchange occurs are a liability, not a deferred inflow.
- \$450,000
  > This adds the grant advance. The city has not met the grant's reimbursement requirement, an eligibility requirement other than time, so the advance is a liability (unearned revenue).
- \$480,000
  > This treats every early receipt as a deferred inflow. A deferred inflow arises only when time is all that is missing; the grant advance and the sales tax paid before the sale are liabilities.

What cash received early becomes depends on why the revenue cannot yet be recognized. Property taxes received before the period for which they are levied, and grant money received when only a time requirement is unmet, are deferred inflows of resources: \$150,000 + \$100,000 = \$250,000. An advance on a cost-reimbursement grant before allowable costs are incurred (\$200,000) and derived taxes received before the underlying sale (\$30,000) are liabilities.

```drawing
id: FIG-BAR-01230
# Two receipts are waiting only for the new year
text: Only time is missing: Property taxes, $150,000; Aid for Year 3, $100,000; Deferred inflows. Something else is missing: Allowable costs: $200,000; The taxed sales: $30,000; Liabilities.
buckets
- Only time is missing
  - Property taxes, $150,000
  - Aid for Year 3, $100,000
  - __Deferred inflows__
- Something else is missing
  - Allowable costs: $200,000
  - The taxed sales: $30,000
  - Liabilities
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-01199">

Grizzly County imposes a sales tax, has a December 31 year-end, and uses a 60-day availability period for sales taxes. For Year 2:

| Item | Amount |
|---|--:|
| Tax on Year 2 sales, remitted by retailers during Year 2 | \$3,000,000 |
| Tax on December, Year 2, sales, remitted January 20, Year 3 | 280,000 |
| Tax on December, Year 2, sales, remitted by a delinquent retailer in May, Year 3 | 50,000 |
| Refunds the county expects to pay to retailers that overremitted tax on Year 2 sales | 40,000 |

What amount should Grizzly report as sales tax revenue in its Year 2 general fund statement of revenues, expenditures, and changes in fund balance?

- \$2,960,000
  > This counts only the tax remitted during Year 2. The tax remitted on January 20 is on Year 2 sales and was received within the 60-day availability period, so it is Year 2 fund revenue.
- [o] \$3,240,000
  > Tax on Year 2 sales that is available (\$3,000,000 + \$280,000), net of the \$40,000 of expected refunds.
- \$3,280,000
  > This ignores the expected refunds. Derived tax revenue is recognized net of estimated refunds.
- \$3,290,000
  > This is the government-wide amount. In the general fund, the \$50,000 remitted in May falls outside the 60-day availability period, so it is a deferred inflow of resources (unavailable revenue) at year-end.

Sales tax is derived tax revenue, recognized when the underlying sales occur, net of estimated refunds. On the accrual basis, Year 2 revenue is \$3,000,000 + \$280,000 + \$50,000 - \$40,000 = \$3,290,000. The general fund also applies the availability test: the \$50,000 remitted in May is not available, so fund revenue is \$3,290,000 - \$50,000 = \$3,240,000.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-01200">

For Year 2, Kodiak County levied \$5,000,000 of property taxes, with 2% estimated to be uncollectible. It collected \$4,500,000 in Year 2 and expects \$200,000 within its 60-day availability period and \$200,000 later in Year 3. Its courts imposed \$400,000 of fines, with 20% estimated to be uncollectible. It collected \$250,000 in Year 2 and expects \$30,000 within the availability period and \$40,000 later. What total amount of property tax and fines revenue should Kodiak report in its general fund for Year 2?

- [o] \$4,980,000
  > Property taxes collected during Year 2 or within 60 days after it (\$4,700,000) plus fines collected in the same period (\$280,000).
- \$5,020,000
  > This applies the availability test to the property taxes but not to the fines. Fines are recognized when the claim is enforceable, but in the general fund they must also be available, so the \$40,000 expected later is a deferred inflow.
- \$5,180,000
  > This reports the property taxes at the net levy of \$4,900,000. In the general fund, the \$200,000 to be collected more than 60 days after year-end is not available, so it is a deferred inflow.
- \$5,220,000
  > This is the accrual-basis revenue reported in the government-wide statements. The general fund applies the availability test to both kinds of imposed revenue.

Property taxes and fines are both imposed nonexchange revenues, recognized net of estimated uncollectible amounts: \$4,900,000 of property taxes (the period for which levied) and \$320,000 of fines (when the courts imposed them). Government-wide revenue is \$5,220,000. In the general fund, each must also be available. Property taxes of \$4,500,000 + \$200,000 = \$4,700,000 and fines of \$250,000 + \$30,000 = \$280,000 are available, so fund revenue is \$4,980,000. The \$200,000 of taxes and \$40,000 of fines expected later are deferred inflows of resources (unavailable revenue).

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-01201">

Grizzly County met all other recognition criteria for each of the following during fiscal Year 2. Which of them should it report as revenue in its fiscal Year 2 general fund statement of revenues, expenditures, and changes in fund balance?

- Land a developer donated to the county for a new park
  > The land is not a current financial resource, so the general fund reports no revenue for it. The county reports the gift as revenue, at acquisition value, only in the government-wide statements.
- A state grant it forwards to school districts with no other role
  > A government that only transmits a grant, with no administrative or direct financial involvement, is a cash conduit. It reports the money in a custodial fund, not as revenue.
- An advance on a cost-reimbursement grant before costs are incurred
  > Until the county incurs allowable costs, the reimbursement requirement is not met, so the advance is a liability (unearned revenue), not revenue.
- [o] Health premiums the state pays to an insurer for its employees
  > Payments a third party makes for the county's employees are on-behalf payments, which the county reports as revenue and as equal expenditures if it is not legally responsible for them.

On-behalf payments for fringe benefits and salaries are revenue of the employer government, with equal expenditures if it is not legally responsible for them, so the premiums are general fund revenue. The donated land is revenue only in the government-wide statements, because it is not a current financial resource. A grant the county merely passes through as a cash conduit goes in a custodial fund, and an advance received before a reimbursement requirement is met is a liability.

</MultipleChoice>
