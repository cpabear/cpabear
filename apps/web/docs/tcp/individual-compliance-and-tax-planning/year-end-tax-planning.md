---
uid: tcp-year-end-tax-planning
description: "Project a client's tax, find the marginal rate, and time income and deductions at year end. Free TCP chapter with practice questions."
---

# Year-End Tax Planning

## Introduction {/* #introduction */}

<Picture name="autumn-tax-visit" />

Every fall, tax advisers project their individual clients' income and deductions for the year and look for moves that still have time to work: a December invoice sent in January, a gift made in stock instead of cash, a losing investment sold to offset a gain, an estimated payment sized to avoid a penalty. After December 31, most of the numbers are fixed, so this review is where planning pays.

The TCP blueprint tests this engagement at the **Analysis** skill level: "Review an individual's projected income and expenses prior to year end to determine the tax implications, and provide options to minimize tax liability given a specific planning scenario." It draws on five **Application** tasks from the same content group, each in a specific planning scenario. This chapter covers three of them: "Consider the effect of changing tax rates and legislation on the timing of income and expense items," "Consider the impact of using either itemized deductions or the standard deduction," and "Calculate the potential tax savings when donating noncash property to a charitable organization."

This chapter applies rules taught mostly in [Health Accounts, Deductions, and Estimated Tax](./health-accounts-deductions-and-estimated-tax.md). It covers building the projection and finding the marginal rate a move actually saves, then the first two kinds of moves: timing income and deductions (including changes in the law) and choosing between itemizing and the standard deduction. It closes with a checklist, common traps, a summary, and practice questions. The other moves (investment gains and losses, retirement and health accounts, and paying enough during the year) are in [Year-End Planning for Investments and Retirement](./year-end-planning-for-investments-and-retirement.md), with the blueprint's other two tasks, on estimated payments and on FSAs and HSAs. That chapter ends with a full case that follows one couple from a December projection to a recommended plan. Examples use tax year 2026 amounts (as changed by the One Big Beautiful Bill Act, or OBBBA); where income moves into 2027, the 2027 amounts come from the published 2027 IRS inflation adjustments.

---

## Building the Projection {/* #building-the-projection */}

<Picture name="draft-from-pay-stubs" />

A year-end projection is a draft of the current year's return, prepared while there is still time to change it. It starts from **year-to-date data**: pay stubs, brokerage statements, and the business books through the latest month. Items that arrive evenly, such as a salary, can be annualized; lumpy items, such as a business that bills most of its work in December, need their actual pattern. Next come the **known events** through December 31: remaining paychecks, a scheduled bonus, a closing on a sale, a required minimum distribution. Last are the items that need **judgment**: bonuses not yet set, mutual fund capital gain distributions (funds publish estimates in November and December), and Schedules K-1 that will arrive after the year closes, which the projection estimates from last year's K-1 and what the client knows. Flag each one; a plan that works only if one estimate is right is fragile.

Project the **next year** too, at least roughly. Most moves shift income or deductions between the two years, and a move is worth only the rate difference between them.

| Line | Where the Projection Gets It |
|---|---|
| Wages | Year-to-date pay stub, remaining paychecks, and any bonus estimate |
| Business income | Books to date, plus expected December receipts and payments |
| Interest, dividends, and gains | Statements to date, fund distribution estimates, and planned sales |
| Pass-through income | Prior-year K-1, adjusted for known changes |
| Adjustments to income | Deductible part of self-employment tax; HSA, IRA, and SEP contributions |
| Deductions | Itemized deductions after their limits or the standard deduction, plus deductions allowed either way |
| Taxes | Regular tax with capital gain rates, AMT, self-employment tax, Additional Medicare Tax, NIIT, less credits |
| Payments | Withholding through year end and estimates paid |

