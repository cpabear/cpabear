---
uid: bar-deriving-government-wide-financial-statements
description: "Converting fund statements to government-wide, and reconciling fund balance to net position. Free BAR chapter with practice questions."
---

# Deriving Government-Wide Financial Statements and Reconciliation

<Picture name="convert-the-funds" />

Most governments do not keep a second set of books for the government-wide statements. They keep their governmental funds on the modified accrual basis all year, then convert those fund balances to accrual-basis amounts at year-end. The conversion adds what the funds leave out (capital assets, long-term debt, accrued interest, long-term obligations to employees) and removes what the funds include but an accrual statement would not (capital outlay and debt principal recorded as expenditures, bond proceeds recorded as financing sources).

The BAR blueprint asks you to prepare the conversion worksheet and the two required reconciliations: total fund balances to net position, and net change in fund balances to change in net position. This chapter explains why each adjustment is needed, then works through both reconciliations for one county and shows the worksheet entries behind them.

---

## Why Conversion Is Needed {/* #why-conversion-is-needed */}

<Picture name="near-and-far-view" />

The two sets of statements answer different questions. Governmental funds report the **current financial resources** available to spend in the near term, on the **modified accrual** basis. The government-wide statements report all **economic resources** and obligations, on the **accrual** basis. (FAR covers these measurement focuses and bases; see [Governmental Accounting](../../far/specialized-reporting/governmental-accounting.md) for a refresher.)

| Item | Governmental fund statements | Government-wide statements |
|---|---|---|
| Capital assets | Expenditure when acquired; no asset or depreciation | Capitalized and depreciated |
| Long-term debt | Proceeds are an other financing source; principal paid is an expenditure | Liability; principal paid reduces the liability |
| Interest | Expenditure when due | Expense as it accrues |
| Bond premium or discount | Other financing source (premium) or use (discount) at issuance | Added to or subtracted from the debt and amortized |
| Revenues | Recognized when measurable and available | Recognized when earned (or when eligibility requirements are met) |
| Compensated absences, pensions, OPEB, claims | Expenditure only for amounts that have matured | Full liability and expense |

<MultipleChoice id="MCQ-BAR-01043">

Which of the following Year 2 items reduces the fund balance of Bear City's governmental funds but has no effect on the net position of its governmental activities?

- [o] Principal repaid on general obligation bonds
  > The funds report the repayment as a debt service expenditure. Government-wide, cash and the bond liability fall by the same amount, so net position does not change.
- Proceeds of general obligation bonds issued in the year
  > Bond proceeds are an other financing source, so they increase fund balance rather than reduce it. Government-wide, they add equal amounts of cash and liability.
- Salaries paid to police officers during the year
  > Salaries reduce both. They are an expenditure in the funds and an expense in the government-wide statements.
- Depreciation of the city's fire trucks for the year
  > This works the other way. Depreciation is an expense that reduces net position, but the funds record no capital assets or depreciation, so fund balance is unaffected.

Governmental funds report flows of current financial resources, while the government-wide statements report all economic resources. Repaying principal uses current financial resources, so the funds report it as an expenditure. Government-wide, it only settles a liability: cash and bonds payable fall together, and net position is unchanged. That is why principal repayments are added back when the net change in fund balances is reconciled to the change in net position.

```drawing
id: FIG-BAR-01039
# The two measures do not move together
text: A table. Bond principal repaid, Fund balance: Falls; Net position: No change. Bonds issued, Fund balance: Rises; Net position: No change. Salaries paid, Fund balance: Falls; Net position: Falls. Trucks depreciated, Fund balance: No change; Net position: Falls.
table | Fund balance | Net position
- Bond principal repaid | __Falls__ | __No change__
- Bonds issued | Rises | No change
- Salaries paid | Falls | Falls
- Trucks depreciated | No change | Falls
[phone]
table | Fund balance | Net position
- Principal repaid | __Falls__ | __No change__
- Bonds issued | Rises | No change
- Salaries paid | Falls | Falls
- Depreciation | No change | Falls
```

</MultipleChoice>

---

## The Conversion Adjustments {/* #the-conversion-adjustments */}

Every adjustment falls into one of four groups.

**Capital assets.** Add the capital assets used in governmental activities, net of accumulated depreciation. For the year's activity, remove capital outlay expenditures and record depreciation expense instead. When an asset is sold, the funds record the cash proceeds as an other financing source; government-wide, the proceeds are replaced by a gain or loss on the asset's book value.

**Long-term debt.** Add the bonds, notes, and lease liabilities. Remove bond proceeds (other financing sources) and replace them with the liability, and remove principal payments (expenditures) and reduce the liability. Accrue interest that is owed but not yet due, and amortize premiums and discounts as adjustments to interest expense.

**Other accruals and deferrals.** Recognize revenue that was earned but is not yet "available," which the funds held in deferred inflows. Recognize the full liabilities for compensated absences, pensions, OPEB, and claims, along with the deferred outflows and inflows related to pensions and OPEB.

**Internal service funds.** Most internal service funds mainly serve governmental departments, so their assets and liabilities are added to governmental activities. Their internal billings are eliminated, and any profit or loss they made on those billings is allocated back to the functions they charged, so that governmental expenses reflect actual cost.

The worksheet also eliminates amounts due between governmental funds and transfers between them, because both sides sit inside governmental activities (see [Interfund Activity and Transfers](interfund-activity-and-transfers.md)). Each elimination removes equal amounts on both sides, so it changes the line items but not total net position, and it never appears as a line in the reconciliations below.

```drawing
id: FIG-BAR-00216
# Every adjustment is one of four kinds
text: The four groups of conversion adjustments. Capital assets are added, net of depreciation. Long-term debt is taken off. For other accruals, revenue earned is added and costs owed are taken off. The net position of internal service funds is added.
cards h=210
- ![new-bridge] Capital assets ;; Add them, net // of depreciation
- ![bond] Long-term debt ;; Take it off
- ![bills] Other accruals ;; Add revenue, // take off costs owed
- ![big-copier] Internal service // funds ;; Add their net position
```

<MultipleChoice id="MCQ-BAR-01044">

Polar County's governmental funds report a net change in fund balances of \$2,000,000 for Year 2, including \$120,000 of proceeds from selling equipment. The equipment had cost \$500,000 and had accumulated depreciation of \$320,000. Capital outlay expenditures were \$700,000, and depreciation expense was \$400,000. There are no other reconciling items. What amount should Polar report as the change in net position of governmental activities for Year 2?

- \$1,800,000
  > This subtracts the equipment's \$500,000 cost. Only its \$180,000 book value leaves net position; the \$320,000 of accumulated depreciation was already charged to expense in earlier years.
- [o] \$2,120,000
  > \$2,000,000 + \$700,000 capital outlay - \$400,000 depreciation - \$180,000 book value of the equipment sold (the \$120,000 of proceeds removed and a \$60,000 loss recognized).
- \$2,180,000
  > This removes the \$120,000 of proceeds but does not recognize the \$60,000 loss. Government-wide, the sale gives up equipment with a book value of \$180,000, more than the cash received.
- \$2,240,000
  > This recognizes the \$60,000 loss but leaves the \$120,000 of proceeds in. The proceeds are not revenue: government-wide, cash goes up and equipment goes down, and only the loss changes net position.

The funds report the \$120,000 of proceeds as an other financing source. Government-wide, the sale exchanges equipment with a book value of \$500,000 - \$320,000 = \$180,000 for \$120,000 of cash, a \$60,000 loss. The reconciling item for the sale is therefore -\$180,000: remove the \$120,000 of proceeds and record the \$60,000 loss. With the usual adjustments for capital outlay and depreciation, \$2,000,000 + \$700,000 - \$400,000 - \$180,000 = \$2,120,000.

