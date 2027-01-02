---
uid: bar-fund-balances-and-components
description: "Nonspendable, restricted, committed, assigned, and unassigned fund balance, with entries. Free BAR chapter with practice questions."
---

# Fund Balances and Components

<Picture name="jar-tagged" />

A governmental fund's balance sheet ends with **fund balance**: the difference between its assets plus deferred outflows and its liabilities plus deferred inflows. A single number is not very useful to a reader, though. A General Fund balance of \$4 million might be free to spend on anything, or it might be tied up in inventory, promised to a grantor, or set aside by the council for a new fire station. **GASB 54** answers that question by splitting fund balance into five classifications, based on how strictly the government is bound to spend the resources for particular purposes.

The BAR blueprint asks you to calculate each of the five classifications (nonspendable, restricted, committed, assigned, and unassigned) and to prepare the related journal entries. This chapter defines each classification, explains the spending order and how each fund type uses the classifications, and then classifies a full General Fund balance.

---

## The Five Classifications {/* #the-five-classifications */}

The classifications run from the most constrained to the least constrained.

| Classification | Source of the constraint | Examples |
|---|---|---|
| **Nonspendable** | The form of the resource, or a requirement to keep it intact | Inventory, prepaid items, long-term loans receivable, permanent fund principal |
| **Restricted** | External parties (creditors, grantors, contributors, other governments' laws) or the government's own constitution or enabling legislation | Unspent grant money, a debt service reserve required by bond covenants, a dedicated tax required by state law |
| **Committed** | Formal action of the government's **highest level of decision-making authority** | An ordinance setting aside money for a new fire station |
| **Assigned** | The government's **intent**, expressed by the governing body or an official it has authorized | Amounts the finance director earmarks for technology upgrades |
| **Unassigned** | No constraint; the residual | The remaining General Fund balance |

The first classification is about form; the other four, together called **spendable** fund balance, are about the strength of the constraint.

---

## The Classifications in Detail {/* #the-classifications-in-detail */}

### Nonspendable {/* #nonspendable */}

<Picture name="inventory-not-spendable" />

Nonspendable fund balance includes amounts that are **not in spendable form**, such as inventory and prepaid items, and amounts that are **legally or contractually required to be maintained intact**, such as the principal of a permanent fund. Long-term receivables and property acquired for resale are also nonspendable, unless the proceeds when collected or sold are already restricted, committed, or assigned. In that case, they go in that classification instead.

Nonspendable does not mean "never spent." It means not spendable now. When inventory is used or a prepaid item expires, the constraint goes away.

<MultipleChoice id="MCQ-BAR-01082">

At December 31, Year 2, Polar County's General Fund reports the following assets, among others:

| Asset | Amount |
|---|--:|
| Supplies inventory | \$40,000 |
| Prepaid insurance | 15,000 |
| Loan receivable from a local nonprofit, due in Year 6; the collections are not restricted, committed, or assigned | 200,000 |
| Land acquired for resale; the county board has committed the sale proceeds to affordable housing by ordinance | 120,000 |
| Property taxes receivable, expected to be collected within 60 days | 60,000 |
| Unspent cash from a state grant restricted to road maintenance | 80,000 |

What amount should Polar report as nonspendable fund balance in its December 31, Year 2, General Fund balance sheet?

- [o] \$255,000
  > The inventory (\$40,000), the prepaid insurance (\$15,000), and the long-term loan receivable (\$200,000), whose collections carry no other constraint.
- \$315,000
  > This adds the property taxes receivable. Only long-term receivables are nonspendable; taxes collected within 60 days are available to spend now.
- \$335,000
  > This adds the unspent grant cash. Cash is in spendable form; the grant's purpose makes it restricted fund balance, not nonspendable.
- \$375,000
  > This adds the land held for resale. Because the board has committed the sale proceeds, the land is reported as committed fund balance instead.

Nonspendable fund balance covers amounts not in spendable form (inventory, prepaid items, long-term receivables, and property acquired for resale) and amounts that must be kept intact. A long-term receivable or property held for resale moves to another classification when the proceeds are already restricted, committed, or assigned. Polar's nonspendable fund balance is \$40,000 + \$15,000 + \$200,000 = \$255,000. The land is committed, the grant cash is restricted, and the taxes receivable are spendable resources.

```drawing
id: FIG-BAR-01051
# Two questions sort the six assets
text: Questions in order. Is it in a form that can be spent? If yes: Spendable: taxes, grant cash. Are the proceeds already set aside? If yes: Land: committed. At the end: Nonspendable: $255,000.
fork
- Is it in a form that can be spent? | Yes > Spendable: taxes, grant cash
- Are the proceeds already set aside? | Yes > Land: committed
- (end) Nonspendable: $255,000
```

</MultipleChoice>

### Restricted {/* #restricted */}

Restricted fund balance carries constraints that the government cannot remove on its own. They come from **outside parties** (creditors through debt covenants, grantors, contributors, or the laws of other governments) or from **constitutional provisions or enabling legislation**. Enabling legislation is a law the government itself passes that both authorizes a revenue (such as a tax) and legally requires it to be used for a specific purpose that outsiders can enforce.

<MultipleChoice id="MCQ-BAR-01083">

Bear City's council is its highest level of decision-making authority. At December 31, Year 2, the fund balances of the city's governmental funds include the following amounts:

| Item | Amount |
|---|--:|
| Unspent hotel tax proceeds; the ordinance that levied the tax legally requires them to be used for tourism promotion, a requirement outsiders can enforce | \$150,000 |
| Debt service reserve required by the city's bond covenants | 200,000 |
| Amount the council set aside by ordinance for road repairs | 100,000 |
| Amount the finance director earmarked for new software | 60,000 |

What amount should Bear City report as restricted fund balance?

- \$150,000
  > This leaves out the debt service reserve, perhaps because the city agreed to the covenants. Bondholders are creditors, outside parties whose constraints the city cannot remove on its own.
- \$200,000
  > This leaves out the hotel tax because the city passed the law itself. Enabling legislation that authorizes a revenue and legally requires its use for a purpose outsiders can enforce creates a restriction.
- [o] \$350,000
  > The hotel tax proceeds (\$150,000), constrained by enabling legislation, and the debt service reserve (\$200,000), required by creditors.
- \$450,000
  > This adds the road repair amount. A set-aside by the council's own ordinance is committed fund balance, because the council can remove it by the same type of action.

Restricted fund balance carries constraints the government cannot remove on its own: those imposed by outside parties such as creditors and grantors, and those imposed by a constitution or enabling legislation. The hotel tax and the bond reserve qualify, for \$150,000 + \$200,000 = \$350,000. The road repair amount is committed, and the finance director's earmark is assigned.

```drawing
id: FIG-BAR-01052
# Can the city lift the limit on its own?
text: No: restricted, $350,000: Bond covenants, $200,000; Hotel tax law, which outsiders can enforce, $150,000. Yes: not restricted: The council's own ordinance, $100,000; The finance director's plan, $60,000.
buckets
- No: restricted, $350,000
  - Bond covenants, $200,000
  - Hotel tax law, which outsiders // can enforce, $150,000
- Yes: not restricted
  - The council's own ordinance, $100,000
  - The finance director's plan, $60,000
```

</MultipleChoice>

### Committed {/* #committed */}

<Picture name="hands" />

Committed fund balance is constrained by **formal action** (an ordinance or resolution) of the government's highest level of decision-making authority, typically the city council or county board. Only the same body, through the same type of action, can remove or change the commitment. The action must be taken **before year-end**, although the exact amount may be determined after year-end.

<MultipleChoice id="MCQ-BAR-01084">

Bear City's council is its highest level of decision-making authority. At December 31, Year 2, the general fund's balance includes the following amounts:

| Item | Amount |
|---|--:|
| Set aside by an ordinance adopted November 15, Year 2, for a new fire station | \$300,000 |
| Set aside by an ordinance adopted December 10, Year 2, that commits the general fund's Year 2 excess of revenues over expenditures to park improvements; the amount was determined when the books were closed in February, Year 3 | 120,000 |
| Earmarked by the finance director, under authority delegated by the council, for software upgrades | 80,000 |
| Set aside by an ordinance adopted January 20, Year 3, for a library roof | 200,000 |

What amount should Bear City report as committed fund balance in its December 31, Year 2, general fund balance sheet?

- \$300,000
  > This leaves out the park amount because its size was not known until February. The formal action must come before year-end, but the amount may be determined afterward, so the \$120,000 is committed.
- [o] \$420,000
  > The fire station (\$300,000) and the park improvements (\$120,000), both committed by ordinances the council adopted before year-end.
- \$500,000
  > This adds the finance director's \$80,000 earmark. An official's earmark expresses intent, so it is assigned; only formal action of the council creates a commitment.
- \$620,000
  > This adds the library roof. The council adopted that ordinance after year-end, so at December 31, Year 2, the \$200,000 is not yet committed.

Committed fund balance is constrained by formal action of the highest level of decision-making authority, taken before year-end. The amount may be determined later, as long as the action itself comes first. Both the November and the December ordinances qualify: \$300,000 + \$120,000 = \$420,000. The finance director's earmark is assigned fund balance, and the library roof amount is still unassigned at December 31, Year 2, because the council acted after year-end.

```drawing
id: FIG-BAR-01053
# The ordinance must beat year-end, but the amount need not
text: A timeline. November 15: Fire station: $300,000. December 10: Year 2 excess. December 31. January 20: Library roof: too late. February: The excess is $120,000. A period: Committed if adopted here.
timeline 0..4 pad=200
- 0 w=330 November 15 ;; Fire station: $300,000
- 1.1 ^ w=420 December 10 ;; Year 2 excess
- 1.8 w=300 December 31
- 2.8 w=330 January 20 ;; Library roof: __=yellow too late__
- 4 ^ w=420 February ;; The excess is $120,000
- span green 0..1.8 Committed if adopted here
```

</MultipleChoice>

### Assigned {/* #assigned */}

Assigned fund balance reflects the government's **intent** to use resources for a specific purpose, where the intent falls short of a restriction or commitment. The intent can be expressed by the governing body itself or by a body or official it has delegated authority to, such as a finance committee or the finance director. No formal ordinance is needed. Two common sources of assigned fund balance:

- **Fund balance appropriated in next year's budget.** If the next year's budget uses part of the existing fund balance to cover a projected deficit, that amount (up to the projected excess of expenditures over revenues) is assigned. An assignment can never push unassigned fund balance below zero. Suppose next year's budget spends \$500,000 more than it brings in, but only \$420,000 is left after the nonspendable, restricted, and committed amounts. The government assigns \$420,000, not \$500,000.
- **Outstanding encumbrances.** Encumbered amounts are reported within whichever classification already applies to the resources; for ordinary General Fund money, that is usually assigned (see [Budgetary Accounting and Encumbrances](budgetary-accounting-and-encumbrances.md)). GASB 54 does not allow a separate "encumbrances" classification.

In governmental funds other than the General Fund, assigned also serves as the residual: whatever is not nonspendable, restricted, or committed is assigned to the purpose of that fund.

<MultipleChoice id="MCQ-BAR-01085">

Panda Township's general fund reports total fund balance of \$3,000,000 at June 30, Year 2. The township board is its highest level of decision-making authority. The fund balance relates to the following items, among others:

| Item | Amount |
|---|--:|
| Supplies inventory | \$60,000 |
| Outstanding purchase orders for general operating supplies | 90,000 |
| Amount the finance director, under authority delegated by the board, set aside for software upgrades | 150,000 |
| Existing fund balance used in the Year 3 budget, adopted in June, Year 2, to cover the projected excess of expenditures over revenues | 250,000 |
| Amount set aside by ordinance of the board for a new fire station | 400,000 |

What amount should Panda report as assigned fund balance in its June 30, Year 2, general fund balance sheet?

- \$240,000
  > This leaves out the \$250,000 of fund balance appropriated in the Year 3 budget. Using existing fund balance to cover a projected deficit in next year's budget is an assignment, up to the amount of the projected deficit.
- \$400,000
  > This leaves out the \$90,000 of outstanding encumbrances. GASB 54 has no separate encumbrance classification, and encumbrances of ordinary general fund resources are usually reported as assigned.
- [o] \$490,000
  > The encumbrances (\$90,000), the finance director's earmark (\$150,000), and the fund balance appropriated in the Year 3 budget (\$250,000).
- \$890,000
  > This adds the \$400,000 the board set aside by ordinance. Formal action by the highest level of decision-making authority makes that amount committed, not assigned.

Assigned fund balance reflects an intent to use resources for a specific purpose, expressed by the governing body or by an official it has authorized, that falls short of a restriction or commitment. The encumbrances, the finance director's earmark, and the fund balance used to balance next year's budget all qualify: \$90,000 + \$150,000 + \$250,000 = \$490,000. The inventory is nonspendable, and the fire station amount is committed because the board acted by ordinance.

</MultipleChoice>

### Unassigned {/* #unassigned */}

Unassigned fund balance is the residual classification for the **General Fund**: everything not placed in another classification.

:::warning[Critical Rule]

Only the **General Fund** reports a **positive** unassigned fund balance. Another governmental fund can report unassigned fund balance only as a **negative** amount, which arises when its expenditures for a purpose exceed the resources restricted, committed, and assigned to that purpose.

:::

```drawing
id: FIG-BAR-00224
# Only the General Fund has money unassigned
text: The five classifications of fund balance in two kinds of funds. The General Fund can report a positive amount in all five: nonspendable, restricted, committed, assigned, and unassigned. Other governmental funds can report a positive amount in the first four, and unassigned only as a deficit.
svg h=250
<text class="ax" x="443" y="36" text-anchor="middle">Nonspendable</text>
<rect x="310" y="60" width="266" height="84" fill="var(--track)" />
<rect x="310" y="158" width="266" height="84" fill="var(--track)" />
<text class="ax" x="719" y="36" text-anchor="middle">Restricted</text>
<rect x="586" y="60" width="266" height="84" fill="var(--track)" />
<rect x="586" y="158" width="266" height="84" fill="var(--track)" />
<text class="ax" x="995" y="36" text-anchor="middle">Committed</text>
<rect x="862" y="60" width="266" height="84" fill="var(--track)" />
<rect x="862" y="158" width="266" height="84" fill="var(--track)" />
<text class="ax" x="1271" y="36" text-anchor="middle">Assigned</text>
<rect x="1138" y="60" width="266" height="84" fill="var(--track)" />
<rect x="1138" y="158" width="266" height="84" fill="var(--track)" />
<text class="ax" x="1547" y="36" text-anchor="middle">Unassigned</text>
<rect x="1414" y="60" width="266" height="84" fill="var(--tint)" />
<text class="ax" x="1547" y="212" text-anchor="middle">Only a deficit</text>
<text x="0" y="114" font-weight="500">General Fund</text><text x="0" y="212" font-weight="500">Other funds</text>
[phone]
svg h=480 w=760
<text x="410" y="36" text-anchor="middle" font-weight="500">General Fund</text><text x="650" y="36" text-anchor="middle" font-weight="500">Other funds</text>
<text x="0" y="109">Nonspendable</text><rect x="295" y="60" width="230" height="74" fill="var(--track)" />
<rect x="535" y="60" width="225" height="74" fill="var(--track)" />
<text x="0" y="193">Restricted</text><rect x="295" y="144" width="230" height="74" fill="var(--track)" />
<rect x="535" y="144" width="225" height="74" fill="var(--track)" />
<text x="0" y="277">Committed</text><rect x="295" y="228" width="230" height="74" fill="var(--track)" />
<rect x="535" y="228" width="225" height="74" fill="var(--track)" />
<text x="0" y="361">Assigned</text><rect x="295" y="312" width="230" height="74" fill="var(--track)" />
<rect x="535" y="312" width="225" height="74" fill="var(--track)" />
<text x="0" y="445">Unassigned</text><rect x="295" y="396" width="230" height="74" fill="var(--tint)" />
<text class="ax" x="648" y="445" text-anchor="middle">Only a deficit</text>
```

<MultipleChoice id="MCQ-BAR-01086">

In Year 2, Polar County's library special revenue fund spent more than the resources restricted, committed, and assigned to it, leaving a deficit fund balance of \$25,000. The county's general fund has unassigned fund balance of \$1,400,000. How should Polar report the \$25,000 deficit in the library fund's balance sheet?

- [o] As negative unassigned fund balance
  > A governmental fund other than the General Fund reports unassigned fund balance only as a negative amount, which arises when spending for a purpose exceeds the resources restricted, committed, and assigned to it.
- As negative restricted fund balance
  > The restricted resources have been used up, so restricted fund balance is zero. Spending beyond them is a deficit with no constraint behind it, reported as unassigned.
- As negative assigned fund balance
  > Assigned is the residual classification of a fund other than the General Fund only while the residual is positive. A deficit is reported as negative unassigned fund balance.
- As a reduction of the General Fund's balance
  > Each fund reports its own fund balance, so the deficit stays in the library fund. The General Fund's balance would change only if it transferred resources to cover the deficit.

Only the General Fund reports a positive unassigned fund balance. Another governmental fund reports unassigned fund balance only as a negative amount, when its expenditures for a purpose exceed the resources restricted, committed, and assigned to that purpose. The library fund's restricted, committed, and assigned balances are zero, and its \$25,000 deficit is reported as negative unassigned fund balance.

</MultipleChoice>

---

## Spending Order {/* #spending-order */}

<Picture name="which-jar-first" />

When an expenditure qualifies for more than one classification, which resources are used first? The answer comes in two steps.

- **Restricted or unrestricted first?** GASB 54 leaves this to the government's own policy. Most governments spend restricted amounts first, so that money with outside strings attached is used for its purpose before general resources.
- **Within unrestricted amounts**, GASB 54 sets a default that applies when the government has no policy: **committed** amounts are spent first, then **assigned**, then **unassigned**. The more constrained money goes first.

A government may adopt a different policy, for example spending unassigned before assigned. If an exam question states a policy, follow it; if it does not, assume restricted first and then the GASB 54 default. Either way, the policy is disclosed in the notes.

For example, Kodiak County has a \$550,000 bill for road repairs. For roads, its General Fund has \$300,000 restricted, \$200,000 committed, and \$100,000 assigned. The county's policy is to spend restricted amounts first, and it has no policy for the rest.

- **Restricted:** all \$300,000 goes first, which leaves \$250,000 of the bill.
- **Committed:** all \$200,000 goes next, which leaves \$50,000.
- **Assigned:** the last \$50,000 comes from here, so **\$50,000** of the assigned amount is left.

The bill never reaches the unassigned balance. Money that is free for any purpose stays free for as long as possible.

```drawing
id: FIG-BAR-00225
# The most constrained money is spent first
text: The usual order of spending. Restricted money goes first, by most governments' own policy. Then come committed, assigned, and unassigned money, which is the default order when a government has no policy.
svg h=368
<trail y="220" stops="210, 630, 1050, 1470" />
<picture name="padlock" x="210" y="160" width="160" height="160" />
<text x="210" y="308" text-anchor="middle" font-weight="500">Restricted</text><text class="ax" x="210" y="354" text-anchor="middle">By most policies</text>
<picture name="gavel" x="630" y="160" width="160" height="160" />
<text x="630" y="308" text-anchor="middle" font-weight="500">Committed</text><text class="ax" x="630" y="354" text-anchor="middle">By default</text>
<picture name="four-envelopes" x="1050" y="160" width="160" height="160" />
<text x="1050" y="308" text-anchor="middle" font-weight="500">Assigned</text><text class="ax" x="1050" y="354" text-anchor="middle">By default</text>
<picture name="wallet" x="1470" y="160" width="160" height="160" />
<text x="1470" y="308" text-anchor="middle" font-weight="500">Unassigned</text><text class="ax" x="1470" y="354" text-anchor="middle">By default</text>
[phone]
cards h=190
- ![padlock] Restricted ;; First, by most policies
- ![gavel] Committed ;; Next, by default
- ![four-envelopes] Assigned ;; Then this, by default
- ![wallet] Unassigned ;; Last, by default
```

<MultipleChoice id="MCQ-BAR-01087">

At January 1, Year 2, Bear City's general fund has \$900,000 of unassigned fund balance and the following amounts for park improvements:

| Source | Amount |
|---|--:|
| Unspent state grant, restricted to park improvements | \$40,000 |
| Committed to park improvements by council ordinance | 120,000 |
| Assigned to park improvements by the finance director | 50,000 |

The city's policy is to spend restricted amounts before unrestricted ones, but it has no policy on the order of unrestricted amounts. The fund's only park activity in Year 2 is spending of \$190,000. What amounts should Bear City report as assigned and committed fund balance for park improvements, respectively, at December 31, Year 2?

- \$0; \$0
  > This spends the committed and assigned amounts before the grant, which leaves part of the grant unspent. The city's policy is to use restricted resources first.
- \$0; \$20,000
  > This spends assigned amounts before committed ones. With no policy of its own, the city follows the GASB 54 default: committed first, then assigned, then unassigned.
- [o] \$20,000; \$0
  > The grant (\$40,000) goes first under the city's policy, then all \$120,000 of committed fund balance, then \$30,000 of the assigned amount, leaving \$20,000 assigned.
- \$50,000; \$120,000
  > This spends unassigned fund balance before the committed and assigned amounts. The GASB 54 default spends the more constrained unrestricted amounts first.

The city's policy puts restricted resources first, so the \$40,000 grant is spent first. Because the city has no policy for unrestricted amounts, the GASB 54 default applies to them: committed, then assigned, then unassigned. The remaining \$150,000 uses all \$120,000 of committed fund balance and \$30,000 of the assigned amount. At year-end, \$20,000 remains assigned to park improvements, nothing remains committed, and unassigned fund balance is still \$900,000.

```drawing
id: FIG-BAR-01054
# Spending $190,000 stops inside the assigned money
text: A bar. Park money, in the order it is spent: $40,000 (restricted), $120,000 (committed), $50,000 (assigned) and $190,000. Left over: $20,000 assigned. Unassigned is never touched.
stack max=210000 Park money, in the order it is spent
- gray 40000 $40,000 ;; Restricted
- dark 120000 $120,000 ;; Committed
- green 50000 $50,000 ;; Assigned
- (mark) 190000 $190,000
small Left over: $20,000 assigned. Unassigned is never touched.
```

</MultipleChoice>

---

## Fund Balance by Fund Type {/* #fund-balance-by-fund-type */}

| Fund type | Classifications typically used |
|---|---|
| **General Fund** | All five; the only fund with positive unassigned |
| **Special revenue fund** | Restricted or committed (its main revenue source must be restricted or committed); assigned for any other resources |
| **Capital projects fund** | Restricted, committed, or assigned |
| **Debt service fund** | Restricted, committed, or assigned |
| **Permanent fund** | Nonspendable (the principal) and restricted (the spendable earnings) |

### Special Revenue Funds {/* #special-revenue-funds */}

<Picture name="fuel-tax-for-roads" />

The table's entry for special revenue funds carries a condition that decides whether the fund can exist at all. GASB 54 defines a special revenue fund by its revenue, not its purpose. One or more specific revenue sources that are **restricted or committed** to a purpose other than debt service or capital projects must be the fund's foundation, and they must be expected to continue to provide a **substantial portion** of its inflows. A state motor fuel tax that state law dedicates to road maintenance qualifies, and so does a hotel tax that the council commits to tourism by ordinance.

Other resources may also flow into the fund, such as investment earnings or transfers from the general fund, if they are restricted, committed, or assigned to the fund's purpose. They cannot be the foundation, though. An activity financed mainly by general fund transfers that the finance director assigns to it is not a special revenue fund; it belongs in the general fund.

The test is not passed once and forgotten. If a government no longer expects a substantial portion of the fund's inflows to come from restricted or committed revenue sources, for example because the dedicated grant program that financed it has ended, it stops reporting the fund as a special revenue fund and reports the fund's remaining resources in the general fund. The resources keep their constraints when they move: unspent grant money that the grant agreement still restricts becomes restricted fund balance of the general fund.

<MultipleChoice id="MCQ-BAR-01088">

Bear City's council, its highest level of decision-making authority, wants to report the city's parks department in a special revenue fund. Under which of the following circumstances may the city do so?

- Transfers from the general fund that the finance director assigns to parks provide most of its inflows
  > Assigned resources may flow into a special revenue fund, but they cannot be its foundation. The foundation must be a restricted or committed revenue source.
- Investment earnings that the council intends to use for parks provide most of its inflows
  > The council's intent, without formal action, makes the earnings assigned at most, and assigned resources cannot be the foundation of a special revenue fund.
- A state grant restricted to park programs, which ends this year, provides most of its inflows
  > The grant is restricted, but the foundation must be expected to continue to provide a substantial portion of the fund's inflows. A source that ends this year does not.
- [o] Park fees that a council ordinance commits to parks provide most of its inflows
  > A revenue source committed by formal action of the council is a valid foundation, and it provides a substantial portion of the fund's inflows.

A special revenue fund accounts for the proceeds of specific revenue sources that are restricted or committed to a purpose other than debt service or capital projects, and those sources must be expected to continue to provide a substantial portion of the fund's inflows. Park fees committed by ordinance meet the test. Assigned transfers or earnings may be reported in the fund once it exists, but they cannot be its foundation, and a restricted grant that is ending cannot sustain it.

```drawing
id: FIG-BAR-01055
# A special revenue fund needs a source that holds and lasts
text: Questions in order. Is its source restricted or committed? If no: Assigned transfers and earnings. Will that source go on paying most of it? If no: The grant that ends this year. At the end: Park fees, committed by ordinance.
fork
- Is its source restricted or committed? | No > Assigned transfers and earnings
- Will that source go on paying most of it? | No > The grant that ends this year
- (end) Park fees, committed by ordinance
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-01089">

Grizzly County's emergency services special revenue fund was financed mainly by a federal grant program that ended in Year 2. The county expects the fund's future inflows to be only assigned transfers from the general fund. At December 31, Year 2, the fund holds \$400,000 that the grant agreement still restricts to emergency services. How should Grizzly report the \$400,000 in its balance sheet?

- [o] As restricted fund balance of the general fund
  > The fund no longer qualifies as a special revenue fund, so its remaining resources move to the general fund, and the grantor's restriction moves with them.
- As unassigned fund balance of the general fund
  > Moving to the general fund does not remove the grantor's restriction. Only resources with no constraint are unassigned.
- As assigned fund balance of the emergency services fund
  > This keeps the fund and classifies the money by its future financing. The fund no longer qualifies, and the grant agreement still restricts this money wherever it is reported.
- As restricted fund balance of the emergency services fund
  > The fund no longer qualifies. Once a government no longer expects restricted or committed revenue sources to provide a substantial portion of a fund's inflows, it stops reporting the fund as a special revenue fund.

GASB 54 requires a government to stop reporting a special revenue fund, and to report its remaining resources in the general fund, when it no longer expects a substantial portion of the fund's inflows to come from restricted or committed revenue sources. Assigned general fund transfers cannot sustain the fund. The \$400,000 is still restricted by the grant agreement, so it is reported as restricted fund balance of the general fund.

</MultipleChoice>

---

## Stabilization Arrangements {/* #stabilization-arrangements */}

Many governments keep a "rainy day" amount for emergencies or revenue shortfalls. GASB 54 classifies it by the source of the constraint, but it sets a high bar for anything other than unassigned.

| Circumstance | Classification |
|---|---|
| Required by enabling legislation, a constitution, or an outside party | **Restricted** |
| Set by formal action of the highest decision-making authority, with specific circumstances for its use that are not expected to occur routinely | **Committed** |
| Does not meet the criteria for restricted or committed | **Unassigned** (in the General Fund) |

The last row is the one candidates miss. A stabilization amount that is only informally earmarked, or whose conditions for use are routine, is **not** assigned. It stays in unassigned fund balance. GASB 54 gives an example of a routine condition: an arrangement that lets the government use the money to offset an anticipated revenue shortfall does not qualify as committed, even if the governing body created it by ordinance, because budget shortfalls can be expected to occur routinely. By contrast, a specific condition that is not expected to recur routinely, such as a declared emergency, can support a commitment.

```drawing
id: FIG-BAR-00226
# A rainy day fund is never assigned
text: Three rainy day amounts. One required by a constitution, enabling legislation, or an outside party is restricted. One set by formal action for a declared emergency, which is not expected to be routine, is committed. One set aside informally, or for a routine revenue shortfall, stays unassigned.
cards h=220
- ![law-books] Required by law or // an outside party ;; Restricted
- ![lectern] An ordinance, for a // declared emergency ;; Committed
- ![cookie-tin] Informal, or for a // routine shortfall ;; Unassigned
```

<MultipleChoice id="MCQ-BAR-01090">

Bear City's council, its highest level of decision-making authority, set aside \$1,000,000 of general fund balance by ordinance. The money may be used in any year in which budgeted revenues fall short of budgeted expenditures. No outside party, constitutional provision, or enabling legislation requires the set-aside. How should Bear City classify the \$1,000,000 in its general fund balance sheet?

- Restricted
  > Restricted fund balance requires a constraint imposed by outside parties or by a constitution or enabling legislation. The council's own ordinance does not qualify.
- Committed
  > Formal action alone is not enough for a stabilization amount. It is committed only if it may be used in specific circumstances that are not expected to occur routinely, and budget shortfalls occur routinely.
- Assigned
  > GASB 54 does not allow a stabilization amount that fails the committed criteria to be reported as assigned. In the general fund it is unassigned.
- [o] Unassigned
  > A stabilization amount that meets neither the restricted nor the committed criteria is reported as unassigned in the general fund. Money usable whenever the budget does not balance is not set aside for a non-routine circumstance.

GASB 54 classifies stabilization amounts by the source of the constraint, but it sets a high bar for committed: formal action of the highest level of decision-making authority, and specific circumstances for using the money that are not expected to occur routinely. A gap between budgeted revenues and budgeted expenditures can arise in any year, so the ordinance does not create a commitment, despite being formal action. With no outside or legal restriction, the \$1,000,000 remains part of unassigned fund balance in the general fund.

</MultipleChoice>

### Minimum Fund Balance Policies and Disclosures {/* #minimum-fund-balance-policies-and-disclosures */}

<Picture name="tax-shelter" />

Instead of setting aside a stabilization amount, many governments adopt a **minimum fund balance policy**, such as a rule that the general fund keep fund balance equal to at least two months of operating expenditures. The policy sets a floor for the fund as a whole rather than setting money aside for a specific purpose, so it creates no classification of its own. It moves nothing out of unassigned fund balance; the government describes the policy in the notes instead.

For example, Polar County's general fund has total fund balance of \$5,000,000, of which \$100,000 is prepaid items and \$600,000 is an unspent grant restricted by the grantor; the rest has no constraint. The board's policy requires a minimum fund balance of 15% of next year's budgeted expenditures of \$20,000,000, or \$3,000,000. The fund reports \$100,000 nonspendable, \$600,000 restricted, and \$4,300,000 unassigned. The \$3,000,000 floor is part of unassigned fund balance and appears only in the note.

The notes also explain how the government classifies fund balance. GASB 54 requires these disclosures:

- For committed fund balance, the government's highest level of decision-making authority and the formal action required to establish, modify, or rescind a commitment.
- For assigned fund balance, the body or official authorized to assign amounts, and the policy under which the governing body gave that authority.
- Whether restricted or unrestricted amounts are spent first, and the order in which committed, assigned, and unassigned amounts are spent.
- For stabilization arrangements, even those reported as unassigned, the authority that established them, the requirements for additions, the conditions for spending, and the balance if the statements do not show it.
- Significant encumbrances, along with the government's other significant commitments, and the purpose of each major special revenue fund.

<MultipleChoice id="MCQ-BAR-01091">

Grizzly County's highest level of decision-making authority is its board. At June 30, Year 2, its general fund has total fund balance of \$6,000,000, which includes the following:

| Item | Amount |
|---|--:|
| Supplies inventory | \$200,000 |
| Unspent state grant restricted to public health | 1,000,000 |
| Amount set aside by board ordinance for a new fire station | 800,000 |
| Amount the finance director, under authority delegated by the board, earmarked for vehicle replacement | 500,000 |

The board's policy is to keep general fund balance of at least 10% of the next year's budgeted expenditures, which are \$30,000,000. What amount should Grizzly report as unassigned fund balance in its June 30, Year 2, general fund balance sheet?

- \$500,000
  > This removes the \$3,000,000 minimum from unassigned, as if the policy committed it. A minimum fund balance policy sets a floor for the fund rather than setting money aside for a specific purpose, so it creates no classification.
- [o] \$3,500,000
  > Total fund balance less the inventory (nonspendable), the grant (restricted), the fire station (committed), and the earmark (assigned). The minimum balance stays in unassigned.
- \$3,700,000
  > This leaves the supplies inventory in unassigned. Inventory is not in spendable form, so \$200,000 of fund balance is nonspendable.
- \$4,000,000
  > This leaves the finance director's earmark in unassigned. An official the board has authorized can assign fund balance without an ordinance.

Unassigned fund balance is the residual: \$6,000,000 - \$200,000 nonspendable - \$1,000,000 restricted - \$800,000 committed - \$500,000 assigned = \$3,500,000. The policy's \$3,000,000 minimum (10% × \$30,000,000) is not a separate classification. It is part of the \$3,500,000 of unassigned fund balance, and the county describes the policy in the notes.

```drawing
id: FIG-BAR-01056
# The policy's minimum sits inside unassigned
text: Bars to compare. Total fund balance: $6,000,000: $3,500,000 (unassigned) and $2,500,000 (the other four). The board's minimum: $3,000,000 (10% of next year's budget).
stack max=6000000 Total fund balance: $6,000,000
- green 3500000 $3,500,000 ;; Unassigned
- gray 2500000 $2,500,000 ;; The other four
stack max=6000000 The board's minimum
- dark 3000000 $3,000,000 ;; 10% of next year's budget
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-01092">

