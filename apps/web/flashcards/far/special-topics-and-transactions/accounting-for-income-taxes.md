---
chapter: far-accounting-for-income-taxes
---

## book-to-tax-signs
title: Signs from book to taxable income
section: why-book-income-and-taxable-income-differ

Book to taxable income: muni interest, fines, extra tax depreciation, accrued warranty

???

- **Muni interest: subtract** (never taxed)
- **Fines: add** (never deductible)
- **Extra tax depreciation: subtract** (deducted now for tax)
- **Accrued warranty not yet paid: add** (deducted later)

## permanent-vs-temporary
title: Permanent vs. temporary
section: permanent-vs-temporary-differences

Permanent vs. temporary differences

???

- **Permanent** differences never reverse. They create **no deferred taxes**, but they change the effective tax rate.
- **Temporary** differences reverse in future periods. They **create deferred tax assets or liabilities**, and they shift tax between years without changing total tax expense.

## permanent-examples
title: Permanent difference examples
section: permanent-differences

Four common permanent differences

???

1. Municipal bond interest (never taxable)
2. Life insurance proceeds when the company is the beneficiary (never taxable)
3. Life insurance premiums when the company is the beneficiary (never deductible)
4. Fines and penalties (never deductible)

## effective-rate
title: Muni interest and the effective rate
section: permanent-differences

Pretax income \$500,000, including \$40,000 of municipal bond interest. Rate 25%, no other differences.

Tax expense and effective rate?

???

**\$115,000 and 23%.** Tax is (\$500,000 - \$40,000) × 25%, and \$115,000 ÷ \$500,000 = 23%.

Permanent differences are why the effective rate differs from the statutory rate.

## dtl-or-dta-test
title: DTL or DTA
section: temporary-differences

Temporary difference: how to tell a DTL from a DTA

???

Ask what it will do **when it reverses**.

- **Increases** future taxable income (a future taxable amount): **DTL**.
- **Decreases** future taxable income (a future deductible amount): **DTA**.

## basis-rule
title: Comparing book and tax bases
section: temporary-differences

Book basis above tax basis: asset vs. liability

???

- **Asset: DTL.** Example: equipment depreciated faster for tax.
- **Liability: DTA.** Example: an accrued warranty not yet deducted, with a tax basis of zero.

Book basis **below** tax basis reverses each one, as with inventory written down only in the books.

## dtl-sources
title: Accelerated depreciation and installment sales
section: temporary-differences

Accelerated depreciation, installment sales: DTA or DTL?

???

**A DTL.** Both make taxable income lower than book income now and higher later. Accelerated depreciation takes the larger tax deduction first, and an installment sale is book income now but taxed only when collected.

## dta-sources
title: Warranties, credit losses, and advance rent
section: temporary-differences

Accrued warranty, credit losses, advance rent: DTA or DTL?

???

**A DTA.** The warranty and credit loss expenses are booked now but deducted later, when the warranty is paid or the receivable is written off. Advance rent is taxed when received but is book income only when earned. Each one lowers future taxable income compared with book income.

## total-expense-components
title: Total tax expense components
section: computing-tax-expense

Income tax expense: two components

???

- **Current:** taxable income × this year's enacted rate
- **Deferred:** the change in the DTL less the change in the DTA

Plugging in pretax income × rate works only when there are no permanent differences.

## taxes-payable
title: Estimated tax payments
section: computing-tax-expense

Current tax expense \$70,000, estimated tax payments \$55,000.

Year-end balance sheet?

???

**Income taxes payable of \$15,000**, the current tax expense less the estimated payments. Had the payments been more than the current tax, the difference would be an income tax receivable.

## deferred-tax-expense
title: Deferred tax expense
section: computing-tax-expense

Deferred tax expense: formula

???

$$
\begin{aligned}
& \text{Deferred tax expense} \\
& \quad = \Delta \text{DTL} - \Delta \text{DTA}
\end{aligned}
$$

First measure the balances that should exist at year-end, each temporary difference times the enacted rate expected when it reverses, then compare them with the beginning balances. An increase in a DTL adds to tax expense, and an increase in a DTA reduces it.

## which-rate
title: Rate for deferred taxes
section: computing-tax-expense

Which tax rate measures a deferred tax balance?

???

The **enacted** rate expected to apply **when the difference reverses**. Not this year's rate, unless it still applies then, and never a rate that is only proposed.

Deferred tax balances are never discounted.

