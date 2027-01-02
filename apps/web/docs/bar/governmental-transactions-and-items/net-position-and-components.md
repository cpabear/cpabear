---
uid: bar-net-position-and-components
description: "Net investment in capital assets, restricted, and unrestricted net position, with examples. Free BAR chapter with practice questions."
---

# Net Position and Components

<Picture name="city-net-worth" />

**Net position** is what is left when a government's obligations are subtracted from its resources, measured on the economic resources measurement focus and accrual basis. It is the bottom line of the government-wide statement of net position and of each proprietary fund. Like fund balance, a single total says little on its own, so GASB requires it to be split into three components: **net investment in capital assets**, **restricted**, and **unrestricted**.

The BAR blueprint asks you to calculate all three and to prepare the related journal entries. This chapter defines each component, works through the calculation of net investment in capital assets (where most exam errors occur), explains why unrestricted net position is often negative, and ends with a full calculation. It also covers how GASB 100 reports restatements of beginning net position.

---

## Net Position vs. Fund Balance {/* #net-position-vs-fund-balance */}

| | Net position | Fund balance |
|---|---|---|
| **Appears in** | Government-wide statement of net position; proprietary and fiduciary fund statements | Governmental fund balance sheets |
| **Measurement focus and basis** | Economic resources, accrual | Current financial resources, modified accrual |
| **Includes capital assets and long-term debt?** | Yes | No |
| **Components** | Net investment in capital assets, restricted, unrestricted | Nonspendable, restricted, committed, assigned, unassigned |

The equation is:

$$
\text{Net Position} = \text{Assets} + \text{Deferred Outflows of Resources} - \text{Liabilities} - \text{Deferred Inflows of Resources}
$$

Deferred outflows of resources (a consumption of resources that applies to a future period) increase net position. Deferred inflows of resources (an acquisition of resources that applies to a future period) decrease it. Neither is an asset or a liability.

<MultipleChoice id="MCQ-BAR-01061">

Polar County reports the following for its governmental activities at December 31, Year 2:

| Item | Amount |
|---|--:|
| Total assets | \$90,000,000 |
| Deferred outflows of resources related to pensions | 4,000,000 |
| Total liabilities | 60,000,000 |
| Deferred inflows of resources: property taxes levied for Year 3 | 2,000,000 |
| Deferred inflows of resources related to pensions | 1,500,000 |
| Total fund balances of the governmental funds | 15,000,000 |

What amount should Polar report as total net position of governmental activities in its December 31, Year 2, statement of net position?

- \$22,500,000
  > This subtracts the deferred outflows. A deferred outflow is a consumption of resources that applies to a future period, and it increases net position.
- \$26,500,000
  > This leaves out the deferred outflows because they are not assets. They are not, but they still increase net position.
- [o] \$30,500,000
  > \$90,000,000 + \$4,000,000 - \$60,000,000 - \$2,000,000 - \$1,500,000.
- \$34,000,000
  > This leaves out the deferred inflows because they are not liabilities. They are not, but they still decrease net position.

Net position equals assets plus deferred outflows of resources less liabilities and deferred inflows of resources: \$90,000,000 + \$4,000,000 - \$60,000,000 - (\$2,000,000 + \$1,500,000) = \$30,500,000. The governmental funds' \$15,000,000 of fund balances is measured on a different basis and does not enter the calculation.

```drawing
id: FIG-BAR-01195
# Deferrals count on both sides of net position
text: Bars to compare. Assets and deferred outflows: $90,000,000 (assets) and $4,000,000 (outflows). What comes off, and what is left: $60,000,000 (liabilities), $30,500,000 (net position) and $3,500,000 (inflows).
stack max=94000000 Assets and deferred outflows
- gray 90000000 $90,000,000 ;; Assets
- dark 4000000 $4,000,000 ;; Outflows
stack max=94000000 What comes off, and what is left
- gray 60000000 $60,000,000 ;; Liabilities
- green 30500000 $30,500,000 ;; Net position
- dark 3500000 $3,500,000 ;; Inflows
```

</MultipleChoice>

---

## Net Investment in Capital Assets {/* #net-investment-in-capital-assets */}

### The Idea {/* #the-idea */}

<Picture name="new-bridge" />

This component shows how much of net position is tied up in capital assets after taking away what the government still owes on them. A city with \$40 million of roads and buildings (net of depreciation) and \$25 million of debt that paid for them has \$15 million invested in capital assets, net of the related debt.

### The Rule {/* #the-rule */}

Net investment in capital assets is:

- Capital assets, net of accumulated depreciation and amortization,
- **less** the outstanding balances of bonds, notes, leases, and other borrowings **attributable to acquiring, constructing, or improving those assets** (including unamortized premiums and discounts), and
- **plus or minus** deferred outflows and inflows of resources attributable to those assets or that debt, such as a deferred loss or gain on refunding capital-related debt.

The tricky part is **unspent debt proceeds**. If a government borrows \$5 million to build a courthouse and has spent only \$4.2 million by year-end, the \$800,000 still in the bank is not a capital asset. The portion of the debt attributable to those unspent proceeds is therefore **left out** of net investment in capital assets. Instead, that portion of the debt is placed in the **same component as the unspent cash**, usually restricted (because bond covenants restrict the proceeds to construction). There, the cash and the debt offset.

In formula form:

$$
\text{NICA} = \text{Capital Assets, net} - (\text{Capital-Related Debt} - \text{Debt Attributable to Unspent Proceeds}) \pm \text{Related Deferrals}
$$

| Counts as capital-related debt | Does not count |
|---|---|
| Bonds and notes issued to build or buy capital assets | Debt issued for operations or to cover a deficit |
| Lease and subscription liabilities | Pension obligation bonds |
| Unamortized premiums and discounts on that debt | Debt issued for capital assets the government does not own (for example, county debt that built schools owned by a separate school district) |
| | The portion attributable to unspent proceeds |

<MultipleChoice id="MCQ-BAR-01062">

Grizzly County reports the following for its governmental activities at December 31, Year 2:

| Item | Amount |
|---|--:|
| Capital assets, net of accumulated depreciation, including right-to-use lease assets | \$45,000,000 |
| General obligation bonds issued to build county roads; all proceeds spent | 20,000,000 |
| Lease liabilities for office space | 3,000,000 |
| General obligation bonds issued to build schools owned by Grizzly School District, a separate government | 8,000,000 |
| Notes issued to cover an operating deficit | 1,000,000 |
| Deferred inflow of resources: gain on refunding of the road bonds | 200,000 |

What amount should Grizzly report as net investment in capital assets in its December 31, Year 2, statement of net position?

- [o] \$21,800,000
  > \$45,000,000 less the road bonds (\$20,000,000), the lease liabilities (\$3,000,000), and the deferred gain on refunding the road bonds (\$200,000).
- \$22,000,000
  > This leaves out the deferred gain on refunding. Deferred inflows attributable to capital-related debt are part of net investment in capital assets, and a deferred inflow reduces it.
- \$22,200,000
  > This adds the deferred gain on refunding. A deferred inflow of resources reduces net position, so it is subtracted, the opposite of a deferred loss on refunding.
- \$24,800,000
  > This leaves out the lease liabilities. Lease liabilities finance the right-to-use assets included in capital assets, so they are capital-related debt.

Net investment in capital assets is capital assets, net, less capital-related debt, plus or minus related deferrals: \$45,000,000 - \$20,000,000 - \$3,000,000 - \$200,000 = \$21,800,000. The school bonds financed assets the county does not own, and the deficit notes financed operations, so neither is capital-related; both reduce unrestricted net position.

```drawing
id: FIG-BAR-01196
# Only debt behind the county's own assets comes off
text: Comes off capital assets: Road bonds, $20,000,000; Office leases, $3,000,000; Refunding gain, $200,000. Goes to unrestricted: Bonds for another government's schools; Notes for a deficit.
buckets
- Comes off capital assets
  - Road bonds, $20,000,000
  - Office leases, $3,000,000
  - Refunding gain, $200,000
- Goes to unrestricted
  - Bonds for another // government's schools
  - Notes for a deficit
```