Bear City's council, its highest level of decision-making authority, commits fund balance by ordinance, and the finance director assigns amounts under authority the council delegated. Which of the following must Bear City disclose about its fund balance in the notes to its financial statements?

- Projected unassigned fund balance at the end of next year
  > The notes describe the classifications at the statement date and the policies behind them. GASB 54 does not call for a forecast of future balances.
- Total general fund balance for each of the last ten years
  > Ten-year trend information belongs in the statistical section of an annual comprehensive financial report, not in the notes to the financial statements.
- [o] The formal action required to commit fund balance
  > GASB 54 requires the notes to name the highest level of decision-making authority and the formal action, here an ordinance, that establishes, modifies, or rescinds a commitment.
- Investment earnings on resources in committed fund balance
  > GASB 54 does not require earnings to be traced to fund balance classifications. Its disclosures describe how amounts are committed and assigned, not what they earn.

GASB 54 requires notes on how fund balance is classified: for committed amounts, the highest level of decision-making authority and the formal action required to establish, modify, or rescind a commitment; for assigned amounts, the body or official authorized to assign them and the policy behind that authority; the spending-order policies; details of stabilization arrangements and any minimum fund balance policy; and significant encumbrances. Forecasts, ten-year trends, and earnings by classification are not among them.

</MultipleChoice>