```drawing
id: FIG-BAR-01040
# The whole book value comes off, in two pieces
text: A bar. The equipment's cost: $500,000: $320,000 (already depreciated), $120,000 (proceeds to remove) and $60,000 (loss).
stack max=500000 The equipment's cost: $500,000
- gray 320000 $320,000 ;; Already depreciated
- green 120000 $120,000 ;; Proceeds to remove
- dark 60000 $60,000 ;; Loss
```

</MultipleChoice>

### Donated Capital Assets {/* #donated-capital-assets */}

<Picture name="sunny-park" />

Governments often receive capital assets without paying for them. A developer builds the streets and storm drains in a new subdivision and deeds them to the city, or a family gives the county land for a park. No current financial resources change hands, so the governmental funds record nothing. The government-wide statements record the asset, because the government now controls an economic resource it will use to provide services.

A donated capital asset is measured at its **acquisition value**: the price that would be paid to acquire an asset with equivalent service potential in an orderly market transaction on the date the government receives it. What the donor paid for it does not matter. The same amount is reported as revenue in the statement of activities, normally as capital grants and contributions of the function that will use the asset, and the asset is then depreciated like any other (unless it is land).

Because the funds never see the donation, it adds to both reconciliations: the asset, net of depreciation, is part of the capital assets added to fund balance, and the donation revenue is added to the net change in fund balances.

For example, a developer deeds Bear City streets that cost the developer \$700,000 to build and that have an acquisition value of \$900,000 when the city accepts them. The conversion worksheet records:

```journal
Dr. Capital Assets (Infrastructure)[a] 900,000
Cr. Capital Grants and Contributions[r] 900,000
```

The city adds \$900,000 when it reconciles its net change in fund balances to its change in net position.

<MultipleChoice id="MCQ-BAR-01045">

Polar County's governmental funds report a net change in fund balances of \$1,200,000 for Year 2. Capital outlay expenditures were \$500,000, and depreciation expense was \$300,000. In December, a developer gave the county land for a park that had cost the developer \$250,000 and had an acquisition value of \$400,000. There are no other reconciling items. What amount should Polar report as the change in net position of governmental activities for Year 2?

- \$1,000,000
  > This subtracts the donation, as if it were bond proceeds. Unlike borrowed money, a donated asset brings no liability with it, so it increases net position.
- \$1,400,000
  > This leaves out the donation because the funds recorded nothing. Government-wide, the county reports the land as a capital asset and the same amount as revenue.
- \$1,650,000
  > This measures the land at the developer's cost. A donated capital asset is measured at its acquisition value on the date the government receives it.
- [o] \$1,800,000
  > \$1,200,000 + \$500,000 capital outlay - \$300,000 depreciation + \$400,000 for the land at its acquisition value.

The governmental funds record nothing for the land, because no current financial resources changed hands. Government-wide, the county records the land at its \$400,000 acquisition value and reports the same amount as capital grants and contributions, so the donation is added in the reconciliation. With the usual capital asset adjustments, \$1,200,000 + \$500,000 - \$300,000 + \$400,000 = \$1,800,000. Land is not depreciated, so the donation needs no depreciation adjustment, and the developer's \$250,000 cost plays no part.

</MultipleChoice>

### Premiums, Discounts, and Issuance Costs {/* #premiums-discounts-and-issuance-costs */}

<Picture name="city-bond" />

Bonds issued above or below face value, or with costs attached, need more than the single bond proceeds line.

A governmental fund reports the face amount as an other financing source, a **premium** as a further other financing source, and a **discount** as an other financing use, so all three change fund balance in the year of issuance. Government-wide, a premium or discount is part of the debt: it is added to or subtracted from the bonds and amortized over their life as an adjustment of interest expense. The reconciliation therefore subtracts a premium along with the face amount (or adds back a discount) in the year of issuance, and in later years adds premium amortization (or subtracts discount amortization), as in Grizzly County's reconciliation below.

**Issuance costs** behave differently. The fund reports underwriting, legal, and similar costs as debt service expenditures, and GASB 65 requires the government-wide statements to expense them when incurred as well. Both statements charge them in the same year, so they are not a reconciling item. The exception is **prepaid bond insurance**, which is reported government-wide as an asset and expensed over the life of the bonds: the fund's expenditure for it is added back, and its amortization is subtracted in later years.

<Picture name="insurance" />

For example, Bear City issues \$5,000,000 of bonds at 102, paying \$60,000 of underwriting fees and \$20,000 for bond insurance. Fund balance rises by \$5,100,000 - \$80,000 = \$5,020,000. Government-wide, cash rises by \$5,020,000 and the insurance becomes a \$20,000 asset, while the bonds add \$5,100,000 of debt, so net position falls by the \$60,000 of fees. The reconciling items are -\$5,000,000 of proceeds, -\$100,000 of premium, and +\$20,000 of insurance.

<MultipleChoice id="MCQ-BAR-01046">

On January 1, Year 2, Kodiak County issued \$4,000,000 of 10-year bonds at 105, with interest paid each December 31. It amortizes the premium straight-line. Its governmental funds report a net change in fund balances of \$5,000,000 for Year 2, which includes the bond proceeds and the year's interest expenditures. There are no other reconciling items. What amount should Kodiak report as the change in net position of governmental activities for Year 2?

- \$780,000
  > This subtracts the \$20,000 of amortization, as for a discount. Amortizing a premium reduces interest expense, so it increases the change in net position.
- \$800,000
  > This removes the face amount and the premium but leaves out a year of premium amortization, which makes government-wide interest expense \$20,000 less than the interest the funds paid.
- [o] \$820,000
  > \$5,000,000 - \$4,000,000 face amount - \$200,000 premium + \$20,000 of premium amortization.
- \$1,000,000
  > This removes only the face amount, treating the \$200,000 premium as revenue. Government-wide, the premium is part of the debt and is amortized as a reduction of interest expense.

The funds reported both the \$4,000,000 face amount and the \$200,000 premium (\$4,000,000 × 5%) as other financing sources. Government-wide, both are debt, so both are subtracted. The premium is then amortized at \$200,000 ÷ 10 = \$20,000 a year, which makes interest expense \$20,000 less than the interest expenditures the funds recorded, so \$20,000 is added: \$5,000,000 - \$4,000,000 - \$200,000 + \$20,000 = \$820,000.

```drawing
id: FIG-BAR-01041
# What was borrowed comes out, and a little comes back
text: A running total: Change in the funds, $5,000,000; face amount, minus $4,000,000; premium, minus $200,000; premium amortized, plus $20,000; change in net position, $820,000.
bridge h=360 $
- (start) Change in // the funds | 5000000
- Face // amount | -4000000
- Premium | -200000
- Premium // amortized | +20000
- (total) Change in // net position | 820000
[phone]
table | Amount
- Change in the funds | $5,000,000
- Face amount | (4,000,000)
- Premium | (200,000)
- Premium amortized | 20,000
- (total) Change in net position | $820,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-01047">

On June 30, Year 2, the last day of its fiscal year, Bear City issued \$2,000,000 of 20-year bonds at par, paying \$40,000 of underwriting and legal fees and \$15,000 for bond insurance. Its governmental funds report a net change in fund balances of \$2,600,000, which includes the bond proceeds and the \$55,000 of issuance costs. There are no other reconciling items. What amount should Bear report as the change in net position of governmental activities for the year?

- \$560,000
  > This subtracts the \$40,000 of fees again, as though only the government-wide statements charged them. The funds already reported them as expenditures, so they are not a reconciling item.
- \$600,000
  > This treats the bond insurance like the other issuance costs. Prepaid insurance is reported government-wide as an asset and expensed over the life of the bonds, so the \$15,000 is added back.
- [o] \$615,000
  > \$2,600,000 - \$2,000,000 of bond proceeds + \$15,000 of bond insurance, which is an asset government-wide. The \$40,000 of fees is an expense on both bases.
- \$655,000
  > This adds back all of the issuance costs, as if they were deferred and amortized. GASB 65 requires issuance costs other than prepaid insurance to be expensed when incurred.

Issuance costs reduce fund balance as debt service expenditures. Government-wide, GASB 65 expenses them when incurred too, except prepaid insurance, which is an asset expensed over the life of the debt. So the only reconciling items are the \$2,000,000 of proceeds, which are a liability government-wide, and the \$15,000 of insurance: \$2,600,000 - \$2,000,000 + \$15,000 = \$615,000. No interest or amortization arises in the year, because the bonds were issued on its last day.

</MultipleChoice>

---

## Reconciling Fund Balance to Net Position {/* #reconciling-fund-balance-to-net-position */}

GASB 34 requires a reconciliation from **total governmental fund balances** to **net position of governmental activities**, presented on the face of the governmental funds balance sheet or in a schedule right after it.

### Example: Balance Sheet Reconciliation {/* #example-balance-sheet-reconciliation */}

```statement
Grizzly County
Reconciliation of the Governmental Funds Balance Sheet to the Statement of Net Position
June 30, 20X5

