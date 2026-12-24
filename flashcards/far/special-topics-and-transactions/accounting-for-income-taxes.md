---
chapter: far-accounting-for-income-taxes
---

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

## dtl-or-dta-test
title: DTL or DTA
section: temporary-differences

Temporary difference: how to tell a DTL from a DTA

???

Ask what it will do **when it reverses**.

- **Increases** future taxable income (a future taxable amount): **DTL**.
- **Decreases** future taxable income (a future deductible amount): **DTA**.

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

## valuation-allowance-threshold
title: Valuation allowance threshold
section: valuation-allowance

Valuation allowance on a DTA: when needed?

???

When it is **more likely than not** (more than 50%) that some or all of the DTA will **not** be realized. The allowance covers that portion, so the DTA is reported at the amount more likely than not to be realized.

Recent cumulative losses are negative evidence that is hard to overcome.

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

## undistributed-earnings
title: Deferred tax on an equity investee
section: investee-undistributed-earnings

Polar's 30% equity method investee earns \$100,000, pays \$40,000 of dividends. Tax rate 25%, no dividends-received deduction.

Deferred tax?

???

**A \$4,500 DTL.** Polar's share of the undistributed earnings is (\$100,000 - \$40,000) × 30% = \$18,000, and \$18,000 × 25% = \$4,500. The full share is book income, but only dividends are taxable.

## indefinite-reversal
title: Indefinite reversal
section: investee-undistributed-earnings

Indefinite reversal exception: which earnings qualify?

???

Those of **foreign subsidiaries and foreign corporate joint ventures** that are essentially permanent in duration, when the company can show the earnings will be reinvested indefinitely. It does not apply to an ordinary equity-method investee.

## rate-reconciliation
title: Rate reconciliation
section: income-tax-disclosures-asu-2023-09

Tabular tax rate reconciliation: who must present it?

???

**Public business entities**, in both percentages and dollars. An item is shown separately when it is at least **5%** of the tax at the statutory rate (pretax income × the statutory rate).

Other entities describe their significant reconciling items in words.