---

## Journal Entries for Reclassifications {/* #journal-entries-for-reclassifications */}

Reclassifying fund balance moves amounts between classifications. It never involves revenues or expenditures, and it never changes total fund balance.

The council passes an ordinance committing \$500,000 for a park renovation:

```journal
Dr. Fund Balance (Unassigned)[e] 500,000
Cr. Fund Balance (Committed)[e] 500,000
```

The finance director, under authority delegated by the council, earmarks \$200,000 for technology upgrades:

```journal
Dr. Fund Balance (Unassigned)[e] 200,000
Cr. Fund Balance (Assigned)[e] 200,000
```

The council later rescinds the park commitment by ordinance:

```journal
Dr. Fund Balance (Committed)[e] 500,000
Cr. Fund Balance (Unassigned)[e] 500,000
```

At year-end, the General Fund has \$75,000 of supplies inventory under the consumption method:

```journal
Dr. Fund Balance (Unassigned)[e] 75,000
Cr. Fund Balance (Nonspendable)[e] 75,000
```

<MultipleChoice id="MCQ-BAR-01093">

At January 1, Year 2, Bear City's General Fund balance of \$1,500,000 was entirely unassigned. The council is the city's highest level of decision-making authority. During Year 2:

| Event | Amount |
|---|--:|
| Excess of revenues over expenditures for the year | \$400,000 |
| Council ordinance committing fund balance to a park renovation, adopted in March | 500,000 |
| Finance director's earmark for technology upgrades, under authority delegated by the council | 200,000 |
| Council ordinance rescinding the park commitment, adopted in November | 500,000 |
| Supplies inventory on hand at December 31 (consumption method; none on hand at January 1) | 75,000 |