The last two lines feed the estimated tax decision in [Year-End Planning for Investments and Retirement](./year-end-planning-for-investments-and-retirement.md#paying-enough-during-the-year).

<MultipleChoice id="MCQ-TCP-00055">

Lee and Robin, both age 62, file jointly. Robin can take \$15,000 from a traditional IRA in December 2026 or January 2027. Without it, their taxable income, all ordinary, is projected at \$205,000 for 2026 and \$90,000 for 2027. For joint filers, the 24% bracket starts at taxable income of \$211,400 for 2026, and the 22% bracket, just above the 12% bracket, starts at \$104,050 for 2027. By how much would waiting until January reduce their total federal income tax for the two years?

- [o] \$1,577
  > In 2026 the distribution would cost \$3,472 (\$6,400 at 22% and \$8,600 at 24%); in 2027 it costs \$1,895 (\$14,050 at 12% and \$950 at 22%).
- \$1,672
  > This taxes all of the 2027 distribution at 12%. Taxable income of \$105,000 passes the end of the 12% bracket, so \$950 is taxed at 22%.
- \$1,800
  > This prices the whole distribution at 24% in 2026 and 12% in 2027. Only the \$8,600 above \$211,400 would reach the 24% bracket.
- \$3,472
  > This is the 2026 tax that waiting avoids. The distribution is still taxed in 2027, so the saving is the difference between the two years' tax on it.

A move between years is worth the difference between the tax it adds in one year and the tax it saves in the other, so both years must be projected. Taken in 2026, the \$15,000 would fill the 22% bracket from \$205,000 to \$211,400 (\$1,408) and put \$8,600 in the 24% bracket (\$2,064), a total of \$3,472. Taken in 2027, it fills the 12% bracket from \$90,000 to \$104,050 (\$1,686) and puts \$950 in the 22% bracket (\$209), a total of \$1,895. Waiting saves \$3,472 - \$1,895 = \$1,577. Because Robin is over 59½, there is no additional tax in either year.

```drawing
id: FIG-TCP-00910
# The same $15,000 fits a lower bracket next year
text: Bars to compare. Taken in 2026, on top of $205,000: $6,400 (22%) and $8,600 (24%). Taken in 2027, on top of $90,000: $14,050 (12%) and $950 (22%). The tax is $3,472 in 2026 or $1,895 in 2027.
stack max=15000 Taken in 2026, on top of $205,000
- gray 6400 $6,400 ;; 22%
- dark 8600 $8,600 ;; 24%
stack max=15000 Taken in 2027, on top of $90,000
- green 14050 $14,050 ;; 12%
- gray 950 $950 ;; 22%
small The tax is $3,472 in 2026 or $1,895 in 2027.
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00056">

On December 5, 2026, a CPA projects Hayden's 2026 income. Hayden's pay stubs show \$88,000 of wages through November, at \$8,000 on the last day of each month, and a \$12,000 bonus will be paid on December 20. Hayden's consulting business shows \$44,000 of profit through November 30 and expects \$30,000 of receipts and \$6,000 of expenses in December. A mutual fund has announced an estimated \$4,000 capital gain distribution for December. Hayden's 2025 total income was \$165,000. What total income should the projection show before adjustments and deductions?

- \$160,000
  > This annualizes the business profit, \$44,000 × 12 ÷ 11 = \$48,000. Business income that arrives unevenly needs its actual December pattern: \$44,000 + \$30,000 - \$6,000.
- \$172,000
  > This uses wages to date and leaves out the December paycheck. The projection adds the remaining paychecks to the year-to-date figure.
- \$176,000
  > This leaves out the fund's estimated distribution. A judgment item still belongs in the projection, flagged as an estimate.
- [o] \$180,000
  > Wages of \$96,000, the \$12,000 bonus, \$68,000 of business profit, and the \$4,000 fund distribution estimate total \$180,000.

The projection builds each line from year-to-date data, known events, and judgment items. Wages are \$88,000 to date plus the December paycheck, \$96,000, and the scheduled bonus adds \$12,000. The business bills unevenly, so instead of annualizing, the projection adds the expected December receipts and expenses to the books: \$44,000 + \$30,000 - \$6,000 = \$68,000. The fund's \$4,000 estimate is a judgment item, included and flagged. The total is \$180,000. The 2025 figure is useful for the safe harbor but not for this projection.

```drawing
id: FIG-TCP-00911
# What has happened, plus what December will bring
text: A table. Wages, To November 30: $88,000; December: $8,000; 2026: $96,000. Bonus, December: 12,000; 2026: 12,000. Business profit, To November 30: 44,000; December: 24,000; 2026: 68,000. Fund distribution, December: 4,000; 2026: 4,000. Total, To November 30: $132,000; December: $48,000; 2026: $180,000.
table Hayden's income | To November 30 | December | 2026
- Wages | $88,000 | $8,000 | $96,000
- Bonus | | 12,000 | 12,000
- Business profit | 44,000 | 24,000 | 68,000
- Fund distribution | | 4,000 | 4,000
- (total) Total | $132,000 | $48,000 | $180,000
[phone]
table Income | So far | December
- Wages | $88,000 | $8,000
- Bonus | | 12,000
- Business | 44,000 | 24,000
- Fund | | 4,000
- (total) $180,000 | $132,000 | $48,000
```

</MultipleChoice>

---

## The Marginal Rate That Matters {/* #the-marginal-rate-that-matters */}

<Picture name="calculator-tape" />

Every planning move is priced at the **marginal rate**: the tax added by the next dollar of income, or saved by the next dollar of deduction. The bracket rate is the starting point, but many benefits shrink as income rises and some taxes switch on above a threshold, so one more dollar of income can also cost part of a deduction or move another dollar into a higher-rate band. The **effective marginal rate** is the change in total tax divided by the change in income. The reliable way to find it is to run the projection twice, with and without the extra income.

The interactions that come up most often (2026 amounts for a joint return):

| Item | Where It Applies | Effect of Each Extra \$1,000 of Income |
|---|---|---|
| SALT cap phase-down | MAGI over \$505,000, until the cap reaches \$10,000 | Cuts the SALT deduction by \$300 |
| Senior deduction | MAGI over \$150,000 | Cuts each qualifying spouse's \$6,000 deduction by \$60 |
| Tips and overtime deductions | MAGI over \$300,000 | Cuts each deduction by \$100 |
| Child tax credit | MAGI over \$400,000 | Cuts the credit by \$50 |
| QBI deduction | Taxable income from \$403,500 to \$553,500 | Phases in the wage and property limits, or phases out a specified service business |
| NIIT | MAGI over \$250,000 | Adds \$38 on investment income, or on any income while MAGI above the threshold is less than net investment income |
| 0% capital gain band | Taxable income up to \$98,900 | Can push \$1,000 of long-term gain from 0% to 15%, adding \$150 |
| 15% capital gain band | Taxable income over \$613,700 | Can push \$1,000 of gain from 15% to 20%, adding \$50 |
| AMT exemption | AMTI over \$1,000,000 | Cuts the exemption by \$500 when AMT applies |
| Rental loss allowance | MAGI from \$100,000 to \$150,000 | Suspends \$500 of rental loss until a later year |

The rules behind these lines are in [Deductions After OBBBA](./health-accounts-deductions-and-estimated-tax.md#deductions-after-obbba), REG's [QBI deduction](../../reg/taxation-of-individuals/adjustments-and-deductions.md#qualified-business-income-qbi-deduction) and [NIIT](../../reg/taxation-of-individuals/other-individual-taxes.md#net-investment-income-tax-niit) sections, and [Passive Activity and At-Risk Loss Limitations](../passive-activity-and-at-risk-loss-limitations/passive-activity-and-at-risk-loss-limitations.md).

> **Example:** In 2026, Robin and Lee file jointly with \$580,000 of MAGI from wages and pensions and no investment income. They pay \$45,000 of state and local taxes and \$30,000 of mortgage interest. Lee is weighing a \$10,000 Roth conversion.
>
> | Item | Without Conversion | With Conversion |
> |---|---:|---:|
> | MAGI | \$580,000 | \$590,000 |
> | SALT cap after the phase-down | \$17,900 | \$14,900 |
> | Itemized deductions | \$47,900 | \$44,900 |
> | Taxable income | \$532,100 | \$545,100 |
> | Regular tax | \$123,774 | \$128,324 |
>
> The conversion also takes away \$3,000 of SALT deduction (30% of \$10,000), so taxable income rises by \$13,000 and tax by \$4,550: an effective rate of **45.5%** in the 35% bracket (35% × 1.3). The zone runs from \$505,000 of MAGI to about \$606,333, where the cap bottoms out at \$10,000. Lee should convert in a year when MAGI is outside it.

```drawing
id: FIG-TCP-00013
# Lee's conversion is really taxed at 45.5%
text: The tax on Lee's $10,000 Roth conversion is $4,550, or 45.5% of it, though the bracket is 35%. Of that, $3,500 is 35% of the $10,000 converted, and $1,050 is 35% of the $3,000 of SALT deduction that the conversion takes away.
stack max=4550 Tax on the $10,000 conversion: $4,550
- gray 3500 $3,500 ;; 35% of the $10,000
- green 1050 $1,050 ;; 35% of $3,000 // of lost SALT
```

Long-term gains stack on top of ordinary income, so more ordinary income can also push a gain into a higher band. The client then pays twice on the same dollar: once on the income, and once on the gain that it moves.

> **Example:** In 2026, Sidney, who is single, has taxable income of \$49,450: \$39,450 of ordinary income and a \$10,000 long-term gain. For a single filer, the 0% band ends at exactly \$49,450, so the whole gain is taxed at 0%. Then Sidney cashes a certificate of deposit that pays \$5,000 of interest. The interest is taxed at 12%, or \$600, and it moves \$5,000 of the gain into the 15% band, which adds \$750. The \$5,000 costs \$1,350, an effective rate of **27%** in the 12% bracket.

```drawing
id: FIG-TCP-01157
# The interest pushes half of the gain out of the 0% band
text: Sidney's taxable income before and after $5,000 of interest. Before, $39,450 of ordinary income and a $10,000 gain, all taxed at 0%. After, $44,450 of ordinary income, $5,000 of gain at 0%, and $5,000 of gain at 15%.
stack max=54450 Before the interest: $49,450
- gray 39450 $39,450 ;; Ordinary income
- green 10000 $10,000 ;; Gain at 0%
stack max=54450 After the interest: $54,450
- gray 44450 $44,450 ;; Ordinary income
- green 5000 $5,000 ;; At 0%
- dark 5000 $5,000 ;; At 15%
```

<MultipleChoice id="MCQ-TCP-00057">

Casey and Jo file jointly with 2026 MAGI of \$520,000, all from wages and pensions. They itemize, paying \$50,000 of state and local taxes and \$30,000 of mortgage interest, and owe no AMT. The 2026 SALT cap is \$40,400, reduced by 30% of MAGI above \$505,000, and the 32% bracket for joint filers runs from taxable income of \$403,550 to \$512,450. How much 2026 federal income tax would converting \$20,000 of a traditional IRA to a Roth IRA add?

- \$4,480
  > This subtracts the \$6,000 of lost SALT deduction from the conversion instead of adding it, so it taxes only \$14,000. Losing a deduction raises taxable income.
- \$6,400
  > This prices the conversion at the 32% bracket rate alone. The conversion also lowers the SALT cap by 30% × \$20,000 = \$6,000, which adds to taxable income.
- [o] \$8,320
  > Taxable income rises by the \$20,000 conversion plus the \$6,000 of SALT deduction it takes away, \$26,000, all in the 32% bracket.
- \$9,080
  > This adds 3.8% NIIT on the conversion. IRA distributions are not net investment income, and the couple has no investment income for the NIIT to reach.

Before the conversion, the SALT cap is \$40,400 - 30% × \$15,000 = \$35,900, and taxable income is \$520,000 - \$35,900 - \$30,000 = \$454,100. With the conversion, MAGI is \$540,000, the cap is \$40,400 - 30% × \$35,000 = \$29,900, and taxable income is \$480,100. Taxable income rises by \$26,000, all within the 32% bracket, so tax rises by \$8,320: an effective rate of 41.6% (32% × 1.3) on the \$20,000 converted.

```drawing
id: FIG-TCP-00912
# Every dollar converted also cuts the SALT cap by 30 cents
text: The 2026 SALT cap by MAGI. It is $40,400 up to $505,000 of MAGI and falls 30 cents for each dollar above that. At $520,000, before the conversion, it is $35,900. At $540,000, after it, it is $29,900, so Casey and Jo lose $6,000 of deduction.
chart h=460 x=495..550 y=20..50:10 $ xt="505 $505, 520 $520, 540 $540" right=40
- line green 495,40.4 505,40.4 550,26.9
- dot dark 520,35.9 at=521.5,40.5 ;; Before: $35.9
- dot dark 540,29.9 at=540.5,35 ;; After: $29.9
small The SALT cap by MAGI, in thousands. Taxable income rises by $20,000 and the lost $6,000.
[phone]
chart h=460 x=495..550 y=20..50:10 $ xt="505 $505, 520 $520, 540 $540" right=40
- line green 495,40.4 505,40.4 550,26.9
- dot dark 520,35.9 at=521.5,41.5 ;; Before: $35.9
- dot dark 540,29.9 at=520,25.5 ;; After: $29.9
small The SALT cap by MAGI, in thousands. Taxable income rises by $20,000 and the lost $6,000.
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00058">

In 2026, Dana, who files as single and takes the \$16,100 standard deduction, has no passive income and a \$30,000 loss on a rental house that Dana actively participates in managing. Dana's MAGI before the rental loss is \$95,000. The 22% bracket for single filers runs from taxable income of \$50,400 to \$105,700. How much 2026 federal income tax would a \$10,000 bonus add?

- \$2,200
  > This prices the bonus at the 22% bracket rate alone. The bonus also shrinks the rental loss allowance, which adds to taxable income.
- [o] \$2,750
  > The bonus lifts MAGI to \$105,000, so the \$25,000 allowance falls by 50% × \$5,000 = \$2,500. Taxable income rises by \$12,500, all at 22%.
- \$3,300
  > This reduces the allowance by 50% of the whole bonus. The phase-out starts at \$100,000 of MAGI, so only the \$5,000 above that point counts.
- \$4,400
  > This cuts the allowance by a full dollar for each dollar of bonus. The allowance falls by 50 cents per dollar, and only for MAGI above \$100,000.

Before the bonus, Dana's MAGI is under \$100,000, so the full \$25,000 allowance applies: taxable income is \$95,000 - \$25,000 - \$16,100 = \$53,900, and \$5,000 of the loss is suspended. With the bonus, MAGI is \$105,000, the allowance is \$25,000 - \$2,500 = \$22,500, and taxable income is \$105,000 - \$22,500 - \$16,100 = \$66,400. Taxable income rises by \$12,500, all in the 22% bracket, so tax rises by \$2,750: an effective rate of 27.5% on the bonus. The extra \$2,500 of suspended loss is not lost, but it waits for passive income or a sale of the house.

```drawing
id: FIG-TCP-00913
# The bonus also shrinks the rental loss Dana can use
text: A table. MAGI before the rental loss, No bonus: $95,000; With the bonus: $105,000. Rental loss allowed, No bonus: (25,000); With the bonus: (22,500). Standard deduction, No bonus: (16,100); With the bonus: (16,100). Taxable income, No bonus: $53,900; With the bonus: $66,400. Up $12,500 for a $10,000 bonus.
table | No bonus | With the bonus
- MAGI before the rental loss | $95,000 | $105,000
- Rental loss allowed | (25,000) | __(22,500)__
- Standard deduction | (16,100) | (16,100)
- (total) Taxable income | $53,900 | $66,400
small Up $12,500 for a $10,000 bonus.
[phone]
table | No bonus | Bonus
- MAGI | $95,000 | $105,000
- Rental loss | (25,000) | __(22,500)__
- Standard deduction | (16,100) | (16,100)
- (total) Taxable | $53,900 | $66,400
small Up $12,500 for a $10,000 bonus.
```

</MultipleChoice>

### Social Security Benefits and the Marginal Rate {/* #social-security-benefits-and-the-marginal-rate */}

<Picture name="retiree-and-the-bump" />

For a retiree who collects Social Security, the bracket rate can understate the cost of other income by almost half. Benefits become taxable as **provisional income** (AGI before the benefits, plus tax-exempt interest, plus half of the benefits) rises past two base amounts that are fixed by statute and not indexed: \$32,000 and \$44,000 on a joint return, and \$25,000 and \$34,000 for a single filer. Between the two base amounts, each extra dollar of other income makes 50 cents of benefits taxable. Above the second, it makes 85 cents taxable, until 85% of the benefits is taxable; the full computation is in REG's [Retirement Income and Social Security](../../reg/taxation-of-individuals/gross-income.md#retirement-income-and-social-security). In that 85% zone, a dollar of IRA income adds \$1.85 of taxable income, so the 12% bracket costs 22.2% and the 22% bracket costs 40.7%.

> **Example:** Jules, who is 63 and single, receives \$30,000 of Social Security benefits and \$30,000 of pension income.
>
> 1. **Provisional income:** \$30,000 + \$15,000 = \$45,000
> 2. **85% of the excess over \$34,000:** 85% × (\$45,000 - \$34,000) = \$9,350
> 3. **Plus the smaller of half the benefits or \$4,500:** \$9,350 + \$4,500 = \$13,850 of taxable benefits
>
> Then Jules takes a \$1,000 IRA distribution:
>
> 1. **Provisional income:** \$45,000 + \$1,000 = \$46,000
> 2. **Taxable benefits:** 85% × (\$46,000 - \$34,000) + \$4,500 = \$14,700, which is \$850 more
> 3. **Increase in taxable income:** \$1,000 + \$850 = \$1,850
> 4. **Cost in the 12% bracket:** 12% × \$1,850 = **\$222**

```drawing
id: FIG-TCP-00014
# In the 12% bracket, a dollar can cost 22.2%
text: A step chart of what one more dollar of other income costs a single retiree in the 12% bracket, by provisional income. Up to $25,000, the cost is 12%. From $25,000 to $34,000, where each dollar makes 50 cents of benefits taxable, it is 18%. Above $34,000, where each dollar makes 85 cents taxable, it is 22.2%, until 85% of the benefits is taxable and the cost falls back to 12%. Jules, at $45,000, is in the 22.2% zone.
chart h=440 left=100 x=15..75 y=0..30:10 % xt="25 $25, 34 $34, 45 $45" right=30
- line green 15,12 25,12 25,18 34,18 34,22.2 60,22.2 60,12 75,12
- dot dark 45,22.2 at=42,25 ;; Jules, 22.2%
- note 17,14 ;; 12%
- note 27.5,20 ;; 18%
- note 66,14 ;; 12%
small Provisional income, in thousands
[phone]
chart h=440 left=100 x=15..75 y=0..30:10 % xt="25 $25, 34 $34, 45 $45" right=20
- line green 15,12 25,12 25,18 34,18 34,22.2 60,22.2 60,12 75,12
- dot dark 45,22.2 at=33,25 ;; Jules, 22.2%
- note 16,14 ;; 12%
- note 26,20 ;; 18%
- note 64,14 ;; 12%
small Provisional income, in thousands
```

Tax-exempt interest counts in provisional income, so moving savings into municipal bonds does not take a retiree out of the zone. Income that provisional income leaves out does, such as withdrawals from a Roth IRA, and a Roth conversion made in the years before benefits begin avoids the extra layer altogether. Once 85% of the benefits is taxable, the layer disappears and the next dollar costs only the bracket rate.

So the same \$1,000 has three prices for Jules, by where it comes from:

| Source of \$1,000 | Added to Taxable Income | Tax at 12% |
|---|---:|---:|
| Traditional IRA | \$1,850 | \$222 |
| Tax-exempt interest | \$850 | \$102 |
| Roth IRA (qualified distribution) | \$0 | \$0 |

<MultipleChoice id="MCQ-TCP-00059">

In 2026, Terry, who is 63 and files as single, receives \$24,000 of Social Security benefits, \$28,000 of taxable pension income, and \$2,000 of interest on municipal bonds. Terry takes the standard deduction and is in the 12% bracket, which Terry would not leave. For a single filer, the base amounts for taxing benefits are \$25,000 and \$34,000. Terry is considering a \$5,000 traditional IRA distribution in December. How much federal income tax would the distribution add for 2026?

- \$510
  > This counts only the \$4,250 of benefits the distribution makes taxable. The \$5,000 distribution is itself taxable income too.
- \$600
  > This prices the distribution at the 12% bracket rate alone. It also raises provisional income, which makes 85 cents of benefits taxable for each dollar distributed.
- \$900
  > This makes 50 cents of benefits taxable per dollar, the rate between the base amounts. Terry's provisional income is already above \$34,000, so each dollar makes 85 cents taxable.
- [o] \$1,110
  > Taxable income rises by the \$5,000 distribution plus \$4,250 of newly taxable benefits, \$9,250, all at 12%.

Before the distribution, provisional income is \$28,000 + \$2,000 + \$12,000 = \$42,000, and the taxable benefits are 85% × (\$42,000 - \$34,000) + \$4,500 = \$11,300. With it, provisional income is \$47,000 and the taxable benefits are 85% × \$13,000 + \$4,500 = \$15,550, still less than 85% of the benefits (\$20,400). Taxable income rises by \$5,000 + \$4,250 = \$9,250, and tax by 12% × \$9,250 = \$1,110, an effective rate of 22.2%. The municipal bond interest is not taxable, but it counts in provisional income.

```drawing
id: FIG-TCP-00914
# A $5,000 distribution makes $9,250 taxable
text: A bar. Terry's taxable income rises by $9,250: $5,000 (the distribution) and $4,250 (benefits: 85 cents for each dollar).
stack max=9250 Terry's taxable income rises by $9,250
- gray 5000 $5,000 ;; The distribution
- green 4250 $4,250 ;; Benefits: 85 cents // for each dollar
```

</MultipleChoice>

---

## Timing Income and Deductions {/* #timing-income-and-deductions */}

<Picture name="weigh-dates" />

The basic principle is to recognize income in the year it will be taxed at the lower effective rate and to take deductions in the year they save the most. When the rates are the same, deferring income and accelerating deductions still wins, because tax paid a year later costs less in present-value terms.

| Move | When It Helps |
|---|---|
| **Defer income** (delay billing, use an installment sale, postpone a sale of appreciated property) | The client expects a lower rate next year, or deferral keeps MAGI below a phase-out |
| **Accelerate income** (exercise options, sell appreciated property, convert to a Roth IRA) | The client expects a higher rate next year, or this year has unusually large deductions or losses |
| **Accelerate deductions** (prepay deductible expenses, bunch charitable gifts) | This year's rate is higher, or a deduction is scheduled to shrink |
| **Defer deductions** | Next year's rate will be higher, or next year is the year the client will itemize |

<Picture name="promotion-next-year" />

The reverse moves are right more often than people expect. A client who expects a **higher rate next year** (a promotion, a spouse returning to work, the end of start-up losses) should pull income into this year and push deductions into the next. So should a surviving spouse: the survivor files jointly for the year of death, then as single (or as a qualifying surviving spouse for two years only with a dependent child), with brackets about half as wide. A **phase-out** can point either way, and some benefits fall in steps: the car loan interest deduction falls by \$200 for each \$1,000 or part of \$1,000 of MAGI over the threshold, so the first dollar over a step costs the whole step.

> **Example:** A couple files jointly, itemizes, and pays \$45,000 of state and local taxes a year. They expect MAGI of \$530,000 in 2026 and \$490,000 in 2027, and the 32% bracket in both years. They want to take \$10,000 from a traditional IRA. The brackets say that the year does not matter, but the phase-outs say that it does. In 2026, each dollar also takes away 30 cents of the SALT cap, so the rate is 32% × 1.3 = 41.6%, and the tax is \$4,160. In 2027, they are under the phase-down's threshold, and the tax is \$3,200. They should wait.

Tax is not the only thing to weigh. A client who puts off a sale of stock for a lower rate also takes the risk that the price falls. With shares worth \$60,000 and a \$20,000 short-term gain, waiting for a 12% rate instead of 24% saves \$2,400, but a 10% drop in the price loses \$6,000. Look at the holding period too: once the shares have been held more than one year, the gain is long-term, and the rate falls again, to 0% or 15% for most clients.

The **AMT** reverses the usual logic too. State and local taxes and the standard deduction are not deductible for AMT, so prepaying state taxes in an AMT year saves nothing, while income accelerated into an AMT year may be taxed at only 26% or 28%. Since OBBBA doubled the speed of the exemption phase-out starting in 2026, the usual trigger is a large incentive stock option exercise; see [Alternative Minimum Tax (AMT)](./individual-compliance-and-tax-planning.md#alternative-minimum-tax-amt).

Timing must also follow the cash method. Income is taxed when actually or [constructively received](../../reg/taxation-of-individuals/gross-income.md#constructive-receipt), so a sole proprietor may wait until January to send an invoice but cannot refuse a check offered in December. A deduction counts when paid, including a check mailed or a credit card charge made by December 31. Property tax is deductible only once assessed, and a December payment of the fourth-quarter state estimate is deductible this year if the client reasonably expects to owe the tax.

```drawing
id: FIG-TCP-00015
# A higher rate next year turns both moves around
text: Four arrows between this year, at the left, and next year, at the right. If next year's rate is the same or lower, income waits for next year and deductions move up to this year. If next year's rate is higher, income moves up to this year and deductions wait for next year.
svg h=510
<text x="0" y="34" font-weight="500">If next year's rate is the same or lower</text>
<arrow x="0" y="58" width="1680" class="green" text="Income waits for next year" />
<arrow x="0" y="158" width="1680" way="back" class="gray" text="Deductions move up to this year" />
<text x="0" y="308" font-weight="500">If next year's rate is higher</text>
<arrow x="0" y="332" width="1680" way="back" class="green" text="Income moves up to this year" />
<arrow x="0" y="432" width="1680" class="gray" text="Deductions wait for next year" />
[phone]
svg h=510 w=760
<text x="0" y="34" font-weight="500">If next year's rate is the same or lower</text>
<arrow x="0" y="58" width="760" class="green" text="Income waits" />
<arrow x="0" y="158" width="760" way="back" class="gray" text="Deductions move up" />
<text x="0" y="308" font-weight="500">If next year's rate is higher</text>
<arrow x="0" y="332" width="760" way="back" class="green" text="Income moves up" />
<arrow x="0" y="432" width="760" class="gray" text="Deductions wait" />
```

<MultipleChoice id="MCQ-TCP-00060">

Quinn, a cash-method sole proprietor, finishes \$30,000 of work for customers in December 2026 and has not yet billed it. Quinn expects a higher marginal rate in 2026 than in 2027. Which of the following steps defers the \$30,000 of income to 2027?

- Holding customers' December checks and depositing them in January
  > A cash-method taxpayer has income when payment is received. A check received in December is December income, whenever it is deposited.
- Asking customers who offer to pay in December to pay in January
  > Under the constructive receipt doctrine, income that is available to Quinn without restriction is taxed when it is available. Quinn cannot turn down a December payment to move the income.
- Having customers pay Quinn's bookkeeper, who deposits the money in January
  > Payment to Quinn's agent is payment to Quinn. The income is received in December, when the bookkeeper receives it.
- [o] Waiting until January 2, 2027, to send the invoices for the work
  > A cash-method taxpayer may choose when to bill. Customers who are not billed until January will not pay before then, so the income is received in 2027.

A cash-method sole proprietor reports income when it is actually or constructively received. Quinn can control the timing only before payment is available: billing in January defers the income because customers have nothing to pay until then. Once a customer pays or offers to pay, the income belongs to that year, whether Quinn holds the check, turns the payment down, or has an agent collect it.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00061">

In 2026, Kai, who files as single, pays \$3,000 of interest on a 2025 car loan that qualifies for the car loan interest deduction, which is reduced by \$200 for each \$1,000, or part of \$1,000, of MAGI over \$100,000. Kai's projected MAGI is \$101,200, including a \$1,500 short-term gain on stock to be sold in December. By how much would postponing the sale until January 2027 reduce Kai's 2026 taxable income?

- \$1,500
  > This counts only the gain that moves to 2027. Postponing the sale also brings MAGI under \$100,000 and restores the \$400 of car loan interest deduction that the phase-out would take.
- \$1,700
  > This rounds the \$1,200 of MAGI over \$100,000 down to one \$1,000 step. The reduction applies for each \$1,000 or part of \$1,000, so the \$200 left over is a second step.
- \$1,740
  > This reduces the deduction in proportion, 20% of \$1,200. The reduction comes in whole \$200 steps, one for each \$1,000 or part of \$1,000.
- [o] \$1,900
  > With the sale, MAGI exceeds \$100,000 by \$1,200, two steps, so the deduction falls by \$400. Postponing removes the \$1,500 gain and restores the \$400.

With the December sale, Kai's MAGI is \$1,200 over the threshold. That is one full \$1,000 and part of another, so the deduction falls by 2 × \$200 = \$400, to \$2,600. Without the sale, MAGI is \$99,700 and the full \$3,000 is deductible. Postponing the sale lowers 2026 taxable income by the \$1,500 gain plus the \$400 of restored deduction, \$1,900. Because the phase-out falls in steps, the first dollar of each \$1,000 band costs a whole \$200 of deduction, and a small deferral can save far more than its own tax.

```drawing
id: FIG-TCP-00915
# The deduction falls in steps, and Kai is two steps down
text: Kai's car loan interest deduction by MAGI, as steps. It is $3,000 up to $100,000 of MAGI, $2,800 up to $101,000, and $2,600 up to $102,000. Without the December sale, MAGI is $99,700 and the deduction is $3,000. With it, MAGI is $101,200 and the deduction is $2,600.
chart h=460 x=99..103 y=2000..3500:500 $ xt="100 $100, 101 $101, 102 $102" right=40
- line green 99,3000 100,3000 100,2800 101,2800 101,2600 102,2600 102,2400 103,2400
- dot dark 99.7,3000 at=99.2,3220 ;; January sale
- dot dark 101.2,2600 at=101.3,2860 ;; December sale
small The deduction by MAGI in thousands
```

</MultipleChoice>

### Changing Tax Law {/* #changing-tax-law */}

<Picture name="law-books" />

The biggest recent change removed a deadline. Before OBBBA, the individual provisions of the Tax Cuts and Jobs Act (TCJA) were set to expire after 2025, and planners pulled income into 2025 to beat expected rate increases. OBBBA made the brackets, the larger standard deduction, and the larger AMT exemption permanent, so that cliff is gone. The scheduled changes still in the law are narrower:

- **Temporary deductions.** The tips, overtime, car loan interest, and senior deductions apply for 2025 through 2028 only (see [Temporary Deductions for 2025-2028](./health-accounts-deductions-and-estimated-tax.md#temporary-deductions-for-2025-2028)). Income deferred past 2028 no longer costs part of one of them, but tips and overtime earned after 2028 are fully taxable.
- **SALT cap.** The cap is \$40,000 for 2025 and \$40,400 for 2026 and rises 1% a year through 2029, as does the phase-down threshold (\$505,000 for 2026). For 2030 and later it falls back to \$10,000 with no phase-down, so a deductible tax payment is worth more before then. For example, a couple under the phase-down threshold that owes \$24,000 of state tax for 2029, and has no other state or local tax, can deduct all of it if they pay by December 31, 2029. If they pay in January 2030, they deduct \$10,000, and the other \$14,000 is lost.
- **Charitable gifts starting in 2026.** Itemized gifts are deductible only above 0.5% of the contribution base (generally AGI), and non-itemizers can deduct up to \$1,000 (\$2,000 joint) of cash gifts to public charities, but not gifts to donor-advised funds. Many planners accelerated gifts into 2025 to beat the floor. Because the floor now applies in every itemizing year, bunching gifts into fewer years has become more attractive.
- **The 2/37 limit starting in 2026.** In the 37% bracket, itemized deductions are reduced so that each dollar saves about 35 cents (see [Itemized Deductions](./health-accounts-deductions-and-estimated-tax.md#itemized-deductions)). The limit is permanent, so it mostly changes a deduction's value rather than its timing.
- **Clean energy credits.** The §25C and §25D credits ended after 2025, and the clean vehicle credits ended for vehicles acquired after September 30, 2025 (see [Energy Credits That Have Ended](../../reg/taxation-of-individuals/tax-computation-and-credits.md#energy-credits-that-have-ended)).

```drawing
id: FIG-TCP-00016
# Two breaks run out, and two limits stay
text: The years 2025 to 2030. The tips, overtime, car loan interest, and senior deductions run from 2025 through 2028. The higher SALT cap runs from 2025 through 2029 and falls back to $10,000 in 2030. The floor under charitable gifts and the 2/37 limit begin in 2026 and have no end date.
timeline 0..6 pad=0
- year gray 0..1 2025
- year gray 1..2 2026
- year gray 2..3 2027
- year gray 3..4 2028
- year gray 4..5 2029
- year gray 5..6 2030
- span green row=1 0..4 Tips, overtime, car loan, and senior deductions
- span green row=2 0..5 The higher SALT cap
- span gray row=3 1..6 Charitable floor and 2/37 limit, with no end
[phone]
svg h=470 w=760
<text x="0" y="32">Tips, overtime, car loans, and seniors</text><bar x="0" y="48" width="500" class="green" />
<text x="0" y="172">The higher SALT cap</text><bar x="0" y="188" width="627" class="green" />
<text x="127" y="312">Charitable floor and 2/37 limit</text><bar x="127" y="328" width="633" class="gray" />
<text x="0" y="452" class="ax">2025</text><text x="380" y="452" class="ax">2028</text><text x="507" y="452" class="ax">2029</text><text x="634" y="452" class="ax">2030</text>
```

<Picture name="house-storm" />

A few provisions take effect after 2026 and, under the AICPA's six-month rule, are tested later. The new credit of up to \$1,700 for contributions to scholarship granting organizations applies to tax years ending after December 31, 2026, so it should not be eligible for testing before July 1, 2027 (in practice July 12, 2027, after the testing pause). Laws enacted after OBBBA follow the same rule. P.L. 119-108, signed September 11, 2026, lets a taxpayer deduct a **qualified disaster loss** (from a major disaster whose incident period began between December 28, 2019 and December 31, 2026) without itemizing, after a \$500 floor per event and with no 10%-of-AGI floor. It should become eligible for testing on April 1, 2027; see [Casualty and Theft Losses](../../reg/taxation-of-individuals/adjustments-and-deductions.md#casualty-and-theft-losses) in REG.

<MultipleChoice id="MCQ-TCP-00062">

Taylor, a nurse who earns qualified overtime pay, itemizes every year, pays about \$25,000 of state income and property taxes a year, and has MAGI well below the SALT phase-down threshold. Taylor expects to stay in the same bracket for many years. Which of the following timing moves does a change scheduled in current law favor?

- Delaying a December 2026 cash gift to January 2027 to avoid the 0.5% floor
  > The 0.5% floor on itemized charitable gifts is permanent. It applies in 2027 just as in 2026, so delaying the gift avoids nothing.
- Deferring qualified overtime pay from December 2028 into January 2029
  > The overtime deduction applies only for 2025 through 2028. Overtime received in 2029 is fully taxable, so deferring it would lose the deduction.
- Paying deductible expenses before the 2/37 limit starts in 2027
  > The 2/37 limit started in 2026, is permanent, and applies only in the 37% bracket. It gives no reason to move deductions out of 2027.
- [o] Paying the last 2029 state estimate in December 2029, not January 2030
  > The SALT cap stays above \$40,000 through 2029 and falls back to \$10,000 in 2030. A payment made in December 2029 is deductible in 2029, when Taylor's \$25,000 of taxes fits under the cap.

Under current law, the SALT cap rises 1% a year from \$40,000 in 2025 through 2029, then falls back to \$10,000 for 2030 and later. Taylor's taxes fit under the cap through 2029, but after that only \$10,000 a year is deductible, so a state tax payment is worth more in 2029 than in 2030. A cash-method taxpayer deducts a fourth-quarter state estimate paid in December if the tax is reasonably expected to be owed. The 0.5% floor and the 2/37 limit are permanent, and the end of the overtime deduction after 2028 favors receiving overtime pay before 2029, not after.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00063">

Kim, who itemizes, will be in the 24% bracket for 2026 and far into the 37% bracket for 2027, when taxable income plus itemized deductions will exceed the start of that bracket by more than the itemized deductions. Kim plans an additional \$10,000 cash gift to a public charity. Other gifts exceed the 0.5% floor in both years, and no percentage-of-AGI limit or AMT applies. By how much would giving in January 2027 rather than December 2026 reduce Kim's total federal income tax for the two years?

- [o] \$1,100
  > In 2027 the 2/37 limit trims the deduction to \$9,459, which saves \$3,500 at 37%; in 2026 the gift would save \$2,400 at 24%.
- \$1,230
  > This applies the 2/37 limit in 2026 as well. The limit applies only to taxpayers in the 37% bracket, so in 2026 the gift would save the full \$2,400.
- \$1,300
  > This prices the 2027 gift at the full 37%. The 2/37 limit reduces each dollar of itemized deductions so that it saves about 35 cents.
- \$3,500
  > This counts only the 2027 saving. Giving in 2026 would have saved \$2,400, so waiting gains only the difference.

Kim's rate rises sharply in 2027, so the gift is worth more then, but less than the 37% rate suggests. Because Kim's itemized deductions are the smaller of the two amounts in the 2/37 formula, the extra \$10,000 increases the reduction by 2/37 × \$10,000 = \$541. The net \$9,459 of deduction saves 37% × \$9,459 = \$3,500, which is 35% of the gift. In 2026 the gift would save 24% × \$10,000 = \$2,400. Waiting saves \$3,500 - \$2,400 = \$1,100 over the two years.

```drawing
id: FIG-TCP-00916
# In the 37% bracket, the gift saves 35%
text: Bars to compare. Given in December 2026: saves $2,400: $2,400 (24%). Given in January 2027: saves $3,500: $3,500 (35%) and $200 (the 2/37 limit).
stack max=3700 Given in December 2026: saves $2,400
- gray 2400 $2,400 ;; 24%
stack max=3700 Given in January 2027: saves $3,500
- green 3500 $3,500 ;; 35%
- (hatch) 200 $200 ;; The 2/37 // limit
```

</MultipleChoice>

### Prepaid Interest and Points {/* #prepaid-interest-and-points */}

<Picture name="house" />

Mortgage interest looks like an easy deduction to accelerate, but only a little of it can be moved. A cash-method taxpayer who pays interest in advance deducts it over the periods it covers (§461(g)), so paying next year's interest in December earns no deduction this year. Mortgage interest is paid in arrears, though: the payment due January 1 covers the interest for December. Paying the January installment by December 31 therefore moves one month of interest into this year, once. Any payment that covers January or later interest is prepaid and stays in next year.

Points are prepaid interest too, deducted over the life of the loan, with one exception. Points on a loan to buy, build, or improve the taxpayer's principal residence, secured by that home, are deductible in full in the year paid, if paying points is an established practice in the area and the amount is no more than is generally charged there. Points on a refinance or on a loan for a second home are spread over the loan's term (except the part of a refinance used to improve the main home). Points on a home equity loan used for anything other than buying, building, or improving the home are not deductible at all, because its interest is not qualified residence interest. All of this matters only to a client who itemizes.

> **Example:** Corey's monthly mortgage payment of \$2,500 is due on the first of the month. On December 20, 2026, Corey pays the January 1, 2027, installment, which includes \$1,800 of interest for December 2026 and \$700 of principal. Corey deducts the \$1,800 in 2026. If Corey also paid the February 1 installment early, its \$1,795 of interest for January 2027 would still be deductible only in 2027.

<MultipleChoice id="MCQ-TCP-00064">

Bailey, who itemizes, paid the 12 monthly installments on a home purchase mortgage, within the debt limit, on their due dates, January 1 through December 1, 2026. They included \$21,600 of interest, of which \$1,850 was for December 2025. On December 28, 2026, Bailey also paid the installments due January 1 and February 1, 2027. The January installment includes \$1,820 of interest for December 2026, and the February installment \$1,815 for January 2027. What amount of mortgage interest may Bailey deduct for 2026?

- \$21,570
  > This counts interest for the periods in 2026, as an accrual-method taxpayer would. Under the cash method, the December 2025 interest paid in January 2026 is deductible in 2026, the year it was paid.
- \$21,600
  > This counts only the payments made on their due dates. The January installment, paid on December 28, includes \$1,820 of interest for December 2026, which is not prepaid.
- [o] \$23,420
  > Bailey deducts the \$21,600 paid during the year plus the \$1,820 of December 2026 interest paid on December 28. The January 2027 interest is prepaid.
- \$25,235
  > This also deducts the \$1,815 of interest for January 2027. Interest paid in advance for a period after the year ends is deductible in the year it covers.

A cash-method taxpayer deducts interest when it is paid, except that prepaid interest is deducted in the period it covers. All 12 payments made in 2026 count, including the \$1,850 of interest for December 2025, because it was paid in 2026 and covered a past period. The January 1, 2027, installment covers interest for December 2026, a period within the year, so its \$1,820 is deductible in 2026. The February 1 installment's \$1,815 covers January 2027 and is deductible in 2027. The 2026 deduction is \$21,600 + \$1,820 = \$23,420; the principal is never deductible.

```drawing
id: FIG-TCP-00917
# What the interest is for decides the last two payments
text: A table. Due January 1 to December 1, 2026, Interest for: December 2025 to November 2026; Deducted in 2026: $21,600. Due January 1, 2027, Interest for: December 2026; Deducted in 2026: 1,820. Due February 1, 2027, Interest for: January 2027; Deducted in 2026: 0. Total, Deducted in 2026: $23,420.
table Paid in 2026 | Interest for | Deducted in 2026
- Due January 1 to December 1, 2026 | December 2025 to November 2026 | $21,600
- Due January 1, 2027 | December 2026 | 1,820
- Due February 1, 2027 | __=yellow January 2027__ | 0
- (total) Total | | $23,420
[phone]
table Due | Interest for | Deduct
- All of 2026 | To November | $21,600
- January 2027 | December | 1,820
- February 2027 | __=yellow January__ | 0
- (total) Total | | $23,420
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00065">

In 2026, Wren, who itemizes, pays points on four loans, each secured by the home it relates to. The points are computed as a percentage of each loan, are customary in the area, and are no more than is generally charged there. Which of the following points may Wren deduct in full for 2026?

- Points on a home equity loan used to buy a car
  > Interest on home equity debt is deductible only when the loan is used to buy, build, or substantially improve the home. Points on a loan used to buy a car are not deductible at all.
- Points on a loan to buy a vacation cabin
  > The deduction in full in the year paid applies only to a loan for the principal residence. Points on a loan for a second home are deducted over the life of the loan.
- Points on a loan to refinance the home Wren lives in
  > Points on a refinance are prepaid interest deducted over the life of the loan, except the part of the proceeds used to improve the home.
- [o] Points on a loan to buy the home Wren lives in
  > Points on a loan to buy the principal residence, secured by it, are deductible in full in the year paid when paying them is customary and the amount is normal for the area.

Points are prepaid interest, so the general rule spreads them over the life of the loan. Section 461(g)(2) makes an exception for points on a loan to buy or improve the taxpayer's principal residence, secured by that home, when paying points is an established practice and the amount is no more than is generally charged in the area: those are deductible in full when paid. Points on a refinance or on a second-home loan are deducted over the loan's term, and points on a home equity loan used to buy a car are not deductible, because the interest on that loan is not qualified residence interest.

</MultipleChoice>

### Deferring a Gain with an Installment Sale {/* #deferring-a-gain-with-an-installment-sale */}

<Picture name="farm-sold-in-december" />

A client who sells property in December does not always report the whole gain this year. When at least one payment arrives after the year of sale, the installment method under §453 applies automatically, unless the seller elects out, and spreads the gain over the years the cash comes in. Each payment of principal is part gain, at the **gross profit percentage**: the gross profit (selling price less adjusted basis) divided by the contract price. A December closing with most of the price due in January moves most of the gain into next year, which helps when next year's rate is lower or when this year's MAGI is near a phase-out or the NIIT threshold. The mechanics are in [Installment Sales (IRC §453)](../property-transactions/gains-and-losses-on-asset-disposition.md#installment-sales-irc-453).

The method has limits. It does not apply to a sale at a loss, to inventory, or to stock or securities traded on an established market, even when a private buyer pays over time; for those, the whole gain is reported in the year of sale. Depreciation recapture is also taxed in the year of sale, whenever the cash arrives (see [Depreciation Recapture Is Never Deferred](../property-transactions/gains-and-losses-on-asset-disposition.md#depreciation-recapture-is-never-deferred)). And the seller takes on the buyer's credit risk, so the tax saved should be weighed against the chance of not being paid.

> **Example:** Frankie owns land held as an investment with a basis of \$100,000 and sells it on December 15, 2026, for \$500,000: \$50,000 at closing and \$450,000 on January 15, 2027. The gross profit percentage is \$400,000 ÷ \$500,000 = 80%, so Frankie reports \$40,000 of gain in 2026 and \$360,000 in 2027.

<MultipleChoice id="MCQ-TCP-00066">

On December 10, 2026, Charlie, who is not a dealer, sells land that Charlie has held as an investment for six years. Charlie's basis in the land is \$240,000, and the price is \$600,000. The buyer pays \$120,000 at closing and the remaining \$480,000 on January 20, 2027. Charlie expects to be in a lower bracket in 2027 and does not elect out of the installment method. How much gain should Charlie report for 2026?

- \$48,000
  > This applies the ratio of basis to price, 40%, to the payment. The part of each payment that is gain is the gross profit percentage, 60%.
- [o] \$72,000
  > The gross profit percentage is \$360,000 ÷ \$600,000 = 60%, and 60% of the \$120,000 received in 2026 is \$72,000.
- \$120,000
  > This treats the whole payment received in 2026 as gain. Each payment is part recovery of basis and part gain, at the gross profit percentage.
- \$360,000
  > This reports the whole gain in the year of sale, as if Charlie had elected out of the installment method or the method did not apply.

The installment method applies automatically when at least one payment is received after the year of sale. The gross profit is \$600,000 - \$240,000 = \$360,000, and with no liabilities assumed the contract price is the \$600,000 selling price, so the gross profit percentage is 60%. Charlie reports 60% × \$120,000 = \$72,000 of gain in 2026 and 60% × \$480,000 = \$288,000 in 2027, when Charlie expects a lower rate.

```drawing
id: FIG-TCP-00918
# The gain follows the cash
text: Bars to compare. The price: $600,000: $120,000 (paid in 2026) and $480,000 (paid in January 2027). The gain: $360,000: $72,000 (2026 income) and $288,000 (2027 income).
stack max=600000 The price: $600,000
- green 120000 $120,000 ;; Paid in 2026
- gray 480000 $480,000 ;; Paid in January 2027
stack max=360000 The gain: $360,000
- green 72000 $72,000 ;; 2026 income
- gray 288000 $288,000 ;; 2027 income
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00067">

On December 18, 2026, Sloane sells 1,000 shares of Polar Inc., which trade on the New York Stock Exchange, to an unrelated friend in a private sale for \$100,000. Sloane bought the shares six years ago for \$40,000. The friend pays \$20,000 at closing and the remaining \$80,000 in March 2027, with adequate interest. How much gain must Sloane report for 2026?

- \$12,000
  > This applies the installment method, 60% of the \$20,000 received. The method is not available for stock traded on an established market, even in a private sale.
- \$20,000
  > This counts the \$20,000 received in 2026 as all gain, with no recovery of basis, and leaves the rest for 2027. Even the installment method would make only 60% of it gain, and for publicly traded stock all the payments are treated as received in the year of sale.
- [o] \$60,000
  > Because Polar Inc. shares trade on an established market, the whole \$60,000 gain is reported in 2026, the year of sale.
- \$100,000
  > This reports the whole price as gain. Sloane recovers the \$40,000 basis, so the gain is \$60,000.

The installment method does not apply to sales of stock or securities traded on an established securities market. All payments are treated as received in the year of sale, even though the buyer is a private party and most of the cash arrives in 2027. Sloane reports the whole gain, \$100,000 - \$40,000 = \$60,000, as long-term capital gain in 2026. The interest on the deferred payment is income when received.

</MultipleChoice>

---

## Deductions: Itemize or Take the Standard Deduction {/* #deductions-itemize-or-take-the-standard-deduction */}

<Picture name="donation" />

Each year a taxpayer deducts the larger of itemized deductions or the standard deduction (\$32,200 on a 2026 joint return, plus \$1,650 for each spouse 65 or older); deductions allowed either way, such as the senior and QBI deductions, do not affect the choice. For a client near the line, **bunching** two or more years of discretionary gifts into one year lets the client itemize that year and take the standard deduction in the others. The mechanics and a worked comparison are in [Standard Deduction or Itemize: Bunching](./health-accounts-deductions-and-estimated-tax.md#standard-deduction-or-itemize-bunching).

A **donor-advised fund (DAF)** makes bunching practical. Its sponsor is a public charity, so the client deducts the whole contribution when it is made, and the fund makes grants to the client's chosen charities over later years. The grants are not deductible, cannot pay a personal pledge or buy event tickets, and a DAF contribution does not count toward the non-itemizer deduction. In the off years, then, the client gets the extra \$2,000 (joint) only for cash given directly to public charities.

```drawing
id: FIG-TCP-00017
# One deduction now, grants over the years
text: A client pays three years of gifts into a donor-advised fund in Year 1. The client deducts all three in Year 1 and nothing in Years 2 and 3. The fund makes one grant to charity in each of the three years.
svg h=400
<text x="750" y="34" text-anchor="middle" font-weight="500">Year 1</text><text x="1130" y="34" text-anchor="middle" font-weight="500">Year 2</text><text x="1510" y="34" text-anchor="middle" font-weight="500">Year 3</text>
<text x="0" y="142" font-weight="500">The client deducts</text>
<picture name="cash" x="610" y="194" width="136" height="130" /><picture name="cash" x="750" y="194" width="136" height="130" /><picture name="cash" x="890" y="194" width="136" height="130" />
<path d="M0 226H1680" stroke="var(--line)" stroke-width="2" />
<text x="0" y="334" font-weight="500">The fund gives to charity</text>
<picture name="cash" x="750" y="384" width="136" height="130" /><picture name="cash" x="1130" y="384" width="136" height="130" /><picture name="cash" x="1510" y="384" width="136" height="130" />
[phone]
svg h=496 w=760
<text x="160" y="34" text-anchor="middle" class="ax">Year 1</text><text x="420" y="34" text-anchor="middle" class="ax">Year 2</text><text x="670" y="34" text-anchor="middle" class="ax">Year 3</text>
<text x="0" y="110" font-weight="500">The client deducts</text>
<picture name="cash" x="52" y="234" width="104" height="100" /><picture name="cash" x="160" y="234" width="104" height="100" /><picture name="cash" x="268" y="234" width="104" height="100" />
<path d="M0 264H760" stroke="var(--line)" stroke-width="2" />
<text x="0" y="336" font-weight="500">The fund gives to charity</text>
<picture name="cash" x="160" y="460" width="104" height="100" /><picture name="cash" x="420" y="460" width="104" height="100" /><picture name="cash" x="670" y="460" width="104" height="100" />
```

<Picture name="oldest-tree-to-charity" />

The best property to give, to a DAF or directly, is usually **appreciated long-term stock**. The donor deducts its fair market value (up to 30% of AGI for gifts to public charities, with a five-year carryforward) and never pays tax on the appreciation. A donor who wants to keep the position can buy the shares back with the cash that would have been given, at a new, higher basis; the wash sale rule applies only to losses.

> **Example:** A couple who pays 15% on long-term gains plus the 3.8% NIIT plans to give \$24,000 to charity and owns Grizzly Inc. shares worth \$24,000 with a \$6,000 basis, held for nine years. Giving the shares produces the same \$24,000 deduction as giving cash. If the couple would otherwise sell the shares this year, the gift also avoids \$3,384 of tax on the \$18,000 gain (18.8% × \$18,000), and buying the shares back with the cash they kept gives them a \$24,000 basis.

The reverse holds for **loss property**: sell it, deduct the loss, and give the cash, because a gift is deductible only at the property's lower value and the loss disappears. Property held one year or less is deductible only at basis (or value, if lower). The rules for choosing which property to give are in [Charitable Contributions of Noncash Property](./health-accounts-deductions-and-estimated-tax.md#charitable-contributions-of-noncash-property).

```drawing
id: FIG-TCP-00018
# Give the winners, and sell the losers
text: Two kinds of stock and the better way to give each. Give stock that went up: its whole value is deductible, and the gain is never taxed. Sell stock that went down: the loss is deductible, and then the cash can be given.
cards h=240
- ![share-price] Stock that went up ;; Give the shares: deduct the value, // and the gain is __never taxed__
- ![share-drop] Stock that went down ;; Sell it and __deduct the loss__, // then give the cash
```

<MultipleChoice id="MCQ-TCP-00068">

In 2026, Morgan and Pat file jointly and take the \$32,200 standard deduction. During the year they give \$3,000 in cash to a donor-advised fund, \$1,500 in cash to their church, a public charity, and clothing worth \$400 to a thrift shop run by a public charity. What is the total of their standard deduction and charitable deduction for 2026?

- \$32,200
  > This allows no charitable deduction to a couple who does not itemize, the rule before 2026. Starting in 2026, non-itemizers can deduct up to \$2,000 of cash gifts on a joint return.
- [o] \$33,700
  > Only the \$1,500 cash gift to the church qualifies for the non-itemizer deduction, so they deduct \$32,200 + \$1,500.
- \$34,100
  > This counts the clothing. The non-itemizer deduction covers only cash gifts, so the \$400 of clothing is not deductible unless the couple itemizes.
- \$34,200
  > This counts the cash given to the donor-advised fund, which would bring the gifts to \$4,500 and the deduction to the \$2,000 cap. Gifts to a donor-advised fund do not qualify for the non-itemizer deduction.

Non-itemizers can deduct up to \$2,000 on a joint return (\$1,000 otherwise) for cash given directly to public charities. Gifts to a donor-advised fund and gifts of property do not count. Of the couple's three gifts, only the \$1,500 to the church qualifies, so the total is \$32,200 + \$1,500 = \$33,700. A gift to a donor-advised fund pays off only in a year the donor itemizes.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00069">

In 2026, Blake, who files as single and itemizes, will give a public charity one of two lots of Grizzly Inc. stock, each worth \$20,000, and sell the other:

| Lot | Held | Basis |
|---|---|---:|
| A | 3 years | \$8,000 |
| B | 5 months | 15,000 |

Blake is in the 24% bracket, pays 15% on long-term capital gains, and is not subject to the NIIT. Ignoring the percentage-of-AGI limits and the 0.5% floor on charitable deductions, how much lower is Blake's 2026 federal income tax if Blake gives Lot A and sells Lot B rather than the reverse?

- \$600
  > This compares only the tax on the two sales (\$1,800 versus \$1,200). Lot B, held five months, is deductible only at its \$15,000 basis, so giving it also costs \$5,000 of deduction.
- \$1,200
  > This compares only the deductions (\$5,000 × 24%). Selling Lot A also costs more tax than selling Lot B: \$1,800 against \$1,200.
- [o] \$1,800
  > Giving Lot A and selling Lot B nets a \$3,600 saving (\$4,800 - \$1,200); giving Lot B and selling Lot A nets \$1,800 (\$3,600 - \$1,800).
- \$2,250
  > This taxes Lot B's \$5,000 short-term gain at 15%. A short-term gain is taxed at ordinary rates, 24% for Blake.

Giving Lot A, long-term property, earns a deduction at its \$20,000 value (\$4,800 at 24%), and selling Lot B produces a \$5,000 short-term gain taxed at 24% (\$1,200), a net saving of \$3,600. Giving Lot B, held one year or less, earns a deduction only at its \$15,000 basis (\$3,600), and selling Lot A produces a \$12,000 long-term gain taxed at 15% (\$1,800), a net saving of \$1,800. Giving the appreciated long-term lot is better by \$1,800: it is deductible at full value, and its larger gain is never taxed.

```drawing
id: FIG-TCP-00919
# Lot A is worth more as a gift, and costs more to sell
text: A table. Deduction at 24%, Give A, sell B: On $20,000: $4,800; Give B, sell A: On $15,000: $3,600. Tax on the other lot's gain, Give A, sell B: $5,000 at 24%: (1,200); Give B, sell A: $12,000 at 15%: (1,800). Net saving, Give A, sell B: $3,600; Give B, sell A: $1,800.
table | Give A, sell B | Give B, sell A
- Deduction at 24% | On $20,000: $4,800 | On $15,000: $3,600
- Tax on the other lot's gain | $5,000 at 24%: (1,200) | $12,000 at 15%: (1,800)
- (total) Net saving | __$3,600__ | $1,800
[phone]
table Blake | Give A | Give B
- Deduction | $20,000 | $15,000
- It saves, at 24% | $4,800 | $3,600
- Tax on the lot sold | (1,200) | (1,800)
- (total) Net saving | __$3,600__ | $1,800
```

</MultipleChoice>

### Bunching Medical Expenses {/* #bunching-medical-expenses */}

<Picture name="dentist-chair" />

Medical expenses are deductible only by a client who itemizes, and only to the extent they exceed 7.5% of AGI. The floor works like the standard deduction: a client whose costs sit near it every year deducts little or nothing, while a client who gathers elective care into one year deducts everything above the floor in that year. So year-end planning starts with what has already been paid. A client who has passed the floor should schedule elective care, such as dental work, eyeglasses, or hearing aids, and pay outstanding bills before December 31, because every further dollar is deductible. A client far below the floor may do better to push those costs into January and a bigger year.

Timing follows the cash method. A medical expense charged to a credit card is paid when charged, even if the card bill is paid in January, and a check counts when mailed. Paying in advance for care to be received next year generally does not count this year: the deduction is for care already received. Costs reimbursed by insurance or paid from an HSA or FSA are never deductible.

> **Example:** Darcy and Ridley, who itemize every year, expect AGI of \$100,000 in both 2026 and 2027, so their floor is \$7,500 each year. They have paid \$5,000 of medical costs in 2026, expect \$4,000 in 2027, and need \$6,000 of dental work that can be done in December or January. Done in December, it brings 2026 costs to \$11,000, and \$3,500 is deductible; 2027's \$4,000 stays under the floor. Done in January, 2026 gives nothing and 2027 gives \$10,000 - \$7,500 = \$2,500. December wins by \$1,000 of deduction.

<MultipleChoice id="MCQ-TCP-00070">

In 2026, Emerson, who files as single and itemizes, expects AGI of \$80,000. Through November, Emerson has paid \$4,000 of unreimbursed medical expenses. On December 12, Emerson buys \$5,000 of hearing aids with a credit card and pays the card bill in January 2027. On December 20, Emerson also pays a surgeon \$2,000 in advance for a procedure scheduled for February 2027. None of these costs is reimbursed. What amount may Emerson deduct for medical expenses for 2026?

- \$0
  > This treats the hearing aids as paid when the card bill is paid in January. A charge to a credit card is a payment when the charge is made.
- [o] \$3,000
  > Emerson paid \$4,000 + \$5,000 = \$9,000 for care received in 2026, and \$3,000 of it exceeds the \$6,000 floor.
- \$5,000
  > This counts the \$2,000 paid in advance for the February 2027 procedure. A payment for care to be received in a later year generally is not deductible when paid.
- \$9,000
  > This deducts all the qualifying expenses. Medical expenses are deductible only to the extent they exceed 7.5% of AGI.

The floor is 7.5% × \$80,000 = \$6,000. The \$4,000 paid through November counts, and so do the hearing aids, because a credit card charge is a payment in the year charged. The \$2,000 paid for a procedure to be performed in 2027 is a payment for future care and does not count for 2026. Qualifying expenses of \$9,000 less the \$6,000 floor leave a \$3,000 deduction.

```drawing
id: FIG-TCP-00920
# The charge in December lifts Emerson over the floor
text: Bars to compare. Paid in 2026: $11,000: $4,000 (to November), $5,000 (hearing aids, on the card) and $2,000 (2027 surgery: does not count). The $9,000 that counts: $6,000 (the floor: 7.5% of AGI) and $3,000 (deduction).
stack max=11000 Paid in 2026: $11,000
- gray 4000 $4,000 ;; To November
- gray 5000 $5,000 ;; Hearing aids, on the card
- (hatch) 2000 $2,000 ;; 2027 surgery: // does not count
stack max=11000 The $9,000 that counts
- gray 6000 $6,000 ;; The floor: 7.5% of AGI
- green 3000 $3,000 ;; Deduction
```

</MultipleChoice>

### When a Year-End Gift Is Made {/* #when-a-year-end-gift-is-made */}

<Picture name="postbox" />

A charitable gift is deductible in the year it is made, and the regulations fix that moment by how the gift is given. A check counts when it is mailed or delivered, as long as it clears in due course, even if the charity deposits it in January. A gift charged to a credit card counts when charged, though the card bill is paid next year. A pledge, or a note the donor gives the charity, is not a gift until it is paid. Shares held by a broker are given when they reach the charity's account, not when the donor sends the instruction. The same rules apply to a gift to a donor-advised fund.

Stock is the gift most likely to miss the year. Brokers and DAF sponsors post December deadlines, and a transfer started in the last days of the month may not arrive until January. A client planning a large gift of shares should start the transfer early in December and confirm that it has arrived.

> **Example:** On December 29, 2026, Hollis tells a broker to transfer Bear Co. shares worth \$20,000 to a donor-advised fund, and the shares reach the fund's account on January 4, 2027. The gift and its deduction belong to 2027. A \$20,000 check mailed to the fund on December 31 would have counted in 2026.

<MultipleChoice id="MCQ-TCP-00071">

In 2026, Ellery, who itemizes, makes these gifts to public charities:

| Gift | Timing |
|---|---|
| \$3,000 check | Mailed December 31, 2026; deposited by the charity January 6, 2027 |
| \$2,000 credit card charge | Charged December 30, 2026; card bill paid January 2027 |
| Polar Inc. shares worth \$10,000, held five years | Reached the charity's brokerage account December 22, 2026 |
| \$5,000 pledge | Made November 2026; paid February 2027 |
| Grizzly Inc. shares worth \$6,000, held three years | Transfer requested December 30, 2026; reached the charity's account January 5, 2027 |

Ignore the 0.5% floor and the percentage-of-AGI limits. What is Ellery's charitable deduction for 2026?

- \$12,000
  > This leaves out the check, treating it as given when the charity deposits it. A check that clears in due course counts when it is mailed.
- \$13,000
  > This leaves out the credit card gift, treating it as given when the card bill is paid. A gift charged to a credit card counts when the charge is made.
- [o] \$15,000
  > The check, the card charge, and the Polar Inc. shares were all given in 2026: \$3,000 + \$2,000 + \$10,000.
- \$21,000
  > This counts the Grizzly Inc. shares when Ellery asked for the transfer. Shares held by a broker are given when they reach the charity's account, in January 2027.

A check counts when mailed and a card gift when charged, so the \$3,000 and the \$2,000 belong to 2026. The Polar Inc. shares reached the charity in December and are deductible at their \$10,000 value, since they were held more than a year. The Grizzly Inc. shares did not reach the charity until January, and the pledge is not a gift until it is paid in February, so both belong to 2027. The 2026 deduction is \$15,000.

```drawing
id: FIG-TCP-00921
# What is given by December 31 counts for 2026
text: A timeline. December 22: Polar shares arrive: $10,000. December 30: Card charged: $2,000. December 31: Check mailed: $3,000. January 5: Grizzly shares arrive: $6,000. February: Pledge paid: $5,000. A period: 2026: $15,000. A period: 2027: $11,000.
timeline 0..5 pad=0
- 0.5 w=320 December 22 ;; Polar shares // arrive: $10,000
- 1.5 w=320 December 30 ;; Card charged: // $2,000
- 2.5 w=320 December 31 ;; Check mailed: // $3,000
- 3.5 w=320 January 5 ;; Grizzly shares // arrive: $6,000
- 4.5 w=320 February ;; Pledge paid: // $5,000
- span green 0..3 2026: $15,000
- span gray 3..5 2027: $11,000
```

</MultipleChoice>

### Qualified Charitable Distributions {/* #qualified-charitable-distributions */}

<Picture name="straight-from-the-ira" />

For a client who is 70½ or older, the best way to give is often straight from a traditional IRA. A **qualified charitable distribution (QCD)** is a distribution that the IRA trustee pays directly to a public charity. It is excluded from gross income rather than deducted, up to a limit per IRA owner that started at \$100,000 a year and has been indexed for inflation since 2024, and it counts toward the owner's required minimum distribution. No charitable deduction is allowed for the same dollars. An exclusion beats a deduction in several ways: it helps a client who takes the standard deduction, it escapes the 0.5% floor and the percentage-of-AGI limits, and it lowers AGI, which can protect the senior deduction, keep Social Security benefits from becoming taxable, and keep MAGI under the NIIT threshold.

The rules are strict. The owner must be at least 70½ on the date of the distribution, and the money must go from the trustee to the charity; cash withdrawn and then given is a taxable distribution followed by an ordinary gift. Donor-advised funds, supporting organizations, and most private foundations cannot receive a QCD. And because the first dollars distributed in a year satisfy the RMD, a QCD meant to cover the RMD must be made before the RMD is taken in cash.

> **Example:** Jody, who is 75 and single, takes the standard deduction and gives \$5,000 a year to a church. Jody's RMD for 2026 is \$20,000. Taken in cash, the whole RMD is taxable, and the \$5,000 gift earns only the \$1,000 non-itemizer deduction. If the trustee instead sends \$5,000 to the church and Jody takes the other \$15,000, AGI falls by \$5,000 and taxable income by \$4,000, and the RMD is still met.

The senior deduction widens the gap, because each spouse's \$6,000 deduction shrinks by 6% of the couple's MAGI above \$150,000.

> **Example:** Avery and Blair, both over 65, file jointly in the 22% bracket, take the standard deduction, and have \$150,000 of income before Avery's \$20,000 RMD. Avery wants to give \$5,000 to an animal shelter. This table shows what the IRA adds to their taxable income:
>
> | Avery's RMD | Cash, then a check | \$5,000 by QCD |
> |---|---:|---:|
> | Taxable distribution | \$20,000 | \$15,000 |
> | Non-itemizer deduction for cash gifts | (2,000) | 0 |
> | Senior deductions lost (6% of the distribution, twice) | 2,400 | 1,800 |
> | Added taxable income | **\$20,400** | **\$16,800** |
>
> The same gift costs \$792 less in tax as a QCD: 22% × (\$20,400 - \$16,800).

<MultipleChoice id="MCQ-TCP-00072">

Each of the following people owns a traditional IRA, and each amount is within the annual limit. Which of the following is a qualified charitable distribution?

- A 69-year-old's transfer from the IRA trustee to a church
  > A QCD can be made only on or after the date the owner reaches age 70½.
- [o] A 71-year-old's transfer from the IRA trustee to a university
  > The owner is over 70½, and the trustee pays the money directly to a public charity.
- A 72-year-old's transfer from the IRA trustee to a donor-advised fund
  > A donor-advised fund cannot receive a QCD, even though its sponsor is a public charity.
- A 75-year-old's IRA withdrawal given to a food bank the next day
  > The trustee must pay the charity directly. A withdrawal that the owner then gives away is a taxable distribution followed by an ordinary gift.

A QCD is a distribution from a traditional IRA, made on or after the date the owner reaches 70½, that the trustee pays directly to a public charity other than a donor-advised fund or a supporting organization. A university is a public charity, and the 71-year-old's distribution meets every test. The 69-year-old is too young, the donor-advised fund is an excluded recipient, and the 75-year-old's withdrawal passed through the owner's hands.

```drawing
id: FIG-TCP-00922
# Each of the other three gifts fails one test
text: Questions in order. Is the owner at least 70½? If no: Fails: the 69-year-old. Does the trustee pay the charity directly? If no: Fails: the 75-year-old's withdrawal. Is it a charity other than a donor-advised fund? If no: Fails: the gift to the fund. At the end: The 71-year-old's gift to the university.
fork
- Is the owner at least 70½? | No > Fails: the 69-year-old
- Does the trustee pay the charity directly? | No > Fails: the 75-year-old's withdrawal
- Is it a charity other than a donor-advised fund? | No > Fails: the gift to the fund
- (end) The 71-year-old's gift to the university
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00073">

In 2026, Glenn, age 74, and Indy, age 72, file jointly and take the standard deduction. Neither is eligible for Social Security. Their only gift is \$12,000 a year in cash to their church. With all of Glenn's \$30,000 RMD taken in cash, their 2026 MAGI would be \$120,000. By how much would their 2026 taxable income fall if the IRA trustee instead pays \$12,000 of the RMD to the church and Glenn takes the other \$18,000 in cash?

- [o] \$10,000
  > The QCD removes \$12,000 from AGI, but the couple loses the \$2,000 non-itemizer deduction they would have taken for the cash gift.
- \$11,000
  > This uses the \$1,000 non-itemizer limit for a single filer. On a joint return, the cash gift would have earned a \$2,000 deduction.
- \$12,000
  > This counts only the \$12,000 excluded from income. Giving cash would have earned a \$2,000 non-itemizer deduction, which the QCD gives up.
- \$14,000
  > This also takes the \$2,000 non-itemizer deduction for the QCD. No charitable deduction is allowed for an amount excluded as a QCD.

With the whole RMD in cash, AGI includes the \$30,000, and the \$12,000 cash gift earns the \$2,000 non-itemizer deduction for a joint return. With the QCD, only \$18,000 is included, but there is no cash gift left to deduct. Taxable income falls by \$12,000 - \$2,000 = \$10,000. Their MAGI is below \$150,000 either way, so the senior deductions are not affected, and the QCD still satisfies Glenn's RMD.

</MultipleChoice>

---

## Planning Checklist {/* #planning-checklist */}

1. Build this year's projection from year-to-date data and known events, and flag each judgment item.
2. Project next year at least roughly, with next year's brackets and scheduled law changes.
3. Find each year's effective marginal rate by rerunning the projection with a little more income.
4. List the moves: income and deduction timing, bunching, and gifts of property.
5. Compute each option's tax in both years and compare two-year totals.
6. Test combinations and partial amounts; combined savings rarely add up, and a move can overshoot a breakpoint.
7. Weigh cash timing and nontax risks.
8. Calendar the deadlines: December 31 for deferrals and gifts.

The checklist continues in [Year-End Planning for Investments and Retirement](./year-end-planning-for-investments-and-retirement.md#planning-checklist) with the investment and retirement moves and the estimated tax check.

---

## Exam Tips and Common Traps {/* #exam-tips-and-common-traps */}

:::warning[Common Traps]

- **Several moving parts.** Identify what the question asks you to optimize: this year's tax or the two-year total.
- **Bracket rate instead of effective rate.** Check phase-outs, the NIIT, and the capital gain bands before pricing a move.
- **One year instead of two.** Deferred income is taxed next year at next year's rates.
- **DAFs and the non-itemizer deduction.** A DAF contribution helps only an itemizer; the \$1,000 (\$2,000 joint) non-itemizer deduction covers only cash given directly to public charities.
- **Giving loss or short-term property.** Sell loss property and give the cash; property held one year or less is deductible only at basis.
- **Constructive receipt.** A cash-method taxpayer can delay billing but cannot refuse an available payment.

:::

<MultipleChoice id="MCQ-TCP-00074">

In 2026, Dakota, who files as single and itemizes, will give a public charity either Polar Inc. shares worth \$10,000, held for four years with a \$16,000 basis, or the \$10,000 from selling them. Dakota has realized \$20,000 of long-term capital gains, is in the 24% bracket, pays 15% on long-term gains, and is not subject to the NIIT. Ignoring the 0.5% floor and the percentage-of-AGI limits, how much less 2026 federal income tax will Dakota owe by selling the shares and giving the cash?

- \$0
  > This assumes the choice does not matter because the deduction is \$10,000 either way. Selling also produces a \$6,000 capital loss, which is lost if the shares are given away.
- \$720
  > This treats the loss as usable only up to \$3,000 against ordinary income. A capital loss first offsets capital gains, and Dakota has \$20,000 of them.
- [o] \$900
  > Selling produces a \$6,000 long-term loss that offsets gain taxed at 15%, saving \$900, and the \$10,000 cash gift is deductible just as the shares would have been.
- \$1,440
  > This prices the \$6,000 loss at 24%. The loss offsets long-term gain, which Dakota would have paid only 15% on.

A gift of property worth less than its basis is deductible only at its \$10,000 value, and the \$6,000 decline is never deducted by anyone. If Dakota sells the shares instead, the \$6,000 long-term capital loss offsets part of the \$20,000 of long-term gain, saving 15% × \$6,000 = \$900, and the \$10,000 cash gift earns the same \$2,400 deduction saving (24% × \$10,000) as the shares would have. Selling loss property and giving the cash is \$900 better.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key Point |
|---|---|
| Projection | Year-to-date data, known events, and flagged judgment items; project next year too |
| Marginal rate | Change in total tax divided by change in income; phase-outs, the NIIT, and capital gain bands can push it above the bracket rate |
| Timing | Income in the lower-rate year, deductions in the higher-rate year; reverse when next year's rate is higher or AMT applies |
| Changing law | TCJA rates permanent; temporary deductions end after 2028; SALT cap falls to \$10,000 in 2030; 0.5% charitable floor, 2/37 limit, and non-itemizer deduction from 2026 |
| Deductions | Bunch gifts, often through a DAF; give appreciated long-term stock; sell loss property |

---

## Practice Questions {/* #practice-questions */}

1. {/* #PRB-TCP-00001 */} In 2026, a married couple filing jointly has MAGI of \$530,000, pays \$48,000 of state and local taxes, and has \$40,000 of other itemized deductions and \$30,000 of investment income. Their taxable income is in the 32% bracket. How much federal tax does \$5,000 of additional interest income add?

2. {/* #PRB-TCP-00002 */} A married couple has AGI of \$200,000 every year, pays \$14,000 of state and local taxes and \$6,000 of mortgage interest, and gives \$10,000 in cash to public charities each year. Assuming 2026 amounts in both years, compare two-year deductions if they (a) give \$10,000 directly each year or (b) contribute \$20,000 to a donor-advised fund in Year 1 and give nothing directly in Year 2.

3. {/* #PRB-TCP-00003 */} A client in the 24% bracket, who pays 15% on long-term gains plus the 3.8% NIIT, wants to give \$30,000 to a public charity. Three holdings are each worth \$30,000: Stock X (held five years, basis \$5,000), Stock Y (held eight months, basis \$20,000), and Stock Z (held three years, basis \$45,000). What should the client give?

4. {/* #PRB-TCP-00004 */} A Panda Industries manager in the 24% bracket will be promoted on January 1, 2027, and expects to be in the 32% bracket from then on. Which year-end moves make sense for 2026?

:::tip[Answers]

1. **\$2,270, or 45.4%.** The SALT cap falls by 30% of \$5,000, from \$32,900 to \$31,400, so taxable income rises by \$6,500 (from \$457,100 to \$463,600, still in the 32% bracket) and regular tax by \$2,080. The interest is investment income, and MAGI exceeds \$250,000 by more than the couple's investment income, so the NIIT rises by 3.8% × \$5,000 = \$190.

2. **Bunching adds \$2,800.** (a) Itemized deductions would be \$14,000 + \$6,000 + (\$10,000 - \$1,000 floor) = \$29,000, less than \$32,200, so each year they take the standard deduction plus the \$2,000 non-itemizer deduction, \$34,200, or \$68,400 in all. (b) Year 1 itemized deductions are \$14,000 + \$6,000 + (\$20,000 - \$1,000) = \$39,000; Year 2 is the \$32,200 standard deduction with no non-itemizer deduction, because there are no direct cash gifts. The total is \$71,200.

3. **Give Stock X.** It is deductible at its full \$30,000 value (worth \$7,200 at 24%, before the 0.5% floor), and the gift avoids \$4,700 of tax on the \$25,000 gain (18.8% × \$25,000). Stock Y was held one year or less, so its deduction is limited to its \$20,000 basis. Stock Z should be sold and the cash given: the deduction is the same \$30,000, plus a \$15,000 capital loss that a gift of the shares would forfeit.

4. **Reverse the usual moves.** Ordinary income is cheaper in 2026, so the manager should accelerate it: exercise nonqualified stock options, realize short-term gains, or convert part of a traditional IRA to a Roth IRA, sized to stay in the 24% bracket. The same logic favors Roth over pretax 401(k) deferrals for the rest of 2026, if the plan allows. Deductions are worth more in 2027, so discretionary gifts can wait if the manager will itemize then. Long-term gains are taxed at 15% in both years, so their timing does not matter.

:::

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-TCP-00075">

In 2026, Lennox and Micah, both age 66, file jointly with MAGI of \$170,000, all from pensions and IRA distributions. Each spouse's \$6,000 senior deduction is reduced by 6% of the couple's MAGI over \$150,000. How much federal income tax would converting \$10,000 of a traditional IRA to a Roth IRA in December add if their taxable income stays in the 22% bracket?

- \$264
  > This counts only the tax on the \$1,200 of senior deductions the conversion takes away. The \$10,000 converted is itself taxable at 22%.
- \$2,200
  > This prices the conversion at the 22% bracket rate alone. Each extra dollar of MAGI also cuts each spouse's senior deduction by 6 cents.
- \$2,332
  > This reduces only one senior deduction. Both spouses are 65 or older, so the conversion cuts each spouse's \$6,000 by \$600.
- [o] \$2,464
  > Taxable income rises by the \$10,000 converted plus \$1,200 of lost senior deductions, \$11,200, all taxed at 22%.

Before the conversion, each senior deduction is \$6,000 - 6% × \$20,000 = \$4,800. With it, MAGI is \$180,000, and each is \$6,000 - 6% × \$30,000 = \$4,200, so the couple loses \$1,200 of deductions. Taxable income rises by \$11,200, and tax by 22% × \$11,200 = \$2,464, an effective rate of 24.6% on the conversion. IRA income is not investment income, and the couple has none, so the NIIT does not apply.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00076">

Ainsley's spouse died in May 2026. Ainsley has no children or other dependents, has not remarried, and expects about the same income and deductions in 2027 as in 2026. Which of the following year-end moves does the change in Ainsley's filing status favor?

- [o] Accelerating income into 2026, the last year Ainsley can file jointly
  > For the year of death, Ainsley can file a joint return, with brackets about twice as wide as a single filer's, so the same income is taxed at a lower rate in 2026 than in 2027.
- Accelerating deductions into 2026, the last year Ainsley can file jointly
  > Deductions are worth the most in the year with the higher rate. With the same income, Ainsley's rate is higher in 2027, when Ainsley files as single.
- Deferring income into 2027, when Ainsley can file as head of household
  > Head of household status requires a qualifying person, such as a dependent child, living with the taxpayer. Ainsley has none and will file as single.
- Deferring income into 2027, when Ainsley can file as a qualifying surviving spouse
  > A qualifying surviving spouse must have a dependent child. Without one, Ainsley files as single in 2027, with brackets about half as wide.

A surviving spouse who has not remarried may file jointly for the year of death. Afterward, a survivor without a dependent child files as single, so the same income meets brackets about half as wide. Ainsley's marginal rate is therefore lower in 2026 than in 2027, which favors pulling income into 2026, such as a bonus, a capital gain, or a Roth conversion, and pushing deductions into 2027: the reverse of the usual moves.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00077">

Iris, who files as single and itemizes, had \$12,000 of state income tax withheld from wages in 2026. Iris also made these payments:

| Payment | Date |
|---|---|
| \$2,000 balance due with the 2025 state income tax return | April 15, 2026 |
| \$3,000 fourth-quarter 2026 state estimate, which Iris reasonably expects to owe | December 20, 2026 |
| \$6,000 of 2026 property tax, charged to a credit card whose bill Iris paid in January 2027 | December 31, 2026 |
| \$6,500 toward 2027 property tax, which the county has not yet assessed | December 31, 2026 |

Iris's MAGI is well below the SALT phase-down threshold. What is Iris's 2026 deduction for state and local taxes?

- \$17,000
  > This leaves out the property tax charged to a credit card. A charge made by December 31 is a 2026 payment, even though the card bill is paid in January.
- \$20,000
  > This leaves out the December state estimate. A fourth-quarter estimate paid in December is deductible in 2026 when Iris reasonably expects to owe the tax.
- \$21,000
  > This leaves out the \$2,000 paid with the 2025 return. A cash-method taxpayer deducts state income tax in the year it is paid, whatever year it is for.
- [o] \$23,000
  > The withholding, the 2025 balance, the December estimate, and the charged property tax were all paid in 2026: \$12,000 + \$2,000 + \$3,000 + \$6,000.

State and local taxes are deductible when paid, within the \$40,400 cap for 2026. The withholding, the April payment of the 2025 balance, the December estimate, and the property tax charged on December 31 were all paid in 2026, for a total of \$23,000, well under the cap. The \$6,500 paid toward 2027 property tax is not deductible in 2026, because the tax had not been assessed when Iris paid it.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00078">

Bellamy, who itemizes, would pay tax on added income at 28% under the AMT in 2026 and at 32%, with no AMT, in 2027. State and local taxes are under the SALT cap in both years. Ignoring the 0.5% floor on charitable deductions, which of the following lowers Bellamy's total federal income tax for the two years?

- [o] Receiving a year-end bonus in December 2026 rather than January 2027
  > The bonus is taxed at 28% in 2026 and would be taxed at 32% in 2027, so receiving it in December saves 4% of the bonus.
- Paying the fourth-quarter state tax estimate in December 2026
  > State and local taxes are not deductible for the AMT, so a December payment saves nothing in 2026. Paid in January, it would save 32% in 2027.
- Billing consulting clients in January 2027 rather than December 2026
  > This moves income from the 28% year into the 32% year, which raises the two-year tax.
- Making two years of charitable gifts in December 2026
  > Charitable gifts are deductible for the AMT, but at 28% in 2026 instead of 32% in 2027, so moving the 2027 gifts into 2026 lowers their value.

The AMT reverses the usual year-end logic. Bellamy's marginal rate is 28% in 2026 and 32% in 2027, so income belongs in 2026 and deductions in 2027. State taxes are the clearest case: the AMT allows no deduction for them, so a December payment is wasted in 2026, while a January payment saves 32% in 2027.

```drawing
id: FIG-TCP-00923
# Income costs less in 2026, and deductions save more in 2027
text: A table. Income is taxed at, 2026, under the AMT: 28%; 2027: 32%. A gift to charity saves, 2026, under the AMT: 28%; 2027: 32%. State tax paid saves, 2026, under the AMT: Nothing; 2027: 32%.
table For each dollar | 2026, under the AMT | 2027
- Income is taxed at | __28%__ | 32%
- A gift to charity saves | 28% | __32%__
- State tax paid saves | __=yellow Nothing__ | __32%__
[phone]
table Each dollar | 2026 | 2027
- Income costs | __28%__ | 32%
- A gift saves | 28% | __32%__
- State tax saves | __=yellow 0%__ | __32%__
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00079">

Arden and Skyler file jointly and expect AGI of \$300,000, a 24% bracket, and other itemized deductions above the standard deduction in both 2026 and 2027. They plan to give \$12,000 a year in cash to public charities, within the percentage-of-AGI limits. How much federal income tax would they save over the two years by instead giving \$24,000 to a donor-advised fund in December 2026 and nothing in 2027?

- \$0
  > This assumes bunching helps only a couple who would otherwise take the standard deduction. Since 2026, the 0.5% floor applies in each year with itemized gifts, so bunching avoids one year's floor.
- [o] \$360
  > Bunching applies the \$1,500 floor once instead of twice, which adds \$1,500 of deductions and saves 24% of it.
- \$720
  > This assumes the bunched gift escapes the floor entirely. The \$24,000 gift is still reduced by 0.5% of AGI, so only one year's \$1,500 floor is saved.
- \$2,880
  > This treats the second \$12,000 as a new deduction. Given directly in 2027, it would have been deductible too, so bunching saves only the floor it avoids.

Starting in 2026, itemized charitable gifts are deductible only above 0.5% of AGI, here \$1,500. Giving \$12,000 each year yields \$10,500 of deductions each year, \$21,000 in all. Bunching yields \$24,000 - \$1,500 = \$22,500 in 2026 and nothing in 2027. The extra \$1,500 of deductions saves 24% × \$1,500 = \$360. The fund's grants to their charities in 2027 are not deductible.

```drawing
id: FIG-TCP-00924
# One big gift meets the floor only once
text: Bars to compare. $12,000 in each year: $21,000 deducted: Floor, $10,500 (2026), Floor and $10,500 (2027). $24,000 in 2026: $22,500 deducted: Floor and $22,500 (2026). The floor is $1,500 in each year with a gift.
stack max=24000 $12,000 in each year: $21,000 deducted
- (hatch) 1500 Floor
- gray 10500 $10,500 ;; 2026
- (hatch) 1500 Floor
- gray 10500 $10,500 ;; 2027
stack max=24000 $24,000 in 2026: $22,500 deducted
- (hatch) 1500 Floor
- green 22500 $22,500 ;; 2026
small The floor is $1,500 in each year with a gift.
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00080">

In December 2026, Shiloh, who files as single and itemizes, gives Bear Co. shares worth \$36,000, bought six years ago for \$12,000, to a donor-advised fund. Shiloh's AGI is \$90,000, and Shiloh makes no other gifts. Ignore the 0.5% floor on charitable deductions. What is Shiloh's charitable deduction for 2026?

- \$12,000
  > This limits the deduction to basis, the rule for property held one year or less. Shiloh held the shares six years, so the deduction starts from their \$36,000 value.
- \$18,000
  > This applies the 20%-of-AGI limit for gifts of capital gain property to most private foundations. A donor-advised fund's sponsor is a public charity, so the limit is 30%.
- [o] \$27,000
  > The gift is deductible at its \$36,000 value but limited to 30% of AGI, \$27,000, and the other \$9,000 carries forward.
- \$36,000
  > This ignores the percentage-of-AGI limit. A gift of appreciated long-term stock to a public charity is deductible only up to 30% of AGI each year.

A gift of appreciated long-term stock to a public charity, including a donor-advised fund, is deductible at fair market value, up to 30% of AGI. Shiloh's limit is 30% × \$90,000 = \$27,000, so \$27,000 is deductible for 2026 and the remaining \$9,000 carries forward for up to five years. Shiloh never pays tax on the \$24,000 of appreciation.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00081">

In 2026, Wynn, age 74, files as single, takes the standard deduction, receives \$24,000 of Social Security benefits and \$14,000 of taxable pension income, and must take a \$20,000 RMD from a traditional IRA. Wynn's only gift is \$5,000 in cash to a church each year. A single filer's base amounts for taxing benefits are \$25,000 and \$34,000. By how much will Wynn's 2026 taxable income fall if the IRA trustee instead pays \$5,000 of the RMD to the church and Wynn takes only \$15,000?

- \$4,000
  > This counts the \$5,000 excluded, less the \$1,000 non-itemizer deduction Wynn gives up, but not Social Security. Lower AGI also lowers provisional income, which makes \$4,250 less of the benefits taxable.
- \$4,250
  > This counts only the drop in taxable Social Security benefits. The \$5,000 QCD is also excluded from income, less the \$1,000 non-itemizer deduction it replaces.
- \$6,500
  > This makes 50 cents of benefits taxable per dollar of other income. Wynn's provisional income is above \$34,000 either way, so each dollar removed takes 85 cents of benefits out of income.
- [o] \$8,250
  > The QCD removes \$5,000 of IRA income and \$4,250 of taxable benefits, and Wynn gives up the \$1,000 non-itemizer deduction.

With the whole RMD in cash, Wynn's provisional income is \$14,000 + \$20,000 + \$12,000 = \$46,000, so 85% × \$12,000 + \$4,500 = \$14,700 of benefits is taxable, and the \$5,000 cash gift earns the \$1,000 non-itemizer deduction. With the QCD, provisional income is \$41,000, so 85% × \$7,000 + \$4,500 = \$10,450 of benefits is taxable, and there is no cash gift to deduct. Taxable income falls by \$5,000 + \$4,250 - \$1,000 = \$8,250. Wynn's MAGI stays below \$75,000 either way, so the senior deduction is unchanged, and the QCD counts toward the RMD.

```drawing
id: FIG-TCP-00925
# The transfer also keeps benefits out of income
text: A running total: Paid to the church, $5,000; benefits no longer taxed, plus $4,250; cash gift deduction lost, minus $1,000; less taxable income, $8,250.
bridge h=360 $
- (start) Paid to // the church | 5000
- Benefits no // longer taxed | +4250
- Cash gift // deduction lost | -1000
- (total) Less taxable // income | 8250
[phone]
table | Amount
- Paid to the church | $5,000
- Benefits no longer taxed | 4,250
- Cash gift deduction lost | (1,000)
- (total) Less taxable income | $8,250
```

</MultipleChoice>