| Amount
Total governmental fund balances | $12,400,000
Capital assets used in governmental activities (cost $85,000,000, less accumulated depreciation $32,000,000) | 53,000,000
Deferred outflows of resources related to pensions | 2,100,000
Property taxes earned but not available (deferred inflows in the funds) | 860,000
Internal service fund net position | 1,230,000
Bonds payable | (28,000,000)
Unamortized bond premium | (1,200,000)
Accrued interest payable | (540,000)
Compensated absences | (1,850,000)
Net pension liability | (8,400,000)
Deferred inflows of resources related to pensions | (3,600,000)
---
Net position of governmental activities | $26,000,000
===
```

The logic is simple: items that make fund balance **smaller** than net position (assets and deferred outflows the funds leave out) are **added**; items that make it **larger** (liabilities and deferred inflows the funds leave out) are **subtracted**. The property tax line is added because the funds reported that receivable with an offsetting deferred inflow, while the government-wide statements report the same amount as revenue already earned.

Check the math: fund balances of \$12,400,000, plus \$57,190,000 of additions, less \$43,590,000 of subtractions, equals \$26,000,000.

Capital assets get a line only when they are used in **governmental activities**. If the county also runs a water system in an enterprise fund, that fund reports its pipes and its bonds already, and they go to the business-type activities column. They are never added here.

```drawing
id: FIG-BAR-00217
# Net position is about twice the fund balances
text: Grizzly County's reconciliation at June 30, 20X5, in thousands of dollars. Fund balances of 12,400 become net position of 26,000. Capital assets add 53,000. Bonds take off 29,200. Pensions take off 9,900, which is a net pension liability of 8,400 and deferred inflows of 3,600 less deferred outflows of 2,100. The other items take off a net 300.
bridge h=400 max=70000
- (start) Fund balances | 12400
- Capital assets | +53000
- Bonds | -29200
- Pensions | -9900
- Other, net | -300
- (total) Net position | 26000
small In thousands of dollars
[phone]
table Grizzly County | In thousands
- Fund balances | $12,400
- Capital assets | 53,000
- Bonds | (29,200)
- Pensions | (9,900)
- Other, net | (300)
- (total) Net position | $26,000
```

<MultipleChoice id="MCQ-BAR-01048">

Polar County reports total governmental fund balances of \$8,500,000 at June 30, Year 2. Additional information about its governmental activities at that date:

| Item | Amount |
|---|--:|
| Capital assets, at cost | \$50,000,000 |
| Accumulated depreciation | 14,000,000 |
| General obligation bonds payable | 20,000,000 |
| Interest accrued on the bonds, not due until August 1, Year 2 | 300,000 |
| Compensated absences, none of which has matured | 1,200,000 |
| Property taxes receivable reported in the general fund with an offsetting deferred inflow, because they will not be collected within 60 days | 700,000 |
| Amount the general fund owes a capital projects fund | 250,000 |

What amount should Polar report as net position of governmental activities in its June 30, Year 2, government-wide statement of net position?

- \$22,300,000
  > This subtracts the \$700,000 of unavailable property taxes instead of adding it. The funds held that amount in deferred inflows, but government-wide it is revenue already earned, so it raises net position above fund balance.
- [o] \$23,700,000
  > \$8,500,000 + capital assets, net, of \$36,000,000 + unavailable property taxes of \$700,000 - bonds of \$20,000,000 - accrued interest of \$300,000 - compensated absences of \$1,200,000.
- \$24,000,000
  > This leaves out the accrued interest. The funds record interest only when it is due, but the accrual basis records it as it is incurred, so the \$300,000 is a liability at June 30.
- \$37,700,000
  > This adds the capital assets at cost. Net position includes them net of accumulated depreciation: \$50,000,000 - \$14,000,000 = \$36,000,000.

Start with total fund balances. Add what the funds leave out that raises net position (capital assets net of accumulated depreciation, and revenue earned but not yet available), and subtract what lowers it (the bonds, the accrued interest, and the unmatured compensated absences): \$8,500,000 + \$36,000,000 + \$700,000 - \$20,000,000 - \$300,000 - \$1,200,000 = \$23,700,000. The \$250,000 is a payable in the general fund and a receivable in the capital projects fund. Both sides are inside governmental activities, so it is eliminated and does not change net position.

```drawing
id: FIG-BAR-01042
# Net position is what is left after the long-term debts
text: Bars to compare. Fund balances, and what the funds leave out: $8,500,000 (fund balances), $36,000,000 (capital assets, net) and $700,000 (taxes). What is owed, and what is left: $20,000,000 (bonds), $23,700,000 (net position) and $1,500,000 (interest and leave).
stack max=45200000 Fund balances, and what the funds leave out
- gray 8500000 $8,500,000 ;; Fund balances
- gray 36000000 $36,000,000 ;; Capital assets, net
- dark 700000 $700,000 ;; Taxes
stack max=45200000 What is owed, and what is left
- gray 20000000 $20,000,000 ;; Bonds
- green 23700000 $23,700,000 ;; Net position
- dark 1500000 $1,500,000 ;; Interest and leave
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-01049">

Kodiak County reports total governmental fund balances of \$6,500,000 at June 30, Year 2. Additional information about its governmental activities at that date:

| Item | Amount |
|---|--:|
| Capital assets, net of accumulated depreciation | \$40,000,000 |
| Bonds payable | 15,000,000 |
| Unamortized premium on the bonds | 600,000 |
| Net pension liability | 7,000,000 |
| Deferred outflows of resources related to pensions | 1,500,000 |
| Deferred inflows of resources related to pensions | 2,000,000 |
| Net position of the internal service fund, which serves only governmental departments | 800,000 |
| Year 2 billings by the internal service fund to governmental departments | 1,200,000 |

What amount should Kodiak report as net position of governmental activities in its June 30, Year 2, government-wide statement of net position?

- \$21,200,000
  > This subtracts the deferred outflows related to pensions. Like an asset, a deferred outflow raises net position, so it is added to fund balance in the reconciliation.
- \$23,400,000
  > This leaves out the internal service fund. Because it mainly serves governmental departments, its net position is added to governmental activities.
- [o] \$24,200,000
  > \$6,500,000 + \$40,000,000 + \$1,500,000 + \$800,000 - \$15,000,000 - \$600,000 - \$7,000,000 - \$2,000,000.
- \$24,800,000
  > This leaves out the unamortized premium. Government-wide, a premium is added to the debt and amortized, so it is part of the liability at June 30.