What amount should Bear report as unassigned fund balance in its December 31, Year 2, General Fund balance sheet?

- \$1,125,000
  > This leaves the park commitment in place. The council rescinded it by ordinance in November, which moved the \$500,000 back to unassigned.
- [o] \$1,625,000
  > Total fund balance of \$1,900,000 less nonspendable inventory of \$75,000 and the \$200,000 assigned for technology. The park commitment was rescinded.
- \$1,700,000
  > This leaves the supplies inventory in unassigned. Inventory is not in spendable form, so \$75,000 of fund balance is nonspendable.
- \$1,825,000
  > This leaves the finance director's earmark in unassigned. An official the council has authorized can assign fund balance; no ordinance is needed.

Total fund balance is \$1,500,000 + \$400,000 = \$1,900,000; the reclassifications move amounts between classifications without changing that total. At year-end, \$75,000 is nonspendable (the inventory), \$200,000 is assigned (the earmark), and nothing is committed, because the park commitment was rescinded. Unassigned is the residual: \$1,900,000 - \$75,000 - \$200,000 = \$1,625,000.

```drawing
id: FIG-BAR-01057
# The park commitment leaves in March and returns in November
text: A running total: January 1, $1,500,000; Year's excess, plus $400,000; March ordinance, minus $500,000; November ordinance, plus $500,000; director's earmark, minus $200,000; supplies on hand, minus $75,000; unassigned, $1,625,000.
bridge h=360 min=1000000 $
- (start) January 1 | 1500000
- Year's // excess | +400000
- March // ordinance | -500000
- November // ordinance | +500000
- Director's // earmark | -200000
- Supplies // on hand | -75000
- (total) Unassigned | 1625000
small The columns start at $1,000,000.
[phone]
table | Amount
- January 1 | $1,500,000
- Year's excess | 400,000
- March ordinance | (500,000)
- November ordinance | 500,000
- Director's earmark | (200,000)
- Supplies on hand | (75,000)
- (total) Unassigned | $1,625,000
```

