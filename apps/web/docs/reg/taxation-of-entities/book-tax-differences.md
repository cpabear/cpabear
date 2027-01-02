---
uid: reg-book-tax-differences
description: "Permanent and temporary book-tax differences, and how Schedules M-1 and M-3 reconcile them. Free REG chapter with practice questions."
---

# Book-Tax Differences

## Introduction {/* #introduction */}

<Picture name="ledger" />

A corporation keeps two sets of numbers. Its books follow **GAAP**, which aims to measure economic performance, while its tax return follows the **Internal Revenue Code**, which serves other goals, such as raising revenue and encouraging investment. The gap between **book income** and **taxable income** is reconciled on **Schedule M-1** or **Schedule M-3** of Form 1120. The REG blueprint asks you to classify each difference as **permanent** or **temporary**, compute the adjustments, and find them by reviewing a trial balance. This chapter explains the two kinds of differences, walks through the M-1 and M-3 formats, and finishes with a checklist for reviewing a trial balance and the traps the exam likes to set.

---

## Schedule M-1 or Schedule M-3? {/* #schedule-m-1-or-schedule-m-3 */}

| Schedule | Who Files It |
|---|---|
| **M-1** | Corporations with total assets of **less than \$10 million** at year end |
| **M-3** | Corporations with total assets of **\$10 million or more** |

A corporation with both total receipts and total assets under \$250,000 does not have to complete Schedule M-1. Schedule M-3 is far more detailed: it reconciles line by line and splits each difference into **temporary** and **permanent** parts, which helps the IRS spot issues for examination.

The test uses total assets on the **last day** of the tax year, as shown on Schedule L. A corporation below the threshold may file Schedule M-3 voluntarily, but filing it one year does not require it the next.

There is a shorter way for corporations in the middle. With total assets of at least \$10 million but less than \$50 million, a corporation may complete Schedule M-3 only through Part I, which settles its net income per books, and then file Schedule M-1 in place of Parts II and III. With \$50 million or more, it must complete all of Schedule M-3.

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

<RealExample logos="facebook" title="A settlement that it did not expect to deduct">

<Picture name="social-phone" />

Facebook had a large one in 2019. It recorded \$5.0 billion of expense for its settlement with the Federal Trade Commission, and said that it did not expect to deduct it. The books had an expense that the return never would, so nothing was left to even out later. Instead, it added 4.5 percentage points to the company's effective tax rate for the year, according to its [2019 Form 10-K](https://www.sec.gov/Archives/edgar/data/1326801/000132680120000013/fb-12312019x10k.htm). (Other items moved the rate too, some up and some down.)

</RealExample>

| Permanent Difference | Book Treatment | Tax Treatment | M-1 Adjustment |
|---|---|---|---|
| **Tax-exempt interest** (municipal bonds) | Income | Excluded | Subtract |
| **Life insurance premiums** when the corporation is the beneficiary | Expense | Not deductible | Add back |
| **Life insurance proceeds** | Income | Excluded | Subtract |
| **Business meals** | 100% expense | Generally 50% deductible | Add back the nondeductible 50% |
| **Entertainment** | Expense | Not deductible | Add back |
| **Employer-provided meals** at an on-site eating facility or for the employer's convenience, from 2026 | Expense | Not deductible, with limited exceptions | Add back |
| **Fines and penalties** paid to a government | Expense | Not deductible | Add back |
| **Political contributions and lobbying** | Expense | Not deductible | Add back |
| **Interest on debt used to buy or carry tax-exempt bonds** | Expense | Not deductible | Add back |
| **Public company pay over \$1 million** to a covered employee | Expense | Not deductible | Add back the excess |
| **Federal income tax expense** | Expense | Not deductible | Add back |

Under the \$1 million executive pay limit, a **covered employee** is the chief executive officer, the chief financial officer, one of the three other highest-paid officers, or anyone who was a covered employee in any year after 2016. For tax years beginning after 2026, the year's next five highest-paid employees are covered too (see [C Corporation](./c-corporation.md#compensation)).

Life insurance proceeds on an **employee** are excluded in full only if the employee was told about the policy and consented in writing before it was issued. Without that notice and consent, the corporation excludes only the premiums it paid, and the rest of the proceeds is generally taxable.

Four rows of the table are easier to remember as two pairs. The interest that a city bond pays is not taxed, so the interest on a loan that paid for the bond is not deducted. Life insurance that pays the corporation follows the same logic: the proceeds are normally not taxed, so the premiums are not deducted.

```drawing
id: FIG-REG-00201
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

<Picture name="check" />

The **dividends-received deduction** is also a permanent difference. Because it is a special deduction taken after the line where Schedule M-1 ends, it does not appear in the M-1 reconciliation.

> **Example:** Bear Co. reports \$500,000 of book income after taxes. Its books include \$10,000 of municipal bond interest and \$20,000 of federal income tax expense. On Schedule M-1, Bear Co. subtracts the \$10,000 of tax-exempt interest and adds back the \$20,000 of federal income tax, a net increase of \$10,000, for taxable income of \$510,000 (before any other adjustments).

<MultipleChoice id="MCQ-REG-00650">

Bear Co., a calendar-year C corporation, is preparing its 2026 Schedule M-1, which starts with net income per books. Which of the following is a permanent difference that Bear adds to net income per books?

- [o] Interest on a loan used to buy tax-exempt municipal bonds
  > Tax law disallows interest on debt incurred to buy or carry tax-exempt bonds. The books deduct it and the return never will, so it is a permanent difference added back on Schedule M-1.
- Accrued warranty expense in excess of warranty claims paid
  > This is added back, but it is a temporary difference: the accrued amount becomes deductible when the claims are paid, so it reverses in a later year.
- Life insurance proceeds received on the death of an officer
  > The proceeds are a permanent difference, but they work in the other direction. They are income on the books and excluded from taxable income, so Bear subtracts them.
- State income tax expense accrued and paid during the year
  > State income tax accrued and paid in the same year is deductible for federal purposes that year, just as the books expense it, so it creates no book-tax difference. Only federal income tax is added back.

A permanent difference is an item the books count and the return never will, or the reverse. Interest on debt that carries tax-exempt bonds is expensed on the books but disallowed for tax purposes, so Bear adds it back, and it never reverses. Warranty accruals are added back too, but they reverse when claims are paid. Life insurance proceeds are permanent but are subtracted. State income tax is deductible and creates no difference.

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

A publicly held corporation may deduct no more than \$1 million a year of pay to each covered employee, and since 2018 the limit covers bonuses and commissions of every kind, so \$800,000 of the chief executive officer's pay is added back. The chief financial officer is a covered employee too, but \$900,000 is under the limit. Premiums on a policy that names the corporation as beneficiary, fines paid to a government, and half of business meals are also never deductible. The total is \$800,000 + \$15,000 + \$25,000 + \$15,000 = \$855,000. None of these reverses, so none creates deferred tax.

</MultipleChoice>

### Stock Options {/* #stock-options */}

Stock-based pay produces one difference of each kind. On the books, a corporation expenses the grant-date fair value of employee stock options over the period the options vest, whatever kind of option it grants. For tax, the kind matters.

An **incentive stock option** (ISO) gives the corporation no deduction, as long as the employee holds the shares for the required periods. Its book expense is a **permanent** difference, added back on Schedule M-1 and never reversed. (If the employee sells the shares early, in a disqualifying disposition, the corporation deducts the ordinary income the employee recognizes.)

<Picture name="share-price" />

A **nonqualified stock option** (NQSO) gives the corporation a deduction in the year the employee exercises it, equal to the spread (the value of the shares at exercise minus the exercise price) that the employee reports as wages. While the option vests, its book expense is added back, a **temporary** difference that reverses when the deduction is taken. The deduction rarely equals the total book expense, because the spread depends on the stock price at exercise rather than the option's value at grant, and the part that differs never reverses.

> **Example:** In 2026, Polar Co. records \$60,000 of stock option expense: \$40,000 for nonqualified options and \$20,000 for incentive stock options, none yet exercised. Polar adds back all \$60,000 on Schedule M-1. The \$20,000 is permanent. The \$40,000 is temporary: Polar will deduct the spread when the nonqualified options are exercised.

Suppose that the \$40,000 is all of the book expense that the nonqualified options will ever have, and that employees exercise them in 2028, when the spread is \$55,000. The return then deducts \$55,000. The first \$40,000 of it reverses the earlier add-back, and the other \$15,000 is a deduction that the books never record.

```drawing
id: FIG-REG-00202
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

#### From Grant to Exercise {/* #from-grant-to-exercise */}

<Picture name="balloon" />

One award can take years to play out, so follow it from the day it is granted. Kodiak Inc. makes hot air balloons. In January 2026, it gives Ada, its designer, 10,000 nonqualified options, and Otto, its test pilot, 4,000 incentive stock options. Each option can buy one share for \$20 and has a fair value of \$6 on the grant date. The options vest after three years. In January 2029, when a share is worth \$32, Ada and Otto exercise all of them.

