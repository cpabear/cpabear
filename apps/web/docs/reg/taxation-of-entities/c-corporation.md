---
uid: reg-c-corporation
description: "C corporation tax: taxable income, the dividends-received deduction, NOLs, credits, and formation. Free REG chapter with practice questions."
---

# C Corporation

<Picture name="office" />

A **C corporation** is a separate legal and taxable entity. It pays tax on its own income at a flat 21% rate, and its shareholders are taxed again when profits are distributed as dividends. For REG, the core skill is computing a C corporation's taxable income: the deductions with special limits, the treatment of capital losses and NOLs, the dividends-received deduction, and the credits that reduce the tax. This chapter covers those computations first, then the tax, credits, and estimated payments, and closes with a brief look at distributions and other corporate topics that are tested mainly in TCP.

## Core legal and tax profile {/* #core-legal-and-tax-profile */}

- **Owners:** Shareholders, with no limit on number or type.
- **Liability:** Shareholders generally have limited liability.
- **Federal return:** **Form 1120**, due the 15th day of the 4th month after year end (April 15 for a calendar-year corporation). Filing **Form 7004** grants an automatic **6-month extension** to file (to October 15 for a calendar-year corporation), but it does **not** extend the time to pay tax due.
- **Tax character:** Entity-level tax, with a second level of tax when shareholders receive dividends.

---

## Computing taxable income {/* #computing-taxable-income */}

### The basic formula {/* #the-basic-formula */}

A corporation's taxable income follows the same broad pattern as an individual's, but with corporate rules for many items:

| Step | Description |
|------|-------------|
| Gross income | Sales, services, dividends, interest, rents, royalties, and gains |
| Less: Cost of goods sold | The cost of the goods sold during the year |
| **Gross profit** | |
| Less: Ordinary deductions | Compensation, rent, depreciation, repairs, bad debts, interest, taxes, charitable contributions, and so on |
| **Taxable income before special deductions** | |
| Less: Special deductions | The dividends-received deduction and the NOL deduction |
| **Taxable income** | Taxed at 21% |

A C corporation must use the **accrual method** unless it meets the small business **gross receipts test**: average annual gross receipts for the prior three years at or below a threshold that is indexed for inflation (\$32 million for 2026, \$33 million for 2027). Inventory may be valued using FIFO, LIFO, average cost, or specific identification. A corporation that uses LIFO for tax must also use it in its financial statements (the **LIFO conformity rule**).

<MultipleChoice id="MCQ-REG-00742">

Polar Co., a calendar-year C corporation that is not a tax shelter, had gross receipts of \$22 million in 2023, \$30 million in 2024, and \$41 million in 2025. The gross receipts threshold for 2026 is \$32 million. Which of the following overall methods of accounting may Polar use for 2026?

- Only the accrual method, because its 2025 receipts exceed \$32 million
  > The test looks at average annual gross receipts for the three prior years, not at the latest year alone. One year above the threshold does not fail the test.
- Only the accrual method, because it is a C corporation
  > A C corporation must use the accrual method only if it fails the gross receipts test. A corporation at or below the threshold may use the cash method.
- Only the cash method, because its average receipts are \$32 million or less
  > Passing the gross receipts test permits the cash method but does not require it. Polar may also use the accrual method.
- [o] Either method, because its average receipts are \$32 million or less
  > Average annual gross receipts for 2023 through 2025 are (\$22 + \$30 + \$41) million ÷ 3 = \$31 million, at or below the \$32 million threshold, so Polar may use the cash method or the accrual method.

A C corporation must use the accrual method unless it meets the gross receipts test: average annual gross receipts for the three tax years before the current year at or below the indexed threshold. Polar's average is \$93 million ÷ 3 = \$31 million, under the \$32 million threshold for 2026, so it is free to use the cash method, although nothing stops it from using the accrual method. The \$41 million in 2025 alone does not decide the test.

</MultipleChoice>

### Compensation {/* #compensation */}

<Picture name="boss" />

Compensation is deductible if it is **reasonable** in amount and paid for services actually performed. Three limits are commonly tested:

- **Public company pay over \$1 million.** A publicly held corporation cannot deduct more than \$1,000,000 a year of pay to a **covered employee**: the CEO, the CFO, the three other highest-paid officers, and anyone who was a covered employee in any year after 2016. Starting in 2026, pay from every member of the corporation's controlled group counts toward the limit. For tax years beginning after 2026, the next five highest-paid employees are added. Unlike the others, those five are picked again each year and do not stay covered. That change is expected to be eligible for testing starting July 1, 2027.
- **Accrued bonuses.** An accrual-method corporation may deduct a bonus accrued at year end only if it is paid within **2½ months** after the year ends. If Bear Co. accrues a \$50,000 bonus for a vice president on December 31, 2026, it must pay the bonus by **March 15, 2027** to deduct it for 2026.
- **Related parties.** An accrual-method corporation cannot deduct an amount owed to a related cash-method person, such as a shareholder who owns more than 50% of the stock, until the year that person includes it in income.

<RealExample logos="netflix" title="Bonuses that became salary">

<Picture name="movie-night" />