## intraperiod-items
title: Where the year's tax goes
section: intraperiod-tax-allocation

Intraperiod tax allocation: four places the year's tax goes

???

1. **Continuing operations** (the income tax expense line)
2. **Discontinued operations**
3. **Other comprehensive income**
4. Items taken directly to equity, such as a **prior period adjustment**

## intraperiod-allocation
title: Intraperiod allocation
section: intraperiod-tax-allocation

Pretax: continuing operations \$500,000, discontinued operations loss \$80,000. Tax rate 25%.

Income tax expense and discontinued operations lines?

???

- **Income tax expense: \$125,000** (\$500,000 × 25%), the tax on continuing operations alone.
- **Loss from discontinued operations: \$60,000**, net of a \$20,000 tax benefit.

Do not net the benefit into income tax expense and report \$105,000.

## oci-deferred-tax
title: Tax on an unrealized AFS gain
section: intraperiod-tax-allocation

AFS debt securities up \$60,000 in fair value, taxed only on sale. Tax rate 25%.

Entry, including the tax effect?

???

```journal
Dr. Fair value adjustment, AFS securities[a] 60,000
Cr. Deferred tax liability[l] 15,000
Cr. Unrealized holding gain, net of tax (OCI)[oci] 45,000
```

The tax follows the gain into **OCI**. None of it goes to income tax expense.

## dtl-from-basis
title: DTL from the two bases
section: deferred-tax-liability

Equipment: book basis \$80,000, tax basis \$60,000. DTL was \$3,000 a year ago. Rate 25%.

Ending DTL and deferred tax expense?

???

**DTL \$5,000; deferred tax expense \$2,000.**

(\$80,000 - \$60,000) × 25% = \$5,000 is the **ending balance**. The expense is only the change from \$3,000.

## installment-sale-dtl
title: Installment sale
section: deferred-tax-liability

\$60,000 profit on an installment sale, all in book income. One third is collected this year. Rate 25%.

Deferred tax?

???

**A \$10,000 DTL.** The return taxes only the \$20,000 of profit collected, so \$40,000 will be taxed later: \$40,000 × 25%.

## credit-loss-dta-entry
title: Deferred tax on a credit loss allowance
section: deferred-tax-asset

First-year credit loss expense \$40,000; no accounts written off. Rate 25%.

Deferred tax entry?

???

```journal
Dr. Deferred tax asset[a] 10,000
Cr. Income tax expense[x] 10,000
```

Tax allows the deduction only when accounts are **written off**, so the \$40,000 is a future deductible amount.

## warranty-dta
title: Deferred tax on a warranty
section: deferred-tax-asset

First year: warranty expense \$30,000, claims paid \$10,000. Rate 25%.

Deferred tax balance?

???

**A \$5,000 DTA.** The liability left, \$30,000 - \$10,000 = \$20,000, will be deducted when paid: \$20,000 × 25%.

## advance-rent-dta
title: Deferred tax on advance rent
section: deferred-tax-asset

Landlord collects \$60,000 in December for next year's rent. Rate 25%.

Deferred tax at year-end?

???

**A \$15,000 DTA.** The cash is taxed when received but earned for books next year, when book income will exceed taxable income by \$60,000.

## inventory-basis
title: Inventory costs for tax
section: inventory-basis-differences

Book inventory \$300,000, less \$20,000 obsolescence reserve. For tax: no reserve, \$10,000 more cost capitalized. Rate 25%.

Deferred tax balance?

???

**A \$7,500 DTA.** The tax basis is \$310,000 and the book basis \$280,000. The \$30,000 excess will be deducted for tax when the goods are sold: \$30,000 × 25% = \$7,500.

## taxable-income
title: Taxable income
section: comprehensive-example

Pretax book income \$400,000, with \$30,000 muni interest and \$20,000 unpaid warranty accrual. Tax depreciation \$50,000 over book. Rate 25%.

Current tax?

???

**\$85,000.**

1. Taxable income: \$400,000 - \$30,000 + \$20,000 - \$50,000 = \$340,000.
2. Current tax: \$340,000 × 25% = \$85,000.

## provision-entry
title: Provision entry
section: comprehensive-example

Current tax \$60,000, no estimated payments. DTL up \$9,000, DTA up \$4,000.

Income tax entry?

???

```journal
Dr. Income tax expense[x] 65,000
Dr. Deferred tax asset[a] 4,000
Cr. Income tax payable[l] 60,000
Cr. Deferred tax liability[l] 9,000
```