</MultipleChoice>

### Example: Calculating NICA {/* #example-calculating-nica */}

Bear City reports:

| Item | Amount |
|---|--:|
| Capital assets, at cost | \$50,000,000 |
| Accumulated depreciation | 18,000,000 |
| Bonds payable, all issued for capital projects | 22,000,000 |
| Unamortized premium on those bonds | 400,000 |
| Unspent bond proceeds (restricted for construction) | 3,500,000 |
| Deferred outflow: loss on refunding of capital-related bonds | 600,000 |

$$
\text{Capital Assets, net} = \$50{,}000{,}000 - \$18{,}000{,}000 = \$32{,}000{,}000
$$

$$
\text{Debt in NICA} = \$22{,}000{,}000 + \$400{,}000 - \$3{,}500{,}000 = \$18{,}900{,}000
$$

$$
\text{NICA} = \$32{,}000{,}000 - \$18{,}900{,}000 + \$600{,}000 = \$13{,}700{,}000
$$

The \$3,500,000 of debt that was left out goes to restricted net position, where it offsets the \$3,500,000 of restricted cash. The net effect of the unspent proceeds on restricted net position is zero.

```drawing
id: FIG-BAR-00220
# What the city still owes comes off its capital assets
text: Bear City's net investment in capital assets, in thousands of dollars. Capital assets, net of depreciation, are 32,000. The bonds and their premium take off 22,400. The debt behind the unspent proceeds is left out, which adds back 3,500, and the deferred loss on refunding adds 600. The result is 13,700.
bridge h=380 max=34000
- (start) Capital assets, net | 32000
- Bonds and premium | -22400
- Unspent proceeds | +3500
- Refunding loss | +600
- (total) Net investment | 13700
small In thousands of dollars
[phone]
table Bear City | In thousands
- Capital assets, net | $32,000
- Bonds and premium | (22,400)
- Unspent proceeds | 3,500
- Loss on refunding | 600
- (total) Net investment | $13,700
```

<MultipleChoice id="MCQ-BAR-01063">

Grizzly County reports the following for its governmental activities at December 31, Year 2:

| Item | Amount |
|---|--:|
| Capital assets, net of accumulated depreciation | \$60,000,000 |
| Bonds payable, issued to build capital assets | 30,000,000 |
| Unamortized premium on those bonds | 1,000,000 |
| Unspent proceeds of those bonds, restricted for construction | 4,000,000 |
| Pension obligation bonds payable | 5,000,000 |
| Deferred outflow of resources: loss on refunding of capital-related bonds | 500,000 |

What amount should Grizzly report as net investment in capital assets in its December 31, Year 2, statement of net position?

- \$28,500,000
  > This also subtracts the pension obligation bonds. That debt paid for pension contributions, not capital assets, so it reduces unrestricted net position instead.
- \$29,500,000
  > This subtracts all of the capital bonds, including the \$4,000,000 attributable to unspent proceeds. That part of the debt goes with the unspent cash, usually into restricted net position.
- \$33,000,000
  > This leaves out the deferred loss on refunding. Deferred outflows and inflows attributable to capital-related debt are part of net investment in capital assets.
- [o] \$33,500,000
  > \$60,000,000 - (\$30,000,000 + \$1,000,000 - \$4,000,000) + \$500,000 = \$33,500,000.

Net investment in capital assets is capital assets net of accumulated depreciation, less the capital-related debt (with its unamortized premium) attributable to those assets, plus or minus the related deferred outflows and inflows. Because \$4,000,000 of the bond proceeds has not yet been spent on capital assets, the debt attributable to capital assets is \$30,000,000 + \$1,000,000 - \$4,000,000 = \$27,000,000. So net investment in capital assets is \$60,000,000 - \$27,000,000 + \$500,000 = \$33,500,000. The pension obligation bonds are not capital-related debt.

</MultipleChoice>

### Mixed-Purpose Debt and Refunding Bonds {/* #mixed-purpose-debt-and-refunding-bonds */}

<Picture name="one-bond-two-projects" />

Debt is capital-related because of what the borrowed money paid for, not because of the kind of debt it is or how it will be repaid. Two common cases follow from that.

**One issue, several purposes.** Governments often sell a single bond issue to finance several things. Only the portion attributable to acquiring, constructing, or improving capital assets is capital-related. If Grizzly County sells \$10,000,000 of general obligation bonds and spends \$8,000,000 on a new jail and \$2,000,000 on a legal settlement, only the \$8,000,000 reduces net investment in capital assets. The other \$2,000,000 bought no capital asset, so it reduces unrestricted net position, like the deficit notes and pension obligation bonds above.