The \$1 million limit covers bonuses as well as salary. Bonuses tied to performance used to be exempt, and Netflix had built its cash bonus plan around that exemption. The tax reform of December 2017 ended it. The same month, Netflix [announced](https://www.sec.gov/Archives/edgar/data/1065280/000106528017000281/nflx2018.htm) that all cash pay for its top executives in 2018 would be salary. Calling part of the pay a bonus no longer saved the deduction.

</RealExample>

Compensation that the IRS finds **unreasonably high** for a shareholder-employee is recharacterized as a nondeductible **dividend**.

<MultipleChoice id="MCQ-REG-00743">

Bear Co., an accrual-method, calendar-year C corporation that is not publicly held, accrues the following bonuses on December 31, 2026, for services performed during 2026:

| Employee | Bonus | Date paid |
|---|---:|---|
| Vice president of sales, who owns no Bear stock | \$60,000 | March 10, 2027 |
| President, a cash-method individual who owns 60% of Bear's stock | 40,000 | February 5, 2027 |
| Plant manager, who owns 2% of Bear's stock | 25,000 | April 20, 2027 |

What amount of these bonuses may Bear deduct for 2026?

- [o] \$60,000
  > Only the vice president's bonus is both paid within 2½ months after year end and owed to an unrelated person. The other two are deductible in 2027.
- \$85,000
  > This also deducts the plant manager's bonus, which was paid on April 20, after the March 15, 2027 deadline. A bonus paid later than 2½ months after year end is deductible when paid.
- \$100,000
  > This also deducts the president's bonus. The president owns more than 50% of the stock and uses the cash method, so Bear deducts it only in 2027, when the president includes it in income.
- \$125,000
  > This deducts every accrued bonus. An accrued bonus is deductible for 2026 only if it is paid by March 15, 2027, and is not owed to a related cash-method person.

An accrual-method corporation deducts a year-end bonus in the year accrued only if it pays the bonus within 2½ months after the year ends, here by March 15, 2027. The vice president's bonus passes, but the plant manager's, paid in April, is deductible in 2027. The president's bonus was paid in time, but the president owns more than 50% of the stock and uses the cash method, so the related-party rule defers Bear's deduction until 2027, when the president reports the income. Bear deducts \$60,000 for 2026.

```drawing
id: FIG-REG-01030
# In time for everyone but the plant manager
text: A timeline. December 31: Accrued. February 5: President: still waits for 2027. March 10: Vice president: $60,000 in 2026. March 15: The last day. April 20: Plant manager: 2027. The president owns 60%, so Bear deducts when the president reports the pay.
timeline 0..110 pad=40
- 0 w=300 December 31 ;; Accrued
- 36 ^ w=420 February 5 ;; President: still waits for 2027
- 69 ^ w=480 March 10 ;; __Vice president: $60,000 in 2026__
- 74 w=360 March 15 ;; The last day
- 110 w=340 April 20 ;; Plant manager: 2027
small The president owns 60%, so Bear deducts when the president reports the pay.
```

</MultipleChoice>

### Bad debts {/* #bad-debts */}

For tax purposes, a corporation deducts a bad debt only when a specific receivable becomes **wholly or partially worthless** (the direct write-off method). The GAAP allowance method is not allowed for tax, which makes bad debts one of the most common book-tax differences.

> **Example:** Polar Co. has \$200,000 of accounts receivable at year end and records a \$12,000 allowance for doubtful accounts on its books. For tax, it may deduct only the \$3,500 receivable from Den Corp. that it determined was uncollectible during the year.

<MultipleChoice id="MCQ-REG-00744">

Polar Co., an accrual-method, calendar-year C corporation, uses the allowance method for its books and records \$19,000 of bad debt expense for 2026. During the year it wrote off the entire \$10,000 account of Honey Foods Inc., which went bankrupt. It also determined that \$3,000 of Cub Co.'s \$8,000 account was uncollectible and charged that part off, and it expects to collect the rest. What amount may Polar deduct as bad debts on its 2026 tax return?

- \$10,000
  > This deducts only the wholly worthless account. A business debt that is partially worthless is deductible to the extent it is charged off during the year.
- [o] \$13,000
  > Polar deducts the \$10,000 account it wrote off as wholly worthless and the \$3,000 it charged off as partially worthless.
- \$18,000
  > This deducts all of Cub's \$8,000 account. A partially worthless debt is deductible only to the extent it is charged off, and Polar expects to collect \$5,000.
- \$19,000
  > This deducts the book expense, which includes an estimate of future write-offs. The allowance method is not allowed for tax.

For tax, bad debts are deducted under the direct write-off method, when a specific receivable becomes wholly or partially worthless. The Honey Foods account is wholly worthless, so all \$10,000 is deductible, and the \$3,000 of Cub's account that Polar charged off is deductible as a partially worthless debt: \$10,000 + \$3,000 = \$13,000. The other \$6,000 of book expense is the increase in the allowance, an estimate that is not deductible. Polar adds it back on Schedule M-1, and the difference reverses when specific accounts are written off.

</MultipleChoice>

#### Worthless stock and bonds {/* #worthless-stock-and-bonds */}

<Picture name="share-drop" />

The bad debt deduction covers loans and receivables. When the asset that becomes worthless is a **security** (stock, or a bond or note issued by a corporation in registered form or with interest coupons), the rules for capital assets apply instead. A security held as a capital asset that becomes wholly worthless during the year is treated as sold for \$0 on the **last day** of the tax year, so the loss is a capital loss, usable only against capital gains, with the holding period running to year end. A security that is only partly worthless produces no deduction until it is sold or becomes wholly worthless.

Corporations have one important exception. Stock or securities of an **affiliated** corporation, one in which the taxpayer owns at least 80% of the voting power and value and that earns more than 90% of its gross receipts from sources other than passive income such as interest, dividends, rents, and royalties, produce an **ordinary** loss when they become worthless. A parent that writes off a failed operating subsidiary therefore deducts the loss in full, while a corporation that holds a small stake as an investment has a capital loss.

```drawing
id: FIG-REG-00241
# When a worthless subsidiary is an ordinary loss
text: Two questions, in order. Does the parent own at least 80% of the votes and the value? If not, the loss is a capital loss. Are over 90% of the subsidiary's receipts other than passive income? If not, it is a capital loss. If both answers are yes, the loss is ordinary.
slide: reg/11.9/stock/3
fork
- Does the parent own at least 80% // of the votes and the value? | No > Capital loss
- Are over 90% of the subsidiary's receipts // other than passive income? | No > Capital loss
- (end) Ordinary loss
```

> **Example:** Polar Co. has a \$40,000 receivable from Den Corp., a customer, and also owns 10% of Den's stock, with a basis of \$25,000. Den fails in 2026, and both become worthless. Polar deducts the \$40,000 receivable as an ordinary bad debt. The stock is a \$25,000 capital loss as of December 31, 2026, deductible only against capital gains and otherwise carried back 3 years and forward 5.

<MultipleChoice id="MCQ-REG-00745">

In 2026, Panda Industries, a calendar-year C corporation, writes off a \$50,000 receivable from a customer that went bankrupt. Stock that Panda bought as an investment four years ago, 5% of the shares of Den Corp., with a basis of \$30,000, also becomes worthless in 2026. Panda's only other capital transaction for 2026 is a \$10,000 capital gain on the sale of other stock. By how much do the receivable and the Den stock reduce Panda's 2026 taxable income?

- \$50,000
  > This allows nothing for the stock until it is sold. Stock that becomes wholly worthless is treated as sold on the last day of the year, so its loss is a 2026 capital loss that offsets the \$10,000 capital gain.
- [o] \$60,000
  > The receivable is an ordinary bad debt of \$50,000, and the worthless stock is a capital loss that offsets the \$10,000 capital gain. The other \$20,000 of capital loss is carried back.
- \$63,000
  > This deducts \$3,000 of the excess capital loss against ordinary income, the allowance an individual gets. A corporation's capital losses offset only capital gains.
- \$80,000
  > This treats the worthless stock like a bad debt. Stock is a capital asset, so its loss is capital; Panda owns only 5% of Den, far short of the 80% needed for an ordinary loss.

The receivable is a business bad debt, deductible in full as an ordinary deduction when it becomes worthless: \$50,000. The Den stock is a capital asset, so its worthlessness produces a capital loss, treated as a sale on December 31, 2026. A corporation's capital losses offset only capital gains, so \$10,000 of it offsets the gain, and the remaining \$20,000 net capital loss is carried back 3 years and then forward 5. Together the two items reduce taxable income by \$60,000.

```drawing
id: FIG-REG-01031
# A bad debt has no cap, and a capital loss does
text: Bars to compare. The customer's receivable: $50,000: $50,000 (ordinary deduction). The Den stock: $30,000: $10,000 (against the gain) and $20,000 (carried to other years).
stack max=50000 The customer's receivable: $50,000
- green 50000 $50,000 ;; Ordinary deduction
stack max=50000 The Den stock: $30,000
- green 10000 $10,000 ;; Against the gain
- (hatch) 20000 $20,000 ;; Carried to other years
```

</MultipleChoice>

### Business interest expense limitation {/* #business-interest-expense-limitation */}

Under **Section 163(j)**, a corporation's deduction for business interest expense is limited to:

$$
\text{Deductible Business Interest} = \text{Business Interest Income} + 30\% \times \text{Adjusted Taxable Income (ATI)}
$$

<Picture name="loan" />

**ATI** is taxable income computed **without** business interest expense and income, NOL deductions, and, for tax years beginning after 2024 (restored by OBBBA), **depreciation, amortization, and depletion**. Adding back depreciation and amortization returns ATI to roughly EBITDA rather than EBIT. Interest disallowed in one year carries forward **indefinitely**. Corporations that meet the three-year average gross receipts test (**\$32,000,000** or less for 2026; **\$33,000,000** or less for 2027) are exempt from Section 163(j).

> **Example:** Panda Industries has \$500,000 of business interest expense, \$20,000 of business interest income, and ATI of \$1,200,000, computed before \$300,000 of depreciation. The limit is \$20,000 + (30% × \$1,200,000) = **\$380,000**, and the remaining \$120,000 carries forward. Because ATI is computed before depreciation, the \$300,000 of depreciation does not reduce the limit.

<RealExample logos="amc" title="Disallowed interest piling up">

Heavily leveraged companies can build up large interest carryforwards under Section 163(j). In its 2025 Form 10-K, AMC Entertainment reported deferred tax assets for disallowed business interest carryforwards of \$663 million at the end of 2024, rising to \$785 million at the end of 2025. That figure represents the potential future tax benefit, not the underlying interest expense itself, and the company can realize it only in future years with enough ATI room under the 30% limit.

</RealExample>

<MultipleChoice id="MCQ-REG-00746">

Grizzly Inc., a C corporation, has average annual gross receipts of \$90 million for the prior three years; the small business threshold for 2026 is \$32 million. Its 2026 taxable income before \$400,000 of business interest expense is \$710,000, which includes \$10,000 of business interest income and is after \$300,000 of depreciation. It has no NOL or disallowed interest carryforward. What amount of business interest expense may Grizzly deduct for 2026?

- \$220,000
  > This computes ATI without adding back depreciation, the rule for 2022 through 2024: \$10,000 + 30% × \$700,000 = \$220,000. For tax years beginning after 2024, ATI is again computed before depreciation, amortization, and depletion.
- [o] \$310,000
  > ATI is \$710,000 - \$10,000 + \$300,000 = \$1,000,000. The limit is the \$10,000 of business interest income plus 30% × \$1,000,000, or \$310,000.
- \$313,000
  > This leaves the \$10,000 of business interest income in ATI and then adds it again to the limit. ATI excludes business interest income, which enters the limit only once.
- \$400,000
  > This deducts all the interest. The small business exemption applies only when average gross receipts are at or below the threshold, and Grizzly's \$90 million is well above it.

Grizzly is not a small business, so Section 163(j) applies. ATI is taxable income computed without business interest expense or income and before depreciation: \$710,000 - \$10,000 + \$300,000 = \$1,000,000. The deduction is limited to business interest income plus 30% of ATI: \$10,000 + \$300,000 = \$310,000. The other \$90,000 carries forward indefinitely.

```drawing
id: FIG-REG-01032
# Interest income counts in full, and ATI at 30%
text: Bars to compare. The limit: $310,000: $300,000 (30% of ATI, after $10,000 of interest income). Interest expense: $400,000: $310,000 (deducted) and $90,000 (carried).
stack max=400000 The limit: $310,000
- dark 10000
- gray 300000 $300,000 ;; 30% of ATI, after $10,000 of interest income
stack max=400000 Interest expense: $400,000
- green 310000 $310,000 ;; Deducted
- (hatch) 90000 $90,000 ;; Carried
```

</MultipleChoice>

### Charitable contributions {/* #charitable-contributions */}

A corporation may deduct charitable contributions up to **10%** of its taxable income computed **before** the charitable deduction, the dividends-received deduction, and any NOL or capital loss carryback. Beginning in 2026, the One Big Beautiful Bill Act (OBBBA) adds a **1% floor**: contributions are deductible only to the extent they exceed 1% of that same taxable income and do not exceed the 10% cap. Only the contributions between 1% and 10% of modified taxable income are deductible, so the deduction can be no more than 9% of it. That is how the staff of the Joint Committee on Taxation explains the provision, and this book follows it, though the staff has said a technical correction may be needed to make the statute say so clearly, and some practitioners read the statute to allow up to 10% once contributions reach 11%.

| Rule | Detail |
|------|--------|
| Base | **Modified taxable income**: before the charitable deduction, the DRD, and any NOL or capital loss **carryback**, but after any **carryforward** (see [An NOL carryforward and the charitable limit](#an-nol-carryforward-and-the-charitable-limit)) |
| Floor | Contributions are deductible only above **1%** of modified taxable income (from 2026) |
| Cap | Contributions above **10%** of modified taxable income are not deductible this year, so with the floor the deduction is at most **9%** (from 2026) |
| Carryforward | Contributions over the cap carry forward **5 years**. Amounts disallowed by the 1% floor carry forward only from a year in which the 10% cap was also exceeded |
| Carryback | Not allowed |
| Accrual-method timing | A contribution authorized by the board during the year may be deducted that year if it is paid by the **15th day of the 4th month** after year end |

> **Example:** In 2026, Kodiak Inc. has modified taxable income of \$800,000 and gives \$50,000 to charity. The floor is 1% × \$800,000 = \$8,000, and the cap is 10% × \$800,000 = \$80,000. Kodiak deducts \$50,000 - \$8,000 = **\$42,000**. Because its contributions did not exceed the cap, the \$8,000 below the floor does not carry forward; it is a permanent book-tax difference.

<Picture name="donation-jar" />

What happens to the first \$8,000 depends on how large the gift is. If Kodiak gave only \$5,000, the whole gift would be under the floor, and lost for good. If it gave \$100,000, it would deduct the \$72,000 between the floor and the cap and carry forward the other \$28,000. That is the \$20,000 over the cap and the \$8,000 under the floor, which is not lost this time, because the gift went over the cap.

```drawing
id: FIG-REG-00242
# Three gifts, one floor, and one cap
text: Three gifts by Kodiak against a floor of $8,000 and a cap of $80,000. A gift of $5,000 is all under the floor and is lost. A gift of $50,000 gives a deduction of $42,000, and $8,000 is lost. A gift of $100,000 gives a deduction of $72,000, and $28,000 carries forward: $8,000 under the floor and $20,000 over the cap.
slide: reg/11.6/over/3
svg h=560
<text x="0" y="36" font-weight="500">Gift</text><text x="308" y="36" text-anchor="middle" font-weight="500">Floor: $8,000</text><text x="1010" y="36" text-anchor="middle" font-weight="500">Cap: $80,000</text><path d="M308 56V540" fill="none" stroke="var(--text)" stroke-width="4" stroke-dasharray="14 10" /><path d="M1010 56V540" fill="none" stroke="var(--text)" stroke-width="4" stroke-dasharray="14 10" />
<g><text x="0" y="152">$5,000</text></g><bar x="230" y="110" width="49" class="hatch" /><g><text x="1250" y="130">No deduction</text><text class="ax" x="1250" y="178">$5,000 lost</text></g>
<g><text x="0" y="312">$50,000</text></g><bar x="230" y="270" width="66" class="hatch" /><bar x="320" y="270" width="397" class="green" /><g><text x="1250" y="290">$42,000 deducted</text><text class="ax" x="1250" y="338">$8,000 lost</text></g>
<g><text x="0" y="472">$100,000</text></g><bar x="230" y="430" width="66" class="gray" /><bar x="320" y="430" width="678" class="green" /><bar x="1022" y="430" width="183" class="gray" /><g><text x="1250" y="450">$72,000 deducted</text><text class="ax" x="1250" y="498">$28,000 carried forward</text></g>
[phone]
svg h=930
<text x="0" y="36" font-weight="500">Floor: $8,000</text><text x="620" y="36" text-anchor="middle" font-weight="500">Cap: $80,000</text>
<g><text x="0" y="142">Gift of $5,000</text><path d="M62 162V278M620 162V278" fill="none" stroke="var(--text)" stroke-width="4" stroke-dasharray="14 10" /><bar x="0" y="180" width="39" class="hatch" /><text class="ax" x="0" y="320">All of it lost</text></g>
<g><text x="0" y="444">Gift of $50,000</text><path d="M62 464V580M620 464V580" fill="none" stroke="var(--text)" stroke-width="4" stroke-dasharray="14 10" /><bar x="0" y="482" width="50" class="hatch" /><bar x="74" y="482" width="314" class="green" /><text class="ax" x="0" y="622">$42,000 deducted, $8,000 lost</text></g>
<g><text x="0" y="746">Gift of $100,000</text><path d="M62 766V882M620 766V882" fill="none" stroke="var(--text)" stroke-width="4" stroke-dasharray="14 10" /><bar x="0" y="784" width="50" class="gray" /><bar x="74" y="784" width="534" class="green" /><bar x="632" y="784" width="143" class="gray" /><text class="ax" x="0" y="924">$72,000 deducted, $28,000 carried forward</text></g>
```

For many large companies, the floor matters more than the cap. CECP, an association of large companies, surveyed 152 of them about their giving in 2025, the year before the floor began. For the company in the middle, the gifts that could be deducted came to an estimated 0.39% of pre-tax profit. At that year's levels, [CECP said](https://www.3blmedia.com/news/cecps-giving-numbersr-2026-edition-finds-corporate-giving-holding-steady-despite-most), roughly 4 in 5 of the companies would get no deduction at all. The comparison is a rough one, since the floor is measured on taxable income, not on profit in the books.

<MultipleChoice id="MCQ-REG-00747">

Polar Co., an accrual-method, calendar-year C corporation, has 2026 taxable income of \$600,000 before the charitable deduction. It received no dividends and has no NOL or capital loss carryback. During 2026 it paid \$35,000 of cash to public charities. On December 20, 2026, its board authorized a further \$10,000 gift to a university, which Polar paid on May 3, 2027. What amount may Polar deduct as charitable contributions for 2026?

- [o] \$29,000
  > Only the \$35,000 paid in 2026 counts, and it is deductible above the 1% floor: \$35,000 - (1% × \$600,000) = \$29,000, well under the \$60,000 cap.
- \$32,000
  > This subtracts a 0.5% floor (\$3,000), the floor for individuals who itemize. A corporation's floor is 1% of its modified taxable income.
- \$35,000
  > This ignores the 1% floor that applies to corporations starting in 2026. Contributions are deductible only to the extent they exceed 1% of modified taxable income.
- \$39,000
  > This includes the \$10,000 gift the board authorized in December. An accrual-method corporation may deduct it in 2026 only if it is paid by April 15, 2027, the 15th day of the 4th month after year end; Polar paid it in May.

Count only the contributions deductible in 2026: the \$35,000 paid during the year. The \$10,000 authorized in December was paid after April 15, 2027, so it is a 2027 contribution. The floor is 1% × \$600,000 = \$6,000 and the cap is 10% × \$600,000 = \$60,000, so Polar deducts \$35,000 - \$6,000 = \$29,000. Because its contributions did not exceed the cap, the \$6,000 below the floor does not carry forward.

```drawing
id: FIG-REG-01033
# A piece lost at the floor, and a gift paid too late
text: A bar. Cash that Polar gave or promised: $45,000: $6,000 (floor), $29,000 (deducted for 2026) and $10,000 (paid in May: 2027).
stack max=45000 Cash that Polar gave or promised: $45,000
- (hatch) 6000 $6,000 ;; Floor
- green 29000 $29,000 ;; Deducted for 2026
- gray 10000 $10,000 ;; Paid in May: 2027
```

</MultipleChoice>

#### Contributions of property {/* #contributions-of-property */}

When a corporation gives property rather than cash, the first step is to measure the contribution, before the floor and the cap apply. The measure depends on what a sale of the property would have produced. **Ordinary income property**, such as inventory or a capital asset held one year or less, counts at its **basis** (or its fair market value, if lower), because a sale would have produced ordinary income or short-term gain. **Long-term capital gain property**, such as stock held more than a year, counts at its full **fair market value**, so the appreciation is deducted without ever being taxed. Two kinds of gifts of such property count only at basis: tangible personal property, such as a painting, that the charity puts to a use unrelated to its exempt purpose, and property other than publicly traded stock given to a private nonoperating foundation.

```drawing
id: FIG-REG-00243
# What a gift of property counts for
text: Four gifts of property. Inventory counts at its basis, or its value if that is lower. Stock held for over a year counts at its full value. A painting that the charity puts to an unrelated use counts at its basis. So does property for a private nonoperating foundation, unless it is publicly traded stock.
slide: reg/11.6/property/2
cards h=200
- ![shop] Inventory ;; Its basis, or its value if that is lower
- ![share-price] Stock held for // over a year ;; __Its full value__
- ![painting-sale] A painting put to // an unrelated use ;; Its basis
- ![foundation-grant] A gift to a private // nonoperating // foundation ;; Its basis, unless it is publicly traded stock
```

<Picture name="soup-table" />

C corporations get one more rule. Inventory given to a public charity that uses it solely for the care of the ill, the needy, or infants, with a written statement from the charity confirming that use, qualifies for an **enhanced** amount: basis plus half of the appreciation, but never more than twice the basis. Only C corporations may use this rule for general inventory.

> **Example:** Panda Industries gives new blankets from its inventory, with a basis of \$12,000 and a fair market value of \$20,000, to a homeless shelter that is a public charity and gives them to people in need.
>
> - **Basis plus half of the appreciation:** \$12,000 + ½ × \$8,000 = \$16,000
> - **Ceiling, twice the basis:** 2 × \$12,000 = \$24,000
> - **Contribution:** **\$16,000**, because it is under the ceiling
>
> Had Panda given the blankets to an art museum to sell in its gift shop, the contribution would be only the \$12,000 basis.

<MultipleChoice id="MCQ-REG-00748">

In 2026, Polar Co., a C corporation, makes three gifts to public charities: furniture from its inventory (basis \$20,000; fair market value \$35,000) to a library for its reading rooms, publicly traded stock held three years (basis \$10,000; fair market value \$50,000) to a university, and publicly traded stock held eight months (basis \$15,000; fair market value \$25,000) to a hospital. What is the amount of Polar's 2026 charitable contributions before the 1% floor and the 10% cap?

- [o] \$85,000
  > The inventory and the stock held eight months count at basis (\$20,000 + \$15,000), and the stock held three years counts at its \$50,000 fair market value.
- \$92,500
  > This gives the furniture the enhanced amount (\$20,000 + ½ × \$15,000 = \$27,500). That rule is only for inventory used to care for the ill, the needy, or infants, and a library's reading rooms do not qualify.
- \$95,000
  > This counts the stock held eight months at fair market value. Stock held one year or less is ordinary income property, which counts at basis.
- \$110,000
  > This counts every gift at fair market value. Only long-term capital gain property counts at fair market value; inventory and short-term stock count at basis.

The amount of a property contribution depends on what a sale would have produced. The furniture is inventory, so it counts at its \$20,000 basis; the enhanced amount does not apply, because the library does not use it for the care of the ill, the needy, or infants. The stock held three years is long-term capital gain property and counts at its \$50,000 fair market value. The stock held eight months would have produced short-term gain, so it counts at its \$15,000 basis. The total, \$85,000, is then subject to the 1% floor and the 10% cap.

```drawing
id: FIG-REG-01034
# Only the stock held for years counts at its value
text: A table. Furniture from inventory, Basis: $20,000; Value: $35,000. Stock held three years, Basis: 10,000; Value: $50,000. Stock held eight months, Basis: $15,000; Value: 25,000. The highlighted amounts add up to $85,000.
table Gift | Basis | Value
- Furniture from inventory | __$20,000__ | $35,000
- Stock held three years | 10,000 | __$50,000__
- Stock held eight months | __$15,000__ | 25,000
small The highlighted amounts add up to $85,000.
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00749">

Bear Co., a calendar-year C corporation that manufactures outerwear, gives new winter coats from its inventory to a homeless shelter that is a public charity. The shelter gives the coats to people in need, and Bear receives the written statement the rules require. The coats have a basis of \$10,000 and a fair market value of \$50,000. What is the amount of Bear's contribution of the coats, before the 1% floor and the 10% cap?

- \$10,000
  > This uses basis, the usual rule for inventory. Inventory a C corporation gives for the care of the needy qualifies for the enhanced amount.
- [o] \$20,000
  > Basis plus half the appreciation is \$10,000 + ½ × \$40,000 = \$30,000, which is limited to twice the basis, \$20,000.
- \$30,000
  > This leaves out the ceiling. The enhanced amount can never exceed twice the property's basis.
- \$50,000
  > This uses fair market value. Even under the enhanced rule, a corporation counts at most basis plus half the appreciation, and never more than twice its basis.

Inventory normally counts at basis, but a C corporation's gift of inventory to a public charity that uses it solely for the care of the ill, the needy, or infants counts at basis plus half of the appreciation, limited to twice basis. For Bear's coats, basis plus half the appreciation is \$10,000 + ½ × (\$50,000 - \$10,000) = \$30,000, and twice basis is \$20,000, so the contribution is \$20,000. It is then subject to the 1% floor and the 10% cap along with Bear's other contributions.

```drawing
id: FIG-REG-01035
# Bear gets the lower of two amounts
text: Bars to compare. Basis and half of the appreciation: $30,000: $10,000 (basis) and $20,000 (half of $40,000). Twice the basis: $20,000 (the contribution).
stack max=30000 Basis and half of the appreciation: $30,000
- gray 10000 $10,000 ;; Basis
- gray 20000 $20,000 ;; Half of $40,000
stack max=30000 Twice the basis
- green 20000 $20,000 ;; The contribution
```

</MultipleChoice>

### Capital gains and losses {/* #capital-gains-and-losses */}

| Rule | C Corporation Treatment |
|------|------------------------|
| Rate on capital gains | Taxed at the regular **21%** rate; no preferential rate |
| Net capital loss | **Cannot** offset ordinary income (no \$3,000 allowance) |
| Carryback | **3 years** |
| Carryforward | **5 years** |
| Character when carried | Always a **short-term** capital loss |

The carryback is mandatory: a corporation cannot elect to skip it, and the loss goes first to the earliest of the 3 prior years.

> **Example:** Bear Co. has \$600,000 of ordinary income and a \$45,000 net capital loss in 2026. It cannot deduct any of the capital loss this year. It carries the loss back to offset capital gains in 2023, 2024, and 2025, in that order, and carries any loss still unused forward to offset capital gains through 2031.

<MultipleChoice id="MCQ-REG-00750">

Polar Co., a calendar-year C corporation, has a \$45,000 net capital loss in 2026, all from selling stock it had held as an investment for three years. It had net capital gains of \$10,000 in 2023, \$5,000 in 2024, and \$20,000 in 2025, ordinary taxable income in each of those years, and no other capital loss carryovers. What amount of capital loss does Polar carry forward to 2027, and what is its character, respectively?

- \$10,000; long-term
  > The amount is right, but a corporation's capital loss carryover is always treated as short-term, whatever its original character.
- [o] \$10,000; short-term
  > The loss is carried back to 2023, 2024, and 2025, absorbing \$35,000 of capital gains. The remaining \$10,000 carries forward as a short-term capital loss.
- \$25,000; short-term
  > This carries the loss back only to 2025. A corporation's net capital loss is carried back to each of the 3 prior years, starting with the earliest.
- \$45,000; long-term
  > This treats Polar like an individual, who carries a net capital loss forward only. A corporation must carry it back 3 years first, and any carryover is short-term.

A corporation cannot deduct a net capital loss against ordinary income. It must carry the loss back 3 years, to the earliest year first, and then forward 5 years, and the carried loss is always short-term. Polar's \$45,000 loss offsets the \$10,000 of 2023 gains, the \$5,000 of 2024 gains, and the \$20,000 of 2025 gains, producing refunds for those years. The remaining \$10,000 carries forward as a short-term capital loss and is available against capital gains through 2031.

```drawing
id: FIG-REG-01036
# The loss goes to the oldest year first
text: A bar. Polar's capital loss of 2026: $45,000: $10,000 (2023), $5,000 (2024), $20,000 (2025) and $10,000 (2027 and on).
stack max=45000 Polar's capital loss of 2026: $45,000
- gray 10000 $10,000 ;; 2023
- gray 5000 $5,000 ;; 2024
- gray 20000 $20,000 ;; 2025
- green 10000 $10,000 ;; 2027 and on
```

</MultipleChoice>

### Dividends-received deduction {/* #dividends-received-deduction */}

A corporation that receives dividends from a domestic corporation may deduct part of them, which keeps corporate profits from being taxed three or more times as they move between corporations. The percentage depends on the recipient's ownership:

| Ownership of the Paying Corporation | DRD |
|---------------------|---------------|
| Less than 20% | **50%** |
| 20% to less than 80% | **65%** |
| 80% or more (affiliated group) | **100%** |

<RealExample logos="berkshire-hathaway, coca-cola" title="One owner, above and below 20%">

<Picture name="stake" />

One owner can be on both sides of the 20% line, as Berkshire Hathaway was at the end of 2025 ([2025 shareholder letter](https://www.berkshirehathaway.com/letters/2025ltr.pdf)).

It owned 9.3% of Coca-Cola. By the table, dividends from Coca-Cola are in the 50% row.

It owned 22.1% of American Express, so dividends from American Express are in the 65% row.

What Berkshire itself deducts can differ, because it holds the shares through subsidiaries, many of them insurance companies, which have extra rules.

</RealExample>

**Taxable income limit.** The 50% and 65% deductions cannot exceed that same percentage of taxable income computed without the DRD, the NOL deduction, and any capital loss carryback. The limit does **not** apply if taking the full DRD creates or increases a net operating loss.

> **Example:** Polar Co. owns 25% of Kodiak Inc. and receives \$100,000 of dividends. Its taxable income before the DRD is \$140,000.
>
> | Step | Amount |
> |------|-------:|
> | Dividends received | \$100,000 |
> | DRD percentage (20% to 80% ownership) | 65% |
> | Tentative DRD | \$65,000 |
> | Taxable income limit: 65% × \$140,000 | \$91,000 |
> | DRD allowed (the lesser) | **\$65,000** |
>
> If Polar Co.'s taxable income before the DRD were only \$80,000, the limit would be 65% × \$80,000 = \$52,000. A full \$65,000 DRD would still leave \$15,000 of taxable income, so the limit applies and the DRD is **\$52,000**. If its taxable income before the DRD were \$60,000 instead, a full \$65,000 DRD would create a \$5,000 NOL. The limit then does not apply, and Polar Co. deducts the full **\$65,000**.

Polar's three cases are three points on one line. Below \$65,000 of income, the full deduction creates a loss, so nothing limits it. At \$65,000 it no longer does, and the deduction drops to 65% of income. From \$100,000 on, the limit is at least as large as the full deduction, so it no longer matters.

```drawing
id: FIG-REG-00244
# The deduction drops where the loss ends
text: A line of Polar's deduction by its income before the DRD. It is $65,000 while income is under $65,000, drops to $42,250 at $65,000, rises to $65,000 at $100,000 of income, and stays there. Polar's three cases are on it: a $65,000 deduction at $60,000 of income, $52,000 at $80,000, and $65,000 at $140,000.
slide: reg/11.7/picture/2
chart h=540 x=0..160000 y=0..80000:20000 $ xt="0 $0, 60000 $60K, 80000 $80K, 100000 $100K, 140000 $140K"
- line green 0,65000 65000,65000
- line green 65000,42250 100000,65000 160000,65000
- dot dark 60000,65000 at=52000,74000 ;; $65,000
- dot dark 80000,52000 at=84000,44000 ;; $52,000
- dot dark 140000,65000 at=140000,74000 ;; $65,000
small Taxable income before the DRD, along the bottom
[phone]
chart h=540 x=0..160000 y=0..80000:20000 $ xt="0 $0, 60000 $60K, 100000 $100K, 140000 $140K"
- line green 0,65000 65000,65000
- line green 65000,42250 100000,65000 160000,65000
- dot dark 60000,65000 at=52000,74000 ;; $65,000
- dot dark 80000,52000 at=84000,44000 ;; $52,000
- dot dark 140000,65000 at=130000,74000 ;; $65,000
small Taxable income before the DRD, along the bottom
```

<MultipleChoice id="MCQ-REG-00751">

In 2026, Bear Co. has gross profit of \$500,000 and operating expenses of \$520,000. It also receives \$200,000 of dividends from Grizzly Inc., a domestic corporation in which Bear owns 40% of the stock, and it pays \$30,000 of dividends to its own shareholders. Bear has no charitable contributions and no NOL carryforward. What is Bear's dividends-received deduction for 2026?

- \$90,000
  > This uses the 50% rate: 50% × \$200,000 = \$100,000, limited to 50% × \$180,000 = \$90,000. Bear owns 40% of Grizzly, which falls in the 20%-to-less-than-80% range, so the rate is 65%.
- \$97,500
  > This deducts the \$30,000 of dividends Bear paid, giving a \$150,000 base for the limit. Dividends paid are distributions of earnings, not deductions.
- [o] \$117,000
  > The tentative DRD is 65% × \$200,000 = \$130,000. Taxable income before the DRD is \$180,000, so the limit is 65% × \$180,000 = \$117,000, and a full DRD would not create an NOL.
- \$130,000
  > This ignores the taxable income limit. The full DRD would leave \$50,000 of taxable income rather than an NOL, so the limit applies even though Bear's operations lost money.

Taxable income before the DRD is \$500,000 - \$520,000 + \$200,000 = \$180,000. Because Bear owns 40% of Grizzly, the DRD is 65%: \$130,000 tentatively. The limit is 65% of taxable income before the DRD, \$117,000. Taking the full \$130,000 would still leave \$50,000 of taxable income, so the NOL exception does not apply, and the DRD is the lesser amount, \$117,000. Bear's taxable income is \$63,000.

```drawing
id: FIG-REG-01037
# Income is too low for the full deduction
text: Bars to compare. 65% of the dividends: $130,000: More than the limit. Income before the deduction: $180,000: $117,000 (the limit: 65% of this income) and $63,000 (taxed).
stack max=180000 65% of the dividends: $130,000
- (hatch) 130000 More than the limit
stack max=180000 Income before the deduction: $180,000
- green 117000 $117,000 ;; The limit: 65% of this income
- gray 63000 $63,000 ;; Taxed
```

</MultipleChoice>

#### Dividends that do not qualify {/* #dividends-that-do-not-qualify */}

<Picture name="grain-co-op" />

The DRD is meant for dividends paid out of income that another domestic corporation has already been taxed on, and for shareholders who have held the stock for more than a moment. Some dividends fail the first test. A **real estate investment trust** (REIT) deducts the dividends it pays, so its dividends never qualify, and dividends from a corporation that is exempt from tax, such as a tax-exempt farmers' cooperative, do not qualify either. A **mutual fund's** dividends qualify only to the extent the fund itself received qualifying dividends, as the fund reports; a bond fund's dividends, paid out of interest, do not qualify at all.

The **holding period** test stops a corporation from buying stock just before a dividend and selling it just after, collecting a mostly deductible dividend and a capital loss on the sale. The stock must be held **more than 45 days** during the 91-day period that begins 45 days before the ex-dividend date (more than 90 days of a 181-day period for certain preferred stock). A dividend that fails the test is fully taxable.

> **Example:** Grizzly Inc. receives \$30,000 of dividends from a REIT and \$20,000 from a domestic manufacturer in which it has owned 3% of the stock for years. Only the manufacturer's dividend qualifies, so the DRD is 50% × \$20,000 = \$10,000. Had Grizzly bought the manufacturer's shares a week before the ex-dividend date and sold them a week after, that dividend would not qualify either.

```drawing
id: FIG-REG-00245
# Two weeks around the date is not enough
text: A timeline of 91 days, from 45 days before the ex-dividend date to 45 days after it. If Grizzly buys a week before the date and sells a week after, it holds the shares for 2 weeks of the 91 days, and it needs more than 45 days.
slide: reg/11.7/hold/2
timeline pad=0 0..91
- span gray row=1 0..91 91 days: hold for more than 45 of them
- span green row=2 38..52 2 weeks
- 45 w=420 The ex-dividend date
- 0 w=300 45 days before
- 91 w=300 45 days after
```

<MultipleChoice id="MCQ-REG-00752">

In 2026, Polar Co., a C corporation, receives two dividends from domestic corporations: \$40,000 from Bruin Co., of which it has owned 15% for three years, and \$10,000 on shares of Kodiak Inc., less than 1% of Kodiak's stock, that it bought 10 days before the ex-dividend date and sold 20 days after it. The taxable income limit does not apply. What is Polar's 2026 dividends-received deduction?

- \$0
  > This denies the deduction on a stake of less than 20%. A corporation that owns less than 20% of the payer still deducts 50% of the dividends.
- [o] \$20,000
  > The Bruin dividend qualifies at 50%, or \$20,000. Polar held the Kodiak shares for only about 30 days, not more than 45, so that dividend gets no deduction.
- \$25,000
  > This includes the Kodiak dividend (50% × \$50,000). Polar held those shares for only about 30 days of the 91-day window, so the dividend does not qualify.
- \$26,000
  > This applies the 65% rate to the Bruin dividend. Polar owns 15% of Bruin, less than 20%, so its rate is 50%.

A dividend qualifies only if the stock was held more than 45 days during the 91-day period that begins 45 days before the ex-dividend date. Polar held the Kodiak shares for about 30 days, so the \$10,000 dividend is fully taxable, with no deduction. The Bruin dividend qualifies at the 50% rate for ownership of less than 20%: 50% × \$40,000 = \$20,000.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00753">

Grizzly Inc., a calendar-year C corporation, receives the following dividends in 2026, each on stock it has held for several years. Which of them qualifies for the dividends-received deduction?

- [o] A dividend from a 3%-owned domestic manufacturer
  > A domestic corporation that pays tax on its income pays dividends that qualify, here at 50% because Grizzly owns less than 20%.
- A dividend from a real estate investment trust
  > A REIT deducts the dividends it pays, so its income is not taxed at the corporate level, and its dividends do not qualify.
- A dividend from a tax-exempt farmers' cooperative
  > Dividends from a corporation that is exempt from tax do not qualify, because the income behind them was never taxed to the payer.
- A mutual fund dividend paid out of bond interest
  > A mutual fund's dividends qualify only to the extent the fund itself received qualifying dividends. Interest from bonds is not a dividend.

The DRD keeps income that one domestic corporation has already been taxed on from being taxed in full again as it passes to a corporate shareholder. The manufacturer pays corporate tax, so its dividend qualifies, at 50% for Grizzly's 3% stake. A REIT deducts its dividends, a tax-exempt cooperative pays no tax, and a bond fund's dividends come from interest, so none of their dividends qualifies.

</MultipleChoice>

### Organizational and start-up costs {/* #organizational-and-start-up-costs */}

<Picture name="opening" />

A corporation may deduct up to **\$5,000** of organizational expenditures and, separately, up to **\$5,000** of start-up costs in the year it begins business. Each \$5,000 is reduced by the amount by which that category exceeds \$50,000, and the rest is amortized over **180 months**. The full rules are in [Determination of Basis](../property-transactions/determination-of-basis.md#organizational-and-start-up-costs). Costs of issuing stock, such as underwriting commissions, are neither: they reduce paid-in capital and are never deductible.

> **Example:** Salmon Entertainment Inc. incurs \$4,200 of organizational expenditures and \$48,000 of start-up costs before it opens. It deducts all \$4,200 of organizational expenditures in its first year. For start-up costs, it deducts \$5,000 and amortizes the remaining \$43,000 over 180 months.

<MultipleChoice id="MCQ-REG-00754">

Kodiak Inc., a calendar-year corporation, was incorporated and began business on July 1, 2026. Before then it paid legal fees of \$30,000 for drafting its charter and bylaws, state incorporation fees of \$8,000, \$15,000 for its organizational meetings, and \$40,000 of underwriting commissions for selling its stock. What is Kodiak's 2026 deduction for organizational expenditures?

- \$2,000
  > This takes the reduced first-year deduction but no amortization. The rest of the organizational expenditures is amortized starting with July, when Kodiak began business.
- \$3,100
  > This includes the underwriting commissions as organizational expenditures, which wipes out the first-year deduction (\$93,000 ÷ 180 × 6). Costs of issuing stock reduce paid-in capital and are never deductible.
- [o] \$3,700
  > Organizational expenditures are \$53,000, so the \$5,000 deduction is reduced by \$3,000 to \$2,000. The remaining \$51,000 is amortized for 6 months: \$51,000 ÷ 180 × 6 = \$1,700.
- \$5,400
  > This amortizes the \$51,000 for a full year (\$3,400). Amortization begins in the month the business begins, so 2026 has only July through December.

Organizational expenditures are the legal, filing, and meeting costs of creating the corporation: \$30,000 + \$8,000 + \$15,000 = \$53,000. The underwriting commissions are a cost of issuing stock, which is neither deductible nor amortizable. Because the total exceeds \$50,000 by \$3,000, the first-year deduction is \$5,000 - \$3,000 = \$2,000, and the remaining \$51,000 is amortized over 180 months from July: \$51,000 ÷ 180 × 6 = \$1,700. The 2026 deduction is \$2,000 + \$1,700 = \$3,700.

```drawing
id: FIG-REG-01038
# Each dollar over $50,000 takes one from the $5,000
text: A bar. The first-year $5,000, when the costs are $53,000: $2,000 (deducted at once) and $3,000 (lost to the costs over $50,000). The other $51,000 is spread over 180 months: $1,700 for July to December.
stack max=5000 The first-year $5,000, when the costs are $53,000
- green 2000 $2,000 ;; Deducted at once
- (hatch) 3000 $3,000 ;; Lost to the costs over $50,000
small The other $51,000 is spread over 180 months: $1,700 for July to December.
```

</MultipleChoice>

### Business casualty losses {/* #business-casualty-losses */}

A corporation deducts casualty and theft losses on business property as ordinary losses, without the \$100 floor or the 10%-of-AGI limit that apply to an individual's personal losses. The loss is measured before insurance as the property's adjusted basis if business property is completely destroyed, or as the lesser of the decline in fair market value and the adjusted basis if it is only damaged; insurance or other reimbursement then reduces it. If insurance proceeds exceed the property's adjusted basis, the resulting gain may be deferred by buying replacement property under the involuntary conversion rules.

<MultipleChoice id="MCQ-REG-00755">

A flood damages a delivery truck that Panda Industries, a C corporation, uses only in its business. The truck's adjusted basis is \$50,000. Its fair market value was \$80,000 just before the flood and \$20,000 just after, and Panda's insurer pays \$30,000. The truck was repaired rather than replaced. What is Panda's deductible casualty loss?

- \$19,900
  > This subtracts the \$100 floor, which applies only to an individual's personal casualty losses. A corporation's business casualty losses have no floor.
- [o] \$20,000
  > The loss is the lesser of the \$60,000 decline in value and the \$50,000 adjusted basis, or \$50,000, less the \$30,000 of insurance.
- \$30,000
  > This starts from the \$60,000 decline in value. A casualty loss on property that is only damaged is limited to its adjusted basis when that is lower.
- \$50,000
  > This ignores the insurance. A casualty loss is deductible only to the extent it is not compensated by insurance or other reimbursement.

For business property that is damaged but not destroyed, the loss before reimbursement is the lesser of the decline in fair market value (\$80,000 - \$20,000 = \$60,000) and the adjusted basis (\$50,000). Subtracting the \$30,000 of insurance leaves a \$20,000 ordinary loss, with no \$100 floor or 10%-of-AGI limit. Panda's basis in the truck falls by the \$50,000 loss measured before insurance (the \$30,000 recovered plus the \$20,000 deducted) and rises by the cost of the repairs.

```drawing
id: FIG-REG-01039
# Insurance comes off the lower amount
text: Bars to compare. Decline in the truck's value: $60,000 (not used). Basis of the truck: $50,000: $30,000 (insurance) and $20,000 (the loss).
stack max=60000 Decline in the truck's value
- (hatch) 60000 $60,000 ;; Not used
stack max=60000 Basis of the truck: $50,000
- gray 30000 $30,000 ;; Insurance
- green 20000 $20,000 ;; The loss
```

</MultipleChoice>

### Research and experimental expenditures {/* #research-and-experimental-expenditures */}

<Picture name="globe" />

For tax years beginning after 2024, a corporation may again deduct **domestic** research and experimental expenditures in the year it pays or incurs them (restored by OBBBA), or elect to amortize them over at least 60 months. **Foreign** research costs must still be amortized over 15 years. The details, including the transition rules for costs capitalized in 2022 through 2024, are in [Cost Recovery, Depreciation, and Amortization](../property-transactions/cost-recovery-depreciation-and-amortization.md#research-and-experimental-expenditures).

### Net operating losses {/* #net-operating-losses */}

| Feature | NOLs Arising Before 2018 | NOLs Arising After 2017 |
|---------|--------------|----------------|
| Carryback | 2 years | **None** (with narrow exceptions) |
| Carryforward | 20 years | **Indefinite** |
| Limit when used | 100% of taxable income | **80%** of taxable income (before the NOL deduction) |

> **Example:** Bear Co. has a \$500,000 NOL in 2025. In 2026, its taxable income before the NOL deduction is \$400,000. It may deduct 80% × \$400,000 = **\$320,000**, leaving taxable income of \$80,000, and carries the remaining \$180,000 forward indefinitely.

The 80% limit means a corporation using post-2017 NOLs still pays some tax in a profitable year. OBBBA did not change the NOL rules.

A corporation's current-year NOL is its negative taxable income, with three points to keep in mind. The DRD is allowed in full, because its taxable income limit does not apply when the DRD creates or increases an NOL. A net capital loss never offsets ordinary income, so it does not add to the NOL; it carries back and forward under the capital loss rules. Charitable contributions cannot create an NOL either: the cap is 10% of taxable income before the charitable deduction and the DRD, so if that amount is zero or negative, nothing is deductible and the contributions carry forward.

<MultipleChoice id="MCQ-REG-00756">

Kodiak Inc., a calendar-year C corporation, has a \$250,000 NOL carryforward from 2024. In 2026, its taxable income from operations, before any NOL deduction, is \$200,000. It also sells stock it held as an investment at a \$15,000 loss, its only capital transaction for the year. What is Kodiak's 2026 taxable income?

- \$0
  > This deducts the NOL without limit, the rule for NOLs that arose before 2018. An NOL from 2024 may offset only 80% of taxable income.
- \$37,000
  > This deducts the \$15,000 capital loss from ordinary income first. A corporation's capital losses offset only capital gains, so the loss carries back 3 years and forward 5 instead.
- \$39,400
  > This deducts \$3,000 of the capital loss, the allowance an individual gets. A corporation has no such allowance.
- [o] \$40,000
  > The capital loss is not deductible, so taxable income before the NOL deduction is \$200,000. The NOL deduction is 80% of that, \$160,000, leaving \$40,000.

A corporation's net capital loss cannot offset ordinary income, so taxable income before the NOL deduction stays at \$200,000, and the \$15,000 loss carries back 3 years (and then forward 5) against capital gains. An NOL that arose after 2017 may offset only 80% of taxable income: 80% × \$200,000 = \$160,000. Taxable income is \$40,000, and the remaining \$90,000 of the NOL carries forward indefinitely.

```drawing
id: FIG-REG-01040
# A fifth of the income is out of the NOL's reach
text: Bars to compare. Income, with no capital loss taken off: $200,000: $160,000 (NOL deduction: 80%) and $40,000 (taxed). NOL from 2024: $250,000: $160,000 (used) and $90,000 (carried forward).
stack max=250000 Income, with no capital loss taken off: $200,000
- green 160000 $160,000 ;; NOL deduction: 80%
- gray 40000 $40,000 ;; Taxed
stack max=250000 NOL from 2024: $250,000
- green 160000 $160,000 ;; Used
- (hatch) 90000 $90,000 ;; Carried forward
```

</MultipleChoice>

#### Using NOLs from before 2018 and after 2017 {/* #using-nols-from-before-2018-and-after-2017 */}

<Picture name="two-kinds" />

An NOL from a tax year beginning before 2018 can be carried forward for 20 years, so a corporation may still hold one alongside newer NOLs. The two kinds are used in a set order, under different limits. The older NOLs are deducted first, in full, up to taxable income. The newer NOLs are then limited to 80% of taxable income **after** the older NOLs are deducted, not 80% of the whole. The deduction for the year is the pre-2018 NOLs plus the lesser of the post-2017 NOLs and 80% of the taxable income that remains.

<RealExample logos="uber" title="Losses that expire, and losses that do not">

At the end of 2025, Uber had both kinds: \$43 million of federal NOLs that begin to expire in 2031 and another \$4.1 billion that "have an unlimited carryover period," according to its [2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1543151/000154315126000015/R19.htm). The year in which each loss arose decides which rules it follows.

</RealExample>

> **Example:** Bear Co. has \$60,000 left from a 2015 NOL and a \$300,000 NOL from 2022. Its 2026 taxable income before the NOL deduction is \$260,000. It deducts the \$60,000 first, then 80% × (\$260,000 - \$60,000) = \$160,000 of the 2022 NOL, for a total of \$220,000. Taxable income is \$40,000, and \$140,000 of the 2022 NOL carries forward. Applying 80% to the whole \$260,000 would allow only \$208,000.

```drawing
id: FIG-REG-00246
# The 80% applies to what the older loss leaves
text: Bear's income of $260,000 in three parts. The 2015 NOL takes off $60,000, in full. The 2022 NOL takes off $160,000, which is 80% of the other $200,000. The last $40,000 is taxed.
slide: reg/11.8/piles/6
stack max=260000 Bear's income before the NOL deduction: $260,000
- gray 60000 $60,000 ;; The 2015 NOL
- green 160000 $160,000 ;; The 2022 NOL: 80% of the other $200,000
- (hatch) 40000 $40,000 ;; Taxed
```

<MultipleChoice id="MCQ-REG-00757">

Kodiak Inc., a calendar-year C corporation, has two NOL carryforwards: \$50,000 remaining from a 2017 NOL and \$500,000 from a 2021 NOL. Its 2026 taxable income before any NOL deduction is \$400,000. What is Kodiak's 2026 taxable income?

- \$0
  > This deducts both NOLs without limit, the rule only for NOLs that arose before 2018. The 2021 NOL is limited to 80% of taxable income.
- \$30,000
  > This applies the 80% limit to taxable income before the 2017 NOL is deducted (80% × \$400,000). The limit for newer NOLs is 80% of taxable income after the older NOLs.
- [o] \$70,000
  > The 2017 NOL is deducted in full (\$50,000), and the 2021 NOL is limited to 80% × (\$400,000 - \$50,000) = \$280,000, for a total deduction of \$330,000.
- \$80,000
  > This applies the 80% limit to both NOLs together (80% × \$400,000 = \$320,000). The 2017 NOL is deductible in full, outside the 80% limit.

The pre-2018 NOL is deducted first and without the 80% limit: \$400,000 - \$50,000 = \$350,000 remains. The 2021 NOL is then limited to 80% of that remaining amount: 80% × \$350,000 = \$280,000. Kodiak's NOL deduction is \$50,000 + \$280,000 = \$330,000, its taxable income is \$70,000, and \$220,000 of the 2021 NOL carries forward indefinitely.

</MultipleChoice>

#### An NOL carryforward and the charitable limit {/* #an-nol-carryforward-and-the-charitable-limit */}

<Picture name="library-gift" />

An NOL carryforward does more than reduce taxable income. It also shrinks the base for the charitable floor and cap. The law leaves only an NOL **carryback** out of that base, so a carryforward comes off first, and the 1% and the 10% apply to what is left. The DRD still stays out.

The two deductions meet at the other end too, because the 80% limit on a post-2017 NOL is measured on taxable income **after** the charitable deduction. If the NOL is smaller than that limit, it is deducted in full, and the steps below work in order. If the limit binds, each deduction depends on the other, and the two amounts have to be solved for together, a job for tax software.

> **Example:** In 2026, Bear Co. has taxable income of \$400,000 before the charitable and NOL deductions, and no dividends. It has a \$100,000 NOL carryforward from 2024 and gives \$40,000 of cash to public charities.
>
> 1. **NOL deduction:** all \$100,000, which is far below the 80% limit
> 2. **Charitable base:** \$400,000 - \$100,000 = \$300,000
> 3. **Floor and cap:** 1% × \$300,000 = \$3,000, and 10% × \$300,000 = \$30,000
> 4. **Contribution deduction:** \$30,000 - \$3,000 = **\$27,000**
> 5. **Taxable income:** \$400,000 - \$27,000 - \$100,000 = **\$273,000**
>
> Measured on \$400,000 instead, the charitable deduction would come to \$36,000, which is \$9,000 too much.

### Putting it together {/* #putting-it-together */}

<Picture name="sock-on-shoe" />

The limits interact, so apply them in order: compute taxable income before the charitable deduction and the DRD, then apply the charitable floor and cap, then compute the DRD, testing its limit against taxable income **after** the charitable deduction. An NOL carryforward, if any, is deducted last, but first take it out of the base for the charitable floor and cap, as shown [above](#an-nol-carryforward-and-the-charitable-limit).

> **Example:** In 2026, Bear Co. has \$600,000 of gross profit, \$250,000 of operating expenses, \$50,000 of dividends from a domestic corporation in which it owns 10%, and \$50,000 of charitable contributions.
>
> | Step | Amount |
> |------|-------:|
> | Gross profit | \$600,000 |
> | Operating expenses | (\$250,000) |
> | Dividends received | \$50,000 |
> | Taxable income before the charitable deduction and the DRD | \$400,000 |
> | Charitable deduction: the contributions between the \$4,000 floor (1%) and the \$40,000 cap (10%) | (\$36,000) |
> | Taxable income before the DRD | \$364,000 |
> | DRD: 50% × \$50,000 (the limit, 50% × \$364,000 = \$182,000, does not bind) | (\$25,000) |
> | **Taxable income** | **\$339,000** |
> | **Tax at 21%** | **\$71,190** |
>
> Bear Co. carries forward \$14,000 of contributions: the \$10,000 above the cap, plus the \$4,000 below the floor, which carries forward because the cap was exceeded this year.

<MultipleChoice id="MCQ-REG-00758">

In 2026, Kodiak Inc., a calendar-year C corporation, has gross profit of \$400,000 and operating expenses of \$420,000. It receives \$200,000 of dividends from a domestic corporation in which it owns 10% of the stock, gives \$12,000 to public charities, and pays \$50,000 of dividends to its own shareholders. It has no NOL carryforward and no capital gains or losses. What is Kodiak's 2026 taxable income?

- \$69,800
  > This deducts the full 50% DRD of \$100,000. The DRD is limited to 50% of taxable income before the DRD, and a full DRD would not create an NOL, so the limit applies.
- \$79,800
  > This tests the DRD limit against taxable income before the charitable deduction (50% × \$180,000). The limit uses taxable income after the charitable deduction.
- \$84,000
  > This deducts all \$12,000 of contributions. Starting in 2026, a corporation deducts contributions only to the extent they exceed 1% of its taxable income before the charitable deduction and the DRD.
- [o] \$84,900
  > The charitable deduction is \$12,000 - \$1,800 = \$10,200, leaving \$169,800 before the DRD, and the DRD is limited to 50% of that, \$84,900.

The dividends Kodiak pays are not deductible. Taxable income before the charitable deduction and the DRD is \$400,000 - \$420,000 + \$200,000 = \$180,000. The charitable floor is 1% × \$180,000 = \$1,800 and the cap is 10% × \$180,000 = \$18,000, so Kodiak deducts \$12,000 - \$1,800 = \$10,200, leaving \$169,800. The tentative DRD is 50% × \$200,000 = \$100,000, but it is limited to 50% × \$169,800 = \$84,900, because a full DRD would leave positive taxable income rather than an NOL. Taxable income is \$169,800 - \$84,900 = \$84,900.

```drawing
id: FIG-REG-01041
# The dividends limit looks at what the gifts leave
text: A running total: Before both, $180,000; gifts, over the floor, minus $10,200; DRD: half of the rest, minus $84,900; taxable income, $84,900.
bridge h=360 $
- (start) Before // both | 180000
- Gifts, over // the floor | -10200
- DRD: half // of the rest | -84900
- (total) Taxable // income | 84900
[phone]
table | Amount
- Before both | $180,000
- Gifts, over the floor | (10,200)
- DRD: half of the rest | (84,900)
- (total) Taxable income | $84,900
```

</MultipleChoice>

#### A whole return, from sales to the last payment {/* #a-whole-return-from-sales-to-the-last-payment */}

<Picture name="sewing-tent" />

Polar Inc. makes tents. It is a calendar-year C corporation that uses the accrual method, and it has \$200,000 left of an NOL from 2024. This is its Form 1120 for 2026, from top to bottom:

| Step | Amount |
|------|-------:|
| Sales of \$3,200,000, less cost of goods sold of \$1,520,000 | \$1,680,000 |
| Dividends from a domestic corporation in which it owns 10% | 120,000 |
| **Total income** | **\$1,800,000** |
| Ordinary deductions | (900,000) |
| Income before the gift, the DRD, and the NOL | \$900,000 |
| Charitable deduction: a \$47,000 gift, less the floor of 1% × (\$900,000 - \$200,000) | (40,000) |
| **Line 28** | **\$860,000** |
| DRD: 50% × \$120,000 (the limit, 50% × \$860,000, does not bind) | (60,000) |
| NOL deduction (the limit, 80% × \$800,000 = \$640,000, does not bind) | (200,000) |
| **Line 30: taxable income** | **\$600,000** |
| Tax at 21% | \$126,000 |
| Research credit (under its limit of \$100,750) | (26,000) |
| **Total tax** | **\$100,000** |
| Four estimated payments of \$8,400 | (33,600) |
| **Balance due April 15, 2027** | **\$66,400** |

```drawing
id: FIG-REG-01412
# Three deductions, each measured on what is left
text: Polar Inc.'s 2026 return as a running total. Income so far, $900,000; the gift, minus $40,000; dividends, minus $60,000; the old loss, minus $200,000; taxable income, $600,000.
slide: reg/11.12/tax
bridge h=380 $
- (start) Income // so far | 900000
- The gift | -40000
- Dividends | -60000
- The old loss | -200000
- (total) Taxable // income | 600000
[phone]
table | Amount
- Income so far | $900,000
- The gift | (40,000)
- Dividends | (60,000)
- The old loss | (200,000)
- (total) Taxable income | $600,000
```

A few lines need care:

- **The form's order is not the order of the work.** Line 29a holds the NOL deduction and line 29b the DRD, but the DRD is computed first.
- **What stays off.** The ordinary deductions leave out \$30,000 of bonus that Polar owes at year end to its 60% owner, who uses the cash method, until it is paid in 2027. The \$40,000 of dividends that Polar paid and its own federal income tax are never deducted. A \$12,000 net capital loss goes to other years.
- **The payments.** Each one is a quarter of the prior year's tax, \$33,600, because that is less than the current year's \$100,000, and Polar has not had \$1 million of taxable income in any of the three years before.

### Book-to-tax differences {/* #book-to-tax-differences */}

Because GAAP and the tax law differ, a corporation reconciles book income to taxable income on Schedule M-1 (total assets under \$10 million) or Schedule M-3 (\$10 million or more). Common permanent differences include tax-exempt interest, federal income tax expense, government fines, entertainment (0% deductible), business meals (50% deductible), and **employer-provided meals** at an on-site eating facility or for the employer's convenience, which dropped from 50% to **0% deductible starting in 2026** following the TCJA sunset and OBBBA (with narrow exceptions). Permanent and temporary differences, the M-1 and M-3 formats, and trial balance review are covered in [Book-Tax Differences](./book-tax-differences.md#permanent-differences).

### Schedule M-2: Reconciling Retained Earnings {/* #schedule-m-2 */}

While Schedule M-1 and Schedule M-3 reconcile book income to **taxable income**, **Schedule M-2 (Analysis of Unappropriated Retained Earnings per Books)** reconciles the corporation's **book retained earnings** from the beginning of the year to the end of the year:

$$\text{Ending Retained Earnings} = \text{Beginning Retained Earnings} + \text{Net Income per Books} + \text{Other Increases} - \text{Distributions} - \text{Other Decreases}$$

- **Net income (loss) per books** comes straight from the financial statements (the same book figure that starts Schedule M-1), **not** from taxable income.
- **Distributions** include cash dividends, stock dividends, and property distributions declared out of retained earnings.
- **Other increases and decreases** capture items posted directly to unappropriated retained earnings, such as prior-period adjustments or appropriations of retained earnings.

---

## Tax computation {/* #tax-computation */}

### The 21% flat rate {/* #the-21-flat-rate */}

C corporations pay a **flat 21%** federal income tax on taxable income, with no graduated brackets. The rate was set by the Tax Cuts and Jobs Act and was not changed by OBBBA.

$$
\text{Federal Tax} = \text{Taxable Income} \times 21\%
$$

> **Example:** Panda Industries has taxable income of \$2,000,000. Its federal income tax is \$2,000,000 × 21% = **\$420,000**.

Only the largest corporations, those with average annual financial statement income above \$1 billion, also face the 15% **corporate alternative minimum tax** enacted in 2022. Questions about an ordinary corporation can ignore it.

### Tax credits {/* #tax-credits */}

Credits reduce the tax dollar for dollar:

| Credit | Description |
|--------|-------------|
| **General business credit** | An umbrella for many business credits, such as the research credit, the work opportunity credit (only for employees who began work by the end of 2025, unless Congress renews it), the low-income housing credit, the credit for a small employer's new retirement plan, and the employer credits for child care and paid family leave. Limited each year based on tax liability; unused credits carry back 1 year and forward 20 |
| **Research credit** | 20% of qualified research expenses above a base amount, or 14% under the alternative simplified method |
| **Foreign tax credit** | Credit for foreign income taxes, limited to the U.S. tax on foreign-source income; excess credits carry back 1 year and forward 10 |

The general business credit for a year cannot exceed the corporation's net income tax minus 25% of the part of that tax above \$25,000.

> **Example:** Panda Industries' \$420,000 tax allows up to \$420,000 - 25% × (\$420,000 - \$25,000) = \$420,000 - \$98,750 = **\$321,250** of general business credits this year. Any excess carries back 1 year and forward 20.

<RealExample logos="nvidia" title="Credits that lowered a 21% tax bill">

In its fiscal year 2026, NVIDIA reported \$141.5 billion of income before tax; 21% of that is \$29.7 billion. According to its fiscal 2026 Form 10-K, tax credits reduced its book income tax expense by \$1.9 billion, alongside a \$4.2 billion reduction from a lower rate on income from foreign customers and \$2.2 billion of other items, bringing total tax expense to \$21.4 billion.

</RealExample>

<MultipleChoice id="MCQ-REG-00759">

Polar Co., a calendar-year C corporation, has 2026 taxable income of \$500,000 and regular tax of \$105,000. It is not subject to the corporate alternative minimum tax, has no foreign tax credit, and has \$90,000 of general business credits available for 2026, mostly from the research credit. What amount of general business credit may Polar use in 2026?

- \$20,000
  > This is the reduction, 25% of the \$80,000 of tax above \$25,000, not the credit allowed. The credit is limited to the tax minus that reduction.
- \$78,750
  > This reduces the tax by 25% of the whole \$105,000. The 25% applies only to the tax above \$25,000.
- \$80,000
  > This lets the credit offset only the tax above \$25,000. The limit is the tax minus 25% of the excess over \$25,000, which leaves more room.
- [o] \$85,000
  > The limit is \$105,000 - 25% × (\$105,000 - \$25,000) = \$105,000 - \$20,000 = \$85,000, which is less than the \$90,000 available.

The general business credit cannot exceed net income tax minus 25% of the part of that tax above \$25,000: \$105,000 - 25% × \$80,000 = \$85,000. Polar uses \$85,000 of its \$90,000 of credits, leaving \$20,000 of tax due, and carries the other \$5,000 back 1 year and then forward up to 20 years.

```drawing
id: FIG-REG-01042
# Credits cannot wipe out the whole tax
text: Bars to compare. Polar's tax: $105,000: $85,000 (credits can cover this) and $20,000 (still due). Polar's credits: $90,000: $85,000 (used). The tax still due is 25% of the $80,000 above $25,000. The other $5,000 of credits carries over.
stack max=105000 Polar's tax: $105,000
- green 85000 $85,000 ;; Credits can cover this
- gray 20000 $20,000 ;; Still due
stack max=105000 Polar's credits: $90,000
- green 85000 $85,000 ;; Used
- (hatch) 5000
small The tax still due is 25% of the $80,000 above $25,000. The other $5,000 of credits carries over.
```

</MultipleChoice>

#### The alternative simplified credit {/* #the-alternative-simplified-credit */}

<Picture name="robot-test" />

Most corporations compute the research credit under the **alternative simplified credit** (ASC), because it needs only the last four years of records. The credit is **14%** of the current year's qualified research expenses (QREs) above a base equal to **50%** of the average QREs for the three preceding tax years. If the corporation had no QREs in any one of those three years, the credit is instead **6%** of the current year's QREs. QREs are mainly wages, supplies, and part of the payments to contractors for research conducted in the United States. The research credit is part of the general business credit, so the amount computed here is then subject to that credit's annual limit.

> **Example:** Bear Co. has QREs of \$400,000 in 2026, and \$200,000, \$240,000, and \$280,000 in 2023 through 2025. The three-year average is \$240,000, so the base is \$120,000, and the credit is 14% × (\$400,000 - \$120,000) = \$39,200.

<MultipleChoice id="MCQ-REG-00760">

Polar Co., a calendar-year C corporation, had qualified research expenses of \$300,000 in 2023, \$360,000 in 2024, \$420,000 in 2025, and \$500,000 in 2026. It computes its research credit under the alternative simplified method. Before the general business credit limit, what is Polar's 2026 research credit?

- \$19,600
  > This uses the full three-year average, \$360,000, as the base. The base is 50% of the average.
- \$30,000
  > This uses the 6% rate, which applies only when the corporation had no qualified research expenses in one of the three preceding years.
- \$40,600
  > This builds the base from 2025 alone (50% × \$420,000 = \$210,000). The base uses the average of all three preceding years.
- [o] \$44,800
  > The average for 2023 through 2025 is \$360,000, so the base is \$180,000, and the credit is 14% × (\$500,000 - \$180,000).

The average QREs for the three preceding years are (\$300,000 + \$360,000 + \$420,000) ÷ 3 = \$360,000, and the base is 50% of that, \$180,000. The alternative simplified credit is 14% of the current QREs above the base: 14% × (\$500,000 - \$180,000) = 14% × \$320,000 = \$44,800. That amount joins Polar's other general business credits and is subject to their combined limit.

```drawing
id: FIG-REG-01043
# Only the spending above the base earns the credit
text: A bar. Research spending in 2026: $500,000: $180,000 (base: half of the average) and $320,000 (14% of this is $44,800).
stack max=500000 Research spending in 2026: $500,000
- gray 180000 $180,000 ;; Base: half of the average
- green 320000 $320,000 ;; 14% of this is $44,800
```

</MultipleChoice>

#### The foreign tax credit limit {/* #the-foreign-tax-credit-limit */}

A corporation that pays income tax to another country on income the United States also taxes may claim a credit for the foreign tax, but only up to the U.S. tax on that foreign income. The limit is the U.S. tax before credits multiplied by the share of worldwide taxable income that comes from foreign sources:

$$
\text{FTC Limit} = \text{U.S. Tax} \times \frac{\text{Foreign-Source Taxable Income}}{\text{Worldwide Taxable Income}}
$$

The limit is figured separately for each category of income, such as passive income and general business income, so that lightly taxed investment income cannot absorb excess credits from heavily taxed business income. Foreign tax above the limit carries back 1 year and forward 10. A corporation may deduct its foreign income taxes instead of crediting them, but the credit is usually worth more, because it reduces tax dollar for dollar.

> **Example:** Panda Industries has worldwide taxable income of \$2,000,000, including \$500,000 of foreign-source general category income, on which it paid \$140,000 of foreign income tax. Its U.S. tax before credits is \$420,000. The limit is \$420,000 × \$500,000 ÷ \$2,000,000 = \$105,000, so Panda's credit is \$105,000, and the other \$35,000 carries back 1 year and forward 10.

```drawing
id: FIG-REG-00247
# The credit stops at the U.S. tax on the same income
text: Two bars on one scale. Of Panda's U.S. tax of $420,000, $105,000 is on its foreign income, which is 25% of the total. Of the $140,000 of foreign tax that it paid, $105,000 is the credit, and $35,000 goes to other years.
slide: reg/11.10/foreign/3
stack max=420000 U.S. tax before credits: $420,000
- green 105000 $105,000 ;; On the 25% that // is foreign income
- gray 315000 $315,000 ;; On the other 75%
stack max=420000 Foreign tax that Panda paid: $140,000
- green 105000 $105,000 ;; The credit
- (hatch) 35000 $35,000 ;; To other years
```

<MultipleChoice id="MCQ-REG-00761">

Bear Co., a calendar-year C corporation, has 2026 worldwide taxable income of \$1,000,000, including \$200,000 of foreign-source taxable income, all in the general category. It paid \$50,000 of foreign income tax on that income. Bear's U.S. income tax before credits is \$210,000. What is Bear's 2026 foreign tax credit?

- \$8,000
  > This is the foreign tax above the limit, which carries back 1 year and forward 10. The credit is the part within the limit.
- \$10,500
  > This is the tax Bear would save by deducting the foreign tax instead (21% × \$50,000). As a credit, the foreign tax reduces U.S. tax dollar for dollar, up to the limit.
- [o] \$42,000
  > The limit is \$210,000 × \$200,000 ÷ \$1,000,000 = \$42,000, which is less than the \$50,000 of foreign tax paid.
- \$50,000
  > This credits all of the foreign tax. The credit cannot exceed the U.S. tax on the foreign-source income.

The credit is the lesser of the foreign income tax paid and the limit: \$210,000 × (\$200,000 ÷ \$1,000,000) = \$42,000. Bear credits \$42,000 and carries the other \$8,000 back to 2025 and then forward up to 10 years. Because the U.S. rate is a flat 21%, the limit here is simply 21% of the foreign-source taxable income, so foreign income taxed abroad at more than 21% leaves an excess credit.

</MultipleChoice>

### Estimated tax payments {/* #estimated-tax-payments */}

<Picture name="four-envelopes" />

A corporation that expects to owe **\$500 or more** of tax must pay estimated tax in four installments, due on the 15th day of the **4th, 6th, 9th, and 12th months** of the tax year (April 15, June 15, September 15, and December 15 for a calendar-year corporation). Any remaining balance is due by the original due date of Form 1120 (April 15 for a calendar-year corporation), even if the corporation files **Form 7004** for an automatic 6-month extension to file the return. Form 7004 extends only the time to file, never the time to pay.

To avoid an underpayment penalty, each installment must be at least 25% of the **lesser** of:

- 100% of the **current year's** tax, or
- 100% of the **prior year's** tax, if the prior year was a full 12-month year with a positive tax liability

A **large corporation**, one with taxable income of \$1 million or more in any of the three preceding years, may use the prior-year amount only for its **first** installment. Its remaining installments must be based on the current year's tax, and any amount it saved on the first installment by using the prior-year tax is added to the second installment.

For example, Grizzly Inc. had taxable income of \$1.3 million in 2024, so it is a large corporation for 2026. Its tax was \$200,000 for 2025 and will be \$280,000 for 2026. In April, it may pay a quarter of the lower amount, \$50,000. A quarter of the 2026 tax is \$70,000, so it has saved \$20,000, which it adds to the June payment.

```drawing
id: FIG-REG-00248
# What Grizzly saves in April, it pays in June
text: Grizzly's four payments for 2026. April, $50,000. June, $90,000, which is $70,000 and the $20,000 it saved in April. September, $70,000. December, $70,000. Together they are $280,000.
slide: reg/11.10/large/3
columns h=340 $
- gray April | 50000
- green June | 90000
- gray September | 70000
- gray December | 70000
text June is $70,000, and __the $20,000 saved in April__
[phone]
columns h=340 $
- gray Apr. | 50000
- green June | 90000
- gray Sept. | 70000
- gray Dec. | 70000
text June is $70,000, and __the $20,000 saved in April__
```

<MultipleChoice id="MCQ-REG-00762">

Kodiak Inc., a calendar-year C corporation, had taxable income of more than \$1 million in 2024, so it is a large corporation for 2026. Its 2025 tax, for a full 12-month year, was \$240,000, and its 2026 tax will be \$400,000. Kodiak pays the minimum required on each installment and uses neither the annualized income method nor the seasonal method. What is the minimum amount of Kodiak's second required installment, due June 15, 2026?

- \$60,000
  > This bases the second installment on the prior-year tax (25% × \$240,000). A large corporation may use the prior-year tax only for its first installment.
- \$100,000
  > This is 25% of the current-year tax, but it leaves out the \$40,000 that Kodiak saved on its first installment by using the prior-year tax, which must be made up in the second.
- [o] \$140,000
  > The first installment can be 25% × \$240,000 = \$60,000. The second is 25% × \$400,000 = \$100,000, plus the \$40,000 shortfall from the first.
- \$200,000
  > This is the total due by June 15, half of the current-year tax. Kodiak already paid \$60,000 with its first installment, so the second installment is \$140,000.

A large corporation may base its first installment on the prior year's tax, here \$60,000, but every later installment must be 25% of the current year's tax, and the amount saved on the first installment is recaptured in the second: \$100,000 + (\$100,000 - \$60,000) = \$140,000. By June 15, Kodiak will have paid \$200,000, half of its 2026 tax, exactly what it would have paid with two installments based on the current year.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00763">

Bear Co., a calendar-year C corporation, has never had taxable income of \$1 million or more. Its 2025 tax, for a full 12-month year, was \$60,000, and its 2026 tax will be \$100,000. Bear uses neither the annualized income method nor the seasonal method. What is the minimum amount of each 2026 required installment that avoids an underpayment penalty?

- [o] \$15,000
  > Bear is not a large corporation, so each installment may be 25% of the lesser of the current year's tax and the prior year's tax: 25% × \$60,000.
- \$16,500
  > This uses 110% of the prior year's tax, the safe harbor for individuals with higher incomes. A corporation uses 100% of the prior year's tax.
- \$22,500
  > This uses 90% of the current year's tax, the safe harbor for individuals. A corporation must pay 100% of the current year's tax, or of the prior year's if less.
- \$25,000
  > This bases each installment on the current year's tax. A corporation that is not a large corporation may use the prior year's tax when it is lower.

Each installment must be at least 25% of the lesser of 100% of the current year's tax (\$100,000) and 100% of the prior year's tax (\$60,000), because 2025 was a full 12-month year with a positive tax. Bear has never had taxable income of \$1 million or more, so it is not a large corporation and may use the prior-year amount for all four installments: 25% × \$60,000 = \$15,000. It pays the remaining \$40,000 of its 2026 tax by the return's due date, April 15, 2027, without penalty.

```drawing
id: FIG-REG-01044
# Four small payments, and the rest with the return
text: Columns. April 15: $15,000. June 15: $15,000. Sept. 15: $15,000. Dec. 15: $15,000. April 15, 2027: $40,000.
columns h=360 $
- gray April 15 | 15000
- gray June 15 | 15000
- gray Sept. 15 | 15000
- gray Dec. 15 | 15000
- green April 15, // 2027 | 40000
[phone]
table Paid | Amount
- April 15, 2026 | $15,000
- June 15, 2026 | 15,000
- September 15, 2026 | 15,000
- December 15, 2026 | 15,000
- April 15, 2027 | __$40,000__
- (total) Tax for 2026 | $100,000
```

</MultipleChoice>

---

## Other corporate topics {/* #other-corporate-topics */}

### Distributions {/* #distributions */}

<Picture name="shareholders" />

A nonliquidating distribution to shareholders is taxed in three tiers:

1. **Dividend** to the extent of the corporation's current and accumulated **earnings and profits (E&P)**
2. **Return of capital**, tax-free, to the extent of the shareholder's stock basis
3. **Capital gain** for any excess

Dividends are not deductible by the corporation, which is the source of double taxation. A corporation that distributes appreciated property also recognizes gain as if it had sold the property. Property distributions, E&P computations, liquidations, and reorganizations are tested in TCP: distributions and E&P in [C Corporations](../../tcp/entity-tax-compliance/c-corporations.md#nonliquidating-distributions), and liquidations and reorganizations in [Formation and Liquidation](../../tcp/entity-tax-planning/formation-and-liquidation.md).

<MultipleChoice id="MCQ-REG-00764">

On December 31, 2026, Grizzly Inc., a calendar-year C corporation, distributes \$90,000 of cash to Morgan, its sole shareholder, who has held the stock for six years. Grizzly's current earnings and profits for 2026 are \$25,000, and its accumulated earnings and profits at the beginning of 2026 were \$15,000. Morgan's basis in the stock is \$30,000. What amounts of the distribution are a dividend and a capital gain to Morgan, respectively?

- \$25,000; \$35,000
  > This treats only current E&P as a dividend. A distribution is a dividend to the extent of both current and accumulated E&P, here \$40,000.
- \$40,000; \$0
  > This treats all \$50,000 beyond E&P as a tax-free return of capital. A return of capital is tax-free only up to the shareholder's \$30,000 stock basis.
- [o] \$40,000; \$20,000
  > The distribution is a dividend to the extent of the \$40,000 of E&P, a return of capital up to the \$30,000 basis, and a capital gain for the last \$20,000.
- \$40,000; \$50,000
  > This skips the return of capital. The part of a distribution beyond E&P first reduces the shareholder's stock basis and is a gain only after basis reaches zero.

A nonliquidating distribution is taxed in three tiers. It is a dividend to the extent of current and accumulated E&P: \$25,000 + \$15,000 = \$40,000. The next \$30,000 is a tax-free return of capital that reduces Morgan's basis to zero. The last \$90,000 - \$40,000 - \$30,000 = \$20,000 is a long-term capital gain. Grizzly deducts none of the distribution.

```drawing
id: FIG-REG-01045
# Earnings first, then basis, then gain
text: A bar. Grizzly's distribution to Morgan: $90,000: $40,000 (dividend: all of the E&P), $30,000 (Morgan's basis) and $20,000 (capital gain).
stack max=90000 Grizzly's distribution to Morgan: $90,000
- green 40000 $40,000 ;; Dividend: all of the E&P
- gray 30000 $30,000 ;; Morgan's basis
- dark 20000 $20,000 ;; Capital gain
```

</MultipleChoice>

### Formation {/* #formation */}

When one or more persons transfer property to a corporation for its stock and together **control** it (own at least 80%) immediately afterward, no gain or loss is generally recognized under **Section 351**. The shareholders take a basis in their stock equal to the basis of the property transferred, adjusted for any boot, and the corporation takes a carryover basis in the property.

Two things a founder often brings to a new corporation, a debt and personal work, can be taxed even though the rest of the exchange is not:

- **Debt greater than basis.** When a corporation takes over a shareholder's debt, the relief is generally not boot. But if the debt assumed exceeds the total basis of the property the shareholder transfers, the excess is recognized as **gain** by the shareholder. Debt assumed also lowers the shareholder's stock basis, which cannot go below zero, and any gain the shareholder recognizes raises both the stock basis and the corporation's basis in the property.
- **Stock for services.** Services are not property, so Section 351 does not cover them. A person who receives stock for services has **ordinary income** equal to the stock's fair market value and takes that value as basis. Unless that person also transfers property, those shares do not count toward the 80% control test.

> **Example:** Taylor, Morgan, and Casey form Cub Supply, which also takes over the mortgage on Taylor's land.
>
> | Shareholder | Contributes | Shares |
> |---|---|---:|
> | Taylor | Land: value \$95,000, basis \$30,000, mortgage \$45,000 | 50 |
> | Morgan | Cash of \$40,000 | 40 |
> | Casey | Legal work worth \$10,000 | 10 |
>
> Taylor and Morgan transferred property, and together they own 90% of the shares, so Section 351 applies.
>
> - **Taylor's gain:** \$45,000 - \$30,000 = **\$15,000**, because the debt is greater than the basis
> - **Taylor's stock basis:** \$30,000 - \$45,000 + \$15,000 = **\$0**
> - **Cub Supply's basis in the land:** \$30,000 + \$15,000 = **\$45,000**
> - **Morgan:** no gain, and a stock basis of **\$40,000**
> - **Casey:** ordinary income of **\$10,000**, and a stock basis of **\$10,000**

TCP tests these exchanges in more depth, including boot, the holding period, and debt assumed for a tax-avoidance purpose: see [Contributions of Property](../../tcp/entity-tax-compliance/c-corporations.md#contributions-of-property-351).

<MultipleChoice id="MCQ-REG-00765">

Dana and Lee form Sun Bear Inc. Dana transfers land with a basis of \$40,000 and a fair market value of \$100,000 for 50 shares of stock, and Lee transfers equipment with a basis of \$90,000 and a fair market value of \$100,000 for the other 50 shares. Neither receives any other property, and Sun Bear assumes no liabilities. What are Dana's basis in her Sun Bear stock and Sun Bear's basis in the land, respectively?

- [o] \$40,000; \$40,000
  > Under Section 351, Dana takes a basis in her stock equal to her \$40,000 basis in the land, and Sun Bear takes a carryover basis of \$40,000 in the land.
- \$40,000; \$100,000
  > This gives the corporation a fair market value basis in the land. In a Section 351 exchange, the corporation takes the transferor's basis, so the deferred gain stays in the land.
- \$100,000; \$40,000
  > This gives Dana a fair market value basis in her stock. Because she recognizes no gain, her stock basis is the basis of the land she transferred.
- \$100,000; \$100,000
  > This treats the exchange as taxable, so that Dana recognizes \$60,000 of gain. Dana and Lee together own 100% of Sun Bear immediately afterward, so Section 351 defers the gain.

Dana and Lee transfer property for stock and together control Sun Bear (at least 80%) immediately afterward, so neither recognizes gain or loss under Section 351. With no boot, each shareholder's stock basis equals the basis of the property transferred: \$40,000 for Dana and \$90,000 for Lee. Sun Bear takes a carryover basis in each asset: \$40,000 in the land and \$90,000 in the equipment. Dana's \$60,000 of deferred gain is preserved twice, in her stock and in the corporation's land.

```drawing
id: FIG-REG-01046
# The same $60,000 of gain now waits in two places
text: Bars to compare. Dana's stock, worth $100,000: $40,000 (basis) and $60,000 (gain not yet taxed). Sun Bear's land, worth $100,000: $40,000 (basis) and $60,000 (gain not yet taxed).
stack max=100000 Dana's stock, worth $100,000
- gray 40000 $40,000 ;; Basis
- green 60000 $60,000 ;; Gain not yet taxed
stack max=100000 Sun Bear's land, worth $100,000
- gray 40000 $40,000 ;; Basis
- green 60000 $60,000 ;; Gain not yet taxed
```

</MultipleChoice>

### Penalty taxes {/* #penalty-taxes */}

<Picture name="cash-chest" />

Two corporate penalty taxes exist mainly to stop shareholders from using a corporation to avoid dividend tax: the **accumulated earnings tax**, a 20% tax on earnings kept beyond the reasonable needs of the business, and the **personal holding company tax**, a 20% tax on the undistributed passive income of a closely held corporation. Neither is named in the 2027 REG blueprint, so recognizing what each targets is enough.

### Choosing a C corporation {/* #choosing-a-c-corporation */}

Businesses often choose a C corporation when they need several classes of stock, plan to raise money from institutional or venture investors, want to reinvest earnings at the 21% rate, or want shareholders to qualify for the exclusion of gain on **qualified small business stock** (see [Gains and Losses](../property-transactions/gains-and-losses.md#rates)). The cost is the second layer of tax on distributed profits, and losses stay inside the corporation rather than passing through to the owners.

---

## REG quick hits {/* #reg-quick-hits */}

- C corporations file **Form 1120** (automatic 6-month filing extension on **Form 7004**, which does not extend payment) and pay a flat **21%** tax.
- The Section 163(j) limit is business interest income plus **30% of ATI**, with ATI computed before depreciation, amortization, and depletion (EBITDA); small businesses at or below **\$32,000,000** (2026) or **\$33,000,000** (2027) in average gross receipts are exempt.
- Charitable contributions are deductible only above a **1% floor** (from 2026) and up to a **10% cap** of modified taxable income, which an NOL carryforward reduces; excess over the cap carries forward 5 years.
- Capital losses offset only capital gains; they carry back 3 years and forward 5 years as short-term losses.
- The DRD is 50%, 65%, or 100%, subject to a taxable income limit that does not apply when the full DRD creates or increases an NOL.
- Compute the charitable deduction first; the DRD limit is tested against taxable income after the charitable deduction.
- Post-2017 NOLs carry forward indefinitely but are limited to **80%** of taxable income.
- Accrued bonuses must be paid within 2½ months of year end to be deducted; starting in 2026, employer-provided meals for the employer's convenience are **0%** deductible.
- Large corporations may use the prior-year estimated tax safe harbor only for the first installment.
- Book-to-tax income differences are reconciled on Schedule M-1 (assets under \$10 million) or Schedule M-3 (\$10 million or more), while **Schedule M-2** reconciles unappropriated book retained earnings.

## Bottom line {/* #bottom-line */}

A C corporation offers strong liability protection and the most flexible way to raise capital, but its profits are taxed at the corporate level and again when distributed. On REG, expect to compute taxable income with its special limits (interest, charitable contributions, capital losses, NOLs, and the DRD), apply credits and the 21% rate, and reconcile book income and retained earnings.

## Summary {/* #summary */}

| Rule or Topic | Key C Corporation Treatment |
|---|---|
| **Tax rate & return** | Flat **21%** on Form 1120 (due 15th day of 4th month; **Form 7004** gives a 6-month filing extension, not a payment extension) |
| **Gross receipts test** | Cash method and Section 163(j) exemption if 3-year average gross receipts are **\$32,000,000 or less** (2026) or **\$33,000,000 or less** (2027) |
| **Executive pay & bonuses** | Public company pay capped at \$1 million per covered employee; accrued bonuses must be paid within **2½ months**; related cash-method pay deducted when paid |
| **Meals & entertainment** | Business meals 50% deductible; entertainment 0%; employer-provided convenience meals **0%** deductible starting in 2026 |
| **Bad debts & worthless stock** | Direct write-off only (no allowance); worthless stock is a capital loss unless an 80%-owned operating subsidiary |
| **Section 163(j) interest** | Business interest income + **30% of ATI** (EBITDA under OBBBA); excess carries forward indefinitely |
| **Charitable contributions** | **1% floor** and **10% cap** of modified taxable income (max 9% from 2026); 5-year carryforward |
| **Capital losses** | Offset capital gains only; mandatory **3-year carryback** and **5-year carryforward** as short-term losses |
| **Dividends-received deduction** | **50%** (under 20%), **65%** (20% to under 80%), **100%** (80% or more); taxable income limit waived if full DRD creates or increases an NOL |
| **Net operating losses** | Post-2017 NOLs: no carryback, **indefinite carryforward**, limited to **80%** of taxable income (after pre-2018 NOLs) |
| **Tax credits** | General business credit limited to tax minus 25% of tax over \$25,000 (back 1, forward 20); FTC limited to U.S. tax on foreign income (back 1, forward 10) |
| **Estimated tax** | Required if tax is \$500 or more (months 4, 6, 9, 12); 100% of current or prior year's tax; large corporations (\$1M+ TI in prior 3 years) use prior year only for 1st installment |
| **Schedules M-1, M-2, M-3** | M-1 (assets under \$10M) or M-3 (\$10M or more) reconciles book income to taxable income; **M-2** reconciles book unappropriated retained earnings |

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-REG-00766">

Panda Industries, a calendar-year C corporation, has average annual gross receipts well above the small business threshold, so the business interest limit applies to it. In 2026, it has \$200,000 of business interest expense and no business interest income, and it carries forward \$150,000 of business interest disallowed in 2025. Its adjusted taxable income is \$1,000,000, computed before \$200,000 of depreciation. What amount of business interest does Panda carry forward to 2027?

- \$0
  > This tests only the 2026 interest against the limit. Disallowed interest carried forward is treated as business interest expense of the next year and is tested against that year's limit along with the current interest.
- [o] \$50,000
  > The \$150,000 carryforward joins the \$200,000 of 2026 interest, and the limit is 30% × \$1,000,000 = \$300,000, so \$50,000 carries forward.
- \$110,000
  > This computes ATI after depreciation (30% × \$800,000 = \$240,000), the rule for 2022 through 2024. For tax years beginning after 2024, ATI is computed before depreciation, amortization, and depletion.
- \$150,000
  > This holds the old carryforward back and deducts only the current interest. A carryforward is deductible in any later year in which the limit leaves room for it.

Business interest disallowed in an earlier year carries forward indefinitely and is treated as business interest expense of the next year. Panda's 2026 business interest is \$200,000 + \$150,000 = \$350,000, and its limit is 30% of ATI, which is computed before depreciation: 30% × \$1,000,000 = \$300,000. Panda deducts \$300,000 and carries \$50,000 to 2027.

```drawing
id: FIG-REG-01047
# Last year's interest joins this year's pile
text: Bars to compare. Interest to deduct in 2026: $350,000: $200,000 (from 2026) and $150,000 (left from 2025). What the limit does to it: $300,000 (deducted: 30% of ATI) and $50,000 (to 2027).
stack max=350000 Interest to deduct in 2026: $350,000
- gray 200000 $200,000 ;; From 2026
- dark 150000 $150,000 ;; Left from 2025
stack max=350000 What the limit does to it
- green 300000 $300,000 ;; Deducted: 30% of ATI
- (hatch) 50000 $50,000 ;; To 2027
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00767">

In 2026, Grizzly Inc., a calendar-year C corporation, has gross profit of \$400,000 and operating expenses of \$460,000. It also receives \$150,000 of dividends from Salmon Entertainment, a domestic corporation in which it owns 25% of the stock. Grizzly has no charitable contributions, no capital gains or losses, and no NOL carryforward. What are Grizzly's 2026 dividends-received deduction and its net operating loss, respectively?

- \$45,000; \$0
  > This uses the 50% rate and then the 50% taxable income limit (50% × \$90,000). Grizzly owns 25% of Salmon, so its rate is 65%.
- \$58,500; \$0
  > This applies the taxable income limit (65% × \$90,000). The limit does not apply when the full DRD creates or increases an NOL, and the full \$97,500 would.
- \$90,000; \$0
  > This caps the DRD at taxable income so that it cannot create a loss. When the full DRD creates an NOL, it is allowed in full, even though it exceeds taxable income.
- [o] \$97,500; \$7,500
  > The full DRD, 65% × \$150,000 = \$97,500, exceeds the \$90,000 of taxable income before the DRD, so the limit does not apply and the deduction creates a \$7,500 NOL.

Taxable income before the DRD is \$400,000 - \$460,000 + \$150,000 = \$90,000. The tentative DRD is 65% × \$150,000 = \$97,500. The 65% taxable income limit, \$58,500, would apply only if the full DRD left positive taxable income. Here it produces a loss, so the limit is ignored: Grizzly deducts \$97,500 and has a \$7,500 NOL, which carries forward indefinitely.

```drawing
id: FIG-REG-01048
# The full deduction makes a loss, so no limit applies
text: Bars to compare. Income before the deduction: $90,000. 65% of the dividends: $97,500: $90,000 (wipes out the income) and $7,500 (NOL).
stack max=97500 Income before the deduction
- gray 90000 $90,000
stack max=97500 65% of the dividends: $97,500
- gray 90000 $90,000 ;; Wipes out the income
- green 7500 $7,500 ;; NOL
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00768">

A fire completely destroys a machine that Kodiak Inc., a C corporation, used only in its business. The machine's adjusted basis was \$30,000, and its fair market value just before the fire was \$25,000. Kodiak's insurer pays \$10,000. What is Kodiak's deductible casualty loss?

- \$15,000
  > This measures the loss by the \$25,000 decline in value. When business property is completely destroyed, the loss before insurance is its adjusted basis, even if its value was lower.
- \$19,900
  > This subtracts the \$100 floor, which applies only to an individual's personal casualty losses. A corporation's business casualty losses have no floor.
- [o] \$20,000
  > The loss before insurance is the \$30,000 adjusted basis of the destroyed business property, and the \$10,000 of insurance reduces it.
- \$30,000
  > This ignores the insurance. A casualty loss is deductible only to the extent it is not compensated by insurance or other reimbursement.

For business property that is completely destroyed, the loss before reimbursement is the property's adjusted basis, even when its fair market value just before the casualty was lower. Kodiak's loss is \$30,000 - \$10,000 = \$20,000, an ordinary deduction with no \$100 floor or 10%-of-AGI limit. Had the machine only been damaged, the loss would have been the lesser of the decline in value and the adjusted basis.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00769">

In 2026, Kodiak Inc., a calendar-year C corporation, has gross profit of \$500,000 and operating expenses of \$650,000. It also receives \$100,000 of dividends from a domestic corporation in which it owns 10% of the stock, gives \$20,000 to public charities, and has a \$30,000 net capital loss. It has no NOL carryforward. What is Kodiak's 2026 net operating loss?

- [o] \$100,000
  > Taxable income before the charitable deduction and the DRD is a \$50,000 loss, and the full \$50,000 DRD increases it to \$100,000. The contributions and the capital loss do not add to it.
- \$120,000
  > This deducts the \$20,000 of contributions. The cap is 10% of taxable income before the charitable deduction and the DRD, which is negative, so nothing is deductible this year.
- \$130,000
  > This deducts the \$30,000 net capital loss. A corporation's capital losses offset only capital gains, so the loss carries back 3 years and forward 5 instead.
- \$150,000
  > This deducts both the contributions and the capital loss. Neither can create or increase an NOL.

Start with taxable income before the charitable deduction and the DRD: \$500,000 - \$650,000 + \$100,000 = (\$50,000). The charitable cap is 10% of that negative amount, so none of the \$20,000 is deductible, and it carries forward. The DRD is 50% × \$100,000 = \$50,000, and its taxable income limit does not apply because the deduction increases an NOL. The capital loss cannot offset ordinary income. The NOL is \$50,000 + \$50,000 = \$100,000, and it carries forward indefinitely.

```drawing
id: FIG-REG-01049
# Two of the five items never reach the loss
text: A table. Operating loss, Amount: ($150,000); In the NOL: ($150,000). Dividends, Amount: 100,000; In the NOL: 100,000. DRD, in full, Amount: (50,000); In the NOL: (50,000). Gifts to charity, Amount: (20,000); In the NOL: 0. Net capital loss, Amount: (30,000); In the NOL: 0. NOL, In the NOL: ($100,000).
table Item | Amount | In the NOL
- Operating loss | ($150,000) | ($150,000)
- Dividends | 100,000 | 100,000
- DRD, in full | (50,000) | (50,000)
- Gifts to charity | (20,000) | __0__
- Net capital loss | (30,000) | __0__
- (total) NOL | | ($100,000)
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-01339">

In 2026, Bear Co., a calendar-year C corporation, has gross profit of \$900,000 and operating expenses of \$500,000. It also receives \$100,000 of dividends from a domestic corporation in which it owns 10% of the stock and gives \$40,000 of cash to public charities. It has a \$200,000 NOL carryforward from 2023. What is Bear's 2026 taxable income?

- \$215,000
  > This measures the charitable floor and cap on \$500,000, before the NOL. A carryforward reduces that base, and only a carryback is left out of it.
- \$220,000
  > This deducts the full \$30,000 cap. From 2026, contributions are deductible only above 1% of the same base, here \$3,000.
- [o] \$223,000
  > The NOL is within its 80% limit, so the charitable base is \$300,000 and the deduction is \$30,000 - \$3,000 = \$27,000. The \$50,000 DRD and the \$200,000 NOL follow.
- \$227,500
  > This subtracts the DRD as well as the NOL from the charitable base (\$250,000). The base is measured before the DRD.

Taxable income before the charitable deduction, the DRD, and the NOL is \$900,000 - \$500,000 + \$100,000 = \$500,000. The NOL carryforward reduces the charitable base to \$300,000, so the floor is \$3,000 and the cap is \$30,000. Bear gave more than the cap, so it deducts \$30,000 - \$3,000 = \$27,000, leaving \$473,000. The DRD is 50% × \$100,000 = \$50,000 (the limit, 50% × \$473,000, does not bind), leaving \$423,000. The NOL limit is 80% × \$423,000 = \$338,400, so the whole \$200,000 is deductible, and taxable income is \$223,000.

```drawing
id: FIG-REG-01050
# Each deduction is measured on a different income
text: A table. Gifts to charity, Measured on: $300,000, after the NOL; Amount: $27,000. DRD, Measured on: $473,000, after the gifts; Amount: 50,000. NOL, Measured on: $423,000, after the DRD; Amount: 200,000. Taken off $500,000, Amount: $277,000.
table Deduction | Measured on | Amount
- Gifts to charity | $300,000, after the NOL | $27,000
- DRD | $473,000, after the gifts | 50,000
- NOL | $423,000, after the DRD | 200,000
- (total) Taken off $500,000 | | $277,000
[phone]
table Deduction | Income | Amount
- Gifts | $300,000 | $27,000
- DRD | 473,000 | 50,000
- NOL | 423,000 | 200,000
- (total) All three | | $277,000
small Gifts go by income after the NOL, the DRD by income after the gifts, and the NOL by income after both.
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00771">

Polar Co., a calendar-year C corporation, has 2026 taxable income of \$300,000 and regular tax of \$63,000. It is not subject to the corporate alternative minimum tax and has no other credits. Its qualified research expenses were \$600,000 in 2026 and averaged \$400,000 for 2023 through 2025, with some in each of those three years. It computes its research credit under the alternative simplified method. What amount of research credit may Polar use against its 2026 tax?

- \$28,000
  > This uses the full three-year average as the base (14% × \$200,000). The base is 50% of the average, \$200,000.
- \$36,000
  > This uses the 6% rate, which applies only when the corporation had no qualified research expenses in one of the three preceding years.
- [o] \$53,500
  > The credit is 14% × (\$600,000 - \$200,000) = \$56,000, but the general business credit limit is \$63,000 - 25% × (\$63,000 - \$25,000) = \$53,500.
- \$56,000
  > This is the full credit. The research credit is part of the general business credit, which is limited each year by the tax.

The alternative simplified credit is 14% of current qualified research expenses above 50% of the three-year average: 14% × (\$600,000 - \$200,000) = \$56,000. As a general business credit, it cannot exceed the tax minus 25% of the tax above \$25,000: \$63,000 - \$9,500 = \$53,500. Polar uses \$53,500 and carries the other \$2,500 back 1 year and then forward up to 20 years.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00772">

Panda Industries, a calendar-year C corporation, was incorporated on July 1, 2025, so its 2025 return covered a short year of six months, with a tax of \$30,000. Its 2026 tax will be \$80,000, and it has never had taxable income of \$1 million or more. Panda uses neither the annualized income method nor the seasonal method. What is the minimum amount of each 2026 required installment that avoids an underpayment penalty?

- \$7,500
  > This bases the installments on the 2025 tax (25% × \$30,000). The prior-year safe harbor is available only if the prior year was a full 12-month year.
- \$15,000
  > This annualizes the short year's tax to \$60,000. Annualizing a short year does not make it a full 12-month year, so the prior-year safe harbor is still unavailable.
- \$18,000
  > This uses 90% of the current year's tax, the safe harbor for individuals. A corporation must pay 100% of the current year's tax.
- [o] \$20,000
  > Because 2025 was a short year, Panda must base its installments on the current year's tax: 25% × \$80,000.

Each installment must be 25% of the lesser of 100% of the current year's tax and 100% of the prior year's tax, but the prior-year amount is available only if the prior year was a full 12-month year with a positive tax. Panda's 2025 return covered six months, so it must use the current year's tax: 25% × \$80,000 = \$20,000, due April 15, June 15, September 15, and December 15, 2026.

```drawing
id: FIG-REG-01051
# When last year's tax is a safe base
text: Questions in order. Was last year a full 12 months? If no: Panda: this year's tax only. Did last year have a tax? If no: This year's tax only. Is it a large corporation? If yes: Last year's for the first payment only. At the end: The lower of the two years.
fork
- Was last year a full 12 months? | No > __Panda: this year's tax only__
- Did last year have a tax? | No > This year's tax only
- Is it a large corporation? | Yes > Last year's for the first payment only
- (end) The lower of the two years
```

</MultipleChoice>
