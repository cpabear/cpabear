---
uid: far-notes-to-financial-statements
description: "What the notes must disclose: accounting policies, risks and uncertainties, subsequent events, and account details. Free FAR chapter with practice questions."
---

# Notes to Financial Statements

<Picture name="notes" />

The **notes to financial statements** (also called footnotes or disclosures) are an integral part of a complete set of financial statements prepared under U.S. generally accepted accounting principles (GAAP). The face of the statements gives the numbers; the notes explain how those numbers were measured, break them into their parts, and report risks and events that the numbers alone cannot show. The auditor's opinion covers both. One rule frames everything that follows: **disclosure does not substitute for recognition**. If GAAP requires an item to be recognized on the face of the statements, describing it in a note does not fix the omission. FAR tests the notes by asking you to correct errors and omissions in them and to compare them with the statements to find inconsistencies. This chapter covers how the notes are organized, the policies note, the main disclosures for individual accounts (including the new income tax and expense disclosures), risks and uncertainties, subsequent events, and how to review a set of notes.

---

## How the Notes Are Organized {/* #how-the-notes-are-organized */}

Notes are typically presented in this order:

1. **Summary of significant accounting policies** (usually Note 1)
2. Notes for individual balance sheet and income statement items, in roughly the order they appear in the statements
3. Commitments and contingencies
4. Related party transactions
5. Subsequent events

## Note 1: Summary of Significant Accounting Policies {/* #note-1-summary-of-significant-accounting-policies */}

<Picture name="packages" />

The policies note tells readers how the numbers were prepared. Under GAAP, it should preferably be the **first note**, or a separate summary just before the notes. Its main job is to disclose the **methods chosen when GAAP permits alternatives**, such as the inventory cost flow method or the depreciation method, along with unusual or industry-specific applications of GAAP. Entities often describe policies where GAAP allows no choice too, for readers' convenience. The note describes methods rather than amounts, and it should not repeat details presented elsewhere in the notes, such as the composition of inventories or of plant assets. Common topics include:

| Policy Area                  | What to Disclose                                                                    |
| ---------------------------- | ----------------------------------------------------------------------------------- |
| **Basis of presentation**    | Consolidation principles, fiscal year-end                                           |
| **Revenue recognition**      | Performance obligations, timing of satisfaction, variable consideration             |
| **Inventory**                | Cost flow method (FIFO, LIFO, or weighted average) and the measurement rule |
| **Depreciation**             | Methods and useful lives                                                            |
| **Income taxes**             | Deferred tax approach, uncertain tax positions                                      |
| **Financial instruments**    | Classification, measurement, credit loss approach                                   |
| **Leases**                   | Discount rate approach, practical expedients elected                                |
| **Cash equivalents**         | The definition used                                                                 |

A typical excerpt:

> **Note 1: Summary of Significant Accounting Policies**
>
> _Inventory:_ Bear Co. values inventory at the lower of cost and net realizable value. Cost is determined using the first-in, first-out (FIFO) method.
>
> _Property, Plant, and Equipment:_ PP&E is recorded at historical cost and depreciated using the straight-line method over estimated useful lives of 5 to 30 years. Land is not depreciated.
>
> _Revenue Recognition:_ Revenue is recognized when control of goods or services transfers to the customer, in an amount that reflects the consideration the Company expects to be entitled to in exchange for those goods or services.

The amounts behind these policies go in later notes, such as the inventory and property notes in the next section:

```drawing
id: FIG-FAR-00077
# Note 1 says how, and a later note says how much
text: Two groups. Note 1 gives the methods: inventory by FIFO, at the lower of cost and net realizable value, and property by the straight-line method over 5 to 30 years. Notes 3 and 4 give the amounts: finished goods of $195,000 and depreciation expense of $155,000.
slide: far/2.17/inven/3
buckets h=190
- ![signpost] Note 1: the methods
  - Inventory: FIFO, at the lower of cost // and net realizable value
  - Property: straight-line, // over 5 to 30 years
- ![ledger] Notes 3 and 4: the amounts
  - Finished goods: $195,000
  - Depreciation expense: $155,000
```

<MultipleChoice id="MCQ-FAR-00147">

Bear Co. is drafting the notes to its Year 2 financial statements. Which of the following should Bear include in its summary of significant accounting policies?

- The maturities of long-term debt for each of the next five years
  > Debt maturities are a detailed disclosure in the long-term debt note. The policies note describes methods, not amounts.
- The composition of inventory by raw materials, work in process, and finished goods
  > The breakdown of inventory into its components belongs in the inventory note. The policies note should not repeat details presented elsewhere in the notes.
- The amount of depreciation expense recognized for the year
  > The period's depreciation expense is an amount disclosed in the property, plant, and equipment note. The policies note would describe the depreciation method instead.
- [o] The cost flow method used to measure inventory
  > The policies note discloses the accounting methods an entity chose where GAAP permits alternatives, and FIFO, LIFO, and weighted average are such alternatives.

Under GAAP, the summary of significant accounting policies describes the principles and methods used to prepare the statements, especially where GAAP allows a choice, along with unusual or industry-specific applications. Amounts and breakdowns, such as debt maturities, inventory components, and the year's depreciation expense, belong in the notes for the related accounts.

</MultipleChoice>

---

## Notes for Individual Accounts {/* #notes-for-individual-accounts */}

Each major account gets its own note. The notes below are the ones most often used in simulations.

### Inventories {/* #inventories */}

The inventory note shows the composition of inventory (raw materials, work in process, finished goods), the costing method, any write-downs to net realizable value, and, for an entity using LIFO, the LIFO reserve.

> **Note 3: Inventories**
>
> Inventories consist of the following at December 31:
>
> | Component             |        Amount |
> | --------------------- | ------------: |
> | Raw materials         |      \$85,000 |
> | Work in process       |       120,000 |
> | Finished goods        |       195,000 |
> | **Total inventories** | **\$400,000** |
>
> During the year, the Company recognized a write-down of \$15,000 to reduce finished goods inventory to net realizable value, recorded in cost of goods sold.

<MultipleChoice id="MCQ-FAR-00148">

Grizzly Inc. uses the first-in, first-out (FIFO) method. Its draft inventory note at December 31, Year 2, lists the following components, all at cost:

| Component | Amount |
|---|---:|
| Raw materials | \$90,000 |
| Work in process | 130,000 |
| Finished goods | 210,000 |

Finished goods that cost \$50,000 have become partly obsolete. Their net realizable value is \$35,000, and their replacement cost is \$32,000. Grizzly has not recorded a write-down. What amount should Grizzly report as total inventories in its corrected note?

- \$380,000
  > This writes off the whole cost of the obsolete goods: \$430,000 - \$50,000. They can still be sold for a net realizable value of \$35,000, so they are written down to that amount, not to zero.
- \$412,000
  > This writes the goods down to replacement cost, as under the lower of cost or market rule: \$430,000 - (\$50,000 - \$32,000). That rule applies only to inventory measured using LIFO or the retail inventory method.
- [o] \$415,000
  > The obsolete finished goods are written down by \$15,000, from their \$50,000 cost to their \$35,000 net realizable value: \$430,000 - \$15,000.
- \$430,000
  > This reports every component at cost: \$90,000 + \$130,000 + \$210,000. Inventory measured using FIFO is carried at the lower of cost and net realizable value, so the obsolete goods must be written down.

Grizzly writes the obsolete finished goods down by \$15,000 (\$50,000 - \$35,000), so the corrected note shows raw materials of \$90,000, work in process of \$130,000, and finished goods of \$195,000, a total of \$415,000. The note also discloses the \$15,000 write-down to net realizable value.

</MultipleChoice>

### Property, Plant, and Equipment {/* #property-plant-and-equipment */}

The PP&E note shows balances by major class, accumulated depreciation, depreciation methods and useful lives, and depreciation expense for the period.

> **Note 4: Property, Plant, and Equipment**
>
> | Asset Class | Useful Life   |            Cost |    Accum. Depr. |             Net |
> | ----------- | ------------- | --------------: | --------------: | --------------: |
> | Buildings   | 30 years      |     \$1,200,000 |     (\$400,000) |       \$800,000 |
> | Equipment   | 5 to 10 years |         650,000 |       (260,000) |         390,000 |
> | Vehicles    | 5 years       |         180,000 |       (108,000) |          72,000 |
> | Land        | N/A           |         300,000 |             N/A |         300,000 |
> | **Total**   |               | **\$2,330,000** | **(\$768,000)** | **\$1,562,000** |
>
> Depreciation expense was \$155,000 for the year ended December 31.

<MultipleChoice id="MCQ-FAR-00149">

Bear Co.'s draft property, plant, and equipment note at December 31, Year 2, shows the following:

| Asset class | Cost | Accumulated depreciation |
|---|---:|---:|
| Buildings | \$1,000,000 | \$300,000 |
| Equipment | 500,000 | 200,000 |
| Land | 250,000 | N/A |
| **Total** | **\$1,750,000** | **\$500,000** |

Accumulated depreciation was \$420,000 at January 1, Year 2. During Year 2, Bear sold equipment that cost \$90,000, with accumulated depreciation of \$50,000, for \$45,000 in cash. Bear had no other disposals and no impairments. What amount should Bear report in the note as depreciation expense for Year 2?

- \$30,000
  > This subtracts the \$50,000 removed on the sale: \$80,000 - \$50,000. The sale reduced accumulated depreciation, so the year's depreciation had to replace that amount as well as raise the balance by \$80,000.
- \$80,000
  > This is the net change in accumulated depreciation, \$500,000 - \$420,000. The balance also fell by \$50,000 when the equipment was sold, so depreciation expense is larger than the net change.
- [o] \$130,000
  > Accumulated depreciation rose by \$80,000 (\$500,000 - \$420,000) even after \$50,000 was removed for the equipment sold, so the year's depreciation was \$80,000 + \$50,000 = \$130,000.
- \$170,000
  > This adds back the equipment's \$90,000 cost: \$80,000 + \$90,000. Only its accumulated depreciation, \$50,000, was removed from the accumulated depreciation account.

| Accumulated depreciation | Amount |
|---|---:|
| Balance, January 1, Year 2 | \$420,000 |
| Depreciation expense for Year 2 | 130,000 |
| Removed on the sale of equipment | (50,000) |
| **Balance, December 31, Year 2** | **\$500,000** |

The \$130,000 in the note should also match depreciation expense in the income statement and the add-back in the statement of cash flows. The \$45,000 of proceeds and the \$5,000 gain on the sale do not affect accumulated depreciation.

</MultipleChoice>

### Long-Term Debt and Leases {/* #long-term-debt-and-leases */}

<Picture name="loan" />

The debt note describes each significant borrowing (its interest rate, maturity, collateral, and covenants) and shows the combined **maturities of long-term debt for each of the five years** after the balance sheet date. If Polar Co. owes \$500,000 on a note payable in five equal annual installments, its note shows \$100,000 maturing in each of the next five years, and the balance sheet should show \$100,000 as current. A lessee gives a similar **maturity analysis** of its lease liabilities: the undiscounted payments for each of the next five years and a total for the years after that, reconciled to the discounted lease liability on the balance sheet. The difference between the two totals is the interest still to be recognized. A lessee also discloses its **weighted-average remaining lease term** and **weighted-average discount rate**, reported separately for finance leases and operating leases.

