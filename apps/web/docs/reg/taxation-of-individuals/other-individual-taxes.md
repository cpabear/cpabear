---
uid: reg-other-individual-taxes
description: "Self-employment tax, Additional Medicare Tax, NIIT, the kiddie tax, and estimated payments. Free REG chapter with practice questions."
---

# Other Individual Taxes

<Picture name="tax-return" />

The regular income tax is not the only tax on an individual return. Self-employed people owe self-employment tax, high earners can owe two Medicare surtaxes, a child's investment income can be taxed at the parent's rate, and almost everyone without enough withholding must make estimated payments during the year. The exam tests each of these separately, usually with a short computation.

This chapter covers them in that order: **self-employment tax**, the **additional Medicare tax**, the **net investment income tax**, the **kiddie tax**, and **estimated tax** with its safe harbors.

---

## Self-Employment Tax {/* #self-employment-tax */}

**Self-employment (SE) tax** is the self-employed person's version of the Social Security and Medicare (FICA) taxes that an employer and employee split. Because there is no employer, the self-employed person pays both halves.

```drawing
id: FIG-REG-00181
# With no employer, one person pays both halves
text: Two columns. In a job, the worker pays 7.65% of the wages and the employer pays another 7.65%. A self-employed person pays the whole 15.3%.
slide: reg/10.3/se
buckets h=200
- ![driver] In a job
  - The worker pays 7.65%
  - The employer pays 7.65%
- ![karen] Self-employed
  - One person pays 15.3%
```

| Component | Rate | Applies To |
|---|---|---|
| Social Security (OASDI) | 12.4% | Earnings up to the wage base (indexed; \$184,500 for 2026, \$192,300 for 2027) |
| Medicare (HI) | 2.9% | All earnings, with no cap |
| **Total** | **15.3%** | |

SE tax is computed on **92.35%** of net earnings from self-employment (for a sole proprietor, Schedule C net profit). The 92.35% factor (100% less 7.65%) leaves out the employer's half, because an employee pays no FICA tax on the half the employer pays. If the taxpayer also has W-2 wages, those wages use up part of the Social Security wage base first, so less SE income is exposed to the 12.4% portion. The 2.9% Medicare portion always applies in full. No SE tax is due if net earnings from self-employment (after the 92.35% factor) are less than \$400, a statutory amount that is not indexed.

<Picture name="receipts" />

The taxpayer then deducts **half of the SE tax** as an adjustment to income on Schedule 1. That deduction lowers AGI but does not lower the earnings subject to SE tax.

> **Example:** Jamie runs a consulting business as a sole proprietor and has \$120,000 of net profit on Schedule C and no wages.
>
> 1. SE earnings: \$120,000 × 92.35% = \$110,820
> 2. SE tax: \$110,820 × 15.3% = **\$16,955**
> 3. Deduction for half of SE tax: \$16,955 × 50% = **\$8,478**
>
> Jamie reports \$16,955 of SE tax on Schedule SE and an \$8,478 adjustment to income on Schedule 1.

Suppose that Jamie also has a job that pays \$130,000 of wages in 2026. The wages use up that much of the \$184,500 wage base, which leaves room for only \$54,500 of the SE earnings. The 12.4% portion falls to \$54,500 × 12.4% = \$6,758, while the 2.9% portion still applies to all \$110,820, or \$3,214. The SE tax is \$9,972.

```drawing
id: FIG-REG-00182
# Wages use up only the Social Security base
text: Two bars. The Social Security wage base of $184,500 holds $130,000 of wages first, which leaves $54,500 of room for SE earnings, taxed at 12.4%. The Medicare portion has no limit, so all $110,820 of SE earnings is taxed at 2.9%.
slide: reg/10.3/job/2
stack max=184500 Social Security base: $184,500
- gray 130000 $130,000 ;; Wages
- green 54500 $54,500 ;; Taxed at 12.4%
stack max=184500 Medicare: no limit
- green 110820 $110,820 ;; Taxed at 2.9%
```

Tips and overtime are earnings like any other for these taxes. The income tax deductions for qualified tips and qualified overtime do not reduce FICA or SE tax.

<RealExample logos="etsy" title="Businesses of one, running from home">