Add the items the funds leave out that raise net position: capital assets (\$40,000,000), deferred outflows related to pensions (\$1,500,000), and the internal service fund's net position (\$800,000). Subtract those that lower it: bonds (\$15,000,000), the unamortized premium (\$600,000), the net pension liability (\$7,000,000), and deferred inflows related to pensions (\$2,000,000). The result is \$24,200,000. The internal service fund's billings are eliminated in the statement of activities and do not affect net position.

```drawing
id: FIG-BAR-01043
# A pension is three lines in one adjustment
text: A running total: Fund balances, $6,500,000; capital assets, plus $40,000,000; bonds and premium, minus $15,600,000; pensions, minus $7,500,000; internal service fund, plus $800,000; net position, $24,200,000. Pensions: liability of $7,000,000, plus deferred inflows of $2,000,000, less deferred outflows of $1,500,000.
bridge h=380 $
- (start) Fund // balances | 6500000
- Capital // assets | +40000000
- Bonds and // premium | -15600000
- Pensions | -7500000
- Internal // service fund | +800000
- (total) Net // position | 24200000
small Pensions: liability of $7,000,000, plus deferred inflows of $2,000,000, less deferred outflows of $1,500,000.
[phone]
table | Amount
- Fund balances | $6,500,000
- Capital assets | 40,000,000
- Bonds and premium | (15,600,000)
- Pensions | (7,500,000)
- Internal service fund | 800,000
- (total) Net position | $24,200,000
small Pensions: liability of $7,000,000, plus deferred inflows of $2,000,000, less deferred outflows of $1,500,000.
```

</MultipleChoice>

### Reading a Real Reconciliation {/* #reading-a-real-reconciliation */}

A large city's page works the same way as Grizzly County's. At June 30, 2025, New York City's governmental funds had [total fund balances of about \$5.9 billion](https://comptroller.nyc.gov/wp-content/uploads/2025/11/4-Government-Wide-and-Fund-Financial-Statements-FY25.pdf), while its governmental activities had a net position of about **negative \$196.1 billion**. Nobody made a mistake. One page of the report explains the difference of about \$202 billion, and four lines explain most of it:

| New York City, June 30, 2025 | Billions |
|---|---:|
| Total fund balances, governmental funds | \$5.9 |
| Capital assets | 88.9 |
| Bonds and notes payable | (121.0) |
| Net OPEB liability (mostly retiree health care) | (96.4) |
| Net pension liability | (27.1) |
| Thirteen other lines, net | (46.4) |
| **Net position of governmental activities** | **(\$196.1)** |

The funds were not hiding the debt. They answer a different question: what the city has to spend in the near term.

The page also explains why **repaying bond principal** lowers fund balance and leaves net position where it was. Suppose a county has \$9,000,000 of fund balances and \$20,000,000 of bonds, and nothing else to reconcile, so its net position is a deficit of \$11,000,000. It then repays \$3,000,000 of principal. Fund balances fall to \$6,000,000 and the bonds to \$17,000,000, and net position is still a deficit of \$11,000,000. The reconciliation starts from a lower number and subtracts less.

### Deferred Inflows That Are Not Reconciling Items {/* #deferred-inflows-that-are-not-reconciling-items */}

Not every deferred inflow in a governmental fund's balance sheet belongs in the reconciliation. The test is whether the government-wide statements report the item differently.

**Unavailable revenue** does differ. A governmental fund recognizes revenue only when it is measurable and available, so taxes or grants receivable that will not be collected soon enough after year-end are offset by a deferred inflow. The accrual basis has no availability test, so the statement of activities has already reported the same amount as revenue, and the reconciliation adds it, as Grizzly County's does.

<Picture name="calendar" />

Deferred inflows that arise because a **time requirement** has not been met are deferred on both bases. Property taxes are the usual case. GASB 33 recognizes property tax revenue in the period for which the taxes are levied, so taxes levied for next year and collected in advance are a deferred inflow in the fund and in the statement of net position alike. An item reported the same way on both sides needs no reconciling line.

Two other facts often come with the data and need no line. A bill that is **due now** is already a liability in the funds. A **loan between two governmental funds** is a receivable in one and a payable in the other, so it cancels out within governmental activities.

For example, at June 30 Kodiak County's general fund reports \$300,000 of deferred inflows for current-year taxes it does not expect to collect within the availability period, and \$500,000 for next year's taxes collected in advance. The reconciliation adds the \$300,000. The \$500,000 stays a deferred inflow in the statement of net position, so it is not a reconciling item.

<MultipleChoice id="MCQ-BAR-01050">

At June 30, Year 2, its fiscal year-end, Polar County reports total governmental fund balances of \$5,000,000. Its deferred inflows of resources are \$400,000 of this year's property taxes, not expected to be collected within 60 days, and \$650,000 of taxes levied for the year beginning July 1, Year 2, and paid in advance. Governmental activities have capital assets of \$32,000,000, accumulated depreciation of \$12,000,000, and bonds payable of \$9,000,000. There are no other reconciling items. What amount should Polar report as net position of governmental activities?

- [o] \$16,400,000
  > \$5,000,000 + capital assets, net, of \$20,000,000 - bonds of \$9,000,000 + \$400,000 of unavailable revenue, which is revenue government-wide.
- \$16,650,000
  > This adds the advance collections instead of the unavailable revenue. Taxes levied for next year are a deferred inflow on both bases, while the uncollected current-year taxes are revenue government-wide.
- \$17,050,000
  > This adds both deferred inflows. Taxes levied for the next fiscal year have not met their time requirement, so they remain a deferred inflow in the statement of net position.
- \$28,400,000
  > This adds the capital assets at cost. Net position includes them net of accumulated depreciation, \$32,000,000 - \$12,000,000 = \$20,000,000.

Start with total fund balances, add capital assets net of accumulated depreciation (\$20,000,000), and subtract the bonds. Of the two deferred inflows, only the unavailable revenue is a reconciling item: the government-wide statements have no availability test, so the \$400,000 is revenue already earned. The \$650,000 was levied for a later period, so GASB 33 defers it on both bases. \$5,000,000 + \$20,000,000 - \$9,000,000 + \$400,000 = \$16,400,000.

```drawing
id: FIG-BAR-01044
# One of the two deferrals ends government-wide
text: A table. In the general fund, This year's, collected late: Deferred; Next year's, collected early: Deferred. Government-wide, This year's, collected late: Revenue; Next year's, collected early: Deferred. Adjustment, This year's, collected late: Add $400,000; Next year's, collected early: None.
table Property taxes | This year's, collected late | Next year's, collected early
- In the general fund | Deferred | Deferred
- Government-wide | __Revenue__ | Deferred
- (total) Adjustment | Add $400,000 | None
[phone]
table Property taxes | This year's | Next year's
- General fund | Deferred | Deferred
- Government-wide | __Revenue__ | Deferred
- (total) Adjustment | Add $400,000 | None
```

</MultipleChoice>

---

## Reconciling the Change in Fund Balances to the Change in Net Position {/* #reconciling-the-change-in-fund-balances-to-the-change-in-net-position */}

A parallel reconciliation converts the **net change in fund balances** for the year to the **change in net position** of governmental activities.

### Example: Operating Statement Reconciliation {/* #example-operating-statement-reconciliation */}

```statement
Grizzly County
Reconciliation of the Statement of Revenues, Expenditures, and Changes in Fund Balances to the Statement of Activities
Year Ended June 30, 20X5

| Amount
Net change in fund balances, total governmental funds | $1,800,000
Capital outlay reported as expenditures | 6,200,000
Depreciation expense | (3,400,000)
Book value of capital assets retired (no proceeds) | (250,000)
Bond proceeds reported as an other financing source | (4,000,000)
Principal repayments reported as expenditures | 2,800,000
Amortization of bond premium (reduces interest expense) | 120,000
Increase in accrued interest payable | (45,000)
Increase in compensated absences liability | (180,000)
Increase in net pension liability and related deferrals | (620,000)
Increase in revenues earned but not available | 315,000
Net revenue of internal service funds | 150,000
---
Change in net position of governmental activities | $2,890,000
===
```