Suppose that Polar's truck lease calls for \$100,000 of payments over the next five years, and that its lease liability is \$87,000:

```drawing
id: FIG-FAR-00078
# The lease payments add up to more than the liability
text: A bar of Polar Co.'s $100,000 of undiscounted lease payments. The lease liability on the balance sheet is $87,000 of it, and the other $13,000 is interest still to be recognized.
slide: far/2.15/accts/5
stack max=100000 Undiscounted payments: $100,000
- green 87000 $87,000 ;; Lease liability, on the balance sheet
- (hatch) 13000 $13,000 ;; Interest
```

<MultipleChoice id="MCQ-FAR-00150">

At December 31, Year 2, Bear Co.'s long-term debt consists of the following:

| Debt | Carrying amount |
|---|---:|
| Note payable in six equal annual installments of \$100,000, beginning December 31, Year 3 | \$600,000 |
| Bonds payable due in full on June 30, Year 5, net of a \$10,000 unamortized discount | 240,000 |
| Mortgage note due in full on December 31, Year 10 | 400,000 |

What total amount of long-term debt maturities should Bear disclose for the five years following December 31, Year 2?

- \$650,000
  > This leaves out the \$100,000 due in Year 3: \$750,000 - \$100,000. The disclosure covers each of the next five years, including the current portion of long-term debt.
- \$740,000
  > This uses the bonds' \$240,000 carrying amount: \$500,000 + \$240,000. Maturities are the principal amounts Bear must repay, so the bonds count at their \$250,000 face amount.
- [o] \$750,000
  > Five installments of \$100,000 fall due in Years 3 through 7, and the bonds' \$250,000 face amount (\$240,000 + \$10,000) is due in Year 5: \$500,000 + \$250,000. The mortgage falls due after the five-year window.
- \$850,000
  > This includes all six installments: \$600,000 + \$250,000. The sixth is due in Year 8, after the five years following the balance sheet date.

Bear discloses maturities of \$100,000 in Year 3, \$100,000 in Year 4, \$350,000 in Year 5, \$100,000 in Year 6, and \$100,000 in Year 7, a total of \$750,000. The \$100,000 due in Year 3 should also match the current portion of long-term debt on the balance sheet, and the remaining \$100,000 installment and the \$400,000 mortgage are due later.

```drawing
id: FIG-FAR-00704
# The bonds come due at their full $250,000
text: Columns. Year 3: $100,000 (Note payable). Year 4: $100,000 (Note payable). Year 5: $100,000 (Note payable), $250,000 (Bonds). Year 6: $100,000 (Note payable). Year 7: $100,000 (Note payable). The five years add up to $750,000. The last installment and the mortgage come later.
columns h=360 $ stacked
- (legend) gray Note payable
- (legend) green Bonds
- Year 3 | 100000
- Year 4 | 100000
- Year 5 | 100000 | 250000
- Year 6 | 100000
- Year 7 | 100000
small The five years add up to $750,000. The last installment and the mortgage come later.
[phone]
table Due in | Note | Bonds
- Year 3 | $100,000 |
- Year 4 | 100,000 |
- Year 5 | 100,000 | __$250,000__
- Year 6 | 100,000 |
- Year 7 | 100,000 |
small The five years add up to $750,000. The last installment and the mortgage come later.
```

</MultipleChoice>

### Fair Value Measurements {/* #fair-value-measurements */}

