---
uid: far-accounting-for-income-taxes
description: "Deferred taxes: temporary and permanent differences, DTAs and DTLs, valuation allowances, rate changes, and NOLs. Free FAR chapter with practice questions."
---

# Accounting for Income Taxes

<Picture name="tax-return" />

A company keeps two sets of rules in mind when it reports income: generally accepted accounting principles (GAAP) for its financial statements and the Internal Revenue Code (IRC) for its tax return. The two often recognize the same revenue or expense in different years, and sometimes one recognizes an item the other never does. U.S. GAAP income tax accounting rules (**ASC 740**) reconcile them. The result is income tax expense that has two parts: the tax actually owed for the year, and the future tax effects of differences that will reverse later. FAR tests this topic through calculation: current and deferred tax, the journal entry for the provision, valuation allowances, and uncertain tax positions. The chapter closes with the current income tax disclosures.

## Why Book Income and Taxable Income Differ {/* #why-book-income-and-taxable-income-differ */}

**Pretax financial income** (book income) is computed under GAAP. **Taxable income** is computed under the IRC. The bridge between them is:

$$
\text{Taxable Income} = \text{Pretax Financial Income} \pm \text{Permanent Differences} \pm \text{Temporary Differences}
$$

The two kinds of differences are treated very differently, so the first job in any tax question is to sort them.

---

## Permanent vs. Temporary Differences {/* #permanent-vs-temporary-differences */}

### Permanent Differences {/* #permanent-differences */}

**Permanent differences** never reverse. They affect book income or taxable income, but not both, so they never create deferred taxes. They do change the effective tax rate.

| Example | Effect |
|---|---|
| Municipal bond interest | Included in book income; never taxable |
| Dividends-received deduction (DRD) | Book income; 50%, 65%, or 100% excluded from taxable income based on ownership |
| Life insurance premiums (company is the beneficiary) | Book expense; never deductible |
| Fines and penalties | Book expense; never deductible |
| Nondeductible entertainment and 50% of business meals | Book expense; disallowed portion is never deductible |
| Life insurance proceeds (company is the beneficiary) | Included in book income; never taxable |

<RealExample logos="travelers" title="Bond interest that the tax never reaches">

Travelers, the insurance company, invests part of its customers' premiums in tax-exempt municipal bonds. For 2025, it reported about \$7.8 billion of income before income taxes. At 21%, the tax would have been about \$1.64 billion, but Travelers reported about \$1.51 billion, an effective rate of 19.3%. Its tax note gives the main reason: nontaxable investment income lowered the tax by \$129 million, or 1.7% of its income ([Form 10-K for 2025](https://www.sec.gov/Archives/edgar/data/86312/000008631226000065/R102.htm)).

</RealExample>

<MultipleChoice id="MCQ-FAR-00570">

Kodiak Corp. reported Year 1 pretax financial income of \$600,000, after including \$50,000 of life insurance proceeds on an officer who died and deducting \$8,000 of premiums on policies on its other officers. Kodiak is the beneficiary of all the policies. It has no temporary differences, the enacted tax rate is 21%, and it made \$100,000 of estimated tax payments. What amount should Kodiak report as income tax expense for Year 1?

- \$17,180
  > This is the tax still owed after the \$100,000 of estimated payments. Income tax expense is the full tax on the year's taxable income, however much of it has been paid.
- \$115,500
  > This removes the nontaxable insurance proceeds but leaves the premiums deducted. Premiums on a policy that names the company as beneficiary are never deductible, so they are added back.
- [o] \$117,180
  > Taxable income is \$558,000 (\$600,000 - \$50,000 + \$8,000), and with no temporary differences, all of the expense is current: \$558,000 × 21%.
- \$126,000
  > This applies the rate to pretax financial income, as if the two items were temporary differences. Permanent differences never reverse, so no deferred tax offsets them.

Both items are permanent differences. The \$50,000 of life insurance proceeds is book income that is never taxed, and the \$8,000 of premiums is a book expense that is never deductible. Taxable income is \$600,000 - \$50,000 + \$8,000 = \$558,000, and income tax expense is \$558,000 × 21% = \$117,180. Because permanent differences create no deferred taxes, they change the effective tax rate: \$117,180 ÷ \$600,000 is about 19.5%, not 21%. The estimated payments reduce the amount payable to \$17,180 but do not change the expense.

```drawing
id: FIG-FAR-01384
# Taxable income leaves out both permanent differences
text: A running total: Pretax income, $600,000; insurance proceeds, minus $50,000; premiums, plus $8,000; taxable income, $558,000. Tax at 21% is $117,180.
bridge h=360 min=500000 $
- (start) Pretax // income | 600000
- Insurance // proceeds | -50000
- Premiums | +8000
- (total) Taxable // income | 558000
small The columns start at $500,000. Tax at 21% is $117,180.
[phone]
table | Amount
- Pretax income | $600,000
- Insurance proceeds | (50,000)
- Premiums | 8,000
- (total) Taxable income | $558,000
small Tax at 21% is $117,180.
```

</MultipleChoice>

### Temporary Differences {/* #temporary-differences */}

<Picture name="signpost" />

**Temporary differences** arise when the book basis of an asset or liability differs from its tax basis. They reverse in future periods, and they create **deferred tax assets (DTAs)** or **deferred tax liabilities (DTLs)**. To classify one, ask what it will do when it reverses. If it will **increase** future taxable income (a future taxable amount), it creates a **DTL**. If it will **decrease** future taxable income (a future deductible amount), it creates a **DTA**.

```drawing
id: FIG-FAR-00240
# Two questions sort every difference
text: Two questions, in order. Will the difference reverse in a later year? If not, it is permanent, and there is no deferred tax. Will taxable income go up when it does? If not, it creates a deferred tax asset. If so, it creates a deferred tax liability.
slide: far/12.1/hook/2
fork
- Will it reverse in a later year? | No > Permanent: // no deferred tax
- Will taxable income go up when it does? | No > A deferred tax asset
- (end) A deferred tax liability
```

These are the temporary differences to know:

| Example | Timing | Creates |
|---|---|---|
| Depreciation (straight-line for books, accelerated for tax) | Larger tax deduction now, larger book expense later | **DTL** |
| Gain on an installment sale of land | Book income now, taxable as the cash is collected | **DTL** |
| Allowance for credit losses | Book expense now, tax deduction when the receivable is written off | **DTA** |
| Estimated warranty liability | Book expense now, tax deduction when paid | **DTA** |
| Rent collected in advance (unearned rent) | Taxable when received, book income when earned | **DTA** |
| Inventory costs capitalized for tax but expensed for books (uniform capitalization rules) | Book expense now, tax deduction when the inventory is sold | **DTA** |
| Inventory obsolescence reserve | Book write-down now, tax deduction when the goods are sold or scrapped | **DTA** |

Compare two expenses of \$10,000 that look the same in Grizzly Inc.'s Year 1 books: a fine for an overloaded truck, and an accrual for warranty repairs that it will make in Year 2. The Year 1 return deducts neither one. In Year 2, Grizzly pays for the repairs and deducts the \$10,000, so the return has caught up with the books. It never deducts the fine, so that difference stays.

```drawing
id: FIG-FAR-00241
# Two expenses that start alike and end differently
text: Two $10,000 expenses in Grizzly Inc.'s Year 1 books. The return deducts the warranty in Year 2, so that difference is temporary. It never deducts the fine, so that difference is permanent.
slide: far/12.1/twins/2
buckets h=250
- ![mower-repair] The warranty
  - Books: $10,000 in Year 1
  - Return: $10,000 in Year 2
  - __Temporary__
- ![mower-fine] The fine
  - Books: $10,000 in Year 1
  - Return: never deducted
  - __Permanent__
```

<MultipleChoice id="MCQ-FAR-00571">

Which of the following, arising in the current year, creates a deferred tax asset for Panda Industries?

- Depreciation that is larger on the tax return than in the books
  > Deducting more for tax now means smaller deductions, and more taxable income, when the difference reverses. That is a future taxable amount, which creates a deferred tax liability.
- Interest earned on municipal bonds held as an investment
  > Municipal bond interest is never taxable, so it is a permanent difference. It changes the effective tax rate but creates no deferred taxes.
- Gain on an installment sale of land, taxed as the cash is collected
  > The gain is book income now and taxable income later, so it is a future taxable amount, which creates a deferred tax liability.
- [o] Rent collected in advance, taxed when it is received
  > The rent is taxed now but becomes book income later, when it is earned. In those later years Panda's taxable income will be lower than its book income, a future deductible amount, which creates a deferred tax asset.

Classify a temporary difference by what it will do when it reverses. A difference that will increase future taxable income creates a deferred tax liability; one that will decrease it creates a deferred tax asset. Unearned rent is taxed before it is recognized in the books, so when Panda earns it, it will be book income that is not taxed again, and Panda records a deferred tax asset now. Municipal bond interest never reverses, so it creates neither.

```drawing
id: FIG-FAR-01385
# Tax first and income later make an asset
text: A timeline. This year: Rent is collected and taxed. Later: Rent is earned, with no more tax. A period: Tax paid ahead: a deferred tax asset.
timeline 0..3
- 0 w=420 This year ;; Rent is collected and taxed
- 3 w=420 Later ;; Rent is earned, with no more tax
- span green 0..3 Tax paid ahead: a deferred tax asset
```

</MultipleChoice>

---

## Computing Tax Expense {/* #computing-tax-expense */}

Total income tax expense has two components:

$$
\text{Total Tax Expense} = \text{Current Tax Expense} + \text{Deferred Tax Expense (Benefit)}
$$

**Current tax expense** is the tax on this year's return:

$$
\text{Current Tax Expense} = \text{Taxable Income} \times \text{Enacted Tax Rate}
$$

<Picture name="four-envelopes" />

Current tax expense is not always what the company still owes at year-end. Companies make estimated tax payments during the year, so **income taxes payable** is the current tax expense less those payments. If the payments exceed the current tax, the difference is an **income tax receivable**. A company with current tax expense of \$90,000 that made \$100,000 of estimated payments reports a \$10,000 receivable.

**Deferred tax expense** is the change in the deferred tax balances during the year. U.S. GAAP uses a balance sheet approach: compute the deferred tax balances that should exist at year-end (each temporary difference times the **enacted** rate expected to apply when it reverses), then compare them with the beginning balances.

$$
\text{Deferred Tax Expense} = \Delta \text{DTL} - \Delta \text{DTA}
$$

An increase in a DTL adds to tax expense. An increase in a DTA reduces it.

<RealExample logos="google, microsoft" title="Tax expense, the tax bill, and the cash paid">