**Refunding bonds.** When a government issues new bonds to pay off old ones, the new bonds take the character of the debt they refund. Bonds that refund capital-related bonds are capital-related, even though their proceeds went to the old bondholders rather than into a building: the building is still financed by debt, now in a different form. Bonds that refund pension obligation bonds are not capital-related. A deferred loss or gain on refunding capital-related debt (see [Refundings Paid from Existing Resources](../governmental-financial-statements/governmental-funds-financial-statements.md#refundings-paid-from-existing-resources)) goes into net investment in capital assets along with the new debt, as in the example above.

Both cases come down to the same question: what did the money ultimately pay for?

<MultipleChoice id="MCQ-BAR-01064">

Polar County reports the following for its governmental activities at December 31, Year 2:

| Item | Amount |
|---|--:|
| Capital assets, net of accumulated depreciation, including right-to-use lease assets | \$40,000,000 |
| General obligation bonds issued in Year 1; \$9,000,000 of the proceeds built a jail and \$3,000,000 paid a legal settlement, and no principal has been repaid | 12,000,000 |
| Lease liabilities for office space | 2,000,000 |
| Compensated absences liability | 1,500,000 |

What amount should Polar report as net investment in capital assets in its December 31, Year 2, statement of net position?

- \$26,000,000
  > This subtracts the whole bond issue. The \$3,000,000 that paid the legal settlement bought no capital asset, so that part of the debt reduces unrestricted net position instead.
- [o] \$29,000,000
  > \$40,000,000 less the \$9,000,000 of bonds that built the jail and the \$2,000,000 of lease liabilities.
- \$31,000,000
  > This leaves out the lease liabilities. They finance the right-to-use assets included in capital assets, so they are capital-related debt.
- \$38,000,000
  > This subtracts none of the bonds, as if general obligation bonds repaid from taxes could not be capital-related. What matters is what the proceeds paid for, not how the debt is repaid.

Only the portion of a bond issue attributable to acquiring, constructing, or improving capital assets is capital-related debt. Net investment in capital assets is \$40,000,000 - \$9,000,000 - \$2,000,000 = \$29,000,000. The \$3,000,000 of bonds that paid the settlement and the compensated absences liability have no related capital asset, so they reduce unrestricted net position.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-01065">

Bear City reports the following for its governmental activities at December 31, Year 2. The city has no other capital-related debt.

| Item | Amount |
|---|--:|
| Capital assets, net of accumulated depreciation | \$50,000,000 |
| Refunding bonds issued in Year 2 to retire the bonds that had financed the city's courthouse | 18,000,000 |
| Refunding bonds issued in Year 2 to retire pension obligation bonds | 4,000,000 |
| Deferred outflow of resources: loss on the courthouse bond refunding | 700,000 |

What amount should Bear City report as net investment in capital assets in its December 31, Year 2, statement of net position?

- \$28,700,000
  > This also subtracts the bonds that refunded the pension obligation bonds. Refunding bonds take the character of the debt they retire, and pension obligation bonds are not capital-related.
- \$31,300,000
  > This subtracts the deferred loss on refunding. A deferred outflow attributable to capital-related debt increases net investment in capital assets.
- [o] \$32,700,000
  > \$50,000,000 less the \$18,000,000 of bonds that refunded the courthouse bonds, plus the \$700,000 deferred loss on that refunding.
- \$50,000,000
  > This treats all of the refunding bonds as unrelated to capital assets because their proceeds retired old bonds. Bonds that refund capital-related debt are capital-related, and so is the deferred loss on the refunding.

Refunding bonds take the character of the debt they refund. The courthouse refunding bonds are capital-related, and the deferred loss on that refunding is a deferred outflow attributable to capital-related debt: \$50,000,000 - \$18,000,000 + \$700,000 = \$32,700,000. The bonds that refunded the pension obligation bonds financed no capital asset, so they reduce unrestricted net position.

```drawing
id: FIG-BAR-01197
# New bonds count as the old ones they retired did
text: A table. $18,000,000, The old bonds paid for: The courthouse; Off capital assets?: Yes. $4,000,000, The old bonds paid for: Pensions; Off capital assets?: No.
table Refunding bonds | The old bonds paid for | Off capital assets?
- $18,000,000 | The courthouse | Yes
- $4,000,000 | Pensions | __No__
[phone]
table Old bonds for | New bonds | Count?
- The courthouse | $18,000,000 | Yes
- Pensions | $4,000,000 | __No__
```

</MultipleChoice>

---

## Restricted Net Position {/* #restricted-net-position */}

<Picture name="locked-files" />

Net position is **restricted** when its use is constrained by:

1. **External parties**: creditors (through debt covenants), grantors, contributors, or the laws and regulations of other governments, or
2. **Law through constitutional provisions or enabling legislation**: a law the government itself passes that creates a revenue and legally requires it to be used for a specific purpose.

| Source | Example |
|---|---|
| Creditors | Debt service reserve required by a bond covenant |
| Grantors | Unspent federal highway grant restricted to road construction |
| Other governments' laws | State law requiring motor fuel tax to be spent on transportation |
| Enabling legislation | A city ordinance that levies a hotel tax and legally dedicates it to tourism promotion |
| Constitutional provision | A state constitution requiring lottery proceeds to fund education |

Restricted net position is the restricted assets **less** the liabilities that will be paid from them. When a permanent endowment or permanent fund is involved, restricted net position is shown in two parts: **expendable** and **nonexpendable**.

:::warning[Key Distinction]

Restricted net position is narrower than the combination of restricted, committed, and assigned fund balance. Constraints that the government's own governing body imposes and can remove (committed and assigned fund balance) are **not** restrictions of net position. Those amounts are part of unrestricted net position. Board designations are never shown as restricted.

:::

When both restricted and unrestricted resources are available for the same expense, which is used first is a **policy choice**, and the policy is disclosed in the notes. The same is true for fund balance: GASB 54 sets a default order only among committed, assigned, and unassigned amounts, not between restricted and unrestricted ones.

<MultipleChoice id="MCQ-BAR-01066">

Bear City's governmental activities report the following at December 31, Year 2:

| Item | Amount |
|---|--:|
| Unspent federal grant, restricted by the grantor to road repairs | \$800,000 |
| Unspent motor fuel tax collections that state law requires be spent on transportation | 500,000 |
| Hotel tax collections that the ordinance levying the tax legally requires be spent on tourism | 300,000 |
| Cash the city council committed by ordinance to a future park | 600,000 |
| Unspent proceeds of capital-related bonds, restricted to construction | 2,000,000 |
| Accounts payable to be paid from the federal grant | 150,000 |

The bonds whose proceeds are unspent remain outstanding, and no liabilities other than the accounts payable will be paid from these resources. What amount should Bear City report as restricted net position in its December 31, Year 2, statement of net position?

- [o] \$1,450,000
  > The grant (\$800,000 less the \$150,000 payable from it), the motor fuel tax (\$500,000), and the hotel tax (\$300,000). The unspent bond proceeds are offset by the debt attributable to them.
- \$1,600,000
  > This does not subtract the \$150,000 of accounts payable. Restricted net position is restricted assets less the liabilities that will be paid from them.
- \$2,050,000
  > This adds the \$600,000 the council committed to the park. A constraint the government's own governing body can remove is not a restriction, so that amount is unrestricted net position.
- \$3,450,000
  > This counts the \$2,000,000 of unspent bond proceeds without the related debt. The debt attributable to unspent proceeds moves into restricted net position with the cash, and the two offset.

Net position is restricted when external parties (grantors, creditors, or other governments through their laws) or constitutional provisions or enabling legislation constrain its use. The motor fuel tax is restricted by state law, and the hotel tax qualifies because the ordinance that levies it legally requires it to be spent on tourism. Restricted net position is (\$800,000 - \$150,000) + \$500,000 + \$300,000 + (\$2,000,000 - \$2,000,000) = \$1,450,000. The council's park commitment is a self-imposed constraint, so it is part of unrestricted net position, even though the same amount is committed fund balance in the general fund.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-01067">

Bear City's governmental activities include a cemetery permanent fund. The donor requires the city to keep the \$2,000,000 principal intact and to spend the earnings, \$150,000 of which is unspent, on cemetery maintenance. The city council has also designated \$500,000 as a library endowment, a designation it can reverse. What amounts should Bear report as expendable and as nonexpendable restricted net position, respectively?

- \$0; \$2,000,000
  > This leaves out the unspent earnings. The donor restricted them to cemetery maintenance, so they are restricted net position, expendable for that purpose.
- \$0; \$2,150,000
  > This treats the unspent earnings as nonexpendable because they sit in a permanent fund. Only the principal that must be kept intact is nonexpendable; the earnings can be spent on maintenance.
- [o] \$150,000; \$2,000,000
  > The principal the donor requires to be kept intact is nonexpendable, and the earnings restricted to maintenance are expendable.
- \$650,000; \$2,000,000
  > This adds the council's library endowment. A designation the governing body can reverse is not a restriction, so that amount is unrestricted net position.

When a permanent fund is involved, restricted net position is split in two. The \$2,000,000 principal, which the donor requires the city to keep intact, is nonexpendable. The \$150,000 of unspent earnings, which the donor restricted to cemetery maintenance, is expendable. The library endowment is a board designation, and board designations are never shown as restricted, so the \$500,000 is unrestricted net position.

```drawing
id: FIG-BAR-01198
# The donor sets limits that the council cannot
text: Money held for a purpose: By the donor: Restricted; $2,000,000 kept: Nonexpendable; $150,000 earned: Expendable; By the council: Unrestricted; $500,000: Can be reversed.
tree
- Money held for a purpose
  - By the donor ;; Restricted
    - $2,000,000 kept ;; Nonexpendable
    - $150,000 earned ;; Expendable
  - By the council ;; Unrestricted
    - $500,000 ;; Can be reversed
[phone]
table Set aside | Amount | Net position
- Donor's principal | $2,000,000 | Nonexpendable
- Its earnings | 150,000 | Expendable
- Council's library | 500,000 | Unrestricted
```

</MultipleChoice>

### Liabilities and Deferred Inflows Related to Restricted Assets {/* #liabilities-and-deferred-inflows-related-to-restricted-assets */}

The restricted component is not simply the total of the restricted assets. Under GASB 63, it is the restricted assets reduced by the **liabilities and deferred inflows of resources related to those assets**. Generally, a liability relates to restricted assets if the assets came from incurring it, as unspent bond proceeds do, or if it will be paid with them, as accounts payable on a grant program will. A deferred inflow relates to restricted assets when the same inflow of resources produced both.

<Picture name="library-gift" />

Deferred inflows matter most when restricted cash arrives early. Suppose Bear City receives a \$900,000 state grant in June, Year 2, restricted to library programs and usable only in Year 3. The grantor's purpose restriction makes the cash a restricted asset, but the time requirement is not yet met, so the city reports a \$900,000 deferred inflow of resources rather than revenue. The two offset, and the grant adds nothing to restricted net position, or to total net position, at the end of Year 2. In Year 3 the deferred inflow becomes revenue, and restricted net position rises by \$900,000 until the city spends the money on library programs.

```drawing
id: FIG-BAR-00221
# An early grant adds nothing until its year
text: Bear City's $900,000 library grant, received in June, Year 2, for use only in Year 3. Through the end of Year 2, a deferred inflow of $900,000 offsets the restricted cash, so restricted net position does not change. In Year 3 the grant becomes revenue, and restricted net position rises by $900,000.
timeline 0..6 pad=20
- span gray 0.6..2.95 Offset by a deferred inflow
- span green 3..5.6 Restricted net position
- 0.6 w=400 Cash arrives ;; $900,000, June, Year 2
- 2.97 w=400 Year 3 begins ;; $900,000 of revenue
```

<MultipleChoice id="MCQ-BAR-01068">

Bear City's governmental activities report the following at December 31, Year 2:

| Item | Amount |
|---|--:|
| Unspent state grant restricted to road repairs, with all eligibility requirements met | \$700,000 |
| Accounts payable to be paid from the road repair grant | 120,000 |
| Cash received in December, Year 2, from a federal grant restricted to library programs; the grant may be spent only in Year 3, and all other eligibility requirements are met | 400,000 |
| Cash that a bond covenant restricts to debt service | 300,000 |
| Accrued interest payable from the debt service cash | 50,000 |

What amount should Bear City report as restricted net position in its December 31, Year 2, statement of net position?

- [o] \$830,000
  > The road grant less its payables (\$580,000) and the debt service cash less the interest payable from it (\$250,000). The library grant cash is offset by a deferred inflow of resources.
- \$880,000
  > This does not subtract the accrued interest. A liability that will be paid with restricted assets reduces restricted net position.
- \$1,230,000
  > This counts the library grant cash without the deferred inflow it came with. Until the Year 3 time requirement is met, the grant is a deferred inflow, which offsets the restricted cash.
- \$1,400,000
  > This is the total of the restricted assets. Restricted net position is those assets less the liabilities and deferred inflows related to them.

Restricted net position is restricted assets reduced by the liabilities and deferred inflows of resources related to them. The road grant contributes \$700,000 - \$120,000 = \$580,000 and the debt service cash \$300,000 - \$50,000 = \$250,000. The library grant cash is a restricted asset, but because its time requirement is not yet met it came with an equal deferred inflow, so it contributes nothing. Restricted net position is \$580,000 + \$250,000 = \$830,000.

```drawing
id: FIG-BAR-01199
# What is owed from restricted cash is not net position
text: Bars to compare. Road repair grant: $580,000 and Bills to pay. Library grant, for use in Year 3: All a deferred inflow. Debt service cash: $250,000 and Interest due.
stack max=700000 Road repair grant
- green 580000 $580,000
- (hatch) 120000 Bills to pay
stack max=700000 Library grant, for use in Year 3
- (hatch) 400000 All a deferred inflow
stack max=700000 Debt service cash
- green 250000 $250,000
- (hatch) 50000 Interest due
```

</MultipleChoice>

### Restrictions From Enabling Legislation {/* #restrictions-from-enabling-legislation */}

<Picture name="law-books" />

Enabling legislation is the one way a government can restrict resources by its own action, so GASB 46 sets a firm test for it. The legislation must authorize the government to levy or charge for resources and include a requirement that they be used only for the purposes it names, and that requirement must be **legally enforceable**: an external party, such as citizens, a public interest group, or the courts, must be able to compel the government to use the resources only for those purposes. A council resolution that the council can simply reverse does not qualify.

Enforceability is not settled once and for all. If the government spends any of the resources for a purpose the legislation does not allow, or has other cause to reconsider, it must reevaluate whether the restriction is still legally enforceable, often with the advice of legal counsel. If it concludes that the restriction is no longer enforceable, the resources raised under that legislation are reported as unrestricted net position. Deciding that one restriction is not enforceable may prompt a review of others, but it does not decide them.

<Picture name="notes" />

Because these restrictions come from the government itself, the notes disclose the portion of total net position that is restricted by enabling legislation. Restrictions imposed by others, such as grantors, creditors, or the laws of another government like the state, are not part of that amount.

<MultipleChoice id="MCQ-BAR-01069">

Bear City's restricted net position at December 31, Year 2, comes from the following sources, none with related liabilities:

| Source of restriction | Amount |
|---|--:|
| Federal highway grant, restricted by the grantor to road construction | \$800,000 |
| Motor fuel tax that state law requires the city to spend on transportation | 500,000 |
| Hotel tax that the city ordinance levying it legally requires to be spent on tourism | 300,000 |
| 911 fee that the city ordinance imposing it legally requires to be spent on emergency communications | 200,000 |
| Debt service reserve required by a revenue bond covenant | 400,000 |

What amount should Bear City disclose in its notes as net position restricted by enabling legislation?

- [o] \$500,000
  > The hotel tax (\$300,000) and the 911 fee (\$200,000), which the city's own ordinances created and legally restrict.
- \$900,000
  > This adds the debt service reserve. A bond covenant is a restriction imposed by creditors, an external party, not by the city's own legislation.
- \$1,000,000
  > This adds the motor fuel tax. That restriction comes from the law of another government, the state, so it is not the city's enabling legislation.
- \$2,200,000
  > This is total restricted net position. The disclosure covers only the portion restricted by the government's own enabling legislation.

GASB 46 requires governments to disclose the portion of total net position restricted by enabling legislation, meaning legally enforceable restrictions that the government itself created when it imposed a revenue. The hotel tax and the 911 fee qualify, for \$500,000. The grant, the state motor fuel tax law, and the bond covenant are restrictions imposed by external parties: they are restricted net position, but not part of this disclosure.

```drawing
id: FIG-BAR-01200
# Only $500,000 is restricted by the city's own ordinances
text: A bar. Restricted net position of $2,200,000: $500,000 (hotel tax and 911 fee), $800,000 (federal grant), $500,000 (state law) and $400,000 (bond covenant).
stack max=2200000 Restricted net position of $2,200,000
- green 500000 $500,000 ;; Hotel tax and 911 fee
- gray 800000 $800,000 ;; Federal grant
- gray 500000 $500,000 ;; State law
- gray 400000 $400,000 ;; Bond covenant
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-01070">

An ordinance of Bear City's council imposes a 911 fee and legally requires the proceeds to be spent on emergency communications. After using some of the fee to repave streets, the city concluded with legal counsel that no citizen, group, or court could compel it to follow the ordinance, which has not been repealed. How should the city report \$550,000 of unspent fee resources in its statement of net position?

- As restricted net position, since the ordinance remains in effect
  > A restriction from enabling legislation counts only while it is legally enforceable. The city has concluded that no external party can compel it to honor this one, so the ordinance being on the books is not enough.
- As committed net position, since the council itself imposed the fee
  > Committed is a fund balance classification. Net position has only three components, and a constraint the government places on itself that no one can enforce is part of unrestricted net position.
- As a liability to the customers who paid the fee
  > Nothing in the facts requires the city to refund the fee. The resources still belong to the city; the question is only which component of net position they fall in.
- [o] As unrestricted net position
  > Once the city concludes that the restriction is no longer legally enforceable, the resources raised under the ordinance are reported as unrestricted.

Enabling legislation restricts net position only if the restriction is legally enforceable, meaning an external party can compel the government to honor it. Using fee proceeds for an unrelated purpose required Bear City to reevaluate the restriction, and the city concluded that it is no longer enforceable. From then on, the resources raised under the ordinance are reported as unrestricted net position, even though the ordinance has not been repealed.

</MultipleChoice>

---

## Unrestricted Net Position {/* #unrestricted-net-position */}

Unrestricted net position is the **residual**: total net position less net investment in capital assets and restricted net position.

$$
\text{Unrestricted Net Position} = \text{Total Net Position} - \text{NICA} - \text{Restricted Net Position}
$$

It can be positive or negative. Many governments report a **negative** unrestricted balance, and that does not by itself mean the government is in trouble. The usual causes are long-term liabilities that have no related capital asset:

| Cause | Why it reduces unrestricted net position |
|---|---|
| Net pension and OPEB liabilities | Large obligations recognized under GASB 68 and 75 with no offsetting asset |
| Debt for assets the government does not own | The debt is not capital-related, so it falls into unrestricted |
| Compensated absences, claims, and landfill obligations | Liabilities funded from future revenues |

<Picture name="underwater-but-afloat" />

A government can have a negative unrestricted net position and still have healthy fund balances in its governmental funds, because the funds do not report these long-term liabilities. Governments also have taxing power and ongoing revenues to meet obligations over time.

<MultipleChoice id="MCQ-BAR-01071">

Bear City's water utility, an enterprise fund, reports the following at December 31, Year 2:

| Item | Amount |
|---|--:|
| Capital assets, net of accumulated depreciation | \$40,000,000 |
| Cash that the revenue bond covenant restricts to debt service | 1,500,000 |
| Other current assets | 6,000,000 |
| Deferred outflows of resources related to pensions | 800,000 |
| Revenue bonds payable, issued to build the utility's plant; all proceeds spent | 25,000,000 |
| Current liabilities, none payable from the restricted cash | 2,000,000 |
| Net pension liability | 3,000,000 |
| Deferred inflows of resources related to pensions | 300,000 |

What amount should the water utility report as unrestricted net position in its December 31, Year 2, statement of net position?

- (\$100,000)
  > This subtracts the deferred outflows instead of adding them. Deferred outflows of resources increase net position, as assets do.
- [o] \$1,500,000
  > Total net position of \$18,000,000, less net investment in capital assets of \$15,000,000 and restricted net position of \$1,500,000.
- \$1,800,000
  > This leaves out the deferred inflows. Deferred inflows of resources reduce net position, as liabilities do.
- \$3,000,000
  > This includes the cash restricted by the bond covenant. A constraint imposed by creditors makes that amount restricted net position.

Total net position is \$40,000,000 + \$1,500,000 + \$6,000,000 + \$800,000 - \$25,000,000 - \$2,000,000 - \$3,000,000 - \$300,000 = \$18,000,000. Net investment in capital assets is \$40,000,000 - \$25,000,000 = \$15,000,000, and the restricted cash, with no liabilities payable from it, is \$1,500,000 of restricted net position. Unrestricted net position is the residual: \$18,000,000 - \$15,000,000 - \$1,500,000 = \$1,500,000. The net pension liability, which has no related asset, is what keeps it small.

```drawing
id: FIG-BAR-01201
# Unrestricted is whatever the other two leave
text: A bar. The water utility's net position of $18,000,000: $15,000,000 (net investment in capital assets) and $1,500,000 (unrestricted). Between them is the restricted cash, also $1,500,000.
stack max=18000000 The water utility's net position of $18,000,000
- gray 15000000 $15,000,000 ;; Net investment in capital assets
- dark 1500000
- green 1500000 $1,500,000 ;; Unrestricted
small Between them is the restricted cash, also $1,500,000.
```

</MultipleChoice>

---

## Journal Entries and Their Effect on the Components {/* #journal-entries-and-their-effect-on-the-components */}

Some events change total net position. Others only move an amount from one component to another. In this table, a hyphen means no change:

| Event | In capital assets | Restricted | Unrestricted | Total |
|---|---|---|---|---|
| Bonds sold for a building, and some or all of the money spent on it | - | - | - | - |
| Restricted grant received and recognized as revenue | - | Up | - | Up |
| That grant spent on a capital asset | Up | Down | - | - |
| Depreciation | Down | - | - | Down |
| Capital debt paid off with unrestricted cash | Up | - | Down | - |

The entries below show why.

### Borrowing and Building {/* #borrowing-and-building */}

Kodiak County issues \$5,000,000 of bonds to build a courthouse and spends \$4,200,000 by year-end. The bond covenant restricts the unspent proceeds to construction.

```journal
Dr. Cash[a] 5,000,000
Cr. Bonds Payable[l] 5,000,000
```

```journal
Dr. Construction in Progress[a] 4,200,000
Cr. Cash[a] 4,200,000
```

**Effect on the components:**

- Net investment in capital assets: \$4,200,000 of CIP less the \$4,200,000 of debt attributable to it (\$5,000,000 less the \$800,000 attributable to unspent proceeds) = **\$0**.
- Restricted: \$800,000 of restricted cash less the \$800,000 of debt attributable to it = **\$0**.
- Unrestricted: **no change**.

That is the right answer, because borrowing and spending the money on an asset does not change total net position at all.

A common mistake is to split the unspent cash from its debt: to put the \$800,000 of cash in restricted, and forget the debt that came with it. Restricted would then look \$800,000 too high. Because unrestricted is whatever is left over, it would look \$800,000 too low. The total would still be right, so nothing in the statement would warn you.

```drawing
id: FIG-BAR-01523
# Split the cash from its debt, and two parts are wrong
text: What Kodiak County's bonds and courthouse do to each component of net position. With the unspent cash and its debt kept together, every component and the total change by $0. With the cash in restricted and its debt forgotten, restricted rises by $800,000 and unrestricted falls by $800,000, while the total still changes by $0.
table Change in net position | Split up | Together
- In capital assets | $0 | $0
- Restricted | __=yellow 800,000__ | 0
- Unrestricted | __=yellow (800,000)__ | 0
- (total) Total | $0 | $0
```

### A Restricted Grant {/* #a-restricted-grant */}

Grizzly County receives a \$1,200,000 state grant restricted to bridge repairs, with all eligibility requirements met.

```journal
Dr. Cash[a] 1,200,000
Cr. Grant Revenue[r] 1,200,000
```

Restricted net position rises by \$1,200,000. When the county spends the grant on bridge improvements that are capitalized:

```journal
Dr. Infrastructure (Bridges)[a] 1,200,000
Cr. Cash[a] 1,200,000
```

The \$1,200,000 moves from restricted net position to net investment in capital assets. Total net position does not change.

<MultipleChoice id="MCQ-BAR-01072">

In Year 2, Polar County received a \$1,500,000 state grant restricted to bridge repairs and met all eligibility requirements. By December 31, Year 2, it had spent \$900,000 of the grant on bridge improvements that it capitalized, with no related liabilities and no depreciation recorded yet. As a result, what amounts should Polar report in restricted net position and in net investment in capital assets, respectively, at December 31, Year 2?

- \$0; \$900,000
  > This treats the unspent grant as unrestricted because the revenue has been recognized. The grantor's restriction keeps the \$600,000 still on hand in restricted net position.
- [o] \$600,000; \$900,000
  > The unspent \$600,000 is still restricted, and the \$900,000 spent on capitalized improvements, with no related debt, is net investment in capital assets.
- \$1,500,000; \$0
  > This leaves the bridge improvements in restricted net position. Once restricted resources are spent on capital assets, the amount moves to net investment in capital assets.
- \$1,500,000; \$900,000
  > This counts the \$900,000 twice. Total net position rose only by the \$1,500,000 grant, so the amount spent leaves restricted net position as it enters net investment in capital assets.

Receiving the grant raises restricted net position by \$1,500,000. Spending \$900,000 of it on capitalized bridge improvements moves that amount into net investment in capital assets, since no debt is related to the improvements, and leaves \$600,000 restricted. The two components together equal the \$1,500,000 increase in total net position.

```drawing
id: FIG-BAR-01202
# Spending the grant on bridges moves it, and nothing is lost
text: Bars to compare. When the grant is received: $1,500,000 (restricted). December 31, Year 2: $600,000 (restricted) and $900,000 (net investment in capital assets).
stack max=1500000 When the grant is received
- green 1500000 $1,500,000 ;; Restricted
stack max=1500000 December 31, Year 2
- green 600000 $600,000 ;; Restricted
- dark 900000 $900,000 ;; Net investment in capital assets
```

</MultipleChoice>

### Depreciation {/* #depreciation */}

Bear City records \$2,500,000 of depreciation on governmental capital assets.

```journal
Dr. Depreciation Expense[x] 2,500,000
Cr. Accumulated Depreciation[ca] 2,500,000
```

Net investment in capital assets and total net position both fall by \$2,500,000.

### Paying Down Capital Debt {/* #paying-down-capital-debt */}

Kodiak County pays \$500,000 of principal on the courthouse bonds from unrestricted cash.

```journal
Dr. Bonds Payable[l] 500,000
Cr. Cash[a] 500,000
```

Net investment in capital assets **rises** by \$500,000 (less debt against the assets) and unrestricted net position **falls** by \$500,000 (less cash). Total net position does not change.

<MultipleChoice id="MCQ-BAR-01073">

During Year 2, Grizzly County's governmental activities had the following transactions, among others:

| Transaction | Amount |
|---|--:|
| Paid principal on bonds issued to build the county jail, from unrestricted cash | \$400,000 |
| Bought equipment with unrestricted cash | 250,000 |
| Paid principal on pension obligation bonds, from unrestricted cash | 300,000 |
| Recorded depreciation on capital assets | 600,000 |

By what net amount do these transactions increase (decrease) Grizzly's net investment in capital assets?

- (\$600,000)
  > This counts only depreciation, as if paying cash for an asset or for capital debt left the components unchanged. Each of those moves an amount from unrestricted net position into net investment in capital assets.
- (\$350,000)
  > This leaves out the jail bond payment. Paying down capital-related debt reduces the debt against the assets, so net investment in capital assets rises by \$400,000.
- (\$200,000)
  > This leaves out the equipment purchase. Buying a capital asset with unrestricted cash adds \$250,000 of capital assets with no related debt.
- [o] \$50,000
  > The jail bond payment (\$400,000) and the equipment purchase (\$250,000) increase it, and depreciation (\$600,000) decreases it. The pension obligation bonds are not capital-related.

Paying capital-related debt and buying capital assets with unrestricted cash each move resources from unrestricted net position into net investment in capital assets without changing total net position. Depreciation reduces both net investment in capital assets and total net position. The net effect is \$400,000 + \$250,000 - \$600,000 = \$50,000. Paying the pension obligation bonds reduces cash and a liability that both belong to unrestricted net position, so it changes no component.

```drawing
id: FIG-BAR-01203
# Only depreciation makes the total smaller
text: A table. Paid jail bonds, Net investment: $400; Unrestricted: ($400); Total: $0. Bought equipment, Net investment: 250; Unrestricted: (250); Total: 0. Paid pension bonds, Net investment: 0; Unrestricted: 0; Total: 0. Depreciation, Net investment: (600); Unrestricted: 0; Total: (600). Change, Net investment: $50; Unrestricted: ($650); Total: ($600).
table In thousands | Net investment | Unrestricted | Total
- Paid jail bonds | $400 | ($400) | $0
- Bought equipment | 250 | (250) | 0
- Paid pension bonds | 0 | 0 | 0
- Depreciation | (600) | 0 | (600)
- (total) Change | __$50__ | ($650) | ($600)
[phone]
table In thousands | Net investment | Total
- Paid jail bonds | $400 | $0
- Bought equipment | 250 | 0
- Paid pension bonds | 0 | 0
- Depreciation | (600) | (600)
- (total) Change | __$50__ | ($600)
```

</MultipleChoice>

### Selling a Capital Asset {/* #selling-a-capital-asset */}

<Picture name="land-deal" />

When a government sells a capital asset that has no related debt, two components move. The asset's carrying amount leaves net investment in capital assets, and the cash received joins the component where the proceeds belong, usually unrestricted net position. Total net position changes only by the difference between them, the gain or loss on the sale.

Grizzly County sells land carried at \$300,000 for \$450,000 in cash. The land was bought years ago with general resources, and no debt or restriction applies to it or to the proceeds.

```journal
Dr. Cash[a] 450,000
Cr. Land[a] 300,000
Cr. Gain on Sale of Land[g] 150,000
```

**Effect on the components:**

- Net investment in capital assets: **falls by \$300,000**, the land's carrying amount.
- Restricted: **no change**.
- Unrestricted: **rises by \$450,000**, the cash received.

Total net position rises by the \$150,000 gain. Had the land sold for \$250,000, unrestricted net position would have risen by \$250,000 and total net position would have fallen by the \$50,000 loss, while net investment in capital assets would still fall by the full \$300,000. For a depreciable asset, the amount that leaves net investment in capital assets is its cost less accumulated depreciation.

```drawing
id: FIG-BAR-00222
# The land's amount moves, and the gain adds to it
text: Grizzly County sells land carried at $300,000 for $450,000 in cash. Before the sale, $300,000 of its net position is in net investment in capital assets. After it, $450,000 is in unrestricted net position: the $300,000 that moved and the $150,000 gain.
stack max=450000 Before, in net investment in capital assets
- dark 300000 $300,000 ;; Land
stack max=450000 After, in unrestricted net position
- dark 300000 $300,000 ;; Moved
- green 150000 $150,000 ;; Gain
```

<MultipleChoice id="MCQ-BAR-01074">

Polar County's governmental activities sold an office building for \$900,000 of unrestricted cash. The building had cost \$2,000,000, had accumulated depreciation of \$1,400,000 and no related debt, and had been appraised at \$950,000 a year earlier. As a result of the sale, by what amounts do Polar's net investment in capital assets and its unrestricted net position change, respectively?

- (\$2,000,000); \$900,000
  > This removes the building's cost from net investment in capital assets. The component held the building at its carrying amount, cost less accumulated depreciation, so that is what leaves.
- (\$600,000); \$300,000
  > This adds only the gain to unrestricted net position. The whole \$900,000 of cash received is an unrestricted asset; the gain is the net change in total net position.
- [o] (\$600,000); \$900,000
  > The building's \$600,000 carrying amount leaves net investment in capital assets, and the \$900,000 of unrestricted cash joins unrestricted net position.
- \$0; \$300,000
  > This records only the gain, as if the sale left net investment in capital assets unchanged. The building is gone, so its carrying amount leaves that component.

The building's carrying amount was \$2,000,000 - \$1,400,000 = \$600,000, so net investment in capital assets falls by \$600,000. The \$900,000 of cash has no restriction, so unrestricted net position rises by \$900,000. Total net position rises by the \$300,000 gain, the net of the two. The appraised fair value is not used.

</MultipleChoice>

---

## Restating Beginning Net Position (GASB 100) {/* #restating-beginning-net-position-gasb-100 */}

<Picture name="refile" />

Sometimes a government must restate the net position it reported last year. Under **GASB 100** (testable since July 1, 2023), **changes in accounting principle** and **error corrections** are reported **retroactively**: beginning net position (or fund balance) is restated for the cumulative effect. A **change to or within the financial reporting entity** (for example, adding a component unit) adjusts beginning balances of the current period. A **change in accounting estimate** is reported **prospectively**, in the current and future periods, with no restatement.

The restatement appears as an adjustment to beginning net position, displayed for each reporting unit affected (for example, governmental activities, business-type activities, and each major fund). The notes include a **tabular reconciliation** of each beginning balance as previously reported, the adjustments, and the balance as restated.

<MultipleChoice id="MCQ-BAR-01075">

Bear City's governmental activities reported net position of \$10,000,000 at December 31, Year 1. In Year 2, the city found that Year 1 depreciation had been understated by \$300,000 and adopted a GASB standard whose cumulative effect on prior periods decreases net position by \$500,000. It also lengthened its buildings' estimated useful lives, which would have lowered prior depreciation by \$400,000. In statements for Year 2 only, what amount should the city report as beginning net position, as restated?

- [o] \$9,200,000
  > The error correction (\$300,000) and the change in accounting principle (\$500,000) are both reported retroactively, so both reduce beginning net position.
- \$9,500,000
  > This corrects the depreciation error prospectively, through Year 2 expense. Under GASB 100, error corrections are reported retroactively by restating beginning net position.
- \$9,600,000
  > This also applies the change in useful lives retroactively. A change in accounting estimate is reported prospectively, in the current and future periods.
- \$9,700,000
  > This applies the new standard prospectively. GASB 100 reports changes in accounting principle retroactively, so the \$500,000 cumulative effect restates beginning net position.

GASB 100 reports changes in accounting principle and error corrections retroactively, and changes in accounting estimate prospectively. Beginning net position is restated to \$10,000,000 - \$300,000 - \$500,000 = \$9,200,000, and the notes reconcile the \$10,000,000 previously reported to the restated amount. The longer useful lives simply lower depreciation in Year 2 and later years.

```drawing
id: FIG-BAR-01204
# Two changes reach back, and the new useful lives do not
text: A running total: As reported, $10,000,000; error in depreciation, minus $300,000; new GASB standard, minus $500,000; as restated, $9,200,000.
bridge h=360 min=8500000 $
- (start) As reported | 10000000
- Error in // depreciation | -300000
- New GASB // standard | -500000
- (total) As restated | 9200000
small The columns start at $8,500,000.
[phone]
table | Amount
- As reported | $10,000,000
- Error in depreciation | (300,000)
- New GASB standard | (500,000)
- (total) As restated | $9,200,000
```

</MultipleChoice>

---

## Complete Worked Example {/* #complete-worked-example */}

**Bear City governmental activities, December 31, 20X4.**

| Item | Amount |
|---|--:|
| Capital assets, at cost | \$85,000,000 |
| Accumulated depreciation | 32,000,000 |
| Other assets (cash, investments, receivables) | 14,500,000 |
| Deferred outflows related to pensions | 3,200,000 |
| Deferred outflow: loss on refunding of capital-related bonds | 750,000 |
| General obligation bonds payable, all issued for capital assets | 38,000,000 |
| Unamortized premium on those bonds | 1,100,000 |
| Net pension liability | 21,000,000 |
| Other liabilities | 4,600,000 |
| Deferred inflows related to pensions | 2,800,000 |

Other assets include \$5,000,000 of unspent bond proceeds restricted for construction, \$2,100,000 of resources restricted by grantors, and \$900,000 restricted by enabling legislation. No liabilities are payable from the grant or enabling legislation resources.

### Step 1: Total Net Position {/* #step-1-total-net-position */}

| | Amount |
|---|--:|
| Capital assets, net (\$85,000,000 - \$32,000,000) | \$53,000,000 |
| Other assets | 14,500,000 |
| **Total assets** | **67,500,000** |
| Deferred outflows (\$3,200,000 + \$750,000) | 3,950,000 |
| Liabilities (\$38,000,000 + \$1,100,000 + \$21,000,000 + \$4,600,000) | (64,700,000) |
| Deferred inflows | (2,800,000) |
| **Total net position** | **\$3,950,000** |

### Step 2: Net Investment in Capital Assets {/* #step-2-net-investment-in-capital-assets */}

The debt attributable to capital assets excludes the \$5,000,000 attributable to unspent proceeds:

$$
\text{Debt in NICA} = \$38{,}000{,}000 + \$1{,}100{,}000 - \$5{,}000{,}000 = \$34{,}100{,}000
$$

$$
\text{NICA} = \$53{,}000{,}000 - \$34{,}100{,}000 + \$750{,}000 = \$19{,}650{,}000
$$

### Step 3: Restricted Net Position {/* #step-3-restricted-net-position */}

The \$5,000,000 of unspent proceeds is restricted cash, but it is offset by the \$5,000,000 of debt excluded from NICA, so it adds nothing. The other restrictions have no related liabilities:

$$
\text{Restricted} = (\$5{,}000{,}000 - \$5{,}000{,}000) + \$2{,}100{,}000 + \$900{,}000 = \$3{,}000{,}000
$$

:::tip[Exam Tip]

Do not count unspent bond proceeds as both a reduction of the debt in NICA and as restricted net position. The debt you remove from NICA travels with the cash into restricted, and the two cancel.

:::

### Step 4: Unrestricted Net Position {/* #step-4-unrestricted-net-position */}

$$
\text{Unrestricted} = \$3{,}950{,}000 - \$19{,}650{,}000 - \$3{,}000{,}000 = -\$18{,}700{,}000
$$

| Component | Amount |
|---|--:|
| Net investment in capital assets | \$19,650,000 |
| Restricted | 3,000,000 |
| Unrestricted | (18,700,000) |
| **Total net position** | **\$3,950,000** |

The deficit in unrestricted net position comes mainly from the \$21,000,000 net pension liability, a common result under GASB 68. Compute the components in this order (total, then NICA, then restricted, then unrestricted as the residual) and they will always sum to the total.

```drawing
id: FIG-BAR-00223
# The deficit cancels most of the other two
text: The components of Bear City's net position at December 31, 20X4. Net investment in capital assets of $19,650,000 and restricted net position of $3,000,000 come to $22,650,000. The unrestricted deficit of $18,700,000, which comes mainly from the net pension liability, takes back all but $3,950,000, the total net position.
stack max=22650000 The two positive components
- dark 19650000 $19,650,000 ;; Net investment in capital assets
- gray 3000000 $3,000,000 ;; Restricted
stack max=22650000 After the unrestricted deficit
- (hatch) 18700000 $18,700,000 ;; Unrestricted deficit
- green 3950000 $3,950,000 ;; Total
```

---

## Summary {/* #summary */}

| Rule | Detail |
|---|---|
| Components | Net investment in capital assets, restricted, unrestricted |
| NICA | Net capital assets less capital-related debt, plus or minus related deferrals; debt attributable to unspent proceeds is excluded |
| Unspent proceeds | The excluded debt goes with the unspent cash (usually restricted), and they offset |
| Restricted | External constraints or constitutional provisions and enabling legislation; committed and assigned amounts are unrestricted |
| Permanent endowments | Restricted net position split into expendable and nonexpendable |
| Restricted vs. unrestricted spending | A disclosed policy choice |
| Unrestricted | The residual; often negative because of pension and OPEB liabilities |
| Restatements (GASB 100) | Principle changes and error corrections retroactive; estimate changes prospective; tabular reconciliation in the notes |

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-BAR-01076">

Bear City is computing net investment in capital assets for its governmental activities. Which of the following liabilities is capital-related debt?

- Notes issued to pay a court judgment against the city
  > The notes paid a judgment, an operating cost, so they financed no capital asset. They reduce unrestricted net position.
- Bonds that built schools owned by a separate school district
  > Debt for capital assets the city does not own has no related asset in the city's statements, so it reduces unrestricted net position.
- [o] A subscription liability for cloud-based permitting software
  > The subscription gives the city a right-to-use subscription asset, which is reported with its capital assets, and the liability that finances it is capital-related, like a lease liability.
- Bonds issued to fund the city's pension plan
  > Pension obligation bonds finance pension contributions, not capital assets, so they reduce unrestricted net position.

Capital-related debt is the debt attributable to acquiring, constructing, or improving the capital assets the government reports, including lease and subscription liabilities that finance right-to-use assets. Debt that paid for operations, judgments, or pensions, or that built assets another government owns, has no related capital asset, so it falls into unrestricted net position.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-01077">

Bear City's governmental funds report the following fund balances at December 31, Year 2. None of the underlying resources is a capital asset, and no liabilities or deferred inflows of resources relate to them.

| Fund balance | Amount |
|---|--:|
| Nonspendable: inventories of supplies | \$150,000 |
| Nonspendable: principal of a permanent fund that a donor requires the city to keep intact | 1,000,000 |
| Restricted: unspent state grant for road repairs | 400,000 |
| Committed: by ordinance, to a future park | 300,000 |
| Assigned: to cover a gap in next year's budget | 200,000 |

What total amount of these balances should Bear City report as restricted net position in its December 31, Year 2, government-wide statement of net position?

- \$400,000
  > This counts only restricted fund balance. The permanent fund principal is nonspendable in the fund, but the donor's requirement is an external restriction, so it is restricted net position, shown as nonexpendable.
- [o] \$1,400,000
  > The permanent fund principal (\$1,000,000), which is restricted and nonexpendable, and the unspent road grant (\$400,000).
- \$1,550,000
  > This adds the inventories. They are nonspendable only because of their form; no external party restricts their use, so they are unrestricted net position.
- \$1,700,000
  > This adds the committed balance. A constraint the council imposed and can remove is not a restriction of net position.

Restricted net position comes from constraints imposed by external parties or by enabling legislation. The road grant is restricted by the grantor, and the permanent fund principal by the donor, who requires it to be kept intact, so restricted net position is \$400,000 + \$1,000,000 = \$1,400,000, of which \$1,000,000 is nonexpendable. Inventories, committed amounts, and assigned amounts carry no external restriction, so they are unrestricted net position.

```drawing
id: FIG-BAR-01205
# Nonspendable balances can land on either side
text: Restricted net position: Permanent fund, $1,000,000; Road grant, $400,000. Unrestricted net position: Inventories, $150,000; Committed, $300,000; Assigned, $200,000.
buckets
- Restricted net position
  - __Permanent fund__, // $1,000,000
  - Road grant, $400,000
- Unrestricted net position
  - __Inventories__, $150,000
  - Committed, $300,000
  - Assigned, $200,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-01078">

Polar County reports the following for its governmental activities at December 31, Year 2:

| Item | Amount |
|---|--:|
| Capital assets, net of accumulated depreciation | \$30,000,000 |
| Other assets, including \$2,000,000 of cash from a state grant restricted to road repairs | 9,000,000 |
| Deferred outflow of resources: loss on refunding of capital-related bonds | 500,000 |
| Deferred outflows of resources related to pensions | 1,500,000 |
| Bonds payable, issued to build capital assets; all proceeds spent | 16,000,000 |
| Net pension liability | 12,000,000 |
| Other liabilities, none payable from restricted assets | 1,000,000 |
| Deferred inflows of resources related to pensions | 1,000,000 |

What amount should Polar report as unrestricted net position in its December 31, Year 2, statement of net position?

- (\$7,000,000)
  > This leaves the deferred outflows related to pensions out of total net position. Deferred outflows of resources increase net position, as assets do.
- [o] (\$5,500,000)
  > Total net position of \$11,000,000, less net investment in capital assets of \$14,500,000 and restricted net position of \$2,000,000.
- (\$5,000,000)
  > This leaves the deferred loss on refunding out of net investment in capital assets, so it lands in unrestricted net position. A deferral attributable to capital-related debt belongs in net investment in capital assets.
- (\$3,500,000)
  > This does not subtract the restricted grant cash. Unrestricted net position is what remains after both net investment in capital assets and restricted net position.

Total net position is \$30,000,000 + \$9,000,000 + \$500,000 + \$1,500,000 - \$16,000,000 - \$12,000,000 - \$1,000,000 - \$1,000,000 = \$11,000,000. Net investment in capital assets is \$30,000,000 - \$16,000,000 + \$500,000 = \$14,500,000, and restricted net position is the \$2,000,000 of grant cash. Unrestricted net position is the residual: \$11,000,000 - \$14,500,000 - \$2,000,000 = (\$5,500,000). The net pension liability, which has no related asset, is what drives it below zero.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-01079">

Bear City's general fund reports a large positive unassigned fund balance, but the governmental activities column of the city's government-wide statement of net position shows a deficit in unrestricted net position. Which of the following most likely explains the difference?

- Large unspent proceeds of bonds for a new courthouse
  > Unspent proceeds are offset by the debt attributable to them, in the same component, so they do not push unrestricted net position below zero.
- A large unspent grant restricted to road repairs
  > A restricted grant adds to restricted net position, not unrestricted, and it is not part of the general fund's unassigned balance either.
- Heavy accumulated depreciation on roads and buildings
  > Depreciation reduces net investment in capital assets, the component that holds the capital assets, not unrestricted net position.
- [o] A large net pension liability for city employees
  > The governmental funds do not report the net pension liability, but the government-wide statements do, and with no related asset it reduces unrestricted net position.

Governmental funds use the current financial resources measurement focus, so they leave out long-term liabilities such as the net pension liability. The government-wide statements report them, and a liability with no related capital asset or restricted asset falls into unrestricted net position, often driving it negative. That is why a government can show healthy fund balances and a deficit in unrestricted net position at the same time.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-01080">

At January 1, Year 2, net investment in capital assets of Grizzly County's governmental activities was \$20,000,000. During Year 2, the county had the following transactions:

| Transaction | Amount |
|---|--:|
| Recorded depreciation on capital assets | \$1,500,000 |
| Paid principal on bonds issued to build its jail, from unrestricted cash | 1,000,000 |
| Sold land with a carrying amount of \$400,000 for cash, with no restriction on the proceeds | 600,000 |
| Bought equipment by signing a note payable to the seller for the full price | 500,000 |

What amount should Grizzly report as net investment in capital assets at December 31, Year 2?

- \$18,100,000
  > This leaves out the bond principal payment. Paying down capital-related debt reduces the debt against the assets, so it raises net investment in capital assets.
- [o] \$19,100,000
  > \$20,000,000 - \$1,500,000 of depreciation + \$1,000,000 of principal paid - \$400,000 for the land sold. The equipment and its note offset.
- \$19,500,000
  > This leaves out the land sale. The land's \$400,000 carrying amount leaves net investment in capital assets when it is sold.
- \$19,600,000
  > This adds the equipment without the note that financed it. A note issued to buy a capital asset is capital-related debt, so the two offset.

Depreciation lowers net investment in capital assets by \$1,500,000, and paying jail bond principal raises it by \$1,000,000. Selling the land removes its \$400,000 carrying amount; the \$600,000 of cash goes to unrestricted net position. The equipment adds \$500,000 of capital assets and \$500,000 of capital-related debt. Net investment in capital assets is \$20,000,000 - \$1,500,000 + \$1,000,000 - \$400,000 = \$19,100,000.

```drawing
id: FIG-BAR-01206
# The equipment and the note that paid for it cancel out
text: A running total: January 1, $20,000,000; depreciation, minus $1,500,000; jail bonds paid, plus $1,000,000; land sold, minus $400,000; December 31, $19,100,000.
bridge h=360 min=17000000 $
- (start) January 1 | 20000000
- Depreciation | -1500000
- Jail bonds // paid | +1000000
- Land sold | -400000
- (total) December 31 | 19100000
small The columns start at $17,000,000.
[phone]
table | Amount
- January 1 | $20,000,000
- Depreciation | (1,500,000)
- Jail bonds paid | 1,000,000
- Land sold | (400,000)
- (total) December 31 | $19,100,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-01081">

Bear City's governmental activities reported net position of \$50,000,000 at December 31, Year 1. In Year 2, the Building Authority, with net position of \$2,000,000 at January 1, Year 2, became a blended component unit. The city also found that it had omitted \$300,000 of Year 1 grant revenue and revised its estimate of uncollectible fines, which would have lowered Year 1 revenue by \$100,000. What amount should Bear City report as beginning net position for Year 2, as restated and adjusted?

- \$50,300,000
  > This reports the Building Authority's net position as a Year 2 inflow. A change to the financial reporting entity adjusts beginning balances of the current period.
- \$52,000,000
  > This corrects the omitted grant revenue in Year 2. Under GASB 100, error corrections are reported retroactively, by restating beginning net position.
- \$52,200,000
  > This also applies the new estimate of uncollectible fines to prior years. A change in accounting estimate is reported prospectively, so it does not touch beginning net position.
- [o] \$52,300,000
  > \$50,000,000 plus the \$2,000,000 adjustment for the new component unit and the \$300,000 error correction.

Under GASB 100, a change to or within the financial reporting entity, such as adding a component unit, adjusts beginning balances of the current period, and an error correction restates beginning net position. A change in accounting estimate is applied prospectively. Beginning net position is \$50,000,000 + \$2,000,000 + \$300,000 = \$52,300,000, and the notes reconcile the amount previously reported to the restated and adjusted amount.

</MultipleChoice>