</MultipleChoice>

### Adjusting Classifications at Year-End {/* #adjusting-classifications-at-year-end */}

<Picture name="books-close" />

Each classification is a balance, not a flow. At year-end it must equal the amount that meets its definition on that date, so a reclassification entry moves only the difference between what the account already holds and what it should hold. This matters when the year's revenues, expenditures, and other financing sources and uses are closed to unassigned fund balance, as in this book's examples. Spending committed or assigned resources then reduces unassigned fund balance first, and the year-end entry moves the amount spent out of the committed or assigned account and back to unassigned.

Suppose Panda Township's General Fund begins Year 2 with \$75,000 of nonspendable fund balance for supplies and \$300,000 committed by ordinance to a new playground. During Year 2 the township spends \$120,000 of the playground money, and supplies on hand fall to \$60,000. After the actual accounts are closed, nonspendable must come down to \$60,000 and committed to \$180,000:

```journal
Dr. Fund Balance (Nonspendable)[e] 15,000
Dr. Fund Balance (Committed)[e] 120,000
Cr. Fund Balance (Unassigned)[e] 135,000
```

If supplies had risen instead, the entry would debit unassigned and credit nonspendable for the increase. Like every reclassification, these entries leave total fund balance unchanged.

```drawing
id: FIG-BAR-00227
# The money already spent goes back to unassigned
text: Panda Township's General Fund at the end of Year 2. Before the entry, it holds $75,000 as nonspendable for supplies and $300,000 as committed to a playground. Supplies have fallen to $60,000, and $120,000 of the playground money is spent, which leaves $180,000. The entry moves the other $135,000 to unassigned. Total fund balance does not change.
stack max=375000 Before the entry
- dark 75000 $75,000 ;; Nonspendable
- gray 300000 $300,000 ;; Committed
stack max=375000 After the entry
- dark 60000 $60,000 ;; Nonspendable
- gray 180000 $180,000 ;; Committed
- green 135000 $135,000 ;; Unassigned
```