Each line follows from the table at the top of the chapter. Capital outlay is added back because it is an expenditure but not an expense; depreciation is subtracted because it is an expense the funds never recorded. Bond proceeds are subtracted because they increase fund balance but are a liability, not revenue; principal payments are added back because they reduce a liability rather than being an expense. Premium amortization **increases** the change in net position because it reduces interest expense.

```drawing
id: FIG-BAR-00218
# Capital outlay drives the change for the year
text: Grizzly County's year ended June 30, 20X5, in thousands of dollars. Fund balances rose by 1,800, and net position by 2,890. Capital outlay adds 6,200, and depreciation takes off 3,400. Bonds take off a net 1,200, since 4,000 was borrowed and 2,800 of principal paid. The other items take off a net 510.
bridge h=400 max=9200
- (start) Change in the funds | 1800
- Capital outlay | +6200
- Depreciation | -3400
- Bonds, net | -1200
- Other, net | -510
- (total) Change in net position | 2890
small In thousands of dollars
[phone]
table Grizzly County's year | In thousands
- Change in the funds | $1,800
- Capital outlay | 6,200
- Depreciation | (3,400)
- Bonds, net of principal paid | (1,200)
- Other, net | (510)
- (total) Change in net position | $2,890
```

Three kinds of items are easy to get wrong:

- **A sale for cash.** When a capital asset is sold, the line is minus its book value, whether the sale was at a gain or at a loss. The line takes out the proceeds, which the funds recorded, and puts in the gain or loss, which they did not. Say that Polar County sells an old road grader with a book value of \$70,000:

  | | Sold for \$55,000 | Sold for \$90,000 |
  |---|---:|---:|
  | Increase in fund balance: the proceeds | \$55,000 | \$90,000 |
  | Change in net position: gain (loss) | (15,000) | 20,000 |
  | **Line in the reconciliation** | **\$(70,000)** | **\$(70,000)** |

- **Balances that carry over.** Use the change for the year, not the year-end balance, because net position at the beginning of the year already includes last year's. If accrued interest went from \$200,000 to \$250,000, the line is minus \$50,000. The sign can also turn around. If property taxes that were earned but not yet available fell from \$310,000 to \$170,000, the funds reported \$140,000 of revenue that the government-wide statements counted in an earlier year, so the line is minus \$140,000.
- **Items with no line.** An item that changes fund balance and net position by the same amount needs no adjustment: debt issuance costs (an expenditure in the funds and an expense government-wide), and taxes collected early for next year, which are revenue this year in neither. A transfer between two governmental funds has no line either, since it nets to zero in the total of the funds.

:::tip[Exam Tip]

Ask one question of every item: did it increase fund balance or net position more? If the funds recorded a decrease that is not an expense (capital outlay, debt principal), add it back. If the government-wide statements have an expense or liability increase the funds did not record (depreciation, accrued interest, compensated absences), subtract it.

:::

<MultipleChoice id="MCQ-BAR-01051">

Kodiak County's governmental funds report a net change in fund balances of \$3,200,000 for Year 2. Other information about its governmental activities for Year 2:

| Item | Amount |
|---|--:|
| Capital outlay reported as expenditures | \$3,000,000 |
| Depreciation expense | 1,100,000 |
| Proceeds of general obligation bonds issued | 2,500,000 |
| Principal repaid on general obligation bonds | 900,000 |
| Increase in interest accrued but not yet due | 60,000 |

What amount should Kodiak report as the change in net position of governmental activities for Year 2?

- \$440,000
  > This subtracts depreciation but does not add back the \$3,000,000 of capital outlay. The outlay reduced fund balance, but government-wide it bought an asset and is not an expense.
- \$1,640,000
  > This subtracts the principal repayment instead of adding it back. The funds already charged the \$900,000 as an expenditure; government-wide it only reduces a liability.
- \$2,540,000
  > This leaves out the principal repayment. The funds charged it as an expenditure, but it is not an expense, so the \$900,000 must be added back.
- [o] \$3,440,000
  > \$3,200,000 + \$3,000,000 capital outlay - \$1,100,000 depreciation - \$2,500,000 bond proceeds + \$900,000 principal - \$60,000 accrued interest.

Each reconciling item corrects something the funds treated differently from the accrual basis. Capital outlay (\$3,000,000) and principal repayments (\$900,000) reduced fund balance but are not expenses, so they are added back. Depreciation (\$1,100,000) and the increase in accrued interest (\$60,000) are expenses the funds never recorded, and the bond proceeds (\$2,500,000) increased fund balance but are a liability, not revenue, so all three are subtracted. \$3,200,000 + \$3,000,000 + \$900,000 - \$1,100,000 - \$60,000 - \$2,500,000 = \$3,440,000.

