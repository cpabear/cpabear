---
chapter: far-accounting-for-income-taxes
---

## permanent-vs-temporary
title: Permanent vs. temporary
section: permanent-vs-temporary-differences

How do permanent and temporary differences each affect deferred taxes and the effective tax rate?

???

- **Permanent** differences never reverse. They create **no deferred taxes**, but they change the effective tax rate.
- **Temporary** differences reverse in future periods. They **create deferred tax assets or liabilities**, and they shift tax between years without changing total tax expense.

## permanent-examples
title: Permanent difference examples
section: permanent-differences

What four common items are permanent differences between book and taxable income?

???

1. Municipal bond interest (never taxable)
2. Life insurance proceeds when the company is the beneficiary (never taxable)
3. Life insurance premiums when the company is the beneficiary (never deductible)
4. Fines and penalties (never deductible)

## dtl-or-dta-test
title: DTL or DTA
section: temporary-differences

How do you tell whether a temporary difference creates a deferred tax liability or a deferred tax asset?

???

Ask what it will do **when it reverses**.

- **Increases** future taxable income (a future taxable amount): **DTL**.
- **Decreases** future taxable income (a future deductible amount): **DTA**.

## dtl-sources
title: Accelerated depreciation and installment sales
section: temporary-differences

Do accelerated tax depreciation and installment sales create a DTA or a DTL, and why?

???

**A DTL.** Both make taxable income lower than book income now and higher later. Accelerated depreciation takes the larger tax deduction first, and an installment sale is book income now but taxed only when collected.

## dta-sources
title: Warranties, credit losses, and advance rent
section: temporary-differences

Do a warranty accrual, an allowance for credit losses, and rent collected in advance create a DTA or a DTL, and why?

???

**A DTA.** The warranty and credit loss expenses are booked now but deducted later, when the warranty is paid or the receivable is written off. Advance rent is taxed when received but is book income only when earned. Each one lowers future taxable income compared with book income.

## taxes-payable
title: Estimated tax payments
section: computing-tax-expense

A company's current tax expense is \$70,000, and it made \$55,000 of estimated tax payments during the year. What does its year-end balance sheet report?

???

**Income taxes payable of \$15,000**, the current tax expense less the estimated payments. Had the payments been more than the current tax, the difference would be an income tax receivable.

## deferred-tax-expense
title: Deferred tax expense
section: computing-tax-expense

Under the balance sheet approach, how is deferred tax expense for the year computed?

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

Pretax income from continuing operations is \$500,000, and discontinued operations have a pretax loss of \$80,000. The tax rate is 25%, with no differences. What do the income tax expense line and the discontinued operations line report?

???

- **Income tax expense: \$125,000** (\$500,000 × 25%), the tax on continuing operations alone.
- **Loss from discontinued operations: \$60,000**, net of a \$20,000 tax benefit.

Do not net the benefit into income tax expense and report \$105,000.

## oci-deferred-tax
title: Tax on an unrealized AFS gain
section: intraperiod-tax-allocation

Available-for-sale debt securities rise \$60,000 in fair value, a gain taxed only on sale. The tax rate is 25%. Record the increase and its tax effect.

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

Grizzly Inc.'s inventory costs \$300,000 in its books, less a \$20,000 obsolescence reserve. For tax, the reserve is not deductible, and another \$10,000 of costs was capitalized. The tax rate is 25%. What deferred tax balance results?

???

**A \$7,500 DTA.** The tax basis is \$310,000 and the book basis \$280,000. The \$30,000 excess will be deducted for tax when the goods are sold: \$30,000 × 25% = \$7,500.

## taxable-income
title: Taxable income
section: comprehensive-example

Pretax book income is \$400,000. It includes \$30,000 of municipal bond interest and a \$20,000 warranty accrual not yet paid. Tax depreciation exceeds book depreciation by \$50,000. What is current tax expense at a 25% rate?

???

**\$85,000.**

1. Taxable income: \$400,000 - \$30,000 + \$20,000 - \$50,000 = \$340,000.
2. Current tax: \$340,000 × 25% = \$85,000.

## provision-entry
title: Provision entry
section: comprehensive-example

Current tax is \$60,000 with no estimated payments made. During the year the DTL rises by \$9,000 and the DTA by \$4,000. Record income taxes.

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

When does a deferred tax asset need a valuation allowance, and for how much?

???

When it is **more likely than not** (more than 50%) that some or all of the DTA will **not** be realized. The allowance covers that portion, so the DTA is reported at the amount more likely than not to be realized.

Recent cumulative losses are negative evidence that is hard to overcome.

## valuation-allowance-entry
title: Valuation allowance entry
section: valuation-allowance

Kodiak has an \$80,000 DTA, with no allowance yet, and decides that only \$50,000 is more likely than not to be realized. Record the adjustment.

???

```journal
Dr. Income tax expense[x] 30,000
Cr. Valuation allowance[ca] 30,000
```

The allowance is reassessed every period. If the evidence later improves, it is reduced, which lowers income tax expense.

## taxable-income-sources
title: Four sources of taxable income
section: valuation-allowance

What four sources of taxable income can support realizing a deferred tax asset?

???

1. Reversals of existing taxable temporary differences (existing DTLs)
2. Future taxable income from operations, excluding reversing differences
3. Taxable income in prior carryback years, if carryback is permitted
4. Tax-planning strategies