<MultipleChoice id="MCQ-BAR-01094">

Polar County's general fund began Year 2 with nonspendable fund balance of \$80,000 for supplies and committed fund balance of \$600,000 for a fire station. During the year, it spent \$250,000 of the committed resources on the station's design. Supplies on hand at December 31, Year 2, were \$50,000. The county closes revenues and expenditures to unassigned fund balance and then adjusts the other classifications. What net amount should Polar credit to Fund Balance (Unassigned) in the adjusting entry?

- \$30,000
  > This adjusts only the inventory and leaves committed fund balance at \$600,000. The \$250,000 spent on the design is no longer committed, so committed must come down to the \$350,000 that remains.
- \$220,000
  > This treats the drop in supplies as an increase in nonspendable fund balance, debiting unassigned \$30,000. Less inventory on hand means less nonspendable fund balance, so the \$30,000 moves back to unassigned.
- \$250,000
  > This adjusts only the committed balance. Nonspendable fund balance must also come down, from \$80,000 to the \$50,000 of supplies on hand.
- [o] \$280,000
  > Committed falls by the \$250,000 spent (to \$350,000) and nonspendable by \$30,000 (to \$50,000), and both amounts move to unassigned.

The year's expenditures, including the \$250,000 of design costs, were closed to unassigned fund balance. Each other classification must now equal its year-end amount: committed \$600,000 - \$250,000 = \$350,000, and nonspendable \$50,000. The entry debits Fund Balance (Committed) \$250,000 and Fund Balance (Nonspendable) \$30,000 and credits Fund Balance (Unassigned) \$280,000, leaving total fund balance unchanged.

</MultipleChoice>

---

## Comprehensive Example {/* #comprehensive-example */}

**Panda Township General Fund, June 30, 20X5.** Total fund balance is \$4,200,000. The township has the following items:

| Item | Amount | Source of constraint |
|---|--:|---|
| Inventory of supplies | \$90,000 | Not in spendable form |
| Prepaid insurance | 35,000 | Not in spendable form |
| Unspent state grant for road maintenance | 600,000 | State law |
| Unspent federal grant for homeless services | 280,000 | Federal grantor |
| Ordinance setting aside money for a new fire station | 1,000,000 | Formal action of the township board |
| Finance director's earmark for IT systems | 350,000 | Official authorized by the board |
| Rainy day amount set by informal board policy, with no specific conditions for use | 400,000 | No qualifying constraint |

**Classification:**

| Classification | Components | Amount |
|---|---|--:|
| **Nonspendable** | Inventory \$90,000 + prepaid insurance \$35,000 | **\$125,000** |
| **Restricted** | State road grant \$600,000 + federal grant \$280,000 | **\$880,000** |
| **Committed** | Fire station ordinance | **\$1,000,000** |
| **Assigned** | IT earmark | **\$350,000** |
| **Unassigned** | \$4,200,000 - \$125,000 - \$880,000 - \$1,000,000 - \$350,000 (includes the \$400,000 rainy day amount) | **\$1,845,000** |
| **Total fund balance** | | **\$4,200,000** |

The rainy day amount does not meet the GASB 54 criteria for restricted or committed, so it remains part of unassigned fund balance.

<Picture name="calculator-tape" />

A good method for any fund balance question: start with the total, pull out the nonspendable amounts first, classify the spendable amounts by the source and strength of each constraint, and let unassigned be the residual.

```drawing
id: FIG-BAR-00228
# Unassigned is what the other four leave
text: Panda Township's General Fund balance of $4,200,000 at June 30, 20X5. Nonspendable is $125,000, restricted $880,000, committed $1,000,000, and assigned $350,000. The rest, $1,845,000, is unassigned, and it includes the $400,000 that the board calls a rainy day amount.
slide: bar/14.7/layers
svg h=400
<text x="0" y="41">Nonspendable</text><bar x="330" y="0" width="76" height="56" class="gray" /><text x="430" y="41">$125,000</text>
<text x="0" y="125">Restricted</text><bar x="330" y="84" width="534" height="56" class="gray" /><text x="888" y="125">$880,000</text>
<text x="0" y="209">Committed</text><bar x="330" y="168" width="607" height="56" class="gray" /><text x="961" y="209">$1,000,000</text>
<text x="0" y="293">Assigned</text><bar x="330" y="252" width="212" height="56" class="gray" /><text x="566" y="293">$350,000</text>
<text x="0" y="377">Unassigned</text><bar x="330" y="336" width="1120" height="56" class="green" /><text x="1474" y="377" fill="var(--green-text)" font-weight="500">$1,845,000</text>
[phone]
svg h=640 w=760
<text x="0" y="36">Nonspendable</text><text x="760" y="36" text-anchor="end">$125,000</text><bar x="0" y="54" width="51" height="40" class="gray" />
<text x="0" y="170">Restricted</text><text x="760" y="170" text-anchor="end">$880,000</text><bar x="0" y="188" width="362" height="40" class="gray" />
<text x="0" y="304">Committed</text><text x="760" y="304" text-anchor="end">$1,000,000</text><bar x="0" y="322" width="412" height="40" class="gray" />
<text x="0" y="438">Assigned</text><text x="760" y="438" text-anchor="end">$350,000</text><bar x="0" y="456" width="144" height="40" class="gray" />
<text x="0" y="572">Unassigned</text><text x="760" y="572" text-anchor="end" fill="var(--green-text)" font-weight="500">$1,845,000</text><bar x="0" y="590" width="760" height="40" class="green" />
```

---

## Fund Balance vs. Net Position {/* #fund-balance-vs-net-position */}

Fund balance (governmental funds) and net position (government-wide) are different measures.

| | Fund balance | Net position |
|---|---|---|
| **Measurement focus and basis** | Current financial resources, modified accrual | Economic resources, accrual |
| **Includes capital assets and long-term liabilities?** | No | Yes |
| **Components** | Nonspendable, restricted, committed, assigned, unassigned | Net investment in capital assets, restricted, unrestricted |