```drawing
id: FIG-BAR-01045
# Why each amount is added or subtracted
text: Spent, but not an expense: add: Capital outlay, $3,000,000; Bond principal, $900,000. An expense, but not spent: subtract: Depreciation, $1,100,000; Accrued interest, $60,000. Received, but not revenue: subtract: Bond proceeds, $2,500,000.
buckets
- Spent, but // not an expense: add
  - Capital outlay, $3,000,000
  - Bond principal, $900,000
- An expense, but // not spent: subtract
  - Depreciation, $1,100,000
  - Accrued interest, $60,000
- Received, but // not revenue: subtract
  - Bond proceeds, $2,500,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-01052">

Bear City's governmental funds report a net change in fund balances of \$1,500,000 for Year 2. During the year, the compensated absences liability of governmental activities decreased by \$90,000, the funds' deferred inflows for property taxes earned but not yet available decreased by \$120,000, and the General Fund transferred \$200,000 to the debt service fund. There are no other reconciling items. What amount should Bear report as the change in net position of governmental activities for Year 2?

- [o] \$1,470,000
  > \$1,500,000 + \$90,000 for the decrease in compensated absences - \$120,000 for revenue the funds recognized this year that was earned in earlier years.
- \$1,590,000
  > This leaves out the change in unavailable revenue. The funds recognized \$120,000 of revenue in Year 2 that the government-wide statements recognized when it was earned, in earlier years.
- \$1,670,000
  > This adds back the transfer. A transfer between two governmental funds nets to zero in total fund balances and is eliminated government-wide, so it is not a reconciling item.
- \$1,710,000
  > This adds the decrease in unavailable revenue. An increase in revenue earned but not available is added, so a decrease is subtracted.

Government-wide, compensated absences expense is the leave earned, while the funds record expenditures only for leave that has matured. Because employees used and were paid for more leave than they earned, fund expenditures exceeded the expense by \$90,000, which is added back. The \$120,000 of older property taxes became available and was recognized as revenue in the funds in Year 2, but the government-wide statements recognized it when it was earned, so it is subtracted. The transfer is inside governmental activities. \$1,500,000 + \$90,000 - \$120,000 = \$1,470,000.

```drawing
id: FIG-BAR-01046
# When an accrual falls, its adjustment turns around
text: A table. Older property taxes, In the funds: Revenue; Government-wide: Revenue before Year 2; Adjustment: -$120,000. Leave saved up earlier, In the funds: Expenditure; Government-wide: Expense before Year 2; Adjustment: +$90,000. Transfer between funds, In the funds: Out of one, into the other; Government-wide: Nothing; Adjustment: None.
table Year 2 | In the funds | Government-wide | Adjustment
- Older property taxes | Revenue | Revenue before Year 2 | -$120,000
- Leave saved up earlier | Expenditure | Expense before Year 2 | +$90,000
- Transfer between funds | Out of one, into the other | Nothing | None
[phone]
table Year 2 | In the funds | Adjustment
- Older taxes | Revenue now | -$120,000
- Older leave | Spent now | +$90,000
- Transfer | Out and in | None
small Government-wide, the taxes and the leave were counted when earned.
```

</MultipleChoice>

### Pension Contributions and Pension Expense {/* #pension-contributions-and-pension-expense */}

<Picture name="pension-nest-egg" />

The pension line in Grizzly County's reconciliation compresses two different measures into one number. A governmental fund's pension expenditure is the employer's contribution for the year, plus any change in contributions due and unpaid. The statement of activities reports pension expense measured under GASB 68, which follows the net pension liability and its deferrals and does not depend on how much the government paid. The reconciling item is the difference:

$$
\text{Reconciling item} = \text{Contributions reported as expenditures} - \text{Pension expense}
$$

Many governments show it as two lines, adding back the contributions and subtracting pension expense. When pension expense exceeds the contributions, as it did for Grizzly County, the item reduces the change in net position. When the contributions exceed pension expense, which often happens after strong investment returns, it increases it.

Contributions made after the measurement date do not change this. Government-wide they become a deferred outflow of resources rather than a reduction of the net pension liability, but they are still not pension expense, so the fund expenditure for them is still added back.

For example, Bear City's general fund contributes \$1,200,000 to its pension plan, and pension expense under GASB 68 is \$1,500,000. The reconciliation subtracts \$300,000. Had pension expense been \$1,000,000, it would add \$200,000.

<MultipleChoice id="MCQ-BAR-01053">

Kodiak County's governmental funds report a net change in fund balances of \$2,400,000 for Year 2, after pension expenditures equal to the \$900,000 of contributions paid. Pension expense for the government-wide statements is \$650,000, and the net pension liability at year-end is \$6,000,000. There are no other reconciling items. What amount should Kodiak report as the change in net position of governmental activities for Year 2?

- \$1,750,000
  > This subtracts pension expense without adding back the contributions. The funds already charged \$900,000 for pensions, so subtracting \$650,000 more counts pension cost twice.
- \$2,150,000
  > This subtracts the \$250,000 difference. When contributions exceed pension expense, the funds charged more for pensions than the statement of activities does, so the difference is added.
- \$2,400,000
  > This makes no pension adjustment, as if the contributions were the pension expense. Government-wide, pension expense is measured under GASB 68, not by the amount paid.
- [o] \$2,650,000
  > \$2,400,000 + \$900,000 of contributions reported as expenditures - \$650,000 of pension expense.

The funds report the \$900,000 contribution as the pension expenditure, while the statement of activities reports \$650,000 of pension expense under GASB 68. The reconciling item is the difference, \$900,000 - \$650,000 = \$250,000, and it is added because the funds charged more than the government-wide measure: \$2,400,000 + \$250,000 = \$2,650,000. The size of the net pension liability does not enter the calculation.

</MultipleChoice>

---

## The Conversion Worksheet {/* #the-conversion-worksheet */}

<Picture name="logbook" />

Many governments, and many exam simulations, use a worksheet. It starts with the governmental fund amounts, posts adjustments in journal-entry form, and ends with government-wide amounts. A typical layout has columns for the fund amounts, the capital asset adjustments, the long-term debt adjustments, other accrual adjustments, internal service fund adjustments, and the government-wide totals.

The worksheet entries for Grizzly County's year are below. Each one turns a modified accrual amount into its accrual equivalent.

**1. Capitalize current-year capital outlay.**

```journal
Dr. Capital Assets[a] 6,200,000
Cr. Expenditures (Capital Outlay)[xp] 6,200,000
```

**2. Record depreciation expense.**

```journal
Dr. Depreciation Expense[x] 3,400,000
Cr. Accumulated Depreciation[ca] 3,400,000
```

**3. Remove capital assets retired.** The assets cost \$650,000, had \$400,000 of accumulated depreciation, and were scrapped with no proceeds.

```journal
Dr. Accumulated Depreciation[ca] 400,000
Dr. Loss on Disposal of Capital Assets[lo] 250,000
Cr. Capital Assets[a] 650,000
```

**4. Replace bond proceeds with the liability.**

```journal
Dr. Other Financing Sources (Bond Proceeds)[ofs] 4,000,000
Cr. Bonds Payable[l] 4,000,000
```

**5. Replace principal expenditures with a reduction of the liability.**

```journal
Dr. Bonds Payable[l] 2,800,000
Cr. Expenditures (Debt Service, Principal)[xp] 2,800,000
```

**6. Accrue interest.**

```journal
Dr. Interest Expense[x] 45,000
Cr. Accrued Interest Payable[l] 45,000
```

**7. Amortize bond premium.**

```journal
Dr. Premium on Bonds Payable[l] 120,000
Cr. Interest Expense[x] 120,000
```

**8. Recognize revenue that was earned but not available.**

```journal
Dr. Deferred Inflows of Resources (Unavailable Revenue)[di] 315,000
Cr. Property Tax Revenue[r] 315,000
```

**9. Accrue the increase in compensated absences.**

```journal
Dr. Compensated Absences Expense[x] 180,000
Cr. Compensated Absences Payable[l] 180,000
```

The pension adjustment (\$620,000) and the internal service fund adjustment (\$150,000) are posted the same way, using the changes in the net pension liability, the related deferrals, and the internal service fund's balances.

<MultipleChoice id="MCQ-BAR-01054">

Bear City's debt service fund reported Year 2 expenditures of \$1,500,000 for bond principal and \$900,000 for interest that came due. Interest accrued but not yet due was \$40,000 higher at the end of Year 2 than at the beginning, and amortization of the bond discount for the year is \$60,000. What amount should Bear report as interest expense on long-term debt in its Year 2 government-wide statement of activities?

- \$880,000
  > This subtracts the discount amortization, as if it were a premium. Amortizing a discount increases interest expense.
- \$940,000
  > This leaves out the discount amortization. Government-wide, the discount is subtracted from the debt and amortized as an adjustment to interest expense.
- \$960,000
  > This leaves out the accrued interest. The funds record interest when it is due, but the accrual basis records it as it is incurred, so the \$40,000 increase is added.
- [o] \$1,000,000
  > \$900,000 of interest that came due + \$40,000 increase in accrued interest + \$60,000 of discount amortization.

The funds' interest expenditures of \$900,000 are converted to accrual-basis interest expense with two worksheet entries. The first accrues the \$40,000 increase in interest that is owed but not yet due. The second amortizes the discount, which increases interest expense (a premium would reduce it). \$900,000 + \$40,000 + \$60,000 = \$1,000,000. The \$1,500,000 of principal reduces bonds payable and is not an expense.

</MultipleChoice>

---

## Internal Service Fund Adjustments {/* #internal-service-fund-adjustments */}

<Picture name="truck-repair" />

Internal service funds are proprietary funds, but because they mainly serve governmental departments, they are reported with **governmental activities** in the government-wide statements. Three adjustments are needed:

1. **Add** the internal service fund's assets and liabilities (its net position) to governmental activities.
2. **Eliminate** the internal billings. The departments that were billed recorded the charges as expenditures, and the internal service fund recorded them as revenue; government-wide, both are removed so expenses are not counted twice.
3. **Allocate** the internal service fund's net income or loss back to the functions it billed, in proportion to what it charged each one. A profit means the departments were overcharged, so their expenses are reduced; a loss means they were undercharged, so their expenses are increased. This is often called the look-back adjustment.

After these steps, the expenses in the statement of activities reflect what the services actually cost: the internal service fund's own salaries, depreciation, and supplies, charged to the functions that used them.

```drawing
id: FIG-BAR-00219
# An internal service fund's profit goes back
text: The departments pay an internal service fund for its services. Those bills are eliminated government-wide. If the fund made a profit, the departments were overcharged, so the profit goes back to them as lower expenses, in proportion to what each was billed. A loss raises their expenses in the same way.
svg h=296
<picture name="government" x="180" y="180" width="220" height="180" /><text x="180" y="236" text-anchor="middle" font-weight="500">Departments</text>
<picture name="workshop" x="1500" y="180" width="230" height="180" /><text x="1500" y="236" text-anchor="middle" font-weight="500"><tspan x="1500">Internal service</tspan><tspan x="1500" dy="44">fund</tspan></text>
<arrow x="380" y="10" width="920" height="84" class="gray" text="Payments for services" />
<arrow x="380" y="124" width="920" height="84" class="green" way="back" text="Any profit, by share of the bills" />
[phone]
svg h=480 w=760
<picture name="government" x="130" y="150" width="190" height="150" /><text x="130" y="204" text-anchor="middle" font-weight="500">Departments</text>
<picture name="workshop" x="610" y="150" width="190" height="150" /><text x="610" y="204" text-anchor="middle" font-weight="500"><tspan x="610">Internal service</tspan><tspan x="610" dy="44">fund</tspan></text>
<arrow x="0" y="280" width="760" height="86" class="gray" text="Payments for services" />
<arrow x="0" y="386" width="760" height="86" class="green" way="back" text="Any profit, by share of the bills" />
```

For example, Polar County's repair garage is an internal service fund. In its first year, it billed the county's departments \$500,000 for repairs that cost it \$450,000, a profit of \$50,000. The profit goes back to the departments by their share of the bills:

| Department | Billed | Share | Profit returned | Actual cost of the repairs |
|---|---:|---:|---:|---:|
| Police | \$400,000 | 80% | \$(40,000) | \$360,000 |
| Parks | 100,000 | 20% | (10,000) | 90,000 |
| **Total** | **\$500,000** | **100%** | **\$(50,000)** | **\$450,000** |

If the police department's expenditures in the funds were \$3,000,000, including the garage's bills, the government-wide amount is \$3,000,000 - \$40,000 = \$2,960,000, before any other adjustments. Had the repairs cost the garage \$530,000, its \$30,000 loss would be added to the departments' expenses instead: \$24,000 to police and \$6,000 to parks.

<MultipleChoice id="MCQ-BAR-01055">

Grizzly County's fleet fund, an internal service fund, serves only governmental departments. In Year 2 it billed the public safety function \$600,000 and the public works function \$400,000, and its own costs of providing those services were \$900,000. Before any internal service fund adjustments, public works expenses, including the \$400,000 billed by the fleet fund, total \$5,000,000. What amount should Grizzly report as public works expenses in its Year 2 government-wide statement of activities?

- \$4,600,000
  > This removes the \$400,000 billing without charging public works any of the fleet fund's actual costs. The look-back adjustment leaves the function's share of those costs in its expenses.
- \$4,900,000
  > This assigns the fleet fund's whole \$100,000 profit to public works. The profit is allocated back in proportion to the billings, and public works received 40% of them.
- [o] \$4,960,000
  > The fleet fund made a \$100,000 profit on \$1,000,000 of billings. Public works' 40% share, \$40,000, reduces its expenses: \$5,000,000 - \$40,000.
- \$5,000,000
  > This leaves the billing as charged. Because the fleet fund's charges exceeded its costs, public works was overcharged, and the look-back adjustment reduces its expenses.

Government-wide, the fleet fund's internal billings are eliminated and its profit or loss is allocated back to the functions it served, so each function's expenses reflect the actual cost of the services it used. The fund billed \$1,000,000 and spent \$900,000, a \$100,000 profit, which means the departments were overcharged. Allocated in proportion to the billings, public works' share is \$100,000 × 40% = \$40,000, so its expenses are \$5,000,000 - \$40,000 = \$4,960,000. Public safety's expenses fall by the other \$60,000.

```drawing
id: FIG-BAR-01047
# The profit goes back in the same 60-40 split
text: Bars to compare. What the fleet fund billed: $1,000,000: $600,000 (public safety) and $400,000 (public works). The $100,000 that was not needed for its costs: $60,000 (public safety) and $40,000 (public works: off its expenses).
stack max=1000000 What the fleet fund billed: $1,000,000
- gray 600000 $600,000 ;; Public safety
- green 400000 $400,000 ;; Public works
stack max=100000 The $100,000 that was not needed for its costs
- gray 60000 $60,000 ;; Public safety
- green 40000 $40,000 ;; Public works: off its expenses
```

</MultipleChoice>

---

## Summary {/* #summary */}

| Conversion item | Effect on Net Position (from Fund Balance) | Effect on Change in Net Position (from Change in Fund Balances) |
|---|---|---|
| **Capital assets and depreciation** | **Add** net capital assets (cost - accumulated depreciation) | **Add** capital outlay expenditures; **subtract** depreciation expense; replace sales proceeds with book gain/loss |
| **General long-term debt** | **Subtract** bonds, notes, lease/SBITA liabilities, and unamortized premiums (**add** discounts) | **Subtract** debt issuance OFS; **add** principal retirement expenditures; adjust for premium/discount amortization |
| **Accrued interest and long-term accruals** | **Subtract** accrued interest payable, compensated absences, claims, and net pension/OPEB liabilities (net of related deferrals) | Adjust by the net year-over-year change in those accrued liabilities and deferrals |
| **Unavailable revenue** | **Add** deferred inflows for revenues earned but not available under modified accrual | Add or subtract the net change in unavailable revenue during the period |
| **Internal service funds** | **Add** ISF net position (usually to governmental activities) and eliminate interfund balances | **Add** ISF net income/loss and eliminate internal profit on charges to governmental funds |

---

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-BAR-01056">

On July 1, Year 2, Bear City's general fund bought a street sweeper for \$300,000 in cash. The sweeper has a 10-year useful life and no salvage value, and the city depreciates it by the straight-line method from the date of purchase. The city's fiscal year ends December 31. By what amounts does the purchase reduce the general fund's fund balance and the net position of governmental activities for Year 2, respectively?

- \$15,000; \$15,000
  > The fund balance amount treats the general fund as if it capitalized and depreciated the sweeper. A governmental fund reports the full cost as a capital outlay expenditure in the year of purchase.
- [o] \$300,000; \$15,000
  > The fund charges the full cost as capital outlay. Government-wide, the sweeper is an asset, and only six months of depreciation (\$300,000 ÷ 10 × 6/12) reduces net position.
- \$300,000; \$30,000
  > The net position amount charges a full year of depreciation. The sweeper was in service for only the last six months of Year 2.
- \$300,000; \$300,000
  > The net position amount treats the purchase as an expense. Government-wide, cash is exchanged for a capital asset of equal value, and only depreciation reduces net position.

Governmental funds measure current financial resources, so spending \$300,000 of cash on the sweeper is a \$300,000 capital outlay expenditure, and fund balance falls by that amount. The government-wide statements measure economic resources: cash goes down and capital assets go up by the same amount, and net position falls only by depreciation, \$300,000 ÷ 10 × 6/12 = \$15,000. In the reconciliation, the \$300,000 of capital outlay is added back and the \$15,000 of depreciation is subtracted.

```drawing
id: FIG-BAR-01048
# The fund lost $300,000, and the city as a whole only $15,000
text: Bars to compare. Fund balance: cash is gone: $300,000 (expenditure). Net position: most of it is a sweeper now: $15,000 (half a year of depreciation). The other $285,000 is the sweeper's carrying amount.
stack max=300000 Fund balance: cash is gone
- dark 300000 $300,000 ;; Expenditure
stack max=300000 Net position: most of it is a sweeper now
- green 15000 $15,000 ;; Half a year of depreciation
- (hatch) 285000
small The other $285,000 is the sweeper's carrying amount.
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-01057">