Ada's options have a fair value of 10,000 × \$6 = \$60,000, which the books expense over the three years. Her spread, and so Kodiak's deduction, is 10,000 × (\$32 - \$20) = \$120,000.

| Ada's nonqualified options | 2026 | 2027 | 2028 | 2029 | In all |
|---|---:|---:|---:|---:|---:|
| Expense on the books | \$20,000 | \$20,000 | \$20,000 | \$0 | \$60,000 |
| Deduction on the return | \$0 | \$0 | \$0 | \$120,000 | \$120,000 |
| Schedule M-1 | Add \$20,000 | Add \$20,000 | Add \$20,000 | Subtract \$120,000 | Subtract \$60,000 |

The first \$60,000 of the deduction reverses the three add-backs. The books never go back to change what the options cost, so the other \$60,000 never appears there. The share price at exercise decides how much of the difference turns around:

- **A share is worth \$32.** The deduction is \$120,000. All of the \$60,000 turns around, and \$60,000 more is never on the books.
- **A share is worth \$23.** The deduction is 10,000 × \$3 = \$30,000. Half of the \$60,000 turns around, and the other half never does.
- **A share is worth \$20 or less until the options expire.** Nobody exercises them, so there is no deduction, and none of the \$60,000 turns around.

```drawing
id: FIG-REG-00203
# The share price decides the deduction
text: Three columns. The books expense $60,000 for Ada's options, fixed in 2026. If a share is worth $32 when she exercises, the return deducts $120,000. If a share is worth $23, it deducts $30,000.
slide: reg/11.2/price
columns h=330 $
- gray Expense on the books | 60000
- green Deduction at $32 a share | 120000
- green Deduction at $23 a share | 30000
[phone]
columns h=330 $
- gray Books | 60000
- green At $32 | 120000
- green At $23 | 30000
```

<Picture name="otto" />

Otto's options have a fair value of 4,000 × \$6 = \$24,000, so Kodiak adds back \$8,000 a year. It gets no deduction in 2029, although his spread is \$48,000, as long as he keeps the shares until both of two dates have passed: **two years after the grant** and **one year after the exercise**. The first passed in January 2028, so the second, in January 2030, is the one that matters. If Otto sells before then, Kodiak deducts the ordinary income that he reports, in the year of the sale.

<RealExample logos="tesla" title="Options that outgrew their value on the books">