Committed and assigned fund balance have no counterpart in net position. Constraints imposed by the government's own governing body are not restrictions, so in the government-wide statements those amounts are part of **unrestricted** net position. See [Net Position and Components](net-position-and-components.md). The required reconciliation from total governmental fund balances to governmental activities net position is covered in [Deriving Government-Wide Financial Statements](deriving-government-wide-financial-statements.md).

<Picture name="permanent-principal" />

Nonspendable fund balance splits between the two. Inventory and prepaid items are nonspendable only because of their form; no outside party restricts them, so they are part of unrestricted net position. The principal of a permanent fund must be kept intact under the terms of a donor or a law, so it is restricted net position, reported as **nonexpendable**.

<MultipleChoice id="MCQ-BAR-01095">

At December 31, Year 2, Bear City's governmental funds report the following fund balances:

| Fund and classification | Amount |
|---|--:|
| General fund: nonspendable (supplies inventory) | \$50,000 |
| General fund: restricted (unspent federal grant) | 200,000 |
| General fund: committed by council ordinance | 300,000 |
| General fund: assigned by the finance director | 100,000 |
| General fund: unassigned | 600,000 |
| Permanent fund: nonspendable (principal that must be kept intact) | 500,000 |
| Permanent fund: restricted (earnings available for cemetery care) | 30,000 |

Ignore capital assets, long-term liabilities, and other reconciling items. What amount of these resources should Bear City report as unrestricted net position of governmental activities in its December 31, Year 2, government-wide statement of net position?

- \$600,000
  > This counts only unassigned fund balance. The committed and assigned amounts and the supplies inventory carry no external restriction either, so they are unrestricted net position too.
- \$750,000
  > This treats the committed amount as restricted because the council acted by ordinance. A constraint the government imposes on itself, and can remove, is not a restriction of net position.
- \$1,000,000
  > This treats all nonspendable fund balance as restricted, including the inventory. Inventory is nonspendable only because of its form; only the permanent fund principal is restricted.
- [o] \$1,050,000
  > The inventory (\$50,000), committed (\$300,000), assigned (\$100,000), and unassigned (\$600,000) amounts carry no external restriction.

Of the \$1,780,000 of total fund balance, restricted net position is the grant (\$200,000), the permanent fund principal (\$500,000, nonexpendable), and the permanent fund's earnings (\$30,000), or \$730,000. Everything else is unrestricted: \$1,780,000 - \$730,000 = \$1,050,000. Committed and assigned fund balance have no counterpart in net position, and nonspendable fund balance is restricted only when an outside party or a law requires the resources to be kept intact.

```drawing
id: FIG-BAR-01058
# Nonspendable can turn into either kind of net position
text: A table. Supplies, $50,000, Fund balance: Nonspendable; Net position: Unrestricted. Permanent principal, $500,000, Fund balance: Nonspendable; Net position: Restricted. Grant and earnings, $230,000, Fund balance: Restricted; Net position: Restricted. All the rest, $1,000,000, Fund balance: Committed, assigned, unassigned; Net position: Unrestricted.
table Year-end amount | Fund balance | Net position
- Supplies, $50,000 | Nonspendable | __Unrestricted__
- Permanent principal, $500,000 | Nonspendable | __Restricted__
- Grant and earnings, $230,000 | Restricted | Restricted
- All the rest, $1,000,000 | Committed, assigned, unassigned | Unrestricted
[phone]
table Amount | In the fund | Net position
- $50,000 | Nonspendable | __Unrestricted__
- $500,000 | Nonspendable | __Restricted__
- $230,000 | Restricted | Restricted
- $1,000,000 | The rest | Unrestricted
```

</MultipleChoice>

---

## Summary {/* #summary */}

| Classification (GASB 54) | Constraint source | Where it can be positive |
|---|---|---|
| **Nonspendable** | Not in spendable form (inventory, prepaids) or legally/contractually required to stay intact (permanent fund principal) | Any governmental fund |
| **Restricted** | External parties (creditors, grantors, contributors), constitutional provisions, or enabling legislation | Any governmental fund |
| **Committed** | Formal action by the government's **highest level of decision-making authority** before year-end (requires the same formal action to remove) | Any governmental fund |
| **Assigned** | Management's intended use (or residual positive balance in non-General governmental funds) | Any governmental fund |
| **Unassigned** | Residual balance with no constraint | Positive **only in the General Fund**; negative unassigned can appear in any governmental fund with a deficit |

---

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-BAR-01096">

Kodiak County's board is its highest level of decision-making authority, and it has authorized the finance director to assign fund balance. At December 31, Year 2, the general fund's balance includes the following amounts:

| Item | Amount |
|---|--:|
| Set aside by board ordinance in Year 1 for road resurfacing; in December, Year 2, the finance director issued a memo redirecting the money to a new records system, and the board took no action | \$400,000 |
| Earmarked by the finance director for police vehicles | 150,000 |

The \$400,000 includes \$40,000 of open purchase orders for resurfacing materials. What amounts should Kodiak report as committed and assigned fund balance, respectively, in its December 31, Year 2, general fund balance sheet?

- \$0; \$550,000
  > This treats the memo as moving the road money to assigned. Only the board, through the same type of formal action, can modify or remove a commitment; authority to assign does not include it.
- \$360,000; \$150,000
  > This treats the open purchase orders as reducing fund balance. An encumbrance is neither an expenditure nor a liability, so the \$40,000 is still part of fund balance.
- \$360,000; \$190,000
  > This moves the open purchase orders to assigned. Encumbered amounts are reported within the classification that already applies to the resources that will pay them, here committed.
- [o] \$400,000; \$150,000
  > The ordinance still governs the road money, including the encumbered part, and the finance director's earmark is assigned.

A commitment can be modified or rescinded only by the highest level of decision-making authority, through the same type of formal action that created it. The finance director's memo has no effect, so the full \$400,000 remains committed. GASB 54 has no separate encumbrance classification: the \$40,000 of open orders is reported within committed fund balance because committed resources will pay them. The \$150,000 earmark is assigned.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-01097">

Grizzly County's board, its highest level of decision-making authority, adopted the general fund's Year 3 budget in December, Year 2. The budget appropriates \$500,000 of existing fund balance, although budgeted expenditures exceed budgeted revenues by only \$350,000. At December 31, Year 2, the general fund's balance also includes the following amounts:

| Item | Amount |
|---|--:|
| Earmarked by the finance director, under authority delegated by the board, for park equipment | \$100,000 |
| Set aside by board ordinance for a jail renovation | 400,000 |

What amount should Grizzly report as assigned fund balance in its December 31, Year 2, general fund balance sheet?

- \$100,000
  > This leaves out the budget's use of existing fund balance. An appropriation of existing fund balance to eliminate a projected deficit in next year's budget is an assignment.
- [o] \$450,000
  > The finance director's earmark (\$100,000) plus the budget appropriation, limited to the projected deficit of \$350,000.
- \$600,000
  > This assigns the full \$500,000 appropriated in the budget. The assignment is limited to the projected excess of expenditures over revenues, \$350,000.
- \$850,000
  > This adds the jail renovation amount. A set-aside by board ordinance is committed, not assigned.

Using existing fund balance to cover a projected deficit in next year's budget is an assignment, but only up to the projected excess of expenditures over revenues: \$350,000, not the \$500,000 appropriated. Adding the finance director's \$100,000 earmark gives assigned fund balance of \$450,000. The jail renovation amount is committed.

