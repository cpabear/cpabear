---
uid: bar-proprietary-funds-financial-statements
description: "Enterprise and internal service funds: the three statements and the direct cash flow method. Free BAR chapter with practice questions."
---

# Proprietary Funds Financial Statements

<Picture name="water-company" />

Some government activities run like businesses. A water utility bills customers for what they use, a parking garage charges by the hour, and a central motor pool bills other departments for vehicles. Governments account for these activities in **proprietary funds**, which use the same **economic resources measurement focus** and **accrual basis** as a commercial enterprise. Proprietary fund statements therefore report capital assets, depreciation, and long-term debt directly, with no conversion needed. (FAR's [Governmental Accounting](../../far/specialized-reporting/governmental-accounting.md) chapter introduces the fund types and measurement focuses that this chapter builds on.)

The BAR blueprint expects you to recall the basic concepts of proprietary funds and to prepare all three of their statements from trial balance data: the statement of net position, the statement of revenues, expenses, and changes in fund net position, and the statement of cash flows. This chapter explains the two kinds of proprietary funds, then works through each statement using one utility. Pay close attention to the operating statement: **GASB 103** (testable since July 1, 2025) changed its format and the definitions of operating and nonoperating items.

---

## Enterprise Funds and Internal Service Funds {/* #enterprise-funds-and-internal-service-funds */}

The two proprietary fund types differ in who the customer is.

| | Enterprise funds | Internal service funds |
|---|---|---|
| **Customers** | The public (external users) | Other departments, funds, or governments, on a cost-reimbursement basis |
| **Examples** | Water and sewer utility, airport, transit system, golf course | Motor pool, IT services, central printing, self-insurance |
| **Columns in the fund statements** | Each major enterprise fund in its own column; nonmajor funds combined | All internal service funds combined in one column |
| **Government-wide reporting** | Business-type activities | Usually folded into governmental activities |

<Picture name="golf-course" />

An **enterprise fund** may be used for any activity that charges fees to external users, and it **must** be used when any one of these is true:

1. The activity is financed with debt secured **solely** by a pledge of the net revenues from its own fees and charges.
2. Laws or regulations require that the activity's costs, including capital costs such as depreciation or debt service, be recovered with fees and charges rather than taxes.
3. The government's pricing policies set fees and charges to recover the activity's costs, including capital costs.

:::tip[Exam Tip]

Watch the word "solely" in the first test. If revenue bonds are also backed by the government's full faith and credit, they are not payable solely from the activity's revenues, so that criterion is not met (although one of the other two may still be).

:::

An **internal service fund** is never required. Management chooses to use one when it wants to accumulate the cost of a shared service and bill it back to the departments that use it. Because most internal service funds serve governmental departments, their assets and liabilities are normally reported in the governmental activities column of the government-wide statements. If an internal service fund mainly serves enterprise funds, it goes to business-type activities instead. The adjustments this requires are covered in [Deriving Government-Wide Financial Statements](../governmental-transactions-and-items/deriving-government-wide-financial-statements.md).

Enterprise funds are subject to the **major fund** test. A fund is major if its assets plus deferred outflows, liabilities plus deferred inflows, revenues, or expenses are at least 10 percent of the enterprise fund total for that element **and** at least 5 percent of the combined governmental and enterprise fund total for the same element. A government may also present any fund it considers particularly important as major. Internal service funds are never major funds.

```drawing
id: FIG-BAR-00183
# The customer decides the kind of fund
text: The two kinds of proprietary fund. An enterprise fund, such as a transit system, charges the public. An internal service fund, such as central printing, charges the government's own departments.
cards h=260
- ![buses] Enterprise fund ;; Charges the public
- ![big-copier] Internal service fund ;; Charges other departments
```

<MultipleChoice id="MCQ-BAR-00889">

Bear City is deciding how to account for four activities. Which of the following must Bear City report in an enterprise fund?

- [o] A parking garage financed by bonds payable solely from its parking fees
  > Debt secured solely by a pledge of the net revenues from the activity's own fees is one of the three conditions that make an enterprise fund mandatory.
- A motor pool that bills city departments for the vehicles they use
  > A motor pool that serves the government's own departments on a cost-reimbursement basis fits an internal service fund, which is never required.
- A golf course whose fees are set to cover only half of its costs
  > A golf course charges external users, so it may use an enterprise fund, but fees set to recover only half its costs do not meet the pricing-policy condition, and nothing else here calls for one.
- A pool financed by general obligation bonds, with fees covering only operating costs
  > General obligation bonds are backed by the city's full faith and credit, not solely by the pool's fees, and fees that recover only operating costs do not meet the pricing condition, which includes capital costs.

An enterprise fund may be used for any activity that charges fees to external users, and it must be used when (1) the activity's debt is secured solely by its net revenues from fees and charges, (2) laws or regulations require its costs, including capital costs, to be recovered through fees, or (3) its pricing policies set fees to recover its costs, including capital costs. Only the parking garage meets one of these conditions. The motor pool, which serves the city's own departments, would be accounted for in an internal service fund if the city chose to use one.

```drawing
id: FIG-BAR-00959
# Fees allow an enterprise fund, and three things require it
text: Questions in order. Does it charge people outside the city? If no: Motor pool: internal service fund. Is its debt payable solely from its fees? If yes: Required: the parking garage. Does a law make fees recover all its costs? If yes: Required. Are fees set to recover all its costs? If yes: Required. At the end: Allowed, not required.
fork
- Does it charge people outside the city? | No > Motor pool: internal service fund
- Is its debt payable solely from its fees? | Yes > Required: the parking garage
- Does a law make fees recover all its costs? | Yes > Required
- Are fees set to recover all its costs? | Yes > Required
- (end) Allowed, not required
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00890">

Bear City's parking fund is an enterprise fund. For Year 2, the parking fund and Bear City's fund totals are:

| Element | Parking fund | All enterprise funds | All governmental and enterprise funds |
|---|---:|---:|---:|
| Revenues | \$1,300,000 | \$10,000,000 | \$60,000,000 |
| Expenses or expenditures | 1,100,000 | 9,000,000 | 57,000,000 |
| Assets and deferred outflows | 6,000,000 | 50,000,000 | 110,000,000 |
| Liabilities and deferred inflows | 900,000 | 20,000,000 | 45,000,000 |

Management has not chosen to report the parking fund as major for other reasons. How should Bear City report the parking fund in its proprietary fund statements?

- As major, because its revenues exceed 10% of enterprise fund revenues
  > Revenues of 13% pass the 10% test, but the same element must also be at least 5% of the combined governmental and enterprise total, and parking revenues are only about 2.2% of it.
- [o] As major, because its assets pass both the 10% and the 5% tests
  > Assets and deferred outflows are 12% of the enterprise fund total and about 5.5% of the combined total, so the same element passes both tests.
- As nonmajor, because its revenues are under 5% of the combined total
  > Failing the tests on one element does not settle the question. The fund is major if any one element passes both tests, and its assets do.
- As nonmajor, because enterprise funds share one combined column
  > Each major enterprise fund gets its own column, and only nonmajor enterprise funds are combined. It is internal service funds that are always combined in one column.

An enterprise fund is major if one element (assets and deferred outflows, liabilities and deferred inflows, revenues, or expenses) is at least 10% of the total for all enterprise funds and at least 5% of the total for all governmental and enterprise funds combined. The parking fund's revenues (13% and 2.2%) and expenses (12.2% and 1.9%) pass only the first test, and its liabilities (4.5% and 2.0%) pass neither. Its assets and deferred outflows are 12% and 5.5%, so it is a major fund and gets its own column.

```drawing
id: FIG-BAR-00960
# Only the assets pass both tests
text: A table. Revenues, Of enterprise funds: 13.0%; With governmental funds: 2.2%. Expenses, Of enterprise funds: 12.2%; With governmental funds: 1.9%. Assets, Of enterprise funds: 12.0%; With governmental funds: 5.5%. Liabilities, Of enterprise funds: 4.5%; With governmental funds: 2.0%. Needed, in one row, Of enterprise funds: 10%; With governmental funds: 5%.
table Parking fund's share | Of enterprise funds | With governmental funds
- Revenues | 13.0% | 2.2%
- Expenses | 12.2% | 1.9%
- Assets | __12.0%__ | __5.5%__
- Liabilities | 4.5% | 2.0%
- (total) Needed, in one row | 10% | 5%
[phone]
table Share of | Enterprise | All
- Revenues | 13.0% | 2.2%
- Expenses | 12.2% | 1.9%
- Assets | __12.0%__ | __5.5%__
- Liabilities | 4.5% | 2.0%
- (total) Needed | 10% | 5%
```

</MultipleChoice>

### Segment Information {/* #segment-information */}

<Picture name="two-cash-boxes" />

One enterprise fund often holds more than one activity. A city might account for its water and sewer systems in a single utility fund while each system has its own revenue bonds, backed only by its own fees. Each system's bondholders care about the results of the system that pays them, which the fund's column blends with the other system's. GASB answers with **segment information** in the notes.

A **segment** is an identifiable activity, or group of activities, reported as or within an enterprise fund that meets two conditions:

1. It has one or more revenue bonds or other debt instruments outstanding, with a revenue stream pledged in support of that debt.
2. An external party, such as the bond indenture, requires its revenues, expenses, gains and losses, assets, and liabilities to be accounted for separately.

For each segment, the notes describe the goods or services it provides and present condensed versions of its three statements: a condensed statement of net position, a condensed statement of revenues, expenses, and changes in net position, and a condensed statement of cash flows. No segment disclosure is needed when a fund is itself the segment and is reported as a major fund, because its own column in the fund statements already shows the same information.

Suppose Bear City's utility fund, a major fund, accounts for both water and sewer service. Water revenue bonds are payable from water fees, and their indenture requires separate accounts for the water system. The water system is a segment, and because it shares a fund with sewer service, the notes present its condensed statements. Management's own decision to track an activity separately does not create a segment; the requirement must come from outside the government.

<MultipleChoice id="MCQ-BAR-00891">

Bear City reports the following activities in its enterprise funds:

| Activity | How it is reported | Debt outstanding | Separate accounts required by |
|---|---|---|---|
| Airport | Its own enterprise fund, reported as a major fund | Revenue bonds payable from airport fees | The bond indenture |
| Sewer system | Within the utility fund, with the water system | Revenue bonds payable from sewer fees | The bond indenture |
| Golf course | Within the recreation fund, with the city pools | Revenue bonds payable from golf fees | No one; management's choice |
| Parking garages | Within the transit fund, with the bus system | General obligation bonds | State law |

Which activity requires segment information in the notes to Bear City's financial statements?

- The airport
  > The airport meets both conditions, but it is a fund of its own and is reported as a major fund, so its column in the fund statements already gives the information and no segment disclosure is required.
- [o] The sewer system
  > The sewer system has revenue bonds payable from its own fees, and the indenture, an external party, requires separate accounts. Because it shares a fund with the water system, its results appear only in the segment note.
- The golf course
  > The golf course has revenue-backed debt, but the requirement to account for it separately must be imposed by an external party. Management's own choice does not make an activity a segment.
- The parking garages
  > General obligation bonds are backed by the city's full faith and credit, not by a revenue stream pledged from the garages, so the debt condition is not met.

A segment is an identifiable activity reported as or within an enterprise fund that has revenue-backed debt outstanding and whose revenues, expenses, gains and losses, assets, and liabilities an external party requires to be accounted for separately. The airport and the sewer system both meet those conditions, but the airport is a major fund that is itself the segment, so it needs no separate disclosure. The notes present a condensed statement of net position, a condensed statement of revenues, expenses, and changes in net position, and a condensed statement of cash flows for the sewer system.

```drawing
id: FIG-BAR-00961
# Three questions leave one segment to disclose
text: Questions in order. Do its own fees back its debt? If no: Parking garages. Does an outsider require separate accounts? If no: Golf course. Is it a major fund by itself? If yes: Airport: its column shows it all. At the end: Sewer system.
fork
- Do its own fees back its debt? | No > Parking garages
- Does an outsider require separate accounts? | No > Golf course
- Is it a major fund by itself? | Yes > Airport: its column shows it all
- (end) Sewer system
```

</MultipleChoice>

### Internal Service Funds for Self-Insurance {/* #internal-service-funds-for-self-insurance */}

<Picture name="premium-pool-departments" />

Many governments insure themselves against workers' compensation, liability, and property losses, and some account for the program in an internal service fund that charges each department a premium. GASB 10 limits what those charges may be. The total charged to other funds must be based on an actuarial method or on historical cost information, adjusted over a reasonable period so that the fund's revenues and expenses are about equal. It may also include a reasonable provision for expected future catastrophe losses.

Charges within that limit are interfund services: operating revenue of the internal service fund and expenditures or expenses of the funds that pay them. Anything charged **above** the limit is not a price for insurance. The internal service fund and the paying funds both report the excess as a **transfer**, and under GASB 103 a transfer into the internal service fund is a noncapital subsidy, reported below operating income. A shortfall works the other way. A deficit in the fund need not be recovered in a single year, but if the charges do not recover the full cost of claims over a reasonable period, the deficit is charged back to the other funds as expenditures or expenses.

Suppose Bear City's risk management fund bills departments \$3,000,000 for Year 2, while the actuarially determined amount plus a reasonable provision for catastrophe losses is \$2,800,000. The fund reports \$2,800,000 of operating revenue and a \$200,000 transfer in among its noncapital subsidies, and the departments' funds report \$200,000 of transfers out.

<MultipleChoice id="MCQ-BAR-00892">

Grizzly County accounts for its workers' compensation self-insurance in an internal service fund. For Year 2, the fund charged other county funds \$1,500,000. An actuarial calculation sets the cost of the program at \$1,250,000, and the county adds a reasonable provision for expected future catastrophe losses of \$100,000. Claims expense for Year 2 was \$1,180,000. What amount should the internal service fund report as operating revenues from its charges to other funds?

- \$1,180,000
  > This limits revenue to the year's claims expense. The charge may be based on an actuarial method and may include a reasonable provision for catastrophe losses, so it is not capped at the claims actually incurred.
- \$1,250,000
  > This leaves out the \$100,000 provision for future catastrophe losses, which GASB 10 allows the charge to include.
- [o] \$1,350,000
  > The actuarially determined amount (\$1,250,000) plus the reasonable provision for catastrophe losses (\$100,000). The rest of the billing is a transfer.
- \$1,500,000
  > This reports the whole billing as revenue. The \$150,000 charged above the actuarial amount and catastrophe provision is reported as a transfer by the internal service fund and by the funds that paid it.

An internal service fund used for risk financing may charge other funds an amount based on an actuarial method or historical cost information, plus a reasonable provision for expected future catastrophe losses: \$1,250,000 + \$100,000 = \$1,350,000, reported as operating revenue. The \$150,000 charged above that amount is a transfer, which the internal service fund reports as a noncapital subsidy under GASB 103 and the paying funds report as transfers out. The \$1,180,000 of claims is an operating expense and does not limit the charge.

```drawing
id: FIG-BAR-00962
# What goes above the cost is a transfer, not a charge
text: A bar. Charged to other funds: $1,500,000: $1,350,000 (operating revenue) and $150,000 (a transfer). $1,250,000 + $100,000 for catastrophes = $1,350,000.
stack max=1500000 Charged to other funds: $1,500,000
- gray 1350000 $1,350,000 ;; Operating revenue
- green 150000 $150,000 ;; A transfer
small $1,250,000 + $100,000 for catastrophes = $1,350,000
```

</MultipleChoice>

---

## Measurement Focus and the Three Statements {/* #measurement-focus-and-the-three-statements */}

<Picture name="pump-wears-out" />

Because proprietary funds use the economic resources focus and accrual basis, they record **expenses**, not expenditures. A proprietary fund records depreciation, capitalizes the equipment it buys, and reports the bonds it issues as liabilities. If you see "expenditures" on a proprietary fund statement, something is wrong.

Proprietary funds present three statements:

1. **Statement of net position**: assets, deferred outflows of resources, liabilities, deferred inflows of resources, and net position at year-end.
2. **Statement of revenues, expenses, and changes in fund net position**: operating results, subsidies, and other nonoperating items for the year.
3. **Statement of cash flows**: cash flows in four categories, using the direct method.

The rest of this chapter prepares all three for the **Bear City Water Utility Fund**.

### Landfill Closure and Postclosure Care Costs {/* #landfill-closure-and-postclosure-care-costs */}

A municipal landfill run as an enterprise fund shows accrual accounting at work. Federal and state rules require the owner to cap the landfill when it is full and then monitor and maintain the site for years afterward, often 30. Those closure and postclosure care costs are paid long after the tipping fees that should cover them are collected, so GASB 18 has the fund recognize them while the landfill is being used, not when they are paid.

<Picture name="landfill-closure" />

Each year the fund estimates the **total current cost** of closure and postclosure care: what it would cost to buy all of the equipment, facilities, and services involved at today's prices. The estimate is not discounted, and it is updated each year for inflation and for changes in plans, technology, or regulations. The fund then recognizes an expense and a liability based on the share of the landfill's total capacity used so far:

$$
\text{Expense for the Year} = \frac{\text{Estimated Total Current Cost} \times \text{Cumulative Capacity Used}}{\text{Total Estimated Capacity}} - \text{Amount Previously Recognized}
$$

Because the formula recomputes the cumulative amount each year, a change in the estimate is absorbed in the year it is made.

Bear City's landfill opened in Year 1 with capacity for 2,000,000 tons. At the end of Year 1, 300,000 tons had been used and the estimated total current cost was \$10,000,000, so the fund recognized \$1,500,000 (15%). In Year 2, another 500,000 tons are used and the estimate rises to \$11,000,000. Cumulative use is 800,000 tons, or 40%, so the liability becomes \$4,400,000 and Year 2 expense is \$4,400,000 - \$1,500,000 = \$2,900,000.

```journal
Dec 31
Dr. Landfill Closure and Postclosure Care Expense[x] 2,900,000
Cr. Landfill Closure and Postclosure Care Liability[l] 2,900,000
```

A landfill reported in a governmental fund works differently: the fund reports only the part of the cost it will pay with current financial resources, and the full liability appears only in the government-wide statements.

<MultipleChoice id="MCQ-BAR-00893">

Grizzly County's landfill, an enterprise fund, has an estimated capacity of 5,000,000 cubic yards. By the end of Year 1, 1,000,000 had been used, the estimated total current cost of closure and postclosure care was \$20,000,000, and the liability was \$4,000,000. In Year 2, another 750,000 were used, and the estimate was revised to \$22,000,000, with a present value of \$14,000,000. What amount should the fund report as closure and postclosure care expense for Year 2?

- \$900,000
  > This applies the capacity used to the present value of the costs. GASB 18 measures the liability at estimated total current cost, which is not discounted.
- \$3,300,000
  > This applies only Year 2's 15% of capacity to the revised estimate. The formula recomputes the cumulative amount, so the increase in the estimate is also applied to the capacity used in Year 1.
- [o] \$3,700,000
  > Cumulative capacity used is 35%, so the liability should be \$7,700,000 (35% of \$22,000,000). The fund has already recognized \$4,000,000, leaving \$3,700,000 for Year 2.
- \$7,700,000
  > This is the total liability at the end of Year 2. The expense for the year is that amount less the \$4,000,000 recognized in Year 1.

Under GASB 18, an enterprise fund recognizes closure and postclosure care costs as the landfill is used. Cumulative use at the end of Year 2 is 1,000,000 + 750,000 = 1,750,000 cubic yards, or 35% of capacity. The liability is 35% of the revised \$22,000,000 estimated total current cost, or \$7,700,000. Year 2 expense is \$7,700,000 - \$4,000,000 = \$3,700,000. Measuring at current cost, the fund does not use the \$14,000,000 present value.

```drawing
id: FIG-BAR-00963
# The liability catches up with how full the landfill is
text: Bars to compare. End of Year 1: 20% of $20,000,000: $4,000,000 (liability) and Still to come. End of Year 2: 35% of $22,000,000: $4,000,000, $3,700,000 (expense) and Still to come.
stack max=22000000 End of Year 1: 20% of $20,000,000
- gray 4000000 $4,000,000 ;; Liability
- (hatch) 16000000 Still to come
stack max=22000000 End of Year 2: 35% of $22,000,000
- gray 4000000 $4,000,000
- green 3700000 $3,700,000 ;; Expense
- (hatch) 14300000 Still to come
```

</MultipleChoice>

---

## Statement of Net Position {/* #statement-of-net-position */}

<Picture name="sorting" />

The statement of net position must use a **classified** format, separating current from noncurrent assets and liabilities. (The government-wide statement of net position may instead list them in order of liquidity, but proprietary funds do not have that choice.) Net position is the residual:

$$
\text{Net Position} = \text{Assets} + \text{Deferred Outflows} - \text{Liabilities} - \text{Deferred Inflows}
$$

It is split into the same three components used government-wide: **net investment in capital assets**, **restricted**, and **unrestricted**. Those calculations, including the treatment of unspent bond proceeds, are explained in [Net Position and Components](../governmental-transactions-and-items/net-position-and-components.md). Designations by the governing board are not restrictions, so they stay in unrestricted.

```statement
Bear City Water Utility Fund
Statement of Net Position
December 31, 20X5

| Amount
Assets:
  Current assets:
    Cash and cash equivalents | $2,450,000
    Accounts receivable (net) | 1,380,000
    Inventories | 210,000
---
      Total current assets | 4,040,000
  Noncurrent assets:
    Capital assets (net of accumulated depreciation) | 18,600,000
---
    Total assets | 22,640,000

Deferred outflows of resources | 320,000

Liabilities:
  Current liabilities:
    Accounts payable | 680,000
    Accrued salaries | 140,000
    Current portion of revenue bonds | 500,000
---
      Total current liabilities | 1,320,000
  Noncurrent liabilities:
    Revenue bonds payable | 7,500,000
---
    Total liabilities | 8,820,000

Deferred inflows of resources | 180,000

Net position:
  Net investment in capital assets | 10,600,000
  Restricted for debt service | 850,000
  Unrestricted | 2,510,000
---
    Total net position | $13,960,000
===
```

Net investment in capital assets is the \$18,600,000 of net capital assets less the \$8,000,000 of revenue bonds (\$500,000 current plus \$7,500,000 noncurrent) that financed them.

<MultipleChoice id="MCQ-BAR-00894">

At December 31, Year 2, Grizzly County's airport fund, an enterprise fund, reports the following liabilities:

| Liability | Amount |
|---|--:|
| Accounts payable | \$520,000 |
| Accrued salaries | 80,000 |
| Interest accrued on revenue bonds, payable February 1, Year 3 | 150,000 |
| Revenue bonds payable, including \$600,000 due June 30, Year 3 | 9,000,000 |
| Net pension liability | 1,400,000 |

What amount should the airport fund report as total current liabilities in its statement of net position?

- \$750,000
  > This leaves out the \$600,000 of revenue bonds due within one year. A classified statement reports the current portion of long-term debt as a current liability.
- \$1,200,000
  > This leaves out the accrued interest, as a governmental fund would. A proprietary fund uses the accrual basis, so interest owed at year-end is a liability, and it is payable within a year.
- [o] \$1,350,000
  > Accounts payable \$520,000 + accrued salaries \$80,000 + accrued interest \$150,000 + the current portion of the revenue bonds \$600,000.
- \$2,750,000
  > This adds the net pension liability. It is a long-term liability with no portion due within one year, so it is noncurrent.

A proprietary fund's statement of net position must be classified, separating current from noncurrent assets and liabilities. Current liabilities are those due within one year: accounts payable, accrued salaries, accrued interest, and the \$600,000 of revenue bonds due June 30, Year 3. \$520,000 + \$80,000 + \$150,000 + \$600,000 = \$1,350,000. The other \$8,400,000 of revenue bonds and the \$1,400,000 net pension liability are noncurrent.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00895">

At December 31, Year 2, Grizzly County's airport fund, an enterprise fund, reports total net position of \$20,000,000. Other information:

| Item | Amount |
|---|--:|
| Capital assets, net of accumulated depreciation | \$30,000,000 |
| Revenue bonds issued to build the terminal, with all proceeds spent; \$1,000,000 is due within one year | 14,000,000 |
| Cash that the bond indenture requires the fund to hold as a debt service reserve | 1,200,000 |
| Cash the county board has designated for a future terminal expansion | 800,000 |

No liabilities are payable from the debt service reserve. What amount should the airport fund report as unrestricted net position?

- \$1,800,000
  > This subtracts only the \$13,000,000 of noncurrent revenue bonds in computing net investment in capital assets. The current portion also financed the terminal, so all \$14,000,000 is subtracted.
- \$2,000,000
  > This treats the board's designation as restricted. Designations by the governing board are not restrictions, so that cash stays in unrestricted net position.
- [o] \$2,800,000
  > Total net position of \$20,000,000 less net investment in capital assets of \$16,000,000 and restricted net position of \$1,200,000.
- \$4,000,000
  > This leaves the debt service reserve in unrestricted. A reserve required by the bond indenture is a constraint imposed by creditors, so it is restricted.

Net investment in capital assets is the \$30,000,000 of net capital assets less all \$14,000,000 of the revenue bonds that financed them, current and noncurrent: \$16,000,000. The debt service reserve is restricted by the bond indenture: \$1,200,000. The board's designation does not restrict anything, so unrestricted net position is the residual: \$20,000,000 - \$16,000,000 - \$1,200,000 = \$2,800,000.

```drawing
id: FIG-BAR-00964
# What the board set aside stays unrestricted
text: Bars to compare. Capital assets: $30,000,000: $14,000,000 (owed on the bonds) and $16,000,000 (net investment). Net position: $20,000,000: $16,000,000 (net investment) and $2,800,000 (unrestricted). The thin part is the $1,200,000 reserve. The board's $800,000 is in the last part.
stack max=30000000 Capital assets: $30,000,000
- gray 14000000 $14,000,000 ;; Owed on the bonds
- dark 16000000 $16,000,000 ;; Net investment
stack max=30000000 Net position: $20,000,000
- dark 16000000 $16,000,000 ;; Net investment
- gray 1200000
- green 2800000 $2,800,000 ;; Unrestricted
small The thin part is the $1,200,000 reserve. The board's $800,000 is in the last part.
```

</MultipleChoice>

### Deferred Amounts From Debt Refundings {/* #deferred-amounts-from-debt-refundings */}

<Picture name="bond-swap" />

When interest rates fall, a utility often **refunds** its revenue bonds: it issues new bonds at the lower rate and uses the proceeds to retire the old ones, either by calling them or by placing the money with an escrow agent that will pay them off, which defeases them. Either way, the old bonds come off the statement of net position. The price paid to retire them (the **reacquisition price**) rarely equals their **net carrying amount**, the face amount adjusted for any unamortized premium or discount.

A business would report that difference at once as a gain or loss on extinguishment. A proprietary fund does not. Because a refunding only replaces one borrowing with another, GASB reports the difference as a **deferred outflow of resources** when the reacquisition price is higher, or a **deferred inflow of resources** when it is lower, and recognizes it as a component of **interest expense** over the **shorter** of the remaining life of the old debt or the life of the new debt. Refundings reported in the government-wide statements follow the same rule.

On January 1, Year 2, Bear City's water utility uses \$6,300,000 from new revenue bonds to defease old revenue bonds with a net carrying amount of \$6,000,000. The old bonds had 12 years left to maturity, and the new bonds mature in 15 years.

```journal
Jan 1
Dr. Revenue Bonds Payable[l] 6,000,000
Dr. Deferred Outflow (Loss on Refunding)[do] 300,000
Cr. Cash[a] 6,300,000
```

The \$300,000 is amortized over 12 years, \$25,000 a year. At December 31, Year 2, the fund reports a deferred outflow of \$275,000, and its Year 2 interest expense includes the \$25,000. Because the refunded bonds financed capital assets, the deferred outflow is also part of net investment in capital assets.

<MultipleChoice id="MCQ-BAR-00896">

On January 1, Year 2, Grizzly County's airport fund, an enterprise fund, placed \$3,880,000 of proceeds from new 10-year revenue bonds in escrow to defease old revenue bonds. The old bonds had a net carrying amount of \$4,000,000 and 8 years left to maturity. How should the airport fund report the \$120,000 difference?

- A gain in the operating statement for the year of the refunding
  > This is how a business reports a gain on extinguishment. GASB treats a refunding as replacing one borrowing with another, so the difference is deferred and recognized as part of interest expense.
- A deferred outflow, added to interest expense over the years
  > A deferred outflow arises when the reacquisition price exceeds the net carrying amount. Here the county paid \$120,000 less than the carrying amount of the old bonds.
- An adjustment to the carrying amount of the new revenue bonds
  > Before GASB 65, the deferred amount was reported as an addition to or a deduction from the new debt. It is now reported separately, as a deferred inflow or outflow of resources.
- [o] A deferred inflow, reducing interest expense over the years
  > The reacquisition price is \$120,000 below the old bonds' net carrying amount, so the difference is a deferred inflow of resources, recognized as a reduction of interest expense.

When a refunding defeases debt, a proprietary fund reports the difference between the reacquisition price and the net carrying amount of the old debt as a deferred outflow of resources (price higher) or a deferred inflow of resources (price lower). It recognizes the amount in interest expense over the shorter of the remaining life of the old debt or the life of the new debt. Grizzly paid \$3,880,000 to retire debt carried at \$4,000,000, so it reports a \$120,000 deferred inflow and reduces interest expense by \$15,000 a year over the old bonds' remaining 8 years.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00897">

On January 1, Year 2, Bear City's sewer fund, an enterprise fund, placed \$9,800,000 of proceeds from new 20-year revenue bonds in escrow to defease old revenue bonds. The old bonds had a face amount of \$9,000,000, an unamortized premium of \$200,000, and 10 years left to maturity. The fund amortizes deferred amounts straight-line. What deferred outflow of resources should the fund report in its December 31, Year 2, statement of net position?

- \$0
  > This recognizes the difference at once as a loss on extinguishment, as a business would. A proprietary fund defers it and recognizes it in interest expense over time.
- [o] \$540,000
  > The difference is \$9,800,000 - \$9,200,000 = \$600,000, amortized over the old bonds' 10 remaining years at \$60,000 a year, leaving \$540,000.
- \$570,000
  > This amortizes the difference over the 20-year life of the new bonds. The period is the shorter of the old bonds' remaining life and the new bonds' life, here 10 years.
- \$720,000
  > This compares the reacquisition price with the face amount and ignores the \$200,000 unamortized premium. The difference is measured from the net carrying amount, \$9,200,000.

The net carrying amount of the old bonds is the face amount plus the unamortized premium: \$9,000,000 + \$200,000 = \$9,200,000. The reacquisition price exceeds it by \$9,800,000 - \$9,200,000 = \$600,000, which is a deferred outflow of resources. It is recognized in interest expense over the shorter of the old bonds' remaining life (10 years) or the new bonds' life (20 years): \$600,000 ÷ 10 = \$60,000 a year. At December 31, Year 2, the deferred outflow is \$600,000 - \$60,000 = \$540,000.

```drawing
id: FIG-BAR-00965
# What the escrow cost beyond the old bonds' carrying amount
text: A running total: Face amount, $9,000,000; premium, plus $200,000; carrying amount, $9,200,000; deferred outflow, plus $600,000; paid into escrow, $9,800,000. Year 2 takes off a tenth of the $600,000 and leaves $540,000.
bridge h=380 min=8500000 $
- (start) Face // amount | 9000000
- Premium | +200000
- (total) Carrying // amount | 9200000
- Deferred // outflow | +600000
- (total) Paid into // escrow | 9800000
small The columns start at $8,500,000. Year 2 takes off a tenth of the $600,000 and leaves $540,000.
[phone]
table | Amount
- Face amount | $9,000,000
- Premium | 200,000
- (total) Carrying amount | $9,200,000
- Deferred outflow | 600,000
- (total) Paid into escrow | $9,800,000
small Year 2 takes off a tenth of the $600,000 and leaves $540,000.
```

</MultipleChoice>

---

## Statement of Revenues, Expenses, and Changes in Fund Net Position {/* #statement-of-revenues-expenses-and-changes-in-fund-net-position */}

This statement separates the fund's day-to-day business from everything else. Before GASB 103, each government wrote its own policy for what counted as "operating," so similar utilities classified items differently. GASB 103 replaced those policies with a definition.

### Operating and Nonoperating Items Under GASB 103 {/* #operating-and-nonoperating-items-under-gasb-103 */}

<Picture name="checklist" />

GASB 103 defines **nonoperating** revenues and expenses as a closed list of five categories:

1. **Subsidies** received and provided
2. **Contributions to permanent and term endowments**
3. Revenues and expenses related to **financing** (for example, interest expense)
4. Resources from the **disposal of capital assets and inventory** (gains and losses on sale)
5. **Investment income and expenses**

**Operating** revenues and expenses are everything else. Charges for services, salaries, supplies, utilities, repairs, and depreciation are all operating.

There is one exception. An item that would normally be nonoperating is operating if it is part of the fund's **principal ongoing operations**. Interest earned by a fund that makes home loans to first-time buyers is operating revenue for that fund, because lending is its business.

**Subsidies** get special attention. A subsidy is (a) resources received from another party or fund that does not get goods or services in return, and that keep the fund's fees lower than they would otherwise be; (b) resources the fund provides to another party or fund that does not provide goods or services in return, and that the fund recovers through its pricing; or (c) **all other transfers**. Subsidies for operations are reported as **noncapital subsidies**, followed by a new required subtotal: **operating income (loss) and noncapital subsidies**. Capital contributions (such as capital grants and developer contributions) and transfers restricted for capital assets are reported with the other nonoperating revenues and expenses.

<MultipleChoice id="MCQ-BAR-00898">

Bear City's housing loan fund, an enterprise fund, makes low-interest home loans to first-time buyers. For Year 2, it reports:

| Item | Amount |
|---|--:|
| Interest earned on home loans | \$900,000 |
| Loan servicing fees | 100,000 |
| Investment income on idle cash invested in Treasury securities | 60,000 |
| Salaries and administrative expenses | 400,000 |
| Depreciation of office equipment | 50,000 |
| Gain on the sale of a vehicle | 20,000 |

Under current GASB standards, what amount should the fund report as operating income (loss) for Year 2?

- (\$350,000)
  > This treats the loan interest as nonoperating investment income. Lending is the fund's principal ongoing operation, so interest on its loans is operating revenue.
- [o] \$550,000
  > Loan interest \$900,000 + servicing fees \$100,000 - salaries and administration \$400,000 - depreciation \$50,000.
- \$570,000
  > This includes the gain on the vehicle. Resources from the disposal of capital assets are one of GASB 103's nonoperating categories.
- \$610,000
  > This includes the investment income on idle cash. Investing idle cash is not the fund's lending business, so that income stays nonoperating.

GASB 103 lists the nonoperating categories (subsidies, contributions to endowments, financing items, disposals of capital assets and inventory, and investment income and expenses), and everything else is operating. An item in a nonoperating category is operating when it comes from the fund's principal ongoing operations. Interest on home loans is the housing loan fund's business, so it is operating revenue, while interest on idle cash in Treasury securities is ordinary investment income and stays nonoperating, as does the gain on the vehicle. Operating income is \$900,000 + \$100,000 - \$400,000 - \$50,000 = \$550,000.

```drawing
id: FIG-BAR-00966
# Only the interest on the fund's own loans is operating
text: Operating: $550,000: Interest on home loans: $900,000; Servicing fees: $100,000; Salaries: -$400,000; Depreciation: -$50,000. Nonoperating: $80,000: Interest on Treasuries: $60,000; Gain on the vehicle: $20,000.
buckets
- Operating: $550,000
  - __Interest on home loans: $900,000__
  - Servicing fees: $100,000
  - Salaries: -$400,000
  - Depreciation: -$50,000
- Nonoperating: $80,000
  - __Interest on Treasuries: $60,000__
  - Gain on the vehicle: $20,000
```

</MultipleChoice>

### The Required Format {/* #the-required-format */}

GASB 103 prescribes this order:

| Caption |
|---|
| Operating revenues (detailed), then total operating revenues |
| Operating expenses (detailed), then total operating expenses |
| **Operating income (loss)** |
| Noncapital subsidies (detailed), then total noncapital subsidies |
| **Operating income (loss) and noncapital subsidies** |
| Other nonoperating revenues and expenses (detailed), then their total |
| **Income (loss) before unusual or infrequent items** |
| Unusual or infrequent items (detailed) |
| **Increase (decrease) in fund net position** |
| Fund net position, beginning and end of year |

**Unusual or infrequent items** replaced the old special and extraordinary items. They are transactions or events that are unusual in nature **or** infrequent in occurrence, such as flood damage, and each one is shown separately as the last flow before the change in net position. The notes say which program or function it relates to and whether management controlled it.

The subtotal for noncapital subsidies shows whether a fund can keep running on its fees and its regular support. Polar City's bus system, for example, never covers its costs with fares. It has an operating loss of \$3,000,000, and the General Fund transfers \$3,200,000 to it every year. Operating income alone suggests a fund in trouble, but operating income (loss) and noncapital subsidies is a positive \$200,000. If the same \$3,200,000 had to be spent on new buses, it would be reported below the subtotal, which would stay at a \$3,000,000 loss.

```drawing
id: FIG-BAR-01522
# The yearly transfer covers the loss on the buses
text: A bus system's year. Its operating loss is $3,000,000, and the transfer from the General Fund is $3,200,000, which is $200,000 more than the loss.
stack max=3200000 Operating loss: $3,000,000
- gray 3000000 $3,000,000 ;; Costs that fares do not cover
stack max=3200000 Transfer from the General Fund: $3,200,000
- gray 3000000 $3,000,000 ;; Covers the loss
- green 200000 $200,000 ;; Left
```

:::warning[Superseded Format]

Older materials show "income before contributions, transfers, and special and extraordinary items," with capital contributions and transfers listed below nonoperating items. That is the superseded GASB 34 format. For 2027, transfers are noncapital subsidies (or, if restricted for capital, other nonoperating items), capital contributions are other nonoperating revenues, and special and extraordinary items no longer exist.

:::

<MultipleChoice id="MCQ-BAR-00899">

Bear City's transit fund, an enterprise fund, reports the following for Year 2:

| Item | Amount |
|---|---:|
| Operating revenues | \$5,000,000 |
| Operating expenses, including depreciation | 5,600,000 |
| State operating grant that keeps fares lower than they would otherwise be | 900,000 |
| Interest expense on revenue bonds | 200,000 |
| Federal capital grant for new buses | 700,000 |
| Uninsured flood damage to the bus garage, the first flood in the city's history | 400,000 |

Under current GASB standards, what amount should the transit fund report as income (loss) before unusual or infrequent items?

- \$100,000
  > This leaves out the capital grant, as the superseded GASB 34 format did by reporting capital contributions after this point. Under GASB 103, capital contributions are other nonoperating revenues.
- \$300,000
  > This stops at operating income (loss) and noncapital subsidies. The other nonoperating items, the interest expense and the capital grant, come before income before unusual or infrequent items.
- \$400,000
  > This also subtracts the flood damage, which gives the increase in fund net position. The flood is an unusual or infrequent item, reported after this subtotal.
- [o] \$800,000
  > An operating loss of \$600,000, plus the \$900,000 noncapital subsidy, less \$200,000 of interest, plus the \$700,000 capital grant.

The GASB 103 format starts with an operating loss of \$5,000,000 - \$5,600,000 = (\$600,000). Adding the \$900,000 state grant, a noncapital subsidy, gives operating income and noncapital subsidies of \$300,000. Other nonoperating items follow: interest expense (\$200,000) and the capital grant (\$700,000), for income before unusual or infrequent items of \$800,000. The flood, the first in the city's history, is infrequent in occurrence, so it is reported separately as the last flow, leaving an increase in fund net position of \$400,000.

```drawing
id: FIG-BAR-00967
# The subtotal stops just before the flood
text: A running total: Operating loss, $600,000; state grant, plus $900,000; with subsidies, $300,000; interest and capital grant, plus $500,000; before the flood, $800,000; flood, minus $400,000; change in net position, $400,000.
bridge h=420 $
- (start) Operating // loss | -600000
- State // grant | +900000
- (total) With // subsidies | 300000
- Interest and // capital grant | +500000
- (total) Before // the flood | 800000
- Flood | -400000
- (total) Change in // net position | 400000
[phone]
table | Amount
- Operating loss | ($600,000)
- State grant | 900,000
- (total) With subsidies | $300,000
- Interest and capital grant | 500,000
- (total) Before the flood | $800,000
- Flood | (400,000)
- (total) Change in net position | $400,000
```

</MultipleChoice>

### Example {/* #example */}

<Picture name="excavator" />

During 20X5 the water utility transferred \$150,000 to the General Fund (a payment in lieu of taxes) and received \$600,000 of capital grants for a new main. It also earned \$85,000 on its investments and paid \$525,000 of interest on its revenue bonds.

```statement
Bear City Water Utility Fund
Statement of Revenues, Expenses, and Changes in Fund Net Position
Year Ended December 31, 20X5

| Amount
Operating revenues:
  Charges for services | $8,200,000
  Connection fees | 340,000
---
    Total operating revenues | 8,540,000

Operating expenses:
  Personnel services | 2,800,000
  Purchased water | 1,950,000
  Utilities | 420,000
  Supplies and materials | 310,000
  Depreciation | 1,400,000
  Repairs and maintenance | 280,000
---
    Total operating expenses | 7,160,000
---
Operating income | 1,380,000

Noncapital subsidies:
  Transfer out to General Fund | (150,000)
---
    Total noncapital subsidies | (150,000)
---
Operating income and noncapital subsidies | 1,230,000

Other nonoperating revenues (expenses):
  Investment income | 85,000
  Interest expense | (525,000)
  Capital contributions | 600,000
---
    Total other nonoperating revenues (expenses) | 160,000
---
Increase in fund net position | 1,390,000
Fund net position, beginning of year | 12,570,000
---
Fund net position, end of year | $13,960,000
===
```

Two classifications are worth a second look. **Interest expense** on the revenue bonds is nonoperating because it is a financing expense, even though the bonds paid for the utility's core plant. **Connection fees** that only recover the cost of hooking up a new customer are operating revenue; fees that also help pay for system capacity (often called system development or capital recovery fees) are capital contributions.

```drawing
id: FIG-BAR-00184
# The transfer now comes before a new subtotal
text: A running total for Bear City's water utility. Operating income is $1,380,000. The $150,000 transfer to the General Fund, a noncapital subsidy, comes off first, for a subtotal of $1,230,000. The other nonoperating items add $160,000, so net position goes up by $1,390,000.
bridge h=420 lines=2 min=1000000 $
- (start) Operating // income | 1380000
- Transfer to // General Fund | -150000
- (total) New // subtotal | 1230000
- Other // nonoperating | +160000
- (total) Increase in // net position | 1390000
small The columns start at $1,000,000.
[phone]
svg h=570 w=760
<text x="0" y="34">Operating income</text><text x="760" y="34" text-anchor="end" font-weight="500">$1,380,000</text><bar x="0" y="52" width="741" height="40" class="gray" />
<text x="0" y="152">Transfer to General Fund</text><text x="760" y="152" text-anchor="end" font-weight="500">-$150,000</text><bar x="448" y="170" width="292" height="40" class="dark" />
<text x="0" y="270">New subtotal</text><text x="760" y="270" text-anchor="end" font-weight="500">$1,230,000</text><bar x="0" y="288" width="448" height="40" class="gray" />
<text x="0" y="388">Other nonoperating</text><text x="760" y="388" text-anchor="end" font-weight="500">+$160,000</text><bar x="448" y="406" width="312" height="40" class="green" />
<text x="0" y="506">Increase in net position</text><text x="760" y="506" text-anchor="end" font-weight="500">$1,390,000</text><bar x="0" y="524" width="760" height="40" class="gray" />
small The bars start at $1,000,000.
```

<MultipleChoice id="MCQ-BAR-00900">

Bear City's airport fund, an enterprise fund, reports the following for Year 2:

| Item | Amount |
|---|---:|
| Charges for services | \$6,000,000 |
| Operating expenses, including \$1,200,000 of depreciation | 5,300,000 |
| State grant received to keep landing fees lower than they would otherwise be | 400,000 |
| Transfer in from the General Fund, not restricted for capital | 300,000 |
| Investment income | 90,000 |
| Interest expense on revenue bonds | 450,000 |
| Federal capital grant for a new runway | 1,000,000 |

Under current GASB standards, what amount should the airport fund report as operating income (loss) and noncapital subsidies for Year 2?

- \$700,000
  > This is operating income only (\$6,000,000 - \$5,300,000). The required subtotal adds the noncapital subsidies reported right below operating income.
- \$1,040,000
  > This also includes the investment income and interest expense. Investment and financing items are other nonoperating revenues and expenses, reported after this subtotal.
- \$1,100,000
  > This adds the state grant but not the transfer in. Under GASB 103, all transfers not restricted for capital are noncapital subsidies, so the transfer belongs in this subtotal too.
- [o] \$1,400,000
  > Operating income of \$700,000 plus noncapital subsidies of \$700,000: the state grant (\$400,000) and the transfer in (\$300,000).

Operating income is charges for services less operating expenses, including depreciation: \$6,000,000 - \$5,300,000 = \$700,000. The state grant is a subsidy because the airport gives nothing in return and the grant keeps its fees lower, and the transfer in is a subsidy because GASB 103 treats all other transfers as subsidies. Neither is for capital, so the subtotal is \$700,000 + \$400,000 + \$300,000 = \$1,400,000. Investment income, interest expense, and the capital grant follow as other nonoperating revenues and expenses, for an increase in fund net position of \$2,040,000.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00901">

Grizzly County's sewer utility, an enterprise fund, reports the following for Year 2:

| Item | Amount |
|---|---:|
| Charges for sewer service | \$7,000,000 |
| Connection fees that recover only the cost of connecting new customers | 250,000 |
| System development fees charged to developers to help pay for treatment plant capacity | 900,000 |
| Investment income | 120,000 |

Under current GASB standards, what amount should the utility report as total operating revenues?

- \$7,000,000
  > This treats the connection fees as capital contributions. Fees that only recover the cost of hooking up a new customer are charges for the utility's services, so they are operating revenue.
- [o] \$7,250,000
  > Charges for service (\$7,000,000) plus the connection fees that only recover hookup costs (\$250,000).
- \$7,370,000
  > This includes the investment income. Investment income and expenses are one of GASB 103's nonoperating categories.
- \$8,150,000
  > This includes the system development fees. Fees that help pay for system capacity are capital contributions, reported with the other nonoperating revenues.

Operating revenues are everything outside GASB 103's nonoperating categories. The service charges and the connection fees that only recover the cost of connecting customers are operating: \$7,000,000 + \$250,000 = \$7,250,000. System development fees help pay for capacity, so they are capital contributions, reported with the other nonoperating revenues, and investment income is nonoperating too.

</MultipleChoice>

---

## Statement of Cash Flows {/* #statement-of-cash-flows */}

<Picture name="direct-cash-counting" />

Proprietary funds are the only funds that present a statement of cash flows. It differs from a FASB statement of cash flows in two ways: the **direct method** is required, and cash flows are sorted into **four** categories instead of three.

| Category | What goes here |
|---|---|
| **Operating activities** | Cash received from customers and from other funds for services; cash paid to employees and suppliers |
| **Noncapital financing activities** | Operating grants and subsidies received; transfers to and from other funds (other than for capital); borrowing and repayment of debt not related to capital assets, and the interest on it |
| **Capital and related financing activities** | Buying, building, or selling capital assets; capital grants and contributions received; transfers for capital purposes; proceeds of capital debt and the principal and interest paid on it |
| **Investing activities** | Buying and selling investments; interest and dividends received |

The four categories move several items to different places than FASB uses. Most of the exam questions on this statement come from these differences.

| Item | GASB (proprietary fund) | FASB |
|---|---|---|
| Interest and dividends received | Investing | Operating |
| Interest paid on capital-related debt | Capital and related financing | Operating |
| Interest paid on other debt | Noncapital financing | Operating |
| Purchase of capital assets | Capital and related financing | Investing |
| Operating grants received | Noncapital financing | Generally operating |

```drawing
id: FIG-BAR-00185
# The new pipes and their bonds share one category
text: The four categories of a proprietary fund's cash flows, with an example of each for a water utility. Operating has the bills that customers pay. Noncapital financing has the transfer to the General Fund. Capital and related financing has the new pipes and the bonds that paid for them, with their interest. Investing has the interest received.
cards h=200
- ![well-pump] Operating ;; Customers' payments
- ![moves-cash] Noncapital financing ;; Transfer to the General Fund
- ![pipeline] Capital and related ;; Pipes, their bonds, and the interest
- ![coin-jar] Investing ;; Interest received
```

<MultipleChoice id="MCQ-BAR-00902">

Bear City's airport fund, an enterprise fund, had the following cash flows in Year 2:

| Cash flow | Amount |
|---|---:|
| State operating grant received | \$500,000 |
| Transfer out to the General Fund | (200,000) |
| Interest paid on a short-term bank loan used to meet operating cash needs | (15,000) |
| Interest paid on revenue bonds issued to build a terminal | (400,000) |
| Interest received on investments | 60,000 |
| Federal capital grant received for a runway | 1,000,000 |

What amount should the airport fund report as net cash provided by noncapital financing activities?

- [o] \$285,000
  > The operating grant (\$500,000), less the transfer out (\$200,000) and the interest on the bank loan (\$15,000).
- \$300,000
  > This leaves out the interest on the bank loan, as FASB's operating classification would. Interest on debt not related to capital assets is a noncapital financing outflow.
- \$345,000
  > This includes the interest received. In a proprietary fund, interest and dividends received are investing inflows.
- \$1,285,000
  > This includes the capital grant. Grants for capital purposes are capital and related financing inflows; only operating grants are noncapital financing.

Noncapital financing activities include operating grants received, transfers to and from other funds other than for capital, and borrowing not related to capital assets, along with the interest on it. \$500,000 - \$200,000 - \$15,000 = \$285,000. The interest on the revenue bonds and the capital grant are capital and related financing cash flows, and the interest received is an investing cash flow.

</MultipleChoice>

### Example {/* #example-1 */}

```statement
Bear City Water Utility Fund
Statement of Cash Flows
Year Ended December 31, 20X5

| Amount
Cash flows from operating activities:
  Cash received from customers | $8,320,000
  Cash paid to employees | (2,760,000)
  Cash paid to suppliers | (2,890,000)
---
    Net cash provided by operating activities | 2,670,000

Cash flows from noncapital financing activities:
  Transfer to General Fund | (150,000)
---
    Net cash used by noncapital financing activities | (150,000)

Cash flows from capital and related financing activities:
  Capital grants received | 600,000
  Acquisition of capital assets | (2,100,000)
  Proceeds from revenue bonds | 1,000,000
  Principal paid on revenue bonds | (500,000)
  Interest paid on revenue bonds | (525,000)
---
    Net cash used by capital and related financing activities | (1,525,000)

Cash flows from investing activities:
  Interest received | 85,000
---
    Net cash provided by investing activities | 85,000
---
Net increase in cash and cash equivalents | 1,080,000
Cash and cash equivalents, beginning of year | 1,370,000
---
Cash and cash equivalents, end of year | $2,450,000
===
```

The ending cash ties to the statement of net position. Significant noncash investing, capital, and financing activities, such as capital assets contributed by developers or acquired through a lease, are disclosed in a separate schedule rather than in the body of the statement.

```drawing
id: FIG-BAR-00186
# Operations brought in more than the plant took
text: A running total of cash for Bear City's water utility. It begins the year with $1,370,000. Operating activities bring in $2,670,000. The transfer to the General Fund uses $150,000, and capital and related financing uses $1,525,000. Investing brings in $85,000. Cash ends at $2,450,000.
bridge h=420 lines=2 $
- (start) Beginning // cash | 1370000
- Operating | +2670000
- Noncapital // financing | -150000
- Capital // and related | -1525000
- Investing | +85000
- (total) Ending // cash | 2450000
[phone]
svg h=688 w=760
<text x="0" y="34">Beginning cash</text><text x="760" y="34" text-anchor="end" font-weight="500">$1,370,000</text><bar x="0" y="52" width="258" height="40" class="gray" />
<text x="0" y="152">Operating</text><text x="760" y="152" text-anchor="end" font-weight="500">+$2,670,000</text><bar x="258" y="170" width="502" height="40" class="green" />
<text x="0" y="270">Noncapital financing</text><text x="760" y="270" text-anchor="end" font-weight="500">-$150,000</text><bar x="732" y="288" width="28" height="40" class="dark" />
<text x="0" y="388">Capital and related</text><text x="760" y="388" text-anchor="end" font-weight="500">-$1,525,000</text><bar x="445" y="406" width="287" height="40" class="dark" />
<text x="0" y="506">Investing</text><text x="760" y="506" text-anchor="end" font-weight="500">+$85,000</text><bar x="445" y="524" width="16" height="40" class="green" />
<text x="0" y="624">Ending cash</text><text x="760" y="624" text-anchor="end" font-weight="500">$2,450,000</text><bar x="0" y="642" width="461" height="40" class="gray" />
```

<MultipleChoice id="MCQ-BAR-00903">

Grizzly County's transit fund, an enterprise fund, had the following cash flows in Year 2:

| Cash flow | Amount |
|---|---:|
| Proceeds from revenue bonds issued to buy buses | \$3,000,000 |
| Purchase of buses | (4,200,000) |
| Federal capital grant received for the buses | 1,500,000 |
| Principal paid on the revenue bonds | (800,000) |
| Interest paid on the revenue bonds | (350,000) |
| Proceeds from the sale of old buses | 50,000 |
| State operating grant received | 600,000 |
| Transfer in from the General Fund for operations | 400,000 |
| Interest received on investments | 120,000 |

What amount should the transit fund report as net cash used by capital and related financing activities?

- \$450,000
  > This leaves out the \$350,000 of interest paid on the revenue bonds, as FASB's operating classification would. In a proprietary fund, interest on capital-related debt is a capital and related financing cash flow.
- [o] \$800,000
  > Bond proceeds (\$3,000,000), the capital grant (\$1,500,000), and the sale proceeds (\$50,000), less the bus purchases (\$4,200,000), principal (\$800,000), and interest (\$350,000).
- \$850,000
  > This leaves out the \$50,000 from selling old buses, as if it were an investing inflow under FASB. In a proprietary fund, selling capital assets is a capital and related financing activity.
- \$2,300,000
  > This leaves out the \$1,500,000 capital grant. Grants for capital purposes are capital and related financing inflows; only operating grants go to noncapital financing.

GASB's four-category statement puts the cash flows tied to capital assets in capital and related financing activities: debt issued for them, their purchase and sale, capital grants, and the principal and interest paid on the related debt. \$3,000,000 + \$1,500,000 + \$50,000 - \$4,200,000 - \$800,000 - \$350,000 = -\$800,000, so net cash used is \$800,000. The operating grant and the transfer in for operations (\$1,000,000 in total) are noncapital financing inflows, and the interest received (\$120,000) is an investing inflow.

```drawing
id: FIG-BAR-00968
# The buses, and everything that paid for them
text: A running total: Bonds issued, $3,000,000; capital grant, plus $1,500,000; old buses sold, plus $50,000; new buses, minus $4,200,000; principal and interest, minus $1,150,000; net cash used, $800,000.
bridge h=420 $
- (start) Bonds // issued | 3000000
- Capital // grant | +1500000
- Old buses // sold | +50000
- New // buses | -4200000
- Principal // and interest | -1150000
- (total) Net cash // used | -800000
[phone]
table | Amount
- Bonds issued | $3,000,000
- Capital grant | 1,500,000
- Old buses sold | 50,000
- New buses | (4,200,000)
- Principal and interest | (1,150,000)
- (total) Net cash used | ($800,000)
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00904">

During Year 2, a developer contributed water mains with an acquisition value of \$2,000,000 to Bear City's water utility fund, an enterprise fund. No cash changed hands. How should the fund report the contribution in its Year 2 statement of cash flows?

- As a capital and related financing inflow
  > No cash was received, so nothing is reported in the body of the statement of cash flows.
- As both an inflow and an outflow of capital financing
  > Grossing up a noncash transaction as if cash came in and went out would overstate the fund's cash flows. Noncash transactions are kept out of the body of the statement.
- As a reconciling item for operating cash flows
  > The reconciliation adjusts operating income for noncash operating items, such as depreciation. A capital contribution is not part of operating income.
- [o] Only in a separate schedule of noncash activities
  > Significant noncash investing, capital, and financing activities, such as capital assets contributed by developers, are disclosed in a separate schedule.

The statement of cash flows reports only cash receipts and payments. A significant transaction that involves no cash, such as water mains contributed by a developer or a capital asset acquired through a lease, is disclosed in a separate schedule of noncash investing, capital, and financing activities. The contribution is reported as a capital contribution in the operating statement, but it never appears in the body of the statement of cash flows.

</MultipleChoice>

### Reconciliation of Operating Income to Operating Cash Flows {/* #reconciliation-of-operating-income-to-operating-cash-flows */}

<Picture name="bridge" />

Even though the body uses the direct method, GASB also requires a reconciliation of **operating income** to net cash from operating activities. In effect you prepare both methods: direct in the statement, indirect in the schedule. Note that the reconciliation starts from operating income, not from the change in net position.

```statement
Bear City Water Utility Fund
Reconciliation of Operating Income to Net Cash Provided by Operating Activities
Year Ended December 31, 20X5

| Amount
Operating income | $1,380,000
Adjustments:
  Depreciation | 1,400,000
  Increase in accounts receivable | (220,000)
  Decrease in inventories | 30,000
  Increase in accounts payable | 40,000
  Increase in accrued salaries | 40,000
---
Net cash provided by operating activities | $2,670,000
===
```

The direct-method lines come from the same changes. Customers paid \$8,540,000 of revenue less the \$220,000 increase in receivables, or \$8,320,000. Employees were paid \$2,800,000 of personnel cost less the \$40,000 increase in accrued salaries, or \$2,760,000. Suppliers were paid the \$2,960,000 of purchased water, utilities, supplies, and repairs, less the \$30,000 drawn from inventory and the \$40,000 increase in payables, or \$2,890,000.

```drawing
id: FIG-BAR-00187
# Depreciation is the one cost that takes no cash
text: What the water utility reported next to the cash that moved. Customers were billed $8,540,000 and paid $8,320,000. Employees cost $2,800,000 and were paid $2,760,000. Suppliers cost $2,960,000 and were paid $2,890,000. Depreciation of $1,400,000 took no cash at all.
columns h=380 $
- (legend) gray In operating income
- (legend) green In cash
- Customers | 8540 | 8320
- Employees | 2800 | 2760
- Suppliers | 2960 | 2890
- Depreciation | 1400 | 0
small In thousands
[phone]
table | Income | Cash
- Customers | $8,540 | $8,320
- Employees | $2,800 | $2,760
- Suppliers | $2,960 | $2,890
- Depreciation | $1,400 | __$0__
small In thousands
```

<MultipleChoice id="MCQ-BAR-00905">

Grizzly County's parking fund, an enterprise fund, reports the following for Year 2:

| Item | Amount |
|---|--:|
| Operating income | \$500,000 |
| Depreciation expense | 300,000 |
| Increase in accounts receivable | 40,000 |
| Decrease in accounts payable to suppliers | 25,000 |
| Increase in accrued salaries | 10,000 |
| Interest expense on revenue bonds issued to build the garage, all paid in cash | 140,000 |
| Investment income, all received in cash | 30,000 |
| Increase in fund net position | 390,000 |

What amount should the parking fund report as net cash provided by operating activities?

- \$605,000
  > This subtracts the \$140,000 of interest paid, as FASB would in operating activities. Interest paid on capital-related debt is a capital and related financing cash flow in a proprietary fund.
- \$635,000
  > This starts from the \$390,000 increase in fund net position. The reconciliation starts from operating income, which leaves out the interest and investment income that belong in other categories.
- [o] \$745,000
  > Operating income \$500,000 + depreciation \$300,000 - increase in receivables \$40,000 - decrease in payables \$25,000 + increase in accrued salaries \$10,000.
- \$795,000
  > This adds the decrease in accounts payable. Paying down payables uses cash, so a decrease is subtracted.

A proprietary fund reconciles operating income, not the change in net position, to net cash from operating activities. Add back depreciation, a noncash expense, then adjust for changes in operating assets and liabilities: the increase in receivables and the decrease in payables used cash, and the increase in accrued salaries saved cash. \$500,000 + \$300,000 - \$40,000 - \$25,000 + \$10,000 = \$745,000. The interest paid is a capital and related financing outflow, and the investment income is an investing inflow.

```drawing
id: FIG-BAR-00969
# From operating income to cash, not from net position
text: A running total: Operating income, $500,000; depreciation, plus $300,000; receivables up, minus $40,000; payables down, minus $25,000; accrued salaries up, plus $10,000; operating cash, $745,000.
bridge h=380 min=400000 $
- (start) Operating // income | 500000
- Depreciation | +300000
- Receivables // up | -40000
- Payables // down | -25000
- Accrued // salaries up | +10000
- (total) Operating // cash | 745000
small The columns start at $400,000.
[phone]
table | Amount
- Operating income | $500,000
- Depreciation | 300,000
- Receivables up | (40,000)
- Payables down | (25,000)
- Accrued salaries up | 10,000
- (total) Operating cash | $745,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00906">

Grizzly County's golf course fund, an enterprise fund, reports the following for Year 2:

| Item | Amount |
|---|---:|
| Charges for services | \$2,400,000 |
| Increase in accounts receivable | 60,000 |
| Supplies and maintenance expense | 700,000 |
| Decrease in supplies inventory | 20,000 |
| Increase in accounts payable to suppliers | 30,000 |
| Depreciation expense | 250,000 |

What amount should the golf course fund report as cash paid to suppliers in its statement of cash flows?

- [o] \$650,000
  > Supplies and maintenance expense of \$700,000, less the \$20,000 drawn from inventory and the \$30,000 increase in unpaid bills.
- \$670,000
  > This ignores the decrease in inventory. Part of the year's expense was supplies bought in an earlier year, so the cash paid this year is lower.
- \$750,000
  > This adds the inventory decrease and the payables increase instead of subtracting them. Using up inventory and leaving bills unpaid both make the cash paid lower than the expense.
- \$900,000
  > This includes depreciation. Depreciation uses no cash, so it is never part of cash paid to suppliers.

The direct method converts each expense to cash. Of the \$700,000 of supplies and maintenance expense, \$20,000 came out of inventory bought earlier and \$30,000 was still owed to suppliers at year-end. Cash paid to suppliers is \$700,000 - \$20,000 - \$30,000 = \$650,000. Depreciation is noncash, and the revenue and receivable figures affect cash received from customers, not cash paid to suppliers.

```drawing
id: FIG-BAR-00970
# Two parts of the expense took no cash this year
text: A bar. Supplies and maintenance expense: $700,000: $650,000 (paid to suppliers). The thin parts are $20,000 out of old inventory and $30,000 still owed.
stack max=700000 Supplies and maintenance expense: $700,000
- green 650000 $650,000 ;; Paid to suppliers
- gray 20000
- dark 30000
small The thin parts are $20,000 out of old inventory and $30,000 still owed.
```

</MultipleChoice>

### Cash and Cash Equivalents {/* #cash-and-cash-equivalents */}

<Picture name="safe" />

The statement of cash flows explains the change in **cash and cash equivalents**, so its totals depend on what counts as each. GASB 9 defines **cash equivalents** as short-term, highly liquid investments that are readily convertible to known amounts of cash and so near their maturity that they present an insignificant risk of changes in value because of changes in interest rates. Generally, only investments with an **original maturity of three months or less** qualify. The three months are measured from the date the fund acquired the investment: a three-year Treasury note bought three months before it matures is a cash equivalent, but a one-year certificate of deposit bought eleven months ago is not, even though it now matures within a month.

The statement includes cash and cash equivalents **whether or not their use is restricted**. A debt service reserve, cash held by a bond trustee, and customer deposits kept in a separate account all belong in the totals, so the beginning and ending amounts can be traced to the statement of net position, where restricted cash may sit on its own line. Buying and selling investments that are not cash equivalents are investing activities, and moving cash between restricted and unrestricted accounts is not a cash flow at all.

Suppose Bear City's water utility holds \$1,800,000 of unrestricted cash, \$400,000 of cash restricted for debt service, a \$300,000 Treasury bill bought with 60 days to maturity, and a \$500,000 certificate of deposit bought with a six-month maturity. Its cash and cash equivalents are \$2,500,000. The certificate of deposit is an investment.

<MultipleChoice id="MCQ-BAR-00907">

Grizzly County's airport fund, an enterprise fund, holds the following at December 31, Year 2:

| Item | Amount |
|---|---:|
| Cash in bank, unrestricted | \$2,200,000 |
| Cash held by the bond trustee as a debt service reserve | 600,000 |
| U.S. Treasury bill bought November 15, Year 2, maturing January 31, Year 3 | 400,000 |
| Certificate of deposit bought March 1, Year 2, maturing February 28, Year 3 | 250,000 |
| Customer security deposits held in a separate bank account | 150,000 |

What amount should the airport fund report as cash and cash equivalents at the end of the year in its Year 2 statement of cash flows?

- \$2,600,000
  > This leaves out the cash held by the trustee and the customer deposits. The statement of cash flows includes cash and cash equivalents whether or not their use is restricted.
- \$2,950,000
  > This treats the Treasury bill as an investment. It had an original maturity of less than three months when the fund bought it, so it is a cash equivalent.
- [o] \$3,350,000
  > Unrestricted cash (\$2,200,000), the trustee's reserve (\$600,000), the Treasury bill (\$400,000), and the customer deposits (\$150,000).
- \$3,600,000
  > This includes the certificate of deposit because it matures within two months of year-end. Its original maturity when bought was a year, so it is an investment, not a cash equivalent.

Cash equivalents are generally investments with an original maturity of three months or less when acquired. The Treasury bill, bought about two and a half months before it matures, qualifies; the certificate of deposit, bought with a one-year maturity, does not. Restricted cash is included in the statement of cash flows. \$2,200,000 + \$600,000 + \$400,000 + \$150,000 = \$3,350,000.

```drawing
id: FIG-BAR-00971
# Three months from the purchase date is the line
text: A timeline. Bought. Treasury bill matures: A cash equivalent. Three months. Certificate matures: An investment. A period: .
timeline 0..12 pad=130
- 0 w=300 Bought
- 2.5 ^ w=420 Treasury bill matures ;; __A cash equivalent__
- 3 w=300 Three months
- 12 ^ w=420 Certificate matures ;; An investment
- span green 0..3
```

</MultipleChoice>

### Program Loans {/* #program-loans */}

<Picture name="home-loan-program" />

In most proprietary funds, making and collecting loans is an investing activity, like buying a bond. GASB 9 makes an exception for **program loans**: loans that carry out the fund's purpose, such as low-interest home loans made by a housing loan fund or student loans made by a student loan fund. For a fund like that, lending is the business, so the cash it lends, the principal it collects, and the interest it receives on those loans are **operating** cash flows. Interest the same fund earns by investing idle cash in Treasury securities is still an investing inflow.

This matches the operating statement. Under GASB 103, interest on the housing loan fund's home loans is operating revenue because lending is the fund's principal ongoing operation, and GASB 9 puts the related cash flows in operating activities as well.

Suppose Bear City's housing loan fund lends \$2,000,000 to first-time buyers during Year 2, collects \$700,000 of principal and \$300,000 of interest on its loans, and receives \$50,000 of interest on Treasury bills. Its loan activity is a net operating outflow of \$1,000,000 (\$700,000 + \$300,000 - \$2,000,000), reported along with its payments to employees and suppliers, and the \$50,000 is an investing inflow.

<MultipleChoice id="MCQ-BAR-00908">

Grizzly County's student loan fund, an enterprise fund, makes low-interest loans to county residents attending college. During Year 2 it had the following cash flows:

| Cash flow | Amount |
|---|---:|
| Loans made to students | (\$3,000,000) |
| Principal collected on student loans | 1,800,000 |
| Interest collected on student loans | 400,000 |
| Cash paid to employees and suppliers | (500,000) |
| Interest received on investments of idle cash | 90,000 |
| Transfer in from the General Fund | 600,000 |

What amount should the student loan fund report as net cash provided (used) by operating activities?

- [o] (\$1,300,000)
  > Loans made (\$3,000,000), principal collected (\$1,800,000), and interest collected (\$400,000) on program loans are operating cash flows, along with the \$500,000 paid to employees and suppliers.
- (\$1,210,000)
  > This includes the interest on idle cash. Only the fund's program loans are operating; interest on its other investments remains an investing inflow.
- (\$700,000)
  > This includes the transfer in. A transfer from another fund that is not for capital purposes is a noncapital financing inflow.
- (\$500,000)
  > This treats the student loans and the interest on them as investing activities, as for ordinary loans. Loans a fund makes to carry out its program are operating activities.

GASB 9 classifies making and collecting loans as investing activities, except program loans. The student loan fund exists to make these loans, so the loans made, the principal collected, and the interest collected on them are operating cash flows: -\$3,000,000 + \$1,800,000 + \$400,000 - \$500,000 = -\$1,300,000, so net cash used by operating activities is \$1,300,000. The \$90,000 of interest on idle cash is an investing inflow, and the \$600,000 transfer in is a noncapital financing inflow.

```drawing
id: FIG-BAR-00972
# For a loan fund, lending is the operating business
text: A running total: Loans made, $3,000,000; principal collected, plus $1,800,000; interest collected, plus $400,000; employees and suppliers, minus $500,000; operating cash used, $1,300,000.
bridge h=400 $
- (start) Loans // made | -3000000
- Principal // collected | +1800000
- Interest // collected | +400000
- Employees and // suppliers | -500000
- (total) Operating // cash used | -1300000
[phone]
table | Amount
- Loans made | ($3,000,000)
- Principal collected | 1,800,000
- Interest collected | 400,000
- Employees and suppliers | (500,000)
- (total) Operating cash used | ($1,300,000)
```

</MultipleChoice>

---

## Journal Entries {/* #journal-entries */}

Proprietary fund entries look like business entries. A few typical ones for Bear City:

The water utility bills customers \$680,000 for December usage.

```journal
Dec 31
Dr. Accounts Receivable[a] 680,000
Cr. Charges for Services[r] 680,000
```

The utility records a year of depreciation on its plant and equipment.

```journal
Dec 31
Dr. Depreciation Expense[x] 1,400,000
Cr. Accumulated Depreciation[ca] 1,400,000
```

The utility issues \$1,000,000 of revenue bonds at par to build a pumping station. The liability stays in the fund.

```journal
Dr. Cash[a] 1,000,000
Cr. Revenue Bonds Payable[l] 1,000,000
```

Bear City's motor pool (an internal service fund) bills the police department, which is paid from the General Fund, \$45,000 for vehicle maintenance.

```journal
Dr. Due from General Fund[a] 45,000
Cr. Charges for Services[r] 45,000
```

<MultipleChoice id="MCQ-BAR-00909">

On January 1, Year 2, Bear City's water utility fund bought a pump for \$500,000 cash, which it depreciates straight-line over 10 years with no salvage value. During Year 2, it also paid \$200,000 of principal and \$80,000 of interest on its revenue bonds; no interest was accrued at the beginning or end of the year. What total amount of expenses should the fund report for these items in Year 2?

- [o] \$130,000
  > Depreciation of \$50,000 (\$500,000 ÷ 10) plus interest expense of \$80,000.
- \$330,000
  > This also treats the \$200,000 of bond principal as an expense. In a proprietary fund, the bonds are a liability, and paying principal reduces it.
- \$580,000
  > This expenses the pump's full cost. A proprietary fund capitalizes the pump and depreciates it over its useful life.
- \$780,000
  > This treats every payment as an outflow of the year, as a governmental fund would in recording expenditures. A proprietary fund records expenses on the accrual basis.

Proprietary funds use the economic resources measurement focus and the accrual basis, so they record expenses, not expenditures. The pump is capitalized and depreciated: \$500,000 ÷ 10 = \$50,000 for Year 2. The principal payment reduces revenue bonds payable. Only the interest is an expense, so total expenses are \$50,000 + \$80,000 = \$130,000. A governmental fund would instead have reported \$780,000 of expenditures.

```drawing
id: FIG-BAR-00973
# The same payments, as expenses and as expenditures
text: A table. Pump, Water fund: $50,000, depreciation; A governmental fund: $500,000. Bond principal, Water fund: 0; A governmental fund: 200,000. Bond interest, Water fund: 80,000; A governmental fund: 80,000. Total, Water fund: $130,000; A governmental fund: $780,000.
table Year 2 | Water fund | A governmental fund
- Pump | $50,000, depreciation | $500,000
- Bond principal | 0 | 200,000
- Bond interest | 80,000 | 80,000
- (total) Total | __$130,000__ | $780,000
[phone]
table Year 2 | Water fund | Governmental
- Pump | $50,000 | $500,000
- Principal | 0 | 200,000
- Interest | 80,000 | 80,000
- (total) Total | __$130,000__ | $780,000
small The $50,000 is one year of depreciation.
```

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Proprietary funds | Governmental funds |
|---|---|---|
| Measurement focus and basis | Economic resources, accrual | Current financial resources, modified accrual |
| Capital assets and long-term debt | Reported in the fund | Not reported in the fund |
| Outflows | Expenses, including depreciation | Expenditures |
| Operating statement | Operating, noncapital subsidies, other nonoperating (GASB 103) | Revenues, expenditures, other financing sources and uses |
| Statement of cash flows | Required; direct method; four categories | Not presented |
| Bottom line | Net position | Fund balance |

---

## Practice Checkpoint {/* #practice-checkpoint */}

1. What three criteria make an enterprise fund mandatory?
2. Under GASB 103, what are the five categories of nonoperating revenues and expenses?
3. Where does a transfer out of an enterprise fund to the General Fund appear on the enterprise fund's operating statement?
4. Where is interest received classified in a proprietary fund statement of cash flows? Where is it classified under FASB?
5. Where is an internal service fund that mainly serves governmental departments reported in the government-wide statements?

:::info[Answers]

1. Debt secured solely by the activity's net revenues; laws or regulations requiring cost recovery through fees; or pricing policies designed to recover costs, including capital costs.
2. Subsidies; contributions to permanent and term endowments; financing revenues and expenses; disposals of capital assets and inventory; and investment income and expenses.
3. In noncapital subsidies, above the subtotal "operating income (loss) and noncapital subsidies," because all transfers not restricted for capital are subsidies.
4. Investing activities under GASB; operating activities under FASB.
5. In the governmental activities column.

:::

---

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-BAR-00910">

Bear City's information technology fund, an internal service fund, bills the city's water and electric enterprise funds for most of its services and bills general government departments for the rest. How should Bear City report the information technology fund in its proprietary fund statements and in its government-wide statements, respectively?

- In its own major fund column; in business-type activities
  > Internal service funds are never major funds. All of them are combined in a single column of the proprietary fund statements.
- In the nonmajor enterprise funds column; in business-type activities
  > An internal service fund is not an enterprise fund. Internal service funds have their own combined column, separate from the enterprise funds.
- In the internal service funds column; in governmental activities
  > Internal service funds are usually reported in governmental activities, because most serve governmental departments. This one mainly serves enterprise funds, so it belongs with business-type activities.
- [o] In the internal service funds column; in business-type activities
  > The fund is combined with any other internal service funds in their own column, and because it mainly serves enterprise funds, its assets and liabilities go to business-type activities.

In the proprietary fund statements, all internal service funds are combined in one column, separate from the enterprise funds, and none is ever a major fund. In the government-wide statements, an internal service fund is usually folded into governmental activities, but one that mainly serves enterprise funds, as Bear City's information technology fund does, is reported in business-type activities.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00911">

At December 31, Year 2, Bear City's electric utility fund, an enterprise fund, reports the following:

| Item | Amount |
|---|---:|
| Current assets | \$3,000,000 |
| Capital assets, net of accumulated depreciation | 25,000,000 |
| Deferred outflows of resources related to pensions | 400,000 |
| Current liabilities | 1,200,000 |
| Revenue bonds payable, noncurrent | 12,000,000 |
| Net pension liability | 2,000,000 |
| Deferred inflows of resources related to pensions | 300,000 |

What amount should the electric utility fund report as total net position?

- \$1,800,000
  > This is current assets less current liabilities, the current financial resources view of a governmental fund. A proprietary fund uses the economic resources focus, so it reports capital assets and long-term liabilities.
- \$12,100,000
  > This subtracts the deferred outflows of resources. Deferred outflows are added to assets, and deferred inflows are subtracted along with liabilities.
- \$12,800,000
  > This leaves out both deferred items. Net position adds deferred outflows of resources and subtracts deferred inflows of resources.
- [o] \$12,900,000
  > Assets of \$28,000,000 plus deferred outflows of \$400,000, less liabilities of \$15,200,000 and deferred inflows of \$300,000.

Net position equals assets plus deferred outflows of resources, less liabilities and deferred inflows of resources. Assets are \$3,000,000 + \$25,000,000 = \$28,000,000, and liabilities are \$1,200,000 + \$12,000,000 + \$2,000,000 = \$15,200,000, so net position is \$28,000,000 + \$400,000 - \$15,200,000 - \$300,000 = \$12,900,000. Because a proprietary fund uses the economic resources measurement focus, its capital assets, revenue bonds, and net pension liability are all reported in the fund.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00912">

Bear City's water utility fund, an enterprise fund, reports the following for Year 2:

| Item | Amount |
|---|---:|
| Salaries and benefits | \$2,100,000 |
| Purchased water | 1,600,000 |
| Depreciation | 900,000 |
| Interest expense on revenue bonds | 400,000 |
| Principal paid on revenue bonds | 500,000 |
| Transfer out to the General Fund as a payment in lieu of taxes | 250,000 |

Under current GASB standards, what amount should the fund report as total operating expenses?

- [o] \$4,600,000
  > Salaries and benefits (\$2,100,000), purchased water (\$1,600,000), and depreciation (\$900,000).
- \$4,850,000
  > This includes the transfer out. Under GASB 103, transfers are subsidies, reported as noncapital subsidies below operating income.
- \$5,000,000
  > This includes the interest expense. Financing expenses are one of GASB 103's nonoperating categories.
- \$5,500,000
  > This includes the interest and the principal, as a governmental fund would in reporting debt service expenditures. In a proprietary fund, interest is a nonoperating expense and paying principal reduces the liability.

Operating expenses are everything outside GASB 103's nonoperating categories. Salaries, purchased water, and depreciation are operating: \$2,100,000 + \$1,600,000 + \$900,000 = \$4,600,000. Interest expense is a nonoperating financing expense, the transfer out is a noncapital subsidy, and the principal payment is not an expense at all, because it reduces revenue bonds payable.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00913">

A \$900,000 cash grant from the state, not restricted to capital purposes, keeps the fares of Bear City's transit fund, an enterprise fund, lower than they would otherwise be. The state receives nothing in return. How should the fund report the grant in its statement of revenues, expenses, and changes in fund net position and in its statement of cash flows, respectively?

- Operating revenue; operating activities
  > This treats the grant like fares. Under GASB 103 a subsidy is nonoperating, and in the statement of cash flows an operating grant is a noncapital financing inflow.
- Noncapital subsidy; operating activities
  > The operating statement classification is right, but the statement of cash flows puts operating grants and subsidies received in noncapital financing activities.
- [o] Noncapital subsidy; noncapital financing activities
  > The grant keeps fares lower and the state receives nothing in return, so it is a noncapital subsidy under GASB 103, and operating grants received are noncapital financing cash flows.
- Other nonoperating revenue; capital and related financing activities
  > Capital grants are reported with the other nonoperating revenues and as capital and related financing inflows. This grant is not for capital purposes.

Under GASB 103, resources received from a party that gets nothing in return, and that keep the fund's fees lower than they would otherwise be, are subsidies. A subsidy for operations is a noncapital subsidy, reported right after operating income. In the statement of cash flows, operating grants and subsidies received are noncapital financing activities. Only a grant restricted to capital purposes would go to other nonoperating revenues and to capital and related financing activities.

```drawing
id: FIG-BAR-00974
# Each grant has a matching place in both statements
text: A table. Fares, Operating statement: Operating revenue; Cash flow statement: Operating. Grant for operations, Operating statement: Noncapital subsidy; Cash flow statement: Noncapital financing. Grant for new buses, Operating statement: Other nonoperating; Cash flow statement: Capital and related financing.
table Received | Operating statement | Cash flow statement
- Fares | Operating revenue | Operating
- Grant for operations | __Noncapital subsidy__ | __Noncapital financing__
- Grant for new buses | Other nonoperating | Capital and related financing
[phone]
table Received for | Income | Cash flow
- Fares | Operating | Operating
- Operations | __Noncapital__ | __Noncapital__
- New buses | Other | Capital
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00914">

Grizzly County's water utility fund, an enterprise fund, had the following cash flows in Year 2:

| Cash flow | Amount |
|---|---:|
| Purchase of investments | (\$2,500,000) |
| Proceeds from sales of investments | 1,800,000 |
| Interest received on investments | 150,000 |
| Interest paid on revenue bonds issued to build a treatment plant | (420,000) |
| Purchase of a new pump station | (1,000,000) |

What amount should the fund report as net cash used by investing activities?

- [o] \$550,000
  > Purchases of investments (\$2,500,000), less sales proceeds (\$1,800,000) and interest received (\$150,000).
- \$700,000
  > This leaves out the interest received, which FASB would classify as operating. In a proprietary fund, interest and dividends received are investing inflows.
- \$970,000
  > This also subtracts the interest paid on the revenue bonds. Interest on capital-related debt is a capital and related financing outflow.
- \$1,550,000
  > This includes the pump station, as FASB would in investing activities. Buying capital assets is a capital and related financing activity in a proprietary fund.

Investing activities in a proprietary fund are buying and selling investments and receiving interest and dividends on them: -\$2,500,000 + \$1,800,000 + \$150,000 = -\$550,000, so net cash used by investing activities is \$550,000. The interest paid on the revenue bonds and the purchase of the pump station are capital and related financing activities.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00915">

Bear City's motor pool, an internal service fund, had the following cash flows in Year 2:

| Cash flow | Amount |
|---|---:|
| Received from other funds for vehicle services | \$1,600,000 |
| Paid to employees and suppliers | (1,150,000) |
| Transfer in from the General Fund to cover a shortfall, not for capital | 200,000 |
| Repayment of a short-term loan from the General Fund used for operations | (100,000) |
| Purchase of vehicles | (700,000) |

What amount should the motor pool report as net cash provided (used) by operating activities?

- (\$1,150,000)
  > This treats the receipts from other funds as transfers. Cash received from other funds for services is an operating inflow; only transfers are noncapital financing.
- (\$250,000)
  > This includes the vehicle purchases. Buying capital assets is a capital and related financing activity.
- \$350,000
  > This subtracts the loan repayment. Repaying borrowing that is not for capital assets is a noncapital financing outflow.
- [o] \$450,000
  > Cash received from other funds for services (\$1,600,000) less cash paid to employees and suppliers (\$1,150,000).

Operating activities include cash received from customers and from other funds for services, and cash paid to employees and suppliers: \$1,600,000 - \$1,150,000 = \$450,000. The transfer in and the loan repayment are noncapital financing activities (a net inflow of \$100,000), and the vehicle purchases are a capital and related financing outflow.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00916">

Bear City's convention center fund, an enterprise fund, reports the following for Year 2:

| Item | Amount |
|---|---:|
| Charges for services | \$4,000,000 |
| Operating expenses, including \$500,000 of depreciation | 3,400,000 |
| Gain on sale of equipment | 60,000 |
| Investment income, all received in cash | 40,000 |
| Increase in accounts receivable | 100,000 |
| Increase in accounts payable to suppliers | 30,000 |

What amount should the fund report as net cash provided by operating activities?

- \$530,000
  > This leaves out the depreciation add-back. Depreciation is included in operating expenses but uses no cash.
- [o] \$1,030,000
  > Operating income of \$600,000, plus depreciation of \$500,000, less the \$100,000 increase in receivables, plus the \$30,000 increase in payables.
- \$1,070,000
  > This includes the \$40,000 of investment income, as FASB's operating classification would. In a proprietary fund, investment income is nonoperating and an investing inflow, so the reconciliation starts from operating income, which leaves it out.
- \$1,230,000
  > This adds the increase in accounts receivable. Revenue billed but not yet collected brought in no cash, so an increase is subtracted.

Under GASB 103, the gain on the sale of equipment and the investment income are nonoperating, so operating income is \$4,000,000 - \$3,400,000 = \$600,000. The reconciliation starts there: \$600,000 + \$500,000 - \$100,000 + \$30,000 = \$1,030,000. The sale proceeds are a capital and related financing inflow, and the investment income is an investing inflow.

</MultipleChoice>
