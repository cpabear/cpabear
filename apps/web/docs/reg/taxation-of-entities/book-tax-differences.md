---
uid: reg-book-tax-differences
description: "Permanent and temporary book-tax differences, and how Schedules M-1 and M-3 reconcile them. Free REG chapter with practice questions."
---

# Book-Tax Differences

## Introduction {/* #introduction */}

A corporation keeps two sets of numbers. Its books follow **GAAP**, which aims to measure economic performance, while its tax return follows the **Internal Revenue Code**, which serves other goals, such as raising revenue and encouraging investment. The gap between **book income** and **taxable income** is reconciled on **Schedule M-1** or **Schedule M-3** of Form 1120. The REG blueprint asks you to classify each difference as **permanent** or **temporary**, compute the adjustments, and find them by reviewing a trial balance. This chapter explains the two kinds of differences, walks through the M-1 and M-3 formats, and finishes with a checklist for reviewing a trial balance and the traps the exam likes to set.

---

## Schedule M-1 or Schedule M-3? {/* #schedule-m-1-or-schedule-m-3 */}

| Schedule | Who Files It |
|---|---|
| **M-1** | Corporations with total assets of **less than \$10 million** at year end |
| **M-3** | Corporations with total assets of **\$10 million or more** |

A corporation with both total receipts and total assets under \$250,000 does not have to complete Schedule M-1. Schedule M-3 is far more detailed: it reconciles line by line and splits each difference into **temporary** and **permanent** parts, which helps the IRS spot issues for examination.

The test uses total assets on the **last day** of the tax year, as shown on Schedule L. A corporation below the threshold may file Schedule M-3 voluntarily, but filing it one year does not require it the next.

<MultipleChoice id="MCQ-REG-00649">

Kodiak Inc., a calendar-year C corporation, had total assets of \$10.6 million on January 1, 2026, and \$9.4 million on December 31, 2026. Its total receipts for 2026 were \$14 million, and it filed Schedule M-3 with its 2025 return. Which of the following reconciliations must Kodiak file with its 2026 Form 1120, and why?

- Schedule M-3, because it filed Schedule M-3 for 2025
  > Filing Schedule M-3 in one year does not commit a corporation to it. The requirement is tested again each year on that year's total assets.
- Schedule M-3, because its total assets topped \$10 million on January 1
  > The test uses total assets at the end of the tax year, not the beginning. Kodiak's year-end total of \$9.4 million is under the threshold.
- Schedule M-3, because its total receipts are over \$10 million
  > For a corporation filing Form 1120, the \$10 million threshold applies to total assets, not receipts. Kodiak's receipts do not decide which schedule it files.
- [o] Schedule M-1, because its year-end total assets are under \$10 million
  > A corporation must file Schedule M-3 only if its total assets at the end of the year are \$10 million or more. Kodiak's are \$9.4 million, so it files Schedule M-1 (or Schedule M-3 voluntarily).

The Schedule M-3 requirement for Form 1120 turns on total assets at the end of the tax year: \$10 million or more requires Schedule M-3, and anything less allows Schedule M-1. Kodiak ended 2026 with \$9.4 million, so Schedule M-1 is enough, even though its assets were higher on January 1, its receipts are large, and it filed Schedule M-3 the year before. Only a corporation with total receipts and total assets both under \$250,000 may skip Schedule M-1 altogether.

</MultipleChoice>

---

## Permanent Differences {/* #permanent-differences */}

A **permanent difference** is an item that is counted for book purposes but never for tax purposes, or the reverse. It never reverses. Permanent differences change the corporation's effective tax rate, but they do **not** create deferred tax assets or liabilities.

<RealExample logos="facebook" title="A settlement that it did not expect to deduct" />

Facebook had a large one in 2019. It recorded \$5.0 billion of expense for its settlement with the Federal Trade Commission, and said that it did not expect to deduct it. The books had an expense that the return never would, so nothing was left to even out later. Instead, it added 4.5 percentage points to the company's effective tax rate for the year, according to its [2019 Form 10-K](https://www.sec.gov/Archives/edgar/data/1326801/000132680120000013/fb-12312019x10k.htm). (Other items moved the rate too, some up and some down.)

| Permanent Difference | Book Treatment | Tax Treatment | M-1 Adjustment |
|---|---|---|---|
| **Tax-exempt interest** (municipal bonds) | Income | Excluded | Subtract |
| **Life insurance premiums** when the corporation is the beneficiary | Expense | Not deductible (§264) | Add back |
| **Life insurance proceeds** | Income | Excluded (§101) | Subtract |
| **Business meals** | 100% expense | Generally 50% deductible (§274) | Add back the nondeductible 50% |
| **Entertainment** | Expense | Not deductible | Add back |
| **Employer-provided meals** at an on-site eating facility or for the employer's convenience, from 2026 | Expense | Not deductible, with limited exceptions | Add back |
| **Fines and penalties** paid to a government | Expense | Not deductible (§162(f)) | Add back |
| **Political contributions and lobbying** | Expense | Not deductible (§162(e)) | Add back |
| **Interest on debt used to buy or carry tax-exempt bonds** | Expense | Not deductible (§265) | Add back |
| **Public company pay over \$1 million** to a covered employee | Expense | Not deductible (§162(m)) | Add back the excess |
| **Federal income tax expense** | Expense | Not deductible (§275) | Add back |