```drawing
id: FIG-BAR-01059
# Only the gap in next year's budget is assigned
text: Bars to compare. Fund balance that the budget appropriates: $500,000. What it needs: spending above revenues: $350,000 (assigned) and Not assigned. With the director's $100,000, assigned is $450,000.
stack max=500000 Fund balance that the budget appropriates
- gray 500000 $500,000
stack max=500000 What it needs: spending above revenues
- green 350000 $350,000 ;; Assigned
- (hatch) 150000 Not assigned
small With the director's $100,000, assigned is $450,000.
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-01098">

At December 31, Year 2, Bear City's general fund reports total fund balance of \$900,000. The council is its highest level of decision-making authority. The fund balance relates to the following items:

| Item | Amount |
|---|--:|
| Supplies inventory | \$100,000 |
| Unspent federal grant restricted to housing | 300,000 |
| Amount set aside by council ordinance for storm drain repairs | 350,000 |
| Amounts the finance director, under authority delegated by the council, earmarked for technology and vehicles | 250,000 |

What amounts should Bear City report as assigned and unassigned fund balance, respectively, in its December 31, Year 2, general fund balance sheet?

- \$0; \$150,000
  > This drops the earmarks entirely because they exceed what is available. Assigned fund balance is limited to the amount left after the nonspendable, restricted, and committed amounts, so \$150,000 is assigned.
- [o] \$150,000; \$0
  > Only \$150,000 remains after the nonspendable, restricted, and committed amounts, so assigned fund balance is limited to \$150,000 and nothing is unassigned.
- \$250,000; (\$100,000)
  > This reports the full earmarks and a negative unassigned balance. An assignment can never push unassigned fund balance below zero.
- \$250,000; \$0
  > This reports the full earmarks with no unassigned balance, so the classifications add up to \$1,000,000, more than the \$900,000 of fund balance.

Start with the total and take out the more constrained amounts: \$900,000 - \$100,000 nonspendable - \$300,000 restricted - \$350,000 committed = \$150,000. The finance director's earmarks total \$250,000, but an assignment cannot create a deficit in unassigned fund balance, so assigned fund balance is limited to \$150,000 and unassigned fund balance is \$0.

```drawing
id: FIG-BAR-01060
# The earmarks run out of money before they run out of plans
text: Bars to compare. Total fund balance: $900,000: $100,000 (supplies), $300,000 (grant), $350,000 (storm drains) and $150,000 (left). Earmarked by the finance director: $250,000: $150,000 (assigned) and No money left.
stack max=900000 Total fund balance: $900,000
- gray 100000 $100,000 ;; Supplies
- gray 300000 $300,000 ;; Grant
- gray 350000 $350,000 ;; Storm drains
- green 150000 $150,000 ;; Left
stack max=900000 Earmarked by the finance director: $250,000
- green 150000 $150,000 ;; Assigned
- (hatch) 100000 No money left
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-01099">

At July 1, Year 2, Panda Township's general fund has \$700,000 of unassigned fund balance and the following amounts for park maintenance:

| Source | Amount |
|---|--:|
| Unspent county grant, restricted to park maintenance | \$20,000 |
| Committed to park maintenance by board ordinance | 100,000 |
| Assigned to park maintenance by the finance director | 80,000 |

The township's policy is to spend restricted amounts first, then assigned, then committed, then unassigned. The fund's only park activity in the year ended June 30, Year 3, is spending of \$150,000. What amounts should Panda report as committed and assigned fund balance for park maintenance, respectively, at June 30, Year 3?

- \$0; \$50,000
  > This follows the GASB 54 default, which spends committed amounts before assigned ones. A government may set its own order, and Panda's policy spends assigned amounts first.
- \$30,000; \$0
  > This spends the assigned and committed amounts before the grant. The township's policy uses restricted amounts first, so the \$20,000 grant is spent before any unrestricted amount.
- [o] \$50,000; \$0
  > The grant (\$20,000) goes first, then all \$80,000 of assigned fund balance, then \$50,000 of the committed amount, leaving \$50,000 committed.
- \$100,000; \$80,000
  > This charges the spending to unassigned fund balance. The township's policy spends unassigned amounts last, after the restricted, assigned, and committed amounts for the purpose.

When a government states its own spending order, that order governs; the GASB 54 default (committed, then assigned, then unassigned) applies only when it has none. Panda spends the \$20,000 grant first, then the \$80,000 assigned amount, which leaves \$50,000 of the \$150,000 to come from committed fund balance. At June 30, Year 3, \$50,000 remains committed, nothing remains assigned, and unassigned fund balance is still \$700,000.

```drawing
id: FIG-BAR-01061
# This township's own order puts assigned before committed
text: A bar. In spending order: $20,000 (grant), $80,000 (assigned), $100,000 (committed) and $150,000. Left over: $50,000 committed.
stack max=200000 In spending order
- gray 20000 $20,000 ;; Grant
- dark 80000 $80,000 ;; Assigned
- green 100000 $100,000 ;; Committed
- (mark) 150000 $150,000
small Left over: $50,000 committed.
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-01100">

Polar County's board, its highest level of decision-making authority, adopts an ordinance setting aside \$2,000,000 of unassigned general fund balance, to be spent only after the governor declares a disaster in the county. No outside party, constitutional provision, or enabling legislation requires the set-aside. Which of the following entries should Polar record when the board adopts the ordinance?

- [o] Debit Fund Balance (Unassigned); credit Fund Balance (Committed)
  > The ordinance is formal action of the highest level of decision-making authority, and a declared disaster is a specific circumstance not expected to occur routinely, so the amount moves from unassigned to committed.
- Debit Fund Balance (Unassigned); credit Fund Balance (Restricted)
  > Restricted fund balance requires a constraint from outside parties, a constitution, or enabling legislation. The board can rescind its own ordinance.
- Debit Fund Balance (Unassigned); credit Fund Balance (Assigned)
  > GASB 54 does not report stabilization amounts as assigned. This one meets the committed criteria; one that did not would stay in unassigned.
- Debit Expenditures; credit Fund Balance (Committed)
  > Setting aside fund balance uses no resources. A reclassification moves amounts between classifications and never involves expenditures.

A stabilization amount is committed when the highest level of decision-making authority sets it aside by formal action and limits its use to specific circumstances not expected to occur routinely. A governor's disaster declaration is such a circumstance, unlike an ordinary revenue shortfall. The entry is a reclassification, so it debits Fund Balance (Unassigned) and credits Fund Balance (Committed) for \$2,000,000 and leaves total fund balance unchanged.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-01101">

At December 31, Year 2, Bear City's general fund reports total fund balance of \$8,000,000. The council is its highest level of decision-making authority. The fund balance relates to the following items, among others:

| Item | Amount |
|---|--:|
| Prepaid insurance | \$50,000 |
| Unspent federal grant restricted to transit; \$200,000 of it is encumbered by open purchase orders | 700,000 |
| Set aside by council ordinance, to be spent only after the governor declares a disaster in the city | 1,500,000 |
| Existing fund balance used in the Year 3 budget, adopted in December, Year 2, to cover the projected excess of expenditures over revenues | 400,000 |
| Rainy day amount kept under an informal council policy, with no specific conditions for its use | 1,000,000 |

What amount should Bear City report as unassigned fund balance in its December 31, Year 2, general fund balance sheet?

- [o] \$5,350,000
  > Total fund balance less the prepaid insurance (nonspendable), the whole grant (restricted, including the encumbered part), the disaster reserve (committed), and the budget appropriation (assigned). The informal rainy day amount stays unassigned.
- \$5,400,000
  > This leaves the prepaid insurance in unassigned. Prepaid items are not in spendable form, so \$50,000 of fund balance is nonspendable.
- \$5,750,000
  > This leaves out the budget appropriation. Existing fund balance used to cover a projected deficit in next year's budget is assigned.
- \$6,850,000
  > This treats the disaster reserve like a reserve for revenue shortfalls. A governor's disaster declaration is not expected to occur routinely, so the council's ordinance commits the \$1,500,000.

Unassigned fund balance is the residual: \$8,000,000 - \$50,000 nonspendable - \$700,000 restricted - \$1,500,000 committed - \$400,000 assigned = \$5,350,000. The encumbered \$200,000 is reported within restricted fund balance, the classification of the grant resources that will pay it. The rainy day amount meets neither the restricted nor the committed criteria, so it remains part of unassigned fund balance.

</MultipleChoice>