Tesla shows how far apart the grant and the exercise can be. In 2012, it gave its chief executive a ten-part option award, which its [proxy statement](https://ir.tesla.com/_flysystem/s3/sec/000119312513158904/d506419ddef14a.html) valued at \$78.1 million on the grant date. In 2021, the chief executive exercised most of the options, when the shares were worth \$23.5 billion more than the price paid for them ([Form 10-K/A for 2021](https://ir.tesla.com/_flysystem/s3/sec/000156459022016871/tsla-10ka_20211231-gen.pdf)). That is more than 300 times as much. Tesla's filings do not say how much of it was deducted. A public company could not count on deducting a gain like that on options it grants today. It can deduct no more than \$1 million a year of a covered employee's pay, and for tax years after 2017, gains on options no longer escape that limit as performance-based pay.

</RealExample>

<MultipleChoice id="MCQ-REG-01471">

In January 2024, Polar Co., a calendar-year C corporation, granted nonqualified stock options with a fair value of \$90,000, which its books expensed evenly over 2024, 2025, and 2026. In March 2027, employees exercised all of the options, paying \$150,000 for shares worth \$210,000. Of the \$90,000 that Polar added back on Schedule M-1, what amount never reverses?

- \$0
  > This assumes that the add-backs for a nonqualified option always reverse in full. They reverse only up to the spread, and here the spread is less than the book expense.
- [o] \$30,000
  > Polar deducts the spread, \$210,000 - \$150,000 = \$60,000. That reverses \$60,000 of the \$90,000 added back, and the other \$30,000 never gets a deduction.
- \$60,000
  > This is the part that does reverse. The \$60,000 spread is Polar's deduction in 2027, and the question asks for what is left of the \$90,000 after it.
- \$90,000
  > This treats the options like incentive stock options whose shares are held long enough, which give the corporation no deduction. A nonqualified option gives a deduction for the spread.

The books expense a nonqualified option's fair value on the grant date, \$90,000 here, whatever the shares are worth later. The return deducts the spread in the year of exercise: \$210,000 - \$150,000 = \$60,000 in 2027. So \$60,000 of the earlier add-backs reverses, and \$90,000 - \$60,000 = \$30,000 is an expense that the return never deducts. If the spread had been more than \$90,000, all of the add-backs would have reversed, and the extra deduction would never have been on the books.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-01472">

On March 1, 2026, Grizzly Inc., a C corporation, grants incentive stock options to four employees, with an exercise price equal to the shares' value that day. The shares then rise steadily in value, and all four employees stay with Grizzly. Which of the following employees' actions gives Grizzly a tax deduction?

- Exercised on June 1, 2026, and sold the shares on April 3, 2028
  > This counts the two years from the exercise. They run from the grant, so they ended on March 1, 2028, and the employee also held the shares for more than a year after exercising. Grizzly gets no deduction.
- Exercised on May 1, 2027, and has not sold the shares
  > This treats the option as nonqualified. Exercising an incentive stock option gives the corporation no deduction. Only an early sale of the shares does.
- [o] Exercised on May 1, 2028, and sold the shares on March 2, 2029
  > The two years after the grant were over, but the employee sold ten months after exercising. That is a disqualifying disposition, so Grizzly deducts the ordinary income that the employee reports.
- Exercised on April 1, 2029, and sold the shares on June 1, 2030
  > This assumes that any sale of the shares gives a deduction. The employee sold more than two years after the grant and more than one year after the exercise, so Grizzly gets none.

An incentive stock option gives the corporation no deduction if the employee keeps the shares until both dates have passed: two years after the grant and one year after the exercise. Here, the first date is March 1, 2028, for everyone. The employee who exercised on May 1, 2028, had to keep the shares until May 1, 2029, and sold them about two months too soon. That employee has ordinary income in 2029, and Grizzly deducts the same amount in that year. The others either met both dates or have not sold.

```drawing
id: FIG-REG-00964
# Two years after the grant, and one after the exercise
text: A timeline. March 1, 2026: Grant. May 1, 2028: Exercise. March 2, 2029: Sold too soon. A period: Two years. A period: One year, to May 1.
timeline 2026..2029.6
- 2026.17 w=380 March 1, 2026 ;; Grant
- 2028.33 w=380 May 1, 2028 ;; Exercise
- 2029.17 w=380 March 2, 2029 ;; __=yellow Sold too soon__
- span gray row=1 2026.17..2028.17 Two years
- span green row=2 2028.33..2029.33 One year, to May 1
```

</MultipleChoice>

---

## Temporary Differences {/* #temporary-differences */}

<Picture name="hourglass" />

A **temporary difference** arises when an item is recognized in **different years** for book and tax purposes. Over time, it reverses. Temporary differences create **deferred tax liabilities** (when taxable income is lower now and will be higher later) or **deferred tax assets** (when taxable income is higher now and will be lower later).

Two questions tell the two kinds apart. When the return counts only part of an item, ask them about each part: the half of a business meal that is deducted makes no difference, and the other half is permanent.

```drawing
id: FIG-REG-00204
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
| **Installment sales** | Full gain at the time of sale | Gain recognized as payments are received | **Lower** than book in the year of sale |
| **Organizational and start-up costs** | Expensed when incurred | \$5,000 deducted, the rest amortized over 180 months | **Higher** than book in the first year |
| **Foreign research and experimental costs** | Expensed when incurred | Amortized over 15 years | **Higher** than book in the early years |
| **Business interest over the Section 163(j) limit** | Expense | Disallowed now, carried forward indefinitely | **Higher** than book in the year disallowed |
| **Net capital loss** | Reduces book income | Not deductible this year; carried back 3 years and forward 5 | **Higher** than book in the loss year |
| **Charitable contributions over the 10% limit** | Expense | Carried forward 5 years | **Higher** than book in the year given |
| **NOL carryforward** | No book deduction | Deducted in later years, up to 80% of taxable income | **Lower** than book in the carryforward year |

Starting in 2026, a corporation may deduct charitable contributions only to the extent they exceed **1%** of taxable income and do not exceed the 10% cap, so the deduction is at most 9% of taxable income. The part below the 1% floor carries forward only from a year in which contributions also exceeded the 10% cap; otherwise it is lost, which makes it a **permanent** difference. The details are in [C Corporation](./c-corporation.md#charitable-contributions).

<Picture name="lab" />

**Domestic** research and experimental costs no longer create a difference for most corporations. For tax years beginning after 2024, OBBBA lets a corporation deduct them when paid or incurred, as the books expense them. From 2022 through 2024 they had to be capitalized and amortized over 5 years, so a corporation still deducting that older balance has a reversing temporary difference.

> **Example:** In 2026, Panda Industries buys equipment for \$100,000 and claims 100% bonus depreciation. For the books, it depreciates the equipment straight-line over 10 years, or \$10,000 a year (assume a full year). Tax depreciation of \$100,000 exceeds book depreciation by \$90,000, so taxable income is \$90,000 lower than book income this year. That temporary difference creates a **deferred tax liability**, which reverses over the next 9 years as Panda records \$10,000 of book depreciation each year with no tax depreciation left to claim.

When tax depreciation runs **ahead** of book depreciation, taxable income is lower now and will be higher later, so the corporation records a deferred tax liability.

```drawing
id: FIG-REG-00205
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

<RealExample logos="delta" title="Depreciation that puts off tax">

<Picture name="plane" />

For a company that keeps buying equipment, the deferred tax can grow large. At the end of 2025, Delta Air Lines reported \$10.4 billion of deferred tax liabilities, before taking off its deferred tax assets, and depreciation accounted for \$7.8 billion of them, about three quarters ([2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/27904/000002790426000013/R85.htm)). The \$7.8 billion is the tax that Delta has put off, not the depreciation itself.

</RealExample>

**Advance payments** for goods and services have their own timing rule. An accrual-method corporation either includes the whole payment in income when it is received or, under the **deferral method**, includes in the year of receipt the part its financial statements recognize that year and **all** the rest in the next tax year, even if the books spread it over a longer period. Advance rent never qualifies for the deferral; it is taxed when received.

For example, in December 2027, Polar Co. receives \$30,000 for services that it will perform evenly over 2028, 2029, and 2030. Its books count \$10,000 a year. Its return counts all \$30,000 in 2027, or, under the deferral method, all \$30,000 in 2028.

```drawing
id: FIG-REG-00206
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

Under the deferral method for advance payments, the year-of-receipt inclusion is the amount recognized in the financial statements for that year, \$24,000 × 3/24 = \$3,000, and the entire remaining \$21,000 is included in the next tax year, although the books will recognize \$12,000 in 2027 and \$9,000 in 2028. The difference is temporary: taxable income exceeds book income by \$9,000 in 2027, which reverses in 2028, so Bear records a deferred tax asset at the end of 2027.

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

```drawing
id: FIG-REG-00965
# Only the rent splits the books from the return
text: A table. Rent, $36,000, Return: $36,000; Books: $6,000. Support contract, $12,000, Return: 1,000; Books: 1,000. Total, Return: $37,000; Books: $7,000.
table Counted in 2026 | Return | Books
- Rent, $36,000 | __$36,000__ | $6,000
- Support contract, $12,000 | 1,000 | 1,000
- (total) Total | $37,000 | $7,000
[phone]
table In 2026 | Return | Books
- Rent | __$36,000__ | $6,000
- Support | 1,000 | 1,000
- (total) Total | $37,000 | $7,000
```

</MultipleChoice>

### Investments Carried at Fair Value {/* #investments-carried-at-fair-value */}

<Picture name="shares" />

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

#### Adjustments That Add Up to Zero {/* #adjustments-that-add-up-to-zero */}

From the purchase to the sale, the books and the return count the same total, so the adjustments on Schedule M-1 add up to zero. Suppose that Kodiak Inc. buys shares of a public company for \$100,000 in 2026. They are worth \$130,000 at the end of 2026 and \$90,000 at the end of 2027, and Kodiak sells them for \$115,000 in 2028.

| | 2026 | 2027 | 2028 | In all |
|---|---:|---:|---:|---:|
| Gain or loss on the books | \$30,000 | (\$40,000) | \$25,000 | \$15,000 |
| Gain on the return | \$0 | \$0 | \$15,000 | \$15,000 |
| Schedule M-1 | Subtract \$30,000 | Add \$40,000 | Subtract \$10,000 | \$0 |

- **2026:** Only the books count the gain, so it goes on line 7, income on the books that is not on the return.
- **2027:** Only the books count the loss, so it goes on line 5, expenses on the books that are not on the return.
- **2028:** The books start from last year's value, \$115,000 - \$90,000 = \$25,000. The return starts from the cost, \$115,000 - \$100,000 = \$15,000. The other \$10,000 goes on line 7.

<Picture name="bond" />

Schedule M-1 starts from net income, so this adjustment is only for changes in value that go **through net income**. An available-for-sale debt security is carried at fair value too, but its unrealized gains and losses go to other comprehensive income (apart from credit losses). They never enter net income while the security is held, so there is nothing to take out.

```drawing
id: FIG-REG-00207
# The gap closes at the sale
text: Two lines for the gain counted so far. The books count $30,000 at the end of 2026, a loss of $10,000 in all at the end of 2027, and a gain of $15,000 in all at the sale in 2028. The return counts nothing until the sale, and then the same $15,000.
slide: reg/11.2/fair/2
chart h=500 x=0..3 y=-20000..40000:20000 $ xt="0 Bought, 1 End of 2026, 2 End of 2027, 3 Sold in 2028" right=60
- line green 0,0 1,30000 2,-10000 3,15000 at=1.95,33000 to=1.25 ;; Gain on the books so far
- line dark 0,0 2.94,0 3,15000 at=0.62,-13500 to=0.45 ;; Gain on the return so far
- ring 3,15000
[phone]
chart h=500 x=0..3 y=-20000..40000:20000 $ xt="0 Start, 1 2026, 2 2027, 3 Sale" right=60
- line green 0,0 1,30000 2,-10000 3,15000 at=1.75,34000 to=1.2 ;; Books so far
- line dark 0,0 2.94,0 3,15000 at=0.1,-15000 to=0.6 ;; Return so far
- ring 3,15000
```

<RealExample logos="berkshire-hathaway" title="Gains on the books now, and tax later">

At the end of 2025, Berkshire Hathaway's stocks had cost it \$85.4 billion and were worth \$297.8 billion, according to its [2025 annual report](https://www.berkshirehathaway.com/2025ar/2025ar.pdf). The \$212.4 billion of growth is already on its books, but the return counts a gain only when Berkshire sells. So its balance sheet carries \$48.4 billion of deferred tax liabilities for its investments, half of all its deferred tax liabilities. (That amount covers all of its investments, not only these stocks.) It is not a bill that is due. It is tax that waits for a sale.

</RealExample>

<MultipleChoice id="MCQ-REG-01473">

Bear Co., a calendar-year C corporation, bought two investments in 2026 and still held both at year end. Its shares of a public company, which give it no significant influence, had risen in value by \$24,000. Its bonds of another company, which it classifies as available for sale, had risen by \$9,000. What amount should Bear subtract on its 2026 Schedule M-1 for the two investments?

- \$0
  > Neither gain is taxed until a sale, but that does not mean that nothing is subtracted. The gain on the shares is in net income on the books, so it has to come out.
- \$9,000
  > This reverses the two investments. The gain on the bonds is in other comprehensive income, not in net income. The gain on the shares is the one that net income includes.
- [o] \$24,000
  > The books count the gain on the shares in net income, and the return waits for the sale. The gain on the bonds went to other comprehensive income, so net income never included it.
- \$33,000
  > This subtracts both gains. Schedule M-1 starts with net income per books, which does not include the \$9,000 gain on the bonds, so there is nothing to take out for them.

Schedule M-1 starts with net income per books, so an unrealized gain is subtracted only if it went through net income. Changes in the value of shares held without significant influence do, so Bear subtracts \$24,000, a temporary difference that reverses when it sells the shares. Unrealized gains on available-for-sale debt securities go to other comprehensive income, so they are in neither net income nor taxable income, and need no adjustment.

</MultipleChoice>

### Equity Method Investments {/* #equity-method-investments */}

<Picture name="stake" />

A corporation that owns enough stock to exert significant influence over another corporation, generally 20% to 50%, uses the equity method on its books. It records its share of the investee's net income as income and treats dividends from the investee as a return of its investment, not as income. The tax return does the reverse: the investee's earnings are not the investor's income, and the dividends are. On Schedule M-1, the investor **subtracts** its equity in the investee's earnings and **adds** the dividends received. The difference is temporary, since it is the growth of the investment's book carrying amount over its tax basis, and it reverses as the investee pays out those earnings or the investor sells the stock.

The dividends then qualify for the dividends-received deduction, a permanent difference taken as a special deduction after Schedule M-1 ends: 65% of the dividends when the corporation owns at least 20% but less than 80% of a domestic payer.

> **Example:** Bear Co. owns 30% of Polar Inc., a domestic corporation. Polar earns \$200,000 in 2026 and pays \$50,000 of dividends. Bear's books include \$60,000 of equity income (30% × \$200,000), and the \$15,000 of dividends Bear receives reduces its investment account. On Schedule M-1, Bear subtracts \$60,000 and adds \$15,000. It then deducts 65% × \$15,000 = \$9,750 as a dividends-received deduction.

```drawing
id: FIG-REG-00208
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

#### From the Purchase to the Sale {/* #from-the-purchase-to-the-sale */}

<Picture name="cloth-mill" />

In a year when an investee pays out more than it earns, the adjustment changes direction, and by the time the investor sells its shares, the adjustments add up to zero. Suppose that Kodiak Inc. pays \$200,000 in January 2026 for 30% of a domestic corporation that owns a cloth mill, and uses the equity method. The mill earns \$100,000 and pays \$40,000 of dividends in 2026. In 2027, it earns \$20,000 and pays \$50,000. In January 2028, Kodiak sells its shares for \$230,000.

| | 2026 | 2027 | 2028 | In all |
|---|---:|---:|---:|---:|
| On the books: 30% of the earnings, then the gain | \$30,000 | \$6,000 | \$21,000 | \$57,000 |
| On the return: 30% of the dividends, then the gain | \$12,000 | \$15,000 | \$30,000 | \$57,000 |
| Schedule M-1, net | Subtract \$18,000 | Add \$9,000 | Add \$9,000 | \$0 |

- **On the form,** each year takes two lines: the \$30,000 of equity income goes on line 7, and the \$12,000 of dividends on line 4.
- **The gain on the books** starts from the investment account: \$200,000 + \$30,000 - \$12,000 + \$6,000 - \$15,000 = \$209,000, so it is \$230,000 - \$209,000 = \$21,000.
- **The gain on the return** starts from the cost: \$230,000 - \$200,000 = \$30,000.

The dividends-received deduction is the part that never turns around. Kodiak deducts 65% × \$12,000 = \$7,800 in 2026 and 65% × \$15,000 = \$9,750 in 2027, both after Schedule M-1 ends, and the books never have an expense to match them. So one investment gives Kodiak a difference of each kind.

<MultipleChoice id="MCQ-REG-01474">

In January 2025, Panda Industries, a calendar-year C corporation, paid \$300,000 for 25% of a domestic corporation's stock and used the equity method. Over 2025 and 2026, its books recorded \$70,000 as its share of the investee's earnings, and it received \$30,000 of dividends. In January 2027, Panda sold all of the stock for \$360,000. What amount should Panda add on its 2027 Schedule M-1 for the sale?

- \$20,000
  > This is the gain on the books, \$360,000 - \$340,000, which net income already includes. The adjustment is the amount by which the gain on the return is larger.
- \$30,000
  > This adds the dividends. Panda added them on Schedule M-1 in 2025 and 2026, the years it received them, so they are not added again at the sale.
- [o] \$40,000
  > The gain is \$360,000 - \$300,000 = \$60,000 on the return and \$360,000 - \$340,000 = \$20,000 on the books, so Panda adds the \$40,000 between them.
- \$60,000
  > This adds the whole gain on the return. Net income per books already includes \$20,000 of it, so only the other \$40,000 is added.

Under the equity method, the investment account grows with Panda's share of the earnings and shrinks with the dividends: \$300,000 + \$70,000 - \$30,000 = \$340,000. So the books show a gain of \$20,000. The return ignores the earnings and has already taxed the dividends, so it measures the gain from the \$300,000 cost, \$60,000. Panda adds \$40,000. That is the same \$70,000 - \$30,000 that it subtracted, net, in 2025 and 2026, so the temporary difference has fully reversed.

```drawing
id: FIG-REG-00966
# The return never let the earnings into the stock's basis
text: Bars to compare. Books: sold for $360,000: $340,000 (cost, plus earnings, less dividends) and $20,000 (gain). Return: sold for $360,000: $300,000 (cost) and $60,000 (gain).
stack max=360000 Books: sold for $360,000
- gray 340000 $340,000 ;; Cost, plus earnings, less dividends
- green 20000 $20,000 ;; Gain
stack max=360000 Return: sold for $360,000
- gray 300000 $300,000 ;; Cost
- green 60000 $60,000 ;; Gain
```

</MultipleChoice>

### Goodwill {/* #goodwill */}

<Picture name="handover" />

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

#### Goodwill Bought With Stock {/* #goodwill-bought-with-stock */}

<Picture name="basket-maker" />

The 15 years belong to a purchase of **assets**. When a corporation buys another company's **stock** instead, what it has paid for, in the tax law's eyes, is shares, and Section 197 gives no amortization for the cost of shares. Its consolidated balance sheet still shows goodwill, because the books look through the shares to the business. So that goodwill is on the books and never on the return, and an impairment loss is a **permanent** difference, added back with nothing to reverse it. Example 7 in the IRS's [instructions for Schedule M-3](https://www.irs.gov/pub/irs-pdf/i1120sm3.pdf) reports an impairment charge the same way when the goodwill cannot be amortized for tax. (A special tax election is an exception: it treats a qualifying purchase of stock as a purchase of the target's assets.)