## rate-change
title: Rate change
section: enacted-tax-rate-changes

A company has a \$150,000 taxable temporary difference when a law is enacted that cuts the tax rate for all future years from 25% to 20%. Record the effect.

???

```journal
Dr. Deferred tax liability[l] 7,500
Cr. Income tax expense[x] 7,500
```

The DTL falls by \$150,000 × 5%. The entire effect goes to income tax expense from continuing operations in the **period of enactment**. A rate that is only proposed is never used.

## scheduled-reversals
title: Scheduled reversals
section: reversals-at-different-enacted-rates

At the end of Year 1, a \$60,000 taxable temporary difference will reverse \$20,000 in Year 2 and \$40,000 in Year 3. Enacted rates are 20% for Year 2 and 25% for Year 3. What is the DTL?

???

**\$14,000:** (\$20,000 × 20%) + (\$40,000 × 25%) = \$4,000 + \$10,000.

Each reversal is measured at the rate enacted for its own year. The Year 1 rate matters only for current tax.

## nol-rules
title: NOL rules
section: net-operating-losses

Under current federal law, how far back and forward can a new net operating loss be carried, and how much income can it offset in a year?

???

- **Back:** not at all, apart from narrow exceptions such as farming losses.
- **Forward:** indefinitely.
- **Limit:** the deduction in any year is at most **80% of taxable income** before the deduction.

## nol-computation
title: NOL computation
section: net-operating-losses

Sloth Security has a \$90,000 NOL carryforward from last year. This year's taxable income before the NOL deduction is \$100,000, and the tax rate is 25%. What are taxable income and the DTA that remains?

???

- **Taxable income: \$20,000.** The deduction is limited to \$100,000 × 80% = \$80,000.
- **Remaining DTA: \$2,500.** The unused \$10,000 of NOL carries forward, at 25%.

## credit-vs-nol-carryforward
title: Credit vs. NOL carryforward
section: tax-credit-carryforwards

At a 25% tax rate, what deferred tax asset does a \$16,000 NOL carryforward create, and what does a \$16,000 tax credit carryforward create?

???

- **NOL: \$4,000.** It reduces future taxable income, so multiply by the rate.
- **Credit: \$16,000.** It reduces the tax itself, dollar for dollar, so no rate is applied.

Both are subject to a valuation allowance.

## uncertain-position-steps
title: Uncertain tax position steps
section: uncertain-tax-positions

What two steps decide how much benefit of an uncertain tax position is recognized?

???

1. **Recognition:** on its technical merits, the position is more likely than not (more than 50%) to be sustained on examination.
2. **Measurement:** recognize the largest benefit with a cumulative probability of more than 50% of being realized on settlement.

## position-that-fails-recognition
title: Position that fails the first step
section: uncertain-tax-positions

A \$21,000 tax benefit claimed on the return is **not** more likely than not to be sustained on examination. How much of it is recognized, and how much is a liability?

???

**None is recognized**, and the full **\$21,000** is a liability for unrecognized tax benefits.

The test assumes that the tax authority will examine the position with all the relevant information.

## uncertain-position-measurement
title: Measuring an uncertain tax position
section: uncertain-tax-positions

These are the possible outcomes of a \$50,000 tax benefit that passes the recognition step. How much is recognized?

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

A tax position failed the more-likely-than-not test. What three events allow its benefit to be recognized later?

???

1. New information makes it meet the threshold.
2. It is effectively settled through examination, negotiation, or litigation.
3. The statute of limitations expires.

The benefit goes through income tax expense in the period the event occurs. Earlier statements are not restated.

## deferred-tax-classification
title: Deferred tax classification
section: balance-sheet-presentation

How are deferred tax assets and liabilities classified and netted on the balance sheet?

???

All are **noncurrent**. Within each tax-paying component and tax jurisdiction, DTAs and DTLs are netted into a single noncurrent amount. Balances of different components or jurisdictions are not netted together.

## undistributed-earnings
title: Deferred tax on an equity investee
section: investee-undistributed-earnings

Polar Co. uses the equity method for its 30% stake in an investee that earned \$100,000 and paid \$40,000 of dividends. The tax rate is 25%. Ignoring any dividends-received deduction, what deferred tax does the year create?

???

**A \$4,500 DTL.** Polar's share of the undistributed earnings is (\$100,000 - \$40,000) × 30% = \$18,000, and \$18,000 × 25% = \$4,500. The full share is book income, but only dividends are taxable.

## indefinite-reversal
title: Indefinite reversal
section: investee-undistributed-earnings

Which undistributed earnings can qualify for the indefinite reversal exception, so that no DTL is recorded?

???

Those of **foreign subsidiaries and foreign corporate joint ventures** that are essentially permanent in duration, when the company can show the earnings will be reinvested indefinitely. It does not apply to an ordinary equity-method investee.

## rate-reconciliation
title: Rate reconciliation
section: income-tax-disclosures-asu-2023-09

Who must present a tabular tax rate reconciliation, and which reconciling items must it show separately?

???

**Public business entities**, in both percentages and dollars. An item is shown separately when it is at least **5%** of the tax at the statutory rate (pretax income × the statutory rate).

Other entities describe their significant reconciling items in words.