Total expense is current plus deferred: \$60,000 + (\$9,000 - \$4,000).

## total-expense-shortcut
title: Total tax expense shortcut
section: comprehensive-example

Pretax income \$300,000, fines \$10,000, extra tax depreciation \$50,000. Rate 25% for all years.

Total income tax expense?

???

**\$77,500**: (\$300,000 + \$10,000) × 25%.

Temporary differences only move tax between current and deferred, so skip them: current is \$65,000 and deferred \$12,500. The shortcut fails if the enacted rate changes.

## valuation-allowance-threshold
title: Valuation allowance threshold
section: valuation-allowance

Valuation allowance on a DTA: when needed?

???

When it is **more likely than not** (more than 50%) that some or all of the DTA will **not** be realized. The allowance covers that portion, so the DTA is reported at the amount more likely than not to be realized.

Recent cumulative losses are negative evidence that is hard to overcome.

## valuation-allowance-evidence
title: Negative evidence
section: valuation-allowance

Valuation allowance: four kinds of negative evidence

???

1. **Cumulative losses** in recent years, the hardest to overcome
2. Losses **expected** in the near future
3. A history of **carryforwards expiring** unused
4. Uncertainties that could hurt future profits

## valuation-allowance-entry
title: Valuation allowance entry
section: valuation-allowance

\$80,000 DTA, no allowance yet. Only \$50,000 is more likely than not to be realized.

Entry?

???

```journal
Dr. Income tax expense[x] 30,000
Cr. Valuation allowance[ca] 30,000
```

The allowance is reassessed every period. If the evidence later improves, it is reduced, which lowers income tax expense.

## valuation-allowance-reduction
title: Reducing the allowance
section: valuation-allowance

Valuation allowance \$30,000. Better evidence now supports an allowance of only \$10,000.

Entry?

???

```journal
Dr. Valuation allowance[ca] 20,000
Cr. Income tax expense[x] 20,000
```

A change in the allowance goes through **current-year income tax expense**. Prior years are not restated.

## taxable-income-sources
title: Four sources of taxable income
section: valuation-allowance

Realizing a DTA: four sources of taxable income

???

1. Reversals of existing taxable temporary differences (existing DTLs)
2. Future taxable income from operations, excluding reversing differences
3. Taxable income in prior carryback years, if carryback is permitted
4. Tax-planning strategies

## rate-change
title: Rate change
section: enacted-tax-rate-changes

\$150,000 taxable temporary difference. New law cuts the rate for all future years from 25% to 20%.

Entry at enactment?

???

```journal
Dr. Deferred tax liability[l] 7,500
Cr. Income tax expense[x] 7,500
```

The DTL falls by \$150,000 × 5%. The entire effect goes to income tax expense from continuing operations in the **period of enactment**. A rate that is only proposed is never used.

## scheduled-reversals
title: Scheduled reversals
section: reversals-at-different-enacted-rates

\$60,000 taxable temporary difference reverses \$20,000 in Year 2 (enacted rate 20%), \$40,000 in Year 3 (25%).

DTL at end of Year 1?

???

**\$14,000:** (\$20,000 × 20%) + (\$40,000 × 25%) = \$4,000 + \$10,000.

Each reversal is measured at the rate enacted for its own year. The Year 1 rate matters only for current tax.

## nol-rules
title: NOL rules
section: net-operating-losses

NOL rules: carryback, carryforward, and annual limit

???

- **Back:** not at all, apart from narrow exceptions such as farming losses.
- **Forward:** indefinitely.
- **Limit:** the deduction in any year is at most **80% of taxable income** before the deduction.

## nol-loss-year-entry
title: Entry in the year of an NOL
section: net-operating-losses

\$100,000 loss for both books and tax, 25% rate, expected to be fully used.

Deferred tax entry, and net loss reported?

???

```journal
Dr. Deferred tax asset[a] 25,000
Cr. Income tax benefit[cx] 25,000
```

The benefit is recognized **now**, not when the loss is used, so the net loss is \$75,000.

## nol-computation
title: NOL computation
section: net-operating-losses

\$90,000 NOL carryforward. Taxable income before the NOL deduction \$100,000, tax rate 25%.

Taxable income and remaining DTA?

???