Self-employment tax reaches millions of small sellers who have no payroll at all. At the end of 2025, Etsy reported 5.6 million active sellers in its [Form 10-K for 2025](https://investors.etsy.com/_assets/_00ce1b62c9dddcc346d8c8749d03c62f/etsy/db/1016/10068/pdf/ETSY+12.31.2025+10K.pdf); in its latest survey of sellers across six countries, 89% were businesses of one and 97% ran the business from home. A U.S. sole proprietor with \$400 or more of net earnings from such a business reports the profit on Schedule C and pays self-employment tax on Schedule SE.

</RealExample>

<MultipleChoice id="MCQ-REG-00575">

In 2026, Ivy, who files single, earns \$160,000 of W-2 wages as an employee of Polar Co. and has \$50,000 of net profit on Schedule C from a consulting business she runs on the side. For 2026, the Social Security wage base is \$184,500. What is Ivy's self-employment tax for 2026?

- [o] \$4,377
  > SE earnings are \$46,175. The 12.4% tax applies only to the \$24,500 of wage base her wages leave, or \$3,038, and the 2.9% tax to all \$46,175, or \$1,339.
- \$4,433
  > This adds the 0.9% additional Medicare tax on Ivy's combined earnings above \$200,000. That tax is computed separately on Form 8959, not as part of SE tax.
- \$4,488
  > This skips the 92.35% factor and applies the rates to the full \$50,000 of net profit. SE tax is computed on 92.35% of net earnings from self-employment.
- \$7,065
  > This ignores Ivy's wages. Wages use up the Social Security wage base first, so only \$24,500 of SE earnings bears the 12.4% tax.

Net earnings from self-employment are \$50,000 × 92.35% = \$46,175. Ivy's \$160,000 of wages leave \$184,500 - \$160,000 = \$24,500 of the Social Security wage base, so the 12.4% portion is \$24,500 × 12.4% = \$3,038. The 2.9% Medicare portion has no cap: \$46,175 × 2.9% = \$1,339. Her SE tax is \$4,377, and half of it, \$2,189, is an adjustment to income on Schedule 1.

```drawing
id: FIG-REG-01299
# Only part of Ivy's earnings bears the full 15.3%
text: A bar. Ivy's net earnings: $46,175: $24,500 (15.3%: the room under the wage base) and $21,675 (2.9%: Medicare alone).
stack max=46175 Ivy's net earnings: $46,175
- green 24500 $24,500 ;; 15.3%: the room under the wage base
- gray 21675 $21,675 ;; 2.9%: Medicare alone
```

</MultipleChoice>

### Several Businesses and Self-Employed Spouses {/* #several-businesses-and-self-employed-spouses */}

<Picture name="shopkeeper" />

SE tax is figured per person, not per business. A taxpayer who runs more than one business adds up the net profit or loss of each one, including a general partner's share of partnership income or loss, and applies the 92.35% factor and the rates to the combined total. A loss from one business therefore reduces the SE tax on another.

Spouses are different. SE tax pays for each worker's own Social Security and Medicare coverage, so each spouse with self-employment income files his or her own Schedule SE, even on a joint return. One spouse's business loss does not reduce the other spouse's self-employment income, and the \$400 minimum applies to each spouse separately. A joint return combines the couple's income tax, not their SE tax.

> **Example:** Theo and Ruth file jointly. Theo has two sole proprietorships: a catering business with \$70,000 of net profit and a food truck with a \$10,000 net loss. Ruth's photography business has an \$8,000 net loss.
>
> 1. Theo's SE earnings: (\$70,000 - \$10,000) × 92.35% = \$55,410
> 2. Theo's SE tax: \$55,410 × 15.3% = **\$8,478**
> 3. Ruth owes no SE tax, and her loss does not reduce Theo's.
>
> For income tax, though, all three results go on the joint return, so Ruth's loss still reduces the couple's AGI.

```drawing
id: FIG-REG-00183
# The same three businesses, added up in two ways
text: Three results: a profit of $70,000 from catering, a loss of $10,000 from the food truck, and a loss of $8,000 from photography. For SE tax, each person stands alone: Theo has $60,000 of net profit, and Ruth has none. For income tax, the joint return adds up all three, for $52,000.
slide: reg/10.3/job/4
svg h=658
<g><picture name="waiter" x="270" y="160" width="160" height="160" /><text x="270" y="210" text-anchor="middle" font-weight="500">Catering</text><text class="ax" x="270" y="258" text-anchor="middle">$70,000</text></g>
<g><picture name="coffeetruck" x="830" y="160" width="160" height="160" /><text x="830" y="210" text-anchor="middle" font-weight="500">Food truck</text><text class="ax" x="830" y="258" text-anchor="middle">-$10,000</text></g>
<g><picture name="photo-camera" x="1400" y="160" width="160" height="160" /><text x="1400" y="210" text-anchor="middle" font-weight="500">Photography</text><text class="ax" x="1400" y="258" text-anchor="middle">-$8,000</text></g>
<g><bar x="0" y="308" width="1100" class="green" /><text x="0" y="424" font-weight="500">For SE tax: Theo's $60,000</text></g>
<g><bar x="1160" y="308" width="520" class="hatch" /><text x="1160" y="424" font-weight="500">Ruth: no SE tax</text></g>
<g><bar x="0" y="508" width="1680" class="gray" /><text x="0" y="624" font-weight="500">For income tax: the couple's $52,000</text></g>
[phone]
svg h=640
<g><picture name="waiter" x="130" y="130" width="130" height="130" /><text x="130" y="182" text-anchor="middle" font-weight="500">Catering</text><text class="ax" x="130" y="230" text-anchor="middle">$70,000</text></g>
<g><picture name="coffeetruck" x="400" y="130" width="130" height="130" /><text x="400" y="182" text-anchor="middle" font-weight="500">Food truck</text><text class="ax" x="400" y="230" text-anchor="middle">-$10,000</text></g>
<g><picture name="photo-camera" x="690" y="130" width="130" height="130" /><text x="690" y="182" text-anchor="middle" font-weight="500">Photos</text><text class="ax" x="690" y="230" text-anchor="middle">-$8,000</text></g>
<g><bar x="0" y="280" width="528" class="green" /><text x="0" y="396" font-weight="500">For SE tax: Theo's $60,000</text></g>
<g><bar x="562" y="280" width="258" class="hatch" /><text x="562" y="396" font-weight="500">Ruth: none</text></g>
<g><bar x="0" y="480" width="820" class="gray" /><text x="0" y="596" font-weight="500">For income tax: the couple's $52,000</text></g>
```

<MultipleChoice id="MCQ-REG-00576">

In 2026, Lars, who files single, owns two sole proprietorships: a landscaping business with \$50,000 of net profit and a snow removal business with a \$6,000 net loss. He also receives \$5,000 of dividends and has no wages. What is Lars's self-employment tax for 2026?

- [o] \$6,217
  > Lars combines his businesses: \$44,000 × 92.35% = \$40,634 of net earnings, and \$40,634 × 15.3% = \$6,217.
- \$6,732
  > This skips the 92.35% factor and applies 15.3% to the full \$44,000. SE tax is computed on 92.35% of net earnings from self-employment.
- \$6,923
  > This adds the dividends to net earnings from self-employment. Dividends are investment income, not self-employment income.
- \$7,065
  > This ignores the snow removal loss. A taxpayer with more than one business combines their profits and losses before computing SE tax.

Net earnings from self-employment combine all of a taxpayer's businesses: \$50,000 - \$6,000 = \$44,000, and \$44,000 × 92.35% = \$40,634. His wages are zero, so all of it is under the Social Security wage base, and the full 15.3% applies: \$40,634 × 15.3% = \$6,217. The dividends are not self-employment income. Half of the SE tax, \$3,109, is an adjustment to income on Schedule 1.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00577">

Nate and Lia file a joint return for 2026. Nate's Schedule C shows \$60,000 of net profit from his plumbing business. Lia's Schedule C shows a \$12,000 net loss from her pottery studio, and she also earns \$30,000 of wages from Polar Co. What is the total self-employment tax on their 2026 return?

- \$4,239
  > This is half of Nate's SE tax, the amount the couple deducts as an adjustment to income. The tax itself is twice as much.
- \$6,782
  > This nets Lia's loss against Nate's profit. Each spouse figures SE tax on his or her own Schedule SE, so her loss does not reduce his self-employment income.
- [o] \$8,478
  > Only Nate has self-employment income: \$60,000 × 92.35% = \$55,410, and \$55,410 × 15.3% = \$8,478. Lia's loss gives her no SE tax and does not reduce his.
- \$9,180
  > This skips the 92.35% factor and applies 15.3% to the full \$60,000 of net profit.

SE tax is figured separately for each spouse, even on a joint return. Nate's net earnings are \$60,000 × 92.35% = \$55,410, all under the Social Security wage base, so his SE tax is \$55,410 × 15.3% = \$8,478. Lia has a loss, so she owes no SE tax, and her loss cannot offset Nate's earnings; her wages do not use up any of his wage base either. For income tax, her \$12,000 loss still reduces the couple's AGI.

</MultipleChoice>

---

## Additional Medicare Tax {/* #additional-medicare-tax */}

An **additional 0.9% Medicare tax** applies to wages and self-employment income above a threshold. The thresholds are fixed by statute and are not indexed, so they can be tested.

| Filing Status | Threshold |
|---|--:|
| Married filing jointly | \$250,000 |
| Married filing separately | \$125,000 |
| All others (single, HOH, QSS) | \$200,000 |

<Picture name="pay-stubs" />

An employer must withhold the extra 0.9% on an employee's wages above \$200,000, whatever the employee's filing status, and the employee settles any difference on Form 8959. There is **no employer match** for this tax. A self-employed person combines wages and SE income in applying the threshold. On a joint return, the \$250,000 threshold applies to the spouses' combined wages and SE income, so a couple can owe the tax even though neither spouse's employer withheld it, or owe more than was withheld.

> **Example:** Sarah, who files single, earns \$280,000 of W-2 wages. Her additional Medicare tax is (\$280,000 - \$200,000) × 0.9% = **\$720**, which her employer withholds during the year.

A joint return is where the withholding and the tax come apart. Lola earns \$170,000 and Oliver earns \$130,000. Neither employer withholds the extra 0.9%, because neither pays more than \$200,000. But the couple's \$300,000 of wages is \$50,000 over the joint threshold, so they owe \$50,000 × 0.9% = \$450 with their return.

Withholding can also go too far. Yara earns \$230,000, and her husband has no pay. Her employer must withhold 0.9% of the \$30,000 above \$200,000, or \$270, although the couple files jointly and is under the \$250,000 threshold. They owe no additional Medicare tax, so the \$270 comes back as a credit for tax withheld on their return.

```drawing
id: FIG-REG-00184
# Two salaries under $200,000 can still go over the line
text: Two bars of the same $300,000 of wages. In the first, $170,000 is Lola's and $130,000 is Oliver's. In the second, $250,000 is below the joint threshold and $50,000 is above it, where the 0.9% tax applies.
slide: reg/10.4/couple/2
stack max=300000 Their wages: $300,000
- gray 170000 $170,000 ;; Lola
- dark 130000 $130,000 ;; Oliver
stack max=300000 The same wages, at the joint threshold
- (hatch) 250000 $250,000 ;; Below it
- green 50000 $50,000 ;; Taxed at 0.9%
```

<MultipleChoice id="MCQ-REG-00578">

Owen and Mae file a joint return for 2026. Owen earns \$220,000 of wages from Grizzly Inc., which withholds \$180 of additional Medicare tax, and Mae earns \$90,000 of wages from Panda Industries. Neither has self-employment income. What is Owen and Mae's additional Medicare tax for 2026?

- \$0
  > This compares each spouse's wages with the \$250,000 joint threshold separately. On a joint return, the threshold applies to the couple's combined wages.
- \$180
  > This is the amount Grizzly withheld on Owen's wages above \$200,000. Withholding ignores filing status and the spouse's wages, so it does not measure the tax.
- \$360
  > This is the balance still due with the return after the \$180 withheld, not the total additional Medicare tax.
- [o] \$540
  > Combined wages of \$310,000 exceed the \$250,000 joint threshold by \$60,000, and 0.9% × \$60,000 = \$540.

The 0.9% additional Medicare tax applies to wages and SE income above \$250,000 for a joint return, measured on the couple's combined earnings: (\$220,000 + \$90,000 - \$250,000) × 0.9% = \$540. Grizzly had to withhold only on Owen's wages above \$200,000, or \$180, so the couple reports the full \$540 on Form 8959, claims the \$180 as a payment, and owes the other \$360. There is no employer match for this tax.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00579">

In 2026, Kira, who files single, earns \$150,000 of wages from Bear Co. She also runs a consulting business on the side, with \$80,000 of net earnings from self-employment after the 92.35% factor, and she receives \$10,000 of dividends. What is Kira's additional Medicare tax for 2026?

- \$0
  > This compares the wages and the self-employment income with the \$200,000 threshold separately. A taxpayer combines them in applying the threshold.
- [o] \$270
  > Wages and self-employment income total \$230,000, which is \$30,000 over the \$200,000 threshold for a single filer, and 0.9% × \$30,000 = \$270.
- \$720
  > This applies the 0.9% rate to all \$80,000 of self-employment income. Only the combined earnings above \$200,000 bear the tax.
- \$1,140
  > This applies the 3.8% rate of the net investment income tax. The additional Medicare tax on wages and self-employment income is 0.9%.

A self-employed person combines wages and self-employment income in applying the threshold. Kira's \$150,000 of wages use up that much of the \$200,000 single threshold, so only \$50,000 of her self-employment income is below it, and the other \$30,000 bears the 0.9% tax: \$270. Bear Co. withheld none, because her wages are under \$200,000, so she pays the tax with her return on Form 8959. The dividends are investment income, which matters for the net investment income tax but not this one.

```drawing
id: FIG-REG-01300
# Kira's wages fill most of the $200,000 first
text: A bar. Wages and SE earnings: $230,000: $150,000 (her wages), $50,000 (SE, no tax) and $30,000 (SE, 0.9%).
stack max=230000 Wages and SE earnings: $230,000
- gray 150000 $150,000 ;; Her wages
- dark 50000 $50,000 ;; SE, no tax
- green 30000 __$30,000__ ;; SE, 0.9%
```

</MultipleChoice>

### Self-Employment Losses and the Threshold {/* #self-employment-losses-and-the-threshold */}

<Picture name="vince" />

Combining wages and self-employment income works in one direction only. Self-employment income above zero is added, as in Kira's case: the threshold is first reduced by wages, though not below zero, and self-employment income above what is left bears the tax. A self-employment loss, however, is ignored. It does not reduce the wages that are measured against the threshold, so an employee with a losing side business owes the 0.9% tax on wages above the threshold as if the business did not exist.

The 0.9% tax on self-employment income is also left out of the deduction for half of SE tax. That deduction is half of the 15.3% tax figured on Schedule SE; the additional Medicare tax figured on Form 8959 is not deductible, just as an employee's own share of payroll taxes is not.

> **Example:** Alma, who files single, earns \$240,000 of wages and has a \$25,000 loss from a craft business she runs on the side. Her additional Medicare tax is (\$240,000 - \$200,000) × 0.9% = **\$360**, which her employer withholds. The loss reduces her AGI, but not the wages that bear the tax.

<MultipleChoice id="MCQ-REG-00580">

In 2026, Gwen, who files single, earns \$260,000 of wages from Grizzly Inc. She also has a \$30,000 net loss from a bakery she runs on the side and \$8,000 of interest income. What is Gwen's additional Medicare tax for 2026?

- \$0
  > This is what Gwen still owes with her return. Grizzly withholds 0.9% on wages above \$200,000, so the tax was paid during the year, but it is still \$540.
- \$90
  > This uses the \$250,000 threshold for a joint return. A single filer's threshold is \$200,000.
- \$270
  > This subtracts the bakery loss from Gwen's wages. A self-employment loss does not reduce the wages measured against the threshold.
- [o] \$540
  > Gwen's wages exceed the \$200,000 single threshold by \$60,000, and 0.9% × \$60,000 = \$540. Her self-employment loss is ignored.

The additional Medicare tax applies to wages and self-employment income above the threshold, but a self-employment loss does not offset wages. Gwen's wages exceed \$200,000 by \$60,000, so her tax is \$60,000 × 0.9% = \$540, all of it withheld by Grizzly. The bakery loss reduces her AGI for income tax, and the interest income matters only for the net investment income tax.

</MultipleChoice>

---

## Net Investment Income Tax (NIIT) {/* #net-investment-income-tax-niit */}

<Picture name="share-price" />

The **net investment income tax** is a **3.8%** tax on the **lesser** of (1) net investment income or (2) modified AGI above a threshold. The thresholds are fixed by statute: \$250,000 for MFJ and a qualifying surviving spouse, \$125,000 for MFS, and \$200,000 for everyone else. They match the additional Medicare tax thresholds except for a qualifying surviving spouse, who uses \$200,000 for the Medicare tax but \$250,000 here.

A threshold that never moves catches more people every year that incomes rise. About 3.1 million returns [paid this tax for 2013](https://www.irs.gov/pub/irs-prior/p4801--2015.pdf), its first year, and [about 8.1 million did for 2023](https://www.irs.gov/pub/irs-pdf/p4801.pdf), at the same \$200,000 and \$250,000. Rising incomes are only one reason: good years for stocks and higher interest rates raised the count too.

**Net investment income** includes interest, dividends, annuities, royalties, and rents; net capital gains from stocks, bonds, digital assets, and investment real estate; and income from businesses in which the taxpayer does not materially participate. It does **not** include wages, self-employment income, Social Security benefits, tax-exempt interest, distributions from qualified retirement plans and IRAs, or income from a business in which the taxpayer materially participates.

$$
\text{NIIT} = 3.8\% \times \min(\text{Net investment income},\ \text{MAGI} - \text{Threshold})
$$

> **Example:** Marcus and Priya file jointly with MAGI of \$310,000, including \$45,000 of dividends, capital gains, and passive rental income. Their MAGI exceeds the threshold by \$60,000. The tax applies to the lesser amount, \$45,000: 3.8% × \$45,000 = **\$1,710**, reported on Form 8960.

```drawing
id: FIG-REG-00185
# The 3.8% applies to the shorter column
text: Two columns for Marcus and Priya: $45,000 of net investment income and $60,000 of MAGI above the threshold. The tax applies to the smaller amount, the $45,000.
slide: reg/10.4/smaller/3
columns h=300 $
- green Net investment // income | 45000
- gray MAGI above // the threshold | 60000
```

Income that is not itself investment income can still raise this tax, because it raises MAGI. Suppose a joint couple has \$40,000 of investment income and MAGI of \$260,000, so the 3.8% applies to the \$10,000 above the threshold, for a tax of \$380. If they then take a taxable \$25,000 from a traditional IRA, their net investment income is still \$40,000, but their MAGI is \$35,000 above the threshold, and the tax goes up to 3.8% × \$35,000 = \$1,330. Interest on a city's bonds does neither: it is not net investment income, and it is not in MAGI.

A high-income taxpayer can owe all three taxes at once: regular income tax, the 3.8% NIIT on investment income, and the 0.9% additional Medicare tax on earned income.

<MultipleChoice id="MCQ-REG-00581">

In 2026, Selma, who files single, has the following income:

| Item | Amount |
|---|---:|
| Wages | \$210,000 |
| Interest on corporate bonds | 6,000 |
| Dividends | 10,000 |
| Interest on municipal bonds | 4,000 |
| Taxable distribution from a traditional IRA | 15,000 |
| Net income from a rental property (passive) | 12,000 |

Her modified AGI is \$253,000. What is Selma's net investment income tax for 2026?

- [o] \$1,064
  > Net investment income is \$28,000 (interest, dividends, and rent), less than the \$53,000 by which MAGI exceeds \$200,000, so the tax is 3.8% × \$28,000.
- \$1,216
  > This adds the \$4,000 of municipal bond interest. Tax-exempt interest is not net investment income.
- \$1,634
  > This adds the IRA distribution to net investment income. Distributions from IRAs and qualified retirement plans are excluded, although they count in MAGI.
- \$2,014
  > This applies the 3.8% rate to the full \$53,000 of MAGI above the threshold. The tax applies to the lesser of that excess or net investment income.

The NIIT is 3.8% of the lesser of net investment income or MAGI above \$200,000 for a single filer. Net investment income includes the corporate bond interest, the dividends, and the passive rental income: \$6,000 + \$10,000 + \$12,000 = \$28,000. It excludes wages, tax-exempt interest, and IRA distributions. MAGI exceeds the threshold by \$53,000, so the tax applies to the smaller \$28,000: \$28,000 × 3.8% = \$1,064. Selma's wages above \$200,000 also bring the separate 0.9% additional Medicare tax.

</MultipleChoice>

### Gain on the Sale of a Home {/* #gain-on-the-sale-of-a-home */}

<Picture name="house" />

Gain on property held for personal use or investment is net investment income, and a home is no exception, but only gain that is included in gross income counts. When a taxpayer sells a principal residence, the gain excluded under §121 (up to \$250,000, or \$500,000 on a joint return, for an owner who meets the ownership and use tests) is neither net investment income nor part of MAGI. Only the taxable gain above the exclusion enters both. A vacation home gets no exclusion, so all of the gain on its sale is net investment income.

> **Example:** Hugo, who files single, sells the house he has owned and lived in for 12 years at a gain of \$310,000. He excludes \$250,000, so \$60,000 is taxable long-term capital gain. With \$190,000 of wages and \$5,000 of interest, his MAGI is \$255,000, which exceeds the threshold by \$55,000. His net investment income is the interest and the taxable gain, \$65,000. The tax applies to the lesser amount: 3.8% × \$55,000 = **\$2,090**.

<MultipleChoice id="MCQ-REG-00582">

In 2026, Abby and Cole file jointly. They sell the home they have owned and lived in for nine years at a gain of \$580,000 and qualify for the full exclusion of gain on the sale of a principal residence. They also earn \$260,000 of wages and receive \$10,000 of dividends. They have no other income or adjustments. What is their net investment income tax for 2026?

- \$380
  > This leaves the home sale out entirely. Gain above the \$500,000 exclusion is taxable, so the \$80,000 is net investment income and part of MAGI.
- [o] \$3,420
  > Net investment income is the dividends plus the \$80,000 of taxable gain, \$90,000, which is less than the \$100,000 by which MAGI exceeds \$250,000.
- \$3,800
  > This applies the 3.8% rate to the \$100,000 by which MAGI exceeds the threshold. The tax applies to the lesser of that excess or net investment income.
- \$22,420
  > This counts the whole \$580,000 gain. The \$500,000 excluded under §121 is not net investment income and is not in MAGI.

The couple excludes \$500,000 of the gain, so \$80,000 is taxable. MAGI is \$260,000 + \$10,000 + \$80,000 = \$350,000, which exceeds the \$250,000 joint threshold by \$100,000. Net investment income is \$10,000 + \$80,000 = \$90,000, the smaller amount, so the tax is 3.8% × \$90,000 = \$3,420. Their wages above \$250,000 also bring a separate additional Medicare tax of 0.9% × \$10,000 = \$90.

```drawing
id: FIG-REG-01301
# Wages push up MAGI, but not investment income
text: Bars to compare. Net investment income: $90,000: $80,000 (gain left after the exclusion) and $10,000 (dividends). MAGI above $250,000: $100,000: $80,000 (the same gain), $10,000 (dividends) and $10,000 (wages).
stack max=100000 Net investment income: $90,000
- green 80000 $80,000 ;; Gain left after the exclusion
- dark 10000 $10,000 ;; Dividends
stack max=100000 MAGI above $250,000: $100,000
- green 80000 $80,000 ;; The same gain
- dark 10000 $10,000 ;; Dividends
- (hatch) 10000 $10,000 ;; Wages
```

</MultipleChoice>

---

## Kiddie Tax {/* #kiddie-tax */}

<Picture name="rose" />

The **kiddie tax** keeps parents from shifting investment income to a child in a lower bracket. A child's **net unearned income** above a threshold is taxed at the **parent's** marginal rate.

The kiddie tax applies to a child who has unearned income (interest, dividends, capital gains) above the threshold, does not file a joint return, has at least one living parent, and at year-end is:

- under age 18, or
- age 18, with earned income not more than half of his or her own support, or
- a full-time student age 19 through 23, with earned income not more than half of his or her own support.

The threshold works in layers, using an indexed base amount (\$1,350 for 2026 and \$1,400 for 2027). The table uses the 2026 amount:

| Unearned Income | Treatment |
|---|---|
| First \$1,350 | Offset by the child's standard deduction (tax free) |
| Next \$1,350 | Taxed at the child's own rate |
| Above \$2,700 | Taxed at the parent's rate |

A dependent child's standard deduction is the greater of the base amount or earned income plus \$450 (\$500 for 2027), so a child with earned income can shelter more of his or her own income. That larger deduction does not move the \$2,700 line, though: unearned income above it is still taxed at the parent's rate. Earned income itself, such as wages from a summer job, is always taxed at the child's own rate.

> **Example:** Derek, age 16, is claimed as a dependent by his parents. In 2026 he has no earned income and \$5,700 of interest and dividends. The first \$1,350 is tax free, the next \$1,350 is taxed at Derek's 10% rate, and the remaining \$3,000 is taxed at his parents' rate. If his parents are in the 32% bracket, that \$3,000 is taxed at 32% instead of 10%.

```drawing
id: FIG-REG-00186
# Derek's $5,700 has three layers
text: A bar of Derek's $5,700 of interest and dividends in three parts. The first $1,350 is tax free, the next $1,350 is taxed at his own rate of 10%, and the last $3,000, above $2,700, is taxed at his parents' rate of 32%.
stack max=5700 Derek's interest and dividends: $5,700
- (hatch) 1350 $1,350 ;; Tax free
- gray 1350 $1,350 ;; At his 10%
- green 3000 $3,000 ;; At his parents' 32%
```

<MultipleChoice id="MCQ-REG-00583">

Nell, age 15, is claimed as a dependent by her parents, who file jointly. In 2026, she earns \$3,000 of wages at a summer job and receives \$6,000 of interest and dividends from investments her grandparents gave her. For 2026, the kiddie tax base amount is \$1,350, and a dependent's standard deduction is the greater of \$1,350 or earned income plus \$450. What amount of Nell's income is taxed at her parents' rate?

- \$1,200
  > This lets Nell's larger standard deduction (\$3,450) shelter unearned income before the \$1,350 taxed at her own rate. The larger deduction does not move the \$2,700 line.
- [o] \$3,300
  > Unearned income above \$2,700 (two times the \$1,350 base amount) is taxed at the parents' rate: \$6,000 - \$2,700 = \$3,300.
- \$4,650
  > This subtracts only the first \$1,350. The next \$1,350 of unearned income is taxed at Nell's own rate, so the parents' rate starts above \$2,700.
- \$6,000
  > This taxes all of the unearned income at the parents' rate. The first \$2,700 is sheltered by the standard deduction or taxed at Nell's own rate.

Nell is under 18 and has unearned income above \$2,700, so the kiddie tax applies. Her net unearned income is \$6,000 - (2 × \$1,350) = \$3,300, taxed at her parents' marginal rate. Her wages are always taxed at her own rate, and her standard deduction of \$3,000 + \$450 = \$3,450 shelters more of her income, but the extra deduction reduces the income taxed at her own rate, not the \$3,300 taxed at her parents' rate.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00584">

For 2026, four children each have \$6,000 of interest and dividends and at least one living parent, and none files a joint return. Ages are at the end of the year. Which of the following is subject to the kiddie tax?

- Ava, age 18, whose earned income is more than half of her own support
  > An 18-year-old is subject only if her earned income is not more than half of her own support. Ava's is more than half.
- Ben, age 21, a part-time student with no earned income
  > A child age 19 through 23 is subject only as a full-time student, and Ben attends part time.
- Cal, age 24, a full-time student with no earned income
  > The rule for full-time students covers ages 19 through 23. At 24, Cal is past it.
- [o] Dee, age 20, a full-time student with no earned income
  > A full-time student age 19 through 23 whose earned income is not more than half of her own support is subject to the kiddie tax.

The kiddie tax applies to a child with unearned income above the threshold who does not file jointly, has a living parent, and at year-end is under 18; is 18 with earned income not more than half of his or her own support; or is a full-time student age 19 through 23 with earned income not more than half of his or her own support. Only Dee fits, so \$6,000 - \$2,700 = \$3,300 of her unearned income is taxed at her parent's rate.

```drawing
id: FIG-REG-01302
# Dee is inside the student years, and Cal is past them
text: A timeline. Ava, 18: Supports herself. Dee, 20: Full time. Ben, 21: Part time. Cal, 24: Full time. A period: Under 18. A period: 18. A period: 19 through 23: full-time students.
timeline 16..25 pad=40
- 18.5 ^ Ava, 18 ;; Supports herself
- 20.5 ^ Dee, 20 ;; Full time
- 21.5 Ben, 21 ;; Part time
- 24.5 ^ Cal, 24 ;; Full time
- span gray 16..18 Under 18
- span dark 18..19 18
- span green 19..24 19 through 23: full-time students
```

</MultipleChoice>

---

## Estimated Tax and the Underpayment Penalty {/* #estimated-tax-and-the-underpayment-penalty */}

A taxpayer whose withholding does not cover his or her tax, typically a self-employed person or an investor, must make **quarterly estimated tax payments**.

| Installment | Covers Income Earned | Due Date |
|---|---|---|
| 1st | January 1 to March 31 | April 15 |
| 2nd | April 1 to May 31 | June 15 |
| 3rd | June 1 to August 31 | September 15 |
| 4th | September 1 to December 31 | January 15 of the next year |

<Picture name="pay-window" />

Paying during the year became the rule in 1943. Until then, people paid each year's income tax the year after. The [Current Tax Payment Act](https://www.govinfo.gov/content/pkg/STATUTE-57/pdf/STATUTE-57-Pg126.pdf), signed on June 9, 1943, had employers take 20% out of wages above an exemption, starting that July, and had people with other income estimate their tax and pay it in four installments. Those are still the two ways to pay: withholding and estimates.

<MultipleChoice id="MCQ-REG-00585">

Pam is a self-employed, calendar-year taxpayer who must make estimated tax payments for 2026. By what date must she pay the installment that covers income earned from September 1 through December 31, 2026?

- December 15, 2026
  > This is when a calendar-year corporation pays its fourth installment. An individual's fourth installment is due a month later.
- December 31, 2026
  > This is the last day of the period the installment covers. Each installment is due after its period ends.
- [o] January 15, 2027
  > An individual's fourth installment, for income earned from September 1 through December 31, is due on January 15 of the next year.
- April 15, 2027
  > This is the due date of the 2026 return. Paying the last installment with the return is three months late, and the penalty runs from January 15.

An individual's estimated tax installments are due April 15, June 15, and September 15 of the tax year and January 15 of the next year. The periods they cover are not equal quarters: the fourth covers September 1 through December 31, so Pam's payment for that period is due January 15, 2027.

```drawing
id: FIG-REG-01303
# The four periods are 3, 2, 3, and 4 months long
text: A timeline. April 15. June 15. September 15. January 15. A period: January to March. A period: 2 months. A period: June to August. A period: September to December.
timeline 0..13 pad=40
- 3.5 ^ w=260 April 15
- 5.5 w=260 June 15
- 8.5 ^ w=260 September 15
- 12.5 ^ w=260 __January 15__
- span gray 0..3 January to March
- span dark 3..5 2 months
- span gray 5..8 June to August
- span green 8..12 September to December
```

</MultipleChoice>

### When the Penalty Applies {/* #when-the-penalty-applies */}

No penalty applies if the tax owed after withholding and refundable credits is **less than \$1,000**. Otherwise, the taxpayer avoids the penalty by paying, through withholding and timely estimates, at least the **lesser** of:

| Safe Harbor | Requirement |
|---|---|
| Current year | **90%** of this year's tax |
| Prior year | **100%** of last year's tax |
| Prior year, high income | **110%** of last year's tax if last year's AGI exceeded \$150,000 (\$75,000 MFS) |

The prior-year safe harbor requires that a prior-year return was filed for a full 12-month year. A taxpayer who had **no** tax liability for a full prior year (and was a U.S. citizen or resident) owes no penalty at all.

```drawing
id: FIG-REG-00187
# Two ways out before any safe harbor
text: Three questions, in order. Is $1,000 or more still owed after withholding and refundable credits? Was there any tax for a full prior year? A no to either one means no penalty. After two yeses, did the payments meet a safe harbor? If so, there is no penalty. If not, there is one.
slide: reg/10.5/out
fork
- Is $1,000 or more still owed? ;; After withholding and refundable credits | No > No penalty
- Was there any tax last year? ;; For a full 12 months | No > No penalty
- Did the payments meet a safe harbor? | No > Penalty
- (end) No penalty
```

The penalty works like interest. It is figured separately for each installment, at the federal short-term rate plus 3 percentage points, so a large payment in the fourth quarter does not cure an underpayment in the first. The penalty is not deductible. Withholding is treated as paid evenly through the year unless the taxpayer elects otherwise, which is why extra withholding late in the year can fix earlier shortfalls when estimates cannot.

Suppose that in December a taxpayer turns out to be \$2,000 short for the year, \$500 for each installment. A \$2,000 estimated payment on January 15 comes too late for the first three. The same \$2,000 withheld from the December paychecks counts as \$500 on each date, and no installment is short.

```drawing
id: FIG-REG-00188
# When the same $2,000 counts
text: Two ways to pay $2,000, by installment date. An estimate paid on January 15 counts as $0 on April 15, June 15, and September 15, and $2,000 on January 15. The same amount withheld in December counts as $500 on each of the four dates.
slide: reg/10.5/job/3
columns h=300 $
- (legend) gray Estimate paid on January 15
- (legend) green Withheld in December
- April 15 | 0 | 500
- June 15 | 0 | 500
- Sept. 15 | 0 | 500
- Jan. 15 | 2000 | 500
[phone]
columns h=300
- (legend) gray Estimate paid on January 15
- (legend) green Withheld in December
- April 15 | 0 | 500
- June 15 | 0 | 500
- Sept. 15 | 0 | 500
- Jan. 15 | 2000 | 500
```

Two special rules help with the timing. Someone whose income comes late in the year, such as a candle maker who sells most of her candles in December, may use the **annualized income installment method**, which bases each payment on the income earned by then, and shows the computation on Form 2210 with the return. And no penalty applies to the fourth installment if the taxpayer files the return and pays all of the tax by January 31.

The penalty is easy to run into. About 15 million [returns for 2023](https://www.irs.gov/pub/irs-pdf/p4801.pdf), almost 1 in 10, had one. The penalties came to \$5.3 billion, or about \$350 each on average.

> **Example:** Nadia is self-employed and expects 2026 tax of \$20,000. Her 2025 tax was \$18,000, and her 2025 AGI was under \$150,000.
>
> 1. **90% of this year's tax:** 90% × \$20,000 = \$18,000
> 2. **100% of last year's tax:** 100% × \$18,000 = \$18,000
> 3. **Required annual payment:** the lesser, \$18,000 either way
> 4. **Each installment:** at least \$18,000 ÷ 4 = **\$4,500** by each due date
>
> If her 2025 AGI had been over \$150,000, the prior-year safe harbor would be 110% × \$18,000 = \$19,800, and the current-year figure of \$18,000 would be the lower requirement.

:::tip[CPA Exam Strategy]

On an estimated tax question, check the safe harbors first. If the taxpayer's payments meet the 90% current-year test or the 100% (or 110%) prior-year test, installment by installment, there is no penalty, however much tax is due with the return.

:::

<MultipleChoice id="MCQ-REG-00586">

Victor is self-employed and files single. His 2025 return, for a full 12-month year, showed total tax of \$40,000 and AGI of \$180,000. He expects his 2026 tax to be \$50,000 and has no withholding. What is the smallest total of 2026 estimated tax payments, made in four equal installments by the due dates, that avoids the underpayment penalty?

- \$36,000
  > This applies the 90% figure to the prior year's tax. The 90% safe harbor is based on the current year's tax; the prior-year safe harbor is 100% or 110% of last year's tax.
- \$40,000
  > This is 100% of the prior year's tax. Because Victor's 2025 AGI exceeded \$150,000, the prior-year safe harbor rises to 110%.
- [o] \$44,000
  > The required annual payment is the lesser of 90% of the 2026 tax (\$45,000) or 110% of the 2025 tax (\$44,000), because 2025 AGI exceeded \$150,000.
- \$45,000
  > This is 90% of the current year's tax. The prior-year safe harbor, 110% of \$40,000, is lower, and Victor needs to meet only the lower one.

To avoid the penalty, a taxpayer pays the lesser of 90% of the current year's tax or 100% of the prior year's tax, which becomes 110% when the prior year's AGI exceeded \$150,000. Victor's choices are 90% × \$50,000 = \$45,000 and 110% × \$40,000 = \$44,000. Paying \$11,000 by each due date, \$44,000 in all, avoids the penalty even though he will owe \$6,000 more with his return.

```drawing
id: FIG-REG-01304
# At 110%, last year's tax is still the cheaper test
text: Columns. Tax for 2026: $50,000. 90% of it: $45,000. Tax for 2025: $40,000. 110% of it: $44,000.
columns h=360 $
- gray Tax for // 2026 | 50000
- dark 90% // of it | 45000
- gray Tax for // 2025 | 40000
- green 110% // of it | 44000
```

</MultipleChoice>

### Farmers and Fishermen {/* #farmers-and-fishermen */}

<Picture name="farmer" />

Farmers and commercial fishermen get simpler rules, because their income often arrives all at once, at harvest or at the end of a season. A taxpayer qualifies if at least two-thirds of his or her gross income for the current year or the prior year comes from farming or fishing. A qualifying taxpayer has only one required installment, due January 15 of the next year, instead of four. The current-year safe harbor drops from 90% to two-thirds of the year's tax, the prior-year safe harbor stays at 100% of last year's tax, and the 110% rule for high-income taxpayers does not apply. And no penalty applies at all if the taxpayer files the return and pays all of the tax by March 1 of the next year.

> **Example:** Wade raises cattle, and all of his gross income comes from the ranch. His 2026 tax is \$36,000, his 2025 tax was \$30,000, and his 2025 AGI was \$190,000. He can avoid the penalty in either of two ways:
>
> - **Pay an estimate by January 15, 2027:** the lesser of two-thirds × \$36,000 = \$24,000 or 100% × \$30,000 = \$30,000, so **\$24,000**
> - **Skip the estimate:** file his 2026 return and pay the full \$36,000 by March 1, 2027

<MultipleChoice id="MCQ-REG-00587">

Ada runs a commercial fishing boat, and 90% of her gross income for both 2025 and 2026 comes from fishing. Her 2025 return, for a full 12-month year, showed tax of \$20,000 and AGI of \$160,000. She expects her 2026 tax to be \$27,000, has no withholding, and will not file her 2026 return until April 2027. What is the smallest estimated tax payment, made by January 15, 2027, that avoids the underpayment penalty for 2026?

- [o] \$18,000
  > Ada qualifies as a fisherman, so the current-year safe harbor is two-thirds of her 2026 tax: \$27,000 × 2/3 = \$18,000, less than 100% of her 2025 tax.
- \$20,000
  > This is 100% of the prior year's tax. That is a safe harbor, but two-thirds of the current year's tax is lower, and Ada needs to meet only the lower one.
- \$22,000
  > This applies the 110% rule because Ada's 2025 AGI exceeded \$150,000. That rule does not apply to farmers and fishermen.
- \$24,300
  > This applies the general 90% current-year safe harbor. For a farmer or fisherman, the current-year safe harbor is two-thirds of the year's tax.

At least two-thirds of Ada's gross income comes from fishing, so she makes one installment, due January 15, 2027. Her required payment is the lesser of two-thirds of her 2026 tax (\$18,000) or 100% of her 2025 tax (\$20,000); the 110% rule for high-income taxpayers does not apply to fishermen. Paying \$18,000 by January 15 avoids the penalty, even though she will owe \$9,000 more with her return. Had she filed and paid in full by March 1, 2027, she would need no estimate at all.

</MultipleChoice>

---

## Summary {/* #summary */}

| Tax or Rule | Rate or Threshold | Key Rule |
|---|---|---|
| **Self-employment (SE) tax** | 15.3% (12.4% Social Security up to \$184,500 for 2026 and \$192,300 for 2027; 2.9% Medicare uncapped) | Applies to 92.35% of net SE earnings (minimum \$400); W-2 wages use the SS base first; deduct half of SE tax on Schedule 1; computed per spouse |
| **Additional Medicare tax** | 0.9% over \$250,000 MFJ, \$125,000 MFS, \$200,000 others | Applies to wages and SE income combined; SE losses do not offset wages; no employer match; not deductible |
| **Net investment income tax (NIIT)** | 3.8% over \$250,000 MFJ/QSS, \$125,000 MFS, \$200,000 others | Applies to lesser of net investment income or MAGI over threshold; excludes wages, tax-exempt interest, retirement distributions, and excluded §121 home-sale gain |
| **Kiddie tax** | Parent's marginal rate above 2 × base amount (\$2,700 for 2026; \$2,800 for 2027) | Applies to unearned income of dependent children under 18, age 18, or full-time students ages 19-23 not providing over half their own support; earned income stays at the child's rate |
| **Estimated tax safe harbors** | Lesser of 90% of current-year tax or 100% of prior-year tax (110% if prior-year AGI > \$150,000, or \$75,000 MFS) | Due April 15, June 15, Sept. 15, Jan. 15; no penalty if < \$1,000 owed or \$0 prior-year tax; withholding counts evenly all year; farmers/fishermen use 66 2/3% or 100% (Jan. 15 or file and pay by March 1) |

---

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-REG-00588">

In 2026, Hank, who files single, has no wages. His sole proprietorship reports \$250,000 of net profit on Schedule C, and he receives \$6,000 of dividends. What is Hank's additional Medicare tax for 2026?

- [o] \$278
  > Hank's net earnings from self-employment are \$250,000 × 92.35% = \$230,875, which exceeds the \$200,000 single threshold by \$30,875, and 0.9% × \$30,875 = \$278.
- \$450
  > This skips the 92.35% factor and measures the full \$250,000 of net profit against the threshold. The tax uses net earnings from self-employment, the same figure as Schedule SE.
- \$1,173
  > This applies the 3.8% rate of the net investment income tax. The additional Medicare tax on self-employment income is 0.9%.
- \$2,078
  > This applies the 0.9% rate to all \$230,875 of net earnings. Only the amount above the \$200,000 threshold bears the tax.

The additional Medicare tax on self-employment income starts from the same net earnings as SE tax: \$250,000 × 92.35% = \$230,875. Hank has no wages to use up the \$200,000 single threshold, so \$30,875 is above it, and the tax is \$30,875 × 0.9% = \$278, paid with his return on Form 8959. No employer withholds it, and none of it is part of the deduction for half of SE tax. The dividends are investment income and do not affect this tax.

```drawing
id: FIG-REG-01305
# The 0.9% starts from 92.35% of Hank's profit
text: A bar. Net profit: $250,000: $200,000 (below the threshold), $30,875 (0.9%) and $19,125. The dotted part is the 7.65% that SE earnings leave out.
stack max=250000 Net profit: $250,000
- gray 200000 $200,000 ;; Below the threshold
- green 30875 __$30,875__ ;; 0.9%
- (hatch) 19125 $19,125
small The dotted part is the 7.65% that SE earnings leave out.
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00589">

Tess is a qualifying surviving spouse for 2026. She earns \$240,000 of wages from Panda Industries and receives \$30,000 of interest and dividends, and her modified AGI is \$270,000. What are Tess's additional Medicare tax and her net investment income tax for 2026, respectively?

- \$0; \$760
  > This uses the \$250,000 threshold for both taxes. A qualifying surviving spouse uses \$250,000 for the net investment income tax but \$200,000 for the additional Medicare tax.
- \$0; \$1,140
  > This swaps the two thresholds. The additional Medicare tax uses \$200,000 for a qualifying surviving spouse, and the net investment income tax uses \$250,000.
- [o] \$360; \$760
  > Wages exceed the \$200,000 Medicare threshold by \$40,000 (0.9% is \$360), and MAGI exceeds the \$250,000 NIIT threshold by \$20,000, less than the \$30,000 of investment income (3.8% is \$760).
- \$360; \$1,140
  > This uses the \$200,000 threshold for the net investment income tax. A qualifying surviving spouse uses the \$250,000 joint threshold for that tax.

The two thresholds match except for a qualifying surviving spouse. For the additional Medicare tax she uses \$200,000, so (\$240,000 - \$200,000) × 0.9% = \$360, which Panda withholds. For the net investment income tax she uses \$250,000, so the tax is 3.8% of the lesser of \$30,000 of net investment income or \$270,000 - \$250,000 = \$20,000: 3.8% × \$20,000 = \$760.

```drawing
id: FIG-REG-01306
# A surviving spouse has a different line for each tax
text: Bars to compare. Additional Medicare tax: wages of $240,000: $200,000 (below the line) and $40,000 (0.9%). Net investment income tax: MAGI of $270,000: $250,000 (below the line) and $20,000 (3.8%).
stack max=270000 Additional Medicare tax: wages of $240,000
- gray 200000 $200,000 ;; Below the line
- green 40000 __$40,000__ ;; 0.9%
stack max=270000 Net investment income tax: MAGI of $270,000
- gray 250000 $250,000 ;; Below the line
- green 20000 __$20,000__ ;; 3.8%
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00590">

Finn, age 16, is claimed as a dependent by his parents. In 2026 he earns \$1,000 of wages at a part-time job and receives \$4,000 of interest and dividends. For 2026, the kiddie tax base amount is \$1,350, and a dependent's standard deduction is the greater of \$1,350 or earned income plus \$450. How much of Finn's taxable income is taxed at his own rate?

- \$1,350
  > This leaves out Finn's wages, as if only the second \$1,350 of unearned income were taxed at his rate. Wages are always taxed at the child's own rate.
- [o] \$2,250
  > Taxable income is \$5,000 - \$1,450 = \$3,550. Of that, \$4,000 - \$2,700 = \$1,300 is taxed at the parents' rate, and the other \$2,250 at Finn's own rate.
- \$2,350
  > This uses a \$1,350 standard deduction. With wages, Finn's standard deduction is the greater of \$1,350 or \$1,000 + \$450, which is \$1,450.
- \$3,550
  > This is all of Finn's taxable income. Unearned income above \$2,700 is taxed at his parents' rate under the kiddie tax.

Finn's gross income is \$5,000, and his standard deduction is the greater of \$1,350 or \$1,000 + \$450 = \$1,450, so his taxable income is \$3,550. Unearned income above two times the base amount, \$4,000 - \$2,700 = \$1,300, is taxed at his parents' rate. The rest of his taxable income, \$3,550 - \$1,300 = \$2,250, is taxed at his own rate. The larger standard deduction lowers the income taxed at his rate, not the amount taxed at his parents'.

```drawing
id: FIG-REG-01307
# Finn's own rate gets the middle layer
text: A bar. Finn's wages, interest, and dividends: $5,000: $1,450 (standard deduction), $2,250 (at his own rate) and $1,300 (at his parents' rate).
stack max=5000 Finn's wages, interest, and dividends: $5,000
- (hatch) 1450 $1,450 ;; Standard deduction
- green 2250 __$2,250__ ;; At his own rate
- gray 1300 $1,300 ;; At his parents' rate
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00591">

Iris is self-employed and files single. For 2026 she expects \$14,000 of regular income tax and \$9,000 of self-employment tax, and she has no withholding. Her 2025 return, for a full 12-month year, showed total tax of \$19,000, including self-employment tax, and AGI of \$95,000. What is the smallest total of 2026 estimated tax payments, made in four equal installments by the due dates, that avoids the underpayment penalty?

- \$12,600
  > This applies the 90% safe harbor to the income tax alone. The tax that estimated payments must cover includes self-employment tax.
- [o] \$19,000
  > The required annual payment is the lesser of 90% of the 2026 tax (\$20,700) or 100% of the 2025 tax (\$19,000), with self-employment tax counted in both years.
- \$20,700
  > This is 90% of the current year's tax, including SE tax. The prior-year safe harbor, \$19,000, is lower, and Iris needs to meet only the lower one.
- \$20,900
  > This applies the 110% rule for high-income taxpayers. Iris's 2025 AGI was \$95,000, not more than \$150,000, so 100% of last year's tax is enough.

For the estimated tax rules, a self-employed person's tax includes SE tax (and the additional Medicare and net investment income taxes, if any), because none of it is withheld. Iris's 2026 tax is \$14,000 + \$9,000 = \$23,000, and 90% of it is \$20,700. Her 2025 AGI was not over \$150,000, so the prior-year safe harbor is 100% of \$19,000. The lesser is \$19,000, or \$4,750 by each due date.

```drawing
id: FIG-REG-01308
# Last year's tax is the lower bar to clear
text: Bars to compare. Iris's 2026 tax: $23,000: $14,000 (income tax), $9,000 (self-employment tax) and 90%: $20,700. Her 2025 tax: $19,000 (the smaller safe harbor).
stack max=29000 Iris's 2026 tax: $23,000
- gray 14000 $14,000 ;; Income tax
- dark 9000 $9,000 ;; Self-employment tax
- (mark) 20700 90%: $20,700
stack max=29000 Her 2025 tax
- green 19000 __$19,000__ ;; The smaller safe harbor
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00592">

In October 2026, Gus, a Kodiak Corp. employee with a side business, realizes that his withholding will cover only part of his 2026 tax and that he missed the April, June, and September estimated tax payments. Which of the following steps can avoid the underpayment penalty for the earlier installments as well as the last?

- Making a large estimated tax payment in December
  > An estimated payment counts when it is made. A December payment fills the April shortfall only from December on, so the penalty still runs for the months each earlier installment was short.
- Paying the whole balance due with his return by April 15, 2027
  > Paying with the return is after every installment due date. The penalty is figured separately for each installment that was paid late.
- Making a single estimated payment on January 15, 2027
  > A payment on January 15 is on time only for the fourth installment. The first three were already underpaid when they came due, and the penalty runs on each until it is paid.
- [o] Having Kodiak withhold more tax from his last paychecks
  > Withholding is treated as paid evenly through the year unless the taxpayer elects otherwise, so extra withholding late in the year also covers the earlier installments.

The underpayment penalty is figured installment by installment, so a late estimated payment cannot undo the months that the earlier installments were short. Withholding is different: it is treated as paid in equal parts on each due date, however late in the year it is actually withheld. If Gus raises his withholding enough to meet a safe harbor, the extra amount is spread over all four installments, and no penalty applies.

</MultipleChoice>
