---
uid: reg-tax-computation-and-credits
description: "Regular tax, the AMT, and individual tax credits, both refundable and nonrefundable. Free REG chapter with practice questions."
---

# Tax Computation and Credits

<Picture name="wallet" />

Once taxable income is known, two steps remain: compute the tax, then subtract credits. The tax comes from the rate schedule, with lower rates for long-term capital gains and qualified dividends, and with the alternative minimum tax as a backstop. Credits then reduce the tax dollar for dollar, and some of them can produce a refund even when no tax is owed.

This chapter covers the rate structure, the AMT, and the individual credits the exam tests most. It reflects the One Big Beautiful Bill Act (OBBBA, signed July 4, 2025), whose provisions with effective dates through 2026 have been eligible for REG testing since July 1, 2026. Two related topics live elsewhere: the QBI deduction is in [Adjustments and Deductions](./adjustments-and-deductions.md), and the other taxes on Form 1040 (self-employment tax, the additional Medicare tax, the net investment income tax, the kiddie tax) and the estimated tax safe harbors are in [Other Individual Taxes](./other-individual-taxes.md).

---

## Regular Tax {/* #regular-tax */}

### Ordinary Income Rates {/* #ordinary-income-rates */}

<Picture name="layer-cake" />

Ordinary income is taxed under a progressive schedule of seven rates: **10%, 12%, 22%, 24%, 32%, 35%, and 37%**. OBBBA made these rates permanent. The bracket thresholds differ by filing status and are indexed every year, so an exam question supplies the schedule; what you need is the mechanics.

Each rate applies only to the income that falls within its bracket. The **marginal rate** is the rate on the next dollar of income. The **average (effective) rate** is total tax divided by taxable income.

> **Example:** For 2026, a single taxpayer's 10% bracket runs to \$12,400 and the 12% bracket to \$50,400. A single taxpayer with \$45,000 of taxable income owes:
>
> - 10% × \$12,400 = \$1,240
> - 12% × (\$45,000 - \$12,400) = 12% × \$32,600 = \$3,912
> - Total tax: **\$5,152**
>
> The marginal rate is 12%, and the average rate is \$5,152 ÷ \$45,000 = 11.4%.

Now suppose that the same taxpayer gets a \$10,000 raise, which brings taxable income to \$55,000 and into the 22% bracket. The tax on the first \$45,000 does not change. The first \$5,400 of the raise fills the rest of the 12% bracket, and only the last \$4,600 is taxed at 22%. The raise adds \$648 + \$1,012 = \$1,660 of income tax, not the \$2,200 that 22% of the whole raise would be.

```drawing
id: FIG-REG-00173
# Only the top of the raise is taxed at 22%
text: A column of $55,000 of taxable income in four layers. Before the raise, there are $12,400 at 10% and $32,600 at 12%. The raise adds $5,400 at 12%, up to $50,400, and $4,600 at 22% above that line.
slide: reg/10.1/layers/3
svg h=560
<g><column x="620" y="438" width="300" height="118" class="gray" /><text x="955" y="509">$12,400 at 10%</text></g>
<g><column x="620" y="124" width="300" height="310" class="gray" /><text x="955" y="291">$32,600 at 12%</text></g>
<g><column x="620" y="69" width="300" height="51" class="green" /><text x="955" y="107">$5,400 at 12%</text></g>
<g><column x="620" y="16" width="300" height="44" class="green" /><text x="955" y="44">$4,600 at 22%</text></g>
<g><path d="M596 64.5H1290" fill="none" stroke="var(--text)" stroke-width="3" stroke-dasharray="12 9" /><text x="1310" y="77">$50,400</text></g>
<g><text x="575" y="80" text-anchor="end" font-weight="500">The raise</text></g>
<g><text x="575" y="352" text-anchor="end" font-weight="500">Before it</text></g>
[phone]
svg h=560
<g><column x="190" y="438" width="200" height="118" class="gray" /><text x="404" y="509">$12,400 at 10%</text></g>
<g><column x="190" y="124" width="200" height="310" class="gray" /><text x="404" y="291">$32,600 at 12%</text></g>
<g><column x="190" y="69" width="200" height="51" class="green" /><text x="404" y="107">$5,400 at 12%</text></g>
<g><column x="190" y="16" width="200" height="44" class="green" /><text x="404" y="44">$4,600 at 22%</text></g>
<g><path d="M175 64.5H652" fill="none" stroke="var(--text)" stroke-width="3" stroke-dasharray="12 9" /><text x="820" y="77" text-anchor="end">$50,400</text></g>
<g><text x="165" y="80" text-anchor="end" font-weight="500">The raise</text></g>
<g><text x="165" y="352" text-anchor="end" font-weight="500">Before it</text></g>
```

<Picture name="old-desk" />