For assets and liabilities measured at fair value, GAAP requires disclosure of where each measurement falls in the **fair value hierarchy**: Level 1 (unadjusted quoted prices in active markets for identical items), Level 2 (other observable inputs, such as quoted prices for similar items or yield curves), or Level 3 (unobservable inputs based on the entity's own assumptions).

> |                                      |   Level 1 |   Level 2 |  Level 3 |     Total |
> | ------------------------------------ | --------: | --------: | -------: | --------: |
> | Trading securities                   | \$150,000 |           |          | \$150,000 |
> | Available-for-sale (AFS) debt securities |       | \$200,000 |          | \$200,000 |
> | Contingent consideration (liability) |           |           | \$45,000 |  \$45,000 |

Level 3 measurements carry the most extra disclosure. For recurring Level 3 measurements, entities disclose the changes in the balance during the period (a full rollforward, for public entities), including transfers into and out of Level 3, and quantitative information about the significant unobservable inputs. The fair value measurement chapter covers the hierarchy in depth.

<MultipleChoice id="MCQ-FAR-00151">

Which of the following recurring fair value measurements should Polar Co. classify as Level 2 in its fair value disclosures?

- [o] Corporate bonds, valued using quoted prices for similar bonds
  > Quoted prices for similar, not identical, assets are observable inputs other than Level 1 prices, which makes the measurement Level 2.
- Shares of a listed company, valued at their closing exchange price
  > An unadjusted quoted price in an active market for the identical asset is a Level 1 input.
- Private company shares, valued using Polar's cash flow forecasts
  > Polar's own forecasts are unobservable inputs. A measurement that relies on significant unobservable inputs is Level 3.
- Contingent consideration, valued using management's probability estimates
  > Management's probability estimates are unobservable inputs, so the measurement is Level 3, which carries the most extensive disclosures.

Level 1 inputs are unadjusted quoted prices in active markets for identical items. Level 2 inputs are other observable inputs, such as quoted prices for similar items or observable yield curves. Level 3 inputs are unobservable and reflect the entity's own assumptions. The corporate bonds are valued from prices of similar bonds, so they are Level 2.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00152">

Polar Co., a public business entity, holds investments that it measures at fair value on a recurring basis using significant unobservable inputs (Level 3). Its Level 3 balance and activity for Year 2 were:

| Item | Amount |
|---|---:|
| Balance, January 1, Year 2 | \$200,000 |
| Purchases | 60,000 |
| Settlements | 30,000 |
| Transfers into Level 3 from Level 2 | 25,000 |
| Transfers out of Level 3 into Level 2 | 40,000 |
| Unrealized gains included in earnings | 15,000 |

What amount should Polar report as the Level 3 balance at December 31, Year 2, in its fair value rollforward?

- \$215,000
  > This leaves out the unrealized gains: \$230,000 - \$15,000. Gains and losses for the period, realized or unrealized, are reconciling items in the rollforward.
- [o] \$230,000
  > The beginning balance plus purchases, transfers in, and gains, less settlements and transfers out: \$200,000 + \$60,000 + \$25,000 + \$15,000 - \$30,000 - \$40,000.
- \$245,000
  > This leaves out both transfers: \$200,000 + \$60,000 - \$30,000 + \$15,000. Transfers into and out of Level 3 change the Level 3 balance, so the rollforward shows each one.
- \$260,000
  > This leaves out the settlements: \$230,000 + \$30,000. Investments settled during the year are no longer held, so they reduce the balance.

| Level 3 rollforward | Amount |
|---|---:|
| Balance, January 1, Year 2 | \$200,000 |
| Purchases | 60,000 |
| Settlements | (30,000) |
| Transfers into Level 3 | 25,000 |
| Transfers out of Level 3 | (40,000) |
| Unrealized gains included in earnings | 15,000 |
| **Balance, December 31, Year 2** | **\$230,000** |

A public entity presents this rollforward for its recurring Level 3 measurements, with transfers into and out of Level 3 shown separately, along with quantitative information about the significant unobservable inputs.

</MultipleChoice>

#### Fair Value Disclosed for Instruments at Amortized Cost {/* #fair-value-disclosed-for-instruments-at-amortized-cost */}

<Picture name="bank" />

The hierarchy table covers items measured at fair value. Many financial instruments are not: held-to-maturity debt securities and loans receivable are carried at amortized cost, and so are most bonds and notes payable. For these, GAAP requires a **public business entity** to disclose fair value in the notes, measured as an exit price, together with the level of the hierarchy in which each measurement falls. The disclosure changes nothing on the face of the statements. The instrument stays at amortized cost, and the gap between that amount and fair value is not recognized as a gain or loss. Entities that are not public business entities are not required to make this disclosure.

Polar Co., a public business entity, holds held-to-maturity bonds with an amortized cost of \$300,000 and a fair value of \$290,000, based on quoted prices for similar bonds. It also owes bonds payable with a carrying amount of \$1,000,000 and a fair value of \$1,040,000. Its balance sheet reports the investment at \$300,000 and the debt at \$1,000,000. Its notes disclose the two fair values, \$290,000 and \$1,040,000, as Level 2 measurements, separately from the table of items measured at fair value on a recurring basis. A private company holding the same instruments would report the same balance sheet amounts and could leave the fair values out.

<MultipleChoice id="MCQ-FAR-00153">

Kodiak Corp., a public business entity, holds bonds classified as held to maturity. The bonds have a face amount of \$500,000, an amortized cost of \$480,000, and a fair value of \$465,000 based on quoted prices for similar bonds. No credit losses are expected. What amounts should Kodiak report for the bonds in its December 31, Year 2, balance sheet and disclose as their fair value, respectively?

- \$465,000; \$465,000
  > This measures the bonds at fair value, as for trading or available-for-sale securities. Held-to-maturity bonds stay at amortized cost, and their fair value appears only in the notes.
- \$480,000; \$0
  > This leaves out the fair value disclosure. Only an entity that is not a public business entity may omit the fair value of the instruments it carries at amortized cost.
- [o] \$480,000; \$465,000
  > The bonds are carried at amortized cost, and as a public business entity Kodiak discloses their \$465,000 fair value, a Level 2 measurement.
- \$500,000; \$465,000
  > This reports the bonds at their face amount. Amortized cost reflects the \$20,000 of discount not yet amortized, so the bonds are carried at \$480,000.

Held-to-maturity debt securities are measured at amortized cost, less any allowance for credit losses, and Kodiak expects none. GAAP requires a public business entity to disclose the fair value of the financial instruments it carries at amortized cost, with their level in the fair value hierarchy, so Kodiak reports \$480,000 in its balance sheet and discloses the \$465,000 fair value, a Level 2 measurement because it is based on prices for similar bonds. The \$15,000 difference is not recognized.

</MultipleChoice>

### Contingencies {/* #contingencies */}

A **contingency** is an existing condition involving uncertainty about a possible gain or loss that will be resolved by a future event. The treatment depends on how likely that future event is:

| Likelihood | Loss Contingency | Gain Contingency |
|---|---|---|
| **Probable** | Accrue if reasonably estimable, and disclose | Do not accrue; may disclose, with care not to imply it will be realized |
| **Reasonably possible** | Disclose only | Do not accrue; may disclose, with the same care |
| **Remote** | No disclosure required (except guarantees) | Not disclosed |

<Picture name="courthouse" />

Panda Industries is being sued for \$500,000, and its counsel believes an unfavorable outcome is reasonably possible but not probable. Panda records nothing and discloses the claim:

> **Note 8: Contingencies**
>
> The Company is a defendant in a lawsuit filed by a former supplier alleging breach of contract and seeking damages of \$500,000. Management, in consultation with legal counsel, believes an unfavorable outcome is reasonably possible. No accrual has been made, but an unfavorable resolution could result in a loss of up to \$500,000.

If the loss were probable and estimable at \$350,000, Panda would accrue it and still disclose the nature of the claim:

```journal
Dr. Loss from litigation[lo]     350,000
    Cr. Estimated liability from litigation[l]  350,000
```

[Contingencies](../liabilities/contingencies.md) covers the recognition rules in full.

<MultipleChoice id="MCQ-FAR-00154">

At December 31, Year 2, Panda Industries is a defendant in two lawsuits. In the first, a loss of \$200,000 to \$500,000 is probable, with no better estimate within the range. In the second, a \$250,000 loss is reasonably possible. Panda is the plaintiff in a third suit and will probably be awarded \$150,000. What amount should Panda accrue as a liability for loss contingencies?

- \$50,000
  > This offsets the expected award against the loss: \$200,000 - \$150,000. A gain contingency is not recognized until it is realized, and it never reduces an accrued loss.
- [o] \$200,000
  > The probable loss is accrued at the minimum of the range because no amount in it is a better estimate. The reasonably possible loss is disclosed, not accrued.
- \$350,000
  > This accrues the midpoint of the range, (\$200,000 + \$500,000) ÷ 2, the IFRS approach when every point in a range is equally likely. U.S. GAAP accrues the minimum when no amount in the range is a better estimate.
- \$450,000
  > This also accrues the reasonably possible loss: \$200,000 + \$250,000. A loss that is reasonably possible but not probable is disclosed in the notes, not accrued.

A loss contingency is accrued when it is probable and reasonably estimable. When the estimate is a range and no amount within it is better than any other, the minimum is accrued and the range is disclosed: Panda accrues \$200,000 and discloses that the loss could be as much as \$500,000. The second lawsuit is disclosed only, and the probable award is not recognized.

```drawing
id: FIG-FAR-00708
# Only the low end of the probable loss is accrued
text: Bars to compare. First lawsuit: a probable loss: $200,000 (accrued) and $300,000 more (disclosed). Second lawsuit: a reasonably possible loss: $250,000 (disclosed). The award that Panda will probably win is not recognized.
stack max=500000 First lawsuit: a probable loss
- green 200000 $200,000 ;; Accrued
- (hatch) 300000 $300,000 more ;; Disclosed
stack max=500000 Second lawsuit: a reasonably possible loss
- (hatch) 250000 $250,000 ;; Disclosed
small The award that Panda will probably win is not recognized.
```

</MultipleChoice>

### Commitments {/* #commitments-asc-440 */}

Unlike a contingency, a **commitment** is an existing contractual obligation to make future outlays, even though no liability is yet recognized on the balance sheet. GAAP requires disclosure of material commitments so readers can see future cash demands:

- **Noncancelable purchase commitments and unconditional purchase obligations.** An entity discloses firm, noncancelable agreements to buy goods or services (such as a multi-year supply contract or a take-or-pay contract), including the nature and term of the obligation and the aggregate payments due for each of the next five years if the obligation is not recorded on the balance sheet. If market prices fall below a firm noncancelable purchase price and a loss is expected, the loss is accrued immediately under the inventory rules (see [Inventory](../assets/inventory.md)).
- **Unused lines of credit and letters of credit.** Entities disclose the terms and amounts of unused bank credit lines (including commitment fees and any restrictions) and unused letters of credit, which signal both liquidity and off-balance-sheet obligations.
- **Sinking fund requirements.** Alongside the five-year debt maturity schedule, an entity must disclose the combined aggregate amount of **sinking fund requirements** (mandatory cash deposits set aside to retire bonds or other long-term debt) for each of the five years following the balance sheet date.

### Income Taxes {/* #income-taxes-asu-2023-09 */}

The income tax note explains the gap between the statutory rate and the company's **effective tax rate** (income tax expense divided by pretax income), and where the cash paid for taxes went. FASB's income tax disclosure update expanded this note substantially, and the updated rules have been eligible for testing since January 1, 2025.

**All entities** must disclose, each year:

- **Income taxes paid**, net of refunds, broken down by federal, state, and foreign taxes, and further by any individual jurisdiction that accounts for 5% or more of total income taxes paid
- Income (or loss) from continuing operations before tax, split between **domestic and foreign**
- Income tax expense from continuing operations, split among **federal, state, and foreign**

<RealExample logos="cvs-health" title="Income taxes paid, by who received them">

CVS Health adopted these rules for 2025. Its [Form 10-K](https://s206.q4cdn.com/752775519/files/doc_financials/2025/q4/2025-Form-10-K.pdf) shows \$2,166 million of income taxes paid as one line in the statement of cash flows. The income tax note splits the same \$2,166 million by who received it:

```drawing
id: FIG-FAR-00079
# Where CVS Health's income taxes went in 2025
text: A bar of the $2,166 million of income taxes that CVS Health paid in 2025, net of refunds: $1,583 million federal, $457 million state, and $126 million foreign.
slide: far/2.15/tax/2
stack max=2166 Income taxes paid: $2,166 million
- green 1583 $1,583 million ;; Federal
- dark 457 $457 million ;; State
- gray 126 $126 million ;; Foreign
```

</RealExample>

<Picture name="government" />

**Public business entities** must also present a tabular **rate reconciliation**, in both percentages and dollar amounts, from the tax computed at the statutory rate to reported income tax expense. The table uses eight required categories, with specific disaggregation rules using a **5% threshold** (5% of pretax income from continuing operations multiplied by the applicable statutory rate):

- **Foreign tax effects:** Disaggregated separately by **both jurisdiction and nature** for any individual jurisdiction or item meeting the 5% threshold.
- **Cross-border tax laws, tax credits, nontaxable or nondeductible items, and items outside the eight categories:** Disaggregated separately by **nature** at the 5% threshold; smaller items outside the eight categories are grouped as other adjustments.
- **State and local income tax (net of federal effect):** Presented as a category total, accompanied by a qualitative description of the states and local jurisdictions that make up the majority (more than 50%) of the category's effect.
- **Changes in unrecognized tax benefits:** May be presented on an aggregated basis across all jurisdictions rather than disaggregated by jurisdiction or nature.
- **Changes in tax laws or rates enacted in the current period** and **changes in valuation allowances:** Each is presented in its own required category.

Entities that are **not** public business entities do not present the table; instead, they provide **qualitative disclosures** about the nature and effect of specific categories of reconciling items and individual jurisdictions that cause a significant difference between the statutory rate and the effective tax rate.

Bear Co., a public business entity, has pretax income of \$1,000,000 and a 21% federal statutory rate, so the 5% threshold is \$10,500 (5% × \$210,000):

| Rate reconciliation | Amount | Percent |
| --- | ---: | ---: |
| Tax at the federal statutory rate | \$210,000 | 21.0% |
| State and local income tax, net of federal effect | 40,000 | 4.0% |
| Tax credits: research credit | (30,000) | (3.0%) |
| Nondeductible items: fines and penalties | 15,000 | 1.5% |
| Changes in valuation allowances | 5,000 | 0.5% |
| **Income tax expense and effective rate** | **\$240,000** | **24.0%** |

The research credit and the nondeductible fines exceed \$10,500, so each is described by its nature. The valuation allowance change is below the threshold but appears because it is a required category.

FASB's income tax disclosure update also removed two older disclosures: the estimated range of reasonably possible changes in unrecognized tax benefits over the next 12 months, and the cumulative amount of temporary differences for which no deferred tax liability is recognized on investments in subsidiaries and joint ventures. If a practice question shows either one as required, it is testing the old rules.

<MultipleChoice id="MCQ-FAR-00155">

Polar Co., a public business entity, reported pretax income from continuing operations of \$3,000,000 for Year 2, income tax expense of \$780,000, and income taxes paid of \$700,000. The federal statutory income tax rate is 21%. In the tabular rate reconciliation that Polar must present, what is the smallest amount at which a reconciling item outside the eight required categories must be presented as a separate line?

- [o] \$31,500
  > The threshold is 5% of pretax income from continuing operations multiplied by the statutory rate: 5% × (\$3,000,000 × 21%) = 5% × \$630,000.
- \$35,000
  > This applies 5% to income taxes paid: 5% × \$700,000. A 5% test on taxes paid decides which individual jurisdictions are broken out in the taxes-paid disclosure, not which reconciling items are separate.
- \$39,000
  > This applies 5% to reported income tax expense: 5% × \$780,000. The threshold is based on tax at the statutory rate, so it does not depend on the effective rate.
- \$150,000
  > This applies 5% to pretax income itself: 5% × \$3,000,000. The base is pretax income multiplied by the statutory rate.

Polar's reconciliation starts with tax at the statutory rate, \$630,000 (\$3,000,000 × 21%), and ends with income tax expense of \$780,000, an effective rate of 26%. The eight categories are always presented. A reconciling item outside them gets its own line, described by its nature, if it is at least \$31,500 (5% × \$630,000); smaller items outside the categories are grouped as other adjustments.

```drawing
id: FIG-FAR-00709
# The 5% is taken of the tax at the statutory rate
text: A table. Tax at 21%, Amount: $630,000; 5% of it: $31,500. Income taxes paid, Amount: 700,000; 5% of it: 35,000. Income tax expense, Amount: 780,000; 5% of it: 39,000. Pretax income, Amount: 3,000,000; 5% of it: 150,000.
table Base | Amount | 5% of it
- Tax at 21% | $630,000 | __$31,500__
- Income taxes paid | 700,000 | 35,000
- Income tax expense | 780,000 | 39,000
- Pretax income | 3,000,000 | 150,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00156">

Kodiak Corp. is a private company, not a public business entity, and applies the current income tax disclosure requirements. Which of the following must Kodiak disclose in the income tax note to its Year 2 financial statements?

- [o] Income taxes paid, broken down by federal, state, and foreign
  > Every entity discloses income taxes paid, net of refunds, by federal, state, and foreign taxes, and by any individual jurisdiction that is 5% or more of the total.
- A tabular rate reconciliation in both percentages and dollars
  > Only a public business entity presents the tabular rate reconciliation. Other entities describe their significant reconciling items qualitatively.
- The possible change in unrecognized tax benefits over 12 months
  > This older disclosure, the range of reasonably possible changes in unrecognized tax benefits over the next 12 months, is no longer required.
- Temporary differences on subsidiaries with no deferred tax liability
  > This older disclosure, the cumulative temporary differences on investments in subsidiaries and joint ventures for which no deferred tax liability is recognized, is no longer required.

The current requirements call for every entity to disclose income taxes paid (by federal, state, and foreign taxes and by large individual jurisdictions), pretax income from continuing operations split between domestic and foreign, and income tax expense split among federal, state, and foreign. The tabular rate reconciliation is required only of public business entities, and the two older disclosures were removed for all entities.

</MultipleChoice>

### Expense Disaggregation {/* #expense-disaggregation-asu-2024-03 */}

<Picture name="receipts" />

Under FASB's expense disaggregation update, a **public business entity** must present a tabular note breaking out the natural expense components inside each relevant expense caption in continuing operations, without changing the face of the income statement:

| Required disclosure in the note | Details |
| --- | --- |
| Five required natural categories (for each relevant expense caption) | Purchases of inventory, employee compensation, depreciation, intangible asset amortization, and depreciation, depletion, and amortization (DD&A) recognized for oil- and gas-producing activities (or other depletion) |
| Integration of other GAAP disclosures | Certain expenses already required to be disclosed in other notes (such as warranty expense, impairment losses, and exit or restructuring costs) must also be included in the same caption table |
| Qualitative description of remaining amounts | Describe the nature of any residual costs in each caption that are not quantitatively broken out |
| Total selling expenses | Disclose total selling expenses in annual and interim periods, and in annual periods disclose how the entity defines selling expenses |

As clarified by FASB, these disclosures are effective for **annual reporting periods beginning after December 15, 2026**, and for **interim periods within annual reporting periods beginning after December 15, 2027**. Private companies and not-for-profit entities are exempt. The expense disaggregation disclosures are eligible for testing starting January 1, 2027; the [income statement](./income-statement.md#expense-disaggregation-disclosures-asu-2024-03) chapter shows a worked example.

### Segments {/* #segments */}

Public entities report information about their **operating segments**: components whose operating results are regularly reviewed by the chief operating decision maker (CODM). Under FASB's updated segment reporting rules, each reportable segment's note includes the **significant segment expenses** regularly provided to the CODM, along with segment revenue, profit or loss, and assets. The FAR blueprint does not list segment reporting; it is tested in BAR, and the BAR [Public Company Reporting Topics](../../bar/technical-accounting-combinations-and-reporting/public-company-reporting-topics.md) chapter covers it.

### Related Parties {/* #related-parties */}

<Picture name="family-landlord" />

Transactions with related parties, such as affiliates, principal owners, management, and their immediate families, may not be at arm's length. GAAP (**ASC 850**) requires disclosure of the nature of each relationship, a description of the transactions, their dollar amounts, and amounts due to or from related parties at the balance sheet date. A statement that a transaction was on terms equivalent to an arm's-length transaction may be made only if it can be supported.

The amounts are those of the transactions, not of the payments. Suppose that Panda Industries bought \$300,000 of lumber in Year 2 from a mill that its president's son owns, paid the mill \$260,000, and owed it nothing before. A note that says "Panda paid a local mill \$260,000" is true and still wrong: it hides the relationship, and it gives the payments. The note names the relationship, describes the purchases, and gives \$300,000 of purchases and the \$40,000 still owed at year-end. If the draft adds that any other mill would have charged the same, that sentence comes out unless Panda can support it, such as with other mills' prices. Writing "management believes" in front of the claim does not support it.

<RealExample logos="under-armour" title="A plane leased from the chief executive's company">

For example, Under Armour's [Form 10-K for fiscal 2026](https://www.sec.gov/Archives/edgar/data/0001336917/000133691726000073/R27.htm) says that it leases an aircraft from an entity that its president and chief executive officer controls, that the lease payments were \$1.6 million in the year ended March 31, 2026, and that the company determined the payments were at fair market lease rates.

</RealExample>

A better-known note is Enron's. Its [Form 10-K for 2000](https://www.sec.gov/Archives/edgar/data/1024401/000102440101500010/ene10-k.txt) (Note 16) said that the company had done business with partnerships run by one of its own senior officers, and that management believed the terms "were reasonable compared to those which could have been negotiated with unrelated third parties." Enron filed for bankruptcy in December 2001. A reader of such a note needs the relationship, the transactions, and the amounts, to judge the terms for themselves.

<MultipleChoice id="MCQ-FAR-00157">

Grizzly Inc. leases its headquarters building from the spouse of its chief executive officer. Grizzly paid \$90,000 of rent in Year 2, about half the market rent for similar space, and owed \$15,000 of rent at December 31, Year 2. Which of the following should Grizzly disclose in the notes to its Year 2 financial statements?

- [o] The relationship, a description of the lease, and the rent paid and owed
  > GAAP requires the nature of the relationship, a description of the transactions, their dollar amounts, and the amounts due to or from the related party at the balance sheet date.
- Nothing, because the chief executive officer is not a party to the lease
  > The immediate families of management are related parties, and a spouse is immediate family. The lease is a related party transaction even though the officer is not the landlord.
- A statement that the lease terms are equal to those of an arm's-length lease
  > A rent of about half the market rate is not on arm's-length terms, and that claim may be made only when it can be substantiated.
- The rent paid and owed, without identifying the related party relationship
  > The amounts alone do not tell readers why the terms may differ from market terms. The nature of the relationship must be disclosed along with the transactions.

Related parties include management and the members of their immediate families, because transactions with them may not be at arm's length. Grizzly discloses that it leases its headquarters from the CEO's spouse, describes the lease, and gives the \$90,000 of rent for Year 2 and the \$15,000 owed at year-end.

</MultipleChoice>

#### Exclusions and Common Control {/* #exclusions-and-common-control */}

Not every dealing with a related party needs a note. Related party disclosure rules exclude compensation arrangements, expense allowances, and similar items in the ordinary course of business, so officers' salaries, bonuses, and travel allowances are not related party disclosures. A loan to an officer is not ordinary pay, so it is disclosed. Transactions that are eliminated in preparing consolidated statements, such as a parent's sales to its subsidiary, need not be disclosed in those consolidated statements, although the subsidiary's own separate statements would still disclose them. And a company does not become a related party just because the entity does a lot of business with it: a vendor that supplies 40% of the entity's materials may be a concentration to disclose as a risk or uncertainty, not a related party.

<Picture name="martin" />

The rule also reaches past transactions. When the entity and another entity are under common ownership or management control, and that control could make the entity's operating results or financial position significantly different from what they would be if the two were independent, the entity discloses the nature of the control relationship even if no transactions took place between them. If one investor controls both Grizzly Inc. and a competing distributor and could steer business from one to the other, Grizzly discloses the relationship, even in a year with no sales between the two.

<MultipleChoice id="MCQ-FAR-00158">

The investor that controls Kodiak Corp. also controls a competitor and could shift customers between the two. Kodiak had no transactions with the competitor in Year 2. Which of the following should Kodiak disclose as a related party matter in its Year 2 consolidated financial statements?

- Salaries and bonuses paid to its officers under their employment agreements
  > Compensation arrangements, expense allowances, and similar items in the ordinary course of business are excluded from related party disclosure.
- Inventory sold to its subsidiary at a markup and eliminated in consolidation
  > Transactions eliminated in preparing consolidated statements need not be disclosed in those statements.
- [o] Its common control with the competitor, though the two had no transactions
  > The common control could make Kodiak's results significantly different from those of an independent company, so the nature of the control relationship is disclosed even without transactions.
- Purchases from an unrelated vendor that supplies 40% of its packaging
  > Heavy reliance on a vendor does not make it a related party. If losing the vendor could cause a severe impact, the dependence is a concentration disclosed under risks and uncertainties.

GAAP requires disclosure of material related party transactions other than compensation arrangements, expense allowances, and similar items in the ordinary course of business, and it does not require disclosure of transactions eliminated in consolidated statements. Separately, when common ownership or management control could produce results significantly different from those of autonomous entities, the nature of the control relationship is disclosed even if there were no transactions. The investor could shift customers between Kodiak and the competitor, so Kodiak discloses the relationship.

</MultipleChoice>

### Revenue From Contracts With Customers {/* #revenue-from-contracts-with-customers */}

Besides disaggregating revenue into categories, which the [revenue recognition](../special-topics-and-transactions/revenue-recognition.md#presentation-and-disclosure) chapter covers, the revenue note links the year's revenue to the contracts behind it with two more disclosures.

**Contract balances.** The note gives the opening and closing balances of receivables, contract assets, and contract liabilities, and the amount of revenue recognized in the period that was included in the contract liability balance at the beginning of the period. That amount tells readers how much of this year's revenue was paid for in earlier years.

**Remaining performance obligations.** The note discloses the total transaction price allocated to performance obligations that are unsatisfied, or partly unsatisfied, at the balance sheet date, and when the entity expects to recognize it as revenue, either in time bands (such as within one year and after one year) or qualitatively. This is the contracted revenue still to come, whether or not it has been billed or collected. An entity may leave out performance obligations in contracts with an original expected duration of one year or less. An entity that is not a public business entity may elect to omit the remaining performance obligations disclosure and, for contract balances, to give only the opening and closing balances.

<Picture name="warranty-fix" />

On January 1, Year 1, Bear Co. signs a four-year contract to service a customer's equipment for \$400,000, a single performance obligation satisfied evenly over time, and collects \$150,000 at signing. At December 31, Year 1, Bear has recognized \$100,000 of revenue and reports a \$50,000 contract liability. Its remaining performance obligation is \$300,000 (\$400,000 - \$100,000), of which \$100,000 is expected to be recognized within one year. The \$300,000 includes the \$50,000 already collected.

```drawing
id: FIG-FAR-00080
# What is still to be earned, and what is already paid
text: Two bars of the $400,000 contract at the end of Year 1. By what is earned, $100,000 is Year 1's revenue and $300,000 is the remaining performance obligation. By what is paid, $100,000 is paid and earned, $50,000 is paid but not earned, which is the contract liability, and $250,000 is not paid yet.
stack max=400000 The contract, by what is earned
- gray 100000 $100,000 ;; Year 1's revenue
- green 300000 $300,000 ;; __Remaining performance obligation__
stack max=400000 The contract, by what is paid
- gray 100000 $100,000 ;; Paid, and earned
- dark 50000 $50,000 ;; Contract // liability
- (hatch) 250000 $250,000 ;; Not paid yet
```

<MultipleChoice id="MCQ-FAR-00159">

On July 1, Year 1, Panda Industries, a public business entity, signed a \$540,000 contract to maintain equipment evenly over three years, with \$180,000 payable on July 1 of Year 1, Year 2, and Year 3. It also has \$60,000 of unsatisfied 12-month cleaning contracts and elects the practical expedient for contracts with an original expected duration of one year or less. What amount should Panda disclose as the transaction price allocated to remaining performance obligations at December 31, Year 1?

- \$360,000
  > This subtracts the \$180,000 collected at signing rather than the revenue recognized: \$540,000 - \$180,000. Remaining performance obligations include service the customer has paid for but Panda has not yet performed.
- [o] \$450,000
  > The \$540,000 contract price less the \$90,000 of revenue recognized for the six months of service performed in Year 1 (\$540,000 × 6/36).
- \$510,000
  > This adds the \$60,000 left on the 12-month cleaning contracts: \$450,000 + \$60,000. Panda elected the practical expedient, so performance obligations in contracts with an original expected duration of one year or less are left out.
- \$540,000
  > This is the whole contract price. Six of the 36 months of service were performed in Year 1, and the revenue recognized for them is no longer a remaining obligation.

Panda recognized \$540,000 × 6/36 = \$90,000 of revenue in Year 1, leaving \$450,000 of transaction price allocated to the unsatisfied part of the performance obligation. Of that amount, \$90,000 has been collected and sits in contract liabilities (\$180,000 - \$90,000), and \$360,000 has not yet been billed; both are part of the remaining performance obligation. Panda also discloses when it expects to recognize the \$450,000: \$180,000 within the next year and \$270,000 after that.

```drawing
id: FIG-FAR-00713
# Thirty of the 36 months are still to come
text: A timeline. July 1, Year 1. December 31, Year 1. June 30, Year 4. A period: $90,000. A period: $450,000 still to be earned. At $15,000 a month, whatever has been billed or collected.
timeline 0..36 pad=150
- 0 July 1, Year 1
- 6 ^ December 31, Year 1
- 36 June 30, Year 4
- span gray 0..6 $90,000
- span green 6..36 $450,000 still to be earned
small At $15,000 a month, whatever has been billed or collected
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00160">

Polar Co., a public business entity, sells one-year support plans paid for in advance. Its contract liability was \$120,000 at January 1, Year 2, and \$140,000 at December 31, Year 2. In Year 2, it collected \$300,000 for plans, and none were canceled or refunded. What amount should Polar disclose as revenue recognized in Year 2 that was included in the contract liability at the beginning of the year?

- [o] \$120,000
  > All of the opening contract liability was for coverage provided during Year 2, so all of it became Year 2 revenue.
- \$140,000
  > This is the closing contract liability, revenue that Polar will recognize in Year 3. The disclosure looks back to the opening balance.
- \$160,000
  > This is the revenue earned from plans paid for during Year 2 (\$300,000 - \$140,000). The disclosure asks for the part of the year's revenue that came from the opening balance.
- \$280,000
  > This is the total plan revenue for Year 2 (\$120,000 + \$300,000 - \$140,000), which includes revenue from cash collected during the year.

Polar's support plan revenue for Year 2 is \$280,000: the \$120,000 opening balance plus the \$300,000 collected, less the \$140,000 still unearned at year-end. The \$120,000 of that revenue that was in the contract liability on January 1 is disclosed separately, because it shows how much of the year's revenue was paid for in an earlier year. Polar also discloses the opening and closing contract liability balances, \$120,000 and \$140,000.

```drawing
id: FIG-FAR-00714
# The opening balance was all earned in Year 2
text: A bar. Opening balance and cash collected: $420,000: $120,000 (opening balance, earned in Year 2), $160,000 (collected and earned in Year 2) and $140,000 (not earned yet).
stack max=420000 Opening balance and cash collected: $420,000
- green 120000 $120,000 ;; Opening balance, // earned in Year 2
- gray 160000 $160,000 ;; Collected and // earned in Year 2
- (hatch) 140000 $140,000 ;; Not earned yet
```

</MultipleChoice>

---

## Risks and Uncertainties {/* #risks-and-uncertainties-asc-275 */}

GAAP requires four kinds of disclosure about risks and uncertainties to help readers judge how exposed the entity is to near-term surprises.

**Nature of operations.** A short description of what the entity does: its principal products or services, markets, and locations. For example: "Bear Co. manufactures and distributes consumer electronics products, primarily in the United States and Canada."

**Use of estimates.** Every set of GAAP financial statements must state that their preparation requires management to make estimates and assumptions that affect reported amounts, and that actual results could differ.

<Picture name="slow-rockers" />

**Significant estimates.** When it is **reasonably possible** that an estimate will change in the near term (within one year) and the effect would be **material**, the entity discloses the nature of the uncertainty. Common examples are the allowance for credit losses, inventory obsolescence, warranty obligations, valuation allowances for deferred tax assets, Level 3 fair values, and litigation accruals.

**Concentrations.** An entity discloses concentrations that make it vulnerable to a severe near-term impact, such as one customer providing a large share of revenue, a single-source supplier for a key component, operations concentrated in one region, or a workforce covered by one union contract. Concentrations of credit risk on financial instruments are also disclosed, such as cash deposits held at a single financial institution in excess of the \$250,000 Federal Deposit Insurance Corporation (FDIC) insured limit.

> **Note 11: Concentrations**
>
> Approximately 35% of the Company's revenue for the year ended December 31 was derived from a single customer. As of December 31, the accounts receivable balance due from this customer was \$420,000. The loss of this customer would have a material adverse effect on the Company's operations.

<RealExample logos="mattel, walmart, target, amazon" title="Three customers, 42% of sales">

<Picture name="supermarket" />

Mattel, the maker of Barbie and Hot Wheels, has a note like this one. In 2025, three customers, Walmart, Target, and Amazon, accounted for 42% of its worldwide net sales. The note names each one and its amount, about \$1.08 billion, \$0.63 billion, and \$0.52 billion, respectively ([Form 10-K for 2025](https://s21.q4cdn.com/605014885/files/doc_financials/2025/q4/1b590871-218d-4229-871d-1df3ea2858a6.pdf), Note 14). None of the three is a related party just because it buys so much.

</RealExample>

<MultipleChoice id="MCQ-FAR-00161">

Kodiak Corp. is preparing the risks and uncertainties disclosures for its Year 2 financial statements. Which of the following situations most likely requires Kodiak to disclose a concentration?

- Its key component comes from one supplier, but many others offer it at similar prices
  > A single supplier makes Kodiak vulnerable only if it cannot readily be replaced. With other suppliers offering the part at similar prices, a severe near-term impact is not reasonably possible.
- Its customers number in the thousands, and none provides more than 1% of revenue
  > Revenue spread over thousands of customers is the opposite of a concentration. Losing any one of them would not cause a severe impact.
- It sells in 40 countries, and no country provides more than 5% of revenue
  > Sales spread over 40 countries, none above 5%, do not make Kodiak vulnerable to a severe impact from events in any one market.
- [o] It buys a key chemical from the only supplier licensed to make it
  > With no other source, losing this supplier could severely disrupt operations in the near term, so the concentration makes Kodiak vulnerable and is disclosed.

GAAP requires disclosure of a concentration that exists at the balance sheet date, makes the entity vulnerable to the risk of a near-term severe impact, and makes it at least reasonably possible that events causing that impact will occur in the near term. A sole source of a key material is a classic example; a source that is easy to replace, or business spread over many customers or markets, is not.

</MultipleChoice>

### Labor and Foreign Operations Concentrations {/* #labor-and-foreign-operations-concentrations */}

GAAP spells out what to disclose for two common concentrations. When a concentration of **labor under collective bargaining agreements** meets the disclosure criteria, the note gives two percentages: the percentage of the labor force covered by a collective bargaining agreement, and the percentage covered by an agreement that will expire within one year. The second figure matters because a contract up for renewal is when a strike or a costly settlement can happen. For a concentration of **operations located outside the entity's home country**, the note gives the carrying amount of the net assets located abroad and the geographic areas in which they are located.

GAAP also settles the likelihood test for two common situations. It is always considered at least reasonably possible that any customer, grantor, or contributor will be lost in the near term, and that operations located outside the home country will be disrupted in the near term. So for a large customer or a foreign plant, the only question is whether the loss or disruption could cause a severe impact.

Panda Industries has 2,000 employees. Union contracts cover 1,200 of them, and the contract covering 500 of those expires eight months after year-end. Panda discloses that 60% of its labor force (1,200 ÷ 2,000) is covered by collective bargaining agreements and that 25% (500 ÷ 2,000) is covered by an agreement expiring within one year.

```drawing
id: FIG-FAR-00081
# The 25% is part of the 60%
text: A bar of Panda Industries' 2,000 employees. For 500 of them, or 25%, a union contract ends within a year. For 700, or 35%, a union contract runs longer. The two together are the 60% covered by union contracts. The other 800, or 40%, have no union contract.
slide: far/2.15/risk/4
stack max=2000 Panda's 2,000 employees
- green 500 500, or 25% ;; Union contract ends // within a year
- dark 700 700, or 35% ;; Union contract // runs longer
- gray 800 800, or 40% ;; No union contract
```

<MultipleChoice id="MCQ-FAR-00162">

At December 31, Year 2, collective bargaining agreements cover 1,500 of Grizzly Inc.'s 2,500 employees. One, covering 400 employees with annual wages of \$24 million, expires on October 31, Year 3, and the other, covering 1,100, expires on December 31, Year 5. What percentage of its labor force should Grizzly disclose as covered by a collective bargaining agreement that will expire within one year?

- [o] 16.0%
  > The 400 employees covered by the agreement expiring within one year, divided by the 2,500 employees in Grizzly's labor force.
- 26.7%
  > This divides by the 1,500 union employees. Both percentages are measured against the whole labor force, so the base is 2,500.
- 44.0%
  > This is the share covered by the agreement that runs until Year 5 (1,100 ÷ 2,500). The disclosure is about agreements that expire within one year, when a strike or a costly settlement is possible.
- 60.0%
  > This is the share of the labor force covered by any collective bargaining agreement (1,500 ÷ 2,500), the other percentage Grizzly discloses.

Grizzly discloses two percentages for this concentration: 60.0% of its labor force (1,500 ÷ 2,500) is covered by collective bargaining agreements, and 16.0% (400 ÷ 2,500) is covered by an agreement that will expire within one year. The agreement covering 400 employees expires 10 months after the balance sheet date, so it counts; the other runs for three more years. The wages under the expiring agreement do not enter either percentage, which is based on the number of employees.

```drawing
id: FIG-FAR-00716
# Only one of the agreements ends within the year
text: A timeline. December 31, Year 2. October 31, Year 3: 400 employees. December 31, Year 5: 1,100 employees. A period: Within one year. 400 ÷ 2,500 employees in all = 16.0%.
timeline 0..36 pad=150
- 0 December 31, Year 2
- 10 ^ w=320 October 31, Year 3 ;; 400 employees
- 36 December 31, Year 5 ;; 1,100 employees
- span green 0..12 Within one year
small 400 ÷ 2,500 employees in all = 16.0%
```

</MultipleChoice>

### Going Concern {/* #going-concern */}

<Picture name="hourglass" />

The most serious uncertainty is whether the entity can keep operating at all. Under GAAP (**ASC 205-40**), management evaluates, for every annual and interim period, whether conditions and events, considered together, raise **substantial doubt** about the entity's ability to continue as a going concern **within one year after the date the financial statements are issued** (or available to be issued). Substantial doubt exists when it is probable that the entity will be unable to meet its obligations as they become due within that year. The window runs from the issuance date, not the balance sheet date, and the evaluation uses what is known or reasonably knowable at the issuance date, including events after year-end.

Say that a company issues its Year 1 statements on March 15, Year 2. It looks ahead to March 15, Year 3, not only to December 31, Year 2:

```drawing
id: FIG-FAR-00082
# The year starts on the day of issue
text: A timeline. The balance sheet date is December 31, Year 1. The statements are issued on March 15, Year 2, and the year that management evaluates runs from then to March 15, Year 3.
timeline pad=0 6..30
- year gray 6..12 Year 1
- year gray 12..24 Year 2
- year gray 24..30 Year 3
- 11.9 ^ December 31 ;; Balance sheet date
- 14.5 w=300 March 15 ;; Statements issued
- 26.5 w=300 March 15 ;; The window closes
- span green 14.5..26.5 The year to evaluate
```

If substantial doubt is raised, management considers its plans, such as selling assets, borrowing, or cutting costs. A plan counts only if it is probable that it will be effectively implemented within the year and probable that it will mitigate the conditions; generally, the plan must be approved before the statements are issued. The notes then take one of two forms:

| Result of the evaluation | What the notes disclose |
|---|---|
| Plans alleviate the doubt | The principal conditions, management's evaluation of their significance, and the plans that alleviated the doubt |
| Plans do not alleviate the doubt | The same information, with the plans intended to mitigate the conditions, plus a statement that there is substantial doubt about the entity's ability to continue as a going concern within one year after the date the statements are issued |

Either way, the statements are still prepared on the going concern basis. The liquidation basis applies only when liquidation is imminent.

<MultipleChoice id="MCQ-FAR-00163">

Polar Co. will issue its December 31, Year 1, financial statements on April 10, Year 2. It forecasts that it cannot repay a \$3,000,000 note due on February 28, Year 3. Through what date must management evaluate Polar's ability to continue as a going concern?

- April 10, Year 2
  > This is the issuance date, which ends the subsequent events period. The going concern evaluation looks one year past that date.
- December 31, Year 2
  > This looks one year past the balance sheet date. Under GAAP, the one-year window starts on the date the statements are issued.
- February 28, Year 3
  > This is the note's due date. The evaluation period is set by the issuance date, not by the maturity of any one obligation.
- [o] April 10, Year 3
  > Management evaluates whether Polar can meet its obligations as they become due within one year after the date the statements are issued.

The going concern evaluation covers one year after the date the financial statements are issued (or available to be issued), here through April 10, Year 3. The \$3,000,000 note falls due on February 28, Year 3, inside that window, so Polar's inability to repay it is a condition that can raise substantial doubt, even though the note is due more than a year after the balance sheet date.

```drawing
id: FIG-FAR-00717
# A year from the balance sheet date would miss the note
text: A timeline from December 31, Year 1, to April 10, Year 3. A year counted from the balance sheet date ends on December 31, Year 2, before the $3,000,000 note is due on February 28, Year 3. The year counted from the issue date, April 10, Year 2, ends on April 10, Year 3, and takes the note in.
timeline 0..15.3 pad=150
- 0 December 31, Year 1
- 3.3 ^ w=320 April 10, Year 2 ;; Issued
- 14 ^ w=320 February 28, Year 3 ;; Note due
- 15.3 April 10, Year 3
- span gray 0..12 A year from the balance sheet date
- span row=2 green 3.3..15.3 __A year from the issue date__
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00164">

When Grizzly Inc. issues its Year 2 financial statements on March 15, Year 3, it cannot repay a \$4,000,000 bank loan due on September 30, Year 3, which raises substantial doubt about its ability to continue as a going concern. Management intends to sell a warehouse, but the board has not approved the sale, and no buyer has been found. What should Grizzly's notes include?

- The conditions and management's plans, without a statement of substantial doubt
  > That is the disclosure when management's plans alleviate the doubt. A sale the board has not approved, with no buyer, is not probable of being effectively implemented, so it cannot alleviate the doubt.
- [o] A statement of substantial doubt, with the conditions and management's plans
  > Management's plans do not alleviate the substantial doubt, so the notes state that it exists and describe the conditions, management's evaluation of them, and the plans intended to mitigate them.
- A statement that the liquidation basis of accounting has been adopted
  > The liquidation basis applies only when liquidation is imminent. Grizzly still reports on the going concern basis, with the required disclosures.
- No going concern disclosure, because the loan is due after the balance sheet date
  > The evaluation covers obligations due within one year after the issuance date. The loan's September 30, Year 3, maturity falls inside that window.

Management's plans alleviate substantial doubt only if it is probable that they will be effectively implemented within one year after the issuance date and probable that they will mitigate the conditions, and a plan generally must be approved before the statements are issued. Grizzly's warehouse sale is neither approved nor arranged, so the doubt is not alleviated. Its notes must state that there is substantial doubt about its ability to continue as a going concern within one year after the date the statements are issued, and describe the principal conditions, management's evaluation of their significance, and its plans. The statements are still prepared on the going concern basis.

</MultipleChoice>

---

## Subsequent Events {/* #subsequent-events-asc-855 */}

Subsequent events occur **after the balance sheet date** but **before the financial statements are issued** (or available to be issued). Under GAAP, an entity that is not an SEC filer must disclose both the **date through which subsequent events were evaluated** and **whether that date is the date the financial statements were issued or the date they were available to be issued**. The key question is whether the condition **existed at the balance sheet date**:

| Type | Description | Treatment |
| --- | --- | --- |
| **Recognized** | Gives more evidence about a condition that existed at the balance sheet date, such as a lawsuit settled after year-end for a claim that arose before it | **Adjust** the financial statements |
| **Nonrecognized** | Concerns a condition that arose after the balance sheet date, such as a fire in January or a business combination completed after year-end | **Disclose** the nature and an estimate of the effect (do not adjust) |

If Grizzly Inc.'s main warehouse burns down on January 25, an estimated \$2,000,000 loss, nothing is adjusted in the December 31 statements, but a note describes the fire and its estimated effect. The subsequent events chapter covers the rules and examples in depth.

<MultipleChoice id="MCQ-FAR-00165">

Kodiak Corp.'s financial statements for the year ended December 31, Year 1, were issued on March 1, Year 2. At December 31, Year 1, Kodiak had accrued a \$150,000 liability for a lawsuit filed against it in Year 1. In January and February, Year 2:

| Event | Amount |
|---|---:|
| The lawsuit was settled, and Kodiak agreed to pay | \$210,000 |
| A customer declared bankruptcy because of financial difficulties that began before year-end; Kodiak had provided no allowance for the balance it was owed at December 31, Year 1 | 80,000 |
| Another customer, financially sound at year-end, lost its only plant in a February flood and cannot pay the balance it owed at December 31, Year 1 | 50,000 |
| A fire destroyed one of Kodiak's warehouses, an uninsured loss | 300,000 |

What total amount of additional losses should Kodiak recognize in its Year 1 financial statements because of these events?

- \$60,000
  > This adjusts for the lawsuit (\$210,000 - \$150,000) but not for the bankruptcy. The customer's financial difficulties existed at year-end, so the bankruptcy is evidence about the receivable's value at December 31, Year 1.
- [o] \$140,000
  > The \$60,000 by which the settlement exceeds the accrual and the \$80,000 uncollectible receivable both reflect conditions that existed at December 31, Year 1.
- \$190,000
  > This also recognizes the \$50,000 owed by the customer hit by the flood: \$140,000 + \$50,000. That customer was sound at year-end, so its inability to pay arose after the balance sheet date; Kodiak discloses it, if material, but does not adjust.
- \$440,000
  > This also recognizes the \$50,000 receivable and the \$300,000 fire loss: \$140,000 + \$50,000 + \$300,000. The fire is a condition that arose after year-end, a nonrecognized subsequent event that is disclosed rather than recorded.

A subsequent event is recognized only if it gives evidence about a condition that existed at the balance sheet date. The lawsuit and the bankrupt customer's difficulties existed at December 31, Year 1, so Kodiak increases its litigation liability by \$60,000 (\$210,000 - \$150,000) and recognizes an \$80,000 credit loss, a total of \$140,000. The flood and the fire happened after year-end; they are disclosed, with an estimate of their effect, but not recognized.

</MultipleChoice>

---

## Reviewing the Notes Against the Statements {/* #reviewing-the-notes-against-the-statements */}

<Picture name="notes-check" />

Because the notes and the statements describe the same facts, they must agree, and a common simulation asks you to find where they do not. Work through the notes with the statements beside you:

- **Tie the numbers.** Totals in the notes (inventory components, PP&E by class, debt maturities, the fair value table) should equal the related balance sheet lines, and next year's debt maturities should equal the current portion of long-term debt. Depreciation expense in the PP&E note should match the expense in the income statement and the add-back in the statement of cash flows.
- **Check the policies against the accounting.** If Note 1 says inventory is costed on FIFO, the inventory amounts should reflect FIFO. If it says an expedient was elected, the numbers should reflect that election.
- **Look for omissions.** A probable, estimable loss that is disclosed but not accrued, a missing use-of-estimates statement, or a known concentration that is not disclosed are all errors to correct.
- **Check classification language.** A note that describes debt as callable because of a covenant violation is inconsistent with a balance sheet that shows the debt as noncurrent, unless a qualifying waiver is also described.

<Picture name="audit" />

Bear Co.'s [selected notes](./sample-financial-statements.md#selected-notes), in the Sample Financial Statements chapter, sit beside a complete set of statements, so you can practice these ties on them.

A gap between a note and a statement usually has a reason, and the reason says which one to correct. Suppose that Bruin Co.'s balance sheet shows inventories of \$400,000, but its inventory note adds up to \$380,000. The note shows why: finished goods were written down by \$20,000 to net realizable value, and nobody recorded the write-down.

```drawing
id: FIG-FAR-00083
# The note has a write-down that the balance sheet missed
text: Two documents side by side. The balance sheet shows inventories of $400,000. The note lists raw materials of $90,000, work in process of $110,000, and finished goods at cost of $200,000, less a write-down of $20,000, for a total of $380,000.
slide: far/2.15/check/3
[left 44]
doc Balance sheet ;; Bruin Co.
- Inventories | $400,000
[right]
doc Note 3 ;; Inventories
- Raw materials | $90,000
- Work in process | 110,000
- Finished goods, at cost | 200,000
- __=yellow Written down by__ | (20,000)
- (total) Total | $380,000
```

Here the statements are wrong, so Bruin debits cost of goods sold and credits inventory for \$20,000. Describing the write-down in a note does not take the place of recording it.

Even after the numbers agree, read the words in the notes against the supporting schedules and the statements. Reviewing Bruin Co.'s draft turns up three more errors:

- **Policy conflict.** Note 1 states that Bruin costs inventory using FIFO, but the supporting inventory schedule uses average cost. Either the inventory calculation must be corrected to FIFO or, if Bruin actually changed methods, the change must be accounted for as a change in accounting principle and Note 1 updated.
- **Omitted concentration.** One hotel chain accounts for 40% of Bruin's chair sales, yet the notes say nothing about it. Under GAAP, losing a customer is always treated as at least reasonably possible, so a customer concentration that could cause a severe near-term impact must be disclosed.
- **Classification conflict.** The debt note states that Bruin broke a loan covenant and the bank can demand repayment now, while the balance sheet still reports the loan as noncurrent. Both can be right only if Bruin obtained a qualifying waiver covering more than one year from the balance sheet date, and the note would have to describe that waiver; otherwise the loan must be reclassified as current.

:::warning[Common exam traps]

Gain contingencies are never accrued before realization. Remote loss contingencies generally need no disclosure, except guarantees. The use-of-estimates disclosure is required in every set of GAAP statements. And a subsequent event is recognized only if the underlying condition existed at the balance sheet date.

:::

<MultipleChoice id="MCQ-FAR-00166">

An accountant is reviewing the draft notes to Bear Co.'s December 31, Year 2, financial statements against the statements themselves. Which of the following is an inconsistency that Bear must correct?

- A reasonably possible loss on a lawsuit is disclosed in a note but not accrued
  > A reasonably possible loss is disclosed but not accrued, so the note and the statements agree.
- A probable award in Bear's suit against a supplier is disclosed but not recorded
  > Gain contingencies are not recognized before they are realized. Disclosing a probable gain, with care not to imply it will be realized, is consistent with recording nothing.
- A remote loss on a pending claim is neither accrued nor disclosed in the notes
  > A remote loss contingency generally needs no disclosure, except for guarantees, so leaving it out is not an error.
- [o] The debt note shows \$150,000 due in Year 3; the current portion is \$100,000
  > Next year's maturities in the debt note should equal the current portion of long-term debt. Either the note or the balance sheet is wrong, and \$50,000 may be misclassified as noncurrent.

When the notes and the statements describe the same facts, they must agree. The debt maturity schedule ties to the current portion of long-term debt, so a \$50,000 difference must be traced and corrected. The other three items follow the contingency rules: reasonably possible losses are disclosed only, gain contingencies are not recorded, and remote losses usually need no disclosure.

</MultipleChoice>

### Settling a Gap Between a Note and a Statement {/* #settling-a-gap-between-a-note-and-a-statement */}

<Picture name="notes-tieout-clipboard" />

When a note and a statement disagree, do not change either one until you know why. Go back to the ledger and to the papers behind it, such as the loan agreement or the lawyer's letter, and see which side they support. A gap can end in three ways: the statements are wrong and need an entry, the note is wrong and has to be rewritten, or both are right and the note has to explain the difference.

Polar Logistics Corp. runs trucks and warehouses, and its tax rate is 25%. Its draft report for Year 2 has five gaps:

| Item | The note | The statements | What to do |
|---|---:|---:|---|
| Depreciation for the year | \$80,000 | \$150,000 | Rewrite the note |
| Debt due within one year | 400,000 | 100,000 | Reclassify on the balance sheet |
| Warehouse lease | 280,000 | 230,000 | Nothing is wrong: show the interest |
| Increase in deferred taxes | 24,000 | 20,000 | Nothing is wrong: show the part in OCI |
| Lawsuit | 60,000 or more | 0 | Record the loss |

**Depreciation.** The note shows accumulated depreciation of \$460,000 at the start of the year and \$540,000 at the end, and gives the \$80,000 difference as the year's expense. The income statement and the add-back in the statement of cash flows both show \$150,000. The ledger explains it: Polar sold a truck during the year, and the \$70,000 of depreciation on it came off the books.

```drawing
id: FIG-FAR-01692
# The truck took $70,000 off the account
text: A T account of Polar Logistics Corp.'s accumulated depreciation. It starts at $460,000, goes down by $70,000 for the truck that was sold, and goes up by $150,000 of depreciation for the year, to end at $540,000.
slide: far/2.21/dep/3
tacct Accumulated depreciation
- right Start | 460,000
- left Truck sold | 70,000
- right __Year 2__ | 150,000
- right (total) End | 540,000
```

The change in a balance is not the year's activity whenever something also left the account. Here the note is wrong, and there is no entry to make.

**Debt.** Both sides agree on a total of \$800,000. The note lists a \$500,000 truck loan, payable at \$100,000 a year, and a \$300,000 bank loan due in Year 6. But it also says that Polar broke a covenant in the bank loan before year-end, so that the bank can demand its money now, and it describes no waiver. The whole bank loan is therefore a current liability:

```journal
Dec 31, Year 2
Dr. Long-term debt[l] 300,000
Cr. Current portion of long-term debt[l] 300,000
```

Total liabilities do not change, which makes this error easy to miss, but the current ratio does. With current assets of \$600,000, it falls from 2.0 (\$600,000 ÷ \$300,000) to 1.0 (\$600,000 ÷ \$600,000).

**Lease.** The note adds up the undiscounted payments: \$40,000 in each of the next five years and \$80,000 after that, or \$280,000. The balance sheet shows the lease liability at its present value, \$230,000. The \$50,000 between them is interest still to be recognized, so the note needs a line that subtracts it and ends at \$230,000. Do not compare the payments with the right-of-use asset, which Polar reports at \$218,000. An incentive received from the landlord, for example, lowers the asset and not the liability.

**Deferred taxes.** The deferred tax liability rose from \$120,000 to \$144,000, while the income statement shows deferred tax expense of only \$20,000. The other \$4,000 is the tax on a \$16,000 unrealized gain on available-for-sale bonds, and it goes to OCI with the gain. Current taxes tie in the same way. Income taxes payable started at \$40,000, this year's current tax added \$160,000, and \$48,000 is still owed, so Polar paid \$152,000. That amount should be in the statement of cash flows, and the federal, state, and foreign amounts in the tax note should add up to it.

**Lawsuit.** Polar will probably lose a customer's lawsuit, and its lawyers expect a loss of \$60,000 to \$140,000, with no amount in the range a better estimate than another. A probable loss that can be estimated has to be recorded, at the low end of the range when nothing in it is a better estimate:

```journal
Dec 31, Year 2
Dr. Loss from litigation[lo] 60,000
Cr. Estimated liability from litigation[l] 60,000
```

The note stays, and says that the loss could be up to \$80,000 more. A second lawsuit, for \$200,000, is described in the same note and is not recorded, and that is correct, because a loss on it is only reasonably possible. What decides is how likely the loss is, not how large.

### Checking a Draft Note Sentence by Sentence {/* #checking-a-draft-note-sentence-by-sentence */}

A note can agree with every number in the statements and still be wrong in its words. Ask three questions about each sentence, in this order. Does it belong in this note? If it does not, delete it, even when it is true. Is every word right? If not, correct it. Can the entity support it? If it cannot, delete it. A sentence that passes all three stays as it is.

Here is how five sentences of Panda Industries' draft come out:

| The draft says | The problem | The corrected note |
| --- | --- | --- |
| "Actual results will be close to these estimates." | Nobody can support a promise about the future | Actual results could differ from these estimates |
| "Cash equivalents are investments due within three months of year-end." | The three months count from the day that Panda buys the investment, not from the balance sheet date | Cash equivalents had original maturities of three months or less when Panda bought them |
| "Inventory is stated at cost (FIFO)." | Half of the rule is missing | Inventory is stated at the lower of cost (FIFO) and net realizable value |
| "Inventory includes \$120,000 of finished goods." (in Note 1) | True, but an amount belongs in the inventory note | Delete it from Note 1 |
| "Our supplier charges what any other supplier would." (a related party) | Nobody has compared the prices | Delete it, or support it |

The wording can move real amounts. Suppose that Panda buys a \$50,000 Treasury bill on August 1 with six months left, and holds it at December 31. Under the draft's rule, the bill has one month left, so it counts as a cash equivalent. Under the right rule, it had six months left when Panda bought it, so it is an investment, and cash and cash equivalents are \$50,000 lower.

Finally, look for what the draft leaves out, because the three questions test only the sentences that are there. Go back to the entity's records and ask where each fact went: a loan to an officer, a company under the same control, a supplier that the entity could not easily replace.

---

## Practice Problem {/* #practice-problem */}

Cub Entertainment has the following situations at its December 31 year-end (financial statements will be issued on March 15):

1. A lawsuit filed against the company in October has a probable unfavorable outcome. Legal counsel estimates the loss at \$100,000 to \$300,000, with \$180,000 being the best estimate.
2. One customer accounts for 45% of revenue.
3. On February 1, the company acquired a competitor for \$5,000,000.
4. On January 20, a customer declared bankruptcy. The receivable of \$75,000 was outstanding at December 31 and is now uncollectible.

**Required:** For each item, state whether to accrue, disclose, or both.

<Solution>

1. **Accrue \$180,000 and disclose.** The loss is probable, and the best estimate within the range is \$180,000. If no amount in the range were a better estimate than any other, accrue the **minimum** of the range (\$100,000) and disclose the range.

   ```journal
   Dr. Loss from litigation[lo]     180,000
       Cr. Estimated liability from litigation[l]  180,000
   ```

2. **Disclose** the customer concentration. No accrual is needed; this is a risks and uncertainties disclosure.
3. **Disclose only (nonrecognized subsequent event).** The acquisition reflects a condition that arose after year-end. Disclose the nature of the transaction and an estimate of its financial effect.
4. **Adjust (recognized subsequent event).** The customer's financial difficulties existed at year-end; the bankruptcy confirms the receivable was uncollectible at December 31. Cub increases its allowance (or writes off the account if the allowance already covers it):

   ```journal
   Dr. Credit loss expense[x]          75,000
       Cr. Allowance for credit losses[ca] 75,000
   ```

</Solution>

<MultipleChoice id="MCQ-FAR-00167">

Kodiak Corp. will issue its Year 2 financial statements on March 15, Year 3. Counsel considers a loss of \$100,000 to \$400,000 probable in a Year 2 lawsuit, with a best estimate of \$300,000. On January 20, Year 3, a customer in financial difficulty since before year-end declared bankruptcy, owing \$60,000 at December 31, Year 2, with no allowance. On February 1, Year 3, Kodiak acquired a competitor for \$4,000,000. One customer provides 40% of Kodiak's revenue. What total amount of losses should Kodiak recognize for Year 2?

- \$160,000
  > This accrues the minimum of the range: \$100,000 + \$60,000. The minimum is used only when no amount in the range is a better estimate than any other; here counsel's best estimate is \$300,000.
- \$300,000
  > This leaves out the bankruptcy. The customer's difficulties began before year-end, so the bankruptcy is evidence about the receivable at December 31, Year 2, a recognized subsequent event.
- \$310,000
  > This accrues the \$250,000 midpoint of the range: \$250,000 + \$60,000. When an amount within the range is the best estimate, that amount is accrued.
- [o] \$360,000
  > The probable loss is accrued at its \$300,000 best estimate, and the \$60,000 uncollectible receivable reflects a condition that existed at year-end.

Kodiak accrues the lawsuit at \$300,000 and discloses its nature, and it recognizes a \$60,000 credit loss for the bankrupt customer, a total of \$360,000. The acquisition arose after year-end, so it is disclosed but not recognized, and the customer concentration is a risk disclosure with no accrual.

</MultipleChoice>

---

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-FAR-00168">

Kodiak Corp. leases its stores under operating leases. At December 31, Year 2, it reports operating lease liabilities of \$165,000 and right-of-use assets of \$158,000. Its maturity analysis shows undiscounted lease payments of \$30,000 in each of Years 3 through 7 and \$60,000 in total for the years after Year 7. What amount should Kodiak show in the maturity analysis as the interest that reconciles the undiscounted payments to the lease liabilities?

- \$0
  > This assumes the maturity analysis lists discounted amounts that already equal the liability. It lists undiscounted payments, so the interest still to be recognized is subtracted to reach the liability.
- \$15,000
  > This compares the liability with only the next five years of payments (\$165,000 - \$150,000). The maturity analysis also includes the \$60,000 due after Year 7.
- [o] \$45,000
  > Total undiscounted payments of \$210,000 (5 × \$30,000 + \$60,000), less the \$165,000 lease liability, is the interest still to be recognized.
- \$52,000
  > This subtracts the \$158,000 right-of-use asset: \$210,000 - \$158,000. The maturity analysis reconciles to the lease liabilities, and the asset can differ from the liability, for example because of prepaid rent, lease incentives, or initial direct costs.

The maturity analysis shows the undiscounted payments for each of the next five years and a total for the years after that: 5 × \$30,000 + \$60,000 = \$210,000. The lease liabilities on the balance sheet are the present value of those payments, \$165,000. The \$45,000 difference is the interest still to be recognized, and the analysis subtracts it to reconcile to the balance sheet.

```drawing
id: FIG-FAR-00722
# Interest ties the payments to the liability
text: A running total: Years 3 through 7, $150,000; later years, plus $60,000; payments, $210,000; interest, minus $45,000; lease liabilities, $165,000.
bridge h=360 $
- (start) Years 3 // through 7 | 150000
- Later years | +60000
- (total) Payments | 210000
- Interest | -45000
- (total) Lease // liabilities | 165000
[phone]
table | Amount
- Years 3 through 7 | $150,000
- Later years | 60,000
- (total) Payments | $210,000
- Interest | (45,000)
- (total) Lease liabilities | $165,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00169">

At December 31, Year 2, Bear Co. owes \$600,000 on a note payable in five annual installments of \$120,000, beginning December 31, Year 3, and \$400,000 on a bank loan due on June 30, Year 8. Bear has violated a covenant, which makes only the bank loan callable on demand, and the bank has not waived its rights. What amount of this debt should Bear report as a current liability?

- \$120,000
  > This follows the original maturity schedule only. Because the bank can demand repayment now, the whole \$400,000 loan is current unless the bank waives that right for more than a year.
- \$400,000
  > This classifies the callable bank loan as current but leaves out the \$120,000 installment on the note that is due within one year.
- [o] \$520,000
  > The \$120,000 installment due in Year 3, plus the whole \$400,000 bank loan, which the covenant violation made callable at the balance sheet date.
- \$1,000,000
  > This classifies all of the debt as current: \$600,000 + \$400,000. The violation affects only the bank loan, and four of the five installments on the note are due after Year 3.

Debt that is callable at the balance sheet date because of a covenant violation is classified as current unless the lender has waived or lost its right to demand repayment for more than one year from the balance sheet date. Bear reports \$520,000 as current: the \$120,000 installment due in Year 3 and the \$400,000 bank loan. The debt note describes the violation; a note describing callable debt beside a balance sheet that shows the debt as noncurrent would be an inconsistency to correct.

```drawing
id: FIG-FAR-00723
# The bank can call its loan, so the whole loan is current
text: A bar. Debt: $1,000,000: $400,000 (bank loan, callable), $120,000 (installment due in Year 3) and $480,000 (later installments). Current: $400,000 + $120,000 = $520,000.
stack max=1000000 Debt: $1,000,000
- green 400000 $400,000 ;; Bank loan, callable
- dark 120000 $120,000 ;; Installment // due in Year 3
- gray 480000 $480,000 ;; Later installments
small Current: $400,000 + $120,000 = $520,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00170">

Polar Co., a public business entity, holds the following financial assets at December 31, Year 2:

| Asset | Measured in the balance sheet at | Carrying amount | Fair value | Fair value inputs |
|---|---|---:|---:|---|
| Listed equity securities | Fair value | \$150,000 | \$150,000 | Level 1 |
| Available-for-sale debt securities | Fair value | 200,000 | 200,000 | Level 2 |
| Held-to-maturity debt securities | Amortized cost | 300,000 | 290,000 | Level 2 |

What total amount should Polar report as Level 2 assets in its table of assets measured at fair value on a recurring basis?

- [o] \$200,000
  > Only the available-for-sale debt securities are both measured at fair value in the balance sheet and valued with Level 2 inputs.
- \$350,000
  > This adds the listed equity securities: \$200,000 + \$150,000. Their unadjusted quoted prices in an active market are Level 1 inputs, so they appear in the Level 1 column.
- \$490,000
  > This adds the fair value of the held-to-maturity securities: \$200,000 + \$290,000. They are carried at amortized cost, so their fair value is disclosed separately, not in the table of recurring fair value measurements.
- \$500,000
  > This adds the held-to-maturity securities at amortized cost: \$200,000 + \$300,000. They are not measured at fair value, so they do not belong in the table at all.

The table of recurring fair value measurements lists the items carried at fair value in the balance sheet, by level. Polar's AFS debt securities, \$200,000, are its only Level 2 item there, and the listed shares, \$150,000, go in Level 1. The held-to-maturity securities stay at their \$300,000 amortized cost; as a public business entity, Polar discloses their \$290,000 fair value, also Level 2, in a separate disclosure for instruments not measured at fair value.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00171">

At December 31, Year 2, Bear Co. faces each of the following matters. In every case, Bear judges the chance of a loss to be remote. Which of the matters must Bear disclose in the notes to its Year 2 financial statements?

- A pending lawsuit by a customer claiming \$300,000 of damages
  > A remote loss contingency generally needs neither accrual nor disclosure, however large the claim.
- [o] A guarantee of a bank loan made to an unrelated dealer
  > Guarantees of the debts of others are the exception to the remote rule. They are disclosed even when the chance of having to pay is remote.
- A regulator's claim for cleanup costs at a former plant site
  > A claim with a remote chance of loss needs no disclosure. Disclosure begins when a loss is at least reasonably possible.
- A possible expropriation of its assets in a foreign country
  > The threat of expropriation is a loss contingency like any other. When the chance of loss is remote, no disclosure is required.

Loss contingencies are accrued when probable and reasonably estimable, disclosed when reasonably possible, and generally neither accrued nor disclosed when remote. Guarantees are the exception: Bear discloses its guarantee of the dealer's loan, including the nature of the guarantee and the maximum amount it could have to pay, even though default is remote.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00172">

Bear Co., a public business entity, reports pretax income from continuing operations of \$2,000,000 for Year 2, and it paid income taxes of \$400,000 during the year. Its tabular rate reconciliation starts with tax at the 21% federal statutory rate and includes the following reconciling items:

| Reconciling item | Tax effect |
|---|---:|
| State and local income tax, net of federal effect | \$60,000 |
| Research tax credit | 50,000 |
| Nondeductible fines | 10,000 |

What effective tax rate should Bear report?

- 20.0%
  > This divides income taxes paid by pretax income: \$400,000 ÷ \$2,000,000. The effective rate uses income tax expense; taxes paid are a separate disclosure.
- 21.0%
  > This is the statutory rate, \$420,000 ÷ \$2,000,000, the starting point of the reconciliation. The reconciling items move Bear's rate away from it.
- 21.5%
  > This leaves out the nondeductible fines: (\$420,000 + \$60,000 - \$50,000) ÷ \$2,000,000. Because the fines are not deductible, they add \$10,000 to tax expense in the reconciliation.
- [o] 22.0%
  > Income tax expense of \$440,000 (\$420,000 + \$60,000 - \$50,000 + \$10,000) divided by pretax income of \$2,000,000.

Tax at the statutory rate is \$420,000 (\$2,000,000 × 21%). State and local taxes add \$60,000, the research credit reduces tax by \$50,000, and the nondeductible fines add \$10,000, so income tax expense is \$440,000 and the effective rate is 22.0% (\$440,000 ÷ \$2,000,000). The reconciliation shows each item in dollars and as a percentage of pretax income: 21.0%, 3.0%, (2.5%), and 0.5%.

```drawing
id: FIG-FAR-00726
# From the 21% rate to Bear's own rate
text: A running total: Tax at 21%, $420,000; state and local taxes, plus $60,000; research credit, minus $50,000; nondeductible fines, plus $10,000; income tax expense, $440,000. $440,000 ÷ $2,000,000 = 22.0%.
bridge h=360 min=300000 $
- (start) Tax at 21% | 420000
- State and // local taxes | +60000
- Research // credit | -50000
- Nondeductible // fines | +10000
- (total) Income tax // expense | 440000
small The columns start at $300,000. $440,000 ÷ $2,000,000 = 22.0%
[phone]
table | Amount
- Tax at 21% | $420,000
- State and local taxes | 60,000
- Research credit | (50,000)
- Nondeductible fines | 10,000
- (total) Income tax expense | $440,000
small $440,000 ÷ $2,000,000 = 22.0%
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00173">

Kodiak Corp. is preparing the risks and uncertainties disclosures for its December 31, Year 2, financial statements. Which of the following estimates must Kodiak disclose as a significant estimate?

- Warranty costs, where a material change in the estimate is remote
  > A significant estimate is disclosed only when a near-term change is at least reasonably possible. A remote change does not meet that test.
- Inventory obsolescence, where a near-term change is possible but immaterial
  > The effect of the change must also be material. A reasonably possible change that would be immaterial needs no disclosure.
- Asset retirement costs, where a material change is possible after five years
  > The near term is within one year from the date of the financial statements. A change expected only years later is not a near-term change.
- [o] Credit losses, where a material near-term change is reasonably possible
  > A material change within one year is reasonably possible, which meets both conditions for disclosing a significant estimate.

GAAP requires disclosure of an estimate when it is at least reasonably possible that the estimate will change in the near term, within one year of the date of the financial statements, and the effect of the change would be material. Kodiak discloses the nature of the uncertainty in its allowance for credit losses and that a change in the near term is reasonably possible. Each of the other estimates fails one of the conditions, though every set of statements still states that preparing them requires estimates and that actual results could differ.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00174">

On February 15, Year 2, an uninsured fire destroyed Panda Industries' only plant, carried at \$6,000,000. Panda cannot repay \$5,000,000 of bank loans due in December, Year 2, and has no approved plan for other financing. How should Panda report these matters in its December 31, Year 1, financial statements, to be issued on March 31, Year 2?

- Record the fire loss, and state that substantial doubt exists
  > The plant was undamaged at December 31, Year 1, so the fire is a nonrecognized subsequent event. Its loss is disclosed, not recorded, in the Year 1 statements.
- [o] Disclose the fire, and state that substantial doubt exists
  > The fire arose after year-end, so it is disclosed with an estimate of its effect. The going concern evaluation uses what is known at the issuance date, and with no approved plan, the notes must state that substantial doubt exists.
- Disclose the fire, with no going concern disclosure
  > The going concern evaluation is not limited to conditions at the balance sheet date. It covers conditions known or reasonably knowable when the statements are issued, including the fire.
- Record the fire loss, and adopt the liquidation basis
  > The liquidation basis applies only when liquidation is imminent, and the fire loss belongs in Year 2. Panda still reports on the going concern basis.

Panda's Year 1 statements are not adjusted for the fire, because the condition, a destroyed plant, did not exist at December 31, Year 1; Panda discloses the fire and an estimate of its \$6,000,000 effect. The going concern evaluation, however, considers conditions known when the statements are issued and obligations due within one year after that date. The fire leaves Panda unable to repay \$5,000,000 of loans due in December, Year 2, and with no approved plan to alleviate the doubt, the notes must state that there is substantial doubt about Panda's ability to continue as a going concern, along with the conditions, management's evaluation of them, and its plans.

```drawing
id: FIG-FAR-00728
# The fire is too late for the accounts, not for the doubt
text: A timeline. December 31: Year 1 ends. February 15: Fire. March 31: Issued. December: Loans due. March 31, Year 3. A period: Can Panda pay what falls due here?
timeline 0..15 pad=160
- 0 w=300 December 31 ;; Year 1 ends
- 1.5 ^ w=300 February 15 ;; Fire
- 3 w=300 March 31 ;; Issued
- 12 ^ w=300 December ;; Loans due
- 15 w=300 March 31, Year 3
- span green 3..15 Can Panda pay what falls due here?
```

</MultipleChoice>