Under §162(m), a **covered employee** is the chief executive officer, the chief financial officer, the three other highest-paid officers, or anyone who was a covered employee in any year after 2016 (see [C Corporation](./c-corporation.md#compensation)).

Life insurance proceeds on an **employee** are excluded in full only if the employee was told about the policy and consented in writing before it was issued (§101(j)). Without that notice and consent, the corporation excludes only the premiums it paid, and the rest of the proceeds is generally taxable.

Four rows of the table are easier to remember as two pairs. The interest that a city bond pays is not taxed, so the interest on a loan that paid for the bond is not deducted. Life insurance that pays the corporation follows the same logic: the proceeds are normally not taxed, so the premiums are not deducted.

```drawing
# What is not taxed is not deducted either
text: Two pairs. For city bonds, the interest earned is not taxed, and the interest on the loan that bought them is not deducted. For life insurance that pays the corporation, the proceeds are normally not taxed, and the premiums are not deducted.
slide: reg/11.1/perm/4
buckets h=210
- ![city-bond] City bonds
  - Interest earned: __not taxed__
  - Interest on a loan to buy them: not deducted
- ![insurance] Life insurance that pays the corporation
  - Proceeds: normally __not taxed__
  - Premiums: not deducted
```

The **dividends-received deduction** is also a permanent difference. Because it is a special deduction taken after the line where Schedule M-1 ends, it does not appear in the M-1 reconciliation.

> **Example:** Bear Co. reports \$500,000 of book income after taxes. Its books include \$10,000 of municipal bond interest and \$20,000 of federal income tax expense. On Schedule M-1, Bear Co. subtracts the \$10,000 of tax-exempt interest and adds back the \$20,000 of federal income tax, a net increase of \$10,000, for taxable income of \$510,000 (before any other adjustments).

<MultipleChoice id="MCQ-REG-00650">

Bear Co., a calendar-year C corporation, is preparing its 2026 Schedule M-1, which starts with net income per books. Which of the following is a permanent difference that Bear adds to net income per books?

- [o] Interest on a loan used to buy tax-exempt municipal bonds
  > Section 265 disallows interest on debt incurred to buy or carry tax-exempt bonds. The books deduct it and the return never will, so it is a permanent difference added back on Schedule M-1.
- Accrued warranty expense in excess of warranty claims paid
  > This is added back, but it is a temporary difference: the accrued amount becomes deductible when the claims are paid, so it reverses in a later year.
- Life insurance proceeds received on the death of an officer
  > The proceeds are a permanent difference, but they work in the other direction. They are income on the books and excluded from taxable income (§101), so Bear subtracts them.
- State income tax expense accrued and paid during the year
  > State income tax accrued and paid in the same year is deductible for federal purposes that year, just as the books expense it, so it creates no book-tax difference. Only federal income tax is added back.

A permanent difference is an item the books count and the return never will, or the reverse. Interest on debt that carries tax-exempt bonds is expensed on the books but disallowed by §265, so Bear adds it back, and it never reverses. Warranty accruals are added back too, but they reverse when claims are paid. Life insurance proceeds are permanent but are subtracted. State income tax is deductible and creates no difference.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00651">

Panda Industries is a publicly held, calendar-year C corporation. Its 2026 books include the following expenses:

| Expense | Amount |
|---|---:|
| Salary and bonus paid to its chief executive officer, including a \$500,000 bonus tied to the stock price | \$1,800,000 |
| Salary paid to its chief financial officer | 900,000 |
| Premiums on a life insurance policy on the chief executive officer, with Panda as beneficiary | 15,000 |
| Fine paid to a state environmental agency | 25,000 |
| Meals with customers | 30,000 |

What is the total of the permanent differences that Panda adds to net income per books on its 2026 Schedule M-1 for these expenses?

- \$355,000
  > This excludes the \$500,000 performance bonus from the \$1 million limit. The exception for performance-based pay was repealed for tax years after 2017, so all of a covered employee's pay counts.
- \$840,000
  > This treats the customer meals as fully deductible. Only 50% of business meals is deductible, so \$15,000 is added back.
- [o] \$855,000
  > The chief executive officer's pay over \$1 million (\$800,000), the life insurance premiums (\$15,000), the fine (\$25,000), and the nondeductible half of the meals (\$15,000).
- \$870,000
  > This adds back all \$30,000 of the meals. Meals with customers remain 50% deductible; only entertainment is wholly nondeductible.

A publicly held corporation may deduct no more than \$1 million a year of pay to each covered employee, and since 2018 the limit covers bonuses and commissions of every kind, so \$800,000 of the chief executive officer's pay is added back. The chief financial officer is a covered employee too, but \$900,000 is under the limit. Premiums on a policy that names the corporation as beneficiary (§264), fines paid to a government (§162(f)), and half of business meals (§274) are also never deductible. The total is \$800,000 + \$15,000 + \$25,000 + \$15,000 = \$855,000. None of these reverses, so none creates deferred tax.

</MultipleChoice>

### Stock Options {/* #stock-options */}

Stock-based pay produces one difference of each kind. On the books, a corporation expenses the grant-date fair value of employee stock options over the period the options vest, whatever kind of option it grants. For tax, the kind matters.

An **incentive stock option** (ISO) gives the corporation no deduction, as long as the employee holds the shares for the required periods. Its book expense is a **permanent** difference, added back on Schedule M-1 and never reversed. (If the employee sells the shares early, in a disqualifying disposition, the corporation deducts the ordinary income the employee recognizes.)

A **nonqualified stock option** (NQSO) gives the corporation a deduction in the year the employee exercises it, equal to the spread (the value of the shares at exercise minus the exercise price) that the employee reports as wages. While the option vests, its book expense is added back, a **temporary** difference that reverses when the deduction is taken. The deduction rarely equals the total book expense, because the spread depends on the stock price at exercise rather than the option's value at grant, and the part that differs never reverses.

> **Example:** In 2026, Polar Co. records \$60,000 of stock option expense: \$40,000 for nonqualified options and \$20,000 for incentive stock options, none yet exercised. Polar adds back all \$60,000 on Schedule M-1. The \$20,000 is permanent. The \$40,000 is temporary: Polar will deduct the spread when the nonqualified options are exercised.

Suppose that the \$40,000 is all of the book expense that the nonqualified options will ever have, and that employees exercise them in 2028, when the spread is \$55,000. The return then deducts \$55,000. The first \$40,000 of it reverses the earlier add-back, and the other \$15,000 is a deduction that the books never record.

```drawing
# Only part of the deduction evens out
text: A bar in two parts. Polar deducts $55,000 when the nonqualified options are exercised. Of that, $40,000 was already an expense on the books, and $15,000 never is.
slide: reg/11.1/both/3
stack max=55000 Polar's deduction in 2028: $55,000
- gray 40000 $40,000 ;; Already an expense on the books
- green 15000 $15,000 ;; __Never on the books__
```

<MultipleChoice id="MCQ-REG-00652">

In 2026, Bear Co., a calendar-year C corporation, records \$90,000 of stock option expense on its books: \$50,000 for nonqualified stock options and \$40,000 for incentive stock options. No options were exercised during the year, and Bear expects its employees to meet the holding periods for the incentive stock options. What amount of the stock option expense is a permanent difference?

- \$0
  > This treats all of the expense as temporary, as if every option eventually produced a deduction. Incentive stock options give the corporation no deduction when the holding periods are met.
- [o] \$40,000
  > The incentive stock options will never be deductible, so their book expense is permanent. The \$50,000 for nonqualified options is temporary, because Bear deducts the spread when they are exercised.
- \$50,000
  > This reverses the two kinds of options. Nonqualified options produce a deduction at exercise, so their expense is temporary; incentive stock options produce none.
- \$90,000
  > This treats all stock option expense as permanent. The nonqualified options will produce a deduction when exercised, so their \$50,000 is a temporary difference.

Bear adds back the whole \$90,000 on its 2026 Schedule M-1, because none of the book expense is deductible as such. The \$40,000 for incentive stock options is permanent: a corporation gets no deduction for an incentive stock option unless the employee makes a disqualifying disposition. The \$50,000 for nonqualified options is temporary, because Bear will deduct the spread in the year the employees exercise them.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00653">

In January 2024, Kodiak Inc., a C corporation, granted its officers nonqualified stock options, and its books recorded \$40,000 of expense for them in each of 2024, 2025, and 2026. In December 2026, the officers exercised all of the options when the shares were worth \$200,000 more than the exercise price, and Kodiak reported the \$200,000 as wages on their Forms W-2. What net Schedule M-1 adjustment should Kodiak make for the options in 2026?

- Add \$40,000
  > This adds back the 2026 book expense but takes no deduction for the exercise. A nonqualified option gives the corporation a deduction in the year of exercise equal to the spread the employees report as wages.
- Subtract \$80,000
  > This deducts the \$120,000 of total book expense at exercise (\$40,000 - \$120,000). The deduction is the \$200,000 spread, not the book expense.
- [o] Subtract \$160,000
  > Kodiak adds back the \$40,000 of 2026 book expense and subtracts the \$200,000 deduction for the spread, a net subtraction of \$160,000.
- Subtract \$200,000
  > This subtracts the deduction but leaves the \$40,000 of 2026 book expense in place. Book expense for the options is never deductible as such, so it is still added back.

The book expense for a nonqualified option is not deductible; instead, the corporation deducts the spread at exercise, in the year the employees include it in income. In 2026, Kodiak adds back the \$40,000 of book expense and subtracts the \$200,000 spread, a net subtraction of \$160,000. Over the three years, Kodiak added back \$120,000 and deducted \$200,000: the \$80,000 added back in 2024 and 2025 reverses now, and the \$80,000 by which the deduction exceeds the total book expense never reverses.

</MultipleChoice>

---

## Temporary Differences {/* #temporary-differences */}

A **temporary difference** arises when an item is recognized in **different years** for book and tax purposes. Over time, it reverses. Temporary differences create **deferred tax liabilities** (when taxable income is lower now and will be higher later) or **deferred tax assets** (when taxable income is higher now and will be lower later).

Two questions tell the two kinds apart. When the return counts only part of an item, ask them about each part: the half of a business meal that is deducted makes no difference, and the other half is permanent.

```drawing
# Two questions sort any amount
text: Two questions, in order. Will both the books and the return count this amount, sooner or later? If not, the difference is permanent. Will they count it in different years? If not, there is no difference. If both answers are yes, the difference is temporary.
slide: reg/11.1/ask
fork
- Will both the books and the return // count this amount, sooner or later? | No > Permanent
- Will they count it // in different years? | No > No difference
- (end) Temporary
```

| Temporary Difference | Book Treatment | Tax Treatment | Effect on Taxable Income This Year |
|---|---|---|---|
| **Depreciation** | Straight-line over the useful life | MACRS, often with 100% bonus depreciation or Section 179 | Usually **lower** than book in early years |
| **Bad debts** | Allowance method (estimated expense) | Deducted only when specific accounts are written off | **Higher** than book while the allowance grows |
| **Warranty expense** | Accrued when products are sold | Deducted when costs are **paid** | **Higher** than book when accruals exceed payments |
| **Advance payments for goods or services** | Deferred and recognized as earned | Taxed when received, or deferred one year at most if the taxpayer elects | **Higher** than book in the year received |
| **Rent received in advance** | Recognized over the lease term | Taxable when received | **Higher** than book in the year received |
| **Installment sales** | Full gain at the time of sale | Gain recognized as payments are received (§453) | **Lower** than book in the year of sale |
| **Organizational and start-up costs** | Expensed when incurred | \$5,000 deducted, the rest amortized over 180 months | **Higher** than book in the first year |
| **Foreign research and experimental costs** | Expensed when incurred | Amortized over 15 years (§174) | **Higher** than book in the early years |
| **Business interest over the §163(j) limit** | Expense | Disallowed now, carried forward indefinitely | **Higher** than book in the year disallowed |
| **Net capital loss** | Reduces book income | Not deductible this year; carried back 3 years and forward 5 | **Higher** than book in the loss year |
| **Charitable contributions over the 10% limit** | Expense | Carried forward 5 years | **Higher** than book in the year given |
| **NOL carryforward** | No book deduction | Deducted in later years, up to 80% of taxable income | **Lower** than book in the carryforward year |

Starting in 2026, a corporation may deduct charitable contributions only to the extent they exceed **1%** of taxable income and do not exceed the 10% cap, so the deduction is at most 9% of taxable income. The part below the 1% floor carries forward only from a year in which contributions also exceeded the 10% cap; otherwise it is lost, which makes it a **permanent** difference. The details are in [C Corporation](./c-corporation.md#charitable-contributions).

**Domestic** research and experimental costs no longer create a difference for most corporations. For tax years beginning after 2024, §174A lets a corporation deduct them when paid or incurred, as the books expense them. From 2022 through 2024 they had to be capitalized and amortized over 5 years, so a corporation still deducting that older balance has a reversing temporary difference.

> **Example:** In 2026, Panda Industries buys equipment for \$100,000 and claims 100% bonus depreciation. For the books, it depreciates the equipment straight-line over 10 years, or \$10,000 a year (assume a full year). Tax depreciation of \$100,000 exceeds book depreciation by \$90,000, so taxable income is \$90,000 lower than book income this year. That temporary difference creates a **deferred tax liability**, which reverses over the next 9 years as Panda records \$10,000 of book depreciation each year with no tax depreciation left to claim.

When tax depreciation runs **ahead** of book depreciation, taxable income is lower now and will be higher later, so the corporation records a deferred tax liability.

```drawing
# Panda's gap closes at the end of 2035
text: Two lines over ten years. The return deducts all $100,000 in 2026. The books deduct $10,000 a year. The gap is $90,000 at the end of 2026, gets smaller each year, and closes at the end of 2035.
slide: reg/11.1/closes/2
chart h=560 x=0..10 y=0..150000:50000 $ xt="1 2026, 4 2029, 7 2032, 10 2035" right=60
- line dark 0,0 1,100000 10,100000 at=3.2,133000 to=5.2 ;; Deducted on the return so far
- line green 0,0 10,100000 at=6.4,26000 to=5 ;; Deducted on the books so far
- span 1,14000 1,96000 dx=0 anchor=start ;; $90,000
- ring 10,100000
[phone]
chart h=560 x=0..10 y=0..150000:50000 $ xt="1 2026, 4 2029, 7 2032, 10 2035" right=30
- line dark 0,0 1,100000 10,100000 at=4,133000 to=5 ;; On the return
- line green 0,0 10,100000 at=6,16000 to=6.6 ;; On the books
- span 1,14000 1,96000 dx=0 anchor=start ;; $90,000
small Depreciation deducted so far
```

<RealExample logos="delta" title="Depreciation that puts off tax" />

For a company that keeps buying equipment, the deferred tax can grow large. At the end of 2025, Delta Air Lines reported \$10.4 billion of deferred tax liabilities, before taking off its deferred tax assets, and depreciation accounted for \$7.8 billion of them, about three quarters ([2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/27904/000002790426000013/R85.htm)). The \$7.8 billion is the tax that Delta has put off, not the depreciation itself.

**Advance payments** for goods and services have their own timing rule (§451(c)). An accrual-method corporation either includes the whole payment in income when it is received or, under the **deferral method**, includes in the year of receipt the part its financial statements recognize that year and **all** the rest in the next tax year, even if the books spread it over a longer period. Advance rent never qualifies for the deferral; it is taxed when received.

For example, in December 2027, Polar Co. receives \$30,000 for services that it will perform evenly over 2028, 2029, and 2030. Its books count \$10,000 a year. Its return counts all \$30,000 in 2027, or, under the deferral method, all \$30,000 in 2028.

```drawing
# The return can wait one year at most
text: A timeline from 2027 to 2030 for $30,000 received in December 2027. The books count $10,000 in each of 2028, 2029, and 2030. The return counts all $30,000 in 2027, or, under the deferral method, all $30,000 in 2028.
slide: reg/11.1/early/2
timeline 2027..2031 pad=0
- year gray 2027..2028 2027
- year gray 2028..2029 2028
- year gray 2029..2030 2029
- year gray 2030..2031 2030
- span gray row=3 2028..2031 Books: $10,000 a year
- span green row=2 2027..2028 Return: $30,000
- span green row=1 2028..2029 Or, deferred: $30,000
```

<MultipleChoice id="MCQ-REG-00654">

On October 1, 2026, Bear Co., an accrual-method, calendar-year C corporation, receives \$24,000 for a two-year support contract that begins that day. Bear's audited financial statements recognize the revenue ratably as the services are provided. For tax purposes, Bear uses the deferral method for advance payments. What amounts of the \$24,000 must Bear include in taxable income for 2026 and 2027, respectively?

- \$0; \$24,000
  > This defers the entire payment by one year. The deferral method defers only the part the books have not yet recognized; the \$3,000 recognized in 2026 is taxed in 2026.
- \$3,000; \$12,000
  > This follows the books into 2027 and beyond. The deferral method allows only one year of deferral, so everything not included in 2026 is taxed in 2027.
- [o] \$3,000; \$21,000
  > Bear includes the \$3,000 its financial statements recognize for October through December (\$24,000 × 3/24) in 2026, and the remaining \$21,000 in 2027.
- \$24,000; \$0
  > This is the full inclusion method, which Bear did not choose, and the rule for advance rent. Under the deferral method, Bear includes only the amount recognized in its financial statements in the year of receipt.

Under the deferral method of §451(c), the year-of-receipt inclusion is the amount recognized in the financial statements for that year, \$24,000 × 3/24 = \$3,000, and the entire remaining \$21,000 is included in the next tax year, although the books will recognize \$12,000 in 2027 and \$9,000 in 2028. The difference is temporary: taxable income exceeds book income by \$9,000 in 2027, which reverses in 2028, so Bear records a deferred tax asset at the end of 2027.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00655">

Polar Co., an accrual-method, calendar-year C corporation with audited financial statements, uses the deferral method for advance payments. On November 1, 2026, it receives \$36,000 of rent from a tenant for November 2026 through October 2027. On December 1, 2026, it receives \$12,000 for a one-year support contract that begins that day, which its financial statements recognize ratably. What amount of these receipts must Polar include in taxable income for 2026?

- \$7,000
  > This applies the deferral method to the rent as well, including only the \$6,000 earned in 2026. Advance rent never qualifies for the deferral; it is taxed when received.
- \$36,000
  > This defers the entire support payment to 2027. The deferral method defers only the part the financial statements have not recognized, so the \$1,000 recognized for December is taxed in 2026.
- [o] \$37,000
  > The \$36,000 of advance rent is taxed when received, and the support contract adds the \$1,000 its financial statements recognize for December.
- \$48,000
  > This applies the full inclusion method to the support contract. Polar uses the deferral method, which lets it include \$11,000 of the support payment in 2027.

Advance rent is taxable when received, whatever the books do, so all \$36,000 is included in 2026, although the books recognize only \$6,000 for November and December. The support contract is an advance payment for services, and under the deferral method Polar includes the amount its financial statements recognize in 2026, \$12,000 × 1/12 = \$1,000, and the remaining \$11,000 in 2027. The 2026 inclusion is \$36,000 + \$1,000 = \$37,000. Only the rent creates a book-tax difference: the \$30,000 the books defer is a temporary difference that reverses in 2027. The support contract creates none, because the books also recognize \$1,000 in 2026 and the other \$11,000 in 2027.

</MultipleChoice>

### Investments Carried at Fair Value {/* #investments-carried-at-fair-value */}

Under GAAP, stock that a corporation holds as an investment, without significant influence over the issuer, is generally remeasured to fair value at each balance sheet date when its fair value is readily determinable, and the unrealized gain or loss goes into net income. The tax law recognizes a gain or loss only when the stock is sold, measured from its cost. So an unrealized gain is **subtracted** on Schedule M-1 and an unrealized loss is **added back**, a temporary difference that reverses when the stock is sold. In the year of sale, book income shows only the change since the last remeasurement, while the return reports the whole gain or loss from cost, and the M-1 adjustment makes up the difference.

> **Example:** In 2026, Bear Co. buys stock for \$100,000, and at year end the stock is worth \$130,000. Bear's book income includes a \$30,000 unrealized gain, which it subtracts on its 2026 Schedule M-1. In 2027, Bear sells the stock for \$125,000. The books record a \$5,000 loss from the \$130,000 carrying amount, but the return reports a \$25,000 capital gain from the \$100,000 cost, so Bear adds \$30,000 on its 2027 Schedule M-1, reversing the 2026 subtraction.

<MultipleChoice id="MCQ-REG-00656">

In 2025, Polar Co., a calendar-year C corporation, bought shares of a public company for \$80,000 as an investment. Its books carry the shares at fair value, and Polar recorded a \$15,000 unrealized gain in 2025 book income when the shares were worth \$95,000 at year end. In June 2026, Polar sells the shares for \$110,000. What Schedule M-1 adjustment should Polar make for the shares in 2026?

- [o] Add \$15,000
  > The return reports a \$30,000 gain from cost, and 2026 book income includes only the \$15,000 gain since the last remeasurement, so Polar adds the other \$15,000, which the books recognized in 2025.
- Add \$30,000
  > This adds the entire tax gain, but \$15,000 of it is already in 2026 book income. Only the part the books recognized in 2025 is added.
- Subtract \$15,000
  > This gets the direction backward. In the year of sale, the return reports more gain than the books, so taxable income is higher than book income.
- No adjustment
  > The book and tax gains differ. The books measure the 2026 gain from the \$95,000 carrying amount, and the return measures it from the \$80,000 cost.

For tax, Polar's gain is \$110,000 - \$80,000 = \$30,000, all in 2026, the year of sale. Its books recognized \$15,000 of that gain in 2025, when the shares were remeasured to fair value, and only \$110,000 - \$95,000 = \$15,000 in 2026. Polar subtracted the \$15,000 unrealized gain on its 2025 Schedule M-1, and adding \$15,000 in 2026 reverses that temporary difference.

</MultipleChoice>

### Equity Method Investments {/* #equity-method-investments */}

A corporation that owns enough stock to exert significant influence over another corporation, generally 20% to 50%, uses the equity method on its books. It records its share of the investee's net income as income and treats dividends from the investee as a return of its investment, not as income. The tax return does the reverse: the investee's earnings are not the investor's income, and the dividends are. On Schedule M-1, the investor **subtracts** its equity in the investee's earnings and **adds** the dividends received. The difference is temporary, since it is the growth of the investment's book carrying amount over its tax basis, and it reverses as the investee pays out those earnings or the investor sells the stock.

The dividends then qualify for the dividends-received deduction, a permanent difference taken as a special deduction after Schedule M-1 ends: 65% of the dividends when the corporation owns at least 20% but less than 80% of a domestic payer.

> **Example:** Bear Co. owns 30% of Polar Inc., a domestic corporation. Polar earns \$200,000 in 2026 and pays \$50,000 of dividends. Bear's books include \$60,000 of equity income (30% × \$200,000), and the \$15,000 of dividends Bear receives reduces its investment account. On Schedule M-1, Bear subtracts \$60,000 and adds \$15,000. It then deducts 65% × \$15,000 = \$9,750 as a dividends-received deduction.

```drawing
# The same 30%, taken from two amounts
text: Two bars on one scale. Polar earns $200,000, and Bear's 30%, or $60,000, is income on its books. Polar pays $50,000 of dividends, and Bear's 30%, or $15,000, is income on its return.
stack max=200000 Books: 30% of the $200,000 that Polar earns
- green 60000 $60,000
- gray 140000 $140,000 ;; The other owners' share
stack max=200000 Return: 30% of the $50,000 that Polar pays out
- green 15000 $15,000
- gray 35000
```

<MultipleChoice id="MCQ-REG-00657">

Grizzly Inc., a calendar-year C corporation, owns 25% of Salmon Entertainment, a domestic corporation, and accounts for the investment by the equity method. Grizzly's 2026 income before federal income tax is \$500,000, which includes \$80,000 of equity in Salmon's earnings. During 2026, Salmon paid Grizzly \$20,000 of dividends, which Grizzly recorded as a reduction of its investment. Grizzly has no other book-tax differences and no NOL carryforward. What is Grizzly's 2026 taxable income?

- [o] \$427,000
  > Grizzly subtracts the \$80,000 of equity income and adds the \$20,000 of dividends, for \$440,000, then deducts 65% of the dividends, \$13,000.
- \$430,000
  > This takes a 50% dividends-received deduction. A corporation that owns at least 20% of the payer deducts 65%.
- \$440,000
  > This stops before the dividends-received deduction. The \$20,000 of dividends qualifies for the 65% deduction.
- \$487,000
  > This leaves the equity income in taxable income and adds nothing for the dividends, taking only the deduction. Salmon's earnings are not taxable to Grizzly; the dividends are.

For tax, Grizzly's income from Salmon is the \$20,000 of dividends, not its \$80,000 share of Salmon's earnings. Taxable income before special deductions is \$500,000 - \$80,000 + \$20,000 = \$440,000. Grizzly owns 25% of Salmon, so its dividends-received deduction is 65% × \$20,000 = \$13,000, well within the taxable income limit, and taxable income is \$427,000. The \$60,000 net subtraction on Schedule M-1 is a temporary difference; the \$13,000 deduction is permanent.

</MultipleChoice>

### Goodwill {/* #goodwill */}

Goodwill bought with a business is recovered on very different schedules for book and tax. For tax, goodwill acquired in a purchase of a business's assets is a Section 197 intangible, amortized straight-line over 15 years (180 months) from the month it is acquired. On the books, a public company does not amortize goodwill at all; it tests the goodwill for impairment and writes it down only when it is impaired. (A private company may elect to amortize goodwill on its books over ten years or less.) Each year, then, the corporation **subtracts** the tax amortization on Schedule M-1, and in a year its books record an impairment loss, it **adds** that loss back, because the return does not deduct it. Both are temporary differences: the books and the return recover the same cost, just on different schedules.

> **Example:** On January 2, 2026, Bear Co. buys the assets of a competitor, including \$900,000 of goodwill. For tax, Bear amortizes \$900,000 ÷ 15 = \$60,000 a year, and because its books record no amortization, it subtracts \$60,000 on its 2026 Schedule M-1. If Bear's books later record a \$200,000 impairment loss, Bear adds the \$200,000 back that year while continuing to subtract the \$60,000 of tax amortization.

<MultipleChoice id="MCQ-REG-00658">

Grizzly Inc., a publicly traded, calendar-year C corporation, bought the assets of a regional distributor on July 1, 2025, and recorded \$1,800,000 of goodwill. Grizzly's books recorded no amortization or impairment of the goodwill in 2025 or 2026. What amount should Grizzly subtract on its 2026 Schedule M-1 for the goodwill?

- \$0
  > This treats goodwill as not amortizable for tax, as it is not amortized on Grizzly's books. Goodwill acquired in an asset purchase is a Section 197 intangible, amortized over 15 years.
- \$60,000
  > This takes half a year, as for 2025, the year of acquisition. 2026 is a full year of amortization.
- [o] \$120,000
  > Section 197 amortization is \$1,800,000 ÷ 180 = \$10,000 a month, for all 12 months of 2026, with no book amortization to offset it.
- \$180,000
  > This amortizes over 10 years, the period a private company may elect for its books. Tax amortization is always 15 years.

Goodwill acquired in an asset purchase is amortized for tax over 180 months from the month acquired, whatever the books do. For 2026, a full year, Grizzly deducts \$1,800,000 ÷ 15 = \$120,000. Its books record no amortization, so the deduction is on the return but not on the books, and Grizzly subtracts \$120,000 on Schedule M-1. The difference is temporary. (For 2025, Grizzly subtracted \$60,000, for July through December.)

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00659">

Panda Industries, a publicly traded, calendar-year C corporation, acquired \$1,500,000 of goodwill in an asset purchase in January 2024 and amortizes it for tax at \$100,000 a year. In 2026, its books record a \$400,000 impairment loss on the goodwill. What net Schedule M-1 adjustment should Panda make for the goodwill in 2026?

- Subtract \$100,000
  > This takes the tax amortization but treats the impairment loss as deductible. An impairment loss on goodwill is a book expense with no tax deduction, so it is added back.
- Subtract \$300,000
  > This gets the direction backward. The impairment loss reduces book income but not taxable income, so taxable income is higher than book income.
- Add \$400,000
  > This adds back the impairment loss but leaves out the \$100,000 of tax amortization, which is a deduction on the return and not on the books.
- [o] Add \$300,000
  > Panda adds back the \$400,000 impairment loss, which is not deductible, and subtracts the \$100,000 of tax amortization, a net addition of \$300,000.

An impairment loss on goodwill reduces book income, but the return recovers goodwill only through 15-year amortization (and on a sale). So in 2026 Panda adds back the \$400,000 impairment loss and subtracts the \$100,000 of tax amortization, a net addition of \$300,000. Both differences are temporary: the books and the return recover the same \$1,500,000 cost, just on different schedules.

</MultipleChoice>

---

## Schedule M-1 Format {/* #schedule-m-1-format */}

Schedule M-1 starts with net income per books and arrives at taxable income before the NOL deduction and special deductions:

$$\text{Taxable Income} = \text{Book Income} + \text{Additions} - \text{Subtractions}$$

| Direction | Category | Examples |
|---|---|---|
| **Add** | Federal income tax expense | Current and deferred federal tax expense on the books |
| **Add** | Expenses on the books **not deductible** for tax | Fines, nondeductible meals, life insurance premiums, excess capital losses, book depreciation in excess of tax depreciation |
| **Add** | Income taxable **but not on the books** | Advance payments taxed when received |
| **Subtract** | Income on the books **not taxable** | Tax-exempt interest, life insurance proceeds |
| **Subtract** | Deductions on the return **not on the books** | Tax depreciation in excess of book depreciation |

<RealExample logos="amazon" title="Two different incomes for the same year" />

A large company's annual report shows that its two incomes are different numbers, though not what its taxable income was. For 2025, Amazon reported \$89.5 billion of U.S. income before income taxes and \$1.2 billion of current federal income tax expense. Another \$11.1 billion of federal tax was deferred. Its [2025 annual report](https://s2.q4cdn.com/299287126/files/doc_financials/2026/ar/Amazon-2025-Annual-Report.pdf) says that accelerated depreciation reduces its U.S. taxable income, and that tax credits then reduce the tax itself. (These amounts are from its financial statements, since its tax return is private. A company of that size files Schedule M-3.)

<MultipleChoice id="MCQ-REG-00660">

Panda Industries, a calendar-year C corporation, reports net income per books of \$300,000 for 2027, after deducting \$70,000 of federal income tax expense and \$15,000 of state income tax expense. Its books also include the following:

| Item | Amount |
|---|---:|
| Book depreciation on equipment fully deducted with bonus depreciation in 2026 (2027 tax depreciation is \$0) | \$10,000 |
| Interest on municipal bonds | 8,000 |
| Rent received in December 2027 for January 2028, recorded as unearned rent | 5,000 |

Panda has no other book-tax differences. What is Panda's 2027 taxable income before the NOL deduction and special deductions?

- \$307,000
  > This leaves out the \$70,000 of federal income tax expense. Net income per books is after that expense, and federal income tax is not deductible, so it is added back.
- \$357,000
  > This subtracts the book depreciation instead of adding it back. With no tax depreciation left, the \$10,000 of book depreciation is an expense on the books not deductible this year, so it is added.
- \$372,000
  > This leaves out the advance rent. Rent is taxable when received, so the \$5,000 the books hold as unearned is income taxable but not on the books.
- [o] \$377,000
  > Book income of \$300,000, plus federal income tax of \$70,000, book depreciation of \$10,000, and advance rent of \$5,000, minus municipal bond interest of \$8,000.

Start with net income per books and add federal income tax expense (\$70,000), the book depreciation that has no tax counterpart this year because bonus depreciation deducted the whole cost in 2026 (\$10,000), and the rent taxable when received but not yet in book income (\$5,000). Subtract the tax-exempt municipal bond interest (\$8,000): \$300,000 + \$85,000 - \$8,000 = \$377,000. State income tax needs no adjustment, because the books and the return both deduct it.

</MultipleChoice>

### Walkthrough Example {/* #walkthrough-example */}

> **Polar Co.** reports the following for 2026:
>
> | Item | Amount |
> |---|---:|
> | Net income per books (after tax) | \$400,000 |
> | Federal income tax expense | \$100,000 |
> | Tax-exempt interest income | \$15,000 |
> | Life insurance premiums (Polar Co. is the beneficiary) | \$8,000 |
> | Excess of tax depreciation over book depreciation | \$25,000 |
> | Fines and penalties | \$5,000 |
>
> **Schedule M-1 reconciliation:**
>
> | | Amount |
> |---|---:|
> | Net income per books | \$400,000 |
> | **Add:** Federal income tax expense | +\$100,000 |
> | **Add:** Life insurance premiums | +\$8,000 |
> | **Add:** Fines and penalties | +\$5,000 |
> | **Subtract:** Tax-exempt interest | -\$15,000 |
> | **Subtract:** Excess tax depreciation | -\$25,000 |
> | **Taxable income** | **\$473,000** |

On the form itself, the federal income tax has a line of its own, and Polar's other two additions go together on line 5. The interest and the extra depreciation go on lines 7 and 8.

```drawing
# Where Polar's amounts go on Schedule M-1
text: Polar's Schedule M-1 for 2026. Line 1, net income per books, $400,000. Line 2, federal income tax, $100,000. Line 5, premiums and fines, $13,000. Line 6, the total so far, $513,000. Line 7, tax-exempt interest, $15,000. Line 8, extra tax depreciation, $25,000. Line 9, lines 7 and 8, $40,000. Line 10, line 6 less line 9, $473,000.
slide: reg/11.3/less/4
[left 62]
doc Schedule M-1 ;; Polar Co., 2026
- 1. Net income per books | $400,000
- 2. Federal income tax | 100,000
- 5. Premiums and fines | 13,000
- 6. Lines 1 to 5, added up | $513,000
- 7. Tax-exempt interest | 15,000
- 8. Extra tax depreciation | 25,000
- 9. Lines 7 and 8, added up | $40,000
- (total) 10. Line 6 less line 9 | $473,000
[right]
list plain
- Lines 2 to 5: __add__
- Lines 7 and 8: __subtract__
```

:::caution

Schedule M-1 starts with net income per books **after** federal income tax, so federal income tax expense must be added back. Some exam questions give book income **before** tax instead; in that case, do not add it back. Always check the starting point.

:::

<MultipleChoice id="MCQ-REG-00661">

Kodiak Inc., a calendar-year C corporation, reports the following for 2026:

| Item | Amount |
|---|---:|
| Net income per books (after tax) | \$300,000 |
| Federal income tax expense | 90,000 |
| State income tax expense | 20,000 |
| Tax-exempt interest income | 12,000 |
| Business meals with customers | 16,000 |
| Net capital loss (Kodiak had no capital gains) | 10,000 |
| Excess of tax depreciation over book depreciation | 30,000 |

Kodiak has no NOL carryforward and received no dividends. What is Kodiak's 2026 taxable income?

- \$276,000
  > This leaves out the \$90,000 of federal income tax expense. Net income per books is after that expense, and federal income tax is never deductible, so it must be added back.
- \$358,000
  > This treats the customer meals as fully deductible. Only 50% of business meals is deductible, so the other \$8,000 is added back.
- \$363,000
  > This deducts \$3,000 of the capital loss, the allowance an individual gets. A corporation's net capital loss cannot offset ordinary income at all, so the full \$10,000 is added back.
- [o] \$366,000
  > Book income of \$300,000, plus federal income tax of \$90,000, the nondeductible half of meals of \$8,000, and the \$10,000 capital loss, minus tax-exempt interest of \$12,000 and excess tax depreciation of \$30,000.

Start with net income per books and add back what the books deducted but the return does not: federal income tax (\$90,000), half of the meals (\$8,000), and the net capital loss (\$10,000), which a corporation can use only against capital gains of other years. Then subtract what the books counted as income that is not taxable (the \$12,000 of tax-exempt interest) and the deduction the return takes beyond the books (the \$30,000 of extra tax depreciation): \$300,000 + \$108,000 - \$42,000 = \$366,000. State income tax needs no adjustment, because the books and the return both deduct it.

</MultipleChoice>

---

## Schedule M-3 Format {/* #schedule-m-3-format */}

Schedule M-3 reconciles each line item using four columns:

| Column | Description |
|---|---|
| **(a)** | Income (loss) per the income statement |
| **(b)** | Temporary difference |
| **(c)** | Permanent difference |
| **(d)** | Income (loss) per the tax return |

Column (a) + Column (b) + Column (c) = Column (d).

> **Example:** Kodiak Inc. records \$60,000 of depreciation expense on its income statement, and its tax depreciation is \$85,000. On the depreciation line of Schedule M-3, it reports \$60,000 in column (a), \$25,000 in column (b) as a temporary difference, \$0 in column (c), and \$85,000 in column (d).

Expenses are entered in Part III as positive amounts, so a difference that makes the tax deduction **smaller** than the book expense is a negative amount in column (b) or (c). A nondeductible fine, for example, appears in column (a) and again, as a negative amount, in column (c), leaving \$0 in column (d).

<MultipleChoice id="MCQ-REG-00662">

Polar Co. files Schedule M-3 with its 2026 Form 1120. Under the allowance method, its income statement reports \$90,000 of bad debt expense for 2026. During the year, Polar wrote off \$70,000 of specific customer accounts as worthless. On the bad debt expense line of Schedule M-3, Part III, what amounts should Polar report in column (b) and column (d), respectively?

- [o] (\$20,000); \$70,000
  > The tax deduction is limited to the \$70,000 written off, so column (d) is \$70,000, and the \$20,000 by which it falls short of book expense is a temporary difference, a negative amount in column (b).
- \$0; \$70,000
  > This puts the \$20,000 difference in column (c) as permanent. The excess allowance becomes deductible when the accounts are written off, so the difference reverses and belongs in column (b).
- \$0; \$90,000
  > This deducts the book expense. For tax, a bad debt is deductible only when a specific account is written off, so the allowance method's estimate is not deductible.
- \$20,000; \$110,000
  > This gets the direction backward: \$90,000 + \$20,000 = \$110,000. The tax deduction is smaller than the book expense, so the difference is negative and reduces the amount in column (d).

Column (a) holds the book expense of \$90,000, and column (d) the tax deduction, which under the direct write-off method is the \$70,000 written off. The \$20,000 difference is temporary, because the rest of the allowance becomes deductible when those accounts are written off, so it goes in column (b) as a negative amount: \$90,000 - \$20,000 + \$0 = \$70,000. A corporation filing Schedule M-1 would add the same \$20,000 back to book income.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00663">

Grizzly Inc. files Schedule M-3 with its 2026 Form 1120. Its income statement reports \$48,000 of expense for business meals with customers, all paid during the year. On the meals line of Schedule M-3, Part III, what amounts should Grizzly report in column (c) and column (d), respectively?

- (\$48,000); \$0
  > This treats the meals as entertainment, which is wholly nondeductible. Business meals with customers remain 50% deductible.
- [o] (\$24,000); \$24,000
  > Half of the meals is deductible, so column (d) is \$24,000, and the nondeductible half is a permanent difference, a negative amount in column (c).
- \$0; \$24,000
  > This puts the \$24,000 difference in column (b) as a temporary difference. The nondeductible half of meals never becomes deductible, so it is permanent and belongs in column (c).
- \$0; \$48,000
  > This deducts all of the meals. Only 50% of business meals is deductible.

Column (a) holds the \$48,000 of book expense. The tax deduction for business meals is limited to 50%, so column (d) is \$24,000. The \$24,000 that is never deductible is a permanent difference, entered in column (c) as a negative amount because it makes the tax deduction smaller than the book expense: \$48,000 + \$0 - \$24,000 = \$24,000. Column (b) is \$0, because nothing reverses.

</MultipleChoice>

---

## Reviewing a Trial Balance for Book-Tax Differences {/* #reviewing-a-trial-balance-for-book-tax-differences */}

When you review an adjusted trial balance, certain accounts should prompt you to look for a difference:

| Trial Balance Account | What to Check | Type |
|---|---|---|
| Depreciation expense and accumulated depreciation | Book depreciation versus MACRS, bonus, and Section 179 | Temporary |
| Bad debt expense and allowance for doubtful accounts | Book expense versus actual write-offs | Temporary |
| Warranty expense and warranty liability | Accruals versus payments | Temporary |
| Deferred revenue | Whether advance payments were taxable when received | Temporary |
| Interest expense | Whether the §163(j) limit applies (temporary) or the debt carries tax-exempt bonds (permanent) | Temporary or permanent |
| Research and development expense | Whether any costs are for foreign research, which is amortized over 15 years | Temporary |
| Charitable contributions | The 1% floor and 10% cap | Temporary or permanent |
| Capital gains and losses | Whether a net capital loss must be carried over | Temporary |
| Federal income tax expense | Not deductible | Permanent |
| Tax-exempt interest income | Not taxable | Permanent |
| Meals and entertainment | 50% or 0% deductible | Permanent |
| Officer life insurance | Premiums not deductible; proceeds not taxable | Permanent |
| Fines, penalties, political contributions, and lobbying | Not deductible | Permanent |

> **Example:** Salmon Entertainment's allowance for doubtful accounts was \$40,000 at the start of the year and \$50,000 at year end, and it wrote off \$12,000 of specific accounts during the year. Book bad debt expense is \$50,000 - \$40,000 + \$12,000 = \$22,000. The tax deduction is only the \$12,000 written off. Salmon adds back \$10,000 on Schedule M-1, a **temporary** difference that reverses when the remaining accounts are written off.

```drawing
# The return takes only what was written off
text: A T account of Salmon's allowance. It starts at $40,000, goes up by $22,000 of expense, goes down by $12,000 written off, and ends at $50,000. The books deduct the $22,000, the return deducts the $12,000, and Salmon adds back the $10,000 between them.
slide: reg/11.9/bad
[left 60]
tacct Salmon's allowance
- right Start | 40,000
- right Expense | 22,000
- left Written off | 12,000
- right (total) End | 50,000
[right]
table Deducted | Amount
- On the books | $22,000
- On the return | 12,000
- (total) Added back | $10,000
```

<MultipleChoice id="MCQ-REG-00664">

While reviewing Grizzly Inc.'s 2026 adjusted trial balance, a preparer finds that the warranty liability was \$30,000 on January 1 and \$45,000 on December 31, and that Grizzly paid \$25,000 of warranty claims during the year. Grizzly's Schedule M-1 starts with net income per books. What adjustment should the preparer make on Schedule M-1 for warranties, and what kind of book-tax difference is it, respectively?

- Add back \$15,000; permanent
  > The amount is right, but the difference is temporary. The accrued costs not yet paid become deductible when Grizzly pays the claims, so the difference reverses.
- [o] Add back \$15,000; temporary
  > Book warranty expense is \$45,000 - \$30,000 + \$25,000 = \$40,000, and the return deducts only the \$25,000 paid. The \$15,000 excess is added back and reverses as claims are paid.
- Add back \$40,000; temporary
  > This adds back the entire book expense. The \$25,000 of claims paid during the year is deductible for tax, so only the excess of the accrual over the payments is added back.
- Subtract \$15,000; temporary
  > This gets the direction backward. When accruals exceed payments, the books deduct more than the return, so taxable income is higher than book income.

Book warranty expense is the change in the liability plus the claims paid: \$45,000 - \$30,000 + \$25,000 = \$40,000. For tax, warranty costs are deductible only when paid, so Grizzly deducts \$25,000 and adds back the \$15,000 difference, which equals the growth in the liability. It is a temporary difference: it reverses when the remaining claims are paid, and it gives rise to a deferred tax asset on the books.

</MultipleChoice>

---

## Common Exam Traps {/* #common-exam-traps */}

1. **Federal income tax expense** is always a permanent difference. Add it back when the starting point is after-tax book income.
2. **State income tax** is deductible for federal purposes. It is not a book-tax difference (unlike federal income tax).
3. **Officer life insurance** creates two permanent differences: premiums are not deductible, and proceeds are not taxable.
4. **Depreciation** usually reduces taxable income below book income in early years, especially with 100% bonus depreciation, and the relationship reverses later.
5. **Installment sales** create a temporary difference: the books recognize the full gain at once, while the return recognizes it as cash is collected.

> **Example:** Honey Security's Schedule M-1 starts with after-tax book income of \$200,000. A preparer who forgets to add back the \$50,000 of federal income tax expense understates taxable income by \$50,000.

<MultipleChoice id="MCQ-REG-00665">

Grizzly Inc., a calendar-year C corporation, reports income before federal income tax of \$500,000 on its 2026 income statement. Its federal income tax expense is \$98,000, so net income is \$402,000. Its books also include the following:

| Item | Amount |
|---|---:|
| Interest on municipal bonds | \$20,000 |
| Premiums on life insurance on its officers, with Grizzly as beneficiary | 6,000 |
| Gain on an installment sale of land held as an investment (\$10,000 is reported for tax in 2026) | 50,000 |
| Fine paid to a government agency | 4,000 |
| State income tax expense | 30,000 |

What is Grizzly's 2026 taxable income?

- \$352,000
  > This starts from net income after the \$98,000 of federal income tax and does not add the tax back. Starting from after-tax income, the federal tax expense must be added back.
- [o] \$450,000
  > Starting from pretax income of \$500,000: subtract \$20,000 of tax-exempt interest and the \$40,000 of deferred installment gain, and add back the \$6,000 of premiums and the \$4,000 fine.
- \$490,000
  > This taxes the full \$50,000 gain in 2026. Under the installment method, only the \$10,000 attributable to payments received is taxed this year, so \$40,000 is subtracted.
- \$548,000
  > This adds federal income tax expense back to income that is already before tax. The starting point here is pretax income, so there is no tax expense to add back.

Check the starting point first. Grizzly's \$500,000 is before federal income tax, so no add-back is needed for the tax. Then adjust for the differences: \$500,000 - \$20,000 (tax-exempt interest) + \$6,000 (officer life insurance premiums) - \$40,000 (installment gain deferred) + \$4,000 (fine) = \$450,000. State income tax is deductible for both book and tax, so it needs no adjustment. The installment sale is a temporary difference that creates a deferred tax liability; the other three items are permanent.

</MultipleChoice>

---

## Summary {/* #summary */}

| Concept | Key Rule |
|---|---|
| **Permanent difference** | Never reverses; affects the effective tax rate; no deferred tax |
| **Temporary difference** | Reverses over time; creates a deferred tax asset or liability |
| **Schedule M-1** | Corporations with total assets under \$10 million |
| **Schedule M-3** | Corporations with total assets of \$10 million or more; splits temporary and permanent |
| **M-1 formula** | Book income + additions - subtractions = taxable income |
| **Federal income tax** | Permanent; added back |
| **State income tax** | Deductible; not a difference |
| **Depreciation** | Temporary; bonus depreciation makes it large in year 1 |
| **Bad debts** | Temporary; allowance method versus write-offs |
| **Charitable contributions** | Excess over 10% is temporary; amounts below the 1% floor can be permanent |
| **Capital losses (corporations)** | Offset capital gains only; carried back 3 years and forward 5 |

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-REG-00666">

Which of the following items on Polar Co.'s 2026 books gives rise to a deferred tax liability?

- Warranty costs accrued but not yet paid
  > Accrued warranty costs are deducted on the books now and on the return when paid, so taxable income is higher now and lower later. That creates a deferred tax asset.
- Rent received before it is earned
  > Advance rent is taxed when received and recognized on the books later, so taxable income is higher now. That creates a deferred tax asset.
- Interest earned on municipal bonds
  > Tax-exempt interest is a permanent difference. It never reverses, so it creates no deferred tax at all.
- [o] Installment sale gain not yet taxed
  > The books recognize the whole gain at the sale, and the return recognizes it as payments arrive, so taxable income is lower now and higher later.

A deferred tax liability comes from a temporary difference that makes taxable income lower than book income now and higher later. An installment sale does exactly that: the books take the whole gain in the year of sale, and the return takes it as the buyer pays. Warranty accruals and advance rent work the other way, making taxable income higher now, so they create deferred tax assets. Municipal bond interest is permanent and creates no deferred tax.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00667">

Cub Corp., a calendar-year C corporation, began business on July 1, 2026. Its books expensed the \$41,000 of start-up costs it incurred in 2026 before opening. Cub does not elect to forgo the first-year deduction for start-up costs. What amount should Cub add back on its 2026 Schedule M-1 for the start-up costs?

- \$33,600
  > This amortizes the remaining \$36,000 for a full year (\$2,400). Amortization begins in July, the month the business began, so 2026 gets 6 months.
- [o] \$34,800
  > The return deducts \$5,000 plus \$36,000 ÷ 180 × 6 = \$1,200, or \$6,200, so \$41,000 - \$6,200 is added back.
- \$36,000
  > This allows the \$5,000 first-year deduction but no amortization. The remaining \$36,000 is amortized from July, so \$1,200 is deductible in 2026.
- \$41,000
  > This adds back all of the book expense, as if none of the start-up costs were deductible in 2026. The first-year deduction and six months of amortization are.

The books expensed all \$41,000 in 2026. For tax, Cub deducts \$5,000 in the year the business begins (the costs are under \$50,000, so the deduction is not reduced) and amortizes the remaining \$36,000 over 180 months from July: \$36,000 ÷ 180 × 6 = \$1,200. The return deducts \$6,200, so Cub adds back \$34,800, a temporary difference that reverses as the rest is amortized in later years.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00668">

Kodiak Inc., a calendar-year C corporation, reports 2026 net income per books of \$395,000. Its books show income tax expense of \$120,000: \$84,000 of current federal income tax, \$21,000 of deferred federal income tax, and \$15,000 of current state income tax. Its only other book-tax difference is \$100,000 of tax depreciation in excess of book depreciation. What is Kodiak's 2026 taxable income?

- \$379,000
  > This adds back only the current federal tax. Deferred federal income tax expense is also federal income tax on the books, and none of it is deductible.
- \$394,000
  > This adds back the state income tax instead of the deferred federal tax. State income tax is deductible; federal income tax expense, current and deferred, is not.
- [o] \$400,000
  > Net income per books of \$395,000, plus \$105,000 of federal income tax expense, current and deferred, minus the \$100,000 of excess tax depreciation.
- \$415,000
  > This adds back the state income tax too. State income tax is deductible for federal purposes, so it is not a book-tax difference.

Schedule M-1 starts with net income per books, which is after all income tax expense. Federal income tax expense, current and deferred, is never deductible, so Kodiak adds back \$84,000 + \$21,000 = \$105,000. Current state income tax is deductible on the return just as the books expense it, so it needs no adjustment. The excess tax depreciation is a deduction on the return not on the books, so it is subtracted: \$395,000 + \$105,000 - \$100,000 = \$400,000.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00669">

Bear Co., a calendar-year C corporation, reports 2026 income before federal income tax of \$750,000. Its books include the following:

| Item | Amount |
|---|---:|
| Equity in the earnings of Polar Inc., a 30%-owned domestic corporation, under the equity method | \$50,000 |
| Dividends received from Polar, recorded as a reduction of the investment | 10,000 |
| Interest on municipal bonds | 12,000 |
| Fine paid to a state agency | 5,000 |

Bear also deducts \$60,000 of tax amortization on goodwill from a 2025 purchase of a business's assets; its books record no amortization or impairment of the goodwill. What is Bear's 2026 taxable income before the NOL deduction and special deductions?

- \$633,000
  > This subtracts the equity income but does not add the dividends. For tax, the dividends from Polar are income, even though the books treat them as a return of the investment.
- [o] \$643,000
  > Pretax income of \$750,000, minus equity income of \$50,000, plus dividends of \$10,000, minus goodwill amortization of \$60,000 and municipal bond interest of \$12,000, plus the \$5,000 fine.
- \$683,000
  > This leaves the equity method amounts as the books have them. Polar's earnings are not Bear's taxable income, so the \$50,000 is subtracted and the \$10,000 of dividends added.
- \$703,000
  > This leaves out the goodwill amortization. It is a deduction on the return that the books do not take, so it is subtracted.

The starting point is already before federal income tax, so there is no tax expense to add back. Subtract the equity income (\$50,000) and add the dividends received (\$10,000), subtract the tax amortization of goodwill (\$60,000) and the tax-exempt interest (\$12,000), and add back the nondeductible fine (\$5,000): \$750,000 - \$50,000 + \$10,000 - \$60,000 - \$12,000 + \$5,000 = \$643,000. The dividends-received deduction comes after this, as a special deduction.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00670">

Polar Co. files Schedule M-3 with its 2026 Form 1120. Its income statement reports \$40,000 of warranty expense for 2026, and during the year Polar paid \$55,000 of warranty claims, reducing its warranty liability. On the warranty expense line of Schedule M-3, Part III, what amounts should Polar report in column (b) and column (d), respectively?

- (\$15,000); \$25,000
  > This gets the direction backward: \$40,000 - \$15,000 = \$25,000. The tax deduction is larger than the book expense, so the difference is positive and increases the amount in column (d).
- \$0; \$40,000
  > This deducts the book accrual. For tax, warranty costs are deductible when paid, so column (d) is the \$55,000 paid.
- \$0; \$55,000
  > Column (d) is right, but this treats the \$15,000 difference as permanent. The extra payments settle accruals expensed on the books in earlier years, so the difference is a reversing temporary difference.
- [o] \$15,000; \$55,000
  > Column (d) is the \$55,000 paid, and the \$15,000 by which it exceeds the book expense reverses earlier years' temporary differences, a positive amount in column (b).

Column (a) holds the \$40,000 book expense, and column (d) holds the \$55,000 deduction for claims paid. The \$15,000 difference reverses accruals that the books expensed in earlier years, when they were added back for tax, so it is temporary and goes in column (b). It is positive because it makes the tax deduction larger than the book expense: \$40,000 + \$15,000 + \$0 = \$55,000. A corporation filing Schedule M-1 would subtract the same \$15,000.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00671">

The allowance for doubtful accounts on Grizzly Inc.'s books rose from \$20,000 to \$35,000 during 2026, and \$10,000 of specific accounts were written off. Unearned rent rose from \$0 to \$12,000 for rent collected in December for January 2027. An investment in the stock of a public company, carried at fair value, produced an \$8,000 unrealized gain in book income. What net amount should be added to net income per books on Grizzly's 2026 Schedule M-1 for these items?

- [o] \$19,000
  > Add \$15,000 of bad debt expense above write-offs and \$12,000 of advance rent, and subtract the \$8,000 unrealized gain.
- \$27,000
  > This leaves the unrealized gain in taxable income. Gains on stock are taxed only when the stock is sold, so the \$8,000 is subtracted.
- \$29,000
  > This adds back all \$25,000 of bad debt expense. The \$10,000 written off is deductible for tax, so only the \$15,000 increase in the allowance is added back.
- \$35,000
  > This adds the unrealized gain instead of subtracting it. The gain is in book income but not in taxable income, so it reduces the reconciliation.

Book bad debt expense is \$35,000 - \$20,000 + \$10,000 = \$25,000, and the return deducts only the \$10,000 written off, so \$15,000 is added back. The \$12,000 of advance rent is taxable when received but not yet in book income, so it is added. The \$8,000 unrealized gain is in book income but is not taxed until the stock is sold, so it is subtracted. The net adjustment is \$15,000 + \$12,000 - \$8,000 = \$19,000, and all three differences are temporary.

</MultipleChoice>