Brackets were stacked this way on the [first Form 1040](https://www.irs.gov/pub/irs-prior/f1040--1913.pdf), for 1913. It had a normal tax of 1% on income above an exemption (\$3,000 a year for a single person) and an additional tax on top of it, from 1% on income between \$20,000 and \$50,000 to 6% on what was over \$500,000. And today, most returns never reach the upper layers: on [returns for 2023](https://www.irs.gov/pub/irs-soi/23in34tr.xls), the highest rate was 12% or less for about two-thirds of them, and fewer than 1 in 100 reached 37%.

<MultipleChoice id="MCQ-REG-00551">

In 2026, Nate, who files single, has AGI of \$96,100 and takes the \$16,100 standard deduction, so his taxable income is \$80,000, all of it ordinary income. For 2026, a single filer's 10% bracket runs to \$12,400 of taxable income, the 12% bracket to \$50,400, and the 22% bracket to \$105,700. What is Nate's regular income tax for 2026?

- [o] \$12,312
  > Each rate applies only to the income within its bracket: \$1,240 + \$4,560 + \$6,512.
- \$12,560
  > This taxes the first \$12,400 at 12% instead of 10%. The 12% rate applies only to taxable income from \$12,400 to \$50,400.
- \$15,854
  > This computes the tax on AGI of \$96,100 instead of on taxable income. The rate schedule applies to taxable income, after the standard deduction.
- \$17,600
  > This applies the 22% marginal rate to all \$80,000. The marginal rate applies only to the income in the top bracket reached.

The tax is built up bracket by bracket: 10% × \$12,400 = \$1,240; 12% × (\$50,400 - \$12,400) = \$4,560; and 22% × (\$80,000 - \$50,400) = \$6,512, for a total of \$12,312. Nate's marginal rate is 22%, the rate on his next dollar of income, but his average rate is only \$12,312 ÷ \$80,000 = 15.4%.

</MultipleChoice>

### Net Capital Gain and Qualified Dividends {/* #net-capital-gain-and-qualified-dividends */}

**Net capital gain** (net long-term capital gain minus any net short-term capital loss) and **qualified dividends** are taxed at lower rates. They are stacked on top of ordinary income, so ordinary income fills the lower brackets first.

| Type of Income | Rate |
|---|---|
| Most long-term capital gain and qualified dividends | 0%, 15%, or 20%, depending on taxable income |
| Unrecaptured §1250 gain (depreciation on real estate) | Maximum 25% |
| Collectibles gain (art, coins, and NFTs that are collectibles) | Maximum 28% |
| Short-term capital gain | Ordinary rates |

The 0%, 15%, and 20% rates are statutory, but the breakpoints are indexed. For 2026, the 0% rate applies up to taxable income of \$49,450 (single) or \$98,900 (MFJ), and the 20% rate applies above \$545,500 (single) or \$613,700 (MFJ). For 2027, the 0% rate applies up to \$51,050 or \$102,100, and the 20% rate above \$563,200 or \$633,600.

> **Example:** In 2026, Rosa, who files single, has \$40,000 of ordinary taxable income and \$20,000 of qualified dividends, for taxable income of \$60,000. The ordinary income is taxed first: \$1,240 + 12% × (\$40,000 - \$12,400) = \$4,552. The dividends sit on top. The first \$9,450 of them fills the rest of the 0% range (up to \$49,450) and is taxed at 0%; the remaining \$10,550 is taxed at 15%, or \$1,582.50. Total tax is **\$6,134.50**.

More ordinary income can raise the tax on the dividends, too, because it pushes them up the stack. Suppose Rosa earns another \$5,000 of wages, so that her ordinary taxable income is \$45,000 and her taxable income \$65,000. The line at \$49,450 does not move, so now only \$4,450 of her dividends is under it, and \$5,000 of them goes from 0% to 15%. The wages cost her 12% × \$5,000 = \$600 in their own bracket, and another 15% × \$5,000 = \$750 on the dividends, or \$1,350 in all. Her next dollar of wages costs 27 cents, although she is in the 12% bracket.

```drawing
id: FIG-REG-00174
# The end of the 0% range runs through Rosa's dividends
text: A column of $60,000 of taxable income. Rosa's $40,000 of ordinary income is at the bottom, taxed at 10% and then 12%. Her $20,000 of dividends is on top of it. The first $9,450, up to the line at $49,450, is taxed at 0%, and the $10,550 above the line at 15%.
slide: reg/10.1/top/3
svg h=560
<g><column x="620" y="205" width="300" height="350" class="gray" /><text x="955" y="391">10%, then 12%</text></g>
<g><column x="620" y="118" width="300" height="83" class="green" /><text x="955" y="172">$9,450 at 0%</text></g>
<g><column x="620" y="16" width="300" height="92" class="green" /><text x="955" y="74">$10,550 at 15%</text></g>
<g><path d="M596 113H1290" fill="none" stroke="var(--text)" stroke-width="3" stroke-dasharray="12 9" /><text x="1310" y="126">$49,450</text></g>
<g><text x="575" y="102" text-anchor="end" font-weight="500">Dividends</text><text class="ax" x="575" y="148" text-anchor="end">$20,000</text></g>
<g><text x="575" y="371" text-anchor="end" font-weight="500">Ordinary income</text><text class="ax" x="575" y="417" text-anchor="end">$40,000</text></g>
[phone]
svg h=560
<g><column x="190" y="205" width="220" height="350" class="gray" /><text x="432" y="391">10%, then 12%</text></g>
<g><column x="190" y="118" width="220" height="83" class="green" /><text x="432" y="172">$9,450 at 0%</text></g>
<g><column x="190" y="16" width="220" height="92" class="green" /><text x="432" y="74">$10,550 at 15%</text></g>
<g><path d="M182 113H652" fill="none" stroke="var(--text)" stroke-width="3" stroke-dasharray="12 9" /><text x="820" y="126" text-anchor="end">$49,450</text></g>
<g><text x="172" y="102" text-anchor="end" font-weight="500">Dividends</text><text class="ax" x="172" y="148" text-anchor="end">$20,000</text></g>
<g><text x="172" y="371" text-anchor="end" font-weight="500">Ordinary</text><text class="ax" x="172" y="417" text-anchor="end">$40,000</text></g>
```

<MultipleChoice id="MCQ-REG-00552">

Hal, who files single, has 2027 taxable income of \$59,050, including \$15,000 of long-term capital gain, his only capital gain or loss. The rest is ordinary income. For 2027, the 0% rate on net capital gain applies up to taxable income of \$51,050 for a single filer, and the 15% rate applies above that up to \$563,200. What is the tax on Hal's long-term capital gain?

- \$0
  > This stacks the gain at the bottom of taxable income. Ordinary income fills the lower brackets first, and the gain sits on top, so only part of it falls in the 0% range.
- \$1,050
  > This reverses the two layers, taxing the \$7,000 that falls in the 0% range at 15%. The first \$7,000 of gain is taxed at 0% and the remaining \$8,000 at 15%.
- [o] \$1,200
  > Ordinary income of \$44,050 leaves \$7,000 of room in the 0% range, so \$7,000 of the gain is taxed at 0% and \$8,000 at 15%, or \$1,200.
- \$2,250
  > This taxes all \$15,000 of gain at 15%. Part of the gain falls below the \$51,050 breakpoint and is taxed at 0%.

Net capital gain is stacked on top of ordinary income. Hal's ordinary income is \$59,050 - \$15,000 = \$44,050, which leaves \$51,050 - \$44,050 = \$7,000 of the 0% range for the gain. That \$7,000 is taxed at 0%, and the remaining \$8,000 at 15%: \$8,000 × 15% = \$1,200. The ordinary income is taxed separately under the regular rate schedule.

</MultipleChoice>

---

## Alternative Minimum Tax (AMT) {/* #alternative-minimum-tax-amt */}

<Picture name="two-forms" />

The **alternative minimum tax** is a parallel tax system that keeps taxpayers with large preferences and deductions from paying too little. The taxpayer computes the regular tax and a **tentative minimum tax (TMT)**, and pays the AMT only if the TMT is higher:

1. Start with regular taxable income.
2. Add **AMT adjustments and preferences** to get alternative minimum taxable income (AMTI).
3. Subtract the **AMT exemption**, which phases out at higher AMTI.
4. Apply the AMT rates (26%, then 28% above an indexed breakpoint of \$244,500 for 2026, or \$252,500 for 2027) to get the TMT. Net capital gain and qualified dividends keep their lower rates.
5. **AMT = TMT - regular tax**, if positive.

OBBBA made the larger exemptions permanent (indexed; \$90,100 single and \$140,200 MFJ for 2026, and \$93,000 and \$144,700 for 2027). Starting in 2026, it also reset the point where the exemption begins to phase out to \$500,000 (single) and \$1,000,000 (MFJ), indexed after 2026 (\$515,950 and \$1,031,900 for 2027), and doubled the phase-out rate: the exemption now shrinks by **50 cents** for each dollar of AMTI above that point, instead of 25 cents.

| Common Adjustment or Preference | AMT Treatment |
|---|---|
| Itemized deduction for state and local taxes | Not allowed (added back) |
| Standard deduction | Not allowed (added back) |
| Interest on private activity bonds | Added back |
| Exercise of an incentive stock option | The bargain element (FMV minus exercise price) is added at exercise |
| 200% declining balance MACRS on personal property | Recomputed using 150% declining balance (no adjustment for bonus depreciation or straight-line property) |

<Picture name="shares" />

Not everything changes. Home mortgage interest on debt used to buy, build, or improve the home and charitable contributions are deductible for the AMT as well, and interest on a state's or city's general obligation bonds stays tax-exempt; only private activity bond interest is a preference. The incentive stock option adjustment applies only if the taxpayer still holds the shares at the end of the year of exercise.

> **Example:** Taylor, who files single, has 2026 AMTI of \$600,000. The exemption is \$90,100 - 50% × (\$600,000 - \$500,000) = \$40,100, leaving \$559,900 subject to AMT. The TMT is 26% × \$244,500 + 28% × (\$559,900 - \$244,500) = \$63,570 + \$88,312 = \$151,882. If Taylor's regular tax is \$145,000, the AMT is **\$6,882**.

```drawing
id: FIG-REG-00175
# The AMT is only the part above the regular tax
text: Two bars, each with its own scale. Of Taylor's AMTI of $600,000, $244,500 is taxed at 26%, $315,400 is taxed at 28%, and $40,100 is exempt. That gives a tentative minimum tax of $151,882, of which $145,000 is owed anyway as regular tax, and the last $6,882 is the AMT.
stack max=600000 AMTI: $600,000
- gray 244500 $244,500 ;; Taxed at 26%
- dark 315400 $315,400 ;; Taxed at 28%
- (hatch) 40100 $40,100 ;; Exempt
stack max=151882 TMT, on a larger scale: $151,882
- gray 145000 $145,000 ;; Regular tax
- green 6882 $6,882 ;; AMT
```

<MultipleChoice id="MCQ-REG-00553">

Iris, who files single, has 2026 regular taxable income of \$420,000 after deducting \$25,000 of state and local taxes and \$20,000 of interest on the mortgage used to buy her home. She has interest of \$15,000 on private activity bonds and \$5,000 on general obligation bonds and exercised incentive stock options with a \$60,000 bargain element, keeping the shares. The AMT exemption for a single filer is \$90,100, and its phase-out begins at alternative minimum taxable income (AMTI) of \$500,000. What is Iris's AMT exemption for 2026?

- \$70,100
  > This also adds back the mortgage interest. Interest on debt used to buy the home remains deductible for the AMT, so it is not an adjustment.
- \$77,600
  > This also adds the general obligation bond interest. Only interest on private activity bonds is an AMT preference.
- [o] \$80,100
  > AMTI is \$420,000 + \$25,000 + \$15,000 + \$60,000 = \$520,000, and the exemption shrinks by 50% of the \$20,000 excess over \$500,000.
- \$85,100
  > This uses the old phase-out rate of 25 cents per dollar. Starting in 2026, the exemption shrinks by 50 cents for each dollar of AMTI above the threshold.

AMTI starts with regular taxable income and adds back the state and local tax deduction (\$25,000), the private activity bond interest (\$15,000), and the incentive stock option bargain element (\$60,000), for \$520,000. The mortgage interest and the general obligation bond interest need no adjustment. AMTI exceeds the \$500,000 phase-out threshold by \$20,000, so the exemption is \$90,100 - 50% × \$20,000 = \$80,100.

```drawing
id: FIG-REG-01287
# Three add-backs carry Iris past the phase-out line
text: A running total: Taxable income, $420,000; state taxes, plus $25,000; private bonds, plus $15,000; stock options, plus $60,000; AMTI, $520,000. The exemption shrinks from $500,000.
bridge h=400 min=380000 $
- (start) Taxable // income | 420000
- State // taxes | +25000
- Private // bonds | +15000
- Stock // options | +60000
- (total) green AMTI | 520000
small The columns start at $380,000. The exemption shrinks from $500,000.
[phone]
table | Amount
- Taxable income | $420,000
- State taxes | 25,000
- Private bonds | 15,000
- Stock options | 60,000
- (total) AMTI | $520,000
small The exemption shrinks from $500,000.
```

</MultipleChoice>

### The Minimum Tax Credit {/* #the-minimum-tax-credit */}

Some AMT adjustments never reverse, and others only move income from one year to another. Once the AMT is paid, the law treats the two kinds differently.

**Exclusion items** are permanent. The add-backs for the standard deduction and for state and local taxes, and private activity bond interest, raise AMTI in the year they arise and never lower it later. **Deferral items** are timing differences. The main one is the incentive stock option bargain element: the AMT counts it at exercise, which gives the shares a higher basis for the AMT than for the regular tax, so a later sale produces less gain for the AMT. Depreciation is another, because 150% declining balance gives smaller deductions than 200% at first and larger ones later.

<Picture name="calendar" />

So that the same income is not taxed twice, AMT caused by deferral items becomes a **minimum tax credit**. The credit is the AMT paid minus the AMT that would have been owed if the exclusion items had been the only adjustments. It carries forward with no time limit and is nonrefundable. In a later year it can reduce the tax only by the amount by which the regular tax (after other nonrefundable credits) exceeds that year's TMT, so it never pushes the tax below the TMT.

> **Example:** In 2026, Mara exercises incentive stock options and pays \$12,000 of AMT, all of it caused by the bargain element. In 2027, her regular tax is \$50,000 and her TMT is \$45,000. She uses \$5,000 of the credit, which brings her tax down to \$45,000, and the other \$7,000 carries forward to 2028.

<MultipleChoice id="MCQ-REG-00554">

Which of the following AMT adjustments or preferences can give rise to a minimum tax credit that a taxpayer may use against the regular tax in a later year?

- Interest received on private activity bonds during the year
  > Private activity bond interest is an exclusion item. It is exempt from the regular tax every year, so the difference never reverses, and the AMT it causes is never recovered.
- The add-back of state and local taxes deducted as itemized deductions
  > The state and local tax add-back is an exclusion item. The deduction is never allowed for the AMT, so the difference never reverses and produces no credit.
- The add-back of the standard deduction claimed for the regular tax
  > The standard deduction add-back is an exclusion item, permanent like the state and local tax add-back, so the AMT it causes produces no credit.
- [o] The bargain element of incentive stock options exercised and held
  > The bargain element is a deferral item. It gives the shares a higher AMT basis, so it reverses when they are sold, and the AMT it causes becomes a credit.

Only AMT caused by deferral items, which reverse in later years, creates a minimum tax credit. The incentive stock option bargain element is the main deferral item: it is counted for the AMT at exercise and reverses as a smaller AMT gain when the shares are sold. The add-backs for state and local taxes and the standard deduction, and private activity bond interest, are exclusion items that never reverse, so the AMT they cause is a permanent cost.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00555">

Owen paid \$30,000 of AMT for 2026. With only his state and local tax add-back and private activity bond interest, he would have owed \$6,000; the rest came from the bargain element on incentive stock options that he exercised and still holds. For 2027, his regular tax is \$90,000, his tentative minimum tax is \$80,000, and he has no other credits. What amount of minimum tax credit carries forward to 2028?

- \$0
  > This uses the whole \$24,000 credit in 2027. The credit can reduce the tax only to the TMT, so Owen can use just \$10,000 of it.
- [o] \$14,000
  > The credit is \$30,000 - \$6,000 = \$24,000. Owen uses \$90,000 - \$80,000 = \$10,000 of it in 2027, and \$14,000 carries forward.
- \$20,000
  > This treats all \$30,000 of AMT as a credit. The \$6,000 caused by the exclusion items, the state and local tax add-back and the bond interest, never becomes a credit.
- \$24,000
  > This assumes the credit must wait until Owen sells the shares. It can be used in any later year in which the regular tax exceeds the TMT, as it does in 2027.

The minimum tax credit is the AMT caused by deferral items: \$30,000 of AMT less the \$6,000 Owen would have owed with only his exclusion items, or \$24,000. In 2027, the credit can reduce his tax only to his TMT, so he uses \$90,000 - \$80,000 = \$10,000, leaving a tax of \$80,000. The remaining \$24,000 - \$10,000 = \$14,000 carries forward to 2028 and later years.

```drawing
id: FIG-REG-01288
# Only the AMT from the options comes back
text: A bar. Owen's AMT for 2026: $30,000: $6,000 (never credited), $10,000 (used in 2027) and $14,000 (carried to 2028).
stack max=30000 Owen's AMT for 2026: $30,000
- (hatch) 6000 $6,000 ;; Never credited
- gray 10000 $10,000 ;; Used in 2027
- green 14000 __$14,000__ ;; Carried to 2028
```

</MultipleChoice>

---

## Tax Credits {/* #tax-credits */}

A **credit** reduces tax dollar for dollar, so a \$1,000 credit is worth \$1,000 to anyone, while a \$1,000 deduction is worth only \$1,000 times the taxpayer's marginal rate.

### Refundable and Nonrefundable Credits {/* #refundable-and-nonrefundable-credits */}

A **nonrefundable** credit can reduce tax to zero but no further; any excess is lost unless the credit has its own carryforward. A **refundable** credit is paid out even when it exceeds the tax, so it can produce a refund for someone who owes nothing.

| Refundable | Nonrefundable |
|---|---|
| Earned income credit | Child tax credit (the part that is not refundable) |
| Additional child tax credit (the refundable part of the child tax credit) | Credit for other dependents |
| 40% of the American opportunity credit | Child and dependent care credit |
| Up to \$5,000 of the adoption credit (indexed after 2025) | Lifetime learning credit |
| Premium tax credit | The rest of the adoption credit (5-year carryforward) |
| Excess Social Security withholding from two or more employers | Foreign tax credit |

Most people receive the premium tax credit in advance, paid to their health insurer, and reconcile it on the return. Starting in 2026, OBBBA requires any excess advance payment to be repaid in full; the old income-based caps on repayment no longer apply.

<Picture name="check" />

Order matters when a taxpayer has both kinds. Nonrefundable credits are subtracted from the tax first, and any part that exceeds the tax is lost (or carried forward, if the credit allows it). Refundable credits are then treated like tax payments, alongside withholding, so whatever exceeds the remaining tax is refunded. A credit that is partly refundable, such as the AOTC, is split first: 40% is refundable and 60% is nonrefundable.

For example, leaving the child tax credit aside, a couple's tax before credits is \$3,000, and \$2,400 was withheld from their pay. They have a \$2,100 child and dependent care credit, which is nonrefundable, and a \$2,500 AOTC, of which \$1,500 is nonrefundable and \$1,000 is refundable.

1. **Care credit:** \$3,000 - \$2,100 = \$900 of tax is left.
2. **Nonrefundable part of the AOTC:** it takes off the last \$900, and the other \$600 is lost.
3. **Refundable part and withholding:** \$1,000 + \$2,400 = **\$3,400** comes back as a refund.

```drawing
id: FIG-REG-00176
# Nonrefundable credits stop at zero, and refundable ones go past it
text: Five columns along a line at zero. The tax is $3,000. The care credit takes off $2,100, and the nonrefundable part of the AOTC the last $900, while $600 of it is lost. Below the line, the refundable $1,000 of the AOTC and the $2,400 withheld come back, $3,400 in all.
slide: reg/10.2/zero/2
svg w=1800 h=640
<g><column x="60" y="50" width="250" height="240" class="gray" /><text x="185" y="34" text-anchor="middle">$3,000</text></g>
<g><column x="380" y="50" width="250" height="168" class="gray" /><text x="505" y="34" text-anchor="middle">-$2,100</text></g>
<g><column x="700" y="218" width="250" height="72" class="gray" /><text x="825" y="202" text-anchor="middle">-$900</text></g>
<g><rect x="702" y="300" width="246" height="46" fill="none" stroke="var(--quiet)" stroke-width="3" stroke-dasharray="10 8" /><text x="825" y="392" text-anchor="middle">$600 is lost</text></g>
<g><column x="1020" y="298" width="250" height="80" class="green" /><text x="1145" y="424" text-anchor="middle">$1,000</text></g>
<g><column x="1340" y="378" width="250" height="192" class="green" /><text x="1465" y="362" text-anchor="middle">$2,400</text></g>
<path d="M20 294H1640" stroke="var(--text)" stroke-width="4" /><text x="1660" y="307">$0</text>
<g><text class="ax" x="185" y="628" text-anchor="middle">Tax</text><text class="ax" x="505" y="628" text-anchor="middle">Care credit</text><text class="ax" x="825" y="628" text-anchor="middle">AOTC, 60%</text><text class="ax" x="1145" y="628" text-anchor="middle">AOTC, 40%</text><text class="ax" x="1465" y="628" text-anchor="middle">Withheld</text></g>
[phone]
svg h=670
<g><column x="0" y="50" width="146" height="240" class="gray" /><text x="73" y="34" text-anchor="middle">$3,000</text></g>
<g><column x="162" y="50" width="146" height="168" class="gray" /><text x="235" y="34" text-anchor="middle">-$2,100</text></g>
<g><column x="324" y="218" width="146" height="72" class="gray" /><text x="397" y="202" text-anchor="middle">-$900</text></g>
<g><rect x="326" y="300" width="142" height="46" fill="none" stroke="var(--quiet)" stroke-width="3" stroke-dasharray="10 8" /><text x="397" y="392" text-anchor="middle">$600 lost</text></g>
<g><column x="486" y="298" width="146" height="80" class="green" /><text x="559" y="424" text-anchor="middle">$1,000</text></g>
<g><column x="648" y="378" width="146" height="192" class="green" /><text x="721" y="362" text-anchor="middle">$2,400</text></g>
<path d="M0 294H820" stroke="var(--text)" stroke-width="4" />
<g><text class="ax" x="73" y="660" text-anchor="middle">Tax</text><text class="ax" x="235" y="660" text-anchor="middle">Care</text><text class="ax" x="397" y="616" text-anchor="middle">AOTC,</text><text class="ax" x="397" y="660" text-anchor="middle">60%</text><text class="ax" x="559" y="616" text-anchor="middle">AOTC,</text><text class="ax" x="559" y="660" text-anchor="middle">40%</text><text class="ax" x="721" y="660" text-anchor="middle">Withheld</text></g>
```

<MultipleChoice id="MCQ-REG-00556">

In 2026, Vic, who is 30 and single, enrolls full time in a degree program for his first year of college and pays \$4,000 of tuition. His AGI is \$25,000, his tax before credits is \$890, and his employer withheld \$1,100 of federal income tax. Vic qualifies for the full American opportunity credit, and he has no other credits. What is Vic's refund for 2026?

- \$1,100
  > This treats the whole AOTC as nonrefundable, so it only wipes out the tax. Forty percent of the AOTC is refundable.
- \$1,210
  > This applies the refundable \$1,000 against the tax first, which leaves the nonrefundable \$1,500 nothing to offset. Nonrefundable credits come off the tax before refundable credits and payments.
- [o] \$2,100
  > The \$1,500 nonrefundable part of the \$2,500 credit eliminates the \$890 tax, and the \$1,000 refundable part is paid out with the \$1,100 withheld.
- \$2,710
  > This treats the whole \$2,500 AOTC as refundable. Only 40% of it, \$1,000, is refundable; the \$610 of the nonrefundable part above the tax is lost.

The AOTC is 100% of the first \$2,000 of expenses plus 25% of the next \$2,000, or \$2,500, and Vic's AGI is far below the phase-out range. Forty percent (\$1,000) is refundable and the other \$1,500 is nonrefundable. The nonrefundable part reduces the \$890 tax to zero, and the unused \$610 is lost. The refundable \$1,000 and the \$1,100 of withholding are then treated as payments against a tax of zero, so Vic's refund is \$2,100.

</MultipleChoice>

### Child Tax Credit and Credit for Other Dependents {/* #child-tax-credit-and-credit-for-other-dependents */}

| Feature | Rule |
|---|---|
| Amount | \$2,200 per qualifying child under age 17 at year-end (set by OBBBA for 2025 and indexed after; still \$2,200 for 2026, and \$2,300 for 2027) |
| Refundable portion | Up to an indexed amount per child (\$1,700 for 2026, \$1,800 for 2027), limited to 15% of earned income above \$2,500 |
| Phase-out | \$50 for each \$1,000 (or part) of MAGI over \$200,000 (\$400,000 MFJ); fixed by statute |
| SSN rules | The child needs an SSN valid for employment, issued by the return's due date; the taxpayer (or at least one spouse on a joint return) must also have an SSN |
| Credit for other dependents | \$500, nonrefundable, for each dependent who is not a qualifying child for this credit, such as a 17-year-old child or a dependent parent |

> **Example:** Jordan and Alex file jointly with MAGI of \$410,000. They have two children under 17 and a dependent 18-year-old in college. Their tentative credit is 2 × \$2,200 + \$500 = \$4,900. MAGI exceeds \$400,000 by \$10,000, so the credit is reduced by 10 × \$50 = \$500. They claim **\$4,400**.

A parent who earns little may get less than the full refundable amount. Say that a parent with one qualifying child has \$10,500 of wages and owes no tax. Earned income is \$8,000 above \$2,500, and 15% of that is \$1,200, so \$1,200 of the credit is paid out in 2026, not \$1,700.

The words "or part" decide many answers. If Jordan and Alex's MAGI were \$403,200, the \$3,200 over the line would count as four steps, not three, and the reduction would be 4 × \$50 = \$200.

```drawing
id: FIG-REG-00177
# The last $200 costs as much as a whole step
text: Four equal blocks for the $3,200 over the line: three of $1,000 each, and one for the last $200. Each takes $50 off the credit, or $200 in all.
slide: reg/10.2/shrink/2
svg h=180
<g><column x="0" y="0" width="408" height="66" class="gray" /><text x="0" y="118">$1,000</text><text class="ax" x="0" y="166">$50 less credit</text></g>
<g><column x="424" y="0" width="408" height="66" class="gray" /><text x="424" y="118">$1,000</text><text class="ax" x="424" y="166">$50</text></g>
<g><column x="848" y="0" width="408" height="66" class="gray" /><text x="848" y="118">$1,000</text><text class="ax" x="848" y="166">$50</text></g>
<g><column x="1272" y="0" width="408" height="66" class="green" /><text x="1272" y="118">$200</text><text class="ax" x="1272" y="166">$50</text></g>
[phone]
svg h=180
<g><column x="0" y="0" width="197" height="66" class="gray" /><text x="0" y="118">$1,000</text><text class="ax" x="0" y="166">$50 less</text></g>
<g><column x="208" y="0" width="197" height="66" class="gray" /><text x="208" y="118">$1,000</text><text class="ax" x="208" y="166">$50</text></g>
<g><column x="416" y="0" width="197" height="66" class="gray" /><text x="416" y="118">$1,000</text><text class="ax" x="416" y="166">$50</text></g>
<g><column x="624" y="0" width="197" height="66" class="green" /><text x="624" y="118">$200</text><text class="ax" x="624" y="166">$50</text></g>
```

The two parts of the credit do different work, and both are large. On [returns for 2023](https://www.irs.gov/pub/irs-pdf/p4801.pdf), when the credit was \$2,000 per child, the child tax credit and the credit for other dependents took \$84.4 billion off the tax on about 38.9 million returns. The refundable part paid out another \$34.5 billion, on about 17.6 million returns. Many returns are in both counts.

<MultipleChoice id="MCQ-REG-00557">

In 2026, Ken and Lucy file jointly with modified AGI of \$423,500. They have three children, ages 4, 10, and 17 at year-end, who live with them all year, have SSNs valid for employment, and are their dependents. For 2026, the child tax credit is \$2,200 per qualifying child, and the credit for other dependents is \$500. What is the total of Ken and Lucy's child tax credit and credit for other dependents for 2026?

- [o] \$3,700
  > Two children under 17 give \$4,400 and the 17-year-old \$500, for \$4,900. MAGI exceeds \$400,000 by \$23,500, which counts as 24 steps of \$1,000, so the reduction is \$1,200.
- \$3,750
  > This counts only the 23 full \$1,000 steps (\$1,150). The reduction is \$50 for each \$1,000 or part of \$1,000, so the last \$500 counts as a 24th step.
- \$4,900
  > This skips the phase-out. The credits shrink by \$50 for each \$1,000 (or part) of MAGI over \$400,000 on a joint return.
- \$5,400
  > This treats the 17-year-old as a qualifying child (\$6,600 less \$1,200). The child tax credit requires a child under 17 at year-end; a 17-year-old dependent gets the \$500 credit instead.

The children ages 4 and 10 are qualifying children for the child tax credit (\$2,200 each), and the 17-year-old qualifies only for the \$500 credit for other dependents, for \$4,900 in all. The combined credits phase out by \$50 for each \$1,000, or part of \$1,000, of MAGI over \$400,000. The excess of \$23,500 counts as 24 steps, a reduction of \$1,200, leaving \$3,700.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00558">

Mia's two children, ages 5 and 8, are her qualifying children for the 2026 child tax credit and have valid SSNs. Her only income is \$12,500 of wages, and her tax before credits is \$0. The credit is \$2,200 per child, and the refundable portion is up to \$1,700 per child, limited to 15% of earned income above \$2,500. What amount of the credit is refundable to Mia for 2026?

- [o] \$1,500
  > The refundable portion is limited to 15% × (\$12,500 - \$2,500) = \$1,500, which is less than the \$3,400 per-child maximum for two children.
- \$1,875
  > This applies the 15% to all of Mia's earned income. Only earned income above \$2,500 counts.
- \$3,400
  > This allows the \$1,700 per-child maximum for both children without the earned income limit, which caps the refundable portion at \$1,500.
- \$4,400
  > This treats the whole credit as refundable. Only the refundable portion, up to \$1,700 per child, can be paid out to a taxpayer who owes no tax.

Mia's tentative credit is 2 × \$2,200 = \$4,400, but she owes no tax, so the nonrefundable part has nothing to offset. The refundable portion is the lesser of the per-child maximum, 2 × \$1,700 = \$3,400, or 15% of earned income above \$2,500: 15% × \$10,000 = \$1,500. She receives \$1,500, and the rest of the credit is lost.

```drawing
id: FIG-REG-01289
# Mia's wages, not her children, set the limit
text: Columns. Credit for two children: $4,400. Most that is refundable: $3,400. 15% of wages over $2,500: $1,500.
columns h=340 $
- gray Credit for // two children | 4400
- dark Most that is // refundable | 3400
- green 15% of wages // over $2,500 | 1500
```

</MultipleChoice>

### Child and Dependent Care Credit {/* #child-and-dependent-care-credit */}

<Picture name="childcare" />

This nonrefundable credit covers care for a child under 13, or a disabled spouse or dependent, so that the taxpayer (and spouse) can work or look for work. Eligible expenses are capped at **\$3,000** for one qualifying individual or **\$6,000** for two or more, and any excluded employer-provided dependent care assistance lowers that cap dollar for dollar. They also cannot exceed the earned income of the lower-earning spouse.

Starting in 2026, OBBBA raised the credit rate. The rate is **50%** for AGI of \$15,000 or less. It drops 1 percentage point for each \$2,000 (or part) of AGI above \$15,000 until it reaches **35%**, and stays at 35% until AGI reaches \$75,000 (\$150,000 MFJ). Above that, it drops 1 point for each \$2,000 (\$4,000 MFJ) of additional AGI, but never below **20%**. These amounts are statutory. The maximum credit is therefore \$1,500 for one qualifying individual and \$3,000 for two or more.

```drawing
id: FIG-REG-00178
# The rate falls, rests at 35%, and falls again to 20%
text: A chart of the credit rate by AGI. It is 50% up to $15,000 and falls to 35% just past $43,000. On a joint return it stays there until $150,000 and reaches 20% just past $206,000. On any other return it stays until $75,000 and reaches 20% just past $103,000.
slide: reg/10.2/care/3
chart h=400 left=110 x=0..260 y=20..50:15 % xt="15 $15, 43 $43, 75 $75, 103 $103, 150 $150, 206 $206"
- line gray 0,50 15,50 43,35 75,35 103,20 260,20 at=125,27 to=90 ;; Other returns
- line green 0,50 15,50 43,35 150,35 206,20 260,20 at=215,40 to=170 ;; Joint return
small AGI, in thousands
[phone]
chart h=400 left=100 x=0..260 y=20..50:15 % xt="15 $15, 75 $75, 150 $150, 206 $206"
- line gray 0,50 15,50 43,35 75,35 103,20 260,20 at=135,27 to=90 ;; Other
- line green 0,50 15,50 43,35 150,35 206,20 260,20 at=215,38 to=170 ;; Joint
small AGI, in thousands
```

> **Example:** In 2026, Ellen and Raj file jointly with AGI of \$130,000 and pay \$8,000 for day care for their two young children. Eligible expenses are capped at \$6,000, and their AGI is in the 35% range, so the credit is \$6,000 × 35% = **\$2,100**. If their AGI were \$250,000, the rate would fall to the 20% floor and the credit would be \$1,200.

<MultipleChoice id="MCQ-REG-00559">

In 2026, Paula and Ray file jointly with AGI of \$110,000. Both work, and each earns more than \$40,000. They pay \$9,000 for day care for their two children, ages 3 and 6, so that they can work. Ray's employer also provides \$2,000 of dependent care assistance, which is excluded from Ray's income. What is Paula and Ray's child and dependent care credit for 2026?

- \$800
  > This applies a 20% rate, which the law before 2026 used at this income. Starting in 2026, the rate is 35% for joint filers with AGI from just over \$43,000 to \$150,000.
- [o] \$1,400
  > The \$6,000 limit for two children is reduced by the \$2,000 of excluded employer assistance, leaving \$4,000 of eligible expenses, and the rate at \$110,000 of AGI is 35%.
- \$2,000
  > This applies the top 50% rate, which is for AGI of \$15,000 or less. At \$110,000 of AGI on a joint return, the rate is 35%.
- \$2,100
  > This ignores the employer's dependent care assistance. Excluded assistance reduces the \$6,000 limit on eligible expenses dollar for dollar.

Eligible expenses are capped at \$6,000 for two or more qualifying children, and the cap is reduced by excluded employer-provided dependent care assistance: \$6,000 - \$2,000 = \$4,000. Both spouses earn more than that, so the earned income limit does not bind. With AGI of \$110,000 on a joint return, the 2026 rate is 35%, which applies from just over \$43,000 of AGI until AGI passes \$150,000. The credit is \$4,000 × 35% = \$1,400.

```drawing
id: FIG-REG-01290
# Ray's plan uses up part of the $6,000 cap
text: A bar. Paid for day care: $9,000: $4,000 (counts, at 35%), $2,000 (Ray's plan) and $3,000 (over the cap).
stack max=9000 Paid for day care: $9,000
- green 4000 __$4,000__ ;; Counts, at 35%
- dark 2000 $2,000 ;; Ray's plan
- (hatch) 3000 $3,000 ;; Over the cap
```

</MultipleChoice>

#### Which Care Expenses Qualify {/* #which-care-expenses-qualify */}

<Picture name="after-school" />

The credit pays for care that lets a parent work, not for everything a child costs. Care inside or outside the home counts: a babysitter or nanny, a day care center, before- and after-school programs, and a day camp. Three limits often catch candidates.

First, schooling is not care once a child reaches kindergarten. Nursery school and preschool count, but tuition for kindergarten or a higher grade does not. Second, an overnight camp does not count, even though a day camp does. Third, some payments to family members do not count: payments to the taxpayer's spouse, to anyone the taxpayer or spouse can claim as a dependent, or to the taxpayer's own child who is under 19 at year-end. Payments to other relatives qualify, so a grandparent who is not the taxpayer's dependent can be paid for care, even one who lives in the taxpayer's home.

> **Example:** In 2026, Nora, who files as head of household with AGI of \$50,000, has one child, age 7. While Nora works, she pays her mother, who is not her dependent, \$2,000 for after-school care, and she pays a day camp \$1,200 for the summer. She also pays \$4,000 of private school tuition for first grade. The tuition is not care, so her expenses are \$3,200, capped at \$3,000 for one qualifying individual. At AGI of \$50,000 the rate is 35%, so her credit is \$1,050.

<MultipleChoice id="MCQ-REG-00560">

In 2026, Tess, who files as head of household, has AGI and earned income of \$62,000. Her three children, ages 6, 11, and 17, live with her and are her dependents. So that she could work, Tess paid the following:

| Payment | Amount |
|---|---:|
| After-school program for the 6- and 11-year-olds | \$2,600 |
| Her mother, who is not her dependent, for summer care in Tess's home | 1,200 |
| A two-week overnight camp for the 11-year-old | 1,000 |
| Her 17-year-old son, for watching his siblings on weekday evenings | 600 |

What is Tess's child and dependent care credit for 2026?

- \$910
  > This leaves out the payments to Tess's mother. Care by a relative qualifies unless the relative is the taxpayer's spouse, the taxpayer's dependent, or the taxpayer's child under 19.
- [o] \$1,330
  > The after-school program and the payments to her mother qualify, \$3,800 in all, and the rate at \$62,000 of AGI is 35%.
- \$1,540
  > This counts the \$600 paid to her son. Payments to the taxpayer's own child under 19 do not qualify, even for real care.
- \$1,680
  > This counts the overnight camp. A day camp qualifies, but a camp where the child stays overnight does not.

The qualifying expenses are the after-school program (\$2,600) and the summer care by Tess's mother (\$1,200), a relative who is not her dependent, for \$3,800. The overnight camp does not count, and neither do payments to her own child under 19. The 17-year-old is too old to be a qualifying individual, but Tess has two children under 13, so her limit is \$6,000, and her earned income is far above \$3,800. Her AGI of \$62,000 is in the 35% range, which lasts until \$75,000 for a head of household. The credit is \$3,800 × 35% = \$1,330.

</MultipleChoice>

#### A Spouse Who Is a Student or Disabled {/* #a-spouse-who-is-a-student-or-disabled */}

<Picture name="student" />

On a joint return, eligible expenses cannot exceed the earned income of the lower-earning spouse, so a couple in which one spouse has no earnings would normally get no credit. The law makes an exception for a spouse who is a full-time student or is physically or mentally unable to care for himself or herself. For each month that spouse is a student or disabled, he or she is treated as earning \$250 if the couple has one qualifying individual, or \$500 if it has two or more. These amounts are fixed by statute, not indexed. A spouse counts as a student only if enrolled full time during at least five calendar months of the year, and if both spouses are students or disabled in the same month, only one of them is treated as earning income for that month.

The deemed income only sets that spouse's earned income limit. The \$3,000 and \$6,000 limits and the credit rate still apply as usual.

> **Example:** In 2026, Omar earns \$70,000, and his wife, Lena, is a full-time student for eight months and has no income. They file jointly with AGI of \$70,000 and pay \$3,600 of day care for their son, age 4. Lena is treated as earning \$250 × 8 = \$2,000, so eligible expenses are the smallest of \$3,600, the \$3,000 limit, and \$2,000. At a 35% rate, the credit is \$700.

<MultipleChoice id="MCQ-REG-00561">

In 2026, Ruth and Cal file jointly with AGI of \$96,000, all from Ruth's wages. Cal was a full-time student for ten months of the year and had no income. They paid a day care center \$7,500 to care for their two children, ages 2 and 5, so that Ruth could work and Cal could attend school. What is their child and dependent care credit for 2026?

- \$0
  > This applies the earned income limit as if Cal earned nothing. A spouse who is a full-time student is treated as earning income for each month of study.
- \$875
  > This uses \$250 a month, the amount for one qualifying individual. With two children, Cal is treated as earning \$500 a month.
- [o] \$1,750
  > Cal is treated as earning \$500 × 10 = \$5,000, which limits eligible expenses to \$5,000, and the rate is 35%.
- \$2,100
  > This applies only the \$6,000 limit for two children. Eligible expenses also cannot exceed Cal's deemed earned income of \$5,000.

Eligible expenses are the smallest of the amount paid (\$7,500), the \$6,000 limit for two or more qualifying individuals, and the lower-earning spouse's earned income. Cal had no earnings, but as a full-time student for ten months with two qualifying children, he is treated as earning \$500 × 10 = \$5,000. The couple's AGI of \$96,000 on a joint return is in the 35% range, so the credit is \$5,000 × 35% = \$1,750.

```drawing
id: FIG-REG-01291
# Cal's ten months of school set the limit
text: Columns. Paid to the day care: $7,500. Cap for two children: $6,000. Cal, at $500 a month: $5,000.
columns h=340 $
- gray Paid to the // day care | 7500
- dark Cap for two // children | 6000
- green Cal, at $500 // a month | 5000
```

</MultipleChoice>

### Earned Income Credit (EIC) {/* #earned-income-credit-eic */}

<Picture name="reg/10.1/bram" />

The **earned income credit** is a **refundable** credit for low- and moderate-income workers. Its amount depends on earned income, AGI, filing status, and the number of qualifying children, and every phase-in and phase-out amount is indexed. A taxpayer loses the credit entirely if investment income exceeds an indexed limit. A worker with no qualifying child must be at least 25 and under 65. An MFS filer can claim the credit only if separated from his or her spouse.

<MultipleChoice id="MCQ-REG-00562">

Assume each of the following taxpayers meets the 2026 earned income and AGI limits for the earned income credit and has a valid SSN. Which of them may claim the credit for 2026?

- Ava, age 23, single, with wages and no qualifying child
  > A worker with no qualifying child must be at least 25 and under 65 at the end of the year, and Ava is 23.
- Ben, age 40, married filing separately, who lived with his spouse all year
  > A married taxpayer filing separately can claim the credit only if separated from his or her spouse, and Ben lived with his spouse all year.
- Cleo, age 35, head of household, with investment income above the limit
  > A taxpayer whose investment income exceeds the indexed limit loses the credit entirely, whatever his or her earned income.
- [o] Dev, age 45, single, with wages and no qualifying child
  > A worker with no qualifying child may claim the credit from age 25 through 64, and Dev meets the income limits.

The earned income credit is available to a worker with no qualifying child, but only one who is at least 25 and under 65 at the end of the year, which rules out Ava and allows Dev. Even with qualifying children, a taxpayer loses the credit if investment income exceeds the indexed limit (Cleo) or if he or she files separately while living with a spouse (Ben).

</MultipleChoice>

### Education Credits {/* #education-credits */}

| Feature | American Opportunity (AOTC) | Lifetime Learning (LLC) |
|---|---|---|
| Maximum | \$2,500 per student (100% of the first \$2,000 of expenses plus 25% of the next \$2,000) | \$2,000 per return (20% of up to \$10,000 of expenses) |
| Refundable? | 40% (up to \$1,000) | No |
| Years available | First 4 years of postsecondary education | Unlimited |
| Enrollment | At least half time, in a degree program | Any course load, including courses to improve job skills |
| MAGI phase-out (single) | \$80,000 to \$90,000 | \$80,000 to \$90,000 |
| MAGI phase-out (MFJ) | \$160,000 to \$180,000 | \$160,000 to \$180,000 |
| Felony drug conviction | Disqualifies | No effect |

The phase-out ranges are fixed by statute. Tuition and required fees count for both credits, and room and board never do. Books and supplies count for the AOTC even if they are not bought from the school. Starting in 2026, both credits require the taxpayer's SSN on the return (and the student's name and SSN, if the student is not the taxpayer or spouse). The AOTC has long required the school's employer identification number as well. A missing number is treated as a math error.

Inside the phase-out range, the credit shrinks in proportion. A couple filing jointly with MAGI of \$165,000 is \$5,000 into a \$20,000 range, so they lose a quarter of the credit, and a \$2,500 AOTC becomes \$1,875.

```drawing
id: FIG-REG-00179
# A quarter of the way in, three quarters of the credit is left
text: A chart of how much of the credit is left on a joint return. All of it is left up to MAGI of $160,000, 75% at $165,000, half at $170,000, and nothing from $180,000 on.
slide: reg/10.2/college/6
chart h=380 left=130 x=150..190 y=0..100:50 % xt="150 $150, 160 $160, 170 $170, 180 $180, 190 $190" | phone: chart h=380 left=130 x=150..190 y=0..100:50 % xt="160 $160, 170 $170, 180 $180, 190 $190"
- line gray 150,100 160,100 180,0 190,0
- at=166.3,83 dot green 165,75 ;; 75% is left at $165,000
small Joint MAGI, in thousands
```

<MultipleChoice id="MCQ-REG-00563">

In 2026, Rhea, a 35-year-old accountant who finished her bachelor's degree 12 years ago, pays \$3,000 of tuition for two evening courses at a community college to improve her job skills. She is not enrolled in a degree program. Rhea files single, her MAGI is \$70,000, and no one else claims her. What amount of education credit may Rhea claim for 2026?

- \$0
  > This applies the AOTC's enrollment rules to both credits. The lifetime learning credit covers courses taken to improve job skills, with no degree program or course load required.
- [o] \$600
  > Rhea qualifies only for the lifetime learning credit, which is 20% of her \$3,000 of tuition. Her MAGI is below the phase-out range.
- \$2,000
  > This is the most the lifetime learning credit can be for a return. The credit is 20% of up to \$10,000 of expenses, and Rhea paid only \$3,000.
- \$2,250
  > This computes the AOTC (\$2,000 plus 25% of the next \$1,000). The AOTC is limited to the first four years of postsecondary education, in a degree program at least half time.

Rhea fails the AOTC twice over: she has already completed four years of postsecondary education, and she is not enrolled at least half time in a degree program. The lifetime learning credit has no such limits and covers courses taken to acquire or improve job skills. It is 20% of up to \$10,000 of qualified expenses per return: 20% × \$3,000 = \$600, with no reduction because her MAGI is below the \$80,000 start of the single phase-out range.

```drawing
id: FIG-REG-01292
# What rules out one credit does not touch the other
text: A table. Finished her degree, AOTC: Fails; Lifetime learning: Allowed. Takes two courses, AOTC: Fails; Lifetime learning: Allowed. Pays $3,000, AOTC: $0; Lifetime learning: $600.
table Rhea's facts | AOTC | Lifetime learning
- Finished her degree | Fails | Allowed
- Takes two courses | Fails | Allowed
- Pays $3,000 | $0 | __$600__
[phone]
table Rhea | AOTC | Lifetime
- Has a degree | Fails | Allowed
- Two courses | Fails | Allowed
- Pays $3,000 | $0 | __$600__
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00564">

Leo and Kim file jointly for 2026 with modified AGI (MAGI) of \$164,000. Their two dependent children are eligible students for the American opportunity credit (AOTC), and each pays college tuition of \$4,000 and room and board of \$9,000. For 2026, both education credits phase out between MAGI of \$160,000 and \$180,000 on a joint return. What is the largest total education credit the couple may claim for 2026?

- \$1,000
  > This is the reduction from the phase-out (20% of \$5,000), not the credit that remains.
- \$1,280
  > This computes the lifetime learning credit: 20% of the \$8,000 of tuition, reduced by the phase-out. For eligible students the AOTC is larger, and only one credit may be claimed for each student.
- \$2,000
  > This treats the AOTC as a credit per return, like the lifetime learning credit. The AOTC is up to \$2,500 for each eligible student.
- [o] \$4,000
  > Each child's \$4,000 of tuition gives a \$2,500 AOTC, or \$5,000 in all, and MAGI \$4,000 into the \$20,000 phase-out range cuts it by 20%.

The AOTC is 100% of the first \$2,000 of qualified expenses plus 25% of the next \$2,000, or \$2,500 for each child; room and board are not qualified expenses. For two children the credit is \$5,000. MAGI of \$164,000 is \$4,000 into the \$20,000 phase-out range, so the credit is reduced by 20% to \$4,000, of which 40% (\$1,600) is refundable. The lifetime learning credit would give only \$1,280.

</MultipleChoice>

#### Scholarships and Other Tax-Free Aid {/* #scholarships-and-other-tax-free-aid */}

<Picture name="university" />

Both education credits are based on the expenses the family actually bears. Qualified expenses are reduced by tax-free educational assistance: the excluded part of a scholarship or fellowship, a Pell grant, employer-provided educational assistance excluded from income, and veterans' educational benefits. Gifts, inheritances, and the family's own savings do not reduce them, and expenses paid with a student loan count in the year they are paid to the school, not as the loan is repaid. Expenses used to figure a credit also cannot be used again to make a distribution from a 529 plan tax-free.

Who claims the credit follows its own rule. If a student is claimed as someone else's dependent, only the person who claims the student can take a credit for the student's expenses, and expenses the student pays are treated as paid by that person. A student whom someone else claims as a dependent cannot claim either credit.

> **Example:** In 2026, Jo, who files single with MAGI of \$60,000, has \$9,000 of tuition for a graduate program. Her employer pays \$4,000 of it under an educational assistance program, which she excludes from income, and she pays the rest with a student loan.
>
> 1. **Qualified expenses:** \$9,000 - \$4,000 = \$5,000
> 2. **Lifetime learning credit:** 20% × \$5,000 = **\$1,000**
>
> The tuition paid with the loan counts in 2026, the year it is paid.

<MultipleChoice id="MCQ-REG-00565">

Eli is a full-time college sophomore in 2026 and the dependent of his parents, Gail and Ned, who file jointly with MAGI of \$140,000. A tax-free scholarship that must be used for tuition and fees pays \$5,000 of his \$8,000 of tuition and required fees, Eli pays \$1,600, and his parents pay \$1,400. His room and board cost \$9,000. What American opportunity credit may Gail and Ned claim for Eli for 2026?

- \$900
  > This is only the refundable part of the credit, 40% of \$2,250. Gail and Ned claim the whole \$2,250, and \$900 of it can be refunded.
- \$1,400
  > This counts only what the parents paid. Because Eli is their dependent, the \$1,600 he paid is treated as paid by them.
- [o] \$2,250
  > Qualified expenses are \$8,000 - \$5,000 = \$3,000, which gives 100% of the first \$2,000 plus 25% of the next \$1,000.
- \$2,500
  > This ignores the scholarship. Tax-free assistance reduces qualified expenses to \$3,000, less than the \$4,000 needed for the full credit.

Qualified expenses are the \$8,000 of tuition and required fees less the \$5,000 tax-free scholarship, or \$3,000; room and board never qualify. Eli is his parents' dependent, so only they can claim the credit, and the \$1,600 he paid counts as paid by them along with their own \$1,400. The AOTC is 100% of the first \$2,000 plus 25% of the next \$1,000, or \$2,250, with no phase-out at MAGI of \$140,000. Forty percent of it, \$900, is refundable.

```drawing
id: FIG-REG-01293
# The scholarship comes off before the credit starts
text: A bar. Eli's tuition and fees: $8,000: $5,000 (scholarship: no credit), $2,000 (100%: $2,000) and $1,000 (25%: $250).
stack max=8000 Eli's tuition and fees: $8,000
- (hatch) 5000 $5,000 ;; Scholarship: no credit
- green 2000 $2,000 ;; 100%: $2,000
- gray 1000 $1,000 ;; 25%: $250
```

</MultipleChoice>

### Adoption Credit {/* #adoption-credit */}

<Picture name="adopted" />

The adoption credit covers qualified adoption expenses up to an indexed maximum per child (\$17,670 for 2026, \$18,250 for 2027), and it phases out over an indexed MAGI range. For a child with special needs, meaning a U.S. citizen or resident whom a state has determined to have special needs, the full credit is allowed in the year the adoption becomes final, whatever the actual expenses. Starting in 2025, up to \$5,000 of the credit is **refundable** (indexed after 2025; \$5,120 for 2026 and \$5,280 for 2027). The refundable part comes first: it is paid out whether or not the taxpayer owes tax and **cannot carry forward**. Only the remaining nonrefundable part is applied against the tax, and any unused nonrefundable portion carries forward up to 5 years.

<MultipleChoice id="MCQ-REG-00566">

In 2026, Sam and Kay, who file jointly, finalize their adoption of a U.S. child whom the state has determined to have special needs. They paid \$4,000 of qualified adoption expenses. For 2026, the maximum adoption credit is \$17,670, of which up to \$5,120 is refundable, and their MAGI is below the phase-out range. Their tax before credits is \$6,000, and they have no other credits. What amount of the adoption credit carries forward to 2027?

- \$0
  > This limits the credit to the \$4,000 of expenses actually paid, all of which would be refundable. For a child with special needs, the full credit is allowed whatever the expenses.
- [o] \$6,550
  > The \$17,670 credit splits into \$5,120 refundable and \$12,550 nonrefundable. The nonrefundable part offsets the \$6,000 tax, and \$6,550 carries forward.
- \$11,670
  > This applies the whole credit against the tax and carries forward the rest. The first \$5,120 is refundable and paid out in 2026, so it does not carry forward.
- \$12,550
  > This is the whole nonrefundable part. It first reduces the couple's \$6,000 tax to zero, and only the remainder carries forward.

Because the child has special needs, the couple's credit is the full \$17,670 regardless of their \$4,000 of actual expenses. The first \$5,120 is refundable and is treated like a tax payment. The remaining \$12,550 is nonrefundable: it reduces their \$6,000 tax to zero, so the refundable \$5,120 comes back to them in full, and the other \$6,550 of the nonrefundable part carries forward for up to five years.

```drawing
id: FIG-REG-01294
# The credit pays out, wipes out the tax, and carries on
text: A bar. Sam and Kay's credit: $17,670: $5,120 (refundable), $6,000 (against their tax) and $6,550 (carried to 2027).
stack max=17670 Sam and Kay's credit: $17,670
- gray 5120 $5,120 ;; Refundable
- dark 6000 $6,000 ;; Against their tax
- green 6550 __$6,550__ ;; Carried to 2027
```

</MultipleChoice>

#### When Adoption Expenses Count {/* #when-adoption-expenses-count */}

The adoption credit is not always claimed in the year the expenses are paid. The timing depends on whether the child is from the United States or another country, and on the year the adoption becomes final.

<Picture name="irma-harry" />

For a child who is a U.S. citizen or resident, expenses paid before the year the adoption becomes final are taken into account in the year after they are paid. Expenses paid in the year it becomes final, or later, are taken into account in the year paid. A domestic adoption that never becomes final can still produce a credit for its expenses. For a foreign child, nothing counts until the adoption becomes final: expenses paid before or during that year are all taken into account in that year, and later expenses in the year paid. Either way, the dollar limit applies to the adoption of the child as a whole, across all years, not to each year separately.

> **Example:** Kara and Dean pay \$5,000 of qualified adoption expenses in 2025 and \$7,000 in 2026 to adopt a U.S. child, and the adoption becomes final in 2027. They take the \$5,000 into account in 2026 and the \$7,000 in 2027. Had the child come from another country, all \$12,000 would wait until 2027.

```drawing
id: FIG-REG-00180
# The same expenses, counted in different years
text: Three rows across 2025, 2026, and 2027, the year the adoption becomes final. Kara and Dean pay $5,000 in 2025 and $7,000 in 2026. For a U.S. child, the $5,000 counts in 2026 and the $7,000 in 2027. For a foreign child, all $12,000 counts in 2027.
svg w=1800 h=430
<g><text class="ax" x="400" y="36">2025</text><text class="ax" x="850" y="36">2026</text><text class="ax" x="1300" y="36">2027: final</text></g>
<g><text x="0" y="122">Paid</text><bar x="400" y="80" width="135" class="gray" /><text x="555" y="122">$5,000</text><bar x="850" y="80" width="189" class="gray" /><text x="1059" y="122">$7,000</text></g>
<g><text x="0" y="252">U.S. child</text><bar x="850" y="210" width="135" class="green" /><text x="1005" y="252">$5,000</text><bar x="1300" y="210" width="189" class="green" /><text x="1509" y="252">$7,000</text></g>
<g><text x="0" y="382">Foreign child</text><bar x="1300" y="340" width="324" class="green" /><text x="1644" y="382">$12,000</text></g>
[phone]
svg h=590
<g><text class="ax" x="0" y="36">2025</text><text class="ax" x="250" y="36">2026</text><text class="ax" x="500" y="36">2027: final</text></g>
<g><text x="0" y="110" font-weight="500">Paid</text><bar x="0" y="130" width="70" class="gray" /><text x="84" y="172">$5,000</text><bar x="250" y="130" width="98" class="gray" /><text x="362" y="172">$7,000</text></g>
<g><text x="0" y="290" font-weight="500">Counts for a U.S. child</text><bar x="250" y="310" width="70" class="green" /><text x="334" y="352">$5,000</text><bar x="500" y="310" width="98" class="green" /><text x="612" y="352">$7,000</text></g>
<g><text x="0" y="470" font-weight="500">Counts for a foreign child</text><bar x="500" y="490" width="168" class="green" /><text x="682" y="532">$12,000</text></g>
```

<MultipleChoice id="MCQ-REG-00567">

Hana and Joel, who file jointly, are adopting a child who is a U.S. citizen and does not have special needs. They pay qualified adoption expenses of \$3,000 in 2025, \$4,000 in 2026, and \$2,000 in 2027, and the adoption becomes final in 2027. Their MAGI is below the phase-out range in every year. What amount of qualified adoption expenses do they take into account for the credit on their 2027 return?

- \$2,000
  > This takes each year's expenses into account in the year paid. For a U.S. child, expenses paid before the year the adoption becomes final wait until the following year, so the 2026 expenses count in 2027.
- \$4,000
  > This applies the one-year delay to the 2027 expenses too. Expenses paid in the year the adoption becomes final count in that year.
- [o] \$6,000
  > The \$4,000 paid in 2026 counts in the following year, 2027, and the \$2,000 paid in 2027, the year the adoption became final, counts when paid.
- \$9,000
  > This applies the rule for a foreign child, whose expenses all wait until the adoption becomes final. For a U.S. child, the \$3,000 paid in 2025 counted on the 2026 return.

For a U.S. child, expenses paid before the year the adoption becomes final are taken into account in the year after they are paid, and expenses paid in the final year or later are taken into account when paid. The \$3,000 paid in 2025 counted on the 2026 return. The \$4,000 paid in 2026 counts in 2027, and so does the \$2,000 paid in 2027, the year the adoption became final, for \$6,000 on the 2027 return. The \$9,000 total is well within the per-child limit.

</MultipleChoice>

### Foreign Tax Credit {/* #foreign-tax-credit */}

U.S. citizens and residents are taxed on their worldwide income, so income earned abroad can be taxed by both the foreign country and the United States. The **foreign tax credit (FTC)** prevents double taxation by letting the taxpayer credit foreign income taxes paid or accrued against U.S. income tax.

**Credit or itemized deduction.** A taxpayer may either claim foreign income taxes as a nonrefundable credit or deduct them as an itemized deduction on Schedule A (not both for the same year). The credit almost always wins: a credit reduces U.S. tax dollar for dollar and is available even to taxpayers who take the standard deduction, whereas a deduction saves only the taxpayer's marginal rate and requires itemizing.

**Overall limitation.** The credit cannot exceed the U.S. tax attributable to foreign-source taxable income, so foreign taxes paid at a higher rate cannot offset U.S. tax on U.S.-source income:

$$
\text{FTC Limit} = \text{U.S. Tax Before Credits} \times \frac{\text{Foreign-Source Taxable Income}}{\text{Worldwide Taxable Income}}
$$

**Carryback and carryforward.** Foreign income taxes that exceed the current-year limit are not lost. Excess foreign tax credits carry back **1 year** and then carry forward up to **10 years**, subject to the limitation in each carryover year.

**Direct-credit exemption (no Form 1116).** Taxpayers normally compute the credit and its limitation on **Form 1116**. However, an individual whose only foreign-source income is passive income (such as dividends and interest reported on Forms 1099-DIV or 1099-INT) and whose creditable foreign taxes are **\$300 or less (\$600 MFJ)** may elect to claim the credit directly on Form 1040 (Schedule 3) without filing Form 1116. Electing out of Form 1116 gives up any carryback or carryforward for that year.

> **Example:** In 2026, Nora, who files single, has \$100,000 of worldwide taxable income, including \$20,000 of foreign-source dividends, and her U.S. income tax before credits is \$15,000. She paid \$3,500 of foreign income tax on those dividends.
>
> 1. **Overall limitation:** \$15,000 × (\$20,000 ÷ \$100,000) = **\$3,000**
> 2. **Current-year credit:** lesser of \$3,500 paid or \$3,000 limit = **\$3,000**
> 3. **Excess credit:** \$3,500 - \$3,000 = **\$500**, which carries back 1 year and forward up to 10 years
>
> Because Nora's foreign taxes exceed \$300, she must file Form 1116. Had she paid only \$250 of foreign tax on passive dividends reported on Form 1099-DIV, she could claim the \$250 credit directly without filing Form 1116.

### Energy Credits That Have Ended {/* #energy-credits-that-have-ended */}

<Picture name="house" />

OBBBA ended the main individual energy credits early. The energy efficient home improvement credit is not available for property placed in service after December 31, 2025, and the residential clean energy credit (for solar panels and similar systems) is not available for expenditures made after that date. An expenditure is "made" when installation is complete, so a 2025 payment for a system installed in 2026 gets no credit. The new and previously owned clean vehicle credits are not available for vehicles acquired after September 30, 2025, and the credit for alternative fuel vehicle refueling property, which covered home electric vehicle chargers, is not available for property placed in service after June 30, 2026.

<MultipleChoice id="MCQ-REG-00568">

Assume each of the following items would otherwise meet every requirement of the individual energy credit that covers it. Which of them produces a credit on its owner's 2026 return?

- A heat pump placed in service in the owner's home in March 2026
  > The energy efficient home improvement credit is not available for property placed in service after December 31, 2025.
- Solar panels paid for in December 2025 and installed in February 2026
  > An expenditure for the residential clean energy credit is made when installation is complete, here in 2026, after the credit ended. Paying in 2025 does not help.
- A new electric car bought and placed in service in January 2026
  > The new clean vehicle credit is not available for vehicles acquired after September 30, 2025.
- [o] A home electric vehicle charger placed in service in April 2026
  > The credit for alternative fuel vehicle refueling property covers property placed in service through June 30, 2026, so an April 2026 charger still qualifies.

OBBBA ended the individual energy credits on different dates. The energy efficient home improvement credit stopped for property placed in service after 2025, the residential clean energy credit for expenditures made after 2025 (and an expenditure is made when installation is complete), and the clean vehicle credits for vehicles acquired after September 30, 2025. The credit for alternative fuel vehicle refueling property, which covers a home charger, lasted longest: it applies to property placed in service through June 30, 2026.

```drawing
id: FIG-REG-01295
# The credit for home chargers lasted longest
text: A timeline. September 30: Clean vehicles end. December 31: Home energy credits end. April: The charger. June 30: Chargers end. A period: Home charger credit.
timeline 0..12 pad=60
- year gray 0..6 2025
- year gray 6..12 2026
- 3 w=340 September 30 ;; Clean vehicles end
- 6 w=340 December 31 ;; Home energy credits end
- 10 w=220 April ;; The charger
- 12 w=260 June 30 ;; Chargers end
- span green 0..12 Home charger credit
```

</MultipleChoice>

### A Credit That Starts in 2027 {/* #a-credit-that-starts-in-2027 */}

For tax years ending after 2026, OBBBA allows a new credit of up to \$1,700 per taxpayer for cash contributions to scholarship granting organizations in states that choose to participate. Under the AICPA's six-month rule, it should become eligible for testing on July 1, 2027.

## One Return, From Income to Refund {/* #one-return-from-income-to-refund */}

<Picture name="family" />

A return puts the pieces of this chapter together in four steps, always in the same order. Work out the tax on taxable income, subtract the nonrefundable credits, add the other taxes, and then subtract the payments and the refundable credits. The order matters. Nonrefundable credits are limited to the regular tax and the AMT, so they come off before taxes such as the net investment income tax and the self-employment tax are added, and credits like the two below cannot be used to pay those taxes. Refundable credits come last, with the withholding, so they can pay any of the tax and still come back in cash.

> **Example:** Clara and Devon file jointly for 2026 with two children, ages 8 and 11. They have \$230,000 of wages, \$10,000 of taxable interest, \$10,000 of qualified dividends, and a \$30,000 long-term gain on stock, for AGI of \$280,000. They itemize \$40,000, so their taxable income is \$240,000, of which \$40,000 is the dividends and the gain.
>
> 1. **Tax on ordinary income:** 10% × \$24,800 + 12% × \$76,000 + 22% × \$99,200 = \$33,424.
> 2. **Tax on the dividends and the gain:** they sit on top of \$200,000 of ordinary income, past the end of the 0% range (\$98,900) and far below the start of the 20% range, so 15% × \$40,000 = \$6,000. Regular tax is **\$39,424**.
> 3. **Nonrefundable credits:** the child tax credit is 2 × \$2,200 = \$4,400, and the care credit on \$8,000 of after-school care is 20% × \$6,000 = \$1,200. That leaves **\$33,824**.
> 4. **Other taxes:** the net investment income tax is 3.8% of the smaller of \$50,000 of investment income and \$30,000 of AGI over \$250,000, or \$1,140. Total tax is **\$34,964**.
> 5. **Payments:** \$32,000 was withheld from their pay, and they made \$4,000 of estimated payments. The refund is \$36,000 - \$34,964 = **\$1,036**.

Had they sold the stock within a year of buying it, the \$30,000 gain would be ordinary income: \$11,400 of it would fill the rest of the 22% bracket, and \$18,600 would be taxed at 24%. The tax on it would be \$6,972 in place of \$4,500.

**When the credits are larger than the tax.** Now suppose that Clara and Devon have only \$72,000 of wages and take the \$32,200 standard deduction. Taxable income is \$39,800, and the tax is \$2,480 + 12% × \$15,000 = \$4,280. At this AGI the care credit is 35% × \$6,000 = \$2,100, and the child tax credit is still \$4,400, so the credits are \$6,500.

1. **Care credit:** it is nonrefundable, so it goes first: \$4,280 - \$2,100 = \$2,180 of tax is left.
2. **Child tax credit:** it takes off the last \$2,180. The other \$2,220 is refundable, since it is less than both \$1,700 per child (\$3,400) and 15% of their earned income over \$2,500 (\$10,425).
3. **Refund:** with \$2,000 withheld from their pay, \$2,220 + \$2,000 = **\$4,220** comes back.

They get no earned income credit. For a couple with two qualifying children, it is gone at \$65,899 of income in 2026.

```drawing
id: FIG-REG-01416
# The child tax credit crosses zero, and the care credit cannot
text: Five columns along a line at zero. The tax is $4,280. The care credit takes off $2,100, and $2,180 of the child tax credit takes off the rest. Below the line, the other $2,220 of the child tax credit and the $2,000 withheld come back, $4,220 in all.
slide: reg/10.11/low/3
svg w=1680 h=560
<g><column x="40" y="70" width="200" height="214" class="gray" /><text x="140" y="54" text-anchor="middle">$4,280</text><text class="ax" x="140" y="540" text-anchor="middle">Tax</text></g>
<g><column x="330" y="70" width="200" height="105" class="gray" /><text x="430" y="54" text-anchor="middle">-$2,100</text><text class="ax" x="430" y="540" text-anchor="middle">Care credit</text></g>
<g><column x="620" y="175" width="200" height="109" class="gray" /><text x="720" y="159" text-anchor="middle">-$2,180</text><text class="ax" x="720" y="540" text-anchor="middle">Child tax credit</text></g>
<path d="M20 288H1480" stroke="var(--text)" stroke-width="4" /><text x="1500" y="301">$0</text>
<g><column x="950" y="292" width="200" height="111" class="green" /><text x="1050" y="455" text-anchor="middle">$2,220</text><text class="ax" x="1050" y="540" text-anchor="middle">The rest of it</text></g>
<g><column x="1260" y="292" width="200" height="100" class="green" /><text x="1360" y="444" text-anchor="middle">$2,000</text><text class="ax" x="1360" y="540" text-anchor="middle">Withheld</text></g>
[phone]
table | Amount | Tax left
- Tax | | $4,280
- Care credit | $2,100 | 2,180
- Child tax credit, first part | 2,180 | 0
- The rest of it, in cash | 2,220 |
- Withheld | 2,000 |
- (total) Refund | $4,220 |
```

---

## Summary {/* #summary */}

| Topic | Key Rule |
|---|---|
| Ordinary rates | Seven rates from 10% to 37%, permanent; brackets indexed |
| Capital gains and qualified dividends | 0%, 15%, or 20% (25% unrecaptured §1250; 28% collectibles), stacked on top of ordinary income |
| AMT | Tentative minimum tax minus regular tax, if positive; exemption phases out at 50 cents per dollar starting in 2026 |
| Refundable vs. nonrefundable | Refundable credits can create a refund; nonrefundable credits stop at zero tax |
| Child tax credit | \$2,200 per child under 17 (\$2,300 for 2027); partly refundable; phase-out at \$200,000 (\$400,000 MFJ) |
| Child and dependent care credit | 50% to 20% of up to \$3,000 or \$6,000 of expenses (starting in 2026) |
| AOTC | \$2,500 per student; 40% refundable |
| Lifetime learning credit | \$2,000 per return; nonrefundable |
| EIC | Fully refundable; indexed income and investment income limits |
| Adoption credit | Up to \$5,000 refundable starting in 2025 (\$5,120 for 2026, \$5,280 for 2027; does not carry forward); rest carries forward 5 years |
| Foreign tax credit | Nonrefundable credit (usually better than a Schedule A deduction); capped at U.S. tax × foreign / worldwide taxable income; 1-year carryback, 10-year carryforward; no Form 1116 needed for passive foreign taxes of \$300 or less (\$600 MFJ) |
| Energy credits | Home improvement and residential clean energy credits ended after 2025; clean vehicle credits ended for vehicles acquired after September 30, 2025; refueling property credit ended for property placed in service after June 30, 2026 |

:::info

Credit questions often turn on the phase-out. Confirm the filing status and MAGI first, then compute the reduction, watching whether the statute counts each \$1,000 of excess or "each \$1,000 or part of \$1,000."

:::

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-REG-00569">

In 2026, Sid, who files single, has taxable income of \$400,000. It includes three gains from sales during the year, and the rest is ordinary income:

| Gain | Amount |
|---|---:|
| Stock held 8 months | \$10,000 |
| Stock held 3 years | 20,000 |
| Gold coins held 5 years | 10,000 |

Sid has no capital losses. His ordinary income is taxed at a marginal rate of 35%, and his taxable income is in the range where long-term gain on stock is taxed at 15%. Ignore the net investment income tax. What is the regular income tax on Sid's three gains?

- \$7,300
  > This taxes the gain on stock held 8 months at 15%. A gain on an asset held one year or less is short-term and taxed at ordinary rates, here 35%.
- \$8,000
  > This taxes the gold coin gain at 15%. Coins are collectibles, and long-term gain on collectibles is taxed at rates up to 28%.
- \$9,000
  > This taxes the coin gain at 25%, the maximum rate for unrecaptured §1250 gain on real estate. Collectibles gain has a 28% maximum.
- [o] \$9,300
  > The short-term gain is taxed at 35% (\$3,500), the gain on the stock held 3 years at 15% (\$3,000), and the collectibles gain at 28% (\$2,800).

Short-term capital gain is taxed as ordinary income: \$10,000 × 35% = \$3,500. Long-term gain on stock is taxed at 15% within Sid's range: \$20,000 × 15% = \$3,000. Long-term gain on collectibles, such as gold coins, is taxed at a maximum of 28%, which applies here because Sid's ordinary rate is higher: \$10,000 × 28% = \$2,800. The total is \$9,300.

```drawing
id: FIG-REG-01296
# The same $10,000 of gain is taxed at three rates
text: Columns. Stock held 8 months: $3,500. Gold held 5 years: $2,800. Stock held 3 years: $1,500. The tax on each $10,000 of gain.
columns h=340 $
- gray Stock held // 8 months | 3500
- dark Gold held // 5 years | 2800
- green Stock held // 3 years | 1500
small The tax on each $10,000 of gain
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00570">

Dale and Gina file jointly for 2026. Their regular taxable income is \$300,000, including \$100,000 of qualified dividends, their regular tax is \$48,424, and their alternative minimum taxable income (AMTI), after a \$100,000 incentive stock option bargain element, is \$400,000. The AMT exemption for a joint return is \$140,200, and its phase-out begins at AMTI of \$1,000,000. In the tentative minimum tax (TMT), qualified dividends are taxed at 15%, and the rest of AMTI above the exemption at 26% up to \$244,500 and 28% above that. What is their AMT for 2026?

- [o] \$8,124
  > The TMT is 26% × \$159,800 + 15% × \$100,000 = \$56,548, and the AMT is its excess over the \$48,424 regular tax.
- \$19,430
  > This taxes the dividends at the 26% and 28% AMT rates. Qualified dividends keep their 15% rate in the TMT.
- \$45,686
  > This leaves out the \$140,200 exemption. AMTI of \$400,000 is far below the \$1,000,000 phase-out threshold, so the full exemption applies.
- \$56,548
  > This is the tentative minimum tax. The AMT is only the excess of the TMT over the regular tax.

AMTI of \$400,000 less the \$140,200 exemption leaves \$259,800. The \$100,000 of qualified dividends in it is taxed at 15%, or \$15,000, and the other \$159,800 at 26%, or \$41,548, because it is below the \$244,500 breakpoint. The TMT is \$56,548, and the AMT is \$56,548 - \$48,424 = \$8,124.

```drawing
id: FIG-REG-01297
# The dividends keep their 15% in the TMT
text: A bar. Dale and Gina's AMTI: $400,000: $140,200 (exempt), $159,800 (26%: $41,548) and $100,000 (15%: $15,000).
stack max=400000 Dale and Gina's AMTI: $400,000
- (hatch) 140200 $140,200 ;; Exempt
- gray 159800 $159,800 ;; 26%: $41,548
- green 100000 $100,000 ;; 15%: $15,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00571">

In 2026, Pia's tax before credits is \$0. Each of the following credits would otherwise be available to her. Which of them can produce a refund for 2026?

- The credit for other dependents
  > The \$500 credit for other dependents is nonrefundable, so it is worth nothing to a taxpayer who owes no tax.
- The child and dependent care credit
  > The child and dependent care credit is nonrefundable. OBBBA raised its rate starting in 2026 but did not make it refundable.
- The lifetime learning credit
  > The lifetime learning credit is nonrefundable. Of the two education credits, only the American opportunity credit has a refundable part.
- [o] The adoption credit
  > Starting in 2025, up to \$5,000 of the adoption credit (indexed after 2025; \$5,120 for 2026) is refundable and is paid out even when no tax is owed.

A credit can produce a refund only if it is refundable. Of these four, only the adoption credit has a refundable part: starting in 2025, up to \$5,000 of it, indexed after 2025, is paid out whether or not the taxpayer owes tax, and the rest is nonrefundable and carries forward. The credit for other dependents, the child and dependent care credit, and the lifetime learning credit are nonrefundable, so a taxpayer with no tax gets nothing from them.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00572">

Four taxpayers each have a dependent child who lived with the taxpayer all year, and each taxpayer's MAGI is well below the phase-out threshold. Every SSN mentioned is valid for employment and was issued before the return's due date. Which of the following taxpayers may claim the \$2,200 child tax credit for the child for 2026?

- [o] Ana, filing jointly with a husband who has no SSN; Ana and their son, age 9, have SSNs
  > On a joint return, only one spouse needs an SSN. Ana has one, and their son is under 17 with an SSN valid for employment.
- Bo, filing as head of household with only an ITIN; his son, age 9, has an SSN
  > The taxpayer must have an SSN, and an ITIN does not count. Bo cannot claim the child tax credit even though his son has an SSN.
- Cy, filing as head of household with an SSN; her daughter, age 12, has only an ITIN
  > The child must have an SSN valid for employment. A child with only an ITIN does not qualify for the \$2,200 credit.
- Di, filing as head of household with an SSN; her daughter, who turned 17 in November, has an SSN
  > The child must be under 17 at the end of the year. A 17-year-old dependent qualifies only for the \$500 credit for other dependents.

The \$2,200 child tax credit requires a qualifying child under 17 at year-end who has an SSN valid for employment, issued by the return's due date, and the taxpayer must also have an SSN; on a joint return, one spouse's SSN is enough. Ana meets every test. Bo lacks an SSN of his own, Cy's daughter has only an ITIN, and Di's daughter is 17 at year-end.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00573">

In 2026, Nell, who files as head of household, has AGI and modified AGI of \$83,000, all from wages. Her son, age 4, lives with her, is her dependent, and has an SSN valid for employment. She pays a day care center \$4,000 to care for him while she works. For 2026, the child tax credit is \$2,200 per qualifying child. What is the total of Nell's child tax credit and child and dependent care credit for 2026?

- [o] \$3,130
  > The child tax credit is \$2,200, and the care credit is 31% of the \$3,000 limit, or \$930: AGI exceeds \$75,000 by \$8,000, which takes the rate down 4 points.
- \$3,190
  > This uses the joint-return step of \$4,000, which cuts the rate only to 33%. For a head of household, the rate drops 1 point for each \$2,000 of AGI above \$75,000.
- \$3,250
  > This keeps the 35% rate. On a return that is not joint, the rate starts falling again once AGI passes \$75,000.
- \$3,440
  > This applies the rate to all \$4,000 paid. Eligible expenses are capped at \$3,000 for one qualifying individual.

Nell's son qualifies her for both credits. The child tax credit is \$2,200, with no phase-out because her MAGI is far below \$200,000. Her eligible care expenses are limited to \$3,000 for one child. The care credit rate is 35% until AGI reaches \$75,000 on a return that is not joint, then falls 1 point for each \$2,000 above that: \$8,000 ÷ \$2,000 = 4 points, so the rate is 31%. The care credit is \$3,000 × 31% = \$930, and the total is \$2,200 + \$930 = \$3,130.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00574">

In 2026, Gus and Ivy file jointly with MAGI of \$170,000. Both take graduate courses to improve their job skills: Gus pays \$7,000 of tuition and Ivy pays \$6,000. Neither is eligible for the American opportunity credit. For 2026, both education credits phase out between MAGI of \$160,000 and \$180,000 on a joint return. What lifetime learning credit may Gus and Ivy claim for 2026?

- \$0
  > This treats the credit as lost once MAGI passes \$160,000. The credit phases out gradually over the \$20,000 range, and they are only halfway through it.
- [o] \$1,000
  > The credit is 20% of the \$10,000 expense limit, or \$2,000, reduced by half because MAGI is \$10,000 into the \$20,000 range.
- \$1,300
  > This applies 20% to all \$13,000 of tuition. The \$10,000 limit on expenses applies to the whole return, not to each student.
- \$2,000
  > This skips the phase-out. MAGI of \$170,000 is in the joint phase-out range, so the credit is cut in half.

The lifetime learning credit is 20% of up to \$10,000 of qualified expenses per return, however many students the return covers. Gus and Ivy paid \$13,000, so the credit before the phase-out is 20% × \$10,000 = \$2,000. Their MAGI is \$10,000 into the \$20,000 phase-out range, so the credit is reduced by \$10,000 ÷ \$20,000 = 50%, to \$1,000. The credit is nonrefundable.

```drawing
id: FIG-REG-01298
# One $10,000 limit covers the whole return
text: A bar. Their tuition: $13,000: $7,000 (Gus), $6,000 (Ivy) and Limit: $10,000.
stack max=14000 Their tuition: $13,000
- gray 7000 $7,000 ;; Gus
- dark 6000 $6,000 ;; Ivy
- (mark) 10000 Limit: $10,000
```

</MultipleChoice>