Suppose that Kodiak Inc. buys a basket maker on October 1, 2026, and that \$180,000 of the price is goodwill. Its books do not amortize goodwill, and they record a \$50,000 impairment loss in 2028.

| | Kodiak buys the assets | Kodiak buys the stock |
|---|---:|---:|
| Goodwill on the books | \$180,000 | \$180,000 |
| Deducted on the return in 2026, 3 months | \$3,000 | \$0 |
| Deducted on the return in each full year | \$12,000 | \$0 |
| Schedule M-1 in 2028: impairment on the books | Add \$50,000 | Add \$50,000 |
| Schedule M-1 in 2028: amortization on the return | Subtract \$12,000 | Nothing |
| Kind of difference | Temporary | Permanent |

<RealExample logos="microsoft" title="Goodwill with no deduction to come">

In December 2016, Microsoft bought all of LinkedIn's shares for \$27.0 billion, and \$16.8 billion of that was goodwill. The note in Microsoft's [annual report for fiscal 2017](https://www.sec.gov/Archives/edgar/data/789019/000156459017014900/R17.htm) says, "None of the goodwill is expected to be deductible for income tax purposes." The note does not say why, but it is what you would expect when a company buys shares.

</RealExample>

<MultipleChoice id="MCQ-REG-01475">

In January 2026, Polar Co., a C corporation, bought all of a competitor's stock for cash and made no election to treat the purchase as one of assets. The two file a consolidated return. Their consolidated balance sheet shows \$900,000 of goodwill, which the books do not amortize, and in 2028 they record a \$130,000 impairment loss on it. What adjustment should be made on the 2028 Schedule M-1 for the goodwill, and what kind of difference is it, respectively?

- Subtract \$60,000; temporary
  > This takes 15-year amortization on the return and leaves the impairment loss deducted. Amortization belongs to a purchase of assets, and the return never deducts an impairment loss.
- Add \$70,000; temporary
  > This is right for a purchase of assets: \$130,000 less \$60,000 of tax amortization. Polar bought stock, and the cost of shares is not amortized.
- Add \$130,000; temporary
  > The amount is right, but nothing will reverse it. The return has no deduction to come for this goodwill, so the difference is permanent.
- [o] Add \$130,000; permanent
  > For tax, Polar bought shares, whose cost is not amortized. The return never deducts this goodwill, so the whole impairment loss is added back and never reverses.

The 15-year amortization of goodwill belongs to a purchase of a business's assets. Polar bought stock and made no election to be treated otherwise, so in the tax law's eyes it paid for shares, and there is no goodwill on the return to amortize. The consolidated books still show goodwill, because they look through the shares to the business. When they write it down by \$130,000, the return has no matching deduction in that year or any other. The loss is added back in full, a permanent difference.

```drawing
id: FIG-REG-00967
# What was bought decides the kind of difference
text: Goodwill on the books: Bought with assets: 15 years on the return: temporary; Bought with stock: Not on the return: permanent.
tree
- Goodwill on the books
  - Bought with assets ;; 15 years on the return: // temporary
  - Bought with stock ;; Not on the return: // __permanent__
```

</MultipleChoice>

### Four Accounts on One Schedule M-1 {/* #four-accounts-on-one-schedule-m-1 */}

Take Kodiak Inc.'s accounts from the sections above, with the basket maker's assets bought rather than its stock. In 2027, they put five amounts on Schedule M-1, on four lines:

| Account | Amount | Line on Schedule M-1 |
|---|---:|---|
| Dividends from the cloth mill | \$15,000 | 4, income on the return only |
| Expense for both kinds of options, \$20,000 + \$8,000 | 28,000 | 5, expenses on the books only |
| Unrealized loss on the public company's shares | 40,000 | 5, expenses on the books only |
| Equity in the cloth mill's earnings | (6,000) | 7, income on the books only |
| Amortization of the basket maker's goodwill | (12,000) | 8, deductions on the return only |
| **Added to book income, net** | **\$65,000** | |

Whether each one turns around takes a second look:

| Account | Turns around | Never does |
|---|---|---|
| Shares at fair value | All of it, by the sale | |
| Equity method | Earnings against dividends | The dividends-received deduction |
| Goodwill | Bought with assets | Bought with stock |
| Nonqualified options | Up to the spread at exercise | The rest of the book expense, or of the spread |
| Incentive stock options | Only what an early sale lets the corporation deduct | The rest of the book expense |

<MultipleChoice id="MCQ-REG-01476">

A preparer is sorting the book-tax differences of Bear Co., a C corporation, into those that turn around later and those that never do. Which of the following differences will reverse in full?

- Impairment loss on goodwill that came with the purchase of another company's stock
  > The cost of shares is not amortized for tax, so the return never deducts this goodwill. The loss is a permanent difference.
- Dividends-received deduction on dividends from a domestic corporation that is 30% owned
  > The return deducts part of the dividends, and the books never record an expense to match it, so this difference is permanent. The one that reverses is between the investee's earnings and its dividends.
- Expense for nonqualified options that were exercised when the spread was less than the expense
  > Only part of this turns around. The deduction for the spread reverses the add-backs up to its own amount, and the rest of the expense is never deducted.
- [o] Unrealized loss on a public company's shares, which Bear will sell in a later year
  > The books count the change in value before the sale, and the return counts it at the sale. Over the whole period, both report the same gain or loss from cost.

A difference reverses in full only when the books and the return count the same total in different years. That is true of shares carried at fair value: by the sale, both sides have counted the sale price less the cost, so the adjustments add up to zero. The dividends-received deduction and the impairment of goodwill bought with stock appear on one side only, so they are permanent. Nonqualified options fall in between, because the books fix their expense at the grant and the return deducts the spread at exercise.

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

<RealExample logos="amazon" title="Two different incomes for the same year">

<Picture name="packages" />

A large company's annual report shows that its two incomes are different numbers, though not what its taxable income was. For 2025, Amazon reported \$89.5 billion of U.S. income before income taxes and \$1.2 billion of current federal income tax expense. Another \$11.1 billion of federal tax was deferred. Its [2025 annual report](https://s2.q4cdn.com/299287126/files/doc_financials/2026/ar/Amazon-2025-Annual-Report.pdf) says that accelerated depreciation reduces its U.S. taxable income, and that tax credits then reduce the tax itself. (These amounts are from its financial statements, since its tax return is private. A company of that size files Schedule M-3.)

</RealExample>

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
id: FIG-REG-00209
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

```drawing
id: FIG-REG-00968
# Three amounts go back in, and two come out
text: A running total: Net income, $300,000; federal tax, plus $90,000; half of meals, plus $8,000; capital loss, plus $10,000; exempt interest, minus $12,000; extra depreciation, minus $30,000; taxable income, $366,000.
bridge h=400 min=250000 $
- (start) Net // income | 300000
- Federal // tax | +90000
- Half of // meals | +8000
- Capital // loss | +10000
- Exempt // interest | -12000
- Extra // depreciation | -30000
- (total) Taxable // income | 366000
small The columns start at $250,000.
[phone]
table | Amount
- Net income | $300,000
- Federal tax | 90,000
- Half of meals | 8,000
- Capital loss | 10,000
- Exempt interest | (12,000)
- Extra depreciation | (30,000)
- (total) Taxable income | $366,000
```

</MultipleChoice>

### Reviewing a Draft Schedule M-1 {/* #reviewing-a-draft-schedule-m-1 */}

<Picture name="kayak-shop" />

Sometimes the schedule is already filled in, and the job is to find out what is wrong with it. Ask three questions of every line: is the item on the right line, is it the right amount, and is anything missing?

**Test the answer first.** Divide the current federal income tax on the books by 21%, and add back any dividends-received deduction and NOL deduction, because Schedule M-1 stops before both. (If the corporation has tax credits, add them to the tax before you divide.) Cub Kayaks Inc. has \$105,000 of current tax for 2026, no credits, and a \$16,000 deduction for dividends, so line 10 should be about \$105,000 ÷ 21% + \$16,000 = **\$516,000**. Its draft says \$665,100.

Then take the lines one at a time. Net income per books, \$431,600, is right:

| Line | Draft | Corrected | What was wrong |
|---|---:|---:|---|
| 2. Federal income tax | \$105,000 | \$113,400 | The \$8,400 of deferred tax was left out |
| 3. Capital loss | 25,000 | 15,000 | A \$10,000 capital gain was not netted against the loss |
| 4. Taxed, not on the books | 0 | 21,000 | Rent received in December for next year is taxed now |
| 5. On the books, not deducted | 127,500 | 33,000 | See the list below |
| 7. On the books, not taxed | (24,000) | (8,000) | The \$16,000 deduction for dividends comes after line 28 of Form 1120 |
| 8. Deducted, not on the books | 0 | (90,000) | Tax depreciation above book depreciation was added on line 5 |
| **10. Income on line 28** | **\$665,100** | **\$516,000** | |

Line 5 had most of the trouble:

- **Out:** the \$90,000 of depreciation, which belongs on line 8, and \$22,000 of state income tax, which the books and the return both deduct.
- **Changed:** the draft added back half of meals and game tickets together, \$9,500. Half of the \$12,000 of meals is not deductible, and neither is any of the \$7,000 of tickets, so the add-back is \$13,000.
- **Kept:** a \$2,000 government fine and \$4,000 of premiums on life insurance that pays Cub.
- **In:** \$9,000 of bad debt expense and \$5,000 of warranty expense that are still only estimates. The balance sheet shows them, as an allowance and a liability that grew.

An amount on the wrong side counts **twice**. The draft added \$90,000 that it should have subtracted, so that one mistake moved the answer by \$180,000, more than the whole \$149,100 that the draft was off by. When a schedule is far from the test, look for that first.

```drawing
id: FIG-REG-01411
# One amount on the wrong side moved it the most
text: From the draft to the corrected Schedule M-1. Draft, $665,100; depreciation, minus $180,000, which is $90,000 counted twice; all the other changes, plus $30,900; corrected, $516,000.
bridge h=400 $
- (start) The draft | 665100
- Depreciation | -180000
- All the rest | +30900
- (total) Corrected | 516000
[phone]
table | Amount
- The draft | $665,100
- Depreciation | (180,000)
- All the rest | 30,900
- (total) Corrected | $516,000
```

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

The schedule has three parts:

- **Part I** starts from the net income on the financial statements and takes out any company that is in the statements but not on this return, such as a foreign subsidiary. What is left is the net income per books of the corporations on the return.
- **Part II** lists the items of income, and it ends with the total of the whole schedule.
- **Part III** lists the expenses. Its totals go back to Part II.

> **Example:** Kodiak Inc. records \$60,000 of depreciation expense on its income statement, and its tax depreciation is \$85,000. On the depreciation line of Schedule M-3, it reports \$60,000 in column (a), \$25,000 in column (b) as a temporary difference, \$0 in column (c), and \$85,000 in column (d).

<Picture name="schedule-m3-three-columns" />

Expenses are entered in Part III as positive amounts, so a difference that makes the tax deduction **smaller** than the book expense is a negative amount in column (b) or (c). A nondeductible fine, for example, appears in column (a) and again, as a negative amount, in column (c), leaving \$0 in column (d). One line can even use both adjustment columns at once: if Kodiak Inc. records \$90,000 of book stock-option expense (\$50,000 nonqualified options not yet exercised and \$40,000 incentive stock options), Part III reports \$90,000 in column (a), (\$50,000) in column (b) as temporary, (\$40,000) in column (c) as permanent, and \$0 in column (d).

```drawing
id: FIG-REG-00210
# One Part III line can split across both columns
text: Kodiak Inc.'s $90,000 book stock-option expense splits into $50,000 temporary in column (b) for unexercised nonqualified options and $40,000 permanent in column (c) for incentive stock options, leaving $0 in column (d).
slide: reg/11.11/both
stack max=90000 Book stock-option expense: $90,000 in column (a)
- green 50000 $50,000 ;; Temporary in column (b)
- dark 40000 $40,000 ;; Permanent in column (c)
```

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

### From Part III to Taxable Income {/* #from-part-iii-to-taxable-income */}

One year of a whole company shows how the parts fit together. Kodiak Inc. builds wind turbines. It has \$14 million of total assets on December 31, 2026, and net income per books of \$671,000. These are all of its expenses that have a difference, as they stand in Part III:

| Part III | (a) Books | (b) Temporary | (c) Permanent | (d) Return |
|---|---:|---:|---:|---:|
| Government fine | \$20,000 | \$0 | (\$20,000) | \$0 |
| Depreciation | 60,000 | 25,000 | 0 | 85,000 |
| Bad debts | 55,000 | (15,000) | 0 | 40,000 |
| Meals with customers | 40,000 | 0 | (20,000) | 20,000 |
| Stock options | 90,000 | (50,000) | (40,000) | 0 |
| Federal income tax | 189,000 | 0 | (189,000) | 0 |
| **Total** | **\$454,000** | **(\$40,000)** | **(\$269,000)** | **\$145,000** |

Expenses are positive in Part III, but Part II is about income, and an expense makes income smaller. So **every sign flips** on the way to Part II:

| Part II | (a) Books | (b) Temporary | (c) Permanent | (d) Return |
|---|---:|---:|---:|---:|
| City bond interest | \$40,000 | \$0 | (\$40,000) | \$0 |
| Rent received in December for next year | 0 | 60,000 | 0 | 60,000 |
| The expenses, from Part III | (454,000) | 40,000 | 269,000 | (145,000) |
| Everything with no difference | 1,085,000 | 0 | 0 | 1,085,000 |
| **Total** | **\$671,000** | **\$100,000** | **\$229,000** | **\$1,000,000** |

Check both ends. The total of column (a) has to match the net income in Part I, and the total of column (d) has to match line 28 of Form 1120, which is taxable income before the NOL deduction and the dividends-received deduction. Columns (b) and (c) check the tax as well. The current tax is \$1,000,000 × 21% = \$210,000. The net temporary difference of \$100,000 is income that the return counts first, so it gives a deferred tax benefit of \$21,000. Together they are the \$189,000 of federal income tax on Kodiak's books.

### Schedule M-2: Reconciling Retained Earnings {/* #schedule-m-2 */}

While **Schedule M-1** and **Schedule M-3** bridge book income to **taxable income**, **Schedule M-2 (Analysis of Unappropriated Retained Earnings per Books)** bridges the corporation's **book retained earnings** from the start of the year to the end of the year:

$$\text{Ending Retained Earnings} = \text{Beginning Retained Earnings} + \text{Net Income per Books} + \text{Other Increases} - \text{Distributions} - \text{Other Decreases}$$

- **Net income (loss) per books** is the same financial-statement figure that starts Schedule M-1, **not** taxable income.
- **Other increases** include items credited directly to unappropriated retained earnings, such as prior-period adjustments or released appropriations.
- **Distributions** subtract cash dividends, stock dividends, and property distributions declared out of retained earnings.
- **Other decreases** capture appropriations of retained earnings or other direct charges to unappropriated retained earnings.

> **Example:** Bear Co. begins 2026 with \$600,000 of unappropriated retained earnings, reports \$180,000 of net income per books (its taxable income is \$210,000), pays \$50,000 in cash dividends, and appropriates \$30,000 for plant expansion. On Schedule M-2, ending unappropriated retained earnings is \$600,000 + \$180,000 - \$50,000 - \$30,000 = **\$700,000**. Taxable income plays no part in Schedule M-2.

---

## Reviewing a Trial Balance for Book-Tax Differences {/* #reviewing-a-trial-balance-for-book-tax-differences */}

When you review an adjusted trial balance, certain accounts should prompt you to look for a difference:

| Trial Balance Account | What to Check | Type |
|---|---|---|
| Depreciation expense and accumulated depreciation | Book depreciation versus MACRS, bonus, and Section 179 | Temporary |
| Bad debt expense and allowance for doubtful accounts | Book expense versus actual write-offs | Temporary |
| Warranty expense and warranty liability | Accruals versus payments | Temporary |
| Deferred revenue | Whether advance payments were taxable when received | Temporary |
| Interest expense | Whether the Section 163(j) limit applies (temporary) or the debt carries tax-exempt bonds (permanent) | Temporary or permanent |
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
id: FIG-REG-00211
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

```drawing
id: FIG-REG-00969
# The account shows the expense that the books deducted
text: A T account of Warranty liability: credit side, Start, $30,000; credit side, Expense, $40,000; debit side, Claims paid, $25,000; credit side, End, $45,000. A table. On the books: $40,000. On the return: 25,000. Added back: $15,000.
[left 60]
tacct Warranty liability
- right Start | 30,000
- right Expense | 40,000
- left Claims paid | 25,000
- right (total) End | 45,000
[right]
table Deducted | Amount
- On the books | $40,000
- On the return | 25,000
- (total) Added back | $15,000
```

</MultipleChoice>

### Reading a Trial Balance From Top to Bottom {/* #reading-a-trial-balance-from-top-to-bottom */}

Nobody hands the preparer a list of differences. Finding them means reading the trial balance from the top, stopping at each account that may hold one, and opening the papers behind it. Here is a whole trial balance to practice on.

Sun Bear Inc., an accrual-method, calendar-year C corporation, builds saunas. This is its trial balance for 2026:

| Account | Debit | Credit |
|---|---:|---:|
| Cash | \$120,000 | |
| Accounts receivable | 160,000 | |
| Allowance for bad debts | | \$14,000 |
| Inventory | 130,000 | |
| Equipment, net of depreciation | 240,000 | |
| City bonds | 200,000 | |
| Warranty liability | | 28,000 |
| Deferred revenue | | 30,000 |
| Loans | | 480,000 |
| Stock, and retained earnings on January 1 | | 151,000 |
| Sales and service | | 1,500,000 |
| Interest income | | 9,000 |
| Cost of sales | 800,000 | |
| Wages and rent | 368,000 | |
| Bad debts | 12,000 | |
| Warranty | 23,000 | |
| Depreciation | 40,000 | |
| Meals and entertainment | 18,000 | |
| Penalties | 9,000 | |
| Insurance | 14,000 | |
| Interest | 24,000 | |
| Loss on sale of shares | 12,000 | |
| Federal income tax | 42,000 | |
| **Total** | **\$2,212,000** | **\$2,212,000** |

Its income before federal income tax is \$1,509,000 - \$1,320,000 = \$189,000, and its net income is \$189,000 - \$42,000 = \$147,000. Some accounts need no more than a glance: for Sun Bear, the books and the return count the cost of sales, wages, and rent in the same way.

#### Balances That Moved {/* #balances-that-moved */}

The balance sheet often has the clue. An allowance or a liability that rests on an estimate holds what the books have deducted and the return has not, so the **change** in it is this year's difference. When it grows, add the growth back. When it shrinks, subtract.

| Balance sheet account | January 1 | December 31 | Schedule M-1 |
|---|---:|---:|---|
| Allowance for bad debts | \$9,000 | \$14,000 | Add \$5,000 |
| Warranty liability | \$20,000 | \$28,000 | Add \$8,000 |

<Picture name="sauna-heater" />

The expense accounts lead to the same answers. Sun Bear's bad debt expense was \$12,000, and it wrote off \$7,000. Its warranty expense was \$23,000, and it paid \$15,000 for repairs.

An allowance for slow-moving inventory deserves the same look. In 1964, Thor Power Tool wrote its excess spare parts down by \$926,952, kept them on the shelf, and went on selling them at the old prices. Its books were right to do so, but in 1979 the [Supreme Court](https://static.case.law/us/439/html/0522-01.html) refused the deduction. For other goods, which Thor had scrapped or sold at reduced prices, the IRS had allowed the write-down. The books take an estimate. The return waits for something to happen.

**Depreciation** has a schedule for each side. Sun Bear's books show \$40,000, and its tax depreciation report shows \$95,000, so it subtracts \$55,000.

<MultipleChoice id="MCQ-REG-01477">

While reviewing Cub Corp.'s 2026 trial balance, a preparer finds that the allowance for slow-moving inventory rose from \$15,000 to \$40,000. During the year, Cub scrapped goods that had cost \$10,000 and charged them to the allowance. It still offers the rest of the slow-moving goods at their regular prices. What amount should the preparer add back on the 2026 Schedule M-1 for the allowance?

- \$0
  > This accepts the books' estimate as a deduction. The goods still on the shelf have not been scrapped or marked down, so the return does not deduct the fall in their value yet.
- [o] \$25,000
  > Book expense is \$40,000 - \$15,000 + \$10,000 = \$35,000, and the return deducts only the \$10,000 of goods that were scrapped. The rest equals the growth in the allowance.
- \$35,000
  > This adds back all of the book expense. The goods that Cub scrapped are gone, so the return deducts their \$10,000 cost.
- \$40,000
  > This adds back the whole balance at year end. The \$15,000 that was there on January 1 came from earlier years, when it was added back.

An allowance that rests on an estimate holds what the books have deducted and the return has not, so the change in it is the year's difference: \$40,000 - \$15,000 = \$25,000. The expense leads to the same answer. The books charged \$35,000 to income, and the return deducts the \$10,000 cost of the scrapped goods, because something has happened to them. For goods still offered at regular prices, the return waits. The difference is temporary and reverses as those goods are sold, scrapped, or marked down.

</MultipleChoice>

#### Money That Came Early {/* #money-that-came-early */}

For deferred revenue, the balance alone does not give the answer. Ask **when the money came in**. Sun Bear sells service plans that last two years, and it uses the deferral method, so the return can wait one year at most.

| Service plans | Sold July 1, 2025, for \$24,000 | Sold July 1, 2026, for \$32,000 |
|---|---:|---:|
| Left in deferred revenue on December 31, 2026 | \$6,000 | \$24,000 |
| Counted on the books in 2026 | \$12,000 | \$8,000 |
| Counted on the return in 2026 | \$18,000 | \$8,000 |
| Schedule M-1 for 2026 | Add \$6,000 | Nothing |

For the older plans, the return counted \$6,000 in 2025, as the books did, and all of the other \$18,000 in 2026. The newer plans have not waited a year yet, so they make no difference until 2027.

```drawing
id: FIG-REG-00212
# The plans from 2025: in 2026, the year is up
text: The $24,000 of service plans sold in July 2025, by the year that each side counts them. On the books: $6,000 in 2025, $12,000 in 2026, and $6,000 in 2027. On the return: $6,000 in 2025, and all of the other $18,000 in 2026.
slide: reg/11.4/early/2
stack max=24000 On the books
- gray 6000 $6,000 ;; 2025
- green 12000 $12,000 ;; 2026
- gray 6000 $6,000 ;; 2027
stack max=24000 On the return
- gray 6000 $6,000 ;; 2025
- green 18000 $18,000 ;; 2026
```

<RealExample logos="aaa" title="Dues that were taxed when members paid">

<Picture name="customer-cards" />

The rule against waiting goes back to cases like the one that the American Automobile Association lost. Its members paid a year's dues in advance, and for 1952 and 1953, AAA counted in each year only the months that fell in it, on its books and on its return. The IRS counted the dues when they were received. In 1961, the [Supreme Court](https://static.case.law/us/367/html/0687-01.html) agreed with the IRS, 5 to 4, partly because AAA's services were "rendered solely upon a member's demand", so an even share for each month did not follow the services. The law is kinder now. Tax law allows the one-year deferral, and a membership organization can elect to spread prepaid dues over the time it owes the services.

</RealExample>

<MultipleChoice id="MCQ-REG-01478">

Salmon Entertainment, an accrual-method, calendar-year C corporation, sells three-year service plans and uses the deferral method for advance payments. It sold plans for \$36,000 on October 1, 2025, and for \$72,000 on October 1, 2026. Its audited financial statements recognize the revenue evenly over the 36 months. What amount should Salmon add on its 2026 Schedule M-1 for the plans?

- [o] \$21,000
  > For the 2025 plans, the return counts all that was left, \$33,000, and the books count \$12,000. For the 2026 plans, both count \$6,000.
- \$33,000
  > This is everything that the return counts in 2026 for the older plans. The books already count \$12,000 of it, so only the difference is added.
- \$66,000
  > This adds the unearned part of the new plans, as if they were taxed in full when sold. Under the deferral method, that part waits until 2027. It is the older plans that make a difference in 2026.
- \$87,000
  > This adds the whole balance of deferred revenue at year end, \$21,000 + \$66,000. The \$66,000 is from plans sold in 2026, which the return can defer for one year.

Under the deferral method, the return follows the financial statements in the year the money comes in and counts all the rest in the next year. The 2025 plans earn \$1,000 a month. The return counted \$3,000 in 2025, so it counts \$36,000 - \$3,000 = \$33,000 in 2026, while the books count 12 months, \$12,000. Salmon adds \$21,000. The 2026 plans earn \$2,000 a month, and the books and the return both count \$6,000 for October through December, so they make no difference until 2027.

</MultipleChoice>

#### One Account, Several Kinds of Cost {/* #one-account-several-kinds-of-cost */}

An expense account can hold costs that the return treats in different ways. Its name does not settle anything, so open the invoices:

| Account | What the invoices show | Amount | Deducted | Added back |
|---|---|---:|---:|---:|
| Meals and entertainment | Dinners with customers | \$8,000 | \$4,000 | \$4,000 |
| | Hockey tickets for customers | 5,000 | 0 | 5,000 |
| | Holiday party for all employees | 5,000 | 5,000 | 0 |
| Penalties | City fine for building without a permit | 2,000 | 0 | 2,000 |
| | Paid to a customer for a late delivery, under the contract | 7,000 | 7,000 | 0 |
| Insurance | Fire insurance on the workshop | 11,000 | 11,000 | 0 |
| | Life insurance on the president, payable to Sun Bear | 3,000 | 0 | 3,000 |

- **Meals and entertainment.** A party that is primarily for employees, other than highly compensated ones, is deductible in full. The rule that ends the deduction for employer-provided meals from 2026 is about meals from an on-site eating facility or for the employer's convenience, not about a party like this. Food at an entertainment event counts as entertainment, unless it is bought separately or has a price of its own on the bill. Then it is a meal, and half can be deducted. Only by chance is the \$9,000 added back half of Sun Bear's account, so never halve the total.
- **Penalties.** Tax law disallows what is paid to a government, or at its direction, over a violation of a law. A payment to a customer for breaking a contract is not that, so it is an ordinary business expense. Even in a case with a government, a corporation can deduct what it shows to be restitution, or the cost of coming into compliance with the law, if the settlement or court order identifies it that way.
- **Insurance.** Fire insurance is an ordinary business expense, even though it pays Sun Bear after a fire. For **life** insurance, ask who gets the money. If it is the corporation, the premiums are not deductible.

```drawing
id: FIG-REG-00213
# Three kinds of cost in one account
text: Sun Bear's meals and entertainment account holds three kinds of cost. Dinners with customers, $8,000: half is deducted, $4,000. Hockey tickets, $5,000: nothing is deducted. A holiday party for all employees, $5,000: all of it is deducted.
slide: reg/11.4/meals
buckets h=200
- ![customer-lunch] Dinners with customers
  - Paid: $8,000
  - Deducted: __half__, $4,000
- ![hockey-tickets] Hockey tickets
  - Paid: $5,000
  - Deducted: __=yellow nothing__
- ![party] Holiday party for all
  - Paid: $5,000
  - Deducted: __all of it__
```

<RealExample logos="churchill-downs" title="The gala before the Kentucky Derby">

<Picture name="horse-gala" />

Churchill Downs, which runs the Kentucky Derby, holds parties around the race for invited guests. For 1994 and 1995, it deducted the full cost of its "Sport of Kings" gala and other events, which it saw as part of the entertainment that it sells. The IRS looked at what the money had bought and found entertainment, which was half deductible under the law then. In 2002, a federal [appeals court](https://static.case.law/f3d/307/html/0423-01.html) agreed. The public could not buy a ticket to these parties, and as the IRS put it, the company was "in the horse racing business, not the business of throwing parties." The law is stricter now. Since 2018, entertainment has generally not been deductible at all.

</RealExample>

<MultipleChoice id="MCQ-REG-01479">

Honey Security, a calendar-year C corporation, has \$20,000 in its 2026 meals and entertainment account. The invoices show the following:

| Item | Amount |
|---|---:|
| Lunches with customers | \$6,000 |
| Concert tickets for customers | 5,000 |
| Food at the concert, billed separately from the tickets | 1,000 |
| Summer picnic for all 90 employees | 8,000 |

What amount should Honey Security add back on its 2026 Schedule M-1 for the account?

- [o] \$8,500
  > Half of the lunches (\$3,000), all of the tickets (\$5,000), and half of the food billed separately (\$500). The picnic for employees is deductible in full.
- \$9,000
  > This treats the food at the concert as entertainment. Because it was billed separately from the tickets, it is a meal, and half of it can be deducted.
- \$10,000
  > This halves the total of the account. Each kind of cost has its own rule: nothing for entertainment, half for meals with customers, and all of a picnic for the employees.
- \$12,500
  > This adds back half of the picnic too. A party that is primarily for employees, other than highly compensated ones, is deductible in full.

Sort the account by what each invoice bought. Lunches with customers are business meals, so half, \$3,000, is added back. The concert tickets are entertainment, which is not deductible at all, so \$5,000 is added back. Food at an entertainment event counts as a meal when it is bought separately or has its own price on the bill, so half of the \$1,000 is added back. The picnic for all employees is deductible in full. The total is \$3,000 + \$5,000 + \$500 = \$8,500, all of it permanent.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-01480">

The penalties account on Panda Industries' 2026 trial balance holds three payments:

| Payment | Amount |
|---|---:|
| To a customer for a late delivery, as their contract requires | \$12,000 |
| To a state, to settle a case over a chemical spill | 20,000 |
| To a city, as a fine for blocking a street | 3,000 |

The settlement agreement identifies \$14,000 of the \$20,000 as restitution for the damage, and Panda can show that it was. The other \$6,000 is a penalty. What amount should Panda, a C corporation, add back on its 2026 Schedule M-1 for the account?

- \$3,000
  > This deducts the whole settlement. Only the part that the agreement identifies as restitution, \$14,000, can be deducted. The \$6,000 penalty is paid to a government over a violation of a law.
- [o] \$9,000
  > Panda adds back the \$6,000 penalty to the state and the \$3,000 fine to the city. The contract payment and the restitution are deductible.
- \$21,000
  > This adds back the \$12,000 paid to the customer as well. A payment for breaking a contract is not a penalty for violating a law, so it is an ordinary business expense.
- \$23,000
  > This adds back all \$20,000 paid to the state. The \$14,000 that the agreement identifies as restitution, and that Panda can show to be so, is deductible.

What decides is who was paid and why, not the account's name. Amounts paid to a government, or at its direction, over a violation of a law are not deductible, so the \$6,000 penalty and the \$3,000 fine are added back. There is an exception for restitution and for the cost of coming into compliance, when the settlement or court order identifies the amount that way and the taxpayer can show it. The payment to the customer settles a contract, not a violation of a law. The addback is \$6,000 + \$3,000 = \$9,000, a permanent difference.

```drawing
id: FIG-REG-00970
# The fine line is who was paid, and for what
text: Questions in order. Was it paid to a government over a violation of a law? If no: The customer's $12,000: deducted. Is it identified as restitution, and can Panda show it? If yes: $14,000 of the settlement: deducted. At the end: $6,000 + $3,000 = $9,000 added back.
fork
- Was it paid to a government // over a violation of a law? | No > The customer's $12,000: deducted
- Is it identified as restitution, // and can Panda show it? | Yes > $14,000 of the settlement: deducted
- (end) $6,000 + $3,000 = $9,000 added back
```

</MultipleChoice>

#### Interest on Both Sides {/* #interest-on-both-sides */}

City bonds on the balance sheet should send you to two accounts, interest income and interest expense:

- **Interest income, \$9,000:** \$2,000 from the bank, which is taxed, and \$7,000 from the city bonds, which is not. Subtract \$7,000.
- **Interest expense, \$24,000:** \$20,000 on the loan for the workshop, which is deducted, and \$4,000 on a loan that Sun Bear took out to buy the bonds, which is not deductible. Add back \$4,000.

Two accounts are left. Sun Bear lost \$12,000 on shares and had no capital gains, so none of the loss is deducted this year. It is carried to years that have gains. And it adds back the \$42,000 of federal income tax.

<MultipleChoice id="MCQ-REG-01481">

Grizzly Inc., a C corporation, reports \$19,000 of interest income on its 2026 trial balance: \$13,000 from city bonds and \$6,000 from a bank. Its interest expense is \$34,000: \$5,000 on the loan that paid for the bonds and \$29,000 on a mortgage on its plant. The limit on business interest does not reduce its deduction. What net amount should Grizzly subtract on its 2026 Schedule M-1 for the two accounts?

- [o] \$8,000
  > Grizzly subtracts the \$13,000 of tax-exempt interest and adds back the \$5,000 of interest on the loan that paid for the bonds.
- \$13,000
  > This stops at the income. Interest on a loan used to buy tax-exempt bonds is not deductible, so \$5,000 of the interest expense is added back.
- \$14,000
  > This treats all \$19,000 of the interest income as tax-exempt. The \$6,000 from the bank is taxable, so it stays in income.
- \$18,000
  > This subtracts the interest on the bond loan instead of adding it back. The books deducted it and the return cannot, so it raises taxable income.

City bonds touch two accounts. The \$13,000 of interest that they pay is in book income but is not taxed, so it is subtracted. The \$5,000 of interest on the loan that paid for them is an expense on the books but is not deductible, so it is added back: \$13,000 - \$5,000 = \$8,000. The bank interest is taxed and the mortgage interest is deducted, as on the books, so neither needs an adjustment. Both differences are permanent.

</MultipleChoice>

#### The List, and Two Checks {/* #the-list-and-two-checks */}

In the order of Schedule M-1, Sun Bear's differences are:

| Line | Difference | Amount | Kind |
|---|---|---:|---|
| 1 | Net income on the books | \$147,000 | |
| 2 | Federal income tax | 42,000 | Permanent |
| 3 | Net capital loss | 12,000 | Temporary |
| 4 | Service plans sold in 2025 | 6,000 | Temporary |
| 5 | Bad debts | 5,000 | Temporary |
| 5 | Warranty | 8,000 | Temporary |
| 5 | Dinners and hockey tickets | 9,000 | Permanent |
| 5 | City fine | 2,000 | Permanent |
| 5 | Life insurance on the president | 3,000 | Permanent |
| 5 | Interest on the loan for the bonds | 4,000 | Permanent |
| 6 | Lines 1 to 5, added up | 238,000 | |
| 7 | Interest from the city bonds | (7,000) | Permanent |
| 8 | Depreciation | (55,000) | Temporary |
| 10 | **Taxable income** | **\$176,000** | |

<Picture name="marked-return" />

Two checks catch many of the mistakes in a list like this:

1. **Add it up a second way.** Start from income before tax, and add each kind of difference by itself. The permanent ones, without the tax, come to \$9,000 + \$2,000 + \$3,000 + \$4,000 - \$7,000 = \$11,000. The temporary ones come to \$12,000 + \$6,000 + \$5,000 + \$8,000 - \$55,000 = -\$24,000. Then \$189,000 + \$11,000 - \$24,000 = \$176,000, the same as line 10. This finds a slip in the adding, but not a difference that is missing from the list.
2. **Test the tax on the books.** Temporary differences move tax from one year to another, but they do not change the total of current and deferred tax expense. So when the 21% rate has not changed and there are no credits, special deductions, valuation allowance, or other tax adjustments, that expense is 21% of the income before tax plus the permanent differences: 21% × (\$189,000 + \$11,000) = \$42,000, which is Sun Bear's. If the two did not match, a permanent difference might be missing from the list. A missing temporary difference would not show here.

```drawing
id: FIG-REG-00214
# The first check: add it up a second way
text: Four columns. Income before tax is $189,000. The permanent differences, without the federal income tax, add $11,000. The temporary differences take away $24,000. Taxable income is $176,000.
slide: reg/11.4/list/3
bridge h=400 $
- (start) Before tax | 189000
- Permanent | +11000
- Temporary | -24000
- (total) Taxable income | 176000
[phone]
bridge h=400 $
- (start) Books | 189000
- Perm. | +11000
- Temp. | -24000
- (total) Return | 176000
```

<MultipleChoice id="MCQ-REG-01482">

A preparer's list for Kodiak Inc., a C corporation, starts with income before federal income tax of \$400,000. It has permanent differences that add a net \$10,000 and temporary differences that subtract a net \$60,000. Kodiak's books, which are correct, show total federal income tax expense, current and deferred, of \$88,200. The tax rate has always been 21%, and Kodiak has no credits, special deductions, or valuation allowance. Which of the following is most likely missing from the list?

- \$10,000 of accrued warranty costs, not yet paid
  > A missing temporary difference would not show in this test. It moves tax between current and deferred expense and leaves the total as it was.
- \$10,000 of interest earned on city bonds
  > This is permanent, but in the wrong direction. Tax-exempt interest lowers tax expense, and the books show more expense than the list explains.
- \$10,000 of tax depreciation above book depreciation
  > This is a temporary difference, so it does not change the total of current and deferred tax expense. The test cannot find it.
- [o] \$10,000 of fines paid to a city
  > The expense implies \$20,000 of permanent differences, and the list has \$10,000. A fine is never deductible, so leaving it out explains the gap.

With a steady rate and no other tax adjustments, total federal income tax expense is 21% of income before tax plus the permanent differences. The list gives 21% × (\$400,000 + \$10,000) = \$86,100, but the books show \$88,200. The extra \$2,100 is 21% of \$10,000, so the list is short by \$10,000 of permanent differences that are added back. A fine paid to a city fits. Temporary differences do not enter the test, because the deferred tax on them offsets their effect on current tax.

```drawing
id: FIG-REG-00971
# The tax expense shows that something is missing
text: A running total: Before tax, $400,000; on the list, plus $10,000; missing, plus $10,000; taxed at 21% on the books, $420,000. $88,200 ÷ 21% = $420,000.
bridge h=360 min=380000 $
- (start) Before tax | 400000
- On the list | +10000
- Missing | +10000
- (total) Taxed at 21% // on the books | 420000
small $88,200 ÷ 21% = $420,000. The columns start at $380,000.
[phone]
table | Amount
- Before tax | $400,000
- On the list | 10,000
- Missing | 10,000
- (total) Taxed at 21% on the books | $420,000
small $88,200 ÷ 21% = $420,000. 
```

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
| **Schedule M-2** | Reconciles unappropriated book retained earnings from beginning to end of year |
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