Alphabet, which owns Google, shows that one year has three different tax numbers. For 2025, its current tax was about \$18.4 billion, and its deferred tax was about \$8.3 billion, so its income tax expense was about \$26.7 billion. The cash that it paid for income taxes that year was about \$21.5 billion, some of it for other years ([Form 10-K for 2025](https://www.sec.gov/Archives/edgar/data/1652044/000165204426000018/R24.htm)).

Microsoft shows that the deferred part can go either way. In fiscal 2025, a deferred tax benefit of about \$7.1 billion took its current tax of \$28.9 billion down to a tax expense of \$21.8 billion. In fiscal 2026, a deferred tax expense of about \$14.4 billion took its current tax of \$17.8 billion up to a tax expense of \$32.2 billion ([Form 10-K for fiscal 2026](https://www.sec.gov/Archives/edgar/data/789019/000119312526323660/R21.htm)).

</RealExample>

<MultipleChoice id="MCQ-FAR-00572">

Bear Co. reported Year 1 pretax financial income of \$800,000, which includes \$40,000 of municipal bond interest and a nondeductible \$10,000 fine. Tax depreciation exceeded book depreciation by \$60,000, and accrued warranty expense, deductible when paid, exceeded payments by \$25,000. The enacted tax rate is 21%, and Bear made \$120,000 of estimated tax payments. What amount should Bear report as income taxes payable at December 31, Year 1?

- [o] \$34,350
  > Taxable income is \$735,000 (\$800,000 - \$40,000 + \$10,000 - \$60,000 + \$25,000), so current tax is \$154,350, of which Bear has already paid \$120,000.
- \$42,750
  > This taxes the municipal bond interest. That interest is a permanent difference that is never taxable, so it is subtracted from book income.
- \$48,000
  > This applies the 21% rate to pretax financial income. The tax owed is based on taxable income, which removes the permanent differences and reflects the temporary ones.
- \$154,350
  > This is current tax expense for the year. Bear has already paid \$120,000 of it in estimated payments, so only the rest is still owed.

Taxable income starts from book income, subtracts the municipal bond interest (never taxable), adds back the fine (never deductible), subtracts the extra tax depreciation, and adds back the warranty expense not yet deductible: \$800,000 - \$40,000 + \$10,000 - \$60,000 + \$25,000 = \$735,000. Current tax expense is \$735,000 × 21% = \$154,350, and after \$120,000 of estimated payments, \$34,350 is still payable. The temporary differences also create a \$12,600 deferred tax liability and a \$5,250 deferred tax asset, which affect deferred tax expense but not the amount payable.

</MultipleChoice>

### Intraperiod Tax Allocation {/* #intraperiod-tax-allocation */}

The year's total income tax is not reported as one amount. **Intraperiod tax allocation** assigns it to the items that caused it. Income from continuing operations carries its own tax, shown as income tax expense. Discontinued operations are reported net of their tax effect. Items of other comprehensive income are reported net of tax, or with their tax shown separately within OCI, and the tax on items charged or credited directly to equity, such as a prior period adjustment, goes to equity with them. The tax on continuing operations is computed first, as the tax on continuing operations alone, and the rest of the year's tax is allocated to the other items.

Polar Co. has pretax income from continuing operations of \$800,000 and a pretax loss from discontinued operations of \$100,000. The tax rate is 21%, and there are no other differences. The year's total tax is \$700,000 × 21% = \$147,000. Continuing operations bear \$800,000 × 21% = \$168,000, and the discontinued operations carry a \$21,000 tax benefit:

```statement
Polar Co.
Income Statement (Partial)

| Amount
Income from continuing operations before income taxes | $800,000
Income tax expense | 168,000
---
Income from continuing operations | 632,000
Loss from discontinued operations, net of tax benefit of $21,000 | (79,000)
---
Net income | $553,000
===
```

OCI works the same way. When Polar's available-for-sale debt securities rise \$40,000 in fair value, the gain is reported in OCI and will be taxed only when the securities are sold, so Polar records an \$8,400 deferred tax liability with the offset in OCI, not in income tax expense:

```journal
Dr. Fair value adjustment, AFS securities[a] 40,000
    Cr. Deferred tax liability[l] 8,400
    Cr. Unrealized holding gain, net of tax (OCI)[oci] 31,600
```

A prior period adjustment skips this year's income statement altogether. Suppose Polar finds out that it never recorded \$20,000 of deductible repairs last year. The correction lowers beginning retained earnings by \$15,800, which is the \$20,000 less the \$4,200 of tax that it saves, and this year's income tax expense does not change.

```drawing
id: FIG-FAR-01678
# Each item keeps its own tax
text: Four items and the tax that goes with each. Continuing operations carry income tax expense of $168,000. The discontinued operations' loss is shown after the $21,000 of tax that it saves. The unrealized gain in OCI is shown after its $8,400 of deferred tax. The correction of last year's repairs reaches retained earnings after the $4,200 of tax that it saves.
slide: far/12.9/hook/2
cards h=230
- ![shop] Continuing operations ;; Tax expense: // $168,000
- ![closed-store] Discontinued operations ;; Tax saved: // $21,000
- ![bond] The gain in OCI ;; Deferred tax: // $8,400
- ![marked-return] Last year's error ;; Tax saved: // $4,200
```

So a single tax rate times net income is never the way to start. Ask first which item caused each part of the tax. Reporting the \$147,000 total as income tax expense would be wrong here, because it would mix the saving from the discontinued operations into the tax on continuing operations.

<MultipleChoice id="MCQ-FAR-00573">

Grizzly Inc. reported pretax income from continuing operations of \$600,000 for Year 1, including \$20,000 of interest on municipal bonds. It also reported \$150,000 of pretax income from discontinued operations. Grizzly has no temporary differences, and the enacted tax rate is 21%. What amount should Grizzly report as income from continuing operations for Year 1?

- \$446,700
  > This charges continuing operations with the whole year's tax, \$153,300. The tax on the discontinued operations' income is reported with them, net, so continuing operations bear only their own tax.
- \$474,000
  > This taxes the municipal bond interest. That interest is never taxable, so the tax on continuing operations is 21% of \$580,000.
- [o] \$478,200
  > Continuing operations bear tax of \$121,800, 21% of their \$580,000 of taxable income, so income from continuing operations is \$600,000 - \$121,800.
- \$596,700
  > This is net income. It includes the \$118,500 of income from discontinued operations, net of tax, which is reported separately below income from continuing operations.

Intraperiod tax allocation charges continuing operations with the tax on continuing operations alone. Their taxable income is \$600,000 - \$20,000 = \$580,000, so income tax expense is \$121,800, and income from continuing operations is \$478,200. The discontinued operations bear their own tax of \$150,000 × 21% = \$31,500 and are reported at \$118,500, net of tax. Net income is \$478,200 + \$118,500 = \$596,700, and the year's total tax is \$153,300.

```drawing
id: FIG-FAR-01386
# Each part of income pays its own tax
text: Bars to compare. Continuing operations: $600,000: $478,200 (after tax) and $121,800 (tax). Discontinued operations: $150,000: $118,500 (after tax) and $31,500 (tax).
stack max=600000 Continuing operations: $600,000
- green 478200 $478,200 ;; After tax
- gray 121800 $121,800 ;; Tax
stack max=600000 Discontinued operations: $150,000
- dark 118500 $118,500 ;; After tax
- gray 31500 $31,500 ;; Tax
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00574">

Bear Co. reported pretax income of \$500,000 for Year 1, all from continuing operations and all taxable. During Year 1, its available-for-sale debt securities rose \$60,000 in fair value; the gain will be taxed when the securities are sold. Bear has no other temporary or permanent differences, and the enacted tax rate is 21%. What amounts should Bear report as income tax expense and as other comprehensive income for Year 1, respectively?

- [o] \$105,000; \$47,400
  > Income tax expense is the tax on continuing operations, \$500,000 × 21%. The \$12,600 deferred tax on the unrealized gain is charged to OCI, which reports the gain net of tax.
- \$105,000; \$60,000
  > This reports the unrealized gain in OCI before tax. The \$12,600 deferred tax liability on it is allocated to OCI, leaving \$47,400.
- \$105,000; \$72,600
  > This adds the tax effect to the gain instead of deducting it. The deferred tax liability reduces the amount reported in OCI.
- \$117,600; \$60,000
  > This charges the deferred tax on the unrealized gain to income tax expense. Tax follows the item it relates to, and this gain is in OCI, not net income.

The deferred tax on an item of other comprehensive income is allocated to OCI with it. Income tax expense in the income statement is \$500,000 × 21% = \$105,000, all of it current. The \$60,000 unrealized gain creates a deferred tax liability of \$12,600, charged to OCI, so OCI is \$60,000 - \$12,600 = \$47,400.

```journal
Dr. Fair value adjustment, AFS securities[a] 60,000
    Cr. Deferred tax liability[l] 12,600
    Cr. Unrealized holding gain, net of tax (OCI)[oci] 47,400
```

```drawing
id: FIG-FAR-01387
# The tax on the gain goes where the gain goes
text: A table. Before tax, Net income: $500,000; OCI: $60,000. Tax at 21%, Net income: (105,000); OCI: (12,600). After tax, Net income: $395,000; OCI: $47,400.
table | Net income | OCI
- Before tax | $500,000 | $60,000
- Tax at 21% | (105,000) | __(12,600)__
- (total) After tax | $395,000 | $47,400
```

</MultipleChoice>

---

## DTL and DTA Calculations {/* #dtl-and-dta-calculations */}

### Deferred Tax Liability {/* #deferred-tax-liability */}

Bear Co. buys equipment for \$100,000. Book depreciation is straight-line over 5 years (\$20,000 per year). Tax depreciation in Year 1 is \$33,000. The enacted tax rate is 21%.

| | Book | Tax | Difference |
|---|---|---|---|
| Year 1 depreciation | \$20,000 | \$33,000 | \$13,000 |

At year-end the equipment's book basis (\$80,000) exceeds its tax basis (\$67,000) by \$13,000. Bear Co. has deducted more for tax than for books, so it will have smaller tax deductions, and pay **more tax**, in later years when the difference reverses:

$$
\text{DTL} = \$13{,}000 \times 21\% = \$2{,}730
$$

```journal
Dr. Income tax expense[x]       2,730
    Cr. Deferred tax liability[l]       2,730
```

In later years, the liability follows the difference, and each year's entry is only the change. Say that the return deducts another \$27,000 in Year 2, \$20,000 in Year 3, \$13,000 in Year 4, and \$7,000 in Year 5. The difference grows to \$20,000 at the end of Year 2, stays there in Year 3, falls to \$13,000 in Year 4, and is gone at the end of Year 5, when the books and the return have both deducted the whole \$100,000. So the liability is \$2,730, then \$4,200, \$4,200, \$2,730, and zero, and the entries for Years 4 and 5 debit it.

```drawing
id: FIG-FAR-00242
# The gap opens, and then it closes
text: Two lines from $100,000 to zero over five years. The equipment's book basis falls by $20,000 a year. Its tax basis falls faster at first: $67,000 at the end of Year 1, then $40,000, $20,000, $7,000, and zero. The gap between them is $20,000 at the end of Year 2 and at the end of Year 3, and it is gone at the end of Year 5.
slide: far/12.2/gap
chart h=520 x=0..5 y=0..100000:25000 $ xt="0 Bought, 1 Year 1, 2 Year 2, 3 Year 3, 4 Year 4, 5 Year 5"
- line dark 0,100000 1,80000 2,60000 3,40000 4,20000 5,0 at=2.9,82000 to=2.4 ;; Book basis
- line green 0,100000 1,67000 2,40000 3,20000 4,7000 5,0 at=0.4,20000 to=1.7 ;; Tax basis
- span 2,42000 2,58000 dx=0
text At the end of Year 2, the gap is __$20,000__
[phone]
chart h=520 x=0..5 y=0..100000:50000 $ xt="1 Year 1, 3 Year 3, 5 Year 5"
- line dark 0,100000 1,80000 2,60000 3,40000 4,20000 5,0 at=2.8,92000 to=2.2 ;; Book basis
- line green 0,100000 1,67000 2,40000 3,20000 4,7000 5,0 at=0.2,14000 to=1.8 ;; Tax basis
- span 2,42000 2,58000 dx=0
text At the end of Year 2, the gap is __$20,000__
```

<RealExample logos="union-pacific" title="Deferred taxes on a railroad's property">

<Picture name="freight-train" />

New equipment keeps opening new gaps, so at a company that owns a great deal of it, the liability can stay large for years. Union Pacific, the railroad, reported about \$14.1 billion of deferred tax liabilities at the end of 2025, and about \$13.3 billion of that was from its property ([Form 10-K for 2025](https://www.sec.gov/Archives/edgar/data/100885/000010088526000037/R76.htm)). That is not a bill the company has received. It is tax on income that its books have already counted and its later returns will.

</RealExample>

<MultipleChoice id="MCQ-FAR-00575">

On January 1, Year 1, Grizzly Inc. bought equipment for \$400,000. For its books, it uses the straight-line method over 8 years with no salvage value. Tax depreciation is \$120,000 in Year 1 and \$40,000 in Year 2. The enacted tax rate is 21% for all years, and the equipment's fair value at December 31, Year 2, is \$320,000. What amount should Grizzly report as its deferred tax liability at December 31, Year 2?

- \$2,100
  > This is the decrease in the liability during Year 2, when book depreciation exceeded tax depreciation by \$10,000. The balance at year-end rests on the whole cumulative difference.
- [o] \$12,600
  > The equipment's book basis is \$300,000 and its tax basis \$240,000, a \$60,000 taxable temporary difference, and \$60,000 × 21% = \$12,600.
- \$14,700
  > This measures the liability on Year 1's \$70,000 difference alone. In Year 2, tax depreciation was \$10,000 less than book depreciation, so part of that difference reversed.
- \$16,800
  > This adds Year 2's \$10,000 to Year 1's difference, as if tax depreciation had again been larger. It was smaller, which reduces the cumulative difference.

Book depreciation is \$400,000 ÷ 8 = \$50,000 a year, so the book basis at December 31, Year 2, is \$400,000 - \$100,000 = \$300,000. The tax basis is \$400,000 - \$120,000 - \$40,000 = \$240,000. The book basis exceeds the tax basis by \$60,000, which will produce taxable amounts as it reverses, so the deferred tax liability is \$60,000 × 21% = \$12,600. It was \$70,000 × 21% = \$14,700 at the end of Year 1, so Grizzly records a \$2,100 deferred tax benefit in Year 2. Fair value plays no part in either basis.

```drawing
id: FIG-FAR-01388
# After two years, the gap is $60,000
text: Columns. Bought: $400,000 (Book basis), $400,000 (Tax basis). Year 1: $350,000 (Book basis), $280,000 (Tax basis). Year 2: $300,000 (Book basis), $240,000 (Tax basis). The deferred tax liability is 21% of the gap: $12,600.
columns h=360 $
- (legend) gray Book basis
- (legend) green Tax basis
- Bought | 400000 | 400000
- Year 1 | 350000 | 280000
- Year 2 | 300000 | 240000
small The deferred tax liability is 21% of the gap: $12,600.
[phone]
table Basis | Book | Tax
- Bought | $400,000 | $400,000
- Year 1 | 350,000 | 280,000
- Year 2 | 300,000 | 240,000
small The liability is 21% of the last gap, $60,000: $12,600.
```

</MultipleChoice>

### Deferred Tax Asset {/* #deferred-tax-asset */}

Grizzly Inc. records credit loss expense of \$30,000, building its allowance for credit losses to \$30,000. For tax purposes, bad debts are deductible only when specific accounts are written off, and none were written off this year. The \$30,000 will be deductible in the future:

$$
\text{DTA} = \$30{,}000 \times 21\% = \$6{,}300
$$

```journal
Dr. Deferred tax asset[a]       6,300
    Cr. Income tax expense[x]           6,300
```

An accrued warranty liability works the same way: the expense is recorded for books now and deducted for tax when the repairs are paid.

<RealExample logos="general-motors" title="The tax saving inside a car's warranty">

General Motors records warranty expense when it sells a car, and it gets the tax deduction when it pays for the repair. At the end of 2025, its warranties, together with allowances to dealers and customers, were a deferred tax asset of about \$4.8 billion. Deferred revenue, which is often taxed before it is earned, was another \$2.2 billion ([Form 10-K for 2025](https://www.sec.gov/Archives/edgar/data/1467858/000146785826000013/R103.htm)).

</RealExample>

<MultipleChoice id="MCQ-FAR-00576">

Grizzly Inc.'s allowance for credit losses was \$30,000 at January 1, Year 2. During Year 2, Grizzly recorded credit loss expense of \$90,000 and wrote off \$50,000 of specific accounts. For tax purposes, bad debts are deductible only when written off. Gross accounts receivable were \$1,200,000 at December 31, Year 2, and the enacted tax rate is 21%. What amount should Grizzly report as the deferred tax asset related to the allowance at December 31, Year 2?

- \$8,400
  > This is the Year 2 increase in the deferred tax asset (\$40,000 × 21%), which is the deferred tax benefit for the year. The year-end balance also includes the \$6,300 carried in from Year 1.
- \$10,500
  > This is the tax effect of the \$50,000 of write-offs. Those accounts have now been deducted, so they no longer create a future deduction.
- [o] \$14,700
  > The allowance ends Year 2 at \$70,000 (\$30,000 + \$90,000 - \$50,000), all of it deductible when the accounts are written off, and \$70,000 × 21% = \$14,700.
- \$18,900
  > This applies the rate to the year's credit loss expense. The deferred tax asset rests on the year-end allowance, which is net of the accounts written off.

The future deduction is the balance in the allowance: amounts expensed in the books but not yet written off. The allowance ends Year 2 at \$30,000 + \$90,000 - \$50,000 = \$70,000, so the deferred tax asset is \$70,000 × 21% = \$14,700. It began the year at \$30,000 × 21% = \$6,300, so Grizzly records an \$8,400 deferred tax benefit for Year 2. The gross receivables do not enter the calculation.

</MultipleChoice>

### Inventory Basis Differences {/* #inventory-basis-differences */}

Inventory often has a different basis in the books and on the tax return, and two causes are common. First, the uniform capitalization rules of the Internal Revenue Code, which apply to larger businesses, require some costs that the books expense, such as certain purchasing, warehousing, and administrative costs, to be added to inventory for tax. Second, an obsolescence reserve reduces inventory in the books when the loss is estimated, but the loss is deductible for tax only when the goods are sold or scrapped. Either way, the tax basis of the inventory is higher than its book basis, and the excess will be deducted when the goods are sold: a deductible temporary difference, which creates a DTA.

<Picture name="old-mowers" />

As with any basis difference, compare the two bases at year-end and apply the enacted rate. Grizzly Inc.'s ending inventory costs \$400,000 in its books, less a \$25,000 obsolescence reserve, for a book basis of \$375,000. For tax, Grizzly capitalized another \$15,000 of costs into that inventory, and the reserve is not deductible, so the tax basis is \$415,000. The \$40,000 difference creates a DTA of \$40,000 × 21% = \$8,400. The change in the DTA during the year is the year's deferred tax benefit or expense from inventory.

<MultipleChoice id="MCQ-FAR-00577">

At December 31, Year 2, Panda Industries' inventory had a book cost of \$600,000, less a \$50,000 obsolescence reserve that is deductible for tax only when the goods are scrapped. For tax, Panda also capitalized to that inventory \$20,000 of costs that it expensed in its books. The enacted tax rate is 21% for all years. What amount should Panda report as the deferred tax asset related to inventory at December 31, Year 2?

- \$4,200
  > This counts only the capitalized costs. The obsolescence reserve also makes the tax basis higher than the book basis, by another \$50,000.
- \$6,300
  > This treats the capitalized costs as offsetting the reserve. Both raise the tax basis above the book basis, so both are future deductions.
- \$10,500
  > This counts only the obsolescence reserve. The \$20,000 of costs capitalized for tax will also be deducted, as part of cost of goods sold, when the goods are sold.
- [o] \$14,700
  > The tax basis of \$620,000 exceeds the book basis of \$550,000 by \$70,000, and \$70,000 × 21% = \$14,700.

The book basis of the inventory is \$600,000 - \$50,000 = \$550,000. The tax basis is \$600,000 + \$20,000 = \$620,000, because the reserve is not deductible yet and the extra costs were capitalized. The \$70,000 excess of tax basis over book basis will be deducted when the goods are sold or scrapped, so Panda reports a deferred tax asset of \$70,000 × 21% = \$14,700.

```drawing
id: FIG-FAR-01389
# The tax basis is higher, so deductions are still to come
text: Bars to compare. Book basis, after the reserve: $550,000. Tax basis: $620,000: $550,000 and $70,000 (reserve and extra costs). The deferred tax asset is 21% of $70,000, or $14,700.
stack max=620000 Book basis, after the reserve
- gray 550000 $550,000
stack max=620000 Tax basis: $620,000
- gray 550000 $550,000
- green 70000 $70,000 ;; Reserve and extra costs
small The deferred tax asset is 21% of $70,000, or $14,700.
```

</MultipleChoice>

### Goodwill: Book vs. Tax Basis Differences {/* #goodwill-book-vs-tax-basis-differences */}

Goodwill creates a classic deferred tax trap because its tax treatment depends on how the business combination was structured:

- **Non-tax-deductible goodwill (stock acquisitions):** In most stock acquisitions, goodwill has a carrying amount on the books but a **\$0 tax basis**, and it is neither amortized for GAAP nor deductible for tax. Even though book basis exceeds tax basis, **U.S. GAAP prohibits recognizing a deferred tax liability** on non-tax-deductible goodwill (otherwise recording the DTL would increase goodwill further in a circular loop). Treat non-tax-deductible goodwill like a permanent difference: no DTL is ever recorded.
- **Tax-deductible goodwill (IRC Section 197 asset acquisitions):** When a company acquires goodwill that is deductible for tax purposes, tax law amortizes it straight-line over **15 years**, while GAAP does not amortize goodwill (testing it only for impairment). At acquisition, book basis equals tax basis, so there is no initial DTL. Each year afterward, as tax amortization lowers the tax basis below the book carrying amount, the difference creates a **deferred tax liability**. Because GAAP goodwill is indefinite-lived and has no scheduled reversal date, this DTL is an **indefinite-lived DTL** (often called a **"naked credit"**). It cannot be relied on as a source of future taxable income to support finite-lived DTAs (such as expiring carryforwards), though it can serve as a source of taxable income for indefinite-lived DTAs (such as post-2017 federal NOL carryforwards, subject to the 80% annual limitation).

---

## Comprehensive Example {/* #comprehensive-example */}

Panda Industries has pretax financial income of \$500,000 and a 21% tax rate. The following differences arose this year:

| Item | Amount | Type |
|---|--:|---|
| Municipal bond interest | \$20,000 | Permanent |
| Excess tax depreciation | \$40,000 | Temporary (DTL) |
| Warranty accrual (not yet paid) | \$15,000 | Temporary (DTA) |

**Step 1: Taxable income**

$$
\$500{,}000 - \$20{,}000 - \$40{,}000 + \$15{,}000 = \$455{,}000
$$

```drawing
id: FIG-FAR-00243
# From book income to taxable income
text: Panda's pretax financial income of $500,000, less $20,000 of municipal bond interest and $40,000 of excess tax depreciation, plus the $15,000 warranty accrual, is taxable income of $455,000.
slide: far/12.1/walk/4
bridge h=420 min=400000 $
- (start) Pretax // financial income | 500000
- Municipal // bond interest | -20000
- Excess tax // depreciation | -40000
- Warranty // accrual | +15000
- (total) Taxable // income | 455000
small The columns start at $400,000
[phone]
table Panda Industries | Amount
- Pretax financial income | $500,000
- Municipal bond interest | (20,000)
- Excess tax depreciation | (40,000)
- Warranty accrual | 15,000
- (total) Taxable income | $455,000
```

**Step 2: Current tax expense**

$$
\$455{,}000 \times 21\% = \$95{,}550
$$

**Step 3: Deferred taxes**

$$
\text{DTL increase} = \$40{,}000 \times 21\% = \$8{,}400
$$

$$
\text{DTA increase} = \$15{,}000 \times 21\% = \$3{,}150
$$

**Step 4: Total tax expense**

$$
\$95{,}550 + \$8{,}400 - \$3{,}150 = \$100{,}800
$$

Check: (\$500,000 - \$20,000) × 21% = \$100,800. Temporary differences shift tax between years but do not change total tax expense; only the permanent difference does.

```drawing
id: FIG-FAR-00244
# The temporary differences move $5,250 to later years
text: A bar of Panda's total tax expense of $100,800, in two parts. $95,550 is on this year's return. The other $5,250 is the net tax of later years, the $8,400 liability less the $3,150 asset.
slide: far/12.1/rate/3
stack max=100800 Total tax expense: $100,800
- gray 95550 $95,550 ;; On this year's return
- green 5250 $5,250 ;; Later years
```

```journal
Dr. Income tax expense[x]     100,800
Dr. Deferred tax asset[a]       3,150
    Cr. Income tax payable[l]          95,550
    Cr. Deferred tax liability[l]       8,400
```

<MultipleChoice id="MCQ-FAR-00578">

Polar Co. reported pretax financial income of \$900,000 in its first year of operations, Year 1. It declared dividends of \$100,000 during the year. The enacted tax rate is 21% for all years, and the following differences arose:

| Item | Amount |
|---|---:|
| Interest on municipal bonds | \$30,000 |
| Tax depreciation in excess of book depreciation | 70,000 |
| Rent collected in advance, taxable when received and not yet earned | 25,000 |

What amount should Polar report as total income tax expense for Year 1?

- \$163,800
  > This reverses the signs of the deferred taxes, treating the new deferred tax liability as a benefit and the new deferred tax asset as an expense: \$173,250 - \$14,700 + \$5,250.
- \$168,000
  > This records the \$5,250 deferred tax benefit for the unearned rent but leaves out the \$14,700 deferred tax expense for the excess depreciation.
- \$173,250
  > This is current tax expense alone. Total tax expense also includes the deferred taxes on the two temporary differences.
- [o] \$182,700
  > Current tax of \$173,250 plus deferred tax expense of \$14,700 on the depreciation, less a \$5,250 deferred tax benefit on the rent collected in advance.

Taxable income is \$900,000 - \$30,000 - \$70,000 + \$25,000 = \$825,000, so current tax is \$825,000 × 21% = \$173,250. The excess tax depreciation will be taxed later, a \$14,700 deferred tax liability (\$70,000 × 21%). The rent was taxed before it was earned, so it will be book income that is not taxed again, a \$5,250 deferred tax asset (\$25,000 × 21%). Total expense is \$173,250 + \$14,700 - \$5,250 = \$182,700. Check: only the permanent difference changes total expense, and (\$900,000 - \$30,000) × 21% = \$182,700. Dividends do not affect income tax expense.

```journal
Dec 31, Year 1
Dr. Income tax expense[x] 182,700
Dr. Deferred tax asset[a] 5,250
    Cr. Income taxes payable[l] 173,250
    Cr. Deferred tax liability[l] 14,700
```

```drawing
id: FIG-FAR-01390
# Deferred taxes bring the expense back to 21% of $870,000
text: A running total: Current tax, $173,250; depreciation: taxed later, plus $14,700; rent: taxed already, minus $5,250; income tax expense, $182,700. $870,000 is income without the bond interest.
bridge h=360 min=150000 $
- (start) Current tax | 173250
- Depreciation: // taxed later | +14700
- Rent: // taxed already | -5250
- (total) Income tax // expense | 182700
small The columns start at $150,000. $870,000 is income without the bond interest.
[phone]
table | Amount
- Current tax | $173,250
- Depreciation: taxed later | 14,700
- Rent: taxed already | (5,250)
- (total) Income tax expense | $182,700
small $870,000 is income without the bond interest.
```

</MultipleChoice>

---

## Valuation Allowance {/* #valuation-allowance */}

A DTA is worth something only if the company will have enough taxable income in the future to use the deductions. Under U.S. GAAP, a company must record a **valuation allowance** if, based on the weight of all available evidence, it is **more likely than not** (a likelihood of **more than 50%**) that some portion or all of the DTA will **not** be realized. Stated from the other side, if the likelihood of realizing the DTA is exactly 50%, the chance of non-realization is not more than 50%, so no valuation allowance is required; once the likelihood of non-realization exceeds 50% (realization falls below 50%), the company reduces the DTA to the amount more likely than not to be realized. Notice how this boundary differs from an [uncertain tax position](#uncertain-tax-positions), where a tax benefit is recognized only if there is a **more than 50%** likelihood that the position **will** be sustained on its technical merits (so at exactly 50%, a UTP receives zero benefit).

<Picture name="evidence-scale" />

The judgment weighs all available evidence. Realization depends on future taxable income from four possible sources:

1. Future reversals of existing taxable temporary differences (existing DTLs)
2. Future taxable income from operations, excluding reversing differences
3. Taxable income in prior carryback years, if carryback is permitted
4. Tax-planning strategies the company would use to keep the benefit from expiring

Negative evidence points toward an allowance: cumulative losses in recent years, losses expected in the near future, a history of carryforwards expiring unused, and uncertainties that could hurt future profits. Objectively verifiable negative evidence, such as recent cumulative losses, is hard to overcome.

Kodiak Corp. has a DTA of \$60,000 but determines that only \$40,000 is more likely than not to be realized:

```journal
Dr. Income tax expense[x]      20,000
    Cr. Valuation allowance[ca]        20,000
```

The DTA is presented net: \$60,000 - \$20,000 = \$40,000. The allowance is reassessed every period. If the evidence later improves, the allowance is reduced, and the reduction lowers income tax expense.

<RealExample logos="uber" title="An allowance released, and a tax benefit">

Uber shows how much that reduction can matter. After years of losses, it kept a valuation allowance against nearly all of its U.S. deferred tax assets. In 2024, after steady profits in the United States, it released \$6.4 billion of the allowance. Uber's income before income taxes that year was about \$4.1 billion, and its income tax was a benefit of about \$5.8 billion. It reported net income of about \$9.9 billion ([Form 10-K for 2024](https://www.sec.gov/Archives/edgar/data/1543151/000154315125000008/R19.htm)). The release itself brought in no cash.

</RealExample>

<MultipleChoice id="MCQ-FAR-00579">

Grizzly Inc.'s deferred tax asset was \$60,000 at December 31, Year 1, with no valuation allowance, and is \$100,000 at December 31, Year 2. Grizzly expects \$30,000 of it to expire unused, and the rest is more likely than not to be realized. It has no deferred tax liabilities, and its Year 2 current tax expense is \$50,000. What amount should Grizzly report as total income tax expense for Year 2?

- \$10,000
  > This records the \$40,000 increase in the deferred tax asset but no valuation allowance. The \$30,000 that is more likely than not to go unused must be reduced by an allowance, which increases tax expense.
- [o] \$40,000
  > Current tax of \$50,000, less the \$40,000 deferred tax benefit from the larger deferred tax asset, plus \$30,000 for the new valuation allowance.
- \$50,000
  > This is current tax expense alone. Total income tax expense also includes the deferred tax benefit from the larger asset and the expense from the new valuation allowance.
- \$80,000
  > This adds the valuation allowance to current tax but leaves out the \$40,000 increase in the deferred tax asset, which reduces tax expense.

Total income tax expense is current tax expense plus the change in net deferred taxes. The deferred tax asset rose by \$40,000, a deferred tax benefit. The \$30,000 that Grizzly expects to expire unused fails the more-likely-than-not test, so Grizzly records a valuation allowance for it, which adds \$30,000 of expense. Total expense is \$50,000 - \$40,000 + \$30,000 = \$40,000, and the deferred tax asset is reported at \$70,000, net of the allowance.

```journal
Dec 31, Year 2
Dr. Income tax expense[x] 40,000
Dr. Deferred tax asset[a] 40,000
    Cr. Income taxes payable[l] 50,000
    Cr. Valuation allowance[ca] 30,000
```

```drawing
id: FIG-FAR-01391
# The allowance takes back most of the benefit
text: A running total: Current tax, $50,000; growth of the asset, minus $40,000; valuation allowance, plus $30,000; income tax expense, $40,000.
bridge h=360 $
- (start) Current tax | 50000
- Growth of // the asset | -40000
- Valuation // allowance | +30000
- (total) Income tax // expense | 40000
[phone]
table | Amount
- Current tax | $50,000
- Growth of the asset | (40,000)
- Valuation allowance | 30,000
- (total) Income tax expense | $40,000
```

</MultipleChoice>

---

## Enacted Tax Rate Changes {/* #enacted-tax-rate-changes */}

Deferred taxes are measured using **enacted** rates, never rates that are only proposed. When a new rate is enacted, the deferred tax balances are remeasured, and the entire effect goes to income tax expense from continuing operations in the **period of enactment**.

```drawing
id: FIG-FAR-00245
# The day the law is enacted is the one that counts
text: A timeline of two years. A new tax rate is proposed in Year 1, and nothing is recorded. It is enacted later in Year 1, and the deferred tax balances are remeasured then. It takes effect at the start of Year 2, when the change is already recorded.
slide: far/12.4/rate
timeline pad=0 0..3
- year gray 0..2 Year 1
- year gray 2..3 Year 2
- 0.4 w=400 Proposed ;; Do nothing
- 1.3 w=400 __Enacted__ ;; Remeasure the balances
- 2 w=400 In effect ;; Already recorded
```

$$
\text{Adjustment} = \text{Temporary Difference Balance} \times (\text{New Rate} - \text{Old Rate})
$$

Bear Co. has a cumulative taxable temporary difference of \$200,000. The enacted rate for future years falls from 35% to 21%:

$$
\text{Reduction in DTL} = \$200{,}000 \times (35\% - 21\%) = \$28{,}000
$$

```journal
Dr. Deferred tax liability[l]  28,000
    Cr. Income tax expense[x]          28,000
```

<RealExample logos="berkshire-hathaway, citigroup" title="One rate cut, opposite effects">

<Picture name="government" />

The federal rate really did fall from 35% to 21%, in a law enacted on December 22, 2017. The new rate started in 2018, but companies with calendar years recorded its effect in 2017, and the direction depended on what they had.

Berkshire Hathaway had large deferred tax liabilities, and the lower rate gave it a tax benefit of about \$29.6 billion ([Form 10-K for 2017](https://www.sec.gov/Archives/edgar/data/1067983/000119312518057033/R24.htm)).

Citigroup had large deferred tax assets, and remeasuring them under the new law cost it \$12.4 billion. That was the largest part of a \$22.6 billion charge. On top of the year's other taxes, the charge turned income of \$22.8 billion before taxes into a net loss of \$6.8 billion ([annual report for 2017](https://www.citigroup.com/rcs/citigpa/storage/public/ar17_en.pdf)).

</RealExample>

<MultipleChoice id="MCQ-FAR-00580">

At December 31, Year 1, Bear Co. had a taxable temporary difference of \$60,000 and a deferred tax liability of \$12,000, measured at the enacted rate of 20%. A law enacted in Year 2 raises the rate to 25% for Year 3 and later years. At December 31, Year 2, the cumulative difference is \$90,000, all reversing in Year 3 or later. What amount should Bear report as deferred income tax expense for Year 2?

- \$6,000
  > This measures the year-end liability at the old 20% rate (\$90,000 × 20% = \$18,000). Deferred taxes use the enacted rate for the years the difference reverses, 25%.
- \$7,500
  > This taxes only the \$30,000 of new difference at 25% and leaves the opening liability at 20%. When a new rate is enacted, the whole balance is remeasured, and the \$3,000 effect is part of Year 2 deferred tax expense.
- [o] \$10,500
  > The year-end liability is \$22,500 (\$90,000 × 25%), up from \$12,000, so deferred tax expense is \$10,500, including \$3,000 from remeasuring the opening balance at the new rate.
- \$22,500
  > This is the deferred tax liability at year-end. Deferred tax expense is the change in the liability during the year.

Deferred tax expense is the change in the deferred tax balances. At year-end, the liability is the cumulative temporary difference times the enacted rate for the years it reverses: \$90,000 × 25% = \$22,500. It was \$12,000 at the start of the year, so deferred tax expense is \$10,500. Of that, \$7,500 comes from the new \$30,000 of difference and \$3,000 from applying the higher rate to the \$60,000 that existed when the law was enacted; the whole effect of an enacted rate change goes to income tax expense in the period of enactment.

```drawing
id: FIG-FAR-01392
# The old difference costs more, and there is a new one
text: A bar. Liability at December 31, Year 2: $22,500: $12,000 (recorded in Year 1), $3,000 (higher rate) and $7,500 (new $30,000, at 25%).
stack max=22500 Liability at December 31, Year 2: $22,500
- gray 12000 $12,000 ;; Recorded in Year 1
- dark 3000 $3,000 ;; Higher rate
- green 7500 $7,500 ;; New $30,000, at 25%
```

</MultipleChoice>

### Reversals at Different Enacted Rates {/* #reversals-at-different-enacted-rates */}

<Picture name="deferred-tax-rate-staircase" />

A deferred tax balance is measured at the enacted rate expected to apply to taxable income in the years the temporary difference reverses. When the law sets different rates for different future years, the reversals are scheduled: each year's reversal is multiplied by the rate enacted for that year, and the results are added. One rate for the whole balance is right only when the same rate applies to every year of reversal. The current year's rate matters only for current tax, unless it also applies to a year of reversal.

Kodiak Corp. has a \$90,000 taxable temporary difference from depreciation at December 31, Year 1, which will reverse \$30,000 a year in Years 2, 3, and 4. Enacted rates are 21% for Year 2 and 25% for Year 3 and later:

| Year | Reversal | Enacted Rate | Deferred Tax |
|---|--:|--:|--:|
| 2 | \$30,000 | 21% | \$6,300 |
| 3 | 30,000 | 25% | 7,500 |
| 4 | 30,000 | 25% | 7,500 |
| Total | \$90,000 | | \$21,300 |

Kodiak reports a deferred tax liability of \$21,300 at December 31, Year 1. If a later law changes any of those rates, the schedule is redone at the new rates, and the change goes to income tax expense in the period of enactment.

<RealExample logos="union-pacific" title="Five tax rates in one law">

In 2023, Nebraska passed a law that lowers its corporate income tax one year at a time: 7.25% for 2023, 5.84% for 2024, 5.20% for 2025, 4.55% for 2026, and 3.99% from 2027 on ([Nebraska Revised Statute 77-2734.02](https://nebraskalegislature.gov/laws/statutes.php?statute=77-2734.02); the first two are for income over \$100,000). So at the end of 2023, a difference that reverses in 2024 and one that reverses in 2027 had different rates, and both rates were enacted already.

Union Pacific, which has its headquarters in Nebraska, recorded the effect of the new laws in the year they were passed, not in the years when the rates take effect. New tax laws in four states, Nebraska, Iowa, Kansas, and Arkansas, lowered the railroad's deferred tax expense for 2023 by \$114 million ([Form 10-K for 2023](https://www.sec.gov/Archives/edgar/data/100885/000143774924003599/R17.htm)).

</RealExample>

<MultipleChoice id="MCQ-FAR-00581">

At December 31, Year 1, Polar Co. has a \$120,000 warranty liability, deductible when paid. It expects to pay \$70,000 in Year 2 and \$50,000 in Year 3. The enacted tax rates are 30% for Year 1, 25% for Year 2, and 20% for Year 3 and later years. No valuation allowance is needed. What amount should Polar report as the deferred tax asset for the liability at December 31, Year 1?

- \$24,000
  > This applies the 20% rate for Year 3 and later to the whole liability. The \$70,000 paid in Year 2 will be deducted at that year's 25% rate.
- [o] \$27,500
  > The \$70,000 deductible in Year 2 is worth \$17,500 at 25%, and the \$50,000 deductible in Year 3 is worth \$10,000 at 20%.
- \$30,000
  > This applies the Year 2 rate to the whole liability. The \$50,000 paid in Year 3 will be deducted at that year's 20% rate.
- \$36,000
  > This applies the current 30% rate. Deferred taxes are measured at the enacted rates for the years in which the differences reverse.

The warranty liability will produce deductions as it is paid, so each payment is valued at the rate enacted for the year it is deducted: \$70,000 × 25% + \$50,000 × 20% = \$17,500 + \$10,000 = \$27,500. The 30% rate for Year 1 applies to the year's current tax, not to the deferred tax asset.

```drawing
id: FIG-FAR-01393
# Each payment saves tax at the rate of its own year
text: A timeline. $70,000 is paid: Saves $17,500. $50,000 is paid: Saves $10,000.
timeline 0..3 pad=0
- year gray 0..1 Year 1: 30%
- year green 1..2 Year 2: 25%
- year green 2..3 Year 3: 20%
- 1.5 w=420 $70,000 is paid ;; Saves $17,500
- 2.5 w=420 $50,000 is paid ;; Saves $10,000
```

</MultipleChoice>

### A Full Provision in a Year When the Rate Changes {/* #a-full-provision-in-a-year-when-the-rate-changes */}

In the comprehensive example above, every difference arose in the same year. Most years start with deferred tax balances from earlier years, and a new law changes those balances too.

Polar Mobility Inc., which sells and rents wheelchairs, has \$900,000 of income before tax in Year 2, including a \$10,000 fine that is never deductible. Its tax rate for Year 2 is 25%. In October of Year 2, a law is enacted that lowers the rate to 20% from Year 3 on. These are its temporary differences:

| Difference | Start of Year 2 | Change in Year 2 | End of Year 2 |
|---|--:|--:|--:|
| Extra tax depreciation | \$220,000 | \$140,000 | \$360,000 |
| Warranty costs not yet deducted | 60,000 | 30,000 | 90,000 |
| Rent collected in advance | 0 | 40,000 | 40,000 |

<Picture name="far/12.8/wheelchair-repair" />

The provision takes five steps:

1. **Taxable income:** \$900,000 + \$10,000 - \$140,000 + \$30,000 + \$40,000 = **\$840,000**.
2. **Current tax,** at the rate for Year 2: \$840,000 × 25% = **\$210,000**.
3. **Year-end balances,** at the rate for Year 3 and later: the DTL is \$360,000 × 20% = **\$72,000**, and the DTA is (\$90,000 + \$40,000) × 20% = **\$26,000**.
4. **Change in the balances:** the DTL began at \$220,000 × 25% = \$55,000, so it grows by \$17,000. The DTA began at \$60,000 × 25% = \$15,000, so it grows by \$11,000. Deferred tax expense is \$17,000 - \$11,000 = **\$6,000**.
5. **Income tax expense:** \$210,000 + \$6,000 = **\$216,000**.

```journal
Dr. Income tax expense[x] 216,000
Dr. Deferred tax asset[a] 11,000
    Cr. Deferred tax liability[l] 17,000
    Cr. Income taxes payable[l] 210,000
```

The mistake to avoid is in step 3. The whole difference gets the new rate, and not only the part that was added this year:

```drawing
id: FIG-FAR-01679
# The new rate reaches the old differences, too
text: Two bars for the deferred tax liability at the end of Year 2. If the old $220,000 stays at 25%, the liability is $83,000, of which $55,000 is for the old difference and $28,000 is for the new $140,000 at 20%. That is too much. With the whole $360,000 at 20%, it is $72,000.
slide: far/12.8/balances/4
stack max=83000 Old part left at 25%: __=yellow $83,000, too much__
- gray 55000 $55,000 ;; $220,000 at 25%
- dark 28000 $28,000 ;; $140,000 at 20%
stack max=83000 All of it at 20%: __$72,000__
- green 72000 $72,000 ;; $360,000 at 20%
```

It also helps to see what the \$6,000 is made of. This year's differences add a net \$70,000 × 20% = \$14,000. The new rate takes \$160,000 × 5% = \$8,000 off the net liability that the year began with (\$220,000 - \$60,000 = \$160,000 of net differences). The \$8,000 belongs to Year 2, the year of enactment, although the rate takes effect in Year 3.

What if the law had been enacted in February of Year 3, before the Year 2 statements were issued? Year 2 would still measure its deferred taxes at 25%, and its tax expense would be \$227,500. The effect of the new rate would go into Year 3, and the notes for Year 2 would disclose the change if it is material.

### Deferred Taxes Over Several Years {/* #deferred-taxes-over-several-years */}

A schedule over the whole life of the differences shows what deferred taxes do, and what they do not do. Kodiak Holdings, which makes blenders, earns \$400,000 before tax every year. On its Year 1 return, depreciation is \$60,000 more than in the books, and \$20,000 of warranty repairs in the books are not deducted yet. The depreciation reverses at \$20,000 a year in Years 2, 3, and 4, and the repairs are made at \$10,000 a year in Years 2 and 3. At the end of Year 1, the enacted rates are 20% for Year 1, 25% for Year 2, and 30% for Year 3 and later:

- **DTL, end of Year 1:** \$20,000 × 25% + \$20,000 × 30% + \$20,000 × 30% = **\$17,000**
- **DTA, end of Year 1:** \$10,000 × 25% + \$10,000 × 30% = **\$5,500**

```drawing
id: FIG-FAR-01680
# Each slice of the difference gets the rate of its own year
text: A bar of Kodiak Holdings' $60,000 of extra depreciation, in three equal parts. The $20,000 that reverses in Year 2 costs $5,000 at 25%. The $20,000 in Year 3 and the $20,000 in Year 4 cost $6,000 each at 30%. Together, the deferred tax liability is $17,000.
slide: far/12.10/machine
stack max=60000 Extra depreciation: $60,000
- gray 20000 $5,000 ;; Year 2, // at 25%
- green 20000 $6,000 ;; Year 3, // at 30%
- green 20000 $6,000 ;; Year 4, // at 30%
text Add them up, and the liability is __$17,000__
```

In Year 3, a new law lowers the rate for Year 4 to 20%. So at the end of Year 3, the last \$20,000 of depreciation is worth \$4,000 of tax, not \$6,000. Here are all four years:

| | Year 1 | Year 2 | Year 3 | Year 4 |
|---|--:|--:|--:|--:|
| Taxable income | \$360,000 | \$410,000 | \$410,000 | \$420,000 |
| Rate for the year | 20% | 25% | 30% | 20% |
| **Current tax** | **\$72,000** | **\$102,500** | **\$123,000** | **\$84,000** |
| DTL, end of year | \$17,000 | \$12,000 | \$4,000 | \$0 |
| DTA, end of year | 5,500 | 3,000 | 0 | 0 |
| **Deferred tax** | **11,500** | **(2,500)** | **(5,000)** | **(4,000)** |
| **Income tax expense** | **\$83,500** | **\$100,000** | **\$118,000** | **\$80,000** |

Each year's deferred tax is the change in the DTL less the change in the DTA. In Year 2, the DTL falls by \$5,000, and the DTA falls by \$2,500, so the deferred tax is a benefit of \$2,500. In Year 3, the expense is 30% of \$400,000, or \$120,000, less the \$2,000 that the new law takes off the Year 4 reversal.

Now add up the four years. The current tax comes to \$381,500, and so does the income tax expense. Deferred taxes move tax from one year to another, and they never change the total.

### Enacted Rate Changes on OCI Items (No Backward Tracing) {/* #enacted-rate-changes-on-oci-items-no-backward-tracing */}

U.S. GAAP prohibits **backward tracing**. Whenever an enacted tax rate change causes a company to remeasure a deferred tax asset or liability, the **entire remeasurement adjustment is recognized in income tax expense from continuing operations**, even if the underlying temporary difference originally bypassed net income and was charged or credited to other comprehensive income (OCI) or accumulated other comprehensive income (AOCI), such as unrealized gains on available-for-sale debt securities or pension adjustments.

Suppose Polar Co. has a \$40,000 unrealized gain on available-for-sale debt securities in AOCI, on which it originally recorded an \$8,400 deferred tax liability in OCI at 21%. If a new law enacted in Year 2 raises the future tax rate to 25%, the DTL increases by \$40,000 × (25% - 21%) = \$1,600. Polar records that \$1,600 adjustment in **income tax expense from continuing operations** in Year 2, not in OCI:

```journal
Dr. Income tax expense[x]       1,600
    Cr. Deferred tax liability[l]       1,600
```

---

## Net Operating Losses {/* #net-operating-losses */}

<Picture name="loss-bridge" />

A **net operating loss (NOL)** occurs when allowable tax deductions exceed gross income. Under current federal law, an NOL arising in a tax year beginning after 2020 cannot be carried back (apart from narrow exceptions such as farming losses). It is carried forward indefinitely, but the NOL deduction in any year is limited to **80% of taxable income** computed before the deduction. Older losses followed different rules, such as a 2-year carryback and 20-year carryforward for losses arising before 2018.

Because an NOL carryforward will reduce future taxes, it creates a **DTA** in the year of the loss, subject to the same valuation allowance assessment as any other DTA.

Sloth Security has a Year 1 NOL of \$100,000 and records a DTA of \$100,000 × 21% = \$21,000:

```journal
Dr. Deferred tax asset[a]      21,000
    Cr. Income tax benefit[cx]         21,000
```

In Year 2, Sloth has taxable income of \$110,000 before the NOL deduction. The deduction is limited to \$110,000 × 80% = \$88,000, so taxable income after the deduction is \$22,000 and \$12,000 of the NOL carries forward. Sloth uses \$88,000 × 21% = \$18,480 of the DTA:

```journal
Dr. Income tax expense[x]      18,480
    Cr. Deferred tax asset[a]          18,480
```

The remaining DTA is \$2,520 (\$12,000 × 21%). Sloth also records current tax expense on the \$22,000 of taxable income that the NOL could not shelter (\$22,000 × 21% = \$4,620), so its total Year 2 tax expense is \$18,480 + \$4,620 = \$23,100, the same as \$110,000 × 21%.

```drawing
id: FIG-FAR-00246
# The 80% limit leaves some income taxed and some of the loss unused
text: Two bars. Of Sloth's Year 2 income of $110,000, the NOL covers $88,000, or 80%, and $22,000 is still taxed. Of the Year 1 NOL of $100,000, the same $88,000 is used in Year 2, and $12,000 carries forward.
slide: far/12.4/forward/2
stack max=110000 Income in Year 2, before the NOL: $110,000
- green 88000 $88,000 ;; 80%: covered by the NOL
- gray 22000 $22,000 ;; Still taxed
stack max=110000 The NOL from Year 1: $100,000
- green 88000 $88,000 ;; Used in Year 2
- (hatch) 12000 $12,000 ;; Carries // forward
```

<MultipleChoice id="MCQ-FAR-00582">

Panda Industries began Year 2 with a \$500,000 federal net operating loss carryforward from Year 1, which is subject to current federal tax law, and a related deferred tax asset of \$105,000 with no valuation allowance. For Year 2, Panda's taxable income before the NOL deduction is \$400,000. The tax rate is 21%. What amount, if any, should Panda report as current income tax expense for Year 2?

- \$0
  > This lets the NOL shelter all \$400,000 of Year 2 income. Under current federal law, the NOL deduction is limited to 80% of taxable income computed before the deduction.
- [o] \$16,800
  > The NOL deduction is limited to \$320,000 (80% of \$400,000), so \$80,000 of income remains taxable, and current tax is \$80,000 × 21%.
- \$67,200
  > This is the part of the deferred tax asset Panda uses up (\$320,000 × 21%). It is deferred tax expense, not current tax.
- \$84,000
  > This is total income tax expense, current plus deferred (\$400,000 × 21%). The question asks only for the current part.

An NOL under current federal law is carried forward indefinitely, but the deduction in any year cannot exceed 80% of taxable income computed before it. Panda deducts \$320,000, leaving \$80,000 of taxable income and current tax of \$16,800. It also reduces its deferred tax asset by \$67,200 for the part of the carryforward used, leaving \$37,800 for the \$180,000 still available. Total income tax expense is \$84,000.

```journal
Dec 31, Year 2
Dr. Income tax expense[x] 84,000
    Cr. Income taxes payable[l] 16,800
    Cr. Deferred tax asset[a] 67,200
```

```drawing
id: FIG-FAR-01394
# An old loss can cover only 80% of this year's income
text: A bar. Year 2 income before the deduction: $400,000: $320,000 (covered by the loss) and $80,000 (taxed). Current tax is 21% of $80,000, or $16,800.
stack max=400000 Year 2 income before the deduction: $400,000
- gray 320000 $320,000 ;; Covered by the loss
- green 80000 $80,000 ;; Taxed
small Current tax is 21% of $80,000, or $16,800.
```

</MultipleChoice>

### Tax Credit Carryforwards {/* #tax-credit-carryforwards */}

<Picture name="gift-card" />

A **tax credit**, such as the research credit, reduces the tax itself, dollar for dollar, rather than taxable income. A credit used in the current year simply lowers current tax expense and creates no temporary difference. When a credit cannot be used in full this year, because the company owes too little tax or a limitation applies, the unused amount can be carried forward to reduce tax in later years. Like an NOL carryforward, a credit carryforward is a future tax benefit, so it creates a **DTA**, subject to the same valuation allowance assessment.

The difference is in measurement. An NOL carryforward reduces future taxable income, so its DTA is the loss times the tax rate. A credit carryforward reduces future tax directly, so its DTA is the amount of the credit itself, with no rate applied.

Bear Co. earns a \$50,000 research credit in Year 1 but can use only \$30,000 of it against its Year 1 tax. The other \$20,000 carries forward, and Bear expects to use it, so Bear records a DTA of \$20,000, not \$20,000 × 21% = \$4,200:

```journal
Dr. Deferred tax asset[a] 20,000
    Cr. Income tax expense[x] 20,000
```

<MultipleChoice id="MCQ-FAR-00583">

Panda Industries' taxable income for Year 2 is \$300,000, and the tax rate is 21%. During Year 2, Panda earned \$80,000 of general business credits, of which the credit limitation lets it use \$45,000 against its Year 2 tax. The rest carries forward, and Panda expects to have enough tax in later years to use all of it. What amount should Panda report as the deferred tax asset for the credit carryforward at December 31, Year 2?

- \$7,350
  > This multiplies the \$35,000 carryforward by the tax rate, as for an NOL carryforward. A credit reduces tax dollar for dollar, so its deferred tax asset is the credit itself.
- [o] \$35,000
  > Panda used \$45,000 of the \$80,000 of credits in Year 2, and the \$35,000 carried forward will reduce future tax by exactly that amount.
- \$45,000
  > This is the credit Panda used in Year 2, which reduced current tax expense. The deferred tax asset is for the part still to be used.
- \$80,000
  > This records the whole credit as a deferred tax asset. Panda already used \$45,000 of it against its Year 2 tax.

Panda's tax before credits is \$300,000 × 21% = \$63,000. It uses \$45,000 of credits, so its current tax expense is \$18,000, and the other \$80,000 - \$45,000 = \$35,000 carries forward. A credit carryforward will reduce future tax dollar for dollar, so the deferred tax asset equals the credit, \$35,000, and no valuation allowance is needed because Panda expects to use it.

</MultipleChoice>

---

## Uncertain Tax Positions {/* #uncertain-tax-positions */}

<Picture name="preparer" />

A company sometimes takes a position on its return that the tax authority might challenge, such as an aggressive deduction. Income tax accounting rules let the company recognize the benefit of the position in its financial statements only to the extent the benefit is likely to survive an examination. It uses a **two-step approach**:

1. **Recognition:** recognize a benefit only if the position is **more likely than not** (more than 50%) to be sustained on examination, based on its technical merits. Assume the tax authority will examine the position with full knowledge of all relevant information.
2. **Measurement:** recognize the **largest amount** of benefit that has a cumulative probability of more than 50% of being realized on settlement.

Polar Co. takes a deduction worth \$21,000 of tax on its return and concludes the position is more likely than not to be sustained. It estimates these possible outcomes:

| Benefit Realized | Probability | Cumulative Probability |
|--:|---|---|
| \$21,000 | 30% | 30% |
| \$15,000 | 30% | 60% |
| \$8,000 | 40% | 100% |

The largest benefit with a cumulative probability above 50% is \$15,000, so Polar recognizes \$15,000.

```drawing
id: FIG-FAR-00247
# The halfway mark falls in the $15,000 part
text: A bar of every way the examination could end, starting with the largest benefit. There is a 30% chance that Polar keeps $21,000, a 30% chance that it keeps $15,000, and a 40% chance that it keeps $8,000. The 50% mark falls in the second part, so Polar recognizes $15,000.
slide: far/12.5/second/3
stack max=100 The outcomes
- gray 30 30% ;; Keeps $21,000
- green 30 30% ;; Keeps __$15,000__
- gray 40 40% ;; Keeps $8,000
- (mark) 50 50%
```

Because it claimed the full \$21,000 on its return, it records a **liability for unrecognized tax benefits** for the \$6,000 difference:

```journal
Dr. Income tax expense[x]       6,000
    Cr. Liability for unrecognized tax benefits[l] 6,000
```

If the position had failed step 1, Polar would recognize no benefit at all and the liability would be the full \$21,000. Both steps use the information available at the balance sheet date. A settlement with the tax authority or other new information that arrives after year-end, even before the statements are issued, is recorded in the period it occurs, not in the year-end statements (see [Subsequent Events](./subsequent-events.md)). Interest and penalties on unrecognized tax benefits are accrued. The company elects, as a policy applied consistently, whether to classify them as income tax expense or as interest and other expense.

<RealExample logos="microsoft" title="Ten years of tax returns, still in dispute">

<Picture name="audit" />

Positions like this can stay open for years. In September 2023, the IRS told Microsoft that it wants another \$28.9 billion, plus penalties and interest, for the tax years 2004 to 2013. Microsoft disagrees and is contesting it, and as of June 30, 2026, nothing was decided. On that date, Microsoft had about \$25.8 billion of unrecognized tax benefits for all of its uncertain positions together ([Form 10-K for fiscal 2026](https://www.sec.gov/Archives/edgar/data/789019/000119312526323660/R21.htm)). The filing does not say how much of that belongs to this dispute.

</RealExample>

<MultipleChoice id="MCQ-FAR-00584">

On its Year 1 tax return, Polar Co. takes a deduction that reduces its income taxes by \$50,000. Polar concludes that the position is more likely than not to be sustained on examination, based on its technical merits, and estimates these possible outcomes on settlement:

| Tax benefit realized | Probability |
|---:|---:|
| \$50,000 | 45% |
| 30,000 | 15% |
| 0 | 40% |

What amount should Polar report as a liability for unrecognized tax benefits at December 31, Year 1?

- [o] \$20,000
  > Polar recognizes \$30,000, the largest benefit with a cumulative probability above 50% (45% + 15% = 60%), so the other \$20,000 it claimed is a liability.
- \$23,000
  > This measures the benefit at its probability-weighted expected value of \$27,000. The measurement step uses the largest amount with a cumulative probability of more than 50%, not an average.
- \$30,000
  > This is the benefit Polar recognizes, not the part it does not. The liability is the \$50,000 claimed on the return less the \$30,000 recognized.
- \$50,000
  > This recognizes no benefit, which would be right only if the position failed the more-likely-than-not recognition test. Polar concluded that it passes.

The position passes step 1, so Polar measures the benefit in step 2: the largest amount with a cumulative probability of more than 50% of being realized. The probability of realizing at least \$50,000 is 45%, and of realizing at least \$30,000 is 60%, so Polar recognizes \$30,000. It claimed \$50,000 on its return, so it records a \$20,000 liability for unrecognized tax benefits:

```journal
Dec 31, Year 1
Dr. Income tax expense[x] 20,000
    Cr. Liability for unrecognized tax benefits[l] 20,000
```

```drawing
id: FIG-FAR-01395
# The most that Polar has over a 50% chance of keeping
text: Bars to compare. All $50,000: 45% and 50%. At least $30,000: 45%, 15% and 50%. $50,000 - $30,000 = $20,000 of unrecognized tax benefits.
stack max=100 All $50,000
- gray 45 45%
- (mark) 50 50%
stack max=100 At least $30,000
- green 45 45%
- green 15 15%
- (mark) 50 50%
small $50,000 - $30,000 = $20,000 of unrecognized tax benefits.
```

</MultipleChoice>

### Later Changes in Uncertain Tax Positions {/* #later-changes-in-uncertain-tax-positions */}

A tax position is reassessed at every reporting date. A position that did not meet the more-likely-than-not threshold is recognized in the first period in which any of three things happens: it meets the threshold, because of new information such as a court ruling on a similar case; it is effectively settled through examination, negotiation, or litigation; or the statute of limitations for the tax authority to examine and challenge it expires. In the other direction, a benefit recognized earlier is derecognized in the first period in which the position no longer meets the threshold, and a recognized benefit is remeasured when new information changes the possible outcomes or their probabilities.

```drawing
id: FIG-FAR-00248
# Three ways that the wait can end
text: Three things that let a company recognize a benefit it had not counted. New information, such as a court ruling on a similar case, lifts the position over the threshold. The matter is settled with the tax authority or in court. Or the statute of limitations expires.
slide: far/12.5/ends
cards h=250
- ![gavel] New information ;; The position now // meets the threshold
- ![handshake] A settlement ;; With the tax authority, // or in court
- ![case-closed] Time runs out ;; The statute of // limitations expires
```

<Picture name="calendar" />

Each of these changes is recorded in the period it occurs, through income tax expense, along with any related interest and penalties. Earlier statements are not restated, because they measured the position on the information available at their balance sheet date. That holds even when the new information arrives before those statements are issued.

Return to Polar Co., which recognized \$15,000 of a \$21,000 benefit and recorded a \$6,000 liability. If the statute of limitations on that return expires in Year 4 without an examination, the tax authority can no longer challenge the deduction, so Polar removes the liability and recognizes the rest of the benefit:

```journal
Dr. Liability for unrecognized tax benefits[l] 6,000
    Cr. Income tax expense[x] 6,000
```

<RealExample logos="travelers" title="The time ran out, and the tax rate fell">

Early in 2023, Travelers recognized a one-time tax benefit of \$211 million because the statute of limitations had expired for one tax item. It went into income tax expense for 2023, and no earlier year was restated. That helped bring the insurer's effective tax rate down to 11% for 2023. A year later, without such a benefit, the rate was 19% ([Form 10-K for 2025](https://s26.q4cdn.com/410417801/files/doc_financials/2025/q4/TRV-12-31-2025-10K-Web-Version.pdf)).

</RealExample>

<MultipleChoice id="MCQ-FAR-00585">

Grizzly Inc. has a \$40,000 liability for unrecognized tax benefits from a deduction on its Year 1 tax return and \$6,000 of accrued interest on it, which it classifies as income tax expense. In Year 4, the statute of limitations for the return expired without an examination. Grizzly's Year 4 current tax expense is \$300,000, and its deferred tax expense is \$20,000. What amount should Grizzly report as total income tax expense for Year 4?

- [o] \$274,000
  > Current and deferred tax of \$320,000, less the \$40,000 benefit now recognized and the \$6,000 of accrued interest reversed, both through income tax expense.
- \$280,000
  > This recognizes the \$40,000 benefit but leaves the \$6,000 of accrued interest on the books. Once the statute expires, no interest is owed, and Grizzly classifies interest in income tax expense.
- \$320,000
  > This waits for an examination or a settlement. The expiration of the statute of limitations is one of the events that triggers recognition of the benefit.
- \$366,000
  > This adds the \$46,000 to expense instead of reversing it. Removing the liability and the accrued interest reduces income tax expense.

Once the statute of limitations expires, the tax authority can no longer challenge the deduction, so Grizzly recognizes the benefit in Year 4. It removes the \$40,000 liability and the \$6,000 of accrued interest, and because its policy classifies interest as income tax expense, both reduce that expense: \$300,000 + \$20,000 - \$40,000 - \$6,000 = \$274,000. The Year 1 statements are not restated.

```journal
Dr. Liability for unrecognized tax benefits[l] 40,000
Dr. Interest payable[l] 6,000
    Cr. Income tax expense[x] 46,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00586">

In its December 31, Year 1, financial statements, issued in March, Year 2, Kodiak Corp. recognized the full \$50,000 benefit of a tax deduction as highly likely to be sustained. In September, Year 2, a court ruled against another taxpayer that had taken the same deduction, and Kodiak's position is no longer more likely than not to be sustained. How should Kodiak account for the change?

- Restate Year 1 to record a \$50,000 liability for unrecognized tax benefits
  > The Year 1 statements measured the position on the information available at December 31, Year 1, so they were not in error. A change in judgment about a tax position is recorded in the period of the new information.
- Charge \$50,000 to retained earnings at January 1, Year 2
  > A change in judgment about a tax position is not a change in accounting principle, so there is no cumulative-effect adjustment. It goes through Year 2 income tax expense.
- Disclose the ruling and record a liability only when a tax is assessed
  > A liability for unrecognized tax benefits does not wait for an assessment. Once the position no longer meets the more-likely-than-not threshold, Kodiak derecognizes the benefit.
- [o] Record a \$50,000 liability and income tax expense in Year 2
  > The ruling is new information that makes the position fail the more-likely-than-not threshold, so Kodiak derecognizes the benefit in Year 2, the period of the change.

A benefit recognized earlier is derecognized in the first period in which the position no longer meets the more-likely-than-not threshold. The court ruling is new information that arrived in September, Year 2, so the change belongs to Year 2: Kodiak records a \$50,000 liability for unrecognized tax benefits and \$50,000 of income tax expense in Year 2, along with any interest and penalties that now apply. Year 1 is not restated. The date the Year 1 statements were issued does not matter here: a ruling that came in February, Year 2, before they were issued, would also be recorded in Year 2, because a tax position is measured on the information available at the balance sheet date.

```drawing
id: FIG-FAR-01396
# The ruling is news of Year 2
text: A timeline. December 31, Year 1: $50,000 recognized. March: Statements are issued. September: The court rules. A period: More likely than not. A period: No longer.
timeline 0..12
- 0 w=380 December 31, Year 1 ;; $50,000 recognized
- 3 w=380 March ;; Statements are issued
- 9 w=380 September ;; The court rules
- span gray 0..9 More likely than not
- span green 9..12 No longer
```

</MultipleChoice>

---

## Balance Sheet Presentation {/* #balance-sheet-presentation */}

All deferred tax assets and liabilities are classified as **noncurrent**. Within each tax-paying component (an entity or group of entities that files one tax return) and tax jurisdiction, DTAs and DTLs are netted and presented as a single noncurrent amount. Income taxes payable for the current year are a current liability.

<MultipleChoice id="MCQ-FAR-00587">

Grizzly Inc. files a federal income tax return and a state income tax return. At December 31, Year 1, it has the following deferred tax balances:

| Item | Amount |
|---|---:|
| Federal deferred tax liability, depreciation | \$90,000 |
| Federal deferred tax asset, warranty liability | 24,000 |
| State deferred tax asset, net operating loss carryforward | 11,000 |

Of the federal deferred tax asset, \$15,000 relates to warranty costs that Grizzly expects to pay in Year 2. No valuation allowance is needed. What amount should Grizzly report as a deferred tax liability in its December 31, Year 1, balance sheet?

- \$55,000
  > This also nets the state deferred tax asset against the federal liability. Deferred tax assets and liabilities of different tax jurisdictions are not offset.
- [o] \$66,000
  > Within the federal jurisdiction, the \$90,000 liability and the \$24,000 asset are netted into one noncurrent liability; the state asset is reported separately.
- \$81,000
  > This nets only the \$9,000 of the federal asset expected to reverse after Year 2, as if the rest were current. All deferred taxes are noncurrent, so the whole \$24,000 is netted.
- \$90,000
  > This reports the federal liability gross. Within one tax-paying component and jurisdiction, deferred tax assets and liabilities are offset and shown as a single amount.

All deferred tax balances are classified as noncurrent, and within each tax-paying component and tax jurisdiction they are netted. The federal balances net to a \$66,000 noncurrent deferred tax liability (\$90,000 - \$24,000). The \$11,000 state asset belongs to a different jurisdiction, so Grizzly reports it separately, as a noncurrent deferred tax asset. When the warranty costs will be paid does not affect the classification.

</MultipleChoice>

### Presenting Unrecognized Tax Benefits {/* #presenting-unrecognized-tax-benefits */}

An unrecognized tax benefit (UTB) has two balance-sheet presentation rules that the exam tests separately from ordinary DTA/DTL netting:

- **Noncurrent unless paid within one year:** Classify a liability for unrecognized tax benefits as a **noncurrent liability**, unless the company expects to pay cash (or settle using current assets) within one year (or the operating cycle, if longer), in which case classify it as current.
- **Netting against NOL or tax credit carryforward DTAs:** Present an unrecognized tax benefit (or the relevant portion) as a **reduction of a deferred tax asset** rather than as a separate liability when an **NOL carryforward, a similar tax loss, or a tax credit carryforward** exists in the **same tax jurisdiction** and is available under the tax law at the reporting date to settle any additional tax that would result from disallowance of the position. If no such carryforward exists in that jurisdiction, or if the company is not permitted (or does not intend) to use it to settle the disallowance, present the UTB as a liability instead. Do not net a UTB against unrelated DTAs such as warranty or bad-debt DTAs.

An example puts these rules together with netting. At the end of Year 2, Panda Industries has these balances:

| Item | Jurisdiction | Amount |
|---|---|--:|
| DTL, depreciation | Federal | \$150,000 |
| DTA, warranty repairs to be made in Year 3 | Federal | 25,000 |
| DTA, tax credit carryforwards | Federal | 35,000 |
| Valuation allowance on those credits | Federal | (15,000) |
| DTA, state NOL carryforward | State | 18,000 |

Panda also has a \$10,000 federal UTB, and the tax law would let it use the credits to settle the extra tax if the position fails. So the UTB comes off the credits' DTA. That leaves one federal amount:

```drawing
id: FIG-FAR-01681
# What is left of the federal assets comes off the liability
text: A running total. The federal deferred tax liability is $150,000. The two federal assets take off $60,000. The valuation allowance makes those assets smaller, which adds back $15,000, and the unrecognized tax benefit adds back $10,000. The net liability is $115,000.
slide: far/12.11/uncertain/3
bridge h=400 $
- (start) Liability | 150000
- Two assets | -60000
- Valuation // allowance | +15000
- UTB | +10000
- (total) Net // liability | 115000
[phone]
table Panda Industries, federal | Amount
- Liability | $150,000
- Two assets | (60,000)
- Valuation allowance | 15,000
- UTB | 10,000
- (total) Net liability | $115,000
```

The balance sheet shows a noncurrent deferred tax liability of \$115,000 and, on a line of its own, a noncurrent deferred tax asset of \$18,000 for the state. The repairs will be made next year, but that does not make any of it current. And if Panda had no credit or NOL carryforward, the \$10,000 would be a separate liability, because it could not come off the warranty DTA.

---

## Investee Undistributed Earnings {/* #investee-undistributed-earnings */}

Under the equity method, the investor's share of investee earnings is book income, but only dividends are taxable. The undistributed earnings are therefore a temporary difference that creates a DTL:

$$
\text{DTL} = \text{Undistributed Earnings} \times \text{Tax Rate}
$$

<Picture name="globe" />

This simplified formula ignores any dividends-received deduction (DRD). If a DRD applies, use only the taxable portion of the undistributed earnings. The **indefinite reversal** exception, which allows a company to skip the DTL when it can show the earnings will be reinvested indefinitely, applies only to the undistributed earnings of **foreign subsidiaries and foreign corporate joint ventures** that are essentially permanent in duration. It does not apply to an ordinary equity-method investee.

Polar Co. owns 30% of Koala Corp., a U.S. company that makes violins, and its tax rate is 21%. In Year 2, Koala earns \$200,000 and pays \$40,000 of dividends:

- **In the books:** 30% of Koala's income, or \$60,000
- **On the tax return:** 30% of Koala's dividends, or \$12,000
- **Undistributed earnings:** \$60,000 - \$12,000 = \$48,000
- **DTL with no DRD:** \$48,000 × 21% = **\$10,080**

Using the whole \$60,000 would count the dividends twice, since they are on this year's return already.

Now suppose that Polar expects to receive the \$48,000 as dividends, and that it can deduct 65% of them. Only 35% will ever be taxed, so the DTL is \$48,000 × 35% × 21% = **\$3,528**, and the other 65% is a permanent difference:

```drawing
id: FIG-FAR-01682
# Only 35% of the undistributed earnings will be taxed
text: A bar of Polar's $48,000 share of Koala's undistributed earnings. 65% of it, $31,200, is never taxed. The other 35%, $16,800, is taxed when it is paid out, and 21% of that is a deferred tax liability of $3,528.
slide: far/12.6/twist
stack max=48000 Undistributed earnings: $48,000
- (hatch) 31200 $31,200 ;; Never taxed
- green 16800 $16,800 ;; Taxed when it is paid out
text 21% of $16,800 is a liability of __$3,528__
```

The expected way of getting the money back decides which computation is right. If Polar expects to sell its shares instead, the undistributed earnings come back as part of a taxable gain, with no DRD, and the DTL is the full \$10,080.

<MultipleChoice id="MCQ-FAR-00588">

Grizzly Inc. owns 30% of Kodiak Corp., a domestic corporation, and uses the equity method. For Year 1, Kodiak reported net income of \$500,000 and paid dividends of \$200,000. Grizzly expects to recover its share of Kodiak's undistributed earnings through dividends, which qualify for a 65% dividends-received deduction. The tax rate is 21%. What amount should Grizzly report as the deferred tax liability for its share of Kodiak's Year 1 undistributed earnings?

- [o] \$6,615
  > Grizzly's share of undistributed earnings is \$90,000 (30% of \$300,000). Only 35% of it will be taxable after the deduction, so the liability is \$90,000 × 35% × 21%.
- \$11,025
  > This uses Grizzly's whole \$150,000 share of Kodiak's income. The \$60,000 of dividends Grizzly received were taxed in Year 1; only the undistributed \$90,000 is a temporary difference.
- \$18,900
  > This ignores the dividends-received deduction. When the earnings are expected to come back as dividends, only the taxable 35% of them is a future taxable amount.
- \$22,050
  > This uses all \$300,000 of Kodiak's undistributed earnings. Grizzly's temporary difference is only its 30% share, the amount by which its investment account grew beyond the dividends it received.

Under the equity method, Grizzly's book income from Kodiak is 30% × \$500,000 = \$150,000, but only the \$60,000 of dividends it received is taxable in Year 1. The other \$90,000 raises the investment's book basis above its tax basis, a temporary difference that will be taxed when it comes back as dividends. After the 65% dividends-received deduction, 35% of it, \$31,500, will be taxable, so the deferred tax liability is \$31,500 × 21% = \$6,615. The indefinite reversal exception does not apply, because Kodiak is a domestic equity-method investee, not a foreign subsidiary.

```drawing
id: FIG-FAR-01397
# What is left to tax after the dividends-received deduction
text: A bar. Grizzly's share of Kodiak's income: $150,000: $60,000 (dividends in Year 1), $58,500 (never taxed) and $31,500 (taxed later). The deferred tax liability is 21% of $31,500, or $6,615.
stack max=150000 Grizzly's share of Kodiak's income: $150,000
- gray 60000 $60,000 ;; Dividends in Year 1
- (hatch) 58500 $58,500 ;; Never taxed
- green 31500 $31,500 ;; Taxed later
small The deferred tax liability is 21% of $31,500, or $6,615.
```

</MultipleChoice>

---

## Interim Period Income Taxes {/* #interim-period-income-taxes */}

For interim financial statements (such as quarterly reports), U.S. GAAP treats each interim period as an integral part of the full annual period rather than a standalone tax year:

- **Ordinary income (or loss):** Compute year-to-date income tax expense on ordinary income by applying the best estimate of the **estimated annual effective tax rate (ETR)** expected for the full fiscal year (incorporating anticipated permanent differences and tax credits), updated at the end of each interim period.
- **Discrete items:** Certain items are excluded from the estimated annual ETR and recognized **entirely in the interim period in which they occur**. Common discrete items include the tax effect of **enacted changes in tax laws or rates**, changes in judgment about the realizability of a **beginning-of-year valuation allowance**, discontinued operations, and significant unusual or infrequently occurring items.

---

## Income Tax Disclosures {/* #income-tax-disclosures-asu-2023-09 */}

Updated income tax disclosure rules rewrote the income tax footnote to give investors more detail about where a company pays tax and why its effective rate differs from the statutory rate. They took effect for public business entities for annual periods beginning after December 15, 2024, and for all other entities a year later, so these are the disclosures the exam tests.

**All entities** disclose:

- **Income taxes paid** (net of refunds), split among federal, state, and foreign, and further split by any individual jurisdiction that accounts for at least 5% of total income taxes paid
- **Pretax income (loss) from continuing operations**, split between domestic and foreign
- **Income tax expense (benefit) from continuing operations**, split among federal, state, and foreign

<Picture name="calculator-tape" />

**Public business entities** also present a tabular **rate reconciliation**, in **both percentages and reporting-currency dollar amounts**, from the statutory rate to the effective rate. It uses eight specific categories:

1. State and local income tax, net of federal income tax effect
2. Foreign tax effects
3. Effect of changes in tax laws or rates enacted in the current period
4. Effect of cross-border tax laws
5. Tax credits
6. Changes in valuation allowances
7. Nontaxable or nondeductible items
8. Changes in unrecognized tax benefits

Public business entities apply a **5% disaggregation threshold** (equal to 5% of pretax income from continuing operations multiplied by the applicable statutory rate; for a U.S. entity at 21%, that is 1.05% of pretax income) differently depending on the category:

- **Foreign tax effects:** Disaggregate by **both jurisdiction (country) and nature** for any item meeting or exceeding the 5% threshold.
- **State and local income tax, net of federal effect:** Provide a **qualitative description** of the state and local jurisdictions that make up the majority (**more than 50%**) of the effect of this category (quantitative disaggregation by individual state is not required in the table).
- **Changes in unrecognized tax benefits:** May be disclosed on an **aggregated basis** across all jurisdictions.
- **Effect of cross-border tax laws, tax credits, nontaxable or nondeductible items, and reconciling items outside the eight categories:** Disaggregate **by nature** when an individual item equals or exceeds the 5% threshold (smaller items outside the eight categories are grouped as other adjustments).

**Entities that are not public business entities** are not required to present the tabular rate reconciliation; instead, they provide a **qualitative disclosure** describing the nature and effect of specific categories of reconciling items and individual jurisdictions that result in a significant difference between the statutory and effective tax rates.

If Panda Industries in the comprehensive example is a public business entity, its rate reconciliation has one reconciling item, the nontaxable municipal bond interest:

| | Amount | Percent |
|---|--:|--:|
| Tax at the U.S. federal statutory rate (\$500,000 × 21%) | \$105,000 | 21.00% |
| Nontaxable or nondeductible items (municipal bond interest) | (4,200) | (0.84%) |
| **Income tax expense and effective rate** | **\$100,800** | **20.16%** |

The updated disclosure rules also removed two older disclosures: the estimate of how unrecognized tax benefits could reasonably change within the next 12 months, and the cumulative amount of temporary differences for which no DTL was recognized on investments in subsidiaries and corporate joint ventures.

<MultipleChoice id="MCQ-FAR-00589">

Panda Industries is not a public business entity. Which of the following must Panda include in its income tax disclosures?

- A tabular reconciliation of the statutory tax rate to its effective tax rate
  > Only public business entities present the tabular rate reconciliation. Other entities describe the nature and effect of their significant reconciling items in words.
- An estimate of how its unrecognized tax benefits may change within 12 months
  > The updated income tax disclosure rules removed this disclosure for all entities.
- The cumulative temporary differences on subsidiaries with no deferred tax liability
  > The updated rules also removed the cumulative amount of these temporary differences from the disclosures of all entities.
- [o] Income taxes paid, net of refunds, split among federal, state, and foreign
  > Every entity discloses income taxes paid, net of refunds, split among federal, state, and foreign, and further by any jurisdiction that accounts for at least 5% of the total.

The current income tax disclosures come in two tiers. Every entity discloses income taxes paid by jurisdiction, pretax income from continuing operations split between domestic and foreign, and income tax expense split among federal, state, and foreign. Only public business entities add the tabular rate reconciliation in percentages and amounts; other entities describe their significant reconciling items in words. The 12-month estimate of changes in unrecognized tax benefits and the cumulative temporary differences on subsidiaries with no recognized liability are no longer disclosed by anyone.

</MultipleChoice>

### A Rate Reconciliation With Several Lines {/* #a-rate-reconciliation-with-several-lines */}

<Picture name="bamboo-chairs" />

Most public companies have more than one reconciling item. In a later year, Panda Industries, which makes bamboo chairs, earns \$1,000,000 before tax, \$800,000 of it in the United States and \$200,000 abroad. Its income tax expense is \$220,000, so its effective rate is 22%. The table has to lead from 21% to 22%:

| | Amount | Percent |
|---|--:|--:|
| Tax at the U.S. federal statutory rate | \$210,000 | 21.00% |
| State and local income tax, net of federal effect | 47,400 | 4.74% |
| Foreign tax effects: Ireland, lower tax rate | (16,000) | (1.60%) |
| Foreign tax effects: other countries | 2,000 | 0.20% |
| Tax credits: research | (30,000) | (3.00%) |
| Changes in valuation allowances | 15,000 | 1.50% |
| Nontaxable or nondeductible items | (8,400) | (0.84%) |
| **Income tax expense and effective rate** | **\$220,000** | **22.00%** |

When you check a draft of a table like this one, look for four things:

- **State taxes are net of the federal saving.** Panda pays the states \$60,000. It deducts that on its federal return, which saves \$60,000 × 21% = \$12,600, so the line is \$47,400. Under the table, Panda names the states that make up more than half of it.
- **Temporary differences are not in the table.** Extra tax depreciation lowers current tax and raises deferred tax by the same amount at the same rate, so it does not move the effective rate. A line for it means that something is wrong.
- **Large items have a line of their own.** The threshold is 5% of the expected tax, \$210,000 × 5% = \$10,500. Ireland and the research credit are over it. The other country's \$2,000 is not, so it can go in an "other" line.
- **The threshold for taxes paid is a different one.** Panda paid \$210,000 and got a refund of \$10,000, so it discloses \$200,000 of income taxes paid, net. It names each jurisdiction that received at least 5% of that, \$10,000.

---

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-FAR-00590">

Grizzly Inc. reported pretax financial income of \$1,000,000 for Year 1. That amount includes \$60,000 of interest on municipal bonds and is after deducting \$10,000 of fines, which are not deductible. Tax depreciation exceeded book depreciation by \$80,000. The enacted tax rate is 21% for all years. What is Grizzly's effective tax rate for Year 1?

- 18.27%
  > This divides only current tax expense, \$182,700, by pretax income. The effective rate uses total income tax expense, which also includes the \$16,800 of deferred tax on the depreciation difference.
- 19.74%
  > This removes the municipal bond interest but treats the fines as deductible. Nondeductible fines are a permanent difference too, and they raise the effective rate.
- [o] 19.95%
  > Total income tax expense is \$199,500, 21% of the \$950,000 left after the two permanent differences, and \$199,500 ÷ \$1,000,000 = 19.95%.
- 21.00%
  > This assumes the effective rate always equals the statutory rate. Permanent differences never reverse, so they move the effective rate away from 21%.

Taxable income is \$1,000,000 - \$60,000 + \$10,000 - \$80,000 = \$870,000, so current tax expense is \$182,700. The depreciation difference adds deferred tax expense of \$80,000 × 21% = \$16,800, for total income tax expense of \$199,500. Temporary differences shift tax between years without changing total expense, so only the permanent differences move the effective rate: (\$1,000,000 - \$60,000 + \$10,000) × 21% = \$199,500, which is 19.95% of pretax income.

```drawing
id: FIG-FAR-01398
# Depreciation changes this year's tax, not the total
text: A table. Pretax income, Taxed this year: $1,000,000; Taxed in all: $1,000,000. Bond interest, Taxed this year: (60,000); Taxed in all: (60,000). Fines, Taxed this year: 10,000; Taxed in all: 10,000. Extra depreciation, Taxed this year: (80,000); Taxed in all: 0. Amount taxed, Taxed this year: $870,000; Taxed in all: $950,000. 21% of $950,000 is $199,500: 19.95% of pretax income.
table | Taxed this year | Taxed in all
- Pretax income | $1,000,000 | $1,000,000
- Bond interest | (60,000) | (60,000)
- Fines | 10,000 | 10,000
- Extra depreciation | (80,000) | __0__
- (total) Amount taxed | $870,000 | $950,000
small 21% of $950,000 is $199,500: 19.95% of pretax income.
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00591">

Which of the following, arising in Year 1, creates a deferred tax liability for Bear Co.?

- [o] An unrealized gain on equity securities, taxed when they are sold
  > Equity securities are measured at fair value through net income, so the gain is book income now and taxable income later, a future taxable amount that creates a deferred tax liability.
- An accrued lawsuit loss, deductible when the settlement is paid
  > The loss is a book expense now and a tax deduction later, a future deductible amount, which creates a deferred tax asset.
- Premiums on life insurance on its officers, with Bear as the beneficiary
  > Premiums on a policy that names the company as beneficiary are never deductible. That is a permanent difference, which creates no deferred taxes.
- Vacation pay accrued at year-end, deductible when it is paid
  > The vacation pay is a book expense now and a tax deduction when paid, a future deductible amount, which creates a deferred tax asset.

A deferred tax liability arises from a temporary difference that will increase future taxable income. The unrealized gain on equity securities is in book income now but will be taxed only when Bear sells the securities, so it is a future taxable amount. The accrued loss and the vacation pay are expensed in the books before they are deducted, which creates deferred tax assets, and the life insurance premiums are a permanent difference.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00592">

At January 1, Year 2, Polar Co. had a deferred tax liability of \$21,000 for depreciation and a deferred tax asset of \$4,200 for warranty costs. At December 31, Year 2, its cumulative taxable difference from depreciation was \$150,000, and its warranty liability, deductible when paid, was \$30,000. Year 2 taxable income was \$600,000, and the enacted tax rate is 21% for all years. What amount should Polar report as total income tax expense for Year 2?

- [o] \$134,400
  > Current tax of \$126,000, plus the \$10,500 increase in the deferred tax liability, less the \$2,100 increase in the deferred tax asset.
- \$136,500
  > This adds the \$10,500 increase in the deferred tax liability but leaves out the \$2,100 increase in the deferred tax asset, which is a deferred tax benefit.
- \$138,600
  > This treats the increase in the deferred tax asset as an expense: \$126,000 + \$10,500 + \$2,100. A larger deferred tax asset means more future deductions, which reduces tax expense.
- \$151,200
  > This adds the year-end deferred tax balances (\$31,500 - \$6,300) instead of their changes. Deferred tax expense is the change in the balances during the year.

Current tax expense is \$600,000 × 21% = \$126,000. At year-end, the deferred tax liability is \$150,000 × 21% = \$31,500, up \$10,500, and the deferred tax asset is \$30,000 × 21% = \$6,300, up \$2,100. Deferred tax expense is \$10,500 - \$2,100 = \$8,400, and total income tax expense is \$126,000 + \$8,400 = \$134,400.

```journal
Dec 31, Year 2
Dr. Income tax expense[x] 134,400
Dr. Deferred tax asset[a] 2,100
    Cr. Income taxes payable[l] 126,000
    Cr. Deferred tax liability[l] 10,500
```

```drawing
id: FIG-FAR-01399
# Deferred expense is how far the balances moved
text: A table. Liability, January 1: $21,000; December 31: $31,500; Expense: $10,500. Asset, January 1: 4,200; December 31: 6,300; Expense: (2,100). Current tax, Expense: 126,000. Income tax expense, Expense: $134,400.
table | January 1 | December 31 | Expense
- Liability | $21,000 | $31,500 | $10,500
- Asset | 4,200 | 6,300 | (2,100)
- Current tax | | | 126,000
- (total) Income tax expense | | | $134,400
[phone]
table Year 2 | Expense
- Current tax | $126,000
- Liability: $21,000 to $31,500 | 10,500
- Asset: $4,200 to $6,300 | (2,100)
- (total) Income tax expense | $134,400
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00593">

Bear Co. had a federal net operating loss of \$400,000 in Year 1, its first year of operations. It has no other temporary differences, no carryback is available, and the tax rate is 21%. Based on its projections, Bear concludes that it is more likely than not that only \$250,000 of the loss carryforward will be used. What amount should Bear report as an income tax benefit for Year 1?

- \$31,500
  > This is the valuation allowance, the part of the deferred tax asset not expected to be realized. The benefit is the part that is expected to be realized.
- [o] \$52,500
  > The carryforward creates an \$84,000 deferred tax asset, reduced by a \$31,500 valuation allowance for the \$150,000 not expected to be used.
- \$84,000
  > This recognizes the full deferred tax asset. The part that is more likely than not to go unused must be reduced by a valuation allowance.
- \$115,500
  > This adds the valuation allowance to the benefit instead of deducting it: \$84,000 + \$31,500. The allowance reduces both the deferred tax asset and the benefit.

An NOL carryforward creates a deferred tax asset of \$400,000 × 21% = \$84,000. Only \$250,000 of the loss is more likely than not to be used, so Bear records a valuation allowance for the tax effect of the other \$150,000, \$31,500. The net deferred tax asset, and the income tax benefit, is \$84,000 - \$31,500 = \$52,500.

```journal
Dec 31, Year 1
Dr. Deferred tax asset[a] 84,000
    Cr. Valuation allowance[ca] 31,500
    Cr. Income tax benefit[cx] 52,500
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00594">

At December 31, Year 1, Grizzly Inc. had a deferred tax asset of \$50,000 for \$200,000 of deductible temporary differences. A law enacted in Year 2 lowers the tax rate from 25% to 20% for Year 3 and later years, when the differences, still \$200,000 at December 31, Year 2, will reverse. No valuation allowance is needed, and Year 2 taxable income is \$500,000. What amount should Grizzly report as total income tax expense for Year 2?

- \$110,000
  > This applies the new 20% rate to Year 2 taxable income (\$500,000 × 20% = \$100,000) and adds the \$10,000 of deferred tax expense. The lower rate takes effect in Year 3, so Year 2's current tax is still 25%.
- \$115,000
  > This treats the \$10,000 decrease in the deferred tax asset as a benefit: \$125,000 - \$10,000. A smaller deferred tax asset means smaller future tax savings, which adds to tax expense.
- \$125,000
  > This is current tax expense alone. Remeasuring the deferred tax asset at the new rate adds \$10,000 of deferred tax expense in Year 2, the period of enactment.
- [o] \$135,000
  > Current tax of \$125,000 plus \$10,000 of deferred tax expense from remeasuring the deferred tax asset at the newly enacted 20% rate.

Current tax expense is \$500,000 × 25% = \$125,000. The deductible differences will reverse when the 20% rate applies, so the deferred tax asset is remeasured to \$200,000 × 20% = \$40,000, a \$10,000 decrease. The whole effect of the rate change goes to income tax expense in Year 2, the period of enactment, so total income tax expense is \$125,000 + \$10,000 = \$135,000.

```drawing
id: FIG-FAR-01400
# A lower rate makes the same deductions worth less
text: Bars to compare. $200,000 of deductions at 25%: $50,000. $200,000 of deductions at 20%: $40,000 and $10,000 (Year 2 expense). Total expense is $125,000 + $10,000 = $135,000.
stack max=50000 $200,000 of deductions at 25%
- gray 50000 $50,000
stack max=50000 $200,000 of deductions at 20%
- gray 40000 $40,000
- (hatch) 10000 $10,000 ;; Year 2 expense
small Total expense is $125,000 + $10,000 = $135,000.
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00595">

On its Year 1 tax return, Kodiak Corp. took a deduction that reduced its income taxes by \$80,000. Based on the position's technical merits, Kodiak estimates only a 40% likelihood that it would be sustained if examined, but its tax advisers think it unlikely ever to be challenged. The tax rate is 21%. What amount should Kodiak report as a liability for unrecognized tax benefits at December 31, Year 1?

- \$0
  > This relies on the low chance of an examination. The recognition test assumes the tax authority will examine the position with full knowledge of all relevant information.
- \$16,800
  > This multiplies the benefit by the tax rate. The \$80,000 is already a reduction in tax, so it is the amount at stake.
- \$48,000
  > This splits the benefit by the 40% likelihood of success, recognizing \$32,000. A position that fails the more-likely-than-not test gets no benefit at all.
- [o] \$80,000
  > A 40% likelihood fails the more-likely-than-not threshold, so Kodiak recognizes none of the benefit and records a liability for all \$80,000 it claimed.

Recognition comes first: a tax benefit is recognized only if the position is more likely than not to be sustained on examination, based on its technical merits, assuming the tax authority examines it with full knowledge of all relevant information. A 40% likelihood fails that test, so Kodiak recognizes none of the benefit, and the measurement step is never reached. The full \$80,000 claimed on the return is a liability for unrecognized tax benefits.

```journal
Dec 31, Year 1
Dr. Income tax expense[x] 80,000
    Cr. Liability for unrecognized tax benefits[l] 80,000
```

```drawing
id: FIG-FAR-01401
# The position fails the first test, so nothing counts
text: Bars to compare. Kodiak's chance: 40% and 50%. Benefit claimed: $80,000: All $80,000 is a liability.
stack max=100 Kodiak's chance
- gray 40 40%
- (mark) 50 50%
stack max=100 Benefit claimed: $80,000
- green 100 All $80,000 is a liability
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00596">

At December 31, Year 2, Polar Co. had the following deferred tax balances:

| Item | Amount |
|---|---:|
| Federal deferred tax liability, depreciation | \$150,000 |
| Federal deferred tax asset, warranty liability and loss carryforward | 60,000 |
| Valuation allowance on the federal deferred tax asset | 20,000 |
| State deferred tax asset, warranty liability | 10,000 |

What amount should Polar report as a deferred tax liability in its December 31, Year 2, balance sheet?

- \$90,000
  > This nets the federal deferred tax asset at its gross amount. The valuation allowance reduces the asset to \$40,000, and only that net amount offsets the liability.
- \$100,000
  > This also nets the state deferred tax asset against the federal liability. Deferred tax balances of different tax jurisdictions are not offset.
- [o] \$110,000
  > The federal liability of \$150,000, less the federal asset net of its allowance, \$40,000. The state asset is reported separately.
- \$150,000
  > This reports the federal liability gross. Within one tax-paying component and jurisdiction, deferred tax assets, net of their valuation allowance, and deferred tax liabilities are offset.

All deferred tax balances are noncurrent and are netted within each tax-paying component and jurisdiction. The federal asset, net of its valuation allowance, is \$60,000 - \$20,000 = \$40,000, so the federal balances net to a \$110,000 deferred tax liability. The \$10,000 state deferred tax asset belongs to another jurisdiction, so Polar reports it separately, as a noncurrent deferred tax asset.

</MultipleChoice>