- **Taxable income: \$20,000.** The deduction is limited to \$100,000 × 80% = \$80,000.
- **Remaining DTA: \$2,500.** The unused \$10,000 of NOL carries forward, at 25%.

## credit-vs-nol-carryforward
title: Credit vs. NOL carryforward
section: tax-credit-carryforwards

DTA at a 25% tax rate: \$16,000 NOL carryforward vs. \$16,000 tax credit carryforward

???

- **NOL: \$4,000.** It reduces future taxable income, so multiply by the rate.
- **Credit: \$16,000.** It reduces the tax itself, dollar for dollar, so no rate is applied.

Both are subject to a valuation allowance.

## uncertain-position-steps
title: Uncertain tax position steps
section: uncertain-tax-positions

Uncertain tax position: two steps

???

1. **Recognition:** on its technical merits, the position is more likely than not (more than 50%) to be sustained on examination.
2. **Measurement:** recognize the largest benefit with a cumulative probability of more than 50% of being realized on settlement.

## position-that-fails-recognition
title: Position that fails the first step
section: uncertain-tax-positions

\$21,000 tax benefit **not** more likely than not to be sustained on examination.

Amount recognized, and liability?

???

**None is recognized**, and the full **\$21,000** is a liability for unrecognized tax benefits.

The test assumes that the tax authority will examine the position with all the relevant information.

## uncertain-position-measurement
title: Measuring an uncertain tax position
section: uncertain-tax-positions

\$50,000 tax benefit that passes the recognition step: amount recognized?

| Benefit realized | Probability |
|--:|--:|
| \$50,000 | 25% |
| \$40,000 | 20% |
| \$30,000 | 35% |
| \$10,000 | 20% |

???

**\$30,000.** Adding from the largest benefit down gives 25%, 45%, then 80%, so \$30,000 is the first to pass 50%.

The other \$20,000 is a liability.

## uncertain-position-entry
title: Entry for an uncertain position
section: uncertain-tax-positions

\$21,000 tax benefit claimed and passes recognition; the largest amount over 50% likely is \$15,000.

Entry?

???

```journal
Dr. Income tax expense[x] 6,000
Cr. Liability for unrecognized tax benefits[l] 6,000
```

The return already took the full \$21,000, so the \$6,000 not recognized is added to tax expense.

## uncertain-position-interest
title: Interest and penalties on tax positions
section: uncertain-tax-positions

Interest and penalties on unrecognized tax benefits: where?

???

They are **accrued**, and the company **elects** a policy: either **income tax expense**, or interest and other expense. It applies the choice consistently.

## uncertain-position-later
title: Later changes to an uncertain position
section: later-changes-in-uncertain-tax-positions

Unrecognized tax benefit: three events that allow it later

???

1. New information makes it meet the threshold.
2. It is effectively settled through examination, negotiation, or litigation.
3. The statute of limitations expires.

The benefit goes through income tax expense in the period the event occurs. Earlier statements are not restated.

## deferred-tax-classification
title: Deferred tax classification
section: balance-sheet-presentation

DTAs and DTLs: classification and netting

???

All are **noncurrent**. Within each tax-paying component and tax jurisdiction, DTAs and DTLs are netted into a single noncurrent amount. Balances of different components or jurisdictions are not netted together.

## netting-deferred-taxes
title: Netting deferred taxes
section: balance-sheet-presentation

One jurisdiction: DTL \$50,000, DTA \$30,000, valuation allowance \$10,000.

Balance sheet?

???

**One \$30,000 noncurrent DTL**: \$50,000 - (\$30,000 - \$10,000).

It is noncurrent even if the differences reverse next year. Income taxes payable stays separate, as a current liability.

## undistributed-earnings
title: Deferred tax on an equity investee
section: investee-undistributed-earnings

Polar's 30% equity method investee earns \$100,000, pays \$40,000 of dividends. Tax rate 25%, no dividends-received deduction.

Deferred tax?

???

**A \$4,500 DTL.** Polar's share of the undistributed earnings is (\$100,000 - \$40,000) × 30% = \$18,000, and \$18,000 × 25% = \$4,500. The full share is book income, but only dividends are taxable.

## rate-reconciliation
title: Rate reconciliation
section: income-tax-disclosures-asu-2023-09

Tabular tax rate reconciliation: who must present it?

???

**Public business entities**, in both percentages and dollars. An item is shown separately when it is at least **5%** of the tax at the statutory rate (pretax income × the statutory rate).

Other entities describe their significant reconciling items in words.