In December, Year 2, Bear City settled a lawsuit for \$500,000, payable \$100,000 on December 31, Year 2, and \$400,000 on March 1, Year 3. The first installment had not been paid at year-end. A \$250,000 loss on a second lawsuit is reasonably possible but not probable. In its December 31, Year 2, reconciliation of total governmental fund balances to net position of governmental activities, what amount should Bear City subtract for these lawsuits?

- \$0
  > This assumes the general fund reports the whole settlement as a liability. A governmental fund reports a claim only to the extent it has matured, so the installment due in Year 3 is left to the government-wide statements.
- \$100,000
  > This subtracts the installment that was due at year-end. That amount has matured, so the general fund already reports it as a liability, and fund balance already reflects it.
- [o] \$400,000
  > The installment due in Year 3 had not matured at year-end, so it is a general long-term liability that only the government-wide statements report.
- \$500,000
  > This subtracts the whole settlement. The \$100,000 that matured at year-end is already a fund liability, so subtracting it again counts it twice.

The reconciliation subtracts liabilities that the governmental funds leave out. A governmental fund reports claims and judgments only to the extent they have matured, so the \$100,000 due on December 31 is a fund liability and is already reflected in fund balance. The \$400,000 due on March 1, Year 3, is reported only in the government-wide statements, so it is subtracted. The second lawsuit is not recognized on either basis, because a loss is not probable; it is disclosed instead.

