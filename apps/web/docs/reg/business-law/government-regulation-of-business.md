---
uid: reg-government-regulation-of-business
description: "Employment taxes, worker classification, the Affordable Care Act, and the Foreign Corrupt Practices Act. Free REG chapter with practice questions."
---

# Government Regulation of Business

## Introduction {/* #introduction */}

<Picture name="government" />

Federal law touches almost every business, but the REG blueprint limits this topic to five areas: **employment taxes**, **worker classification**, **qualified health plans** under the Affordable Care Act, **bankruptcy**, and **anti-bribery** rules under the Foreign Corrupt Practices Act. These are the federal rules a CPA meets most often when advising a business client or preparing its returns. This chapter covers employment taxes first, then the closely related question of who counts as an employee, then the Affordable Care Act and the FCPA. Bankruptcy is covered in [Debtor-Creditor Relationships](./debtor-creditor-relationships.md#bankruptcy).

---

## Employment Taxes {/* #employment-taxes */}

An employer has three jobs with respect to its employees' pay: withhold taxes from each paycheck, pay its own share of payroll taxes, and report and deposit everything on time.

### FICA {/* #fica */}

The **Federal Insurance Contributions Act (FICA)** funds Social Security and Medicare. The employee and the employer each pay the same amount:

| Tax | Rate (employee and employer each) | Wages Subject to Tax |
|---|---|---|
| **Social Security** | **6.2%** | Wages up to the annual wage base, which is indexed (\$184,500 for 2026, \$192,300 for 2027) |
| **Medicare** | **1.45%** | All wages, with no cap |
| **Additional Medicare tax** | **0.9%**, employee only | Wages above \$200,000 (\$250,000 on a joint return); the employer withholds it once an employee's wages pass \$200,000 |

The employer **withholds** the employee's share, along with federal income tax, and pays its own matching share. It deposits these taxes electronically on a monthly or semiweekly schedule, depending on how much it owed during a prior lookback period; a liability of \$100,000 or more on any day must be deposited the next business day. It reports them quarterly on **Form 941** and gives each employee a **Form W-2** by January 31. The employer's share is a deductible business expense; the employee's share is not deductible by the employee. An employee who works for two employers can have too much Social Security tax withheld in total, because each employer withholds on its own wages up to the wage base. The employee claims the excess as a credit on his or her income tax return. Each employer still owes its full matching share and cannot recover any of it.

> **Example:** In 2026, Marcus earns \$150,000 at Kodiak Corp. and \$70,000 at Polar Inc.
>
> - **Withheld by the two employers:** 6.2% × \$150,000 = \$9,300, and 6.2% × \$70,000 = \$4,340, or \$13,640 in all
> - **The most he can owe:** 6.2% × \$184,500 = \$11,439
> - **His credit:** \$13,640 - \$11,439 = **\$2,201**, claimed on his own income tax return
>
> The additional Medicare tax works the other way. Neither job pays more than \$200,000, so nobody withholds it. If Marcus is single, his wages of \$220,000 are \$20,000 over the threshold, and he owes 0.9% × \$20,000 = \$180 with his return.

> **Example:** Bear Co. pays an employee a \$100,000 salary in 2026. Bear Co. withholds \$6,200 of Social Security tax (6.2%) and \$1,450 of Medicare tax (1.45%) from her pay, and pays a matching \$7,650 of its own. No additional Medicare tax applies because her wages do not exceed \$200,000.

<Picture name="waiter" />

**Tips and overtime** remain fully subject to FICA and to income tax withholding. The new deductions for qualified tips and qualified overtime that took effect in 2025 reduce only the employee's **income tax**. Starting with 2026 wages, employers report qualified tips and qualified overtime separately on Form W-2. Employees must report tips of \$20 or more a month to their employer, and employers in food and beverage service, and now beauty services, can claim a business credit for their share of FICA on certain tips.

<MultipleChoice id="MCQ-REG-00171">

In 2026, Ava works for two unrelated employers. Bear Co. pays her wages of \$120,000, and Polar Co. pays her wages of \$90,000. Each employer withholds Social Security and Medicare tax correctly on the wages it pays. The 2026 Social Security wage base is \$184,500. What amount can Ava claim as a credit for excess Social Security tax withheld on her 2026 return?

- \$0
  > Each employer withheld correctly on its own wages, but together they withheld more than the tax on one wage base. The employee recovers that excess as a credit.
- [o] \$1,581
  > Her employers withheld \$7,440 + \$5,580 = \$13,020 of Social Security tax, and the most she owes is 6.2% × \$184,500 = \$11,439.
- \$3,162
  > This adds the employers' matching shares on the same excess wages. The employers cannot recover their extra tax, and Ava's credit covers only the tax withheld from her pay.
- \$5,580
  > This treats all of Polar's withholding as excess. Only the tax on her combined wages above the \$184,500 wage base is excess: 6.2% × \$25,500.

Social Security tax applies to an employee's wages up to the wage base, but each unrelated employer must withhold on the wages it pays as though it were the only employer. Ava's employers withheld 6.2% of \$120,000 (\$7,440) and 6.2% of \$90,000 (\$5,580), or \$13,020 in all. The tax on one wage base is 6.2% × \$184,500 = \$11,439, so she claims the \$1,581 difference as a credit. Separately, if she files as a single taxpayer, her combined wages exceed the \$200,000 threshold, so she owes 0.9% additional Medicare tax on \$10,000 with her return, which neither employer withheld.

```drawing
id: FIG-REG-00572
# Two employers went past one wage base
text: Bars to compare. Taxed by the two employers: $210,000: $120,000 (Bear withholds $7,440) and $90,000 (Polar withholds $5,580). What Ava owes the tax on: $184,500 ($11,439 of tax) and $25,500 ($1,581 back).
stack max=210000 Taxed by the two employers: $210,000
- gray 120000 $120,000 ;; Bear withholds $7,440
- dark 90000 $90,000 ;; Polar withholds $5,580
stack max=210000 What Ava owes the tax on
- green 184500 $184,500 ;; $11,439 of tax
- (hatch) 25500 $25,500 ;; __$1,581__ back
```

</MultipleChoice>

#### Wages and Benefits Subject to FICA {/* #wages-and-benefits-subject-to-fica */}

FICA applies to **wages**, a broad term that covers all pay for employment, in cash or in kind, including bonuses, commissions, and taxable fringe benefits. A few common items are treated differently for FICA than for income tax withholding, and candidates often mix them up:

| Item | Subject to FICA | Subject to Income Tax Withholding |
|---|---|---|
| Employee's **elective deferrals** to a 401(k) plan | Yes | No |
| Employee's **salary reductions** under a cafeteria plan for health coverage | No | No |
| **Employer contributions** to a qualified retirement plan, such as a 401(k) match | No | No |
| **Employer-paid** health insurance premiums | No | No |

The 401(k) deferral is the one to remember. The employee puts off income tax on the amount deferred, but Social Security and Medicare tax apply to it in the year it is earned, so it still counts toward the employee's future Social Security benefits.

> **Example:** Polar Co. pays Ben a \$60,000 salary in 2026. Ben defers \$6,000 into Polar's 401(k) plan and pays \$3,000 of health premiums through Polar's cafeteria plan. His FICA wages are \$60,000 - \$3,000 = \$57,000, so Polar withholds 7.65% × \$57,000 = \$4,360.50 of Social Security and Medicare tax. His wages subject to income tax withholding are \$60,000 - \$6,000 - \$3,000 = \$51,000.

<MultipleChoice id="MCQ-REG-00172">

In 2026, Bear Co. pays Ava a salary of \$104,000. Ava elects to defer \$20,000 of her salary into Bear's 401(k) plan, and Bear adds a matching contribution of \$6,000 to her account. Ava also pays \$4,000 of her health insurance premiums by salary reduction through Bear's cafeteria plan. The 2026 Social Security wage base is \$184,500. What amount of Social Security and Medicare tax should Bear withhold from Ava's 2026 pay?

- \$6,120
  > This also excludes Ava's \$20,000 of elective deferrals. Deferrals to a 401(k) plan escape income tax withholding but remain subject to FICA.
- [o] \$7,650
  > Ava's FICA wages are her \$104,000 salary less the \$4,000 cafeteria plan salary reduction, and 7.65% × \$100,000 = \$7,650.
- \$7,956
  > This applies FICA to Ava's full salary. Salary reductions under a cafeteria plan for health coverage are not FICA wages.
- \$8,109
  > This adds Bear's \$6,000 matching contribution. An employer's contributions to a qualified retirement plan are not wages for FICA.

Ava's FICA wages start with her \$104,000 salary. Her \$20,000 of elective deferrals stay in, because 401(k) deferrals are excluded from income tax withholding but not from FICA. Her \$4,000 of cafeteria plan salary reductions for health coverage come out, and Bear's \$6,000 match never enters, because employer contributions to a qualified plan are not wages. Her FICA wages are \$100,000, well below the wage base, so Bear withholds 6.2% + 1.45% = 7.65% of \$100,000, or \$7,650.

</MultipleChoice>

### FUTA {/* #futa */}

The **Federal Unemployment Tax Act (FUTA)** tax is paid **only by the employer**, and it applies to an employer that paid \$1,500 or more in wages in any calendar quarter or had an employee in at least 20 weeks of the year. Nothing is withheld from employees. The rate is **6.0%** on the first **\$7,000** of each employee's wages each year. Employers receive a credit of up to **5.4%** for state unemployment taxes paid, so the usual net rate is **0.6%**, or \$42 per employee. FUTA is reported annually on **Form 940**.

Each of these taxes reaches a different part of a worker's pay. In 2026, Social Security tax stops at \$184,500 (\$192,300 in 2027), Medicare tax never stops, the additional Medicare tax is withheld only from pay above \$200,000, and FUTA covers only the first \$7,000.

```drawing
id: FIG-REG-00073
# Which part of the pay each tax reaches
text: Four bars, one for each tax in 2026. Social Security, 6.2% from each side, covers the first $184,500. Medicare, 1.45% from each side, covers every dollar. Additional Medicare tax, 0.9% from the employee only, is withheld from wages over $200,000. FUTA, usually 0.6% from the employer only, covers the first $7,000.
slide: reg/5.1/four
svg h=592
<g><text x="0" y="36" font-weight="500">Social Security</text><text class="ax" x="0" y="80">6.2% from each side</text></g>
<g><bar x="602" y="0" width="694" height="52" class="gray" /></g><g><text x="602" y="96">The first $184,500</text></g>
<g><text x="0" y="198" font-weight="500">Medicare</text><text class="ax" x="0" y="242">1.45% from each side</text></g>
<g><bar x="602" y="162" width="978" height="52" class="gray" /></g><g><text x="602" y="258">Every dollar</text></g>
<g><text x="0" y="360" font-weight="500">Additional Medicare</text></g><g><text class="ax" x="0" y="404">0.9% from the employee only</text></g>
<g><bar x="1354" y="324" width="226" height="52" class="green" /></g><g><text x="1580" y="420" text-anchor="end">Over $200,000</text></g>
<g><text x="0" y="522" font-weight="500">FUTA</text><text class="ax" x="0" y="566">Usually 0.6%, employer only</text></g>
<g><bar x="602" y="486" width="26" height="52" class="green" /></g><g><text x="602" y="582">The first $7,000</text></g>
[phone]
svg h=830
<g><text x="0" y="36" font-weight="500">Social Security</text><text class="ax" x="820" y="36" text-anchor="end">6.2% from each side</text></g>
<g><bar x="0" y="58" width="582" height="52" class="gray" /></g><g><text x="0" y="154">The first $184,500</text></g>
<g><text x="0" y="260" font-weight="500">Medicare</text><text class="ax" x="820" y="260" text-anchor="end">1.45% from each side</text></g>
<g><bar x="0" y="282" width="820" height="52" class="gray" /></g><g><text x="0" y="378">Every dollar</text></g>
<g><text x="0" y="484" font-weight="500">Additional Medicare</text><text class="ax" x="820" y="484" text-anchor="end">0.9%, employee only</text></g>
<g><bar x="631" y="506" width="189" height="52" class="green" /></g><g><text x="820" y="602" text-anchor="end">Over $200,000</text></g>
<g><text x="0" y="708" font-weight="500">FUTA</text><text class="ax" x="820" y="708" text-anchor="end">Usually 0.6%, employer only</text></g>
<g><bar x="0" y="730" width="24" height="52" class="green" /></g><g><text x="0" y="826">The first $7,000</text></g>
```

> **Example:** Grizzly Inc. pays its chief executive \$220,000 in 2026. Its own payroll tax on that salary has three parts:
>
> - **Social Security:** 6.2% × \$184,500, where the tax stops = \$11,439
> - **Medicare:** 1.45% × \$220,000, with no stop = \$3,190
> - **FUTA:** 0.6% × \$7,000 = \$42
>
> Grizzly's total is **\$14,671**. The additional Medicare tax of 0.9% × \$20,000 = \$180 is not in it, because Grizzly withholds that from the executive's own pay and matches none of it.

<MultipleChoice id="MCQ-REG-00173">

In 2026, Bear Co. pays one of its employees wages of \$210,000. The Social Security wage base for 2026 is \$184,500. Bear pays its state unemployment tax on time and receives the full credit against FUTA. What is Bear's 2026 payroll tax expense for this employee for FICA and FUTA?

- \$14,484
  > This is Bear's share of FICA (\$11,439 + \$3,045) but leaves out FUTA. The employer also owes the net 0.6% FUTA tax on the first \$7,000 of wages, or \$42.
- [o] \$14,526
  > Bear pays 6.2% of the \$184,500 wage base (\$11,439), 1.45% of all \$210,000 of wages (\$3,045), and \$42 of FUTA.
- \$14,616
  > This adds the 0.9% additional Medicare tax on the \$10,000 of wages above \$200,000 (\$90). That tax is paid only by the employee; Bear withholds it but has no matching share.
- \$16,107
  > This applies the 6.2% Social Security rate to all \$210,000 of wages. Social Security tax stops at the wage base; only Medicare applies to every dollar.

The employer's share of FICA matches the employee's regular FICA: Social Security of 6.2% on wages up to the \$184,500 wage base, or \$11,439, and Medicare of 1.45% on all wages, or \$3,045. The 0.9% additional Medicare tax is the employee's alone. FUTA is 6.0% of the first \$7,000 of wages, less the 5.4% credit for state unemployment tax, or 0.6% × \$7,000 = \$42. Bear's total is \$11,439 + \$3,045 + \$42 = \$14,526.

```drawing
id: FIG-REG-00574
# How much of the $210,000 each tax reaches
text: Bars to compare. Social Security, 6.2%: $11,439: The first $184,500. Medicare, 1.45%: $3,045: All $210,000. FUTA, 0.6%: $42: The first $7,000.
stack max=210000 Social Security, 6.2%: $11,439
- green 184500 The first $184,500
stack max=210000 Medicare, 1.45%: $3,045
- green 210000 All $210,000
stack max=210000 FUTA, 0.6%: $42
- green 7000 The first $7,000
```

</MultipleChoice>

### Self-Employment Tax {/* #self-employment-tax */}

<Picture name="reg/5.1/owen" />

Self-employed people pay both halves of Social Security and Medicare themselves, as **self-employment tax** of 15.3% on 92.35% of net self-employment earnings. They deduct half of it in computing AGI. The full computation is in [Other Individual Taxes](../taxation-of-individuals/other-individual-taxes.md).

Compare \$100 of earnings, below the Social Security wage base. An employee pays \$7.65 of FICA on it, and the employer adds another \$7.65. A self-employed person pays 15.3% × \$92.35 = \$14.13, and nobody adds anything.

```drawing
id: FIG-REG-00074
# The same $100, earned in two ways
text: Two bars. As an employee, the worker keeps $92.35 of $100 before income tax and pays $7.65 of FICA, and the business adds $7.65. As a contractor, the worker keeps $85.87 before income tax and pays $14.13 of self-employment tax, and the business adds nothing.
slide: reg/5.1/hundred/2
svg h=640
<g><text x="0" y="32" font-weight="500">As an employee</text></g>
<g><bar x="0" y="74" width="1320" class="gray" /></g>
<g><text x="0" y="212">The worker keeps $92.35</text><text class="ax" x="0" y="264">Before income tax</text></g>
<pointer from="456 200" to="558 162" class="gray" bend="0.24" />
<g><bar x="1337" y="74" width="107" class="dark" /></g>
<g><text x="1270" y="212" text-anchor="end">The worker pays $7.65</text></g>
<pointer from="1290 200" to="1391 162" class="dark" bend="0.24" />
<g><text class="ax" x="1270" y="264" text-anchor="end">FICA</text></g>
<g><bar x="1473" y="74" width="107" class="green" /></g>
<g><text x="1400" y="32" text-anchor="end">The business adds $7.65</text></g>
<pointer from="1424 20" to="1527 62" class="green" bend="-0.3" />
<g><text x="0" y="400" font-weight="500">As a contractor</text></g>
<g><bar x="0" y="442" width="1224" class="gray" /></g>
<g><text x="0" y="580">The worker keeps $85.87</text><text class="ax" x="0" y="632">Before income tax</text></g>
<pointer from="456 568" to="558 530" class="gray" bend="0.24" />
<g><bar x="1473" y="442" width="107" class="hatch" /></g>
<g><text x="1400" y="400" text-anchor="end">The business adds $0</text></g>
<pointer from="1424 388" to="1527 430" class="gray" bend="-0.3" />
<g><bar x="1241" y="442" width="203" class="dark" /></g>
<g><text x="1222" y="580" text-anchor="end">The worker pays $14.13</text></g>
<pointer from="1242 568" to="1343 530" class="dark" bend="0.24" />
<g><text class="ax" x="1222" y="632" text-anchor="end">Self-employment tax</text></g>
[phone]
table Of $100 earned | Employee | Contractor
- Worker pays | $7.65 | $14.13
- Business adds | 7.65 | 0.00
- (total) In all | $15.30 | $14.13
```

<MultipleChoice id="MCQ-REG-00174">

In 2026, Ava runs a consulting business as a sole proprietor, and its net profit is \$80,000. She has no wages, and she also earns \$4,000 of interest on a savings account. Self-employment tax is 15.3% of 92.35% of net self-employment earnings. What amount may Ava deduct in computing her 2026 adjusted gross income for her self-employment tax? Round to the nearest dollar.

- \$0
  > This applies the rule for employees, who cannot deduct their share of FICA. A self-employed person deducts half of the self-employment tax in computing AGI.
- [o] \$5,652
  > Her self-employment tax is \$80,000 × 92.35% × 15.3% = \$11,304, and she deducts half of it.
- \$6,120
  > This applies the 15.3% rate to the full \$80,000 of profit (\$12,240) and deducts half. The tax applies to only 92.35% of net self-employment earnings.
- \$11,304
  > This is the full self-employment tax. Only half of it, the part that corresponds to an employer's share of FICA, is deductible.

A self-employed person pays both halves of Social Security and Medicare as self-employment tax of 15.3% on 92.35% of net self-employment earnings. Ava's tax base is \$80,000 × 92.35% = \$73,880, and her tax is \$73,880 × 15.3% = \$11,304. She deducts half, \$5,652, in computing AGI. Her interest income is not self-employment income and does not enter the computation, and her earnings are well below the Social Security wage base.

```drawing
id: FIG-REG-00575
# Ava deducts half of the tax, not all of it
text: Bars to compare. The profit: $80,000: $73,880 (92.35%, taxed at 15.3%) and $6,120. The self-employment tax: $11,304: $5,652 (Ava deducts this half) and $5,652.
stack max=80000 The profit: $80,000
- gray 73880 $73,880 ;; 92.35%, taxed at 15.3%
- (hatch) 6120 $6,120
stack max=11304 The self-employment tax: $11,304
- green 5652 __$5,652__ ;; Ava deducts this half
- gray 5652 $5,652
[phone]
stack max=80000 The profit: $80,000
- gray 73880 $73,880 ;; 92.35%, taxed at 15.3%
- (hatch) 6120 $6,120 ;; Not taxed
stack max=11304 The self-employment tax: $11,304
- green 5652 __$5,652__ ;; Ava deducts this half
- gray 5652 $5,652 ;; Not deducted
```

</MultipleChoice>

### The Trust Fund Recovery Penalty {/* #the-trust-fund-recovery-penalty */}

<Picture name="payroll-trust-vault" />

The income tax and employee FICA an employer withholds are held **in trust** for the government. If they are not paid over, the IRS can assess a penalty equal to **100%** of the unpaid trust fund taxes against any **responsible person** (such as an owner, officer, or bookkeeper with authority over payments) who **willfully** failed to pay them. The penalty is personal, so it can be collected from the individual even if the business has failed. The employer's own matching share of FICA and its FUTA tax are not trust fund taxes, so the penalty does not reach them.

> **Example:** Kodiak Corp. leaves \$77,200 of quarterly payroll taxes unpaid: \$44,000 of federal income tax withheld from employees, \$16,000 of employee FICA, \$16,000 of matching employer FICA, and \$1,200 of FUTA. The trust fund recovery penalty reaches the **\$60,000** withheld from employees' paychecks (\$44,000 plus \$16,000), while the remaining **\$17,200** of employer payroll tax stays strictly a corporate debt.

```drawing
id: FIG-REG-00075
# Only the withheld payroll taxes reach a person
text: A bar of Kodiak Corp.'s $77,200 unpaid payroll taxes split into two parts. The $60,000 withheld from employees' pay ($44,000 income tax plus $16,000 employee FICA) is a personal trust fund penalty. The $17,200 of employer FICA and FUTA stays a corporate debt.
slide: reg/5.7/trust
stack max=77200 Unpaid payroll taxes: $77,200
- green 60000 $60,000 ;; Personal penalty (withheld tax)
- gray 17200 $17,200 ;; Corporate debt only
```

Two tests decide who can owe it, and the same person must meet both. A **responsible person** has real authority over which bills the business pays, whatever his or her title is. The failure is **willful** if that person knew that the withheld taxes were unpaid, or recklessly ignored the risk, and paid someone else instead. An intent to cheat the government is not required.

> **Example:** For six months, while Kodiak Corp. runs out of money, Grant, its chief financial officer, pays the suppliers and sends nothing to the IRS. Who can owe the \$60,000?
>
> | Person | Responsible? | Willful? | Penalty |
> |---|---|---|---:|
> | **Grant**, who decides which bills are paid | Yes | Yes, he knew and paid the suppliers | \$60,000 |
> | **Nadia**, a bookkeeper who prints only the checks that Grant approves | No | Does not matter | \$0 |
> | **Owen**, who owns 40% of the shares but signs and decides nothing | No | Does not matter | \$0 |
>
> If Nadia could choose the bills and sign the checks, she could be liable too. That Grant wanted to save the company does not help him.

More than one person can meet both tests. The IRS may assess the full amount against each of them, but it collects the tax only once, and a person who pays more than his or her share can seek **contribution** from the others.

An order from the boss is no defense. In [*Howard v. United States*](https://static.case.law/f2d/711/html/0729-01.html) (1983), the treasurer of Eden Marketing, a small company that sold skin care products, had \$8,000 of back payroll taxes paid in May 1978. The chief executive ordered him not to pay the IRS any more, and over that summer he signed at least 36 checks to other creditors. When the company had no assets left, the IRS assessed him \$22,671.76, all of the withheld tax that was unpaid for two quarters. A federal appeals court agreed: he could sign checks and knew about the taxes, so he was responsible and willful, even though he might have been fired for paying them.

<MultipleChoice id="MCQ-REG-00175">

Kodiak Corp. stopped paying over its payroll taxes and later went out of business. The unpaid amounts for its last two quarters are:

| Item | Amount |
|---|---:|
| Federal income tax withheld from employees' wages | \$40,000 |
| Social Security and Medicare tax withheld from employees' wages | 15,300 |
| Kodiak's matching share of Social Security and Medicare tax | 15,300 |
| FUTA tax | 840 |

Kodiak's CFO, who signed all of its checks, knew the taxes were unpaid and chose to pay suppliers instead. What is the maximum trust fund recovery penalty the IRS can assess against the CFO?

- \$15,300
  > This counts only the employees' Social Security and Medicare tax. The income tax withheld from employees' wages is also held in trust for the government.
- \$40,000
  > This counts only the withheld income tax. The employees' share of Social Security and Medicare tax, which Kodiak also withheld, is a trust fund tax too.
- [o] \$55,300
  > The penalty equals 100% of the taxes withheld from employees: \$40,000 of income tax plus \$15,300 of employee FICA.
- \$70,600
  > This adds Kodiak's matching share of FICA. The employer's own payroll taxes are not withheld from anyone, so they are not trust fund taxes.

The trust fund recovery penalty equals 100% of the unpaid taxes an employer withheld from its employees: income tax withholding and the employees' share of Social Security and Medicare tax. The CFO is a responsible person, with authority over Kodiak's payments, and acted willfully by paying other creditors while knowing the taxes were unpaid. The penalty is \$40,000 + \$15,300 = \$55,300. Kodiak's matching FICA and its FUTA tax remain debts of the corporation only.

```drawing
id: FIG-REG-00576
# What came out of paychecks, and what did not
text: The CFO may owe $55,300: $40,000: Income tax withheld; $15,300: FICA withheld. Only Kodiak owes $16,140: $15,300: Its own share of FICA; $840: FUTA.
buckets
- __The CFO may owe $55,300__
  - $40,000 ;; Income tax withheld
  - $15,300 ;; FICA withheld
- Only Kodiak owes $16,140
  - $15,300 ;; Its own share of FICA
  - $840 ;; FUTA
```

</MultipleChoice>

### Depositing Employment Taxes {/* #depositing-employment-taxes */}

<Picture name="calendar" />

An employer deposits the income tax it withholds and both shares of FICA on one of two schedules. It does not choose: the schedule for each calendar year is set by the total of these taxes it reported for a **lookback period**, the 12 months ending on June 30 of the prior year. For 2026, the lookback period runs from July 1, 2024, through June 30, 2025.

```drawing
id: FIG-REG-00076
# The taxes of one year set the schedule for another
text: A timeline of 2024 to 2026. The taxes reported from July 1, 2024, to June 30, 2025, decide whether the employer deposits monthly or semiweekly in 2026. The second half of 2025 does not count.
timeline 0..36 pad=0
- year gray 0..12 2024
- year gray 12..24 2025
- year gray 24..36 2026
- 6 July 1
- 18 June 30
- span green 6..18 The lookback period
- span green 24..36 The schedule it sets
```

| Taxes Reported for the Lookback Period | Schedule | Deposit Due |
|---|---|---|
| \$50,000 or less | **Monthly** | By the 15th day of the following month |
| More than \$50,000 | **Semiweekly** | For wages paid Wednesday, Thursday, or Friday, by the following Wednesday; for wages paid Saturday through Tuesday, by the following Friday |

A new employer has no taxes in its lookback period, so it starts as a monthly depositor.

> **Example:** Kodiak Corp. reported \$64,000 of these taxes from July 1, 2024, through June 30, 2025, but only \$42,000 for calendar year 2025.
>
> - **Which schedule?** The lookback period decides, and \$64,000 is more than \$50,000, so Kodiak is a **semiweekly** depositor for all of 2026. The lower total for 2025 does not matter.
> - **Payday on Friday, March 13, 2026:** the deposit is due the following Wednesday, March 18.
> - **Payday on Monday, March 16, 2026:** the deposit is due the following Friday, March 20.
>
> The date on which wages are paid sets the deadline, not the last day of the pay period.

Two rules can change the deadline. An employer that accumulates **\$100,000 or more** of taxes on any day must deposit them by the **next business day**, and a monthly depositor that does so becomes a **semiweekly depositor** for the rest of that year and all of the next. At the other end, an employer whose taxes for the current quarter total less than **\$2,500** may pay them with its Form 941 instead of depositing them. FUTA tax follows its own rule: the employer deposits it by the end of the month after a quarter once the undeposited amount exceeds \$500.

> **Example:** Bear Co. is a monthly depositor. On Tuesday, May 12, 2026, it pays bonuses and accumulates \$115,000 of withheld income tax and FICA. The deposit is due the next business day, Wednesday, May 13, and Bear is a semiweekly depositor for the rest of 2026 and all of 2027.

> **Example:** By March 31, each of Polar Inc.'s 15 employees has earned more than \$7,000, so Polar owes 15 × \$42 = \$630 of FUTA tax. That is more than \$500, so it must deposit it by April 30. A shop with 10 such employees owes \$420. It carries the \$420 forward until its total passes \$500, or pays it with Form 940 after the end of the year.

<MultipleChoice id="MCQ-REG-00176">

Panda Industries reported \$72,000 of withheld income tax and FICA for the period July 1, 2024, through June 30, 2025, and \$45,000 for calendar year 2025. On Friday, March 13, 2026, it pays wages on which it owes \$6,000 of withheld income tax and FICA. By what date must Panda deposit these taxes?

- Monday, March 16, 2026
  > This applies the next-business-day rule, which applies only when an employer accumulates \$100,000 or more of taxes on a single day.
- [o] Wednesday, March 18, 2026
  > Panda is a semiweekly depositor, and taxes on wages paid on a Friday are due the following Wednesday.
- Friday, March 20, 2026
  > A Friday deadline applies to wages paid Saturday through Tuesday. Taxes on wages paid Wednesday through Friday are due the following Wednesday.
- Wednesday, April 15, 2026
  > This treats Panda as a monthly depositor because of its \$45,000 for 2025. The schedule depends on the lookback period, July 1, 2024, through June 30, 2025, when Panda reported more than \$50,000.

An employer's deposit schedule for 2026 depends on the taxes it reported for its lookback period, July 1, 2024, through June 30, 2025. Panda reported \$72,000, more than \$50,000, so it is a semiweekly depositor for all of 2026, whatever its total for calendar year 2025. A semiweekly depositor must deposit taxes on wages paid on a Wednesday, Thursday, or Friday by the following Wednesday. Panda paid wages on Friday, March 13, so its \$6,000 deposit is due Wednesday, March 18. The \$100,000 next-day rule does not apply to a \$6,000 liability.

```drawing
id: FIG-REG-00577
# Friday's taxes are due the next Wednesday
text: A timeline. Friday, March 13: Panda pays wages. Monday, March 16: For $100,000 or more. Wednesday, March 18: Semiweekly depositors. April 15: Monthly depositors. Panda reported $72,000 in the lookback period, over $50,000, so it is semiweekly.
timeline 0..10
- 1 w=340 Friday, March 13 ;; Panda pays wages
- 3.7 w=360 Monday, March 16 ;; For $100,000 or more
- 6.4 w=380 __Wednesday, March 18__ ;; Semiweekly depositors
- 9 w=300 April 15 ;; Monthly depositors
small Panda reported $72,000 in the lookback period, over $50,000, so it is semiweekly.
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00177">

Grizzly Inc. is a monthly schedule depositor for 2026. On Tuesday, May 12, 2026, it pays its employees wages and annual bonuses on which it owes \$110,000 of withheld income tax and FICA. By what date must Grizzly deposit these taxes, and which deposit schedule applies to it afterward, respectively?

- May 13; monthly for the rest of 2026
  > The deposit date is right, but a monthly depositor that accumulates \$100,000 on any day becomes a semiweekly depositor for the rest of that year and the next year.
- June 15; monthly for the rest of 2026
  > This applies the monthly schedule. Any employer that accumulates \$100,000 or more of taxes on a single day must deposit them by the next business day.
- [o] May 13; semiweekly for the rest of 2026 and all of 2027
  > The \$110,000 liability must be deposited by the next business day, and reaching \$100,000 makes Grizzly a semiweekly depositor for the rest of 2026 and for 2027.
- May 15; semiweekly for the rest of 2026 and all of 2027
  > This applies the semiweekly deadline for wages paid on a Tuesday. The \$100,000 rule overrides both schedules and requires deposit by the next business day.

An employer that accumulates \$100,000 or more of withheld income tax and FICA on any day must deposit it by the next business day, whatever its usual schedule. Grizzly's \$110,000 liability arose on Tuesday, May 12, so it must deposit by Wednesday, May 13. A monthly depositor that triggers this rule becomes a semiweekly depositor the next day and stays one for the rest of the calendar year and for the following year, so Grizzly follows the semiweekly schedule for the rest of 2026 and all of 2027.

```drawing
id: FIG-REG-00578
# One payday changes the schedule through 2027
text: A timeline. May 12: $110,000, due the next day. A period: Monthly. A period: Semiweekly.
timeline 0..24 pad=0
- year gray 0..12 2026
- year gray 12..24 2027
- 4.4 w=420 May 12 ;; $110,000, due the next day
- span gray 0..4.4 Monthly
- span green 4.4..24 Semiweekly
```

</MultipleChoice>

---

## Worker Classification {/* #worker-classification */}

### Why It Matters {/* #why-it-matters */}

<Picture name="reg/5.1/team" />

For an **employee**, the business must withhold income tax and FICA, pay the employer's share of FICA and FUTA, and issue a Form W-2. For an **independent contractor**, it does none of these. It simply reports the payments on **Form 1099-NEC** once they reach the reporting threshold, which rose from \$600 to **\$2,000** for payments made after 2025 (and is indexed after 2026, to \$2,100 for payments made in 2027). The contractor pays self-employment tax. Misclassifying an employee as a contractor can leave the business owing the employment taxes it should have withheld and paid, plus penalties and interest.

> **Example:** Grizzly Inc. pays Mia \$60,000 a year to photograph its tents. If she is an employee, Grizzly also pays 7.65% × \$60,000 = \$4,590 of FICA and \$42 of FUTA, so she costs it **\$4,632** more than her salary. If she is a contractor, Grizzly pays her \$60,000 and no payroll tax at all.

<RealExample logos="uber" title="Why classification matters in Uber's annual report">

The cost of employee status is large enough to appear as a major business risk for platform companies. Uber treats its drivers as independent contractors rather than employees. In its Form 10-K for 2025, Uber warns investors that its business would be adversely affected if drivers were classified as employees, workers, or quasi-employees, because reclassification would bring payroll tax withholding, employer FICA and FUTA obligations, and benefit costs across its workforce.

</RealExample>

<MultipleChoice id="MCQ-REG-00178">

In 2026, Polar Co. pays a freelance graphic designer \$9,000 for a new logo and website graphics. The designer works in her own studio with her own equipment, sets her own hours, and serves many other clients, so she is an independent contractor. Which of the following must Polar do with respect to the payments?

- Withhold income tax and FICA from each payment
  > Withholding applies to an employee's wages. A business withholds nothing from payments to an independent contractor.
- Pay its own share of FICA and FUTA on the payments
  > The employer's share of FICA and FUTA is owed only on employees' wages. The contractor pays self-employment tax on her own earnings instead.
- [o] Report the payments on Form 1099-NEC
  > A business reports payments to an independent contractor on Form 1099-NEC once they reach the reporting threshold, and \$9,000 is well above it.
- Report the payments on a Form W-2 by January 31
  > Form W-2 reports an employee's wages and the taxes withheld from them. Payments to a contractor go on Form 1099-NEC.

Worker classification decides a business's employment tax duties. For an employee, it withholds income tax and FICA, pays its own share of FICA and FUTA, and issues a Form W-2. For an independent contractor, it does none of these; it reports the payments on Form 1099-NEC once they reach the threshold (\$2,000 for payments made after 2025). The designer controls how, when, and where she works, so Polar's only duty is to file a Form 1099-NEC, and she pays self-employment tax on what she earns.

</MultipleChoice>

### The Common Law Control Test {/* #the-common-law-control-test */}

For employment taxes, the IRS asks whether the business has the **right to control** what work is done **and how** it is done. A business that controls only the result is dealing with an independent contractor. The IRS groups the evidence into three categories:

| Category | Points Toward an Employee | Points Toward a Contractor |
|---|---|---|
| **Behavioral control** | The business gives detailed instructions on how, when, and where to work, and trains the worker in its methods | The worker decides how to do the job |
| **Financial control** | The business pays regular wages, reimburses expenses, and provides the tools; the worker has no real chance of profit or loss | The worker invests in their own equipment, pays their own expenses, can make or lose money, and offers services to the public |
| **Relationship of the parties** | Employee benefits, an indefinite relationship, work that is a key part of the regular business | A written contract for a specific project, no benefits, a set end date |

No single factor decides the question, and a contract that calls the worker an "independent contractor" does not control if the facts show otherwise. A business or worker can ask the IRS for a determination on **Form SS-8**.

<RealExample logos="fedex" title="Contractors on paper, employees in court">

<Picture name="reg/5.1/van" />

FedEx Ground's drivers in California had signed agreements that called them independent contractors, and on paper nobody at FedEx could set their hours or their route. But FedEx told them which packages to deliver and when, required a uniform and neat, trimmed hair, and planned loads that filled 9.5 to 11 hours a day. In [*Alexander v. FedEx Ground*](https://static.case.law/f3d/765/html/0981-01.html) (2014), a federal appeals court held that the drivers, about 2,300 of them, were employees. The court applied California's test, not the IRS's, but both turn on who has the right to control how the work is done.

</RealExample>

<RealExample logos="microsoft" title="When misclassified freelancers claimed benefits">

Misclassification can cost a company more than back payroll taxes. Around 1990, Microsoft engaged freelancers who signed agreements stating they were independent contractors responsible for their own taxes, yet they worked alongside regular employees on the same teams, under the same supervisors, and on the same schedules. After an IRS audit concluded that many of them were common law employees, a federal appeals court held in *Vizcaino v. Microsoft* (1997) that the misclassified workers were also eligible to participate in Microsoft's employee stock purchase plan.

</RealExample>

> **Example:** Kodiak Partners hires a bookkeeper who sets her own hours, uses her own computer and software, works for several other clients, and bills a flat fee each month. Kodiak tells her what reports it needs but not how to prepare them. The evidence points to an **independent contractor**. If Kodiak instead set her hours, gave her a desk and company software, and paid her an hourly wage with benefits, she would likely be an **employee**.

For minimum wage and overtime purposes, the **Fair Labor Standards Act (FLSA)** uses a separate "economic reality" test, and the Department of Labor's rule interpreting it has been revised several times in recent years. The IRS common law test for employment taxes has not changed. Agency law draws the same employee and contractor line for tort liability, as described in [Agency](./agency.md#employees-and-independent-contractors).

<MultipleChoice id="MCQ-REG-00179">

Polar Co. engages a web designer to redesign its online store. Which of the following facts most strongly indicates that the designer is Polar's employee for employment tax purposes?

- [o] Polar sets her hours and trains her in its design methods
  > This is behavioral control: Polar decides when she works and how she does the job, which is the heart of the common law test for an employee.
- Her written contract describes her as an independent contractor
  > A label in a contract does not decide the question when the facts show otherwise, and in any case this one points toward contractor status.
- She uses her own computer and design software for the work
  > Investing in her own tools is financial independence, which points toward an independent contractor.
- She is paid a flat fee for each completed project
  > Payment by the job, rather than regular wages, points toward an independent contractor.

For employment taxes, the IRS asks whether the business has the right to control what work is done and how it is done. Evidence falls into behavioral control, financial control, and the relationship of the parties. Setting a worker's hours and training her in the company's methods is strong evidence of behavioral control and points to an employee. Her own equipment and a flat fee per project point the other way, and the contract's label does not control.

</MultipleChoice>

### Statutory Employees and Statutory Nonemployees {/* #statutory-employees-and-statutory-nonemployees */}

<Picture name="reg/5.1/w2" />

For a few kinds of workers, the Internal Revenue Code settles the question by statute instead of leaving it to the control test.

**Statutory employees** are treated as employees for FICA even if the common law test would make them independent contractors. They are full-time life insurance sales agents; full-time traveling or city salespeople who take orders for the business from retailers, wholesalers, restaurants, and similar customers; agent or commission drivers who distribute food, beverages other than milk, or laundry services; and home workers who make goods to the business's specifications from materials it supplies. Each must do the work personally, have no substantial investment in facilities other than transportation, and have a continuing relationship with the business. The business withholds and pays Social Security and Medicare tax on their pay, but it does **not withhold income tax**. They receive a Form W-2 with the statutory employee box checked and deduct their business expenses on Schedule C, and they owe no self-employment tax on that pay.

```drawing
id: FIG-REG-00077
# Four kinds of statutory employees
text: The four kinds of statutory employees: a full-time life insurance agent, a full-time traveling salesperson who takes orders from businesses, a driver who distributes food, laundry, or beverages other than milk, and a home worker who uses the business's materials.
slide: reg/5.1/statute/2
cards h=230
- ![insurance] Life insurance // agent ;; Full time
- ![salesperson] Traveling // salesperson ;; Full time, with orders // from businesses
- ![driver] Commission // driver ;; Food, laundry, or // drinks but not milk
- ![home] Home // worker ;; With the business's // materials
```

<Picture name="reg/5.1/realtor" />

**Statutory nonemployees** are treated as **self-employed** whatever the control test would say. They are **licensed real estate agents** and **direct sellers**, such as people who sell consumer products in homes rather than in a permanent retail store, whose pay is tied to their sales or output rather than their hours, under a written contract providing that they will not be treated as employees for federal tax purposes. The business withholds nothing and owes no FICA or FUTA on their pay, and the worker pays self-employment tax.

<MultipleChoice id="MCQ-REG-00180">

In 2026, Kodiak Realty pays Ben, a licensed real estate agent, \$90,000 of commissions based entirely on his sales. Their written contract states that he will not be treated as an employee for federal tax purposes, but Kodiak trains him, sets his hours, and requires weekly meetings. How should Kodiak treat the commissions for employment taxes?

- Withhold income tax and FICA, because Kodiak controls how Ben works
  > Under the common law test, Kodiak's control might make Ben an employee, but a licensed real estate agent paid by sales under such a contract is a statutory nonemployee, whatever the control test says.
- Withhold FICA but not income tax, because Ben is a statutory employee
  > Statutory employees are certain drivers, life insurance agents, traveling salespeople, and home workers. A real estate agent paid by sales under such a contract is a statutory nonemployee.
- Pay FUTA on the first \$7,000, but withhold nothing
  > FUTA, like FICA, applies only to wages paid to employees. A statutory nonemployee is treated as self-employed for all federal tax purposes.
- [o] Withhold nothing, because Ben is treated as self-employed
  > A licensed real estate agent paid for sales, under a written contract saying he is not an employee, is a statutory nonemployee and is treated as self-employed.

Licensed real estate agents and direct sellers are statutory nonemployees when substantially all of their pay is tied to sales or output rather than hours and a written contract provides that they will not be treated as employees for federal tax purposes. Ben meets every condition, so he is treated as self-employed even though Kodiak's training and set hours would point toward an employee under the control test. Kodiak withholds no income tax or FICA and owes no FICA or FUTA of its own; Ben pays self-employment tax on his commissions.

```drawing
id: FIG-REG-00581
# Three conditions, whatever the control test says
text: Questions in order. Is Ben a licensed real estate agent? If no: The control test decides. Is his pay tied to his sales? If no: The control test decides. Does the contract say he is no employee? If no: The control test decides. At the end: Self-employed by law.
fork
- Is Ben a licensed real estate agent? | No > The control test decides
- Is his pay tied to his sales? | No > The control test decides
- Does the contract say he is no employee? | No > The control test decides
- (end) Self-employed by law
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00181">

In 2026, Cara earns \$50,000 as a full-time commission driver delivering bread for Polar Co., a wholesale bakery. She does all the driving, and her van is her only investment in the work. The common law control test would make her an independent contractor. Which taxes must Polar withhold from her pay?

- [o] FICA but no income tax, because she is a statutory employee
  > A commission driver who distributes bakery products is a statutory employee, so Polar withholds and matches FICA, but it withholds no income tax.
- FICA and income tax, because she is a statutory employee
  > Statutory employees are treated as employees for FICA only. The business does not withhold income tax from their pay.
- Income tax but no FICA, because she is a statutory employee
  > This reverses the rule. Statutory employees are subject to FICA, and it is income tax withholding that does not apply.
- Neither FICA nor income tax, because she is an independent contractor
  > The control test would make Cara a contractor, but the statute treats a commission driver distributing bakery products as an employee for FICA.

Certain workers are statutory employees for FICA even if they would be independent contractors under the common law, including agent or commission drivers who distribute food or beverages other than milk. Cara drives full time distributing bread, does the work personally, and has no substantial investment other than her van, which is transportation. Polar withholds and matches Social Security and Medicare tax on her \$50,000 but withholds no income tax. Cara receives a Form W-2 with the statutory employee box checked and deducts her expenses on Schedule C.

```drawing
id: FIG-REG-00582
# Cara stands between an employee and a contractor
text: A table. FICA withheld?, Contractor: No; Cara: Yes; Employee: Yes. Income tax withheld?, Contractor: No; Cara: No; Employee: Yes. Form, Contractor: 1099-NEC; Cara: W-2; Employee: W-2.
table | Contractor | Cara | Employee
- FICA withheld? | No | __Yes__ | Yes
- Income tax withheld? | No | __No__ | Yes
- Form | 1099-NEC | W-2 | W-2
[phone]
table | Contractor | Cara | Employee
- FICA | No | __Yes__ | Yes
- Income tax | No | __No__ | Yes
```

</MultipleChoice>

---

## The Affordable Care Act {/* #the-affordable-care-act */}

The **Patient Protection and Affordable Care Act (ACA)** shapes health coverage through employer requirements, individual tax credits, and a small-employer credit.

### The Employer Mandate {/* #the-employer-mandate */}

<Picture name="aca-fte-scale" />

An **applicable large employer (ALE)**, one with **50 or more** full-time employees (including full-time equivalents) in the prior year, must offer health coverage to its full-time employees (those averaging **30 or more** hours a week) or risk an **employer shared responsibility payment**. The payment is triggered only when at least one full-time employee buys coverage on an exchange and receives a premium tax credit. There are two versions:

- **The no-coverage penalty (Penalty A):** if the ALE fails to offer minimum essential coverage to at least 95% of its full-time employees and their dependents, it owes an annual amount for each full-time employee, minus the first 30.
- **The unaffordable-or-inadequate coverage penalty (Penalty B):** if the ALE offers coverage to at least 95% of its full-time employees, but the coverage is not affordable or does not provide minimum value, it owes an annual amount for each full-time employee who receives a premium tax credit. This per-employee amount is larger, but the total can never exceed what the ALE would have owed under Penalty A for offering no coverage at all.

The two penalties do not stack: an ALE that offers coverage to at least 95% of its full-time employees can owe only Penalty B. Both penalty amounts and the affordability percentage are indexed each year for inflation:

| Year | No-Coverage Penalty (Penalty A) | Unaffordable-or-Inadequate Coverage Penalty (Penalty B) | Affordability Percentage |
|---|---:|---:|---:|
| **2026** | \$3,340 per full-time employee (after first 30) | \$5,010 per full-time employee receiving a credit | 9.96% |
| **2027** | \$3,780 per full-time employee (after first 30) | \$5,670 per full-time employee receiving a credit | 10.22% |

> **Example:** Polar Inc. is an ALE for 2026 with 42 full-time employees.
>
> - **No offer of coverage:** at least one full-time employee gets a premium tax credit, so Polar owes Penalty A for everyone but the first 30: 12 × \$3,340 = **\$40,080** for the year. Its part-time employees are not in this count.
> - **An offer that is not affordable, and 3 full-time employees get the credit:** Penalty B is 3 × \$5,010 = **\$15,030**.
> - **The same offer, and 10 full-time employees get the credit:** 10 × \$5,010 = \$50,100, but Penalty B cannot exceed what Polar would owe for no offer, so it pays **\$40,080**.

Two standards decide whether an employer's offer avoids Penalty B:

- **Minimum value:** a plan provides minimum value if it is designed to pay at least **60%** of the total expected medical costs for a standard population and includes substantial coverage of inpatient hospital and physician services.
- **Affordability and safe harbors:** coverage is affordable if the employee's required contribution for the lowest-cost **self-only** minimum-value plan offered does not exceed the indexed percentage of the employee's **household income** (9.96% for 2026; 10.22% for 2027). Because an employer rarely knows an employee's full household income, IRS rules provide **three employer affordability safe harbors**:
  1. **Form W-2 wages safe harbor:** testing the employee's required self-only premium against Box 1 wages on Form W-2.
  2. **Rate-of-pay safe harbor:** testing the monthly self-only premium against the employee's monthly salary (or hourly rate multiplied by 130 hours for hourly workers).
  3. **Federal Poverty Line (FPL) safe harbor:** testing the monthly self-only premium against the federal poverty line for a single individual divided by 12.

> **Example:** Ben works full-time for Polar Inc., and his household income for 2026 is \$40,000. Coverage is affordable for him if his share of the cheapest self-only plan is no more than 9.96% × \$40,000 = \$3,984 a year, or **\$332 a month**. Polar doesn't have to ask what his household earns. If Ben's share passes one of the three safe harbors, such as 9.96% of the wages on his Form W-2, the offer counts as affordable for the employer payment.

ALEs report their offers of coverage to the IRS and employees on **Forms 1094-C and 1095-C**. The IRS has **6 years** after the due date of those forms (or the date they were filed, if later) to assess an employer shared responsibility payment, and an employer has at least **90 days** to respond to the IRS's first letter proposing one.

```drawing
id: FIG-REG-00078
# Which payment does an employer owe?
text: Three questions. Is it an applicable large employer? If not, it owes nothing. Did a full-time employee get a premium tax credit? If not, it owes nothing. Did it offer coverage to at least 95% of its full-time employees? If not, it pays for all of them, minus 30. If so, it pays only for each one who got the credit.
slide: reg/5.2/none
fork
- Is it an applicable large employer? | No > It owes nothing
- Did a full-time employee get a premium tax credit? | No > It owes nothing
- Did it offer coverage to at least 95% of its full-time employees? | No > It pays for all, minus 30
- (end) It pays for those with the credit
```

Individuals no longer face a federal penalty for going without coverage. The individual shared responsibility payment was reduced to zero beginning in 2019.

<MultipleChoice id="MCQ-REG-00182">

Throughout 2026, Bear Co., an applicable large employer, offers its 100 full-time employees health coverage that provides minimum value but is unaffordable for 15 of them. Five of the 15 receive a premium tax credit for exchange coverage for all 12 months. The 2026 annual payment amounts are \$3,340 per full-time employee for offering no coverage and \$5,010 per employee for unaffordable coverage. What is Bear's employer shared responsibility payment for 2026?

- [o] \$25,050
  > Bear offered coverage, so only the unaffordable-coverage payment applies, for each employee who received a credit: 5 × \$5,010. That is less than the no-offer amount, which caps it.
- \$41,750
  > This charges both amounts for each of the 5 employees. The two payments do not stack; an employer that offers coverage owes only the unaffordable-coverage amount.
- \$75,150
  > This charges the \$5,010 for all 15 employees whose coverage was unaffordable. The payment is owed only for full-time employees who actually receive a premium tax credit.
- \$233,800
  > This is the no-offer payment, (100 - 30) × \$3,340. Bear offered coverage to all of its full-time employees, so that amount serves only as a cap.

An applicable large employer that offers minimum essential coverage to at least 95% of its full-time employees cannot owe the no-coverage penalty (Penalty A). If the coverage is unaffordable or lacks minimum value, the employer owes the unaffordable-or-inadequate coverage penalty (Penalty B) for each full-time employee who buys exchange coverage and receives a premium tax credit, but never more than the no-coverage penalty. Bear owes 5 × \$5,010 = \$25,050, well below the \$233,800 cap. The 10 employees with unaffordable offers who did not receive a credit trigger nothing.

</MultipleChoice>

### Counting Full-Time Equivalents {/* #counting-full-time-equivalents */}

<Picture name="hourjar" />

Whether an employer is an ALE for a year depends on its workforce in the **prior** calendar year. For each month of that year, count the full-time employees (those with at least 130 hours of service in the month, the monthly equivalent of 30 hours a week) and add the **full-time equivalents**: the total hours of all other employees for the month, counting no more than 120 hours for any one employee, divided by 120. Independent contractors are not employees and are excluded from the count. If the average of the 12 monthly totals is 50 or more, the employer is an ALE for the current year, unless the **seasonal worker exception** applies. Under that exception, an employer is **not** an ALE if its workforce exceeded 50 full-time employees and FTEs for **120 days or fewer** (or 4 calendar months) during the prior year and the employees pushing the total over 50 during that period were **seasonal workers**. Part-time employees count toward ALE status, but the mandate concerns offers of coverage to full-time employees only.

> **Example:** In every month of 2025, Grizzly Inc. had 40 full-time employees and 30 part-time employees who each worked 80 hours. The part-time hours total 2,400 a month, or 20 full-time equivalents, so Grizzly averaged 60 and is an ALE for 2026. It risks an employer shared responsibility payment if it does not offer coverage to its full-time employees, but it need not offer coverage to the part-time ones.

The test is the average of the year, not the busiest month or the last one:

> **Example:** Two employers count their months of 2025.
>
> - **Polar Inc.** has 42 full-time employees all year. From October to December, part-timers add 10 full-time equivalents, for a count of 52. The average is (9 × 42 + 3 × 52) ÷ 12 = 534 ÷ 12 = **44.5**, so Polar is not an ALE for 2026, even though its last three months were over 50.
> - **Panda Farms Inc.** has 45 employees for nine months, and from September to November it hires 80 seasonal workers to pick its apples, for a count of 125. The average is (9 × 45 + 3 × 125) ÷ 12 = 780 ÷ 12 = **65**. That is over 50, but Panda Farms passed 50 for 120 days or fewer, and only because of seasonal workers, so it is not an ALE either.

```drawing
id: FIG-REG-00079
# Part-time hours take Grizzly over the line
text: A bar in two parts for each month of 2025: 40 full-time employees and 20 full-time equivalents, which are 2,400 part-time hours divided by 120. The total is 60, over the line at 50.
slide: reg/5.2/fifty
stack max=60 Each month of 2025: 60 in all
- gray 40 40 ;; Full-time employees
- green 20 20 equivalents ;; 2,400 hours ÷ 120
- (mark) 50 50 makes an ALE
[phone]
stack max=60 Each month of 2025: 60 in all
- gray 40 40 ;; Full-time employees
- green 20 20 equivalents ;; 2,400 hours ÷ 120
- (mark) 50 ALE: 50
```

<RealExample logos="olive-garden" title="A test of schedules under 30 hours">

The line at 30 hours matters to a company that employs many part-timers. In 2012, before the employer rule took effect, Darden Restaurants, which owns Olive Garden, [ran a test in four markets](https://www.mprnews.org/story/2012/10/10/health-changes-spur-test-of-more-part-time-workers) with more workers on part-time schedules, under 30 hours a week. In December of that year, it [said that its full-time employees would stay full-time](https://nrn.com/restaurant-labor/darden-confirms-full-time-employee-hours-will-not-be-cut), after its own surveys found that the test had hurt morale and customer satisfaction. Shorter hours would not have taken a company that size out of the rule, since part-time hours count toward the 50. They change only who has to be offered coverage.

</RealExample>

<RealExample logos="starbucks" title="Benefits that start at 20 hours">

The 30 hours are what the law uses, and an employer may be more generous. In its [annual report for fiscal 2026](https://www.sec.gov/Archives/edgar/data/829224/000082922426000162/sbux-20260927.htm), Starbucks says that it offers health benefits to employees who work an average of 20 hours or more a week. For the count to 50 and the offer that an ALE must make, full-time still means 30.

</RealExample>

Most employers never reach the line. When the rule was about to start, in February 2014, the [Treasury said](https://home.treasury.gov/news/press-releases/jl2290) that about 96% of employers had fewer than 50 employees, so it did not apply to them.

<MultipleChoice id="MCQ-REG-00183">

In every month of 2025, Panda Industries had 44 full-time employees and 20 part-time employees who each worked 60 hours. On January 1, 2026, Panda laid off all of its part-time employees and 4 of its full-time employees, and it has 40 full-time employees throughout 2026. How many full-time employees, including full-time equivalents, does Panda count in deciding whether it is an applicable large employer for 2026?

- 40
  > This uses Panda's 2026 workforce. Status for a year is based on the employer's workforce in the prior calendar year, 2025.
- 44
  > This counts only the full-time employees. The hours of part-time employees are converted into full-time equivalents and added.
- [o] 54
  > Panda's 2025 count is 44 full-time employees plus 20 × 60 ÷ 120 = 10 full-time equivalents.
- 64
  > This counts each part-time employee as a full-time employee. Part-time hours are pooled and divided by 120, so 20 employees working 60 hours each make 10 equivalents.

ALE status for 2026 depends on Panda's workforce in 2025. Each month, Panda had 44 full-time employees, and its part-time employees worked 20 × 60 = 1,200 hours, which divided by 120 is 10 full-time equivalents, for a total of 54. Because 54 is at least 50, Panda is an applicable large employer for all of 2026, even though it now has only 40 employees, and it risks an employer shared responsibility payment if it does not offer them affordable coverage.

```drawing
id: FIG-REG-00584
# The 2025 count decides for all of 2026
text: Bars to compare. Each month of 2025: 54: 44 (full-time employees) and 10 (1,200 hours ÷ 120). All of 2026: 40: 40 (counts for 2027, not for 2026).
stack max=54 Each month of 2025: 54
- gray 44 44 ;; Full-time employees
- green 10 10 ;; 1,200 hours ÷ 120
stack max=54 All of 2026: 40
- (hatch) 40 40 ;; Counts for 2027, not for 2026
```

</MultipleChoice>

### The Premium Tax Credit {/* #the-premium-tax-credit */}

<Picture name="exchange" />

The **premium tax credit** is a **refundable** credit that helps individuals and families with household income of at least 100% of the federal poverty line pay for coverage bought on an exchange. A person who is offered affordable employer coverage that provides minimum value is not eligible. Most people receive the credit in advance, paid directly to the insurer, and reconcile it on **Form 8962** when they file.

Several changes now apply:

- **Income ceiling.** The temporary expansion that removed the 400% of poverty ceiling expired after 2025. For 2026, the credit is again generally limited to households with income up to 400% of the poverty line.
- **Repayment.** Beginning in 2026, the One Big Beautiful Bill Act (OBBBA, enacted July 4, 2025) removed the cap on repaying **excess advance payments**, so a taxpayer whose income turns out higher than estimated repays the full excess.
- **Eligibility.** Beginning in 2026, no credit is allowed for coverage bought through an income-based special enrollment period, or for certain lawfully present immigrants with income below the poverty line. Further OBBBA limits on which immigrants qualify begin in 2027 and are not expected to be eligible for testing until July 1, 2027.

<MultipleChoice id="MCQ-REG-00184">

Four individuals bought health insurance for all of 2026. None of them was eligible for Medicare or Medicaid, and none was offered coverage by an employer unless stated otherwise. Which of the following is most likely eligible for the premium tax credit?

- Ben, who bought exchange coverage after declining an affordable, minimum-value plan from his employer
  > A person who is offered employer coverage that is affordable and provides minimum value is not eligible, even if he turns it down and buys exchange coverage.
- Cy, who bought exchange coverage with household income at 90% of the poverty line
  > The credit is for households with income of at least 100% of the federal poverty line. Cy's income is below that floor.
- Dee, who bought coverage directly from an insurer, with household income at 250% of the poverty line
  > The credit helps pay for coverage bought on an exchange. A policy bought directly from an insurer, outside the exchange, does not qualify.
- [o] Eve, who bought exchange coverage with household income at 250% of the poverty line
  > Eve bought coverage on an exchange, has household income within the eligible range, and has no offer of employer coverage.

The premium tax credit is a refundable credit that helps individuals and families with household income of at least 100% of the federal poverty line pay for coverage bought on an exchange. For 2026, income is again generally limited to 400% of the poverty line. A person offered affordable employer coverage that provides minimum value is not eligible. Only Eve meets every condition: exchange coverage, income of 250% of the poverty line, and no employer offer.

</MultipleChoice>

### The Small Business Health Care Credit {/* #the-small-business-health-care-credit */}

A small employer with **fewer than 25** full-time equivalent employees and low average wages that pays at least half of its employees' premiums for coverage bought through the Small Business Health Options Program (SHOP) can claim a credit of up to **50%** of its premium contributions (35% for tax-exempt employers). The credit is available for two consecutive years.

<MultipleChoice id="MCQ-REG-00185">

Bruin Community Foundation, a tax-exempt organization, has 8 full-time equivalent employees with low average wages. In 2026, the first year it claims the small business health care credit, the total premiums for its employees' coverage bought through SHOP are \$80,000. Bruin pays \$48,000 of the premiums, and the employees pay the other \$32,000. Assume Bruin qualifies for the full credit percentage and no other limit applies. What is Bruin's small business health care credit for 2026?

- [o] \$16,800
  > A tax-exempt employer's credit is 35% of the premiums it pays: 35% × \$48,000.
- \$24,000
  > This uses the 50% rate for taxable employers. A tax-exempt employer's credit is limited to 35% of its premium contributions.
- \$28,000
  > This applies the 35% rate to the total premiums of \$80,000. The credit is based only on the premiums the employer pays, not those its employees pay.
- \$40,000
  > This applies the 50% rate for taxable employers to the total premiums. Both the rate and the base are wrong for Bruin.

A small employer with fewer than 25 full-time equivalent employees and low average wages that pays at least half of its employees' premiums for SHOP coverage can claim a credit of up to 50% of its own premium contributions, or 35% for a tax-exempt employer. Bruin has 8 full-time equivalents and pays 60% of the premiums, so it qualifies. Its credit is 35% × \$48,000 = \$16,800. Because 2026 is its first year, it can claim the credit again for 2027.

```drawing
id: FIG-REG-00586
# The 35% is of Bruin's part, not of all the premiums
text: Bars to compare. The premiums: $80,000: $48,000 (Bruin pays 60%) and $32,000 (the employees pay 40%). The credit: 35% of $48,000: $16,800.
stack max=80000 The premiums: $80,000
- green 48000 $48,000 ;; Bruin pays 60%
- gray 32000 $32,000 ;; The employees pay 40%
stack max=80000 The credit: 35% of $48,000
- green 16800 __$16,800__
```

</MultipleChoice>

#### Phase-Out of the Credit {/* #phase-out-of-the-credit */}

<Picture name="bakery" />

The full 50% (or 35%) rate goes only to the smallest, lowest-paying employers. The credit shrinks in two ways, and the two reductions are added together:

1. **Size.** If the employer has more than 10 full-time equivalent employees, the credit is reduced by the number of FTEs above 10, divided by 15. At 25 FTEs, nothing is left.
2. **Wages.** If the employer's average annual wages exceed an amount indexed for inflation, the credit is reduced by the excess divided by that amount. At twice that amount, nothing is left.

Both reductions are figured on the credit before any reduction. An employer with 16 FTEs whose average wages are one-fifth above the indexed amount loses 6/15 + 1/5 = 60% of its credit.

> **Example:** Kodiak Corp., a taxable employer, has 13 FTEs and average wages below the indexed amount, and it pays \$40,000 of its employees' SHOP premiums. The credit before the phase-out is 50% × \$40,000 = \$20,000. Kodiak has 3 FTEs above 10, so the credit is reduced by 3/15 × \$20,000 = \$4,000, to \$16,000.

Kodiak's \$16,000 is 40% of the premiums it pays, down from 50%.

```drawing
id: FIG-REG-00080
# Above 10 FTEs, the credit shrinks
text: A line that shows the credit as a share of premiums for a taxable employer with low average wages. It is 50% up to 10 full-time equivalents, then falls in a straight line to zero at 25. With 13, Kodiak Corp. gets 40%.
chart h=460 x=0..30 y=0..60:20 % xt="0 0 FTEs, 10 10, 13 13, 25 25" left=112 right=40
- line green 0,50 10,50 25,0 30,0
- dot green 13,40 at=14.5,46 ;; Kodiak Corp.: 40%
```

<MultipleChoice id="MCQ-REG-00186">

Grizzly Inc., a taxable employer, has 16 full-time equivalent employees, and its average annual wages are below the amount at which the wage reduction begins. In 2026, the first year it claims the small business health care credit, the premiums for its employees' SHOP coverage total \$80,000, of which Grizzly pays \$60,000 and its employees pay \$20,000. Assume no other limit applies. What is Grizzly's small business health care credit for 2026?

- \$10,800
  > This reduces the credit by 16/25, dividing all of Grizzly's FTEs by 25. The reduction counts only the FTEs above 10 and divides them by 15.
- \$12,000
  > This keeps 6/15 of the credit instead of taking it away. The 6/15 is the reduction, so Grizzly keeps the other 9/15.
- [o] \$18,000
  > The credit before the phase-out is 50% × \$60,000 = \$30,000, and having 6 FTEs above 10 reduces it by 6/15, or \$12,000.
- \$30,000
  > This is the full credit with no phase-out. With 16 FTEs, Grizzly has 6 more than 10, so its credit is reduced by 6/15.

A taxable small employer's credit starts at 50% of the premiums it pays, here 50% × \$60,000 = \$30,000; the premiums its employees pay are not part of the base. Grizzly has 16 FTEs, 6 more than 10, so the credit is reduced by 6/15, or 40%, which is \$12,000. Its average wages are below the indexed amount, so there is no wage reduction. The credit is \$30,000 - \$12,000 = \$18,000.

</MultipleChoice>

---

## Foreign Corrupt Practices Act {/* #foreign-corrupt-practices-act */}

The **Foreign Corrupt Practices Act of 1977 (FCPA)** has two parts.

### Anti-Bribery Provisions {/* #anti-bribery-provisions */}

<Picture name="offer" />

U.S. companies, companies listed in the United States, the officers, employees, and agents of both, and anyone acting in the United States may not **corruptly** pay, offer, or promise **anything of value** to a **foreign official**, a foreign political party, or a candidate for foreign office to obtain or keep business or to win **preferential treatment** from a foreign government. The prohibition covers cash, gifts, travel, and entertainment, and it reaches payments made through intermediaries when the payer knows some of the money will be passed on as a bribe.

There is one narrow exception and two defenses:

- **Facilitating payments** (sometimes called grease payments) to speed up **routine governmental actions**, such as processing a visa or connecting utilities, are not bribes. A payment to win a contract or a favorable decision never qualifies.
- It is a defense that the payment was **lawful under the written laws** of the foreign country.
- It is a defense that the payment was a **reasonable and bona fide expenditure**, such as travel and lodging, directly related to promoting products or performing a contract.

**Corruptly** means with the intent to sway an official's decision. An offer or a promise made with that intent is enough. If Kodiak Corp. promises a minister \$150,000 in March for a bus contract, and another company wins the contract in June, Kodiak has still broken the law, although it never paid anything and never got the business.

To tell a facilitating payment from a bribe, ask whether the official could have said no:

| What the Payment Buys | Could the Official Say No? | Result |
|---|---|---|
| \$40 to get a permit that is due, sooner | No, the clerk has to issue it | Allowed |
| \$300 to get a permit that the official may refuse | Yes | A bribe |
| \$5,000 to get a lower import duty | Yes | A bribe |

The amount does not decide it. What the payment was for does.

> **Example:** Kodiak Corp. invites two foreign officials to see its buses. It pays \$2,800 for their flights and \$1,200 for three nights in a hotel near the factory, and then \$6,000 for a week at a beach resort. The first **\$4,000** is a reasonable cost of showing the product, so Kodiak has a defense for it. The **\$6,000** has nothing to do with the buses, so it does not.

<MultipleChoice id="MCQ-REG-00187">

Panda Industries, a U.S. company, is trying to sell its water treatment equipment to foreign governments. Which of the following payments does the Foreign Corrupt Practices Act permit?

- A gift to a deputy minister that is customary in his country but not allowed by its written laws
  > The defense for local law requires that the payment be lawful under the country's written laws. Local custom or common practice is not enough.
- A \$300 payment to a licensing official to approve a permit the official has discretion to deny
  > A facilitating payment speeds up a routine, nondiscretionary action. Paying for a decision the official may refuse is a bribe, however small.
- A campaign contribution to a candidate for foreign office in return for a promise of future contracts
  > The FCPA covers payments to candidates for foreign office and to foreign political parties, not just to officials who already hold office.
- [o] Reasonable airfare and lodging for officials to attend a demonstration of Panda's equipment
  > Reasonable and bona fide travel and lodging costs directly related to promoting a company's products are a defense under the FCPA.

The FCPA bars corruptly paying, offering, or promising anything of value to a foreign official, a foreign political party, or a candidate for foreign office to obtain or keep business. It is a defense that a payment was lawful under the foreign country's written laws, or that it was a reasonable and bona fide expenditure directly related to promoting products or performing a contract. Paying officials' reasonable travel costs to see Panda's equipment demonstrated fits the second defense. The customary gift is not allowed by written law, the permit payment buys a discretionary decision, and the contribution seeks future contracts, so each is prohibited.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00189">

Panda Industries, a U.S. company, makes the following payments in a foreign country. Which of them is a permitted facilitating payment under the Foreign Corrupt Practices Act?

- A \$5,000 payment to a customs official to reduce the import duty Panda owes
  > Lowering a duty Panda owes is preferential treatment from a foreign government, not a routine action, so the payment is a bribe.
- A \$20,000 consulting fee, knowing most of it will go to the minister awarding a contract
  > Paying through an intermediary does not help when the payer knows the money will be passed on to win business. This is a bribe.
- A vacation for the procurement officer who is evaluating Panda's bid
  > The FCPA covers anything of value, including travel, and this gift is meant to help win a contract.
- [o] A \$40 payment to a clerk to process a routine permit application on time
  > A small payment that only speeds up a routine, nondiscretionary action the official must take anyway is a facilitating payment.

The FCPA bars corruptly paying, offering, or promising anything of value to a foreign official to obtain or keep business or to win preferential treatment. The narrow exception is a facilitating payment to speed up a routine governmental action, such as processing a permit, that the official has no discretion to refuse. Reducing a duty, steering a contract through a consultant, and a vacation for the officer judging a bid all seek a favorable decision, so each is prohibited whatever its size.

</MultipleChoice>

#### Who Is a Foreign Official {/* #who-is-a-foreign-official */}

<Picture name="clerk" />

The anti-bribery provisions reach payments to a **foreign official**, and the statute defines the term broadly: any officer or employee of a foreign government or of any department, agency, or **instrumentality** of one, or of a **public international organization** such as the World Bank, and anyone acting in an official capacity for any of them. Rank does not matter. A clerk is a foreign official just as a minister is.

The word instrumentality catches many companies off guard. A business that a foreign government owns or controls and that performs a function the government treats as its own, such as a national oil company, a state-owned utility, or a public hospital, is an instrumentality, so its employees are foreign officials even though they work for a company. Paying a purchasing manager at a state-owned oil company to win a supply contract violates the FCPA just as paying a minister would.

```drawing
id: FIG-REG-00081
# The people who work here are foreign officials
text: Three kinds of organizations that a foreign government can own or control: a national oil company, a state-owned utility, and a public hospital. Their employees are foreign officials.
slide: reg/5.3/official/2
cards h=220
- ![oilfield] National oil company
- ![windmills] State-owned utility
- ![hospital] Public hospital
```

<RealExample logos="goldman-sachs" title="A government fund, and a go-between">

<Picture name="coins" />

Business won from a government's investment fund counts too, and so does a bribe paid through somebody else. The government of Malaysia owned a fund called 1MDB. The SEC said that, beginning in 2012, former senior employees of Goldman Sachs used a go-between to bribe high-ranking officials in Malaysia and Abu Dhabi, and that the bank won business from the fund, including about \$6.5 billion of bond offerings. In [October 2020](https://www.sec.gov/news/press-release/2020-265), Goldman agreed to pay more than \$2.9 billion to settle with several governments and agencies.

</RealExample>

The definition has limits. An employee of a **privately owned** foreign company is not a foreign official, so a kickback to a private customer's purchasing agent falls outside the anti-bribery provisions. It may still violate other laws, and an issuer that records it falsely violates the accounting provisions described below.

<MultipleChoice id="MCQ-REG-00188">

Panda Industries, a U.S. company, is trying to sell its water pumps abroad and is considering payments to four people to help win orders. Which of the following is a foreign official under the Foreign Corrupt Practices Act?

- The purchasing manager of a privately owned foreign construction firm
  > A privately owned company is not part of a foreign government, so its employees are not foreign officials, however large the order.
- [o] A buyer for a utility owned and controlled by a foreign government
  > A utility that a foreign government owns and controls is an instrumentality of that government, so its employees are foreign officials.
- A foreign consultant Panda hires to help prepare its bids
  > A private consultant is not an official. A payment through a consultant violates the FCPA only if Panda knows it will be passed on to an official.
- A U.S. customs officer who inspects Panda's exports
  > The FCPA covers foreign officials. Paying a U.S. official is a crime under other federal laws.

The FCPA defines a foreign official as any officer or employee of a foreign government or of a department, agency, or instrumentality of one, or of a public international organization. A business owned and controlled by a foreign government that performs a governmental function, such as a public utility, is an instrumentality, so its buyer is a foreign official whatever his or her rank. Employees of private companies, private consultants, and U.S. officials are not foreign officials, although payments to them may break other laws.

</MultipleChoice>

### Accounting Provisions {/* #accounting-provisions */}

Companies with securities registered with the SEC (**issuers**) must keep **books and records** that accurately and fairly reflect their transactions in reasonable detail, and must maintain a system of **internal accounting controls** that provides reasonable assurance that transactions are authorized and properly recorded. These provisions apply to every issuer, whether or not it does business abroad. They do not apply to a privately held company, which is subject only to the anti-bribery provisions.

<RealExample logos="siemens" title="Corrupt payments recorded as consulting fees">

<Picture name="suitcase" />

Siemens, a German company, was an issuer because its shares were listed in New York. In 2008, it [pleaded guilty](https://www.justice.gov/archive/opa/pr/2008/December/08-crm-1105.html) to violating the internal controls and the books and records provisions, not the anti-bribery provisions. It paid a \$448.5 million fine and gave up \$350 million of profits to the SEC. Its subsidiary in Argentina had made about \$31 million in corrupt payments to officials through "purported consultants" and other go-betweens, and its books called them consulting fees and legal fees.

</RealExample>

<RealExample logos="walmart" title="Every permit in nine days">

Internal controls should also catch a payment that looks strange. In Brazil, a Walmart store was held up because it had no permits. A go-between got all of them in nine days, and people at the company called her the "sorceress". In [June 2019](https://www.sec.gov/news/press-release/2019-102), Walmart agreed to pay more than \$282 million to settle with the SEC and the Justice Department. The SEC charged it with violating the books and records and the internal controls provisions, not with bribery, and said that the company had "repeatedly failed to take red flags seriously".

</RealExample>

Violations can bring criminal fines, civil penalties, and imprisonment for individuals. The statute has not changed recently, although the Justice Department narrowed its enforcement priorities in 2025. That shift affects which cases are brought, not what the law prohibits.

> **Example:** Honey Security, a publicly traded U.S. company, pays \$100,000 to a foreign defense official to win a government contract and records the payment as a "consulting fee." The payment violates the anti-bribery provisions, and mislabeling it violates the books and records provisions. A \$50 payment to a clerk to process a routine customs form on time would likely be a permitted facilitating payment.

Judge each part by itself, because a payment can break one and not the other:

| What the Company Pays | Anti-Bribery | Accounting |
|---|---|---|
| An issuer pays an official to win a contract and books it as a consulting fee | Broken | Broken |
| A privately held U.S. company makes the same payment | Broken | Not covered |
| An issuer pays a private company's buyer and books it as marketing | Not covered | Broken |
| An issuer pays a clerk \$40 for a routine permit and books it as office supplies | Allowed | Broken |

:::tip[Exam Tip]

On FCPA questions, ask what the payment was for. A payment to **obtain or keep business** or to win preferential treatment is prohibited, no matter how small. A payment only to speed up a **routine, nondiscretionary** action the official must perform anyway is a facilitating payment.

:::

<MultipleChoice id="MCQ-REG-00190">

Grizzly Inc. is a privately held U.S. company with no securities registered with the SEC. To win a contract with a foreign government's transport ministry, it pays \$75,000 to a ministry official and records the payment in its books as a consulting fee. Which of the following is correct under the Foreign Corrupt Practices Act?

- [o] Grizzly violated the anti-bribery provisions only, because it is not an issuer.
  > The anti-bribery provisions reach every U.S. business, and this payment was made to win a contract. The books and records and internal control provisions apply only to issuers.
- Grizzly violated both the anti-bribery provisions and the accounting provisions.
  > Mislabeling a bribe violates the accounting provisions only for an issuer, a company with securities registered with the SEC. Grizzly has none.
- Grizzly violated neither provision, because the FCPA applies only to issuers.
  > Only the accounting provisions are limited to issuers. The anti-bribery provisions also cover privately held U.S. companies and their officers, employees, and agents.
- Grizzly violated the accounting provisions only, by recording the payment falsely.
  > The accounting provisions do not apply to a company that is not an issuer, and the payment itself is a bribe under the anti-bribery provisions.

The FCPA's anti-bribery provisions apply to U.S. companies, public or private, and to anyone acting in the United States. A payment to a foreign official to win a government contract is a bribe, not a facilitating payment, so Grizzly violated them. The accounting provisions, which require accurate books and records and internal accounting controls, apply only to issuers. Grizzly has no securities registered with the SEC, so recording the bribe as a consulting fee does not violate the FCPA, though it may break other laws.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key Rule |
|---|---|
| FICA | 6.2% Social Security (up to the wage base) plus 1.45% Medicare, paid by both employee and employer |
| Additional Medicare tax | 0.9% on wages over \$200,000; employee only |
| FUTA | Employer only; 6.0% on the first \$7,000, usually 0.6% after the state credit |
| Tips and overtime | Still subject to FICA; the new deductions affect income tax only |
| Trust fund recovery penalty | 100% of unpaid withheld taxes, assessed against responsible persons |
| Worker classification | Common law right-to-control test: behavioral, financial, relationship |
| Form 1099-NEC threshold | \$2,000 for payments made after 2025, indexed for inflation after 2026 (\$2,100 for 2027) |
| Employer mandate | ALEs (50 or more full-time employees, counting full-time equivalents, subject to the 120-day seasonal worker exception) must offer affordable, minimum-value (60%) coverage or face Penalty A (no coverage) or Penalty B (unaffordable or inadequate coverage) |
| Premium tax credit | Refundable; reconciled on Form 8962; no repayment cap from 2026 |
| FCPA anti-bribery | No corrupt payments to foreign officials to obtain business; facilitating payment exception |
| FCPA accounting | Issuers must keep accurate books and adequate internal controls |

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-REG-00191">

Ben earns wages of \$260,000 from Bear Co. in 2026, his only job. He is married and files a joint return, and his spouse has no wages. The 2026 Social Security wage base is \$184,500. What total Medicare tax, including any additional Medicare tax, should Bear withhold from Ben's 2026 wages?

- \$3,770
  > This withholds only the regular 1.45% Medicare tax. The employer must also withhold the 0.9% additional Medicare tax on wages above \$200,000.
- \$3,860
  > This uses the \$250,000 threshold for a joint return. The employer withholds on wages above \$200,000, whatever the employee's filing status.
- [o] \$4,310
  > Bear withholds 1.45% of all \$260,000 (\$3,770) plus 0.9% of the \$60,000 above \$200,000 (\$540).
- \$8,080
  > This adds Bear's own 1.45% matching share. The employer matches only the regular Medicare tax, and its share is paid, not withheld.

Medicare tax of 1.45% applies to all wages, with no wage base, so Bear withholds 1.45% × \$260,000 = \$3,770. It must also withhold the 0.9% additional Medicare tax once an employee's wages pass \$200,000, without regard to filing status: 0.9% × \$60,000 = \$540. The total withheld is \$4,310. On the joint return, Ben's additional Medicare tax is only 0.9% × (\$260,000 - \$250,000) = \$90, so he claims the other \$450 withheld as a credit.

```drawing
id: FIG-REG-00592
# Extra withholding starts at $200,000, married or not
text: Bars to compare. Medicare, 1.45%: $3,770: $260,000 (all of Ben's wages). Additional Medicare, 0.9%: $540: $200,000 (none on this part) and $60,000.
stack max=260000 Medicare, 1.45%: $3,770
- gray 260000 $260,000 ;; All of Ben's wages
stack max=260000 Additional Medicare, 0.9%: $540
- (hatch) 200000 $200,000 ;; None on this part
- green 60000 __$60,000__
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00192">

In 2026, Bear Co. has three employees, whom it pays wages of \$5,000, \$7,000, and \$40,000. Bear pays its state unemployment tax on time and receives the full 5.4% credit against FUTA. What is Bear's FUTA tax for 2026?

- [o] \$114
  > FUTA applies to the first \$7,000 of each employee's wages: \$5,000 + \$7,000 + \$7,000 = \$19,000, and 0.6% × \$19,000 = \$114.
- \$126
  > This applies the tax to \$7,000 for every employee. The employee paid \$5,000 has only \$5,000 of FUTA wages.
- \$312
  > This applies 0.6% to all \$52,000 of wages. FUTA reaches only the first \$7,000 of each employee's wages.
- \$1,140
  > This uses the 6.0% gross rate. An employer that pays its state unemployment tax on time receives a credit of up to 5.4%, for a net rate of 0.6%.

FUTA tax is paid only by the employer, at 6.0% of the first \$7,000 of each employee's wages, less a credit of up to 5.4% for state unemployment tax. Bear's FUTA wages are \$5,000, \$7,000, and \$7,000 (the cap), or \$19,000, and its net rate is 0.6%, so its FUTA tax is \$114. Nothing is withheld from the employees.

```drawing
id: FIG-REG-00593
# Only $7,000 of the largest pay counts
text: Bars to compare. First employee: $5,000. Second employee: $7,000. Third employee: $7,000 and $33,000 (over the limit). $19,000 × 0.6% = $114.
stack max=40000 First employee
- green 5000 $5,000
stack max=40000 Second employee
- green 7000 $7,000
stack max=40000 Third employee
- green 7000 $7,000
- (hatch) 33000 $33,000 ;; Over the limit
small $19,000 × 0.6% = $114
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00193">

In 2026, Kodiak Corp. pays \$50,000 for packaging design to Dee, an independent contractor who sets her own hours in her own studio. Her net self-employment earnings are \$50,000, and she has no wages. Self-employment tax is 15.3% of 92.35% of net self-employment earnings. What employment taxes does Kodiak owe on the payments, and what is Dee's self-employment tax, respectively, rounded to the nearest dollar?

- [o] \$0; \$7,065
  > Kodiak owes no employment taxes on a contractor's pay, and Dee's tax is \$50,000 × 92.35% × 15.3%.
- \$0; \$7,650
  > This applies the 15.3% rate to the full \$50,000. Self-employment tax applies to 92.35% of net self-employment earnings.
- \$3,825; \$3,825
  > This treats Dee as an employee, with Kodiak and Dee each paying 7.65%. Kodiak controls only the result of her work, so she is a contractor and pays both halves herself.
- \$3,825; \$7,065
  > This has Kodiak pay an employer's share of FICA on top of Dee's self-employment tax. A business owes no FICA on payments to an independent contractor.

Dee controls how, when, and where she works, so she is an independent contractor. Kodiak withholds nothing and owes no FICA or FUTA on her pay; it only reports the payments on Form 1099-NEC. Dee pays both halves of Social Security and Medicare herself as self-employment tax: \$50,000 × 92.35% = \$46,175, and \$46,175 × 15.3% = \$7,065, rounded. She deducts half of the unrounded tax, \$3,532, in computing AGI.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00194">

Throughout 2026, Panda Industries, an applicable large employer, offers minimum essential coverage to 70 of its 80 full-time employees and their dependents. Four of the other 10 buy coverage on an exchange and receive a premium tax credit for all 12 months. The 2026 annual payment amounts are \$3,340 per full-time employee for not offering coverage and \$5,010 per employee for unaffordable coverage. What is Panda's employer shared responsibility payment for 2026?

- \$0
  > This treats an offer to most employees as enough. An employer must offer coverage to at least 95% of its full-time employees to avoid the no-offer payment, and Panda offered it to 87.5%.
- \$20,040
  > This charges the unaffordable-coverage amount for the 4 employees who received a credit. That payment applies only to an employer that offers coverage to at least 95% of its full-time employees.
- [o] \$167,000
  > Panda offered coverage to fewer than 95% of its full-time employees, so it owes the no-offer amount for each full-time employee minus the first 30: (80 - 30) × \$3,340.
- \$267,200
  > This charges \$3,340 for all 80 full-time employees. The no-offer payment excludes the first 30.

An applicable large employer that fails to offer minimum essential coverage to at least 95% of its full-time employees and their dependents owes the no-coverage penalty (Penalty A) if at least one full-time employee receives a premium tax credit. Panda offered coverage to 70 of 80, or 87.5%, and four employees received credits, so the payment applies. It is figured on all full-time employees, not just those without an offer, minus the first 30: (80 - 30) × \$3,340 = \$167,000.

```drawing
id: FIG-REG-00595
# Panda pays for 50 employees, not for the 10 it left out
text: Bars to compare. All 80 full-time employees: 50 ($3,340 each: $167,000) and 30 (not counted). Those with no offer: 10.
stack max=80 All 80 full-time employees
- green 50 50 ;; $3,340 each: __$167,000__
- (hatch) 30 30 ;; Not counted
stack max=80 Those with no offer
- gray 10 10
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00195">

In every month of 2025, Grizzly Inc. had 42 full-time employees and 12 part-time employees who each worked 60 hours. It also used 8 independent contractors, who each worked about 160 hours a month on Grizzly's projects using their own equipment and methods. How many full-time employees, including full-time equivalents, does Grizzly count in deciding whether it is an applicable large employer for 2026?

- 42
  > This counts only the full-time employees. The hours of part-time employees are converted into full-time equivalents and added.
- [o] 48
  > Grizzly counts its 42 full-time employees plus 12 × 60 ÷ 120 = 6 full-time equivalents. Independent contractors are not employees.
- 54
  > This counts each part-time employee as a full-time employee. Part-time hours are pooled and divided by 120, so 12 employees working 60 hours make 6 equivalents.
- 56
  > This adds the 8 contractors. Only employees count toward applicable large employer status, and the contractors control how they do their work.

Whether Grizzly is an applicable large employer for 2026 depends on its employees in 2025: full-time employees plus full-time equivalents, figured as the part-time employees' total monthly hours divided by 120. The part-time employees worked 12 × 60 = 720 hours a month, or 6 equivalents, so Grizzly counts 42 + 6 = 48. The contractors are not employees under the common law control test, so their hours do not count, however many they work. With fewer than 50, Grizzly is not an applicable large employer for 2026.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00196">

Bear Co., an applicable large employer, offers all its full-time employees affordable, minimum-value health coverage. One of them, Ben, with household income of 250% of the federal poverty line, instead buys 2026 exchange coverage. Is Ben eligible for the premium tax credit, and does his purchase expose Bear to an employer shared responsibility payment, respectively?

- Yes; yes
  > This looks only at Ben's income. An employee offered affordable, minimum-value employer coverage is not eligible for the credit, even if he declines it.
- Yes; no
  > The second part is right, but Ben is not eligible for the credit. An offer of affordable, minimum-value coverage rules it out, whatever his income.
- No; yes
  > Ben is not eligible, and that is exactly why Bear owes nothing. The employer payment is triggered only when a full-time employee receives a premium tax credit.
- [o] No; no
  > Bear's affordable, minimum-value offer makes Ben ineligible for the credit, and without a credit there is nothing to trigger a payment by Bear.

The premium tax credit is not available to a person offered employer coverage that is affordable and provides minimum value, so Ben's income within the eligible range does not help him once he turns down Bear's offer. The employer shared responsibility payment, in either version, is triggered only when at least one full-time employee buys exchange coverage and receives a premium tax credit. Bear offered affordable, minimum-value coverage to everyone, and Ben receives no credit, so Bear owes nothing.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00197">

Honey Security, a U.S. company whose stock is registered with the SEC, pays \$60 to a clerk in a foreign government office to process a routine visa application for one of its engineers on time. It records the payment in its books as "office supplies." Which of the following is correct under the Foreign Corrupt Practices Act?

- Honey violated the anti-bribery provisions, because it paid a foreign official
  > A small payment to speed up a routine, nondiscretionary action, such as processing a visa, is a facilitating payment, which the anti-bribery provisions do not prohibit.
- Honey violated neither provision, because the payment was a facilitating payment
  > The facilitating payment exception is part of the anti-bribery provisions only. An issuer must still record the payment accurately in its books.
- Honey violated neither provision, because \$60 is too small to matter
  > Size alone does not make a false entry acceptable. The books and records provisions apply to small payments as well as large ones.
- [o] Honey violated the accounting provisions only, by recording it falsely
  > The payment was a permitted facilitating payment, but as an issuer, Honey must keep books that accurately reflect it, and "office supplies" does not.

The anti-bribery provisions do not reach a facilitating payment that only speeds up a routine, nondiscretionary governmental action, such as processing a visa, so the \$60 payment itself was permitted. But Honey is an issuer, so it must keep books and records that accurately and fairly reflect its transactions in reasonable detail. Recording a payment to a government clerk as office supplies misstates what it was, which violates the books and records provisions however small the amount.

</MultipleChoice>