```drawing
id: FIG-BAR-01049
# The fund has only what was due by year-end
text: A timeline. December 31: $100,000 due: a fund liability already. March 1: $400,000 due: subtract it. A period: Owed, but not yet matured.
timeline 0..2
- 0 w=560 December 31 ;; $100,000 due: a fund liability already
- 2 w=560 March 1 ;; $400,000 due: __subtract it__
- span gray 0..2 Owed, but not yet matured
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-01058">

Grizzly County reports total governmental fund balances of \$4,000,000 at December 31, Year 2. Additional information about its governmental activities at that date:

| Item | Amount |
|---|--:|
| Capital assets, at cost | \$26,000,000 |
| Accumulated depreciation | 9,000,000 |
| General obligation bonds payable, at face | 10,000,000 |
| Unamortized discount on the bonds | 250,000 |
| Lease liability for office equipment | 1,200,000 |
| Interest accrued on the bonds, not due until January 1, Year 3 | 150,000 |

What amount should Grizzly report as net position of governmental activities in its December 31, Year 2, government-wide statement of net position?

- \$9,400,000
  > This subtracts the discount as if it were added to the debt, like a premium. A discount reduces the carrying amount of the bonds, so it is added in the reconciliation.
- [o] \$9,900,000
  > \$4,000,000 + \$17,000,000 of capital assets, net - \$9,750,000 of bonds net of the discount - \$1,200,000 lease liability - \$150,000 accrued interest.
- \$10,050,000
  > This leaves out the accrued interest. The funds record interest when it is due, but the accrual basis records it as it is incurred, so the \$150,000 is a liability at year-end.
- \$18,900,000
  > This adds the capital assets at cost. Net position includes them net of accumulated depreciation, \$26,000,000 - \$9,000,000 = \$17,000,000.

Add capital assets net of accumulated depreciation (\$17,000,000). Subtract the bonds at their carrying amount (\$10,000,000 - \$250,000 = \$9,750,000), the lease liability, and the accrued interest, none of which the funds report. \$4,000,000 + \$17,000,000 - \$9,750,000 - \$1,200,000 - \$150,000 = \$9,900,000.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-01059">

Grizzly County's governmental funds report a net change in fund balances of \$2,500,000 for Year 2. Other information about its governmental activities for Year 2:

| Item | Amount |
|---|--:|
| Capital outlay reported as expenditures | \$1,800,000 |
| Depreciation expense | 1,100,000 |
| Cost of a building demolished during the year, with no proceeds | 900,000 |
| Accumulated depreciation on the demolished building | 600,000 |
| Amortization of the premium on general obligation bonds | 50,000 |
| Increase in interest accrued but not yet due | 20,000 |

What amount should Grizzly report as the change in net position of governmental activities for Year 2?

- \$2,830,000
  > This subtracts the premium amortization. Amortizing a premium reduces interest expense, so it increases the change in net position.
- [o] \$2,930,000
  > \$2,500,000 + \$1,800,000 - \$1,100,000 - \$300,000 book value of the building + \$50,000 premium amortization - \$20,000 accrued interest.
- \$2,970,000
  > This adds the increase in accrued interest. Interest that has accrued but is not yet due is an expense the funds did not record, so it is subtracted.
- \$3,230,000
  > This leaves out the demolition. The funds recorded nothing, because no resources came in or went out, but government-wide the building's \$300,000 book value is a loss.

The demolition removes a building with a book value of \$900,000 - \$600,000 = \$300,000, a loss the funds never record, so it is subtracted. Capital outlay is added back and depreciation subtracted, the premium amortization is added because it reduces interest expense, and the increase in accrued interest is subtracted. \$2,500,000 + \$1,800,000 - \$1,100,000 - \$300,000 + \$50,000 - \$20,000 = \$2,930,000.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-01060">

In Year 2, Bear City's fleet fund, an internal service fund, billed its only customers, the public safety and public works functions, \$300,000 each for services that cost it \$640,000. Public safety's expenditures in the governmental funds were \$8,000,000, including the fleet fund's billing and \$700,000 of capital outlay for police vehicles, and depreciation on its capital assets was \$450,000. There are no other adjustments. What amount should Bear report as public safety expenses in its Year 2 government-wide statement of activities?

- [o] \$7,770,000
  > \$8,000,000 - \$700,000 capital outlay + \$450,000 depreciation + \$20,000, public safety's half of the fleet fund's \$40,000 loss.
- \$7,790,000
  > This charges public safety with the fleet fund's whole \$40,000 loss. The loss is allocated in proportion to the billings, and public safety received half of them.
- \$8,020,000
  > This keeps the \$700,000 of capital outlay as an expense and records no depreciation. Government-wide, the vehicles are capitalized, and depreciation is the expense.
- \$8,470,000
  > This adds depreciation without removing the \$700,000 of capital outlay. The outlay bought assets, so government-wide it is not an expense.

Start with the funds' \$8,000,000. Remove the \$700,000 of capital outlay and add \$450,000 of depreciation. Then apply the look-back adjustment: the fleet fund billed \$600,000 for services that cost \$640,000, a \$40,000 loss, which means the departments were undercharged. Public safety received half of the billings, so its expenses rise by \$20,000. \$8,000,000 - \$700,000 + \$450,000 + \$20,000 = \$7,770,000.

```drawing
id: FIG-BAR-01050
# From what public safety spent to what it cost
text: A running total: Expenditures, $8,000,000; police vehicles, minus $700,000; depreciation, plus $450,000; fleet fund's loss, half, plus $20,000; expenses, $7,770,000.
bridge h=360 min=7000000 $
- (start) Expenditures | 8000000
- Police // vehicles | -700000
- Depreciation | +450000
- Fleet fund's // loss, half | +20000
- (total) Expenses | 7770000
small The columns start at $7,000,000.
[phone]
table | Amount
- Expenditures | $8,000,000
- Police vehicles | (700,000)
- Depreciation | 450,000
- Fleet fund's loss, half | 20,000
- (total) Expenses | $7,770,000
```

</MultipleChoice>
